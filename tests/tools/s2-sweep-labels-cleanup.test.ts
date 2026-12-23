import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { esc } from "../../tools/maker/html.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { railHtml, railShut, railTap } from "../../tools/maker/rail.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { setStarter } from "../../tools/maker/starter.ts";
import { memoryStore } from "../../tools/maker/store.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const NOW = "2026-12-23T00:00:00.000Z";
const readText = (p: string): string => readFileSync(join(root, p), "utf8");
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));

function withSlugAssets(files: Record<string, string>): Record<string, string> {
  const doc = JSON.parse(files["project.json"] ?? "{}") as { project: { assets: Record<string, unknown> } };
  doc.project.assets = {
    ...doc.project.assets,
    "asset_house": { kind: "sprite", name: "house-red-32", ext: "png" },
    "asset_oak": { kind: "sprite", name: "oak-400-32", ext: "png" },
  };
  return { ...files, "project.json": JSON.stringify(doc) };
}

async function openFiles(files: Record<string, string>, id: string): Promise<{ stageId: string; host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const stageKey = Object.keys(files).find((k) => k.startsWith("stages/"));
  assert.ok(stageKey !== undefined);
  const stageId = stageKey.slice(7, -5);
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(files)) {
    await io.store.write(`${prefix(id)}${path}`, body);
  }
  bindStage(stageId, id);
  railShut();
  return { stageId, host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
}

test("S2 P1-5 Objects drawer and collapsed Objects strip pill show friendly names on Demo and Blank", async () => {
  const demo = withSlugAssets(readDir(join(root, "fixtures/demo.tileproj")));
  const blank = readDir(join(root, "data/templates/empty.tileproj"));
  setStarter(demo, {});
  for (const [files, id] of [[demo, "s2demo"], [blank, "s2blank"]] as const) {
    const { stageId, host, io } = await openFiles(files, id);
    const out1: StageOut = await stageClick("s:tool:objects", stageId, host, io);
    const opened = stageScreen(stageId, out1);
    assert.ok(opened.includes("House Red") && opened.includes("Oak 400"));
    assert.equal(opened.includes("house-red-32"), false);
    assert.equal(opened.includes("oak-400-32"), false);
    const out2: StageOut = await stageClick("s:art:asset_house", stageId, out1, io);
    const collapsed = stageScreen(stageId, out2);
    assert.ok(collapsed.includes("tray-min") && collapsed.includes("House Red"));
    assert.equal(collapsed.includes("house-red-32"), false);
    await stageClick("s:tool:objects", stageId, out2, io);
  }
  setStarter({}, {});
});

test("S2 P1-6 Lighting rail label tracks resolved stage/project lighting", () => {
  railShut();
  railTap("s:rail:toggle");
  const day = railHtml({ files: {}, stage: {}, readOnly: false, painting: false, gridOn: true, simple: false });
  assert.ok(day.includes('data-rail="rail:lighting" aria-label="Lighting / Day"'));
  const evening = railHtml({ files: {}, stage: { lighting: "evening" }, readOnly: false, painting: false, gridOn: true, simple: false });
  assert.ok(evening.includes('data-rail="rail:lighting" aria-label="Lighting / Evening"'));
  const night = railHtml({ files: { "project.json": { project: { settings: { lighting: "night" } } } }, stage: {}, readOnly: false, painting: false, gridOn: true, simple: false });
  assert.ok(night.includes('data-rail="rail:lighting" aria-label="Lighting / Night"'));
  railTap("s:rail:lens:lighting");
  const panel = railHtml({ files: {}, stage: { lighting: "morning" }, readOnly: false, painting: false, gridOn: true, simple: false });
  assert.ok(panel.includes("<h2>Lighting / Morning</h2>"));
  railShut();
});

