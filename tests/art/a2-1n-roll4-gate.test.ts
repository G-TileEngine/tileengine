import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipeInspect, gateReadability1x, lintArtHealth, lintRecipe, recipeCanonicalHash, rollVariants, rollVaryParams, variantSeed } from "../../src/art/index.ts";
import { recipeReadGate } from "../../src/art/recipe-lint.ts";
import { rollStripHtml } from "../../tools/maker/sketchbook-roll.ts";
type Cand = readonly [boolean, readonly string[]];
type Pin = readonly [string, number, readonly string[], string, readonly Cand[]];
const TILE = 32, BASE_SEED = 0, SLOTS = 4, READ_ROLES: readonly string[] = ["face", "eyes", "weapon", "held"];
const K = true, X = false, NONE: readonly string[] = [];
const PINS: readonly Pin[] = [
  ["naive/boss-monster.json", 39, ["eyeTooSmall", "speckle"], "efc064e015f884bc", [[X, ["eyeTooSmall", "speckle"]], [X, ["eyeTooSmall", "speckle"]], [X, ["eyeTooSmall", "speckle"]], [X, ["eyeTooSmall", "speckle"]]]],
  ["naive/dual-blade-rogue.json", 88, NONE, "e1dee58766c5b635", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["naive/fire-spell.json", 76, NONE, "d4ff04418aff30f1", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["naive/hit-spark.json", 52, NONE, "806d57949d4ebafb", [[K, ["outlineTint"]], [K, ["outlineTint"]], [K, ["outlineTint"]], [K, ["outlineTint"]]]],
  ["naive/hooded-mage.json", 63, ["eyeTooSmall", "eyeContrast", "speckle"], "ab65e2ea293e52a5", [[X, ["eyeTooSmall", "eyeContrast", "speckle"]], [X, ["eyeTooSmall", "eyeContrast", "speckle"]], [X, ["eyeTooSmall", "eyeContrast", "speckle"]], [X, ["eyeTooSmall", "eyeContrast", "speckle"]]]],
  ["naive/knight.json", 63, ["eyesMerged", "weaponMerged"], "3424eb970faf6c14", [[X, ["eyesMerged", "weaponMerged"]], [X, ["eyesMerged", "weaponMerged"]], [X, ["eyesMerged", "weaponMerged"]], [X, ["eyesMerged", "weaponMerged"]]]],
  ["naive/pine-tree.json", 64, NONE, "93ee67c6df1fac68", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["naive/skeleton.json", 51, ["eyesMerged"], "68962d183885ed20", [[X, ["eyesMerged"]], [X, ["eyesMerged"]], [X, ["eyesMerged"]], [X, ["eyesMerged"]]]],
  ["naive/slime.json", 39, ["faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"], "e000d9ccf1856652", [[X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]], [X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]], [X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]], [X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]]]],
  ["naive/stone-bridge.json", 64, NONE, "844b6a52c18f461a", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["naive/tavern.json", 52, NONE, "d0f3bcda9ec0579c", [[K, ["lumaContrast"]], [K, ["lumaContrast"]], [K, ["lumaContrast"]], [K, ["lumaContrast"]]]],
  ["naive/treasure-chest.json", 52, NONE, "a9e07af4b7cf139e", [[K, ["occludedOp"]], [K, ["occludedOp"]], [K, ["occludedOp"]], [K, ["occludedOp"]]]],
  ["hardened/boss-monster.json", 100, NONE, "3072dd536922471d", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
  ["hardened/dual-blade-rogue.json", 100, NONE, "b4104363d7994326", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
  ["hardened/fire-spell.json", 88, NONE, "6708dc2352ed5fec", [[K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]]]],
  ["hardened/hit-spark.json", 76, NONE, "2fe7843c910f579a", [[K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]]]],
  ["hardened/hooded-mage.json", 100, NONE, "e16b6c2f79bf2d89", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["hardened/knight.json", 100, NONE, "c1e7fa7ab12ae74e", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
  ["hardened/pine-tree.json", 100, NONE, "41d21f8acc846ff8", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["hardened/skeleton.json", 100, NONE, "245bb62bfed51f06", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["hardened/slime.json", 100, NONE, "80cdd35b4cb202dd", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["hardened/stone-bridge.json", 100, NONE, "050e2edc109bc204", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
  ["hardened/tavern.json", 100, NONE, "18a5ec964a7d0705", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
  ["hardened/treasure-chest.json", 100, NONE, "49720820da198636", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
];
const STARTERS: readonly (readonly [string, readonly Cand[]])[] = [
  ["data/recipes/stone-lantern@1.json", [[K, NONE], [K, NONE], [K, NONE], [K, ["paletteCount"]]]],
  ["data/recipes/moss-crate@1.json", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
];
const load = (rel: string): unknown => JSON.parse(readFileSync(new URL("../../" + rel, import.meta.url), "utf8"));
const fixture = (rel: string): unknown => load("tests/fixtures/bg-1a/" + rel);
const sha16 = (text: string): string => createHash("sha256").update(text).digest("hex").slice(BASE_SEED, 16);
function reportOf(doc: unknown): { score: number; checks: { id: string; reasons?: readonly string[] }[] } {
  const rep = lintRecipe(doc) as { score?: number; checks?: { id: string; reasons?: readonly string[] }[] };
  assert.equal(typeof rep.score, "number");
  return rep as { score: number; checks: { id: string; reasons?: readonly string[] }[] };
}
function candsOf(doc: unknown): Cand[] {
  const roll = rollVariants(doc, undefined, undefined, TILE);
  assert.equal(roll.ok, true);
  return roll.ok ? roll.variants.map((v): Cand => [v.keeper, v.reasons]) : [];
}
test("A2-1n repro: hardened treasure-chest (lint 100) keeps all 4 Roll 4 candidates", () => {
  const doc = fixture("hardened/treasure-chest.json");
  assert.equal(reportOf(doc).score, 100);
  assert.deepEqual(candsOf(doc), [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]);
});
test("A2-1n pins Roll 4 keeper flags and reasons per fixture and per candidate on the 24 BG-1a fixtures", () => {
  assert.equal(PINS.length, 24);
  for (const [rel, , , , cands] of PINS) {
    assert.deepEqual(candsOf(fixture(rel)), cands, rel);
  }
});
test("A2-1n leaves Roll 4 keepers of stone-lantern@1 and moss-crate@1 unchanged", () => {
  for (const [rel, cands] of STARTERS) {
    assert.deepEqual(candsOf(load(rel)), cands, rel);
  }
});
test("A2-1n lint score parity: all 24 BG-1a lint reports match the pre-fix score, readability reasons and report hash", () => {
  for (const [rel, score, reasons, hash] of PINS) {
    const rep = reportOf(fixture(rel)), check = rep.checks.find((c) => c.id === "readability1x");
    assert.equal(rep.score, score, rel);
    assert.deepEqual(check?.reasons ?? NONE, reasons, rel);
    assert.equal(sha16(JSON.stringify(rep)), hash, rel);
  }
});
const roleOf = (op: unknown): string => typeof op === "object" && op !== null && typeof (op as { role?: unknown }).role === "string" ? String((op as { role?: unknown }).role) : "none";
function specRuns(doc: unknown): boolean {
  const d = doc as { formatVersion?: unknown; ops?: unknown };
  const ops = Array.isArray(d.ops) ? d.ops : [];
  return d.formatVersion !== 2 || ops.some((op) => READ_ROLES.includes(roleOf(op)));
}
test("A2-1n skip parity: Roll 4 runs the 1x gate exactly when lint runs it, on 24 BG-1a fixtures plus moss-crate@1 and stone-lantern@1", () => {
  const docs = [...PINS.map(([rel]) => "tests/fixtures/bg-1a/" + rel), ...STARTERS.map(([rel]) => rel)];
  assert.equal(docs.length, 26);
  for (const rel of docs) {
    const doc = load(rel), gate = recipeReadGate(doc), lintRuns = specRuns(doc);
    assert.equal(gate.run, lintRuns, rel);
    const lintSeen = bakeRecipeInspect(doc, undefined, undefined, TILE);
    assert.equal(lintSeen.ok, true, rel);
    if (!lintSeen.ok) continue;
    const lintGate = gateReadability1x(lintSeen.baked, lintSeen.attribution, { roles: gate.roles });
    const lintReasons = reportOf(doc).checks.find((c) => c.id === "readability1x")?.reasons ?? NONE;
    assert.deepEqual(lintReasons, lintRuns ? lintGate.reasons : NONE, rel + " lint");
    const roll = rollVariants(doc, undefined, undefined, TILE), hash = recipeCanonicalHash(doc);
    assert.equal(roll.ok, true, rel);
    if (!roll.ok) continue;
    for (let slot = BASE_SEED; slot < SLOTS; slot++) {
      const vs = variantSeed(hash, BASE_SEED, slot), seen = bakeRecipeInspect(doc, rollVaryParams(doc, {}, vs), vs, TILE);
      assert.equal(seen.ok, true, rel);
      if (!seen.ok) continue;
      const health = lintArtHealth(seen.baked, seen.attribution), read = gateReadability1x(seen.baked, seen.attribution, { roles: gate.roles });
      const healthReasons = health.findings.filter((f) => f.severity !== "info").map((f) => f.code);
      const cand = roll.variants[slot] as { keeper: boolean; reasons: readonly string[] } | undefined;
      assert.deepEqual(cand?.reasons, lintRuns ? [...healthReasons, ...read.reasons] : healthReasons, rel + " slot " + String(slot));
      assert.equal(cand?.keeper, health.ok && (!lintRuns || read.pass), rel + " slot " + String(slot));
    }
  }
});
test("A2-1n a gate or Art Health failure still dims the Roll 4 candidate", () => {
  const roll = rollVariants(fixture("naive/knight.json"), undefined, undefined, TILE);
  assert.equal(roll.ok, true);
  if (!roll.ok) return;
  assert.equal(roll.variants.every((v) => !v.keeper), true);
  const html = rollStripHtml(roll, null, null);
  assert.equal(html.split('data-dim="1"').length - 1, SLOTS);
});
