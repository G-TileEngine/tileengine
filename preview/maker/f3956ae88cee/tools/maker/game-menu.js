import { icon,               } from "./icons.js";
import { studioShell } from "./studio.js";
import { esc } from "./html.js";
                                                                                                
const VIEWS                      = ["none", "menu", "switch", "units", "effects", "levels", "settings"];
let view           = "none";
export function menuView()           {
  return view;
}
export function menuSet(next        )       {
  const found = VIEWS.find((item) => item === next);
  if (found === undefined) {
    throw new Error(`maker: no menu view ${next}`);
  }
  view = found;
}
                                                                                                                                                                                                                                                             
const close = `<button type="button" class="btn icon" data-act="m:close" aria-label="Close">${icon("close")}</button>`;
const modal = (name        , inner        )         => `<div class="scrim" data-sheet="${name}"><div class="sheet" role="dialog"><div class="grabber"></div>${inner}</div></div>`;
const head = (title        )         => `<div class="sheet-head"><h2>${esc(title)}</h2>${close}</div>`;
const count = (n        , one        , many        )         => `${n} ${n === 1 ? one : many}`;
function row(act        , glyph          , name        , meta        )         {
  const tail = meta === "" ? "" : `<span class="meta">${esc(meta)}</span>`;
  return `<button type="button" class="list-row" data-act="${act}">${icon(glyph)}<span class="grow">${esc(name)}</span>${tail}${icon("chevron")}</button>`;
}
export function gameMenu(host          )         {
  const reason = "Made with a newer TileEngine. Open only.";
  const save = host.readOnly ? `<button type="button" class="list-row" disabled title="${esc(reason)}">${icon("save")}<span class="grow">Save</span>${icon("chevron")}</button>` : row("save", "save", "Save", host.dirty ? "Unsaved" : "Saved");
  const cont = host.resume ? `<button type="button" class="btn ghost" data-act="continue">Continue</button>` : "";
  const rows = [row("m:switch", "stages", "Stages & maps", count(host.stages, "stage", "stages")), row("m:units", "units", "Units", String(host.units)), row("m:levels", "levels", "Levels & XP", ""), row("m:settings", "grid", "Project Settings", ""), host.budgets, host.build, save, row("m:games", "games", "My games", "")];
  return modal("game-menu", `${head(host.name)}${rows.join("")}${cont}`);
}
export function stageSwitcher(rows                                                           , current        , readOnly         , tail        )         {
  const items = rows.map((item) => {
    const lead = item.id === current ? icon("check") : `<span class="slot"></span>`;
    const pick = `<button type="button" class="list-row" data-act="stage:${esc(item.id)}" aria-current="${item.id === current ? "true" : "false"}">${lead}<span class="grow">${esc(item.name)}</span></button>`;
    const more = readOnly ? "" : `<button type="button" class="btn icon" data-act="r:menu:stage:${esc(item.id)}" aria-label="Menu ${esc(item.name)}">${icon("more")}</button>`;
    return `<div class="pair">${pick}${more}</div>`;
  });
  const active = readOnly ? "" : `<p class="eyebrow">This stage</p><div class="map-acts"><button type="button" class="btn ghost" data-act="s:more:rename">${icon("edit")}Rename</button><button type="button" class="btn ghost" data-act="s:more:resize">${icon("resize")}Resize</button><button type="button" class="btn danger" data-act="s:more:fresh">Start new</button></div>`;
  return `<div class="scrim studio-scrim" data-sheet="stage-switcher">${studioShell("stages", "m:close", "Stages & maps", `<p class="eyebrow">Stages</p>${items.join("")}${active}${tail}`)}</div>`;
}
export function sectionSheet(name          , body        )         {
  if (name === "units" || name === "effects") {
    return `<div class="scrim studio-scrim" data-sheet="menu-${name}">${studioShell(name, "m:close", name === "units" ? "Units" : "Effects", body)}</div>`;
  }
  return modal(`menu-${name}`, `<div class="sheet-head bare">${close}</div>${body}`);
}
