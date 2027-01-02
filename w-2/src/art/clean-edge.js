/** CLEAN_EDGE_MAX_DIM equals RECIPE_MAX_DIM (256); local so this module stays import-free (EA ruling A2-1j-R1). */
export const CLEAN_EDGE_MAX_DIM = 256;
const clamp = (v        , lo        , hi        )         => Math.min(Math.max(v, lo), hi);

/** cleanEdge slope-aware pixel-art upscaler and dialogue portrait helper (A2-1i, EA section 5.5). Pure RGBA -> RGBA, no DOM. */
export const CLEAN_EDGE_MIN_SCALE = 2;
export const CLEAN_EDGE_MAX_SCALE = 4;
export const CLEAN_EDGE_SIM_T = 0.1;
export const CLEAN_EDGE_MIN_CONTRAST = 0.1;
export const CLEAN_EDGE_DIST_SCALE = 1.25;
export const CLEAN_EDGE_ALPHA_EPS = 1e-4;
export const CLEAN_EDGE_WEIGHTS = { r: 0.3, g: 0.52, b: 0.18, a: 0.85 }         ;
export const PORTRAIT_DEFAULT_MODE = "nearest"         ;
export const PORTRAIT_MAX_SIDE = 96;

                                                                                                                        
                                                                                                          
                                                   

                                              
                                                                                                                                        

const STRIDE = 4, BYTE_MAX = 255, HALF = 0.5, ZERO = 0, ONE = 1, TWO = 2, MIN_DIM = 1;
const W_SUM = CLEAN_EDGE_WEIGHTS.r + CLEAN_EDGE_WEIGHTS.g + CLEAN_EDGE_WEIGHTS.b + CLEAN_EDGE_WEIGHTS.a;
const DIAG_NORM = Math.SQRT1_2, SLOPE_NORM = Math.sqrt(1.25);
const CORNER_DIRS = [-1, 1]         ;

function validateInput(src                 , scale        , maxSide        , label        )       {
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

function premultiply(rgba                                , count        )               {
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

function colorDist(premul              , i        , j        )         {
  const dr = (premul[i] ?? ZERO) - (premul[j] ?? ZERO), dg = (premul[i + 1] ?? ZERO) - (premul[j + 1] ?? ZERO);
  const db = (premul[i + 2] ?? ZERO) - (premul[j + 2] ?? ZERO), da = (premul[i + 3] ?? ZERO) - (premul[j + 3] ?? ZERO);
  const weighted = dr * dr * CLEAN_EDGE_WEIGHTS.r + dg * dg * CLEAN_EDGE_WEIGHTS.g + db * db * CLEAN_EDGE_WEIGHTS.b + da * da * CLEAN_EDGE_WEIGHTS.a;
  return Math.sqrt(weighted / W_SUM) * CLEAN_EDGE_DIST_SCALE;
}

const sampleIndex = (x        , y        , w        , h        )         => (clamp(y, ZERO, h - ONE) * w + clamp(x, ZERO, w - ONE)) * STRIDE;

function findCuts(premul              , x        , y        , w        , h        , centerIndex        )        {
  const cuts        = [];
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
      const kind            = farRow && !farCol ? "shallow" : farCol && !farRow ? "steep" : "diag";
      cuts.push({ contrast, sx, sy, kind, colIndex: sideA });
    }
  }
  cuts.sort((a, b) => a.contrast - b.contrast);
  return cuts;
}

