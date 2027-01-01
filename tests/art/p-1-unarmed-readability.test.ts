import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, bakeRecipeInspect, gateReadability1x, lintRecipe, rollVariants, type InspectResult, type ReadabilityOptions, type ReadabilityReport } from "../../src/art/index.ts";
import { recipeReadGate } from "../../src/art/recipe-lint.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";
import { objectsWithRecipes } from "../../tools/play-stage/recipe-objects.ts";

type Op = Record<string, unknown> & { role?: string };
type Recipe = Record<string, unknown> & { ops: Op[] };
const root = fileURLToPath(new URL("../..", import.meta.url));
const FIXTURE = "tests/fixtures/p-1/body-base-b1@1.json";
const OLD = "data/recipes/moss-crate@1.json";
const DEMO = "data/templates/demo.tileproj/";
const TILE = 32;
const ZERO = 0;
const FULL_SCORE = 100;
const WEAPON_OP = 6;
const SMALL_WEAPON_OP = 7;
const WEAPON_PIXELS = 36;
const SMALL_WEAPON_PIXELS = 4;
const FALLBACK_PIXELS = 16;
const VARIANTS = 4;
const EXISTING_COUNT = 31;
const BG_COUNT = 24;
const DEMO_OBJECTS = 4;
const CHARACTER = { kind: "character" } as const;
const PINS = {
  fixture: "506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9",
  pixels: "8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace",
  legacyGate: "83ce01af17458403a669bf1f571d9ef531d289db255bdfac1e7bce35f3fd6d73",
  legacyLint: "d2ff57daec1b5e7c6f304870f2157e4ea1ce60944a2c1be88e91743acbea2a5b",
  weaponGate: "73bd02460f48cda021911c825eb67d2f1cc3d97eebd95ec4a2e97777c847a106",
  bake: "f8ffc4fb408483480c21aa69c272de72cb91abc2f70de6806f36879c1f4e49b2",
  lint: "6184a931cad5bd24c3f29fb2f549cdc25c8a831c470b805f0708e2bf3537b0bd",
  characterLint: "6184a931cad5bd24c3f29fb2f549cdc25c8a831c470b805f0708e2bf3537b0bd",
  roll: "fb790c4f20c0876eee09512c9abbdc7c3fc3d2888a01a1191dd5e4cb8e83561b",
  demo: "c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da",
};
const bytes = (rel: string): Buffer => readFileSync(join(root, rel));
const load = (rel: string): Recipe => JSON.parse(bytes(rel).toString("utf8")) as Recipe;

function replacer(_key: string, value: unknown): unknown {
  if (value instanceof Map) return [...value];
  if (!ArrayBuffer.isView(value)) return value;
  return Buffer.from(value.buffer, value.byteOffset, value.byteLength).toString("base64");
}
function digest(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value, replacer)).digest("hex");
}
function pixelHash(value: Uint8Array): string {
  return createHash("sha256").update(value).digest("hex");
}
function armed(index: number): Recipe {
  const doc = load(FIXTURE);
  const op = doc.ops[index];
  assert.ok(op);
  op.role = "weapon";
  return doc;
}
function legacy(): Recipe {
  const doc = load(FIXTURE);
  for (const op of doc.ops) {
    delete op.role;
  }
  return doc;
}
function inspect(doc: unknown): Extract<InspectResult, { ok: true }> {
  const seen = bakeRecipeInspect(doc, undefined, undefined, TILE);
  assert.ok(seen.ok);
  return seen;
}
function gate(doc: unknown, options?: ReadabilityOptions): ReadabilityReport {
  const seen = inspect(doc);
  return gateReadability1x(seen.baked, seen.attribution, options);
}
function character(doc: unknown): Extract<ReturnType<typeof lintRecipe>, { kind: "recipe-lint" }> {
  const report = lintRecipe(doc, CHARACTER);
  assert.ok("score" in report);
  return report;
}
function recipeGate(doc: unknown): ReadabilityReport {
  return gate(doc, { roles: recipeReadGate(doc).roles });
}

