import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bakeRecipe, bakeRecipeInspect, bayer4At, bayerStep, bayerThreshold, ramp, textureOffset, type ArtRecipe, type TextureKind } from "../../src/art/index.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO = 0, NO_COLOUR: readonly number[] = [];
const KINDS: readonly TextureKind[] = ["shingle", "brick", "bark", "leafCluster"];
const STONE = ramp("stone"), BARK = ramp("bark");
type Px = { w: number; h: number; rgba: Uint8Array };
function filled(w: number, h: number, colours: readonly (readonly number[])[], step: number): Px {
  const px = { w, h, rgba: new Uint8Array(Math.max(ZERO, w * h) * STRIDE) }, c = colours[step] ?? NO_COLOUR;
  for (let i = 0; i < w * h; i++) {
    px.rgba.set([c[0] ?? ZERO, c[1] ?? ZERO, c[2] ?? ZERO, OPAQUE], i * STRIDE);
  }
  return px;
}
const stepAt = (px: Px, colours: readonly (readonly number[])[], x: number, y: number): number => {
  const i = (y * px.w + x) * STRIDE;
  return colours.findIndex((c) => c[0] === px.rgba[i] && c[1] === px.rgba[i + 1] && c[2] === px.rgba[i + 2]);
};
const offsets = (kind: TextureKind, w: number, h: number, seed: number, wrap?: { w: number; h: number }): number[] => {
  const out: number[] = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      out.push(wrap === undefined ? textureOffset(kind, x, y, { seed }) : textureOffset(kind, x, y, { seed, wrap }));
    }
  }
  return out;
};
test("A1-1e moss-crate bakes unchanged and the Bayer 4x4 matrix matches the architecture", () => {
  for (const tile of [32, 48]) {
    const seen = bakeRecipeInspect(MOSS, undefined, 11, tile);
    const plain = bakeRecipe(MOSS, undefined, 11, tile);
    assert.ok(seen.ok);
    assert.ok(plain.ok);
    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
  }
  const base = bakeRecipe(MOSS, undefined, 11, 32);
  assert.ok(base.ok);
  assert.equal(createHash("sha256").update(base.baked.rgba).digest("hex"), MOSS_SHA);
  assert.deepEqual(BAYER4, [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]);
  const flat = BAYER4.flat().slice().sort((a, b) => a - b);
  assert.deepEqual(flat, Array.from({ length: 16 }, (_, i) => i));
  assert.equal(bayer4At(5, 6), bayer4At(1, 2));
  assert.equal(bayer4At(-1, -1), 5);
  assert.equal(bayerThreshold(0, 0), 0.5 / 16);
});
test("A1-1e bayerStep picks the upper ramp step only above the ordered threshold", () => {
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const cut = (bayer4At(x, y) + 0.5) / 16;
      assert.equal(bayerStep(2 + cut, x, y, 6), 2);
      assert.equal(bayerStep(2 + cut + 0.001, x, y, 6), 3);
      assert.equal(bayerStep(2, x, y, 6), 2);
    }
  }
  assert.equal(bayerStep(-0.5, 1, 1, 6), 0);
  assert.equal(bayerStep(7.9, 1, 1, 6), 5);
  assert.equal(bayerStep(Number.NaN, 1, 1, 6), 0);
  const px = filled(8, 8, STONE, 2);
  const shade = new Float64Array(64).fill(2.5);
  const before = px.rgba.slice();
  assert.equal(applyBayerDither(px, STONE, shade), 32);
  let up = 0;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const s = stepAt(px, STONE, x, y);
      assert.equal(s, bayerStep(2.5, x, y, STONE.length));
      if (s === 3) {
        up++;
      }
    }
  }
  assert.equal(up, 32);
  const again = filled(8, 8, STONE, 5);
  applyBayerDither(again, STONE, shade);
  assert.deepEqual(again.rgba, px.rgba);
  assert.notDeepEqual(before, px.rgba);
  const short = filled(8, 8, STONE, 5);
  const keep = short.rgba.slice();
  assert.equal(applyBayerDither(short, STONE, new Float64Array(10)), 0);
  assert.deepEqual(short.rgba, keep);
});
test("A1-1e shingle and brick draw staggered dark rows and joints", () => {
  for (let y = 0; y < 12; y++) {
    for (let x = 0; x < 18; x++) {
      const row = Math.floor(y / 3), odd = row % 2 === 1;
      const shingle = y % 3 === 2 || (x + (odd ? 3 : 0)) % 6 === 0 ? -1 : 0;
      const brick = y % 3 === 2 || (x + (odd ? 2 : 0)) % 5 === 0 ? -1 : 0;
      assert.equal(textureOffset("shingle", x, y), shingle);
      assert.equal(textureOffset("brick", x, y), brick);
    }
  }
  assert.equal(SHADE_MODE_DEFAULTS.shingleRowH, 3);
  assert.equal(SHADE_MODE_DEFAULTS.brickW, 5);
});
test("A1-1e bark streaks are 1 px wide and 2-4 px long, and leaf clumps highlight top-left and shade bottom-right", () => {
  for (let seed = 0; seed < 8; seed++) {
    let dark = 0;
    for (let x = 0; x < 40; x++) {
      let run = 0;
      for (let y = 0; y <= 60; y++) {
        const d = y < 60 && textureOffset("bark", x, y, { seed }) === -1;
        if (d) {
          dark++;
          run++;
          assert.notEqual(textureOffset("bark", x + 1, y, { seed }), -1);
        } else if (run > 0) {
          assert.ok(run >= 2 && run <= 4);
          run = 0;
        }
      }
    }
    assert.ok(dark > 0 && dark < 40 * 60 * 0.25);
  }
  assert.notDeepEqual(offsets("bark", 24, 24, 1), offsets("bark", 24, 24, 2));
  assert.notDeepEqual(offsets("leafCluster", 24, 24, 1), offsets("leafCluster", 24, 24, 2));
  assert.deepEqual(offsets("bark", 24, 24, 3, undefined), offsets("bark", 24, 24, 3));
  assert.deepEqual(offsets("bark", 16, 16, 4), (() => {
    const out: number[] = [];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        out.push(textureOffset("bark", x, y, { seed: 4 + 2 * SHADE_MODE_DEFAULTS.textureOpSalt, opIndex: -2 }));
      }
    }
    return out;
  })());
  let plus = 0, minus = 0;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const o = textureOffset("leafCluster", x, y, { seed: 5 });
      if (o === 1) {
        plus++;
        assert.equal(x % 2, 0);
        assert.equal(y % 2, 0);
        assert.equal(textureOffset("leafCluster", x + 1, y + 1, { seed: 5 }), -1);
      }
      if (o === -1) {
        minus++;
        assert.equal(x % 2, 1);
        assert.equal(y % 2, 1);
      }
      if (o !== 0 && (x + y) % 2 === 1) {
        assert.fail("leaf offset outside the clump corners");
      }
    }
  }
  assert.ok(plus > 0);
  assert.equal(plus, minus);
});
test("A1-1e texture passes stay on the ramp, clamp at its ends, and respect rect, mask and clear pixels", () => {
  for (const kind of KINDS) {
    const px = filled(16, 16, BARK, 1);
    const changed = applyTexture(px, BARK, kind, { seed: 3 });
    assert.ok(changed > 0);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const want = Math.min(BARK.length - 1, Math.max(0, 1 + textureOffset(kind, x, y, { seed: 3 })));
        assert.equal(stepAt(px, BARK, x, y), want);
      }
    }
    const low = filled(12, 12, BARK, 0);
    applyTexture(low, BARK, kind, { seed: 3 });
    for (let i = 0; i < 144; i++) {
      assert.ok(stepAt(low, BARK, i % 12, Math.floor(i / 12)) >= 0);
    }
  }
  const px = filled(10, 10, STONE, 3);
  const before = px.rgba.slice();
  const mask = new Uint8Array(100);
  mask[5 * 10 + 5] = 1;
  applyTexture(px, STONE, "brick", { rect: { x: -4, y: 2, w: 9, h: 3 }, mask });
  for (let i = 0; i < 100; i++) {
    if (i !== 55) {
      assert.deepEqual(px.rgba.slice(i * STRIDE, i * STRIDE + STRIDE), before.slice(i * STRIDE, i * STRIDE + STRIDE));
    }
  }
  const clear = filled(6, 6, STONE, 6);
  clear.rgba[ALPHA] = 0;
  const kept = clear.rgba.slice();
  applyTexture(clear, STONE, "shingle");
  assert.deepEqual(clear.rgba.slice(0, STRIDE), kept.slice(0, STRIDE));
  const other = filled(6, 6, BARK, 3);
  const otherKept = other.rgba.slice();
  assert.equal(applyTexture(other, STONE, "leafCluster", { seed: 1 }), 0);
  assert.deepEqual(other.rgba, otherKept);
});
test("A1-1e wrapped coordinates repeat across tile edges and degenerate canvases change nothing", () => {
  for (const kind of KINDS) {
    for (let y = -3; y < 20; y++) {
      for (let x = -3; x < 20; x++) {
        assert.equal(textureOffset(kind, x, y, { seed: 2, wrap: { w: 8, h: 8 } }), textureOffset(kind, ((x % 8) + 8) % 8, ((y % 8) + 8) % 8, { seed: 2 }));
      }
    }
  }
  for (const [w, h] of [[0, 0], [0, 5], [5, 0]] as const) {
    const px = { w, h, rgba: new Uint8Array(0) };
    assert.equal(applyTexture(px, STONE, "bark"), 0);
    assert.equal(applyBayerDither(px, STONE, new Float64Array(0)), 0);
  }
  const big = { w: 600, h: 600, rgba: new Uint8Array(0) };
  assert.equal(applyTexture(big, STONE, "brick"), 0);
  const one = filled(1, 1, STONE, 2);
  applyTexture(one, STONE, "leafCluster", { seed: 1, rect: { x: 3, y: 3, w: 2, h: 2 } });
  assert.equal(stepAt(one, STONE, 0, 0), 2);
});
