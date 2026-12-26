import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, bakeRecipeInspect, NO_OP, occludedOps, opAt, opSummary, type ArtRecipe, type ArtRecipeOp, type OpAttribution } from "../../src/art/index.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const ALPHA_OFFSET = 3, RGBA_STRIDE = 4, ALPHA_CLEAR = 0;
const sha = (buf: Uint8Array): string => createHash("sha256").update(buf).digest("hex");
const FLAT = { kind: "flat", step: 3 } as const;
const recipe = (id: string, w: number, h: number, ops: readonly ArtRecipeOp[], extra: Partial<ArtRecipe> = {}): ArtRecipe => ({ kind: "art-recipe", formatVersion: 1, id, version: 1, name: id, size: { w, h }, ops, ...extra });
const CRATE_ONLY = recipe("crate-only", 4, 4, [{ op: "base", id: "crate" }]);
const SHAPES = recipe("shapes", 16, 16, [
  { op: "rect", x: 2, y: 2, w: 8, h: 8, mat: "crate", shade: { kind: "flat", shade: 0.5 } },
  { op: "ellipse", cx: 10, cy: 10, rx: 4, ry: 3, mat: "stone", shade: { kind: "sphere" } },
  { op: "stamp", x: 1, y: 12, mat: "leaf", rows: ["45", ".6"], flip: true },
  { op: "place", x: 3, y: 3, rows: ["MM", "MM"], legend: { M: { mat: "leaf", step: 5 } }, keep: ["crate"] },
  { op: "put", points: [[-5, -5], [99, 99], [14, 1]], mat: "leaf", step: 4 },
]);
const OVERLAP = recipe("overlap", 8, 8, [
  { op: "rect", x: 1, y: 1, w: 4, h: 4, mat: "crate", shade: FLAT },
  { op: "rect", x: 3, y: 3, w: 4, h: 4, mat: "stone", shade: FLAT },
  { op: "put", points: [[-1, 0], [8, 8], [0, -3]], mat: "leaf", step: 2 },
]);
const COVERED = recipe("covered", 8, 8, [
  { op: "rect", x: 2, y: 2, w: 2, h: 2, mat: "crate", shade: FLAT },
  { op: "rect", x: 1, y: 1, w: 5, h: 5, mat: "stone", shade: FLAT },
  { op: "put", points: [[7, 0]], mat: "leaf", step: 1, when: { param: "on", eq: true } },
], { params: { on: { type: "bool", default: false } } });
function inspect(doc: unknown, params?: Record<string, string | number | boolean>, seed?: number, tile = 32): { baked: { w: number; h: number; rgba: Uint8Array }; attribution: OpAttribution } {
  const r = bakeRecipeInspect(doc, params, seed, tile);
  assert.ok(r.ok, r.ok ? "" : r.reason);
  return { baked: r.baked, attribution: r.attribution };
}
const alphaAt = (rgba: Uint8Array, i: number): number => rgba[i * RGBA_STRIDE + ALPHA_OFFSET] ?? ALPHA_CLEAR;
test("A1-1a golden parity: bakeRecipeInspect returns byte-identical pixels to bakeRecipe for v1 recipes", () => {
  const cases: readonly (readonly [ArtRecipe, number])[] = [[MOSS, 32], [MOSS, 48], [CRATE_ONLY, 32], [CRATE_ONLY, 48], [SHAPES, 32], [OVERLAP, 32], [COVERED, 32]];
  for (const [doc, tile] of cases) {
    const plain = bakeRecipe(doc, undefined, 11, tile), seen = bakeRecipeInspect(doc, undefined, 11, tile);
    assert.ok(plain.ok && seen.ok);
    assert.equal(seen.baked.w, plain.baked.w);
    assert.equal(seen.baked.h, plain.baked.h);
    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
    assert.equal(sha(seen.baked.rgba), sha(plain.baked.rgba));
    assert.deepEqual(seen.baked.foot, plain.baked.foot);
  }
  assert.equal(sha(inspect(MOSS, undefined, 11).baked.rgba), MOSS_SHA);
  const bad = bakeRecipeInspect({ kind: "art-recipe" }, undefined, undefined, 32), badPlain = bakeRecipe({ kind: "art-recipe" }, undefined, undefined, 32);
  assert.deepEqual(bad, badPlain);
  assert.deepEqual(bakeRecipeInspect(MOSS, undefined, undefined, 0), bakeRecipe(MOSS, undefined, undefined, 0));
});
test("A1-1a per-pixel attribution: later ops win overlaps, earlier ops keep the rest, unpainted and out-of-bounds are null", () => {
  const { attribution: a } = inspect(OVERLAP);
  assert.equal(a.opIndex instanceof Int16Array, true);
  assert.equal(a.opIndex.length, a.w * a.h);
  assert.equal(opAt(a, 1, 1)?.index, 0);
  assert.equal(opAt(a, 2, 2)?.index, 0);
  assert.equal(opAt(a, 3, 3)?.index, 1);
  assert.equal(opAt(a, 4, 4)?.index, 1);
  assert.equal(opAt(a, 6, 6)?.index, 1);
  assert.equal(opAt(a, 1, 1)?.op, "rect");
  assert.equal(opAt(a, 3, 3)?.mat, "stone");
  assert.equal(opAt(a, 0, 0), null);
  for (const [x, y] of [[-1, 0], [0, -1], [a.w, 0], [0, a.h], [1.5, 1], [Number.NaN, 2]] as const) {
    assert.equal(opAt(a, x, y), null);
  }
  assert.equal(a.ops.length, 3);
  assert.equal(a.ops[2]?.paintedPixels, 0);
  assert.deepEqual(a.ops.map((o) => [o.id, o.index, o.role]), [[0, 0, "none"], [1, 1, "none"], [2, 2, "none"]]);
  assert.equal(a.ops[0]?.paintedPixels, 16);
  assert.equal(a.ops[0]?.visiblePixels, 12);
  assert.equal(a.ops[1]?.paintedPixels, 16);
  assert.equal(a.ops[1]?.visiblePixels, 16);
  assert.deepEqual(a.ops[1]?.bbox, { minX: 3, minY: 3, maxX: 6, maxY: 6 });
  const moss = inspect(MOSS).attribution;
  assert.deepEqual(moss.ops.map((o) => o.op), ["base", "place", "put", "put"]);
  assert.equal(moss.ops[0]?.mat, null);
  assert.ok(moss.ops[0] !== undefined && moss.ops[0].visiblePixels > 0);
});
test("A1-1a occlusion and clear: fully covered ops are reported, transparent pixels carry NO_OP", () => {
  const { baked, attribution: a } = inspect(COVERED);
  const covered = a.ops[0];
  assert.ok(covered !== undefined);
  assert.equal(covered.paintedPixels, 4);
  assert.equal(covered.visiblePixels, 0);
  assert.equal(covered.bbox, null);
  assert.deepEqual(occludedOps(a).map((o) => o.index), [0]);
  assert.equal(a.ops[2]?.paintedPixels, 0);
  assert.equal(occludedOps(a).some((o) => o.index === 2), false);
  assert.equal(opSummary(a), a.ops);
  let clear = 0, outline = 0;
  for (let i = 0; i < a.opIndex.length; i++) {
    const owner = a.opIndex[i] ?? NO_OP;
    if (alphaAt(baked.rgba, i) === ALPHA_CLEAR) {
      clear += 1;
      assert.equal(owner, NO_OP);
    } else if (owner === NO_OP) outline += 1;
    else assert.ok(owner >= 0 && owner < a.ops.length);
  }
  assert.ok(clear > 0);
  assert.ok(outline > 0);
  assert.equal(opAt(a, 0, 0), null);
});
test("A1-1a determinism and bounds: repeated inspect bakes agree and every owned pixel is visible", () => {
  for (const doc of [MOSS, CRATE_ONLY, SHAPES, OVERLAP, COVERED]) {
    const one = inspect(doc, undefined, 5), two = inspect(doc, undefined, 5);
    assert.deepEqual(one.attribution.opIndex, two.attribution.opIndex);
    assert.deepEqual(opSummary(one.attribution), opSummary(two.attribution));
    assert.deepEqual(occludedOps(one.attribution), occludedOps(two.attribution));
    const a = one.attribution;
    let owned = 0;
    for (let y = 0; y < a.h; y++) {
      for (let x = 0; x < a.w; x++) {
        const i = y * a.w + x, owner = a.opIndex[i] ?? NO_OP, meta = opAt(a, x, y);
        if (owner === NO_OP) {
          assert.equal(meta, null);
          continue;
        }
        owned += 1;
        assert.equal(meta?.index, owner);
        assert.ok(alphaAt(one.baked.rgba, i) > ALPHA_CLEAR);
      }
    }
    assert.equal(a.ops.reduce((sum, o) => sum + o.visiblePixels, 0), owned);
    for (const o of a.ops) {
      assert.ok(o.visiblePixels <= o.paintedPixels);
      assert.equal(o.bbox === null, o.visiblePixels === 0);
    }
  }
  const big = inspect(recipe("big", 256, 256, [{ op: "rect", x: 0, y: 0, w: 256, h: 256, mat: "stone", shade: FLAT }])).attribution;
  assert.equal(big.opIndex.byteLength <= 128 * 1024, true);
});
