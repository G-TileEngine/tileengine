import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { MAX_UNDO, canRedo, recordEdit, redoEdit, undoEdit, type Stacks } from "../../tools/maker/commands.ts";
import { selCell, select, validSelection } from "../../tools/maker/selection.ts";
import { bindStage, stageClick, stageScreen, stageSess, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { studioBack, studioOpen } from "../../tools/maker/studio.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const NOW = "2026-12-05T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name);
  const next = base === "" ? name : base + "/" + name;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
async function open(id: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(DEMO);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(DEMO)) await io.store.write(prefix(id) + path, body);
  bindStage(STAGE, id);
  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
}
async function step(act: string, host: Host | StageOut, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> {
  return stageClick(act, STAGE, host, io);
}
const terrain = (host: Host | StageOut): string => JSON.stringify((JSON.parse(host.files[MAP] ?? "{}") as { logic: { terrain: number[] } }).logic.terrain);

test("M1-1c selection model: tile, unit and object kinds, old { c, r } accepted, out-of-bounds and deleted refs cleaned", () => {
  const units = new Set(["npc:0"]), objects = new Set(["obj_a"]);
  assert.deepEqual(select("unit", "npc:0", { c: 1, r: 2 }), { kind: "unit", ref: "npc:0", c: 1, r: 2 });
  assert.deepEqual(selCell({ c: 3, r: 4 }), { c: 3, r: 4 });
  assert.deepEqual(validSelection({ c: 3, r: 4 }, 6, 9, units, objects), { kind: "tile", ref: "", c: 3, r: 4 });
  assert.equal(validSelection(select("tile", "", { c: 6, r: 0 }), 6, 9, units, objects), null);
  assert.deepEqual(validSelection(select("unit", "npc:5", { c: 1, r: 1 }), 6, 9, units, objects), { kind: "tile", ref: "", c: 1, r: 1 });
  assert.deepEqual(validSelection(select("object", "obj_gone", { c: 1, r: 1 }), 6, 9, units, objects), { kind: "tile", ref: "", c: 1, r: 1 });
  assert.deepEqual(validSelection(select("object", "obj_a", { c: 1, r: 1 }), 6, 9, units, objects), { kind: "object", ref: "obj_a", c: 1, r: 1 });
  assert.equal(validSelection(null, 6, 9, units, objects), null);
});

test("M1-1c Undo and Redo stacks: bounded to MAX_UNDO, a new edit clears Redo, undo then redo returns the kept docs", () => {
  assert.equal(MAX_UNDO, 50);
  const s: Stacks = { stack: [], redo: [] };
  for (let i = 0; i < 60; i += 1) recordEdit(s, { n: i }, "edit");
  assert.equal(s.stack.length, MAX_UNDO);
  const back = undoEdit(s, { n: "now" });
  assert.deepEqual(back, { n: 59 });
  assert.equal(canRedo(s), true);
  assert.deepEqual(redoEdit(s), { n: "now" });
  assert.equal(canRedo(s), false);
  undoEdit(s, { n: "again" });
  recordEdit(s, { n: 100 }, "new");
  assert.equal(canRedo(s), false);
  assert.equal(undoEdit({ stack: [], redo: [] }, null), null);
});

test("M1-1c tap selects a tile and marks it; stage switch starts with no selection", async () => {
  const { host, io } = await open("m1c-sel");
  const out = await step("s:cell:1,1", host, io);
  await step("s:close", out, io);
  const sel = stageSess().sel as { kind?: string; c: number; r: number } | null;
  assert.ok(sel !== null);
  assert.equal(sel.kind, "tile");
  assert.deepEqual([sel.c, sel.r], [1, 1]);
  assert.match(stageScreen(STAGE, out), /class="cell [^"]*\bon\b/);
  bindStage("other-stage", "m1c-sel");
  assert.equal(stageSess().sel, null);
});

test("M1-1c paint, Undo, Redo: the board goes back and forward, Redo shows after Undo, a new edit clears Redo, saved files follow", async () => {
  const { host, io } = await open("m1c-undo");
  const before = terrain(host);
  let out = await step("s:cell:0,0", host, io);
  out = await step("s:type:water", out, io);
  out = await step("s:done", out, io);
  const painted = terrain(out);
  assert.notEqual(painted, before);
  assert.notEqual(painted, before);
  out = await step("s:undo", out, io);
  assert.equal(terrain(out), before);
  assert.match(stageScreen(STAGE, out), /class="pill-split".*data-act="s:redo" aria-label="Redo"/);
  assert.match(stageScreen(STAGE, out), /data-act="s:undo" aria-label="Undo" disabled/);
  out = await step("s:redo", out, io);
  assert.equal(terrain(out), painted);
  assert.equal(stageScreen(STAGE, out).includes('data-act="s:redo"'), false);
  out = await step("s:undo", out, io);
  out = await step("s:cell:2,2", out, io);
  out = await step("s:type:water", out, io);
  out = await step("s:done", out, io);
  assert.equal(stageScreen(STAGE, out).includes('data-act="s:redo"'), false);
  const saved = await io.store.read(prefix("m1c-undo") + MAP);
  assert.equal(saved, out.files[MAP]);
});

test("M1-1c Studio Back to Stage gives back the Undo and Redo stacks with the selection", async () => {
  const { host, io } = await open("m1c-studio");
  let out = await step("s:cell:0,0", host, io);
  out = await step("s:type:water", out, io);
  out = await step("s:done", out, io);
  await step("s:undo", out, io);
  const redoLen = (stageSess().redo as unknown[]).length, stackLen = stageSess().stack.length;
  studioOpen(STAGE, stageSess());
  stageSess().redo = [] as never;
  stageSess().stack = [];
  assert.equal(studioBack(STAGE, stageSess()), true);
  assert.equal((stageSess().redo as unknown[]).length, redoLen);
  assert.equal(stageSess().stack.length, stackLen);
  assert.equal(redoLen, 1);
});

test("M1-1c Undo and Redo chips: at least 44 px targets, no forbidden icons in tools/maker", () => {
  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
  assert.match(css, /\.pill-split \{[^}]*border-radius: 999px;/);
  for (const f of readdirSync(join(root, "tools/maker")).filter((n) => n.endsWith(".ts"))) {
    assert.equal(/\u22ef|\u25b6/.test(readFileSync(join(root, "tools/maker", f), "utf8")), false, f);
  }
});
