import { at, roundEven, sphere } from "../blocks.ts";
import { canvasSprite, ellipse, newCanvas, place, rect, type Canvas, type Made, type Tile } from "../sprite.ts";
import { FACE, FACE_LEG, HAT, KNIGHT } from "../stamps-unit.ts";

const CX = 11;
const FY = 29;
export type Team = "blue" | "red";

export function knight(tile: Tile, team: Team = "blue"): Made {
  const k = (tile / 32) * 1.4;
  const grid = KNIGHT[tile];
  let y = -1;
  for (let i = 0; i < grid.length; i++) y = at(grid, i).replaceAll(".", "") !== "" ? i : y;
  const footy = (y < 0 ? 0 : y + 1);
  const footx = tile === 48 ? 27 : 19;
  const c = newCanvas(at(grid, 0).length / k, (footy + 1) / k, footx / k, footy / k, k);
  const leg: Record<string, readonly [string, number]> = {
    x: ["gold", 0], y: ["gold", 1], Y: ["gold", 2], Z: ["gold", 3],
    a: ["plume", 0], b: ["plume", 1], c: ["plume", 2], d: ["plume", 3],
    l: ["leather", 0], L: ["leather", 1], m: ["leather", 2], M: ["leather", 3],
  };
  for (let i = 0; i < 5; i++) leg[at(["A", "B", "C", "D", "E"], i)] = [`team_${team}`, i] as const;
  place(c, 0, 0, grid.slice(0, footy + 1), "steel8", leg);
  return { sprite: canvasSprite(c), k, shadow: [["e", 0.6, -0.4, 8.6, 2.6]] };
}
function body(c: Canvas, shirt: string): void {
  for (const sd of [-1, 1]) rect(c, CX + sd * 2 - 1.3, FY - 6, CX + sd * 2 + 1.3, FY, "pants", (_x, _y, nx, ny) => ny > 0.75 ? 0.15 : 0.65 - 0.4 * nx);
  ellipse(c, CX, FY - 10, 4.8, 4.8, shirt, (_x, _y, nx, ny) => 0.15 + 0.85 * sphere(nx, ny));
  for (const sd of [-1, 1]) ellipse(c, CX + sd * 4.8, FY - 9.5, 1.5, 3, shirt, (_x, _y, nx, ny) => 0.1 + 0.8 * sphere(nx, ny));
  ellipse(c, CX, FY - 16, 3.6, 3.6, "skin", (_x, _y, nx, ny) => 0.25 + 0.75 * sphere(nx, ny));
  for (const sd of [-1, 1]) rect(c, CX + sd * 1.4 - 0.5, FY - 16, CX + sd * 1.4 + 0.5, FY - 15, "hair", 0.05);
  if (shirt === "shirt_green") {
    ellipse(c, CX, FY - 18, 3.9, 2.6, "hair", (_x, _y, nx, ny) => 0.2 + 0.8 * sphere(nx, ny));
  }
  if (shirt === "shirt_red") {
    ellipse(c, CX, FY - 18.2, 7.2, 2.6, "straw", (_x, _y, nx, ny) => 0.25 + 0.7 * sphere(nx, ny * 0.6));
    ellipse(c, CX, FY - 20, 4.0, 2.8, "straw", (_x, _y, nx, ny) => 0.35 + 0.65 * sphere(nx, ny));
  }
}
function face(c: Canvas, tile: Tile): void {
  const grid = FACE[tile];
  place(c, roundEven(CX * c.k - at(grid, 0).length / 2), roundEven((FY - 15.4) * c.k - grid.length / 2), grid, null, FACE_LEG, false, 0, "skin");
}
export function boy(tile: Tile): Made {
  const k = (tile / 32) * 1.45;
  const c = newCanvas(22, 32, CX, FY, k);
  body(c, "shirt_green");
  face(c, tile);
  return { sprite: canvasSprite(c), k, shadow: [["e", 1.5, -0.3, 6.5, 2.4]] };
}
export function farmer(tile: Tile): Made {
  const k = (tile / 32) * 1.45;
  const c = newCanvas(22, 32, CX, FY, k);
  body(c, "shirt_red");
  face(c, tile);
  for (let i = 0; i < c.mat.length; i++) {
    if (c.mat[i] === "straw") {
      c.mat[i] = null;
    }
  }
  const hat = HAT[tile];
  place(c, roundEven(CX * c.k - at(hat, 0).length / 2), roundEven((FY - 15.6) * c.k) - hat.length, hat, "straw", { b: ["leather", 1] });
  return { sprite: canvasSprite(c), k, shadow: [["e", 1.5, -0.3, 6.5, 2.4]] };
}
