import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
import { buildPack, groundSheet, writePack } from "../../tools/art-bake/pack.ts";

// From the kit's ref/ref-art2b1.py: stone, rock and bloom from the paint ramps with ART1e's noise and edges, RGBA sha256.
const PINS = {
  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "b00270cd1edf10e3be58522c01d38e336be76c27de35205edae2117b0b1ab39b", bloom: "e68487a5ed736ce14f70cd323e3b9ce275a19af51dfeb1f9ad44b55b2c9e8458", rock0: "41204a1bed569aa7aace69adcdb56e7b8f23e05fa035ffa5d1dcd3b9fefc629d", bloomSeed1: "7c273e99916a3f88c2741c23acb209187272079378d17f6d47c75a069dc7928c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "2946f2a3e87273e95f7a9356a604bb78c1eee8510683ee0f0bd008a54d76cbdc", bloom: "015c729c90e83beaa51d17741889cd781640e268b9c83aac1e576425a68bdf14", rock0: "8198ac8d0030954c808104b6b1b76804fc0d4ae37973964a3fd4855a1d9111fb", bloomSeed1: "5ab1efff2ddc2b592d39ef8fe82fed4b40f6f4b1b599d65124fdba7ee2b67ec4", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
} as const;
const ART2A_ROWS = "e7408d70e555220d5403b1c659f21db192cdd379f8c17a8ab71799a7c9cc64e2";
const TILES = [32, 48] as const;
const sha = (arts: readonly TileArt[]): string => {
  const h = createHash("sha256");
  for (const art of arts) h.update(tileRgba(art));
  return h.digest("hex");
};
const mats = (arts: readonly TileArt[]): string[] => [...new Set(arts.flatMap((a) => a.mat))].sort();

test("stone and rock (47 masks each) and the bloom bed match the ref at 32 and 48 px, and a seed changes them", () => {
  for (const tile of TILES) {
    const pin = PINS[tile];
    assert.equal(sha(BLOB47.map((mask) => edgeTile("stone", mask, tile))), pin.stone47, `stone ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("rock", mask, tile))), pin.rock47, `rock ${tile}`);
    assert.equal(sha([plainTile("bloom", tile)]), pin.bloom, `bloom ${tile}`);
    assert.equal(sha([edgeTile("rock", 0, tile)]), pin.rock0, `rock mask 0 ${tile}`);
    assert.equal(sha([plainTile("bloom", tile, 0, 1)]), pin.bloomSeed1, `bloom seed 1 ${tile}`);
    assert.equal(sha([edgeTile("stone", 255, tile, 0, 1)]), pin.stoneSeed1, `stone seed 1 ${tile}`);
  }
});

test("only paint ramps: stone and rock draw stone on grass, bloom draws petal_pink on grass, no fl_* ramp", () => {
  for (const tile of TILES) {
    const lawn = mats(Array.from({ length: 8 }, (_v, seed) => plainTile("grass", tile, 0, seed)));
    for (const kind of ["stone", "rock"] as const) {
      const used = mats(BLOB47.map((mask) => edgeTile(kind, mask, tile)));
      assert.deepEqual(used.filter((m) => m !== "stone" && !lawn.includes(m)), [], kind);
      assert.ok(used.includes("stone") && used.includes("grass"), kind);
    }
    assert.ok(edgeTile("stone", 255, tile).mat.every((m) => m === "stone"));
    assert.ok(edgeTile("rock", 255, tile).mat.every((m) => m === "stone"));
    const bed = mats([0, 1, 2, 3].map((seed) => plainTile("bloom", tile, 0, seed)));
    assert.deepEqual(bed.filter((m) => m !== "petal_pink" && !lawn.includes(m)), [], "bloom adds petal_pink only, no fl_* of its own");
    assert.ok(bed.includes("petal_pink") && bed.includes("grass"), "bloom");
  }
});

test("the pack sheet appends stone, rock and bloom after ART2a's 425 cells: offsets, logic and the brush's frame-0 index", () => {
  const { image, row } = groundSheet();
  assert.deepEqual(row.terrains.map((t) => [t.name, t.logic, t.offset, t.variants.length, t.masks.length, t.frames]), [["grass", "floor", 0, 2, 1, 1], ["path", "path", 2, 1, 47, 1], ["pond", "water", 49, 1, 47, 8], ["stone", "floor", 425, 1, 47, 1], ["rock", "wall-block", 472, 1, 47, 1], ["bloom", "floor", 519, 1, 1, 1]]);
  assert.equal(createHash("sha256").update(image.rgba.subarray(0, 26 * 32 * 512 * 4)).digest("hex"), ART2A_ROWS, "ART2a's cells 0-415 keep their pixels");
  const brush: number[] = [];
  for (const t of row.terrains) {
    for (let v = 0; v < t.variants.length; v++) {
      for (let m = 0; m < t.masks.length; m++) brush.push(t.offset + (v * t.masks.length + m) * t.frames);
    }
  }
  assert.deepEqual(Object.keys(row.tileProps).map(Number), brush);
  assert.deepEqual([row.tileProps["425"], row.tileProps["472"], row.tileProps["519"]], [{ logic: "floor" }, { logic: "wall-block" }, { logic: "floor" }]);
  assert.equal(row.clips.length, 47);
  const cell = (n: number): string => {
    const h = createHash("sha256");
    for (let y = 0; y < 32; y++) h.update(image.rgba.subarray(((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32) * 4, ((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32 + 32) * 4));
    return h.digest("hex");
  };
  assert.equal(cell(425 + 46), sha([edgeTile("stone", 255, 32)]));
  assert.equal(cell(472), sha([edgeTile("rock", 0, 32)]));
  assert.equal(cell(519), sha([plainTile("bloom", 32)]));
});

test("ART2a carries: writePack prints nothing, the ground file follows PACK_TILE, and the frame throw names the range", () => {
  const dir = mkdtempSync(join(tmpdir(), "art2b1-"));
  const log = console.log;
  const lines: unknown[] = [];
  console.log = (...args: unknown[]) => lines.push(args);
  try {
    const pack = buildPack();
    const text = writePack(dir, pack);
    assert.equal(text, readFileSync(join(dir, "pack-manifest.json"), "utf8"));
  } finally {
    console.log = log;
    rmSync(dir, { recursive: true });
  }
  assert.deepEqual(lines, []);
  assert.equal(groundSheet().row.file, "pack/ground-32.png");
  assert.throws(() => edgeTile("pond", 255, 32, 8, 0, 8), /^Error: art-bake: water frame 8 of 8 \(need 2-8 frames, frame 0 to frames - 1\)$/);
  assert.throws(() => edgeTile("rock", 3, 32), /^Error: art-bake: edge mask 3 is not a BLOB47 mask$/);
});
