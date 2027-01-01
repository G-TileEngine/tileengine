import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, bakeRecipeInspect, deriveVaryMaterials, lintRecipe, mulberry32, NO_VARY_MATERIALS, rollVariants, validateArtRecipe, varyDraw, type VariantCandidate } from "../../src/art/index.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const ZERO = 0, TILE = 32, TILE_48 = 48, STRIDE = 4;
const P2_DEFAULTS = { seed: 0, tile: 32 } as const;
const VARY_SHA = "3e82c16741cb1faf89c766dd7b96e18a13db10e536b94bdd1b7e1af387407a8b";
const ORIG_SHA = "260e744e46baffd2103cfcdb9d5f6dc7b18a918e5bb03baa9fbcb804e83b297b";
const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
type Doc = Record<string, unknown>;
const varyDoc = (): Doc => JSON.parse(text("tests/fixtures/p-2/hooded-mage-vary.json")) as Doc;
const origDoc = (): Doc => JSON.parse(text("tests/fixtures/p-2/hooded-mage-original.json")) as Doc;
const rgbaOf = (doc: unknown, seed: number | undefined, tile: number): Uint8Array => {
  const b = bakeRecipe(doc, undefined, seed, tile);
  assert.equal(b.ok, true);
  if (!b.ok) {
    throw new Error("bake failed");
  }
  return b.baked.rgba;
};

test("P-2 fixture pins the redone hooded-mage and reports the size reduction", () => {
  const varyText = text("tests/fixtures/p-2/hooded-mage-vary.json"), origText = text("tests/fixtures/p-2/hooded-mage-original.json");
  assert.equal(sha(varyText), VARY_SHA);
  assert.equal(sha(origText), ORIG_SHA);
  const vary = varyDoc(), ops = vary["ops"] as unknown[];
  assert.equal(ops.length, 9);
  assert.equal((origDoc()["ops"] as unknown[]).length, 25);
  assert.equal(JSON.stringify(vary).includes("\"when\""), false);
  const before = Buffer.byteLength(origText), after = Buffer.byteLength(varyText);
  assert.equal(before, 18023);
  assert.equal(after, 6148);
  assert.equal(after < before, true);
});

test("P-2 seed 0 returns the authored materials by reference and bakes the authored doc", () => {
  const doc = varyDoc(), mats = doc["materials"];
  assert.equal(deriveVaryMaterials(doc, ZERO), mats);
  const stripped = varyDoc();
  delete (stripped["vary"] as Doc)["materials"];
  assert.equal(Buffer.compare(rgbaOf(doc, ZERO, TILE), rgbaOf(stripped, ZERO, TILE)), 0);
  assert.equal(Buffer.compare(rgbaOf(doc, undefined, TILE), rgbaOf(stripped, undefined, TILE)), 0);
  const seen = bakeRecipeInspect(doc, undefined, ZERO, TILE), seen0 = bakeRecipeInspect(stripped, undefined, ZERO, TILE);
  assert.equal(seen.ok && seen0.ok, true);
  if (seen.ok && seen0.ok) {
    assert.equal(Buffer.compare(seen.baked.rgba, seen0.baked.rgba), 0);
  }
  assert.equal(Buffer.compare(rgbaOf(doc, ZERO, TILE), rgbaOf(origDoc(), ZERO, TILE)), 0);
  const none: Doc = { formatVersion: 2 };
  assert.equal(deriveVaryMaterials(none, ZERO), NO_VARY_MATERIALS);
});

test("P-2 nonzero seeds draw after vary.params and vary.shift and never mutate doc.materials", () => {
  const doc = varyDoc();
  (doc["vary"] as Doc)["params"] = { robe: [0, 2] };
  doc["params"] = { robe: { type: "int", default: 0, min: 0, max: 2 } };
  (doc["vary"] as Doc)["shift"] = 1;
  const before = JSON.stringify(doc["materials"]);
  const mats = doc["materials"] as Record<string, string>;
  const choices = (doc["vary"] as Doc)["materials"] as Record<string, string[]>;
  for (const seed of [1, 2, 3, 7, 99, 4285904361]) {
    const next = mulberry32(seed);
    next();
    next();
    next();
    const expect: Record<string, string> = { ...mats };
    for (const slot of Object.keys(choices).sort()) {
      const list = choices[slot] as string[];
      expect[slot] = list[varyDraw(next(), ZERO, list.length - 1)] as string;
    }
    const got = deriveVaryMaterials(doc, seed) as Record<string, string>;
    assert.deepEqual(got, expect);
    assert.notEqual(got, mats);
  }
  assert.equal(JSON.stringify(doc["materials"]), before);
});

