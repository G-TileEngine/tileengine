import assert from "node:assert/strict";
import { test } from "node:test";
import { CAST32, CAST_ID, castChunks, castRaster, type Caster } from "../../../src/runtime/render/index.ts";
import { createSceneLink, type SceneAsset, type SceneWorld } from "../../../src/runtime/scene/world-scene.ts";
import { A32, shade } from "../../../tools/f3c-trial/sun.ts";
const OAK: Caster["shapes"] = [["e", 11, -3.5, 16.5, 8]], HOUSE: Caster["shapes"] = [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]];
const sprite = (id: string, shadow: Caster["shapes"]): SceneAsset => ({ sheet: { id, columns: 1, fw: 32, fh: 32 }, shadow });
const world = (over: Partial<SceneWorld> = {}): SceneWorld => ({ cols: 20, rows: 18, tileW: 32, tileH: 32, mapSeed: 1, assets: { oak: sprite("oak", OAK), house: sprite("house", HOUSE) }, layers: [], units: [], objects: [], overlays: [], ...over });
test("F4b cast raster: the engine port is byte-equal to the F3c trial's shade() at the cast strength (8/32, k already in the stored shapes), and two shadows merge to one alpha", () => {
  const casters: Caster[] = [{ x: 48, y: 64, shapes: OAK }, { x: 60, y: 62, shapes: HOUSE }];
  const ref = shade(casters.map((c) => ({ ...c, k: 1, a32: A32.cast })), 0, 0, 128, 96), got = castRaster(casters, 0, 0, 128, 96);
  assert.equal(CAST32, A32.cast);
  assert.ok(Buffer.from(got.data).equals(Buffer.from(ref.data)), "byte-equal to shade()");
  assert.equal(new Set(Array.from({ length: got.w * got.h }, (_, i) => got.data[i * 4 + 3]).filter((a) => a !== 0)).size, 1);
});
test("F4b per-chunk cast layer: one multiply fxGround overlay per 16 x 16-tile chunk a shadow reaches, sized to the chunk (edge chunks cut to the map), nothing for an empty list", () => {
  const near: Caster = { x: 16 * 32 - 4, y: 16 * 32 - 4, shapes: OAK }, chunks = castChunks([near], 20, 18, 32, 32, 3);
  assert.deepEqual(chunks.map((ch) => [ch.id, ch.x, ch.y, ch.pixels.w, ch.pixels.h, ch.overlay.band, ch.overlay.op]), [[`${CAST_ID}3~0,0`, 0, 0, 512, 512, "fxGround", "multiply"], [`${CAST_ID}3~1,0`, 512, 0, 128, 512, "fxGround", "multiply"], [`${CAST_ID}3~0,1`, 0, 512, 512, 64, "fxGround", "multiply"], [`${CAST_ID}3~1,1`, 512, 512, 128, 64, "fxGround", "multiply"]]);
  assert.deepEqual(castChunks([], 20, 18, 32, 32, 1), []);
  assert.deepEqual(castChunks([{ x: 40, y: 40, shapes: OAK }], 20, 18, 32, 32, 1).map((ch) => ch.id), [`${CAST_ID}1~0,0`]);
});
test("F4b scene: placed objects cast from the footprint's bottom-centre, sit under contact shadows, are served through pixels(), and the layer is rebuilt only when the objects list changes", () => {
  const link = createSceneLink(), objects = [{ assetId: "house", at: { c: 3, r: 6 }, footprint: { w: 2, h: 1 } }, { assetId: "oak", at: { c: 4, r: 2 } }], hero = (c: number): SceneWorld["units"] => [{ id: "u", sprite: "oak", at: { c, r: 1 }, offset: null, facing: null, alive: true }], w = world({ objects, units: hero(1) });
  const a = link.scene(w), cast = a.overlays.filter((o) => o.sheet.id.startsWith(CAST_ID));
  assert.deepEqual([cast.length, a.overlays[0]?.sheet.id.startsWith(CAST_ID), a.overlays.length > 1], [1, true, true], "the cast layer comes first, under the unit's contact shadow");
  const px = link.pixels(cast[0]?.sheet.id ?? ""), ref = castRaster([{ x: 4 * 32, y: 7 * 32, shapes: HOUSE }, { x: 4.5 * 32, y: 3 * 32, shapes: OAK }], 0, 0, 512, 512);
  assert.ok(px !== undefined && Buffer.from(px.data).equals(Buffer.from(ref.data)), "house foot at x = (3 + 2/2) * 32, oak at its cell centre");
  const house = a.standing.find((s) => s.kind === "object" && s.sheet.id === "house");
  assert.deepEqual([house?.c, house?.r, house?.ox], [3, 6, 16]);
  assert.equal(link.scene({ ...w, units: hero(2) }).overlays.find((o) => o.sheet.id.startsWith(CAST_ID))?.sheet.id, cast[0]?.sheet.id, "same list, same layer");
  assert.notEqual(link.scene(world({ objects: [...objects] })).overlays.find((o) => o.sheet.id.startsWith(CAST_ID))?.sheet.id, cast[0]?.sheet.id, "a new list rebuilds");
  assert.equal(link.scene(world({ objects: [{ assetId: "none", at: { c: 1, r: 1 } }] })).overlays.some((o) => o.sheet.id.startsWith(CAST_ID)), false);
});
