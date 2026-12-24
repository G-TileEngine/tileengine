import { icon } from "./icons.js";
import { DRAWER_CHIPS, drawerList } from "./registry.js";
import { esc } from "./html.js";
/** M1-1j: the shared searchable bottom drawer. Paint (and Walls) and Objects draw their pickers through it: a search box, the pack chips and one scrolling item list. Pure strings and small per-drawer state; no DOM. */
                                                                                                                                   
/** The pack chips, in registry order. Part 2 and Part 3 add chips to DRAWER_CHIPS in registry.ts, and the drawer shows them. */
export const drawerChips = ()                    => DRAWER_CHIPS;
const NO_PIC = "", CHIP_ALL = "All", NO_STATE = { query: "", chip: CHIP_ALL }, SCROLL_KEYS_MAX = 16, NO_SCROLL = { top: 0, left: 0 };
                                                   
const states = new Map                     (), scrolls = new Map                                       (), mins = new Set        ();
const stateOf = (key        )              => states.get(key) ?? NO_STATE;
/** The search text and the picked chip of one drawer, kept while it is closed. */
export function drawerQuery(key        , query        )       {
  states.set(key, { ...stateOf(key), query });
}
/** Picks a pack chip of one drawer (s:drawer:chip:<key>:<chip>). Returns true when the action was a chip of a known drawer. */
export function drawerChip(act        )          {
  const [key, chip] = act.startsWith("s:drawer:chip:") ? act.slice(14).split(":") : [];
  if (key === undefined || chip === undefined || !DRAWER_CHIPS.includes(chip)) {
    return false;
  }
  states.set(key, { ...stateOf(key), chip });
  return true;
}
/** Scroll kept per drawer key: the item list (top) and the chip row (left). Bounded: the oldest key goes when the map is full. */
export function drawerScroll(key        , top        , left        )       {
  scrolls.delete(key);
  if (scrolls.size >= SCROLL_KEYS_MAX) {
    const oldest = scrolls.keys().next().value;
    if (oldest !== undefined) {
      scrolls.delete(oldest);
    }
  }
  scrolls.set(key, { top, left });
}
/** M1-1n collapsed active-tray state per drawer key. Bounded like the scroll map: the oldest key goes when the set is full (Law 13). */
export function drawerSetMin(key        , on         )       {
  mins.delete(key);
  if (!on) {
    return;
  }
  if (mins.size >= SCROLL_KEYS_MAX) {
    const oldest = mins.keys().next().value;
    if (oldest !== undefined) {
      mins.delete(oldest);
    }
  }
  mins.add(key);
}
export const drawerIsMin = (key        )          => mins.has(key);
/** Minimize (s:drawer:min:<key>) or expand (s:drawer:max:<key>) one drawer. Returns true when the action was a tray toggle. */
export function drawerFold(act        )          {
  const min = act.startsWith("s:drawer:min:"), key = min ? act.slice(13) : act.startsWith("s:drawer:max:") ? act.slice(13) : "";
  if (key === "") {
    return false;
  }
  drawerSetMin(key, min);
  return true;
}
export const drawerScrollOf = (key        )                                                  => scrolls.get(key) ?? NO_SCROLL;
const pressed = (on         )         => `aria-pressed="${on ? "true" : "false"}"`;
/** True when the entry passes the drawer's search text and chip (the shared registry filter). */
export const drawerShows = (entry             , query        , chip        )          => drawerList([{ id: entry.id, items: [entry] }], query, chip).length > 0;
export const DRAWER_EMPTY = "Nothing matches";
/** One drawer: head with Close, search box, chip row, scrolling items, then any extra lines (status, link chips). */
export function drawerHtml(key        , title        , closeAct        , lead        , entries                        , tail        , active                                                          = null)         {
  const now = stateOf(key), close = `<button type="button" class="btn icon" data-act="${esc(closeAct)}" aria-label="Close">${icon("close")}</button>`;
  if (drawerIsMin(key)) {
    const pill = active === null ? { label: title, pic: NO_PIC } : active;
    return `<div class="tool-sheet drawer tray-min" role="dialog" data-sheet="${esc(key)}" data-drawer="${esc(key)}"><button type="button" class="tray-pill" data-act="s:drawer:max:${esc(key)}" aria-label="Expand palette">${pill.pic}<span>${esc(pill.label)}</span></button><button type="button" class="btn icon" data-act="s:drawer:max:${esc(key)}" aria-label="Expand palette">${icon("down")}</button>${close}</div>`;
  }
  const chips = drawerChips().map((chip) => `<button type="button" class="drawer-chip" data-act="s:drawer:chip:${esc(key)}:${esc(chip)}" ${pressed(chip === now.chip)}>${esc(chip)}</button>`).join("");
  const items = entries.map((entry) => `<span class="drawer-item" data-drawer-item="${esc(entry.label)}" data-tags="${esc(entry.tags.join("|"))}"${drawerShows(entry, now.query, now.chip) ? "" : " hidden"}>${entry.html}</span>`).join("");
  const none = entries.some((entry) => drawerShows(entry, now.query, now.chip)) ? " hidden" : "";
  return `<div class="tool-sheet drawer" role="dialog" data-sheet="${esc(key)}" data-drawer="${esc(key)}"><div class="sheet-head"><h2>${esc(title)}</h2><span class="tray-acts"><button type="button" class="btn icon" data-act="s:drawer:min:${esc(key)}" aria-label="Minimize">${icon("down")}</button>${close}</span></div><input type="search" class="drawer-find" data-drawer-find="${esc(key)}" value="${esc(now.query)}" placeholder="Search ${esc(title)}" aria-label="Search ${esc(title)}" autocomplete="off">${lead}<div class="drawer-chips" data-drawer-chips="${esc(key)}" role="group" aria-label="Packs">${chips}</div><div class="drawer-list chips" data-drawer-list="${esc(key)}">${items}<p class="sub drawer-empty"${none}>${DRAWER_EMPTY}</p></div>${tail}</div>`;
}
                                                                                                   
