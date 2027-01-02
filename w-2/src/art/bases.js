import { die } from "./palette.js";
import { gridSprite, newGrid, put,                                 } from "./sprite.js";
const CRATE_SCALE = 1.3;
function lidStep(tile      , w        , ht        , b        , x        , y        )         {
  if (y < b || x < b || x >= w - b || y >= ht - b) return y < b || x < b || y >= ht - b ? 5 : 4;
  const st = y === b || x === b ? 2 : 3, iy = y - b, dd = iy - (x - b) * ((ht - 2 * b) / (w - 2 * b));
  if (-b <= dd && dd < 0.4) return 4;
  if (0.4 <= dd && dd < 1.4) return 2;
  if (iy % (tile === 48 ? 4 : 3) === 3 && st === 3) return 2;
  return st;
}
function frontStep(tile      , w        , hf        , b        , x        , fy        )         {
  if (fy === 0) return 0;
  const frame = fy <= b || x < b || x >= w - b || fy >= hf - b;
  let st = frame ? (x < b ? 4 : x >= w - b ? 2 : fy >= hf - b ? 1 : 3) : (fy - b) % (tile === 48 ? 5 : 4) === 0 ? 0 : 1;
  if (!frame) {
    const ix = (x - b) / (w - 2 * b - 1), iy = (fy - b - 1) / (hf - 2 * b - 2), band = (tile === 48 ? 2.2 : 1.6) / (w - 2 * b);
    for (const d of [ix - iy, ix - (1 - iy)]) {
      st = Math.abs(d) < band * 0.75 ? 3 : band * 0.75 <= d && d < band * 1.5 && st !== 3 ? 0 : st;
    }
  }
  return x >= w - 3 * b - (tile === 48 ? 1 : 0) && x < w - b ? st - 1 : st;
}
export function crateGrid(tile      )       {
  const [b, w, ht, hf] = tile === 48 ? [2, 25, 17, 21] : [1, 17, 11, 14];
  const g = newGrid(w, ht + hf, "crate");
  for (let y = 0; y < ht + hf; y++) {
    for (let x = 0; x < w; x++) {
      put(g, x, y, "crate", y < ht ? lidStep(tile, w, ht, b, x, y) : frontStep(tile, w, hf, b, x, y - ht));
    }
  }
  if (tile === 48) {
    for (const [y, x] of [[ht + 2, 1], [ht + 2, w - 2], [ht + hf - 2, 1], [ht + hf - 2, w - 2], [1, 1], [1, w - 2]]         ) {
      put(g, x, y, "steel8", x < w / 2 ? 5 : 3);
    }
  }
  return g;
}
export function crateBase(tile      )       {
  const g = crateGrid(tile), k = (tile / 32) * CRATE_SCALE, w = g.w / k / 2;
  return { sprite: gridSprite(g), k, shadow: [["e", 1.6, -0.3, w + 1.6, 2.4], ["p", [[w - 0.4, 0.4], [w + 2.6, -0.2], [w + 2.6, -5.0], [w - 0.4, -6.4]]]] };
}
export const BASES                                                 = { crate: crateBase };
export function bakeBase(name        , tile      )       {
  const make = BASES[name];
  return make === undefined ? die(`art: no base "${name}"`) : make(tile);
}
