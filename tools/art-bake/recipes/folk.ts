import { BIPED, SCALE, SK, type Garment, type Layer, type Level, type Unit } from "../body.ts";

const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
const hair = (ramp: string): Garment[] => [
  { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
  { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
];
const NECK: Level = [40, 2.6, 3.8];
const robe = (name: string, ramp: string, w: number, slope: number, hem: number, wide: number, deep: number): Garment => ({ name, layer: "outer", ramp, shape: { k: "slab", lv: [NECK, [37, slope, 4.4], [33.6, SK.SH_W * w - 1.4, 4.6], [24, SK.SH_W * w - 1.4, 5.4], [hem, wide, deep]] } });
const tome = (name: string, ramp: string, row: number, a: number, b: number, c = row): Garment => ({ name, layer: "hat", ramp, shape: { k: "line", a: [(a - 17.5) / SCALE, (45.5 - row) / SCALE, (a - 42.5) / SCALE], b: [(b - 17.5) / SCALE, (45.5 - c) / SCALE, (b - 42.5) / SCALE], r: 0.7 } });
export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rig: BIPED, rows: [
  boots("steel:5"),
  robe("surcoat", "steel:5", 1, 7.2, 1.6, 11, 7),
  tube("sleeves", "outer", "steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.82),
  { name: "gauntlets", layer: "outer", ramp: "steel:5", shape: { k: "ell", at: "hand*", dx: 0, dy: -0.8, rx: 2.1, ry: 2.3 } },
  { name: "belt", layer: "outer", ramp: "gold:3", shape: { k: "slab", lv: [[23.4, 6.1, 4.6], [21.8, 6.2, 4.6]] } },
  { name: "tabard", layer: "outer", ramp: "team_blue:4", shape: { k: "slab", lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8, notch: 2.1 } },
  { name: "pauldrons", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "sh*", dx: 0.4, dy: 1, rx: 4.2, ry: 3.2, rz: 3.6 } },
  { name: "helm", layer: "hat", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 0.4, rx: 5.8, ry: 6.2, rz: 5.8 } },
]};
export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  { name: "quiver", layer: "back", ramp: "leather:3", face: "back", shape: { k: "line", a: [6, 39, -5], b: [-3, 22, -5], r: 2.2 } },
  boots("leather:3"),
  robe("cloak", "leather:3", 0.9, 6.2, 1.6, 12.5, 8),
  tube("sleeves", "outer", "leather:3", "sh*", "hand*", 2.6, 3.4, 0, 0.82),
  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 7.9, 5.6], [21.8, 8.1, 5.7]] } },
  { name: "hood", layer: "hat", ramp: "shirt_green:4", cast: true, hole: [-1.4, 3.8, 3.6, 2.6], shape: { k: "ell", at: "head", dx: 0, dy: 0.8, rx: 6.4, ry: 6.6, rz: 6.2 } },
  { name: "hoodtip", layer: "hat", ramp: "shirt_green:4", shape: { k: "line", a: [0, 50.5, -1], b: [0, 53.8, -4.2], r: 1.2 } },
]};
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  ...hair("hair:3"),
  { name: "orb", layer: "hat", ramp: "glow:2", shape: { k: "ell", at: "shR", dx: 4.15, dy: 7.625, rx: 1.8, ry: 1.8, rz: 1.8, dz: -10.225 } },
]};
export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  boots("hair:3"),
  robe("tunic", "shirt_green:4", 0.82, 6.2, 1.6, 8.6, 6),
  tube("sleeves", "outer", "shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.82),
  ...hair("hair:3"),
  { name: "brim", layer: "hat", ramp: "petal_purple:2", shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 7.6, ry: 1.3, rz: 7.2 } },
  { name: "hat", layer: "hat", ramp: "petal_purple:2", shape: { k: "slab", lv: [[56, 0.4, 0.4], [49.4, 4.8, 4.6]], oz: 0.2 } },
]};
export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  boots("pants:3"),
  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [NECK, [37, 6.7, 4.4], [33.6, 8.6, 4.8], [27, 7, 5], [1.6, 9.4, 6.4]] } },
  { name: "apron", layer: "outer", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
  tube("sleeves", "outer", "shirt_red:4", "sh*", "hand*", 2.6, 2.6, 0, 0.82),
  tome("pages", "straw:4", 10, 28, 29),
  tome("pages", "straw:4", 10, 31, 32),
  tome("pages", "straw:4", 11, 28, 32),
  tome("pages", "straw:3", 12, 28, 32),
  tome("pages", "straw:4", 13, 28, 32),
  tome("spine", "pants:3", 11, 30, 30, 13),
  tome("cover", "pants:3", 14, 27, 33),
  tome("cover", "pants:3", 12, 27, 27, 13),
  tome("cover", "pants:3", 12, 33, 33, 13),
  { name: "brim", layer: "hat", ramp: "straw:4", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.4, rx: 14, ry: 1.6, rz: 13 } },
  { name: "crown", layer: "hat", ramp: "straw:4", shape: { k: "ell", at: "head", dx: 0, dy: 5.6, rx: 5, ry: 3.4, rz: 5 } },
]};
export const FOLK: readonly Unit[] = [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];
