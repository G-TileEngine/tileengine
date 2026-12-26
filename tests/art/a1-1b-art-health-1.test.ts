import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ART_HEALTH_DEFAULTS, bakeRecipe, bakeRecipeInspect, lintArtHealthI, type ArtRecipe, type ArtRecipeOp, type OpAttribution } from "../../src/art/index.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const RGBA_STRIDE = 4, ALPHA_OFFSET = 3, OPAQUE = 255;
const FLAT = { kind: "flat", step: 3 } as const;
const sha = (buf: Uint8Array): string => createHash("sha256").update(buf).digest("hex");
const recipe = (id: string, w: number, h: number, ops: readonly ArtRecipeOp[], extra: Partial<ArtRecipe> = {}): ArtRecipe => ({ kind: "art-recipe", formatVersion: 1, id, version: 1, name: id, size: { w, h }, ops, ...extra });

function inspect(doc: unknown): { baked: { w: number; h: number; rgba: Uint8Array }; attribution: OpAttribution } {
  const r = bakeRecipeInspect(doc, undefined, 11, 32);
  assert.ok(r.ok, r.ok ? "" : r.reason);
  return { baked: r.baked, attribution: r.attribution };
}
function blank(w: number, h: number): { w: number; h: number; rgba: Uint8Array } {
  return { w, h, rgba: new Uint8Array(w * h * RGBA_STRIDE) };
}
function paint(px: { w: number; rgba: Uint8Array }, x: number, y: number, r: number, g: number, b: number): void {
  const i = (y * px.w + x) * RGBA_STRIDE;
  px.rgba[i] = r;
  px.rgba[i + 1] = g;
  px.rgba[i + 2] = b;
  px.rgba[i + ALPHA_OFFSET] = OPAQUE;
}
function emptyAttr(w: number, h: number, ops: OpAttribution["ops"] = []): OpAttribution {
  return { w, h, opIndex: new Int16Array(w * h).fill(-1), ops };
}
function codes(report: { findings: readonly { code: string }[] }): string[] {
  return report.findings.map((f) => f.code);
}

test("A1-1b moss-crate passes lint I with valid metrics and unchanged v1 golden pixels", () => {
  const seen = inspect(MOSS);
  const plain = bakeRecipe(MOSS, undefined, 11, 32);
  assert.ok(plain.ok);
  assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
  assert.equal(sha(seen.baked.rgba), MOSS_SHA);
  const report = lintArtHealthI(seen.baked, seen.attribution);
  assert.equal(report.ok, true);
  assert.equal(report.width, seen.baked.w);
  assert.equal(report.height, seen.baked.h);
  assert.deepEqual(report.findings, []);
  assert.ok(report.metrics.opaquePixels > 0);
  assert.ok(report.metrics.silhouetteCoverage > 0 && report.metrics.silhouetteCoverage <= 1);
  assert.ok(report.metrics.bbox !== null);
  assert.equal(report.metrics.occludedOpCount, 0);
  assert.equal(ART_HEALTH_DEFAULTS.footRow32, 26);
  assert.equal(ART_HEALTH_DEFAULTS.outlineMaxLuma, 60);
  assert.equal(ART_HEALTH_DEFAULTS.maxReportPixels, 256);
});

test("A1-1b emptySprite is an error on a blank canvas", () => {
  const px = blank(8, 8);
  const report = lintArtHealthI(px, emptyAttr(8, 8));
  assert.equal(report.ok, false);
  assert.deepEqual(codes(report), ["emptySprite"]);
  assert.equal(report.findings[0]?.severity, "error");
  assert.equal(report.metrics.opaquePixels, 0);
  assert.equal(report.metrics.bbox, null);
  assert.equal(report.metrics.silhouetteCoverage, 0);
});

test("A1-1b occludedOp reports a fully overdrawn op and ignores a zero-paint op", () => {
  const doc = recipe("covered", 8, 8, [
    { op: "rect", x: 2, y: 2, w: 2, h: 2, mat: "crate", shade: FLAT },
    { op: "rect", x: 1, y: 1, w: 5, h: 5, mat: "stone", shade: FLAT },
    { op: "put", points: [[7, 0]], mat: "leaf", step: 1, when: { param: "on", eq: true } },
  ], { params: { on: { type: "bool", default: false } } });
  const seen = inspect(doc);
  const report = lintArtHealthI(seen.baked, seen.attribution);
  const hits = report.findings.filter((f) => f.code === "occludedOp");
  assert.equal(hits.length, 1);
  assert.equal(hits[0]?.opIndex, 0);
  assert.equal(hits[0]?.severity, "warn");
  assert.equal(report.metrics.occludedOpCount, 1);
  assert.equal(report.ok, false);
});

test("A1-1b edgeClip is off by default and catches border pixels with an opIndex when enabled", () => {
  const doc = recipe("edge", 8, 8, [{ op: "rect", x: 0, y: 2, w: 3, h: 3, mat: "crate", shade: FLAT }]);
  const seen = inspect(doc);
  const quiet = lintArtHealthI(seen.baked, seen.attribution);
  assert.equal(quiet.findings.some((f) => f.code === "edgeClip"), false);
  const report = lintArtHealthI(seen.baked, seen.attribution, { checkEdgeClip: true });
  const hit = report.findings.find((f) => f.code === "edgeClip");
  assert.ok(hit);
  assert.equal(hit.severity, "warn");
  const edgePixels = hit.pixels === undefined ? [] : hit.pixels;
  assert.ok(edgePixels.length > 0);
  assert.ok(hit.pixels?.every((p) => p.x === 0 || p.y === 0 || p.x === seen.baked.w - 1 || p.y === seen.baked.h - 1));
  assert.equal(hit.opIndex, 0);
});

