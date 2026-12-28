import assert from "node:assert/strict";
import { test } from "node:test";
import { isUnsafeRef, readRecipeDoc, recipePathOf, resolveRecipeTile } from "../../src/project/read/index.ts";
import { TILE_SIZE_DEFAULT } from "../../src/project/read/placed.ts";

const VALID = {
  kind: "art-recipe",
  formatVersion: 1,
  id: "moss-crate",
  version: 1,
  name: "Moss Crate",
  size: { w: 19, h: 27 },
  params: { moss: { type: "int", default: 1, min: 0, max: 3 } },
  shadow: [["e", 0, 1, 7, 3]],
  ops: [
    { op: "base", id: "crate" },
    { op: "rect", x: 1, y: 1, w: 4, h: 4, mat: "leaf", shade: { kind: "flat", step: 2 }, when: { param: "moss", gte: 1 } },
  ],
};

test("RE1c1 readRecipeDoc: accepts valid v1, enforces filename match and formatVersion needsMigration", () => {
  const ok = readRecipeDoc(VALID, "moss-crate", 1);
  assert.equal(ok.ok, true);
  assert.equal(ok.ok && ok.ref === "moss-crate@1", true);
  const mis = readRecipeDoc(VALID, "other", 1);
  assert.equal(mis.ok, false);
  assert.equal(!mis.ok && mis.code === "recipeInvalid", true);
  const v2 = readRecipeDoc({ ...VALID, formatVersion: 3 });
  assert.equal(v2.ok, false);
  assert.equal(readRecipeDoc({ ...VALID, formatVersion: 2 }).ok, true);
  if (!v2.ok) {
    assert.equal(v2.code, "recipeInvalid");
    assert.equal(v2.needsMigration, true);
  }
});

test("RE1c1 readRecipeDoc: rejects unknown keys, undeclared when.param, and over-budget docs", () => {
  const extra = readRecipeDoc({ ...VALID, bonus: true });
  assert.equal(extra.ok === false && extra.code === "recipeInvalid", true);
  const badWhen = readRecipeDoc({ ...VALID, ops: [{ op: "put", points: [[0, 0]], mat: "leaf", when: { param: "nope", eq: true } }] });
  assert.equal(badWhen.ok === false && badWhen.code === "recipeInvalid", true);
  const bigDim = readRecipeDoc({ ...VALID, size: { w: 257, h: 16 } });
  assert.equal(bigDim.ok === false && bigDim.code === "recipeOverBudget", true);
  const bigFile = readRecipeDoc({ ...VALID, ops: [{ op: "put", points: Array.from({ length: 12000 }, (_, i) => [i, 0]), mat: "leaf", step: 1 }] });
  assert.equal(bigFile.ok === false && bigFile.code === "recipeOverBudget", true);
});

test("RE1c1 ref trust & default tile: recipePathOf rejects traversal/separators; resolveRecipeTile uses map.tile, then settings.tileSize, then TILE_SIZE_DEFAULT 16", () => {
  assert.equal(recipePathOf("moss-crate@1"), "recipes/moss-crate@1.json");
  for (const bad of ["../x@1", "a/b@1", "a\\b@1", "/etc/passwd@1", "C:crate@1", "~/crate@1"]) {
    assert.equal(isUnsafeRef(bad), true, bad);
    assert.equal(recipePathOf(bad), null, bad);
  }
  assert.equal(recipePathOf("bad@0"), null);
  assert.equal(resolveRecipeTile({ tile: { w: 24, h: 24 } }, { tileSize: 16 }), 24);
  assert.equal(resolveRecipeTile({ tile: { w: 16, h: 12 } }, { tileSize: 32 }), 12);
  assert.equal(resolveRecipeTile({}, { tileSize: 48 }), 48);
  assert.equal(resolveRecipeTile({}, {}), TILE_SIZE_DEFAULT);
  assert.equal(TILE_SIZE_DEFAULT, 16);
  for (const name of ["constructor", "__proto__", "toString", "valueOf", "hasOwnProperty"]) {
    for (const op of [{ op: name }, { op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "leaf", shade: { kind: name } }]) {
      const r = readRecipeDoc({ ...VALID, ops: [...VALID.ops, op] });
      assert.equal(!r.ok && r.code === "recipeInvalid", true, name);
    }
  }
});
