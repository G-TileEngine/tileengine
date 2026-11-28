import { arange, at, lightShift, sphere } from "../blocks.ts";
import { defaultRng } from "../rng.ts";
import { BUSH } from "../stamps.ts";
import { canvasSprite, ellipse, newCanvas, stampAt, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.2;
export function bush(tile: Tile, seed = 1): Made {
  const k = (tile / 32) * SCALE;
  const c = newCanvas(26, 20, 13, 17, k);
  const rs = defaultRng(seed + 900);
  const cx = 13;
  const cy = 11;
  const rx = 9.0;
  const ry = 5.8;
  ellipse(c, cx, cy, rx, ry, "leaf", (_x, _y, nx, ny) => 0.1 + 0.3 * sphere(nx, ny));
  const clumps = BUSH[tile];
  for (const y of [-3.2, -0.6, 2.0]) {
    for (const x of arange(-6.5 + (y > -1 ? 1.6 : 0), 6.6, tile === 32 ? 3.6 : 3.9)) {
      if ((x / rx) ** 2 + (y / ry) ** 2 > 0.85) continue;
      const bx = cx + x + (rs.random() - 0.5);
      stampAt(c, bx, cy + y, at(clumps, rs.integers(clumps.length)), "leaf", rs.random() < 0.5, lightShift(x, y, rx, ry));
    }
  }
  return { sprite: canvasSprite(c), k, shadow: [["e", 4, -1.5, 10, 3.8]] };
}
