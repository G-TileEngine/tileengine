import { footprintCells, ONE_CELL, standAll,                } from "../../core/grid/index.js";
import { readNudge, seatOf,                                          } from "../../project/read/placed.js";
                                                    
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const side = (v         )         => (typeof v === "number" && Number.isInteger(v) ? v : 0);
/** A placed recipe reference on a map object. */
                                                                                                                                                   
/** A placed object the maker shows: its list index, asset or recipe, standing cells, and its drawn nudge (none when bad). */
                                                                                                                                                                                                                                                                  
const NO_NUDGE = { x: 0, y: 0 }         ;
const rowsOf = (map     )            => [...list(map["objects"])];
function recipeOf(row     )                      {
  const rec = row["recipe"];
  if (!isObj(rec) || typeof rec["ref"] !== "string" || rec["ref"].length === 0) return null;
  const out                                                                                               = { ref: rec["ref"] };
  if (isObj(rec["params"])) {
    out.params = rec["params"]                                                       ;
  }
  if (typeof rec["seed"] === "number" && Number.isInteger(rec["seed"])) {
    out.seed = rec["seed"];
  }
  return out;
}
/** The map's standing objects (the grid's rule, standAll) that name an asset or a recipe, in list order. */
export function placedRows(map     , tile          )           {
  const rows = rowsOf(map), seats = rows.map(seatOf), out           = [];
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
export const placedAt = (placed                   , at    )                => [...placed].reverse().find((p) => p.cells.some((cell) => cell.c === at.c && cell.r === at.r)) ?? null;
/** Can a footprint stand at `at` (F4b2 "Can't stand here")? It must lie on the map; a blocking one must meet no other standing blocking object and no busy cell (a closed tile or a unit, which the caller names). `skip` is the row being moved. A non-blocking one may stand over anything. */
export function objectFits(map     , at    , fp           , blocks         , skip               , busy                       )          {
  const cols = side(map["cols"]), rows = side(map["rows"]), cells = footprintCells(at, fp, cols, rows);
  if (cells === null || !blocks) {
    return cells !== null;
  }
  const others = rowsOf(map).map(seatOf).filter((_seat, i) => i !== skip), held = new Set        ();
  standAll(others, cols, rows).forEach((stand) => {
    if (stand.code === null && stand.blocks) {
      for (const cell of stand.cells) held.add(cell.r * cols + cell.c);
    }
  });
  return cells.every((cell) => !held.has(cell.r * cols + cell.c) && !busy(cell));
}
const withRows = (map     , rows           )      => ({ ...structuredClone(map), objects: rows });
const edit = (map     , index        , change                   )      => withRows(map, rowsOf(map).map((row, i) => (i === index && isObj(row) ? change(structuredClone(row)) : row)));
/** A new `objects[]` row at the end of the list: id, asset, `at` (the footprint's bottom-left cell), footprint and blocks. */
export function addObject(map     , id        , assetId        , at    , fp            = ONE_CELL, blocks = false)      {
  return withRows(map, [...rowsOf(map), { id, assetId, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
}
/** A new recipe `objects[]` row at the end of the list: id, `recipe: { ref }`, `at`, footprint and blocks. */
export function addRecipeObject(map     , id        , ref        , at    , fp            = ONE_CELL, blocks = false)      {
  return withRows(map, [...rowsOf(map), { id, recipe: { ref }, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
}
export const moveObject = (map     , index        , at    )      => edit(map, index, (row) => ({ ...row, at: { c: at.c, r: at.r } }));
/** M1-1g: sets one placed object's facing (one undoable map edit); null removes it. */
export const setFacing = (map     , index        , facing                  )      => edit(map, index, (row) => {
    const rest = Object.fromEntries(Object.entries(row).filter(([k]) => k !== "facing"));
    return facing === null ? rest : { ...rest, facing };
  });
export const setBlocks = (map     , index        , on         )      => edit(map, index, (row) => ({ ...row, blocks: on }));
export const removeObject = (map     , index        )      => withRows(map, rowsOf(map).filter((_row, i) => i !== index));
/** One nudge-pad step in art px, kept within half a tile on each axis (CN-031 bounds). A bad stored nudge starts from 0, 0. {0, 0} removes the key. Null when the step changes nothing. */
export function nudgeObject(map     , index        , dx        , dy        , tile          )             {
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
