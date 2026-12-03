import { BIPED, SK, type Garment, type Layer, type Unit } from "../body.ts";

const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
const legs = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("thighs", layer, ramp, "hip*", "knee*", 3.2 + pad, 2.6 + pad), tube("shins", layer, ramp, "knee*", "ankle*", 2.6 + pad, 2 + pad, 0, t1)];
const sleeves = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("uppers", layer, ramp, "sh*", "elbow*", 2.4 + pad, 2.1 + pad), tube("fores", layer, ramp, "elbow*", "hand*", 2.1 + pad, 1.8 + pad, 0, t1)];
const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
const shirt = (name: string, ramp: string, layer: Layer, w: number, hem: number, wide: number): Garment => ({ name, layer, ramp, shape: { k: "slab", lv: [[35.8, SK.SH_W * w - 3.8, 3.6], [33.6, SK.SH_W * w - 1.2, 4.6], [26, 6.4 * w, 4.8], [hem, wide, 4.8]] } });
const hair = (ramp: string): Garment[] => [
  { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
  { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
];
export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rig: BIPED, rows: [
  ...legs("steel:5", "under", 0),
  boots("steel:5"),
  ...sleeves("steel:5", "under", 0),
  shirt("breastplate", "steel:5", "outer", 1, 15, 6),
  { name: "gauntlets", layer: "outer", ramp: "steel:5", shape: { k: "ell", at: "hand*", dx: 0, dy: -0.8, rx: 2.1, ry: 2.3 } },
  { name: "gorget", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8, rx: 4.4, ry: 2.6, rz: 4 } },
  { name: "belt", layer: "outer", ramp: "gold:3", shape: { k: "slab", lv: [[23.4, 6.1, 4.6], [21.8, 6.2, 4.6]] } },
  { name: "tabard", layer: "outer", ramp: "team_blue:4", shape: { k: "slab", lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8, notch: 2.1 } },
  { name: "pauldrons", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "sh*", dx: 0.4, dy: 1, rx: 4.2, ry: 3.2, rz: 3.6 } },
  { name: "helm", layer: "hat", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 0.4, rx: 5.8, ry: 6.2, rz: 5.8 } },
]};
export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  { name: "quiver", layer: "back", ramp: "leather:3", face: "back", shape: { k: "line", a: [6, 39, -5], b: [-3, 22, -5], r: 2.2 } },
  ...legs("pants:3", "under", 0),
  boots("leather:3"),
  ...sleeves("shirt_green:4", "under", 0),
  shirt("jerkin", "leather:3", "outer", 0.9, 14.5, 6.6),
  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 5.8, 4.8], [21.8, 5.9, 4.8]] } },
  tube("bracers", "outer", "leather:3", "elbow*", "hand*", 2.3, 2.1, 0.35, 0.85),
  { name: "hood", layer: "hat", ramp: "shirt_green:4", cast: true, hole: [-1.4, 3.8, 3.6, 2.6], shape: { k: "ell", at: "head", dx: 0, dy: 0.8, rx: 6.4, ry: 6.6, rz: 6.2 } },
  { name: "hoodtip", layer: "hat", ramp: "shirt_green:4", shape: { k: "line", a: [0, 50.5, -1], b: [0, 53.8, -4.2], r: 1.2 } },
]};
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[35.8, 5.8, 3.8], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  { name: "collar", layer: "outer", ramp: "wall:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8.4, rx: 4.6, ry: 2.2, rz: 4 } },
  ...hair("hair:3"),
]};
export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  ...legs("pants:3", "under", -0.2, 0.55),
  tube("cuffs", "under", "pants:3", "knee*", "ankle*", 2.6, 2.5, 0.45, 0.58),
  boots("hair:3"),
  shirt("shirt", "shirt_green:4", "under", 0.82, 15, 6.2),
  tube("sleeves", "under", "shirt_green:4", "sh*", "elbow*", 2.5, 2.2, 0, 0.55),
  ...hair("hair:3"),
]};
export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  ...legs("pants:3", "under", 0),
  boots("pants:3"),
  { name: "apron", layer: "under", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [[35.8, 5.9, 3.8], [33.6, 8.6, 4.8], [26, 6.6, 5], [9.4, 8.2, 5.6]], gap: 2.6 } },
  ...sleeves("shirt_red:4", "outer", 0.2),
  { name: "brim", layer: "hat", ramp: "straw:4", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.4, rx: 14, ry: 1.6, rz: 13 } },
  { name: "crown", layer: "hat", ramp: "straw:4", shape: { k: "ell", at: "head", dx: 0, dy: 5.6, rx: 5, ry: 3.4, rz: 5 } },
]};
export const FOLK: readonly Unit[] = [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];
