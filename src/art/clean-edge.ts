import { clamp } from "./blocks.ts";
import { RECIPE_MAX_DIM } from "./recipe-validate.ts";

/** cleanEdge slope-aware pixel-art upscaler and dialogue portrait helper (A2-1i, EA section 5.5). Pure RGBA -> RGBA, no DOM. */
export const CLEAN_EDGE_MIN_SCALE = 2;
export const CLEAN_EDGE_MAX_SCALE = 4;
export const CLEAN_EDGE_SIM_T = 0.1;
export const CLEAN_EDGE_MIN_CONTRAST = 0.1;
export const CLEAN_EDGE_DIST_SCALE = 1.25;
export const CLEAN_EDGE_ALPHA_EPS = 1e-4;
export const CLEAN_EDGE_WEIGHTS = { r: 0.3, g: 0.52, b: 0.18, a: 0.85 } as const;
export const PORTRAIT_DEFAULT_MODE = "nearest" as const;
export const PORTRAIT_MAX_SIDE = 96;

export type CleanEdgeSource = { readonly w: number; readonly h: number; readonly rgba: Uint8Array | Uint8ClampedArray };
export type CleanEdgeImage = { readonly w: number; readonly h: number; readonly rgba: Uint8ClampedArray };
export type PortraitMode = "nearest" | "cleanEdge";

type SlopeKind = "diag" | "shallow" | "steep";
type Cut = { readonly contrast: number; readonly sx: number; readonly sy: number; readonly kind: SlopeKind; readonly colIndex: number };

const STRIDE = 4, BYTE_MAX = 255, HALF = 0.5, ZERO = 0, ONE = 1, TWO = 2, MIN_DIM = 1;
const W_SUM = CLEAN_EDGE_WEIGHTS.r + CLEAN_EDGE_WEIGHTS.g + CLEAN_EDGE_WEIGHTS.b + CLEAN_EDGE_WEIGHTS.a;
const DIAG_NORM = Math.SQRT1_2, SLOPE_NORM = Math.sqrt(1.25);
const CORNER_DIRS = [-1, 1] as const;

function validateInput(src: CleanEdgeSource, scale: number, maxSide: number, label: string): void {
  if (typeof src !== "object" || src === null || Array.isArray(src)) {
    throw new RangeError(`art: ${label} source must be an object`);
  }
  const { w, h, rgba } = src;
  if (!Number.isInteger(w) || !Number.isInteger(h) || w < MIN_DIM || h < MIN_DIM || w > maxSide || h > maxSide) {
    throw new RangeError(`art: ${label} dimensions must be integers 1..${maxSide}`);
  }
  if (!(rgba instanceof Uint8Array || rgba instanceof Uint8ClampedArray) || rgba.length !== w * h * STRIDE) {
    throw new RangeError(`art: ${label} rgba must be a byte array of length w * h * 4`);
  }
  if (!Number.isInteger(scale) || scale < CLEAN_EDGE_MIN_SCALE || scale > CLEAN_EDGE_MAX_SCALE) {
    throw new RangeError(`art: ${label} scale must be an integer ${CLEAN_EDGE_MIN_SCALE}..${CLEAN_EDGE_MAX_SCALE}`);
  }
}

function premultiply(rgba: Uint8Array | Uint8ClampedArray, count: number): Float32Array {
  const premul = new Float32Array(count * STRIDE);
  for (let i = ZERO; i < count * STRIDE; i += STRIDE) {
    const a = (rgba[i + 3] ?? ZERO) / BYTE_MAX;
    premul[i] = ((rgba[i] ?? ZERO) / BYTE_MAX) * a;
    premul[i + 1] = ((rgba[i + 1] ?? ZERO) / BYTE_MAX) * a;
    premul[i + 2] = ((rgba[i + 2] ?? ZERO) / BYTE_MAX) * a;
    premul[i + 3] = a;
  }
  return premul;
}

function colorDist(premul: Float32Array, i: number, j: number): number {
  const dr = (premul[i] ?? ZERO) - (premul[j] ?? ZERO), dg = (premul[i + 1] ?? ZERO) - (premul[j + 1] ?? ZERO);
  const db = (premul[i + 2] ?? ZERO) - (premul[j + 2] ?? ZERO), da = (premul[i + 3] ?? ZERO) - (premul[j + 3] ?? ZERO);
  const weighted = dr * dr * CLEAN_EDGE_WEIGHTS.r + dg * dg * CLEAN_EDGE_WEIGHTS.g + db * db * CLEAN_EDGE_WEIGHTS.b + da * da * CLEAN_EDGE_WEIGHTS.a;
  return Math.sqrt(weighted / W_SUM) * CLEAN_EDGE_DIST_SCALE;
}

const sampleIndex = (x: number, y: number, w: number, h: number): number => (clamp(y, ZERO, h - ONE) * w + clamp(x, ZERO, w - ONE)) * STRIDE;

