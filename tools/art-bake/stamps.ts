import type { Tile } from "./sprite.ts";
export type Stamps = Readonly<Record<Tile, readonly (readonly string[])[]>>;
function G(block: string): readonly string[] {
  const rows = block.replace(/^\n+|\n+$/g, "").split("\n");
  const w = Math.max(...rows.map((row) => row.length));
  return rows.map((row) => row.padEnd(w, "."));
}
// ---- bush clumps (relative levels) ----
export const BUSH: Stamps = { 32: [G(`
.443.
44432
33321
.110.
`), G(`
..44..
.4443.
444332
.3221.
`)], 48: [G(`
..4.43..
.444432.
44444332
34443321
.2222111
..1100..
`), G(`
...44...
..44443.
.4444432
44443332
.3332221
..1110..
`)] };
