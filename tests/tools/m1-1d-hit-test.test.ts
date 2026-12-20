import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { cellAt, resolveHit, type SpriteBox } from "../../tools/maker/hit-test.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const grid = { left: 0, top: 75, width: 288, height: 432, cols: 6, rows: 9 };

test("M1-1d cellAt: client point to grid cell at scale 1, zoomed and panned, off-map is null", () => {
  assert.deepEqual(cellAt(10, 80, grid), { c: 0, r: 0 });
  assert.deepEqual(cellAt(287, 506, grid), { c: 5, r: 8 });
  assert.equal(cellAt(288, 80, grid), null);
  assert.equal(cellAt(10, 74, grid), null);
  const zoom = { left: -100, top: -50, width: 576, height: 864, cols: 6, rows: 9 };
  assert.deepEqual(cellAt(0, 0, zoom), { c: 1, r: 0 });
  assert.deepEqual(cellAt(190, 150, zoom), { c: 3, r: 2 });
  assert.equal(cellAt(-101, 0, zoom), null);
});

test("M1-1d resolveHit: unit on the cell wins, then the topmost tall picture under the point (unit before object), then object footprint, then tile", () => {
  const tree: SpriteBox = { kind: "object", cell: { c: 4, r: 3 }, left: 190, top: 100, right: 240, bottom: 260 };
  const tree2: SpriteBox = { kind: "object", cell: { c: 5, r: 3 }, left: 200, top: 110, right: 250, bottom: 260 };
  const knight: SpriteBox = { kind: "unit", cell: { c: 2, r: 2 }, left: 100, top: 120, right: 140, bottom: 200 };
  assert.deepEqual(resolveHit({ c: 4, r: 2 }, 210, 130, [], [], [tree]), { kind: "object", cell: { c: 4, r: 3 } });
  assert.deepEqual(resolveHit({ c: 4, r: 2 }, 210, 130, [], [], [tree, tree2]), { kind: "object", cell: { c: 5, r: 3 } });
  assert.deepEqual(resolveHit({ c: 2, r: 1 }, 120, 130, [], [], [{ ...knight, kind: "object", cell: { c: 2, r: 3 } }, knight]), { kind: "unit", cell: { c: 2, r: 2 } });
  assert.deepEqual(resolveHit({ c: 4, r: 3 }, 210, 250, [{ c: 4, r: 3 }], [[{ c: 4, r: 3 }]], [tree]), { kind: "unit", cell: { c: 4, r: 3 } });
  assert.deepEqual(resolveHit({ c: 3, r: 6 }, 160, 380, [], [[{ c: 3, r: 6 }, { c: 4, r: 6 }]], []), { kind: "object", cell: { c: 3, r: 6 } });
  assert.deepEqual(resolveHit({ c: 0, r: 0 }, 10, 80, [], [], [tree]), { kind: "tile", cell: { c: 0, r: 0 } });
});

test("M1-1d wiring: the Maker click and long-press paths re-aim cell taps through stageTapCell, only with no tool open", () => {
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8"), stage = readFileSync(join(root, "tools/maker/stage.ts"), "utf8");
  assert.equal(home.split("aimTap(act, ev)").length - 1, 2);
  assert.equal(home.includes("grid.getBoundingClientRect()"), true);
  assert.equal(stage.includes("!stageIdle()"), true);
  assert.equal(/\u22ef|\u25b6/.test(readFileSync(join(root, "tools/maker/hit-test.ts"), "utf8")), false);
});
