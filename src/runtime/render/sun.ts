import type { Pixels } from "./bakes.ts";
import type { DrawList } from "./types.ts";

/** F3c-b sunny look (CEO PORT ruling, 10 Dec): the r6b checkpoint's b2 sun glow and vignette, b3 wash and b4/b5 dithered shafts (style_b6b.py), plus the U3 sky band.
 * Keyed only to the view: x and y are view tiles from the view's top-left (r6b's u and v + 1); the vignette is placed by fractions of the view. Nothing is stored. */
export const GLOW = { radius: 3.2, gain: 0.18, ink: [60, 36, -10], inkScale: 0.8 } as const;
/** r6b's vignette centre (6.5, 5.4) and radii (6.5, 6.0) on its 12 x 11-tile view, as fractions of the view. */
export const VIGNETTE = { cx: 6.5 / 12, cy: 5.4 / 11, rx: 6.5 / 12, ry: 6 / 11, from: 0.55, to: 1.15, dim: 0.2, ink: [6, -3, 12] } as const;
export const WASH = { corner: 0.9, sx: 0.8, sy: 1.05, radius: 3.6, band: 0.5, bandAt: 0.6, bandWidth: 1.5, fade: 6.5, gain: 0.06, ink: [14, 8, -6] } as const;
/** Shaft bands are (centre, width, strength) across the light; `dir` is the light's slant, `top` the first lit row in view tiles. */
export const SHAFT = { dir: [0.8, 0.6], bands: [[0.7, 0.32, 0.5], [2.6, 0.42, 0.42], [4.3, 0.26, 0.3]], fade: 4.2, top: 0.64, gain: 1.05, ink: [30, 22, 4] } as const;
/** U3: one tile tall, 8 steps, step k keeps 16 - 2k sixteenths of the 4 x 4 Bayer cells, alpha 6/32. */
export const SKY = { steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] } as const;
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
export const BAYER_N = 16;
/** Rounding step 1: each field is rounded to 1/QUANT after exp and hypot (glow, vignette and wash to the nearest step, the shaft field up, so a Bayer cell lights exactly when the field is above it), so later maths is plain IEEE and the same on every device. */
export const QUANT = 2 ** 16;
/** Rounding step 2: the output is rounded half to even (numpy rint), then clamped to 0-255. */
export const rint = (x: number): number => {
  const r = Math.round(x);
  return r - x === 0.5 && r % 2 !== 0 ? r - 1 : r;
};
/** Fallbacks for typed-array reads: no value adds nothing, no scale keeps the pixel. */
const NONE = 0, SAME = 1;
const q = (x: number): number => Math.round(x * QUANT) / QUANT;
const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
const smooth = (e0: number, e1: number, x: number): number => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
/** Per art pixel: m scales every channel, o adds per channel, flags bit 1 = may take a shaft, bit 2 = sky band. Bound (Law 13): one set per view, 34 B per art px. */
export type SunTables = { readonly w: number; readonly h: number; readonly m: Float64Array; readonly o: Float64Array; readonly flags: Uint8Array };
export const SHAFT_BIT = 1;
export const SKY_BIT = 2;

/** Rows j0 to j1 of the look's rounded fields (glow, vignette, wash) and flags, each px handed to `put` with its index. */
function sunRows(w: number, h: number, tileW: number, tileH: number, sky: boolean, j0: number, j1: number, put: (at: number, sun: number, vig: number, wash: number, f: number) => void): void {
  const vw = w / tileW, vh = h / tileH;
  const [da, db] = SHAFT.dir;
  for (let j = j0; j < j1; j += 1) {
    for (let i = 0; i < w; i += 1) {
      const x = (i + 0.5) / tileW, y = (j + 0.5) / tileH, at = j * w + i, p = da * x - db * y, t = db * x + da * y;
      const sun = q(Math.exp(-Math.hypot(x, y) / GLOW.radius));
      const vig = q(smooth(VIGNETTE.from, VIGNETTE.to, Math.hypot((x - VIGNETTE.cx * vw) / (VIGNETTE.rx * vw), (y - VIGNETTE.cy * vh) / (VIGNETTE.ry * vh))));
      const wash = q(clamp01(WASH.corner * Math.exp(-Math.hypot(WASH.sx * x, WASH.sy * y) / WASH.radius) + WASH.band * Math.exp(-(((p - WASH.bandAt) / WASH.bandWidth) ** 2)) * Math.exp(-t / WASH.fade)));
      let lit = 0;
      for (const [c, width, a] of SHAFT.bands) lit += a * Math.exp(-(((p - c) / width) ** 2));
      const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0, cell = BAYER[(j % 4) * 4 + (i % 4)] ?? NONE;
      const band = sky && j < tileH && cell < BAYER_N - SKY.keep * Math.floor((SKY.steps * j) / tileH) ? SKY_BIT : 0;
      put(at, sun, vig, wash, (cell / BAYER_N < shaft ? SHAFT_BIT : 0) | band);
    }
  }
}
/** One px's scale m (returned) and offsets o (written at o[k0..k0 + 2]) from its fields, in r6b's order. */
const chainOf = (sun: number, vig: number, wash: number, o: Float64Array, k0: number): number => {
  const kv = 1 - VIGNETTE.dim * vig, kw = 1 + WASH.gain * wash;
  for (let k = 0; k < 3; k += 1) o[k0 + k] = ((GLOW.ink[k] ?? NONE) * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * vig) * kw + (WASH.ink[k] ?? NONE) * wash;
  return (1 + GLOW.gain * sun) * kv * kw;
};
export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean): SunTables {
  const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h);
  sunRows(w, h, tileW, tileH, sky, 0, h, (at, sun, vig, wash, f) => {
    m[at] = chainOf(sun, vig, wash, o, at * 3);
    flags[at] = f;
  });
  return { w, h, m, o, flags };
}