function findCuts(premul: Float32Array, x: number, y: number, w: number, h: number, centerIndex: number): Cut[] {
  const cuts: Cut[] = [];
  for (const sx of CORNER_DIRS) {
    for (const sy of CORNER_DIRS) {
      const sideA = sampleIndex(x + sx, y, w, h), sideB = sampleIndex(x, y + sy, w, h);
      if (colorDist(premul, sideA, sideB) >= CLEAN_EDGE_SIM_T) {
        continue;
      }
      const contrast = colorDist(premul, sideA, centerIndex);
      if (contrast <= CLEAN_EDGE_MIN_CONTRAST) {
        continue;
      }
      const farRow = colorDist(premul, sampleIndex(x + TWO * sx, y - sy, w, h), centerIndex) < CLEAN_EDGE_SIM_T;
      const farCol = colorDist(premul, sampleIndex(x - sx, y + TWO * sy, w, h), centerIndex) < CLEAN_EDGE_SIM_T;
      const kind: SlopeKind = farRow && !farCol ? "shallow" : farCol && !farRow ? "steep" : "diag";
      cuts.push({ contrast, sx, sy, kind, colIndex: sideA });
    }
  }
  cuts.sort((a, b) => a.contrast - b.contrast);
  return cuts;
}

function nearestUpscale(src: CleanEdgeSource, scale: number): CleanEdgeImage {
  const outW = src.w * scale, outH = src.h * scale;
  const rgba = new Uint8ClampedArray(outW * outH * STRIDE);
  for (let y = ZERO; y < src.h; y++) {
    for (let x = ZERO; x < src.w; x++) {
      const si = (y * src.w + x) * STRIDE;
      for (let vy = ZERO; vy < scale; vy++) {
        const rowBase = (y * scale + vy) * outW;
        for (let vx = ZERO; vx < scale; vx++) {
          const oi = (rowBase + x * scale + vx) * STRIDE;
          for (let ch = ZERO; ch < STRIDE; ch++) {
            rgba[oi + ch] = src.rgba[si + ch] ?? ZERO;
          }
        }
      }
    }
  }
  return { w: outW, h: outH, rgba };
}

/** Slope-aware pixel-art upscaler at integer scale 2, 3 or 4. Allocates one output RGBA buffer per call and never mutates src. */
export function cleanEdgeUpscale(src: CleanEdgeSource, scale: number): CleanEdgeImage {
  validateInput(src, scale, RECIPE_MAX_DIM, "cleanEdge");
  const { w, h } = src;
  const premul = premultiply(src.rgba, w * h);
  const outW = w * scale, outH = h * scale;
  const rgba = new Uint8ClampedArray(outW * outH * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      const ci = (y * w + x) * STRIDE;
      const cuts = findCuts(premul, x, y, w, h, ci);
      const er = premul[ci] ?? ZERO, eg = premul[ci + 1] ?? ZERO, eb = premul[ci + 2] ?? ZERO, ea = premul[ci + 3] ?? ZERO;
      for (let vy = ZERO; vy < scale; vy++) {
        const v = (vy + HALF) / scale - HALF, rowBase = (y * scale + vy) * outW;
        for (let vx = ZERO; vx < scale; vx++) {
          const u = (vx + HALF) / scale - HALF;
          let r = er, g = eg, b = eb, a = ea;
          for (const cut of cuts) {
            const du = HALF - cut.sx * u, dv = HALF - cut.sy * v;
            const f = cut.kind === "diag" ? HALF - du - dv : cut.kind === "shallow" ? ONE - du - TWO * dv : ONE - TWO * du - dv;
            const norm = cut.kind === "diag" ? DIAG_NORM : SLOPE_NORM;
            const cov = clamp(HALF + (f / norm) * scale, ZERO, ONE);
            if (cov > ZERO) {
              const inv = ONE - cov;
              r = r * inv + (premul[cut.colIndex] ?? ZERO) * cov;
              g = g * inv + (premul[cut.colIndex + 1] ?? ZERO) * cov;
              b = b * inv + (premul[cut.colIndex + 2] ?? ZERO) * cov;
              a = a * inv + (premul[cut.colIndex + 3] ?? ZERO) * cov;
            }
          }
          const oi = (rowBase + x * scale + vx) * STRIDE, alpha = clamp(a, ZERO, ONE);
          const outR = alpha > CLEAN_EDGE_ALPHA_EPS ? clamp(r / alpha, ZERO, ONE) : ZERO;
          const outG = alpha > CLEAN_EDGE_ALPHA_EPS ? clamp(g / alpha, ZERO, ONE) : ZERO;
          const outB = alpha > CLEAN_EDGE_ALPHA_EPS ? clamp(b / alpha, ZERO, ONE) : ZERO;
          rgba[oi] = Math.floor(outR * BYTE_MAX + HALF);
          rgba[oi + 1] = Math.floor(outG * BYTE_MAX + HALF);
          rgba[oi + 2] = Math.floor(outB * BYTE_MAX + HALF);
          rgba[oi + 3] = Math.floor(alpha * BYTE_MAX + HALF);
        }
      }
    }
  }
  return { w: outW, h: outH, rgba };
}

/** Dialogue-box speaker portrait pixels. Defaults to Nearest-Neighbor (spec section 5.5 line 304, t3222u); opt-in "cleanEdge" calls cleanEdgeUpscale. Future dialogue box must draw with imageSmoothingEnabled = false. */
export function portraitPixels(src: CleanEdgeSource, scale: number, mode?: PortraitMode): CleanEdgeImage {
  const chosen = mode ?? PORTRAIT_DEFAULT_MODE;
  if (chosen !== "nearest" && chosen !== "cleanEdge") {
    throw new RangeError(`art: unknown portrait mode "${String(chosen)}"`);
  }
  validateInput(src, scale, PORTRAIT_MAX_SIDE, "portrait");
  return chosen === "cleanEdge" ? cleanEdgeUpscale(src, scale) : nearestUpscale(src, scale);
}
