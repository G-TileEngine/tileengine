import { bone, type Garment, type Layer, type Rig, type Unit, type V3 } from "./body.ts";
export const QK = { FORE_UP: 6, FORE_LOW: 5.6, HIND_UP: 5.6, HIND_MID: 4.6, HIND_LOW: 3.6, FORE_W: 3, HIND_W: 3.4 } as const;
export function quadJoints(w: number): Readonly<Record<string, V3>> {
  const j: Record<string, V3> = { chest: [0, 14.2, 5], head: [0, 24, 10.6], snout: [0, 18.8, 16.2], tail0: [0, 15.6, -10.6], tail1: [0, 7.6, -15.8] };
  for (const side of ["L", "R"] as const) {
    const d = side === "L" ? -1 : 1;
    const fhip: V3 = [d * QK.FORE_W * w, 13, 7 - d];
    const fknee = bone(fhip, 0, -0.4, QK.FORE_UP);
    const hhip: V3 = [d * QK.HIND_W * w, 14, -7.5 + d];
    const hknee = bone(hhip, 0, 1.8, QK.HIND_UP);
    const hhock = bone(hknee, 0, -2.8, QK.HIND_MID);
    Object.assign(j, { [`fhip${side}`]: fhip, [`fknee${side}`]: fknee, [`fpaw${side}`]: bone(fknee, 0, 0.5, QK.FORE_LOW), [`hhip${side}`]: hhip, [`hknee${side}`]: hknee, [`hhock${side}`]: hhock, [`hpaw${side}`]: bone(hhock, 0, 0.6, QK.HIND_LOW), [`ear${side}`]: [d * 2.4, 25.8, 9.6], [`eartip${side}`]: [d * 3.2, 29.4, 9.2] });
  }
  return j;
}
const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
export function quadBody(u: Unit): Garment[] {
  const f = u.skin;
  const w = u.w;
  return [
    tube("haunch", "body", f, "hhip*", "hknee*", 2.6 * w, 1.8),
    tube("hshin", "body", f, "hknee*", "hhock*", 1.5, 1.2),
    tube("hfoot", "body", f, "hhock*", "hpaw*", 1.2, 1.3),
    tube("fleg", "body", f, "fhip*", "fknee*", 2 * w, 1.4),
    tube("fshin", "body", f, "fknee*", "fpaw*", 1.4, 1.3),
    { name: "trunk", layer: "body", ramp: f, shape: { k: "line", a: [0, 14.6, 5], b: [0, 14.4, -6.6], r: 4.4 * w } },
    { name: "neck", layer: "body", ramp: f, shape: { k: "line", a: [0, 16, 6.4], b: [0, 21, 9.6], r: 2.8 * w } },
    { name: "nape", layer: "back", ramp: f, shape: { k: "ell", at: "head", dx: 0, dy: -2.2, rx: 4.6, ry: 4, rz: 4 } },
    tube("ears", "back", f, "ear*", "eartip*", 1.5, 0.3),
    { name: "skull", layer: "hat", ramp: f, face: "front", shape: { k: "ell", at: "head", dx: 0, dy: -2.2, rx: 4.6, ry: 4, rz: 4 } },
    { ...tube("muzzle", "outer", f, "head", "snout", 1.8, 1.2, 0.45), face: "front" },
  ];
}
export const QUAD: Rig = { joints: quadJoints, base: quadBody };
