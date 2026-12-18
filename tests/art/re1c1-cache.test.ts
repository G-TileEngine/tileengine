import assert from "node:assert/strict";
import { test } from "node:test";
import { bakeRecipe, createRecipeCache, validateArtRecipe } from "../../src/art/index.ts";

const SAMPLE = {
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
    { op: "put", points: [[3, 3]], mat: "leaf", step: 2, when: { param: "moss", gte: 1 } },
  ],
};

test("RE1c1 cache read-only: mutating a returned bake on miss or hit never alters cached hits", () => {
  const cache = createRecipeCache();
  const first = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 99 }, 0, 32);
  assert.equal(first.ok, true);
  if (!first.ok) return;
  const origRgba = Uint8Array.from(first.baked.rgba);
  const origFoot = [...first.baked.foot];
  const origShadow = structuredClone(first.baked.shadow);
  const origWarn = structuredClone(first.baked.warnings);
  (first.baked.rgba as Uint8Array)[0] = (first.baked.rgba[0] ?? 0) ^ 0xff;
  (first.baked.foot as unknown as number[])[0] = 999;
  (first.baked.shadow as unknown[]).push(["e", 9, 9, 9, 9]);
  (first.baked.warnings as unknown[]).push({ code: "recipeParamInvalid", param: "fake", reason: "mutated" });
  const second = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 99 }, 0, 32);
  assert.equal(second.ok, true);
  if (!second.ok) return;
  assert.deepEqual(second.baked.rgba, origRgba);
  assert.deepEqual(second.baked.foot, origFoot);
  assert.deepEqual(second.baked.shadow, origShadow);
  assert.deepEqual(second.baked.warnings, origWarn);
  (second.baked.rgba as Uint8Array)[1] = (second.baked.rgba[1] ?? 0) ^ 0xff;
  const third = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 99 }, 0, 32);
  assert.equal(third.ok, true);
  if (!third.ok) return;
  assert.deepEqual(third.baked.rgba, origRgba);
  assert.equal(cache.stats().hits, 2);
});
test("RE1c1 caller tile: the cache keys on the caller's tile, so the same recipe at tile 48 is a separate bake from tile 32", () => {
  const cache = createRecipeCache();
  const t32 = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 1 }, undefined, 32);
  const t48 = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 1 }, undefined, 48);
  const again = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 1 }, undefined, 32);
  assert.equal(t32.ok && t48.ok && again.ok, true);
  if (!t32.ok || !t48.ok || !again.ok) return;
  assert.notDeepEqual(t48.baked.rgba, t32.baked.rgba);
  assert.deepEqual(again.baked.rgba, t32.baked.rgba);
  assert.deepEqual([cache.stats().misses, cache.stats().hits], [2, 1]);
});

test("RE1c1 strict validateArtRecipe: rejects unknown keys and undeclared when.param with recipeInvalid", () => {
  assert.equal(validateArtRecipe(SAMPLE).ok, true);
  const badDocs = [
    { ...SAMPLE, extra: 1 },
    { ...SAMPLE, size: { w: 19, h: 27, d: 1 } },
    { ...SAMPLE, params: { moss: { type: "bool", default: true, min: 0 } } },
    { ...SAMPLE, ops: [{ op: "base", id: "crate", extra: true }] },
    { ...SAMPLE, ops: [{ op: "put", points: [[1, 1]], mat: "leaf", step: 1, when: { param: "ghost", eq: 1 } }] },
    { ...SAMPLE, ops: [{ op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "leaf", shade: { kind: "flat", step: 1, extra: 1 } }] },
  ];
  for (const doc of badDocs) {
    const res = validateArtRecipe(doc);
    assert.equal(res.ok, false);
    assert.equal(!res.ok && res.code === "recipeInvalid", true);
  }
  const cache = createRecipeCache();
  for (const name of ["constructor", "__proto__", "toString", "valueOf", "hasOwnProperty"]) {
    for (const op of [{ op: name }, { op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "leaf", shade: { kind: name } }]) {
      const doc = { ...SAMPLE, ops: [...SAMPLE.ops, op] };
      assert.deepEqual([validateArtRecipe(doc), bakeRecipe(doc, undefined, 0, 32), cache.getOrBake("p", doc, undefined, 0, 32)].map((r) => (r.ok ? "ok" : r.code)), ["recipeInvalid", "recipeInvalid", "recipeInvalid"], name);
    }
  }
  for (const t of [undefined, 0, -1, 1.5, Number.NaN, "32"]) {
    assert.deepEqual([bakeRecipe(SAMPLE, undefined, 0, t as number), cache.getOrBake("moss-crate@1", SAMPLE, undefined, 0, t as number)].map((r) => (r.ok ? "ok" : r.code)), ["invalidValue", "invalidValue"], String(t));
  }
  assert.deepEqual([cache.stats().entries, cache.stats().misses, bakeRecipe(SAMPLE, undefined, 0, 16).ok, cache.getOrBake("moss-crate@1", SAMPLE, undefined, 0, 48).ok], [0, 0, true, true]);
});
