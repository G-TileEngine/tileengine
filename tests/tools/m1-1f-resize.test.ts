import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { dimsOk, resizeMap } from "../../src/editor/stage/resize.ts";
import { retile } from "../../src/editor/stage/retile.ts";
import { readProject } from "../../src/project/load/index.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { setStarter, starterGround, starterPlace } from "../../tools/maker/starter.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const readDir = (rel: string): Record<string, string> => {
  const out: Record<string, string> = {};
  const walk = (at: string, base: string): void => {
    for (const name of readdirSync(at, { withFileTypes: true })) {
      const path = join(at, name.name), key = base + name.name;
      if (name.isDirectory()) {
        walk(path, key + "/");
      } else if (name.name.endsWith(".json")) {
        out[key] = readFileSync(path, "utf8");
      }
    }
  };
  walk(join(root, rel), "");
  return out;
};
const parsed = (text: Record<string, string>): Record<string, Obj> => {
  const got = parseProject(text);
  if (!got.ok) {
    throw new Error(got.message);
  }
  return got.files as Record<string, Obj>;
};
const demoText = readDir("data/templates/demo.tileproj"), emptyText = readDir("data/templates/empty.tileproj");
const demo = parsed(demoText), empty = parsed(emptyText);
const demoMapPath = Object.keys(demo).find((p) => p.startsWith("maps/")) ?? "", emptyMapPath = Object.keys(empty).find((p) => p.startsWith("maps/")) ?? "";
const stagesOf = (files: Record<string, Obj>): { path: string; doc: Obj }[] => Object.entries(files).filter(([p]) => p.startsWith("stages/")).map(([path, doc]) => ({ path, doc }));
const layersOf = (m: Obj): Obj[] => (Array.isArray(m["layers"]) ? m["layers"].filter(isObj) : []);
const hard = (files: Record<string, Obj>): string[] => readProject(files).report.filter((r) => r.severity === "hard").map((r) => r.code);
const resized = (files: Record<string, Obj>, mapPath: string, cols: number, rows: number): { map: Obj; files: Record<string, Obj>; drops: number } => {
  const sized = resizeMap(mapPath, files[mapPath] ?? {}, stagesOf(files), cols, rows), next: Record<string, Obj> = { ...files, [mapPath]: retile(sized.map, files["project.json"]) };
  for (const st of sized.stages) {
    next[st.path] = st.doc;
  }
  return { map: next[mapPath] ?? {}, files: next, drops: sized.rows.length };
};
const check = (m: Obj, c: number, r: number, drawn: boolean): void => {
  const logic = isObj(m["logic"]) ? m["logic"] : {};
  assert.equal(dimsOk(m), true);
  assert.equal((logic["terrain"] as unknown[]).length, c * r);
  for (const layer of layersOf(m)) {
    assert.equal((layer["tiles"] as unknown[]).length, c * r);
    if (drawn) {
      assert.equal((layer["tiles"] as unknown[]).includes(null), false);
    }
  }
};

test("M1-1f resize matrix on the Demo map: grow cols, rows, both and shrink cols, rows, both keep I-DIM, no null ground tiles, reader clean; 6x9 to 24x24 to 6x9", () => {
  for (const [c, r] of [[8, 9], [6, 12], [8, 12], [4, 9], [6, 5], [4, 5]] as const) {
    const got = resized(demo, demoMapPath, c, r);
    check(got.map, c, r, true);
    assert.deepEqual(hard(got.files), []);
  }
  const big = resized(demo, demoMapPath, 24, 24), back = resized(big.files, demoMapPath, 6, 9);
  check(big.map, 24, 24, true);
  check(back.map, 6, 9, true);
  assert.deepEqual((back.map["logic"] as Obj)["terrain"], (demo[demoMapPath]?.["logic"] as Obj)["terrain"]);
});

