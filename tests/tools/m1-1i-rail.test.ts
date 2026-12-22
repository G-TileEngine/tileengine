import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { railShut, settingsPage } from "../../tools/maker/rail.ts";
import { gameMenu } from "../../tools/maker/game-menu.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const NOW = "2026-12-21T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
async function open(id: string, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(DEMO);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(DEMO)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  railShut();
  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => {
  let out: StageOut = { ...host, leave: false, test: false };
  for (const act of acts) out = await stageClick(act, STAGE, out, io);
  return out;
};
const doc = (files: Record<string, string>, path: string): Record<string, unknown> => JSON.parse(files[path] ?? "{}") as Record<string, unknown>;
const stagePath = `stages/${STAGE}.json`;

test("M1-1i rail: shut by default with a 44 px edge tab; opening shows the four registry lenses Colours / Materials, Lighting / Night, Camera, Stage Rules; read-only still sees them", async () => {
  const { host, io } = await open("m11irail");
  const shut = stageScreen(STAGE, host);
  assert.ok(shut.includes('class="rail shut"') && shut.includes('data-act="s:rail:toggle"'));
  assert.equal(shut.includes("rail-btn"), false);
  const opened = stageScreen(STAGE, await run(["s:rail:toggle"], host, io));
  assert.deepEqual([...opened.matchAll(/data-rail="(rail:\w+)" aria-label="([^"]+)"/g)].map((m) => [m[1], m[2]]), [["rail:colours", "Colours / Materials"], ["rail:lighting", "Lighting / Night"], ["rail:camera", "Camera"], ["rail:rules", "Stage Rules"]]);
  const ro = await open("m11irailro", true);
  assert.ok(stageScreen(STAGE, await run(["s:rail:toggle"], ro.host, ro.io)).includes('data-rail="rail:lighting"'));
  railShut();
});

test("M1-1i lenses: Colours lists the Paint ground chips, Camera offers fit, zoom in and zoom out, Stage Rules hands on to r:open, and the rail tucks away while painting", async () => {
  const { host, io } = await open("m11ilens");
  const colours = stageScreen(STAGE, await run(["s:rail:toggle", "s:rail:lens:colours"], host, io));
  assert.ok(colours.includes('data-lens="rail:colours"') && colours.includes('data-act="s:rail:paint:floor"'));
  const painted = await run(["s:rail:paint:floor"], host, io);
  assert.ok(painted.files !== undefined);
  assert.equal(stageScreen(STAGE, painted).includes("rail-tab"), false);
  await run(["s:tool:paint"], painted, io);
  const camera = stageScreen(STAGE, await run(["s:rail:lens:camera"], painted, io));
  assert.ok(camera.includes('data-act="s:cam:in"') && camera.includes('data-act="s:cam:out"'));
  const rules = await run(["s:rail:rules"], host, io);
  assert.deepEqual(rules.then, ["r:open"]);
  railShut();
});

test("M1-1i lighting: stage Night, Evening and Morning are stored on the stage, Inherit deletes stage.lighting and never writes null, the stage class shows the resolved lighting, Undo puts the stage back, and read-only changes nothing", async () => {
  const { host, io } = await open("m11ilit");
  const night = await run(["s:lit:stage:night"], host, io);
  assert.equal(doc(night.files, stagePath)["lighting"], "night");
  assert.ok(stageScreen(STAGE, night).includes("lit-layer lit-night"));
  const evening = await run(["s:lit:stage:evening"], night, io);
  assert.equal(doc(evening.files, stagePath)["lighting"], "evening");
  const inherit = await run(["s:lit:stage:inherit"], evening, io);
  assert.equal(Object.hasOwn(doc(inherit.files, stagePath), "lighting"), false);
  assert.ok(stageScreen(STAGE, inherit).includes("lit-layer lit-day"));
  const undone = await run(["s:undo"], inherit, io);
  assert.equal(doc(undone.files, stagePath)["lighting"], "evening");
  const ro = await open("m11ilitro", true);
  assert.deepEqual((await run(["s:lit:stage:night", "s:lit:project:night"], ro.host, ro.io)).files, DEMO);
  railShut();
});

test("M1-1i project lighting and Project Settings: project.settings.lighting is saved, a stage that inherits follows it, the Game menu has Project Settings, and the settings page is one studioShell with Theme Device, Light, Dark and the Project / House Settings home", async () => {
  const { host, io } = await open("m11iproj");
  const proj = await run(["s:lit:project:night"], host, io);
  const manifest = doc(proj.files, "project.json"), project = manifest["project"] as { settings: Record<string, unknown> };
  assert.equal(project.settings["lighting"], "night");
  assert.ok(stageScreen(STAGE, proj).includes("lit-layer lit-night"));
  const lens = stageScreen(STAGE, await run(["s:rail:toggle", "s:rail:lens:lighting"], proj, io));
  assert.ok(lens.includes('data-lens="rail:lighting"') && lens.includes("Inherit (Night)") && lens.includes('data-slot="horizon"'));
  assert.ok(gameMenu({ name: "Demo", stages: 1, units: 1, effects: 0, budgets: "", build: "", dirty: false, readOnly: false, resume: false }).includes('data-act="m:settings"'));
  const page = settingsPage({ "project.json": manifest });
  assert.equal(page.split("sheet studio").length - 1, 1);
  assert.ok(page.startsWith('<div class="scrim studio-scrim" data-sheet="settings"><section class="sheet studio" data-studio="settings"'));
  assert.ok(page.includes("Back to Stage") && page.includes('data-act="m:theme:device"') && page.includes('data-act="m:theme:light"') && page.includes('data-act="m:theme:dark"') && page.includes("Project / House Settings") && page.includes('data-slot="effect-tier"'));
  assert.equal(page.includes("effectTier"), false);
  const html = readFileSync(join(root, "tools/maker/index.html"), "utf8");
  assert.equal(html.includes('data-theme="light"'), false);
  railShut();
});
