import { outlineRgb, PALETTE, rgb as parseHex, type BakedRecipe, type BakeResult, type RecipeParamValues, type RefUnderlay } from "../../src/art/index.ts";
import { esc } from "./html.ts";
import { drawThumb, type Canvas2DLike, type PickerHost, type SketchRecipeItem } from "./sketchbook-picker.ts";
import type { SketchRef } from "./sketchbook-ref.ts";
export type PaletteScroll = { readonly ramp: number; readonly lock: number };
export type CopyDoc = { createElement(tag: string): { value: string; setAttribute(k: string, v: string): void; style: { position: string; left: string; top: string; opacity: string }; focus(): void; select(): void; remove(): void }; body: { appendChild(el: unknown): void }; execCommand?(cmd: string): boolean };
export type CopyEnv = { readonly clipboard?: { writeText(text: string): Promise<void> } | null; readonly doc?: CopyDoc | null };
export const SB_PALETTE_DEFAULTS = {
  defaultGuide: false, defaultLockOpen: false, defaultScroll: { ramp: 0, lock: 0 } as PaletteScroll,
  thumbPx: 64, recThumbPx: 48, guideScale: 2, guideR: 148, guideG: 163, guideB: 184, guideAlpha: 0.35,
  hlR: 255, hlG: 214, hlB: 102, hlA: 0.95, zero: 0, one: 1, rgbaStep: 4, maxByte: 255, deDigits: 1,
  emptyMsg: "No reference loaded. Tap Change on Sketch to pick a picture.", clearToast: "Reference cleared · Undo",
  noDoc: {} as Readonly<Record<string, unknown>>, selSub: "Selected ramp: highlights on Sketch", copyFallbackMsg: "Select and copy the ramps below.",
} as const;
const D = SB_PALETTE_DEFAULTS, NO_STOPS: readonly string[] = [], NO_ROW = "";
const ALL_RAMPS: readonly string[] = Object.keys(PALETTE.ramps);
const isObj = (v: unknown): v is Readonly<Record<string, unknown>> => typeof v === "object" && v !== null && !Array.isArray(v);
const swatchHtml = (stops: readonly string[]): string => '<span class="sb-swatches" aria-hidden="true">' + stops.map((hex) => '<span class="sb-swatch" style="background:' + esc(hex) + '"></span>').join("") + "</span>";
export function recipeUsedRamps(doc: unknown, params?: RecipeParamValues): ReadonlySet<string> {
  const recipe = isObj(doc) ? doc : D.noDoc;
  const mats = isObj(recipe["materials"]) ? recipe["materials"] : D.noDoc;
  const values: unknown[] = [...Object.values(mats), ...Object.values(params ?? D.noDoc)];
  for (const op of Array.isArray(recipe["ops"]) ? recipe["ops"] : NO_STOPS) {
    if (!isObj(op) || typeof op["mat"] !== "string") continue;
    const m = op["mat"];
    values.push(m.startsWith("$") ? mats[m.slice(D.one)] : m);
  }
  for (const [k, def] of Object.entries(isObj(recipe["params"]) ? recipe["params"] : D.noDoc)) {
    if (!isObj(def) || def["type"] !== "ramp") continue;
    values.push(params !== undefined && Object.hasOwn(params, k) ? params[k] : def["default"]);
  }
  return new Set(values.filter((v): v is string => typeof v === "string" && Object.hasOwn(PALETTE.ramps, v)));
}
export function formatCopyRamps(ref: SketchRef | null, usedRamps: ReadonlySet<string>): string {
  if (ref === null) {
    return ["Locked palette (" + String(ALL_RAMPS.length) + " ramps)", ...ALL_RAMPS.map((name) => name + ": " + (PALETTE.ramps[name] ?? NO_STOPS).join(" ") + (usedRamps.has(name) ? " • used" : NO_ROW))].join("\n");
  }
  return ["Reference: " + ref.name + " (" + String(ref.extract.source.w) + "×" + String(ref.extract.source.h) + ", " + String(ref.extract.ramps.length) + " ramps)", ...ref.extract.ramps.map((r, i) => "ramp_" + String(i + D.one) + ": " + r.stops.join(" ") + " -> nearest " + r.nearest.ramp + " (ΔE " + r.nearest.deltaE.toFixed(D.deDigits) + ") [" + (PALETTE.ramps[r.nearest.ramp] ?? NO_STOPS).join(" ") + "]")].join("\n");
}
export const copyToastText = (ref: SketchRef | null): string => "Copied " + String(ref === null ? ALL_RAMPS.length : ref.extract.ramps.length) + " ramps for AI.";
export async function copyTextWithFallback(text: string, env: CopyEnv = { clipboard: (globalThis as { navigator?: { clipboard?: CopyEnv["clipboard"] } }).navigator?.clipboard ?? null, doc: (globalThis as { document?: CopyDoc }).document ?? null }): Promise<"clipboard" | "exec" | "inline"> {
  if (env.clipboard !== undefined && env.clipboard !== null && typeof env.clipboard.writeText === "function") {
    try {
      await env.clipboard.writeText(text);
      return "clipboard";
    } catch {
      // Fall through to execCommand.
    }
  }
  const doc = env.doc;
  if (doc !== undefined && doc !== null && typeof doc.execCommand === "function") {
    const ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    Object.assign(ta.style, { position: "fixed", left: "-9999px", top: "0", opacity: "0" });
    doc.body.appendChild(ta);
    try {
      ta.focus();
      ta.select();
      if (doc.execCommand("copy")) return "exec";
    } catch {
      // Fall through to inline selectable textarea.
    } finally {
      ta.remove();
    }
  }
  return "inline";
}
export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null, item: SketchRecipeItem | null = null, lockOpen: boolean = D.defaultLockOpen, copyFallback: string | null = null, usedRamps: ReadonlySet<string>, lockPill: string = NO_ROW): string {
  const recCard = item === null ? NO_ROW : '<section class="sb-card sb-pal-rec"><canvas class="sb-pal-rec-thumb" data-sb-pal-rec="1" width="' + String(D.recThumbPx) + '" height="' + String(D.recThumbPx) + '" aria-hidden="true"></canvas><div class="sb-pal-rec-info"><span class="sb-pal-rec-title">' + esc(item.name) + " · v" + String(item.version) + "</span>" + lockPill + (selectedRamp !== null ? '<span class="sb-pal-rec-sub">' + esc(D.selSub) + "</span>" : NO_ROW) + "</div></section>";
  const lockRows = lockOpen ? '<div class="sb-lock-list" data-sb-lock-list="1" role="region" aria-label="Locked palette">' + ALL_RAMPS.map((name) => '<div class="sb-lock-row' + (usedRamps.has(name) ? " is-used" : NO_ROW) + '">' + swatchHtml(PALETTE.ramps[name] ?? NO_STOPS) + '<span class="sb-lock-name">' + esc(name) + "</span>" + (usedRamps.has(name) ? '<span class="sb-lock-used" aria-label="used here">•</span>' : NO_ROW) + "</div>").join("") + "</div>" : NO_ROW;
  const lockCard = '<section class="sb-card sb-lock-card"><button type="button" class="btn ghost sb-lock-btn" data-act="sb:pal:lock" aria-expanded="' + (lockOpen ? "true" : "false") + '"><span>Locked palette</span><span class="sb-lock-meta">' + String(ALL_RAMPS.length) + " ramps · • used here</span></button>" + lockRows + "</section>";
  const copyCard = copyFallback === null ? NO_ROW : '<section class="sb-card sb-copy-card"><p class="sb-copy-msg">' + esc(D.copyFallbackMsg) + '</p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly aria-label="Ramps for AI">' + esc(copyFallback) + "</textarea></section>";
  if (ref === null) {
    return recCard + '<section class="sb-card sb-pal-empty"><p class="sb-pal-msg">' + esc(D.emptyMsg) + "</p></section>" + lockCard + copyCard + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:pal:goSketch">Go to Sketch</button><button type="button" class="btn ghost sb-main" data-act="sb:pal:copy">Copy Ramps for AI</button></div>';
  }
  const ramps = ref.extract.ramps, gw = ref.extract.underlay.w * D.guideScale, gh = ref.extract.underlay.h * D.guideScale;
  const count = String(ramps.length) + (ramps.length === D.one ? " RAMP" : " RAMPS");
  const rows = ramps.map((r, i) => {
    const locked = PALETTE.ramps[r.nearest.ramp] ?? NO_STOPS, on = selectedRamp === i;
    return '<button type="button" class="pick" data-act="sb:pal:ramp:' + String(i) + '" aria-pressed="' + (on ? "true" : "false") + '">' + swatchHtml(r.stops) + '<span class="sb-ramp-arrow" aria-hidden="true">→</span>' + swatchHtml(locked) + '<span class="sb-ramp-name">' + esc(r.nearest.ramp) + "</span></button>";
  }).join("");
  const top = '<div class="sb-pal-top"><figure class="sb-pal-fig"><canvas class="sb-pal-pic" data-sb-pal-pic="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas><figcaption>Dropped picture</figcaption></figure><figure class="sb-pal-fig"><canvas class="sb-pal-guide" data-sb-pal-guide="1" width="' + String(gw) + '" height="' + String(gh) + '"></canvas><figcaption>' + String(ref.extract.underlay.w) + "×" + String(ref.extract.underlay.h) + ' guide</figcaption></figure><button type="button" class="pick" data-act="sb:pal:guide" aria-pressed="' + (guideOn ? "true" : "false") + '"><span>Guide on Sketch</span><span class="sb-guide-state">' + (guideOn ? "On" : "Off") + "</span></button></div>";
  return recCard + '<section class="sb-card sb-pal-card"><div class="sb-head"><span class="sb-name">Reference · ' + esc(ref.name) + "</span></div>" + top + '<div class="sb-ramp-head"><span>FROM REFERENCE · ' + esc(count) + '</span><span>NEAREST LOCKED</span></div><div class="sb-ramp-list" data-sb-ramp-list="1" role="group" aria-label="Extracted colour ramps">' + rows + "</div></section>" + lockCard + copyCard + '<div class="sb-bar"><button type="button" class="btn ghost sb-main" data-act="sb:pal:clear">Clear Reference</button><button type="button" class="btn primary sb-main" data-act="sb:pal:copy">Copy Ramps for AI</button></div>';
}
type ScrollBox = { scrollTop?: number; addEventListener?: (t: string, fn: () => void, o?: { passive: boolean }) => void };
export function mountPaletteCanvases(root: PickerHost, ref: SketchRef | null, baked: BakeResult | null = null, savedScroll: PaletteScroll = D.defaultScroll, onScroll?: (next: PaletteScroll) => void): void {
  const rec = root.querySelector('canvas[data-sb-pal-rec="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
  const rCtx = rec !== null && typeof rec.getContext === "function" ? rec.getContext("2d") : null;
  if (rCtx !== null && baked !== null && baked.ok) {
    drawThumb(rCtx, baked.baked, D.recThumbPx);
  }
  const cur = { ...savedScroll };
  for (const key of ["ramp", "lock"] as const) {
    const el = root.querySelector('[data-sb-' + key + '-list="1"]') as ScrollBox | null;
    if (el === null || typeof el.scrollTop !== "number") continue;
    el.scrollTop = cur[key];
    el.addEventListener?.("scroll", () => {
      if (el.scrollTop === undefined) return;
      cur[key] = el.scrollTop;
      onScroll?.({ ...cur });
    }, { passive: true });
  }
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
