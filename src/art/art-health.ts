import { occludedOps, opAt, type OpAttribution, type OpMeta } from "./recipe-inspect.ts";

/** Art Health lint I (A1-1b). Pure over baked pixels plus the A1-1a op-ID map. Lint II (A1-1c) adds codes to ArtHealthCode without changing these signatures. */
export type ArtHealthSeverity = "info" | "warn" | "error";
export type ArtHealthCode = "emptySprite" | "occludedOp" | "edgeClip" | "footRow" | "orphanNoise" | "outlineTint";
export type ArtHealthPixel = { readonly x: number; readonly y: number };
export type ArtHealthBox = { readonly minX: number; readonly minY: number; readonly maxX: number; readonly maxY: number };
export type ArtHealthFinding = { readonly code: ArtHealthCode; readonly severity: ArtHealthSeverity; readonly message: string; readonly opIndex?: number; readonly pixels?: readonly ArtHealthPixel[]; readonly value?: number; readonly limit?: number };
export type ArtHealthMetrics = { readonly opaquePixels: number; readonly silhouetteCoverage: number; readonly bbox: ArtHealthBox | null; readonly occludedOpCount: number; readonly orphanPixelCount: number };
export type ArtHealthReport = { readonly ok: boolean; readonly width: number; readonly height: number; readonly findings: readonly ArtHealthFinding[]; readonly metrics: ArtHealthMetrics };
/** Baked pixels the lint reads. BakedRecipe fits this shape. */
export type ArtHealthPixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
export type ArtHealthOptions = { readonly checkEdgeClip?: boolean; readonly checkFootRow?: boolean; readonly footRow?: number; readonly textureOps?: readonly (string | number)[]; readonly outlineMaxBrightRatio?: number };

/** Named defaults (Law 12). footRow32 is the UX foot row y=26. outlineMaxLuma is the DSK outlineTint cut L < 60. textureOps are op kinds orphanNoise ignores (DSK §6). Coverage bounds are the EA fillRatio limits, reported as metrics only in lint I. */
export const ART_HEALTH_DEFAULTS = {
  footRow32: 26,
  outlineMaxLuma: 60,
  textureOps: ["dither", "noise", "texture", "speckle", "grain", "bayer"],
  minCoverage: 0.35,
  maxCoverage: 0.95,
  maxReportPixels: 256,
  outlineMaxBrightRatio: 0.4,
  checkEdgeClip: false,
  checkFootRow: false,
  lumaR: 0.2126,
  lumaG: 0.7152,
  lumaB: 0.0722,
} as const;

const RGBA_STRIDE = 4, ALPHA_OFFSET = 3, ALPHA_CLEAR = 0, ZERO = 0, ONE = 1;
const N8: readonly (readonly [number, number])[] = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];

type Scan = { opaquePixels: number; bbox: ArtHealthBox | null; edge: ArtHealthPixel[]; edgeOp: number | undefined; boundary: number; bright: number; worstLuma: number; worst: ArtHealthPixel | null; worstOp: number | undefined; orphans: ArtHealthPixel[]; orphanOps: (number | undefined)[] };

