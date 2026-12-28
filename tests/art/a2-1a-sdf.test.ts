import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { SDF_LIMITS, bakeRecipe, bakeRecipeInspect, countSdfLeaves, countSdfNodes, sdfBounds, sdfEval, sdfSmin, type ArtRecipe } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", ZERO = 0;
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const v2 = (ops: readonly unknown[], extra: Record<string, unknown> = {}, size = 16): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "sdf-test", version: 1, name: "SDF Test", size: { w: size, h: size }, ops, ...extra });
const shape = (tree: unknown, extra: Record<string, unknown> = {}): Record<string, unknown> => ({ op: "shape", mat: "steel", tree, light: "none", tone: "mid", ...extra });
const inside = (tree: unknown, x: number, y: number): boolean => sdfEval(tree, x, y, false) <= ZERO;
function owners(doc: unknown): string {
  const b = bakeRecipeInspect(doc, undefined, 0, 32);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? [...b.attribution.opIndex].map((o) => (o >= ZERO ? String(o) : ".")).join("") : "";
}
test("A2-1a v1 moss-crate goldens stay byte-identical, v2 moss-crate matches, and the SDF caps are the named values", () => {
  for (const tile of [32, 48]) {
    const b = bakeRecipe(MOSS, undefined, 0, tile), i = bakeRecipeInspect(MOSS, undefined, 0, tile);
    assert.equal(b.ok && i.ok && sha(b.baked.rgba) === sha(i.baked.rgba), true);
  }
  const m32 = bakeRecipe(MOSS, undefined, 0, 32), v2moss = bakeRecipe({ ...(MOSS as unknown as Record<string, unknown>), formatVersion: 2 }, undefined, 0, 32);
  assert.deepEqual([m32.ok && sha(m32.baked.rgba), v2moss.ok && sha(v2moss.baked.rgba)], [MOSS_SHA, MOSS_SHA]);
  assert.deepEqual([SDF_LIMITS.maxDepth, SDF_LIMITS.maxNodes, SDF_LIMITS.maxEvals], [4, 16, 2097152]);
});
test("A2-1a primitives and hard combinators: inside and outside samples, node counts, bounds, smin range", () => {
  const ell = [[2, 2], [14, 2], [14, 6], [6, 6], [6, 14], [2, 14]], cap = { kind: "capsule", a: [4, 8], b: [12, 8], r: 2, rb: 0.5 };
  const arc = { kind: "arc", c: [8, 8], r: 5, thickness: 2, a0: 0, a1: 90 }, lens = { kind: "intersect", items: [{ kind: "circle", c: [7, 8], r: 3 }, { kind: "circle", c: [9, 8], r: 3 }] };
  const u = { kind: "union", items: [{ kind: "circle", c: [5, 8], r: 2 }, { kind: "circle", c: [11, 8], r: 2 }] }, sm = sdfSmin(0.2, 0.4, 1);
  const samples: readonly (readonly [unknown, number, number, boolean])[] = [
    [{ kind: "circle", c: [8, 8], r: 3 }, 8, 8, true], [{ kind: "circle", c: [8, 8], r: 3 }, 11.5, 8, false],
    [{ kind: "box", c: [8, 8], half: [3, 1] }, 10.9, 8.9, true], [{ kind: "box", c: [8, 8], half: [3, 1] }, 8, 9.1, false],
    [{ kind: "roundBox", c: [8, 8], half: [2, 2], r: 1 }, 10.9, 8, true], [{ kind: "roundBox", c: [8, 8], half: [2, 2], r: 1 }, 10.8, 10.8, false],
    [cap, 11.5, 8.8, false], [cap, 4, 9.9, true], [{ kind: "poly", points: ell }, 4, 10, true], [{ kind: "poly", points: ell }, 10, 10, false],
    [{ kind: "triangle", a: [2, 14], b: [14, 14], c: [8, 2] }, 8, 10, true], [{ kind: "triangle", a: [2, 14], b: [14, 14], c: [8, 2] }, 3, 4, false],
    [arc, 11.5, 11.5, true], [arc, 4.5, 4.5, false], [arc, 8, 8, false],
    [{ kind: "roofGable", x: 4, y: 4, w: 8, h: 6, overhang: 1 }, 8, 9, true], [{ kind: "roofGable", x: 4, y: 4, w: 8, h: 6, overhang: 1 }, 3.5, 4.5, false], [{ kind: "roofGable", x: 4, y: 4, w: 8, h: 6 }, 3.5, 9.5, false],
    [u, 5, 8, true], [u, 11, 8, true], [u, 8, 8, false], [lens, 8, 8, true], [lens, 4.5, 8, false],
    [{ kind: "subtract", a: { kind: "circle", c: [8, 8], r: 4 }, b: { kind: "circle", c: [8, 8], r: 2 } }, 8, 8, false], [{ kind: "subtract", a: { kind: "circle", c: [8, 8], r: 4 }, b: { kind: "circle", c: [8, 8], r: 2 } }, 10.5, 8, true],
  ];
  assert.deepEqual(samples.map(([t, x, y]) => inside(t, x, y)), samples.map((s) => s[3]));
  assert.deepEqual([countSdfNodes(u), countSdfLeaves(u), sdfBounds({ kind: "circle", c: [8, 8], r: 3 }), sm >= -0.05 && sm <= 0.2], [3, 2, [5, 5, 11, 11], true]);
  const big = { kind: "capsule", a: [8, 8], b: [9, 8], r: 5, rb: 1 }, bigB = { kind: "capsule", a: [8, 8], b: [9, 8], r: 1, rb: 5 };
  assert.deepEqual([sdfEval(big, 8, 8, true), sdfEval(big, 3, 8, true), sdfEval(bigB, 9, 8, true), sdfEval(bigB, 14, 8, true)], [-5, 0, -5, 0]);
  assert.deepEqual([owners(v2([shape(big)])) === owners(v2([shape({ kind: "circle", c: [8, 8], r: 5 })])), owners(v2([shape(bigB)])) === owners(v2([shape({ kind: "circle", c: [9, 8], r: 5 })])), owners(v2([shape(big)])).includes("0")], [true, true, true]);
});
test("A2-1a shape raster: hard pixel test, slots, hidden layers, attribution, determinism, and the evaluation budget", () => {
  const doc = v2([shape({ kind: "box", c: [8, 8], half: [3, 3] }, { mat: "$body", id: "b" }), shape({ kind: "circle", c: [8, 8], r: 1.5 }, { mat: "gold", tone: "rim" })], { materials: { body: "steel" } });
  const rows = owners(doc), before = JSON.stringify(doc);
  assert.equal(rows, ".".repeat(5 * 16) + ".....000000.....".repeat(2) + ".....001100.....".repeat(2) + ".....000000.....".repeat(2) + ".".repeat(5 * 16));
  const ins = bakeRecipeInspect(doc, undefined, 0, 32), plain = bakeRecipe(doc, undefined, 0, 32);
  assert.equal(ins.ok && plain.ok && sha(ins.baked.rgba) === sha(plain.baked.rgba), true);
  assert.equal(owners(v2([shape({ kind: "box", c: [8, 8], half: [3, 3] }, { layer: "a" })], { layers: [{ id: "a", visible: false }] })).includes("0"), false);
  assert.deepEqual([owners(doc), JSON.stringify(doc)], [rows, before]);
  const wide = v2(Array.from({ length: 17 }, () => shape({ kind: "union", items: [{ kind: "box", c: [128, 128], half: [4, 4] }, { kind: "circle", c: [120, 120], r: 3 }] }, { bounds: [0, 0, 256, 256] })), {}, 256);
  const r = bakeRecipe(wide, undefined, 0, 32), ok = bakeRecipe({ ...wide, ops: (wide["ops"] as unknown[]).slice(0, 16) }, undefined, 0, 32);
  assert.deepEqual([!r.ok && r.code, !r.ok && r.reason, ok.ok], ["recipeOverBudget", "sdf evaluations exceeded 2097152", true]);
});
