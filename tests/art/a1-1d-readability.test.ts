import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { READABILITY_DEFAULTS, bakeRecipe, bakeRecipeInspect, gateReadability1x, outlineRgb, stepOf, type ArtRecipe, type OpAttribution } from "../../src/art/index.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO = 0;
type Px = { w: number; h: number; rgba: Uint8Array };
const blank = (w: number, h: number): Px => ({ w, h, rgba: new Uint8Array(w * h * STRIDE) });
const SKIN = stepOf("skin", 3), EYE = stepOf("iron", 0), CLOAK = stepOf("roof_slate", 2);
const BLADE = stepOf("steel", 6), DULL = stepOf("steel", 2), GLOW = stepOf("straw", 2);
function paint(px: Px, x: number, y: number, c: readonly number[]): void {
  px.rgba.set([c[0] ?? ZERO, c[1] ?? ZERO, c[2] ?? ZERO, OPAQUE], (y * px.w + x) * STRIDE);
}
function fill(px: Px, x0: number, y0: number, w: number, h: number, c: readonly number[]): void {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) paint(px, x, y, c);
  }
}
function figure(eyes: string, weapon?: readonly number[], line?: readonly number[]): Px {
  const px = blank(24, 28);
  fill(px, 6, 2, 12, 8, SKIN);
  fill(px, 6, 10, 12, 14, CLOAK);
  if (eyes === "two") {
    fill(px, 9, 6, 2, 1, EYE);
    fill(px, 13, 6, 2, 1, EYE);
  }
  if (eyes === "bar") {
    fill(px, 9, 6, 6, 1, EYE);
  }
  if (eyes === "pin") {
    paint(px, 9, 6, EYE);
    paint(px, 14, 6, EYE);
  }
  if (eyes === "low") {
    fill(px, 9, 6, 2, 1, GLOW);
    fill(px, 13, 6, 2, 1, GLOW);
  }
  if (line !== undefined) {
    fill(px, 17, 10, 1, 14, line);
  }
  if (weapon !== undefined) {
    fill(px, 18, 11, 1, 8, weapon);
  }
  return px;
}
test("A1-1d moss-crate passes the 1x gate at tile 32 and 48 with unchanged v1 golden pixels", () => {
  for (const tile of [32, 48]) {
    const seen = bakeRecipeInspect(MOSS, undefined, 11, tile);
    assert.ok(seen.ok);
    const plain = bakeRecipe(MOSS, undefined, 11, tile);
    assert.ok(plain.ok);
    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
    const gate = gateReadability1x(seen.baked, seen.attribution);
    assert.equal(gate.pass, true);
    assert.deepEqual(gate.reasons, []);
    assert.equal(gate.face.checked, false);
    assert.equal(gate.weapon.checked, false);
  }
  const base = bakeRecipeInspect(MOSS, undefined, 11, 32);
  assert.ok(base.ok);
  assert.equal(createHash("sha256").update(base.baked.rgba).digest("hex"), MOSS_SHA);
  assert.equal(READABILITY_DEFAULTS.maxReportPixels, 256);
});
test("A1-1d two separated 2-px eyes and a bright side weapon pass; a merged eye bar fails eyesMerged", () => {
  const pass = gateReadability1x(figure("two", BLADE));
  assert.equal(pass.pass, true);
  assert.deepEqual(pass.reasons, []);
  assert.equal(pass.face.checked, true);
  assert.equal(pass.weapon.checked, true);
  assert.equal(pass.metrics.eyeClusters, 2);
  assert.deepEqual(pass.notes, ["roleMissing"]);
  const bar = gateReadability1x(figure("bar"));
  assert.equal(bar.pass, false);
  assert.deepEqual(bar.reasons, ["eyesMerged"]);
  assert.equal(bar.face.pass, false);
  assert.ok(bar.marks.length > 0);
});
test("A1-1d pinpoint eyes fail eyeTooSmall and low-contrast eyes fail eyeContrast", () => {
  assert.deepEqual(gateReadability1x(figure("pin")).reasons, ["eyeTooSmall", "speckle"]);
  const low = gateReadability1x(figure("low"));
  assert.deepEqual(low.reasons, ["eyeContrast"]);
  assert.ok(low.metrics.eyeContrast < READABILITY_DEFAULTS.eyeLumaGap);
  assert.deepEqual(gateReadability1x(figure("none")).reasons, ["eyeTooSmall"]);
});
test("A1-1d weapon merged into the cloak, tiny weapon, and broken weapon fail; an outline line separates", () => {
  const merged = gateReadability1x(figure("two", DULL));
  assert.deepEqual(merged.reasons, ["weaponMerged"]);
  assert.equal(merged.metrics.weaponSeparation, 0);
  assert.equal(merged.weapon.pass, false);
  assert.equal(gateReadability1x(figure("two", DULL, outlineRgb("roof_slate"))).pass, true);
  const tiny = figure("two");
  fill(tiny, 18, 12, 1, 2, BLADE);
  assert.deepEqual(gateReadability1x(tiny).reasons, ["weaponTooSmall"]);
  const broken = figure("two");
  fill(broken, 18, 11, 1, 2, BLADE);
  fill(broken, 18, 14, 1, 2, BLADE);
  fill(broken, 18, 17, 1, 2, BLADE);
  assert.equal(gateReadability1x(broken).reasons.includes("weaponBroken"), true);
});
test("A1-1d op roles pick face, eyes and weapon regions without the roleMissing note", () => {
  const px = figure("two", DULL);
  const opIndex = Int16Array.from({ length: 24 * 28 }, (_, i) => {
    const x = i % 24, y = Math.floor(i / 24), eye = y === 6 && ((x >= 9 && x <= 10) || (x >= 13 && x <= 14));
    return px.rgba[i * STRIDE + ALPHA] === 0 ? -1 : eye ? 0 : x === 18 && y >= 11 && y < 19 ? 3 : y < 10 ? 1 : 2;
  });
  const ops: OpAttribution["ops"] = [0, 1, 2, 3].map((i) => ({ id: i, index: i, op: "put" as const, mat: null, role: "none" as const, paintedPixels: 1, visiblePixels: 1, bbox: null }));
  const attr: OpAttribution = { w: 24, h: 28, opIndex, ops };
  const byRole = gateReadability1x(px, attr, { roles: ["eyes", "face", "body", "weapon"] });
  assert.deepEqual(byRole.reasons, ["weaponMerged"]);
  assert.deepEqual(byRole.notes, []);
  assert.equal(byRole.metrics.weaponPixels, 8);
});
test("A1-1d degenerate canvases pass unchecked, results repeat, and marks stay capped", () => {
  for (const [w, h] of [[0, 0], [0, 5], [5, 0], [1, 1]] as const) {
    const gate = gateReadability1x(blank(w, h));
    assert.equal(gate.pass, true);
    assert.equal(gate.face.checked, false);
  }
  const noisy = figure("two", BLADE);
  for (let k = 0; k < 6; k++) paint(noisy, 7 + k * 2, 4, EYE);
  const one = gateReadability1x(noisy), two = gateReadability1x(noisy);
  assert.deepEqual(one, two);
  assert.equal(one.reasons.includes("speckle"), true);
  const wide = blank(300, 20);
  fill(wide, 0, 0, 300, 20, SKIN);
  for (let x = 0; x < 300; x += 2) paint(wide, x, 3, EYE);
  const big = gateReadability1x(wide);
  assert.ok(big.marks.length <= READABILITY_DEFAULTS.maxReportPixels);
  const before = wide.rgba.slice();
  gateReadability1x(wide);
  assert.deepEqual(wide.rgba, before);
});
