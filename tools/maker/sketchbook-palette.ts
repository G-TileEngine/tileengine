import { outlineRgb, PALETTE, rgb as parseHex, type BakedRecipe, type RefUnderlay } from "../../src/art/index.ts";
import { esc } from "./html.ts";
import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
import type { SketchRef } from "./sketchbook-ref.ts";
export const SB_PALETTE_DEFAULTS = {
  defaultGuide: false, thumbPx: 64, guideScale: 2, guideR: 148, guideG: 163, guideB: 184, guideAlpha: 0.35,
  hlR: 255, hlG: 214, hlB: 102, hlA: 0.95, zero: 0, one: 1, rgbaStep: 4, maxByte: 255,
  emptyMsg: "No reference loaded. Tap Change on Sketch to pick a picture.", clearToast: "Reference cleared · Undo",
} as const;
const D = SB_PALETTE_DEFAULTS, NO_STOPS: readonly string[] = [], NO_ROW = "";
const swatchHtml = (stops: readonly string[]): string => '<span class="sb-swatches" aria-hidden="true">' + stops.map((hex) => '<span class="sb-swatch" style="background:' + esc(hex) + '"></span>').join("") + "</span>";
export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null): string {
  if (ref === null) {
    return '<section class="sb-card sb-pal-empty"><p class="sb-pal-msg">' + esc(D.emptyMsg) + '</p></section><div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:pal:goSketch">Go to Sketch</button></div>';
  }
  const ramps = ref.extract.ramps, gw = ref.extract.underlay.w * D.guideScale, gh = ref.extract.underlay.h * D.guideScale;
  const count = String(ramps.length) + (ramps.length === D.one ? " RAMP" : " RAMPS");
  const rows = ramps.map((r, i) => {
    const locked = PALETTE.ramps[r.nearest.ramp] ?? NO_STOPS, on = selectedRamp === i;
    return '<button type="button" class="pick" data-act="sb:pal:ramp:' + String(i) + '" aria-pressed="' + (on ? "true" : "false") + '">' + swatchHtml(r.stops) + '<span class="sb-ramp-arrow" aria-hidden="true">→</span>' + swatchHtml(locked) + '<span class="sb-ramp-name">' + esc(r.nearest.ramp) + "</span></button>";
  }).join("");
  const top = '<div class="sb-pal-top"><figure class="sb-pal-fig"><canvas class="sb-pal-pic" data-sb-pal-pic="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas><figcaption>Dropped picture</figcaption></figure><figure class="sb-pal-fig"><canvas class="sb-pal-guide" data-sb-pal-guide="1" width="' + String(gw) + '" height="' + String(gh) + '"></canvas><figcaption>' + String(ref.extract.underlay.w) + "×" + String(ref.extract.underlay.h) + ' guide</figcaption></figure><button type="button" class="pick" data-act="sb:pal:guide" aria-pressed="' + (guideOn ? "true" : "false") + '"><span>Guide on Sketch</span><span class="sb-guide-state">' + (guideOn ? "On" : "Off") + "</span></button></div>";
  return '<section class="sb-card sb-pal-card"><div class="sb-head"><span class="sb-name">Reference · ' + esc(ref.name) + "</span></div>" + top + '<div class="sb-ramp-head"><span>FROM REFERENCE · ' + esc(count) + '</span><span>NEAREST LOCKED</span></div><div class="sb-ramp-list" role="group" aria-label="Extracted colour ramps">' + rows + '</div></section><div class="sb-bar"><button type="button" class="btn ghost sb-main" data-act="sb:pal:clear">Clear Reference</button></div>';
}
export function mountPaletteCanvases(root: PickerHost, ref: SketchRef | null): void {
  if (ref === null) return;
  const pic = root.querySelector('canvas[data-sb-pal-pic="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
  const pCtx = pic !== null && typeof pic.getContext === "function" ? pic.getContext("2d") : null;
  if (pCtx !== null) {
    drawThumb(pCtx, { w: ref.thumb.w, h: ref.thumb.h, rgba: ref.thumb.rgba, foot: [D.zero, D.zero], k: D.one, shadow: [], warnings: [] }, D.thumbPx);
  }
  const gd = root.querySelector('canvas[data-sb-pal-guide="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
  const gCtx = gd !== null && typeof gd.getContext === "function" ? gd.getContext("2d") : null;
  if (gCtx === null) return;
  const u = ref.extract.underlay, cw = u.w * D.guideScale, ch = u.h * D.guideScale, img = gCtx.createImageData(cw, ch), dst = img.data;
  for (let y = D.zero; y < u.h; y++) {
    const row = u.mask[y] ?? NO_ROW;
    for (let x = D.zero; x < u.w; x++) {
      if (row[x] !== "1") continue;
      for (let dy = D.zero; dy < D.guideScale; dy++) {
        for (let dx = D.zero; dx < D.guideScale; dx++) {
          const i = ((y * D.guideScale + dy) * cw + x * D.guideScale + dx) * D.rgbaStep;
          dst.set([D.guideR, D.guideG, D.guideB, D.maxByte], i);
        }
      }
    }
  }
  gCtx.putImageData(img, D.zero, D.zero);
}
export function drawGuideUnderlay(dst: Uint8ClampedArray, cw: number, ch: number, underlay: RefUnderlay): void {
  if (cw <= D.zero || ch <= D.zero || underlay.w <= D.zero || underlay.h <= D.zero) return;
  const a = Math.round((underlay.alpha > D.zero ? underlay.alpha : D.guideAlpha) * D.maxByte);
  for (let y = D.zero; y < ch; y++) {
    const row = underlay.mask[Math.min(underlay.h - D.one, Math.floor((y * underlay.h) / ch))] ?? NO_ROW;
    for (let x = D.zero; x < cw; x++) {
      if (row[Math.min(underlay.w - D.one, Math.floor((x * underlay.w) / cw))] !== "1") continue;
      const i = (y * cw + x) * D.rgbaStep;
      if ((dst[i + 3] ?? D.zero) > D.zero) continue;
      dst.set([D.guideR, D.guideG, D.guideB, a], i);
    }
  }
}
const rgbKey = (r: number, g: number, b: number): number => (r << 16) | (g << 8) | b;
export function drawRampHighlight(dst: Uint8ClampedArray, baked: BakedRecipe, zoom: number, rampName: string): void {
  const hexes = PALETTE.ramps[rampName];
  if (hexes === undefined) return;
  const hexKey = (h: string): number => rgbKey(...parseHex(h));
  const keys = new Set<number>(hexes.map(hexKey));
  const ol = outlineRgb(rampName);
  keys.add(rgbKey(ol[D.zero], ol[D.one], ol[2]));
  const hit = (x: number, y: number): boolean => {
    if (x < D.zero || y < D.zero || x >= baked.w || y >= baked.h) return false;
    const i = (y * baked.w + x) * D.rgbaStep;
    return (baked.rgba[i + 3] ?? D.zero) > D.zero && keys.has(rgbKey(baked.rgba[i] ?? D.zero, baked.rgba[i + D.one] ?? D.zero, baked.rgba[i + 2] ?? D.zero));
  };
  const cw = baked.w * zoom, paint = (x: number, y: number): void => {
    const i = (y * cw + x) * D.rgbaStep, inv = D.one - D.hlA;
    dst[i] = Math.round((dst[i] ?? D.zero) * inv + D.hlR * D.hlA);
    dst[i + D.one] = Math.round((dst[i + D.one] ?? D.zero) * inv + D.hlG * D.hlA);
    dst[i + 2] = Math.round((dst[i + 2] ?? D.zero) * inv + D.hlB * D.hlA);
    dst[i + 3] = D.maxByte;
  };
  for (let py = D.zero; py < baked.h; py++) {
    for (let px = D.zero; px < baked.w; px++) {
      if (!hit(px, py)) continue;
      const edge = (on: boolean, x0: number, y0: number, dx: number, dy: number): void => {
        for (let k = D.zero; on && k < zoom; k++) paint(x0 + dx * k, y0 + dy * k);
      };
      edge(!hit(px, py - D.one), px * zoom, py * zoom, D.one, D.zero);
      edge(!hit(px, py + D.one), px * zoom, (py + D.one) * zoom - D.one, D.one, D.zero);
      edge(!hit(px - D.one, py), px * zoom, py * zoom, D.zero, D.one);
      edge(!hit(px + D.one, py), (px + D.one) * zoom - D.one, py * zoom, D.zero, D.one);
    }
  }
}
