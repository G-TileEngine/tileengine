import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipe, bakeRecipeInspect, bakeRecipeSeamlessTile, bakeSeamlessTile, LINT_SEAM_DELTA_MAX, TILE_VARIANTS, tileSeam, tileVariant, torusNoise, type ArtRecipe } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", TILE = 32, STRIDE = 4, OPAQUE = 255;
const COUNT_ZERO = 0, BAD_DIM = 0, BAD_SEAM = -1;
const SIZES: readonly (readonly [number, number])[] = [[16, 16], [24, 16], [32, 32], [16, 24]];
const SEEDS: readonly number[] = [0, 7, 123];
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const hex = (b: ArrayLike<number>): string => Buffer.from(Array.from(b)).toString("hex");
const doc = (extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "tile-test", version: 1, name: "Tile Test", size: { w: 24, h: 16 }, ops: [{ op: "rect", mat: "dirt", x: 0, y: 0, w: 24, h: 16, shade: { kind: "flat", step: 2 } }], ...extra });
function field(tile: { readonly w: number; readonly h: number; readonly rgba: Uint8Array }, cols: number, rows: number): { w: number; h: number; rgba: Uint8Array } {
  const w = tile.w * cols, h = tile.h * rows, rgba = new Uint8Array(w * h * STRIDE);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const si = ((y % tile.h) * tile.w + (x % tile.w)) * STRIDE;
      rgba.set(tile.rgba.slice(si, si + STRIDE), (y * w + x) * STRIDE);
    }
  }
  return { w, h, rgba };
}
const at = (f: { readonly w: number; readonly rgba: Uint8Array }, x: number, y: number): number[] => Array.from(f.rgba.slice((y * f.w + x) * STRIDE, (y * f.w + x) * STRIDE + STRIDE));

test("A2-1g torus noise repeats exactly every W across and H down, for whole and fractional samples", () => {
  for (const [w, h] of SIZES) {
    for (const seed of SEEDS) {
      for (let y = -h; y < 2 * h; y++) {
        for (let x = -w; x < 2 * w; x++) {
          const n = torusNoise(x, y, w, h, seed);
          assert.equal(torusNoise(x + w, y, w, h, seed), n);
          assert.equal(torusNoise(x, y + h, w, h, seed), n);
          assert.equal(torusNoise(x + 0.5, y + 0.25, w, h, seed), torusNoise(x + 0.5 + w, y + 0.25 - h, w, h, seed));
          assert.ok(n >= 0 && n <= 1);
        }
      }
      assert.equal(torusNoise(1, 1, w, h, seed, { kind: "vnoise" }), torusNoise(1 + w, 1 + h, w, h, seed, { kind: "vnoise" }));
    }
  }
});

test("A2-1g seamless bakes repeat across tile joins: the pixel past the right or bottom edge equals column or row 0", () => {
  for (const [w, h] of SIZES) {
    for (const seed of SEEDS) {
      const tile = bakeSeamlessTile({ w, h, seed }), f = field(tile, 3, 3);
      for (let y = 0; y < f.h; y++) {
        assert.deepEqual(at(f, w, y), at(f, 0, y));
        assert.deepEqual(at(f, 2 * w, y), at(f, 0, y));
      }
      for (let x = 0; x < f.w; x++) {
        assert.deepEqual(at(f, x, h), at(f, x, 0));
        assert.deepEqual(at(f, x, 2 * h), at(f, x, 0));
      }
      assert.ok(Array.from({ length: w * h }, (_, i) => tile.rgba[i * STRIDE + STRIDE - 1]).every((a) => a === OPAQUE));
      assert.ok(new Set(Array.from({ length: w * h }, (_, i) => hex(tile.rgba.slice(i * STRIDE, i * STRIDE + 3)))).size >= 2, "tile is not flat");
    }
  }
});

test("A2-1g tileSeam is exactly 0 across the wrap for every seamless size, seed and variant, and fails a broken wrap only when declared", () => {
  assert.equal(LINT_SEAM_DELTA_MAX, 0);
  for (const [w, h] of SIZES) {
    for (const seed of SEEDS) {
      for (let variant = 0; variant < TILE_VARIANTS; variant++) {
        const tile = bakeSeamlessTile({ w, h, seed, variant }), before = hex(tile.rgba);
        assert.deepEqual(tileSeam(tile, true), { id: "tileSeam", delta: 0, limit: 0, level: "pass" });
        assert.deepEqual(tile.sample(w, h), at(tile, 0, 0));
        assert.equal(hex(tile.rgba), before);
      }
    }
  }
  const tile = bakeSeamlessTile({ w: 8, h: 5, seed: 3 }), brokenX = tile.rgba.slice();
  brokenX[3] = 0;
  assert.deepEqual(tileSeam({ ...tile, rgba: brokenX }, true), { id: "tileSeam", delta: 255, limit: 0, level: "fail" });
  const bottom = { ...tile, sample: (x: number, y: number) => y === tile.h && x === 4 ? [0, 0, 0, 0] : tile.sample(x, y) };
  assert.equal(tileSeam(bottom, true).level, "fail");
  assert.equal(tileSeam(bottom).level, "pass");
  assert.deepEqual(tileSeam(bakeSeamlessTile({ w: 1, h: 1 })), { id: "tileSeam", delta: 0, limit: 0, level: "pass" });
  const recipe = bakeRecipeSeamlessTile(doc({ tile: { seamless: true } }), undefined, 3, TILE);
  assert.equal(recipe.ok && recipe.tile !== null ? tileSeam(recipe.tile, true).delta : BAD_SEAM, 0);
});

