import { DEBUG_PANEL_DEFAULTS, panelOnionFoot, panelSilhouette, panelStageZoom, panelValueCheck, type BakedRecipe, type BakeResult, type DebugPanel } from "../../src/art/index.ts";
import { esc } from "./html.ts";
import type { Canvas2DLike, PickerHost, SketchRecipeItem } from "./sketchbook-picker.ts";
import { debugBarHtml, debugCopyCardHtml, healthHtml, macrosHtml, SB_DEBUG_EXTRA, type DebugExtraKey, type DebugHealthView } from "./sketchbook-health.ts";
export type SketchTab = "sketch" | "palette" | "debug";
export type DebugPanelKey = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot" | DebugExtraKey;
export const SB_DEBUG_DEFAULTS = {
  defaultTab: "sketch" as SketchTab,
  defaultPanel: "silhouette" as DebugPanelKey,
  defaultScale: 4,
  fallbackScales: [4, 3, 2, 1] as readonly number[],
  minStageW: 308,
  zero: 0,
  one: 1,
  rgbaStep: 4,
  defaultScroll: Object.freeze({ left: 0, top: 0 }),
} as const;
const D = SB_DEBUG_DEFAULTS, FOCUS_SEL = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
export const SB_TABS: readonly { readonly key: SketchTab; readonly label: string }[] = [{ key: "sketch", label: "Sketch" }, { key: "palette", label: "Palette" }, { key: "debug", label: "Debug" }];
export const SB_DEBUG_PANELS: readonly { readonly key: DebugPanelKey; readonly label: string }[] = [
  { key: "silhouette", label: "Silhouette" },
  { key: "valueCheck", label: "Grey" },
  { key: "stageZoom", label: "1× / 4×" },
  { key: "onionFoot", label: "Onion" },
];
const PANEL_BUILD: Readonly<Record<Exclude<DebugPanelKey, DebugExtraKey>, (b: BakedRecipe) => DebugPanel>> = {
  silhouette: (b) => panelSilhouette(b),
  valueCheck: (b) => panelValueCheck(b),
  stageZoom: (b) => panelStageZoom(b),
  onionFoot: (b) => panelOnionFoot(b, b.foot),
};
const DEFAULT_LABEL = "Silhouette";
export const debugPanelLabel = (key: DebugPanelKey): string => [...SB_DEBUG_PANELS, ...SB_DEBUG_EXTRA].find((p) => p.key === key)?.label ?? DEFAULT_LABEL;
export const isExtraPanel = (key: DebugPanelKey): key is DebugExtraKey => SB_DEBUG_EXTRA.some((p) => p.key === key);
export function debugDisplayScale(spriteW: number, maxW: number = D.minStageW): number {
  const limit = maxW > D.zero ? maxW : D.minStageW;
  for (const s of D.fallbackScales) {
    if (spriteW * s <= limit) return s;
  }
  return D.one;
}
export function stackStageZoom(panel: DebugPanel, w: number, h: number): DebugPanel {
  const gap = DEBUG_PANEL_DEFAULTS.panelGap, bigW = w * DEBUG_PANEL_DEFAULTS.zoom, bigH = h * DEBUG_PANEL_DEFAULTS.zoom;
  const outW = Math.max(w, bigW), outH = h + gap + bigH, rgba = new Uint8Array(outW * outH * D.rgbaStep);
  const bg = panel.rgba.subarray((w * D.rgbaStep), (w + D.one) * D.rgbaStep);
  for (let i = D.zero; i < rgba.length; i += D.rgbaStep) rgba.set(bg, i);
  for (let y = D.zero; y < h; y++) {
    const src = y * panel.w * D.rgbaStep, dst = y * outW * D.rgbaStep;
    rgba.set(panel.rgba.subarray(src, src + w * D.rgbaStep), dst);
  }
  const ox = w + gap;
  for (let y = D.zero; y < bigH; y++) {
    const src = (y * panel.w + ox) * D.rgbaStep, dst = (y + h + gap) * outW * D.rgbaStep;
    rgba.set(panel.rgba.subarray(src, src + bigW * D.rgbaStep), dst);
  }
  return { id: "stageZoom", w: outW, h: outH, rgba };
}
export function resolveDebugPanel(baked: BakedRecipe, key: DebugPanelKey, maxW: number = D.minStageW, extra: DebugPanel | null = null): { readonly panel: DebugPanel; readonly scale: number; readonly stacked: boolean } {
  const limit = maxW > D.zero ? maxW : D.minStageW;
  const raw = isExtraPanel(key) ? extra ?? panelSilhouette(baked) : PANEL_BUILD[key as keyof typeof PANEL_BUILD](baked);
  if (key === "stageZoom") {
    return raw.w > limit ? { panel: stackStageZoom(raw, baked.w, baked.h), scale: D.one, stacked: true } : { panel: raw, scale: D.one, stacked: false };
  }
  return { panel: raw, scale: debugDisplayScale(isExtraPanel(key) ? raw.w : baked.w, limit), stacked: false };
}
export function drawDebugPanel(ctx: Canvas2DLike, panel: DebugPanel, scale: number): void {
  const cw = panel.w * scale, ch = panel.h * scale;
  if (cw <= D.zero || ch <= D.zero) return;
  const img = ctx.createImageData(cw, ch), dst = img.data;
  for (let sy = D.zero; sy < panel.h; sy++) {
    for (let sx = D.zero; sx < panel.w; sx++) {
      const si = (sy * panel.w + sx) * D.rgbaStep;
      const r = panel.rgba[si] ?? D.zero, g = panel.rgba[si + D.one] ?? D.zero, b = panel.rgba[si + 2] ?? D.zero, a = panel.rgba[si + 3] ?? D.zero;
      for (let dy = D.zero; dy < scale; dy++) {
        for (let dx = D.zero; dx < scale; dx++) {
          const di = ((sy * scale + dy) * cw + sx * scale + dx) * D.rgbaStep;
          dst[di] = r;
          dst[di + D.one] = g;
          dst[di + 2] = b;
          dst[di + 3] = a;
        }
      }
    }
  }
  ctx.putImageData(img, D.zero, D.zero);
}
export function tabBarHtml(active: SketchTab): string {
  const btns = SB_TABS.map((t) => {
    const on = t.key === active;
    return '<button type="button" class="sb-tab" role="tab" id="sb-tab-' + t.key + '" aria-selected="' + (on ? "true" : "false") + '" aria-controls="sb-panel-' + t.key + '" tabindex="' + (on ? "0" : "-1") + '" data-act="sb:tab:' + t.key + '">' + esc(t.label) + "</button>";
  }).join("");
  return '<div class="sb-tabs" role="tablist" aria-label="Sketchbook tabs">' + btns + "</div>";
}
export function debugTabHtml(item: SketchRecipeItem, baked: BakeResult | null, active: DebugPanelKey, view: DebugHealthView, report: Parameters<typeof healthHtml>[0], extra: DebugPanel | null, focusMacro: string | null, maxW: number = D.minStageW): string {
  const size = baked !== null && baked.ok ? String(baked.baked.w) + "×" + String(baked.baked.h) : String(item.w) + "×" + String(item.h);
  const meta = debugPanelLabel(active) + " · " + size;
  let stageHtml = '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.ok ? "" : baked.reason) + "</p>";
  if (baked !== null && baked.ok) {
    const res = resolveDebugPanel(baked.baked, active, maxW, extra), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
    stageHtml = '<canvas class="sb-canvas" data-sb-debug-canvas="1" data-sb-scale="' + String(res.scale) + '"' + (active === "opId" ? ' data-act="sb:dbg:tap"' : "") + ' width="' + String(cw) + '" height="' + String(ch) + '" style="width:' + String(cw) + "px;height:" + String(ch) + 'px" aria-label="' + esc(item.name + " " + debugPanelLabel(active)) + '"></canvas>';
  }
  const chip = (p: { readonly key: DebugPanelKey; readonly label: string }): string => '<button type="button" class="pick" data-act="sb:debug:' + p.key + '" aria-pressed="' + (p.key === active ? "true" : "false") + '">' + esc(p.label) + "</button>";
  const chips = SB_DEBUG_PANELS.map(chip).join("");
  const note = view.opNote === null ? "" : '<div class="sb-note sb-op-note' + (view.opExpanded ? " is-expanded" : "") + '"><span id="sb-op-note" class="sb-op-text" role="status">' + esc(view.opNote) + '</span><button type="button" class="btn ghost sb-op-more" data-act="sb:dbg:note" aria-expanded="' + (view.opExpanded ? "true" : "false") + '" aria-controls="sb-op-note" aria-label="Show full drawing step">?</button></div>';
  return '<div class="sb-debug-body"><section class="sb-card sb-debug-card"><div class="sb-head"><span class="sb-name">' + esc(item.name) + '</span><span class="sb-ver">v' + String(item.version) + '</span><span class="sb-meta">' + esc(meta) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div></section><div class="sb-debug-chips" role="group" aria-label="Debug panels">' + chips + '</div><div class="sb-debug-chips sb-debug-extra" role="group" aria-label="Debug views">' + SB_DEBUG_EXTRA.map(chip).join("") + "</div>" + note + healthHtml(report, view, true) + macrosHtml(view, focusMacro) + debugCopyCardHtml(view) + "</div>" + debugBarHtml();
}
type DebugCanvasEl = { width?: number; height?: number; style?: { width?: string; height?: string }; getContext?: (k: "2d") => Canvas2DLike | null };
export function mountDebugCanvas(root: PickerHost, baked: BakeResult | null, active: DebugPanelKey, extra: DebugPanel | null = null): void {
  if (baked === null || !baked.ok) return;
  const el = root.querySelector('canvas[data-sb-debug-canvas="1"]') as DebugCanvasEl | null;
  if (el === null || typeof el.getContext !== "function") return;
  const stage = root.querySelector('[data-sb-stage="1"]') as { clientWidth?: number } | null;
  const maxW = stage !== null && typeof stage.clientWidth === "number" && stage.clientWidth > D.zero ? stage.clientWidth : D.minStageW;
  const res = resolveDebugPanel(baked.baked, active, maxW, extra), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
  el.width = cw;
  el.height = ch;
  if (el.style !== undefined) {
    el.style.width = String(cw) + "px";
    el.style.height = String(ch) + "px";
  }
  const ctx = el.getContext("2d");
  if (ctx !== null) {
    drawDebugPanel(ctx, res.panel, res.scale);
  }
  (el as { setAttribute?: (k: string, v: string) => void }).setAttribute?.("data-sb-scale", String(res.scale));
  const shown = (root.querySelector('[data-sb-copy-box="1"]') ?? root.querySelector('.sb-macro-row.is-focus')) as { scrollIntoView?: (o: { block: string }) => void } | null;
  shown?.scrollIntoView?.({ block: "nearest" });
}
export type FocusEl = { focus?: () => void; getAttribute?: (k: string) => string | null; closest?: (sel: string) => unknown };
export type KeyEventLike = { readonly key: string; readonly shiftKey?: boolean; readonly target?: unknown; preventDefault?: () => void };
export type KeyHost = PickerHost & { querySelectorAll?: (sel: string) => Iterable<FocusEl>; ownerDocument?: { activeElement?: unknown } };
export function handleSketchKey(ev: KeyEventLike, root: KeyHost, pickerOpen: boolean, activeTab: SketchTab): string | null {
  if (ev.key === "Escape") return pickerOpen ? "sb:pick:close" : "sb:close";
  if (ev.key === "Tab") {
    const scope = root.querySelector(pickerOpen ? ".sb-pick-sheet" : '[data-studio="sketchbook"]') as { querySelectorAll?: (s: string) => Iterable<FocusEl> } | null;
    const list = scope !== null && typeof scope.querySelectorAll === "function" ? [...scope.querySelectorAll(FOCUS_SEL)] : [];
    if (list.length === D.zero) return null;
    const active = root.ownerDocument?.activeElement ?? (globalThis as { document?: { activeElement?: unknown } }).document?.activeElement;
    const idx = list.indexOf(active as FocusEl), last = list.length - D.one;
    const next = ev.shiftKey === true ? (idx <= D.zero ? last : idx - D.one) : (idx < D.zero || idx >= last ? D.zero : idx + D.one);
    ev.preventDefault?.();
    list[next]?.focus?.();
    return null;
  }
  if (pickerOpen) return null;
  const target = ev.target as FocusEl | null;
  if (target?.getAttribute?.("role") !== "tab") return null;
  if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
    const i = SB_TABS.findIndex((t) => t.key === activeTab), dir = ev.key === "ArrowRight" ? D.one : -D.one;
    return "sb:tabk:" + (SB_TABS[(i + dir + SB_TABS.length) % SB_TABS.length]?.key ?? D.defaultTab);
  }
  if (ev.key === "Home") return "sb:tabk:sketch";
  if (ev.key === "End") return "sb:tabk:debug";
  return null;
}
