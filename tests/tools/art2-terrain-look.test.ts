import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { BLOB47, edgeTile, plainTile, type TileArt } from "../../tools/art-bake/ground.ts";
import { buildPack, groundSheet, type SpriteRow } from "../../tools/art-bake/pack.ts";
import { bush } from "../../tools/art-bake/recipes/bush.ts";
import { oak } from "../../tools/art-bake/recipes/oak.ts";
import { colourise, outlineOf, type Sprite } from "../../tools/art-bake/sprite.ts";

// UX look r3 sections 3-5 (rock, bloom, tree) as ruled (R7-R9). Pixel pins live in the ART2b1, ART1c2, ART1b2 and ART2a tests.
const CELLS_0_471 = "4692e4e3662163c2a6634b6672cd9fc187b3d52a56afc5fa89fd7f597c70fc23";
const OAKS = [[32, 400, 1, 50, 69, 25, 66], [32, 417, 0.92, 46, 64, 23, 61], [48, 400, 1, 75, 104, 38, 99], [48, 417, 0.92, 69, 96, 35, 91]] as const;
const TILES = [32, 48] as const;
const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const regions = (w: number, h: number, on: (i: number) => boolean): number[][] => {
  const seen = Array.from({ length: w * h }, () => false);
  const out: number[][] = [];
  for (let s = 0; s < w * h; s++) {
    if (seen[s] === true || !on(s)) continue;
    const todo = [s];
    const got: number[] = [];
    seen[s] = true;
    while (todo.length > 0) {
      const i = todo.pop() as number;
      got.push(i);
      for (const [dx, dy] of N4) {
        const x = (i % w) + dx;
        const y = Math.floor(i / w) + dy;
        if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x] === true || !on(y * w + x)) continue;
        seen[y * w + x] = true;
        todo.push(y * w + x);
      }
    }
    out.push(got);
  }
  return out;
};
const outside = (a: TileArt, i: number): boolean => N4.some(([dx, dy]) => {
  const x = (i % a.size) + dx;
  const y = Math.floor(i / a.size) + dy;
  return x >= 0 && y >= 0 && x < a.size && y < a.size && at(a.mat, y * a.size + x) !== "stone";
});
const luma = (s: Sprite): number => {
  const px = colourise(s);
  const edge = outlineOf(s);
  const lit = Array.from({ length: s.w * s.h }, (_v, i) => i).filter((i) => at(s.mat, i) === "leaf" && at(edge, i) === null);
  return lit.reduce((t, i) => t + 0.299 * Number(px[i * 4]) + 0.587 * Number(px[i * 4 + 1]) + 0.114 * Number(px[i * 4 + 2]), 0) / lit.length;
};

test("the rock is one flat outcrop, not paving: grass outside equals the lawn, a 1 px dark contact, a flat fill with few irregular cracks and facets, no seam grid", () => {
  for (const T of TILES) {
    const lawn = plainTile("grass", T);
    const count = [0, 0, 0, 0, 0, 0];
    for (const mask of BLOB47) {
      const a = edgeTile("rock", mask, T);
      for (let i = 0; i < T * T; i++) {
        if (at(a.mat, i) !== "stone") {
          assert.deepEqual([at(a.mat, i), at(a.step, i)], [at(lawn.mat, i), at(lawn.step, i)], `grass ${T} mask ${mask} px ${i}`);
          continue;
        }
        assert.equal(at(a.step, i) === 0, outside(a, i), `contact ${T} mask ${mask} px ${i}`);
        count[at(a.step, i)] = at(count, at(a.step, i)) + 1;
      }
    }
    const stone = count.reduce((p, q) => p + q, 0);
    assert.deepEqual([count[2], count[5]], [0, 0], `rock ${T} uses stone steps 0, 1, 3 and 4 only`);
    assert.ok(at(count, 3) > 0.6 * (at(count, 1) + at(count, 3) + at(count, 4)), `rock ${T}: the flat fill is most of the rock`);
    assert.ok(at(count, 1) < 0.08 * stone, `rock ${T}: ${at(count, 1)} crack px, a few marks, not a seam grid`);
    assert.ok(at(count, 4) < 0.3 * stone, `rock ${T}: facets are marks, not the fill`);
    const top = edgeTile("rock", 255, T);
    for (let n = 0; n < T; n++) {
      const row = Array.from({ length: T }, (_v, q) => at(top.step, n * T + q)).filter((s) => s === 1).length;
      const col = Array.from({ length: T }, (_v, q) => at(top.step, q * T + n)).filter((s) => s === 1).length;
      assert.ok(row <= 0.35 * T && col <= 0.35 * T, `rock ${T}: no seam along row or column ${n}`);
    }
    assert.ok(regions(T, T, (i) => at(top.step, i) === 4).filter((r) => r.length >= (20 * T * T) / 1024).length <= 4, `rock ${T}: a few facet regions, not a tiling`);
    const lone = edgeTile("rock", 0, T);
    const mean = (y0: number): number => {
      const steps = lone.step.filter((s, i) => at(lone.mat, i) === "stone" && s > 0 && Math.floor(i / T) >= y0 && Math.floor(i / T) < y0 + T / 2);
      return steps.reduce((p, q) => p + q, 0) / steps.length;
    };
    assert.ok(Math.abs(mean(0) - mean(T / 2)) < 0.4, `rock ${T}: no darker south face`);
  }
});

