/** M1-1c: one selection model for the Stage. The shell owns it; tools and sheets only read it. */
export type Selection = { readonly kind: "unit" | "tile" | "object"; readonly ref: string; readonly c: number; readonly r: number } | null;
type Cell = { readonly c: number; readonly r: number };
const isSel = (v: unknown): v is { kind: "unit" | "tile" | "object"; ref: string; c: number; r: number } => typeof v === "object" && v !== null && "kind" in v && "c" in v && "r" in v;
const isCell = (v: unknown): v is Cell => typeof v === "object" && v !== null && "c" in v && "r" in v && !("kind" in v);
/** The selected cell, or null. Accepts the older plain { c, r } shape too. */
export function selCell(sel: unknown): Cell | null {
  if (isSel(sel) || isCell(sel)) {
    return { c: sel.c, r: sel.r };
  }
  return null;
}
export const select = (kind: "unit" | "tile" | "object", ref: string, cell: Cell): Selection => ({ kind, ref, c: cell.c, r: cell.r });
/** Drop a selection that points outside the map or at a unit or object that is no longer there. */
export function validSelection(sel: unknown, cols: number, rows: number, units: ReadonlySet<string>, objects: ReadonlySet<string>): Selection {
  const cell = selCell(sel);
  if (cell === null || cell.c < 0 || cell.r < 0 || cell.c >= cols || cell.r >= rows) {
    return null;
  }
  if (isSel(sel)) {
    if (["unit"].includes(sel.kind) && !units.has(sel.ref)) {
      return select("tile", "", cell);
    }
    if (["object"].includes(sel.kind) && !objects.has(sel.ref)) {
      return select("tile", "", cell);
    }
    return { kind: sel.kind, ref: sel.ref, c: cell.c, r: cell.r };
  }
  return select("tile", "", cell);
}