test("A2-1g TILE_VARIANTS is 4, bakes are deterministic, and the 4 micro-variants differ while each repeats across joins", () => {
  assert.equal(TILE_VARIANTS, 4);
  for (const [w, h] of SIZES) {
    for (const seed of SEEDS) {
      const seen = new Set<string>();
      for (let v = 0; v < TILE_VARIANTS; v++) {
        const a = bakeSeamlessTile({ w, h, seed, variant: v }), b = bakeSeamlessTile({ w, h, seed, variant: v });
        assert.equal(hex(a.rgba), hex(b.rgba));
        assert.equal(a.seed, seed + v);
        assert.equal(a.variant, v);
        const f = field(a, 2, 2);
        assert.deepEqual(at(f, w, 3), at(f, 0, 3));
        assert.deepEqual(at(f, 3, h), at(f, 3, 0));
        seen.add(hex(a.rgba));
      }
      assert.equal(seen.size, TILE_VARIANTS);
    }
  }
});

test("A2-1g tileVariant is deterministic, stays in range, and covers all 4 variants over a field", () => {
  for (const seed of SEEDS) {
    const counts = [0, 0, 0, 0];
    for (let r = -4; r < 12; r++) {
      for (let c = -4; c < 12; c++) {
        const v = tileVariant(c, r, seed);
        assert.equal(tileVariant(c, r, seed), v);
        assert.ok(v >= 0 && v < 4 && Number.isInteger(v));
        counts[v] = (counts[v] ?? COUNT_ZERO) + 1;
        for (let n = 1; n <= 4; n++) {
          assert.ok(tileVariant(c, r, seed, n) < n);
        }
      }
    }
    for (const n of counts) {
      assert.ok(n > 0, "every variant appears");
    }
  }
  assert.equal(tileVariant(2, 3, 0, 1), 0);
});

test("A2-1g recipe entry keeps the non-seamless path byte-identical, reads filed tile flags, refuses bad input, and keeps the v1 golden", () => {
  const plain = doc(), off = doc({ tile: { seamless: false, variants: 4 } });
  for (const d of [plain, off, MOSS]) {
    const base = bakeRecipe(d, undefined, 3, TILE), got = bakeRecipeSeamlessTile(d, undefined, 3, TILE, { c: 5, r: 2 });
    assert.equal(base.ok, true);
    assert.equal(got.ok, true);
    if (base.ok && got.ok) {
      assert.equal(got.seamless, false);
      assert.equal(got.tile, null);
      assert.equal(hex(got.baked.baked.rgba), hex(base.baked.rgba));
      const seen = bakeRecipeInspect(d, undefined, 3, TILE);
      assert.equal(seen.ok && hex(seen.baked.rgba), hex(base.baked.rgba));
    }
  }
  const on = doc({ tile: { seamless: true, variants: 4 } }), snap = JSON.stringify(on);
  const seen = new Set<string>(), picks = new Set<number>();
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const got = bakeRecipeSeamlessTile(on, undefined, 3, TILE, { c, r });
      assert.equal(got.ok, true);
      if (got.ok && got.tile !== null) {
        assert.equal(got.seamless, true);
        assert.equal(got.variant, tileVariant(c, r, 3, 4));
        assert.equal(got.tile.w, 24);
        assert.equal(got.tile.h, 16);
        assert.equal(hex(got.tile.rgba), hex(bakeSeamlessTile({ w: 24, h: 16, seed: 3, variant: got.variant, mat: "dirt" }).rgba));
        seen.add(hex(got.tile.rgba));
        picks.add(got.variant);
      }
    }
  }
  assert.equal(JSON.stringify(on), snap);
  assert.equal(picks.size, 4);
  assert.equal(seen.size, 4);
  const one = bakeRecipeSeamlessTile(doc({ tile: { seamless: true } }), undefined, 3, TILE, { c: 4, r: 1 });
  assert.equal(one.ok && one.variant, 0);
  assert.equal(bakeRecipeSeamlessTile({ kind: "nope" }, undefined, 0, TILE).ok, false);
  assert.equal(bakeRecipeSeamlessTile(doc({ tile: { seamless: true, variants: 9 } }), undefined, 0, TILE).ok, false);
  for (const [w, h] of [[0, 4], [4, 0], [257, 4], [4, 2.5], [-1, 3]]) {
    assert.throws(() => bakeSeamlessTile({ w: w ?? BAD_DIM, h: h ?? BAD_DIM }), RangeError);
    assert.throws(() => torusNoise(0, 0, w ?? BAD_DIM, h ?? BAD_DIM, 0), RangeError);
  }
  assert.throws(() => bakeSeamlessTile({ w: 8, h: 8, variant: 4 }), RangeError);
  assert.throws(() => bakeSeamlessTile({ w: 8, h: 8, mat: "no-such-ramp" }), RangeError);
  assert.throws(() => bakeSeamlessTile({ w: 8, h: 8, scale: 0 }), RangeError);
  assert.throws(() => tileVariant(0.5, 0, 0), RangeError);
  assert.throws(() => tileVariant(0, 0, 0, 5), RangeError);
  assert.throws(() => tileSeam({ w: 2, h: 2, rgba: new Uint8Array(3), sample: () => [] }), RangeError);
  const moss = bakeRecipe(MOSS, undefined, 0, TILE);
  assert.equal(moss.ok && sha(moss.baked.rgba), MOSS_SHA);
});
