import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { at, hash2, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, bakeRecipe, AUTOTILE_SKIRT_PX, AUTOTILE_REF_TILE, BLOB47_MASKS, canonicalBlobMask, type ArtRecipe, type AutotileAtlas } from "../../src/art/index.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex"), hex = (b: ArrayLike<number>): string => Buffer.from(Array.from(b)).toString("hex");
const ground = (mat: string, step: number, id: string): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 1, id, version: 1, name: mat, size: { w: 32, h: 32 }, ops: [{ op: "rect", mat, x: 0, y: 0, w: 32, h: 32, shade: { kind: "flat", step, noise: { kind: "fbm", scale: 6, amp: 2 } } }] });
const TOP = ground("grass", 4, "grass"), BASE = ground("dirt", 2, "dirt");
const BLOB_LIST = [0, 1, 4, 5, 7, 16, 17, 20, 21, 23, 28, 29, 31, 64, 65, 68, 69, 71, 80, 81, 84, 85, 87, 92, 93, 95, 112, 113, 116, 117, 119, 124, 125, 127, 193, 197, 199, 209, 213, 215, 221, 223, 241, 245, 247, 253, 255];
const LOOKS: readonly Record<string, unknown>[] = [{}, { trim: "bark", overhang: 2, bevel: 1 }, { trim: "bark", overhang: 4, bevel: 2, ditherWidth: 4 }, { ditherWidth: 0, bevel: 2 }];
const atlasOf = (masks: 16 | 47, tile: 16 | 32, extra: Record<string, unknown> = {}): AutotileAtlas => {
  const r = bakeAutotile({ masks, tile, top: TOP, base: BASE, seed: 5, ...extra });
  assert.ok(r.ok, JSON.stringify(r));
  return r.atlas;
};
const px = (t: { w: number; rgba: Uint8Array }, x: number, y: number): string => hex(t.rgba.slice((y * t.w + x) * 4, (y * t.w + x) * 4 + 4));
const bit = (m: number, b: number): number => (m >> b) & 1;
const east16 = (l: number, r: number): boolean => bit(l, 1) === 1 && bit(r, 3) === 1 && bit(l, 0) === bit(r, 0) && bit(l, 2) === bit(r, 2);
const south16 = (u: number, d: number): boolean => bit(u, 2) === 1 && bit(d, 0) === 1 && bit(u, 1) === bit(d, 1) && bit(u, 3) === bit(d, 3);
const east47 = (l: number, r: number): boolean => bit(l, 2) === 1 && bit(r, 6) === 1 && bit(l, 1) === bit(r, 7) && bit(l, 3) === bit(r, 5);
const south47 = (u: number, d: number): boolean => bit(u, 4) === 1 && bit(d, 0) === 1 && bit(u, 5) === bit(d, 7) && bit(u, 3) === bit(d, 1);

test("A2-1h 16-mask has 16 distinct tiles and 47-mask has the 47 canonical blob masks in DSK order", () => {
  assert.deepEqual([...BLOB47_MASKS], BLOB_LIST);
  assert.equal(canonicalBlobMask(2), 0);
  for (const tile of [32, 16] as const) {
    const a16 = atlasOf(16, tile), a47 = atlasOf(47, tile);
    assert.deepEqual([a16.cols, a16.rows, a16.w, a16.h, a47.cols, a47.rows, a47.w, a47.h], [4, 4, 4 * tile, 4 * tile, 8, 6, 8 * tile, 6 * tile]);
    assert.equal(new Set(Array.from({ length: 16 }, (_, i) => hex(autotileTile(a16, i).rgba))).size, 16);
    assert.equal(new Set(a47.tiles.map((_, i) => hex(autotileTile(a47, i).rgba))).size, 47);
    assert.deepEqual([...a16.table], Array.from({ length: 16 }, (_, i) => i));
    assert.deepEqual([...a47.table], Array.from({ length: 256 }, (_, m) => BLOB_LIST.indexOf(canonicalBlobMask(m))));
  }
});

