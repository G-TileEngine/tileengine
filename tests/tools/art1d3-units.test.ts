import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { knight } from "../../tools/art-bake/recipes/units.ts";
import { colourise, newCanvas, place } from "../../tools/art-bake/sprite.ts";
import { FACE, FACE_LEG, HAT, KNIGHT } from "../../tools/art-bake/stamps-unit.ts";

// From the kit's ref/ref-art1d3.py: the frozen B r6b chain (b-r5 knight5 pose D, b-r3 unit3 with the r3 face and straw hat over recipes.py unit).
const PINS = [
  { name: "knight", tile: 32, w: 38, h: 42, foot: [19, 41], k: 1.4, sha: "95668bd6c1a8a8669e195825f678d13792be7f761d3b9486e38cfab6517424d2" },
  { name: "knight", tile: 48, w: 54, h: 62, foot: [27, 61], k: 2.0999999999999996, sha: "f16db1267bfadac1a41c7fe2395e5747951776baa519cc86a8660847323db1f9" },
  { name: "boy", tile: 32, w: 32, h: 46, foot: [16, 42], k: 1.45, sha: "2eaa26fa4af5a7e97be7b049a924289933d2532f3dd91055c0ae28e4558855fc" },
  { name: "boy", tile: 48, w: 48, h: 70, foot: [24, 63], k: 2.175, sha: "99f4608180f0418f9e9b7dc2e0e9622f5e6fd4ded3d915e6d6d712aa3bf72ce4" },
  { name: "farmer", tile: 32, w: 32, h: 46, foot: [16, 42], k: 1.45, sha: "195407769ed073c3b10eefd1ad6e93b11ca29e85a9e2ce9bbc05e73c38733cc4" },
  { name: "farmer", tile: 48, w: 48, h: 70, foot: [24, 63], k: 2.175, sha: "ae64592df2147cdf179970a9b31b5a29c63974ffce97b5192c7a5b4ac0e05226" },
] as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d3 port check: the knight, boy and farmer bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the houses in RECIPES and the red-team knight", () => {
  assert.deepEqual(Object.keys(RECIPES).slice(7), ["house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256, k, shadow } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.k], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [pin.name === "knight" ? ["e", 0.6, -0.4, 8.6, 2.6] : ["e", 1.5, -0.3, 6.5, 2.4]]);
  }
  assert.deepEqual(([32, 48] as const).map((tile) => sha(colourise(knight(tile, "red").sprite))), ["f23cd9df46983e52c4f5ae7ba11f6695709371853fa2c862322f7bf77a7e5dda", "6f4702b0eb1644ba8ea195663b5980ac26eb7c8aba1830cc80e310cbcdbb30aa"]);
});

test("ART1d3 stamps and keep: the knight, face and hat grids are byte for byte the Python's, and place() with keep draws only over that material", () => {
  assert.equal(sha(JSON.stringify({ KNIGHT: { 32: KNIGHT[32], 48: KNIGHT[48] }, FACE_LEG, FACE: { 32: FACE[32], 48: FACE[48] }, HAT: { 32: HAT[32], 48: HAT[48] } })), "04675596d0ca24f71fe6ea95b77549f1eb8c4ad20664eba8b1d4e14b7c21fcc6");
  const c = newCanvas(2, 1, 0, 0, 1);
  c.mat[0] = "skin";
  place(c, 0, 0, ["KK"], null, FACE_LEG, false, 0, "skin");
  assert.deepEqual([c.mat, c.step[0], c.step[1]], [["skin", null], 4, -1]);
});