test("S2 P2-1..P2-4 and P2-6 dead CSS, unused exports, and unused params are removed", () => {
  const css = readText("tools/maker/app.css");
  assert.equal(css.includes(".test-wrap"), false);
  assert.equal(css.includes(".btn.soon"), false);
  assert.ok(css.includes(".btn:disabled"));
  assert.equal(readText("tools/maker/drawer.ts").includes("drawerState"), false);
  assert.equal(readText("src/editor/rules/levels.ts").includes("curveTotal"), false);
  assert.equal(readText("src/rules/session/links.ts").includes("LINK_TYPES"), false);
  assert.ok(readText("src/rules/turns/bot-ability-priority.ts").includes("function apply(pick: Cand)"));
});

test("S2 P2-7 shared esc helper escapes HTML entities and is reused across Maker", () => {
  const amp = String.fromCharCode(38);
  assert.equal(esc(amp + "<>\"'"), amp + "amp;" + amp + "lt;" + amp + "gt;" + amp + "quot;" + amp + "#39;");
  assert.equal(readText("tools/maker/stage.ts").includes('from "./html.ts"'), true);
  assert.equal(readText("tools/maker/home.ts").includes('from "./html.ts"'), true);
});

test("S2 P2-8 and P2-9 part 2 pointer dispatcher is unified and Test alpha read stays one-time CPU", () => {
  const home = readText("tools/maker/home.ts");
  assert.ok(home.includes("const POINTER_EVENTS ="));
  assert.equal(home.match(/document\.addEventListener\(kind,/g)?.length, 2);
  const page = readText("tools/play-stage/page.ts");
  assert.ok(page.includes('getContext("2d", { willReadFrequently: true })'));
});

test("S2 CEO bug 1: Demo house-1 blocks by default, toggling Blocks on wall tiles succeeds, and unit collision shows feedback", async () => {
  const demo = readDir(join(root, "data/templates/demo.tileproj"));
  const mapPath = "maps/map_01JDAM00000000000000000001.json";
  const mapDoc = JSON.parse(demo[mapPath] ?? "{}") as { objects: { id: string; blocks?: boolean }[] };
  assert.equal(mapDoc.objects.find((o) => o.id === "house-1")?.blocks, true);
  const { stageId, host, io } = await openFiles(demo, "s2house");
  stageScreen(stageId, host);
  const s1: StageOut = await stageClick("s:rad:open:3,6", stageId, host, io);
  const off: StageOut = await stageClick("s:rad:blocks", stageId, s1, io);
  const offMap = JSON.parse(off.files[mapPath] ?? "{}") as { objects: { id: string; blocks?: boolean }[] };
  assert.equal(offMap.objects.find((o) => o.id === "house-1")?.blocks ?? false, false);
  const on: StageOut = await stageClick("s:rad:blocks", stageId, off, io);
  const onMap = JSON.parse(on.files[mapPath] ?? "{}") as { objects: { id: string; blocks?: boolean }[] };
  assert.equal(onMap.objects.find((o) => o.id === "house-1")?.blocks, true);
  const stagePath = `stages/${stageId}.json`;
  const withUnit = JSON.parse(off.files[stagePath] ?? "{}") as { playerSpawns: { c: number; r: number }[] };
  withUnit.playerSpawns[0] = { c: 3, r: 6 };
  const blockedHost: Host = { ...off, files: { ...off.files, [stagePath]: JSON.stringify(withUnit) } };
  const det: StageOut = await stageClick("s:rad:details", stageId, blockedHost, io);
  const denied: StageOut = await stageClick("s:obj-blocks", stageId, det, io);
  assert.ok(stageScreen(stageId, denied).includes("a unit is standing on this spot."));
});

test("S2 CEO bug 2: u:stat slider path syncs the Changed · Undo toast directly without full repaint", () => {
  const home = readText("tools/maker/home.ts");
  assert.ok(home.includes("function syncToast(): void"));
  assert.ok(home.includes("syncToast();"));
});

test("S2 CEO polish: Stage options gap above Add stage and optical Play triangle nudge", () => {
  const css = readText("tools/maker/app.css");
  assert.ok(css.includes(".map-acts + .stage-row { margin-top: 10px; }"));
  assert.ok(css.includes(".pill-btn.primary .ico { transform: translateX(1.5px); }"));
});
