import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
import { buildPack, groundSheet, writePack } from "../../tools/art-bake/pack.ts";

// From the kit's ref/ref-art2b1.py: stone, rock and bloom from the paint ramps with ART1e's noise and edges, RGBA sha256.
const PINS = {
  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "5e9bc3be319fd7d8391a3eaa8907d784c9b6a59462f91acf93daab42fcac1bf0", bloom: "ffbd491a4362efa98a70b7b81d55b8b9db1db17722e131ec9931d8beb05f41f1", rock0: "5b27de41eeabb771dee475a59e2e8f20c3430bfc80030a81082c90c4c00fe3ef", bloomSeed1: "8267f636d71d81995af4a3952356bb75b1721270bf2b5e89acf894db3b6ee51c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "d6b007c03697d11ee8ec436a12e4c4555a5f3703de4229ea6033afd6d9393073", bloom: "9d826a46c733c918593049d52fd703eabaca874b88dadfbe38219767fd6a8efa", rock0: "064231353f1019ecbe713d0167831aa8c998a6e839d7cc5bd9d94fe1fff66c0d", bloomSeed1: "b1ff7ddc5cb98793eaf7292d23c89df2821894bad37c8d0877f8f10f8fd5f1cd", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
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
    assert.deepEqual(mats([plainTile("bloom", tile), plainTile("bloom", tile, 0, 1)]), ["grass", "petal_pink"]);
  }
});

test("rock reads as height: a darker south face under the top, and a cast shadow on the grass to the south-east", () => {
  const top = edgeTile("rock", 255, 32);
  const lone = edgeTile("rock", 0, 32);
  const mean = (art: TileArt, rows: readonly number[]): number => {
    const steps = rows.flatMap((y) => Array.from({ length: 12 }, (_v, i) => at(art.step, y * 32 + 10 + i)));
    return steps.reduce((a, b) => a + b, 0) / steps.length;
  };
  assert.ok(mean(lone, [24, 25]) < mean(top, [24, 25]) - 0.8, "south face darker than the top");
  assert.ok(lone.mat.slice(0, 32).every((m) => m !== "stone"), "row 0 of a lone rock is grass");
  const grass = plainTile("grass", 32);
  const shaded = Array.from({ length: 1024 }, (_v, i) => i).filter((i) => at(lone.mat, i) === "grass" && at(lone.step, i) < at(grass.step, i));
  assert.ok(shaded.length > 40, `${shaded.length} shaded grass px`);
  assert.deepEqual(shaded.filter((i) => i % 32 < 16 && Math.floor(i / 32) < 16), [], "no shadow to the north-west");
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
