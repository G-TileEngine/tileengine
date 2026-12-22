import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { clampRing, radialPages, RADIAL_ACTIONS } from "../../tools/maker/radial.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json";
const NOW = "2026-12-22T00:00:00.000Z";
type Obj = Record<string, unknown>;
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => (statSync(join(at, name)).isDirectory() ? readDir(join(at, name), base === "" ? name : `${base}/${name}`) : { [base === "" ? name : `${base}/${name}`]: readFileSync(join(at, name), "utf8") })));
const DEMO: Record<string, string> = readDir(join(root, "data/templates/demo.tileproj"));
/** The demo with house-1 on the knight's 4-facing sheet, so Turn / Facing applies (as in M1-1g). */
const facedMap = JSON.parse(DEMO[MAP] ?? "{}") as Obj;
facedMap["objects"] = (facedMap["objects"] as Obj[]).map((o) => (o["id"] === "house-1" ? { ...o, assetId: "asset_341db3a88e232227" } : o));
const FACED: Record<string, string> = { ...DEMO, [MAP]: JSON.stringify(facedMap) };
async function open(id: string, files: Record<string, string> = DEMO, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => {
  let out: StageOut = { ...host, leave: false, test: false };
  for (const act of acts) out = await stageClick(act, STAGE, out, io);
  return out;
};
const wedges = (html: string): string[] => [...html.matchAll(/class="wedge[^"]*" data-act="s:rad:([^"]+)"[^>]*>([^<]*)</g)].map((m) => m[2] ?? "");
const wheel = (html: string): string | null => /data-radial="(\w+)"/.exec(html)?.[1] ?? null;
const objsOf = (files: unknown): Obj[] => {
  const p = parseProject(files as Record<string, string>);
  return p.ok ? ((p.files[MAP] as Obj)["objects"] as Obj[]) : [];
};
const facingOf = (files: unknown, id: string): unknown => objsOf(files).find((o) => o["id"] === id)?.["facing"];
const atOf = (files: unknown, id: string): unknown => objsOf(files).find((o) => o["id"] === id)?.["at"];
test("M1-1k radialPages: at most 6 wedges a ring and 2 rings, More then Back when paging, and a pinned first action stays on page 1", () => {
  const six = radialPages(RADIAL_ACTIONS.unit, "what");
  assert.equal(six.length, 1);
  assert.deepEqual(six[0]?.map((w) => w.label), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
  const many = Array.from({ length: 14 }, (_, n) => ({ id: "a" + String(n), label: "A" + String(n) }));
  const pages = radialPages([...many, { id: "what", label: "What do they do?" }], "what");
  assert.equal(pages.length, 2);
  assert.equal(pages.every((p) => p.length <= 6), true);
  assert.equal(pages[0]?.[0]?.id, "what");
  assert.deepEqual(pages[0]?.at(-1), { id: "page:next", label: "More", page: true });
  assert.deepEqual(pages[1]?.[0], { id: "page:back", label: "Back", page: true });
  assert.equal(pages.flat().filter((w) => !w.page).length, 10);
});
test("M1-1k clampRing: the ring stays inside 390x844 and 360x800 with safe padding on every side", () => {
  const pad = { top: 60, right: 4, bottom: 84, left: 4 }, radius = 92;
  for (const [vw, vh] of [[390, 844], [360, 800]] as const) {
    for (const [x, y] of [[0, 0], [vw, vh], [2, vh - 2], [vw - 2, 2], [200, 400]] as const) {
      const c = clampRing(x, y, radius, vw, vh, pad);
      assert.equal(c.x - radius >= pad.left && c.x + radius <= vw - pad.right, true, String(vw) + " x");
      assert.equal(c.y - radius >= pad.top && c.y + radius <= vh - pad.bottom, true, String(vh) + " y");
    }
    assert.deepEqual(clampRing(200, 400, radius, vw, vh, pad), { x: 200, y: 400 });
  }
});
test("M1-1k tap-selected unit, object and tile open their contextual wheel; Details and Add open the existing sheets; tap outside closes", async () => {
  const { host, io } = await open("m11k_a");
  let out = await run(["s:rad:open:3,4"], host, io), html = stageScreen(STAGE, out);
  assert.equal(wheel(html), "unit");
  assert.deepEqual(wedges(html), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
  assert.equal(html.includes('class="radial-layer"'), true);
  assert.equal(html.includes("<h2>"), false);
  out = await run(["s:rad:details"], out, io);
  assert.equal(stageScreen(STAGE, out).includes("What do they do?</button>"), true);
  out = await run(["s:close", "s:rad:open:0,8"], out, io);
  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
  out = await run(["s:rad:edit"], out, io);
  assert.equal(typeof out.unitId, "string");
  out = await run(["s:rad:open:4,2"], host, io);
  assert.equal(wheel(stageScreen(STAGE, out)), "object");
  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Move", "Blocks", "Details", "Remove", "Close"]);
  out = await run(["s:rad:details"], out, io);
  html = stageScreen(STAGE, out);
  assert.equal(html.includes('data-act="s:obj-move"') && html.includes('data-act="s:nudge:l"'), true);
  out = await run(["s:obj-done", "s:tool:objects", "s:rad:open:2,7"], host, io);
  assert.equal(wheel(stageScreen(STAGE, out)), "tile");
  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Add", "Paint", "Object", "Unit", "Close"]);
  out = await run(["s:rad:add"], out, io);
  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
  out = await run(["s:close", "s:rad:open:2,7", "s:rad:paint"], out, io);
  assert.equal(stageScreen(STAGE, out).includes('data-sheet="paint"'), true);
  out = await run(["s:tool:paint", "s:rad:open:2,7", "s:rad:close"], out, io);
  assert.equal(wheel(stageScreen(STAGE, out)), null);
  out = await run(["s:cell:2,7"], out, io);
  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
  const ro = await open("m11k_ro", DEMO, true);
  assert.equal(wheel(stageScreen(STAGE, await run(["s:rad:open:2,7"], ro.host, ro.io))), null);
  const busy = await open("m11k_busy");
  assert.equal(wheel(stageScreen(STAGE, await run(["s:tool:paint", "s:rad:open:2,7"], busy.host, busy.io))), null);
});
test("M1-1k object Turn / Facing cycles the stored facing as one undoable edit, and Remove can be undone", async () => {
  const { host, io } = await open("m11k_turn", FACED);
  let out = await run(["s:rad:open:3,6"], host, io);
  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Turn / Facing", "Move", "Blocks", "Details", "Remove", "Close"]);
  const seen: unknown[] = [];
  for (let n = 0; n < 4; n += 1) {
    out = await run(["s:rad:turn"], out, io);
    seen.push(facingOf(out.files, "house-1"));
  }
  assert.deepEqual(seen, ["W", "N", "E", "S"]);
  assert.equal(wheel(stageScreen(STAGE, out)), "object");
  out = await run(["s:undo"], out, io);
  assert.equal(facingOf(out.files, "house-1"), "E");
  out = await run(["s:undo", "s:undo", "s:undo"], out, io);
  assert.equal(facingOf(out.files, "house-1"), undefined);
  out = await run(["s:rad:open:4,2", "s:rad:remove"], host, io);
  const count = (files: unknown): number => objsOf(files).length;
  assert.equal(count(out.files), 3);
  out = await run(["s:undo"], out, io);
  assert.equal(count(out.files), 4);
});
test("M1-1k object wheel Move: the next tile tap moves the object there, clears the moving chip, opens no sheet, and Undo moves it back", async () => {
  const { host, io } = await open("m11k_move");
  let out = await run(["s:rad:open:4,2", "s:rad:move"], host, io), html = stageScreen(STAGE, out);
  assert.equal(html.includes("Moving object"), true);
  out = await run(["s:cell:2,7"], out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual(atOf(out.files, "oak-1"), { c: 2, r: 7 });
  assert.equal(html.includes("Moving object"), false);
  assert.equal(html.includes("<h2>Add here</h2>"), false);
  assert.equal(wheel(html), null);
  out = await run(["s:undo"], out, io);
  assert.deepEqual(atOf(out.files, "oak-1"), { c: 4, r: 2 });
});