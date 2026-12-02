import { at, roundEven } from "../blocks.ts";
import { ramp } from "../palette.ts";
import { EAVE_KICK, FINIAL } from "../stamps-top.ts";
import { canvasSprite, place, type Made, type Tile } from "../sprite.ts";
import { bodyCanvas, CX, RX0, RX1, RY0, RY1, SHADOW, type Roof } from "./house.ts";

export function chimneyGrid(tile: Tile): { readonly rows: readonly (readonly number[])[]; readonly above: number } {
  const wide = tile === 48;
  const w = wide ? 12 : 8;
  const cap = wide ? 8 : 6;
  const rim = wide ? 2 : 1;
  const body = wide ? 11 : 6;
  const rows: number[][] = Array.from({ length: cap + 1 + body }, () => Array.from({ length: w }, () => 3));
  for (let y = 0; y < cap; y++) {
    for (let x = 0; x < w; x++) {
      const ring = y < rim || x < rim || x >= w - rim || y >= cap - rim;
      if (ring) {
        const lit = (y < rim || x < rim) && x < w - rim;
        at(rows, y)[x] = lit ? 7 : x < w - rim ? 6 : 5;
      } else {
        at(rows, y)[x] = y === rim || x === rim ? 1 : 0;
      }
    }
  }
  for (let x = 0; x < w; x++) at(rows, cap)[x] = 5;
  at(rows, cap)[w - 1] = 4;
  for (let j = 0; j < body; j++) {
    const y = cap + 1 + j;
    const joint = j % 3 === 2;
    for (let x = 0; x < w; x++) {
      let st = 3;
      if (joint || (x + 3 * (Math.floor(j / 3) % 2)) % 6 === 5) {
        st = 2;
      }
      if (x === 0) {
        st = joint ? 4 : 5;
      }
      if (x >= w - 2) {
        st = x === w - 1 ? 1 : Math.max(st - 1, 1);
      }
      if (j === 0) {
        st = x < w - 1 ? 1 : 0;
      }
      if (j === body - 1) {
        st = Math.max(st - 1, 0);
      }
      at(rows, y)[x] = st;
    }
  }
  return { rows, above: cap + 1 };
}

export function house(tile: Tile, roof: Roof, seed: number): Made {
  const c = bodyCanvas(tile, roof, seed);
  const k = c.k;
  const tip = FINIAL[tile];
  for (const [xb, flip] of [[RX0 + 3, false], [RX1 - 3, true]] as const) {
    place(c, roundEven(xb * k - at(tip, 0).length / 2), roundEven(RY0 * k) - tip.length + 1, tip, roof, null, flip);
  }
  const kick = EAVE_KICK[tile];
  place(c, roundEven(RX0 * k) - 2, roundEven(RY1 * k) - kick.length + 1, kick, roof, null);
  place(c, roundEven(RX1 * k) - at(kick, 0).length + 2, roundEven(RY1 * k) - kick.length + 1, kick, roof, null, true, -1);
  const { rows, above } = chimneyGrid(tile);
  const w = at(rows, 0).length;
  const x0 = roundEven((CX + 15.5) * c.k - w / 2);
  const y0 = roundEven(RY0 * c.k) - 1 - above - (tile === 48 ? 2 : 1);
  for (let j = 0; j < rows.length; j++) {
    for (let i = 0; i < w; i++) {
      const y = y0 + j;
      const x = x0 + i;
      if (y < 0 || x < 0 || y >= c.h || x >= c.w) continue;
      const st = at(at(rows, j), i);
      const p = y * c.w + x;
      c.mat[p] = "chimney";
      c.step[p] = st;
      c.sh[p] = Math.fround(st / 7);
      c.nolin[p] = false;
    }
  }
  for (let j = 0; j < rows.length; j++) {
    for (const x of [x0 - 1, x0 + w]) {
      const y = y0 + j;
      if (y < 0 || x < 0 || y >= c.h || x >= c.w) continue;
      if (at(c.mat, y * c.w + x) === roof) {
        c.mat[y * c.w + x] = "chimney";
        c.step[(y0 + j) * c.w + x] = 0;
      }
    }
  }
  const darken = (y: number, x: number): void => {
    if (y < 0 || x < 0 || y >= c.h || x >= c.w) return;
    const i = y * c.w + x;
    if (at(c.mat, i) !== roof) return;
    const st = at(c.step, i) >= 0 ? at(c.step, i) : roundEven(Math.fround(at(c.sh, i) * (ramp(roof).length - 1)));
    c.step[i] = Math.max(st - 2, 0);
  };
  const sw = tile === 48 ? 3 : 2;
  for (let j = 2; j < rows.length + sw; j++) {
    const x1 = x0 + w + 1 + sw + Math.floor((j - 2) / 4);
    for (let x = x0 + w + 1; x < x1; x++) darken(y0 + j, x);
  }
  for (let x = x0 - 1; x < x0 + w + 1; x++) {
    darken(y0 + rows.length, x);
  }
  return { sprite: canvasSprite(c), k, shadow: SHADOW };
}
