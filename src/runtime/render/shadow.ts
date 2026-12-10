import type { Pixels } from "./bakes.ts";
import type { Overlay } from "./types.ts";
/** A sprite's shadow shape in asset px from the foot (project-format r43). The reader checks it; Render trusts it. */
export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
/** A shadow stamp: its pixels and the offset of its top-left from the foot, in whole px. */
export type Stamp = { readonly pixels: Pixels; readonly ox: number; readonly oy: number };
/** Strengths are engine constants, whole 32nds (DSK D4): the unit contact multiply is 12/32 in the shade ink. Not stored, not a setting. */
export const SHADE = { contact32: 12, ink: [30, 20, 36], alphaPer32: 8, alphaMax: 255 } as const;
export const SHADOW_ID = "shadow:";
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
/** The union of the shapes as one multiply stamp: every pixel whose centre is inside a shape gets the shade ink at the contact alpha. No shapes gives null. */
export function stampOf(shapes: readonly Shadow[]): Stamp | null {
  const pts = shapes.flatMap(corners);
  if (pts.length === 0) {
    return null;
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const ox = Math.floor(Math.min(...xs));
  const oy = Math.floor(Math.min(...ys));
  const w = Math.ceil(Math.max(...xs)) - ox;
  const h = Math.ceil(Math.max(...ys)) - oy;
  const data = new Uint8ClampedArray(w * h * 4);
  const alpha = Math.min(SHADE.alphaMax, SHADE.contact32 * SHADE.alphaPer32);
  for (let i = 0; i < w * h; i += 1) {
    const x = ox + (i % w) + 0.5;
    const y = oy + Math.floor(i / w) + 0.5;
    if (shapes.some((s) => inside(s, x, y))) {
      data.set([...SHADE.ink, alpha], i * 4);
    }
  }
  return { pixels: { w, h, data }, ox, oy };
}
/** The contact overlay for one stamp: multiply, in fxGround (under the standing things), at the foot rounded to whole px. */
export function contactOverlay(id: string, stamp: Stamp, foot: { readonly x: number; readonly y: number }): Overlay {
  return { band: "fxGround", sheet: { id, columns: 1, fw: stamp.pixels.w, fh: stamp.pixels.h }, x: Math.round(foot.x) + stamp.ox, y: Math.round(foot.y) + stamp.oy, op: "multiply" };
}
