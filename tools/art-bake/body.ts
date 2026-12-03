import { at } from "./blocks.ts";
import { PALETTE } from "./palette.ts";
import { colourise, type Sprite } from "./sprite.ts";
export type View = "front" | "back" | "side";
export type Layer = "back" | "body" | "under" | "outer" | "hat" | "held";
export type V3 = readonly [number, number, number];
export type Level = readonly [number, number, number];
export type Shape = { readonly k: "tube"; readonly a: string; readonly b: string; readonly ra: number; readonly rb: number; readonly t0?: number; readonly t1?: number } | { readonly k: "slab"; readonly lv: readonly Level[]; readonly gap?: number; readonly oz?: number; readonly notch?: number } | { readonly k: "ell"; readonly at: string; readonly dx: number; readonly dy: number; readonly rx: number; readonly ry: number; readonly rz?: number; readonly dz?: number } | { readonly k: "line"; readonly a: V3; readonly b: V3; readonly r: number };
export type Garment = { readonly name: string; readonly layer: Layer; readonly ramp: string; readonly shape: Shape; readonly face?: "front" | "back"; readonly cast?: boolean; readonly hole?: readonly [number, number, number, number] };
export type Rig = { readonly joints: (w: number) => Readonly<Record<string, V3>>; readonly base: (u: Unit) => Garment[] };
export type Unit = { readonly name: string; readonly from: string; readonly w: number; readonly skin: string; readonly visor: boolean; readonly noMirror: boolean; readonly rig: Rig; readonly rows: readonly Garment[] };
export const SK = { THIGH: 6.9, SHIN: 6.9, UPPER: 6.8, FORE: 6.6, HIP_W: 4.4, SH_W: 10.2, ANKLE_Y: 3.2 } as const;
export const SCALE = 0.8;
export const CELL = { w: 36, h: 48, foot: [18, 46] } as const;
export const VIEWS: readonly View[] = ["front", "back", "side"];
const ORDER = { back: 0, body: 1, under: 2, outer: 3, hat: 4, held: 5 } as const;
type Part = { readonly group: string; readonly mat: string; readonly hi: number; readonly key: number; readonly cast: boolean; readonly hit: (x: number, y: number) => boolean };
const or = (v: number | undefined, d: number): number => (v === undefined ? d : v);
export const bone = (a: V3, dx: number, dz: number, len: number): V3 => [at(a, 0) + dx, at(a, 1) - Math.sqrt(len * len - dx * dx - dz * dz), at(a, 2) + dz];
function jointAt(j: Readonly<Record<string, V3>>, name: string, row: string): V3 {
  const v = j[name];
  if (v === undefined) {
    throw new Error(`art-bake: ${row} has no joint "${name}"`);
  }
  return v;
}
export function joints(w: number): Readonly<Record<string, V3>> {
  const j: Record<string, V3> = { head: [0, 45.6, 0.6] };
  for (const side of ["L", "R"] as const) {
    const d = side === "L" ? -1 : 1;
    const hip: V3 = [d * SK.HIP_W * w, 16.5, 0];
    const knee = bone(hip, d * 0.1, Math.sqrt(SK.THIGH * SK.THIGH - 0.01 - 6.65 * 6.65), SK.THIGH);
    const ankle = bone(knee, d * 0.1, -at(knee, 2), SK.SHIN);
    const sh: V3 = [d * SK.SH_W * w, 33, -0.4];
    const elbow = bone(sh, d * 0.6, 0.1, SK.UPPER);
    Object.assign(j, { [`hip${side}`]: hip, [`knee${side}`]: knee, [`ankle${side}`]: ankle, [`toe${side}`]: [at(ankle, 0), 1.2, 2.6], [`sh${side}`]: sh, [`elbow${side}`]: elbow, [`hand${side}`]: bone(elbow, d * 0.3, 1.1, SK.FORE) });
  }
  return j;
}
const sx = (p: V3, view: View): number => view === "front" ? at(p, 0) : view === "back" ? -at(p, 0) : at(p, 2);
const lerp = (a: V3, b: V3, t: number): V3 => [at(a, 0) + (at(b, 0) - at(a, 0)) * t, at(a, 1) + (at(b, 1) - at(a, 1)) * t, at(a, 2) + (at(b, 2) - at(a, 2)) * t];
function capsule(ax: number, ay: number, bx: number, by: number, ra: number, rb: number, x: number, y: number): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const ln = Math.max(dx * dx + dy * dy, 1e-9);
  const t = Math.min(Math.max(((x - ax) * dx + (y - ay) * dy) / ln, 0), 1);
  return Math.sqrt((x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2) <= ra + (rb - ra) * t;
}
function slabHit(s: Extract<Shape, { readonly k: "slab" }>, view: View, x: number, y: number): boolean {
  const gap = view === "front" ? or(s.gap, 0) : 0;
  const oz = view === "side" ? or(s.oz, 0) : 0;
  for (let i = 0; i < s.lv.length - 1; i++) {
    const a = at(s.lv, i);
    const b = at(s.lv, i + 1);
    if (y > at(a, 0) || y < at(b, 0)) continue;
    const t = (at(a, 0) - y) / Math.max(at(a, 0) - at(b, 0), 1e-9);
    const half = view === "side" ? a[2] + (at(b, 2) - at(a, 2)) * t : at(a, 1) + (at(b, 1) - at(a, 1)) * t;
    const slit = view === "front" && s.notch !== undefined && s.notch !== 0 && y < b[0] + 1.3 ? s.notch : gap;
    return Math.abs(x - oz) <= half && Math.abs(x) >= slit;
  }
  return false;
}
function ellHit(x: number, y: number, cx: number, cy: number, dy: number, rx: number, ry: number, hole: Garment["hole"], view: View): boolean {
  const nx = (x - cx) / rx;
  const ny = (y - cy - dy) / ry;
  if (nx * nx + ny * ny > 1) return false;
  if (hole === undefined) return true;
  const hx = (x - cx - (view === "side" ? hole[3] : 0)) / at(hole, 1);
  const hy = (y - cy - at(hole, 0)) / at(hole, 2);
  return hx * hx + hy * hy > 1;
}
function rampOf(g: Garment): { readonly mat: string; readonly hi: number } {
  const cut = g.ramp.indexOf(":");
  const mat = cut < 0 ? g.ramp : g.ramp.slice(0, cut);
  const top = cut < 0 ? "" : g.ramp.slice(cut + 1);
  const steps = PALETTE.ramps[mat];
  const parsed = /^\d+$/.test(top) ? Number(top) : -1;
  const hi = steps === undefined || parsed < 2 || parsed > steps.length - 1 ? -1 : parsed;
  if (hi < 0) {
    throw new Error(`art-bake: garment "${g.name}" has ramp "${g.ramp}"`);
  }
  return { mat, hi };
}
function push(out: Part[], g: Garment, side: string, key: number, mat: string, hi: number, hit: Part["hit"]): void {
  out.push({ group: g.name + side, mat, hi, key, cast: g.cast === true, hit });
}
function parts(g: Garment, view: View, j: Readonly<Record<string, V3>>): Part[] {
  const found = rampOf(g);
  const mat = found.mat;
  const hi = found.hi;
  const backKey = view === "back" ? ORDER[g.layer] + 3.5 : -1;
  const base = g.face === "back" ? backKey : ORDER[g.layer];
  const s = g.shape;
  const out: Part[] = [];
  if (s.k === "slab") {
    push(out, g, "", base, mat, hi, (x, y) => slabHit(s, view, x, y));
    return out;
  }
  if (s.k === "line") {
    push(out, g, "", base, mat, hi, (x, y) => capsule(sx(s.a, view), at(s.a, 1), sx(s.b, view), at(s.b, 1), s.r, s.r, x, y));
    return out;
  }
  const anchor = s.k === "tube" ? s.a : s.at;
  const sides = anchor.endsWith("*") ? ["L", "R"] as const : [""] as const;
  const row = `garment "${g.name}"`;
  for (const side of sides) {
    const key = base + (view === "side" && side === "L" ? -10 : 0) + (anchor.startsWith("sh") || anchor.startsWith("elbow") || anchor.startsWith("hand") ? 2.5 : 0);
    if (s.k === "tube") {
      const a = lerp(jointAt(j, s.a.replace("*", side), row), jointAt(j, s.b.replace("*", side), row), or(s.t0, 0));
      const b = lerp(jointAt(j, s.a.replace("*", side), row), jointAt(j, s.b.replace("*", side), row), or(s.t1, 1));
      push(out, g, side, key, mat, hi, (x, y) => capsule(sx(a, view), at(a, 1), sx(b, view), at(b, 1), s.ra, s.rb, x, y));
      continue;
    }
    const c = jointAt(j, s.at.replace("*", side), row);
    const cx = sx([at(c, 0) + (side === "L" ? -s.dx : s.dx), at(c, 1), at(c, 2) + or(s.dz, 0)], view);
    const rxx = view === "side" ? or(s.rz, s.rx) : s.rx;
    const hole = view === "back" ? undefined : g.hole;
    push(out, g, side, key, mat, hi, (x, y) => ellHit(x, y, cx, at(c, 1), s.dy, rxx, s.ry, hole, view));
  }
  return out;
}
const skinTube = (name: string, ramp: string, a: string, b: string, ra: number, rb: number): Garment => ({ name, layer: "body", ramp, shape: { k: "tube", a, b, ra, rb } });
export function mannequin(u: Unit): Garment[] {
  const w = u.w;
  const sh = SK.SH_W * w;
  const sk = u.skin;
  const lv: readonly Level[] = [[35.4, sh - 4.2, 3.2], [33.4, sh - 1.6, 4.2], [26, 6 * w, 4.4], [21.5, 5.3 * w, 4], [17.5, 6.3 * w, 4.2], [15, 5 * w, 3.4]];
  return [
    skinTube("thigh", sk, "hip*", "knee*", 2.9 * w, 2.3),
    skinTube("shin", sk, "knee*", "ankle*", 2.3, 1.7),
    skinTube("foot", sk, "ankle*", "toe*", 1.7, 1.5),
    { name: "torso", layer: "body", ramp: sk, shape: { k: "slab", lv } },
    { name: "neck", layer: "body", ramp: sk, shape: { k: "line", a: [0, 33.4, -0.4], b: [0, 39.2, -0.2], r: 2.1 } },
    { name: "head", layer: "body", ramp: sk, shape: { k: "ell", at: "head", dx: 0, dy: 0, rx: 5.2, ry: 5.6, rz: 5 } },
    skinTube("upper", sk, "sh*", "elbow*", 2.1, 1.8),
    skinTube("fore", sk, "elbow*", "hand*", 1.8, 1.5),
    { name: "hand", layer: "body", ramp: sk, shape: { k: "ell", at: "hand*", dx: 0, dy: -1, rx: 1.7, ry: 1.9 } },
  ];
}
export const BIPED: Rig = { joints, base: mannequin };
export function unitView(u: Unit, view: View): Sprite {
  const j = u.rig.joints(u.w);
  const rows = [...u.rig.base(u), ...u.rows].filter((g) => g.face !== "front" || view !== "back");
  const listed = rows.flatMap((g) => parts(g, view, j));
  const ps = listed.map((p, i) => ({ p, i })).sort((a, b) => a.p.key - b.p.key || a.i - b.i).map((e) => e.p);
  const masks = ps.map((p) => Array.from({ length: CELL.h * CELL.w }, (_v, i) => p.hit((i % CELL.w + 0.5 - at(CELL.foot, 0)) / SCALE, (at(CELL.foot, 1) - Math.floor(i / CELL.w) - 0.5) / SCALE)));
  const id = Array.from({ length: CELL.w * CELL.h }, () => -1);
  for (let n = 0; n < ps.length; n++) {
    const mask = at(masks, n);
    for (let i = 0; i < id.length; i++) id[i] = at(mask, i) ? n : at(id, i);
  }
  const idAt = (x: number, y: number): number => x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? -1 : at(id, y * CELL.w + x);
  const inMask = (n: number, x: number, y: number): boolean => x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? false : at(at(masks, n), y * CELL.w + x);
  const mat: (string | null)[] = Array.from({ length: id.length }, () => null);
  const step = Array.from({ length: id.length }, () => 0);
  for (let y = 0; y < CELL.h; y++) {
    for (let x = 0; x < CELL.w; x++) {
      const i = y * CELL.w + x;
      const n = at(id, i);
      const near = [idAt(x + 1, y), idAt(x - 1, y), idAt(x, y + 1), idAt(x, y - 1)];
      if (n < 0) {
        const hit = near.find((q) => q >= 0);
        mat[i] = hit === undefined ? null : at(ps, hit).mat;
        continue;
      }
      const p = at(ps, n);
      mat[i] = p.mat;
      const dark = !inMask(n, x + 1, y) || !inMask(n, x + 2, y) || !inMask(n, x, y + 1);
      const light = !inMask(n, x - 1, y) || !inMask(n, x, y - 1);
      const above = idAt(x, y - 1);
      const cast = above > n && at(ps, above).cast;
      const shade = (dark === light ? 1 : light ? 2 : 0) - (cast ? 1 : 0);
      const line = near.some((q) => (q >= 0 && q < n) && at(ps, q).group !== p.group);
      step[i] = line ? 0 : p.hi - 2 + Math.max(shade, 0);
    }
  }
  if (view !== "back") {
    const hd = jointAt(j, "head", `unit "${u.name}"`);
    const eyes: readonly (readonly [number, number])[] = [[-2.2, -3], [2.2, -3]];
    const visor: readonly (readonly [number, number])[] = [[-3, -0.8], [-1.8, -0.8], [-0.6, -0.8], [0.6, -0.8], [1.8, -0.8], [3, -0.8], [-0.6, -2], [0.6, -2], [-0.6, -3.2], [0.6, -3.2]];
    const sideMarks = u.visor ? [[2.4, -0.8], [3.6, -0.8], [4.8, -0.8]] as const : [[3.2, -3]] as const;
    const mk = view === "side" ? sideMarks : u.visor ? visor : eyes;
    for (const m of mk) {
      const yy = Math.floor(at(CELL.foot, 1) - (at(hd, 1) + at(m, 1)) * SCALE);
      const xx = Math.floor(at(CELL.foot, 0) + (at(m, 0) + (view === "side" ? at(hd, 2) : 0)) * SCALE);
      if (at(mat, yy * CELL.w + xx) !== null) {
        step[yy * CELL.w + xx] = 0;
      }
    }
  }
  return { w: CELL.w, h: CELL.h, foot: CELL.foot, mat, step, sh: Array.from({ length: mat.length }, () => 0), nolin: Array.from({ length: mat.length }, () => true) };
}
export function unitSheet(u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const w = CELL.w * VIEWS.length;
  const rgba = new Uint8Array(w * CELL.h * 4);
  for (let v = 0; v < VIEWS.length; v++) {
    const cell = colourise(unitView(u, at(VIEWS, v)));
    for (let y = 0; y < CELL.h; y++) rgba.set(cell.subarray(y * CELL.w * 4, (y + 1) * CELL.w * 4), (y * w + v * CELL.w) * 4);
  }
  return { w, h: CELL.h, rgba };
}
