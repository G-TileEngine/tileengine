import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeRecipe, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
import { recipeArtRows } from "../../src/editor/stage/recipe-art.ts";
import { readProject } from "../../src/project/load/index.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";
import { loadFixture } from "../tools/demo-fixture.ts";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const MOSS_CRATE: ArtRecipe = {
  kind: "art-recipe", formatVersion: 1, id: "moss-crate", version: 1, name: "Moss Crate", size: { w: 19, h: 27 },
  params: { moss: { type: "int", default: 2, min: 0, max: 3 }, lush: { type: "bool", default: true }, trim: { type: "ramp", default: "leaf" } },
  ops: [
    { op: "base", id: "crate" },
    { op: "place", x: 2, y: 1, rows: ["565..", "454..", "23..."], legend: { "2": { mat: "leaf", step: 2 }, "3": { mat: "leaf", step: 3 }, "4": { mat: "leaf", step: 4 }, "5": { mat: "leaf", step: 5 }, "6": { mat: "leaf", step: 6 } }, keep: ["crate"], when: { param: "moss", gte: 1 } },
    { op: "put", points: [[3, 2], [5, 1]], mat: "leaf", step: 7, when: { param: "lush", eq: true } },
    { op: "put", points: [[2, 12], [3, 12], [15, 23]], mat: "leaf", step: 2, when: { param: "moss", lte: 3 } },
  ],
};
const demoWith = (objs: unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => {
  const files = { ...(structuredClone(loadFixture()) as Record<string, unknown>), ...extra };
  (files[MAP] as { objects: unknown[] }).objects.push(...objs);
  return files;
};
test("RE1d Law 12 baseTile constants + tile-48 zero-crop canvas & foot inside bounds (tile-32 hash unchanged)", () => {
  assert.deepEqual([RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48], [32, 48]);
  const r32 = bakeRecipe(MOSS_CRATE, undefined, undefined, 32), r48 = bakeRecipe(MOSS_CRATE, undefined, undefined, 48);
  assert.equal(r32.ok && r48.ok, true);
  if (!r32.ok || !r48.ok) return;
  assert.deepEqual([r32.baked.w, r32.baked.h, r32.baked.foot], [19, 27, [10, 26]]);
  assert.equal(createHash("sha256").update(r32.baked.rgba).digest("hex"), "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6");
  assert.deepEqual([r48.baked.w, r48.baked.h, r48.baked.foot], [27, 40, [14, 39]]);
  assert.equal(r48.baked.foot[0] >= 0 && r48.baked.foot[0] < r48.baked.w && r48.baked.foot[1] >= 0 && r48.baked.foot[1] < r48.baked.h, true);
});
test("RE1d unused prototype-named legend keys rejected by validateArtRecipe and readRecipeDoc", () => {
  for (const badKey of ["toString", "constructor", "valueOf"]) {
    const bad = { ...MOSS_CRATE, ops: [{ op: "place", x: 0, y: 0, rows: ["m"], legend: { m: { mat: "leaf", step: 4 }, [badKey]: { mat: "leaf", step: 5 } } }] };
    assert.deepEqual([validateArtRecipe(bad).ok, readRecipeDoc(bad, "moss-crate", 1).ok], [false, false]);
  }
});
test("RE1d recipe: null triggers H2 invalidValue bad recipe object, never both assetId and recipe", () => {
  const load = readProject(demoWith([{ id: "o1", assetId: "asset_07aac8f778572536", recipe: null, at: { c: 0, r: 0 } }, { id: "o2", recipe: null, at: { c: 1, r: 0 } }]));
  assert.equal(load.report.some((r) => (r.detail ?? "").includes("both assetId and recipe")), false);
  assert.equal(load.report.filter((r) => r.code === "invalidValue" && r.severity === "hard" && r.detail === "bad recipe object").length, 2);
});
test("RE1d recipeRefMissing detail carries structured {ref, objectId, mapId}", () => {
  const load = readProject(demoWith([{ id: "obj_miss", recipe: { ref: "moss-crate@1" }, at: { c: 0, r: 0 } }]));
  const row = load.report.find((r) => r.code === "recipeRefMissing");
  assert.ok(row?.detail !== undefined);
  assert.deepEqual(JSON.parse(row.detail), { ref: "moss-crate@1", objectId: "obj_miss", mapId: "map_01JDAM00000000000000000001" });
});
test("RE1d recipeArtRows: H4 recipeInvalid when used on a map, warning when unused", () => {
  const badPal = { ...MOSS_CRATE, ops: [{ op: "put", points: [[0, 0]], mat: "missing", step: 1 }] };
  const badBase = { ...MOSS_CRATE, id: "crate-bad", ops: [{ op: "base", id: "nope" }] };
  const rows = recipeArtRows(demoWith([{ id: "o1", recipe: { ref: "moss-crate@1" }, at: { c: 0, r: 0 } }], { "recipes/moss-crate@1.json": badPal, "recipes/crate-bad@1.json": badBase }));
  assert.equal(rows.some((r) => r.path === "recipes/moss-crate@1.json" && r.code === "recipeInvalid" && r.severity === "hard"), true);
  assert.equal(rows.some((r) => r.path === "recipes/crate-bad@1.json" && r.code === "recipeInvalid" && r.severity === "warning"), true);
});
test("RE1d params key __proto__ and prototype names emit recipeParamInvalid warning via Object.hasOwn", () => {
  const params = JSON.parse('{"__proto__":1,"toString":1}') as Record<string, unknown>;
  const load = readProject(demoWith([{ id: "o_proto", recipe: { ref: "moss-crate@1", params }, at: { c: 0, r: 0 } }], { "recipes/moss-crate@1.json": MOSS_CRATE }));
  const paths = load.report.filter((r) => r.code === "recipeParamInvalid" && r.severity === "warning").map((r) => r.path);
  assert.equal(paths.some((p) => p.endsWith("/params/__proto__")) && paths.some((p) => p.endsWith("/params/toString")), true);
});
