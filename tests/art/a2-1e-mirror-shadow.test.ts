import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipe, bakeRecipeInspect, type ArtRecipe } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SEED = 0, TILE = 32, STRIDE = 4, CLEAR = 0, W = 24, H = 28;
const B1_BODY: readonly (readonly [number, number])[] = [[10, 2], [11, 2], [12, 2], [13, 2], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [13, 3], [14, 3], [15, 3], [16, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4], [4, 5], [5, 5], [18, 5], [19, 5], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7], [14, 7], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 9], [6, 10], [7, 10], [8, 10], [10, 10], [11, 10], [12, 10], [13, 10], [15, 10], [16, 10], [17, 10], [5, 11], [6, 11], [7, 11], [8, 11], [10, 11], [11, 11], [12, 11], [13, 11], [15, 11], [16, 11], [17, 11], [18, 11], [5, 12], [6, 12], [7, 12], [8, 12], [10, 12], [11, 12], [12, 12], [13, 12], [15, 12], [16, 12], [17, 12], [18, 12], [5, 13], [6, 13], [7, 13], [10, 13], [11, 13], [12, 13], [13, 13], [16, 13], [17, 13], [18, 13], [5, 14], [6, 14], [10, 14], [11, 14], [12, 14], [13, 14], [17, 14], [18, 14], [5, 15], [6, 15], [10, 15], [11, 15], [12, 15], [13, 15], [17, 15], [18, 15], [9, 16], [10, 16], [11, 16], [12, 16], [13, 16], [14, 16], [8, 17], [9, 17], [10, 17], [11, 17], [12, 17], [13, 17], [14, 17], [15, 17], [7, 18], [8, 18], [9, 18], [10, 18], [11, 18], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [7, 19], [8, 19], [9, 19], [10, 19], [11, 19], [12, 19], [13, 19], [14, 19], [15, 19], [16, 19], [7, 20], [8, 20], [9, 20], [10, 20], [13, 20], [14, 20], [15, 20], [16, 20], [7, 21], [8, 21], [9, 21], [14, 21], [15, 21], [16, 21], [8, 22], [9, 22], [14, 22], [15, 22], [8, 23], [9, 23], [14, 23], [15, 23], [8, 24], [9, 24], [14, 24], [15, 24], [7, 25], [8, 25], [9, 25], [14, 25], [15, 25], [16, 25]];
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
const doc = (ops: readonly unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "mirror-test", version: 1, name: "Mirror Test", size: { w: W, h: H }, foot: [12, 26], ops, ...extra });
const baked = (d: unknown) => {
  const b = bakeRecipe(d, undefined, SEED, TILE);
  assert.equal(b.ok, true, JSON.stringify(b));
  if (!b.ok) {
    throw new Error("bake failed");
  }
  return b.baked;
};
const alphaAt = (rgba: Uint8Array, x: number, y: number, w: number = W): number => rgba[(y * w + x) * STRIDE + 3] ?? CLEAR;
const lumAt = (rgba: Uint8Array, x: number, y: number): number => {
  const i = (y * W + x) * STRIDE;
  return (rgba[i] ?? CLEAR) + (rgba[i + 1] ?? CLEAR) + (rgba[i + 2] ?? CLEAR);
};
const cols = (d: unknown, y: number): number[] => {
  const r = bakeRecipeInspect(d, undefined, SEED, TILE);
  assert.equal(r.ok, true, JSON.stringify(r));
  const out: number[] = [];
  if (!r.ok) {
    return out;
  }
  for (let x = 0; x < W; x++) {
    if ((r.attribution.opIndex[y * W + x] ?? NO_OWNER) >= 0) {
      out.push(x);
    }
  }
  return out;
};
const FLAT = { kind: "flat", step: 2 }, NO_OWNER = -1, NO_SHADOW: readonly unknown[] = [], NO_NUM = 0;
test("A2-1e mirrorX around foot[0] copies columns x to 24 - x, and canvas axis copies x to 23 - x", () => {
  const plainDoc = doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT }]), plain = baked(plainDoc).rgba;
  const footDoc = doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: true }]), foot = baked(footDoc).rgba;
  const named = baked(doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: { axis: "foot" } }])).rgba;
  const canvasDoc = doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: { axis: "canvas" } }]);
  const off = baked(doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: false }])).rgba;
  assert.deepEqual(cols(plainDoc, 5), [3, 4, 5]);
  assert.deepEqual(cols(footDoc, 5), [3, 4, 5, 19, 20, 21]);
  assert.equal(same(foot, named), true);
  assert.deepEqual(cols(canvasDoc, 5), [3, 4, 5, 18, 19, 20]);
  assert.equal(same(off, plain), true);
  const noFoot = { ...doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: true }]) };
  delete noFoot["foot"];
  assert.deepEqual(cols(noFoot, 5), [3, 4, 5, 19, 20, 21]);
});
test("A2-1e mirrorX twice is identity, and sockets keep their screen side (no _L/_R swap)", () => {
  const once = cols(doc([{ op: "put", points: [[4, 8], [5, 8]], mat: "iron", step: 1, mirrorX: true }]), 8);
  const twice = once.map((x) => 2 * 12 - x).sort((a, b) => a - b);
  assert.deepEqual(once, [4, 5, 19, 20]);
  assert.deepEqual(twice, [4, 5, 19, 20]);
  const left = baked(doc([{ op: "put", at: "hand_L", points: [[0, 0]], mat: "iron", step: 1, mirrorX: true }], { bodyBase: "arbiter-v2b@1" })).rgba;
  assert.equal(alphaAt(left, 6, 12) > CLEAR, true);
  assert.equal(alphaAt(left, 18, 12) > CLEAR, true);
  assert.deepEqual(cols(doc([{ op: "put", at: "hand_L", points: [[0, 0]], mat: "iron", step: 1, mirrorX: true }], { bodyBase: "arbiter-v2b@1" }), 12), [6, 18]);
  const axisDoc = doc([{ op: "rect", id: "blk", x: 2, y: 4, w: 4, h: 2, mat: "crate", shade: FLAT }, { op: "put", points: [[3, 10]], mat: "iron", step: 1, mirrorX: { axis: "blk" } }]);
  assert.deepEqual(cols(axisDoc, 10), [3, 4]);
  const empty = bakeRecipe(doc([{ op: "rect", id: "gone", x: 2, y: 4, w: 2, h: 2, mat: "crate", shade: FLAT, when: { param: "show", eq: true } }, { op: "put", points: [[3, 10]], mat: "iron", step: 1, mirrorX: { axis: "gone" } }], { params: { show: { type: "bool", default: false } } }), undefined, SEED, TILE);
  assert.equal(!empty.ok && empty.reason === "anchorEmpty \"gone\"", true, JSON.stringify(empty));
});
test("A2-1e mirrored sphere and SDF copies are re-lit, so the light stays top-left on both sides", () => {
  const sph = baked(doc([{ op: "ellipse", cx: 8, cy: 14, rx: 3, ry: 6, mat: "steel", shade: { kind: "sphere" }, mirrorX: true }])).rgba;
  assert.equal(lumAt(sph, 6, 12) > lumAt(sph, 10, 12), true);
  assert.equal(lumAt(sph, 14, 12) > lumAt(sph, 18, 12), true);
  const pin = baked(doc([{ op: "ellipse", cx: 8, cy: 14, rx: 3, ry: 6, mat: "steel", shade: { kind: "sphere", cx: 8, cy: 14, r: 3 }, mirrorX: true }])).rgba;
  assert.equal(lumAt(pin, 6, 12) > lumAt(pin, 10, 12), true);
  assert.equal(lumAt(pin, 14, 12) > lumAt(pin, 18, 12), true);
  const sdf = baked(doc([{ op: "shape", tree: { kind: "circle", c: [8, 14], r: 4 }, mat: "steel", mirrorX: true }])).rgba;
  assert.equal(lumAt(sdf, 6, 12) > lumAt(sdf, 10, 12), true);
  assert.equal(lumAt(sdf, 14, 12) > lumAt(sdf, 18, 12), true);
  const plain = baked(doc([{ op: "shape", tree: { kind: "circle", c: [8, 14], r: 4 }, mat: "steel" }])).rgba;
  for (let y = 9; y <= 18; y++) {
    for (let x = 3; x <= 12; x++) {
      assert.equal(lumAt(sdf, x, y), lumAt(plain, x, y));
    }
  }
});
test("A2-1e mirrorX works on put, rect, ellipse, stamp, place and shape, and at places before mirroring", () => {
  const putDoc = doc([{ op: "put", points: [[2, 3]], mat: "iron", step: 1, mirrorX: true }]);
  assert.deepEqual(cols(putDoc, 3), [2, 22]);
  const stampDoc = doc([{ op: "stamp", x: 2, y: 3, mat: "steel", rows: ["12"], mirrorX: true }]);
  assert.deepEqual(cols(stampDoc, 3), [2, 3, 21, 22]);
  const fill = { op: "rect", x: 0, y: 0, w: 24, h: 28, mat: "crate", shade: { kind: "flat", step: 3 } };
  const place = baked(doc([fill, { op: "place", x: 2, y: 3, rows: ["1"], legend: { "1": { mat: "leaf", step: 5 } }, mirrorX: true }])).rgba;
  const placeWant = baked(doc([fill, { op: "place", x: 2, y: 3, rows: ["1"], legend: { "1": { mat: "leaf", step: 5 } } }, { op: "place", x: 22, y: 3, rows: ["1"], legend: { "1": { mat: "leaf", step: 5 } } }])).rgba;
  assert.equal(same(place, placeWant), true);
  const ellDoc = doc([{ op: "ellipse", cx: 6, cy: 10, rx: 2, ry: 2, mat: "crate", shade: FLAT, mirrorX: true }]);
  const ellWantDoc = doc([{ op: "ellipse", cx: 6, cy: 10, rx: 2, ry: 2, mat: "crate", shade: FLAT }, { op: "ellipse", cx: 18, cy: 10, rx: 2, ry: 2, mat: "crate", shade: FLAT }]);
  assert.equal(cols(ellDoc, 10).length, cols(ellWantDoc, 10).length);
  const atDoc = doc([{ op: "rect", at: "hand_L", w: 2, h: 2, mat: "crate", shade: FLAT, mirrorX: true }], { bodyBase: "arbiter-v2b@1" });
  assert.deepEqual(cols(atDoc, 12), [6, 7, 17, 18]);
  const shape = baked(doc([{ op: "shape", tree: { kind: "box", c: [5, 10], half: [1, 1] }, mat: "steel", tone: "mid", light: "none", mirrorX: true }])).rgba;
  const shapeWant = baked(doc([{ op: "shape", tree: { kind: "box", c: [5, 10], half: [1, 1] }, mat: "steel", tone: "mid", light: "none" }, { op: "shape", tree: { kind: "box", c: [20, 10], half: [1, 1] }, mat: "steel", tone: "mid", light: "none" }])).rgba;
  assert.equal(same(shape, shapeWant), true);
  const carveDoc = doc([fill, { op: "carve", mask: { kind: "rect", x: 2, y: 3, w: 2, h: 1 } }]);
  assert.deepEqual(cols(carveDoc, 3).includes(2), false);
});
test("A2-1e shadow auto matches B1 and respects explicit shadow, empty bake and ground_pivot", () => {
  const b1 = doc([{ op: "put", points: B1_BODY, mat: "skin", step: 2 }], { bodyBase: "arbiter-v2b@1", shadow: "auto" });
  const b1baked = baked(b1);
  assert.equal(b1baked.shadow.length, 1);
  const e: readonly unknown[] = b1baked.shadow[0] ?? NO_SHADOW;
  assert.equal(e[0], "e");
  assert.equal(Math.abs(Number(e[1] ?? NO_NUM) - 0.1) < 1e-9, true);
  assert.deepEqual([e[2], e[3], e[4]], [-1, 6, 1.5]);
  const ink = baked({ ...b1, finish: { outline: "ink" } });
  assert.deepEqual(ink.shadow, b1baked.shadow);
  const noShadowPixels = baked({ ...b1, shadow: undefined });
  assert.equal(same(b1baked.rgba, noShadowPixels.rgba), true);
  const explicit = baked({ ...b1, shadow: [["e", 0, 1, 7, 3]] });
  assert.deepEqual(explicit.shadow, [["e", 0, 1, 7, 3]]);
  const moved = baked({ ...b1, sockets: { ground_pivot: [10, 25] } });
  const m: readonly unknown[] = moved.shadow[0] ?? NO_SHADOW;
  assert.equal(Math.abs(Number(m[1] ?? NO_NUM) - 2.1) < 1e-9, true);
  assert.deepEqual([m[2], m[3], m[4]], [0, 6, 1.5]);
  const empty = baked(doc([{ op: "rect", x: 1, y: 1, w: 2, h: 2, mat: "crate", shade: FLAT, when: { param: "show", eq: true } }], { params: { show: { type: "bool", default: false } }, shadow: "auto" }));
  assert.deepEqual(empty.shadow, []);
  const plainV2 = baked(doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT }]));
  assert.deepEqual(plainV2.shadow, []);
});
test("A2-1e inspect rgba matches bake rgba, input is not mutated, and v1 moss-crate golden stays", () => {
  const rich = doc([{ op: "shape", id: "leg", tree: { kind: "capsule", a: [10, 19], b: [10, 25], r: 1.6 }, mat: "steel", mirrorX: true }, { op: "ellipse", cx: 8, cy: 8, rx: 3, ry: 3, mat: "skin", shade: { kind: "sphere" }, mirrorX: true }], { bodyBase: "arbiter-v2b@1", finish: { selout: true, ao: { radius: 1 }, outline: "tinted" }, shadow: "auto" });
  const before = JSON.stringify(rich);
  const b = bakeRecipe(rich, undefined, SEED, TILE);
  const ins = bakeRecipeInspect(rich, undefined, SEED, TILE);
  assert.equal(b.ok && ins.ok && same(b.baked.rgba, ins.baked.rgba), true);
  assert.equal(JSON.stringify(rich), before);
  assert.equal(b.ok && b.baked.shadow.length === 1, true);
  const moss = bakeRecipe(MOSS, undefined, SEED, TILE);
  assert.equal(moss.ok && sha(moss.baked.rgba) === MOSS_SHA, true);
});
test("A2-1e rework: slot materials, ops spanning the axis, and shape sphere cx mirror correctly", () => {
  const slotEllipse = doc([{ op: "ellipse", mat: "$armor", cx: 6, cy: 10, rx: 3, ry: 3, shade: { kind: "sphere" }, mirrorX: true }], { materials: { armor: "bark" } });
  const rampEllipse = doc([{ op: "ellipse", mat: "bark", cx: 6, cy: 10, rx: 3, ry: 3, shade: { kind: "sphere" }, mirrorX: true }]);
  assert.equal(same(baked(slotEllipse).rgba, baked(rampEllipse).rgba), true);
  const slotRect = doc([{ op: "rect", mat: "$armor", x: 3, y: 8, w: 5, h: 5, shade: { kind: "lightShift", base: 2, delta: 1 }, mirrorX: true }], { materials: { armor: "bark" } });
  const rampRect = doc([{ op: "rect", mat: "bark", x: 3, y: 8, w: 5, h: 5, shade: { kind: "lightShift", base: 2, delta: 1 }, mirrorX: true }]);
  assert.equal(same(baked(slotRect).rgba, baked(rampRect).rgba), true);
  const stamp = baked(doc([{ op: "stamp", mat: "wall", x: 10, y: 5, rows: ["01234"], mirrorX: true }])).rgba;
  assert.equal(same(stamp, baked(doc([{ op: "stamp", mat: "wall", x: 10, y: 5, rows: ["43210"] }])).rgba), true);
  const fill = { op: "rect", x: 0, y: 0, w: 24, h: 28, mat: "crate", shade: { kind: "flat", step: 3 } };
  const legend = { A: { mat: "bark", step: 2 }, B: { mat: "dirt", step: 2 } };
  const place = baked(doc([fill, { op: "place", x: 10, y: 5, legend, rows: ["A...B"], mirrorX: true }])).rgba;
  assert.equal(same(place, baked(doc([fill, { op: "place", x: 10, y: 5, legend, rows: ["B...A"] }])).rgba), true);
  const sph = { kind: "sphere", cx: 5, cy: 9, r: 3 }, body = { materials: { body: "skin" } };
  const shape = baked(doc([{ op: "shape", mat: "$body", tree: { kind: "circle", c: [6, 10], r: 3 }, light: "none", shade: sph, mirrorX: true }], body)).rgba;
  const shapeWant = baked(doc([{ op: "shape", mat: "$body", tree: { kind: "circle", c: [6, 10], r: 3 }, light: "none", shade: sph }, { op: "shape", mat: "$body", tree: { kind: "circle", c: [19, 10], r: 3 }, light: "none", shade: { kind: "sphere", cx: 20, cy: 9, r: 3 } }], body)).rgba;
  assert.equal(same(shape, shapeWant), true);
});
