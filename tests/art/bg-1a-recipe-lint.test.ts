import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipeInspect, gateReadability1x, lintArtHealthI, lintRecipe, outlineDoublePixels, type RecipeLintKind, type RecipeLintReport, type RecipeLintResult } from "../../src/art/index.ts";
const KINDS: Readonly<Record<string, RecipeLintKind>> = {
  knight: "character", "hooded-mage": "character", "dual-blade-rogue": "character", slime: "creature", skeleton: "character",
  "boss-monster": "creature", tavern: "building", "pine-tree": "prop", "stone-bridge": "building", "treasure-chest": "prop",
  "fire-spell": "vfx", "hit-spark": "vfx",
};
const NAMES = Object.keys(KINDS), DEFAULT_KIND: RecipeLintKind = "character", NO_ROLE = "none", NO_MARKS = 0;
const kindOf = (name: string): RecipeLintKind => KINDS[name] ?? DEFAULT_KIND;
const load = (folder: string, name: string): unknown => JSON.parse(readFileSync(new URL("../fixtures/bg-1a/" + folder + "/" + name + ".json", import.meta.url), "utf8"));
function reportOf(result: RecipeLintResult): RecipeLintReport {
  assert.equal("checks" in result, true);
  return result as RecipeLintReport;
}
const tripped = (report: RecipeLintReport): string[] => report.checks.filter((c) => c.level === "warn" || c.level === "fail").map((c) => c.id + (c.reasons !== undefined && c.reasons.length > 0 ? "(" + c.reasons.join(",") + ")" : ""));
const levelOf = (report: RecipeLintReport, id: string): string | undefined => report.checks.find((c) => c.id === id)?.level;
const rolesOf = (doc: unknown): string[] => (doc as { ops: { role?: string }[] }).ops.map((op) => op.role ?? NO_ROLE);
const NAIVE: Readonly<Record<string, readonly string[]>> = {
  knight: ["footGap", "readability1x(eyesMerged,weaponMerged)"], "hooded-mage": ["footGap", "readability1x(eyeTooSmall,eyeContrast,speckle)"],
  "dual-blade-rogue": ["mirrorWeaponTrap"], slime: ["fillRatio", "footGap", "contrastSpan", "readability1x(faceTooSmall,eyeTooSmall,eyeContrast,speckle)"],
  skeleton: ["floatIslands", "footGap", "readability1x(eyesMerged)"], "boss-monster": ["edgeClip", "floatIslands", "footGap", "readability1x(eyeTooSmall,speckle)"],
  tavern: ["edgeClip", "floatIslands", "footGap", "contrastSpan"], "pine-tree": ["floatIslands", "footGap", "contrastSpan"],
  "stone-bridge": ["edgeClip", "fillRatio", "contrastSpan"], "treasure-chest": ["fillRatio", "footGap", "occludedOps", "contrastSpan"],
  "fire-spell": ["vfxGroundShadow", "contrastSpan"], "hit-spark": ["edgeClip", "fillRatio", "vfxGroundShadow", "contrastSpan"],
};
test("BG-1a envelope, formatVersion 1, score, and info", () => {
  const knight = reportOf(lintRecipe(load("hardened", "knight"), { kind: "character" }));
  assert.equal(knight.formatVersion, 1);
  assert.deepEqual(knight.checks.map((c) => c.id), ["edgeClip", "floatIslands", "fillRatio", "footGap", "vfxGroundShadow", "occludedOps", "mirrorWeaponTrap", "contrastSpan", "readability1x", "outlineDoubles", "bgContrast", "frameJitter", "tileSeam", "paletteLock", "sdfBoundsHint"]);
  assert.equal(knight.metrics.interFrameCentroidJitterPx, null);
  assert.equal(knight.metrics.interFrameFootJitterPx, null);
  for (const check of knight.checks) assert.equal("fixHint" in check, check.level !== "pass");
  const naive = reportOf(lintRecipe(load("naive", "knight"), { kind: "character" }));
  const fails = naive.checks.filter((c) => c.level === "fail").length, warns = naive.checks.filter((c) => c.level === "warn").length;
  assert.equal(naive.score, Math.max(0, 100 - 25 * fails - 12 * warns));
  assert.equal(naive.ok, false);
  const boss = reportOf(lintRecipe(load("hardened", "boss-monster"), { kind: "creature" }));
  assert.equal(levelOf(boss, "sdfBoundsHint"), "info");
  assert.equal(boss.ok, true);
  assert.equal(boss.score, 100);
});
test("BG-1a 12 hardened starters are clean and 12 naive fixtures are caught", () => {
  for (const name of NAMES) {
    const hard = reportOf(lintRecipe(load("hardened", name), { kind: kindOf(name) }));
    assert.equal(hard.ok, true, name);
    assert.deepEqual(tripped(hard), [], name);
    const naive = reportOf(lintRecipe(load("naive", name), { kind: kindOf(name) }));
    assert.equal(naive.ok, false, name);
    assert.deepEqual(tripped(naive), NAIVE[name], name);
    for (const check of [...hard.checks, ...naive.checks]) assert.ok(check.pixels.length <= 256);
  }
});
test("BG-1a chest skips readability, VFX kind switches rules, and default kind is character", () => {
  const chest = reportOf(lintRecipe(load("hardened", "treasure-chest"), { kind: "prop" }));
  assert.equal(levelOf(chest, "readability1x"), "pass");
  assert.equal(chest.metrics.faceReadability1x.checked, false);
  const doc = load("hardened", "fire-spell");
  assert.equal(reportOf(lintRecipe(doc, { kind: "vfx" })).checks.find((c) => c.id === "floatIslands")?.limit, 6);
  assert.equal(reportOf(lintRecipe(doc, { kind: "character" })).checks.find((c) => c.id === "floatIslands")?.limit, 0);
  assert.equal(levelOf(reportOf(lintRecipe(doc, { kind: "vfx" })), "footGap"), "pass");
  assert.equal(levelOf(reportOf(lintRecipe(load("naive", "dual-blade-rogue"))), "mirrorWeaponTrap"), "warn");
  assert.equal(levelOf(reportOf(lintRecipe(load("naive", "dual-blade-rogue"), { kind: "prop" })), "mirrorWeaponTrap"), "pass");
});
test("BG-1a speckle uses 8 neighbours and eyeContrast uses face neighbours or the shipped fallback", () => {
  const mageDoc = load("naive", "hooded-mage");
  const mage = bakeRecipeInspect(mageDoc, undefined, 0, 32);
  assert.equal(mage.ok, true);
  if (!mage.ok) return;
  assert.equal(gateReadability1x(mage.baked, mage.attribution, { roles: rolesOf(mageDoc) }).reasons.includes("speckle"), true);
  const slimeDoc = load("naive", "slime");
  const slime = bakeRecipeInspect(slimeDoc, undefined, 0, 32);
  assert.equal(slime.ok, true);
  if (!slime.ok) return;
  const slimeGate = gateReadability1x(slime.baked, slime.attribution, { roles: rolesOf(slimeDoc) });
  assert.equal(slimeGate.reasons.includes("eyeContrast"), true);
  assert.equal(slimeGate.metrics.eyeContrast, 0);
  const knightDoc = load("hardened", "knight");
  const knight = bakeRecipeInspect(knightDoc, undefined, 0, 32);
  assert.equal(knight.ok, true);
  if (!knight.ok) return;
  const knightGate = gateReadability1x(knight.baked, knight.attribution, { roles: rolesOf(knightDoc) });
  assert.equal(knightGate.reasons.includes("eyeContrast"), false);
  assert.ok(knightGate.metrics.eyeContrast >= 0.25);
});
test("BG-1a outlineDoubles, orphans, op attribution, and passing checks", () => {
  const doc = load("hardened", "knight");
  assert.equal(reportOf(lintRecipe(doc, { kind: "character" })).checks.find((c) => c.id === "outlineDoubles")?.value, 0);
  const rgba = new Uint8Array([10, 10, 10, 255, 20, 20, 20, 255, 20, 20, 20, 255, 0, 0, 0, 0]);
  assert.equal(outlineDoublePixels({ w: 4, h: 1, rgba }, { w: 4, h: 1, opIndex: Int16Array.from([0, -1, -1, -1]), ops: [] }).length, 1);
  const pine = load("naive", "pine-tree");
  const seen = bakeRecipeInspect(pine, undefined, 0, 32);
  assert.equal(seen.ok, true);
  if (!seen.ok) return;
  assert.equal(reportOf(lintRecipe(pine, { kind: "prop" })).metrics.orphanPixelCount, lintArtHealthI(seen.baked, seen.attribution).metrics.orphanPixelCount);
  const naive = reportOf(lintRecipe(load("naive", "skeleton"), { kind: "character" }));
  for (const id of ["floatIslands", "footGap", "readability1x"]) assert.equal(typeof naive.checks.find((c) => c.id === id)?.opIndex, "number", id);
  assert.ok((naive.checks.find((c) => c.id === "readability1x")?.pixels.length ?? NO_MARKS) > 0);
  for (const check of reportOf(lintRecipe(doc, { kind: "character" })).checks) {
    if (check.level !== "pass") continue;
    assert.deepEqual(check.pixels, []);
    assert.equal(check.opIndex, undefined);
  }
});
test("BG-1a keeps input unchanged, repeats, rejects invalid input, and lints v1", () => {
  const doc = load("naive", "knight"), before = JSON.stringify(doc);
  assert.deepEqual(lintRecipe(doc, { kind: "character" }), lintRecipe(doc, { kind: "character" }));
  assert.equal(JSON.stringify(doc), before);
  assert.equal("checks" in lintRecipe({ kind: "art-recipe" }), false);
  const v1 = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as { formatVersion: number };
  assert.equal(v1.formatVersion, 1);
  const report = reportOf(lintRecipe(v1));
  assert.equal(report.formatVersion, 1);
  assert.equal(report.recipeRef, "moss-crate@1");
});
