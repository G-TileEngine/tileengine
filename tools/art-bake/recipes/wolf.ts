import { type Unit } from "../body.ts";
import { QUAD } from "../quad.ts";
export const WOLF: Unit = { name: "wolf", from: "new (UX)", w: 1, skin: "stone:4", visor: false, noMirror: false, rig: QUAD, rows: [
  { name: "tail", layer: "back", ramp: "stone:4", face: "back", shape: { k: "tube", a: "tail0", b: "tail1", ra: 1.6, rb: 2.8 } },
  { name: "tailtip", layer: "back", ramp: "wall:4", face: "back", shape: { k: "ell", at: "tail1", dx: 0, dy: -0.6, rx: 2.6, ry: 2.4 } },
  { name: "ruff", layer: "outer", ramp: "wall:4", cast: true, shape: { k: "ell", at: "chest", dx: 0, dy: 3, rx: 6.6, ry: 6.2, rz: 3.8, dz: 2.4 } },
  { name: "nose", layer: "held", ramp: "stone:2", face: "front", shape: { k: "ell", at: "snout", dx: 0, dy: -0.4, rx: 1, ry: 0.9, dz: 0.6 } },
]};
