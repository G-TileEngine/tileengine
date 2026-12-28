import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeNormalMap, bakeRecipe, bakeRecipeInspect, bakeRecipeNormalMap, NORMAL_LUMA_WEIGHT, type ArtRecipe } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SEED = 0, TILE = 32, STRIDE = 4, CLEAR = 0, OPAQUE = 255, FLAT_R = 128, FLAT_B = 255;
const NO_OWNER = -1;
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const same = (a: ArrayLike<number>, b: ArrayLike<number>): boolean => Buffer.from(Array.from(a)).equals(Buffer.from(Array.from(b)));
const doc = (ops: readonly unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "normal-test", version: 1, name: "Normal Test", size: { w: 24, h: 28 }, foot: [12, 26], ops, ...extra });
const px = (m: { readonly w: number; readonly rgba: Uint8ClampedArray }, x: number, y: number): number[] => Array.from(m.rgba.slice((y * m.w + x) * STRIDE, (y * m.w + x) * STRIDE + STRIDE));
const solid = (w: number, h: number, x0: number, y0: number, x1: number, y1: number, rgb: readonly number[] = [120, 120, 120]): Uint8Array => {
  const rgba = new Uint8Array(w * h * STRIDE);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      rgba.set([rgb[0] ?? CLEAR, rgb[1] ?? CLEAR, rgb[2] ?? CLEAR, OPAQUE], (y * w + x) * STRIDE);
    }
  }
  return rgba;
};
const normalOf = (d: unknown) => {
  const r = bakeRecipeNormalMap(d, undefined, SEED, TILE);
  assert.equal(r.ok, true, JSON.stringify(r));
  if (!r.ok) {
    throw new Error("normal bake failed");
  }
  return r.normal;
};
test("A2-1f packs flat as (128, 128, 255, 255), outside as (0, 0, 0, 0), and returns a clamped buffer", () => {
  assert.equal(Math.round((0 * 0.5 + 0.5) * 255), FLAT_R);
  assert.equal(Math.round((1 * 0.5 + 0.5) * 255), OPAQUE);
  const one = bakeNormalMap({ w: 1, h: 1, rgba: new Uint8Array([10, 20, 30, OPAQUE]) });
  assert.deepEqual(Array.from(one.rgba), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
  assert.equal(one.rgba instanceof Uint8ClampedArray, true);
  const empty = bakeNormalMap({ w: 3, h: 2, rgba: new Uint8Array(3 * 2 * STRIDE) });
  assert.equal(empty.rgba.every((v) => v === CLEAR), true);
  const big = bakeNormalMap({ w: 40, h: 40, rgba: solid(40, 40, 2, 2, 37, 37) }, { lumaWeight: 0 });
  assert.deepEqual(px(big, 20, 20), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
  assert.deepEqual(px(big, 0, 0), [CLEAR, CLEAR, CLEAR, CLEAR]);
  assert.equal(NORMAL_LUMA_WEIGHT > 0, true);
});
test("A2-1f edge normals point outward: left R < 128, right R > 128, top G < 128, bottom G > 128", () => {
  const m = bakeNormalMap({ w: 16, h: 16, rgba: solid(16, 16, 3, 3, 12, 12) }, { lumaWeight: 0 });
  const left = px(m, 3, 8), right = px(m, 12, 8), top = px(m, 8, 3), bottom = px(m, 8, 12);
  assert.equal((left[0] ?? OPAQUE) < FLAT_R, true);
  assert.equal(left[1], FLAT_R);
  assert.equal((right[0] ?? CLEAR) > FLAT_R, true);
  assert.equal(right[1], FLAT_R);
  assert.equal((top[1] ?? OPAQUE) < FLAT_R, true);
  assert.equal(top[0], FLAT_R);
  assert.equal((bottom[1] ?? CLEAR) > FLAT_R, true);
  assert.equal(bottom[0], FLAT_R);
  for (let i = 0; i < 16 * 16; i++) {
    if ((m.rgba[i * STRIDE + 3] ?? CLEAR) !== CLEAR) {
      assert.equal(m.rgba[i * STRIDE + 3], OPAQUE);
      assert.equal((m.rgba[i * STRIDE + 2] ?? CLEAR) > FLAT_R, true);
    }
  }
});
test("A2-1f normalises Chamfer height per op region, so two touching ops keep their own edges", () => {
  const w = 16, h = 8, rgba = solid(w, h, 1, 1, 14, 6), owner = new Int16Array(w * h).fill(-1);
  for (let y = 1; y <= 6; y++) {
    for (let x = 1; x <= 14; x++) {
      owner[y * w + x] = x < 8 ? 0 : 1;
    }
  }
  const merged = bakeNormalMap({ w, h, rgba }, { lumaWeight: 0 }), split = bakeNormalMap({ w, h, rgba, owner }, { lumaWeight: 0 });
  assert.equal((px(merged, 7, 3)[0] ?? CLEAR) === FLAT_R, true);
  assert.equal((px(split, 7, 3)[0] ?? CLEAR) > FLAT_R, true);
  assert.equal((px(split, 8, 3)[0] ?? OPAQUE) < FLAT_R, true);
  const lone = new Uint8Array(STRIDE);
  lone.set([200, 10, 10, OPAQUE]);
  assert.deepEqual(px(bakeNormalMap({ w: 1, h: 1, rgba: lone, owner: new Int16Array([0]) }), 0, 0), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
  const outline = new Int16Array(w * h).fill(-1);
  const masked = bakeNormalMap({ w, h, rgba, owner: outline }, { lumaWeight: 0 });
  assert.equal(masked.rgba.every((v) => v === CLEAR), true);
});
test("A2-1f luminance raises height on brighter pixels and lumaWeight 0 disables the mix", () => {
  const w = 40, h = 40, rgba = solid(w, h, 2, 2, 37, 37, [40, 40, 40]);
  for (let y = 18; y <= 21; y++) {
    for (let x = 18; x <= 21; x++) {
      rgba.set([240, 240, 240, OPAQUE], (y * w + x) * STRIDE);
    }
  }
  const lit = bakeNormalMap({ w, h, rgba }), off = bakeNormalMap({ w, h, rgba }, { lumaWeight: 0 });
  assert.equal((px(lit, 17, 20)[0] ?? OPAQUE) < FLAT_R, true);
  assert.equal((px(lit, 22, 20)[0] ?? CLEAR) > FLAT_R, true);
  assert.deepEqual(px(off, 17, 20), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
  assert.deepEqual(px(off, 20, 20), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
});
test("A2-1f recipe normals ignore sel-out, AO, finish dither and the outer outline, and never mutate the document", () => {
  const ops = [{ op: "rect", mat: "bark", x: 6, y: 6, w: 10, h: 12, shade: { kind: "flat", step: 2 } }, { op: "rect", mat: "dirt", x: 8, y: 9, w: 4, h: 4, shade: { kind: "flat", step: 1 } }];
  const plain = doc(ops), finished = doc(ops, { finish: { selout: true, ao: { radius: 2 }, dither: "bayer4", outline: "ink" } });
  const before = JSON.stringify(finished);
  const a = normalOf(plain), b = normalOf(finished);
  assert.equal(same(a.rgba, b.rgba), true);
  assert.equal(JSON.stringify(finished), before);
  const seen = bakeRecipeInspect(finished, undefined, SEED, TILE);
  assert.equal(seen.ok, true);
  if (!seen.ok) {
    return;
  }
  let outline = 0;
  for (let i = 0; i < a.w * a.h; i++) {
    const alpha: number = seen.baked.rgba[i * STRIDE + 3] ?? CLEAR, owner = seen.attribution.opIndex[i] ?? NO_OWNER;
    if (alpha !== CLEAR && owner < 0) {
      outline += 1;
      assert.equal(b.rgba[i * STRIDE + 3], CLEAR);
    }
  }
  assert.equal(outline > 0, true);
  const baked = bakeRecipe(finished, undefined, SEED, TILE), inspect = bakeRecipeInspect(finished, undefined, SEED, TILE);
  assert.equal(baked.ok && inspect.ok, true);
  if (baked.ok && inspect.ok) {
    assert.equal(same(baked.baked.rgba, inspect.baked.rgba), true);
  }
});
test("A2-1f dome normals point outward, inputs stay unchanged, bad sizes throw, and the v1 moss-crate golden stays", () => {
  const dome = normalOf(doc([{ op: "ellipse", mat: "bark", cx: 12, cy: 14, rx: 7, ry: 7, shade: { kind: "flat", step: 3 } }]));
  assert.equal((px(dome, 5, 14)[0] ?? OPAQUE) < FLAT_R, true);
  assert.equal((px(dome, 18, 14)[0] ?? CLEAR) > FLAT_R, true);
  assert.equal((px(dome, 12, 7)[1] ?? OPAQUE) < FLAT_R, true);
  assert.equal((px(dome, 12, 20)[1] ?? CLEAR) > FLAT_R, true);
  const rgba = solid(8, 8, 1, 1, 6, 6), copy = rgba.slice(), owner = new Int16Array(64).fill(0), ownerCopy = owner.slice();
  const first = bakeNormalMap({ w: 8, h: 8, rgba, owner }), second = bakeNormalMap({ w: 8, h: 8, rgba, owner });
  assert.equal(same(rgba, copy), true);
  assert.equal(same(new Uint8Array(owner.buffer), new Uint8Array(ownerCopy.buffer)), true);
  assert.equal(same(first.rgba, second.rgba), true);
  assert.throws(() => bakeNormalMap({ w: 0, h: 4, rgba: new Uint8Array(0) }), RangeError);
  assert.throws(() => bakeNormalMap({ w: 257, h: 1, rgba: new Uint8Array(257 * STRIDE) }), RangeError);
  assert.throws(() => bakeNormalMap({ w: 2, h: 2, rgba: new Uint8Array(STRIDE) }), RangeError);
  assert.throws(() => bakeNormalMap({ w: 2, h: 2, rgba: new Uint8Array(4 * STRIDE), owner: new Int16Array(3) }), RangeError);
  const bad = bakeRecipeNormalMap({ kind: "nope" }, undefined, SEED, TILE);
  assert.equal(bad.ok, false);
  const moss = bakeRecipe(MOSS, undefined, SEED, TILE);
  assert.equal(moss.ok, true);
  if (moss.ok) {
    assert.equal(sha(moss.baked.rgba), MOSS_SHA);
  }
  const mossNormal = normalOf(MOSS);
  assert.equal(mossNormal.rgba.length, mossNormal.w * mossNormal.h * STRIDE);
});
