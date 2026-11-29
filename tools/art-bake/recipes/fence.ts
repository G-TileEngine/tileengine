import { vnoise } from "../blocks.ts";
import { canvasSprite, ellipse, newCanvas, rect, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.0;
export function fence(tile: Tile, n = 4): Made {
  const k = (tile / 32) * SCALE;
  const len = n * 32 - 4;
  const c = newCanvas(len + 4, 18, 2, 15, k);
  const grain = (x: number, y: number): number => 0.07 * (vnoise(x * 0.5, y * 3, 1, 9) - 0.5);
  for (const y0 of [4.5, 9.0]) {
    rect(c, 2, y0, len + 2, y0 + 2.4, "fence", (x, y, _nx, ny) => 0.78 - 0.4 * ny + grain(x, y));
  }
  const posts = Math.floor(len / 18);
  for (let i = 0; i < posts + 1; i++) {
    const x = 3 + i * Math.min(18, (len - 4) / Math.max(1, posts));
    rect(c, x - 1.8, 3, x + 1.8, 16, "fence", (px, py, nx, ny) => 0.8 - 0.55 * nx + grain(px, py) - (ny > 0.9 ? 0.2 : 0));
    ellipse(c, x, 3, 1.8, 1.2, "fence", 0.92);
  }
  return { sprite: canvasSprite(c), k, shadow: [["p", [[0, 0], [len, 0], [len + 4, 3], [4, 3]]]] };
}