test("P-1 pinned unarmed B1 lints 100 as a character and passes the 1x gate", () => {
  assert.equal(createHash("sha256").update(bytes(FIXTURE)).digest("hex"), PINS.fixture);
  const doc = load(FIXTURE);
  const before = gate(doc);
  assert.equal(before.weapon.checked, true);
  assert.equal(before.reasons.includes("weaponMerged"), true);
  const report = recipeGate(doc);
  assert.equal(report.pass, true);
  assert.deepEqual(report.reasons, []);
  assert.deepEqual(report.weapon, { checked: false, pass: true, reasons: [] });
  assert.equal(report.metrics.weaponPixels, ZERO);
  assert.deepEqual(report.face, { checked: true, pass: true, reasons: [] });
  assert.deepEqual(report.notes, []);
  const lint = character(doc);
  assert.equal(lint.score, FULL_SCORE);
  assert.equal(lint.checks.every((c) => c.level === "pass"), true);
  const roll = rollVariants(doc, undefined, undefined, TILE);
  assert.ok(roll.ok);
  assert.equal(roll.variants.length, VARIANTS);
  for (const variant of roll.variants) {
    assert.equal(variant.keeper, true);
    assert.deepEqual(variant.reasons, []);
  }
});

test("P-1 a copy with one weapon role still gets the weapon checks", () => {
  const doc = armed(WEAPON_OP);
  const report = recipeGate(doc);
  assert.equal(report.weapon.checked, true);
  assert.equal(report.metrics.weaponPixels, WEAPON_PIXELS);
  assert.equal(digest(report), PINS.weaponGate);
  assert.deepEqual(character(doc).metrics.weaponReadability1x, report.weapon);
  const small = armed(SMALL_WEAPON_OP);
  const failed = recipeGate(small);
  assert.deepEqual(failed.weapon, { checked: true, pass: false, reasons: ["weaponTooSmall"] });
  assert.equal(failed.metrics.weaponPixels, SMALL_WEAPON_PIXELS);
  assert.equal(character(small).checks.some((c) => c.id === "readability1x" && c.level === "fail"), true);
  const roll = rollVariants(small, undefined, undefined, TILE);
  assert.ok(roll.ok);
  for (const variant of roll.variants) {
    assert.equal(variant.keeper, false);
    assert.equal(variant.reasons.includes("weaponTooSmall"), true);
  }
  const held = armed(WEAPON_OP);
  const op = held.ops[WEAPON_OP];
  assert.ok(op);
  op.role = "held";
  assert.equal(recipeGate(held).weapon.checked, true);
  assert.equal(recipeGate(held).metrics.weaponPixels, WEAPON_PIXELS);
});

test("P-1 the role-less legacy copy keeps the dark-pixel fallback and its previous report", () => {
  const doc = legacy();
  const decision = recipeReadGate(doc);
  assert.equal(decision.run, false);
  const report = recipeGate(doc);
  assert.deepEqual(report.weapon, { checked: true, pass: false, reasons: ["weaponMerged"] });
  assert.equal(report.metrics.weaponPixels, FALLBACK_PIXELS);
  assert.deepEqual(report.notes, ["roleMissing"]);
  assert.equal(digest(report), PINS.legacyGate);
  assert.equal(digest(character(doc)), PINS.legacyLint);
  assert.deepEqual(gate(doc), report);
  assert.deepEqual(gate(doc, { roles: [] }), report);
  const firstOnly = legacy();
  const first = firstOnly.ops[ZERO];
  assert.ok(first);
  first.role = "hair";
  assert.equal(recipeGate(firstOnly).weapon.checked, false);
});

test("P-1 decoded pixels of all three B1 versions stay unchanged", () => {
  const reference = inspect(load(FIXTURE)).baked.rgba;
  for (const doc of [load(FIXTURE), armed(WEAPON_OP), legacy()]) {
    const pixels = inspect(doc).baked.rgba;
    assert.deepEqual(pixels, reference);
    assert.equal(pixelHash(pixels), PINS.pixels);
  }
});

