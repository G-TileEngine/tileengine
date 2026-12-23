import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { drawerChip, drawerChips, drawerQuery, drawerScroll, drawerScrollOf, mapShut } from "../../tools/maker/drawer.ts";
import { DRAWER_CHIPS } from "../../tools/maker/registry.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const NOW = "2026-12-22T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "data/templates/demo.tileproj"));
async function open(id: string, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(DEMO);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(DEMO)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  mapShut();
  for (const key of ["paint", "objects"]) {
    drawerQuery(key, "");
    drawerChip(`s:drawer:chip:${key}:All`);
  }
  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => {
  let out: StageOut = { ...host, leave: false, test: false };
  for (const act of acts) out = await stageClick(act, STAGE, out, io);
  return out;
};
const shown = (html: string): string[] => [...html.matchAll(/data-drawer-item="([^"]+)" data-tags="[^"]*"( hidden)?><button/g)].filter((m) => m[2] === undefined).map((m) => m[1] ?? "");
const emptyShown = (html: string): boolean => /<p class="sub drawer-empty">Nothing matches<\/p>/.test(html);

test("M1-1j drawer: Paint, Walls and Objects open the shared drawer with a search box, the registry chips All, Fantasy, Neon, Store, Mine and the same pick actions; the placed-object sheet stays a plain tool sheet", async () => {
  const { host, io } = await open("m11jdrawer");
  assert.deepEqual([...drawerChips()], [...DRAWER_CHIPS]);
  const paint = stageScreen(STAGE, await run(["s:tool:paint"], host, io));
  assert.ok(paint.includes('class="tool-sheet drawer" role="dialog" data-sheet="paint" data-drawer="paint"'));
  assert.ok(paint.includes('<h2>Paint</h2>') && paint.includes('data-drawer-find="paint"') && paint.includes("<p class=\"sub\">Pick a ground, then tap tiles.</p>"));
  assert.deepEqual([...paint.matchAll(/class="drawer-chip" data-act="s:drawer:chip:paint:(\w+)" aria-pressed="(\w+)"/g)].map((m) => [m[1], m[2]]), [["All", "true"], ["Fantasy", "false"], ["Neon", "false"], ["Store", "false"], ["Mine", "false"]]);
  assert.deepEqual([...paint.matchAll(/data-act="s:paint:([\w-]+)"/g)].map((m) => m[1]), ["floor", "water", "wall-block"]);
  const walls = stageScreen(STAGE, await run(["s:tool:paint", "s:dock:walls"], host, io));
  assert.ok(walls.includes('data-drawer="paint"') && /data-act="s:paint:wall-block" aria-pressed="true"/.test(walls));
  const objects = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
  assert.ok(objects.includes('data-sheet="objects" data-drawer="objects"') && objects.includes('data-drawer-find="objects"'));
  assert.equal(objects.includes("s:aim:"), false, "M1-1n: the link chips moved to the Events drawer");
  const events = stageScreen(STAGE, await run(["s:tool:events"], host, io));
  assert.deepEqual([...events.matchAll(/data-act="s:aim:(\w+)"/g)].map((m) => m[1]), ["stairs", "door", "gate"]);
  const ro = await open("m11jro", true);
  assert.equal(stageScreen(STAGE, await run(["s:tool:paint", "s:tool:objects"], ro.host, ro.io)).includes("data-drawer="), false);
});

