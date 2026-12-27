import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeRecipe, canonicalParams, createRecipeCache, newGrid, put, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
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
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const sha = (buf: Uint8Array): string => createHash("sha256").update(buf).digest("hex");
test("RE1b validator: accepts valid art-recipe v1 and rejects formatVersion, id, base placement, ramp/step, and budgets", () => {
  assert.equal(validateArtRecipe(MOSS_CRATE).ok, true);
  assert.equal(validateArtRecipe({ ...MOSS_CRATE, formatVersion: 2 }).ok, true);
  const cases: readonly (readonly [Record<string, unknown>, string])[] = [
    [{ formatVersion: undefined }, "recipeInvalid"], [{ formatVersion: 1.5 }, "recipeInvalid"], [{ formatVersion: 3 }, "recipeInvalid"],
    [{ id: "Bad_ID" }, "recipeInvalid"], [{ version: 0 }, "recipeInvalid"], [{ size: { w: 257, h: 16 } }, "recipeOverBudget"],
    [{ ops: [] }, "recipeInvalid"], [{ ops: Array.from({ length: 257 }, () => ({ op: "put", points: [[0, 0]], mat: "leaf", step: 4 })) }, "recipeOverBudget"],
    [{ params: Object.fromEntries(Array.from({ length: 17 }, (_, i) => [`p${i}`, { type: "bool", default: false }])) }, "recipeOverBudget"],
    [{ ops: [{ op: "put", points: [[0, 0]], mat: "leaf", step: 4 }, { op: "base", id: "crate" }] }, "recipeInvalid"],
    [{ ops: [{ op: "base", id: "crate" }, { op: "base", id: "crate" }] }, "recipeInvalid"], [{ ops: [{ op: "base", id: "nope" }] }, "recipeInvalid"],
    [{ ops: [{ op: "put", points: [[0, 0]], mat: "missing", step: 1 }] }, "recipeInvalid"], [{ ops: [{ op: "put", points: [[0, 0]], mat: "leaf", step: 99 }] }, "recipeInvalid"],
    [{ ops: [{ op: "unknown" }] }, "recipeInvalid"], [{ shadow: [["x", 1, 2]] }, "recipeInvalid"],
  ];
  for (const [patch, code] of cases) {
    const r = validateArtRecipe({ ...MOSS_CRATE, ...patch });
    assert.equal(r.ok ? "ok" : r.code, code);
  }
});
test("RE1b interpreter: ops, when gate, keep mask, clipping, noise determinism/seed, warnings, and pixel budget", () => {
  const rec: ArtRecipe = {
    kind: "art-recipe", formatVersion: 1, id: "sample", version: 1, name: "Sample", size: { w: 12, h: 12 },
    params: { lvl: { type: "int", default: 2, min: 0, max: 5 }, on: { type: "bool", default: true } },
    ops: [
      { op: "rect", x: -2, y: 0, w: 10, h: 10, mat: "crate", shade: { kind: "flat", shade: 0.5, noise: { kind: "vnoise", scale: 3, amp: 0.25, salt: 7 } } },
      { op: "ellipse", cx: 6, cy: 6, rx: 4, ry: 3, mat: "stone", shade: { kind: "sphere", noise: { kind: "fbm", scale: 4, amp: 0.2, octaves: 3 } }, when: { param: "on", eq: true } },
      { op: "rect", x: 1, y: 1, w: 3, h: 3, mat: "leaf", shade: { kind: "lightShift", base: 4, delta: 2 }, when: { param: "lvl", gte: 2, lte: 4 } },
      { op: "stamp", x: 0, y: 0, mat: "leaf", rows: ["45", ".6"], flip: true, shift: 1 },
      { op: "place", x: 0, y: 0, rows: ["MM", "MM"], legend: { M: { mat: "leaf", step: 5 } }, keep: ["crate"] },
      { op: "put", points: [[-5, -5], [99, 99], [11, 11]], mat: "leaf", step: 4 },
    ],
  };
  const a = bakeRecipe(rec, { lvl: 2, on: true }, 11, 32), b = bakeRecipe(rec, { lvl: 2, on: true }, 11, 32), c = bakeRecipe(rec, { lvl: 2, on: true }, 12, 32);
  const gated = bakeRecipe(rec, { lvl: 5, on: false }, 11, 32), warned = bakeRecipe(rec, { lvl: 99, bogus: 1 }, 11, 32);
  assert.ok(a.ok && b.ok && c.ok && gated.ok && warned.ok);
  assert.deepEqual(a.baked.rgba, b.baked.rgba);
  assert.notEqual(sha(a.baked.rgba), sha(c.baked.rgba));
  assert.notEqual(sha(a.baked.rgba), sha(gated.baked.rgba));
  assert.deepEqual(warned.baked.warnings.map((w) => [w.code, w.param]), [["recipeParamInvalid", "bogus"], ["recipeParamInvalid", "lvl"]]);
  assert.deepEqual(warned.baked.rgba, a.baked.rgba);
  const huge: ArtRecipe = { kind: "art-recipe", formatVersion: 1, id: "big", version: 1, name: "Big", size: { w: 256, h: 256 }, ops: Array.from({ length: 5 }, () => ({ op: "rect", x: 0, y: 0, w: 256, h: 256, mat: "stone", shade: { kind: "flat", step: 2 } })) };
  const over = bakeRecipe(huge, undefined, undefined, 32);
  assert.equal(over.ok ? "ok" : over.code, "recipeOverBudget");
});
test("RE1b moss-crate sample: bakes deterministically at tile 32 to pinned sha256 with crate shadow and foot", () => {
  const r1 = bakeRecipe(MOSS_CRATE, undefined, 0, 32), r2 = bakeRecipe(MOSS_CRATE, { moss: 2, lush: true, trim: "leaf" }, 0, 32);
  assert.ok(r1.ok && r2.ok);
  assert.deepEqual([r1.baked.w, r1.baked.h, r1.baked.foot, r1.baked.k, r1.baked.shadow.length], [19, 27, [10, 26], 1.3, 2]);
  assert.deepEqual(r1.baked.rgba, r2.baked.rgba);
  assert.equal(sha(r1.baked.rgba), MOSS_SHA);
  const g = newGrid(2, 2, null);
  for (const [x, y] of [[-1, 0], [2, 0], [0, 2]] as const) put(g, x, y, "leaf", 4);
  assert.deepEqual(g.mat, [null, null, null, null]);
});
test("RE1b bounded LRU cache: canonicalParams, seed/tile keying, hit/miss, count and byte eviction", () => {
  assert.deepEqual([RECIPE_CACHE_MAX_ENTRIES, RECIPE_CACHE_MAX_BYTES], [64, 8 * 1024 * 1024]);
  assert.equal(canonicalParams(MOSS_CRATE, { trim: "leaf", moss: 2 }), canonicalParams(MOSS_CRATE, { moss: 2, lush: true, trim: "leaf" }));
  const cache = createRecipeCache(2, 100000);
  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 2 }, 0, 32).ok);
  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { lush: true, moss: 2, trim: "leaf" }, 0, 32).ok);
  assert.deepEqual(cache.stats(), { hits: 1, misses: 1, entries: 1, bytes: 19 * 27 * 4 });
  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 0, 32).ok);
  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 2 }, 0, 32).ok);
  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 0 }, 0, 32).ok);
  assert.equal(cache.stats().entries, 2);
  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 2 }, 0, 32).ok);
  assert.equal(cache.stats().hits, 3);
  const byteCap = createRecipeCache(10, 19 * 27 * 4);
  assert.ok(byteCap.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 0, 32).ok);
  assert.ok(byteCap.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 1, 32).ok);
  assert.deepEqual([byteCap.stats().entries, byteCap.stats().bytes], [1, 19 * 27 * 4]);
});
const HUGE_SCRIPT = 'import { bakeRecipe } from "./src/art/index.ts"; const head = { kind: "art-recipe", formatVersion: 1, id: "huge", version: 1, name: "Huge", size: { w: 19, h: 27 } }, shade = { kind: "flat", step: 1 }, out = {}, t0 = performance.now(); for (const [k, op] of Object.entries({ ellipse: { op: "ellipse", cx: 5, cy: 5, rx: 1e9, ry: 1e9, mat: "leaf", shade }, full: { op: "rect", x: 0, y: 0, w: 19, h: 27, mat: "leaf", shade }, rect: { op: "rect", x: 0, y: 3, w: 1e8, h: 2, mat: "leaf", shade }, row: { op: "rect", x: 0, y: 3, w: 19, h: 2, mat: "leaf", shade } })) { const a = bakeRecipe({ ...head, ops: [op] }, undefined, undefined, 32), b = bakeRecipe({ ...head, ops: [op] }, undefined, undefined, 32); out[k] = a.ok && b.ok ? Buffer.from(a.baked.rgba).toString("hex") + (Buffer.from(a.baked.rgba).equals(Buffer.from(b.baked.rgba)) ? "" : "!") : "fail"; } console.log(JSON.stringify({ ...out, ms: performance.now() - t0 }));';
test("RE1b bounded work: an ellipse with rx=ry=1e9 and a rect 1e8 wide bake in well under a second, deterministically", () => {
  const run = spawnSync(process.execPath, ["--input-type=module", "-e", HUGE_SCRIPT], { encoding: "utf8", timeout: 5000, killSignal: "SIGKILL" });
  assert.equal(run.status, 0, "huge off-canvas ellipse and rect must finish (child killed or failed otherwise)");
  const got = JSON.parse(run.stdout.trim()) as Record<string, string | number>;
  assert.ok(typeof got.ms === "number" && got.ms < 1000, `huge bakes took ${got.ms} ms`);
  assert.ok(got.ellipse === got.full && got.rect === got.row && !String(got.ellipse).endsWith("!"), "huge bakes are deterministic and equal their in-canvas equivalents");
});
