import type { Sq } from "../../types/core-types.ts";
/** A placed object's size in cells (project-format §6.4, r44): `at` is the bottom-left cell, and w x h grows right and up. */
export type Footprint = { readonly w: number; readonly h: number };
export type Standee = { readonly at: Sq; readonly footprint?: Footprint; readonly blocks?: boolean };
export type StandCode = "objectOffMap" | "footprintOffMap" | "footprintOverlap";
export type Stand = { readonly code: StandCode | null; readonly blocks: boolean; readonly cells: readonly Sq[] };
/** Law 12: an absent footprint is one cell (r44: absent = 1x1). */
export const ONE_CELL: Footprint = { w: 1, h: 1 };
export const STAND_MESSAGE: Readonly<Record<StandCode, string>> = { objectOffMap: "object off the map", footprintOffMap: "footprint off the map", footprintOverlap: "footprint overlaps another blocking object" };
const inside = (at: Sq, cols: number, rows: number): boolean => Number.isInteger(at.c) && Number.isInteger(at.r) && at.c >= 0 && at.c < cols && at.r >= 0 && at.r < rows;
/** The cells of a footprint that lies wholly on a cols x rows map (columns c..c+w-1, rows r-h+1..r), or null when any cell is off it. Checked by its corners first, so a huge footprint never allocates (law 13). */
export function footprintCells(at: Sq, fp: Footprint, cols: number, rows: number): Sq[] | null {
  const whole = Number.isInteger(fp.w) && Number.isInteger(fp.h) && fp.w >= 1 && fp.h >= 1;
  if (!whole || !inside(at, cols, rows) || !inside({ c: at.c + fp.w - 1, r: at.r - fp.h + 1 }, cols, rows)) {
    return null;
  }
  const out: Sq[] = [];
  for (let dc = 0; dc < fp.w; dc += 1) {
    for (let dr = 0; dr < fp.h; dr += 1) out.push({ c: at.c + dc, r: at.r - dr });
  }
  return out;
}
/** The one stand rule (the grid, Test's objectsOf and the maker's fit check; QA N4), in list order: an `at` off the map is objectOffMap, a footprint cell off the map is footprintOffMap, and a blocking object whose cells meet an earlier standing blocking object's cells is footprintOverlap. Each of those is skipped. A non-blocking object never conflicts. */
export function standAll(list: readonly Standee[], cols: number, rows: number): Stand[] {
  const held = new Set<number>();
  return list.map((obj) => {
    const blocks = obj.blocks === true;
    if (!inside(obj.at, cols, rows)) {
      return { code: "objectOffMap", blocks, cells: [] };
    }
    const cells = footprintCells(obj.at, obj.footprint ?? ONE_CELL, cols, rows);
    if (cells === null) {
      return { code: "footprintOffMap", blocks, cells: [] };
    }
    if (blocks && cells.some((at) => held.has(at.r * cols + at.c))) {
      return { code: "footprintOverlap", blocks, cells };
    }
    if (blocks) {
      for (const at of cells) held.add(at.r * cols + at.c);
    }
    return { code: null, blocks, cells };
  });
}
