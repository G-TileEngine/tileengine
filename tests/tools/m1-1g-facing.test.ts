import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { setFacing } from "../../src/editor/stage/objects.ts";
import { readProject } from "../../src/project/load/index.ts";
import type { ReportRow } from "../../src/project/load/types.ts";
import { objectDirectional, objectFrame, readObjectFacing } from "../../src/project/read/placed.ts";
import { gameZip } from "../../tools/export/game.ts";
import { unzipStore } from "../../tools/export/zip.ts";
import { loadPictures } from "../../tools/maker/map-pictures.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { REGISTRY } from "../../tools/maker/registry.ts";
import { bindStage, stageClick, stageScreen } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { createPlay } from "../../tools/play-stage/board.ts";
import { objectsOf } from "../../tools/play-stage/objects.ts";
import { openProject } from "../../tools/play-stage/project.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const DEMO = join(root, "data/templates/demo.tileproj"), MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
const KNIGHT = "asset_341db3a88e232227", HOUSE = "asset_4e35d3f410735c07";
const FAKE_PLAY: Readonly<Record<string, string>> = { "build.json": "{\n  \"commit\": \"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\n  \"node\": \"v24\",\n  \"files\": { \"index.html\": \"0\" }\n}\n", "index.html": '<canvas id="board"></canvas>' };
type Obj = Record<string, unknown>;
const readDemo = (): { text: Record<string, string>; assets: Record<string, Uint8Array> } => {
  const text: Record<string, string> = {}, assets: Record<string, Uint8Array> = {};
  const walk = (at: string, base: string): void => {
    for (const name of readdirSync(at)) {
      const p = join(at, name), rel = base === "" ? name : `${base}/${name}`;
      if (statSync(p).isDirectory()) {
        walk(p, rel);
      } else if (rel.startsWith("assets/")) assets[rel.slice(7)] = new Uint8Array(readFileSync(p));
      else text[rel] = readFileSync(p, "utf8");
    }
  };
  walk(DEMO, "");
  return { text, assets };
};
/** The demo with house-1 on the knight's 4-facing sheet (frames idle down 0, up 1, right 2, left 3) and the given facing. */
const faced = (facing?: unknown, assetId = KNIGHT, recipe = false): { text: Record<string, string>; assets: Record<string, Uint8Array> } => {
  const d = readDemo(), map = JSON.parse(d.text[MAP] ?? "{}") as Obj;
  map["objects"] = (map["objects"] as Obj[]).map((o) => {
    if (o["id"] !== "house-1") return o;
    const row: Obj = recipe ? { ...o, recipe: { ref: "moss-crate@1" } } : { ...o, assetId };
    if (!recipe && assetId !== HOUSE) {
      row["assetId"] = assetId;
    }
    if (facing !== undefined) {
      row["facing"] = facing;
    }
    return row;
  });
  d.text[MAP] = JSON.stringify(map);
  return d;
};
const rows = (d: { text: Record<string, string> }): ReportRow[] => {
  const p = parseProject(d.text);
  return (p.ok ? readProject(p.files).report : []).filter((r) => r.path.includes("/objects/") && r.path.endsWith("/facing"));
};
const clips = [["idle-down", 0], ["idle-up", 1], ["idle-right", 2], ["idle-left", 3]].map(([name, f]) => ({ name, frames: [f] }));

