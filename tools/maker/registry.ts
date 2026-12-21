/** M1-1a static shell registry: six fixed slots, hard chrome caps, capability gating. Data plus pure functions only; no runtime plugin loading. */
export type Slot = "dock" | "rail" | "drawer" | "pill" | "radial" | "sheet";
export const SLOTS: readonly Slot[] = ["dock", "rail", "drawer", "pill", "radial", "sheet"];
export const DOCK_MAX = 6, PILL_MAX = 4, RADIAL_WEDGES = 6, RADIAL_PAGES = 2, TOUCH_MIN = 44;
export type SelKind = "none" | "unit" | "object" | "tile";
export type ShellCtx = { readonly readOnly: boolean; readonly caps: readonly string[]; readonly selection: SelKind };
export type Item = { readonly id: string; readonly slot: Slot; readonly label: string; readonly needs: readonly string[]; readonly when: (ctx: ShellCtx) => boolean };
const always = (): boolean => true;
const editable = (ctx: ShellCtx): boolean => !ctx.readOnly;
const on = (kind: SelKind) => (ctx: ShellCtx): boolean => ctx.selection === kind;
const row = (id: string, slot: Slot, label: string, needs: readonly string[] = [], when: (ctx: ShellCtx) => boolean = always): Item => ({ id, slot, label, needs, when });
/** Every Maker control has exactly one home. Rows for later slices (Walls, Move, lenses, radial wedges) are declared here and shown by the slice that mounts them. */
export const REGISTRY: readonly Item[] = [
  row("dock:paint", "dock", "Paint", [], editable), row("dock:walls", "dock", "Walls", [], editable), row("dock:objects", "dock", "Objects", [], editable),
  row("dock:units", "dock", "Units"), row("dock:move", "dock", "Move", [], editable), row("dock:more", "dock", "More"),
  row("rail:colours", "rail", "Colours / Materials"), row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:camera", "rail", "Camera"), row("rail:rules", "rail", "Stage Rules"),
  row("drawer:terrain", "drawer", "Terrain"), row("drawer:props", "drawer", "Props"), row("drawer:recipes", "drawer", "Recipes", ["recipes"]), row("drawer:units", "drawer", "Units"), row("drawer:links", "drawer", "Links"),
  row("pill:undo", "pill", "Undo", [], editable), row("pill:map", "pill", "Map"), row("pill:play", "pill", "Play"), row("pill:more", "pill", "More"),
  row("radial:unit", "radial", "Unit actions", [], on("unit")), row("radial:object", "radial", "Object actions", [], on("object")),
  row("radial:object-face", "radial", "Turn / Facing", ["multiFacing"], on("object")), row("radial:tile", "radial", "Tile actions", [], on("tile")),
  row("sheet:effects", "sheet", "Effect Studio"), row("sheet:unit", "sheet", "Unit Studio"), row("sheet:stages", "sheet", "Stages & maps"),
];
/** A row shows only when its when(ctx) holds and ctx grants every capability it needs. */
export function shown(item: Item, ctx: ShellCtx): boolean {
  return item.when(ctx) && item.needs.every((cap) => ctx.caps.includes(cap));
}
export function slotItems(slot: Slot, ctx: ShellCtx, items: readonly Item[] = REGISTRY): readonly Item[] {
  return items.filter((item) => item.slot === slot && shown(item, ctx));
}
export type Capped = { readonly shown: readonly Item[]; readonly overflow: readonly Item[] };
/** Bottom dock: at most 6 slots; anything past the cap is reported, never silently drawn. */
export function dockLayout(ctx: ShellCtx, items: readonly Item[] = REGISTRY): Capped {
  const all = slotItems("dock", ctx, items);
  return { shown: all.slice(0, DOCK_MAX), overflow: all.slice(DOCK_MAX) };
}
/** Top-right pills: at most 4 pills, the rest behind one overflow (...). */
export function pillLayout(ctx: ShellCtx, items: readonly Item[] = REGISTRY): Capped & { readonly more: boolean } {
  const all = slotItems("pill", ctx, items);
  return { shown: all.slice(0, PILL_MAX), overflow: all.slice(PILL_MAX), more: all.length > PILL_MAX };
}
export type Wedge = { readonly id: string; readonly label: string; readonly page: boolean };
const PAGE_ROOM = RADIAL_WEDGES - 1;
/** Paged radial: <= 6 wedges per ring, max 2 pages. With more than 6 actions a ring spends one wedge on ▸ next / ◂ back. `first` (Unit "What do they do?") is kept on page 1. */
export function radialPages(actions: readonly { readonly id: string; readonly label: string }[], first: string | null = null): readonly (readonly Wedge[])[] {
  const pin = actions.find((a) => a.id === first), rest = actions.filter((a) => a.id !== first);
  const list = pin === undefined ? [...actions] : [pin, ...rest];
  const wedge = (a: { readonly id: string; readonly label: string }): Wedge => ({ id: a.id, label: a.label, page: false });
  if (list.length <= RADIAL_WEDGES) {
    return [list.map(wedge)];
  }
  const kept = list.slice(0, PAGE_ROOM * RADIAL_PAGES);
  const one: Wedge[] = [...kept.slice(0, PAGE_ROOM).map(wedge), { id: "page:next", label: "More ▸", page: true }];
  const two: Wedge[] = [{ id: "page:back", label: "Back ◂", page: true }, ...kept.slice(PAGE_ROOM).map(wedge)];
  return [one, two];
}
export type Ring = { readonly x: number; readonly y: number };
/** Clamp the radial centre so the whole ring stays inside the viewport and above the bottom dock. */
export function clampRing(at: Ring, view: { readonly w: number; readonly h: number }, radius: number, dockH: number): Ring {
  const fit = (v: number, lo: number, hi: number): number => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
  return { x: fit(at.x, radius, view.w - radius), y: fit(at.y, radius, view.h - dockH - radius) };
}
export type DrawerItem = { readonly id: string; readonly label: string; readonly tags: readonly string[] };
export type DrawerSource = { readonly id: string; readonly items: readonly DrawerItem[] };
export const DRAWER_CHIPS: readonly string[] = ["All", "Fantasy", "Neon", "Store", "Mine"];
/** One shared searchable drawer host: sources are declared once and every drawer reads the same filtered list. */
export function drawerList(sources: readonly DrawerSource[], query: string, chip: string): readonly DrawerItem[] {
  const q = query.trim().toLowerCase();
  return sources.flatMap((s) => s.items).filter((item) => (chip === "All" || item.tags.includes(chip)) && (q === "" || item.label.toLowerCase().includes(q)));
}
