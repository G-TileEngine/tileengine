import { at, clamp, hash2, roundEven, vnoise } from "../blocks.ts";
import { ramp } from "../palette.ts";
import { defaultRng } from "../rng.ts";
import { BOX, BOX_LEG, RIDGE, SHINGLE, SILL } from "../stamps-house.ts";
import { canvasSprite, newCanvas, place, rect, type Canvas, type Made, type Shadow, type Tile } from "../sprite.ts";

export type Roof = "roof_red" | "roof_slate" | "roof_wood";
export const CX = 40;
export const FY = 58;
export const RX0 = CX - 35;
export const RX1 = CX + 35;
export const RY0 = FY - 50;
export const RY1 = FY - 14;
export const SHADOW: readonly Shadow[] = [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]];

export function bodyCanvas(tile: Tile, roof: Roof, seed: number): Canvas {
  const k = tile / 32;
  const c = newCanvas(80, 66, CX, FY, tile / 32);
  const WX0 = CX - 32;
  const WX1 = CX + 32;
  const WY0 = FY - 15;
  const WY1 = FY + 2;
  const rowh = roof === "roof_slate" ? 4.0 : 5.0;
  const tw = roof === "roof_slate" ? 6.0 : 7.0;
  rect(c, WX0, WY0, WX1, WY1, "wall", (x, y) => {
    const base = 0.66 + 0.05 * (vnoise(x, y, 3, seed) - 0.5);
    return y < WY0 + 3.2 ? base - 0.42 : base;
  });
  for (const a of [WX0, WX1 - 2, CX - 9, CX + 7]) rect(c, a, WY0 + 1, a + 2, WY1, "timber", (_x, _y, nx) => 0.62 - 0.35 * nx);
  rect(c, WX0, WY1 - 2, WX1, WY1, "timber", (_x, _y, _nx, ny) => 0.45 - 0.2 * ny);
  for (const wx of [CX - 20, CX + 20]) {
    rect(c, wx - 5, WY0 + 4.5, wx + 5, WY0 + 11.5, "timber", 0.3);
    rect(c, wx - 4, WY0 + 5.5, wx + 4, WY0 + 10.5, "glass", (_x, _y, nx, ny) => (nx < 0.3 && ny < 0.35) ? 0.85 : 0.25 - 0.15 * ny);
    rect(c, wx - 0.5, WY0 + 5.5, wx + 0.5, WY0 + 10.5, "timber", 0.55);
    rect(c, wx - 4, WY0 + 7.6, wx + 4, WY0 + 8.4, "timber", 0.55);
    rect(c, wx - 5.5, WY0 + 11.5, wx + 5.5, WY0 + 12.6, "timber", 0.75);
  }
  rect(c, CX - 5, WY0 + 3.5, CX + 5, WY1, "timber", 0.25);
  rect(c, CX - 4, WY0 + 4.5, CX + 4, WY1, "door", (x, _y, _nx, ny) => 0.62 - ((x - CX + 4) % 2.7 < 0.7 ? 0.25 : 0) - 0.12 * ny);
  rect(c, CX + 2, WY0 + 10, CX + 3, WY0 + 11, "gold", 0.9);
  rect(c, CX - 6, WY1 - 0.5, CX + 6, WY1 + 2.8, "stone", (_x, _y, _nx, ny) => ny < 0.35 ? 0.85 : 0.45);
  const flowers = defaultRng(seed + 50);
  const bloom = ["fl_pink", "fl_purple", "fl_white", "fl_pink"] as const;
  for (const bx of [CX - 20, CX + 20]) {
    rect(c, bx - 7, WY1 - 2.5, bx + 7, WY1 + 1.5, "crate", (_x, _y, _nx, ny) => 0.5 - 0.25 * ny);
    rect(c, bx - 7, WY1 - 5.5, bx + 7, WY1 - 2.5, "leaf", (x, y) => 0.35 + 0.35 * (hash2(Math.floor(x), Math.floor(y), seed) > 0.5 ? 1 : 0), true);
    for (let q = 0; q < 10; q++) {
      const fx = bx - 6.2 + flowers.random() * 12.4;
      const fy = WY1 - 5.6 + flowers.random() * 2.6;
      rect(c, fx, fy, fx + 1, fy + 1, at(bloom, q % 4), 0.8, true);
    }
  }
  rect(c, RX0, RY0, RX1, RY1, roof, (x, y, nx, ny) => {
    const yr = y - RY0;
    const r = Math.floor(yr / rowh);
    const ry = yr - r * rowh;
    const xs = x - RX0 + (r % 2) * tw / 2;
    const col = Math.floor(xs / tw);
    const cxx = xs - col * tw;
    let b = 0.6 + 0.16 * (hash2(col, r, seed) - 0.5) + 0.12 * (1 - nx) - 0.1 * ny;
    b = b + (ry < 1.0 ? 0.2 : 0) - (ry > rowh - 1.15 ? 0.32 : 0) - (cxx < 0.95 ? 0.22 : 0);
    b = b - (yr > 36 - 2.2 ? 0.15 : 0) + (yr < 1.2 ? 0.15 : 0);
    return b;
  });
  const rs = defaultRng(seed + 300);
  const n = ramp(roof).length;
  const variants = roof === "roof_slate" ? SHINGLE[tile].slate : SHINGLE[tile].tile;
  const cdf = [0.45, 0.45 + 0.4, 0.45 + 0.4 + 0.15];
  const cells = new Map<string, [number, number, number, number][]>();
  for (let i = 0; i < c.mat.length; i++) {
    if (at(c.mat, i) !== roof) continue;
    const x = (i % c.w + 0.5) / k;
    const y = (Math.floor(i / c.w) + 0.5) / k;
    const yr = y - RY0;
    const r = Math.floor(yr / rowh);
    const ryy = yr - r * rowh;
    const xs = x - RX0 + (r % 2) * tw / 2;
    const col = Math.floor(xs / tw);
    const cxx = xs - col * tw;
    const rounded = roundEven(Math.fround(at(c.sh, i) * (n - 1)));
    const key = `${r},${col}`;
    const list = cells.get(key);
    const pix: [number, number, number, number] = [i, Math.floor(ryy * k), Math.floor(cxx * k), rounded];
    if (list === undefined) {
      cells.set(key, [pix]);
    } else {
      list.push(pix);
    }
  }
  for (let rr = 1; rr < Math.trunc(36 / rowh) - 1; rr++) {
    for (let cc = -1; cc < Math.trunc(70 / tw) + 2; cc++) {
      if (rs.random() > 0.11) continue;
      const found = cells.get(`${rr},${cc}`);
      const cell = found === undefined ? [] : found;
      if (cell.length < 6) continue;
      const u = rs.random();
      const grid = at(variants, cdf.filter((edge) => edge / at(cdf, 2) <= u).length);
      const mids: number[] = [];
      for (let j = 0; j < cell.length; j++) mids.push(at(at(cell, j), 3));
      mids.sort((a, b) => a - b);
      const half = Math.floor(mids.length / 2);
      const mid = mids.length % 2 === 1 ? at(mids, half) : Math.trunc((at(mids, half - 1) + at(mids, half)) / 2);
      const width = at(grid, 0).length;
      const local = cell;
      for (let i = 0; i < local.length; i++) {
        const pix = at(local, i);
        const ly = at(pix, 1);
        const lx = at(pix, 2);
        if (ly >= grid.length || lx >= width) continue;
        const ch = at([...at(grid, ly)], lx);
        if (ch === ".") continue;
        const moss = ch === "M" || ch === "m";
        const name = moss ? "leaf" : roof;
        const raw = moss ? (ch === "M" ? 5 : 3) : Number(ch) + mid - 4;
        const st = clamp(raw, 0, ramp(name).length - 1);
        const pi = at(pix, 0);
        c.mat[pi] = name;
        c.step[pi] = st;
        c.sh[pi] = Math.fround(st / (ramp(name).length - 1));
      }
    }
  }
  const ridge = at(RIDGE[tile], 0).length;
  for (let x0 = roundEven(RX0 * k); x0 < roundEven(RX1 * k) - ridge + 1; x0 += ridge) {
    place(c, x0, roundEven(RY0 * k) - 1, RIDGE[tile], roof, null);
  }
  for (const wx of [CX - 20, CX + 20]) {
    const sill = SILL[tile];
    place(c, roundEven(wx * k - at(sill, 0).length / 2), roundEven((WY0 + 11.5) * k), sill, "stone", null);
    place(c, roundEven((wx - 7) * k), roundEven((WY1 + 1.5) * k) - BOX[tile].length, BOX[tile], null, BOX_LEG);
  }
  return c;
}
export function houseBody(tile: Tile, roof: Roof, seed: number): Made {
  return { sprite: canvasSprite(bodyCanvas(tile, roof, seed)), k: tile / 32, shadow: SHADOW };
}
