import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { addStage, deleteMap, deleteStage, docsIn, refsTo, renameDoc } from "../../src/editor/stage/rooms.ts";
import { resizeMap, type Drop } from "../../src/editor/stage/resize.ts";
import { readProject } from "../../src/project/load/index.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { say } from "../../tools/maker/rooms.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): Obj[] => (Array.isArray(v) ? v.filter(isObj) : []);
const readDir = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } }; walk(join(root, rel), ""); return out; };
const bagOf = (rel: string): Record<string, Obj> => { const parsed = parseProject(readDir(rel)); if (!parsed.ok) throw new Error(parsed.message); const bag: Record<string, Obj> = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const rest = (doc: Obj, key: string): Obj => Object.fromEntries(Object.entries(doc).filter(([k]) => k !== key));
const proj = (files: Record<string, Obj>): Obj => { const rootDoc = files["project.json"]; if (!isObj(rootDoc) || !isObj(rootDoc["project"])) throw new Error("project"); return rootDoc["project"]; };
test("stages and maps", () => {
  const docRe = /\bformatVersion\b|["']?\bkind["']?\s*:/;
  const hits = ["src/editor/stage/rooms.ts", "src/editor/stage/resize.ts", "tools/maker/rooms.ts"].flatMap((rel) => readFileSync(join(root, rel), "utf8").split("\n").flatMap((line, i) => (docRe.test(line) ? [`${rel}:${i + 1}`] : [])));
  assert.deepEqual(hits, []);
  const empty = bagOf("data/templates/empty.tileproj"), skelS = docsIn(empty, "stages")[0], skelM = docsIn(empty, "maps")[0];
  if (skelS === undefined || skelM === undefined) throw new Error("skeleton");
  const added = addStage(empty, skelS.doc, skelM.doc, "stage_NEW", "map_NEW", "Stage 2", "Stage 2 map"), made = readProject(added);
  assert.equal(made.ok && made.report.every((r) => r.code === "tileSizeDefault"), true);
  assert.deepEqual(proj(added)["stages"], ["stage_01JDEM00000000000000000003", "stage_NEW"]);
  const born = added["stages/stage_NEW.json"], bornMap = added["maps/map_NEW.json"];
  assert.ok(isObj(born) && isObj(bornMap)); if (!isObj(born) || !isObj(bornMap)) return;
  assert.equal(born["id"] === "stage_NEW" && born["name"] === "Stage 2" && born["mapRef"] === "map_NEW" && bornMap["id"] === "map_NEW" && bornMap["name"] === "Stage 2 map", true);
  const shared = addStage(empty, skelS.doc, null, "stage_OLD", String(skelM.doc["id"]), "Stage 2", "Stage 2 map"), sharedStage = shared["stages/stage_OLD.json"];
  assert.equal(shared["maps/map_NEW.json"], undefined); assert.ok(isObj(sharedStage) && sharedStage["mapRef"] === skelM.doc["id"]);
  const before = structuredClone(empty[skelS.path]); assert.ok(isObj(before)); if (!isObj(before)) return;
  const renamed = renameDoc(empty, skelS.path, "Upstairs")[skelS.path]; assert.ok(isObj(renamed)); if (!isObj(renamed)) return;
  assert.equal(renamed["name"], "Upstairs"); assert.deepEqual(rest(renamed, "name"), rest(before, "name")); assert.equal(renamed["id"], before["id"]); assert.equal(Object.keys(renamed).join(), Object.keys(before).join());
  const demo = bagOf("fixtures/demo.tileproj"), stage = docsIn(demo, "stages")[0], mapHit = docsIn(demo, "maps")[0];
  if (stage === undefined || mapHit === undefined || !isObj(mapHit.doc["logic"])) throw new Error("demo");
  const mapId = String(mapHit.doc["id"]); assert.deepEqual([...refsTo(demo, mapId)], ["Demo stage"]);
  const refusedMap = deleteMap(demo, mapId); assert.equal(refusedMap.ok, false); if (refusedMap.ok) return; assert.deepEqual([...refusedMap.usedBy], ["Demo stage"]);
  const refused = deleteStage(demo, String(stage.doc["id"])); assert.deepEqual(refused, { ok: false, reason: "A game needs at least one stage" });
  const seeded = addStage(demo, skelS.doc, skelM.doc, "stage_NEW", "map_NEW", "Stage 2", "Stage 2 map");
  assert.equal(isObj(seeded["stages/stage_NEW.json"]) && seeded["stages/stage_NEW.json"]["seed"], 24301);
  const rootDoc = structuredClone(seeded["project.json"]); assert.ok(isObj(rootDoc) && isObj(rootDoc["project"])); if (!isObj(rootDoc) || !isObj(rootDoc["project"])) return;
  rootDoc["project"]["render"] = { ...(isObj(rootDoc["project"]["render"]) ? rootDoc["project"]["render"] : {}), excludedStages: ["stage_NEW", "keep"] };
  const gone = deleteStage({ ...seeded, "project.json": rootDoc }, "stage_NEW"); assert.equal(gone.ok, true); if (!gone.ok) return;
  assert.ok(gone.files["stages/stage_NEW.json"] !== undefined); const left = proj(gone.files), render = left["render"];
  assert.equal(Array.isArray(left["stages"]) && left["stages"].includes("stage_NEW"), false);
  assert.ok(isObj(render) && Array.isArray(render["excludedStages"])); if (!isObj(render) || !Array.isArray(render["excludedStages"])) return;
  assert.deepEqual(render["excludedStages"], ["keep"]);
  const map = structuredClone(mapHit.doc), logic = map["logic"]; assert.ok(isObj(logic) && Array.isArray(logic["terrain"]) && Array.isArray(logic["edges"])); if (!isObj(logic) || !Array.isArray(logic["terrain"])) return;
  const oldN = logic["terrain"].length; logic["lanes"] = Array.from({ length: oldN }, (_, i) => (i === 0 ? 7 : 0)); logic["edges"] = [{ c: 0, r: 0, side: "e" }, { c: 5, r: 0, side: "n" }];
  const copy = structuredClone(stage.doc); copy["id"] = "stage_COPY"; copy["name"] = "Copy"; copy["playerSpawns"] = [{ c: 5, r: 0 }]; copy["neutrals"] = []; copy["enemyPool"] = { mode: "fixed", entries: [] };
  const listed = structuredClone(demo["project.json"]); assert.ok(isObj(listed) && isObj(listed["project"])); if (!isObj(listed) || !isObj(listed["project"])) return;
  listed["project"]["stages"] = [...(Array.isArray(listed["project"]["stages"]) ? listed["project"]["stages"] : []), "stage_COPY"];
  const files = { ...demo, "project.json": listed, [mapHit.path]: map, "stages/stage_COPY.json": copy }, snap = structuredClone(map);
  const sized = resizeMap(mapHit.path, map, docsIn(files, "stages"), 4, 10);
  assert.deepEqual(map, snap); assert.deepEqual([...refsTo(files, mapId)], ["Demo stage", "Copy"]);
  const terrain = (sized.map["logic"] as Obj)["terrain"], lanes = (sized.map["logic"] as Obj)["lanes"], tiles = ((sized.map["layers"] as Obj[])[0] ?? {})["tiles"];
  assert.equal(sized.map["cols"] === 4 && sized.map["rows"] === 10 && Array.isArray(terrain) && terrain.length === 40 && terrain[0] === logic["terrain"][0] && terrain[36] === 0, true);
  assert.equal(Array.isArray(lanes) && lanes.length === 40 && lanes[0] === 7 && lanes[36] === 0, true);
  assert.equal(Array.isArray(tiles) && tiles.length === 40 && tiles[0] === (list(mapHit.doc["layers"])[0]?.["tiles"] as unknown[] | undefined)?.[0] && tiles[36] === null, true);
  assert.equal(sized.rows.some((row) => JSON.stringify(row).includes("lanes")), false);
  const place = sized.rows.filter((row): row is Extract<Drop, { code: "placementDropped" }> => row.code === "placementDropped");
  assert.deepEqual(place.map((row) => [row.list, row.index, row.reason, row.sq, row.unitId ?? null, row.path.endsWith(`#/${row.list === "enemyPool" ? "enemyPool/entries" : row.list}/${row.index}`)]), [
    ["neutrals", 1, "outsideMap", { c: 4, r: 4 }, "unit_01JDAN00000000000000000007", true],
    ["neutrals", 2, "outsideMap", { c: 5, r: 4 }, "unit_01JDAN00000000000000000005", true],
    ["playerSpawns", 0, "outsideMap", { c: 5, r: 0 }, null, true],
    ["objects", 0, "outsideMap", { c: 4, r: 2 }, null, true],
    ["objects", 1, "outsideMap", { c: 5, r: 5 }, null, true],
    ["objects", 2, "outsideMap", { c: 3, r: 6 }, null, true],
  ]);
  assert.deepEqual(sized.rows.filter((row) => row.code === "mapEntryDropped"), [{ code: "mapEntryDropped", mapId, field: "edges", index: 1, reason: "outsideMap", path: `${mapHit.path}#/logic/edges/1` }]);
  const next: Record<string, Obj> = { ...files, [mapHit.path]: sized.map }; for (const item of sized.stages) next[item.path] = item.doc;
  const loaded = readProject(next); assert.equal(loaded.ok && loaded.project !== null && loaded.report.every((row) => row.severity !== "hard"), true); if (loaded.project === null) return;
  const played = playDocsOf(loaded.project).map as Obj; assert.equal(played["cols"] === 4 && played["rows"] === 10, true);
  const bare = { id: "m", cols: 1, rows: 1, logic: { terrain: [0], palette: { "0": "water" }, edges: [] }, layers: [{ tiles: ["keep"] }] };
  const grown = resizeMap("maps/m.json", bare, [], 2, 1), grownLogic = grown.map["logic"] as Obj;
  assert.deepEqual(grownLogic["terrain"], [0, 1]); assert.equal((grownLogic["palette"] as Obj)["0"], "water"); assert.equal((grownLogic["palette"] as Obj)["1"], "floor");
  assert.deepEqual(((grown.map["layers"] as Obj[])[0] ?? {})["tiles"], ["keep", null]); assert.deepEqual(bare.logic.terrain, [0]); assert.equal(grown.rows.length, 0);
});
test("resize rows use plain words", () => {
  const edge: Drop = { code: "mapEntryDropped", mapId: "m", field: "edges", index: 1, reason: "outsideMap", path: "p" };
  const place = (list: "playerSpawns" | "neutrals" | "enemyPool", sq: { c: number; r: number } | null): Drop => ({ code: "placementDropped", stageId: "s", list, index: 0, reason: "outsideMap", path: "p", sq });
  const rows = [edge, place("playerSpawns", { c: 0, r: 8 }), place("neutrals", { c: 3, r: 4 }), place("enemyPool", null)];
  const text = rows.flatMap((row) => [say(row, true), say(row, false)]).join("\n");
  for (const bad of ["placementDropped", "mapEntryDropped", "playerSpawns", "neutrals", "enemyPool", "outsideMap"]) assert.equal(text.includes(bad), false, bad);
  assert.equal(say(edge, true), "A wall edge outside the new size will be removed"); assert.equal(say(edge, false), "A wall edge was outside the map and was removed");
  assert.equal(say(place("playerSpawns", { c: 0, r: 8 }), true), "Your team start at 0,8 will be removed"); assert.equal(say(place("playerSpawns", { c: 0, r: 8 }), false), "Your team start at 0,8 was outside the map and was removed");
  assert.equal(say(place("neutrals", { c: 3, r: 4 }), false), "NPC at 3,4 was outside the map and was removed"); assert.equal(say(place("enemyPool", null), true), "Enemy will be removed");
});
