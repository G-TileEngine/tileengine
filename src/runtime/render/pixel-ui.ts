import type { Pixels } from "./bakes.ts";

export type Rgba = readonly [number, number, number, number];
export const STYLE_BIBLE = {
  contact: [6, 8, 14, 165] as Rgba, outline: [10, 11, 20, 255] as Rgba, dmgShadow: [120, 30, 20, 255] as Rgba,
  dmgImpact: [255, 255, 255, 255] as Rgba, dmgRise: [255, 214, 90, 255] as Rgba, badgePlate: [10, 22, 34, 225] as Rgba,
  badgeGold: [248, 204, 72, 255] as Rgba, badgeCyan: [72, 244, 255, 200] as Rgba, badgeFill: [255, 236, 110, 255] as Rgba,
  badgeOutline: [20, 50, 70, 255] as Rgba, barPlate: [12, 15, 24, 225] as Rgba, eliteBorder: [214, 170, 70, 255] as Rgba,
  eliteFill: [232, 56, 66, 255] as Rgba, eliteHi: [255, 130, 136, 255] as Rgba, chipTail: [255, 240, 200, 255] as Rgba,
  allyBorder: [48, 120, 140, 255] as Rgba, allyFill: [56, 214, 222, 255] as Rgba, allyHi: [170, 252, 255, 255] as Rgba, notch: [12, 15, 24, 170] as Rgba,
} as const;
const NO_ROW = 0, SPACE = " ", BLANK_GLYPH: readonly number[] = [0, 0, 0, 0, 0, 0, 0];
export const GLYPHS_5X7: Readonly<Record<string, readonly number[]>> = {
  "0": [14, 17, 19, 21, 25, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 2, 4, 8, 31], "3": [30, 1, 1, 14, 1, 1, 30], "4": [2, 6, 10, 18, 31, 2, 2],
  "5": [31, 16, 30, 1, 1, 17, 14], "6": [6, 8, 16, 30, 17, 17, 14], "7": [31, 1, 2, 4, 8, 8, 8], "8": [14, 17, 17, 14, 17, 17, 14], "9": [14, 17, 17, 15, 1, 1, 14],
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 19, 17, 17, 14], H: [17, 17, 17, 31, 17, 17, 17], I: [31, 4, 4, 4, 4, 4, 31], J: [7, 2, 2, 2, 18, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 25, 21, 19, 19, 17], O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], X: [17, 17, 10, 4, 10, 17, 17], Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31], "!": [4, 4, 4, 4, 4, 0, 4], "-": [0, 0, 0, 31, 0, 0, 0], "+": [0, 4, 4, 31, 4, 4, 0], ".": [0, 0, 0, 0, 0, 0, 4],
  ",": [0, 0, 0, 0, 0, 4, 8], ":": [0, 4, 0, 0, 0, 4, 0], "?": [14, 17, 2, 4, 4, 0, 4], " ": BLANK_GLYPH,
};
const blank = (w: number, h: number): Pixels => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
function putRect(px: Pixels, x0: number, y0: number, w: number, h: number, rgba: Rgba): void {
  const x1 = Math.min(px.w, x0 + w), y1 = Math.min(px.h, y0 + h);
  for (let y = Math.max(0, y0); y < y1; y += 1) {
    for (let x = Math.max(0, x0); x < x1; x += 1) px.data.set(rgba, (y * px.w + x) * 4);
  }
}
export const measurePxText = (text: string, scale: number): { readonly w: number; readonly h: number } => {
  const s = Math.max(1, Math.round(scale));
  return text.length === 0 ? { w: 0, h: 0 } : { w: (text.length * 6 - 1) * s, h: 7 * s };
};
export function drawPxText(px: Pixels, text: string, ox: number, oy: number, scale: number, fill: Rgba, outline: Rgba = STYLE_BIBLE.outline, shadow?: Rgba): void {
  const s = Math.max(1, Math.round(scale)), up = text.toUpperCase();
  const plot = (dx: number, dy: number, sz: number, rgba: Rgba): void => {
    for (let i = 0; i < up.length; i += 1) {
      const ch = up[i] ?? SPACE, rows = Object.hasOwn(GLYPHS_5X7, ch) ? GLYPHS_5X7[ch] ?? BLANK_GLYPH : BLANK_GLYPH;
      for (let r = 0; r < 7; r += 1) {
        const bits = rows[r] ?? NO_ROW;
        for (let c = 0; c < 5; c += 1) {
          if ((bits & (1 << (4 - c))) === 0) continue;
          putRect(px, ox + (i * 6 + c) * s + dx, oy + r * s + dy, sz, sz, rgba);
        }
      }
    }
  };
  for (const [dx, dy, sz, col] of [...(shadow === undefined ? [] : [[0, 0, s * 3, shadow] as const]), [-s, -s, s * 3, outline] as const, [0, 0, s, fill] as const]) plot(dx, dy, sz, col);
}
export function bakeDamagePop(text: string, impact: boolean): Pixels {
  const s = impact ? 4 : 3, sz = measurePxText(text, s), px = blank(sz.w + s * 3, sz.h + s * 3);
  drawPxText(px, text, s, s, s, impact ? STYLE_BIBLE.dmgImpact : STYLE_BIBLE.dmgRise, STYLE_BIBLE.outline, STYLE_BIBLE.dmgShadow);
  return px;
}
export function bakeCalloutBadge(text: string, plated: boolean, scale = 2): Pixels {
  const s = Math.max(1, Math.round(scale)), sz = measurePxText(text, s), padX = plated ? 8 : s * 2, padY = plated ? 6 : s * 2, w = sz.w + padX * 2, h = sz.h + padY * 2, px = blank(w, h);
  if (plated) {
    putRect(px, 0, 0, w, h, STYLE_BIBLE.badgeGold);
    putRect(px, 2, 2, w - 4, h - 4, STYLE_BIBLE.badgePlate);
    for (const [rx, ry, rw, rh] of [[3, 3, w - 6, 1], [3, h - 4, w - 6, 1], [3, 3, 1, h - 6], [w - 4, 3, 1, h - 6]] as const) putRect(px, rx, ry, rw, rh, STYLE_BIBLE.badgeCyan);
  }
  drawPxText(px, text, padX, padY, s, STYLE_BIBLE.badgeFill, STYLE_BIBLE.badgeOutline);
  return px;
}
export function bakeHpBar(hp: number, maxHp: number, tailHp: number, kind: "elite" | "ally", w = kind === "elite" ? 20 : 16, h = 4): Pixels {
  const px = blank(w, h), inner = Math.max(1, w - 2), cap = Math.max(1, maxHp), fillW = Math.max(0, Math.min(inner, Math.round((hp / cap) * inner))), tailW = Math.max(fillW, Math.min(inner, Math.round((tailHp / cap) * inner)));
  putRect(px, 0, 0, w, h, kind === "elite" ? STYLE_BIBLE.eliteBorder : STYLE_BIBLE.allyBorder);
  putRect(px, 1, 1, w - 2, h - 2, STYLE_BIBLE.barPlate);
  putRect(px, 1 + fillW, 1, Math.max(0, tailW - fillW), h - 2, STYLE_BIBLE.chipTail);
  putRect(px, 1, 1, fillW, h - 2, kind === "elite" ? STYLE_BIBLE.eliteFill : STYLE_BIBLE.allyFill);
  putRect(px, 1, 1, fillW, 1, kind === "elite" ? STYLE_BIBLE.eliteHi : STYLE_BIBLE.allyHi);
  if (kind === "elite" && inner >= 8) {
    for (let q = 1; q <= 3; q += 1) putRect(px, 1 + Math.round((inner * q) / 4), 1, 1, h - 2, STYLE_BIBLE.notch);
  }
  return px;
}
export function bakeContactEllipse(w: number, h: number): Pixels {
  const px = blank(w, h), rx = w / 2, ry = h / 2;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = (x + 0.5 - rx) / rx, dy = (y + 0.5 - ry) / ry;
      if (dx * dx + dy * dy > 1) continue;
      px.data.set(STYLE_BIBLE.contact, (y * w + x) * 4);
    }
  }
  return px;
}
