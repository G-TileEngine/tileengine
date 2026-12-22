import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { rulesAct, rulesShut } from "../../tools/maker/rules-panel.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { toolBar } from "../../tools/maker/tool-bar.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const OTHER = "stage_01JDAS00000000000000000077";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const NOW = "2026-12-05T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name);
  const next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
function twoStages(): Record<string, string> {
  const project = JSON.parse(DEMO["project.json"] ?? "{}");
  project.project.stages.push(OTHER);
  const stage = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}");
  return { ...DEMO, "project.json": JSON.stringify(project), [`stages/${OTHER}.json`]: JSON.stringify({ ...stage, id: OTHER, name: "Cellar" }) };
}
async function open(id: string, files: Record<string, string>, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  rulesShut();
  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const tools = (html: string): string[][] => [...html.matchAll(/class="tool" data-act="(?:s:(?:tool|dock)|m):(\w+)" aria-pressed="(\w+)"( disabled)?/g)].map((m) => [m[1] ?? "", m[2] ?? "", m[3] === undefined ? "" : "off"]);
const picks = (html: string): string[][] => [...html.matchAll(/class="pick" data-act="s:(?:paint|aim):([\w-]+)" aria-pressed="(\w+)"( disabled)?>(?:<span class="sw t-(\w+)"><\/span>)?([^<]+)/g)].map((m) => [m[5] ?? "", m[2] ?? "", m[4] ?? "", m[3] === undefined ? "" : "off"]);
const rows = (html: string): string[][] => [...html.matchAll(/class="list-row( danger)?" data-act="s:more:(\w+)">.*?<span class="grow">([^<]+)<\/span>(?:<span class="meta">([^<]+)<\/span>)?/g)].map((m) => [m[2] ?? "", m[3] ?? "", m[4] ?? "", m[1] === undefined ? "" : "danger"]);
const cellOf = (html: string, tile: string): string => html.match(new RegExp(`data-act="s:cell:(\\d+,\\d+)" data-tile="${tile}"`))?.[1] ?? "none";
const unitCell = (html: string): string => html.match(/data-act="s:cell:(\d+,\d+)"[^>]*aria-label="[^"]*, NPC"/)?.[1] ?? "none";
const step = async (act: string, host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => stageClick(act, STAGE, host, io);

test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; the M1-1h six-slot dock Paint, Walls, Objects, Units, Move, More sits at the bottom, none open; read-only disables Paint, Walls, Objects and Move; Rules moved into More and still opens its sheet", async () => {
  const { host, io } = await open("f4abar", DEMO);
  const html = stageScreen(STAGE, host);
  assert.ok(html.startsWith('<button type="button" class="stage-pill" data-act="m:switch">'));
  const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:undo", "s:map", "s:test", "m:menu"]);
  assert.deepEqual(tools(html), [["paint", "false", ""], ["walls", "false", ""], ["objects", "false", ""], ["units", "false", ""], ["move", "false", ""], ["more", "false", ""]]);
  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
  assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
  const rules = await step("s:tool:rules", host, io);
  assert.deepEqual(rules.then, ["r:open"]);
  await rulesAct("r:open", STAGE, host, { ...io, bytes: () => new Uint8Array(16) });
  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "false", "false", "false", "false"]);
  rulesShut();
});

