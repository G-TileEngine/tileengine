import { icon, type IconName } from "./icons.ts";
import { LINK_LABEL } from "./stage-sheets.ts";
import { drawerHtml, type DrawerEntry } from "./drawer.ts";
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
const esc = (t: string): string => [...t].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
export type Tool = "paint" | "objects" | "rules" | "more";
export type LinkKind = keyof typeof LINK_LABEL;
export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
export type MoreHost = { readonly gridOn: boolean; readonly simple: boolean; readonly size: string; readonly readOnly: boolean };
const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
  { id: "paint", glyph: "paint", name: "Paint" },
  { id: "objects", glyph: "objects", name: "Objects" },
  { id: "rules", glyph: "rules", name: "Rules" },
  { id: "more", glyph: "more", name: "More" },
];
const KINDS: readonly LinkKind[] = ["stairs", "door", "gate"];
const pressed = (on: boolean): string => `aria-pressed="${on ? "true" : "false"}"`;
export function toolOf(text: string): Tool | null {
  const hit = TOOLS.find((item) => item.id === text);
  return hit === undefined ? null : hit.id;
}
export function aimOf(text: string): LinkKind | null {
  const hit = KINDS.find((item) => item === text);
  return hit === undefined ? null : hit;
}
export function toolBar(open: Tool | null, readOnly: boolean): string {
  const items = TOOLS.map((item) => {
    const off = readOnly && (item.id === "paint" || item.id === "objects") ? " disabled" : "";
    return `<button type="button" class="tool" data-act="s:tool:${item.id}" ${pressed(item.id === open)}${off}>${icon(item.glyph)}<span>${item.name}</span></button>`;
  });
  return `<nav class="toolbar" aria-label="Tools">${items.join("")}</nav>`;
}
function toolSheet(tool: Tool, title: string, inner: string): string {
  const close = `<button type="button" class="btn icon" data-act="s:tool:${tool}" aria-label="Close">${icon("close")}</button>`;
  return `<div class="tool-sheet" role="dialog" data-sheet="${tool}"><div class="sheet-head"><h2>${title}</h2>${close}</div>${inner}</div>`;
}
const FANTASY: readonly string[] = ["Fantasy"], MINE: readonly string[] = ["Mine"], NO_PACK: readonly string[] = [];
/** M1-1j: the Paint drawer (dock Paint and Walls). Built-in grounds are tagged Fantasy until the Part 2 pack tags arrive. */
export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
  const items: DrawerEntry[] = chips.map((chip) => ({ id: chip.id, label: chip.label, tags: FANTASY, html: `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>` }));
  const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
  return drawerHtml("paint", "Paint", "s:tool:paint", `<p class="sub">Pick a ground, then tap tiles.</p>`, items, line);
}
/** The Objects drawer (F4b2, M1-1j): object art as drawer items (recipes and art the creator made are tagged Mine, starter art Fantasy) over F4a's link chips. */
export function objectsSheet(aim: LinkKind | null, others: boolean, art: readonly Chip[], picked: string | null, status: string): string {
  const off = others ? "" : " disabled";
  const items = KINDS.map((id) => `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>`);
  const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
  const pics: DrawerEntry[] = art.map((chip) => ({ id: chip.id, label: chip.label, tags: chip.tone === "fantasy" ? FANTASY : chip.tone === "mine" ? MINE : NO_PACK, html: `<button type="button" class="pick" data-act="s:art:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic}${esc(chip.label)}</button>` }));
  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p>`;
  return drawerHtml("objects", "Objects", "s:tool:objects", top, pics, `${status}<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
}
/** The bar's ghost line (UX Option A, 17 Dec): "Place here" (a .btn, 48 px tall) when the spot fits, else "Can't stand here"; Cancel clears the ghost. */
export function ghostLine(fits: boolean, place: boolean): string {
  const cancel = `<button type="button" class="btn ghost" data-act="s:ghost-cancel">Cancel</button>`;
  const body = fits && place ? `<button type="button" class="btn primary" data-act="s:put">Place here</button>` : `<span>${fits ? "Tap another tile" : "Can't stand here"}</span>`;
  return `<div class="chip" role="status">${body}${cancel}</div>`;
}
const ARROWS: readonly (readonly [string, string, string])[] = [["l", "←", "Nudge left"], ["u", "↑", "Nudge up"], ["d", "↓", "Nudge down"], ["r", "→", "Nudge right"]];
/** A placed object's sheet (F4b2): blocks, the 4-arrow nudge pad in art px, Move and Delete. */
export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string, face = ""): string {
  const pad = ARROWS.map(([dir, glyph, label]) => `<button type="button" class="btn icon" data-act="s:nudge:${dir}" aria-label="${label}">${glyph}</button>`).join("");
  const body = `${face}${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-move">Move</button><button type="button" class="btn danger" data-act="s:obj-delete">Delete</button><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
  return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
}
function row(act: string, glyph: IconName, name: string, meta: string, danger: boolean): string {
  const tail = meta === "" ? "" : `<span class="meta">${esc(meta)}</span>`;
  return `<button type="button" class="list-row${danger ? " danger" : ""}" data-act="s:more:${act}">${icon(glyph)}<span class="grow">${name}</span>${tail}${icon("chevron")}</button>`;
}
export function moreSheet(host: MoreHost): string {
  const rows = [row("rules", "rules", "Rules", "", false), row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
  if (!host.readOnly) {
    rows.push(row("fresh", "plus", "Start new", "", true), row("resize", "resize", "Resize", host.size, false), row("rename", "edit", "Rename", "", false));
  }
  return toolSheet("more", "More", rows.join(""));
}
