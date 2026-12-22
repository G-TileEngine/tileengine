import { radialPages as pageRing, type Wedge } from "./registry.ts";
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = {
  [amp]: amp + "amp;",
  "<": amp + "lt;",
  ">": amp + "gt;",
  [String.fromCharCode(34)]: amp + "quot;",
  "'": amp + "#39;",
};
const esc = (t: string): string => [...t].map((ch) => ENT[ch] ?? ch).join("");
export type RadialKind = "unit" | "object" | "tile";
export type RadialAction = { readonly id: string; readonly label: string };
const NO_PAGE: readonly Wedge[] = [];
export const WEDGE = 58, RADIAL_REACH = 92, EDGE_PAD = 4, DOCK_H = 80;
/** M1-1k static radial registry: one action list per tap-selected kind. Part 2 and Part 3 add actions here; the wheel itself never changes. */
export const RADIAL_ACTIONS: Readonly<Record<RadialKind, readonly RadialAction[]>> = {
  unit: [{ id: "what", label: "What do they do?" }, { id: "move", label: "Move" }, { id: "edit", label: "Edit" }, { id: "details", label: "Details" }, { id: "try", label: "Test" }, { id: "remove", label: "Remove" }],
  object: [{ id: "turn", label: "Turn / Facing" }, { id: "move", label: "Move" }, { id: "blocks", label: "Blocks" }, { id: "details", label: "Details" }, { id: "remove", label: "Remove" }, { id: "close", label: "Close" }],
  tile: [{ id: "add", label: "Add" }, { id: "paint", label: "Paint" }, { id: "object", label: "Object" }, { id: "unit", label: "Unit" }, { id: "close", label: "Close" }],
};
/** M1-1k: the hard 6x2 radial cap from the M1-1a registry (at most 6 wedges a ring, 2 rings), with plain More / Back page wedges. */
export function radialPages(items: readonly RadialAction[], first: string | null = null): readonly (readonly Wedge[])[] {
  return pageRing(items, first).map((page) => page.map((w) => (w.page ? { ...w, label: w.id === "page:next" ? "More" : "Back" } : w)));
}
export type RingPad = { readonly top: number; readonly right: number; readonly bottom: number; readonly left: number };
/** M1-1k: clamp the ring centre so every wedge (within radius of the centre) stays inside the viewport with the safe padding on each side. */
export function clampRing(x: number, y: number, radius: number, vw: number, vh: number, pad: RingPad): { readonly x: number; readonly y: number } {
  const fit = (v: number, lo: number, hi: number): number => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
  return { x: fit(x, pad.left + radius, vw - pad.right - radius), y: fit(y, pad.top + radius, vh - pad.bottom - radius) };
}
export type RadialView = { readonly who: RadialKind; readonly at: string; readonly title: string; readonly actions: readonly RadialAction[]; readonly first: string | null; readonly page: number };
/** The contextual wheel: a clear catch layer (tap outside closes) and a ring of >= 44 px wedges around the tapped cell. */
export function radialHtml(view: RadialView): string {
  const pages = radialPages(view.actions, view.first), page = pages[Math.min(view.page, pages.length - 1)] ?? NO_PAGE, n = Math.max(1, page.length);
  const wedges = page.map((w, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2, dx = Math.round(Math.cos(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10, dy = Math.round(Math.sin(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10;
    return '<button type="button" class="wedge' + (w.page ? " wedge-page" : "") + '" data-act="s:rad:' + esc(w.id) + '" style="left:' + dx + "px;top:" + dy + 'px">' + esc(w.label) + "</button>";
  }).join("");
  return '<div class="radial-catch" data-act="s:rad:close" aria-hidden="true"></div><div class="radial" role="menu" aria-label="' + esc(view.title) + '" data-radial="' + view.who + '" data-at="' + esc(view.at) + '"><span class="radial-hub">' + esc(view.title) + "</span>" + wedges + "</div>";
}
