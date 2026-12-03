import { at, band, clamp, hash2, sstep } from "./blocks.ts";
import { PALETTE, stepOf } from "./palette.ts";
import type { Tile } from "./sprite.ts";
import { FLOWER, FLOWER_LEG } from "./stamps-flower.ts";
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank" | "bloom";
export type EdgeKind = "path" | "pond" | "stone" | "rock";
export type TileArt = { readonly size: Tile; readonly mat: string[]; readonly step: number[] };
export const BIT = { N: 1, NE: 2, E: 4, SE: 8, S: 16, SW: 32, W: 64, NW: 128 } as const;
export const PAINT_SOURCE = { grass: "grass", dirt: "dirt", stone: "stone", rock: "stone", water: "water", bloom: "petal_pink" } as const;
const M = 0.1875;
const E = 2;
const K = 0.2;
const BW = 0.16;
type Ctx = { readonly T: Tile; readonly seed: number; readonly k: number; readonly n: number };
type Rect = readonly [number, number, number, number];
const STRIPS: readonly (readonly [number, Rect])[] = [
  [BIT.N, [-E, -E, 1 + E, M]],
  [BIT.E, [1 - M, -E, 1 + E, 1 + E]],
  [BIT.S, [-E, 1 - M, 1 + E, 1 + E]],
  [BIT.W, [-E, -E, M, 1 + E]],
];
const CORNERS: readonly (readonly [number, number, number, Rect])[] = [
  [BIT.NE, BIT.N, BIT.E, [1 - M, -E, 1 + E, M]],
  [BIT.SE, BIT.S, BIT.E, [1 - M, 1 - M, 1 + E, 1 + E]],
  [BIT.SW, BIT.S, BIT.W, [-E, 1 - M, M, 1 + E]],
  [BIT.NW, BIT.N, BIT.W, [-E, -E, M, M]],
];
const has = (mask: number, bit: number): boolean => (mask & bit) !== 0;
const mod = (i: number, n: number): number => ((i % n) + n) % n;
const h = (c: Ctx, i: number, j: number, s: number): number => hash2(i, j, s + 101 * c.seed);
const wrap = (c: Ctx, v: number): number => (v + c.T) % c.T;
const tick = (c: Ctx, x: number, y: number): boolean => h(c, x, Math.floor(y / 2), 6) > 0.84;
const peb = (c: Ctx, x: number, y: number): boolean => h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 12) > 0.86 && h(c, Math.floor(x / c.k), Math.floor(y / c.k), 13) > 0.35;
function pv(X: number, Y: number, sc: number, s: number): number {
  const n = Math.floor(32 / sc);
  const i = Math.floor(X / sc);
  const j = Math.floor(Y / sc);
  const fx = X / sc - i;
  const fy = Y / sc - j;
  const a = hash2(mod(i, n), mod(j, n), s);
  const b = hash2(mod(i + 1, n), mod(j, n), s);
  const d = hash2(mod(i, n), mod(j + 1, n), s);
  const e = hash2(mod(i + 1, n), mod(j + 1, n), s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy;
}
function pfbm(X: number, Y: number, sc: number, s: number, oct: number): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * pv(X, Y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}
function smin(a: number, b: number, k: number): number {
  const t = clamp(0.5 + 0.5 * (b - a) / k, 0, 1);
  return b + (a - b) * t - k * t * (1 - t);
}
function box(u: number, v: number, rect: Rect): number {
  const dx = Math.max(at(rect, 0) - u, u - at(rect, 2));
  const dy = Math.max(at(rect, 1) - v, v - at(rect, 3));
  return Math.sqrt(Math.max(dx, 0) * Math.max(dx, 0) + Math.max(dy, 0) * Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
}
function holes(mask: number, u: number, v: number): number {
  let dist = 9;
  for (let i = 0; i < STRIPS.length; i++) {
    if (!has(mask, at(STRIPS, i)[0])) {
      dist = smin(dist, box(u, v, at(STRIPS, i)[1]), K);
    }
  }
  for (let i = 0; i < CORNERS.length; i++) {
    if (has(mask, at(CORNERS, i)[1]) && has(mask, at(CORNERS, i)[2]) && !has(mask, at(CORNERS, i)[0])) {
      dist = smin(dist, box(u, v, at(CORNERS, i)[3]), K);
    }
  }
  return dist;
}
function speckOf(col: number): readonly [string, number] {
  if (col < 0.4) return ["petal_pink", 1];
  if (col < 0.7) return ["fl_white", 0];
  return ["petal_purple", 1];
}
function grassCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const macro = pfbm(X, Y, 16, 3, 3) - 0.5;
  const L = 0.54 + 0.2 * macro + 0.14 * (h(c, x, y, 5) - 0.5) + 0.12 * (tick(c, x, y) ? 1 : 0) - 0.08 * (tick(c, x, wrap(c, y - 1)) ? 1 : 0) + 0.22 * (h(c, x, y, 8) > 0.985 && h(c, Math.floor(X / 6), Math.floor(Y / 6), 81) > 0.45 ? 1 : 0);
  if (h(c, x, y, 77) > 0.9985 || (h(c, wrap(c, x - 1), y, 77) > 0.9985 && h(c, x, y, 78) > 0.5)) return speckOf(h(c, wrap(c, x - 1), y, 77) > 0.9985 ? h(c, wrap(c, x - 1), y, 78) : h(c, x, y, 78));
  return ["grass", band(L, 8)];
}
function pathL(c: Ctx, x: number, y: number, pd: number): number {
  const pL = 0.62 + 0.14 * (pfbm(x / c.k, y / c.k, 8, 11, 2) - 0.5) + 0.22 * (peb(c, x, y) ? 1 : 0) - 0.18 * (peb(c, x, wrap(c, y - 1)) && !peb(c, x, y) ? 1 : 0);
  return pd > -0.07 ? pL - 0.3 : pL;
}
function pathCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const pd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 9) - 0.5) * 0.06;
  if (pd < 0) return ["dirt", band(pathL(c, x, y, pd), 6)];
  return grassCell(c, x, y);
}
const spark = (c: Ctx, X: number, Y: number, f: number): boolean => h(c, Math.floor(X / 2), Math.floor(Y), 36 + f) > 0.985;
function waterL(c: Ctx, x: number, y: number, dw: number, lee: boolean, frame: number): number {
  const X = x / c.k;
  const Y = y / c.k;
  const depth = clamp(-dw / 0.4, 0, 1);
  const f = (frame * 2) / c.n;
  const dash = (Math.sin(Y * Math.PI / 4 + 2.2 * Math.sin(X * Math.PI / 16) + 9 * pfbm(X, Y, 16, 33, 2) + f * Math.PI) > 0.94 && h(c, Math.floor(X / 3), Math.floor(Y), 34) > 0.62) || spark(c, X, Y, frame) ? 1 : 0;
  let wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (pfbm(X, Y, 16, 31, 2) - 0.5) + 0.1 * (h(c, Math.floor(X), Math.floor(Y), 35) - 0.5);
  wL = wL + 0.3 * dash + (dw > -0.05 ? 0.22 : 0) + 0.12 * sstep(-0.35, -0.05, dw);
  return wL - 0.22 * (lee && dw > -0.3 ? 1 : 0);
}
const bankL = (c: Ctx, x: number, y: number, db: number): number => 0.62 - 0.45 * sstep(0.12, 0, db) + 0.18 * (h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 40) - 0.5);
function pondCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number, f: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const d = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 21) - 0.5) * 0.03;
  const lee = -holes(mask, u - 0.14, v - 0.18) + BW > 0;
  if (d < -BW) return ["water", band(waterL(c, x, y, d + BW, lee, f), 7)];
  return d < 0 ? ["bank", band(bankL(c, x, y, d + BW), 5)] : grassCell(c, x, y);
}
function draw(T: Tile, seed: number, pixel: (c: Ctx, x: number, y: number, u: number, v: number) => readonly [string, number], n = 2): TileArt {
  const c: Ctx = { T, seed, k: T / 32, n };
  const mat: string[] = [];
  const step: number[] = [];
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const u = (x + 0.5) / T;
      const v = (y + 0.5) / T;
      const cell = pixel(c, x, y, u, v);
      mat.push(cell[0]);
      step.push(cell[1]);
    }
  }
  return { size: T, mat, step };
}
function flowers(art: TileArt, c: Ctx): void {
  const T = c.T;
  for (const n of [0, 1]) {
    const grid = at(FLOWER[T], Math.floor(h(c, n, 0, 90) * 3));
    const x0 = Math.floor(h(c, n, 1, 90) * (T - at(grid, 0).length + 1));
    const y0 = Math.floor(h(c, n, 2, 90) * (T - grid.length + 1));
    for (let j = 0; j < grid.length; j++) {
      for (let i = 0; i < at(grid, 0).length; i++) {
        const ch = at(at(grid, j).split(""), i);
        if (ch === ".") continue;
        const spec = FLOWER_LEG[ch] as readonly [string, number];
        const p = (y0 + j) * T + x0 + i;
        art.mat[p] = spec[0];
        art.step[p] = spec[1];
      }
    }
  }
}
function stoneCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const row = Math.floor(Y / 8);
  const sx = X + mod(row, 2) * 4;
  const col = Math.floor(sx / 8);
  const ex = Math.abs(sx - col * 8 - 4);
  const ey = Math.abs(Y - row * 8 - 4);
  const sz = 3 + 0.6 * h(c, mod(col, 4), mod(row, 4), 51);
  const mortar = ex > sz || ey > sz || (ex + ey > sz * 1.6);
  const lit = (8 - (sx - col * 8) - (Y - row * 8)) / 8;
  const L = 0.56 + 0.22 * (h(c, mod(col, 4), mod(row, 4), 50) - 0.5) + 0.12 * lit + 0.1 * (pfbm(X, Y, 16, 53, 2) - 0.5) + 0.1 * (h(c, x, y, 52) - 0.5) - (ex + ey > sz * 1.6 - 1.2 && lit < 0 ? 0.16 : 0);
  const cobble: readonly [string, number] = ["stone", mortar ? band(0.2 + 0.16 * (h(c, x, y, 54) - 0.5), 6) : band(L, 6)];
  const sd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 55) - 0.5) * 0.04;
  if (sd < -0.06) return cobble;
  if (sd < 0) return ["stone", band(0.34 + 0.12 * (h(c, x, y, 56) - 0.5), 6)];
  return grassCell(c, x, y);
}
function rockCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const jit = (pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12;
  const rd = -holes(mask, u, v) + jit;
  if (rd >= 0) return grassCell(c, x, y);
  const out = (dx: number, dy: number): boolean => -holes(mask, u + dx / c.T, v + dy / c.T) + (pfbm(X + dx / c.k, Y + dy / c.k, 8, 62, 2) - 0.5) * 0.12 >= 0;
  if (out(1, 0) || out(-1, 0) || out(0, 1) || out(0, -1)) return ["stone", 0];
  const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03 && pv(X, Y, 8, 67) > 0.45;
  if (crack) return ["stone", 1];
  if (pfbm(X, Y, 8, 66, 2) > 0.72) return ["stone", 4];
  return ["stone", 3];
}
const bud = (c: Ctx, x: number, y: number, r: number): boolean => {
  const v = h(c, x, y, 71);
  let top = true;
  for (let j = -r; j <= r; j++) {
    for (let i = -r; i <= r; i++) top = top && (i === 0 && j === 0 ? true : h(c, wrap(c, x + i), wrap(c, y + j), 71) < v);
  }
  return top;
};
const flower = (c: Ctx, x: number, y: number): boolean => h(c, x, y, 71) > 1.3 - 1.4 * pfbm(x / c.k, y / c.k, 16, 70, 2) && bud(c, x, y, 1);
const free = (c: Ctx, x: number, y: number, dx: number, dy: number): boolean => !flower(c, wrap(c, x + dx), wrap(c, y + dy)) && !flower(c, wrap(c, x + dy), wrap(c, y + dx)) && !flower(c, wrap(c, x - dy), wrap(c, y - dx));
function bloomCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const g = grassCell(c, x, y);
  if (g[0] !== "grass") return g;
  if (flower(c, x, y)) return ["petal_pink", h(c, x, y, 75) > 0.75 ? 2 : 1];
  const l = wrap(c, x - 1);
  const u = wrap(c, y - 1);
  if (flower(c, l, y) && bud(c, l, y, 2) && h(c, l, y, 74) > 0.6 && free(c, x, y, 1, 0)) return ["petal_pink", 1];
  if (flower(c, x, u) && bud(c, x, u, 2) && h(c, x, u, 74) < 0.3 && free(c, x, y, 0, 1)) return ["petal_pink", 1];
  return g;
}
export const blobMask = (mask: number): number => {
  let m = mask;
  for (let i = 0; i < CORNERS.length; i++) {
    const row = at(CORNERS, i);
    const a = row[1];
    const b = row[2];
    m = has(mask, a) && has(mask, b) ? m : m & ~row[0];
  }
  return m;
};
export const BLOB47: readonly number[] = Array.from({ length: 256 }, (_v, m) => m).filter((m) => blobMask(m) === m);
export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0, frames = 2): TileArt {
  if (blobMask(mask) !== mask) {
    throw new Error(`art-bake: edge mask ${mask} is not a BLOB47 mask`);
  }
  if (!Number.isInteger(frames) || frames < 2 || frames > 8 || !Number.isInteger(f) || f < 0 || f >= frames) {
    throw new Error(`art-bake: water frame ${f} of ${frames} (need 2-8 frames, frame 0 to frames - 1)`);
  }
  if (kind !== "pond" && f !== 0) {
    throw new Error(`art-bake: ${kind} edges have one frame, not frame ${f}`);
  }
  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask), frames);
  if (kind === "stone") return draw(T, seed, (c, x, y, u, v) => stoneCell(c, x, y, u, v, mask));
  if (kind === "rock") return draw(T, seed, (c, x, y, u, v) => rockCell(c, x, y, u, v, mask));
  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f), frames);
}
export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
  if (kind === "path") return edgeTile("path", 255, T, 0, seed);
  if (kind === "pond") return edgeTile("pond", 255, T, f, seed);
  if (kind === "bank") return draw(T, seed, (c, x, y) => ["bank", band(bankL(c, x, y, 9), 5)]);
  if (kind === "bloom") return draw(T, seed, (c, x, y) => bloomCell(c, x, y));
  const art = draw(T, seed, (c, x, y) => grassCell(c, x, y));
  if (kind === "flowers") {
    flowers(art, { T, seed, k: T / 32, n: 2 });
  }
  return art;
}
export function tileRgba(art: TileArt): Uint8Array {
  const out = new Uint8Array(art.size * art.size * 4);
  for (let i = 0; i < art.size * art.size; i++) out.set([...stepOf(at(art.mat, i), at(art.step, i)), 255], i * 4);
  return out;
}
export function paintRamps(): Record<keyof typeof PAINT_SOURCE, readonly string[]> {
  const out = {} as Record<keyof typeof PAINT_SOURCE, readonly string[]>;
  for (const key of Object.keys(PAINT_SOURCE) as (keyof typeof PAINT_SOURCE)[]) {
    const hexes = PALETTE.ramps[PAINT_SOURCE[key]];
    if (hexes === undefined || hexes.length < 2 || hexes.length > 8) {
      throw new Error(`art-bake: paint ramp "${key}" (palette ramp "${PAINT_SOURCE[key]}") is not 2-8 steps`);
    }
    out[key] = hexes;
  }
  return out;
}
