import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  DEBUG_PANEL_DEFAULTS, NO_SHIFT, bakeRecipe, bakeRecipeInspect, bakeRecipeSeamlessTile,
  deriveVaryShift, lintRecipe, mulberry32, paletteLockPixels, pickVariant,
  recipeCanonicalHash, rollVariants, tileSeam, validateArtRecipe, variantSeed,
} from "../../src/art/index.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const NO_VEC: readonly [number, readonly [number, number, number]] = [0, [0, 0, 0]];
const TILE = 32, ZERO = 0, STRIDE = 4, ALPHA = 3, SEED_PROBE = 7, SEAMLESS_SEED = 5;
const MOSS = JSON.parse(readFileSync(join(ROOT, "data/recipes/moss-crate@1.json"), "utf8")) as Record<string, unknown>;
const LANTERN = JSON.parse(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"), "utf8")) as Record<string, unknown>;
const LANTERN_SHA = "a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8";
const CN038_VECTORS: readonly (readonly [number, readonly [number, number, number]])[] = [
  [579304887, [2229262207, 2041592542, 3898099608]], [2103023141, [1581644207, 1688439312, 456122127]],
  [4000331814, [4056875948, 1937851906, 699854619]], [154446453, [3961266686, 1536702202, 3759094224]],
];
const alphaMask = (rgba: Uint8Array): number[] => {
  const out: number[] = [];
  for (let i = ALPHA; i < rgba.length; i += STRIDE) out.push((rgba[i] ?? ZERO) > ZERO ? 1 : ZERO);
  return out;
};
const v2ShiftDoc = (shift: number | undefined, seamless = false): Record<string, unknown> => ({
  kind: "art-recipe", formatVersion: 2, id: "shift-probe", version: 1, name: "Shift Probe", size: { w: 16, h: 16 }, foot: [8, 15],
  materials: { stone: "stone", roof: "roof_slate" },
  params: { a: { type: "int", default: 1, min: 0, max: 3 }, b: { type: "int", default: 0, min: 0, max: 2 } },
  ...(shift === undefined ? {} : { vary: { params: { b: [0, 2], a: [0, 3] }, shift } }),
  ...(seamless ? { tile: { seamless: true, variants: 1 } } : {}),
  finish: { dither: "bayer4", outline: "tinted" },
  ops: [
    { op: "rect", id: "body", mat: "$stone", x: 2, y: 2, w: 12, h: 12, shade: { kind: "flat", step: 3, noise: { kind: "vnoise", scale: 2, amp: 0.25 } } },
    { op: "rect", id: "top", mat: "$roof", x: 4, y: 4, w: 8, h: 8, shade: { kind: "flat", step: 3, texture: "shingle" } },
  ],
});

test("A2-1k CN-038 Mulberry32 vector for moss-crate@1 slots 0..3 and v1 byte-identity", () => {
  const hash = recipeCanonicalHash(MOSS), roll = rollVariants(MOSS, undefined, ZERO, TILE);
  assert.equal(roll.ok, true);
  if (!roll.ok) return;
  for (let s = ZERO; s < DEBUG_PANEL_DEFAULTS.variantsCount; s++) {
    const [wantSeed, wantDraws] = CN038_VECTORS[s] ?? NO_VEC;
    const gotSeed = variantSeed(hash, ZERO, s), next = mulberry32(gotSeed);
    assert.equal(gotSeed, wantSeed);
    assert.deepEqual([next(), next(), next()], wantDraws);
    assert.equal(roll.variants[s]?.seed, wantSeed);
    assert.deepEqual(roll.variants[s]?.params, {});
  }
  const b1 = bakeRecipe(MOSS, undefined, ZERO, TILE), b2 = bakeRecipeInspect(MOSS, undefined, ZERO, TILE);
  assert.equal(b1.ok && b2.ok, true);
  if (!b1.ok || !b2.ok) return;
  assert.deepEqual(b1.baked.rgba, b2.baked.rgba);
});

test("A2-1k preview variant and re-bake from saved {seed, params} produce byte-identical RGBA", () => {
  const snap = JSON.stringify(LANTERN), caller = { height: 0 }, roll = rollVariants(LANTERN, caller, ZERO, TILE);
  assert.equal(roll.ok, true);
  if (!roll.ok) return;
  assert.equal(roll.variants.length, DEBUG_PANEL_DEFAULTS.variantsCount);
  for (const item of roll.variants) {
    const pick = pickVariant(roll, item.slot);
    assert.notEqual(pick, null);
    if (pick === null) continue;
    const rebake = bakeRecipe(LANTERN, pick.params, pick.seed, TILE), inspect = bakeRecipeInspect(LANTERN, pick.params, pick.seed, TILE);
    assert.equal(rebake.ok && inspect.ok, true);
    if (!rebake.ok || !inspect.ok) continue;
    assert.deepEqual(rebake.baked.rgba, item.rgba);
    assert.deepEqual(inspect.baked.rgba, item.rgba);
    assert.equal(item.rgba.byteLength, item.w * item.h * STRIDE);
  }
  assert.equal(JSON.stringify(LANTERN), snap);
  assert.deepEqual(caller, { height: 0 });
});

test("A2-1k shift 0 and shift absent are byte-identical to pre-slice v2 bake", () => {
  const plain = v2ShiftDoc(undefined), zero = v2ShiftDoc(ZERO);
  assert.deepEqual([deriveVaryShift(plain, SEED_PROBE), deriveVaryShift(zero, SEED_PROBE)], [NO_SHIFT, NO_SHIFT]);
  const a = bakeRecipe(plain, undefined, SEED_PROBE, TILE), b = bakeRecipe(zero, undefined, SEED_PROBE, TILE);
  assert.equal(a.ok && b.ok, true);
  if (!a.ok || !b.ok) return;
  assert.deepEqual(a.baked.rgba, b.baked.rgba);
});

test("A2-1k shift > 0 moves only pattern origins while silhouette, foot, and shadow stay put", () => {
  const off = v2ShiftDoc(ZERO), on = v2ShiftDoc(2);
  let foundSeed = -1;
  for (let sd = ZERO; sd < 32; sd++) {
    const sh = deriveVaryShift(on, sd);
    if (sh.dx !== ZERO || sh.dy !== ZERO) {
      foundSeed = sd;
      break;
    }
  }
  assert.notEqual(foundSeed, -1);
  const a = bakeRecipe(off, undefined, foundSeed, TILE), b = bakeRecipe(on, undefined, foundSeed, TILE);
  assert.equal(a.ok && b.ok, true);
  if (!a.ok || !b.ok) return;
  assert.deepEqual(alphaMask(a.baked.rgba), alphaMask(b.baked.rgba));
  assert.deepEqual([a.baked.foot, a.baked.shadow], [b.baked.foot, b.baked.shadow]);
  assert.notDeepEqual(a.baked.rgba, b.baked.rgba);
});

test("A2-1k seamless tile adds vary.shift before wrap and keeps tileSeam delta 0", () => {
  const got = bakeRecipeSeamlessTile(v2ShiftDoc(2, true), undefined, SEAMLESS_SEED, TILE, { c: 1, r: 2 });
  assert.equal(got.ok, true);
  if (!got.ok || got.tile === null) return;
  const seam = tileSeam(got.tile, true);
  assert.deepEqual([seam.delta, seam.level], [ZERO, "pass"]);
});

test("A2-1k validator enforces CN-038 vary rules (recipeInvalid and recipeOverBudget)", () => {
  const bads = [
    { ...v2ShiftDoc(1), vary: { params: { nope: [0, 1] }, shift: 1 } },
    { ...v2ShiftDoc(1), vary: { params: { a: [0, 9] }, shift: 1 } },
    { ...v2ShiftDoc(1), vary: { params: { a: [2, 1] }, shift: 1 } },
    { ...v2ShiftDoc(1), vary: { shift: 5 } },
    { ...v2ShiftDoc(1), vary: { shift: 1, extra: true } },
  ];
  for (const d of bads) {
    const r = validateArtRecipe(d);
    assert.equal(r.ok ? "ok" : r.code, "recipeInvalid");
  }
  const manyP: Record<string, unknown> = {}, manyV: Record<string, unknown> = {};
  for (let i = ZERO; i < 17; i++) {
    manyP["p" + String(i)] = { type: "int", default: ZERO, min: ZERO, max: 2 };
    manyV["p" + String(i)] = [ZERO, 2];
  }
  const over = validateArtRecipe({ ...v2ShiftDoc(1), params: manyP, vary: { params: manyV, shift: 1 } });
  assert.equal(over.ok ? "ok" : over.code, "recipeOverBudget");
});

test("A2-1k shipped v2 starter stone-lantern@1 passes validate, lint, palette lock, and Roll 4 diversity", () => {
  assert.equal(createHash("sha256").update(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"))).digest("hex"), LANTERN_SHA);
  assert.equal(validateArtRecipe(LANTERN).ok && readRecipeDoc(LANTERN, "stone-lantern", 1).ok, true);
  const seen = bakeRecipeInspect(LANTERN, undefined, ZERO, TILE);
  assert.equal(seen.ok, true);
  if (!seen.ok) return;
  assert.deepEqual(paletteLockPixels(seen.baked, seen.attribution), []);
  const lint = lintRecipe(LANTERN, { seed: ZERO, tile: TILE });
  assert.equal(lint.ok, true);
  assert.deepEqual(lint.ok ? lint.checks.filter((c) => c.level === "fail") : null, []);
  const roll = rollVariants(LANTERN, undefined, ZERO, TILE);
  assert.equal(roll.ok, true);
  if (!roll.ok) return;
  assert.equal(new Set(roll.variants.map((v) => Buffer.from(v.rgba).toString("hex"))).size, DEBUG_PANEL_DEFAULTS.variantsCount);
  assert.equal(new Set(roll.variants.map((v) => v.params["height"])).size >= 2 && new Set(roll.variants.map((v) => v.params["tint"])).size >= 2, true);
});