test("M1-1g facing resolver: exact clip, then down, then default; never mirrored; omitted draws down", () => {
  assert.deepEqual(["S", "N", "E", "W"].map((f) => objectFrame(clips, f)), [0, 1, 2, 3]);
  assert.deepEqual([objectFrame(clips, undefined), objectFrame(clips, null), objectFrame(clips, "down")], [0, 0, 0]);
  const noLeft = clips.filter((c) => c.name !== "idle-left");
  assert.equal(objectFrame(noLeft, "W"), 0);
  assert.equal(objectFrame([{ name: "right", frames: [5] }, { name: "left", frames: [6] }], "W"), 6);
  assert.equal(objectFrame([{ name: "right", frames: [5] }], "W"), null);
  assert.deepEqual([objectDirectional([]), objectDirectional(clips), objectFrame(undefined, "E")], [false, true, null]);
  assert.deepEqual([readObjectFacing(undefined), readObjectFacing("E"), readObjectFacing(null), readObjectFacing("e")], [{ bad: false }, { facing: "E", bad: false }, { bad: true }, { bad: true }]);
});

test("M1-1g reader: null or other facing is H2 invalidValue; facing on a 1-frame asset or recipe warns objectFacingUnused; stored data kept", () => {
  assert.deepEqual(rows(faced()), []);
  assert.deepEqual(rows(faced("E")).map((r) => [r.code, r.severity]), []);
  assert.deepEqual(rows(faced(null)).map((r) => [r.code, r.severity]), [["invalidValue", "hard"]]);
  assert.deepEqual(rows(faced("down")).map((r) => [r.code, r.severity]), [["invalidValue", "hard"]]);
  assert.deepEqual(rows(faced(1)).map((r) => [r.code, r.severity]), [["invalidValue", "hard"]]);
  assert.deepEqual(rows(faced("E", HOUSE)).map((r) => [r.code, r.severity]), [["objectFacingUnused", "warning"]]);
  assert.deepEqual(rows(faced("E", HOUSE, true)).map((r) => [r.code, r.severity]), [["objectFacingUnused", "warning"]]);
  assert.deepEqual(rows(faced(undefined, HOUSE)).map((r) => r.code), []);
});

test("M1-1g Test draw: placed object carries its facing frame; recipes and 1-frame assets stay frame 0 as today", () => {
  const scene = (d: { text: Record<string, string> }) => {
    const p = parseProject(d.text);
    assert.equal(p.ok, true);
    const o = openProject(p.ok ? p.files : {});
    assert.ok(o.docs !== null);
    return createPlay(o.docs).scene().objects;
  };
  const frameAt = (d: { text: Record<string, string> }, id: string) => scene(d).find((o) => o.at.c === 3 && o.at.r === 6 && (id === "" || o.assetId === id))?.frame;
  assert.deepEqual(["S", "N", "E", "W"].map((f) => frameAt(faced(f), KNIGHT)), [0, 1, 2, 3]);
  assert.equal(frameAt(faced(), KNIGHT), 0);
  assert.equal(frameAt(faced("E", HOUSE), HOUSE), undefined);
  assert.equal(objectsOf(JSON.parse(faced("W").text[MAP] ?? "{}"), undefined, JSON.parse(faced("W").text["project.json"] ?? "{}"))[2]?.frame, 3);
  assert.equal(objectsOf(JSON.parse(faced("W").text[MAP] ?? "{}"))[2]?.frame, undefined);
});