/** F3c-b2 (QA must-fix 1): the same tables packed, SUN_PACK_B bytes per art px. Each px is two 32-bit words holding its three rounded fields as integers of 1/QUANT (FIELD values each, glow and the low LOW of the vignette in the first) and its flags; m and o are recomputed from them by chainOf, so the bytes equal sunTables'. `row` is how far a sliced build has got. */
export type SunPack = { readonly w: number; readonly h: number; readonly tileW: number; readonly tileH: number; readonly sky: boolean; readonly v: Uint32Array; row: number };
export const SUN_PACK_B = 8;
/** 2^17 values per field (0 to QUANT inclusive); three fields and two flag bits use 53 of the 64 bits. */
export const FIELD = 2 ** 17;
const BITS = Math.log2(FIELD), LOW_BITS = BITS - 2, UP = BITS - LOW_BITS, LOW = 2 ** LOW_BITS, HIGH = 2 ** UP;
export const sunPackStart = (w: number, h: number, tileW: number, tileH: number, sky: boolean): SunPack => ({ w, h, tileW, tileH, sky, v: new Uint32Array(w * h * 2), row: 0 });
/** Builds the next rows, checking `spent()` after each; true once every row is built. */
export function sunPackRows(p: SunPack, spent: () => boolean): boolean {
  while (p.row < p.h) {
    sunRows(p.w, p.h, p.tileW, p.tileH, p.sky, p.row, p.row + 1, (at, sun, vig, wash, f) => {
      p.v[at * 2] = sun * QUANT + ((vig * QUANT) % LOW) * FIELD;
      p.v[at * 2 + 1] = Math.floor((vig * QUANT) / LOW) + (wash * QUANT + f * FIELD) * HIGH;
    });
    p.row += 1;
    if (spent()) {
      break;
    }
  }
  return p.row === p.h;
}

/** A list with no standing cmds (`DrawList.stand` is added only when non-empty). */
const NO_STAND: readonly number[] = [];

/** The "on top" mask, from this frame's draw list (UX Q2b): a pixel is 1 where a standing object or unit (`stand`) is the last base draw, 0 under ground and above-unit tiles (trees). Off the map (outside `map`, view px x0, y0, x1, y1) is 1: no shafts on the letterbox. */
export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number], stand: Set<number> = new Set()): void {
  const [mx0, my0, mx1, my1] = map;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) out[y * w + x] = x < mx0 || y < my0 || x >= mx1 || y >= my1 ? 1 : 0;
  }
  /** QA (F3c-b1 note): the caller passes one Set it reuses every frame (the driver does), refilled here; it never holds more than this list's standing cmds. */
  stand.clear();
  for (const at of list.stand ?? NO_STAND) {
    stand.add(at);
  }
  for (let i = list.stand?.[0] ?? list.cmds.length; i < list.cmds.length; i += 1) {
    const cmd = list.cmds[i];
    if (cmd === undefined || cmd.band !== "base" || cmd.rects !== undefined) continue;
    const px = alpha(cmd.sheet), x0 = Math.max(0, Math.ceil(cmd.dx)), x1 = Math.min(w, Math.ceil(cmd.dx + cmd.dw)), y0 = Math.max(0, Math.ceil(cmd.dy)), y1 = Math.min(h, Math.ceil(cmd.dy + cmd.dh)), on = stand.has(i) ? 1 : 0;
    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        const u = Math.floor(((x - cmd.dx) * cmd.sw) / cmd.dw), sx = cmd.sx + (cmd.flipX ? cmd.sw - 1 - u : u), sy = cmd.sy + Math.floor(((y - cmd.dy) * cmd.sh) / cmd.dh);
        if (px === undefined || (px.data[(sy * px.w + sx) * 4 + 3] ?? NONE) > 0) {
          out[y * w + x] = on;
        }
      }
    }
  }
}

/** One px of the chain: shafts only where `top` is 0, then the sky band, then rounding step 2. */
const apply1 = (rgba: Uint8ClampedArray, at: number, m0: number, os: Float64Array, k0: number, f: number, top: Uint8Array): void => {
  const shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0, sky = (f & SKY_BIT) !== 0, keep = 1 - SKY.alpha;
  const m = m0 * (shaft ? SHAFT.gain : SAME) * (sky ? keep : SAME);
  for (let k = 0; k < 3; k += 1) {
    const o0 = os[k0 + k] ?? NONE, o1 = shaft ? o0 * SHAFT.gain + (SHAFT.ink[k] ?? NONE) : o0, o = sky ? o1 * keep + (SKY.ink[k] ?? NONE) * SKY.alpha : o1;
    rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
  }
};
/** Applies the chain in place to one composed RGBA view. */
export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array): void {
  for (let at = 0; at < t.w * t.h; at += 1) apply1(rgba, at, t.m[at] ?? SAME, t.o, at * 3, t.flags[at] ?? NONE, top);
}
/** The same from a pack: each px's fields are unpacked and m and o recomputed (os is one px's three offsets, reused). */
export function sunApplyPacked(rgba: Uint8ClampedArray, p: SunPack, top: Uint8Array, os: Float64Array): void {
  for (let at = 0; at < p.w * p.h; at += 1) {
    const a = p.v[at * 2] ?? NONE, b = p.v[at * 2 + 1] ?? NONE, sun = a & (FIELD - 1), vig = (a >>> BITS) | ((b & (HIGH - 1)) << LOW_BITS), wash = (b >>> UP) & (FIELD - 1);
    apply1(rgba, at, chainOf(sun / QUANT, vig / QUANT, wash / QUANT, os, 0), os, 0, b >>> (BITS + UP), top);
  }
}
