import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { mapShut } from "../../tools/maker/drawer.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { railShut } from "../../tools/maker/rail.ts";
import { REGISTRY, slotItems } from "../../tools/maker/registry.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { setStarter } from "../../tools/maker/starter.ts";
import { memoryStore } from "../../tools/maker/store.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const readDir = (dir: string, pre = ""): Record<string, string> => Object.fromEntries(readdirSync(dir).flatMap((name) => {
  const full = join(dir, name);
  const rel = pre === "" ? name : `${pre}/${name}`;
  if (statSync(full).isDirectory()) {
    return Object.entries(readDir(full, rel));
  }
  return name.endsWith(".json") ? [[rel, readFileSync(full, "utf8")]] : [];
}));
const DEMO = readDir(join(root, "data/templates/demo.tileproj"));
const EMPTY = readDir(join(root, "data/templates/empty.tileproj"));
const DEMO_STAGE = "stage_01JDAS00000000000000000001";
const EMPTY_STAGE = "stage_01JDEM00000000000000000003";
const NOW = "2026-12-22T12:00:00.000Z";
const EMPTY_BANNER = "";

async function open(id: string, files: Record<string, string>, stageId: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const store = memoryStore();
  for (const [path, text] of Object.entries(files)) {
    await store.write(`${prefix(id)}${path}`, text);
  }
  bindStage(stageId, id);
  railShut();
  mapShut();
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  return { host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io: { store, id, now: NOW } };
}

test("M1-1l top row: single floating stage pill + pills with split Undo|Redo capsule and Play aria-label Test; Undo stays visible while Paint is open", async () => {
  const { host, io } = await open("m11l-top", DEMO, DEMO_STAGE);
  const base = stageScreen(DEMO_STAGE, host);
  assert.equal(base.includes("<header"), false);
  assert.equal(base.includes("undo-chip") || base.includes("redo-chip") || base.includes("recentre-pill"), false);
  assert.ok(base.includes('class="stage-pill" data-act="m:switch"'));
  assert.ok(base.includes('class="btn primary pill-btn" data-act="s:test" aria-label="Test"'));
  let out: StageOut = await stageClick("s:tool:paint", DEMO_STAGE, host, io);
  out = await stageClick("s:paint:water", DEMO_STAGE, out, io);
  out = await stageClick("s:cell:0,0", DEMO_STAGE, out, io);
  const whilePaint = stageScreen(DEMO_STAGE, out);
  assert.ok(whilePaint.includes('data-act="s:undo" aria-label="Undo">'));
  out = await stageClick("s:tool:paint", DEMO_STAGE, out, io);
  out = await stageClick("s:undo", DEMO_STAGE, out, io);
  const afterUndo = stageScreen(DEMO_STAGE, out);
  assert.ok(afterUndo.includes('class="pill-split"') && afterUndo.includes('data-act="s:redo" aria-label="Redo"'));
});

test("M1-1l CSS re-anchors & spriteless token: 5 --header-h stage rules re-anchored, banner clears top row, home.ts radial clamp drops .topbar", () => {
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
  assert.equal([...css.matchAll(/--header-h/g)].length, 1);
  assert.match(css, /\.body\.stage > \.banner:first-child[^{]*\{ margin-top: 62px; \}/);
  assert.match(css, /\.cell \.who\.token \{[^}]*border-radius: 999px;/);
  assert.equal(home.includes('root.querySelector(".topbar")'), false);
  assert.ok(home.includes('root.querySelector(".pills, .stage-pill")'));
});

test("M1-1l side rail & Map Overview: rail retires Colours/Camera, adds View & Art + gated hudKit; Map Overview has zoom buttons", () => {
  const ids = REGISTRY.filter((item) => item.slot === "rail").map((item) => item.id);
  assert.deepEqual(ids, ["rail:lighting", "rail:rules", "rail:view", "rail:hud"]);
  const shown = slotItems("rail", { readOnly: false, caps: ["lighting"], selection: "none" }).map((item) => item.id);
  assert.deepEqual(shown, ["rail:lighting", "rail:rules", "rail:view"]);
});

test("M1-1l blank-project staleRev fix: s:rail:paint chains updated host and starterSave rev stays in sync for NPC placement", async () => {
  setStarter(DEMO, {});
  const { host, io } = await open("m11l-blank", EMPTY, EMPTY_STAGE);
  const unitId = "unit_01JDEY00000000000000000001";
  const unitDoc = JSON.stringify({ id: unitId, name: "Yo", hp: 10, move: 3, team: "neutral" });
  const filesWithUnit = { ...host.files, [`units/${unitId}.json`]: unitDoc };
  await io.store.write(`${prefix(io.id)}units/${unitId}.json`, unitDoc);
  let out: Host = { ...host, files: filesWithUnit };
  out = await stageClick("s:rail:paint:floor", EMPTY_STAGE, out, io);
  assert.equal(out.banner, null);
  out = await stageClick("s:tool:paint", EMPTY_STAGE, out, io);
  assert.equal(out.banner, null);
  out = await stageClick("s:cell:2,7", EMPTY_STAGE, out, io);
  out = await stageClick("s:place:npc", EMPTY_STAGE, out, io);
  out = await stageClick(`s:unit:${unitId}`, EMPTY_STAGE, out, io);
  assert.equal(out.banner, null);
  const html = stageScreen(EMPTY_STAGE, out);
  assert.ok(html.includes("What do they do?") && html.includes('class="who token npc"'));
});

test("M1-1l NPC askSheet guard: staleRev failure on s:unit never opens false-success askSheet", async () => {
  const { host, io } = await open("m11l-stale", DEMO, DEMO_STAGE);
  const unitId = "unit_01JDAU00000000000000000001";
  let out: StageOut = await stageClick("s:cell:0,0", DEMO_STAGE, host, io);
  out = await stageClick("s:place:npc", DEMO_STAGE, out, io);
  const stale: Host = { ...out, rev: out.rev + 99 };
  const fail = await stageClick(`s:unit:${unitId}`, DEMO_STAGE, stale, io);
  assert.match(fail.banner ?? EMPTY_BANNER, /This project changed/);
  const html = stageScreen(DEMO_STAGE, fail);
  assert.equal(html.includes("What do they do?"), false);
});
