import type { Legend } from "./sprite.ts";
import { G, type Stamps } from "./stamps.ts";
// ---- ground flower tufts (RGB legend in style_b3: g/G/d grass, p/P pink, w white, y yellow, u/U purple) ----
export const FLOWER: Stamps = { 32: [G(`
.p.p.
pyPyp
.gpg.
dg.gd
`), G(`
.w.
wyw
.G.
dgd
`), G(`
u.u..
UuUu.
.g.u.
dgdg.
`)], 48: [G(`
..p.p..
.pPyPp.
..pPp.p
.g.g.pP
dgG.Gg.
.d.d...
`), G(`
...w...
..wyw..
.w.w.w.
.wyGwyw
..gGg..
.dg.gd.
`), G(`
.u...u.
uUu.uUu
.u.g.u.
..gGg..
.dg.gd.
`)] };
export const FLOWER_LEG: Legend = { g: ["grass", 5], G: ["grass", 6], d: ["grass", 2], p: ["petal_pink", 1], P: ["petal_pink", 2], w: ["fl_white", 0], y: ["glow", 1], u: ["petal_purple", 1], U: ["petal_purple", 2] };
