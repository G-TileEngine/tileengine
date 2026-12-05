import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { blob, MASKS, retile, tileFor } from "../../src/editor/stage/retile.ts";
import { readProject } from "../../src/project/load/index.ts";
import { assetRows } from "../../tools/maker/asset-check.ts";
import { loadPictures } from "../../tools/maker/map-pictures.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindRooms, roomClick } from "../../tools/maker/rooms.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { filesIn, OUT, packTemplate, ROOT, SRC } from "../../tools/project/pack-template.ts";
type Obj = Record<string, unknown>;
const MAP = "maps/map_01JDAM00000000000000000001.json";
const STAGE = "stage_01JDAS00000000000000000001";
const GROUND = "asset_1acb525986a436a3";
const MANIFEST = "tools/art-bake/pack-manifest.json";
const D1 = { code: "tileSizeDefault", severity: "info", path: "project.json#/project/settings/tileSize", detail: '{"used":16}' };
const texts = (dir: string): Record<string, string> => Object.fromEntries(filesIn(dir).filter((p) => p.endsWith(".json")).map((p) => [p.slice(dir.length + 1), readFileSync(join(ROOT, p), "utf8")]));
const docs = (dir: string): Obj => Object.fromEntries(Object.entries(texts(dir)).map(([p, t]) => [p, JSON.parse(t) as unknown]));
const meta = (): unknown => ((docs(OUT)["project.json"] as Obj)["project"] as { assets: Obj }).assets[GROUND];
async function opened(id: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const files = texts(OUT), io = { store: memoryStore(), id, now: "2026-12-05T00:00:00.000Z" };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  for (const path of filesIn(`${OUT}/assets`)) await io.store.writeBytes(`${prefix(id)}${path.slice(OUT.length + 1)}`, readFileSync(join(ROOT, path)));
  const parsed = parseProject(files);
  assert.equal(parsed.ok, true);
  bindStage(STAGE, id);
  return { host: { files, rev: parsed.ok ? storedRev(parsed.files) : 0, readOnly: false, banner: null, dirty: false }, io };
}
function refuses(edit: (rows: Obj[]) => void, why: RegExp): void {
  const root = mkdtempSync(join(tmpdir(), "f3b-")), manifest = JSON.parse(readFileSync(join(ROOT, MANIFEST), "utf8")) as { assets: Obj[] };
  cpSync(join(ROOT, "tools/art-bake/pack"), join(root, "tools/art-bake/pack"), { recursive: true });
  cpSync(join(ROOT, SRC), join(root, SRC), { recursive: true });
  edit(manifest.assets);
  writeFileSync(join(root, MANIFEST), JSON.stringify(manifest));
  assert.throws(() => packTemplate(root), why);
  rmSync(root, { recursive: true });
}
const ground = (rows: Obj[]): Obj[] => (rows.find((row) => row["file"] === "pack/ground-32.png")?.["terrains"] ?? []) as Obj[];
test("F3b template: every generated file is byte-equal to the generator's output, every other file is the fixture's, none missing and none extra (QA Q-QA1 #3)", () => {
  const made = packTemplate(), want = new Set([...made.keys(), ...filesIn(SRC).map((p) => `${OUT}${p.slice(SRC.length)}`)]);
  assert.deepEqual(filesIn(OUT), [...want].sort());
  for (const rel of filesIn(OUT)) assert.ok(readFileSync(join(ROOT, rel)).equals(made.get(rel) ?? readFileSync(join(ROOT, `${SRC}${rel.slice(OUT.length)}`))), rel);
  assert.equal(made.size, 18);
});
test("F3b generator refuses: an unknown or missing manifest row, a PNG sha256 mismatch, and a non-edge terrain with 47·v cells (QA D2 carry)", () => {
  refuses((rows) => rows.push({ ...rows[0], file: "pack/extra-32.png" }), /unknown manifest row pack\/extra-32\.png/);
  refuses((rows) => rows.splice(rows.findIndex((row) => row["file"] === "pack/wolf-32.png"), 1), /manifest has no wolf-32/);
  refuses((rows) => Object.assign(rows[1] ?? {}, { pngSha256: "0".repeat(64) }), /sha256 is not the manifest's/);
  refuses((rows) => Object.assign(ground(rows).find((t) => t["name"] === "bloom") ?? {}, { variants: Array.from({ length: 47 }, (_, i) => i) }), /bloom: a non-edge terrain with 47·v cells would read as blob47/);
});
test("F3b re-tile: 47 blob masks, a corner needs both edges, an off-map neighbour is the same terrain, path/stone/bloom carry no logic, other layers untouched", () => {
  assert.deepEqual([MASKS.length, MASKS.slice(0, 6), blob(2), blob(255), blob(241)], [47, [0, 1, 4, 5, 7, 16], 0, 255, 241]);
  assert.deepEqual([tileFor(meta(), "water", 255), tileFor(meta(), "floor", 7), tileFor(meta(), "wall-block", 0), tileFor(meta(), "wall-block", 255), tileFor(meta(), "lava", 0)], [417, 0, 472, 518, null]);
  const map = { cols: 3, rows: 1, logic: { terrain: [1, 1, 0], palette: { "0": "floor", "1": "water" } }, layers: [{ id: "ground", tileset: GROUND, autotile: 8, tiles: [null, null, null] }, { id: "top", tiles: [1, 1, 1] }] };
  assert.deepEqual((retile(map, docs(OUT)["project.json"])["layers"] as Obj[]).map((layer) => layer["tiles"]), [[417, 385, 0], [1, 1, 1]]);
  assert.equal(retile(map, docs(SRC)["project.json"]), map);
  assert.deepEqual([...new Set(Object.values((meta() as { tileProps: Obj }).tileProps).map((p) => (p as Obj)["logic"]))], ["floor", "water", "wall-block"]);
});
test("F3b D1 (r42): tileSizeDefault is one info row when settings.tileSize is absent (fixture, Empty), none when stored (demo template 32)", () => {
  assert.deepEqual([readProject(docs(SRC) as never).report.filter((r) => r.code === "tileSizeDefault"), readProject(docs("data/templates/empty.tileproj") as never).report, readProject(docs(OUT) as never).report], [[D1], [D1], []]);
});
test("F3b H4: the ground tileset and a unit's sprite are used ids, so a missing PNG is hard at Test; an unused oak is a warning", async () => {
  const { io } = await opened("f3bh4"), files = docs(OUT);
  assert.deepEqual(await assetRows(io.store, prefix("f3bh4"), files), []);
  for (const id of [GROUND, "asset_341db3a88e232227", "asset_07aac8f778572536"]) await io.store.remove(`${prefix("f3bh4")}assets/${id}.png`);
  assert.deepEqual((await assetRows(io.store, prefix("f3bh4"), files)).map((r) => [r.detail, r.severity]), [["asset_07aac8f778572536", "warning"], [GROUND, "hard"], ["asset_341db3a88e232227", "hard"]]);
});
test("F3b maker map (UX U2–U5): picture cells drop words and fill, Simple blocks (Off, session-only) brings today's cells back, View reads both, chips show the full tile at 28 px, a paint stroke and a resize re-tile", async () => {
  const { host, io } = await opened("f3bmap");
  assert.equal(await loadPictures(io.store, prefix(io.id), host.files, (b) => `blob:${b.size}`), 10);
  let out: StageOut = { ...host, leave: false, test: false };
  let html = stageScreen(STAGE, out);
  assert.deepEqual([html.match(/class="cell t-floor pic-on"/g)?.length, html.match(/class="cell t-water pic-on"/g)?.length, html.includes('class="cell t-floor"')], [47, 4, false]);
  out = await stageClick("s:view", STAGE, out, io);
  assert.match(stageScreen(STAGE, out), /aria-pressed="true" aria-label="Simple blocks: Off">/);
  out = await stageClick("s:simple", STAGE, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("pic-on"), html.includes('class="pic"'), html.match(/class="cell t-floor"/g)?.length], [false, false, 47]);
  out = await stageClick("s:tool:more", STAGE, out, io);
  assert.match(stageScreen(STAGE, out), /<span class="meta">Grid lines on · Simple blocks on<\/span>/);
  out = await stageClick("s:tool:paint", STAGE, await stageClick("s:simple", STAGE, out, io), io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([...html.matchAll(/data-act="s:paint:([\w-]+)"[^>]*><i class="sw" style="width:28px;height:28px;background:url\(blob:\d+\) (-\d+px -\d+px) \/ 448px 924px no-repeat"><\/i>/g)].map((m) => [m[1], m[2]]), [["floor", "-0px -0px"], ["water", "-28px -728px"], ["wall-block", "-168px -896px"]]);
  out = await stageClick("s:cell:5,8", STAGE, await stageClick("s:paint:water", STAGE, out, io), io);
  assert.match(stageScreen(STAGE, out), /data-act="s:cell:5,8" data-tile="water"[^>]*><i class="pic" style="width:48px;height:48px;background:url\(blob:\d+\) -48px -384px /);
  out = await stageClick("s:tool:paint", STAGE, out, io);
  assert.equal((JSON.parse(out.files[MAP] ?? "{}") as { layers: { tiles: number[] }[] }).layers[0]?.tiles[53], tileFor(meta(), "water", 28));
  bindRooms(io.id);
  for (const act of ["r:menu:map:map_01JDAM00000000000000000001", "r:resize", "r:step:c:1", "r:apply"]) out = { ...out, ...(await roomClick(act, out, { ...io, bytes: () => new Uint8Array(16), empty: {} })), stageId: STAGE };
  const sized = JSON.parse(out.files[MAP] ?? "{}") as { cols: number; layers: { tiles: (number | null)[] }[] };
  assert.deepEqual([sized.cols, sized.layers[0]?.tiles.length, sized.layers[0]?.tiles.includes(null)], [7, 63, false]);
  assert.match(readFileSync(join(ROOT, "tools/maker/app.css"), "utf8"), /\.cell\.pic-on \{ background: none; \} \.cell\.pic-on > span:not\(\[class\]\) \{ display: none; \}\ni\.sw \{ image-rendering: pixelated; \}/);
});
