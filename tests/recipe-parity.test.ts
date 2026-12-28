import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { validateArtRecipe } from "../src/art/recipe-validate.ts";
import { bakeRecipe } from "../src/art/recipe-bake.ts";
import { PALETTE } from "../src/art/palette.ts";
import { readRecipeDoc } from "../src/project/read/recipe.ts";
import { RECIPE_V2_RAMPS } from "../src/types/art-recipe-v2-grammar.ts";
type Case = { name: string; doc: unknown; ok: boolean; code?: string; reason?: string; expectedId?: string; expectedVersion?: number };
const root = fileURLToPath(new URL("..", import.meta.url));
const CASES = JSON.parse(readFileSync(root + "tests/fixtures/recipe-parity/cases.json", "utf8")) as Case[];
test("DSK-v2 parity: readRecipeDoc and validateArtRecipe agree on every shared v1/v2 fixture", () => {
  assert.equal(CASES.length >= 60, true);
  for (const c of CASES) {
    const p = readRecipeDoc(c.doc, c.expectedId, c.expectedVersion), a = validateArtRecipe(c.doc);
    assert.equal(p.ok, c.ok, `project reader: ${c.name}`);
    assert.equal(a.ok, c.ok, `art validator: ${c.name}`);
    if (!p.ok && !a.ok) {
      assert.equal(p.code, a.code, `code parity: ${c.name}`);
      if (c.code !== undefined) {
        assert.equal(p.code, c.code, c.name);
      }
      if (c.reason !== undefined) {
        assert.equal(p.reason, c.reason, `project reason: ${c.name}`);
        assert.equal(a.reason, c.reason, `art reason: ${c.name}`);
      }
      if (c.name.startsWith("v2")) {
        assert.equal(p.reason, a.reason, `v2 reason parity: ${c.name}`);
      }
    }
  }
});
test("DSK-v2 parity: v2 documents are read, v1 stays frozen, and A2-1a bakes valid v2 documents", () => {
  const v2 = CASES.filter((c) => c.ok && c.name.startsWith("v2"));
  assert.equal(v2.length >= 12, true);
  for (const c of v2) {
    const b = bakeRecipe(c.doc, undefined, 0, 32);
    if (c.name === "v2 hidden layer valid") {
      assert.equal(!b.ok && b.code === "recipeInvalid" && b.reason === 'anchorEmpty "head"', true, c.name);
      continue;
    }
    assert.equal(b.ok, true, c.name);
  }
  const moss = CASES[0];
  assert.equal(moss === undefined ? false : bakeRecipe(moss.doc, undefined, 0, 32).ok, true);
  const lens = Object.fromEntries(Object.entries(PALETTE.ramps).map(([k, v]) => [k, v.length]));
  assert.deepEqual(RECIPE_V2_RAMPS, lens);
});
