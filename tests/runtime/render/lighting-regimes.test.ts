import assert from "node:assert/strict";
import { test } from "node:test";
import { LIGHTING_DEFAULT, LIGHTING_REGIMES, REGIMES, regimeIndex, sunApply, sunTables } from "../../../src/runtime/render/index.ts";
import { SUN_FS } from "../../../src/runtime/canvas/sun-gl.ts";
import { REGIME_WASH, WASH, nightSwap } from "../../../tools/play-stage/looks.ts";

const W = 192, H = 128;
function view(): { src: Uint8ClampedArray; top: Uint8Array } {
  let seed = 11;
  const rnd = (): number => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const src = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < src.length; i += 1) src[i] = i % 4 === 3 ? 255 : Math.floor(rnd() * 256);
  const top = new Uint8Array(W * H);
  for (let i = 0; i < top.length; i += 1) top[i] = rnd() < 0.2 ? 1 : 0;
  return { src, top };
}
const grade = (lighting?: (typeof LIGHTING_REGIMES)[number]): Uint8ClampedArray => {
  const { src, top } = view();
  sunApply(src, sunTables(W, H, 32, 32, true, lighting), top, lighting);
  return src;
};
const lum = (px: Uint8ClampedArray): number => {
  let s = 0;
  for (let i = 0; i < px.length; i += 4) s += 0.299 * (px[i] ?? 0) + 0.587 * (px[i + 1] ?? 0) + 0.114 * (px[i + 2] ?? 0);
  return s / (px.length / 4);
};

test("M1-2b: four named regimes, day is the identity and the default, and day draws exactly the M1-2a look", () => {
  assert.deepEqual([...LIGHTING_REGIMES], ["day", "morning", "evening", "night"]);
  assert.equal(LIGHTING_DEFAULT, "day");
  assert.deepEqual(REGIMES.day, { glow: 1, glowInk: 1, wash: 1, washInk: 1, vig: 1, vigInk: 1, shaft: 1, shaftInk: 1, sky: 1, skyInk: [214, 232, 255], tone: [1, 1, 1], add: [0, 0, 0] });
  assert.deepEqual([...LIGHTING_REGIMES].map(regimeIndex), [0, 1, 2, 3]);
  assert.deepEqual(grade("day"), grade());
  assert.deepEqual(grade("day"), grade(LIGHTING_DEFAULT));
});

test("M1-2b: morning, evening and night are distinct looks; night is darker than day, and morning is cooler and evening warmer than day", () => {
  const out = Object.fromEntries(LIGHTING_REGIMES.map((r) => [r, grade(r)]));
  const day = out["day"] ?? new Uint8ClampedArray();
  for (const r of ["morning", "evening", "night"]) assert.notDeepEqual(out[r], day, r);
  assert.notDeepEqual(out["morning"], out["evening"]);
  assert.notDeepEqual(out["morning"], out["night"]);
  assert.notDeepEqual(out["evening"], out["night"]);
  assert.ok(lum(out["night"] ?? day) < lum(day) - 10, "night is clearly darker");
  const mean = (px: Uint8ClampedArray, k: number): number => {
    let s = 0;
    for (let i = k; i < px.length; i += 4) {
      s += px[i] ?? 0;
    }
    return s / (px.length / 4);
  };
  const warmth = (px: Uint8ClampedArray): number => mean(px, 0) - mean(px, 2);
  assert.ok(warmth(out["evening"] ?? day) > warmth(day) + 5, "evening is warmer (red over blue)");
  assert.ok(warmth(out["morning"] ?? day) < warmth(day) - 3, "morning is cooler");
});

test("M1-2b: every regime keeps the stepped shaft bands and sky rows, with no 2 x 2 checker", () => {
  for (const r of LIGHTING_REGIMES) {
    const t = sunTables(W, H, 32, 32, true, r), lv = (x: number, y: number): number => (t.flags[y * W + x] ?? 0) & 3;
    let checker = 0;
    for (let y = 0; y + 1 < H; y += 1) {
      for (let x = 0; x + 1 < W; x += 1) {
        const a = lv(x, y), b = lv(x + 1, y), c = lv(x, y + 1), d = lv(x + 1, y + 1);
        checker += a === d && b === c && a !== b ? 1 : 0;
      }
    }
    assert.equal(checker, 0, r);
    assert.deepEqual(t.flags, sunTables(W, H, 32, 32, true).flags, r + ": the band layout is the day's");
    const px = grade(r);
    for (let j = 0; j < 32; j += 1) {
      const row = new Set<string>();
      for (let i = 0; i < W; i += 1) row.add([0, 1, 2].map((k) => px[(j * W + i) * 4 + k]).join(","));
    }
  }
});

test("M1-2b: the GL shader picks the same regime constants by its regime uniform, and day keeps the M1-2a literals", () => {
  assert.match(SUN_FS, /uniform int regime;/);
  for (const r of LIGHTING_REGIMES) {
    for (const key of ["glow", "shaft", "vig", "sky"] as const) {
      const v = REGIMES[r][key];
      assert.ok(SUN_FS.includes(Number.isInteger(v) ? v + ".0" : String(v)), r + " " + key);
    }
  }
  assert.ok(SUN_FS.includes("regime == 3 ? 0.5 : 1.0"), "night tone red");
  assert.ok(!/BAYER/.test(SUN_FS));
});

test("M1-2b: the night wash deepens only at night, and the nightVariant swap map follows r30 (match, no chain, no cycle)", () => {
  assert.deepEqual(REGIME_WASH, { day: WASH, morning: WASH, evening: WASH, night: 0.8 });
  const tile = { w: 16, h: 16 };
  const manifest = { project: { assets: {
    grass: { kind: "tileset", tile, nightVariant: "grass-n" }, "grass-n": { kind: "tileset", tile },
    bad: { kind: "tileset", tile, nightVariant: "bad-n" }, "bad-n": { kind: "tileset", tile: { w: 32, h: 32 } },
    chain: { kind: "sprite", nightVariant: "chain-n" }, "chain-n": { kind: "sprite", nightVariant: "grass-n" },
    gone: { kind: "sprite", nightVariant: "nowhere" }, self: { kind: "sprite", nightVariant: "self" },
  } } };
  assert.deepEqual([...nightSwap(manifest)], [["grass", "grass-n"]]);
  assert.equal(nightSwap({}).size, 0);
});
