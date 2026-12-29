import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CLEAN_EDGE_MAX_SCALE, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, RECIPE_MAX_DIM, bakeRecipe, cleanEdgeUpscale, portraitPixels, type ArtRecipe, type CleanEdgeImage, type CleanEdgeSource, type PortraitMode } from "../../src/art/index.ts";
import { lookBox, turnTag } from "../../src/runtime/render/fx-look.ts";

const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";

type Rgba = readonly [number, number, number, number];
const DARK: Rgba = [20, 22, 32, 255], LIGHT: Rgba = [240, 232, 212, 255], MID: Rgba = [140, 140, 140, 255];
const HIGH_GREY: Rgba = [160, 160, 160, 255], LOW_GREY: Rgba = [120, 120, 120, 255];
const CLEAR: Rgba = [0, 0, 0, 0], CLEAR_RED: Rgba = [255, 0, 0, 0], ZERO = 0, EMPTY = "";
const DIAG_ROWS = ["........", "......#.", ".....##.", "....###.", "...####.", "..#####.", ".######.", "........"] as const;

function gridImage(rows: readonly string[], palette: Readonly<Record<string, Rgba>>): CleanEdgeSource {
  const h = rows.length, w = rows[0]?.length ?? ZERO;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    const row = rows[y] ?? EMPTY;
    for (let x = 0; x < w; x++) {
      const col = palette[row[x] ?? EMPTY] ?? CLEAR;
      rgba.set(col, (y * w + x) * 4);
    }
  }
  return { w, h, rgba };
}

function plainNearest(src: CleanEdgeSource, scale: number): CleanEdgeImage {
  const w = src.w * scale, h = src.h * scale;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    const sy = Math.floor(y / scale);
    for (let x = 0; x < w; x++) {
      const si = (sy * src.w + Math.floor(x / scale)) * 4;
      rgba.set(src.rgba.subarray(si, si + 4), (y * w + x) * 4);
    }
  }
  return { w, h, rgba };
}

function firstBrightX(img: CleanEdgeImage, y: number, threshold: number): number {
  for (let x = 0; x < img.w; x++) {
    const i = (y * img.w + x) * 4;
    if (0.3 * (img.rgba[i] ?? ZERO) + 0.59 * (img.rgba[i + 1] ?? ZERO) + 0.11 * (img.rgba[i + 2] ?? ZERO) >= threshold) {
      return x;
    }
  }
  return -1;
}

function countStairJumps(img: CleanEdgeImage, yStart: number, yEnd: number, threshold: number): number {
  let jumps = 0;
  for (let y = yStart + 1; y <= yEnd; y++) {
    if (Math.abs(firstBrightX(img, y, threshold) - firstBrightX(img, y - 1, threshold)) !== 1) {
      jumps++;
    }
  }
  return jumps;
}

function makeBust32(): CleanEdgeSource {
  const w = 32, h = 32;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = x - 15.5, dy = y - 11.5;
      const head = Math.hypot(dx, dy);
      const shoulder = y >= 20 && Math.abs(dx) <= 6 + (y - 20);
      if (head <= 7.2) {
        rgba.set(head > 6 ? [30, 26, 40, 255] : y < 9 ? [70, 48, 36, 255] : [232, 188, 152, 255], (y * w + x) * 4);
      } else if (shoulder) {
        rgba.set(Math.abs(dx) > 5 + (y - 20) ? [28, 32, 48, 255] : [68, 108, 168, 255], (y * w + x) * 4);
      }
    }
  }
  return { w, h, rgba };
}

test("A2-1i cleanEdgeUpscale scales 2x/3x/4x and keeps flat opaque and semi-transparent areas unchanged", () => {
  const flatOpaque = gridImage(["#####", "#####", "#####", "#####"], { "#": LIGHT });
  const flatSemi = gridImage(["sss", "sss"], { s: [90, 140, 200, 128] });
  for (const scale of [2, 3, CLEAN_EDGE_MAX_SCALE]) {
    const o = cleanEdgeUpscale(flatOpaque, scale);
    assert.deepEqual([o.w, o.h, o.rgba.length], [5 * scale, 4 * scale, 5 * 4 * scale * scale * 4]);
    assert.deepEqual(o.rgba, plainNearest(flatOpaque, scale).rgba);
    assert.deepEqual(cleanEdgeUpscale(flatSemi, scale).rgba, plainNearest(flatSemi, scale).rgba);
  }
});

test("A2-1i smooths 45-degree, 2:1 shallow and 1:2 steep slopes and lets highest contrast win", () => {
  const diag = gridImage(DIAG_ROWS, { ".": DARK, "#": LIGHT });
  for (const scale of [3, 4]) {
    const smooth = cleanEdgeUpscale(diag, scale), near = plainNearest(diag, scale);
    const y0 = 2 * scale, y1 = 5 * scale - 1;
    assert.equal(countStairJumps(smooth, y0, y1, 128), 0);
    assert.ok(countStairJumps(smooth, y0, y1, 128) < countStairJumps(near, y0, y1, 128));
  }
  const shallow = gridImage(["......##", "....####", "..######", "########"], { ".": DARK, "#": LIGHT });
  const sh4 = cleanEdgeUpscale(shallow, 4);
  assert.deepEqual([4, 5, 6, 7].map((y) => firstBrightX(sh4, y, 128)), [19, 17, 15, 13]);
  const steep = gridImage(["...#", "...#", "..##", "..##", ".###", ".###", "####", "####"], { ".": DARK, "#": LIGHT });
  const st4 = cleanEdgeUpscale(steep, 4);
  assert.deepEqual([4, 6, 8, 10].map((y) => firstBrightX(st4, y, 128)), [12, 11, 10, 9]);
  const compete = gridImage(["BBBBB", "BBBBB", "HHELB", "EEEEE"], { E: DARK, B: MID, H: HIGH_GREY, L: LOW_GREY });
  const c4 = cleanEdgeUpscale(compete, 4);
  const overlapR = c4.rgba[(8 * c4.w + 10) * 4] ?? ZERO;
  assert.ok(overlapR > 145, "expected high-contrast H=160 to win over L=120, got " + overlapR);
});

