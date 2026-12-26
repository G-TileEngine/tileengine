import { icon,               } from "./icons.js";
import { toyIcon,                                } from "./toy-icons.js";
import { dockLayout, pillLayout,               } from "./registry.js";
/** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
                                                                                                                                       
                                                                                                             
export const DOCK_CAPS                    = ["eraseTool", "eventsTool"];
const GLYPH                                     = { "dock:paint": "paint", "dock:erase": "close", "dock:events": "rules", "dock:walls": "wall", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
const DOCK_ACT                                   = { "dock:paint": "s:tool:paint", "dock:erase": "s:tool:erase", "dock:events": "s:tool:events", "dock:walls": "s:dock:walls", "dock:more": "s:tool:more" };
const PILL_ACT                                   = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
const DOCK_ART                                                                                   = { "dock:paint": { icon: "paint", tone: "paint" }, "dock:erase": { icon: "erase", tone: "erase" }, "dock:events": { icon: "events", tone: "events" }, "dock:walls": { icon: "walls", tone: "indigo" }, "dock:more": { icon: "more", tone: "more" } };
const NO_TOOL = "";
const MORE_DOCK = "s:tool:more", MORE_PILL = "m:menu";
const glyph = (id        )         => {
  const name = GLYPH[id];
  return name === undefined ? "" : icon(name);
};
const pressed = (on         )         => 'aria-pressed="' + (on ? "true" : "false") + '"';
/** The bottom dock keeps the toolbar class and the s:tool:* actions, so every existing tool path and the pinned smoke still find it. */
export function dockBar(host          )         {
  const ctx           = { readOnly: host.readOnly, caps: DOCK_CAPS, selection: "none" };
  const items = dockLayout(ctx).shown.map((item) => {
    const act = DOCK_ACT[item.id] ?? MORE_DOCK, edit = item.id !== "dock:more";
    const on = item.id === "dock:walls" ? host.walls : item.id === "dock:move" ? host.moving : item.id === "dock:paint" ? host.open === "paint" && !host.walls : act === "s:tool:" + (host.open ?? NO_TOOL);
    const off = host.readOnly && edit ? " disabled" : "";
        const art = DOCK_ART[item.id];
    const tone = art === undefined ? "" : ' data-tone="' + art.tone + '"';
    const pic = art === undefined ? glyph(item.id) : toyIcon(art.icon);
    return '<button type="button" class="tool" data-act="' + act + '" ' + pressed(on) + tone + off + ">" + pic + "<span>" + item.label + "</span></button>";
  });
  return '<nav class="toolbar dock6" aria-label="Tools">' + items.join("") + "</nav>";
}
/** Top-right pills: Undo, Map (opens the Map Overview), Play (Test) and More (the Game menu). */
export function pillBar(host          )         {
  const ctx           = { readOnly: host.readOnly, caps: [], selection: "none" };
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