function listJson(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const rel = dir + "/" + entry.name;
    if (entry.isDirectory()) {
      out.push(...listJson(rel));
    } else if (entry.name.endsWith(".json")) {
      out.push(rel);
    }
  }
  return out.sort();
}

test("P-1 existing recipes keep their bake, lint and Roll 4 output", () => {
  const bg = listJson("tests/fixtures/bg-1a");
  assert.equal(bg.length, BG_COUNT);
  const files = [...listJson("data/recipes"), ...listJson("data/templates/demo.tileproj/recipes"), ...bg].sort();
  assert.equal(files.length, EXISTING_COUNT);
  const hashes: Record<"bake" | "lint" | "characterLint" | "roll", string[]> = { bake: [], lint: [], characterLint: [], roll: [] };
  for (const file of files) {
    const doc = load(file);
    const seen = inspect(doc);
    const baked = bakeRecipe(doc, undefined, undefined, TILE);
    assert.ok(baked.ok, file);
    assert.deepEqual(baked.baked.rgba, seen.baked.rgba, file);
    hashes.bake.push(file + ":" + digest(seen));
    hashes.lint.push(file + ":" + digest(lintRecipe(doc)));
    hashes.characterLint.push(file + ":" + digest(lintRecipe(doc, CHARACTER)));
    hashes.roll.push(file + ":" + digest(rollVariants(doc, undefined, undefined, TILE)));
  }
  assert.equal(digest(hashes.bake), PINS.bake);
  assert.equal(digest(hashes.lint), PINS.lint);
  assert.equal(digest(hashes.characterLint), PINS.characterLint);
  assert.equal(digest(hashes.roll), PINS.roll);
});

test("P-1 demo-map bakes stay byte-identical", () => {
  const recipes: Record<string, Recipe> = {};
  for (const file of readdirSync(join(root, DEMO, "recipes"))) {
    recipes[file.replace(".json", "")] = load(DEMO + "recipes/" + file);
  }
  const map = objectsWithRecipes(load(DEMO + "project.json"), load(DEMO + "maps/map_01JDAM00000000000000000001.json"), undefined, recipes);
  assert.equal(map.objects.length, DEMO_OBJECTS);
  assert.equal(digest(map), PINS.demo);
});

test("P-1 Law 10: reading, baking and saving preserve old, declared-role and rejected stored recipes", () => {
  const dir = mkdtempSync(join(tmpdir(), "tileengine-p1-"));
  try {
    for (const file of [OLD, FIXTURE]) {
      const unknown = load(file);
      unknown["unknownField"] = "keep";
      const invalid = load(file);
      const op = invalid.ops[ZERO];
      assert.ok(op);
      op.role = "invalid-role";
      const storedFiles = [bytes(file).toString("utf8"), JSON.stringify(unknown), JSON.stringify(invalid)];
      for (const [index, stored] of storedFiles.entries()) {
        const path = join(dir, "recipe.json");
        writeFileSync(path, stored);
        const parsed = JSON.parse(readFileSync(path, "utf8")) as Recipe;
        const original = structuredClone(parsed);
        const read = readRecipeDoc(parsed);
        assert.equal(readFileSync(path, "utf8"), stored);
        if (index === ZERO) {
          assert.ok(read.ok);
          assert.equal(read.doc, parsed);
          const baked = bakeRecipe(read.doc, undefined, undefined, TILE);
          assert.ok(baked.ok);
          lintRecipe(read.doc, CHARACTER);
          rollVariants(read.doc, undefined, undefined, TILE);
          writeFileSync(path, JSON.stringify(read.doc));
        } else {
          assert.equal(read.ok, false);
          assert.equal(bakeRecipe(parsed, undefined, undefined, TILE).ok, false);
          writeFileSync(path, JSON.stringify(parsed));
        }
        assert.deepEqual(parsed, original);
        assert.deepEqual(JSON.parse(readFileSync(path, "utf8")), original);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
