import { cleanEdgeCanRotate, cleanEdgeRotate } from "../../art/clean-edge.ts";
import type { Pixels } from "./bakes.ts";
import { brightPixels, type Ramps } from "./fx-light.ts";
export const LOOK = { outlineOverPx: 6, cacheBytes: 16 * 2 ** 20, buckets: 16, liteBuckets: 8, up: 3 } as const;
export const lookBox = (fw: number, fh: number, look: string): { w: number; h: number; ox: number; oy: number } => {
  let w = fw, h = fh, ox = 0, oy = 0; if (/(?:^|\|)[rnc]\d/.test(look)) { const s = Math.ceil(Math.hypot(fw, fh)); ox = (s - fw) / 2; oy = (s - fh) / 2; w = s; h = s; } if (/(?:^|\|)ol#/.test(look)) { ox += 1; oy += 1; w += 2; h += 2; } return { w, h, ox, oy };
};
export const lookSize = (fw: number, fh: number, look: string): { w: number; h: number } => { const b = lookBox(fw, fh, look); return { w: b.w, h: b.h }; };
export const turnTag = (deg: number | undefined, lite: boolean, clean = false): string | null => {
  if (typeof deg !== "number" || !Number.isFinite(deg)) {
    return null;
  }
  const n = lite ? LOOK.liteBuckets : LOOK.buckets, b = ((Math.round(deg / (360 / n)) % n) + n) % n;
  return b === 0 ? null : lite ? `n${b * 2}` : clean ? `c${b}` : `r${b}`;
};
export const lookId = (id: string, frame: number, fw: number, fh: number, look: string): string => `${id}~fx${frame}~${fw}x${fh}~${look}`;
export const rgbOf = (arg: string): [number, number, number] | null => { const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(arg); if (m?.[1] === undefined) return null; const h = m[1].length === 3 ? `${m[1][0]}${m[1][0]}${m[1][1]}${m[1][1]}${m[1][2]}${m[1][2]}` : m[1], n = Number.parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const hexOf = rgbOf;
const pix = (p: Pixels, x: number, y: number): number => { if (x < 0 || y < 0 || x >= p.w || y >= p.h) return 0; const i = (y * p.w + x) * 4, a = p.data[i + 3] ?? 0; return a === 0 ? 0 : ((((p.data[i] ?? 0) << 24) | ((p.data[i + 1] ?? 0) << 16) | ((p.data[i + 2] ?? 0) << 8) | a) >>> 0); };
const put = (data: Uint8ClampedArray, i: number, c: number): void => { data[i] = c >>> 24; data[i + 1] = (c >>> 16) & 255; data[i + 2] = (c >>> 8) & 255; data[i + 3] = c & 255; };
const scale3x = (src: Pixels): Pixels => {
  const w = src.w * LOOK.up, h = src.h * LOOK.up, data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < src.h; y += 1) for (let x = 0; x < src.w; x += 1) {
    const B = pix(src, x, y - 1), D = pix(src, x - 1, y), E = pix(src, x, y), F = pix(src, x + 1, y), H = pix(src, x, y + 1), A = pix(src, x - 1, y - 1), C = pix(src, x + 1, y - 1), G = pix(src, x - 1, y + 1), I = pix(src, x + 1, y + 1);
    const e = [E, E, E, E, E, E, E, E, E];
    if (B !== H && D !== F) { e[0] = D === B ? D : E; e[1] = (D === B && E !== C) || (B === F && E !== A) ? B : E; e[2] = B === F ? F : E; e[3] = (D === B && E !== G) || (D === H && E !== A) ? D : E; e[5] = (B === F && E !== I) || (H === F && E !== C) ? F : E; e[6] = D === H ? D : E; e[7] = (D === H && E !== I) || (H === F && E !== G) ? H : E; e[8] = H === F ? F : E; }
    for (let k = 0; k < 9; k += 1) put(data, ((y * LOOK.up + ((k / 3) | 0)) * w + x * LOOK.up + (k % 3)) * 4, e[k] ?? E);
  }
  return { w, h, data };
};
const turned = (src: Pixels, tag: string): Pixels => {
  if (tag.startsWith("c")) {
    const input = { w: src.w, h: src.h, rgba: src.data };
    const degrees = Number(tag.slice(1)) * 22.5;
    if (cleanEdgeCanRotate(input, degrees, LOOK.up)) {
      const rot = cleanEdgeRotate(input, degrees, LOOK.up);
      return { w: rot.w, h: rot.h, data: rot.rgba };
    }
  }
  const rad = Number(tag.slice(1)) * 22.5 * Math.PI / 180, up = tag.startsWith("r") || tag.startsWith("c"), big = up ? scale3x(src) : src, mul = up ? LOOK.up : 1, side = Math.ceil(Math.hypot(src.w, src.h)), data = new Uint8ClampedArray(side * side * 4), cs = Math.cos(rad), sn = Math.sin(rad);
  for (let y = 0; y < side; y += 1) for (let x = 0; x < side; x += 1) { const dx = x + 0.5 - side / 2, dy = y + 0.5 - side / 2; put(data, (y * side + x) * 4, pix(big, Math.floor((cs * dx + sn * dy + src.w / 2) * mul), Math.floor((-sn * dx + cs * dy + src.h / 2) * mul))); }
  return { w: side, h: side, data };
};
const ring = (src: Pixels, colour: string): Pixels => {
  const w = src.w + 2, h = src.h + 2, data = new Uint8ClampedArray(w * h * 4), c = hexOf(colour) ?? [255, 255, 255];
  for (let y = 0; y < src.h; y += 1) for (let x = 0; x < src.w; x += 1) { const j = (y * src.w + x) * 4; if ((src.data[j + 3] ?? 0) === 0) continue; const o = ((y + 1) * w + x + 1) * 4; data[o] = src.data[j] ?? 0; data[o + 1] = src.data[j + 1] ?? 0; data[o + 2] = src.data[j + 2] ?? 0; data[o + 3] = src.data[j + 3] ?? 0; }
  for (let y = 0; y < src.h; y += 1) for (let x = 0; x < src.w; x += 1) { const j = (y * src.w + x) * 4; if ((src.data[j + 3] ?? 0) === 0) continue; for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]] as const) { const p = ((y + 1 + dy) * w + x + 1 + dx) * 4; if ((data[p + 3] ?? 0) !== 0) continue; data[p] = c[0]; data[p + 1] = c[1]; data[p + 2] = c[2]; data[p + 3] = 255; } }
  return { w, h, data };
};
export function recolour(src: Pixels, arg: string, ramps: Ramps | undefined): Pixels {
  if (arg === "bright") return brightPixels(src, ramps);
  const data = new Uint8ClampedArray(src.data), c = arg === "white" ? [255, 255, 255] : arg === "black" ? [0, 0, 0] : hexOf(arg) ?? [255, 255, 255];
  for (let i = 0; i < data.length; i += 4) { if ((data[i + 3] ?? 0) === 0) continue; data[i] = c[0] ?? 255; data[i + 1] = c[1] ?? 255; data[i + 2] = c[2] ?? 255; }
  return { w: src.w, h: src.h, data };
}
/** Law 12: a look id always carries its tags, so a missing tag list reads as no tags. */
const NO_TAGS = "";
type Source = (sheetId: string, frame: number, fw: number, fh: number) => Pixels | undefined;
export function lookPixels(id: string, source: Source, ramps: Ramps | undefined): Pixels | undefined {
  const m = /^(.*)~fx(\d+)~(\d+)x(\d+)~(.+)$/.exec(id); if (m === null) return undefined;
  const fw = Number(m[3]), fh = Number(m[4]), src = source(m[1] ?? "", Number(m[2]), fw, fh); if (src === undefined || src.w !== fw || src.h !== fh) return undefined;
  let img = src;
  for (const tag of (m[5] ?? NO_TAGS).split("|")) {
    if (/^[rnc]\d+$/.test(tag)) {
      img = turned(img, tag);
    } else if (tag.startsWith("tn#")) {
      img = recolour(img, tag.slice(2), ramps);
    } else if (tag.startsWith("hw:")) {
      img = recolour(img, tag.slice(3), ramps);
    } else if (tag.startsWith("ol#")) {
      img = ring(img, tag.slice(2));
    }
  }
  return img;
}
/** Law 12 (step-f6b): a tinted stamp takes its ramp's middle stop, index (length - 1) >> 1, so every colour chip, fire included, differs from the plain yellow stamp. */
export const middleStop = (ramp: readonly string[]): string | undefined => ramp[(ramp.length - 1) >> 1];
export const pieceLook = (fw: number, fh: number, outline: string | undefined, blend: string | undefined, angle: number | undefined, ramp: readonly string[] | null, lite: boolean, hw: string | null, tint = false): string | undefined => {
  const tags: string[] = []; const turn = turnTag(angle, lite); if (turn !== null) tags.push(turn);
  const mid = tint && ramp !== null ? middleStop(ramp) : undefined;
  if (mid !== undefined) {
    tags.push(`tn${mid}`);
  }
  if (hw !== null) {
    tags.push(`hw:${hw}`);
  }
  if (blend !== "add" && (outline === "on" || (outline === "auto" && (fw > LOOK.outlineOverPx || fh > LOOK.outlineOverPx)))) tags.push(`ol${ramp?.[0] ?? "#000000"}`);
  return tags.length > 0 ? tags.join("|") : undefined;
};
