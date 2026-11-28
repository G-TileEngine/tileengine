import { arange, at, clamp, lightShift, linspace, roundEven, sphere, sstep, vnoise } from "../blocks.ts";
import { defaultRng } from "../rng.ts";
import { LEAF, TUFT } from "../stamps.ts";
import { area, canvasSprite, newCanvas, rect, stamp, stampAt, type Made, type Tile } from "../sprite.ts";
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
  rect(c, ox - tw, oy - 14 * sc, ox + tw, oy + 0.5, "bark", (x, y, nx) => 0.8 - nx * 0.6 + 0.1 * (vnoise(x * 3, y * 0.6, 1, seed) - 0.5));
  for (const sd of [-1, 1]) {
    rect(c, ox + sd * tw - (sd < 0 ? 1.8 : 0) * sc, oy - 2.4 * sc, ox + sd * tw + (sd > 0 ? 1.8 : 0) * sc, oy + 0.5, "bark", sd > 0 ? 0.38 : 0.62);
  }
  const rx = 16.0 * sc;
  const ry = 17.5 * sc;
  const cx = ox;
  const cy = oy - (10.5 * sc + ry);
  area(c, (x, y) => {
    const ang = Math.atan2(y - cy, x - cx);
    const gx = (x - cx) / rx;
    const gy = (y - cy) / ry;
    const lob = 1 + 0.07 * Math.cos(ang * 5 + seed) + 0.03 * Math.cos(ang * 9 + seed * 2);
    return gx * gx + gy * gy <= lob * lob;
  }, "leaf", (x, y) => {
    const gx = (x - cx) / rx;
    const gy = (y - cy) / ry;
    return 0.04 + 0.3 * sphere(clamp(gx, -1, 1), clamp(gy, -1, 1) * 0.9) - 0.12 * sstep(0.2, 1.0, gy);
  });
  const gap = (tile === 32 ? 6.2 : 5.6) * sc;
  const ys = arange(-ry * 0.86, ry * 0.92, gap * 0.8);
  const pts: [number, number][] = [];
  for (let j = 0; j < ys.length; j++) {
    const yy = at(ys, j);
    const off = (j % 2) * gap * 0.5;
    for (const xx of arange(-rx - off, rx + 0.01, gap)) {
      const x = xx + (rs.random() - 0.5) * 1.4;
      const y = yy + (rs.random() - 0.5) * 1.2;
      if ((x / (rx * 0.86)) ** 2 + (y / (ry * 0.88)) ** 2 > 1.0) continue;
      pts.push([x, y]);
    }
  }
  pts.sort((a, b) => a[1] - b[1]);
  const leaf = LEAF[tile];
  for (const [x, y] of pts) {
    stampAt(c, cx + x, cy + y, at(leaf, rs.integers(leaf.length)), "leaf", rs.random() < 0.5, lightShift(x, y, rx, ry));
  }
  const tufts = TUFT[tile];
  for (const th of linspace(Math.PI * 1.06, Math.PI * 1.94, 9)) {
    const yy = ry * Math.sin(th);
    const xx = rx * Math.cos(th);
    const t = at(tufts, rs.integers(tufts.length));
    stamp(c, roundEven((cx + xx) * k - at(t, 0).length / 2), roundEven((cy + yy) * k) - t.length + 1, t, "leaf", rs.random() < 0.5, lightShift(xx, yy, rx, ry));
  }
  return { sprite: canvasSprite(c), k, shadow: [["e", 11 * sc, -3.5 * sc, 16.5 * sc, 8 * sc]] };
}
