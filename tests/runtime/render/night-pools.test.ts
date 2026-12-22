import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { FX_LIGHT, FX_LIGHT_LITE, NIGHT_POOL, capLights, createFxLive, createLighting, type FxPiece, type Light, type LightWorld, type LiveFx, type LiveGrid, type LiveUnit, type Sheet } from "../../../src/runtime/render/index.ts";
import { LIGHT_RES, LIGHT_RES_LITE, isNightLightSource, litPlan, nightPools } from "../../../tools/play-stage/looks.ts";

const world: LightWorld = { cols: 12, rows: 12, tileW: 32, tileH: 32, blocks: new Uint8Array(144) };
const pt = (c: number, r: number, colour: string = NIGHT_POOL.colour): Light => ({ x: (c + 0.5) * 32, y: (r + 0.5) * 32, radius: 64, colour });
const cellLevel = (plan: { readonly res: number; readonly w: number; readonly level: Uint8Array }, c: number, r: number): number => {
  const x = Math.floor(((c + 0.5) * 32) / plan.res);
  const y = Math.floor(((r + 0.5) * 32) / plan.res);
  return plan.level[y * plan.w + x] ?? 0;
};

test("M1-2c: capLights enforces FX_LIGHT.onScreen (4) and FX_LIGHT_LITE.onScreen (2), keeping FX lights first", () => {
  assert.deepEqual(FX_LIGHT_LITE, { perEffect: 1, onScreen: 2, res: 8 });
  assert.deepEqual(NIGHT_POOL, { radiusTiles: 2.5, colour: FX_LIGHT.colour });
  const w = [1, 2, 3, 4, 5];
  const f = [10, 20, 30];
  assert.deepEqual(capLights(w), [1, 2, 3, 4]);
  assert.deepEqual(capLights(w, undefined, true), [1, 2]);
  assert.deepEqual(capLights(w, f, false), [10, 20, 30, 1]);
  assert.deepEqual(capLights(w, f, true), [10, 20]);
  assert.deepEqual(capLights([1, 2], [10], false), [10, 1, 2]);
  assert.deepEqual(capLights([1, 2], [10], true), [10, 1]);
});

test("M1-2c: createLighting().plan caps combined world + FX lights to 4 (2 in lite) and re-plans on lite toggle", () => {
  const L = createLighting();
  const pools = [pt(1, 1), pt(10, 1), pt(1, 10), pt(10, 10), pt(5, 5)];
  const normal = L.plan(world, pools, 0.8, 0, LIGHT_RES);
  assert.ok(cellLevel(normal, 1, 1) > 0);
  assert.ok(cellLevel(normal, 10, 10) > 0);
  assert.equal(cellLevel(normal, 5, 5), 0);
  const lite = L.plan(world, pools, 0.8, 0, LIGHT_RES, undefined, false, true);
  assert.notEqual(lite, normal);
  assert.ok(cellLevel(lite, 1, 1) > 0);
  assert.ok(cellLevel(lite, 10, 1) > 0);
  assert.equal(cellLevel(lite, 1, 10), 0);
  assert.equal(cellLevel(lite, 10, 10), 0);
  assert.equal(L.plan(world, pools, 0.8, 0, LIGHT_RES, undefined, false, true), lite);
  const withFx = L.plan(world, pools, 0.8, 0, LIGHT_RES, { lights: [pt(5, 5, "#60d0ff")] }, false, true);
  assert.ok(cellLevel(withFx, 5, 5) > 0);
  assert.ok(cellLevel(withFx, 1, 1) > 0);
  assert.equal(cellLevel(withFx, 10, 1), 0);
});

