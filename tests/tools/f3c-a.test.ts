import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { readProject } from "../../src/project/load/index.ts";
import { readShadow } from "../../src/project/read/shadow.ts";
import { SHADE, SHADOW_ID, buildDrawList, fitView, snapCamera, stampOf, type Overlay, type Shadow } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneAsset, type SceneUnit, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { assetOf } from "../../tools/play-stage/art.ts";
import { A32, INK, shade } from "../../tools/f3c-trial/sun.ts";
import { filesIn, OUT, packTemplate, ROOT } from "../../tools/project/pack-template.ts";
type Obj = Record<string, unknown>;
const load = (rel: string): unknown => JSON.parse(readFileSync(join(ROOT, rel), "utf8"));
const MANIFEST = load("tools/art-bake/pack-manifest.json") as { assets: Obj[] };
const files = Object.fromEntries(filesIn(OUT).filter((p) => p.endsWith(".json")).map((p) => [p.slice(OUT.length + 1), load(p)]));
const metas = (): Record<string, Obj> => ((files["project.json"] as Obj)["project"] as { assets: Record<string, Obj> }).assets;
const CELL = { w: 32, h: 32, from: "settings" } as const;
const must = <T>(v: T): NonNullable<T> => {
  assert.ok(v !== undefined && v !== null);
  return v;
};
const ELLIPSE: Shadow = ["e", 0, -0.3, 7, 2.4];
const unit = (id: string, over: Partial<SceneUnit> = {}): SceneUnit => ({ id, sprite: "hero", at: { c: 3, r: 2 }, offset: null, facing: "S", alive: true, action: "idle", ...over });
const hero = (shadow?: readonly Shadow[]): SceneAsset => ({ sheet: { id: "hero", columns: 1, fw: 36, fh: 48, anchor: { x: 18, y: 46, units: "px" } }, ...(shadow === undefined ? {} : { shadow }) });
const world = (over: Partial<SceneWorld> = {}): SceneWorld => ({ cols: 8, rows: 6, tileW: 32, tileH: 32, mapSeed: 1, assets: { hero: hero([ELLIPSE]) }, layers: [], units: [unit("a")], objects: [], overlays: [], ...over });

test("F3c-a reader: bad entries are skipped, a non-array or a non-empty tileset value is ignored, and each gives shadowInvalid once per asset; absent, null and [] are fine (CN-030)", () => {
  const sprite = (shadow: unknown, kind = "sprite"): unknown => ({ kind, shadow });
  const rows: [unknown, number, boolean][] = [[undefined, 0, false], [null, 0, false], [[], 0, false], [[ELLIPSE, ["p", [[0, 0], [4, 0], [4, 3]]]], 2, false], [[ELLIPSE, ["e", 0, 0, 0, 2], ["e", 0, 0, 3, -1], ["e", 0, 0, 3], ["e", 0, 0, 3, Infinity], ["e", 0, 0, 3, 0], ["e", 0, 0, 3, 2, 1], ["x", 1], ["p", [[0, 0], [4, 0]]], ["p", [[0, 0], [4, 0], [4]]], ["p", [[0, 0], [4, 0], [4, 3, 1]]], "e"], 1, true], ["round", 0, true]];
  for (const [value, kept, bad] of rows) {
    const read = readShadow(sprite(value));
    assert.deepEqual([read.shapes.length, read.bad], [kept, bad], JSON.stringify(value));
  }
  assert.deepEqual([readShadow(sprite([ELLIPSE], "tileset")), readShadow(sprite([], "tileset")), readShadow(sprite([ELLIPSE], "image")).bad], [{ shapes: [], bad: true }, { shapes: [], bad: false }, true]);
  const project = structuredClone(files) as Record<string, { project: { assets: Record<string, Obj> } }>;
  const ids = Object.keys(metas()).sort();
  for (const [i, shadow] of [[ELLIPSE], 5, [["e", 0, 0, -1, 2]]].entries()) {
    Object.assign(must(must(project["project.json"]).project.assets[must(ids[i + 1])]), { shadow });
  }
  const bad = readProject(project as never).report.filter((r) => r.code === "shadowInvalid");
  assert.deepEqual(bad.map((r) => [r.severity, r.path.split("/").slice(-2).join("/")]), [["warning", `${ids[2]}/shadow`], ["warning", `${ids[3]}/shadow`]]);
});

