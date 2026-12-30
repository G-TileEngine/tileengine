import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues } from "../../src/art/index.ts";
import { RECIPE_MAX_PROJECT } from "../../src/project/read/index.ts";
import { esc } from "./html.ts";
export type SketchRecipeItem = { readonly ref: string; readonly id: string; readonly version: number; readonly name: string; readonly w: number; readonly h: number; readonly doc: unknown };
export type Canvas2DLike = { createImageData(w: number, h: number): { readonly data: Uint8ClampedArray }; putImageData(img: { readonly data: Uint8ClampedArray }, x: number, y: number): void };
export type SketchOrigin = { readonly ref: string; readonly seed: number; readonly params: RecipeParamValues | undefined };
export type PickerRowView = { readonly item: SketchRecipeItem; readonly latest: boolean; readonly dupName: boolean; readonly isCurrent: boolean; readonly isOrigin: boolean; readonly sizeLabel: string; readonly tag: string };
export type PickerHost = { querySelector(sel: string): unknown };
export const SB_THUMB_SIZE = 48, SB_SWIPE_CLOSE_PX = 40;
const ZERO = 0, RGBA_STEP = 4, EMPTY_STR = "";
const CHEV_SVG = '<svg class="sb-chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const thumbCache = new Map<string, BakeResult>();
let activeObserver: { disconnect(): void } | null = null;
export function disconnectThumbObserver(): void {
  activeObserver?.disconnect();
  activeObserver = null;
}
export function clearThumbCache(): void {
  thumbCache.clear();
  disconnectThumbObserver();
}
export const thumbCacheSize = (): number => thumbCache.size;
export const pickerSubtitle = (items: readonly SketchRecipeItem[]): string => {
  const groups = new Set(items.map((it) => it.id)).size, base = String(groups) + (groups === 1 ? " recipe" : " recipes");
  return items.length > groups ? base + " · " + String(items.length) + " versions in this project" : base + " in this project";
};
export function buildPickerRows(items: readonly SketchRecipeItem[], currentRef: string, originRef: string | null): PickerRowView[] {
  const countById = new Map<string, number>(), highestById = new Map<string, number>(), idsByName = new Map<string, Set<string>>();
  for (const it of items) {
    countById.set(it.id, (countById.get(it.id) ?? ZERO) + 1);
    highestById.set(it.id, Math.max(highestById.get(it.id) ?? ZERO, it.version));
    const key = it.name.toLowerCase(), set = idsByName.get(key) ?? new Set<string>();
    set.add(it.id);
    idsByName.set(key, set);
  }
  return items.map((item) => {
    const latest = (countById.get(item.id) ?? ZERO) > 1 && highestById.get(item.id) === item.version;
    const dupName = (idsByName.get(item.name.toLowerCase())?.size ?? ZERO) > 1;
    const isCurrent = item.ref === currentRef, isOrigin = originRef !== null && item.ref === originRef;
    const sizeBase = String(item.w) + "×" + String(item.h) + " px", sizeLabel = dupName ? sizeBase + " · " + item.id : sizeBase;
    const tag = isCurrent && isOrigin ? "✓ Current · On map" : isCurrent ? "✓ Current" : isOrigin ? "On map" : EMPTY_STR;
    return { item, latest, dupName, isCurrent, isOrigin, sizeLabel, tag };
  });
}
export const paramsForRef = (ref: string, origin: SketchOrigin | null): { readonly seed: number; readonly params: RecipeParamValues | undefined } =>
  origin !== null && origin.ref === ref ? { seed: origin.seed, params: origin.params } : { seed: RECIPE_DEFAULT_SEED, params: undefined };
export function bakeThumb(item: SketchRecipeItem, origin: SketchOrigin | null, tile: number): BakeResult {
  const hit = thumbCache.get(item.ref);
  if (hit !== undefined) return hit;
  const { seed, params } = paramsForRef(item.ref, origin), res = bakeRecipe(item.doc, params, seed, tile);
  if (thumbCache.size >= RECIPE_MAX_PROJECT) {
    const oldest = thumbCache.keys().next().value;
    if (oldest !== undefined) {
      thumbCache.delete(oldest);
    }
  }
  thumbCache.set(item.ref, res);
  return res;
}
export function drawThumb(ctx: Canvas2DLike, baked: BakedRecipe, size = SB_THUMB_SIZE): void {
  const img = ctx.createImageData(size, size), dst = img.data, src = baked.rgba, scale = Math.min(size / baked.w, size / baked.h);
  const dw = Math.max(1, Math.round(baked.w * scale)), dh = Math.max(1, Math.round(baked.h * scale)), ox = Math.floor((size - dw) / 2), oy = Math.floor((size - dh) / 2);
  for (let y = ZERO; y < dh; y++) {
    const sy = Math.min(baked.h - 1, Math.floor((y * baked.h) / dh));
    for (let x = ZERO; x < dw; x++) {
      const sx = Math.min(baked.w - 1, Math.floor((x * baked.w) / dw)), si = (sy * baked.w + sx) * RGBA_STEP, di = ((oy + y) * size + (ox + x)) * RGBA_STEP;
      dst[di] = src[si] ?? ZERO;
      dst[di + 1] = src[si + 1] ?? ZERO;
      dst[di + 2] = src[si + 2] ?? ZERO;
      dst[di + 3] = src[si + 3] ?? ZERO;
    }
  }
  ctx.putImageData(img, ZERO, ZERO);
}
export const recipeButtonHtml = (item: SketchRecipeItem, open: boolean): string =>
  '<button type="button" class="sb-rec-btn" data-act="sb:pick:open" aria-haspopup="dialog" aria-expanded="' + (open ? "true" : "false") + '" aria-label="' + esc("Choose recipe, current " + item.name + ", version " + String(item.version)) + '"><span class="sb-name">' + esc(item.name) + '</span><span class="sb-ver">v' + String(item.version) + "</span>" + CHEV_SVG + "</button>";
