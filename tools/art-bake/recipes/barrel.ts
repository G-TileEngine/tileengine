import { clamp, roundEven } from "../blocks.ts";
import { gridSprite, newGrid, put, type Grid, type Made, type Tile } from "../sprite.ts";

const SCALE = 1.3;
const SIZES = {
  32: { w: 15, h: 20, rxt: 6.1, ryt: 3.1, ryb: 2.4, hoopw: 1, hoops: [0.16, 0.78] },
  48: { w: 21, h: 29, rxt: 8.6, ryt: 4.4, ryb: 3.4, hoopw: 2, hoops: [0.14, 0.5, 0.82] },
};

function lidStep(tile: Tile, px: number, py: number, et: number, cx: number, yt: number, rxt: number, ryt: number): number {
  if (Math.sqrt(et) > (tile === 48 ? 0.66 : 0.6)) return py > yt && px < cx + rxt * 0.5 ? 5 : px < cx + rxt * 0.45 ? 4 : 3;
  const st = py - yt < -ryt * 0.28 || px - cx < -rxt * 0.4 ? 2 : 3;
  const plank = tile === 48 && Math.abs(px - cx) % 4.0 < 0.9 && Math.abs(px - cx) > 0.5;
  return plank ? st - 1 : st;
}

export function barrelGrid(tile: Tile): Grid {
  const d = SIZES[tile];
  const bulge = d.w / 2 - 1 - d.rxt;
  const cx = d.w / 2;
  const yt = d.ryt + 0.1;
  const yb = d.h - d.ryb - 0.1;
  const seams = [-60, -30, 0, 30, 60].map((deg) => Math.sin(deg * (Math.PI / 180)));
  const hoops = d.hoops.map((t) => yt + (yb - yt) * t);
  const g = newGrid(d.w, d.h, null);
  for (let y = 0; y < d.h; y++) {
    for (let x = 0; x < d.w; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const et = ((px - cx) / d.rxt) ** 2 + ((py - yt) / d.ryt) ** 2;
      if (et <= 1.0) {
        put(g, x, y, "barrel", lidStep(tile, px, py, et, cx, yt, d.rxt, d.ryt));
        continue;
      }
      const ww = d.rxt + bulge * Math.sin(Math.PI * clamp((py - yt) / (yb - yt), 0, 1));
      const ryh = (d.ryt * ww) / d.rxt;
      const bx = (px - cx) / ww;
      const inBody = (py > yt && py <= yb && Math.abs(bx) <= 1.0) || (py > yb && bx * bx + ((py - yb) / d.ryb) ** 2 <= 1.0);
      let onHoop: boolean | null = null;
      for (const hy of hoops) {
        const nn = clamp((px - cx) / (ww + 0.6), -1, 1);
        const yc = hy + ryh * Math.sqrt(1 - nn * nn);
        const hit = yc - d.hoopw / 2 <= py && py < yc + d.hoopw / 2 && Math.abs(px - cx) <= ww + 0.6;
        onHoop = hit ? py - (yc - d.hoopw / 2) < 1.0 : onHoop;
      }
      if (!inBody && onHoop === null) continue;
      const nx = clamp(bx, -1, 1);
      const s = 0.5 + 0.5 * (-0.6 * nx + 0.8 * Math.sqrt(1 - nx * nx));
      if (onHoop !== null) {
        put(g, x, y, "steel8", clamp(roundEven(0.4 + s * 3.2), 1, 4) + (onHoop ? 1 : 0));
        continue;
      }
      const ytop = yt + d.ryt * Math.sqrt(Math.max(0, 1 - ((px - cx) / d.rxt) ** 2));
      const seam = Math.min(...seams.map((m) => Math.abs(nx - m))) < 0.55 / ww;
      const base = py > yb + d.ryb * Math.sqrt(Math.max(0, 1 - nx * nx)) - 1.6;
      const st = clamp(roundEven(s * 4.6 - 0.4), 1, 5) - (seam ? 1 : 0) - (py - ytop < 1.0 ? 1 : 0) - (base ? 1 : 0);
      put(g, x, y, "barrel", st);
    }
  }
  return g;
}

export function barrel6(tile: Tile): Made {
  const g = barrelGrid(tile);
  const k = (tile / 32) * SCALE;
  const w = SIZES[tile].w / k / 2;
  return { sprite: gridSprite(g), k, shadow: [["e", 1.4, -0.5, w + 1.2, 2.2], ["p", [[w - 0.8, 0.2], [w + 2.0, -0.6], [w + 1.6, -5.0], [w - 1.2, -6.0]]]] };
}
