import type { Legend, Tile } from "./sprite.ts";
import { G } from "./stamps.ts";
export type Grids = readonly (readonly string[])[];
export type Pair = Readonly<Record<Tile, readonly string[]>>;
// ---- roof shingle bits, in tile-cell coordinates (column 0 is the joint). Digits are steps relative to the
//      cell's own mid step (4 = the cell's normal colour); M/m are moss (leaf 5/3). Keys: (tile size, roof kind) ----
export const SHINGLE: Readonly<Record<Tile, { readonly tile: Grids; readonly slate: Grids }>> = { 32: { tile: [G(`
1666665
1555554
1555554
1444443
0111111
`), G(`
1444443
1433343
1333333
1322232
0111111
`), G(`
155MM54
14MmMm4
144mm44
1333333
0111111
`)], slate: [G(`
166665
155554
144443
011111
`), G(`
144443
133333
132223
011111
`), G(`
15MM54
1MmMm4
133m33
011111
`)], }, 48: { tile: [G(`
16666666665
15555555554
15555555554
15555555554
14444444443
14444444443
01111111111
00000000000
`), G(`
14444444443
14443344443
14433334443
13333333333
13333333333
13222222232
01111111111
00000000000
`), G(`
1555MM55554
144MmMMm444
14MmmmMm444
144mmmm4444
14444m44443
13333333333
01111111111
00000000000
`)], slate: [G(`
166666665
155555554
155555554
144444443
011111111
000000000
`), G(`
144444443
144333443
133333333
132222223
011111111
000000000
`), G(`
155MM5554
14MmMm444
144mm4444
13333m333
011111111
000000000
`)] } };
export const RIDGE: Pair = { 32: G(`
566653
444442
211110
`), 48: G(`
.56666553
556666554
444444443
222222221
111111110
`) };

// ---- window sill (stone steps) and flower box. Box legend: g/G/d leaf 3/5/1, p/P petal pink, w white, u/U purple, y gold, c/C/x/X crate 4/3/1/0 ----
export const SILL: Pair = { 32: G(`
555555555554
211111111110
`), 48: G(`
.5555555555555555.
455555555555555554
211111111111111110
`) };
export const BOX_LEG: Legend = { g: ["leaf", 3], G: ["leaf", 5], d: ["leaf", 1], p: ["petal_pink", 1], P: ["petal_pink", 2], w: ["fl_white", 0],
  u: ["petal_purple", 1], U: ["petal_purple", 2], y: ["gold", 3], c: ["crate", 4], C: ["crate", 3], x: ["crate", 1], X: ["crate", 0] };
export const BOX: Pair = { 32: G(`
.p.w..u.p..w..
pyp.wywupypwyw
GpGgGwGuGpGgwG
dgGgdgGgdGgdgd
cccccccccccccc
CCxCCCCxCCCCxC
XXXXXXXXXXXXXX
`), 48: G(`
..p...w....u...p..w..
.pPp.wyw..uUu.pPp.wyw
..pyp.w.u.uyu..p.wyw.
.GpG.GwgG.GuG.GpGgGwG
dGgGgdGgGdgGgGdGgGgGd
dgdgdgdgdgdgdgdgdgdgd
ccccccccccccccccccccc
CCCxCCCCCCxCCCCCCxCCC
CCCxCCCCCCxCCCCCCxCCC
XXXXXXXXXXXXXXXXXXXXX
`) };