export function pickerSheetHtml(items: readonly SketchRecipeItem[], currentRef: string, originRef: string | null): string {
  const rows = buildPickerRows(items, currentRef, originRef).map((r) => {
    const cls = r.isCurrent ? "sb-row is-current" : "sb-row", cur = r.isCurrent ? ' aria-current="true"' : EMPTY_STR;
    const tag = r.tag === EMPTY_STR ? EMPTY_STR : '<span class="sb-tag">' + esc(r.tag) + "</span>", latest = r.latest ? '<span class="sb-latest">Latest</span>' : EMPTY_STR;
    return '<button type="button" class="' + cls + '" data-act="sb:pick:ref:' + esc(r.item.ref) + '" data-sb-row="' + esc(r.item.ref) + '"' + cur + '><span class="sb-thumb"><canvas data-sb-thumb="' + esc(r.item.ref) + '" width="' + String(SB_THUMB_SIZE) + '" height="' + String(SB_THUMB_SIZE) + '" aria-hidden="true"></canvas></span><span class="sb-row-mid"><span class="sb-row-name">' + esc(r.item.name) + '</span><span class="sb-row-meta">' + esc(r.sizeLabel) + "</span>" + tag + '</span><span class="sb-row-end">' + latest + '<span class="sb-ver">v' + String(r.item.version) + "</span></span></button>";
  }).join("");
  return '<div class="sb-pick-layer"><div class="sb-pick-scrim" data-act="sb:pick:close"></div><section class="sb-pick-sheet" role="dialog" aria-modal="true" aria-labelledby="sb-pick-title"><div class="sb-grab" data-sb-grab="1"><span class="sb-grab-bar" aria-hidden="true"></span></div><header class="sb-pick-head"><div class="sb-pick-titles"><h2 id="sb-pick-title">Choose a recipe</h2><p class="sb-pick-sub">' + esc(pickerSubtitle(items)) + '</p></div><button type="button" class="btn ghost sb-pick-close" data-act="sb:pick:close" aria-label="Close">✕</button></header><div class="sb-pick-list" data-sb-list="1">' + rows + "</div></section></div>";
}
type ThumbCanvas = { getAttribute(name: string): string | null; getContext?: (k: "2d") => Canvas2DLike | null; parentElement?: { classList?: { add(c: string): void } } | null };
type ThumbObs = { observe(t: unknown): void; unobserve(t: unknown): void; disconnect(): void };
type ThumbObsCtor = new (cb: (entries: readonly { isIntersecting: boolean; target: unknown }[]) => void, opts: { root: unknown }) => ThumbObs;
type ScrollList = { clientHeight?: number; querySelector(s: string): { offsetTop?: number; offsetHeight?: number; scrollIntoView?: (o: { block: string }) => void } | null; querySelectorAll(s: string): Iterable<ThumbCanvas> };
export function mountPickerSheet(root: PickerHost, items: readonly SketchRecipeItem[], origin: SketchOrigin | null, tile: number): void {
  disconnectThumbObserver();
  const list = root.querySelector('[data-sb-list="1"]') as ScrollList | null;
  if (list === null) return;
  const cur = list.querySelector(".sb-row.is-current");
  if (cur !== null && typeof list.clientHeight === "number" && typeof cur.offsetTop === "number" && typeof cur.offsetHeight === "number" && cur.offsetTop + cur.offsetHeight > list.clientHeight) {
    cur.scrollIntoView?.({ block: "nearest" });
  }
  const byRef = new Map(items.map((it) => [it.ref, it]));
  const paintOne = (el: ThumbCanvas): void => {
    const ref = el.getAttribute("data-sb-thumb"), item = ref === null ? undefined : byRef.get(ref);
    if (item === undefined || typeof el.getContext !== "function") return;
    const res = bakeThumb(item, origin, tile), ctx = el.getContext("2d");
    if (!res.ok || ctx === null) {
      el.parentElement?.classList?.add("is-err");
      return;
    }
    drawThumb(ctx, res.baked);
  };
  const canvases = [...list.querySelectorAll("canvas[data-sb-thumb]")], IO = (globalThis as { IntersectionObserver?: ThumbObsCtor }).IntersectionObserver;
  if (typeof IO !== "function") {
    canvases.forEach(paintOne);
    return;
  }
  const obs = new IO((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      obs.unobserve(entry.target);
      paintOne(entry.target as ThumbCanvas);
    }
  }, { root: list });
  activeObserver = obs;
  canvases.forEach((c) => obs.observe(c));
}
