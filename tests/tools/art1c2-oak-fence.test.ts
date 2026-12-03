import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { linspace } from "../../tools/art-bake/blocks.ts";
import { oak } from "../../tools/art-bake/recipes/oak.ts";
import { area, colourise, newCanvas, type Made } from "../../tools/art-bake/sprite.ts";
import { BUSH, LEAF, TUFT } from "../../tools/art-bake/stamps.ts";

// From the kit's ref/ref-art1c2.py: the frozen B r6b Python (b-r5/style_b5.py tree5, recipes.py fence).
const PINS = [
  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367" },
  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c" },
  { name: "fence", tile: 32, w: 128, h: 18, foot: [2, 15], sha: "7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41" },
  { name: "fence", tile: 48, w: 192, h: 27, foot: [3, 23], sha: "91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb" },
] as const;
const sha = (made: Made): string => createHash("sha256").update(colourise(made.sprite)).digest("hex");

test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4", "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be"]);
  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["923ebb86b1c6c8fd64b4442089e61de35d4bf1c52da874a2191dc3afc9f94345", "710084a4c4bdac2c5f670ccd8db18965d1ef01f91865a500fc624c8919356371"]);
});

test("ART1c2 stamps and crown: all the B r3 leaf, tuft and bush grids byte for byte, numpy's linspace, and the area fill by base-px centre", () => {
  const grids = { LEAF: { 32: LEAF[32], 48: LEAF[48] }, TUFT: { 32: TUFT[32], 48: TUFT[48] }, BUSH: { 32: BUSH[32], 48: BUSH[48] } };
  assert.equal(createHash("sha256").update(JSON.stringify(grids)).digest("hex"), "9489190d0e8319053ea1e2c44e67cda1edb543e0e9246ed1ee62933b9244ead5");
  assert.deepEqual([LEAF[32].length, LEAF[48].length, TUFT[32].length, TUFT[48].length], [4, 4, 3, 3]);
  assert.deepEqual(linspace(-1.3, 2.9, 7), [-1.3, -0.6, 0.10000000000000009, 0.8, 1.5000000000000002, 2.2, 2.9]);
  const c = newCanvas(4, 2, 0, 0, 2);
  area(c, (x, y) => x < 1 && y < 0.5, "leaf", (x) => x);
  assert.deepEqual([c.w, c.h, c.mat.filter((m) => m !== null).length, c.mat.slice(0, 3), c.mat[8]], [8, 4, 2, ["leaf", "leaf", null], null]);
});

test("ART1c2 contact shadows and scale: the oak's and fence's shapes in base px from the foot (x right, y down) and their k, as the Python returns them", () => {
  assert.deepEqual(["oak", "fence"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.08, 1.62], [1, 1.5]]);
  assert.deepEqual([bakeOne("oak", 48).shadow, oak(32, 417, 0.92).shadow], [[["e", 11, -3.5, 16.5, 8]], [["e", 10.120000000000001, -3.22, 15.180000000000001, 7.36]]]);
  assert.deepEqual(bakeOne("fence", 48).shadow, [["p", [[0, 0], [124, 0], [128, 3], [4, 3]]]]);
});
