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
/** U3: one tile tall, 8 solid horizontal steps by row, step k at alpha 6/32 x (16 - 2k) / 16 (the share of cells U3's Bayer kept), so each row is one flat tint. */
export const SKY = { steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] } as const;
/** M1-2a stepped shafts: a shaft band's share of the light (the field 0 to 1 across a band) is cut into 3 levels; level l takes l/3 of the shaft's gain and ink, so each band is 3 flat nested strips, brightest in its middle. */
export const SHAFT_LEVELS = 3;
/** The shaft field peaks near 0.36 in every view, so the 3 levels span 0 to 3/8: level l starts at l x 1/8. */
export const SHAFT_PEAK = 3 / 8;
/** U3's Bayer kept sixteenths: the sky step's strength is measured in these. */
const SIXTEENTHS = 16;
/** Rounding step 1: each field is rounded to 1/QUANT after exp and hypot (glow, vignette and wash to the nearest step, the shaft field up), so later maths is plain IEEE and the same on every device. */
export const QUANT = 2 ** 16;
/** Rounding step 2: the output is rounded half to even (numpy rint), then clamped to 0-255. */
export const rint = (x: number): number => {
  const r = Math.round(x);
  return r - x === 0.5 && r % 2 !== 0 ? r - 1 : r;
};
/** Fallbacks for typed-array reads: no value adds nothing, no scale keeps the pixel. */
const NONE = 0, SAME = 1;
/** A list with no standing cmds (`DrawList.stand` is added only when non-empty). */
const NO_STAND: readonly number[] = [];
const q = (x: number): number => Math.round(x * QUANT) / QUANT;
const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
const smooth = (e0: number, e1: number, x: number): number => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
/** Per art pixel: m scales every channel, o adds per channel, flags bits 1-2 = shaft level 0-3, bits 3-6 = sky strength in sixteenths (0 = no sky band). Bound (Law 13): one set per view, 34 B per art px. */
export type SunTables = { readonly w: number; readonly h: number; readonly m: Float64Array; readonly o: Float64Array; readonly flags: Uint8Array };
/** M1-2b time-of-day regimes (project-format r47 lighting): engine constants, never stored. Each regime scales the day chain's glow, wash, vignette and shaft gain and ink, sets the sky band's ink and alpha, then tones every channel (x tone + add) before rounding step 2. "day" is the identity, so it draws exactly the M1-2a look. */
export const LIGHTING_REGIMES = ["day", "morning", "evening", "night"] as const;
export type Lighting = (typeof LIGHTING_REGIMES)[number];
/** Law 12: an absent or unresolved lighting is "day". */
export const LIGHTING_DEFAULT: Lighting = "day";
export type Regime = { readonly glow: number; readonly glowInk: number; readonly wash: number; readonly washInk: number; readonly vig: number; readonly vigInk: number; readonly shaft: number; readonly shaftInk: number; readonly sky: number; readonly skyInk: readonly number[]; readonly tone: readonly number[]; readonly add: readonly number[] };
const DAY_REGIME: Regime = { glow: 1, glowInk: 1, wash: 1, washInk: 1, vig: 1, vigInk: 1, shaft: 1, shaftInk: 1, sky: 1, skyInk: SKY.ink, tone: [1, 1, 1], add: [0, 0, 0] };
/** Morning: a cool, pale early light; shafts a little weaker and cooler, sky paler. */
const MORNING_REGIME: Regime = { glow: 0.8, glowInk: 0.7, wash: 1, washInk: 0.6, vig: 0.8, vigInk: 1, shaft: 0.7, shaftInk: 0.6, sky: 1, skyInk: [226, 236, 255], tone: [0.97, 1, 1.04], add: [4, 6, 8] };
/** Evening: golden hour; warm amber glow and shafts, a warm sky band, corners a little deeper. */
const EVENING_REGIME: Regime = { glow: 1.2, glowInk: 1.3, wash: 1.4, washInk: 1.6, vig: 1.3, vigInk: 1, shaft: 1.3, shaftInk: 1.4, sky: 1.2, skyInk: [255, 196, 140], tone: [1.04, 0.96, 0.84], add: [6, 0, -6] };
/** Night: a darker blue base under cool, faint shafts and a dim blue sky band; the night wash and nightVariant swap come with it (looks.ts, page.ts). */
const NIGHT_REGIME: Regime = { glow: 0.3, glowInk: 0.2, wash: 0.3, washInk: 0.2, vig: 1.6, vigInk: 1, shaft: 0.35, shaftInk: 0.3, sky: 0.6, skyInk: [120, 150, 220], tone: [0.5, 0.56, 0.74], add: [0, 2, 10] };
export const REGIMES: Readonly<Record<Lighting, Regime>> = { day: DAY_REGIME, morning: MORNING_REGIME, evening: EVENING_REGIME, night: NIGHT_REGIME };
/** The regime's index in LIGHTING_REGIMES (the shader's regime uniform); an unknown name is day. */
export const regimeIndex = (lighting: Lighting): number => Math.max(0, LIGHTING_REGIMES.indexOf(lighting));
export const SHAFT_MASK = 3;
export const SKY_SHIFT = 2;

