import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { chipPicture, loadPictures } from "../../tools/maker/map-pictures.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, friendlyName, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
import { setStarter } from "../../tools/maker/starter.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { moreSheet, STUDIO_GROUPS } from "../../tools/maker/tool-bar.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const EMPTY_STAGE = "stage_01JDEM00000000000000000003";
const EMPTY_MAP = "maps/map_01JDEM00000000000000000002.json";
const NOW = "2026-12-22T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const readBytes = (at: string, base = ""): Record<string, Uint8Array> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readBytes(path, next) : name.endsWith(".png") ? { [next]: new Uint8Array(readFileSync(path)) } : {};
}));
const DEMO = readDir(join(root, "data/templates/demo.tileproj"));
const DEMO_BYTES = readBytes(join(root, "data/templates/demo.tileproj"));
const EMPTY = readDir(join(root, "data/templates/empty.tileproj"));

test("M1-1m progressive More Studios launcher: flat Effects card for 1-3 live, 4 permanent group buckets when 4+ live", () => {
  const flat = moreSheet();
  assert.equal(flat.includes("Effects"), true);
  assert.equal(flat.includes("eyebrow"), false);
  const grouped = moreSheet(["bakeSketchbook", "combatRoom", "sceneDirector", "mods"]);
  assert.deepEqual([...grouped.matchAll(/<p class="eyebrow">([^<]+)<\/p>/g)].map((m) => (m[1] ?? "").replace(/&amp;/g, "&")), [...STUDIO_GROUPS]);
});

test("M1-1m friendlyName humanizes slugs and applies to Object radial hub and placedSheet", async () => {
  assert.equal(friendlyName("house-red-32"), "House Red");
  assert.equal(friendlyName("oak_tree_32"), "Oak Tree");
  assert.equal(friendlyName("House Red"), "House Red");
  const parsed = parseProject(DEMO);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const io = { store: memoryStore(), id: "m11m_name", now: NOW };
  for (const [p, body] of Object.entries(DEMO)) await io.store.write(`${prefix(io.id)}${p}`, body);
  bindStage(STAGE, io.id);
  const host: Host = { files: DEMO, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
  const rad = await stageClick("s:rad:open:3,6", STAGE, host, io);
  assert.match(stageScreen(STAGE, rad), /<span class="radial-hub">House Red<\/span>/);
  const det = await stageClick("s:rad:details", STAGE, rad, io);
  assert.match(stageScreen(STAGE, det), /<h2>House Red/);
});

test("M1-1m blank Empty project Paint swatches preview starter ground tileset without mutating stored data (Law 10)", async () => {
  setStarter(DEMO, DEMO_BYTES);
  const store = memoryStore();
  const folder = prefix("m11m_empty");
  for (const [p, body] of Object.entries(EMPTY)) await store.write(folder + p, body);
  const before = EMPTY[EMPTY_MAP];
  const loaded = await loadPictures(store, folder, EMPTY, () => "blob:test-ground");
  assert.equal(loaded > 0, true);
  const parsed = parseProject(EMPTY);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const map = parsed.files[EMPTY_MAP] as Record<string, unknown>;
  assert.match(chipPicture(parsed.files, map, "floor"), /class="sw"/);
  assert.match(chipPicture(parsed.files, map, "water"), /class="sw"/);
  assert.match(chipPicture(parsed.files, map, "wall-block"), /class="sw"/);
  assert.equal(EMPTY[EMPTY_MAP], before);
  bindStage(EMPTY_STAGE, "m11m_empty");
  const host: Host = { files: EMPTY, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
  const opened = await stageClick("s:tool:paint", EMPTY_STAGE, host, { store, id: "m11m_empty", now: NOW });
  assert.match(stageScreen(EMPTY_STAGE, opened), /<i class="sw"/);
});

test("M1-1m CSS regressions: bottom-anchored toast clear of Back and cell selection stacking keeps House sprite intact", () => {
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  assert.match(css, /\.toast\.above \{ top: auto; bottom: calc\(16px \+ env\(safe-area-inset-bottom\)\); z-index: 6; \}/);
  assert.match(css, /button:active:not\(:disabled\):not\(\.cell\)/);
  assert.match(css, /\.toolbar\.dock6 \{ grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax\(0, 1fr\);/);
  assert.match(css, /\.cell \.pic \{ left: -1px; z-index: 0; \}/);
  assert.match(css, /\.cell\.on::after \{[^}]*z-index: 2;/);
});