test("F3c-a import: every sprite row of the template stores its manifest shadow times k, unrounded (k missing = 1), the tileset stores none, and the stored list reads clean (r43)", () => {
  const stored = metas();
  const times = (k: number) => (s: unknown[]): unknown[] => (s[0] === "e" ? ["e", ...(s.slice(1) as number[]).map((v) => v * k)] : ["p", (s[1] as number[][]).map((pt) => pt.map((v) => v * k))]);
  for (const row of MANIFEST.assets) {
    const meta = Object.values(stored).find((m) => `pack/${String(m["name"])}.png` === row["file"]);
    const k = typeof row["k"] === "number" ? row["k"] : 1;
    assert.deepEqual(meta?.["shadow"], row["kind"] === "sprite" ? (row["shadow"] as unknown[][]).map(times(k)) : undefined, String(row["file"]));
    assert.equal(readShadow(meta).bad, false);
  }
  assert.equal(Object.values(stored).filter((m) => Array.isArray(m["shadow"])).length, 9);
});

test("F3c-a stamp: the knight's ellipse is a 14 × 6 multiply stamp in the shade ink at 12/32, and equals the F3c-T shade() raster for the same caster (pixel-centre rule)", () => {
  const stamp = must(stampOf([ELLIPSE]));
  assert.deepEqual([stamp.ox, stamp.oy, stamp.pixels.w, stamp.pixels.h], [-7, -3, 14, 6]);
  assert.equal(SHADE.contact32, A32.contact);
  assert.deepEqual([...SHADE.ink], [...INK.shade]);
  const house: Shadow = ["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]];
  const tri: Shadow = ["p", [[0, 0], [4, 0], [4, 3]]];
  for (const shapes of [[ELLIPSE], [tri], [house], [tri, ELLIPSE]]) {
    const made = must(stampOf(shapes));
    const ref = shade([{ x: 100, y: 100, k: 1, shapes, a32: A32.contact }], 100 + made.ox, 100 + made.oy, made.pixels.w, made.pixels.h);
    assert.deepEqual([...made.pixels.data], [...ref.data], JSON.stringify(shapes));
  }
  assert.deepEqual([...stamp.pixels.data.slice(0, 4)], [0, 0, 0, 0]);
  assert.equal(stampOf([]), null);
});

test("F3c-a scene: a shown unit with a stored shadow gets one fxGround multiply overlay at its rounded foot, served by link.pixels; no shadow, no overlay; dead units get none; the same shapes reuse one stamp", () => {
  const link = createSceneLink(), over: Overlay = { band: "fxGround", sheet: { id: "mark", columns: 1, fw: 32, fh: 24 }, x: 0, y: 0 };
  const w = world({ tileH: 24, overlays: [over], units: [unit("a"), unit("b", { at: { c: 5, r: 3 }, offset: { dx: 0.52, dy: 0.5 } }), unit("c", { alive: false })] });
  const sc = link.scene(w), [a, b] = sc.overlays;
  assert.deepEqual([sc.overlays.length, sc.overlays[2]], [3, over]);
  assert.deepEqual([a?.band, a?.op, a?.x, a?.y, b?.x, b?.y], ["fxGround", "multiply", 3 * 32 + 16 - 7, 3 * 24 - 3, 193 - 7, 4 * 24 + 12 - 3]);
  assert.ok(a !== undefined && a.sheet.id.startsWith(SHADOW_ID) && a.sheet.id === b?.sheet.id);
  const made = link.pixels(must(a).sheet.id);
  assert.deepEqual([made?.w, made?.h, link.pixels("shadow:none")], [14, 6, undefined]);
  assert.equal(createSceneLink().scene(world({ assets: { hero: hero() } })).overlays.length, 0);
  assert.equal(createSceneLink().scene(world({ assets: { hero: hero([]) } })).overlays.length, 0);
  const list = buildDrawList(sc, fitView(256, 192, 1, 32, 24), snapCamera(0, 0, 1), 0, 10);
  assert.deepEqual(list.cmds.filter((c) => c.op === "multiply").map((c) => [c.band, c.sw, c.sh]), [["fxGround", 14, 6], ["fxGround", 14, 6]]);
  const seen = list.cmds.findIndex((c) => c.op === "multiply"), body = list.cmds.findIndex((c) => c.sheet === "hero");
  assert.ok(seen >= 0 && seen < body);
});

test("F3c-a play stage: assetOf carries only the readable shapes of a sprite's stored shadow, and nothing for a tileset or a bad value", () => {
  const meta = (extra: Obj): unknown => ({ name: "k", kind: "sprite", frame: { w: 36, h: 48 }, anchor: { x: 18, y: 46, units: "px" }, ...extra });
  assert.deepEqual(assetOf(meta({ shadow: [ELLIPSE, ["e", 0, 0, 0, 1]] }), "s", 36, 48, CELL)?.shadow, [ELLIPSE]);
  assert.equal(assetOf(meta({}), "s", 36, 48, CELL)?.shadow, undefined);
  assert.equal(assetOf(meta({ shadow: 3 }), "s", 36, 48, CELL)?.shadow, undefined);
  assert.equal(assetOf({ name: "t", kind: "tileset", tile: { w: 32, h: 32 }, shadow: [ELLIPSE] }, "t", 64, 64, CELL)?.shadow, undefined);
});

test("F3c-a import: a polygon is scaled by its row's k like an ellipse, and the generator refuses a sprite row whose shadow has a bad shape, naming the file (CN-030)", () => {
  const root = mkdtempSync(join(tmpdir(), "f3ca-"));
  cpSync(join(ROOT, "tools/art-bake"), join(root, "tools/art-bake"), { recursive: true });
  cpSync(join(ROOT, "fixtures/demo.tileproj"), join(root, "fixtures/demo.tileproj"), { recursive: true });
  const path = join(root, "tools/art-bake/pack-manifest.json");
  const manifest = JSON.parse(readFileSync(path, "utf8")) as { assets: Obj[] };
  must(manifest.assets.find((row) => row["file"] === "pack/house-red-32.png"))["k"] = 2;
  writeFileSync(path, JSON.stringify(manifest));
  const made = JSON.parse(must(packTemplate(root).get(`${OUT}/project.json`)).toString()) as { project: { assets: Record<string, Obj> } };
  const house = must(Object.values(made.project.assets).find((m) => m["name"] === "house-red-32"));
  assert.deepEqual(house["shadow"], [["p", [[70, -92], [82, -84], [82, 8], [-52, 8], [-60, 4], [70, 4]]]]);
  must(manifest.assets.find((row) => row["file"] === "pack/knight-32.png"))["shadow"] = [["e", 0, 0, 0, 2]];
  writeFileSync(path, JSON.stringify(manifest));
  assert.throws(() => packTemplate(root), /pack\/knight-32\.png: bad shadow/);
  rmSync(root, { recursive: true });
});

test("F3c-a cache bound (Law 13): 1000 reloads of one link, each with a fresh hero asset whose shadow is the same, leave at most 1 served shadow:hero#n id; a changed shadow replaces it and the old id serves nothing", () => {
  const link = createSceneLink(), RELOADS = 1000, IDS = 1010;
  const served = (): string[] => Array.from({ length: IDS }, (_, i) => `${SHADOW_ID}hero#${i + 1}`).filter((id) => link.pixels(id) !== undefined);
  const reload = (shadow: readonly Shadow[]): string => must(link.scene(world({ assets: { hero: hero(shadow) } })).overlays[0]).sheet.id;
  const first = reload([ELLIPSE]);
  for (let i = 1; i < RELOADS; i += 1) {
    assert.equal(reload([ELLIPSE]), first);
  }
  assert.deepEqual(served(), [first]);
  const next = reload([["e", 0, -0.3, 9, 3]]);
  assert.notEqual(next, first);
  assert.deepEqual([served(), link.pixels(first)], [[next], undefined]);
});
