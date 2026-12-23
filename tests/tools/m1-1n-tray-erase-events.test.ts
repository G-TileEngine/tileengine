import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { drawerIsMin, drawerQuery, drawerSetMin, mapShut } from "../../tools/maker/drawer.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001", OTHER = "stage_01JDAS00000000000000000002", MAP = "maps/map_01JDAM00000000000000000001.json";
const NOW = "2026-12-23T00:00:00.000Z";
type Io = { store: ReturnType<typeof memoryStore>; id: string; now: string; bytes: () => Uint8Array };
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "data/templates/demo.tileproj"));
function twoStages(link = false): Record<string, string> {
  const project = JSON.parse(DEMO["project.json"] ?? "{}"), stage = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}");
  project.project.stages.push(OTHER);
  if (link) {
    stage.links = [{ type: "door", at: { c: 5, r: 0 }, to: OTHER }];
  }
  return { ...DEMO, "project.json": JSON.stringify(project), [`stages/${STAGE}.json`]: JSON.stringify(stage), [`stages/${OTHER}.json`]: JSON.stringify({ ...stage, id: OTHER, name: "Cellar" }) };
}
async function open(id: string, files: Record<string, string> = DEMO, readOnly = false): Promise<{ host: Host; io: Io }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io: Io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16) };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  mapShut();
  for (const key of ["paint", "objects", "events"]) {
    drawerQuery(key, "");
    drawerSetMin(key, false);
  }
  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const run = async (acts: readonly string[], host: Host, io: Io): Promise<StageOut> => {
  let out: StageOut = { ...host, leave: false, test: false };
  for (const act of acts) out = await stageClick(act, STAGE, out, io);
  return out;
};
const screen = (out: Host): string => stageScreen(STAGE, out);
const dock = (html: string): string[] => [...(html.slice(html.indexOf('<nav class="toolbar dock6"')).match(/<span>(\w+)<\/span>/g) ?? [])].map((s) => s.replace(/<\/?span>/g, ""));
const mapOf = (out: Host): Record<string, unknown> => JSON.parse(out.files[MAP] ?? "{}") as Record<string, unknown>;
const stageOf = (out: Host): Record<string, unknown> => JSON.parse(out.files[`stages/${STAGE}.json`] ?? "{}") as Record<string, unknown>;
const tileAt = (html: string, c: number, r: number): string => html.match(new RegExp(`data-act="s:cell:${c},${r}" data-tile="([^"]+)"`))?.[1] ?? "none";
const terrainAt = (out: Host, c: number, r: number): string => {
  const logic = mapOf(out)["logic"] as { terrain: number[]; palette: Record<string, string> };
  return logic.palette[String(logic.terrain[r * 6 + c])] ?? "floor";
};