const byteAt = (rgba: Uint8Array, i: number): number => {
  const v = rgba[i];
  return v === undefined ? ZERO : v;
};
const opaqueAt = (px: ArtHealthPixels, x: number, y: number): boolean => {
  if (x < ZERO || y < ZERO || x >= px.w || y >= px.h) return false;
  return byteAt(px.rgba, (y * px.w + x) * RGBA_STRIDE + ALPHA_OFFSET) > ALPHA_CLEAR;
};
const lumaAt = (px: ArtHealthPixels, x: number, y: number): number => {
  const i = (y * px.w + x) * RGBA_STRIDE;
  return ART_HEALTH_DEFAULTS.lumaR * byteAt(px.rgba, i) + ART_HEALTH_DEFAULTS.lumaG * byteAt(px.rgba, i + ONE) + ART_HEALTH_DEFAULTS.lumaB * byteAt(px.rgba, i + ONE + ONE);
};
const ownerIndex = (attr: OpAttribution, x: number, y: number): number | undefined => {
  const owner = opAt(attr, x, y);
  return owner === null ? undefined : owner.index;
};
/** Authored opaque pixel: visible paint owned by a recipe op. Outline pixels added by colourise stay NO_OP, so they do not join specks to the body. */
const authoredAt = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => opaqueAt(px, x, y) && opAt(attr, x, y) !== null;
const isTexture = (owner: OpMeta | null, extra: readonly (string | number)[]): boolean => {
  if (owner === null) return false;
  const kind: string = owner.op;
  if (ART_HEALTH_DEFAULTS.textureOps.some((name) => name === kind)) return true;
  return extra.some((tag) => tag === kind || tag === owner.index);
};
const onBorder = (x: number, y: number, w: number, h: number): boolean => x === ZERO || y === ZERO || x === w - ONE || y === h - ONE;
const touchesClear = (px: ArtHealthPixels, x: number, y: number): boolean => N4.some(([dx, dy]) => !opaqueAt(px, x + dx, y + dy));
const isolatedAuthored = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => N8.every(([dx, dy]) => !authoredAt(px, attr, x + dx, y + dy));

function growBox(box: ArtHealthBox | null, x: number, y: number): ArtHealthBox {
  if (box === null) return { minX: x, minY: y, maxX: x, maxY: y };
  return { minX: Math.min(box.minX, x), minY: Math.min(box.minY, y), maxX: Math.max(box.maxX, x), maxY: Math.max(box.maxY, y) };
}
function capPixels(list: readonly ArtHealthPixel[]): readonly ArtHealthPixel[] {
  return list.length <= ART_HEALTH_DEFAULTS.maxReportPixels ? list : list.slice(ZERO, ART_HEALTH_DEFAULTS.maxReportPixels);
}
function withOptional(base: ArtHealthFinding, opIndex: number | undefined, pixels: readonly ArtHealthPixel[] | undefined, value: number | undefined, limit: number | undefined): ArtHealthFinding {
  const a = opIndex === undefined ? base : { ...base, opIndex };
  const b = pixels === undefined ? a : { ...a, pixels: capPixels(pixels) };
  const c = value === undefined ? b : { ...b, value };
  return limit === undefined ? c : { ...c, limit };
}

function scan(px: ArtHealthPixels, attr: OpAttribution, extraTexture: readonly (string | number)[]): Scan {
  const out: Scan = { opaquePixels: ZERO, bbox: null, edge: [], edgeOp: undefined, boundary: ZERO, bright: ZERO, worstLuma: -ONE, worst: null, worstOp: undefined, orphans: [], orphanOps: [] };
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaqueAt(px, x, y)) continue;
      out.opaquePixels += ONE;
      out.bbox = growBox(out.bbox, x, y);
      if (onBorder(x, y, px.w, px.h)) {
        out.edge.push({ x, y });
        if (out.edgeOp === undefined) {
          out.edgeOp = ownerIndex(attr, x, y);
          if (out.edgeOp === undefined) {
            out.edgeOp = neighbourOwner(attr, x, y);
          }
        }
      }
      if (touchesClear(px, x, y)) {
        out.boundary += ONE;
        const luma = lumaAt(px, x, y);
        if (luma >= ART_HEALTH_DEFAULTS.outlineMaxLuma) {
          out.bright += ONE;
          if (luma > out.worstLuma) {
            out.worstLuma = luma;
            out.worst = { x, y };
            out.worstOp = ownerIndex(attr, x, y);
            if (out.worstOp === undefined) {
              out.worstOp = neighbourOwner(attr, x, y);
            }
          }
        }
      }
      const owner = opAt(attr, x, y);
      if (owner !== null && isolatedAuthored(px, attr, x, y) && !isTexture(owner, extraTexture)) {
        out.orphans.push({ x, y });
        out.orphanOps.push(owner.index);
      }
    }
  }
  return out;
}
/** Outline pixels have no op. Attribute the worst bright boundary pixel to an authored 4-neighbour when the pixel itself is outline. */
function neighbourOwner(attr: OpAttribution, x: number, y: number): number | undefined {
  for (const [dx, dy] of N4) {
    const owner = ownerIndex(attr, x + dx, y + dy);
    if (owner !== undefined) return owner;
  }
  return undefined;
}
function coverageOf(opaquePixels: number, bbox: ArtHealthBox | null): number {
  if (bbox === null) return ZERO;
  const area = (bbox.maxX - bbox.minX + ONE) * (bbox.maxY - bbox.minY + ONE);
  return area === ZERO ? ZERO : opaquePixels / area;
}

