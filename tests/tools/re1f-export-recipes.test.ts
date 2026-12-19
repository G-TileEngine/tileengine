import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { gameZip } from "../../tools/export/game.ts";
import { unzipStore } from "../../tools/export/zip.ts";
import { buildGame } from "../../tools/maker/export.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { createPlay } from "../../tools/play-stage/board.ts";
import { openProject } from "../../tools/play-stage/project.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const DEMO = join(root, "data/templates/demo.tileproj"), MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
const PID = "project_01JDAP00000000000000000001", MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const FAKE_PLAY: Readonly<Record<string, string>> = { "build.json": `{\n  "commit": "${"a".repeat(40)}",\n  "node": "v24",\n  "files": { "index.html": "0" }\n}\n`, "index.html": '<canvas id="board"></canvas>' };
const readDemo = (): { text: Record<string, string>; assets: Record<string, Uint8Array> } => {
  const text: Record<string, string> = {}, assets: Record<string, Uint8Array> = {};
  const walk = (at: string, base: string): void => {
    for (const name of readdirSync(at)) {
      const p = join(at, name), rel = base === "" ? name : `${base}/${name}`;
      if (statSync(p).isDirectory()) {
        walk(p, rel);
      } else if (rel.startsWith("assets/")) {
        assets[rel.slice(7)] = new Uint8Array(readFileSync(p));
      } else {
        text[rel] = readFileSync(p, "utf8");
      }
    }
  };
  walk(DEMO, "");
  return { text, assets };
};
const parseFilesModule = (js: string): Record<string, Record<string, unknown>> => JSON.parse(js.replace(/^export default /, "").replace(/;\s*$/, "")) as Record<string, Record<string, unknown>>;

test("RE1f gameZip bakes used recipe objects into deterministic frozen PNGs and ships zero recipes/", async () => {
  const { text, assets } = readDemo();
  const z1 = await gameZip(FAKE_PLAY, text, assets), z2 = await gameZip(FAKE_PLAY, text, assets);
  assert.equal(Buffer.compare(z1, z2), 0);
  const entries = Object.fromEntries(unzipStore(z1).map((e) => [e.name, e.data]));
  const modText = new TextDecoder().decode(entries["project/files.js"]);
  assert.equal(modText.includes("recipes/"), false);
  const files = parseFilesModule(modText);
  const objs = (files[MAP]?.["objects"] ?? []) as Record<string, unknown>[];
  const mc = objs.find((o) => o["id"] === "moss-crate-1");
  assert.ok(mc !== undefined && typeof mc["assetId"] === "string" && !Object.hasOwn(mc, "recipe"));
  const id = mc["assetId"], png = entries[`project/assets/${id}.png`];
  assert.ok(png !== undefined);
  const buf = Buffer.from(png);
  assert.equal(`asset_${createHash("sha256").update(buf).digest("hex").slice(0, 16)}`, id);
  assert.deepEqual([buf.readUInt32BE(16), buf.readUInt32BE(20)], [19, 27]);
  const meta = ((files["project.json"]?.["project"] as Record<string, unknown>)?.["assets"] as Record<string, Record<string, unknown>>)?.[id];
  assert.deepEqual([meta?.["kind"], meta?.["frame"], meta?.["anchor"]], ["sprite", { w: 19, h: 27 }, { x: 10, y: 26, units: "px" }]);
});

test("RE1f export uses resolveRecipeTile(map, settings) so tile 48 bakes 27x40 frozen PNG with foot [14,39]", async () => {
  const { text, assets } = readDemo();
  const map = JSON.parse(text[MAP] ?? "{}") as Record<string, unknown>;
  map["tile"] = { w: 48, h: 48 };
  text[MAP] = JSON.stringify(map);
  const entries = Object.fromEntries(unzipStore(await gameZip(FAKE_PLAY, text, assets)).map((e) => [e.name, e.data]));
  const files = parseFilesModule(new TextDecoder().decode(entries["project/files.js"]));
  const mc = ((files[MAP]?.["objects"] ?? []) as Record<string, unknown>[]).find((o) => o["id"] === "moss-crate-1");
  assert.ok(mc !== undefined && typeof mc["assetId"] === "string");
  const id = mc["assetId"], buf = Buffer.from(entries[`project/assets/${id}.png`] ?? new Uint8Array());
  assert.deepEqual([buf.readUInt32BE(16), buf.readUInt32BE(20)], [27, 40]);
  const meta = ((files["project.json"]?.["project"] as Record<string, unknown>)?.["assets"] as Record<string, Record<string, unknown>>)?.[id];
  assert.deepEqual(meta?.["anchor"], { x: 14, y: 39, units: "px" });
});

test("RE1f buildGame exports demo.tileproj with moss-crate@1 end-to-end (recipeExportDeferred removed)", async () => {
  const { text, assets } = readDemo(), store = memoryStore();
  for (const [k, v] of Object.entries(text)) await store.write(`${prefix(PID)}${k}`, v);
  for (const [k, v] of Object.entries(assets)) await store.writeBytes(`${prefix(PID)}assets/${k}`, v);
  const built = await buildGame(store, PID, async (p) => FAKE_PLAY[p] ?? "");
  assert.equal(built.ok, true);
  if (built.ok) {
    assert.equal(unzipStore(built.bytes).some((e) => e.name.startsWith("project/assets/asset_") && e.name.endsWith(".png")), true);
  }
});

test("RE1f export rejects missing or invalid used recipes cleanly with H3/H4 codes", async () => {
  const { text, assets } = readDemo(), missText = { ...text };
  delete missText["recipes/moss-crate@1.json"];
  await assert.rejects(gameZip(FAKE_PLAY, missText, assets), /recipeRefMissing/);
  const store = memoryStore();
  for (const [k, v] of Object.entries(missText)) await store.write(`${prefix(PID)}${k}`, v);
  for (const [k, v] of Object.entries(assets)) await store.writeBytes(`${prefix(PID)}assets/${k}`, v);
  const res = await buildGame(store, PID, async (p) => FAKE_PLAY[p] ?? "");
  assert.equal(res.ok, false);
  if (!res.ok) {
    assert.equal(res.lines.some((l) => l.includes("missing")), true);
  }
});

test("RE1f demo.tileproj ships moss-crate@1 end-to-end across Maker picker, Editor draw, and Test draw", async () => {
  const { text } = readDemo(), parsed = parseProject(text);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const io = { store: memoryStore(), id: "re1f_demo", now: "2026-12-19T00:00:00.000Z", bytes: () => new Uint8Array(16) };
  for (const [k, v] of Object.entries(text)) await io.store.write(`${prefix("re1f_demo")}${k}`, v);
  bindStage(STAGE, "re1f_demo");
  const host = await stageClick("s:tool:objects", STAGE, { files: text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io);
  const html = stageScreen(STAGE, host);
  assert.equal(html.includes('data-act="s:art:recipe:moss-crate@1"') && /data-act="s:cell:2,5"[^>]*><i class="tall obj"[^>]*data:image\/png;base64,/.test(html), true);
  const opened = openProject(parsed.files);
  assert.ok(opened.docs !== null);
  const play = createPlay(opened.docs), obj = play.scene().objects.find((o) => o.assetId.startsWith("recipe:"));
  assert.ok(obj !== undefined);
  const px = play.pixels(obj.assetId);
  assert.ok(px !== undefined && createHash("sha256").update(px.data).digest("hex") === MOSS_SHA);
});
