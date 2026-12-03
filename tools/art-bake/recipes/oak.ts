import { roundEven, vnoise } from "../blocks.ts";
import { defaultRng } from "../rng.ts";
import { area, canvasSprite, newCanvas, rect, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.08;
export function oak(tile: Tile, seed = 1, sc = 1.0): Made {
  const k = (tile / 32) * SCALE;
  const bw = 40 * sc + 6;
  const bh = 58 * sc + 6;
  const ox = roundEven(bw * k) / k / 2;
  const oy = roundEven(bh * k) / k - 3;
  const c = newCanvas(bw, bh, ox, oy, k);
  const rs = defaultRng(seed);
  const tw = 2.7 * sc;
  rect(c, ox - tw, oy - 22 * sc, ox + tw, oy + 0.5, "bark", (x, y, nx) => 0.8 - nx * 0.6 + 0.1 * (vnoise(x * 3, y * 0.6, 1, seed) - 0.5));
  for (const sd of [-1, 1]) {
    rect(c, ox + sd * tw - (sd < 0 ? 1.8 : 0) * sc, oy - 2.4 * sc, ox + sd * tw + (sd > 0 ? 1.8 : 0) * sc, oy + 0.5, "bark", sd > 0 ? 0.38 : 0.62);
  }
  const rx = 16.0 * sc;
  const ry = 17.5 * sc;
  const cx = ox;
  const cy = oy - (10.5 * sc + ry);
  const tilt = rs.random() * 2 * Math.PI;
  const crown = (x: number, y: number): boolean => {
    const nx = (x - cx) / rx;
    const ny = (y - cy) / ry;
    const ang = Math.atan2(ny, nx);
    const lob = 1 + 0.08 * Math.cos(ang * 5 + seed) + 0.05 * Math.cos(ang * 9 + seed * 2) + 0.05 * Math.cos(ang * 3 + tilt);
    if (Math.abs(x - ox) < tw + 0.6 && ny > 0.72) return false;
    return Math.sqrt(nx * nx + ny * ny) <= lob;
  };
  area(c, crown, "leaf", (x, y) => {
    const ny = (y - cy) / ry;
    const n = vnoise(x, y, 5 * sc, seed + 7);
    if (Math.abs(n - 0.5) < 0.035) return 0.36;
    if (ny > 0.42 + 0.25 * (vnoise(x, y, 4 * sc, seed + 9) - 0.5)) return 0.47;
    if (n > 0.66 && ny < 0.3) return 0.75;
    return 0.6;
  });
  return { sprite: canvasSprite(c), k, shadow: [["e", 11 * sc, -3.5 * sc, 16.5 * sc, 8 * sc]] };
}
