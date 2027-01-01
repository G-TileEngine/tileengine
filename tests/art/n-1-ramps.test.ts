import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { bakeBase, bakeRecipe, bakeRecipeInspect, colourise, lintRecipe, PALETTE, paletteLockPixels, rgb } from "../../src/art/index.ts";
import { validateArtRecipe } from "../../src/art/recipe-validate.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";
import { RECIPE_V2_RAMPS } from "../../src/types/art-recipe-v2-grammar.ts";
type Doc = Record<string, unknown>;
type PaletteFile = { ramps: Record<string, string[]> };
const root = new URL("../../", import.meta.url);
const text = (p: string): string => readFileSync(new URL(p, root), "utf8");
const sha = (b: Uint8Array | string): string => createHash("sha256").update(b).digest("hex");
const NEW_RAMPS: Readonly<Record<string, readonly string[]>> = {
  neon_cyan: ["#0b2238", "#125070", "#1ea8c8", "#4fd8f0", "#48f4ff", "#e8fdff"],
  neon_magenta: ["#2c0a2a", "#661258", "#b81e8c", "#ff2ec4", "#ffd6f4"],
  neon_amber: ["#2e1406", "#6a2e0c", "#b85c14", "#ff9e24", "#fff0c4"],
  neon_lime: ["#0e2810", "#1e5a1e", "#46a828", "#88f438", "#e8ffc4"],
  asphalt_night: ["#12141e", "#1c2030", "#282e42", "#384058", "#4c5670", "#687490"],
  indigo_robe: ["#2a2158", "#372a6c", "#3a2c70", "#3d2f7a", "#4a3a8f"],
  teal: ["#33504a", "#44685f"],
};
const OLD_COUNT = 38, NEW_COUNT = 45, RECIPE_COUNT = 31, SEED = 0, TILE = 32, STRIDE = 4, ALPHA = 3, CLEAR = 0, ONE = 1, NO_OP = -1;
const LUMA = { r: 0.2126, g: 0.7152, b: 0.0722 } as const;
const FILES = [
  { p: "src/art/palette.json", end: ',"neon_cyan":[', close: "}}\n", sha: "cd9006188b21ba6372f0b491cbbcba424b4245b65346531f1920771bfbc8e691" },
  { p: "tools/art-bake/palette.json", end: ',\n    "neon_cyan": [', close: "\n  }\n}\n", sha: "da5ff0aeace540b1a6df9c3211ca9f2a15cd2047ebd922e692aceaba067b4f6b" },
] as const;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88";
const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
const RECIPES_SHA = "9e22cbae5b10872545dd3522a22ddfbc2745606dac0b5b810e70f128fc1fe7d2";
const DIRS = ["data/recipes", "data/templates/demo.tileproj/recipes", "tests/fixtures/bg-1a/hardened", "tests/fixtures/bg-1a/naive"];
const tiles = [32, 48] as const;
const fixture = (): Doc => JSON.parse(text("tests/fixtures/n-1/neon-ramps.json")) as Doc;
const palette = (p: string): PaletteFile => JSON.parse(text(p)) as PaletteFile;

test("N-1 ramps: seven ramps are appended at 0-based indices 38 to 44 in both palettes and the recipe grammar", () => {
  assert.deepEqual(JSON.parse(text(FILES[0].p)), JSON.parse(text(FILES[1].p)));
  assert.deepEqual(Object.entries(PALETTE.ramps).slice(OLD_COUNT), Object.entries(NEW_RAMPS));
  assert.equal(Object.keys(PALETTE.ramps).length, NEW_COUNT);
  assert.deepEqual(Object.entries(RECIPE_V2_RAMPS), Object.entries(PALETTE.ramps).map(([name, stops]) => [name, stops.length]));
  assert.equal(Object.keys(PALETTE.ramps)[OLD_COUNT - ONE], "chimney");
});

test("N-1 luma: every ramp in both palettes rises strictly dark to light, with no pure black or white", () => {
  for (const f of FILES) {
    for (const [name, stops] of Object.entries(palette(f.p).ramps)) {
      const ys = stops.map((hex) => {
        assert.equal(hex !== "#000000" && hex !== "#ffffff", true, name + " " + hex);
        const [r, g, b] = rgb(hex);
        return Math.round(LUMA.r * r + LUMA.g * g + LUMA.b * b);
      });
      for (let i = ONE; i < ys.length; i++) {
        assert.equal((ys[i] ?? CLEAR) > (ys[i - ONE] ?? CLEAR), true, f.p + " " + name + " step " + String(i));
      }
    }
  }
});