test("M1-1j drawer filters: a pack chip and the search text filter the items case-insensitively, an empty result shows Nothing matches, and each drawer keeps its search and chip while closed", async () => {
  const { host, io } = await open("m11jfilter");
  let out = await run(["s:tool:objects"], host, io);
  const all = shown(stageScreen(STAGE, out));
  assert.ok(all.includes("Moss Crate") && all.length >= 2);
  out = await run(["s:drawer:chip:objects:Mine"], out, io);
  assert.deepEqual(shown(stageScreen(STAGE, out)), all);
  out = await run(["s:drawer:chip:objects:Fantasy", "s:drawer:chip:objects:Neon", "s:drawer:chip:objects:Store"], out, io);
  const store = stageScreen(STAGE, out);
  assert.deepEqual([shown(store), emptyShown(store)], [[], true]);
  out = await run(["s:drawer:chip:objects:All"], out, io);
  drawerQuery("objects", "MOSS");
  const moss = stageScreen(STAGE, out);
  assert.deepEqual([shown(moss), moss.includes('value="MOSS"')], [["Moss Crate"], true]);
  drawerQuery("objects", "zzz");
  assert.equal(emptyShown(stageScreen(STAGE, out)), true);
  out = await run(["s:tool:objects", "s:tool:paint"], out, io);
  const paint = stageScreen(STAGE, out);
  assert.deepEqual(shown(paint), ["Floor", "Water", "Wall block"]);
  out = await run(["s:tool:paint", "s:tool:objects"], out, io);
  assert.equal(stageScreen(STAGE, out).includes('value="zzz"'), true);
  out = await run(["s:drawer:chip:paint:Nope", "s:drawer:chip:paint:Fantasy"], out, io);
  drawerQuery("objects", "");
});

test("M1-1j drawer scroll: each drawer key keeps its item-list and chip-row scroll, and the map of kept scrolls stays bounded", () => {
  drawerScroll("paint", 40, 60);
  assert.deepEqual(drawerScrollOf("paint"), { top: 40, left: 60 });
  assert.deepEqual(drawerScrollOf("objects"), { top: 0, left: 0 });
  for (let i = 0; i < 20; i += 1) drawerScroll(`k${i}`, i, 0);
  assert.deepEqual(drawerScrollOf("paint"), { top: 0, left: 0 });
  assert.deepEqual(drawerScrollOf("k19"), { top: 19, left: 0 });
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  const chips = /\.drawer-chips \{([^}]*)\}/.exec(css)?.[1] ?? "";
  assert.match(chips, /flex-shrink:\s*0|flex:\s*none/, ".drawer-chips must not shrink, so the Objects chip row stays as tall as its 44 px chips");
});

test("M1-1j Map Overview: the Map pill opens the overview with the stage size, a minimap cell per tile, Fit and recentre, Stages & maps and Close; a minimap tap, Close or Fit and recentre shut it; the Recentre pill stays", async () => {
  const { host, io } = await open("m11jmap");
  const base = stageScreen(STAGE, host);
  assert.ok(base.includes('class="pill-btn" data-act="s:map" aria-label="Map"') && !base.includes("recentre-pill"));
  assert.equal(base.includes("map-overview"), false);
  let out = await run(["s:map"], host, io);
  const map = stageScreen(STAGE, out), cols = 6, rows = 9;
  assert.ok(map.includes('class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"') && map.includes(`Demo stage · ${cols}×${rows}`));
  assert.equal([...map.matchAll(/data-act="s:map:go:(\d+,\d+)"/g)].length, cols * rows);
  assert.ok(map.includes('data-act="s:recentre">Fit and recentre<') && map.includes('data-act="s:cam:out"') && map.includes('data-act="s:cam:in"') && !map.includes("Stages &amp; maps") && map.includes('data-act="s:map:close"'));
  assert.ok(/mini-cell t-\w+ unit"/.test(map) && /mini-cell t-\w+ obj"/.test(map));
  assert.equal(map.includes("sheet studio"), false);
  assert.equal(stageScreen(STAGE, await run(["s:map:go:4,6"], out, io)).includes("map-overview"), false);
  out = await run(["s:map"], out, io);
  assert.equal(stageScreen(STAGE, await run(["s:map:close"], out, io)).includes("map-overview"), false);
  out = await run(["s:map", "s:map"], out, io);
  assert.equal(stageScreen(STAGE, out).includes("map-overview"), false);
  const ro = await open("m11jmapro", true);
  assert.equal(stageScreen(STAGE, await run(["s:map"], ro.host, ro.io)).includes("map-overview"), true);
  mapShut();
});
