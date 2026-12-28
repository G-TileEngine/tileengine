import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipe, bakeRecipeInspect, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SEED = 0, TILE = 32, STRIDE = 4, CLEAR = 0, W = 24, H = 28;
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
const doc = (ops: readonly unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "socket-test", version: 1, name: "Socket Test", size: { w: W, h: H }, foot: [12, 26], ops, ...extra });
const rgbaOf = (d: unknown): Uint8Array => {
  const b = bakeRecipe(d, undefined, SEED, TILE);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? b.baked.rgba : new Uint8Array(0);
};
const alphaAt = (rgba: Uint8Array, x: number, y: number): number => rgba[(y * W + x) * STRIDE + 3] ?? CLEAR;
const RECT = { op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 } };
test("A2-1d bodyBase registers sockets and paints 0 pixels", () => {
  const only = doc([{ op: "rect", x: 1, y: 1, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 }, when: { param: "show", eq: true } }], { bodyBase: "arbiter-v2b@1", params: { show: { type: "bool", default: false } } });
  const rgba = rgbaOf(only);
  assert.equal(rgba.every((v, i) => i % STRIDE !== 3 || v === CLEAR), true);
  const plain = doc([RECT]);
  const withBase = doc([RECT], { bodyBase: "arbiter-v2b@1" });
  assert.equal(same(rgbaOf(plain), rgbaOf(withBase)), true);
  const ins = bakeRecipeInspect(withBase, undefined, SEED, TILE);
  assert.equal(ins.ok && same(ins.baked.rgba, rgbaOf(withBase)), true);
});
test("A2-1d at socket places shape and carve like the hand-placed equivalent", () => {
  const shapeAt = doc([{ op: "shape", at: "hand_R", tree: { kind: "circle", c: [0, 0], r: 1.2 }, mat: "steel", light: "none", tone: "mid" }], { bodyBase: "arbiter-v2b@1" });
  const shapeAbs = doc([{ op: "shape", tree: { kind: "circle", c: [17, 12], r: 1.2 }, mat: "steel", light: "none", tone: "mid" }], { bodyBase: "arbiter-v2b@1" });
  assert.equal(same(rgbaOf(shapeAt), rgbaOf(shapeAbs)), true);
  const eyes = doc([{ op: "put", at: "eyes", points: [[-3, 0], [-2, 0], [1, 0], [2, 0]], mat: "iron", tone: "dark" }], { bodyBase: "arbiter-v2b@1" });
  const eyePx = rgbaOf(eyes);
  for (const pt of [[9, 7], [10, 7], [13, 7], [14, 7]] as const) assert.equal(alphaAt(eyePx, pt[0], pt[1]) > CLEAR, true);
  const fill = { op: "rect", x: 2, y: 2, w: 20, h: 22, mat: "crate", shade: { kind: "flat", step: 3 } };
  const carveAt = doc([fill, { op: "carve", at: "chest", mask: { kind: "rect", x: -1, y: -1, w: 3, h: 3 } }], { bodyBase: "arbiter-v2b@1" });
  const carveAbs = doc([fill, { op: "carve", mask: { kind: "rect", x: 11, y: 11, w: 3, h: 3 } }], { bodyBase: "arbiter-v2b@1" });
  assert.equal(same(rgbaOf(carveAt), rgbaOf(carveAbs)), true);
  const off = doc([{ op: "rect", at: "hand_R", dx: 1, dy: -2, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 } }], { bodyBase: "arbiter-v2b@1" });
  const offAbs = doc([{ op: "rect", x: 18, y: 10, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 } }], { bodyBase: "arbiter-v2b@1" });
  assert.equal(same(rgbaOf(off), rgbaOf(offAbs)), true);
});
test("A2-1d object anchors hit every anchor name on the canvas box and on a region", () => {
  const anchors = ["topLeft", "topCenter", "topRight", "centerLeft", "center", "centerRight", "bottomLeft", "bottomCenter", "bottomRight", "foot"] as const;
  const canvasPt: Record<string, readonly [number, number]> = { topLeft: [0, 0], topCenter: [11, 0], topRight: [23, 0], centerLeft: [0, 13], center: [11, 13], centerRight: [23, 13], bottomLeft: [0, 27], bottomCenter: [11, 27], bottomRight: [23, 27], foot: [12, 26] };
  for (const a of anchors) {
    const p = canvasPt[a] === undefined ? ([0, 0] as const) : canvasPt[a];
    const got = doc([{ op: "put", at: { of: "canvas", anchor: a }, points: [[0, 0]], mat: "iron", step: 1 }]);
    const want = doc([{ op: "put", points: [[p[0], p[1]]], mat: "iron", step: 1 }]);
    assert.equal(same(rgbaOf(got), rgbaOf(want)), true, a);
  }
  const face: Record<string, readonly [number, number]> = { topLeft: [9, 6], topCenter: [11, 6], topRight: [14, 6], centerLeft: [9, 7], center: [11, 7], centerRight: [14, 7], bottomLeft: [9, 8], bottomCenter: [11, 8], bottomRight: [14, 8], foot: [11, 8] };
  for (const a of anchors) {
    const p = face[a] === undefined ? ([0, 0] as const) : face[a];
    const got = doc([{ op: "put", at: { of: "face", anchor: a }, points: [[0, 0]], mat: "iron", step: 1 }], { bodyBase: "arbiter-v2b@1" });
    const want = doc([{ op: "put", points: [[p[0], p[1]]], mat: "iron", step: 1 }], { bodyBase: "arbiter-v2b@1" });
    assert.equal(same(rgbaOf(got), rgbaOf(want)), true, a);
  }
  const skull = doc([{ op: "ellipse", id: "skull", at: { of: "face", anchor: "center", dy: -1 }, rx: 4, ry: 3.5, mat: "skin", tone: "light", shade: { kind: "flat" } }, { op: "rect", at: { of: "skull", anchor: "topCenter" }, x: -4, y: -1, w: 9, h: 3, mat: "hair", tone: "dark", shade: { kind: "flat" } }], { bodyBase: "arbiter-v2b@1" });
  assert.equal(bakeRecipe(skull, undefined, SEED, TILE).ok, true);
});
test("A2-1d unknown socket, unknown target, and empty earlier op are refused", () => {
  const unknown = doc([{ op: "put", at: "no_such_socket", points: [[0, 0]], mat: "iron", step: 1 }], { bodyBase: "arbiter-v2b@1" });
  const u = bakeRecipe(unknown, undefined, SEED, TILE);
  assert.equal(!u.ok && u.code === "recipeInvalid" && u.reason === "unknown anchor target \"no_such_socket\"", true, JSON.stringify(u));
  const v = validateArtRecipe(unknown);
  assert.equal(!v.ok && v.reason === "unknown anchor target \"no_such_socket\"", true);
  const empty = doc([{ op: "rect", id: "gone", x: 2, y: 2, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 }, when: { param: "show", eq: true } }, { op: "put", at: { of: "gone", anchor: "center" }, points: [[0, 0]], mat: "iron", step: 1 }], { params: { show: { type: "bool", default: false } } });
  const e = bakeRecipe(empty, undefined, SEED, TILE);
  assert.equal(!e.ok && e.code === "recipeInvalid" && e.reason === "anchorEmpty \"gone\"", true, JSON.stringify(e));
});
test("A2-1d inspect rgba matches bake rgba, and v1 moss-crate golden stays", () => {
  const rich = doc([{ op: "shape", id: "body", tree: { kind: "circle", c: [12, 14], r: 6 }, mat: "skin", light: "none", tone: "mid" }, { op: "carve", at: "chest", mask: { kind: "rect", x: -1, y: -1, w: 2, h: 2 } }, { op: "rect", at: "hand_L", w: 2, h: 2, mat: "leather", shade: { kind: "flat", step: 2 } }], { bodyBase: "arbiter-v2b@1", finish: { selout: true, ao: { radius: 1 }, outline: "tinted" } });
  const b = bakeRecipe(rich, undefined, SEED, TILE);
  const ins = bakeRecipeInspect(rich, undefined, SEED, TILE);
  assert.equal(b.ok && ins.ok && same(b.baked.rgba, ins.baked.rgba), true, JSON.stringify(b.ok ? "ok" : b));
  const moss = bakeRecipe(MOSS, undefined, SEED, TILE);
  assert.equal(moss.ok && sha(moss.baked.rgba) === MOSS_SHA, true);
  const over = doc([{ op: "rect", x: 1, y: 1, w: 1, h: 1, mat: "crate", shade: { kind: "flat", step: 1 } }], { sockets: { hand_R: [3, 4] }, bodyBase: "arbiter-v2b@1" });
  const moved = { ...over, ops: [{ op: "put", at: "hand_R", points: [[0, 0]], mat: "iron", step: 1 }] };
  const abs = doc([{ op: "put", points: [[3, 4]], mat: "iron", step: 1 }]);
  assert.equal(same(rgbaOf(moved), rgbaOf(abs)), true);
});
