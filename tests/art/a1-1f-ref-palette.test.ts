import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { REF_PALETTE_DEFAULTS, bakeRecipe, bakeRecipeInspect, downscaleRef, extractRefPalette, guideMask, rgbToLab, sha256Hex, type ArtRecipe, type RefPixels } from "../../src/art/index.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const ZERO = 0, OPAQUE = 255, STRIDE = 4, HEX = /^#[0-9a-f]{6}$/, NO_STOP = "";
const HUES: readonly (readonly number[])[] = [[200, 40, 40], [40, 160, 60], [40, 70, 190], [220, 190, 40], [150, 60, 170], [40, 180, 180], [230, 230, 230], [30, 30, 30]];
const NO_HUE: readonly number[] = [];
function img(w: number, h: number, fn: (x: number, y: number) => readonly number[]): RefPixels {
  const rgba = new Uint8Array(Math.max(ZERO, w * h) * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) rgba.set(fn(x, y), (y * w + x) * STRIDE);
  }
  return { w, h, rgba };
}
const synth = (): RefPixels => img(64, 64, (x, y) => {
  const c = HUES[(Math.floor(x / 8) + Math.floor(y / 16)) % HUES.length] ?? NO_HUE, k = 0.6 + 0.4 * ((y % 16) / 15);
  return [(c[0] ?? ZERO) * k, (c[1] ?? ZERO) * k, (c[2] ?? ZERO) * k, x > 4 && x < 60 && y > 4 && y < 60 ? OPAQUE : ZERO];
});
const lumaOf = (hex: string): number => rgbToLab(Number.parseInt(hex.slice(1, 3), 16), Number.parseInt(hex.slice(3, 5), 16), Number.parseInt(hex.slice(5, 7), 16))[0];
test("A1-1f moss-crate bakes unchanged and the pure SHA-256 matches node:crypto", () => {
  for (const tile of [32, 48]) {
    const seen = bakeRecipeInspect(MOSS, undefined, 11, tile), plain = bakeRecipe(MOSS, undefined, 11, tile);
    assert.ok(seen.ok);
    assert.ok(plain.ok);
    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
  }
  const moss = bakeRecipe(MOSS, undefined, 11, 32);
  assert.ok(moss.ok);
  assert.equal(createHash("sha256").update(moss.baked.rgba).digest("hex"), MOSS_SHA);
  const pattern = new Uint8Array(1000);
  for (let i = ZERO; i < pattern.length; i++) pattern[i] = (i * 7) & 255;
  for (const bytes of [new Uint8Array(ZERO), new TextEncoder().encode("abc"), pattern, moss.baked.rgba]) assert.equal(sha256Hex(bytes), createHash("sha256").update(bytes).digest("hex"));
});
test("A1-1f a fixed synthetic reference yields fixed ramps, 4 to 6 of them, each with 4 or 5 sorted stops and a nearest project ramp", () => {
  const px = synth(), before = px.rgba.slice(), got = extractRefPalette(px);
  assert.deepEqual(px.rgba, before);
  assert.deepEqual(extractRefPalette(synth()), got);
  assert.equal(got.kind, "palette-extract");
  assert.equal(got.method, "median-cut-lab");
  assert.equal(got.source.hash, createHash("sha256").update(px.rgba).digest("hex"));
  assert.deepEqual([got.source.w, got.source.h, got.sampleStep], [64, 64, 1]);
  assert.ok(got.ramps.length >= REF_PALETTE_DEFAULTS.rampsMin && got.ramps.length <= REF_PALETTE_DEFAULTS.rampsMax);
  assert.deepEqual(got.notes, []);
  let share = ZERO;
  for (const r of got.ramps) {
    assert.match(r.id, /^r[0-5]$/);
    assert.ok(r.stops.length === REF_PALETTE_DEFAULTS.stopsMin || r.stops.length === REF_PALETTE_DEFAULTS.stopsMax);
    for (const s of r.stops) assert.match(s, HEX);
    for (let i = 1; i < r.stops.length; i++) assert.ok(lumaOf(r.stops[i] ?? NO_STOP) >= lumaOf(r.stops[i - 1] ?? NO_STOP));
    assert.ok(r.nearest.ramp.length > ZERO && Number.isFinite(r.nearest.deltaE));
    share += r.confidence;
  }
  assert.ok(Math.abs(share - 1) < 1e-9);
  for (let i = 1; i < got.ramps.length; i++) assert.ok((got.ramps[i - 1]?.confidence ?? ZERO) >= (got.ramps[i]?.confidence ?? ZERO));
});
test("A1-1f the bounded downscale never exceeds 128 on the long side, and fewer than 4 colours give fewer ramps with an info note", () => {
  for (const [w, h] of [[300, 200], [129, 10], [128, 128], [1000, 3], [7, 513]] as const) {
    const d = downscaleRef(img(w, h, (x, y) => [x & 255, y & 255, (x + y) & 255, OPAQUE]));
    assert.ok(Math.max(d.w, d.h) <= REF_PALETTE_DEFAULTS.maxSide);
    assert.equal(d.sampleStep, Math.max(1, Math.ceil(Math.max(w, h) / REF_PALETTE_DEFAULTS.maxSide)));
    assert.equal(d.rgba.length, d.w * d.h * STRIDE);
  }
  const big = extractRefPalette(img(300, 200, (x, y) => [x & 255, y & 255, (x + y) & 255, OPAQUE]));
  assert.equal(big.sampleStep, 3);
  const two = extractRefPalette(img(16, 16, (x) => (x < 8 ? [255, ZERO, ZERO, OPAQUE] : [ZERO, ZERO, 255, OPAQUE])));
  assert.equal(two.ramps.length, 2);
  assert.deepEqual(two.notes, ["paletteExtractFewColors"]);
  const one = extractRefPalette(img(8, 8, () => [90, 140, 60, OPAQUE]));
  assert.equal(one.ramps.length, 1);
});
test("A1-1f the 24x28 underlay follows foreground area coverage and degenerate or oversized sources stay bounded", () => {
  const px = synth(), mask = guideMask(px);
  assert.equal(mask.length, REF_PALETTE_DEFAULTS.guideH);
  for (const row of mask) assert.match(row, /^[01]{24}$/);
  assert.deepEqual(extractRefPalette(px).underlay, { w: 24, h: 28, alpha: REF_PALETTE_DEFAULTS.underlayAlpha, mask });
  assert.equal(mask[0], "0".repeat(24));
  assert.ok(mask.join("").includes("1"));
  const full = guideMask(img(24, 28, () => [1, 2, 3, OPAQUE]));
  assert.ok(full.every((row) => row === "1".repeat(24)));
  const half = guideMask(img(48, 28, (x) => [1, 2, 3, x < 24 ? OPAQUE : ZERO]));
  assert.ok(half.every((row) => row === "1".repeat(12) + "0".repeat(12)));
  for (const bad of [{ w: 0, h: 5, rgba: new Uint8Array(ZERO) }, { w: 5, h: 0, rgba: new Uint8Array(ZERO) }, { w: 4, h: 4, rgba: new Uint8Array(3) }, { w: 4097, h: 1, rgba: new Uint8Array(ZERO) }, img(6, 6, () => [9, 9, 9, ZERO])]) {
    const got = extractRefPalette(bad);
    assert.equal(got.ramps.length, ZERO);
    assert.equal(got.underlay.mask.length, 28);
    assert.ok(got.underlay.mask.every((row) => row === "0".repeat(24)));
    if (bad.w !== 6) {
      assert.equal(downscaleRef(bad).w, ZERO);
    }
  }
});
