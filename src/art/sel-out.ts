import { clamp } from "./blocks.ts";
import { PALETTE, ramp, type Rgb } from "./palette.ts";
import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
/** Sentinel op-ID for transparent, never painted, or outline pixels (same value as recipe-inspect NO_OP; kept local so recipe-bake can use sel-out without an import cycle). */
const NO_OP = -1;

/** Internal selective outlining (sel-out) and contact AO creases (A1-1h, EA architecture section 4.4). Pure pre-outline passes on the material grid, the pre-outline RGBA and the op-ID attribution. Recipe wiring waits for the v2 finish block (A2-1c). */
export type SelOutGrid = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly opIndex: ArrayLike<number>; readonly exempt?: readonly boolean[] };
/** Optional per-op part roles, indexed by op index (OpMeta.role). Absent or missing entries read as "none". */
export type SelOutRoles = readonly (string | undefined)[];
export type SelOutOptions = { readonly steps?: number; readonly roles?: SelOutRoles };
export type AoOptions = { readonly radius?: number; readonly steps?: number; readonly roles?: SelOutRoles };
export type FinishOptions = { readonly selout?: boolean; readonly ao?: boolean | { readonly radius?: number }; readonly exempt?: readonly boolean[] };
export type SelOutResult = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly step: number[]; readonly seloutPixels: number; readonly aoPixels: number };
/** Named defaults (Law 12), the EA section 4.4 values. AO fade: a back-part pixel at 4-connected distance d from the front part drops max(1, aoSteps - (d - 1)) steps, so radius 2 with 1 step darkens both rings by 1, and 2 steps darkens ring 1 by 2 and ring 2 by 1. */
export const SEL_OUT_DEFAULTS = {
  seloutSteps: 1, aoSteps: 1, aoRadius: 1, aoMaxRadius: 2, aoMinRadius: 0, minSteps: 0, maxSteps: 8,
  darkStep: 0, autoStep: -1, roleNone: "none", maxSide: RECIPE_MAX_DIM,
} as const;
const D = SEL_OUT_DEFAULTS, ZERO = 0, ONE = 1, NONE = 0, SEL = 1, AO = 2, STRIDE = 4, ALPHA = 3, OFF = false;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const NO_MAT = null;
const NO_AO = false;
const NO_RGB: Rgb = [ZERO, ZERO, ZERO], NO_COLOURS: readonly Rgb[] = [];
const num = (a: ArrayLike<number>, i: number): number => a[i] ?? NO_OP;
const byte = (a: Uint8Array, i: number): number => a[i] ?? ZERO;
const usable = (g: SelOutGrid): boolean => Number.isInteger(g.w) && Number.isInteger(g.h) && g.w > ZERO && g.h > ZERO && g.w <= D.maxSide && g.h <= D.maxSide && g.rgba.length >= g.w * g.h * STRIDE && g.mat.length >= g.w * g.h && g.step.length >= g.w * g.h && g.opIndex.length >= g.w * g.h;
const whole = (v: number | undefined, fallback: number): number => (v !== undefined && Number.isFinite(v) ? Math.floor(v) : fallback);
const roleOf = (roles: SelOutRoles | undefined, op: number): string => roles?.[op] ?? D.roleNone;
const known = (m: string | null): m is string => m !== NO_MAT && Object.hasOwn(PALETTE.ramps, m);
const authored = (g: SelOutGrid, p: number): boolean => known(g.mat[p] ?? NO_MAT) && num(g.opIndex, p) !== NO_OP && byte(g.rgba, p * STRIDE + ALPHA) > ZERO;
/** Locked step when the grid stores one, else the ramp step whose colour the pre-outline pixel shows (auto shade and rim). -1 when the colour is on no step of its ramp. */
function stepShown(g: SelOutGrid, p: number): number {
  const stored = g.step[p] ?? D.autoStep;
  if (stored >= ZERO) {
    return stored;
  }
  const m = g.mat[p] ?? NO_MAT, colours = m === NO_MAT ? NO_COLOURS : ramp(m), i = p * STRIDE;
  return colours.findIndex((c) => c[0] === byte(g.rgba, i) && c[1] === byte(g.rgba, i + ONE) && c[2] === byte(g.rgba, i + 2));
}
function frontOf(g: SelOutGrid, p: number, q: number, roles: SelOutRoles | undefined): boolean {
  if (!authored(g, q)) {
    return false;
  }
  const a = num(g.opIndex, p), b = num(g.opIndex, q);
  return b > a && (g.mat[q] !== g.mat[p] || roleOf(roles, b) !== roleOf(roles, a));
}
function eachNeighbour(g: SelOutGrid, p: number, visit: (q: number) => void): void {
  const x = p % g.w, y = Math.floor(p / g.w);
  for (const [dx, dy] of DIRS) {
    const nx = x + dx, ny = y + dy;
    if (nx >= ZERO && ny >= ZERO && nx < g.w && ny < g.h) {
      visit(ny * g.w + nx);
    }
  }
}
/** Distance (1..radius) from each back-part pixel to the nearest front part across an internal boundary, spread 4-connected inside the same back op. 0 = not in a crease. */
function creaseDistance(g: SelOutGrid, roles: SelOutRoles | undefined, radius: number): Uint8Array {
  const n = g.w * g.h, dist = new Uint8Array(n), queue: number[] = [];
  for (let p = ZERO; p < n; p++) {
    if (!authored(g, p)) {
      continue;
    }
    eachNeighbour(g, p, (q) => {
      if (frontOf(g, p, q, roles)) {
        dist[p] = ONE;
      }
    });
    if (dist[p] === ONE) {
      queue.push(p);
    }
  }
  for (let head = ZERO; head < queue.length; head++) {
    const p = queue[head] ?? ZERO, d = dist[p] ?? NONE;
    if (d >= radius) {
      continue;
    }
    eachNeighbour(g, p, (q) => {
      if (authored(g, q) && (dist[q] ?? NONE) === NONE && num(g.opIndex, q) === num(g.opIndex, p)) {
        dist[q] = d + ONE;
        queue.push(q);
      }
    });
  }
  return dist;
}
const aoDrop = (d: number, steps: number): number => (d <= ZERO ? NONE : Math.max(ONE, steps - (d - ONE)));
function run(g: SelOutGrid, mode: number, selSteps: number, aoSteps: number, radius: number, roles: SelOutRoles | undefined): SelOutResult {
  if (!usable(g)) {
    return { w: ZERO, h: ZERO, rgba: new Uint8Array(ZERO), step: [], seloutPixels: NONE, aoPixels: NONE };
  }
  const n = g.w * g.h, rgba = g.rgba.slice(ZERO, n * STRIDE), step = Array.from({ length: n }, (_, i) => g.step[i] ?? D.autoStep);
  const dist = (mode & AO) !== NONE && radius > ZERO ? creaseDistance(g, roles, radius) : new Uint8Array(n);
  let seloutPixels = NONE, aoPixels = NONE;
  for (let p = ZERO; p < n; p++) {
    if (!authored(g, p) || g.exempt?.[p] === true) {
      continue;
    }
    let sel = false;
    if ((mode & SEL) !== NONE) {
      eachNeighbour(g, p, (q) => {
        sel = sel || frontOf(g, p, q, roles);
      });
    }
    const a = aoDrop(dist[p] ?? NONE, aoSteps), s = sel ? selSteps : NONE;
    if (s > NONE) {
      seloutPixels++;
    }
    if (a > NONE) {
      aoPixels++;
    }
    if (s + a === NONE) {
      continue;
    }
    const cur = stepShown(g, p), m = g.mat[p] ?? NO_MAT, colours = m === NO_MAT ? NO_COLOURS : ramp(m);
    if (cur < ZERO) {
      continue;
    }
    const next = clamp(cur - s - a, D.darkStep, colours.length - ONE), c: Rgb = colours[next] ?? NO_RGB;
    step[p] = next;
    rgba.set([c[ZERO], c[ONE], c[2]], p * STRIDE);
  }
  return { w: g.w, h: g.h, rgba, step, seloutPixels, aoPixels };
}
/** Sel-out: every back-part pixel that 4-touches a later op of a different material or role moves down steps ramp steps (default 1). Returns new buffers; the input is never mutated. */
export function applySelOut(g: SelOutGrid, opts?: SelOutOptions): SelOutResult {
  return run(g, SEL, clamp(whole(opts?.steps, D.seloutSteps), D.minSteps, D.maxSteps), D.aoSteps, D.aoMinRadius, opts?.roles);
}
/** Contact AO: back-part pixels within radius (default 1, clamped to 0..2) of a front part drop steps (default 1) at distance 1 and max(1, steps - 1) at distance 2. */
export function applyContactAo(g: SelOutGrid, opts?: AoOptions): SelOutResult {
  return run(g, AO, D.minSteps, clamp(whole(opts?.steps, D.aoSteps), D.minSteps, D.maxSteps), clamp(whole(opts?.radius, D.aoRadius), D.aoMinRadius, D.aoMaxRadius), opts?.roles);
}
/** Finish order sel-out then AO, from a v2 finish block shape. Absent selout and absent ao mean off, so the pixels come back unchanged. */
export function applyFinishSelOutAo(g: SelOutGrid, finish: FinishOptions | undefined, roles?: SelOutRoles): SelOutResult {
  const sel = finish?.selout ?? OFF, ao = finish?.ao ?? NO_AO, mode = (sel ? SEL : NONE) | (ao !== NO_AO ? AO : NONE);
  const radius = typeof ao === "object" ? ao.radius : undefined;
  const grid: SelOutGrid = finish?.exempt === undefined ? g : { ...g, exempt: finish.exempt };
  return run(grid, mode, D.seloutSteps, D.aoSteps, clamp(whole(radius, D.aoRadius), D.aoMinRadius, D.aoMaxRadius), roles);
}
