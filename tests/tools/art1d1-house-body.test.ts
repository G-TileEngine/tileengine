import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { houseBody } from "../../tools/art-bake/recipes/house.ts";
import { colourise, newCanvas, place, type Legend, type Tile } from "../../tools/art-bake/sprite.ts";
import { BOX, BOX_LEG, RIDGE, SHINGLE, SILL } from "../../tools/art-bake/stamps-house.ts";

// From the kit's ref/ref-art1d1.py: the frozen B r3 house over the chimney-free base house (recipes.py, b-r3/style_b3.py house3).
const PINS = [
  { name: "house-red", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "9db54476b7062124de944b32c25db31ab40e6fe2eef12a62d62cf7874f3e8b3b" },
  { name: "house-red", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "a14ea2d5306dee8b7f2ae6c2319605694b107d224550110d1419e8b3fb83f5e9" },
  { name: "house-slate", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "41e8863455645577e228ec691bdf966bce45381fc59cf0ff29891c797e2767e9" },
  { name: "house-slate", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "fec1b3b92340ff8f3938b7a428ae4a7bec21f530dd6faaa414a2859965b4d7ef" },
  { name: "house-wood", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "8eda287d823e6315d2704f6e877ee102cc263f012775c4798cc5fc1cb017554a" },
  { name: "house-wood", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "7a8de6047a947dd920372d3c74f64f45db4e09c635b88490090d85b0cad51827" },
] as const;
const ROOFS = { "house-red": ["roof_red", 1], "house-slate": ["roof_slate", 2], "house-wood": ["roof_wood", 3] } as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d1 port check: the red, slate and wood house bodies match the Python pixel for pixel at 32 and 48 px, and another seed changes the shingles and flowers", () => {
  for (const pin of PINS) {
    const [roof, seed] = ROOFS[pin.name];
    const { sprite, k, shadow } = houseBody(pin.tile, roof, seed);
    assert.equal(sha(colourise(sprite)), pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.tile / 32], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
  }
  const seed9: readonly (readonly [(typeof ROOFS)[keyof typeof ROOFS][0], Tile])[] = [["roof_red", 32], ["roof_red", 48], ["roof_slate", 32], ["roof_slate", 48], ["roof_wood", 32], ["roof_wood", 48]];
  assert.deepEqual(seed9.map(([roof, tile]) => sha(colourise(houseBody(tile, roof, 9).sprite))), [
    "77958a690ca91923fa69435041771afae179aa12a8472f959d24ed86f54c4a1f",
    "8b13300c99a2934767935ca2298a59a0475d30cf820175fc475c2f4e780cbbc6",
    "80f7e163912d829c0a08c55bcaa56ad3dd36b3aaf619bff06a2377721bc92c06",
    "008a1b77d98d22310e417e796943ce1f63c8e6b417ce607d0be855fcc5918b30",
    "8647301fcf44d093add6a3215a2b13bf7bd18955031f15723d9923b68f888506",
    "d25d74a49ccb8ebf956a0e9eac7e19be366111c32c780b682c3f26eccd8d47d8",
  ]);
});

test("ART1d1 stamps: every shingle, ridge, sill and window-box grid is byte for byte the Python's, and place() draws a legend, flips, shifts and refuses a letter with no legend entry (law 12)", () => {
  const pair = (p: Readonly<Record<32 | 48, readonly string[]>>): unknown => ({ 32: p[32], 48: p[48] });
  const shingle = { "32-tile": SHINGLE[32].tile, "32-slate": SHINGLE[32].slate, "48-tile": SHINGLE[48].tile, "48-slate": SHINGLE[48].slate };
  assert.equal(sha(JSON.stringify({ SHINGLE: shingle, RIDGE: pair(RIDGE), SILL: pair(SILL), BOX: pair(BOX), BOX_LEG })), "a13510a8f8d8395fde135d62ea227f79c69a0ce85d9effdc4b995113fa36f9e3");
  const c = newCanvas(4, 2, 0, 0, 1);
  const legend: Legend = { a: ["leaf", 2] };
  place(c, 0, 0, ["a1", "1."], "leaf", legend, true, 1);
  assert.deepEqual([c.mat.slice(0, 2), c.step.slice(0, 2), c.mat[4], c.step[5]], [["leaf", "leaf"], [2, 3], null, 2]);
  assert.throws(() => place(c, 0, 0, ["z"], "leaf", legend), /not in the legend/);
  assert.throws(() => place(c, 0, 0, ["1"], null, null), /no material/);
});
