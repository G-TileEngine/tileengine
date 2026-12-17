import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { CAST_ID } from "../../src/runtime/render/index.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { picturesFor } from "../../tools/play-stage/art.ts";
import { createPlay } from "../../tools/play-stage/board.ts";
import { ROOT } from "../../tools/play-stage/build.ts";
import { sourceOf } from "../../tools/play-stage/looks.ts";
import { objectAssets, objectsOf } from "../../tools/play-stage/objects.ts";
import { openProject } from "../../tools/play-stage/project.ts";
const DEMO = "data/templates/demo.tileproj", OAK1 = "asset_07aac8f778572536", OAK2 = "asset_fdf4ea322976111f", HOUSE = "asset_4e35d3f410735c07";
function files(dir: string, base = ""): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const name of readdirSync(join(ROOT, dir, base))) {
    const rel = base === "" ? name : `${base}/${name}`;
    if (statSync(join(ROOT, dir, rel)).isDirectory()) {
      Object.assign(out, files(dir, rel));
    } else if (rel.endsWith(".json")) {
      out[rel] = JSON.parse(readFileSync(join(ROOT, dir, rel), "utf8")) as unknown;
    }
  }
  return out;
}
function png(id: string): { assetId: string; w: number; h: number } {
  const b = readFileSync(join(ROOT, DEMO, `assets/${id}.png`));
  return { assetId: id, w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
test("F4b objectsOf: placed objects keep assetId and footprint (default 1 x 1); no asset, off the map, or a footprint off the map is skipped; ids are listed once", () => {
  const map = { cols: 4, rows: 3, objects: [{ assetId: "a", at: { c: 0, r: 2 }, footprint: { w: 2, h: 3 } }, { assetId: "b", at: { c: 3, r: 2 } }, { at: { c: 1, r: 1 } }, { assetId: "a", at: { c: 4, r: 0 } }, { assetId: "c", at: { c: 3, r: 1 }, footprint: { w: 2, h: 1 } }, { assetId: "d", at: { c: 1, r: 0 }, footprint: { w: 1, h: 2 } }, { assetId: "a", at: { c: 1, r: 1 }, footprint: { w: 0, h: 1 } }] };
  assert.deepEqual(objectsOf(map), [{ assetId: "a", at: { c: 0, r: 2 }, footprint: { w: 2, h: 3 } }, { assetId: "b", at: { c: 3, r: 2 } }, { assetId: "a", at: { c: 1, r: 1 } }]);
  assert.deepEqual([objectAssets(map), objectsOf(null), objectsOf({ cols: 2, rows: 2, objects: "x" })], [["a", "b"], [], []]);
});
test("F4b Test: the demo's two oaks and the red house (2 x 1, non-blocking) are loaded, drawn standing at their footprints, and cast into the per-chunk layer under the units", () => {
  const opened = openProject(files(DEMO)), docs = opened.docs ?? assert.fail(opened.error ?? "no docs"), play = createPlay(docs);
  const want = picturesFor(docs.manifest, docs.map, docs.sprites ?? {}).map((p) => p.assetId);
  assert.ok([OAK1, OAK2, HOUSE].every((id) => want.includes(id)), "object pictures are loaded with the map's");
  assert.deepEqual(play.pictures(want.map(png)), []);
  const scene = play.scene(), placed = scene.objects.filter((o) => [OAK1, OAK2, HOUSE].includes(o.assetId));
  assert.equal(play.scene().objects, scene.objects, "one objects array between frames, so the scene cache and the cast layer hold");
  assert.deepEqual(placed.map((o) => [o.assetId, o.at.c, o.at.r, "footprint" in o ? o.footprint?.w : 1, "footprint" in o ? o.footprint?.h : 1]), [[OAK1, 4, 2, 1, 1], [OAK2, 5, 5, 1, 1], [HOUSE, 3, 6, 2, 1]]);
  assert.deepEqual([play.world.grid.isOpen({ c: 4, r: 2 }), play.world.grid.isOpen({ c: 3, r: 6 }), play.world.grid.isOpen({ c: 5, r: 5 }), play.world.grid.notices.filter((n) => n.code.startsWith("footprint")).length], [true, true, true, 0], "non-blocking (EA ruling 2); (4, 6) under the house is the demo's wall block");
  const sc = createSceneLink(sourceOf(() => undefined)).scene(scene, { tMs: 0, stepMs: 16 }), objs = sc.standing.filter((s) => s.kind === "object" && [OAK1, OAK2, HOUSE].includes(s.sheet.id));
  assert.deepEqual(objs.map((s) => [s.sheet.id, s.c, s.r, s.ox ?? 0]), [[OAK1, 4, 2, 0], [OAK2, 5, 5, 0], [HOUSE, 3, 6, 16]]);
  assert.deepEqual(sc.overlays.filter((o) => o.sheet.id.startsWith(CAST_ID)).map((o) => [o.band, o.op, o.x, o.y]), [["fxGround", "multiply", 0, 0]]);
});