export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean, lighting: Lighting = LIGHTING_DEFAULT): SunTables {
  const R = REGIMES[lighting];
  const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h), vw = w / tileW, vh = h / tileH;
  const [da, db] = SHAFT.dir;
  for (let j = 0; j < h; j += 1) {
    for (let i = 0; i < w; i += 1) {
      const x = (i + 0.5) / tileW, y = (j + 0.5) / tileH, at = j * w + i, p = da * x - db * y, t = db * x + da * y;
      const sun = q(Math.exp(-Math.hypot(x, y) / GLOW.radius));
      const vig = q(smooth(VIGNETTE.from, VIGNETTE.to, Math.hypot((x - VIGNETTE.cx * vw) / (VIGNETTE.rx * vw), (y - VIGNETTE.cy * vh) / (VIGNETTE.ry * vh))));
      const wash = q(clamp01(WASH.corner * Math.exp(-Math.hypot(WASH.sx * x, WASH.sy * y) / WASH.radius) + WASH.band * Math.exp(-(((p - WASH.bandAt) / WASH.bandWidth) ** 2)) * Math.exp(-t / WASH.fade)));
      let lit = 0;
      for (const [c, width, a] of SHAFT.bands) lit += a * Math.exp(-(((p - c) / width) ** 2));
      const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0;
      const level = Math.min(SHAFT_LEVELS, Math.floor((shaft * SHAFT_LEVELS) / SHAFT_PEAK));
      const kv = 1 - VIGNETTE.dim * R.vig * vig, kw = 1 + WASH.gain * R.wash * wash;
      m[at] = (1 + GLOW.gain * R.glow * sun) * kv * kw;
      for (let k = 0; k < 3; k += 1) o[at * 3 + k] = ((GLOW.ink[k] ?? NONE) * R.glowInk * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * R.vigInk * vig) * kw + (WASH.ink[k] ?? NONE) * R.washInk * wash;
      const band = sky && j < tileH ? SIXTEENTHS - SKY.keep * Math.floor((SKY.steps * j) / tileH) : 0;
      flags[at] = level | (band << SKY_SHIFT);
    }
  }
  return { w, h, m, o, flags };
}

/** The "on top" mask, from this frame's draw list (UX Q2b): a pixel is 1 where a standing object or unit (`stand`) is the last base draw, 0 under ground and above-unit tiles (trees). Off the map (outside `map`, view px x0, y0, x1, y1) is 1: no shafts on the letterbox. */
export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number], stand: Set<number> = new Set()): void {
  const [mx0, my0, mx1, my1] = map;
  /** EA r6 (phone tables r5, ?cell=48 open 2): off the map 1, on it 0, a row at a time (native fill, not a branch per px). */
  for (let y = 0; y < h; y += 1) {
    out.fill(1, y * w, y * w + w);
    const inMap = y >= my0 && y < my1;
    out.fill(0, y * w + Math.min(w, Math.max(0, Math.ceil(mx0))), inMap ? y * w + Math.max(0, Math.min(w, Math.ceil(mx1))) : y * w);
  }
  /** QA (F3c-b1 note): the caller passes one Set it reuses every frame (the driver does), refilled here; it never holds more than this list's standing cmds. */
  stand.clear();
  for (const at of list.stand ?? NO_STAND) stand.add(at);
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

/** Applies the chain in place to one composed RGBA view: shafts only where `top` is 0, then the sky band, then rounding step 2. */
export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array, lighting: Lighting = LIGHTING_DEFAULT): void {
  const R = REGIMES[lighting];
  for (let at = 0; at < t.w * t.h; at += 1) {
    const f = t.flags[at] ?? NONE, level = top[at] === 0 ? f & SHAFT_MASK : NONE, skyA = (SKY.alpha * R.sky * (f >> SKY_SHIFT)) / SIXTEENTHS, keep = SAME - skyA;
    const gain = SAME + ((SHAFT.gain * R.shaft - SAME) * level) / SHAFT_LEVELS, m = (t.m[at] ?? SAME) * gain * keep;
    for (let k = 0; k < 3; k += 1) {
      const o0 = t.o[at * 3 + k] ?? NONE, o1 = o0 * gain + ((SHAFT.ink[k] ?? NONE) * R.shaftInk * level) / SHAFT_LEVELS, o = (o1 * keep + (R.skyInk[k] ?? NONE) * skyA) * (R.tone[k] ?? SAME) + (R.add[k] ?? NONE);
      rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
    }
  }
}