test("the bloom bed is the lawn plus petal_pink marks: every other pixel equals the lawn, 1-2 px marks, irregular (no cell lattice), denser than the lawn's specks", () => {
  for (const T of TILES) {
    for (const seed of [0, 1, 2, 3]) {
      const bed = plainTile("bloom", T, 0, seed);
      const lawn = plainTile("grass", T, 0, seed);
      const name = `bloom ${T} seed ${seed}`;
      const added = (i: number): boolean => at(bed.mat, i) !== at(lawn.mat, i) || at(bed.step, i) !== at(lawn.step, i);
      for (let i = 0; i < T * T; i++) assert.ok(!added(i) || (at(bed.mat, i) === "petal_pink" && at(lawn.mat, i) === "grass"), `${name} px ${i}: only petal_pink marks added on grass`);
      const marks = regions(T, T, added);
      const px = marks.reduce((t, m) => t + m.length, 0);
      assert.ok(px >= (T * T) / 12, `${name}: ${px} petal px`);
      assert.ok(marks.every((m) => m.length <= 2), `${name}: marks of 1-2 px, no 2 x 2 block`);
      const S = (4 * T) / 32;
      const cells = new Map<number, number>();
      for (const m of marks) {
        const key = Math.floor((Math.min(...m) % T) / S) * T + Math.floor(Math.floor(Math.min(...m) / T) / S);
        cells.set(key, (cells.get(key) ?? 0) + 1);
      }
      assert.ok([...cells.values()].filter((n) => n >= 2).length >= 16, `${name}: not one mark per 4 px cell`);
      for (let p = 3; p <= 8; p++) assert.ok(new Set(marks.map((m) => ((Math.min(...m) % T) % p) * p + (Math.floor(Math.min(...m) / T) % p))).size >= (p * p) / 2, `${name}: marks not on a ${p} px grid`);
    }
  }
});

test("the oak has one crown, not a pile of puffs: one area shape with an irregular edge, a flat leaf fill with a few drawn marks, no stamps, not darker than the bush, the trunk coming out of it", () => {
  for (const [T, seed, sc, w, h, fx, fy] of OAKS) {
    const s: Sprite = oak(T, seed, sc).sprite;
    const name = `oak ${T} seed ${seed}`;
    assert.deepEqual([s.w, s.h, s.foot], [w, h, [fx, fy]], `${name} keeps its canvas and foot`);
    const leaf = (i: number): boolean => at(s.mat, i) === "leaf";
    assert.equal(regions(w, h, leaf).length, 1, `${name}: one crown`);
    assert.ok(s.step.every((v, i) => !leaf(i) || v === -1), `${name}: no leaf, tuft or bush stamp`);
    const shades = new Map<number, number>();
    s.sh.forEach((v, i) => (leaf(i) ? shades.set(v, (shades.get(v) ?? 0) + 1) : 0));
    const fill = Math.max(...shades.values());
    assert.ok(shades.size <= 5, `${name}: ${shades.size} leaf shades, marks not per-mass lighting`);
    assert.ok(fill >= 0.4 * s.mat.filter((m) => m === "leaf").length, `${name}: a flat leaf fill`);
    const fv = [...shades].find(([, n]) => n === fill)?.[0] ?? 0;
    const lit = regions(w, h, (i) => leaf(i) && at(s.sh, i) > fv).filter((r) => r.length >= (6 * T * T) / 1024).length;
    assert.ok(lit >= 2 && lit <= 8, `${name}: ${lit} light leaf-mass marks`);
    assert.ok(luma(s) >= luma(bush(T).sprite) - 15, `${name}: not darker than the bush`);
    const top = Array.from({ length: w }, (_v, x) => s.mat.findIndex((m, i) => m === "leaf" && i % w === x));
    const bumps = top.filter((t, x) => t >= 0 && x > 0 && x < w - 1 && t < at(top, x - 1) && t <= at(top, x + 1)).length;
    assert.ok(bumps >= 2, `${name}: ${bumps} bumps on the crown's edge`);
    const inner = s.mat.filter((m, i) => m === "bark" && s.mat.slice(i - (i % w), i).includes("leaf") && s.mat.slice(i + 1, i - (i % w) + w).includes("leaf")).length;
    assert.ok(inner >= 4, `${name}: ${inner} trunk px inside the crown`);
  }
});

test("the pack: ground cells 0-471 keep their pixels and the oaks keep their size, anchor and shadow", () => {
  const { image } = groundSheet();
  const h = createHash("sha256");
  for (let n = 0; n < 472; n++) {
    for (let y = 0; y < 32; y++) h.update(image.rgba.subarray(((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32) * 4, ((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32 + 32) * 4));
  }
  assert.equal(h.digest("hex"), CELLS_0_471);
  const rows = buildPack().rows.filter((r): r is SpriteRow => r.kind === "sprite" && (r.name === "oak-400" || r.name === "oak-417"));
  assert.deepEqual(rows.map((r) => JSON.stringify([r.name, [r.w, r.h], r.anchor, r.shadow])), [
    JSON.stringify(["oak-400", [50, 69], { x: 25, y: 66, units: "px" }, [["e", 11, -3.5, 16.5, 8]]]),
    JSON.stringify(["oak-417", [46, 64], { x: 23, y: 61, units: "px" }, [["e", 10.120000000000001, -3.22, 15.180000000000001, 7.36]]]),
  ]);
});
