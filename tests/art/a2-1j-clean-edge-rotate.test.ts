import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, cleanEdgeCanRotate, RECIPE_MAX_DIM, bakeRecipe, cleanEdgeRotate, cleanEdgeUpscale, type ArtRecipe, type CleanEdgeImage, type CleanEdgeSource } from "../../src/art/index.ts";
import { canvas2d, type CanvasLike, type Ctx2D } from "../../src/runtime/canvas/canvas2d.ts";
import { LOOK, fitView, lookBox, lookId, lookPixels, lookSize, turnTag } from "../../src/runtime/render/index.ts";
import type { Pixels } from "../../src/runtime/render/bakes.ts";

const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const ZERO = 0, EMPTY = "";
const CLEAR: readonly [number, number, number, number] = [0, 0, 0, 0];
const sha = (buf: Uint8Array | Uint8ClampedArray): string => createHash("sha256").update(buf).digest("hex");

type Rgba = readonly [number, number, number, number];
const BLADE_PAL: Readonly<Record<string, Rgba>> = {
  ".": [0, 0, 0, 0],
  A: [240, 220, 180, 255],
  B: [60, 120, 200, 255],
  C: [30, 24, 40, 255],
};
const BLADE_ROWS = ["......CC", ".....CAC", "....CAAB", "...CAABB", "..CAABBC", ".CAABBC.", "CAABBC..", "CCBBC..."] as const;

function makeBlade(): CleanEdgeImage {
  const h = BLADE_ROWS.length, w = BLADE_ROWS[0]?.length ?? ZERO;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = ZERO; y < h; y++) {
    const row = BLADE_ROWS[y] ?? EMPTY;
    for (let x = ZERO; x < w; x++) {
      rgba.set(BLADE_PAL[row[x] ?? EMPTY] ?? CLEAR, (y * w + x) * 4);
    }
  }
  return { w, h, rgba };
}

function pixelSet(img: CleanEdgeImage): Set<string> {
  const set = new Set<string>(["0,0,0,0"]);
  for (let i = ZERO; i < img.rgba.length; i += 4) {
    set.add(`${img.rgba[i] ?? ZERO},${img.rgba[i + 1] ?? ZERO},${img.rgba[i + 2] ?? ZERO},${img.rgba[i + 3] ?? ZERO}`);
  }
  return set;
}

const BASE_GOLDENS: readonly (readonly [string, number, string])[] = [
  ["r1", 12, "5bc17ec82e9b76eb0f3c7bda431d4412a06fcae09bb75788ba92facd865d4dac"],
  ["r2", 12, "d9297f9663041c5e4946a29552ee01418c3f88de85a06dfe010e2d6543627d01"],
  ["r4", 12, "49ca747da0ebbca12f0263efd365fc7c18a7e2a7cbc3c4953f5515aa328074ba"],
  ["n2", 12, "b7545b8647abaaa01817f52fa726cdbe4289d25f0d6397424b6cbc0462bd1a04"],
  ["n4", 12, "49ca747da0ebbca12f0263efd365fc7c18a7e2a7cbc3c4953f5515aa328074ba"],
  ["r2|ol#000000", 14, "f63dc76cc0c74c80fb06c95f71c82f695ace60c5c5824e7f062252d5ca03b303"],
  ["r2|hw:white|ol#102030", 14, "2d7339016693ff213dc6810229d6872ccb6a1eb37bea2e0a1572709b23a7e4fa"],
];

test("A2-1j cleanEdgeRotate keeps alpha crisp with only exact pixels from the upscaled image", () => {
  const blade = makeBlade();
  for (const scale of [2, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, 4]) {
    const allowed = pixelSet(cleanEdgeUpscale(blade, scale));
    for (const deg of [22.5, 45, 67.5, -30]) {
      for (const keepUpscaled of [false, true]) {
        const rot = cleanEdgeRotate(blade, deg, scale, { keepUpscaled });
        for (let i = ZERO; i < rot.rgba.length; i += 4) {
          const key = `${rot.rgba[i] ?? ZERO},${rot.rgba[i + 1] ?? ZERO},${rot.rgba[i + 2] ?? ZERO},${rot.rgba[i + 3] ?? ZERO}`;
          assert.ok(allowed.has(key), "unexpected blended pixel " + key);
        }
      }
    }
  }
});