function nearestUpscale(src                 , scale        )                 {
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
export function cleanEdgeUpscale(src                 , scale        )                 {
  validateInput(src, scale, CLEAN_EDGE_MAX_DIM, "cleanEdge");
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
export function portraitPixels(src                 , scale        , mode               )                 {
  const chosen = mode ?? PORTRAIT_DEFAULT_MODE;
  if (chosen !== "nearest" && chosen !== "cleanEdge") {
    throw new RangeError(`art: unknown portrait mode "${String(chosen)}"`);
  }
  validateInput(src, scale, PORTRAIT_MAX_SIDE, "portrait");
  return chosen === "cleanEdge" ? cleanEdgeUpscale(src, scale) : nearestUpscale(src, scale);
}

export const CLEAN_EDGE_ROTATE_DEFAULT_SCALE = 3;
const CLEAN_EDGE_KEEP_UPSCALED_DEFAULT = false;
const CLEAN_EDGE_DEG_CIRCLE = 360, CLEAN_EDGE_DEG_HALF = 180, CLEAN_EDGE_DEG_90 = 90, CLEAN_EDGE_DEG_270 = 270;
                                                                         

export const CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE = CLEAN_EDGE_MAX_DIM * CLEAN_EDGE_MAX_SCALE;

/** Whether cleanEdgeRotate accepts this source, angle and scale with the default output size; shares its validation. */
export function cleanEdgeCanRotate(src                 , degrees        , scale = CLEAN_EDGE_ROTATE_DEFAULT_SCALE)          {
  if (typeof degrees !== "number" || !Number.isFinite(degrees)) {
    return false;
  }
  try {
    validateInput(src, scale, CLEAN_EDGE_MAX_DIM, "cleanEdge");
    return true;
  } catch (error) {
    if (error instanceof RangeError) {
      return false;
    }
    throw error;
  }
}

/** Upscales with cleanEdgeUpscale, then rotates by inverse mapping with nearest sampling in the upscaled grid. Default output is the centred art-resolution square used by r<n>; keepUpscaled keeps side * scale. */
export function cleanEdgeRotate(src                 , degrees        , scale = CLEAN_EDGE_ROTATE_DEFAULT_SCALE, options                         )                 {
  if (typeof degrees !== "number" || !Number.isFinite(degrees)) {
    throw new RangeError("art: cleanEdgeRotate degrees must be a finite number");
  }
  validateInput(src, scale, CLEAN_EDGE_MAX_DIM, "cleanEdge");
  const keep = options?.keepUpscaled ?? CLEAN_EDGE_KEEP_UPSCALED_DEFAULT;
  const side = Math.ceil(Math.hypot(src.w, src.h));
  if (keep && side * scale > CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE) {
    throw new RangeError(`art: cleanEdgeRotate keepUpscaled side must be at most ${CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE}`);
  }
  const big = cleanEdgeUpscale(src, scale);
  const outSide = keep ? side * scale : side;
  const sampleMul = keep ? ONE : scale;
  const halfOut = outSide * HALF;
  const halfW = (keep ? big.w : src.w) * HALF;
  const halfH = (keep ? big.h : src.h) * HALF;
  const norm = ((degrees % CLEAN_EDGE_DEG_CIRCLE) + CLEAN_EDGE_DEG_CIRCLE) % CLEAN_EDGE_DEG_CIRCLE;
  let cs        ;
  let sn        ;
  if (norm === ZERO) {
    cs = ONE;
    sn = ZERO;
  } else if (norm === CLEAN_EDGE_DEG_90) {
    cs = ZERO;
    sn = ONE;
  } else if (norm === CLEAN_EDGE_DEG_HALF) {
    cs = -ONE;
    sn = ZERO;
  } else if (norm === CLEAN_EDGE_DEG_270) {
    cs = ZERO;
    sn = -ONE;
  } else {
    const rad = (degrees * Math.PI) / CLEAN_EDGE_DEG_HALF;
    cs = Math.cos(rad);
    sn = Math.sin(rad);
  }
  const rgba = new Uint8ClampedArray(outSide * outSide * STRIDE);
  for (let y = ZERO; y < outSide; y++) {
    const dy = y + HALF - halfOut;
    const rowBase = y * outSide;
    for (let x = ZERO; x < outSide; x++) {
      const dx = x + HALF - halfOut;
      const sx = Math.floor((cs * dx + sn * dy + halfW) * sampleMul);
      const sy = Math.floor((-sn * dx + cs * dy + halfH) * sampleMul);
      if (sx < ZERO || sy < ZERO || sx >= big.w || sy >= big.h) {
        continue;
      }
      const si = (sy * big.w + sx) * STRIDE;
      const oi = (rowBase + x) * STRIDE;
      rgba[oi] = big.rgba[si] ?? ZERO;
      rgba[oi + 1] = big.rgba[si + 1] ?? ZERO;
      rgba[oi + 2] = big.rgba[si + 2] ?? ZERO;
      rgba[oi + 3] = big.rgba[si + 3] ?? ZERO;
    }
  }
  return { w: outSide, h: outSide, rgba };
}
