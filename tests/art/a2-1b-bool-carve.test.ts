import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { SDF_LIMITS, SMIN_DEFAULT_K, bakeRecipe, bakeRecipeInspect, countSdfNodes, sdfEval, sdfSmin, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", ZERO = 0, SIDE = 16;
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const v2 = (ops: readonly unknown[], extra: Record<string, unknown> = {}, size = SIDE): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "bool-test", version: 1, name: "Bool Test", size: { w: size, h: size }, ops, ...extra });
const shape = (tree: unknown, extra: Record<string, unknown> = {}): Record<string, unknown> => ({ op: "shape", mat: "steel", tree, light: "none", tone: "mid", ...extra });
const circle = (x: number, y: number, r: number): Record<string, unknown> => ({ kind: "circle", c: [x, y], r });
const rgbaOf = (doc: unknown): Uint8Array => {
  const b = bakeRecipe(doc, undefined, 0, 32);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? b.baked.rgba : new Uint8Array(0);
};
const owners = (doc: unknown): string => {
  const b = bakeRecipeInspect(doc, undefined, 0, 32);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? [...b.attribution.opIndex].map((o) => (o >= ZERO ? String(o) : ".")).join("") : "";
};
const filled = (doc: unknown): number => rgbaOf(doc).filter((_, i) => i % 4 === 3 && rgbaOf(doc)[i] !== ZERO).length;
test("A2-1b smin: fillet between circles, range, default k, hard fallback for k <= 0, finite extremes, left-to-right fold", () => {
  const a = circle(6, 8, 3), b = circle(10, 8, 3), union = { kind: "union", items: [a, b] }, smooth = { kind: "smin", k: 6, items: [a, b] };
  assert.equal(filled(v2([shape(smooth)])) > filled(v2([shape(union)])), true);
  assert.equal(sdfEval(smooth, 8, 4.5, false) < sdfEval(union, 8, 4.5, false), true);
  for (const [x, y] of [[8, 4.5], [8, 8.5], [3.5, 2.5], [12.5, 12.5]] as const) {
    const s = sdfEval(smooth, x, y, false), m = sdfEval(union, x, y, false);
    assert.equal(s >= m - 6 / 4 - 1e-12 && s <= m + 1e-12, true);
    assert.equal(sdfEval({ kind: "smin", k: 6, items: [a, b] }, x, y, true), m);
  }
  assert.deepEqual([sdfSmin(0.2, 0.4, 0), sdfSmin(0.2, 0.4, -2), sdfSmin(0.2, 0.4, NaN), sdfSmin(0.2, 0.4, Infinity)], [0.2, 0.2, 0.2, 0.2]);
  assert.deepEqual([sdfSmin(0.2, 0.4), sdfSmin(0.2, 0.4, SMIN_DEFAULT_K), SMIN_DEFAULT_K, Number.isFinite(sdfSmin(0.2, 0.4, 1e308)), Number.isFinite(sdfSmin(-1e308, 1e308, 1e308))], [sdfSmin(0.2, 0.4, 1), sdfSmin(0.2, 0.4, 1), 1, true, true]);
  assert.equal(sdfEval({ kind: "smin", items: [a, b] }, 8, 4.5, false), sdfEval({ kind: "smin", k: SMIN_DEFAULT_K, items: [a, b] }, 8, 4.5, false));
  const c = circle(8, 12, 3), k = 2;
  assert.equal(sdfEval({ kind: "smin", k, items: [a, b, c] }, 7.5, 9.5, false), sdfSmin(sdfSmin(sdfEval(a, 7.5, 9.5, false), sdfEval(b, 7.5, 9.5, false), k), sdfEval(c, 7.5, 9.5, false), k));
  assert.equal(sdfSmin(0.3, -0.1, k), sdfSmin(-0.1, 0.3, k));
});
test("A2-1b combinator trees: subtract, intersect, union and smin nest to depth 4 and 16 nodes; deeper or larger trees are refused", () => {
  const ring = { kind: "subtract", a: circle(8, 8, 6), b: circle(8, 8, 3) };
  const tree = { kind: "smin", k: 1, items: [{ kind: "union", items: [ring, { kind: "intersect", items: [circle(8, 8, 5), circle(10, 8, 5)] }] }, circle(2, 2, 1)] };
  assert.equal(countSdfNodes(tree), 9);
  assert.deepEqual([sdfEval(ring, 8.5, 8.5, false) > ZERO, sdfEval(ring, 12.5, 8.5, false) <= ZERO, sdfEval(ring, 15.5, 8.5, false) > ZERO], [true, true, true]);
  assert.equal(owners(v2([shape(tree)])).includes("0"), true);
  const d4 = { kind: "union", items: [{ kind: "union", items: [{ kind: "union", items: [circle(8, 8, 3), circle(6, 8, 2)] }, circle(10, 8, 2)] }, circle(8, 5, 2)] };
  const d5 = { kind: "union", items: [d4, circle(8, 11, 1)] };
  const n16 = { kind: "union", items: Array.from({ length: 5 }, (_, i) => ({ kind: "union", items: [circle(3 + i * 2, 8, 1.5), circle(3 + i * 2, 6, 1)] })) };
  const n17 = { kind: "union", items: [...(n16.items as unknown[]), circle(8, 12, 1)] };
  const code = (t: unknown): unknown => {
    const r = validateArtRecipe(v2([shape(t)]));
    return r.ok ? "ok" : [r.code, r.reason];
  };
  assert.deepEqual([countSdfNodes(d4), countSdfNodes(n16), code(d4), code(n16)], [7, 16, "ok", "ok"]);
  assert.deepEqual([code(d5), code(n17)], [["recipeOverBudget", "sdf depth exceeded 4"], ["recipeOverBudget", "sdf nodes exceeded 16"]]);
  assert.deepEqual([SDF_LIMITS.maxDepth, SDF_LIMITS.maxNodes], [4, 16]);
});
test("A2-1b carve: rect, ellipse and shape masks erase to never-painted pixels, reset opIndex, honour target, when, hidden layers and at", () => {
  const plate = shape({ kind: "box", c: [8, 8], half: [6, 6] });
  const hole = { op: "carve", mask: { kind: "rect", x: 6, y: 6, w: 4, h: 4 } };
  const cut = v2([plate, hole]), before = JSON.stringify(cut);
  assert.equal(sha(rgbaOf(cut)), sha(rgbaOf(v2([shape({ kind: "subtract", a: { kind: "box", c: [8, 8], half: [6, 6] }, b: { kind: "box", c: [8, 8], half: [2, 2] } })]))));
  assert.equal(owners(cut).slice(6 * SIDE + 6, 6 * SIDE + 10), "....");
  assert.equal(owners(cut)[5 * SIDE + 6], "0");
  assert.equal(JSON.stringify(cut), before);
  const again = owners(v2([plate, hole, shape({ kind: "box", c: [8, 8], half: [1, 1] }, { mat: "gold" })]));
  assert.equal(again[8 * SIDE + 8], "2");
  const ell = v2([plate, { op: "carve", mask: { kind: "ellipse", cx: 8, cy: 8, rx: 3, ry: 2 } }]), tree = v2([plate, { op: "carve", mask: { kind: "shape", tree: circle(8, 8, 3) } }]);
  assert.equal(owners(ell)[8 * SIDE + 8], ".");
  assert.equal(owners(ell)[8 * SIDE + 11], "0");
  assert.equal(sha(rgbaOf(tree)), sha(rgbaOf(v2([shape({ kind: "subtract", a: { kind: "box", c: [8, 8], half: [6, 6] }, b: circle(8, 8, 3) })]))));
  const layers = { layers: [{ id: "a" }, { id: "b" }, { id: "off", visible: false }] };
  const la = { op: "rect", x: 2, y: 2, w: 5, h: 12, mat: "steel", shade: { kind: "flat", step: 2 }, layer: "a" }, lb = shape({ kind: "box", c: [11, 8], half: [3, 6] }, { layer: "b" });
  const targeted = owners(v2([la, lb, { op: "carve", mask: { kind: "rect", x: 0, y: 0, w: 16, h: 16 }, target: "a" }], layers));
  assert.deepEqual([targeted.includes("0"), targeted.includes("1")], [false, true]);
  assert.equal(owners(v2([la, lb, { op: "carve", mask: { kind: "rect", x: 0, y: 0, w: 16, h: 16 } }], layers)).includes("1"), false);
  const params = { cut: { type: "bool", default: false } };
  assert.equal(owners(v2([plate, { ...hole, when: { param: "cut", eq: true } }], { params })), owners(v2([plate])));
  assert.equal(owners(v2([plate, { ...hole, layer: "off" }], layers)), owners(v2([plate])));
  assert.equal(owners(v2([plate, { ...hole, at: "canvas" }])), owners(v2([plate, { op: "carve", mask: { kind: "rect", x: 13, y: 13, w: 4, h: 4 } }])));
});
test("A2-1b budgets and v1 goldens: carve evaluations count toward SDF_MAX_EVALS, and moss-crate stays byte-identical", () => {
  const full = { op: "carve", mask: { kind: "shape", tree: { kind: "union", items: [circle(128, 128, 4), circle(120, 120, 3)] } } };
  const many = v2(Array.from({ length: 17 }, () => shape({ kind: "union", items: [circle(128, 128, 4), circle(120, 120, 3)] }, { bounds: [0, 0, 256, 256] })), {}, 256);
  const over = bakeRecipe({ ...many, ops: [...(many["ops"] as unknown[]).slice(0, 16), full] }, undefined, 0, 32);
  const wide = v2(Array.from({ length: 33 }, () => ({ op: "carve", mask: { kind: "rect", x: 0, y: 0, w: 256, h: 256 } })), {}, 256);
  const rectOver = bakeRecipe(wide, undefined, 0, 32), rectOk = bakeRecipe({ ...wide, ops: (wide["ops"] as unknown[]).slice(0, 32) }, undefined, 0, 32);
  assert.deepEqual([!over.ok && over.reason, !rectOver.ok && rectOver.reason, rectOk.ok], ["sdf evaluations exceeded 2097152", "sdf evaluations exceeded 2097152", true]);
  for (const tile of [32, 48]) {
    const b = bakeRecipe(MOSS, undefined, 0, tile);
    assert.equal(b.ok && (tile === 48 || sha(b.baked.rgba) === MOSS_SHA), true);
  }
});
