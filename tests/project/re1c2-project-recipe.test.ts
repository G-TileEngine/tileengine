import assert from "node:assert/strict";
import { test } from "node:test";
import { prefix } from "../../src/editor/project/home.ts";
import { readProject } from "../../src/project/load/index.ts";
import { exportRecipeRows } from "../../src/project/read/index.ts";
import { gameZip, shipped } from "../../tools/export/game.ts";
import { buildGame } from "../../tools/maker/export.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { loadFixture } from "../tools/demo-fixture.ts";

const MAP = "maps/map_01JDAM00000000000000000001.json";
const PID = "project_01JDAP00000000000000000001";
const RECIPE = {
  kind: "art-recipe",
  formatVersion: 1,
  id: "moss-crate",
  version: 1,
  name: "Moss Crate",
  size: { w: 19, h: 27 },
  params: { moss: { type: "int", default: 1, min: 0, max: 3 } },
  ops: [{ op: "base", id: "crate" }],
};
const cloneDemo = (): Record<string, unknown> => structuredClone(loadFixture()) as Record<string, unknown>;
const objsOf = (files: Record<string, unknown>): Record<string, unknown>[] => (files[MAP] as { objects: Record<string, unknown>[] }).objects;

test("RE1c2 readProject: loads valid recipes/, objects[].recipe with default seed, and warns recipeParamInvalid", () => {
  const files = cloneDemo();
  files["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
  objsOf(files).push({ id: "mc-1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1", params: { moss: 9, extra: true } } });
  const load = readProject(files);
  assert.equal(load.ok, true);
  assert.ok(load.project !== null && Object.hasOwn(load.project.recipes, "moss-crate@1"));
  const warns = load.report.filter((r) => r.code === "recipeParamInvalid" && r.severity === "warning");
  assert.equal(warns.length, 2);
});

test("RE1c2 mutual exclusion & seed validation: both/neither assetId+recipe and bad seed fail with H2 invalidValue", () => {
  const both = cloneDemo();
  objsOf(both).push({ id: "b1", assetId: "asset_07aac8f778572536", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1" } });
  const rBoth = readProject(both);
  assert.equal(rBoth.ok, false);
  assert.equal(rBoth.report.some((r) => r.code === "invalidValue" && r.severity === "hard" && r.path.endsWith("#/objects/3")), true);
  const neither = cloneDemo();
  objsOf(neither).push({ id: "n1", at: { c: 1, r: 1 } });
  const rNeither = readProject(neither);
  assert.equal(rNeither.ok, false);
  assert.equal(rNeither.report.some((r) => r.code === "invalidValue" && r.severity === "hard" && r.path.endsWith("#/objects/3")), true);
  const badSeed = cloneDemo();
  badSeed["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
  objsOf(badSeed).push({ id: "s1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1", seed: 1.5 } });
  objsOf(badSeed).push({ id: "s2", at: { c: 2, r: 1 }, recipe: { ref: "moss-crate@1", seed: -1 } });
  objsOf(badSeed).push({ id: "s3", at: { c: 3, r: 1 }, recipe: { ref: "moss-crate@1", seed: 4294967296 } });
  const rSeed = readProject(badSeed);
  assert.equal(rSeed.ok, false);
  assert.equal(rSeed.report.filter((r) => r.code === "invalidValue" && r.path.endsWith("/recipe/seed")).length, 3);
  const okSeed = cloneDemo();
  okSeed["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
  objsOf(okSeed).push({ id: "s4", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1", seed: 3000000000 } });
  objsOf(okSeed).push({ id: "s5", at: { c: 2, r: 1 }, recipe: { ref: "moss-crate@1", seed: 4294967295 } });
  const rOk = readProject(okSeed);
  assert.equal(rOk.report.some((r) => r.path.endsWith("/recipe/seed")), false);
  assert.equal(rOk.ok, true);
});

test("RE1c2 ref trust & closure severity: traversal -> H4 recipeInvalid, missing -> H3 recipeRefMissing, unused bad recipe warns only", () => {
  const files = cloneDemo();
  files["recipes/unused@1.json"] = { ...RECIPE, id: "unused", extra: true };
  files["recipes/not-a-recipe.json"] = { kind: "other" };
  objsOf(files).push({ id: "t1", at: { c: 1, r: 1 }, recipe: { ref: "../escape@1" } });
  objsOf(files).push({ id: "m1", at: { c: 2, r: 1 }, recipe: { ref: "missing-crate@1" } });
  const load = readProject(files);
  assert.equal(load.ok, false);
  assert.equal(load.report.some((r) => r.code === "recipeInvalid" && r.severity === "hard" && r.path.endsWith("#/objects/3/recipe/ref")), true);
  assert.equal(load.report.some((r) => r.code === "recipeRefMissing" && r.severity === "hard" && r.path.endsWith("#/objects/4/recipe/ref")), true);
  assert.equal(load.report.some((r) => r.code === "recipeInvalid" && r.severity === "warning" && r.path === "recipes/unused@1.json"), true);
  assert.equal(load.report.some((r) => r.code === "unknownFile" && r.severity === "warning" && r.path === "recipes/not-a-recipe.json"), true);
});

test("RE1c2 project recipe count cap (>256) and closure-used invalid recipe fail H4", () => {
  const files = cloneDemo();
  files["recipes/bad-used@1.json"] = { ...RECIPE, id: "bad-used", extra: true };
  objsOf(files).push({ id: "u1", at: { c: 1, r: 1 }, recipe: { ref: "bad-used@1" } });
  for (let i = 1; i <= 256; i++) {
    files[`recipes/r${i}@1.json`] = { ...RECIPE, id: `r${i}` };
  }
  const load = readProject(files);
  assert.equal(load.ok, false);
  assert.equal(load.report.some((r) => r.code === "recipeInvalid" && r.severity === "hard" && r.path === "recipes/bad-used@1.json"), true);
  assert.equal(load.report.some((r) => r.code === "recipeOverBudget" && r.severity === "hard" && r.path === "recipes/"), true);
});

test("RE1c2 recipeExportDeferred guard: exportRecipeRows, buildGame and gameZip refuse recipe objects and never ship recipes/", async () => {
  assert.equal(shipped("recipes/moss-crate@1.json"), false);
  const files = cloneDemo();
  files["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
  objsOf(files).push({ id: "mc-1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1" } });
  const rows = exportRecipeRows(files);
  assert.equal(rows.length === 1 && rows[0]?.code === "recipeExportDeferred" && rows[0]?.severity === "hard", true);
  const text: Record<string, string> = {};
  for (const [k, v] of Object.entries(files)) {
    text[k] = JSON.stringify(v);
  }
  const store = memoryStore();
  for (const [k, v] of Object.entries(text)) {
    await store.write(`${prefix(PID)}${k}`, v);
  }
  const built = await buildGame(store, PID, async () => "");
  assert.equal(built.ok, false);
  if (!built.ok) {
    assert.equal(built.lines.some((l) => l.includes("recipeExportDeferred")), true);
  }
  const fakePlay = { "build.json": `{\n  "commit": "${"a".repeat(40)}",\n  "node": "v24",\n  "files": {}\n}\n`, "index.html": '<canvas id="board"></canvas>' };
  await assert.rejects(gameZip(fakePlay, text, {}), /recipeExportDeferred/);
});