test("M1-1g Editor: object sheet shows Facing only on a directional asset, a tap stores it as one undoable edit, and the editor draws the facing frame", async () => {
  const d = faced(), parsed = parseProject(d.text);
  console.log("BEFORE", stageScreen.length);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const io = { store: memoryStore(), id: "m1_1g", now: "2026-12-21T00:00:00.000Z", bytes: () => new Uint8Array(16) };
  for (const [k, v] of Object.entries(d.text)) await io.store.write(`${prefix("m1_1g")}${k}`, v);
  for (const [k, v] of Object.entries(d.assets)) await io.store.writeBytes(`${prefix("m1_1g")}assets/${k}`, v);
  bindStage(STAGE, "m1_1g");
  await loadPictures(io.store, prefix("m1_1g"), d.text);
  let host = await stageClick("s:tool:objects", STAGE, { files: d.text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io);
  host = await stageClick("s:cell:3,6", STAGE, host, io);
  let html = stageScreen(STAGE, host);
  assert.equal(html.includes('aria-label="Facing: East"'), true);
  host = await stageClick("s:obj-face:E", STAGE, host, io);
  const saved = parseProject(host.files), objs = saved.ok ? ((saved.files[MAP] as Obj)["objects"] as Obj[]) : [];
  assert.equal(objs.find((o) => o["id"] === "house-1")?.["facing"], "E");
  html = stageScreen(STAGE, host);
  const knightTall = html.match(/data-act="s:cell:3,6"[^>]*>(?:(?!<\/button>).)*?<i class="tall obj" style="[^"]*background:url\([^)]*\) (-?[\d.]+)px/)?.[1];
  assert.equal(knightTall !== undefined && Number(knightTall) < 0, true);
  assert.equal(html.includes('aria-pressed="true" aria-label="Facing: East"'), true);
  host = await stageClick("s:undo", STAGE, host, io);
  const undone = parseProject(host.files);
  assert.equal(undone.ok && Object.hasOwn(((undone.files[MAP] as Obj)["objects"] as Obj[]).find((o) => o["id"] === "house-1") ?? {}, "facing"), false);
  const h = faced(undefined, HOUSE), hp = parseProject(h.text);
  if (!hp.ok) return;
  bindStage(STAGE, "m1_1g_h");
  let hh = await stageClick("s:tool:objects", STAGE, { files: h.text, rev: storedRev(hp.files), readOnly: false, banner: null, dirty: false }, { ...io, id: "m1_1g_h" });
  hh = await stageClick("s:cell:3,6", STAGE, hh, { ...io, id: "m1_1g_h" });
  assert.equal(stageScreen(STAGE, hh).includes('aria-label="Facing:'), false);
  assert.deepEqual(setFacing({ objects: [{ id: "a", facing: "N" }] }, 0, null), { objects: [{ id: "a" }] });
  assert.equal(REGISTRY.some((r) => r.id === "radial:object-face" && r.needs.includes("multiFacing")), true);
});

test("M1-1g export: facing is kept on the exported map, footprint and blocks unchanged, and recipe bakes are unchanged", async () => {
  const d = faced("W"), map = JSON.parse(d.text[MAP] ?? "{}") as Obj;
  (map["objects"] as Obj[]).push({ id: "moss-2", recipe: { ref: "moss-crate@1" }, at: { c: 0, r: 0 }, facing: "E" });
  d.text[MAP] = JSON.stringify(map);
  const entries = Object.fromEntries(unzipStore(await gameZip(FAKE_PLAY, d.text, d.assets)).map((e) => [e.name, e.data]));
  const files = JSON.parse(new TextDecoder().decode(entries["project/files.js"]).replace(/^export default /, "").replace(/;\s*$/, "")) as Record<string, Obj>;
  const objs = (files[MAP]?.["objects"] ?? []) as Obj[], house = objs.find((o) => o["id"] === "house-1"), moss = objs.find((o) => o["id"] === "moss-2");
  assert.deepEqual([house?.["facing"], house?.["footprint"], house?.["assetId"]], ["W", { w: 2, h: 1 }, KNIGHT]);
  assert.deepEqual([moss?.["facing"], typeof moss?.["assetId"], Object.hasOwn(moss ?? {}, "recipe")], ["E", "string", false]);
  const base = readDemo(), bEntries = Object.fromEntries(unzipStore(await gameZip(FAKE_PLAY, base.text, base.assets)).map((e) => [e.name, e.data]));
  const bFiles = JSON.parse(new TextDecoder().decode(bEntries["project/files.js"]).replace(/^export default /, "").replace(/;\s*$/, "")) as Record<string, Obj>;
  const bMoss = ((bFiles[MAP]?.["objects"] ?? []) as Obj[]).find((o) => o["id"] === "moss-crate-1");
  assert.equal(moss?.["assetId"], bMoss?.["assetId"]);
});