/** Art Health lint I. Findings are advisory (Law 10): ok is false when any warn or error is present. edgeClip and footRow stay off unless opted in, so a clean prop such as moss-crate passes. */
export function lintArtHealthI(pixels: ArtHealthPixels, attribution: OpAttribution, opts?: ArtHealthOptions): ArtHealthReport {
  const checkEdgeClip = opts?.checkEdgeClip ?? ART_HEALTH_DEFAULTS.checkEdgeClip;
  const checkFootRow = opts?.checkFootRow ?? ART_HEALTH_DEFAULTS.checkFootRow;
  const footRow = opts?.footRow ?? ART_HEALTH_DEFAULTS.footRow32;
  const extraTexture = opts?.textureOps ?? ART_HEALTH_DEFAULTS.textureOps;
  const brightLimit = opts?.outlineMaxBrightRatio ?? ART_HEALTH_DEFAULTS.outlineMaxBrightRatio;
  const seen = scan(pixels, attribution, extraTexture);
  const hidden = occludedOps(attribution);
  const findings: ArtHealthFinding[] = [];
  if (seen.opaquePixels === ZERO) {
    findings.push({ code: "emptySprite", severity: "error", message: "Sprite has no opaque pixels.", value: ZERO, limit: ONE });
  }
  for (const op of hidden) {
    findings.push({ code: "occludedOp", severity: "warn", message: "Op painted pixels but none remain visible.", opIndex: op.index, value: op.visiblePixels, limit: ONE });
  }
  if (checkEdgeClip && seen.edge.length > ZERO) {
    findings.push(withOptional({ code: "edgeClip", severity: "warn", message: "Opaque pixels touch the outer border.", value: seen.edge.length, limit: ZERO }, seen.edgeOp, seen.edge, seen.edge.length, ZERO));
  }
  if (checkFootRow && seen.bbox !== null && seen.bbox.maxY !== footRow) {
    findings.push({ code: "footRow", severity: "warn", message: "Lowest opaque row is not the foot row.", value: seen.bbox.maxY, limit: footRow });
  }
  if (seen.orphans.length > ZERO) {
    const firstOp = seen.orphanOps[ZERO];
    findings.push(withOptional({ code: "orphanNoise", severity: "warn", message: "Isolated opaque pixels are not part of the silhouette." }, firstOp, seen.orphans, seen.orphans.length, ZERO));
  }
  if (seen.boundary > ZERO) {
    const share = seen.bright / seen.boundary;
    if (share > brightLimit) {
      const marks = seen.worst === null ? undefined : [seen.worst];
      findings.push(withOptional({ code: "outlineTint", severity: "warn", message: "Silhouette outline is too bright." }, seen.worstOp, marks, share, brightLimit));
    }
  }
  const ok = findings.every((f) => f.severity === "info");
  return { ok, width: pixels.w, height: pixels.h, findings, metrics: { opaquePixels: seen.opaquePixels, silhouetteCoverage: coverageOf(seen.opaquePixels, seen.bbox), bbox: seen.bbox, occludedOpCount: hidden.length, orphanPixelCount: seen.orphans.length } };
}
