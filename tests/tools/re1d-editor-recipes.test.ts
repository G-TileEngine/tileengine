import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { encodePngDataUrl } from "../../src/editor/stage/recipe-art.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { recipeObjectPicture } from "../../tools/maker/recipe-pictures.ts";
import { bindStage, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json", NOW = "2026-12-18T00:00:00.000Z";
const MOSS_RECIPE = JSON.stringify({
  kind: "art-recipe", formatVersion: 1, id: "moss-crate", version: 1, name: "Moss Crate", size: { w: 19, h: 27 },
  params: { moss: { type: "int", default: 2, min: 0, max: 3 } },
  ops: [{ op: "base", id: "crate" }, { op: "put", points: [[3, 2], [5, 1]], mat: "leaf", step: 7 }],
});
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).filter((n) => !n.endsWith(".png")).map((n) => {
  const p = join(at, n), next = base === "" ? n : `${base}/${n}`;
  return statSync(p).isDirectory() ? readDir(p, next) : { [next]: readFileSync(p, "utf8") };
}));
type Io = { store: ReturnType<typeof memoryStore>; id: string; now: string; bytes: () => Uint8Array };
async function open(id: string, mapTile?: number): Promise<{ host: Host; io: Io }> {
  const files: Record<string, string> = { ...readDir(join(root, "data/templates/demo.tileproj")), "recipes/moss-crate@1.json": MOSS_RECIPE };
  if (mapTile !== undefined) {
    const map = JSON.parse(files[MAP] ?? "{}") as Record<string, unknown>;
    map["tile"] = { w: mapTile, h: mapTile };
    files[MAP] = JSON.stringify(map);
  }
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16) };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  return { host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
}
const objects = (host: Host): Record<string, unknown>[] => (JSON.parse(host.files[MAP] ?? "{}") as { objects: Record<string, unknown>[] }).objects;
async function run(acts: readonly string[], host: Host, io: Io): Promise<Host> {
  let now = host;
  for (const act of acts) now = await stageClick(act, STAGE, now, io);
  return now;
}
test("RE1d picker lists recipe chips with PNG swatch and zero recipe-editing UI", async () => {
  const { host, io } = await open("re1d_pick");
  const html = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
  assert.equal(html.includes('data-act="s:art:recipe:moss-crate@1"') && html.includes("Moss Crate"), true);
  assert.equal(/data-act="s:art:recipe:moss-crate@1"[^>]*><i class="sw"[^>]*data:image\/png;base64,/.test(html), true);
  assert.equal(/<input(?![^>]*data-drawer-find)|<textarea|<select/.test(html), false);
});
test("RE1d place draws recipe PNG via resolveRecipeTile (tile 32 vs 48) and writes recipe without assetId", async () => {
  const a = await open("re1d_32", 32);
  const h32 = await run(["s:tool:objects", "s:art:recipe:moss-crate@1", "s:cell:1,1", "s:put"], a.host, a.io);
  const added = objects(h32).at(-1);
  assert.deepEqual([added?.["assetId"], added?.["recipe"]], [undefined, { ref: "moss-crate@1" }]);
  const cellUrl = (h: Host): string | undefined => stageScreen(STAGE, h).match(/data-act="s:cell:1,1"[^>]*><i class="tall obj"[^>]*url\((data:image\/png;base64,[^)]+)\)/)?.[1];
  const u32 = cellUrl(h32);
  assert.equal(objects(await run(["s:tool:objects", "s:undo"], h32, a.io)).length, objects(a.host).length);
  const b = await open("re1d_48", 48);
  const h48 = await run(["s:tool:objects", "s:art:recipe:moss-crate@1", "s:cell:1,1", "s:put"], b.host, b.io);
  const u48 = cellUrl(h48);
  assert.ok(u32 !== undefined && u48 !== undefined && u32 !== u48);
});
test("RE1d placed recipe object supports Blocks, Nudge, Move, and Delete with zero recipe-editing UI", async () => {
  const { host, io } = await open("re1d_edit", 32);
  let now = await run(["s:tool:objects", "s:art:recipe:moss-crate@1", "s:cell:1,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:1,1"], host, io);
  const sheet = stageScreen(STAGE, now);
  assert.equal(sheet.includes("Moss Crate") && sheet.includes("s:obj-blocks") && !/<input|<textarea|<select/.test(sheet), true);
  now = await run(["s:obj-blocks", "s:nudge:r", "s:obj-move", "s:cell:2,1"], now, io);
  assert.deepEqual([objects(now).at(-1)?.["blocks"], objects(now).at(-1)?.["at"], objects(now).at(-1)?.["nudge"]], [true, { c: 2, r: 1 }, { x: 1, y: 0 }]);
  assert.equal(objects(await run(["s:cell:2,1", "s:obj-delete"], now, io)).length, objects(host).length);
});
test("RE1d encodePngDataUrl emits valid PNG bytes and missing recipe ref draws empty string", () => {
  const bytes = Buffer.from(encodePngDataUrl(2, 1, new Uint8Array([255, 0, 0, 255, 0, 255, 0, 255])).replace("data:image/png;base64,", ""), "base64");
  assert.deepEqual([[...bytes.subarray(0, 8)], bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [[137, 80, 78, 71, 13, 10, 26, 10], 2, 1]);
  assert.equal(recipeObjectPicture({}, {}, { ref: "missing@1" }, 1, { x: 0, y: 0 }), "");
});
