import { radialPages as pageRing,            } from "./registry.js";
import { toyIcon,                                } from "./toy-icons.js";
import { esc } from "./html.js";
                                                    
                                                                           
const NO_PAGE                   = [];
export const WEDGE = 58, RADIAL_REACH = 92, EDGE_PAD = 4, DOCK_H = 80;
const WEDGE_ART                                                                                   = { object: { icon: "object", tone: "ok" }, unit: { icon: "unit", tone: "events" }, what: { icon: "unit", tone: "events" }, move: { icon: "move", tone: "paint" }, blocks: { icon: "blocks", tone: "indigo" }, turn: { icon: "turn", tone: "indigo" }, details: { icon: "details", tone: "more" }, try: { icon: "try", tone: "ok" }, remove: { icon: "remove", tone: "erase" } };
/** M1-1k static radial registry: one action list per tap-selected kind. Part 2 and Part 3 add actions here; the wheel itself never changes. */
export const RADIAL_ACTIONS                                                        = {
  unit: [{ id: "what", label: "What do they do?" }, { id: "move", label: "Move" }, { id: "details", label: "Details" }, { id: "try", label: "Test" }, { id: "remove", label: "Remove" }],
  object: [{ id: "turn", label: "Turn / Facing" }, { id: "move", label: "Move" }, { id: "blocks", label: "Blocks" }, { id: "details", label: "Details" }, { id: "remove", label: "Remove" }],
  tile: [{ id: "object", label: "Object" }, { id: "unit", label: "Unit" }],
};
/** M1-1k: the hard 6x2 radial cap from the M1-1a registry (at most 6 wedges a ring, 2 rings), with plain More / Back page wedges. */
export function radialPages(items                         , first                = null)                                {
  return pageRing(items, first).map((page) => page.map((w) => (w.page ? { ...w, label: w.id === "page:next" ? "More" : "Back" } : w)));
}
                                                                                                                       
/** M1-1k: clamp the ring centre so every wedge (within radius of the centre) stays inside the viewport with the safe padding on each side. */
export function clampRing(x        , y        , radius        , vw        , vh        , pad         )                                             {
  const fit = (v        , lo        , hi        )         => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
  return { x: fit(x, pad.left + radius, vw - pad.right - radius), y: fit(y, pad.top + radius, vh - pad.bottom - radius) };
}
                                                                                                                                                                                                    
/** The contextual wheel: a clear catch layer (tap outside closes) and a ring of >= 44 px wedges around the tapped cell. */
export function radialHtml(view            )         {
  const pages = radialPages(view.actions, view.first), page = pages[Math.min(view.page, pages.length - 1)] ?? NO_PAGE, n = Math.max(1, page.length);
  const wedges = page.map((w, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2, dx = Math.round(Math.cos(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10, dy = Math.round(Math.sin(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10;
        const art = WEDGE_ART[w.id];
    const tone = art === undefined ? "" : ' data-tone="' + art.tone + '"';
    const pic = art === undefined ? "" : toyIcon(art.icon);
    return '<button type="button" class="wedge' + (w.page ? " wedge-page" : "") + '" data-act="s:rad:' + esc(w.id) + '"' + tone + ' style="left:' + dx + "px;top:" + dy + 'px">' + pic + "<span>" + esc(w.label) + "</span></button>";
  }).join("");
  return '<div class="radial-catch" data-act="s:rad:close" aria-hidden="true"></div><div class="radial" role="menu" aria-label="' + esc(view.title) + '" data-radial="' + view.who + '" data-at="' + esc(view.at) + '"><span class="radial-hub">' + esc(view.title) + "</span>" + wedges + "</div>";
}
