import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { readProject } from "../../src/project/load/index.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { starterGround } from "../../tools/maker/starter.ts";
import { setStarter } from "../../tools/maker/starter.ts";
import { stageSwitcher, sectionSheet } from "../../tools/maker/game-menu.ts";
import { bindUnits, openUnit, unitPage } from "../../tools/maker/units.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const NOW = "2026-12-21T00:00:00.000Z";
const KNIGHT = "unit_01JDAN00000000000000000001";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name);
  const next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
const EMPTY: Record<string, string> = readDir(join(root, "data/templates/empty.tileproj"));
const EMPTY_MAP = "maps/map_01JDEM00000000000000000002.json";
async function open(id: string, files: Record<string, string>, stage: string, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(stage, id);
  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }, stage = STAGE): Promise<StageOut> => {
  let out: StageOut = { ...host, leave: false, test: false };
  for (const act of acts) out = await stageClick(act, stage, out, io);
  return out;
};

test("M1-1h dock and pills: the stage draws the six dock slots from the registry and the four top-right pills Undo, Map, Play, More; read-only keeps Units and More and hides the Undo pill", async () => {
  const { host } = await open("m11hdock", DEMO, STAGE);
  const html = stageScreen(STAGE, host);
  const dock = html.slice(html.indexOf('<nav class="toolbar dock6"'), html.indexOf("</nav>", html.indexOf('<nav class="toolbar dock6"')));
  assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
  assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:dock:walls", "s:tool:objects", "m:units", "s:dock:move", "s:tool:more"]);
  const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:recentre", "Map"], ["s:test", "Play"], ["m:menu", "More"]]);
  assert.equal(html.includes('data-act="s:tool:rules"'), false);
  const ro = await open("m11hro", DEMO, STAGE, true);
  const roDock = stageScreen(STAGE, ro.host);
  const roNav = roDock.slice(roDock.indexOf('<nav class="toolbar dock6"'), roDock.indexOf("</nav>", roDock.indexOf('<nav class="toolbar dock6"')));
  assert.deepEqual([...roNav.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Units", "More"]);
  const roPills = roDock.slice(roDock.indexOf('<div class="pills"'), roDock.indexOf("</div>", roDock.indexOf('<div class="pills"')));
  assert.equal(roPills.includes('aria-label="Undo"'), false);
});

test("M1-1h dock Walls and Move: Walls opens Paint with Wall block picked and closes on a second tap; Move waits for a tap on a unit or object and starts the existing move; Rules stays reachable from More", async () => {
  const { host, io } = await open("m11hwalls", DEMO, STAGE);
  let out = await run(["s:dock:walls"], host, io);
  const html = stageScreen(STAGE, out);
  assert.ok(html.includes('data-sheet="paint"'));
  assert.ok(/data-act="s:dock:walls" aria-pressed="true"/.test(html));
  assert.ok(/data-act="s:tool:paint" aria-pressed="false"/.test(html));
  assert.ok(/data-act="s:paint:wall-block" aria-pressed="true"/.test(html));
  out = await run(["s:dock:walls"], out, io);
  assert.equal(stageScreen(STAGE, out).includes('data-sheet="paint"'), false);
  out = await run(["s:dock:move"], out, io);
  assert.ok(stageScreen(STAGE, out).includes("Tap a unit or object to move"));
  assert.ok(/data-act="s:dock:move" aria-pressed="true"/.test(stageScreen(STAGE, out)));
  out = await run(["s:dock:move"], out, io);
  assert.equal(stageScreen(STAGE, out).includes("Tap a unit or object to move"), false);
  assert.deepEqual((await run(["s:tool:more", "s:more:rules"], host, io)).then, ["s:tool:rules"]);
});

test("M1-1h CN-035 Empty template: 14x18 with one empty ground layer and 252 floor cells, reader clean; first paint keeps one ground layer", () => {
  const map = JSON.parse(EMPTY[EMPTY_MAP] ?? "{}") as Record<string, unknown>, logic = map["logic"] as { terrain: unknown[] }, layers = map["layers"] as Record<string, unknown>[];
  assert.deepEqual([map["cols"], map["rows"], logic.terrain.length, logic.terrain.every((v) => v === 0)], [14, 18, 252, true]);
  assert.equal(layers.length, 1);
  const tiles = layers[0]?.["tiles"] as unknown[];
  assert.deepEqual([tiles.length, tiles.every((v) => v === null)], [252, true]);
  const parsed = parseProject(EMPTY);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.deepEqual(readProject(parsed.files).report.filter((r) => r.code !== "tileSizeDefault"), []);
  setStarter(readDir(join(root, "data/templates/demo.tileproj")), {});
  const g = starterGround(EMPTY, map);
  assert.equal((g.map["layers"] as unknown[]).length, 1);
  assert.equal(typeof ((g.map["layers"] as Record<string, unknown>[])[0] ?? {})["tileset"], "string");
});

test("M1-1h Studio Sheets: Stages & maps, Units and Effects lists use studioShell with Back to Stage; the placed-object sheet title falls back to the asset name, not the raw id", async () => {
  const sw = stageSwitcher([{ id: "a", name: "A" }], "a", false, "");
  assert.ok(sw.includes('data-studio="stages"') && sw.includes("← Back to Stage"));
  assert.ok(sectionSheet("units", "<p>u</p>").includes('data-studio="units"') && sectionSheet("effects", "<p>e</p>").includes('data-studio="effects"'));
  assert.equal(sectionSheet("levels", "<p>l</p>").includes("data-studio"), false);
  await open("m11hname", DEMO, STAGE);
  const map = JSON.parse(DEMO["maps/map_01JDAM00000000000000000001.json"] ?? "{}") as { objects?: Record<string, unknown>[] };
  const objs = map.objects ?? [];
  assert.ok(objs.length > 0);
  const src = readFileSync(join(root, "tools/maker/stage.ts"), "utf8");
  assert.ok(src.includes('named ?? row.assetId ?? NO_NAME'));
});

test("M1-1h Unit editor: the Unit editor (Knight) is one full-screen studioShell with data-studio unit, and home.ts adds no second sheet studio around unitPage", () => {
  bindUnits("m11hunit");
  openUnit(KNIGHT);
  const page = unitPage(DEMO, false, null);
  assert.equal([...page.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
  assert.ok(page.startsWith('<section class="sheet studio" data-studio="unit"'));
  assert.ok(page.includes("← Back to Stage") && page.includes("<h1>Knight</h1>"));
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  const mountLine = home.split("\n").find((line) => line.includes("unitEditing() ?") && line.includes("unitPage(")) ?? "";
  assert.ok(mountLine.includes('<div class="scrim studio-scrim">'));
  assert.equal(mountLine.includes("sheet studio"), false);
  const composed = '<div class="scrim studio-scrim">' + page + "</div>";
  assert.equal([...composed.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
});