test("M1-1f shrink drops objects whose footprint leaves the map and reports them; spawns and units outside are dropped; objects fully inside stay", () => {
  const small = resized(demo, demoMapPath, 4, 6);
  const ids = (Array.isArray(small.map["objects"]) ? small.map["objects"].filter(isObj) : []).map((o) => o["id"]);
  assert.deepEqual(ids, ["moss-crate-1"]);
  assert.equal(small.drops >= 3, true);
  assert.equal((resized(demo, demoMapPath, 6, 9).map["objects"] as unknown[]).length, 4);
  for (const st of stagesOf(small.files)) {
    for (const key of ["playerSpawns", "neutrals", "links"]) {
      for (const e of Array.isArray(st.doc[key]) ? st.doc[key] as unknown[] : []) {
        const at = isObj(e) && isObj(e["at"]) ? e["at"] : isObj(e) ? e : {};
        assert.equal(Number(at["c"]) < 4 && Number(at["r"]) < 6, true, key);
      }
    }
  }
});

test("M1-1f plain picture layer: grown cells get the layer's most common tile, not null (no blank Floor boxes); existing cells keep their tiles", () => {
  const map: Obj = { id: "m", cols: 3, rows: 2, logic: { terrain: [0, 0, 0, 0, 0, 0], palette: { "0": "floor" }, edges: [] }, layers: [{ id: "ground", tileset: "asset_x", tiles: [7, 7, 3, 7, 3, 7] }] };
  const layer = layersOf(resizeMap("maps/m.json", map, [], 5, 3).map)[0] ?? {}, tiles = layer["tiles"] as unknown[];
  assert.equal(tiles.length, 15);
  assert.equal(tiles.includes(null), false);
  assert.deepEqual([tiles[0], tiles[2], tiles[4], tiles[10]], [7, 3, 7, 7]);
});

test("M1-1f Empty project after M1-1e paint and placement: 1x1 to 4x4 and back to 1x1 keeps I-DIM and drawn ground", () => {
  setStarter(demoText, {});
  const g = starterGround(emptyText, empty[emptyMapPath] ?? {});
  const withOak = starterPlace(g.files, "asset_07aac8f778572536", null);
  const files: Record<string, Obj> = { ...parsed(withOak), [emptyMapPath]: retile(g.map, parsed(withOak)["project.json"]) };
  assert.equal(layersOf(files[emptyMapPath] ?? {}).length, 1);
  const big = resized(files, emptyMapPath, 4, 4), back = resized(big.files, emptyMapPath, 1, 1);
  check(big.map, 4, 4, true);
  check(back.map, 1, 1, true);
  assert.equal(layersOf(back.map).length, 1);
  assert.deepEqual(hard(big.files), []);
});

test("M1-1f guard: retile leaves a map that breaks I-DIM unchanged and resizeMap repairs it; reader reports H5 terrainLength for a missing tiles array and a wrong lanes length", () => {
  const broken: Obj = { id: "m", cols: 2, rows: 2, logic: { terrain: [0], palette: { "0": "floor" }, edges: [] }, layers: [{ id: "ground", tileset: "asset_1acb525986a436a3", autotile: 8, tiles: [0] }] };
  assert.equal(dimsOk(broken), false);
  assert.equal(retile(broken, demo["project.json"]), broken);
  assert.equal(dimsOk(resizeMap("maps/m.json", broken, [], 2, 2).map), true);
  const noTiles = structuredClone(demo), dm = noTiles[demoMapPath] ?? {};
  dm["layers"] = layersOf(dm).map((layer) => Object.fromEntries(Object.entries(layer).filter(([k]) => k !== "tiles")));
  assert.equal(hard(noTiles).includes("terrainLength"), true);
  const lanes = structuredClone(demo), lm = lanes[demoMapPath] ?? {};
  (lm["logic"] as Obj)["lanes"] = [0, 1];
  assert.equal(hard(lanes).includes("terrainLength"), true);
  assert.deepEqual(hard(demo), []);
  assert.deepEqual(hard(empty), []);
});