test("F4a Paint: chips from the terrain list with the cell's t-tone swatch; nothing picked → a tile tap does nothing; a pick then taps paint, the last line reads Painting X · Tap more tiles, no dock chip and no Undo chip while open; tapping Paint again commits like Done", async () => {
  const { host, io } = await open("f4apaint", DEMO);
  let out: StageOut = await step("s:tool:paint", host, io);
  let html = stageScreen(STAGE, out);
  assert.deepEqual(picks(html), [["Floor", "false", "floor", ""], ["Water", "false", "water", ""], ["Wall block", "false", "wall", ""]]);
  assert.match(html, /<h2>Paint<\/h2>.*<p class="sub">Pick a ground, then tap tiles\.<\/p>/);
  const floor = cellOf(html, "floor");
  out = await step(`s:cell:${floor}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("Add here"), html.includes('class="cell t-floor on"'), out.dirty], [false, false, false]);
  out = await step("s:paint:water", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  html = stageScreen(STAGE, out);
  assert.equal(cellOf(html, "water"), floor);
  assert.deepEqual(picks(html).map((p) => p[1]), ["false", "true", "false"]);
  assert.match(html, /<p class="sub" role="status">Painting Water · Tap more tiles<\/p><\/div><nav/);
  assert.deepEqual([html.includes('class="dock"'), html.includes("undo-chip"), html.includes("Add here"), out.dirty], [false, false, false, true]);
  out = await step("s:tool:paint", out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('class="tool-sheet"'), html.includes('data-act="s:undo" aria-label="Undo">'), out.dirty, out.rev > host.rev], [false, true, false, true]);
  assert.match(out.files[MAP] ?? "", /water/);
  out = await step("s:undo", out, io);
  assert.equal(cellOf(stageScreen(STAGE, out), "floor"), floor);
});

test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line when there's no other stage; a picked type on a tile that can't take a link notes Can't link here; on a free tile Goes-to opens with no Add-here, and after saving Objects stays open with the pick cleared", async () => {
  const one = await open("f4aone", DEMO);
  let html = stageScreen(STAGE, await step("s:tool:objects", one.host, one.io));
  assert.deepEqual(picks(html), [["Stairs", "false", "", "off"], ["Door", "false", "", "off"], ["Gate", "false", "", "off"]]);
  assert.match(html, /<p class="sub">Add a second stage to link to\.<\/p>/);
  const { host, io } = await open("f4aobj", twoStages());
  let out = await step("s:tool:objects", host, io);
  out = await step("s:aim:door", out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual(picks(html).map((p) => `${p[1]}${p[3]}`), ["false", "true", "false"]);
  out = await step(`s:cell:${unitCell(html)}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('<p class="sub">Can&#39;t link here</p>'), html.includes("goes to")], [true, false]);
  out = await step(`s:cell:${cellOf(html, "floor")}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("<h2>Door goes to</h2>"), html.includes("Add here"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
  out = await step(`s:to:${OTHER}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('data-sheet="objects"'), html.includes("goes to"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
});

test("F4a More: Background art, View (Grid lines on/off), Start new in danger, Resize (cols×rows), Rename; read-only keeps the first two; each row closes More and hands on to today's sheet", async () => {
  const { host, io } = await open("f4amore", DEMO);
  let out = await step("s:tool:more", host, io);
  assert.deepEqual(rows(stageScreen(STAGE, out)), [["rules", "Rules", "", ""], ["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
  const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
  const then: (readonly string[] | undefined)[] = [];
  for (const name of ["rules", "art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
  assert.deepEqual(then, [["s:tool:rules"], ["b:open"], ["s:view"], ["s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
  assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
  out = await step("s:grid", out, io);
  out = await step("s:tool:more", out, io);
  assert.equal(rows(stageScreen(STAGE, out))[2]?.[2], "Grid lines off · Simple blocks off");
  const ro = await open("f4aro", DEMO, true);
  out = await step("s:tool:more", ro.host, ro.io);
  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["rules", "art", "view"]);
});

test("F4a switching: a tool switch or Rules commits open painting like Done; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here sheet", async () => {
  const { host, io } = await open("f4aswitch", DEMO);
  let out = await step("s:tool:paint", host, io);
  out = await step("s:paint:water", out, io);
  const floor = cellOf(stageScreen(STAGE, out), "floor");
  out = await step(`s:cell:${floor}`, out, io);
  out = await step("s:tool:more", out, io);
  assert.deepEqual([out.dirty, out.rev > host.rev, stageScreen(STAGE, out).includes('data-sheet="more"')], [false, true, true]);
  out = await step("s:tool:paint", out, io);
  out = await step("s:paint:floor", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  const rules = await step("s:tool:rules", out, io);
  assert.deepEqual([rules.then, rules.dirty, stageScreen(STAGE, rules).includes('class="tool-sheet"')], [["r:open"], false, false]);
  out = await step("s:tool:more", rules, io);
  out = await step(`s:cell:${floor}`, out, io);
  assert.equal(stageScreen(STAGE, out).includes("Add here"), false);
  out = await step("s:tool:more", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
});