test("A2-1j cleanEdgeRotate 0 degrees equals the upscale and 90 degrees is exact", () => {
  const blade = makeBlade();
  const up = cleanEdgeUpscale(blade, 3);
  const rot0 = cleanEdgeRotate(blade, 0, 3, { keepUpscaled: true });
  const side = Math.ceil(Math.hypot(blade.w, blade.h)) * 3;
  assert.deepEqual([rot0.w, rot0.h], [side, side]);
  const ox = Math.floor((side - up.w) / 2), oy = Math.floor((side - up.h) / 2);
  for (let y = ZERO; y < up.h; y++) {
    for (let x = ZERO; x < up.w; x++) {
      const ui = (y * up.w + x) * 4, ri = ((oy + y) * rot0.w + (ox + x)) * 4;
      assert.deepEqual(rot0.rgba.subarray(ri, ri + 4), up.rgba.subarray(ui, ui + 4));
    }
  }
  const rgba3 = new Uint8ClampedArray(3 * 3 * 4);
  const cols: readonly Rgba[] = [[16, 16, 16, 255], [32, 32, 32, 255], [48, 48, 48, 255], [64, 64, 64, 255], CLEAR, CLEAR, [80, 80, 80, 255], CLEAR, CLEAR];
  cols.forEach((c, i) => rgba3.set(c, i * 4));
  const rot90 = cleanEdgeRotate({ w: 3, h: 3, rgba: rgba3 }, 90, 3);
  assert.deepEqual([rot90.w, rot90.h], [5, 5]);
  for (let y = ZERO; y < 5; y++) {
    for (let x = ZERO; x < 5; x++) {
      const want = x >= 1 && x <= 3 && y >= 1 && y <= 3 ? cols[(3 - x) * 3 + (y - 1)] ?? CLEAR : CLEAR;
      const ri = (y * 5 + x) * 4;
      assert.deepEqual([...rot90.rgba.subarray(ri, ri + 4)], [...want]);
    }
  }
});

test("A2-1j cleanEdgeRotate enforces sizes, refusals, determinism and input immutability", () => {
  const blade = makeBlade(), snap = new Uint8ClampedArray(blade.rgba);
  const a = cleanEdgeRotate(blade, 45, 3), b = cleanEdgeRotate(blade, 45, 3);
  assert.equal(CLEAN_EDGE_MAX_DIM, RECIPE_MAX_DIM);
  assert.deepEqual([a.w, a.h], [12, 12]);
  assert.deepEqual(a.rgba, b.rgba);
  assert.deepEqual(blade.rgba, snap);
  for (const badDeg of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
    assert.throws(() => cleanEdgeRotate(blade, badDeg, 3), RangeError);
  }
  for (const badScale of [1, 5, 2.5]) {
    assert.throws(() => cleanEdgeRotate(blade, 45, badScale), RangeError);
  }
  assert.throws(() => cleanEdgeRotate({ w: RECIPE_MAX_DIM + 1, h: 1, rgba: new Uint8ClampedArray((RECIPE_MAX_DIM + 1) * 4) }, 45, 3), RangeError);
  assert.throws(() => cleanEdgeRotate(null as unknown as CleanEdgeSource, 45, 3), RangeError);
});

test("A2-1j fx-look c<n> matches cleanEdgeRotate, shares lookBox with r<n>, composes tags and handles oversize safely", () => {
  assert.deepEqual([turnTag(22.5, false), turnTag(22.5, false, true), turnTag(22.5, true, true), turnTag(0, false, true)], ["r1", "c1", "n2", null]);
  assert.deepEqual(lookBox(8, 4, "c4|ol#000000"), lookBox(8, 4, "r4|ol#000000"));
  assert.deepEqual(lookSize(8, 8, "c2"), lookSize(8, 8, "r2"));
  const blade = makeBlade();
  const sprite: Pixels = { w: blade.w, h: blade.h, data: blade.rgba };
  const src = (id: string): Pixels | undefined => (id === "blade" ? sprite : undefined);
  const c2 = lookPixels(lookId("blade", 0, 8, 8, "c2"), src, undefined);
  assert.ok(c2 !== undefined);
  const direct = cleanEdgeRotate(blade, 45, LOOK.up);
  assert.deepEqual([c2.w, c2.h], [direct.w, direct.h]);
  assert.deepEqual(c2.data, direct.rgba);
  const combo = lookPixels(lookId("blade", 0, 8, 8, "c2|hw:white|ol#102030"), src, undefined);
  assert.ok(combo !== undefined);
  assert.deepEqual([combo.w, combo.h], [14, 14]);
  const bigW = RECIPE_MAX_DIM + 1;
  const big: Pixels = { w: bigW, h: 1, data: new Uint8ClampedArray(bigW * 4) };
  const over = lookPixels(lookId("big", 0, bigW, 1, "c1"), (id) => (id === "big" ? big : undefined), undefined);
  assert.ok(over !== undefined);
  assert.deepEqual([over.w, over.h], [Math.ceil(Math.hypot(bigW, 1)), Math.ceil(Math.hypot(bigW, 1))]);
});

test("A2-1j preserves base r/n look golden hashes and v1 moss-crate@1 golden", () => {
  const blade = makeBlade();
  const sprite: Pixels = { w: blade.w, h: blade.h, data: blade.rgba };
  const src = (id: string): Pixels | undefined => (id === "blade" ? sprite : undefined);
  for (const [tag, side, expectedSha] of BASE_GOLDENS) {
    const p = lookPixels(lookId("blade", 0, 8, 8, tag), src, undefined);
    assert.ok(p !== undefined, "missing " + tag);
    assert.deepEqual([p.w, p.h], [side, side]);
    assert.equal(sha(p.data), expectedSha, "golden mismatch for " + tag);
  }
  const moss = bakeRecipe(MOSS, undefined, 0, 32);
  assert.ok(moss.ok);
  assert.equal(sha(moss.baked.rgba), MOSS_SHA);
});