test("M1-2c: createFxLive enforces FX_LIGHT_LITE perEffect (1) and onScreen (2) caps in lite mode", () => {
  const sh: Sheet = { id: "spark", columns: 1, fw: 16, fh: 16 };
  const piece: FxPiece = { kind: "stamp", sheet: sh, at: 0, ms: 300, light_mode: "pop", light_radius: 2 };
  const mk = (id: string, c: number): LiveFx => ({ id, castMs: 0, caster: id, at: { c, r: 2 }, pieces: [piece, piece] });
  const live = createFxLive();
  const grid: LiveGrid = { tileW: 32, tileH: 32, stepMs: 10, mapSeed: 1, lite: true };
  const units = new Map<string, LiveUnit>([["e1", live.unit({ kind: "unit", sheet: sh, c: 1, r: 2, key: "e1" }, null, undefined, 0, grid)], ["e2", live.unit({ kind: "unit", sheet: sh, c: 4, r: 2, key: "e2" }, null, undefined, 0, grid)], ["e3", live.unit({ kind: "unit", sheet: sh, c: 7, r: 2, key: "e3" }, null, undefined, 0, grid)]]);
  const atUnit = (id: string): LiveUnit | null => units.get(id) ?? null;
  const out = live.frame([mk("e1", 1), mk("e2", 4), mk("e3", 7)], atUnit, 0, 250, grid);
  assert.equal(out.lit.lights.length, FX_LIGHT_LITE.onScreen);
  assert.equal(out.lit.lights[0]?.radius, 2 * 32);
  assert.ok(out.notes.some((n) => n.code === "fxLightsOverCap"));
});

test("M1-2c: nightPools extracts warm pools from standing light sources (including Demo house) and skips trees, crates and off-map rows", () => {
  assert.equal(isNightLightSource("house-red-32"), true);
  assert.equal(isNightLightSource("oak-400-32"), false);
  assert.equal(isNightLightSource("moss-crate@1"), false);
  const manifest = JSON.parse(readFileSync("data/templates/demo.tileproj/project.json", "utf8")) as unknown;
  const map = JSON.parse(readFileSync("data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json", "utf8")) as unknown;
  const demo = nightPools(map, manifest, { w: 32, h: 32 });
  assert.equal(demo.length, 1);
  assert.deepEqual(demo[0], { x: 4 * 32, y: 6.5 * 32, radius: NIGHT_POOL.radiusTiles * 32, colour: NIGHT_POOL.colour });
  const synthetic = nightPools({
    cols: 6, rows: 6,
    objects: [
      { id: "lantern-1", assetId: "a", at: { c: 1, r: 1 }, footprint: { w: 1, h: 1 } },
      { id: "torch-off", assetId: "a", at: { c: 9, r: 9 }, footprint: { w: 1, h: 1 } },
      { id: "brazier-2", recipe: { ref: "brazier@1" }, at: { c: 4, r: 4 }, footprint: { w: 1, h: 1 } },
    ],
  }, undefined, { w: 32, h: 32 });
  assert.equal(synthetic.length, 2);
});

test("M1-2c: litPlan applies night pools only at night, switches to LIGHT_RES_LITE in lite, and preserves plan cache", () => {
  const L = createLighting();
  const looks = { light: world, lights: [] as readonly Light[] };
  const pools = [pt(4, 6)];
  const emptyFx = { lights: [] as readonly Light[] };
  for (const r of ["day", "morning", "evening"] as const) {
    const p = litPlan(L, looks, emptyFx, r, false, pools);
    assert.equal(cellLevel(p, 4, 6), 0, r);
    assert.equal(p.res, LIGHT_RES);
  }
  const night = litPlan(L, looks, emptyFx, "night", false, pools);
  assert.ok(cellLevel(night, 4, 6) > 0);
  assert.equal(night.res, LIGHT_RES);
  const before = L.stats.plans;
  assert.equal(litPlan(L, looks, emptyFx, "night", false, pools), night);
  assert.equal(L.stats.plans, before);
  const nightLite = litPlan(L, looks, emptyFx, "night", true, pools);
  assert.equal(nightLite.res, LIGHT_RES_LITE);
  assert.ok(cellLevel(nightLite, 4, 6) > 0);
});
