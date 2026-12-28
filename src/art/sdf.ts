type Obj = Record<string, unknown>;
type Pt = readonly [number, number];
export type SdfBox = readonly [number, number, number, number];
/** Named caps and defaults (Law 12, Law 13) for the v2 SDF engine (A2-1a, EA architecture section 5.1, DSK data contract sections 1.4 and 1.8). */
export const SDF_LIMITS = { maxDepth: 4, maxNodes: 16, maxEvals: 2097152, peak: 0.5, overhang: 0, fullTurn: 360, halfTurn: 180, quarterTurn: 90, centre: 0.5, sminK: 1 } as const;
const L = SDF_LIMITS, ZERO = 0, ONE = 1, TWO = 2, ORIGIN: Pt = [ZERO, ZERO];
const num = (v: unknown): number => v as number;
const pair = (v: unknown): Pt => (Array.isArray(v) ? [num(v[ZERO]), num(v[ONE])] : ORIGIN);
const kids = (t: Obj): readonly unknown[] => (Array.isArray(t["items"]) ? t["items"] : []);
const hypot = (x: number, y: number): number => Math.sqrt(x * x + y * y);
const opt = (v: unknown, d: number): number => (v === undefined ? d : num(v));
/** Fixed polynomial sine and cosine (Taylor series to x^9 on [-pi/4, pi/4], quadrant reduction), so arc angles give the same doubles on every engine. */
export function sdfSin(deg: number): number {
  let d = deg % L.fullTurn;
  d -= d > L.halfTurn ? L.fullTurn : d < -L.halfTurn ? -L.fullTurn : ZERO;
  if (d > L.quarterTurn) {
    d = L.halfTurn - d;
  } else if (d < -L.quarterTurn) {
    d = -L.halfTurn - d;
  }
  const x = (d * Math.PI) / L.halfTurn, x2 = x * x;
  return x * (ONE - (x2 / 6) * (ONE - (x2 / 20) * (ONE - (x2 / 42) * (ONE - x2 / 72))));
}
export const sdfCos = (deg: number): number => sdfSin(deg + L.quarterTurn);
function segDist(px: number, py: number, a: Pt, b: Pt): number {
  const vx = b[ZERO] - a[ZERO], vy = b[ONE] - a[ONE], wx = px - a[ZERO], wy = py - a[ONE], len2 = vx * vx + vy * vy;
  const t = len2 > ZERO ? Math.min(Math.max((wx * vx + wy * vy) / len2, ZERO), ONE) : ZERO;
  return hypot(wx - vx * t, wy - vy * t);
}
/** Tapered capsule (round cone) from a with radius ra to b with radius rb. When one end disk contains the other (|ra - rb| >= |b - a|, including a = b), it is the larger end disk. */
export function sdfCapsule(px: number, py: number, a: Pt, b: Pt, ra: number, rb: number): number {
  const bax = b[ZERO] - a[ZERO], bay = b[ONE] - a[ONE], l2 = bax * bax + bay * bay, rr = ra - rb;
  if (l2 <= rr * rr) return ra >= rb ? hypot(px - a[ZERO], py - a[ONE]) - ra : hypot(px - b[ZERO], py - b[ONE]) - rb;
  const a2 = l2 - rr * rr, il2 = ONE / l2, pax = px - a[ZERO], pay = py - a[ONE];
  const y = pax * bax + pay * bay, z = y - l2, qx = pax * l2 - bax * y, qy = pay * l2 - bay * y, x2 = qx * qx + qy * qy;
  const k = Math.sign(rr) * rr * rr * x2;
  if (Math.sign(z) * a2 * z * z * l2 > k) return Math.sqrt(x2 + z * z * l2) * il2 - rb;
  if (Math.sign(y) * a2 * y * y * l2 < k) return Math.sqrt(x2 + y * y * l2) * il2 - ra;
  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - ra;
}
/** Closed polygon: even-odd inside test, distance to the nearest edge. */
export function sdfPoly(px: number, py: number, pts: readonly Pt[]): number {
  let d = Infinity, inside = false;
  for (let i = ZERO, j = pts.length - ONE; i < pts.length; j = i, i += ONE) {
    const a = pts[i] ?? ORIGIN, b = pts[j] ?? ORIGIN;
    d = Math.min(d, segDist(px, py, a, b));
    if ((a[ONE] > py) !== (b[ONE] > py) && px < ((b[ZERO] - a[ZERO]) * (py - a[ONE])) / (b[ONE] - a[ONE]) + a[ZERO]) {
      inside = !inside;
    }
  }
  return inside ? -d : d;
}
/** Circular arc band: radius r to the band centre line, thickness t, angles a0 to a1 in degrees, clockwise from +x with y down. Round caps at both ends. The angle test uses cross and dot products with polynomial directions, no atan2. */
export function sdfArc(px: number, py: number, c: Pt, r: number, t: number, a0: number, a1: number): number {
  const dx = px - c[ZERO], dy = py - c[ONE], half = t / TWO;
  let sweep = (a1 - a0) % L.fullTurn;
  sweep += sweep < ZERO ? L.fullTurn : ZERO;
  const sx = sdfCos(a0), sy = sdfSin(a0), ex = sdfCos(a0 + sweep), ey = sdfSin(a0 + sweep);
  const fromStart = sx * dy - sy * dx >= ZERO, beforeEnd = dx * ey - dy * ex >= ZERO;
  const within = sweep <= L.halfTurn ? fromStart && beforeEnd : fromStart || beforeEnd;
  if (within || sweep >= L.fullTurn) return Math.abs(hypot(dx, dy) - r) - half;
  return Math.min(hypot(dx - r * sx, dy - r * sy), hypot(dx - r * ex, dy - r * ey)) - half;
}
/** Named default blend radius for a smooth min whose k is absent (Law 12). The grammar requires k > 0, so validated trees always carry k. */
export const SMIN_DEFAULT_K = SDF_LIMITS.sminK;
/** Polynomial smooth minimum (DSK section 1.8). k absent uses SMIN_DEFAULT_K; k <= 0 or a non-finite k falls back to the hard union min(a, b); a non-finite result also falls back, so the output is always finite for finite inputs. */
export function sdfSmin(a: number, b: number, k: number = SMIN_DEFAULT_K): number {
  if (!(k > ZERO) || !Number.isFinite(k)) return Math.min(a, b);
  const t = Math.min(Math.max(L.centre + (L.centre * (b - a)) / k, ZERO), ONE), s = b * (ONE - t) + a * t - k * t * (ONE - t);
  return Number.isFinite(s) ? s : Math.min(a, b);
}
const LEAVES = new Set(["circle", "box", "roundBox", "capsule", "poly", "triangle", "arc", "roofGable"]);
function leaf(t: Obj, px: number, py: number): number {
  const k = t["kind"];
  if (k === "circle") return hypot(px - pair(t["c"])[ZERO], py - pair(t["c"])[ONE]) - num(t["r"]);
  if (k === "box" || k === "roundBox") {
    const c = pair(t["c"]), hf = pair(t["half"]), dx = Math.abs(px - c[ZERO]) - hf[ZERO], dy = Math.abs(py - c[ONE]) - hf[ONE];
    return hypot(Math.max(dx, ZERO), Math.max(dy, ZERO)) + Math.min(Math.max(dx, dy), ZERO) - (k === "roundBox" ? num(t["r"]) : ZERO);
  }
  if (k === "capsule") {
    const r = num(t["r"]);
    return sdfCapsule(px, py, pair(t["a"]), pair(t["b"]), r, opt(t["rb"], r));
  }
  if (k === "arc") return sdfArc(px, py, pair(t["c"]), num(t["r"]), num(t["thickness"]), num(t["a0"]), num(t["a1"]));
  if (k === "roofGable") {
    const x = num(t["x"]), y = num(t["y"]), w = num(t["w"]), h = num(t["h"]), o = opt(t["overhang"], L.overhang);
    return sdfPoly(px, py, [[x - o, y + h], [x + opt(t["peak"], L.peak) * w, y], [x + w + o, y + h]]);
  }
  return sdfPoly(px, py, k === "poly" ? (t["points"] as unknown[]).map(pair) : [pair(t["a"]), pair(t["b"]), pair(t["c"])]);
}
/** Signed distance of a validated v2 SDF tree at (px, py). smin is the polynomial smooth min (A2-1b), and hardSmin = true reads smin as a plain union. Combinators fold their items left to right. */
export function sdfEval(tree: unknown, px: number, py: number, hardSmin: boolean): number {
  const t = tree as Obj, k = t["kind"];
  if (typeof k === "string" && LEAVES.has(k)) return leaf(t, px, py);
  if (k === "subtract") return Math.max(sdfEval(t["a"], px, py, hardSmin), -sdfEval(t["b"], px, py, hardSmin));
  const items = kids(t);
  let d = sdfEval(items[ZERO], px, py, hardSmin);
  for (let i = ONE; i < items.length; i++) {
    const e = sdfEval(items[i], px, py, hardSmin);
    d = k === "intersect" ? Math.max(d, e) : k === "smin" && !hardSmin ? sdfSmin(d, e, opt(t["k"], SMIN_DEFAULT_K)) : Math.min(d, e);
  }
  return d;
}
const children = (t: Obj): readonly unknown[] => (t["kind"] === "subtract" ? [t["a"], t["b"]] : kids(t));
/** Node count of a tree (leaves and combinators), the grammar's SDF node count. */
export const countSdfNodes = (tree: unknown): number => ONE + children(tree as Obj).reduce((n: number, c) => n + countSdfNodes(c), ZERO);
/** Primitive leaves of a tree: each costs one evaluation per evaluated pixel centre. */
export function countSdfLeaves(tree: unknown): number {
  const t = tree as Obj;
  return typeof t["kind"] === "string" && LEAVES.has(t["kind"]) ? ONE : children(t).reduce((n: number, c) => n + countSdfLeaves(c), ZERO);
}
const around = (c: Pt, ex: number, ey: number): SdfBox => [c[ZERO] - ex, c[ONE] - ey, c[ZERO] + ex, c[ONE] + ey];
const hull = (pts: readonly Pt[]): SdfBox => [Math.min(...pts.map((p) => p[ZERO])), Math.min(...pts.map((p) => p[ONE])), Math.max(...pts.map((p) => p[ZERO])), Math.max(...pts.map((p) => p[ONE]))];
function rawBounds(tree: unknown): SdfBox {
  const t = tree as Obj, k = t["kind"];
  if (k === "circle") return around(pair(t["c"]), num(t["r"]), num(t["r"]));
  if (k === "box" || k === "roundBox") {
    const hf = pair(t["half"]), r = k === "roundBox" ? num(t["r"]) : ZERO;
    return around(pair(t["c"]), hf[ZERO] + r, hf[ONE] + r);
  }
  if (k === "capsule") {
    const a = pair(t["a"]), b = pair(t["b"]), r = num(t["r"]), rb = opt(t["rb"], r);
    return [Math.min(a[ZERO] - r, b[ZERO] - rb), Math.min(a[ONE] - r, b[ONE] - rb), Math.max(a[ZERO] + r, b[ZERO] + rb), Math.max(a[ONE] + r, b[ONE] + rb)];
  }
  if (k === "arc") {
    const e = num(t["r"]) + num(t["thickness"]) / TWO;
    return around(pair(t["c"]), e, e);
  }
  if (k === "roofGable") {
    const x = num(t["x"]), o = opt(t["overhang"], L.overhang);
    return [x - o, num(t["y"]), x + num(t["w"]) + o, num(t["y"]) + num(t["h"])];
  }
  if (k === "poly" || k === "triangle") return hull(k === "poly" ? (t["points"] as unknown[]).map(pair) : [pair(t["a"]), pair(t["b"]), pair(t["c"])]);
  if (k === "subtract") return rawBounds(t["a"]);
  const bs = kids(t).map(rawBounds), pick = k === "intersect" ? Math.max : Math.min, pick2 = k === "intersect" ? Math.min : Math.max;
  return [pick(...bs.map((q) => q[ZERO])), pick(...bs.map((q) => q[ONE])), pick2(...bs.map((q) => q[TWO])), pick2(...bs.map((q) => q[3]))];
}
const sminSum = (tree: unknown): number => {
  const t = tree as Obj;
  return (t["kind"] === "smin" ? num(t["k"]) : ZERO) + children(t).reduce((n: number, c) => n + sminSum(c), ZERO);
};
/** Conservative bounding box of a tree, expanded by the sum of its smin k values. */
export function sdfBounds(tree: unknown): SdfBox {
  const b = rawBounds(tree), e = sminSum(tree);
  return [b[ZERO] - e, b[ONE] - e, b[TWO] + e, b[3] + e];
}
