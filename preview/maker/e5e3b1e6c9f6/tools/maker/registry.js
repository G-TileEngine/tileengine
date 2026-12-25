/** M1-1a static shell registry: six fixed slots, hard chrome caps, capability gating. Data plus pure functions only; no runtime plugin loading. */
                                                                            
export const SLOTS                  = ["dock", "rail", "drawer", "pill", "radial", "sheet"];
export const DOCK_MAX = 6, PILL_MAX = 4, RADIAL_WEDGES = 6, RADIAL_PAGES = 2, TOUCH_MIN = 44;
                                                          
                                                                                                                     
                                                                                                                                                                      
const always = ()          => true;
const editable = (ctx          )          => !ctx.readOnly;
const on = (kind         ) => (ctx          )          => ctx.selection === kind;
const row = (id        , slot      , label        , needs                    = [], when                             = always)       => ({ id, slot, label, needs, when });
/** Every Maker control has exactly one home. Rows for later slices (Walls, Move, lenses, radial wedges) are declared here and shown by the slice that mounts them. */
export const REGISTRY                  = [
  row("dock:paint", "dock", "Paint", [], editable), row("dock:erase", "dock", "Erase", ["eraseTool"], editable), row("dock:events", "dock", "Events", ["eventsTool"], editable),
  row("dock:walls", "dock", "Walls", ["wallsTool"], editable), row("dock:more", "dock", "More"),
  row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:rules", "rail", "Stage Rules"), row("rail:view", "rail", "View & Art"), row("rail:hud", "rail", "Game UI", ["hudKit"]),
  row("drawer:terrain", "drawer", "Terrain"), row("drawer:props", "drawer", "Props"), row("drawer:recipes", "drawer", "Recipes", ["recipes"]), row("drawer:units", "drawer", "Units"), row("drawer:links", "drawer", "Links"),
  row("pill:undo", "pill", "Undo", [], editable), row("pill:map", "pill", "Map"), row("pill:play", "pill", "Play"), row("pill:more", "pill", "More"),
  row("radial:unit", "radial", "Unit actions", [], on("unit")), row("radial:object", "radial", "Object actions", [], on("object")),
  row("radial:object-face", "radial", "Turn / Facing", ["multiFacing"], on("object")), row("radial:tile", "radial", "Tile actions", [], on("tile")),
  row("sheet:effects", "sheet", "Effect Studio"), row("sheet:unit", "sheet", "Unit Studio"), row("sheet:stages", "sheet", "Stages & maps"),
];
/** A row shows only when its when(ctx) holds and ctx grants every capability it needs. */
export function shown(item      , ctx          )          {
  return item.when(ctx) && item.needs.every((cap) => ctx.caps.includes(cap));
}
export function slotItems(slot      , ctx          , items                  = REGISTRY)                  {
  return items.filter((item) => item.slot === slot && shown(item, ctx));
}
                                                                                             
/** Bottom dock: at most 6 slots; anything past the cap is reported, never silently drawn. */
export function dockLayout(ctx          , items                  = REGISTRY)         {
  const all = slotItems("dock", ctx, items);
  return { shown: all.slice(0, DOCK_MAX), overflow: all.slice(DOCK_MAX) };
}
/** Top-right pills: at most 4 pills, the rest behind one overflow (...). */
export function pillLayout(ctx          , items                  = REGISTRY)                                      {
  const all = slotItems("pill", ctx, items);
  return { shown: all.slice(0, PILL_MAX), overflow: all.slice(PILL_MAX), more: all.length > PILL_MAX };
}
                                                                                            
const PAGE_ROOM = RADIAL_WEDGES - 1;
/** Paged radial: <= 6 wedges per ring, max 2 pages. With more than 6 actions a ring spends one wedge on ▸ next / ◂ back. `first` (Unit "What do they do?") is kept on page 1. */
export function radialPages(actions                                                            , first                = null)                                {
  const pin = actions.find((a) => a.id === first), rest = actions.filter((a) => a.id !== first);
  const list = pin === undefined ? [...actions] : [pin, ...rest];
  const wedge = (a                                                 )        => ({ id: a.id, label: a.label, page: false });
  if (list.length <= RADIAL_WEDGES) {
    return [list.map(wedge)];
  }
  const kept = list.slice(0, PAGE_ROOM * RADIAL_PAGES);
  const one          = [...kept.slice(0, PAGE_ROOM).map(wedge), { id: "page:next", label: "More ▸", page: true }];
  const two          = [{ id: "page:back", label: "Back ◂", page: true }, ...kept.slice(PAGE_ROOM).map(wedge)];
  return [one, two];
}
                                                              
/** Clamp the radial centre so the whole ring stays inside the viewport and above the bottom dock. */
export function clampRing(at      , view                                            , radius        , dockH        )       {
  const fit = (v        , lo        , hi        )         => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
  return { x: fit(at.x, radius, view.w - radius), y: fit(at.y, radius, view.h - dockH - radius) };
}
                                                                                                           
                                                                                          
export const DRAWER_CHIPS                    = ["All", "Fantasy", "Neon", "Store", "Mine"];
/** One shared searchable drawer host: sources are declared once and every drawer reads the same filtered list. */
export function drawerList(sources                         , query        , chip        )                        {
  const q = query.trim().toLowerCase();
  return sources.flatMap((s) => s.items).filter((item) => (chip === "All" || item.tags.includes(chip)) && (q === "" || item.label.toLowerCase().includes(q)));
}
