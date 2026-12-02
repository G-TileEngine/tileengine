import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { chimneyGrid, house } from "../../tools/art-bake/recipes/house-top.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";
import { EAVE_KICK, FINIAL } from "../../tools/art-bake/stamps-top.ts";

// From the kit's ref/ref-art1d2.py: the frozen B r6b house (recipes.py house, b-r3 house3, b-r3b house3b, b-r6b house6).
const PINS = [
  { name: "house-red", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
  { name: "house-red", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "9a3a094bcc0f209eadd603f7885e4f04775b99261ccec21265080b69d564d802" },
  { name: "house-slate", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "7c6270606547211c09ebc1e96bb8e175acebcdb327171847f50c871b35a00572" },
  { name: "house-slate", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "345030dee639320581a6ff14e46919b4273565996aeabf3f74912379136b101b" },
  { name: "house-wood", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "9b6f8c9bba930ac44c7dfa536e84406ee2728f50122b7d8fdc01320a162ddd3f" },
  { name: "house-wood", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "030579657d1ec2ebc258c4248751ba56778208878503d56f1f54ac120b9b3dd0" },
] as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d2 port check: the red, slate and wood houses bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the fence in RECIPES, and another seed changes them", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256, k, shadow } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.tile / 32], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
  }
  const seed9 = [["roof_red", 32], ["roof_red", 48], ["roof_slate", 32], ["roof_slate", 48], ["roof_wood", 32], ["roof_wood", 48]] as const;
  assert.deepEqual(seed9.map(([roof, tile]) => sha(colourise(house(tile, roof, 9).sprite))), [
    "24a1c6ca1d525145cf9026eeda2dcdcc80bbe324905401d3ff95c68eabc457a3",
    "aca62fa6e405d139fd9f3c7bd13436439b5fab7d0437a3765b33a82c236ca926",
    "9643e898d0b1158556910046e29780e0e27d4549f4111eb9cc95029ad6a8331c",
    "91e66915b078bc7fb388a9a400612a792aa9fda1bf1f0d4ec3b77b99ae5ddcdd",
    "4904dfee37de0c1931084d1494a53ea01d8aec8b7067cab4eb9b2df19d035f15",
    "b21da22d41461de7f57a280f564b5a7884cab1b35e9e0f56a4e53991e77c3836",
  ]);
});

test("ART1d2 stamps and chimney: the finial and eave-kick grids and the chimney's step grid at both sizes are byte for byte the Python's", () => {
  assert.equal(sha(JSON.stringify({ FINIAL: { 32: FINIAL[32], 48: FINIAL[48] }, EAVE_KICK: { 32: EAVE_KICK[32], 48: EAVE_KICK[48] } })), "eee1c0bb29c79090537dc837efbf55d32ed3f9106a2b23e30d06ef2ee92c977c");
  assert.equal(sha(JSON.stringify({ 32: chimneyGrid(32), 48: chimneyGrid(48) })), "44f2d9ec042a43f6e163f72d568c46711bd90081a662f6c80773f4f1737c6377");
});
