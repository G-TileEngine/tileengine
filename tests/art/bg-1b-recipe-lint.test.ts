import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipe, bakeRecipeInspect, lintRecipe, paletteLockPixels, RECIPE_MACROS, RECIPE_MACRO_ALIASES, validateArtRecipe, type RecipeLintKind, type RecipeLintOptions, type RecipeLintReport } from "../../src/art/index.ts";
const load = (folder: string, name: string): unknown => JSON.parse(readFileSync(new URL("../fixtures/bg-1a/" + folder + "/" + name + ".json", import.meta.url), "utf8"));
function checkOf(doc: unknown, id: string, options: RecipeLintOptions = {}) {
  const result = lintRecipe(doc, options);
  assert.equal("checks" in result, true);
  const check = (result as RecipeLintReport).checks.find((c) => c.id === id);
  assert.ok(check);
  return check;
}
const CLEAR = 0;
const tileDoc = (extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "tile-test", version: 1, name: "Tile Test", size: { w: 24, h: 16 }, ops: [{ op: "rect", mat: "dirt", x: 0, y: 0, w: 24, h: 16, shade: { kind: "flat", step: 2 } }], ...extra });
test("BG-1b bgContrast passes and fails on supplied backgrounds", () => {
  const spark = load("naive", "hit-spark"), knight = load("hardened", "knight");
  const pass = checkOf(spark, "bgContrast", { kind: "vfx", backgrounds: ["#ffffff"] });
  assert.deepEqual([pass.level, pass.limit, "fixHint" in pass], ["pass", 18, false]);
  assert.equal(checkOf(spark, "bgContrast", { kind: "vfx" }).level, "pass");
  const fail = checkOf(spark, "bgContrast", { kind: "vfx", backgrounds: ["#5e7a26", "#906338", "#14405c"] });
  assert.deepEqual([fail.level, fail.limit, fail.fixHint?.action, typeof fail.opIndex], ["warn", 18, "enableTintedOutlineOrShiftRim", "number"]);
  assert.ok(fail.value < 18);
  const ratio = checkOf(knight, "bgContrast", { kind: "character", backgrounds: ["#000000"] });
  assert.deepEqual([ratio.level, ratio.limit], ["warn", 1.4]);
  assert.ok(ratio.value < 1.4);
  assert.throws(() => lintRecipe(spark, { backgrounds: ["blue"] }), RangeError);
  assert.throws(() => lintRecipe(spark, { backgrounds: [1 as never] }), RangeError);
});
test("BG-1b frameJitter passes, fails, and honours tagged motion", () => {
  const doc = load("hardened", "knight"), seen = bakeRecipeInspect(doc, undefined, 0, 32);
  assert.equal(seen.ok, true);
  if (!seen.ok) return;
  const still = { pixels: seen.baked, foot: seen.baked.foot }, moved = { pixels: seen.baked, foot: [seen.baked.foot[0], seen.baked.foot[1] + 2] as const };
  const shifted = new Uint8Array(seen.baked.rgba.length), w = seen.baked.w;
  for (let y = 0; y < seen.baked.h; y++) shifted.set(seen.baked.rgba.slice(y * w * 4, (y * w + w - 2) * 4), (y * w + 2) * 4);
  const pass = lintRecipe(doc, { kind: "character", frames: [still, still] }) as RecipeLintReport;
  assert.deepEqual([checkOf(doc, "frameJitter", { kind: "character", frames: [still, still] }).level, pass.metrics.interFrameFootJitterPx], ["pass", 0]);
  const fail = checkOf(doc, "frameJitter", { kind: "character", frames: [still, moved] });
  assert.deepEqual([fail.level, fail.limit, fail.fixHint?.action], ["warn", 0, "lockGroundPivot"]);
  assert.ok(fail.value > 0);
  const centroid = checkOf(doc, "frameJitter", { kind: "character", frames: [still, { pixels: { w, h: seen.baked.h, rgba: shifted }, foot: seen.baked.foot }] });
  assert.deepEqual([centroid.level, centroid.limit], ["warn", 1.5]);
  assert.ok(centroid.value > 1.5);
  assert.equal(checkOf(doc, "frameJitter", { kind: "character", frames: [still, moved], taggedMotion: true }).level, "pass");
  assert.equal((lintRecipe(doc, { kind: "character" }) as RecipeLintReport).metrics.interFrameFootJitterPx, null);
  assert.throws(() => lintRecipe(doc, { frames: [{ pixels: { w: 2, h: 2, rgba: new Uint8Array(3) }, foot: [0, 0] }] }), RangeError);
  assert.throws(() => lintRecipe(doc, { frames: [{ pixels: { w: 257, h: 1, rgba: new Uint8Array(1028) }, foot: [0, 0] }] }), RangeError);
});
test("BG-1b tileSeam passes a seamless bake and fails when that bake fails", () => {
  assert.deepEqual([checkOf(tileDoc(), "tileSeam").level, checkOf(tileDoc({ tile: { seamless: true } }), "tileSeam").level], ["pass", "pass"]);
  const bad = checkOf(tileDoc({ tile: { seamless: true } }), "tileSeam", { seed: 1.5 });
  assert.deepEqual([bad.level, bad.fixHint?.action, typeof bad.opIndex], ["fail", "enableSeamlessWrap", "number"]);
});
test("BG-1b paletteLock passes recipes and fails one off-palette copied pixel", () => {
  const doc = load("hardened", "knight"), knight = checkOf(doc, "paletteLock", { kind: "character" });
  assert.deepEqual([knight.level, knight.value, knight.limit], ["pass", 0, 0]);
  assert.equal(checkOf(JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")), "paletteLock").level, "pass");
  const seen = bakeRecipeInspect(doc, undefined, 0, 32);
  assert.equal(seen.ok, true);
  if (!seen.ok) return;
  assert.deepEqual(paletteLockPixels(seen.baked, seen.attribution), []);
  const rgba = seen.baked.rgba.slice();
  const hit = [...seen.attribution.opIndex].findIndex((own, i) => own >= 0 && (rgba[i * 4 + 3] ?? CLEAR) > 0);
  assert.ok(hit >= 0);
  rgba.set([1, 2, 3], hit * 4);
  assert.deepEqual(paletteLockPixels({ w: seen.baked.w, h: seen.baked.h, rgba }, seen.attribution), [hit]);
});
test("BG-1b fixHint, footGap sunk limit, unknown kind, and macro catalog", () => {
  const naive = lintRecipe(load("naive", "knight"), { kind: "character" }) as RecipeLintReport;
  for (const check of naive.checks) assert.equal("fixHint" in check, check.level !== "pass");
  assert.equal(checkOf(load("hardened", "hit-spark"), "footGap", { kind: "prop" }).limit, -1);
  assert.throws(() => lintRecipe(load("hardened", "knight"), { kind: "boss" as RecipeLintKind }), RangeError);
  assert.deepEqual([Object.isFrozen(RECIPE_MACROS), Object.isFrozen(RECIPE_MACRO_ALIASES)], [true, true]);
  assert.deepEqual(RECIPE_MACROS.map((m) => m.id), ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9"]);
  assert.deepEqual(RECIPE_MACROS.filter((m) => m.minimal || m.aliasOnly).map((m) => m.id + ":" + m.blocks.length), ["M7:1", "M8:1", "M9:0"]);
  assert.deepEqual([RECIPE_MACRO_ALIASES.held_item, RECIPE_MACRO_ALIASES.bust32_face], [["M3", "M4"], ["M9"]]);
  const hosts = new Map([["M1", "knight"], ["M2", "knight"], ["M3", "knight"], ["M4", "dual-blade-rogue"], ["M5", "stone-bridge"], ["M6", "tavern"], ["M7", "pine-tree"], ["M8", "fire-spell"]]);
  for (const macro of RECIPE_MACROS) {
    for (const block of macro.blocks) {
      const hostName = hosts.get(macro.id);
      assert.ok(hostName);
      const host = load("hardened", hostName) as Record<string, unknown>, parts = Array.isArray(block) ? block : [block];
      const ops = parts.filter((part) => typeof part === "object" && part !== null && "op" in part);
      if (ops.length > 0) {
        host["ops"] = ops;
      }
      for (const part of parts) {
        if (typeof part === "object" && part !== null && !("op" in part)) {
          Object.assign(host, part);
        }
      }
      host["materials"] = { ...(host["materials"] as object), hood_dark: "iron", orb: "glow" };
      assert.equal(validateArtRecipe(host).ok, true, macro.id);
      assert.equal(bakeRecipe(host, undefined, 0, 32).ok, true, macro.id);
    }
  }
});
