import { icon, type IconName } from "./icons.ts";
import { toyBadge, type ToyIconName, type ToyTone } from "./toy-icons.ts";
import { LINK_LABEL } from "./stage-sheets.ts";
import { drawerHtml, type DrawerEntry } from "./drawer.ts";
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
const esc = (t: string): string => [...t].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
export type Tool = "paint" | "objects" | "rules" | "more" | "erase" | "events";
export type LinkKind = keyof typeof LINK_LABEL;
export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
export type StudioGroup = "Art & Sprites" | "Effects & Combat" | "Scenes, Story & Game UI" | "Share & Extend";
export type StudioEntry = { readonly id: string; readonly group: StudioGroup; readonly label: string; readonly glyph: IconName; readonly needs: readonly string[] };
export const STUDIO_GROUPS: readonly StudioGroup[] = ["Art & Sprites", "Effects & Combat", "Scenes, Story & Game UI", "Share & Extend"];
export const STUDIO_CAPS: readonly string[] = [];
export const STUDIOS: readonly StudioEntry[] = [
  { id: "bakeSketchbook", group: "Art & Sprites", label: "Bake Sketchbook", glyph: "image", needs: ["bakeSketchbook"] },
  { id: "spriteFitter", group: "Art & Sprites", label: "Sprite Fitter", glyph: "image", needs: ["spriteFitter"] },
  { id: "animStudio", group: "Art & Sprites", label: "Character & Animation Studio", glyph: "units", needs: ["animStudio"] },
  { id: "effects", group: "Effects & Combat", label: "Effects", glyph: "effects", needs: [] },
  { id: "combatRoom", group: "Effects & Combat", label: "Combat Test Realm", glyph: "play", needs: ["combatRoom"] },
  { id: "sceneDirector", group: "Scenes, Story & Game UI", label: "Scene / Cutscene Director", glyph: "stages", needs: ["sceneDirector"] },
  { id: "hudKit", group: "Scenes, Story & Game UI", label: "Game UI & HUD Kit", glyph: "grid", needs: ["hudKit"] },
  { id: "shareCodes", group: "Share & Extend", label: "Share Codes", glyph: "save", needs: ["shareCodes"] },
  { id: "mods", group: "Share & Extend", label: "Creator / Modding Kit", glyph: "more", needs: ["mods"] },
];
const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
  { id: "paint", glyph: "paint", name: "Paint" },
  { id: "objects", glyph: "objects", name: "Objects" },
  { id: "rules", glyph: "rules", name: "Rules" },
  { id: "more", glyph: "more", name: "More" },
  { id: "erase", glyph: "close", name: "Erase" },
  { id: "events", glyph: "rules", name: "Events" },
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
  const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`, chip = chips.find((item) => item.id === picked);
  return drawerHtml("paint", "Paint", "s:tool:paint", `<p class="sub">Pick a ground, then tap tiles.</p>`, items, line, picked === null ? null : { label, pic: chip === undefined ? "" : chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic });
}
/** The Objects drawer (F4b2, M1-1j): object art as drawer items (recipes and art the creator made are tagged Mine, starter art Fantasy) over F4a's link chips. */
export function objectsSheet(_aim: LinkKind | null, _others: boolean, art: readonly Chip[], picked: string | null, status: string): string {
  const pics: DrawerEntry[] = art.map((chip) => ({ id: chip.id, label: chip.label, tags: chip.tone === "fantasy" ? FANTASY : chip.tone === "mine" ? MINE : NO_PACK, html: `<button type="button" class="pick" data-act="s:art:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic}${esc(chip.label)}</button>` }));
  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p>`, chip = art.find((item) => item.id === picked);
  return drawerHtml("objects", "Objects", "s:tool:objects", top, pics, status, chip === undefined ? null : { label: chip.label, pic: chip.pic });
}
/** The bar's ghost line (UX Option A, 17 Dec): "Place here" (a .btn, 48 px tall) when the spot fits, else "Can't stand here"; Cancel clears the ghost. */
export function ghostLine(fits: boolean, place: boolean): string {
  const cancel = `<button type="button" class="btn ghost" data-act="s:ghost-cancel">Cancel</button>`;
  const body = fits && place ? `<button type="button" class="btn primary" data-act="s:put">Place here</button>` : `<span>${fits ? "Tap another tile" : "Can't stand here"}</span>`;
  return `<div class="chip" role="status">${body}${cancel}</div>`;
}
const ARROWS: readonly (readonly [string, string, string])[] = [["l", "←", "Nudge left"], ["u", "↑", "Nudge up"], ["d", "↓", "Nudge down"], ["r", "→", "Nudge right"]];
/** A placed object's precision sheet (M1-1m): Facing (if directional), Blocks the way, 4-arrow nudge pad, Done. Move and Remove live on the Object radial. */
export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string, face = ""): string {
  const pad = ARROWS.map(([dir, glyph, label]) => `<button type="button" class="btn icon" data-act="s:nudge:${dir}" aria-label="${label}">${glyph}</button>`).join("");
  const body = `${face}${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
  return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
}
const GROUP_MIN = 4;
const STUDIO_ART: Readonly<Record<string, { readonly icon: ToyIconName; readonly tone: ToyTone }>> = { bakeSketchbook: { icon: "art", tone: "paint" }, spriteFitter: { icon: "art", tone: "indigo" }, animStudio: { icon: "unit", tone: "events" }, effects: { icon: "effects", tone: "more" }, combatRoom: { icon: "try", tone: "erase" }, sceneDirector: { icon: "scene", tone: "indigo" }, hudKit: { icon: "details", tone: "paint" }, shareCodes: { icon: "share", tone: "ok" }, mods: { icon: "more", tone: "more" } };
const DEFAULT_STUDIO_ART = { icon: "more", tone: "more" } as const;
function studioCard(entry: StudioEntry): string {
  const art = STUDIO_ART[entry.id] ?? DEFAULT_STUDIO_ART;
  return `<button type="button" class="list-row studio-card" data-act="s:more:${entry.id}">${toyBadge(art.icon, art.tone)}<span class="grow">${esc(entry.label)}</span>${icon("chevron")}</button>`;
}
/** M1-1m progressive Studios launcher: flat cards when 1-3 live, grouped under 4 permanent buckets when 4+ live. */
export function moreSheet(caps: readonly string[] = STUDIO_CAPS): string {
  const live = STUDIOS.filter((entry) => entry.needs.every((cap) => caps.includes(cap)));
  if (live.length < GROUP_MIN) {
    return toolSheet("more", "More", live.map(studioCard).join(""));
  }
  const sections = STUDIO_GROUPS.flatMap((group) => {
    const mine = live.filter((entry) => entry.group === group);
    return mine.length === 0 ? [] : [`<p class="eyebrow">${esc(group)}</p>${mine.map(studioCard).join("")}`];
  });
  return toolSheet("more", "More", sections.join(""));
}
const ERASE_DONE = "Done";
/** M1-1n Erase: no palette drawer, one compact strip above the dock. */
export function eraseStrip(): string {
  return `<div class="tool-sheet drawer tray-min" role="dialog" data-sheet="erase"><span class="tray-pill" role="status"><span>Erasing · Tap tiles to clear</span></span><button type="button" class="btn ghost" data-act="s:tool:erase">${ERASE_DONE}</button></div>`;
}
/** M1-1n Events: stage links (Stairs, Door, Gate) live here. The tail holds the picked link's Autosave here / Remove link. */
export function eventsSheet(aim: LinkKind | null, others: boolean, tail: string): string {
  const off = others ? "" : " disabled";
  const items: DrawerEntry[] = KINDS.map((id) => ({ id, label: LINK_LABEL[id], tags: FANTASY, html: `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>` }));
  const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
  return drawerHtml("events", "Events", "s:tool:events", `<p class="sub">${line}</p>`, items, tail, aim === null ? null : { label: LINK_LABEL[aim], pic: "" });
}
