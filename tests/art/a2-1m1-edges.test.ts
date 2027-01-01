import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipe, bakeRecipeInspect, lintRecipe } from "../../src/art/index.ts";
import { FINISH_DEFAULTS, OP_EDGE_DEFAULTS } from "../../src/art/recipe-finish.ts";
import { validateArtRecipe } from "../../src/art/recipe-validate.ts";
import { readRecipeDoc } from "../../src/project/read/recipe.ts";
type Doc = Record<string, unknown>;
type Op = Record<string, unknown>;
const root = new URL("../../", import.meta.url);
const read = (p: string): Doc => JSON.parse(readFileSync(new URL(p, root), "utf8")) as Doc;
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const SEED = 0, TILE = 32, STRIDE = 4, ALPHA = 3, NO_OP = -1, CLEAR = 0;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const THIN = ["frame_r", "frame_b", "frame_g", "handlebars", "crank", "pelican_leg"];
const PELICAN_OPT_OUT_CLEARED = 46, PELICAN_NONE_CLEARED = 205, PELICAN_AUTHORED = 334;
const NO_FINISH: Doc = {};
const LINT_CLEAN = 100, LINT_READABILITY_FAIL = 75;
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const opsOf = (d: Doc): Op[] => d["ops"] as Op[];
const rgbaOf = (doc: unknown): Uint8Array => {
  const b = bakeRecipe(doc, undefined, SEED, TILE);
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
const withThin = (value: boolean | undefined, outline?: string): Doc => {
  const d = pelican();
  for (const op of opsOf(d)) {
    if (THIN.includes(String(op["id"])) && value !== undefined) {
      op["outline"] = value;
    }
  }
  if (outline !== undefined) {
    (d["finish"] as Doc)["outline"] = outline;
  }
  return d;
};
const v2 = (ops: readonly unknown[], extra: Doc = {}): Doc => ({ kind: "art-recipe", formatVersion: 2, id: "edges-test", version: 1, name: "Edges Test", size: { w: 16, h: 16 }, ops, ...extra });
const colourAt = (rgba: Uint8Array, x: number, y: number): string => [...rgba.subarray((y * 16 + x) * STRIDE, (y * 16 + x) * STRIDE + STRIDE)].join(",");

test("A2-1m1 defaults: per-op outline and selout default to true (Law 12)", () => {
  assert.deepEqual(OP_EDGE_DEFAULTS, { outline: true, selout: true });
});

test("A2-1m1 pelican: outline false on the thin parts clears 46 outline px and changes no authored pixel", () => {
  const before = pelican(), after = withThin(false);
  assert.equal([...ownersOf(before)].filter((o) => o !== NO_OP).length, PELICAN_AUTHORED);
  assert.deepEqual(diff(before, after), { cleared: PELICAN_OPT_OUT_CLEARED, added: 0, authoredChanged: 0 });
  const lint = lintRecipe(after);
  assert.equal(lint.ok ? lint.score : -1, 100);
  assert.equal(same(rgbaOf(withThin(true)), rgbaOf(before)), true);
});

test("A2-1m1 none: finish.outline none removes the 205 px ring, keeps authored pixels, and keeps lint checks (EA ruling A2M-R1)", () => {
  const before = pelican(), none = withThin(undefined, "none");
  assert.deepEqual(diff(before, none), { cleared: PELICAN_NONE_CLEARED, added: 0, authoredChanged: 0 });
  const lint = lintRecipe(none);
  assert.equal("score" in lint && lint.ok && lint.score, LINT_CLEAN);
  const armed = [clone(before), clone(none)];
  for (const d of armed) {
    for (const op of opsOf(d)) {
      if (op["id"] === "body_w") {
        op["role"] = "weapon";
      }
    }
  }
  const armedBefore = lintRecipe(armed[0]), armedNone = lintRecipe(armed[1]);
  assert.equal("score" in armedBefore && armedBefore.ok && armedBefore.score, LINT_CLEAN);
  assert.equal("score" in armedNone && !armedNone.ok && armedNone.score, LINT_READABILITY_FAIL);
});

test("A2-1m1 none overrides per-op outline: true, false and absent per-op outline give the same none pixels", () => {
  const none = rgbaOf(withThin(undefined, "none"));
  for (const v of [true, false]) {
    assert.equal(same(rgbaOf(withThin(v, "none")), none), true, String(v));
  }
});

test("A2-1m1 colourise path: a v2 doc with no finish honours per-op outline false", () => {
  const bar = { op: "rect", x: 4, y: 4, w: 8, h: 1, mat: "steel", shade: { kind: "flat", step: 3 } };
  const plain = rgbaOf(v2([bar])), off = rgbaOf(v2([{ ...bar, outline: false }]));
  assert.equal(diff(v2([bar]), v2([{ ...bar, outline: false }])).authoredChanged, 0);
  assert.equal(same(plain, off), false);
});

test("A2-1m1 selout false: the exempt back part keeps its colour under sel-out and AO, and still darkens nothing extra", () => {
  const back = { op: "rect", x: 2, y: 2, w: 10, h: 10, mat: "crate", shade: { kind: "flat", step: 3 } };
  const front = { op: "rect", x: 7, y: 5, w: 6, h: 5, mat: "steel", shade: { kind: "flat", step: 4 } };
  const fin = { finish: { selout: true, ao: { radius: 1 } } };
  const plain = rgbaOf(v2([back, front])), dark = rgbaOf(v2([back, front], fin)), exempt = rgbaOf(v2([{ ...back, selout: false }, front], fin));
  assert.notEqual(colourAt(dark, 6, 6), colourAt(plain, 6, 6));
  assert.equal(colourAt(exempt, 6, 6), colourAt(plain, 6, 6));
  assert.equal(same(rgbaOf(v2([back, { ...front, selout: false }], fin)), dark), true);
  assert.equal(same(rgbaOf(v2([{ ...back, selout: false }, front])), plain), true);
});

test("A2-1m1 goldens: new keys absent, or outline tinted or ink, keep every golden byte-identical", () => {
  const moss = read("data/recipes/moss-crate@1.json");
  assert.equal(sha(rgbaOf(moss)), MOSS_SHA);
  const lifted = { ...moss, formatVersion: 2 };
  for (const extra of [{}, { finish: { outline: "tinted" } }]) {
    assert.equal(same(rgbaOf({ ...lifted, ...extra }), rgbaOf(moss)), true, JSON.stringify(extra));
  }
  const dirs = ["data/recipes/", "tests/fixtures/bg-1a/hardened/", "tests/fixtures/bg-1a/naive/"];
  let checked = 0;
  for (const dir of dirs) {
    for (const f of readdirSync(new URL(dir, root)).filter((n) => n.endsWith(".json")).sort()) {
      const d = read(dir + f);
      if (d["formatVersion"] !== 2) {
        continue;
      }
      const base = rgbaOf(d);
      const stored = (d["finish"] as Doc | undefined)?.["outline"] ?? FINISH_DEFAULTS.outline;
      const c = clone(d);
      c["finish"] = { ...((c["finish"] as Doc | undefined) ?? NO_FINISH), outline: stored };
      assert.equal(same(rgbaOf(c), base), true, dir + f + " " + String(stored));
      checked++;
    }
  }
  assert.equal(checked >= 25, true);
});

test("A2-1m1 validation: both readers agree, Law 10 keeps stored values, and holes stays bad finish until A2-1m2", () => {
  const base = v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 } }]);
  const rows: readonly [string, Doc, string | null][] = [
    ["outline no", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, outline: "no" }]), "op[0] bad outline"],
    ["selout 1", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, selout: 1 }]), "op[0] bad selout"],
    ["edges", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, edges: { outline: false } }]), "op[0] unknown key"],
    ["none", { ...base, finish: { outline: "none" } }, null],
    ["None", { ...base, finish: { outline: "None" } }, "bad finish"],
    ["holes", { ...base, finish: { holes: "open" } }, "bad finish"],
    ["none bad per-op", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, outline: null }], { finish: { outline: "none" } }), "op[0] bad outline"],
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