test("P-2 Roll 4 rolls four seeded material variants and repeats for the same seed", () => {
  const doc = varyDoc();
  const a = rollVariants(doc, undefined, P2_DEFAULTS.seed, TILE), b = rollVariants(doc, undefined, P2_DEFAULTS.seed, TILE);
  assert.equal(a.ok && b.ok, true);
  if (!a.ok || !b.ok) {
    throw new Error("roll failed");
  }
  assert.equal(a.variants.length, 4);
  const ramps = new Set(["team_blue", "petal_purple", "team_red", "glow", "water", "petal_pink"]);
  assert.equal(ramps.size, 6);
  for (let s = 0; s < 4; s++) {
    const va = a.variants[s] as VariantCandidate, vb = b.variants[s] as VariantCandidate;
    assert.equal(va.seed, vb.seed);
    assert.equal(Buffer.compare(va.rgba, vb.rgba), 0);
    const picked = deriveVaryMaterials(doc, va.seed) as Record<string, string>;
    assert.equal(["team_blue", "petal_purple", "team_red"].includes(picked["robe"] as string), true);
    assert.equal(["glow", "water", "petal_pink"].includes(picked["orb"] as string), true);
  }
  const orig = origDoc();
  let matched = 0;
  for (const v of a.variants) {
    let hit = false;
    for (let robe = 0; robe <= 2; robe++) {
      for (let orb = 0; orb <= 2; orb++) {
        const c = bakeRecipe(orig, { robe, orb }, ZERO, TILE);
        if (c.ok && Buffer.compare(c.baked.rgba, v.rgba) === 0) {
          hit = true;
        }
      }
    }
    if (hit) {
      matched += 1;
    }
  }
  assert.equal(matched, 4);
});

test("P-2 Law 10 reads and bakes without rewriting stored recipes", () => {
  for (const path of ["data/recipes/moss-crate@1.json", "tests/fixtures/p-2/hooded-mage-vary.json"]) {
    const raw = text(path), doc = JSON.parse(raw) as Doc, before = JSON.stringify(doc);
    const read = readRecipeDoc(doc);
    assert.equal(read.ok, true);
    if (!read.ok) {
      throw new Error("read failed");
    }
    assert.equal(read.doc, doc);
    const baked = bakeRecipe(doc, undefined, 7, TILE);
    assert.equal(baked.ok, true);
    assert.equal(JSON.stringify(doc), before);
    assert.equal(JSON.stringify(read.doc), before);
  }
  const bad = varyDoc();
  (bad["vary"] as Doc)["materials"] = { cloak: ["gold"] };
  const stored = JSON.stringify(bad);
  const rejected = readRecipeDoc(bad);
  assert.equal(rejected.ok, false);
  if (!rejected.ok) {
    assert.equal(rejected.code, "recipeInvalid");
    assert.equal(rejected.reason, 'bad vary material "cloak"');
  }
  assert.equal(JSON.stringify(bad), stored);
  assert.equal(Object.hasOwn((bad["vary"] as Doc)["materials"] as Doc, "cloak"), true);
});

test("P-2 existing recipes keep bake, lint and Roll 4 bytes", () => {
  const lines = text("tests/fixtures/p-2/existing-recipes.sha256").trim().split("\n");
  assert.equal(lines.length, 62);
  for (const line of lines) {
    const [file, tileText, bake, lint, roll] = line.split(" ");
    const tile = Number(tileText), doc = JSON.parse(text(file as string)) as unknown;
    const b = bakeRecipe(doc, undefined, ZERO, tile);
    assert.equal(b.ok ? sha(b.baked.rgba) : "fail", bake, file);
    const l = lintRecipe(doc);
    assert.equal(sha(JSON.stringify(l, (_k, v) => v instanceof Uint8Array ? Array.from(v) : v)), lint, file);
    const r = rollVariants(doc, undefined, ZERO, tile);
    const rollHash = r.ok ? sha(r.variants.map((v) => sha(v.rgba) + ":" + v.seed + ":" + JSON.stringify(v.params)).join("|")) : "fail";
    assert.equal(rollHash, roll, file);
  }
  assert.equal(TILE_48, 48);
  assert.equal(STRIDE, 4);
  assert.equal(validateArtRecipe(varyDoc()).ok, true);
});
