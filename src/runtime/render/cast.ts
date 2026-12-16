import type { Pixels } from "./bakes.ts";
import { CHUNK } from "./chunk-plan.ts";
import { SHADE, type Shadow } from "./shadow.ts";
import type { Overlay } from "./types.ts";
/** A placed object's stored shadow shapes at its foot, in world art px (F4b: the per-chunk cast layer, method C). */
export type Caster = { readonly x: number; readonly y: number; readonly shapes: readonly Shadow[] };
type Rect = readonly [number, number, number, number];
type Rgba = { readonly w: number; readonly h: number; readonly data: Uint8ClampedArray<ArrayBuffer> };
/** Strengths are engine constants, whole 32nds (DSK D4): the cast multiply is 8/32 in the shade ink. Not stored, not a setting. */
export const CAST32 = 8;
export const CAST_ID = "cast:";
/** A caster's box is padded by this many px, so a dirty rect covers every shaded px. */
const PAD = 1;
const NO_ALPHA = 0;
const NO_POINT: readonly [number, number] = [0, 0];
function inside(s: Shadow, x: number, y: number): boolean {
  if (s[0] === "e") {
    return ((x - s[1]) / s[3]) ** 2 + ((y - s[2]) / s[4]) ** 2 <= 1;
  }
  let odd = false;
  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
    const [xi, yi] = s[1][i] ?? NO_POINT;
    const [xj, yj] = s[1][j] ?? NO_POINT;
    odd = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !odd : odd;
  }
  return odd;
}
const corners = (s: Shadow): readonly (readonly [number, number])[] => (s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1]);
/** A shape's world-px box [x0, y0, x1, y1]. */
function box(c: Caster, s: Shadow): Rect {
  const pts = corners(s), xs = pts.map((p) => c.x + p[0]), ys = pts.map((p) => c.y + p[1]);
  return [Math.floor(Math.min(...xs)), Math.floor(Math.min(...ys)), Math.ceil(Math.max(...xs)), Math.ceil(Math.max(...ys))];
}
const overlap = (a: Rect, b: Rect): boolean => a[2] > b[0] && a[0] < b[2] && a[3] > b[1] && a[1] < b[3];
const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));
/** The multiply raster of the world rect (x0, y0, w, h): every pixel whose centre is inside a shape gets the shade ink at the cast alpha; overlaps keep the one alpha, so shadows merge and never stack. */
export function castRaster(casters: readonly Caster[], x0: number, y0: number, w: number, h: number): Rgba {
  const out: Rgba = { w, h, data: new Uint8ClampedArray(w * h * 4) };
  const alpha = Math.min(SHADE.alphaMax, CAST32 * SHADE.alphaPer32);
  for (const c of casters) {
    for (const s of c.shapes) {
      const [bx0, by0, bx1, by1] = box(c, s);
      const xa = Math.max(bx0, x0), ya = Math.max(by0, y0), bw = Math.max(0, Math.min(bx1, x0 + w) - xa), bh = Math.max(0, Math.min(by1, y0 + h) - ya);
      for (let n = 0; n < bw * bh; n += 1) {
        const x = xa + (n % bw), y = ya + Math.floor(n / bw), i = ((y - y0) * w + (x - x0)) * 4;
        if (!inside(s, x + 0.5 - c.x, y + 0.5 - c.y) || (out.data[i + 3] ?? NO_ALPHA) >= alpha) {
          continue;
        }
        out.data.set([...SHADE.ink, alpha], i);
      }
    }
  }
  return out;
}
/** One chunk of the cast layer: its pixels and where it sits. */
export type CastChunk = { readonly id: string; readonly pixels: Pixels; readonly x: number; readonly y: number; readonly overlay: Overlay };
/** The cast layer of a map: one multiply raster per 16 x 16-tile chunk that a caster's shadow reaches; rebuilt whole when the caster list changes (placements are static in play). */
export function castChunks(casters: readonly Caster[], cols: number, rows: number, tileW: number, tileH: number, rev: number): CastChunk[] {
  const out: CastChunk[] = [];
  for (let cy = 0; cy * CHUNK < rows; cy += 1) {
    for (let cx = 0; cx * CHUNK < cols; cx += 1) {
      const x = cx * CHUNK * tileW, y = cy * CHUNK * tileH, w = (Math.min(cols, (cx + 1) * CHUNK) - cx * CHUNK) * tileW, h = (Math.min(rows, (cy + 1) * CHUNK) - cy * CHUNK) * tileH;
      const rect: Rect = [x - PAD, y - PAD, x + w + PAD, y + h + PAD];
      const near = casters.filter((c) => meets(c, rect));
      if (near.length === 0) {
        continue;
      }
      const pixels = castRaster(near, x, y, w, h), id = `${CAST_ID}${rev}~${cx},${cy}`;
      out.push({ id, pixels, x, y, overlay: { band: "fxGround", sheet: { id, columns: 1, fw: w, fh: h }, x, y, op: "multiply" } });
    }
  }
  return out;
}
