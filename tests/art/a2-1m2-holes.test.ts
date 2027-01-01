import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { bakeBase, bakeRecipe, bakeRecipeInspect, colourise, lintRecipe } from "../../src/art/index.ts";
import { FINISH_DEFAULTS } from "../../src/art/recipe-finish.ts";
import { validateArtRecipe } from "../../src/art/recipe-validate.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";
type Doc = Record<string, unknown>;
type Op = Record<string, unknown>;
const root = new URL("../../", import.meta.url);
const read = (p: string): Doc => JSON.parse(readFileSync(new URL(p, root), "utf8")) as Doc;
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const SEED = 0, TILE = 32, TILE_48 = 48, STRIDE = 4, ALPHA = 3, NO_OP = -1, CLEAR = 0;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88";
const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
const THIN = ["frame_r", "frame_b", "frame_g", "handlebars", "crank", "pelican_leg"];
const PELICAN_HOLES_CLEARED = 70, PELICAN_HOLES_OPT_OUT_CLEARED = 94, PELICAN_AUTHORED = 334, LINT_CLEAN = 100;
const NO_FINISH: Doc = {};
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const opsOf = (d: Doc): Op[] => d["ops"] as Op[];
const finishOf = (d: Doc): Doc => (d["finish"] as Doc | undefined) ?? NO_FINISH;
const rgbaOf = (doc: unknown, tile = TILE): Uint8Array => {
  const b = bakeRecipe(doc, undefined, SEED, tile);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? b.baked.rgba : new Uint8Array(0);
};
const ownersOf = (doc: unknown): Int16Array => {
  const b = bakeRecipeInspect(doc, undefined, SEED, TILE);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? b.attribution.opIndex : new Int16Array(0);
};
const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
const opaqueAt = (rgba: Uint8Array, i: number): boolean => (rgba[i * STRIDE + ALPHA] ?? CLEAR) > CLEAR;
/** Counts pixels that lost opacity, gained opacity, and authored pixels whose RGBA changed, judged by the before bake's attribution. */
function diff(before: unknown, after: unknown): { cleared: number; added: number; authoredChanged: number } {
  const a = rgbaOf(before), b = rgbaOf(after), own = ownersOf(before);
  let cleared = 0, added = 0, authoredChanged = 0;
  for (let i = 0; i < own.length; i++) {
    const pa = a.subarray(i * STRIDE, i * STRIDE + STRIDE), pb = b.subarray(i * STRIDE, i * STRIDE + STRIDE);
    if (Buffer.from(pa).equals(Buffer.from(pb))) {
      continue;
    }
    if ((own[i] ?? NO_OP) !== NO_OP) {
      authoredChanged++;
    }
    if (opaqueAt(a, i) && !opaqueAt(b, i)) {
      cleared++;
    } else if (!opaqueAt(a, i) && opaqueAt(b, i)) {
      added++;
    }
  }
  return { cleared, added, authoredChanged };
}
const pelican = (): Doc => read("tests/fixtures/a2-1m1/pelican-bike.json");
const variant = (holes: string | undefined, thin: boolean, outline?: string): Doc => {
  const d = pelican();
  for (const op of opsOf(d)) {
    if (thin && THIN.includes(String(op["id"]))) {
      op["outline"] = false;
    }
  }
  const finish = { ...finishOf(d) };
  if (holes !== undefined) {
    finish["holes"] = holes;
  }
  if (outline !== undefined) {
    finish["outline"] = outline;
  }
  d["finish"] = finish;
  return d;
};
const withHoles = (d: Doc, holes: string): Doc => ({ ...clone(d), formatVersion: 2, finish: { ...finishOf(d), holes } });
const lintScore = (d: unknown): unknown => {
  const l = lintRecipe(d);
  return "score" in l ? l.score : l;
};

test("A2-1m2 defaults: finish.holes defaults to fill (Law 12)", () => {
  assert.equal(FINISH_DEFAULTS.holes, "fill");
});

test("A2-1m2 binding: holes fill and open give identical pixels wherever no enclosed holes exist", () => {
  const moss = read("data/recipes/moss-crate@1.json"), lantern = read("data/recipes/stone-lantern@1.json");
  for (const [name, d] of [["moss-crate lifted", moss], ["stone-lantern@1", lantern]] as const) {
    assert.equal(same(rgbaOf(withHoles(d, "fill")), rgbaOf(withHoles(d, "open"))), true, name);
    assert.equal(same(rgbaOf(withHoles(d, "open")), rgbaOf({ ...clone(d), formatVersion: 2 })), true, name);
  }
});