test("A2-1h mask 0 is an island, masks 15 and 255 are top everywhere, and a corridor border is base at its ends and top in the middle", () => {
  for (const tile of [32, 16] as const) {
    const a16 = atlasOf(16, tile), a47 = atlasOf(47, tile);
    const full = autotileTile(a16, 15), island = autotileTile(a16, 0), blob = autotileTile(a47, a47.tiles.indexOf(255)), blobIsland = autotileTile(a47, 0);
    const mid = tile >> 1;
    assert.equal(px(island, mid, mid), px(full, mid, mid));
    assert.notEqual(px(island, 0, mid), px(full, 0, mid));
    assert.notEqual(px(island, mid, 0), px(full, mid, 0));
    assert.equal(px(blobIsland, mid, mid), px(blob, mid, mid));
    assert.notEqual(px(blobIsland, 0, mid), px(blob, 0, mid));
    const topBake = bakeRecipe(TOP, undefined, 5, tile);
    assert.ok(topBake.ok);
    const baked = topBake.baked;
    for (const fullTile of [full, blob]) {
      for (let i = 0; i < tile * tile; i++) {
        const x = i % tile, y = Math.floor(i / tile);
        assert.equal(px(fullTile, x, y), px(baked, (x % (tile - 1)) % baked.w, (y % (tile - 1)) % baked.h));
      }
    }
    const plain = autotileTile(atlasOf(16, tile, { bevel: 0, ditherWidth: 0 }), 0), rounded = autotileTile(atlasOf(16, tile, { bevel: 2, ditherWidth: 0 }), 0);
    const topCount = (img: { w: number; rgba: Uint8Array }): number => Array.from({ length: tile * tile }, (_, i) => i).filter((i) => px(img, i % tile, Math.floor(i / tile)) === px(full, i % tile, Math.floor(i / tile))).length;
    const centre = ((AUTOTILE_SKIRT_PX + 2) * tile) / AUTOTILE_REF_TILE;
    assert.equal(px(rounded, centre, centre), px(full, centre, centre));
    const removed = topCount(plain) - topCount(rounded);
    assert.ok(removed > 0 && removed <= 8, "bevel removed " + removed + " top pixels");
    const corridor = autotileTile(a16, 2 | 8);
    assert.notEqual(px(corridor, tile - 1, 0), px(full, tile - 1, 0));
    assert.notEqual(px(corridor, tile - 1, tile - 1), px(full, tile - 1, tile - 1));
    assert.equal(px(corridor, tile - 1, mid), px(full, tile - 1, mid));
    assert.equal(px(corridor, 0, mid), px(full, 0, mid));
  }
});

const seams = { 16: [["E", east16], ["S", south16]], 47: [["E", east47], ["S", south47]] } as const;
const tilesByMask = (a: AutotileAtlas): ReturnType<typeof autotileTile>[] => {
  const cut = a.tiles.map((_, i) => autotileTile(a, i));
  return a.table.map((i) => at(cut, i));
};
const REPRO = [".1.", ".11", ".11"];
const BIG = Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => hash2(x, y, 5) < 0.75 ? "1" : ".").join(""));
const DIRS = { 16: [[0, -1], [1, 0], [0, 1], [-1, 0]], 47: [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]] } as const;
const gridMasks = (grid: readonly string[], masks: 16 | 47): number[][] => grid.map((row, y) => Array.from(row, (cell, x) => {
  const raw = DIRS[masks].reduce((m, [dx, dy], i) => grid[y + dy]?.[x + dx] === "1" ? m | (1 << i) : m, 0);
  return cell !== "1" ? -1 : masks === 16 ? raw : canonicalBlobMask(raw);
}));
function checkGrids(cut: ReturnType<typeof autotileTile>[], masks: 16 | 47): number[] {
  const counts: number[] = [];
  for (const grid of [REPRO, BIG]) {
    const cells = gridMasks(grid, masks), w = at(grid, 0).length;
    let pairs = 0, matching = 0;
    cells.flat().forEach((l, i) => {
      const x = i % w, y = Math.floor(i / w);
      for (const [side, match] of seams[masks]) {
        const r = side === "E" ? cells[y]?.[x + 1] : cells[y + 1]?.[x];
        if (l >= 0 && r !== undefined && r >= 0) {
          pairs++;
          const same = match(l, r);
          assert.ok(masks === 16 || same, "47-mask grid pair is outside R1");
          matching += Number(same);
          if (same) {
            assert.equal(autotileBorderSeam(at(cut, l), at(cut, r), side).delta, 0);
          }
        }
      }
    });
    counts.push(pairs, matching);
  }
  return counts;
}

