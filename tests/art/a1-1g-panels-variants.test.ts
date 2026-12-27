import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { DEBUG_PANEL_DEFAULTS, bakeRecipe, canonicalJson, debugPanels, mulberry32, panelLintOverlay, panelOnionFoot, panelOpId, panelSilhouette, panelStageZoom, panelValueCheck, pickVariant, recipeCanonicalHash, rollVariants, variantSeed, type ArtRecipe, type PanelPixels } from "../../src/art/index.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(root + "data/recipes/moss-crate@1.json", "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", MOSS_JCS = "48148adc285cee0a9b20347f9a6a3949f52088f88ac79d672ad30b6d4913ab0b";
const SLOT_SEEDS: readonly number[] = [579304887, 2103023141, 4000331814, 154446453];
const MULBERRY: readonly (readonly number[])[] = [[2229262207, 2041592542, 3898099608], [1581644207, 1688439312, 456122127], [4056875948, 1937851906, 699854619], [3961266686, 1536702202, 3759094224]];
const ZERO = 0, OPAQUE = 255, STRIDE = 4, NO_SEED = 0;
function img(w: number, h: number, fn: (x: number, y: number) => readonly number[]): PanelPixels {
  const rgba = new Uint8Array(Math.max(ZERO, w * h) * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) rgba.set(fn(x, y), (y * w + x) * STRIDE);
  }
  return { w, h, rgba };
}
const at = (p: { readonly w: number; readonly rgba: Uint8Array }, x: number, y: number): number[] => [...p.rgba.slice((y * p.w + x) * STRIDE, (y * p.w + x) * STRIDE + STRIDE)];
const mossBake = (seed: number) => {
  const b = bakeRecipe(MOSS, undefined, seed, 32);
  assert.ok(b.ok);
  return b.baked;
};
test("A1-1g moss-crate bakes unchanged and the canonical hash matches the JCS vector", () => {
  assert.equal(createHash("sha256").update(mossBake(11).rgba).digest("hex"), MOSS_SHA);
  assert.equal(recipeCanonicalHash(MOSS), MOSS_JCS);
  assert.equal(recipeCanonicalHash({ b: 1, a: [true, null, "x"] }), createHash("sha256").update("{\"a\":[true,null,\"x\"],\"b\":1}").digest("hex"));
  assert.equal(canonicalJson({ z: undefined, a: 1 }), "{\"a\":1}");
});
test("A1-1g the 4 UX panels have the expected sizes and colours", () => {
  const b = mossBake(11), px = { w: b.w, h: b.h, rgba: b.rgba }, before = b.rgba.slice();
  const panels = debugPanels(px, b.foot);
  assert.deepEqual(panels.map((p) => p.id), ["silhouette", "valueCheck", "stageZoom", "onionFoot"]);
  assert.deepEqual(panels.map((p) => [p.w, p.h]), [[b.w, b.h], [b.w, b.h], [b.w * 5 + 1, b.h * 4], [b.w, b.h]]);
  assert.deepEqual(b.rgba, before);
  const sil = panelSilhouette(px), val = panelValueCheck(px);
  const greys = new Set<string>();
  let black = ZERO;
  for (let y = ZERO; y < b.h; y++) {
    for (let x = ZERO; x < b.w; x++) {
      const s = at(sil, x, y);
      assert.equal(s[3], OPAQUE);
      if (px.rgba[(y * b.w + x) * STRIDE + 3] !== ZERO) {
        assert.deepEqual(s, [ZERO, ZERO, ZERO, OPAQUE]);
        black++;
        const v = at(val, x, y);
        assert.equal(v[0], v[1]);
        greys.add(v.join(","));
      } else {
        assert.deepEqual(s, [242, 238, 240, OPAQUE]);
      }
    }
  }
  assert.ok(black > ZERO);
  for (const g of greys) assert.ok(["48,48,48,255", "128,128,128,255", "220,220,220,255"].includes(g));
  const zoom = panelStageZoom(px);
  for (let y = ZERO; y < b.h; y++) {
    for (let x = ZERO; x < b.w; x++) {
      const src = at(px, x, y), one = at(zoom, x, y);
      if (src[3] !== ZERO) {
        assert.deepEqual(one, [src[0], src[1], src[2], OPAQUE]);
      }
      for (let dy = ZERO; dy < 4; dy++) {
        for (let dx = ZERO; dx < 4; dx++) {
          const big = at(zoom, b.w + 1 + x * 4 + dx, y * 4 + dy);
          if (src[3] !== ZERO) {
            assert.deepEqual(big, [src[0], src[1], src[2], OPAQUE]);
          }
        }
      }
    }
  }
  assert.deepEqual(at(zoom, b.w, ZERO), [94, 122, 38, OPAQUE]);
});
test("A1-1g the onion panel draws the foot crosshair and tinted adjacent frames, and degenerate inputs stay bounded", () => {
  const cur = img(5, 5, (x, y) => (x === 2 && y === 2 ? [10, 200, 10, OPAQUE] : [ZERO, ZERO, ZERO, ZERO]));
  const prev = img(5, 5, (x, y) => (x === 1 && y === 2 ? [10, 10, 10, OPAQUE] : [ZERO, ZERO, ZERO, ZERO]));
  const on = panelOnionFoot(cur, [2, 4], { prev });
  assert.deepEqual(at(on, 2, 2), [208, 58, 46, OPAQUE]);
  assert.deepEqual(at(on, 2, 0), [208, 58, 46, OPAQUE]);
  assert.deepEqual(at(on, 0, 4), [208, 58, 46, OPAQUE]);
  const g = at(on, 1, 2);
  assert.ok((g[0] ?? ZERO) > (g[1] ?? ZERO) && g[3] === OPAQUE);
  assert.deepEqual(at(on, 4, 0), [ZERO, ZERO, ZERO, ZERO]);
  const off = panelOnionFoot(cur, [99, 99]);
  assert.deepEqual(at(off, 2, 2), [10, 200, 10, OPAQUE]);
  for (const bad of [{ w: 0, h: 3, rgba: new Uint8Array(ZERO) }, { w: 3, h: 0, rgba: new Uint8Array(ZERO) }, { w: 4, h: 4, rgba: new Uint8Array(3) }, { w: 257, h: 1, rgba: new Uint8Array(ZERO) }]) {
    for (const p of debugPanels(bad, [0, 0])) assert.deepEqual([p.w, p.h, p.rgba.length], [ZERO, ZERO, ZERO]);
    assert.equal(panelLintOverlay(bad, [{ x: 0, y: 0 }]).w, ZERO);
  }
  const ids = panelOpId({ w: 2, h: 1, opIndex: Int16Array.from([-1, 3]) });
  assert.deepEqual(at(ids, 0, 0), [ZERO, ZERO, ZERO, ZERO]);
  assert.equal(at(ids, 1, 0)[3], OPAQUE);
  assert.deepEqual(panelOpId({ w: 2, h: 1, opIndex: Int16Array.from([-1, 3]) }), ids);
  assert.equal(panelOpId({ w: 3, h: 3, opIndex: new Int16Array(2) }).w, ZERO);
  const over = panelLintOverlay(cur, [{ x: 2, y: 2 }, { x: 9, y: 9 }, { x: -1, y: 0 }]);
  assert.deepEqual(at(over, 2, 2), [232, 106, 154, OPAQUE]);
});
test("A1-1g Roll 4 returns exactly 4 deterministic candidates with the contract slot seeds and never mutates the recipe", () => {
  const before = JSON.stringify(MOSS), roll = rollVariants(MOSS, { moss: 1 }, ZERO, 32);
  assert.ok(roll.ok);
  assert.equal(JSON.stringify(MOSS), before);
  assert.equal(roll.canonicalHash, MOSS_JCS);
  assert.equal(roll.variants.length, DEBUG_PANEL_DEFAULTS.variantsCount);
  assert.deepEqual(roll.variants.map((v) => v.seed), SLOT_SEEDS);
  assert.deepEqual(rollVariants(MOSS, { moss: 1 }, undefined, 32), roll);
  for (const [slot, v] of roll.variants.entries()) {
    assert.equal(v.slot, slot);
    assert.equal(variantSeed(MOSS_JCS, ZERO, slot), SLOT_SEEDS[slot]);
    const next = mulberry32(v.seed);
    assert.deepEqual([next(), next(), next()], MULBERRY[slot]);
    assert.deepEqual(v.rgba, mossBake(v.seed).rgba);
    assert.deepEqual(v.params, { moss: 1 });
    assert.equal(typeof v.keeper, "boolean");
  }
  const pick = pickVariant(roll, 2);
  assert.deepEqual(pick, { seed: SLOT_SEEDS[2] ?? NO_SEED, params: { moss: 1 } });
  assert.equal(pickVariant(roll, 4), null);
  const bad = rollVariants({ kind: "nope" }, undefined, ZERO, 32);
  assert.equal(bad.ok, false);
  assert.equal(pickVariant(bad, ZERO), null);
});
