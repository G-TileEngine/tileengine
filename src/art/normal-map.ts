import { bakeRecipeInspect } from "./recipe-inspect.ts";
import { RECIPE_MAX_DIM, type RecipeFail } from "./recipe-validate.ts";
import type { RecipeParamValues } from "./recipe-bake.ts";
/** Pre-outline 2D normal map export (A2-1f, EA section 5.3, CN-038 normal-meta v1). Derived only: never stored in projects, never written back into inputs. */
/** NORMAL_BEVEL_PX: distance from the region edge, in pixels, after which the Chamfer height stays 1, so a wide interior is flat. NORMAL_LUMA_WEIGHT: share of the pre-outline luminance added to the normalised Chamfer height. NORMAL_HEIGHT_SCALE: Sobel gradient multiplier. Chamfer 3-4 costs are in third-pixels. */
export const NORMAL_LUMA_WEIGHT = 0.35, NORMAL_HEIGHT_SCALE = 2, NORMAL_FLAT_Z = 1, NORMAL_BEVEL_PX = 4;
export const NORMAL_CHAMFER_ORTHO = 3, NORMAL_CHAMFER_DIAG = 4, NORMAL_NO_OWNER = -1, NORMAL_WHOLE_REGION = 0;
export const NORMAL_LUMA_R = 0.2126, NORMAL_LUMA_G = 0.7152, NORMAL_LUMA_B = 0.0722, NORMAL_BYTE_MAX = 255, NORMAL_HALF = 0.5, NORMAL_PACK_MID = 128;
const STRIDE = 4, ALPHA = 3, RED = 0, GREEN = 1, BLUE = 2, ZERO = 0, ONE = 1, INF = 1e9, MIN_DIM = 1;
const SOBEL_SIDE = 2, SOBEL_CORNER = 1, SOBEL_DIV = 8;
/** Direct input: pre-outline RGBA (alpha 0 = outside the shape) and optional op attribution (owner < 0 marks outline or unowned pixels, which count as outside). */
export type NormalMapSource = { readonly w: number; readonly h: number; readonly rgba: Uint8Array | Uint8ClampedArray; readonly owner?: ArrayLike<number> };
export type NormalMapOptions = { readonly lumaWeight?: number };
/** Tangent-space RGB8 normal map, y axis down: flat = (128, 128, 255, 255), outside = (0, 0, 0, 0). */
export type NormalMap = { readonly w: number; readonly h: number; readonly rgba: Uint8ClampedArray };
export type NormalMapResult = { readonly ok: true; readonly normal: NormalMap } | RecipeFail;
const byte = (buf: ArrayLike<number>, i: number): number => buf[i] ?? ZERO;
const dimsOk = (w: number, h: number): boolean => Number.isInteger(w) && Number.isInteger(h) && w >= MIN_DIM && h >= MIN_DIM && w <= RECIPE_MAX_DIM && h <= RECIPE_MAX_DIM;
const pack = (n: number): number => Math.round(Math.min(Math.max(n * NORMAL_HALF + NORMAL_HALF, ZERO), ONE) * NORMAL_BYTE_MAX);
/** Two-pass Chamfer 3-4 distance from each region pixel to the nearest pixel outside its own region (other region, outside, or canvas border). */
function chamfer(region: Int32Array, w: number, h: number): Float64Array {
  const d = new Float64Array(w * h);
  for (let i = ZERO; i < d.length; i++) {
    d[i] = byte(region, i) === NORMAL_NO_OWNER ? ZERO : INF;
  }
  const relax = (i: number, x: number, y: number, dx: number, dy: number, cost: number): void => {
    const nx = x + dx, ny = y + dy;
    if (nx < ZERO || ny < ZERO || nx >= w || ny >= h) {
      d[i] = Math.min(byte(d, i), cost);
      return;
    }
    const j = ny * w + nx, outside = byte(region, j) !== byte(region, i), cand = outside ? cost : byte(d, j) + cost;
    d[i] = Math.min(byte(d, i), cand);
  };
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      const i = y * w + x;
      if (byte(region, i) === NORMAL_NO_OWNER) {
        continue;
      }
      relax(i, x, y, -ONE, ZERO, NORMAL_CHAMFER_ORTHO);
      relax(i, x, y, ZERO, -ONE, NORMAL_CHAMFER_ORTHO);
      relax(i, x, y, -ONE, -ONE, NORMAL_CHAMFER_DIAG);
      relax(i, x, y, ONE, -ONE, NORMAL_CHAMFER_DIAG);
    }
  }
  for (let y = h - ONE; y >= ZERO; y--) {
    for (let x = w - ONE; x >= ZERO; x--) {
      const i = y * w + x;
      if (byte(region, i) === NORMAL_NO_OWNER) {
        continue;
      }
      relax(i, x, y, ONE, ZERO, NORMAL_CHAMFER_ORTHO);
      relax(i, x, y, ZERO, ONE, NORMAL_CHAMFER_ORTHO);
      relax(i, x, y, ONE, ONE, NORMAL_CHAMFER_DIAG);
      relax(i, x, y, -ONE, ONE, NORMAL_CHAMFER_DIAG);
    }
  }
  return d;
}
/** Height at a sample: outside the canvas or outside every region reads as 0, so shape edges slope down to the outside. */
const heightAt = (height: Float64Array, region: Int32Array, w: number, h: number, x: number, y: number): number => (x < ZERO || y < ZERO || x >= w || y >= h || byte(region, y * w + x) === NORMAL_NO_OWNER ? ZERO : byte(height, y * w + x));
/** Builds the normal map from a pre-outline RGBA buffer. Inputs are never mutated. Invalid, zero or oversized dimensions throw a RangeError. */
export function bakeNormalMap(src: NormalMapSource, options?: NormalMapOptions): NormalMap {
  const { w, h, rgba, owner } = src;
  if (!dimsOk(w, h)) {
    throw new RangeError("art: normal map size must be integers 1..256");
  }
  if (rgba.length !== w * h * STRIDE) {
    throw new RangeError("art: normal map rgba length must be w * h * 4");
  }
  if (owner !== undefined && owner.length !== w * h) {
    throw new RangeError("art: normal map owner length must be w * h");
  }
  const weight = options?.lumaWeight ?? NORMAL_LUMA_WEIGHT, n = w * h, region = new Int32Array(n);
  for (let i = ZERO; i < n; i++) {
    const solid = byte(rgba, i * STRIDE + ALPHA) !== ZERO && (owner === undefined || byte(owner, i) >= ZERO);
    region[i] = solid ? (owner === undefined ? NORMAL_WHOLE_REGION : byte(owner, i)) : NORMAL_NO_OWNER;
  }
  const dist = chamfer(region, w, h), peak = new Map<number, number>();
  for (let i = ZERO; i < n; i++) {
    const r = byte(region, i);
    if (r !== NORMAL_NO_OWNER) {
      peak.set(r, Math.max(peak.get(r) ?? ZERO, byte(dist, i)));
    }
  }
  const height = new Float64Array(n);
  for (let i = ZERO; i < n; i++) {
    const r = byte(region, i);
    if (r === NORMAL_NO_OWNER) {
      continue;
    }
    const top = peak.get(r) ?? ZERO, span = Math.min(top, NORMAL_BEVEL_PX * NORMAL_CHAMFER_ORTHO), shape = span > ZERO ? Math.min(byte(dist, i), span) / span : ZERO;
    const luma = (NORMAL_LUMA_R * byte(rgba, i * STRIDE + RED) + NORMAL_LUMA_G * byte(rgba, i * STRIDE + GREEN) + NORMAL_LUMA_B * byte(rgba, i * STRIDE + BLUE)) / NORMAL_BYTE_MAX;
    height[i] = shape + weight * luma;
  }
  const out = new Uint8ClampedArray(n * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      const i = y * w + x;
      if (byte(region, i) === NORMAL_NO_OWNER) {
        continue;
      }
      const s = (dx: number, dy: number): number => heightAt(height, region, w, h, x + dx, y + dy);
      const gx = (SOBEL_CORNER * s(ONE, -ONE) + SOBEL_SIDE * s(ONE, ZERO) + SOBEL_CORNER * s(ONE, ONE) - SOBEL_CORNER * s(-ONE, -ONE) - SOBEL_SIDE * s(-ONE, ZERO) - SOBEL_CORNER * s(-ONE, ONE)) / SOBEL_DIV;
      const gy = (SOBEL_CORNER * s(-ONE, ONE) + SOBEL_SIDE * s(ZERO, ONE) + SOBEL_CORNER * s(ONE, ONE) - SOBEL_CORNER * s(-ONE, -ONE) - SOBEL_SIDE * s(ZERO, -ONE) - SOBEL_CORNER * s(ONE, -ONE)) / SOBEL_DIV;
      const nx = -gx * NORMAL_HEIGHT_SCALE, ny = -gy * NORMAL_HEIGHT_SCALE, len = Math.sqrt(nx * nx + ny * ny + NORMAL_FLAT_Z * NORMAL_FLAT_Z);
      out[i * STRIDE + RED] = pack(nx / len);
      out[i * STRIDE + GREEN] = pack(ny / len);
      out[i * STRIDE + BLUE] = pack(NORMAL_FLAT_Z / len);
      out[i * STRIDE + ALPHA] = NORMAL_BYTE_MAX;
    }
  }
  return { w, h, rgba: out };
}
/** Recipe helper: inspect bake of a copy whose v2 finish keeps only its pre-sel-out passes, then drops outer-outline pixels (owner < 0). The input document is never mutated; bakeRecipe output is unchanged. */
export function bakeRecipeNormalMap(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number, options?: NormalMapOptions): NormalMapResult {
  const copy = typeof doc === "object" && doc !== null && !Array.isArray(doc) ? { ...(doc as Record<string, unknown>) } : doc;
  if (typeof copy === "object" && copy !== null && (copy as Record<string, unknown>)["formatVersion"] === 2) {
    const fin = (copy as Record<string, unknown>)["finish"];
    if (typeof fin === "object" && fin !== null) {
      delete (copy as Record<string, unknown>)["finish"];
    }
  }
  const seen = bakeRecipeInspect(copy, params, seed, tile);
  if (!seen.ok) {
    return seen;
  }
  return { ok: true, normal: bakeNormalMap({ w: seen.baked.w, h: seen.baked.h, rgba: seen.baked.rgba, owner: seen.attribution.opIndex }, options) };
}