test("A2-1h matching neighbours and real terrain grids share identical border pixels for textured recipes", () => {
  for (const tile of [32, 16] as const) {
    for (const look of LOOKS) {
      for (const masks of [16, 47] as const) {
        const a = atlasOf(masks, tile, look), cut = tilesByMask(a);
        let pairs = 0;
        for (const l of a.tiles) {
          for (const r of a.tiles) {
            for (const [side, match] of seams[masks]) {
              if (match(l, r)) {
                pairs++;
                assert.equal(autotileBorderSeam(at(cut, l), at(cut, r), side).delta, 0);
              }
            }
          }
        }
        assert.equal(pairs, masks === 16 ? 32 : 644);
        assert.deepEqual(checkGrids(cut, masks), masks === 16 ? [5, 3, 70, 26] : [5, 5, 70, 70]);
        if (masks === 16) {
          assert.deepEqual(at(gridMasks(REPRO, 16), 1), [-1, 7, 12]);
          assert.ok(autotileBorderSeam(at(cut, 7), at(cut, 12), "E").delta > 0);
        }
      }
    }
  }
});

test("A2-1h atlases are deterministic, read a filed art-autotile doc, refuse bad input, and keep the v1 golden", () => {
  for (const masks of [16, 47] as const) {
    assert.equal(hex(atlasOf(masks, 32).rgba), hex(atlasOf(masks, 32).rgba));
    assert.notEqual(hex(atlasOf(masks, 32, { seed: 5 }).rgba), hex(atlasOf(masks, 32, { seed: 9 }).rgba));
  }
  const doc = { kind: "art-autotile", formatVersion: 1, id: "grass-dirt", name: "Grass Dirt", masks: 47, tile: 32, atlas: { cols: 8, rows: 6 }, top: "grass@1", base: "dirt@1", bevel: 0, overhang: 0, seed: 5 };
  const snap = JSON.stringify(doc), fromDoc = bakeAutotileDoc(doc, { top: TOP, base: BASE });
  assert.equal(fromDoc.ok && hex(fromDoc.atlas.rgba), hex(atlasOf(47, 32).rgba));
  assert.equal(JSON.stringify(doc), snap);
  const refused = [
    ...[{ masks: 8 }, { top: "grass@2" }, { atlas: { cols: 8, rows: 6, pad: 0 } }, { ditherWidth: 5 }].map((bad) => bakeAutotileDoc({ ...doc, ...bad }, { top: TOP, base: BASE })),
    ...[{ top: { kind: "nope" } }, { tile: 24 }, { seed: -1 }, { trim: "nope" }].map((bad) => bakeAutotile({ masks: 16, top: TOP, base: BASE, ...bad } as Parameters<typeof bakeAutotile>[0])),
    bakeAutotile(null as unknown as Parameters<typeof bakeAutotile>[0]),
  ];
  assert.deepEqual(refused.map((r) => r.ok), Array.from({ length: 9 }, () => false));
  const moss = bakeRecipe(MOSS, undefined, 0, 32);
  assert.equal(moss.ok && sha(moss.baked.rgba), MOSS_SHA);
});