test("N-1 preserved: the existing 38 ramps and everything else in both palette files stay byte-identical", () => {
  for (const f of FILES) {
    const s = text(f.p), at = s.indexOf(f.end);
    assert.equal(at > NO_OP, true, f.p);
    assert.equal(sha(s.slice(CLEAR, at) + f.close), f.sha, f.p);
  }
});

test("N-1 goldens: all 31 existing recipes, moss-crate, lifted moss-crate and CRATE_32/48 stay byte-identical", () => {
  const h = createHash("sha256");
  let count = 0;
  for (const dir of DIRS) {
    for (const f of readdirSync(new URL(dir, root)).filter((n) => n.endsWith(".json")).sort()) {
      const p = dir + "/" + f, d: unknown = JSON.parse(text(p));
      count += ONE;
      for (const tile of tiles) {
        const b = bakeRecipe(d, undefined, SEED, tile);
        assert.equal(b.ok, true, p + " " + JSON.stringify(b));
        if (b.ok) {
          h.update(p + " " + String(tile) + " ");
          h.update(b.baked.rgba);
          h.update(JSON.stringify([b.baked.w, b.baked.h, b.baked.foot, b.baked.k, b.baked.shadow, b.baked.warnings]));
        }
      }
    }
  }
  assert.equal(count, RECIPE_COUNT);
  const digest = h.digest("hex");
  assert.equal(digest, RECIPES_SHA);
  const moss = JSON.parse(text("data/recipes/moss-crate@1.json")) as Doc;
  for (const d of [moss, { ...moss, formatVersion: 2 }]) {
    const b = bakeRecipe(d, undefined, SEED, TILE);
    assert.equal(b.ok ? sha(b.baked.rgba) : b.reason, MOSS_SHA);
  }
  assert.equal(sha(colourise(bakeBase("crate", 32).sprite)), CRATE_32_SHA);
  assert.equal(sha(colourise(bakeBase("crate", 48).sprite)), CRATE_48_SHA);
});

test("N-1 fixture: both readers accept every new ramp, the fixture bakes every stop, passes lint, and off-palette colour fails paletteLock", () => {
  const d = fixture(), before = JSON.stringify(d);
  assert.equal(readRecipeDoc(d).ok, true);
  assert.equal(validateArtRecipe(d).ok, true);
  assert.equal(JSON.stringify(d), before);
  const seen = bakeRecipeInspect(d, undefined, SEED, TILE);
  assert.equal(seen.ok, true, JSON.stringify(seen));
  if (!seen.ok) {
    return;
  }
  let index = 0;
  for (const [name, stops] of Object.entries(NEW_RAMPS)) {
    for (const hex of stops) {
      const i = index;
      const hits: number[] = [...seen.attribution.opIndex].flatMap((own, p) => (own === i ? [p] : []));
      assert.equal(hits.length > CLEAR, true, name);
      for (const p of hits) {
        assert.deepEqual([...seen.baked.rgba.subarray(p * STRIDE, p * STRIDE + ALPHA)], [...rgb(hex)], name + " " + hex);
      }
      index += ONE;
    }
    const base = { kind: "art-recipe", formatVersion: 2, id: "n1-reader", version: 1, name: "N1 Reader", size: { w: 16, h: 16 } };
    const direct = { ...base, ops: [{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: name, shade: { kind: "flat", step: 0 } }] };
    assert.equal(readRecipeDoc(direct).ok, true, name);
    assert.equal(validateArtRecipe(direct).ok, true, name);
  }
  const lint = lintRecipe(d);
  assert.equal(lint.ok, true, JSON.stringify(lint));
  assert.equal("checks" in lint ? lint.checks.find((c) => c.id === "paletteLock")?.level : lint, "pass");
  assert.deepEqual(paletteLockPixels(seen.baked, seen.attribution), []);
  const rgba = seen.baked.rgba.slice();
  const hit = [...seen.attribution.opIndex].findIndex((own) => own !== NO_OP);
  rgba.set([1, 2, 3], hit * STRIDE);
  assert.deepEqual(paletteLockPixels({ w: seen.baked.w, h: seen.baked.h, rgba }, seen.attribution), [hit]);
  const unknown = { ...d, materials: { ...(d["materials"] as Doc), neon_cyan: "neon_missing" } };
  for (const r of [readRecipeDoc(unknown), validateArtRecipe(unknown)]) {
    assert.equal(!r.ok && r.reason, 'unknown ramp "neon_missing"');
  }
});