test("A2-1m2 pelican: holes open clears 70 outline px, the wheels become rings, and no authored pixel changes", () => {
  const before = pelican(), open = variant("open", false);
  assert.equal([...ownersOf(before)].filter((o) => o !== NO_OP).length, PELICAN_AUTHORED);
  assert.deepEqual(diff(before, open), { cleared: PELICAN_HOLES_CLEARED, added: 0, authoredChanged: 0 });
  assert.equal(same(rgbaOf(variant("fill", false)), rgbaOf(before)), true);
  assert.equal(lintScore(open), LINT_CLEAN);
});

test("A2-1m2 pelican: holes open plus outline false on the thin parts clears 94 outline px and changes no authored pixel", () => {
  const before = pelican(), both = variant("open", true);
  assert.deepEqual(diff(before, both), { cleared: PELICAN_HOLES_OPT_OUT_CLEARED, added: 0, authoredChanged: 0 });
  assert.equal(lintScore(both), LINT_CLEAN);
});

test("A2-1m2 none: with finish.outline none, holes absent, fill and open give identical pixels", () => {
  const none = rgbaOf(variant(undefined, false, "none"));
  for (const holes of ["fill", "open"]) {
    assert.equal(same(rgbaOf(variant(holes, false, "none")), none), true, holes);
    assert.equal(same(rgbaOf(variant(holes, true, "none")), rgbaOf(variant(undefined, true, "none"))), true, holes);
  }
});

test("A2-1m2 goldens: holes absent, or fill, keeps every golden byte-identical", () => {
  const moss = read("data/recipes/moss-crate@1.json");
  assert.equal(sha(rgbaOf(moss)), MOSS_SHA);
  assert.equal(sha(colourise(bakeBase("crate", TILE).sprite)), CRATE_32_SHA);
  assert.equal(sha(colourise(bakeBase("crate", TILE_48).sprite)), CRATE_48_SHA);
  const lifted = { ...moss, formatVersion: 2 };
  assert.equal(same(rgbaOf(lifted), rgbaOf(moss)), true);
  assert.equal(same(rgbaOf(withHoles(moss, "fill")), rgbaOf(moss)), true);
  const dirs = ["data/recipes/", "tests/fixtures/bg-1a/hardened/", "tests/fixtures/bg-1a/naive/"];
  let checked = 0, bg = 0;
  for (const dir of dirs) {
    for (const f of readdirSync(new URL(dir, root)).filter((n) => n.endsWith(".json")).sort()) {
      const d = read(dir + f);
      if (d["formatVersion"] !== 2) {
        continue;
      }
      assert.equal(same(rgbaOf(withHoles(d, "fill")), rgbaOf(d)), true, dir + f);
      checked++;
      if (dir.includes("bg-1a")) {
        bg++;
      }
    }
  }
  assert.equal(bg, 24);
  assert.equal(checked >= 25, true);
});

test("A2-1m2 validation: both readers accept fill and open, report bad finish holes, and keep bad finish", () => {
  const base = { kind: "art-recipe", formatVersion: 2, id: "holes-test", version: 1, name: "Holes Test", size: { w: 16, h: 16 }, ops: [{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 } }] };
  const rows: readonly [string, Doc, string | null][] = [
    ["fill", { ...base, finish: { holes: "fill" } }, null],
    ["open", { ...base, finish: { holes: "open" } }, null],
    ["open none", { ...base, finish: { holes: "open", outline: "none" } }, null],
    ["Open", { ...base, finish: { holes: "Open" } }, "bad finish holes"],
    ["closed", { ...base, finish: { holes: "closed" } }, "bad finish holes"],
    ["true", { ...base, finish: { holes: true } }, "bad finish holes"],
    ["null", { ...base, finish: { holes: null } }, "bad finish holes"],
    ["hole", { ...base, finish: { hole: "open" } }, "bad finish"],
    ["bad outline and holes", { ...base, finish: { outline: "None", holes: "Open" } }, "bad finish"],
  ];
  for (const [name, doc, reason] of rows) {
    const before = JSON.stringify(doc), p = readRecipeDoc(doc), a = validateArtRecipe(doc);
    assert.equal(p.ok, reason === null, name);
    assert.equal(a.ok, reason === null, name);
    if (reason !== null) {
      assert.equal(!p.ok && p.reason, reason, name);
      assert.equal(!a.ok && a.reason, reason, name);
    }
    assert.equal(JSON.stringify(doc), before, name);
  }
});