test("A1-1b footRow passes at y=26 on 32x32 and flags maxY 20 or 30", () => {
  const grounded = recipe("feet", 32, 32, [{ op: "rect", x: 12, y: 20, w: 6, h: 6, mat: "crate", shade: FLAT }]);
  const seen = inspect(grounded);
  const pass = lintArtHealthI(seen.baked, seen.attribution, { checkFootRow: true });
  assert.equal(pass.metrics.bbox?.maxY, 26);
  assert.equal(pass.findings.some((f) => f.code === "footRow"), false);
  const high = inspect(recipe("high", 32, 32, [{ op: "rect", x: 12, y: 14, w: 6, h: 6, mat: "crate", shade: FLAT }]));
  const highHit = lintArtHealthI(high.baked, high.attribution, { checkFootRow: true }).findings.find((f) => f.code === "footRow");
  assert.ok(highHit);
  assert.equal(highHit.value, 20);
  assert.equal(highHit.limit, 26);
  const low = inspect(recipe("low", 32, 32, [{ op: "rect", x: 12, y: 24, w: 6, h: 6, mat: "crate", shade: FLAT }]));
  const lowHit = lintArtHealthI(low.baked, low.attribution, { checkFootRow: true }).findings.find((f) => f.code === "footRow");
  assert.ok(lowHit);
  assert.equal(lowHit.value, 30);
});

test("A1-1b orphanNoise catches a put stray and excludes a texture-op stray", () => {
  const doc = recipe("stray", 12, 12, [
    { op: "rect", x: 3, y: 3, w: 4, h: 4, mat: "crate", shade: FLAT },
    { op: "put", points: [[10, 1]], mat: "leaf", step: 4 },
  ]);
  const seen = inspect(doc);
  const report = lintArtHealthI(seen.baked, seen.attribution);
  const hit = report.findings.find((f) => f.code === "orphanNoise");
  assert.ok(hit);
  assert.equal(hit.opIndex, 1);
  assert.equal(hit.severity, "warn");
  assert.equal(report.metrics.orphanPixelCount, 1);
  assert.ok(hit.pixels?.some((p) => p.x === 10 && p.y === 1));
  const excluded = lintArtHealthI(seen.baked, seen.attribution, { textureOps: [1] });
  assert.equal(excluded.findings.some((f) => f.code === "orphanNoise"), false);
  assert.equal(excluded.metrics.orphanPixelCount, 0);
});

test("A1-1b outlineTint passes a dark outline and flags a bright outline", () => {
  const dark = inspect(recipe("dark", 10, 10, [{ op: "rect", x: 3, y: 3, w: 4, h: 4, mat: "crate", shade: FLAT }]));
  const darkReport = lintArtHealthI(dark.baked, dark.attribution);
  assert.equal(darkReport.findings.some((f) => f.code === "outlineTint"), false);
  const px = blank(8, 8);
  const attr = emptyAttr(8, 8, [{ id: 0, index: 0, op: "put", mat: "leaf", role: "none", paintedPixels: 4, visiblePixels: 4, bbox: { minX: 3, minY: 3, maxX: 4, maxY: 4 } }]);
  for (const [x, y] of [[3, 3], [4, 3], [3, 4], [4, 4]] as const) {
    paint(px, x, y, 240, 240, 220);
    attr.opIndex[y * 8 + x] = 0;
  }
  const bright = lintArtHealthI(px, attr);
  const hit = bright.findings.find((f) => f.code === "outlineTint");
  assert.ok(hit);
  assert.equal(hit.severity, "warn");
  assert.equal(hit.opIndex, 0);
  const brightShare = hit.value === undefined ? ART_HEALTH_DEFAULTS.outlineMaxBrightRatio : hit.value;
  assert.ok(brightShare > ART_HEALTH_DEFAULTS.outlineMaxBrightRatio);
});

test("A1-1b lint I is deterministic and caps reported pixels", () => {
  const seen = inspect(MOSS);
  const a = lintArtHealthI(seen.baked, seen.attribution, { checkEdgeClip: true });
  const b = lintArtHealthI(seen.baked, seen.attribution, { checkEdgeClip: true });
  assert.deepEqual(a, b);
  const side = 60, stride = 3;
  const px = blank(side, side);
  const ops = [{ id: 0, index: 0, op: "put" as const, mat: "leaf", role: "none" as const, paintedPixels: 400, visiblePixels: 400, bbox: { minX: 0, minY: 0, maxX: 57, maxY: 57 } }];
  const attr = emptyAttr(side, side, ops);
  for (let y = 0; y < side; y += stride) {
    for (let x = 0; x < side; x += stride) {
      paint(px, x, y, 40, 80, 30);
      attr.opIndex[y * side + x] = 0;
    }
  }
  const report = lintArtHealthI(px, attr);
  const hit = report.findings.find((f) => f.code === "orphanNoise");
  assert.ok(hit);
  const listed = hit.pixels === undefined ? [] : hit.pixels;
  assert.ok(listed.length <= ART_HEALTH_DEFAULTS.maxReportPixels);
  assert.equal(hit.pixels?.length, ART_HEALTH_DEFAULTS.maxReportPixels);
  assert.ok(report.metrics.orphanPixelCount > ART_HEALTH_DEFAULTS.maxReportPixels);
});
