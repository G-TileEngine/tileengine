import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { createGrid, footprintCells, standAll } from "../../src/core/grid/index.ts";
import { readProject } from "../../src/project/load/read-project.ts";
import { nudgeTile, readNudge, TILE_SIZE_DEFAULT } from "../../src/project/read/placed.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { picturesFor } from "../../tools/play-stage/art.ts";
import { createPlay } from "../../tools/play-stage/board.ts";
import { ROOT } from "../../tools/play-stage/build.ts";
import { sourceOf } from "../../tools/play-stage/looks.ts";
import { objectsOf } from "../../tools/play-stage/objects.ts";
import { openProject } from "../../tools/play-stage/project.ts";
const DEMO = "data/templates/demo.tileproj", MAP = "maps/map_01JDAM00000000000000000001.json", HOUSE = "asset_4e35d3f410735c07";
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
const withNudge = (nudge: unknown): Record<string, unknown> => {
  const all = files(DEMO), map = structuredClone(all[MAP]) as { objects: Record<string, unknown>[] };
  map.objects = map.objects.map((o) => (o["id"] === "house-1" ? { ...o, nudge } : o));
  return { ...all, [MAP]: map };
};
test("F4b2a stand rule: in list order, off-map at, off-map footprint and a blocking overlap are named and skipped; non-blocking never conflicts; a huge footprint is refused by its corners", () => {
  const list = [{ at: { c: 0, r: 2 }, footprint: { w: 2, h: 2 }, blocks: true }, { at: { c: 1, r: 2 }, blocks: true }, { at: { c: 1, r: 1 } }, { at: { c: 5, r: 0 } }, { at: { c: 2, r: 0 }, footprint: { w: 2, h: 1 } }, { at: { c: 0, r: 0 }, footprint: { w: 1e9, h: 1e9 }, blocks: true }, { at: { c: 2, r: 2 }, blocks: true }];
  assert.deepEqual(standAll(list, 3, 3).map((s) => [s.code, s.cells.length]), [[null, 4], ["footprintOverlap", 1], [null, 1], ["objectOffMap", 0], ["footprintOffMap", 0], ["footprintOffMap", 0], [null, 1]]);
  assert.deepEqual(footprintCells({ c: 1, r: 2 }, { w: 2, h: 2 }, 3, 3), [{ c: 1, r: 2 }, { c: 1, r: 1 }, { c: 2, r: 2 }, { c: 2, r: 1 }]);
  assert.equal(footprintCells({ c: 0, r: 0 }, { w: 0, h: 1 }, 3, 3), null);
});
test("F4b2a N4: Test's objectsOf skips the blocking overlapper the grid skips, and only that row", () => {
  const objects = [{ id: "a", assetId: "x", at: { c: 0, r: 1 }, footprint: { w: 2, h: 1 }, blocks: true }, { id: "b", assetId: "y", at: { c: 1, r: 1 }, blocks: true }, { id: "c", assetId: "z", at: { c: 1, r: 1 } }];
  const grid = createGrid({ kind: "map", formatVersion: 5, id: "m", rev: 1, cols: 3, rows: 2, logic: { palette: { "0": "floor" }, terrain: [0, 0, 0, 0, 0, 0], edges: [] }, objects }, [{ id: "floor", open: true, push_can_enter: true }]);
  assert.deepEqual(grid.notices.map((n) => n.code), ["footprintOverlap"]);
  assert.deepEqual(objectsOf({ cols: 3, rows: 2, objects }).map((o) => o.assetId), ["x", "z"]);
});
test("F4b2a nudge reader: integer art px within half the map's tile size (inclusive, per axis); anything else is bad and draws as none; the tile size is map.tile, then settings.tileSize, then 16", () => {
  const sq = { w: 32, h: 32 };
  assert.deepEqual([undefined, { x: 0, y: 0 }, { x: 16, y: -16 }].map((v) => readNudge(v, sq)), [{ nudge: null, bad: false }, { nudge: { x: 0, y: 0 }, bad: false }, { nudge: { x: 16, y: -16 }, bad: false }]);
  assert.deepEqual([{ x: 17, y: 0 }, { x: 0.5, y: 0 }, { x: 1 }, null, [1, 1], { x: Number.NaN, y: 0 }, { x: Infinity, y: 0 }, "1,1"].map((v) => readNudge(v, sq).bad), [true, true, true, true, true, true, true, true]);
  assert.deepEqual([readNudge({ x: 8, y: 6 }, { w: 16, h: 12 }).bad, readNudge({ x: 8, y: 7 }, { w: 16, h: 12 }).bad], [false, true]);
  assert.deepEqual([nudgeTile({ tile: { w: 16, h: 12 } }, { tileSize: 32 }), nudgeTile({}, { tileSize: 32 }), nudgeTile({}, {})], [{ w: 16, h: 12 }, { w: 32, h: 32 }, { w: TILE_SIZE_DEFAULT, h: TILE_SIZE_DEFAULT }]);
});
test("F4b2a nudgeInvalid: once per bad object, with its path; the stored value is kept", () => {
  const all = withNudge({ x: 40, y: 0 }), report = readProject(all as never).report.filter((r) => r.code === "nudgeInvalid");
  assert.deepEqual(report.map((r) => [r.severity, r.path]), [["warning", `${MAP}#/objects/2/nudge`]]);
  assert.deepEqual((all[MAP] as { objects: Record<string, unknown>[] }).objects[2]?.["nudge"], { x: 40, y: 0 });
  assert.equal(readProject(withNudge({ x: 3, y: -2 }) as never).report.some((r) => r.code === "nudgeInvalid"), false);
});
test("F4b2a Test: the house's nudge adds to its footprint shift (x right, y down) and never moves at, the row sort or the grid; a bad nudge draws as none", () => {
  const drawn = (nudge: unknown): (string | number)[] => {
    const opened = openProject(withNudge(nudge)), docs = opened.docs ?? assert.fail(opened.error ?? "no docs"), play = createPlay(docs);
    play.pictures(picturesFor(docs.manifest, docs.map, docs.sprites ?? {}).map((p) => {
      const b = readFileSync(join(ROOT, DEMO, `assets/${p.assetId}.png`));
      return { assetId: p.assetId, w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    }));
    const st = createSceneLink(sourceOf(() => undefined)).scene(play.scene(), { tMs: 0, stepMs: 16 }).standing.find((s) => s.kind === "object" && s.sheet.id === HOUSE);
    return st === undefined ? [] : [st.c, st.r, st.ox ?? 0, st.oy ?? 0, play.world.grid.isOpen({ c: 3, r: 6 }) ? 1 : 0];
  };
  assert.deepEqual([drawn({ x: 3, y: -2 }), drawn({ x: 99, y: 0 })], [[3, 6, 19, -2, 0], [3, 6, 16, 0, 0]]);
});
test("F4b2a manifest column: each pack object row carries its default footprint [w, h] (oaks 1 x 1, the red house 2 x 1); unit rows and the project's assets carry none", () => {
  const manifest = JSON.parse(readFileSync(join(ROOT, "tools/art-bake/pack-manifest.json"), "utf8")) as { assets: Record<string, unknown>[] };
  assert.deepEqual(manifest.assets.filter((a) => a["footprint"] !== undefined).map((a) => [a["name"], a["footprint"]]), [["oak-400", [1, 1]], ["oak-417", [1, 1]], ["house-red", [2, 1]]]);
  const assets = (files(DEMO)["project.json"] as { project: { assets: Record<string, Record<string, unknown>> } }).project.assets;
  assert.equal(Object.values(assets).some((meta) => "footprint" in meta), false);
});
