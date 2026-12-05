import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { asWrites } from "../../src/editor/project/save.ts";
import { buildDrawList, fitView } from "../../src/runtime/render/index.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { build } from "../../tools/maker/build.ts";
import { cellPictures, loadPictures } from "../../tools/maker/map-pictures.ts";
import { commitWrites, memoryStore, templatePicture, withPictures } from "../../tools/maker/store.ts";
import { assetOf, cellOf, picturesFor } from "../../tools/play-stage/art.ts";
import { createPlay, fit as fitBoard, pixelsOf } from "../../tools/play-stage/board.ts";
import { floorS } from "../../tools/play-stage/camera-touch.ts";
import { ROOT } from "../../tools/play-stage/build.ts";
import { sourceOf } from "../../tools/play-stage/looks.ts";
import { readPicture } from "../../tools/play-stage/picture.ts";
import { bundledFiles, openProject } from "../../tools/play-stage/project.ts";
import { demoDocs, U } from "./demo-fixture.ts";
type Obj = Record<string, unknown>;
const pic = (name: string): Uint8Array => new Uint8Array(readFileSync(new URL(`../../fixtures/pictures/${name}`, import.meta.url)));
const TILES = pic("tiles-32.png"), BODY = pic("unit-32x48.png"), T = "asset_ded6e9bb2d31f627", B = "asset_269ca579dd2c1e9b", MAP = "maps/map_01JDAM00000000000000000001.json";
const credit = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
/** The demo fixture with the two fixture pictures: a 32 px tileset on the ground layer, the Knight's 32 × 48 sprite, and map.tile 32. Fixture-only. */
function pictured(tile: unknown = { w: 32, h: 32 }): Record<string, unknown> {
  const files = structuredClone(bundledFiles()) as Record<string, Obj>, root = files["project.json"] as Obj, project = root["project"] as Obj, map = files[MAP] as Obj, n = (map["cols"] as number) * (map["rows"] as number);
  project["assets"] = { [T]: { kind: "tileset", name: "tiles", ext: "png", origin: { kind: "upload", fileName: "tiles-32.png" }, credit, tile: { w: 32, h: 32 }, grid: { columns: 2, rows: 1 }, tileProps: { "1": { anim: "water" } }, clips: [{ name: "water", frames: [1, 0], ms: [300, 300] }] }, [B]: { kind: "sprite", name: "knight", ext: "png", origin: { kind: "upload", fileName: "unit-32x48.png" }, credit, frame: { w: 32, h: 48 }, clips: [{ name: "idle-down", frames: [1, 0], fps: 4 }] } };
  Object.assign(map, { tile, layers: [{ id: "ground", tileset: T, aboveUnits: false, visible: true, tiles: Array.from({ length: n }, (_, i) => (i === 7 ? 1 : 0)) }] });
  (files[`units/${U.knight}.json`] as Obj)["sprite"] = B;
  return files;
}
const read = (dir: string, file: string): unknown => JSON.parse(readFileSync(join(ROOT, dir, "demo.tileproj", file), "utf8"));
const sizes = [{ assetId: B, w: 64, h: 48 }, { assetId: T, w: 64, h: 32 }];
test("tile size: map.tile, then settings.tileSize, then DSK A3's 16 (the demo has neither)", () => {
  const settings = (n: unknown): Obj => ({ project: { settings: { tileSize: n } } });
  assert.deepEqual(cellOf(settings(48), { tile: { w: 32, h: 24 } }), { w: 32, h: 24, from: "map" });
  assert.deepEqual(cellOf(settings(48), { tile: null }), { w: 48, h: 48, from: "settings" });
  assert.deepEqual(cellOf(settings(0), { tile: { w: 32 } }), { w: 16, h: 16, from: "fallback" });
  assert.deepEqual(cellOf(read("fixtures", "project.json"), read("fixtures", MAP)), { w: 16, h: 16, from: "fallback" });
  assert.deepEqual(cellOf(read("data/templates", "project.json"), read("data/templates", MAP)), { w: 32, h: 32, from: "settings" });
});
test("no pictures: the demo's Test is today's (16 px cells, today's placeholder pixels and layers, nothing to load)", () => {
  const docs = demoDocs(), play = createPlay(docs), scene = play.scene();
  assert.deepEqual([picturesFor(docs.manifest, docs.map, docs.sprites ?? {}).length, scene.tileW, scene.tileH, play.cell.from, scene.layers[0]?.tileset, play.pictures([])], [0, 16, 16, "fallback", "play:ground", []]);
  assert.ok(play.pixels === pixelsOf && play.scene().layers === scene.layers, "today's placeholder pixels, and one layers array (the scene cache holds)");
});
test("fixture pictures: Test reads the tileset and the Knight's tall sprite at 32 px from map.tile, and the sprite overlaps the row above", () => {
  const opened = openProject(pictured()), docs = opened.docs ?? assert.fail(opened.error ?? "no docs"), play = createPlay(docs);
  assert.deepEqual(picturesFor(docs.manifest, docs.map, docs.sprites ?? {}), [{ assetId: B, file: `assets/${B}.png`, tiles: false }, { assetId: T, file: `assets/${T}.png`, tiles: true }]);
  for (const [bytes, w, h] of [[TILES, 64, 32], [BODY, 64, 48]] as const) assert.deepEqual(readPicture(bytes), { ok: true, ext: "png", w, h });
  assert.deepEqual(play.pictures(sizes), []);
  const scene = play.scene(), knight = scene.units.find((u) => u.id.startsWith(U.knight));
  assert.deepEqual([scene.tileW, scene.tileH, scene.layers[0]?.tileset, scene.layers[0]?.tiles[7], scene.layers[1]?.tileset, play.scene().layers === scene.layers], [32, 32, T, 1, "play:canopy", true]);
  assert.deepEqual([scene.assets[T]?.sheet, scene.assets[T]?.tileProps, knight?.sprite, scene.assets[B]?.sheet, scene.assets[B]?.clips?.[0]?.name], [{ id: T, columns: 2, fw: 32, fh: 32 }, { "1": { anim: "water" } }, B, { id: B, columns: 2, fw: 32, fh: 48 }, "idle-down"]);
  for (const id of ["play:reach-player", "play:fx", "play:link-stairs"]) assert.deepEqual([play.pixels(id)?.w, play.pixels(id)?.h], [(pixelsOf(id)?.w ?? 0) * 2, 32], id);
  play.focus(knight?.id ?? "");
  const reach = play.scene().overlays[0];
  assert.deepEqual([reach?.sheet.fw, reach?.sheet.fh, (reach?.x ?? 1) % 32, (reach?.y ?? 1) % 32, scene.assets["play:fx"]?.sheet.fw, play.looks.light.tileW], [32, 32, 0, 0, 32, 32]);
  assert.deepEqual([fitBoard(1170, 1956, 6, 9, 3, play.cell).s, fitBoard(1170, 1956, 6, 9, 3).s, floorS(3, play.cell), floorS(3)], [6, 12, 5, 9]);
  const link = createSceneLink(sourceOf(() => undefined)), fit = fitView(192, 288, 1, 32, 32), cmds = buildDrawList(link.scene(scene, { tMs: 0, stepMs: 16 }), fit, { x: 0, y: 0, devX: 0, devY: 0 }, 0, 16).cmds, at = knight?.at ?? { c: -1, r: -1 };
  const body = cmds.find((c) => c.sheet === B), tile = cmds.find((c) => c.sheet === T);
  assert.deepEqual([body?.dh, (body?.dy ?? 0) + (body?.dh ?? 0), tile?.dw, tile?.dh, (body?.dy ?? 0) < at.r * 32], [48, (at.r + 1) * 32, 32, 32, true], "the 48 px sprite stands on its row and reaches into the row above");
});
test("a picture whose meta can't be drawn is named, and the placeholder stays", () => {
  const opened = openProject(pictured()), play = createPlay(opened.docs ?? assert.fail(opened.error ?? "no docs"));
  assert.deepEqual([play.pictures([{ assetId: T, w: 16, h: 16 }, { assetId: B, w: 64, h: 48 }]), play.scene().layers[0]?.tileset], [[T], "play:ground"]);
  assert.deepEqual([assetOf({ kind: "tileset", tile: { w: 32 }, grid: { margin: 1 } }, T, 64, 32, cellOf({}, {})), assetOf({ kind: "tileset" }, T, 64, 32, cellOf({}, { tile: { w: 32, h: 32 } }))?.sheet], [null, { id: T, columns: 2, fw: 32, fh: 32 }]);
});
test("maker map: cells draw tile and sprite pictures scaled to the 48 px cell, the tall sprite pinned to the cell bottom; no picture → today's cell", async () => {
  const store = memoryStore(), files = Object.fromEntries(Object.entries(pictured()).map(([k, v]) => [k, JSON.stringify(v)])), parsed = pictured() as never, map = pictured()[MAP] as Obj;
  assert.deepEqual([await loadPictures(store, "p/", files, (b) => `blob:none-${b.size}`), cellPictures(parsed, map, 0, 8, U.knight)], [0, ""]);
  await Promise.all([store.writeBytes(`p/assets/${T}.png`, TILES), store.writeBytes(`p/assets/${B}.png`, BODY)]);
  assert.equal(await loadPictures(store, "p/", files, (b) => `blob:pic-${b.size}`), 2);
  const html = cellPictures(parsed, map, 1, 1, U.knight);
  assert.match(html, new RegExp(`^<i class="pic" style="width:48px;height:48px;background:url\\(blob:pic-${TILES.length}\\) -48px -0px / 96px 48px no-repeat"></i><i class="tall" style="width:48px;height:72px;background:url\\(blob:pic-${BODY.length}\\) -48px -0px / 96px 72px no-repeat"></i>$`));
  assert.equal(cellPictures(parsed, map, 0, 0, null).includes("tall"), false);
  assert.match(readFileSync(join(ROOT, "tools/maker/app.css"), "utf8"), /\.cell \.pic, \.cell \.tall \{ position: absolute; bottom: -1px; pointer-events: none;/);
});
test("templates are binary-safe: the build copies a picture byte for byte, and a new project writes it as bytes before project.json", async () => {
  const src = mkdtempSync(join(tmpdir(), "f3a-src-")), out = mkdtempSync(join(tmpdir(), "f3a-out-"));
  for (const dir of ["src", "tools", "data", "fixtures", "behaviour-library"]) cpSync(join(ROOT, dir), join(src, dir), { recursive: true });
  mkdirSync(join(src, "data/templates/demo.tileproj/assets"), { recursive: true });
  cpSync(join(ROOT, "fixtures/pictures/tiles-32.png"), join(src, `data/templates/demo.tileproj/assets/${T}.png`));
  build(out, "a".repeat(40), src);
  const stamp = readdirSync(join(out, "maker")).find((n) => n !== "index.html") ?? "", key = `templates/demo.tileproj/assets/${T}.png`;
  assert.deepEqual([new Uint8Array(readFileSync(join(out, "maker", stamp, key))), (JSON.parse(readFileSync(join(out, "maker", stamp, "templates/files.json"), "utf8")) as { files: string[] }).files.includes(key)], [TILES, true]);
  assert.deepEqual([templatePicture(key), templatePicture("templates/demo.tileproj/project.json"), templatePicture("templates/unit.json")], [true, false, false]);
  const store = memoryStore(), writes = withPictures({ [`assets/${T}.png`]: TILES }, asWrites({ "project.json": "{}", [MAP]: "{}" }));
  assert.deepEqual([writes.map((w) => w.path), await commitWrites(store, "n/", writes)], [[`assets/${T}.png`, MAP, "project.json"], { ok: true }]);
  assert.deepEqual(new Uint8Array(await (await store.readBlob(`n/assets/${T}.png`))?.arrayBuffer() ?? new ArrayBuffer(0)), TILES);
  for (const re of [/for \(const path of body\.files\.filter\(\(f\) => typeof f !== "string" \|\| !templatePicture\(f\)\)\) \{/, /templatePicture\(f\)\)\) pics\[[^\]]+\]\[[^\]]+\] = await bytesOf\(path\);/, /return new Uint8Array\(await got\.arrayBuffer\(\)\);/]) assert.match(readFileSync(join(ROOT, "tools/maker/home.ts"), "utf8"), re);
  for (const dir of [src, out]) rmSync(dir, { recursive: true });
});
