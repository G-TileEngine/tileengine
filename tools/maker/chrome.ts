import { icon, type IconName } from "./icons.ts";
import { dockLayout, pillLayout, type ShellCtx } from "./registry.ts";
/** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
export type DockHost = { readonly open: string | null; readonly readOnly: boolean; readonly walls: boolean; readonly moving: boolean };
export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean; readonly canRedo?: boolean };
const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:walls": "wall", "dock:objects": "objects", "dock:units": "units", "dock:move": "move", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:walls": "s:dock:walls", "dock:objects": "s:tool:objects", "dock:units": "m:units", "dock:move": "s:dock:move", "dock:more": "s:tool:more" };
const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
const NO_TOOL = "";
const MORE_DOCK = "s:tool:more", MORE_PILL = "m:menu";
const glyph = (id: string): string => {
  const name = GLYPH[id];
  return name === undefined ? "" : icon(name);
};
const pressed = (on: boolean): string => 'aria-pressed="' + (on ? "true" : "false") + '"';
/** The bottom dock keeps the toolbar class and the s:tool:* actions, so every existing tool path and the pinned smoke still find it. */
export function dockBar(host: DockHost): string {
  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
  const items = dockLayout(ctx).shown.map((item) => {
    const act = DOCK_ACT[item.id] ?? MORE_DOCK, edit = item.id === "dock:paint" || item.id === "dock:walls" || item.id === "dock:objects" || item.id === "dock:move";
    const on = item.id === "dock:walls" ? host.walls : item.id === "dock:move" ? host.moving : item.id === "dock:paint" ? host.open === "paint" && !host.walls : act === "s:tool:" + (host.open ?? NO_TOOL);
    const off = host.readOnly && edit ? " disabled" : "";
    return '<button type="button" class="tool" data-act="' + act + '" ' + pressed(on) + off + ">" + glyph(item.id) + "<span>" + item.label + "</span></button>";
  });
  return '<nav class="toolbar dock6" aria-label="Tools">' + items.join("") + "</nav>";
}
/** Top-right pills: Undo, Map (opens the Map Overview), Play (Test) and More (the Game menu). */
export function pillBar(host: PillHost): string {
  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
  const items = pillLayout(ctx).shown.map((item) => {
    const act = PILL_ACT[item.id] ?? MORE_PILL;
    if (item.id === "pill:undo") {
      const off = host.canUndo ? "" : " disabled";
      const undo = '<button type="button" class="pill-btn" data-act="s:undo" aria-label="Undo"' + off + ">" + glyph(item.id) + "</button>";
      return host.canRedo === true ? '<span class="pill-split">' + undo + '<button type="button" class="pill-btn" data-act="s:redo" aria-label="Redo">' + icon("redo") + "</button></span>" : undo;
    }
    const cls = item.id === "pill:play" ? "btn primary pill-btn" : "pill-btn";
    const label = item.id === "pill:play" ? "Test" : item.label;
    return '<button type="button" class="' + cls + '" data-act="' + act + '" aria-label="' + label + '">' + glyph(item.id) + "</button>";
  });
  return '<div class="pills" role="group" aria-label="Stage pills">' + items.join("") + "</div>";
}
