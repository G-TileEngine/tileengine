import { at } from "./blocks.ts";
import { bone, CELL, SK, unitView, type Garment, type Shape, type Unit, type V3, type View } from "./body.ts";
import { QK, QUAD } from "./quad.ts";
import { colourise, type Sprite } from "./sprite.ts";
export type Facing = "down" | "up" | "right" | "left";
export type Joints = Readonly<Record<string, V3>>;
export const FACINGS: readonly Facing[] = ["down", "up", "right", "left"];
export const FRAMES = 4;
export const STRIDE = 4.4;
export const LIFT = 1.8;
export const DROP = 0.6;
export const PASS = 2.2;
export const HEEL = 1.1;
export const FAR = 1.0;
export const SWING = 0.2;
export const FLEX = 0.8;
const VIEW: Readonly<Record<Facing, View>> = { down: "front", up: "back", right: "side", left: "side" };
const FOOT = Math.hypot(SK.ANKLE_Y - 1.2, 2.6);
const pose = (u: Unit, f: (j: Joints) => Joints): Unit => ({ ...u, rig: { ...u.rig, joints: (w) => f(u.rig.joints(w)) } });
const get = (j: Joints, name: string): V3 => {
  const v = j[name];
  if (v === undefined) {
    throw new Error(`art-bake: walk has no joint "${name}"`);
  }
  return v;
};
function leg(j: Joints, side: "L" | "R", z: number, lift: number): Record<string, V3> {
  const d = side === "L" ? -1 : 1;
  const top = get(j, `hip${side}`);
  const hip: V3 = [at(top, 0), at(top, 1) - DROP, at(top, 2)];
  const t = Math.sqrt(SK.THIGH * SK.THIGH - 0.01);
  const s = Math.sqrt(SK.SHIN * SK.SHIN - 0.01);
  const dy = SK.ANKLE_Y + lift - at(hip, 1);
  const dz = z - at(hip, 2);
  const reach = Math.hypot(dy, dz);
  const a = (t * t - s * s + reach * reach) / (2 * reach);
  const h = Math.sqrt(t * t - a * a);
  const knee = bone(hip, d * 0.1, (a * dz - h * dy) / reach, SK.THIGH);
  const ankle = bone(knee, d * 0.1, z - at(knee, 2), SK.SHIN);
  return { [`hip${side}`]: hip, [`knee${side}`]: knee, [`ankle${side}`]: ankle, [`toe${side}`]: bone(ankle, 0, 2.6, FOOT) };
}
const STEPS: readonly (readonly [number, number, number, number])[] = [[STRIDE, 0, -STRIDE, HEEL], [PASS, 0, -PASS, LIFT], [-STRIDE, HEEL, STRIDE, 0], [-PASS, LIFT, PASS, 0]];
export const bipedFrame = (j: Joints, f: number): Joints => {
  const s = at(STEPS, f);
  return { ...j, ...leg(j, "R", at(s, 0), at(s, 1)), ...leg(j, "L", at(s, 2) - FAR, at(s, 3)) };
};
const swing = (p: V3, o: V3, q: V3, th: number, len: number): V3 => bone(p, at(q, 0) - at(o, 0), (at(q, 2) - at(o, 2)) * Math.cos(th) - (at(q, 1) - at(o, 1)) * Math.sin(th), len);
function chain(j: Joints, names: readonly string[], lens: readonly number[], th: number, flex: number): Record<string, V3> {
  const out: Record<string, V3> = {};
  let prev = get(j, at(names, 0));
  for (let k = 1; k < names.length; k++) {
    prev = swing(prev, get(j, at(names, k - 1)), get(j, at(names, k)), th + (k > 1 ? flex : 0), at(lens, k - 1));
    out[at(names, k)] = prev;
  }
  return out;
}
const PAIRS: readonly (readonly [number, number, number, number])[] = [[SWING, 0, -SWING, 0], [0, 0, 0, FLEX], [-SWING, 0, SWING, 0], [0, FLEX, 0, 0]];
export const quadFrame = (j: Joints, f: number): Joints => {
  const p = at(PAIRS, f);
  const fore = (side: string, th: number, fl: number): Record<string, V3> => chain(j, [`fhip${side}`, `fknee${side}`, `fpaw${side}`], [QK.FORE_UP, QK.FORE_LOW], th, -fl);
  const hind = (side: string, th: number, fl: number): Record<string, V3> => chain(j, [`hhip${side}`, `hknee${side}`, `hhock${side}`, `hpaw${side}`], [QK.HIND_UP, QK.HIND_MID, QK.HIND_LOW], th, -fl);
  return { ...j, ...fore("L", at(p, 0), at(p, 1)), ...hind("R", at(p, 0), at(p, 1)), ...fore("R", at(p, 2), at(p, 3)), ...hind("L", at(p, 2), at(p, 3)) };
};
export const frameOf = (u: Unit): ((j: Joints, f: number) => Joints) => (u.rig === QUAD ? quadFrame : bipedFrame);
const turn = (p: V3): V3 => [-at(p, 0), at(p, 1), -at(p, 2)];
function turnShape(s: Shape): Shape {
  if (s.k === "line") return { ...s, a: turn(s.a), b: turn(s.b) };
  if (s.k === "slab") return s.oz === undefined ? s : { ...s, oz: -s.oz };
  if (s.k === "ell") return { ...s, dx: -s.dx, ...(s.dz === undefined ? {} : { dz: -s.dz }) };
  return s;
}
const turnRow = (g: Garment): Garment => ({ ...g, shape: turnShape(g.shape), ...(g.hole === undefined ? {} : { hole: [at(g.hole, 0), at(g.hole, 1), at(g.hole, 2), -at(g.hole, 3)] as const }) });
export function turned(u: Unit): Unit {
  const rig = u.rig;
  const joints = (w: number): Joints => Object.fromEntries(Object.entries(rig.joints(w)).map(([k, v]) => [k, turn(v)]));
  return { ...u, rig: { joints, base: (one) => rig.base(one).map(turnRow) }, rows: u.rows.map(turnRow) };
}
const marked = (a: Sprite, b: Sprite): readonly boolean[] => a.step.map((s, i) => s === 0 && at(b.step, i) !== 0);
// unitView puts side-view eye marks toward +z: on the turned unit they land on the back of the head, so unmark them and mark the mirror of the right view's.
export function leftView(u: Unit): Sprite {
  const t = turned(u);
  const a = unitView(t, "side");
  const back = unitView({ ...t, visor: !t.visor }, "side");
  const wrong = marked(a, back);
  const right = marked(unitView(u, "side"), unitView({ ...u, visor: !u.visor }, "side"));
  const mirror = (i: number): number => i - (i % CELL.w) + CELL.w - 1 - (i % CELL.w);
  const step = a.step.map((s, i) => (at(right, mirror(i)) && at(a.mat, i) !== null ? 0 : at(wrong, i) ? at(back.step, i) : s));
  return { ...a, step };
}
export const view = (u: Unit, facing: Facing): Sprite => (facing === "left" ? leftView(u) : unitView(u, VIEW[facing]));
export function walkSheet(u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const w = CELL.w * FACINGS.length;
  const h = CELL.h * (FRAMES + 1);
  const rgba = new Uint8Array(w * h * 4);
  const cells = [...FACINGS.map((facing) => view(u, facing)), ...FACINGS.flatMap((facing) => Array.from({ length: FRAMES }, (_v, f) => view(pose(u, (j) => frameOf(u)(j, f)), facing)))];
  cells.forEach((sprite, n) => {
    const px = colourise(sprite);
    const x0 = (n % FACINGS.length) * CELL.w;
    const y0 = Math.floor(n / FACINGS.length) * CELL.h;
    for (let y = 0; y < CELL.h; y++) rgba.set(px.subarray(y * CELL.w * 4, (y + 1) * CELL.w * 4), ((y0 + y) * w + x0) * 4);
  });
  return { w, h, rgba };
}