test("A2-1i treats transparency as a colour and clamps borders without inventing edges", () => {
  const a = cleanEdgeUpscale(gridImage(DIAG_ROWS, { ".": CLEAR, "#": LIGHT }), 3);
  const b = cleanEdgeUpscale(gridImage(DIAG_ROWS, { ".": CLEAR_RED, "#": LIGHT }), 3);
  assert.deepEqual(a.rgba, b.rgba);
  let blendedAlpha = 0;
  for (let i = 3; i < a.rgba.length; i += 4) {
    const alpha = a.rgba[i] ?? ZERO;
    if (alpha > 0 && alpha < 255) {
      blendedAlpha++;
    }
  }
  assert.ok(blendedAlpha > 0);
  const split = gridImage(["..##", "..##", "..##", "..##"], { ".": DARK, "#": LIGHT });
  assert.deepEqual(cleanEdgeUpscale(split, 3).rgba, plainNearest(split, 3).rgba);
});

test("A2-1i portraitPixels defaults to nearest on a 32x32 bust and matches cleanEdgeUpscale on opt-in", () => {
  assert.equal(PORTRAIT_DEFAULT_MODE, "nearest");
  const bust = makeBust32();
  for (const scale of [2, 3, 4]) {
    const expectedNear = plainNearest(bust, scale);
    assert.deepEqual(portraitPixels(bust, scale).rgba, expectedNear.rgba);
    assert.deepEqual(portraitPixels(bust, scale, "nearest").rgba, expectedNear.rgba);
    const smooth = portraitPixels(bust, scale, "cleanEdge");
    assert.deepEqual(smooth.rgba, cleanEdgeUpscale(bust, scale).rgba);
    assert.notDeepEqual(smooth.rgba, expectedNear.rgba);
  }
});

test("A2-1i refuses bad scale, oversize inputs, malformed sources and unknown portrait mode", () => {
  const ok = gridImage(["##", "##"], { "#": LIGHT });
  for (const badScale of [0, 1, 5, 2.5, Number.NaN, -2]) {
    assert.throws(() => cleanEdgeUpscale(ok, badScale), RangeError);
    assert.throws(() => portraitPixels(ok, badScale), RangeError);
  }
  assert.throws(() => cleanEdgeUpscale({ w: RECIPE_MAX_DIM + 1, h: 1, rgba: new Uint8ClampedArray((RECIPE_MAX_DIM + 1) * 4) }, 2), RangeError);
  assert.throws(() => portraitPixels({ w: PORTRAIT_MAX_SIDE + 1, h: 1, rgba: new Uint8ClampedArray((PORTRAIT_MAX_SIDE + 1) * 4) }, 2), RangeError);
  assert.equal(portraitPixels({ w: PORTRAIT_MAX_SIDE, h: PORTRAIT_MAX_SIDE, rgba: new Uint8ClampedArray(PORTRAIT_MAX_SIDE * PORTRAIT_MAX_SIDE * 4) }, 2).w, PORTRAIT_MAX_SIDE * 2);
  assert.throws(() => cleanEdgeUpscale(null as unknown as CleanEdgeSource, 2), RangeError);
  assert.throws(() => cleanEdgeUpscale({ w: 0, h: 2, rgba: new Uint8ClampedArray(0) }, 2), RangeError);
  assert.throws(() => cleanEdgeUpscale({ w: 2, h: 2, rgba: new Uint8ClampedArray(8) }, 2), RangeError);
  assert.throws(() => cleanEdgeUpscale({ w: 2, h: 2, rgba: Array.from({ length: 16 }, () => 0) as unknown as Uint8ClampedArray }, 2), RangeError);
  assert.throws(() => portraitPixels(ok, 2, "bilinear" as unknown as PortraitMode), RangeError);
});

test("A2-1i is deterministic, leaves inputs unchanged, and preserves r/n look tags and v1 goldens", () => {
  const bust = makeBust32(), snap = new Uint8ClampedArray(bust.rgba);
  assert.deepEqual(cleanEdgeUpscale(bust, 3).rgba, cleanEdgeUpscale(bust, 3).rgba);
  assert.deepEqual(portraitPixels(bust, 3).rgba, portraitPixels(bust, 3).rgba);
  assert.deepEqual(bust.rgba, snap);
  assert.deepEqual([turnTag(22.5, false), turnTag(30, true), lookBox(8, 4, "r4")], ["r1", "n2", { w: 9, h: 9, ox: 0.5, oy: 2.5 }]);
  const moss = bakeRecipe(MOSS, undefined, 0, 32);
  assert.ok(moss.ok);
  assert.equal(createHash("sha256").update(moss.baked.rgba).digest("hex"), MOSS_SHA);
});