let overview = false;
export const mapOpen = ()          => overview;
export function mapShut()       {
  overview = false;
}
/** The Map pill (s:map) opens or closes the Map Overview. */
export function mapToggle()       {
  overview = !overview;
}
const MINI_W = 300, MINI_H = 380, MINI_MIN = 4;
/** M1-1j Map Overview: a panel over the stage with the stage size, a compact minimap (tap a cell to jump the camera there), Fit and recentre and Stages & maps. */
export function mapOverview(name        , cols        , rows        , cells                     )         {
  const px = Math.max(MINI_MIN, Math.floor(Math.min(MINI_W / Math.max(1, cols), MINI_H / Math.max(1, rows))));
  const mini = cells.map((cell, i) => {
    const c = i % Math.max(1, cols), r = Math.floor(i / Math.max(1, cols)), mark = cell.unit ? " unit" : cell.object ? " obj" : "";
    return `<button type="button" class="mini-cell t-${esc(cell.tone)}${mark}" data-act="s:map:go:${c},${r}" aria-label="Go to tile ${c},${r}"></button>`;
  }).join("");
  return `<div class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"><div class="sheet-head"><h2>Map Overview</h2><button type="button" class="btn icon" data-act="s:map:close" aria-label="Close">${icon("close")}</button></div><p class="sub">${esc(name)} · ${cols}×${rows}</p><div class="mini-map" style="grid-template-columns:repeat(${cols},${px}px);grid-auto-rows:${px}px">${mini}</div><div class="map-acts"><button type="button" class="btn ghost" data-act="s:recentre">Fit and recentre</button><button type="button" class="btn ghost" data-act="s:cam:out" aria-label="Zoom out">−</button><button type="button" class="btn ghost" data-act="s:cam:in" aria-label="Zoom in">+</button></div></div>`;
}
