import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { PACK_FOOTPRINT } from "../../tools/maker/pack-footprints.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json", NOW = "2026-12-17T00:00:00.000Z";
const OAK = "asset_07aac8f778572536", HOUSE = "asset_4e35d3f410735c07";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).filter((name) => !name.endsWith(".png")).map((name) => {
  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
type Io = { store: ReturnType<typeof memoryStore>; id: string; now: string; bytes: () => Uint8Array };
async function open(id: string): Promise<{ host: Host; io: Io }> {
  const files = readDir(join(root, "data/templates/demo.tileproj")), parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16) };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  return { host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
}
const cls = (html: string, at: string): string => html.match(new RegExp(`<button [^>]*data-act="s:cell:${at}"[^>]*>`))?.[0] ?? "none";
const objects = (host: Host): Record<string, unknown>[] => (JSON.parse(host.files[MAP] ?? "{}") as { objects: Record<string, unknown>[] }).objects;
async function run(acts: readonly string[], host: Host, io: Io): Promise<Host> {
  let now = host;
  for (const act of acts) now = await stageClick(act, STAGE, now, io);
  return now;
}
test("F4b2b picker: the Objects sheet lists the project's object art (sprites with no clips that no unit wears) above F4a's link chips", async () => {
  const { host, io } = await open("f4b2pick");
  const html = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
  assert.deepEqual([...html.matchAll(/data-act="s:art:([\w-]+)"/g)].map((m) => m[1]), [OAK, HOUSE, "asset_fdf4ea322976111f"]);
  assert.ok(html.indexOf("s:art:") < html.indexOf("s:aim:stairs"), "art first, then the link chips");
});
test("F4b2b place: the ghost covers the footprint, red with Can't stand here off the map, green with Place here when it fits; Place writes one row with the manifest's default footprint and Undo takes it back", async () => {
  const { host, io } = await open("f4b2put");
  let now = await run(["s:tool:objects", `s:art:${HOUSE}`, "s:cell:5,1"], host, io), html = stageScreen(STAGE, now);
  assert.deepEqual([cls(html, "5,1").includes('data-ghost="bad"'), html.includes("t stand here"), html.includes("s:put")], [true, true, false]);
  now = await run(["s:cell:1,1"], now, io);
  html = stageScreen(STAGE, now);
  assert.deepEqual([cls(html, "1,1").includes('data-ghost="ok"'), cls(html, "2,1").includes('data-ghost="ok"'), cls(html, "3,1").includes("data-ghost")], [true, true, false]);
  now = await run(["s:cell:1,1", "s:cell:1,1"], now, io);
  assert.deepEqual([objects(now).length, cls(stageScreen(STAGE, now), "1,1").includes('data-ghost="ok"')], [4, true]);
  now = await run(["s:ghost-cancel"], now, io);
  assert.deepEqual([stageScreen(STAGE, now).includes("data-ghost"), stageScreen(STAGE, now).includes("s:put")], [false, false]);
  now = await run(["s:cell:1,1", "s:put"], now, io);
  assert.equal(stageScreen(STAGE, now).includes("data-ghost"), false);
  assert.deepEqual(objects(now).slice(4).map((o) => [typeof o["id"] === "string" && o["id"].startsWith("obj_"), o["assetId"], o["at"], o["footprint"], o["blocks"]]), [[true, HOUSE, { c: 1, r: 1 }, { w: 2, h: 1 }, false]]);
  assert.ok(cls(stageScreen(STAGE, now), "2,1").includes("data-obj"));
  now = await run(["s:tool:objects", "s:undo"], now, io);
  assert.equal(objects(now).length, 4);
});
test("F4b2b sheet: nudge in art px clamped to half a tile, Blocks the way, Move with the same fit check, Delete; a blocking toggle over another blocker is refused", async () => {
  const { host, io } = await open("f4b2sheet");
  let now = await run(["s:tool:objects", `s:art:${HOUSE}`, "s:cell:1,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:2,1"], host, io);
  assert.ok(stageScreen(STAGE, now).includes("s:nudge:r"));
  now = await run([...Array.from({ length: 17 }, () => "s:nudge:r"), "s:nudge:u", "s:obj-blocks"], now, io);
  assert.deepEqual([objects(now)[4]?.["nudge"], objects(now)[4]?.["blocks"]], [{ x: 16, y: -1 }, true]);
  now = await run(["s:obj-move", "s:cell:4,6"], now, io);
  assert.deepEqual([stageScreen(STAGE, now).includes("t stand here"), objects(now)[4]?.["at"]], [true, { c: 1, r: 1 }]);
  now = await run(["s:cell:4,1"], now, io);
  assert.deepEqual(objects(now)[4]?.["at"], { c: 4, r: 1 });
  now = await run(["s:tool:objects", "s:tool:objects", `s:art:${OAK}`, "s:cell:4,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:4,1", "s:obj-blocks"], now, io);
  assert.deepEqual([objects(now).length, objects(now)[5]?.["blocks"], stageScreen(STAGE, now).includes("t stand here")], [6, false, true]);
  now = await run(["s:obj-delete"], now, io);
  assert.deepEqual(objects(now).map((o) => o["assetId"]).slice(4), [HOUSE]);
});
test("F4b2b carries: More's size shows nothing for a map with no size, and Resize refuses a stage with no mapRef; the picker footprints equal the art-bake manifest's column", async () => {
  const { host, io } = await open("f4b2more");
  const map = JSON.parse(host.files[MAP] ?? "{}") as Record<string, unknown>, stage = `stages/${STAGE}.json`;
  delete map["cols"];
  assert.ok(!stageScreen(STAGE, await run(["s:tool:more"], { ...host, files: { ...host.files, [MAP]: JSON.stringify(map) } }, io)).includes("undefined"));
  const bare = { ...(JSON.parse(host.files[stage] ?? "{}") as Record<string, unknown>), mapRef: 7 };
  assert.equal((await run(["s:tool:more", "s:more:resize"], { ...host, files: { ...host.files, [stage]: JSON.stringify(bare) } }, io)).banner, "Can't open this map");
  const manifest = JSON.parse(readFileSync(join(root, "tools/art-bake/pack-manifest.json"), "utf8")) as { assets: { pngSha256: string; footprint?: number[] }[] };
  assert.deepEqual(Object.fromEntries(manifest.assets.filter((a) => a.footprint !== undefined).map((a) => [`asset_${a.pngSha256.slice(0, 16)}`, a.footprint])), PACK_FOOTPRINT);
});