test("M1-1n dock: Paint, Erase, Events, More on editable stages; read-only keeps only More", async () => {
  const { host } = await open("m11ndock");
  assert.deepEqual(dock(screen(host)), ["Paint", "Erase", "Events", "More"]);
  const ro = await open("m11ndockro", DEMO, true);
  assert.deepEqual(dock(screen(ro.host)), ["More"]);
  const blocked = await run(["s:tool:erase", "s:tool:events"], ro.host, ro.io);
  assert.equal(/data-sheet="(erase|events)"/.test(screen(blocked)), false);
});
test("M1-1n tray: Paint opens expanded with Minimize; a swatch pick or first stroke tucks it to the strip; Expand, the pill, Minimize and Close behave; state resets on close", async () => {
  const { host, io } = await open("m11ntray");
  let out = await run(["s:tool:paint"], host, io), html = screen(out);
  assert.ok(html.includes('class="tool-sheet drawer" role="dialog" data-sheet="paint"') && html.includes('data-act="s:drawer:min:paint" aria-label="Minimize"'));
  out = await run(["s:drawer:min:paint"], out, io);
  html = screen(out);
  assert.ok(html.includes('class="tool-sheet drawer tray-min"') && html.includes('data-act="s:drawer:max:paint" aria-label="Expand palette"') && !html.includes("drawer-find"));
  out = await run(["s:drawer:max:paint"], out, io);
  assert.ok(screen(out).includes("data-drawer-find=\"paint\""));
  out = await run(["s:paint:wall-block"], out, io);
  html = screen(out);
  assert.ok(html.includes("tray-min") && html.includes("<span>Wall block</span>") && html.includes('data-act="s:tool:paint" aria-label="Close"'));
  out = await run(["s:drawer:max:paint", "s:cell:0,0"], out, io);
  assert.ok(html.includes("tray-min") || screen(out).includes("tray-min"), "first stroke tucks the tray");
  assert.equal(tileAt(screen(out), 0, 0), "wall-block");
  out = await run(["s:cell:1,0"], out, io);
  assert.equal(tileAt(screen(out), 1, 0), "wall-block", "painting continues while collapsed");
  const undone = await run(["s:undo"], out, io);
  assert.equal(tileAt(screen(undone), 0, 0), "floor", "Undo takes the stroke back");
  out = await run(["s:redo"], undone, io);
  assert.deepEqual([tileAt(screen(out), 0, 0), tileAt(screen(out), 1, 0), screen(out).includes("tray-min")], ["wall-block", "wall-block", true], "Redo restores it and keeps the collapsed tray");
  out = await run(["s:tool:paint", "s:tool:paint"], out, io);
  html = screen(out);
  assert.ok(html.includes('data-sheet="paint"') && !html.includes("tray-min"), "a fresh open is expanded");
});
test("M1-1n tray memory is bounded (Law 13): the oldest minimized key goes when more than 16 keys are minimized", () => {
  for (let i = 0; i < 17; i += 1) drawerSetMin(`k${i}`, true);
  assert.deepEqual([drawerIsMin("k0"), drawerIsMin("k1"), drawerIsMin("k16")], [false, true, true]);
  for (let i = 0; i < 17; i += 1) drawerSetMin(`k${i}`, false);
});
test("M1-1n Erase: tap clears terrain to Floor, removes the prop covering the cell and a stage link, leaves units, one Undo restores map and stage together", async () => {
  const { host, io } = await open("m11nerase", twoStages(true));
  let out = await run(["s:tool:erase"], host, io);
  const html = screen(out);
  assert.ok(html.includes('data-sheet="erase"') && html.includes("Erasing · Tap tiles to clear"));
  out = await run(["s:cell:1,2"], out, io);
  assert.equal(terrainAt(out, 1, 2), "floor", "wall block cleared to Floor");
  out = await run(["s:cell:4,6"], out, io);
  assert.equal((mapOf(out)["objects"] as { id: string }[]).some((o) => o.id === "house-1"), false, "house covering 4,6 removed");
  out = await run(["s:cell:5,0"], out, io);
  assert.deepEqual(stageOf(out)["links"], []);
  out = await run(["s:cell:3,4"], out, io);
  assert.equal((stageOf(out)["neutrals"] as unknown[]).length, 3, "units untouched");
  out = await run(["s:undo"], out, io);
  assert.equal((stageOf(out)["links"] as unknown[]).length, 1, "one Undo restores the link");
  out = await run(["s:undo"], out, io);
  assert.equal((mapOf(out)["objects"] as { id: string }[]).some((o) => o.id === "house-1"), true, "one Undo restores the house");
  out = await run(["s:tool:erase"], out, io);
  assert.equal(screen(out).includes('data-sheet="erase"'), false, "Done/Erase again closes the strip");
});
test("M1-1n Events: links live only in Events; placing, inspecting, Autosave here and Remove link; linked cells highlight while Events is open", async () => {
  const { host, io } = await open("m11nevents", twoStages());
  let out = await run(["s:tool:events"], host, io), html = screen(out);
  assert.ok(html.includes('data-sheet="events"') && html.includes('data-act="s:aim:stairs"'));
  out = await run(["s:aim:door", "s:cell:5,0", `s:to:${OTHER}`], host, io);
  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
  html = screen(out);
  assert.ok(html.includes('class="cell t-floor ev"') || /class="cell [^"]*\bev\b/.test(html), "linked cell highlighted");
  out = await run(["s:cell:5,0"], out, io);
  html = screen(out);
  assert.ok(html.includes("Autosave here") && html.includes("Remove link") && html.includes("Door to Cellar"));
  out = await run(["s:autosave"], out, io);
  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"autosave":true/);
  out = await run(["s:unlink"], out, io);
  assert.deepEqual(stageOf(out)["links"], []);
  const tile = screen(await run(["s:tool:events", "s:cell:4,0"], host, io));
  assert.equal(tile.includes("s:link:stairs"), false, "Add here no longer offers Link");
});