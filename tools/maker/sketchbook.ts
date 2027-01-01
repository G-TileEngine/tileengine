import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues, type RefPixels, type RefUnderlay, type RollResult } from "../../src/art/index.ts";
import type { DocText } from "../../src/editor/project/home.ts";
import { readRecipeDoc, RECIPE_FILE_RE, resolveRecipeTile } from "../../src/project/read/index.ts";
import { parseProject } from "./project-files.ts";
import { esc } from "./html.ts";
import { starterEmpty, starterRecipes } from "./starter.ts";
import { studioShell } from "./studio.ts";
import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRef, pickerSheetHtml, recipeButtonHtml, type Canvas2DLike, type PickerHost, type SketchOrigin, type SketchRecipeItem } from "./sketchbook-picker.ts";
import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
import { cancelRefDecode, decodeRefPixels, mountRef, refRowHtml, SB_REF_DEFAULTS, type SketchRef } from "./sketchbook-ref.ts";
import { debugTabHtml, handleSketchKey, isExtraPanel, mountDebugCanvas, SB_DEBUG_DEFAULTS, tabBarHtml, type DebugPanelKey, type KeyEventLike, type KeyHost, type SketchTab } from "./sketchbook-debug.ts";
import { checksJsonText, extraPanel, lintReport, macrosText, opNoteFor, paletteLockPillHtml, SB_HEALTH_DEFAULTS } from "./sketchbook-health.ts";
import { copyTextWithFallback, copyToastText, drawGuideUnderlay, drawRampHighlight, formatCopyRamps, mountPaletteCanvases, paletteTabHtml, recipeUsedRamps, SB_PALETTE_DEFAULTS, type CopyEnv, type PaletteScroll } from "./sketchbook-palette.ts";
export type SketchZoom = 1 | 2 | 4;
export type SketchEmptyKind = "invalid" | "starters" | "default";
export type { Canvas2DLike, DebugPanelKey, SketchRecipeItem, SketchTab };
export const SB_ZOOM_LEVELS: readonly SketchZoom[] = [1, 2, 4];
export const SB_DEFAULT_ZOOM: SketchZoom = 4;
export const SB_GRID_STEP_1X = 8;
const GRID_RGB = 255, GRID_A = 0.28, FOOT_R = 255, FOOT_G = 214, FOOT_B = 102, FOOT_A = 0.92, MAX_BYTE = 255, RGBA_STEP = 4, DEFAULT_TILE = 16, ZERO = 0;
const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKind = "default";
const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
type Obj = Readonly<Record<string, unknown>>;
type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean | "lock" | "health" | "macros" | "note"; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; guideOn: boolean; selectedRamp: number | null; lockOpen: boolean; copyFallback: string | null; healthOpen: boolean; macrosOpen: boolean; markCheck: string | null; opNote: string | null; opExpanded: boolean; focusMacro: string | null; copyLabel: string; palScroll: PaletteScroll; pulseChange: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, lockOpen: SB_PALETTE_DEFAULTS.defaultLockOpen, copyFallback: null, healthOpen: SB_HEALTH_DEFAULTS.healthOpen, macrosOpen: SB_HEALTH_DEFAULTS.macrosOpen, markCheck: null, opNote: null, opExpanded: false, focusMacro: null, copyLabel: "", palScroll: SB_PALETTE_DEFAULTS.defaultScroll, pulseChange: false, roll: null, pickedSlot: null, rollNote: null });
type ClearedRef = { readonly ref: SketchRef; readonly guideOn: boolean; readonly selectedRamp: number | null };
let state: SketchState = blankState();
let refSeq = ZERO, clearedRef: ClearedRef | null = null;
export const sketchDropUndo = (): void => void (clearedRef = null);
/** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
  const byId = new Map<string, SketchRecipeItem[]>();
  for (const [path, raw] of Object.entries(files)) {
    const match = RECIPE_FILE_RE.exec(path);
    if (match === null) continue;
    const id = match[1], ver = Number(match[2]);
    if (id === undefined || !Number.isInteger(ver)) continue;
    const checked = readRecipeDoc(raw, id, ver);
    if (!checked.ok) continue;
    const rawName = checked.doc["name"], name = typeof rawName === "string" && rawName.length > ZERO ? rawName : id;
    const sizeObj = isObj(checked.doc["size"]) ? checked.doc["size"] : {};
    const w = isInt(sizeObj["w"]) ? sizeObj["w"] : DEFAULT_TILE, h = isInt(sizeObj["h"]) ? sizeObj["h"] : DEFAULT_TILE;
    const entry: SketchRecipeItem = { ref: id + "@" + String(ver), id, version: ver, name, w, h, doc: raw };
    const list = byId.get(id);
    if (list === undefined) {
      byId.set(id, [entry]);
    } else {
      list.push(entry);
    }
  }
  const groups = [...byId.values()].map((list) => [...list].sort((a, b) => b.version - a.version));
  groups.sort((a, b) => {
    const headA = a[ZERO], headB = b[ZERO];
    if (headA === undefined || headB === undefined) return ZERO;
    const byName = headA.name.localeCompare(headB.name, undefined, { sensitivity: "base" });
    return byName !== ZERO ? byName : headA.id.localeCompare(headB.id);
  });
  return groups.flat();
}
function readPlacedRecipe(parsed: Obj, stageId: string, sel: unknown): { readonly ref: string; readonly seed: number; readonly params: RecipeParamValues | undefined } | null {
  if (!isObj(sel) || !["object"].includes(String(sel["kind"]))) return null;
  const selRef = typeof sel["ref"] === "string" ? sel["ref"] : "", stage = parsed["stages/" + stageId + ".json"];
  if (!isObj(stage) || typeof stage["mapRef"] !== "string") return null;
  const map = parsed["maps/" + stage["mapRef"] + ".json"];
  if (!isObj(map) || !Array.isArray(map["objects"])) return null;
  const hit = (map["objects"] as unknown[]).find((o, i) => isObj(o) && (o["id"] === selRef || String(i) === selRef));
  if (!isObj(hit) || !isObj(hit["recipe"]) || typeof hit["recipe"]["ref"] !== "string") return null;
  const rec = hit["recipe"], seed = isInt(rec["seed"]) ? rec["seed"] : RECIPE_DEFAULT_SEED;
  return { ref: rec["ref"] as string, seed, params: isObj(rec["params"]) ? (rec["params"] as RecipeParamValues) : undefined };
}
function tileForStage(parsed: Obj, stageId: string): number {
  const root = parsed["project.json"], proj = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  const stage = parsed["stages/" + stageId + ".json"], mapRef = isObj(stage) && typeof stage["mapRef"] === "string" ? stage["mapRef"] : "";
  const map = mapRef === "" ? {} : parsed["maps/" + mapRef + ".json"];
  return resolveRecipeTile(isObj(map) ? map : {}, proj["settings"]);
}
export const sketchOpen = (): boolean => state.open;
export const sketchPickerOpen = (): boolean => state.open && state.pickerOpen;
export const sketchState = (): Readonly<SketchState> => state;
export function sketchReset(): void {
  clearThumbCache();
  cancelRefDecode();
  clearedRef = null;
  refSeq += 1;
  state = blankState();
}
export function openSketchbook(files: DocText, stageId: string, sel: unknown): { readonly toast: string | null } {
  clearThumbCache();
  cancelRefDecode();
  clearedRef = null;
  refSeq += 1;
  const parsed = parseProject(files), docs: Obj = parsed.ok ? parsed.files : {};
  const items = listProjectRecipes(docs), tile = tileForStage(docs, stageId);
  if (items.length === ZERO) {
    const hasFiles = Object.keys(files).some((p) => p.startsWith("recipes/") && p.endsWith(".json"));
    const hasStarters = starterEmpty(files) && Object.keys(starterRecipes(files)).length > ZERO;
    const empty: SketchEmptyKind = hasFiles ? "invalid" : hasStarters ? "starters" : "default";
    state = { ...blankState(), open: true, empty, tile };
    return { toast: null };
  }
  const placed = readPlacedRecipe(docs, stageId, sel), exact = placed === null ? undefined : items.find((it) => it.ref === placed.ref), chosen = exact ?? items[ZERO];
  if (chosen === undefined) {
    state = { ...blankState(), open: true, empty: "default", tile };
    return { toast: null };
  }
  const origin: SketchOrigin | null = exact !== undefined && placed !== null ? { ref: exact.ref, seed: placed.seed, params: placed.params } : null;
  const { seed, params } = paramsForRef(chosen.ref, origin);
  const toast = placed !== null && exact === undefined ? "This object's recipe can't be shown. Showing " + chosen.name + "." : null;
  const baked = bakeRecipe(chosen.doc, params, seed, tile);
  state = { ...blankState(), open: true, items, origin, item: chosen, seed, params, tile, toast, baked };
  return { toast };
}
export function sketchAct(act: string): { readonly closed: boolean; readonly toast?: string | null } {
  if (!state.open) return { closed: false };
  if (act !== "sb:pal:goSketch" && state.pulseChange) {
    state = { ...state, pulseChange: false };
  }
  if (act === "sb:close") {
    clearThumbCache();
    cancelRefDecode();
    clearedRef = null;
    refSeq += 1;
    state = blankState();
    return { closed: true };
  }
  if (act === "sb:pick:open" && state.item !== null) return (state = { ...state, pickerOpen: true, returnFocus: false }, { closed: false });
  if (act === "sb:pick:close" && state.pickerOpen) return (state = { ...state, pickerOpen: false, returnFocus: true }, { closed: false });
  if (act.startsWith("sb:pick:ref:") && state.item !== null) {
    const ref = act.slice(12), next = ref === state.item.ref ? null : state.items.find((it) => it.ref === ref);
    if (next === undefined) return { closed: false };
    const { seed, params } = next === null ? state : paramsForRef(next.ref, state.origin);
    state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, roll: null, pickedSlot: null, rollNote: null, markCheck: null, opNote: null, focusMacro: null, copyFallback: null, baked: bakeRecipe(next.doc, params, seed, state.tile) };
    return { closed: false };
  }
  if (act.startsWith("sb:tab:") || act.startsWith("sb:tabk:")) {
    const raw = act.slice(act.lastIndexOf(":") + 1);
    if (raw === "sketch" || raw === "palette" || raw === "debug") {
      state = { ...state, tab: raw, focusTab: act.startsWith("sb:tabk:"), copyFallback: raw === state.tab ? state.copyFallback : null };
    }
    return { closed: false };
  }
  if (act === "sb:pal:guide" && state.ref !== null) {
    state = { ...state, guideOn: !state.guideOn };
    return { closed: false };
  }
  if (act.startsWith("sb:pal:ramp:") && state.ref !== null) {
    const idx = Number(act.slice(12));
    if (isInt(idx) && idx >= ZERO && idx < state.ref.extract.ramps.length) {
      state = { ...state, selectedRamp: state.selectedRamp === idx ? null : idx };
    }
    return { closed: false };
  }
  if (act === "sb:pal:goSketch") {
    state = { ...state, tab: "sketch", pulseChange: true };
    return { closed: false };
  }
  if (act === "sb:pal:lock") {
    state = { ...state, lockOpen: !state.lockOpen, focusTab: "lock" };
    return { closed: false };
  }
  if (act === "sb:pal:clear") {
    cancelRefDecode();
    refSeq += 1;
    clearedRef = state.ref === null ? null : { ref: state.ref, guideOn: state.guideOn, selectedRamp: state.selectedRamp };
    state = { ...state, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null };
    return { closed: false, toast: clearedRef === null ? null : SB_PALETTE_DEFAULTS.clearToast };
  }
  if (act === "sb:pal:undo" && clearedRef !== null) {
    const prev = clearedRef;
    clearedRef = null;
    state = { ...state, ref: prev.ref, refBusy: false, guideOn: prev.guideOn, selectedRamp: prev.selectedRamp };
    return { closed: false, toast: null };
  }
  if (act === "sb:debug:silhouette" || act === "sb:debug:valueCheck" || act === "sb:debug:stageZoom" || act === "sb:debug:onionFoot" || act === "sb:debug:opId" || act === "sb:debug:marks" || act === "sb:debug:normals") {
    state = { ...state, debugPanel: act.slice(9) as DebugPanelKey, opNote: null, opExpanded: false };
    return { closed: false };
  }
  if (/^sb:dbg:(health$|macros$|note$|mark:|show:|tap:)/.test(act)) {
    if (act === "sb:dbg:health") {
      state = { ...state, healthOpen: !state.healthOpen, focusTab: "health" };
    } else if (act === "sb:dbg:macros") {
      state = { ...state, macrosOpen: !state.macrosOpen, focusTab: "macros", focusMacro: null };
    } else if (act.startsWith("sb:dbg:mark:")) {
      const id = act.slice(12);
      state = { ...state, markCheck: state.markCheck === id ? null : id, debugPanel: "marks", tab: "debug" };
    } else if (act.startsWith("sb:dbg:show:")) {
      state = { ...state, macrosOpen: true, focusMacro: act.slice(12), tab: "debug" };
    } else if (act.startsWith("sb:dbg:tap:") && state.item !== null) {
      const [x, y] = act.slice(11).split(",").map(Number);
      state = { ...state, opNote: opNoteFor(state.item, state.params, state.seed, state.tile, Number(x), Number(y)), opExpanded: false };
    } else if (act === "sb:dbg:note" && state.opNote !== null) {
      state = { ...state, opExpanded: !state.opExpanded, focusTab: "note" };
    }
    return { closed: false };
  }
  if (act === "sb:zoom:1" || act === "sb:zoom:2" || act === "sb:zoom:4") {
    state = { ...state, zoom: Number(act.slice(8)) as SketchZoom };
    return { closed: false };
  }
  if (act === "sb:grid") {
    state = { ...state, grid: !state.grid };
    return { closed: false };
  }
  if (act === "sb:foot") {
    state = { ...state, foot: !state.foot };
    return { closed: false };
  }
  if (act === "sb:bake" && state.item !== null) {
    state = { ...state, toast: null, baked: bakeRecipe(state.item.doc, state.params, state.seed, state.tile) };
    return { closed: false };
  }
  if (act === "sb:roll" && state.item !== null) {
    state = { ...state, toast: null, roll: runRoll4(state.item.doc, state.params, state.seed, state.tile), pickedSlot: null, rollNote: null };
    return { closed: false };
  }
  if (act.startsWith("sb:roll:pick:") && state.item !== null) {
    const out = pickRollSlot(state.roll, Number(act.slice(13)));
    if (out.tag === "picked") {
      state = { ...state, seed: out.seed, params: out.params, pickedSlot: out.slot, rollNote: null, toast: null, baked: bakeRecipe(state.item.doc, out.params, out.seed, state.tile) };
    } else if (out.tag === "flagged") {
      state = { ...state, rollNote: out.reason };
    }
    return { closed: false };
  }
  return { closed: false };
}
/** Pure nearest-neighbour canvas renderer + Grid (1 px cell at 2x/4x, 8 px at 1x) + Foot overlay. */
export function sketchBeginRef(notice?: string): number {
  refSeq += 1;
  if (state.open) {
    state = { ...state, refBusy: true, toast: notice === undefined ? state.toast : notice };
  }
  return refSeq;
}
export function sketchApplyRef(next: SketchRef, token?: number): boolean {
  if (!state.open || (token !== undefined && token !== refSeq)) return false;
  if (next.ramps === ZERO) {
    state = { ...state, refBusy: false, toast: SB_REF_DEFAULTS.emptyRamps };
    return false;
  }
  clearedRef = null;
  state = { ...state, ref: next, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, copyFallback: null, toast: null };
  return true;
}
export function sketchSetRef(name: string, px: RefPixels, token?: number): boolean {
  if (!state.open || (token !== undefined && token !== refSeq)) return false;
  return sketchApplyRef(decodeRefPixels(name, px), token);
}
export async function sketchCopyRamps(env?: CopyEnv): Promise<{ readonly toast: string | null; readonly method: Awaited<ReturnType<typeof copyTextWithFallback>> }> {
  if (!state.open) return { toast: null, method: "inline" };
  const text = formatCopyRamps(state.ref, recipeUsedRamps(state.item?.doc, state.params));
  const method = await copyTextWithFallback(text, env);
  state = { ...state, copyFallback: method === "inline" ? text : null };
  return { toast: method === "inline" ? null : copyToastText(state.ref), method };
}
export function sketchRefError(message: string, token?: number): void {
  if (!state.open || (token !== undefined && token !== refSeq)) return;
  state = { ...state, refBusy: false, toast: message };
}
export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: SketchZoom, grid: boolean, foot: boolean, underlay: RefUnderlay | null = null, highlightRamp: string | null = null): void {
  const cw = baked.w * zoom, ch = baked.h * zoom, img = ctx.createImageData(cw, ch), dst = img.data, src = baked.rgba;
  for (let py = ZERO; py < baked.h; py++) {
    for (let px = ZERO; px < baked.w; px++) {
      const si = (py * baked.w + px) * RGBA_STEP;
      for (let dy = ZERO; dy < zoom; dy++) {
        for (let dx = ZERO; dx < zoom; dx++) {
          const di = ((py * zoom + dy) * cw + (px * zoom + dx)) * RGBA_STEP;
          dst[di] = src[si] ?? ZERO;
          dst[di + 1] = src[si + 1] ?? ZERO;
          dst[di + 2] = src[si + 2] ?? ZERO;
          dst[di + 3] = src[si + 3] ?? ZERO;
        }
      }
    }
  }
  if (underlay !== null) {
    drawGuideUnderlay(dst, cw, ch, underlay);
  }
  if (highlightRamp !== null) {
    drawRampHighlight(dst, baked, zoom, highlightRamp);
  }
  const tint = (x: number, y: number, r: number, g: number, b: number, a: number): void => {
    const i = (y * cw + x) * RGBA_STEP, inv = 1 - a;
    dst[i] = Math.round((dst[i] ?? ZERO) * inv + r * a);
    dst[i + 1] = Math.round((dst[i + 1] ?? ZERO) * inv + g * a);
    dst[i + 2] = Math.round((dst[i + 2] ?? ZERO) * inv + b * a);
    dst[i + 3] = Math.max(dst[i + 3] ?? ZERO, Math.round(MAX_BYTE * a));
  };
  if (grid) {
    const step = zoom === 1 ? SB_GRID_STEP_1X : 1;
    for (let px = step; px < baked.w; px += step) {
      for (let y = ZERO; y < ch; y++) tint(px * zoom, y, GRID_RGB, GRID_RGB, GRID_RGB, GRID_A);
    }
    for (let py = step; py < baked.h; py += step) {
      for (let x = ZERO; x < cw; x++) tint(x, py * zoom, GRID_RGB, GRID_RGB, GRID_RGB, GRID_A);
    }
  }
  if (foot) {
    const fx = Math.min(cw - 1, Math.max(ZERO, Math.round((baked.foot[ZERO] + 0.5) * zoom))), fy = Math.min(ch - 1, Math.max(ZERO, Math.round((baked.foot[1] + 0.5) * zoom)));
    for (let x = ZERO; x < cw; x++) tint(x, fy, FOOT_R, FOOT_G, FOOT_B, FOOT_A);
    for (let y = ZERO; y < ch; y++) tint(fx, y, FOOT_R, FOOT_G, FOOT_B, FOOT_A);
  }
  ctx.putImageData(img, ZERO, ZERO);
}
export type CanvasHost = PickerHost;
export const sketchKey = (ev: KeyEventLike, root: KeyHost): string | null => (state.open ? handleSketchKey(ev, root, state.pickerOpen, state.tab) : null);
type ScrollIntent = { readonly left: number; readonly top: number };
type ScrollStage = { scrollLeft?: number; scrollTop?: number; isConnected?: boolean; addEventListener?: (type: "scroll", listener: () => void) => void };
let scrollStage: ScrollStage | null = null, shownScroll: ScrollIntent = SB_DEBUG_DEFAULTS.defaultScroll;
function mountStageScroll(root: CanvasHost): void {
  const stage = root.querySelector('[data-sb-stage="1"]') as ScrollStage | null;
  if (stage === null || typeof stage.scrollLeft !== "number" || typeof stage.scrollTop !== "number") {
    scrollStage = null;
    return;
  }
  stage.scrollLeft = state.stageScroll.left;
  stage.scrollTop = state.stageScroll.top;
  shownScroll = { left: stage.scrollLeft, top: stage.scrollTop };
  if (stage === scrollStage) return;
  scrollStage = stage;
  stage.addEventListener?.("scroll", () => {
    const { scrollLeft: left, scrollTop: top } = stage;
    if (!state.open || stage !== scrollStage || stage.isConnected === false || typeof left !== "number" || typeof top !== "number") return;
    if (left === shownScroll.left && top === shownScroll.top) return;
    const intent = state.stageScroll;
    state = { ...state, stageScroll: { left: left === shownScroll.left ? intent.left : left, top: top === shownScroll.top ? intent.top : top } };
    shownScroll = { left, top };
  });
}
const currentReport = (): ReturnType<typeof lintReport> => state.item === null ? null : lintReport(state.item, state.params, state.seed, state.tile);
const debugExtra = (): ReturnType<typeof extraPanel> => state.item !== null && isExtraPanel(state.debugPanel) ? extraPanel(state.debugPanel, state.item, state.params, state.seed, state.tile, state.baked, state.markCheck) : null;
export async function sketchCopyDebug(act: string): Promise<{ readonly toast: string | null; readonly method: Awaited<ReturnType<typeof copyTextWithFallback>> }> {
  if (!state.open || state.item === null) return { toast: null, method: "inline" };
  let text = "";
  let label = "checks.json";
  if (act === "sb:dbg:copyChecks") {
    const report = currentReport();
    if (report === null) return { toast: "Could not check this recipe.", method: "inline" };
    text = checksJsonText(report);
  } else if (act === "sb:dbg:copyMacros") {
    text = macrosText(null);
    label = "macros for AI";
  } else {
    label = act.slice(13);
    text = macrosText(label);
  }
  const method = await copyTextWithFallback(text);
  state = { ...state, copyFallback: method === "inline" ? text : null, copyLabel: label };
  return { toast: method === "inline" ? null : "Copied " + label + ".", method };
}
export function mountSketchCanvas(root: CanvasHost): void {
  if (!state.open) {
    scrollStage = null;
    disconnectThumbObserver();
    return;
  }
  if (state.tab === "debug") {
    mountDebugCanvas(root, state.baked, state.debugPanel, debugExtra());
  } else if (state.tab === "palette") {
    mountPaletteCanvases(root, state.ref, state.baked, state.palScroll, (next) => {
      state = { ...state, palScroll: next };
    });
  } else {
    if (state.baked !== null && state.baked.ok) {
      const el = root.querySelector('canvas[data-sb-canvas="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
      const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
      const underlay = state.guideOn && state.ref !== null ? state.ref.extract.underlay : null;
      const hl = state.selectedRamp !== null && state.ref !== null ? (state.ref.extract.ramps[state.selectedRamp]?.nearest.ramp ?? null) : null;
      if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot, underlay, hl);
    }
    mountRef(root, state.ref);
    mountRoll(root, state.roll);
  }
  mountStageScroll(root);
  if (state.pickerOpen) {
    mountPickerSheet(root, state.items, state.origin, state.tile);
    return;
  }
  disconnectThumbObserver();
  if (state.returnFocus) {
    state = { ...state, returnFocus: false };
    const btn = root.querySelector('button[data-act="sb:pick:open"]') as { focus?: () => void } | null;
    btn?.focus?.();
  }
  if (state.focusTab) {
    const focusSel: Readonly<Record<string, string>> = { lock: 'button[data-act="sb:pal:lock"]', health: 'button[data-act="sb:dbg:health"]', macros: 'button[data-act="sb:dbg:macros"]', note: 'button[data-act="sb:dbg:note"]' };
    const tab = root.querySelector(focusSel[String(state.focusTab)] ?? SB_HEALTH_DEFAULTS.tabFocus) as { focus?: () => void } | null;
    state = { ...state, focusTab: false };
    tab?.focus?.();
  }
}
export function sketchSheet(): string {
  if (!state.open) return "";
  if (state.empty !== null || state.item === null) {
    const kind: SketchEmptyKind = state.empty ?? DEFAULT_EMPTY;
    const body = '<div class="sb-wrap"><div class="sb-empty-area"><section class="card sb-empty"><h2>' + EMPTY_TITLE + '</h2><p class="sub">' + esc(EMPTY_COPY[kind]) + '</p></section></div><div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:close">Back to Stage</button></div></div>';
    return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + "</div>";
  }
  const baked = state.baked;
  const size = baked !== null && baked.ok ? String(baked.baked.w) + "×" + String(baked.baked.h) + " · " + String(state.zoom) + "×" : String(state.zoom) + "×";
  const stageHtml = baked !== null && baked.ok
    ? '<canvas class="sb-canvas" data-sb-canvas="1" width="' + String(baked.baked.w * state.zoom) + '" height="' + String(baked.baked.h * state.zoom) + '" style="width:' + String(baked.baked.w * state.zoom) + "px;height:" + String(baked.baked.h * state.zoom) + 'px" aria-label="' + esc(state.item.name) + ' preview"></canvas>'
    : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
  const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
  const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
  const sketchInner = '<section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy, state.pulseChange) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div>';
  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel, state, currentReport(), debugExtra(), state.focusMacro) : state.tab === "palette" ? paletteTabHtml(state.ref, state.guideOn, state.selectedRamp, state.item, state.lockOpen, state.copyFallback, recipeUsedRamps(state.item.doc, state.params), paletteLockPillHtml(currentReport())) : sketchInner;
  const body = '<div class="sb-wrap">' + tabBarHtml(state.tab) + '<div class="sb-panel" role="tabpanel" id="sb-panel-' + state.tab + '" aria-labelledby="sb-tab-' + state.tab + '">' + panelInner + "</div></div>";
  const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
  return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
}
