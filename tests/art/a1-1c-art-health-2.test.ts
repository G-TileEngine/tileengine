import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ART_HEALTH_2_DEFAULTS, bakeRecipe, bakeRecipeInspect, lintArtHealth, lintArtHealthII, type ArtRecipe, type OpAttribution } from "../../src/art/index.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO_VALUE = 0;
type Px = { w: number; h: number; rgba: Uint8Array };
const blank = (w: number, h: number): Px => ({ w, h, rgba: new Uint8Array(w * h * STRIDE) });
const OPS: OpAttribution["ops"] = [0, 1, 2, 3, 4].map((i) => ({ id: i, index: i, op: "put" as const, mat: "leaf", role: "none" as const, paintedPixels: 1, visiblePixels: 1, bbox: null }));
const attr = (w: number, h: number): OpAttribution => ({ w, h, opIndex: new Int16Array(w * h).fill(-1), ops: OPS });
function paint(px: Px, x: number, y: number, r: number, g: number, b: number): void {
  const i = (y * px.w + x) * STRIDE;
  px.rgba[i] = r;
  px.rgba[i + 1] = g;
  px.rgba[i + 2] = b;
  px.rgba[i + ALPHA] = OPAQUE;
}
function fill(px: Px, x0: number, y0: number, w: number, h: number, c: readonly [number, number, number]): void {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) paint(px, x, y, c[0], c[1], c[2]);
  }
}
const codes = (r: { findings: readonly { code: string }[] }): string[] => r.findings.map((f) => f.code);
const MID: readonly [number, number, number] = [120, 110, 90], DARK: readonly [number, number, number] = [20, 18, 16], BRIGHT: readonly [number, number, number] = [250, 250, 245];
test("A1-1c moss-crate passes lint II and unified lint with unchanged v1 golden pixels", () => {
  const seen = bakeRecipeInspect(MOSS, undefined, 11, 32);
  assert.ok(seen.ok);
  const plain = bakeRecipe(MOSS, undefined, 11, 32);
  assert.ok(plain.ok);
  assert.equal(createHash("sha256").update(seen.baked.rgba).digest("hex"), MOSS_SHA);
  assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
  const two = lintArtHealthII(seen.baked, seen.attribution);
  assert.equal(two.ok, true);
  assert.deepEqual(two.findings, []);
  const all = lintArtHealth(seen.baked, seen.attribution);
  assert.equal(all.ok, true);
  assert.deepEqual(all.findings, []);
  assert.equal(ART_HEALTH_2_DEFAULTS.maxReportPixels, 256);
  assert.equal(ART_HEALTH_2_DEFAULTS.eyeBarMinRuns, 2);
});
test("A1-1c paletteCount passes 16 colours and flags 17 with the spilling op", () => {
  const px = blank(16, 16), a = attr(16, 16);
  fill(px, 2, 2, 12, 12, MID);
  for (let k = 0; k < 15; k++) {
    paint(px, 2 + k % 12, 2 + Math.floor(k / 12), 10 + k * 12, 40, 200);
    a.opIndex[(2 + Math.floor(k / 12)) * 16 + 2 + k % 12] = 1;
  }
  const pass = lintArtHealthII(px, a);
  assert.equal(pass.metrics.paletteColors, 16);
  assert.equal(codes(pass).includes("paletteCount"), false);
  paint(px, 13, 13, 250, 5, 5);
  a.opIndex[13 * 16 + 13] = 3;
  const fail = lintArtHealthII(px, a);
  const hit = fail.findings.find((f) => f.code === "paletteCount");
  assert.ok(hit);
  assert.equal(hit.opIndex, 3);
  assert.equal(hit.value, 17);
  assert.equal(fail.ok, false);
});
test("A1-1c lumaContrast passes a high-contrast sprite and flags a flat one", () => {
  const px = blank(12, 12), a = attr(12, 12);
  fill(px, 1, 1, 10, 10, DARK);
  fill(px, 3, 3, 6, 6, BRIGHT);
  const pass = lintArtHealthII(px, a);
  assert.equal(codes(pass).includes("lumaContrast"), false);
  assert.ok(pass.metrics.lumaSpread >= ART_HEALTH_2_DEFAULTS.minLumaSpread);
  const flat = blank(12, 12);
  fill(flat, 1, 1, 10, 10, MID);
  fill(flat, 3, 3, 6, 6, [130, 118, 96]);
  const fail = lintArtHealthII(flat, a);
  const hit = fail.findings.find((f) => f.code === "lumaContrast");
  assert.ok(hit);
  assert.ok((hit.value ?? ZERO_VALUE) < ART_HEALTH_2_DEFAULTS.minLumaSpread);
});
test("A1-1c hotCore passes scattered sparkles and flags one large bright cluster", () => {
  const px = blank(20, 20), a = attr(20, 20);
  fill(px, 1, 1, 18, 18, MID);
  let sparkles = 0;
  for (let y = 2; y < 18; y++) {
    for (let x = 2 + (y % 2); x < 18; x += 2) {
      paint(px, x, y, BRIGHT[0], BRIGHT[1], BRIGHT[2]);
      sparkles++;
    }
  }
  const pass = lintArtHealthII(px, a);
  assert.equal(codes(pass).includes("hotCore"), false);
  assert.ok(sparkles / pass.metrics.opaquePixels > ART_HEALTH_2_DEFAULTS.maxHotCoreShare);
  assert.equal(pass.metrics.hotCorePixels, 1);
  const big = blank(20, 20);
  fill(big, 1, 1, 18, 18, MID);
  fill(big, 4, 4, 10, 10, BRIGHT);
  for (let y = 4; y < 14; y++) {
    for (let x = 4; x < 14; x++) a.opIndex[y * 20 + x] = 2;
  }
  const fail = lintArtHealthII(big, a);
  const hit = fail.findings.find((f) => f.code === "hotCore");
  assert.ok(hit);
  assert.equal(hit.opIndex, 2);
  assert.ok((hit.value ?? ZERO_VALUE) > ART_HEALTH_2_DEFAULTS.maxHotCoreShare);
});
test("A1-1c eyeBar is opt-in, passes two separated eyes, and flags one merged dark bar", () => {
  const px = blank(20, 20), a = attr(20, 20);
  fill(px, 2, 1, 16, 18, MID);
  fill(px, 6, 6, 2, 1, DARK);
  fill(px, 12, 6, 2, 1, DARK);
  assert.equal(codes(lintArtHealthII(px, a)).includes("eyeBar"), false);
  const eyes = lintArtHealthII(px, a, { checkEyeBar: true });
  assert.equal(codes(eyes).includes("eyeBar"), false);
  assert.equal(eyes.metrics.eyeBarRuns >= 2, true);
  const bar = blank(20, 20);
  fill(bar, 2, 1, 16, 18, MID);
  fill(bar, 6, 6, 8, 1, DARK);
  for (let x = 6; x < 14; x++) a.opIndex[6 * 20 + x] = 4;
  const fail = lintArtHealthII(bar, a, { checkEyeBar: true });
  const hit = fail.findings.find((f) => f.code === "eyeBar");
  assert.ok(hit);
  assert.equal(hit.opIndex, 4);
  assert.equal(hit.value, 1);
});
test("A1-1c coverageBounds is opt-in and flags sparse and overfilled sprites", () => {
  const a = attr(20, 20);
  const sparse = blank(20, 20);
  fill(sparse, 9, 9, 2, 2, MID);
  assert.equal(codes(lintArtHealthII(sparse, a)).includes("coverageBounds"), false);
  const s = lintArtHealthII(sparse, a, { checkCoverage: true });
  assert.equal(codes(s).includes("coverageBounds"), true);
  const full = blank(20, 20);
  fill(full, 0, 0, 20, 20, MID);
  fill(full, 0, 0, 20, 2, DARK);
  const f = lintArtHealthII(full, a, { checkCoverage: true });
  const hit = f.findings.find((x) => x.code === "coverageBounds");
  assert.ok(hit);
  assert.ok((hit.value ?? ZERO_VALUE) > ART_HEALTH_2_DEFAULTS.maxCoverage);
  const mid = blank(20, 20);
  fill(mid, 4, 4, 12, 12, MID);
  fill(mid, 4, 4, 12, 2, DARK);
  assert.equal(codes(lintArtHealthII(mid, a, { checkCoverage: true })).includes("coverageBounds"), false);
});
test("A1-1c unified lint merges Part I and Part II findings and caps reported pixels", () => {
  const px = blank(60, 60), a = attr(60, 60);
  const all = lintArtHealth(px, a);
  assert.equal(all.ok, false);
  assert.deepEqual(codes(all), ["emptySprite"]);
  const many = blank(40, 40), b = attr(40, 40);
  fill(many, 0, 0, 40, 40, MID);
  let n = 0;
  for (let y = 0; y < 40 && n < 300; y++) {
    for (let x = 0; x < 40 && n < 300; x++) {
      paint(many, x, y, n % 256, Math.floor(n / 256) * 40 + 3, (n * 7) % 256);
      n++;
    }
  }
  const one = lintArtHealthII(many, b);
  const two = lintArtHealthII(many, b);
  assert.deepEqual(one, two);
  const hit = one.findings.find((f) => f.code === "paletteCount");
  assert.ok(hit);
  assert.equal(hit.pixels?.length, ART_HEALTH_2_DEFAULTS.maxReportPixels);
  const merged = lintArtHealth(many, b);
  const partOne = merged.findings.filter((f) => !one.findings.some((g) => g.code === f.code));
  assert.deepEqual(merged.findings.slice(partOne.length).map((f) => f.code), one.findings.map((f) => f.code));
  assert.equal(merged.ok, true);
  assert.equal(merged.metrics.paletteColors, one.metrics.paletteColors);
});
