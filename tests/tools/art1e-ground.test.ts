import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { BIT, BLOB47, blobMask, edgeTile, paintRamps, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
import { at } from "../../tools/art-bake/blocks.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { FLOWER, FLOWER_LEG } from "../../tools/art-bake/stamps-flower.ts";

// From the kit's ref/ref-art1e.py: the b-r2 ground terms as seamless square tiles, RGBA bytes hashed with sha256.
const PINS = {
  32: { grass: "6bb439aef6aa11248cbf25e74b0a2a2207ad25032802400816007aee46a18767", flowers: "82918c52c994753b577728a0f78a2e77b7412798a2fe8fdb98ddce569ae7327c", path: "f90dbbd2543c909ccdfafe23d27d9631f139ec2e4a406854217c0d303f268dc0", pond0: "ff129ecdcea419496d9e4e49c59ac1b46414203ef1bb93e98014f96119595715", pond1: "3802e10065163f6b4c9257c85d413153da0a955f11ff96b7c9f2edd991c460e4", bank: "49617df6485fde9164bcccbb8de8ed6c56a8d03e9499fe43e1b9a1f7b29bdcc2", path47: "ce3239db6bc33114095df8cfa75776bbfdd7aef2aa10f206a6cb46acda8a41ae", pond47f0: "2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", pond47f1: "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f", seed1: "406e8e314211891163d93cdc69732120bcd9a6b16629586e03a69a63e18a42bf" },
  48: { grass: "4342b983f2dc14f3a92def0789a1f986acace120421045592126fa77fcd99b8e", flowers: "8fb00331839342ea85c839955f9ae32ca62cd6627269316bf0d3aaf94f490842", path: "e7e0a3ed1bad1c3e4817dcb19a46eadb0ca96e73d9bdb403eda094340bf41549", pond0: "6d38c5cd1fbacec3f3ec2e210e53297228c559422d73e10a5f70ce926e7bce61", pond1: "d92f1f7b0bdc66d2749fe30f9a5af2180d8be0d356b39aa682761484cd360959", bank: "fb86cfdc8f658e5f1c10e0384c446b5ffc305e52b2e6d16e0ab510594862ae92", path47: "8fb439f0ee1b200ac2d3c3c58eb1742dcde43745480fed83d5dc328b1746da0a", pond47f0: "2ac0aa09d858b0f005e8dba4db8150bde9b96530bd5f8e8d3ea35c4dfe095e93", pond47f1: "e2fe195402ab911e6341a1025e56b33e49daa2b0a61bf112d17f8096b0d2eff2", seed1: "89cf54be72b01bc8cda7a1ad3d5c18c106a6f0b67220e3708ec6246e0804771f" },
} as const;
const TILES = [32, 48] as const;
const sha = (arts: readonly TileArt[]): string => {
  const h = createHash("sha256");
  for (const art of arts) h.update(tileRgba(art));
  return h.digest("hex");
};
const text = (v: unknown): string => createHash("sha256").update(JSON.stringify(v)).digest("hex");

test("BLOB47 is the 47 blob masks in ascending order, corners only beside two set edges", () => {
  assert.equal(BLOB47.length, 47);
  assert.equal(text(BLOB47), "f872e2a871c4612fe08845a89d8564a47282bd2b235c86224ff277fef818b604");
  assert.deepEqual([...BLOB47].sort((a, b) => a - b), BLOB47);
  assert.equal(blobMask(BIT.NE | BIT.N), BIT.N);
  assert.equal(blobMask(255), 255);
});

test("the plain tiles match the ref at 32 and 48 px", () => {
  for (const tile of TILES) {
    const pin = PINS[tile];
    assert.equal(sha([plainTile("grass", tile)]), pin.grass, `grass ${tile}`);
    assert.equal(sha([plainTile("flowers", tile)]), pin.flowers, `flowers ${tile}`);
    assert.equal(sha([plainTile("path", tile)]), pin.path, `path ${tile}`);
    assert.equal(sha([plainTile("pond", tile, 0)]), pin.pond0, `pond frame 0 ${tile}`);
    assert.equal(sha([plainTile("pond", tile, 1)]), pin.pond1, `pond frame 1 ${tile}`);
    assert.equal(sha([plainTile("bank", tile)]), pin.bank, `bank ${tile}`);
  }
});

test("the path and pond edge sets (47 masks, both water frames) match the ref", () => {
  for (const tile of TILES) {
    assert.equal(sha(BLOB47.map((mask) => edgeTile("path", mask, tile))), PINS[tile].path47, `path ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("pond", mask, tile, 0))), PINS[tile].pond47f0, `pond f0 ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("pond", mask, tile, 1))), PINS[tile].pond47f1, `pond f1 ${tile}`);
  }
});

test("a seed gives a different grass tile, pinned", () => {
  for (const tile of TILES) {
    assert.equal(sha([plainTile("grass", tile, 0, 1)]), PINS[tile].seed1);
    assert.notEqual(PINS[tile].seed1, PINS[tile].grass);
  }
});

test("the b-r2 flower specks split pink, white and purple at 0.4 and 0.7, counted over 64 seeds of the 32 px grass", () => {
  const mats = Array.from({ length: 64 }, (_v, seed) => plainTile("grass", 32, 0, seed).mat).flat();
  const count = (name: string): number => mats.filter((m) => m === name).length;
  assert.deepEqual([count("petal_pink"), count("fl_white"), count("petal_purple")], [59, 63, 40]);
});

test("mask 255 is all path or water; mask 0 keeps a grass rim round a dirt or water middle", () => {
  for (const tile of TILES) {
    const mid = (tile / 2) * tile + tile / 2;
    assert.ok(plainTile("path", tile).mat.every((m) => m === "dirt"));
    assert.ok(plainTile("pond", tile).mat.every((m) => m === "water"));
    const path = edgeTile("path", 0, tile);
    const pond = edgeTile("pond", 0, tile);
    assert.equal(path.mat[mid], "dirt");
    assert.equal(pond.mat[mid], "water");
    assert.ok(pond.mat.includes("bank"));
    for (const art of [path, pond]) {
      assert.ok(!["dirt", "water", "bank"].includes(at(art.mat, 0)));
    }
  }
});

test("edge tiles refuse a mask that is not in BLOB47, and the water frames differ", () => {
  assert.throws(() => edgeTile("path", BIT.NE, 32), /not a BLOB47 mask/);
  assert.notEqual(sha([plainTile("pond", 48, 0)]), sha([plainTile("pond", 48, 1)]));
});

test("the paint ramps are the palette ramps, rock reads stone and bloom reads petal_pink", () => {
  const ramps = paintRamps();
  assert.deepEqual(Object.keys(ramps), ["grass", "dirt", "stone", "rock", "water", "bloom"]);
  assert.deepEqual(ramps.rock, PALETTE.ramps["stone"]);
  assert.deepEqual(ramps.bloom, PALETTE.ramps["petal_pink"]);
  assert.deepEqual(ramps.grass, PALETTE.ramps["grass"]);
});

test("FLOWER is the frozen b-r3 grid and every mark has a legend colour", () => {
  assert.equal(text({ 32: FLOWER[32], 48: FLOWER[48] }), "1203ba58c483ca2c73de8834b08e0b4e0dc43040e28e58778b60a9f6ed10245d");
  const marks = new Set([...FLOWER[32], ...FLOWER[48]].flat().join("").replaceAll(".", ""));
  assert.deepEqual([...marks].filter((ch) => FLOWER_LEG[ch] === undefined), []);
  assert.deepEqual(FLOWER_LEG["y"], ["glow", 1]);
});
