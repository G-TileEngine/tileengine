import { footprintCells, ONE_CELL, standAll, type Footprint } from "../../core/grid/index.ts";
import { readNudge, seatOf, type ObjFacing, type Seat, type TileSize } from "../../project/read/placed.ts";
import type { Sq } from "../../types/core-types.ts";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const side = (v: unknown): number => (typeof v === "number" && Number.isInteger(v) ? v : 0);
/** A placed recipe reference on a map object. */
export type PlacedRecipe = { readonly ref: string; readonly params?: Readonly<Record<string, string | number | boolean>>; readonly seed?: number };
/** A placed object the maker shows: its list index, asset or recipe, standing cells, and its drawn nudge (none when bad). */
export type Placed = { readonly index: number; readonly assetId: string | null; readonly recipe: PlacedRecipe | null; readonly seat: Seat; readonly cells: readonly Sq[]; readonly nudge: { readonly x: number; readonly y: number }; readonly facing?: unknown };
const NO_NUDGE = { x: 0, y: 0 } as const;
const rowsOf = (map: Obj): unknown[] => [...list(map["objects"])];
function recipeOf(row: Obj): PlacedRecipe | null {
  const rec = row["recipe"];
  if (!isObj(rec) || typeof rec["ref"] !== "string" || rec["ref"].length === 0) return null;
  const out: { ref: string; params?: Readonly<Record<string, string | number | boolean>>; seed?: number } = { ref: rec["ref"] };
  if (isObj(rec["params"])) {
    out.params = rec["params"] as Readonly<Record<string, string | number | boolean>>;
  }
  if (typeof rec["seed"] === "number" && Number.isInteger(rec["seed"])) {
    out.seed = rec["seed"];
  }
  return out;
}
/** The map's standing objects (the grid's rule, standAll) that name an asset or a recipe, in list order. */
export function placedRows(map: Obj, tile: TileSize): Placed[] {
  const rows = rowsOf(map), seats = rows.map(seatOf), out: Placed[] = [];
  standAll(seats, side(map["cols"]), side(map["rows"])).forEach((stand, index) => {
    const row = rows[index], seat = seats[index];
    if (stand.code !== null || !isObj(row) || seat === undefined) return;
    const assetId = typeof row["assetId"] === "string" ? row["assetId"] : null, recipe = assetId === null ? recipeOf(row) : null;
    if (assetId !== null || recipe !== null) {
      out.push({ index, assetId, recipe, seat, cells: stand.cells, nudge: readNudge(row["nudge"], tile).nudge ?? NO_NUDGE, ...(Object.hasOwn(row, "facing") ? { facing: row["facing"] } : {}) });
    }
  });
  return out;
}
/** The placed object covering a cell; the last in the list wins, as it draws on top. */
export const placedAt = (placed: readonly Placed[], at: Sq): Placed | null => [...placed].reverse().find((p) => p.cells.some((cell) => cell.c === at.c && cell.r === at.r)) ?? null;
/** Can a footprint stand at `at` (F4b2 "Can't stand here")? It must lie on the map; a blocking one must meet no other standing blocking object and no busy cell (a closed tile or a unit, which the caller names). `skip` is the row being moved. A non-blocking one may stand over anything. */
export function objectFits(map: Obj, at: Sq, fp: Footprint, blocks: boolean, skip: number | null, busy: (cell: Sq) => boolean): boolean {
  const cols = side(map["cols"]), rows = side(map["rows"]), cells = footprintCells(at, fp, cols, rows);
  if (cells === null || !blocks) {
    return cells !== null;
  }
  const others = rowsOf(map).map(seatOf).filter((_seat, i) => i !== skip), held = new Set<number>();
  standAll(others, cols, rows).forEach((stand) => {
    if (stand.code === null && stand.blocks) {
      for (const cell of stand.cells) held.add(cell.r * cols + cell.c);
    }
  });
  return cells.every((cell) => !held.has(cell.r * cols + cell.c) && !busy(cell));
}
const withRows = (map: Obj, rows: unknown[]): Obj => ({ ...structuredClone(map), objects: rows });
const edit = (map: Obj, index: number, change: (row: Obj) => Obj): Obj => withRows(map, rowsOf(map).map((row, i) => (i === index && isObj(row) ? change(structuredClone(row)) : row)));
/** A new `objects[]` row at the end of the list: id, asset, `at` (the footprint's bottom-left cell), footprint and blocks. */
export function addObject(map: Obj, id: string, assetId: string, at: Sq, fp: Footprint = ONE_CELL, blocks = false): Obj {
  return withRows(map, [...rowsOf(map), { id, assetId, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
}
/** A new recipe `objects[]` row at the end of the list: id, `recipe: { ref }`, `at`, footprint and blocks. */
export function addRecipeObject(map: Obj, id: string, ref: string, at: Sq, fp: Footprint = ONE_CELL, blocks = false): Obj {
  return withRows(map, [...rowsOf(map), { id, recipe: { ref }, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
}
export const moveObject = (map: Obj, index: number, at: Sq): Obj => edit(map, index, (row) => ({ ...row, at: { c: at.c, r: at.r } }));
/** M1-1g: sets one placed object's facing (one undoable map edit); null removes it. */
export const setFacing = (map: Obj, index: number, facing: ObjFacing | null): Obj => edit(map, index, (row) => {
    const rest = Object.fromEntries(Object.entries(row).filter(([k]) => k !== "facing"));
    return facing === null ? rest : { ...rest, facing };
  });
export const setBlocks = (map: Obj, index: number, on: boolean): Obj => edit(map, index, (row) => ({ ...row, blocks: on }));
export const removeObject = (map: Obj, index: number): Obj => withRows(map, rowsOf(map).filter((_row, i) => i !== index));
/** One nudge-pad step in art px, kept within half a tile on each axis (CN-031 bounds). A bad stored nudge starts from 0, 0. {0, 0} removes the key. Null when the step changes nothing. */
export function nudgeObject(map: Obj, index: number, dx: number, dy: number, tile: TileSize): Obj | null {
  const row = rowsOf(map)[index];
  if (!isObj(row)) {
    return null;
  }
  const now = readNudge(row["nudge"], tile).nudge ?? NO_NUDGE, mx = Math.floor(tile.w / 2), my = Math.floor(tile.h / 2);
  const x = Math.max(-mx, Math.min(mx, now.x + dx)), y = Math.max(-my, Math.min(my, now.y + dy));
  if (x === now.x && y === now.y) {
    return null;
  }
  return edit(map, index, (copy) => {
    delete copy["nudge"];
    return x === 0 && y === 0 ? copy : { ...copy, nudge: { x, y } };
  });
}