test("A2-1j c<n> bakes stay within LOOK.cacheBytes in the runtime pixel cache", () => {
  const g: Ctx2D = { imageSmoothingEnabled: false, globalCompositeOperation: "source-over", fillStyle: EMPTY, save: () => undefined, restore: () => undefined, beginPath: () => undefined, rect: () => undefined, clip: () => undefined, fillRect: () => undefined, translate: () => undefined, scale: () => undefined, drawImage: () => undefined, createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: () => undefined };
  const cv = (w: number, h: number): CanvasLike => ({ width: w, height: h, getContext: () => g });
  const blade = makeBlade();
  const sprite: Pixels = { w: blade.w, h: blade.h, data: blade.rgba };
  const r = canvas2d(cv(390, 844), { images: () => undefined, makeCanvas: cv, pixels: (id) => lookPixels(id, () => sprite, undefined) });
  const fit = fitView(390, 844, 1, 160, 96);
  for (let b = 1; b < LOOK.buckets; b++) {
    r.beginFrame(fit, "#000000");
    r.drawImage(lookId("blade", 0, 8, 8, `c${b}`), 0, 0, 12, 12, 0, 0, 12, 12, "normal", false);
    r.endFrame();
  }
  assert.ok(r.stats.bytes > ZERO && r.stats.bytes <= LOOK.cacheBytes);
});

test("A2-1j fx-look c<n> falls back to r<n> scale3x whenever cleanEdgeRotate refuses the input", () => {
  const blade = makeBlade();
  const fractional = { w: 2.5, h: 2, rgba: new Uint8ClampedArray(20) };
  const cases: readonly (readonly [CleanEdgeSource, number])[] = [
    [fractional, 45],
    [{ w: 2, h: 2.5, rgba: new Uint8ClampedArray(20) }, 45],
    [{ w: 8, h: 8, rgba: blade.rgba.subarray(0, 8) }, 45],
    [{ w: 8, h: 8, rgba: new Uint8ClampedArray(blade.rgba.length + 4) }, 45],
    [{ w: 8, h: 8, rgba: [...blade.rgba] as unknown as Uint8ClampedArray }, 45],
    [blade, Number("9".repeat(400)) * 22.5],
  ];
  assert.equal(cleanEdgeCanRotate(blade, 45, LOOK.up), true);
  for (const [input, degrees] of cases) {
    assert.equal(cleanEdgeCanRotate(input, degrees, LOOK.up), false);
    assert.throws(() => cleanEdgeRotate(input, degrees, LOOK.up), RangeError);
  }
  const render: readonly (readonly [CleanEdgeSource, number])[] = [
    ...cases,
    [{ w: RECIPE_MAX_DIM + 1, h: 1, rgba: new Uint8ClampedArray((RECIPE_MAX_DIM + 1) * 4) }, 45],
  ];
  for (const [input, degrees] of render) {
    if (!Number.isInteger(input.w) || !Number.isInteger(input.h)) {
      continue;
    }
    const n = Number.isFinite(degrees) ? "2" : "9".repeat(400);
    const sprite: Pixels = { w: input.w, h: input.h, data: input.rgba as Uint8ClampedArray };
    const c = lookPixels(lookId("x", 0, input.w, input.h, "c" + n), () => sprite, undefined);
    const r = lookPixels(lookId("x", 0, input.w, input.h, "r" + n), () => sprite, undefined);
    assert.ok(c !== undefined && r !== undefined);
    assert.deepEqual(c, r);
  }
});

test("A2-1j keepUpscaled refuses output above CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE", () => {
  const fits: CleanEdgeImage = { w: 181, h: 181, rgba: new Uint8ClampedArray(181 * 181 * 4) };
  const over: CleanEdgeImage = { w: 182, h: 182, rgba: new Uint8ClampedArray(182 * 182 * 4) };
  assert.equal(CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, RECIPE_MAX_DIM * 4);
  const ok = cleanEdgeRotate(fits, 45, 4, { keepUpscaled: true });
  assert.deepEqual([ok.w, ok.h], [1024, 1024]);
  assert.throws(() => cleanEdgeRotate(over, 45, 4, { keepUpscaled: true }), /keepUpscaled side must be at most 1024/);
  const huge: CleanEdgeImage = { w: 256, h: 256, rgba: new Uint8ClampedArray(256 * 256 * 4) };
  assert.throws(() => cleanEdgeRotate(huge, 0, 3, { keepUpscaled: true }), RangeError);
  const normal = cleanEdgeRotate({ w: 256, h: 1, rgba: new Uint8ClampedArray(256 * 4) }, 0, 4);
  assert.deepEqual([normal.w, normal.h], [257, 257]);
  assert.equal(cleanEdgeRotate(over, 45, 2, { keepUpscaled: true }).w, Math.ceil(Math.hypot(182, 182)) * 2);
});
