# Step RE1c2 — Project reader `recipes/`, `objects[].recipe` & `recipeExportDeferred` guard (r3)

- **Base:** `main + RE1c1` — specifically, `main` after RE1c1 r3 merges on top of `f60600b499dd824c23fe0b57e2ad5bfefee918f1` (RE1b merged `b5bfc5de`; `tests/FLOOR` 1415 after RE1c1 r3), or the **RE1c2 kit commit** (CoS's one docs-only push of this kit on that post-RE1c1 `main` or a later docs-only `main`). Note: EA's RE1c2 r3 trial (`08d94438`, tree `56e1e143`) is stacked directly on the RE1c1 r3 trial (`5b0710fc`, tree `4797cd56`). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-re1c2.md` and cut `step/re1c2-r1-chatA` from it if present on `main`; measure `step-size` against your base so kit docs are not counted. Since this kit was drafted, `main` gained one docs-only commit, `c2d9aba42b25890b7343b861a3a1bf36e380a415` (RE1b r1 post-merge QA check, docs under `docs/qa/` and `docs/rebuild/` only); CoS decides whether to push the kit on that newer `main`, and the later-docs-only rule above covers it.
- **Size:** **309 changed lines (+302 -7)** across 9 files (hard cap 400; 91 lines headroom).
- **Revision:** r2 applied DSK's 18 Dec 19:11 UTC seed ruling (uint32). r3 is a restack of r2 onto RE1c1 r3 (QA's RE1c1 r2 rework: prototype-safe key lookups and a positive-integer caller tile). The restack changes no RE1c2 code, test or plant: all 9 Files-table blobs equal the r2 trial's. QA's RE1c2 r2 review was OK TO SEND with no must-fix, and QA confirmed that r2 already reuses RE1c1's `isUnsafeRef` and `recipePathOf`. Neither the r1 nor the r2 kit was built, so the branch name stays `step/re1c2-r1-chatA` (same precedent as RE1b r2/r3). Build RE1c2 r3 only on top of RE1c1 **r3**, after RE1c1 r3 merges.
- **Floor:** `1415` -> `1420` (+5 tests in `tests/project/re1c2-project-recipe.test.ts`).
- **Branch:** `step/re1c2-r1-chatA` (one builder, ChatA only, no A/B). Never push `main`, never publish `gh-pages`.

**Done means:** `readProject` reads `recipes/<id>@<version>.json` into `ProjectStore.recipes` (skipping non-matching filenames or `kind !== "art-recipe"` as `unknownFile` warnings, enforcing `<= 256` project recipes and closure-scoped H4 `recipeInvalid`/`recipeOverBudget` vs unused warnings), enforces `objects[]` mutual exclusion between `assetId` and `recipe` (both or neither -> H2 `invalidValue`), enforces ref trust (path separators/`..`/absolute prefixes -> H4 `recipeInvalid`, malformed ref -> H2 `invalidValue`, missing well-formed ref -> H3 `recipeRefMissing`), enforces absent `seed` reading as `0` and uint32 range `[0, 4294967295]` (else H2 `invalidValue`), warns `recipeParamInvalid` on unknown/out-of-range `objects[].recipe.params` while keeping stored values, and guards every export path (`exportRecipeRows`, `tools/maker/export.ts` `buildGame`, `tools/export/game.ts` `gameZip` + `recipes/` in `KEEP_OUT`) with H4 `recipeExportDeferred`; `npm run green` exits 0 at 1420/0 with `tests/FLOOR` 1420; `b2s` passes 37/37 on a non-zero port; Checks r1 tests pass 7/7; all 7 plants in `handoff/steps/tests/step-re1c2/plants-re1c2.py` are CAUGHT on a clean committed tree; hand-back is the 3-file set `HANDBACK.md`, `changed-files.txt`, `stat.txt`; and all 4 permanent pins stay byte-identical.

## Carried deferrals & EA rulings

1. **Read-only cache return (QA r2 note 4):** Completed in RE1c1.
2. **Ref trust:** Wired into `readProjectRecipes` — path separators (`/`, `\\`), `..`, or absolute prefixes on `objects[].recipe.ref` fail with H4 `recipeInvalid`; other malformed refs fail with H2 `invalidValue`; well-formed absent refs fail with H3 `recipeRefMissing`.
3. **Default tile — DSK ruling 2 (18 Dec 19:11 UTC):** `resolveRecipeTile` landed in RE1c1 r2 (`map.tile` `min(w, h)` -> `settings.tileSize` -> existing `TILE_SIZE_DEFAULT = 16`). `RECIPE_FALLBACK_TILE` no longer exists.
   **Caller-supplied tile — DSK ruling 3:** done in RE1c1 r2 (`RECIPE_DEFAULT_TILE` removed; `tile` required by `bakeRecipe` and `getOrBake`). RE1c1 r3 also rejects a missing, 0, negative or non-integer tile with `invalidValue`. RE1c2 passes no tile to `bakeRecipe` or `getOrBake`, so no RE1c2 change was needed.
4. **Seed validation — DSK ruling 1 (18 Dec 19:11 UTC):** `objects[].recipe.seed` is uint32 `[0, 4294967295]`, matching the §6.2 terrain seed. Absent reads as `RECIPE_DEFAULT_SEED = 0`; non-integer, negative, or above `4294967295` fails with H2 `invalidValue`. Bounds are `RECIPE_MIN_SEED = 0` and `RECIPE_MAX_SEED = 4294967295` from RE1c1 r2.
5. **Unknown keys / undeclared `when.param` / `recipeParamInvalid`:** Strict recipe doc validation runs via `readRecipeDoc` (RE1c1); invalid/unknown `objects[].recipe.params` emit warning `recipeParamInvalid` and fall back to declared defaults while keeping stored values.
6. **`recipeExportDeferred` guard:** Applied to `exportRecipeRows`, `tools/maker/export.ts` (`buildGame` via `testGate`), `src/editor/project/test-gate.ts` (`SAY`), and `tools/export/game.ts` (`KEEP_OUT` excludes `recipes/` and `gameZip` throws `Can't build: recipeExportDeferred`).
7. **QA r2 note 3 (1000 ms wall-clock test):** Left untouched.
8. **QA note 2 (runtime vs editor renders recipes):** Stays deferred to RE1d.

9. **Carried to RE1d — QA RE1c2 r2 note 2 (tile chain caller):** RE1c2 does not resolve or pass a tile. When RE1d wires baking, the bake caller must pass `resolveRecipeTile(map, settings)` as the tile, because `bakeRecipe` and `getOrBake` now require it and reject a bad tile with `invalidValue`.
10. **Carried to RE1d — QA RE1c2 r2 note 3 (palette and base-id errors):** bake-time palette ramp and built-in base-id errors come back from `src/art` as typed `recipeInvalid` results, but no reader row reports them yet. RE1d should report them as H4 `recipeInvalid` when the recipe is used (in closure) and as a warning when it is unused.
11. **Carried to RE1d — QA RE1c2 r2 note 4 (`recipeRefMissing` detail):** the `recipeRefMissing` detail is the ref string, while CN-032 and r45 describe `{ ref, objectId, mapId }`. The report path already names the map and the object index. RE1d should align the detail.
12. **Carried to RE1d — QA RE1c2 r2 note 5 (export guard scope):** the export guard is stricter than r45's "selected stages": it refuses when any map, even an unused one, has a recipe object. This is safe for RE1a–RE1e; RE1d can narrow it to the selected stages.
13. **Carried to RE1d — QA RE1c2 r2 note 8 (invalid JSON under `recipes/`):** an invalid JSON file under `recipes/` makes `parseProject` refuse the whole project as unreadable, like any other broken JSON file. RE1d can decide whether such a file should give a recipe-specific row instead.
14. **QA RE1c2 r2 note 6 (Base wording), fixed in r3:** the Base line now says "after RE1c1 r3 merges".

## Files

| File | Action | Blob |
|---|---|---|
| `src/editor/project/test-gate.ts` | M | `17ed44d` |
| `src/project/load/read-project.ts` | M | `71ea0f1` |
| `src/project/load/types.ts` | M | `2301d81` |
| `src/project/read/index.ts` | M | `d278a6f` |
| `src/project/read/project-recipes.ts` | A | `73135b0` |
| `tests/FLOOR` | M | `aa10053` |
| `tests/project/re1c2-project-recipe.test.ts` | A | `f930c41` |
| `tools/export/game.ts` | M | `ee588d6` |
| `tools/maker/export.ts` | M | `df6b6ac` |

## Reference diff (EA trial `08d94438`, tree `56e1e143`, stacked on RE1c1 r3 trial `5b0710fc`; full diff from RE1c1 r3, same as `re1c2-trial.patch`)

```diff
diff --git a/src/editor/project/test-gate.ts b/src/editor/project/test-gate.ts
index b1f1b37..17ed44d 100644
--- a/src/editor/project/test-gate.ts
+++ b/src/editor/project/test-gate.ts
@@ -14,6 +14,10 @@ const SAY: Readonly<Record<string, string>> = {
   "play: army": "This project has no unit roster yet, so it can't be played",
   assetFileMissing: "A picture this project uses is missing",
   assetHashMismatch: "A picture this project uses doesn't match its file",
+  recipeRefMissing: "A placed object points at an art recipe that is missing",
+  recipeInvalid: "An art recipe this project uses is invalid",
+  recipeOverBudget: "An art recipe exceeds the size or count limit",
+  recipeExportDeferred: "This project uses an art recipe that cannot be exported yet (recipeExportDeferred)",
 };
 export const sentence = (row: ReportRow): string => { const line = SAY[row.code] ?? `Can't play: ${row.code}`; return row.code.startsWith("asset") ? `${line}: ${row.path}` : line; };
 /** Map a play-stage throw (`play: seed`, `play: army`) onto the sheet sentence. Other text stays as written. */
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index 905ba1a..71ea0f1 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -1,6 +1,6 @@
 import { nudgeTile, readNudge } from "../read/placed.ts";
 import { readShadow } from "../read/shadow.ts";
-import { readManifest, readMap, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
+import { readManifest, readMap, readProjectRecipes, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
 import { mapEntryDrops, placementDrops } from "./drops.ts";
 import { budgetRows } from "./budgets.ts";
 import { migrateProject, versionRows } from "./migrate.ts";
@@ -112,7 +112,12 @@ export function readProject(files: ProjectFiles): ProjectLoad {
   let slice: Doc = {}, manifest: Doc = {};
   for (const path of Object.keys(docs)) {
     const doc = docs[path], slot = knownKind(path);
-    if (slot === null) { if (path.startsWith("effects/.deleted/")) continue; unknownFiles[path] = doc; rows.push(row("unknownFile", "warning", path)); continue; }
+    if (slot === null) {
+      if (path.startsWith("effects/.deleted/") || path.startsWith("recipes/")) continue;
+      unknownFiles[path] = doc;
+      rows.push(row("unknownFile", "warning", path));
+      continue;
+    }
     if (!isObj(doc)) { rows.push(row("invalidValue", "hard", path, "not an object")); continue; }
     const id = idOf(doc);
     if (slot === "tile-project") { manifest = doc; if ("index" in doc) rows.push(row("indexIgnored", "info", `${path}#/index`)); note(readManifest(doc), path, rows); }
@@ -134,9 +139,11 @@ export function readProject(files: ProjectFiles): ProjectLoad {
   const project = isObj(manifestDoc) && isObj(manifestDoc["project"]) ? manifestDoc["project"] : {};
   refs(isObj(manifestDoc) ? manifestDoc : {}, stageAt, maps, stages, units, setups, effects, rows);
   warns(slice, project, maps, setups, effects, rows);
-  rows.push(...placementDrops(stages, stageAt, maps, slice), ...mapEntryDrops(maps, mapAt));
+  const pr = readProjectRecipes(docs, isObj(manifestDoc) ? manifestDoc : {}, maps, stages, mapAt);
+  Object.assign(unknownFiles, pr.unknownFiles);
+  rows.push(...pr.rows, ...placementDrops(stages, stageAt, maps, slice), ...mapEntryDrops(maps, mapAt));
   const hard = rows.some((r) => r.severity === "hard");
-  const store: ProjectStore = { manifest, slice, maps, stages, units, setups, effects, unknownFiles };
+  const store: ProjectStore = { manifest, slice, maps, stages, units, setups, effects, recipes: pr.recipes, unknownFiles };
   rows.push(...budgetRows(store)); // budgetOver blocks only through testGate, never ok (E9)
   return { ok: !hard, readOnly: false, project: store, report: sort(rows) };
 }
diff --git a/src/project/load/types.ts b/src/project/load/types.ts
index 2487f40..2301d81 100644
--- a/src/project/load/types.ts
+++ b/src/project/load/types.ts
@@ -13,6 +13,7 @@ export type ProjectStore = {
   readonly manifest: ProjectManifest; readonly slice: CatalogueSlice;
   readonly maps: Readonly<Record<string, GameMap>>; readonly stages: Readonly<Record<string, Stage>>;
   readonly units: Readonly<Record<string, Unit>>; readonly setups: Readonly<Record<string, BehaviourSetup>>; readonly effects: Readonly<Record<string, BehaviourSetup>>;
+  readonly recipes: Readonly<Record<string, Doc>>;
   readonly unknownFiles: Readonly<Record<string, unknown>>;
 };
 export type ProjectLoad =
diff --git a/src/project/read/index.ts b/src/project/read/index.ts
index c83a2e2..d278a6f 100644
--- a/src/project/read/index.ts
+++ b/src/project/read/index.ts
@@ -10,3 +10,4 @@ export { readUnit } from "./unit.ts";
 export { DEFAULT_DOC_LIMITS, DOC_CEILINGS, type DocLimits } from "./limits.ts";
 export { EFFECT_ANSWERS, readEffect, type EffectDoc } from "./effect.ts";
 export { isUnsafeRef, readRecipeDoc, RECIPE_DEFAULT_SEED, RECIPE_FILE_RE, RECIPE_ID_RE, RECIPE_MAX_DIM, RECIPE_MAX_FILE_BYTES, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf, resolveRecipeTile, type RecipeDocFail, type RecipeDocResult } from "./recipe.ts";
+export { exportRecipeRows, readProjectRecipes, type ProjectRecipesRead } from "./project-recipes.ts";
diff --git a/src/project/read/project-recipes.ts b/src/project/read/project-recipes.ts
new file mode 100644
index 0000000..73135b0
--- /dev/null
+++ b/src/project/read/project-recipes.ts
@@ -0,0 +1,153 @@
+import type { Doc, ProjectFiles, ReportRow, Severity } from "../load/types.ts";
+import { isUnsafeRef, readRecipeDoc, RECIPE_FILE_RE, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf } from "./recipe.ts";
+
+type Obj = Record<string, unknown>;
+export type ProjectRecipesRead = { readonly recipes: Readonly<Record<string, Doc>>; readonly unknownFiles: Readonly<Record<string, unknown>>; readonly rows: readonly ReportRow[] };
+
+const OBJ_RECIPE_KEYS = new Set(["ref", "params", "seed"]);
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const onlyKeys = (o: Obj, allowed: ReadonlySet<string>): boolean => Object.keys(o).every((k) => allowed.has(k));
+const row = (code: string, severity: Severity, path: string, detail?: string): ReportRow => (detail === undefined ? { code, severity, path } : { code, severity, path, detail });
+
+function selectedMapIds(manifest: Obj, stages: Readonly<Record<string, Doc>>, maps: Readonly<Record<string, Doc>>): Set<string> {
+  const project = isObj(manifest["project"]) ? manifest["project"] : {};
+  const render = isObj(project["render"]) ? project["render"] : {};
+  const excluded = new Set((Array.isArray(render["excludedStages"]) ? render["excludedStages"] : []).filter((id): id is string => typeof id === "string"));
+  const stageList = (Array.isArray(project["stages"]) ? project["stages"] : []).filter((id): id is string => typeof id === "string" && !excluded.has(id));
+  if (stageList.length === 0) return new Set(Object.keys(maps));
+  const used = new Set<string>();
+  for (const sid of stageList) {
+    const st = stages[sid];
+    if (isObj(st) && typeof st["mapRef"] === "string") {
+      used.add(st["mapRef"]);
+    }
+  }
+  return used;
+}
+
+/** Reads recipes/ and validates map objects[] assetId/recipe mutual exclusion, ref trust, seeds, and param warnings. */
+export function readProjectRecipes(docs: ProjectFiles, manifest: Obj, maps: Readonly<Record<string, Doc>>, stages: Readonly<Record<string, Doc>>, mapAt: Readonly<Record<string, string>>): ProjectRecipesRead {
+  const rows: ReportRow[] = [];
+  const recipes: Record<string, Doc> = {};
+  const unknownFiles: Record<string, unknown> = {};
+  const activeMaps = selectedMapIds(manifest, stages, maps);
+  const usedRefs = new Set<string>();
+  const seenRefs = new Set<string>();
+  const pendingFails: Array<{ ref: string; path: string; code: string; reason: string }> = [];
+  for (const [mid, map] of Object.entries(maps)) {
+    if (!activeMaps.has(mid)) continue;
+    for (const item of Array.isArray(map["objects"]) ? map["objects"] : []) {
+      if (isObj(item) && isObj(item["recipe"]) && typeof item["recipe"]["ref"] === "string" && RECIPE_REF_RE.test(item["recipe"]["ref"])) {
+        usedRefs.add(item["recipe"]["ref"]);
+      }
+    }
+  }
+  let recipeCount = 0;
+  for (const path of Object.keys(docs)) {
+    if (!path.startsWith("recipes/")) continue;
+    const doc = docs[path];
+    const m = RECIPE_FILE_RE.exec(path);
+    if (m === null || !isObj(doc) || doc["kind"] !== "art-recipe") {
+      unknownFiles[path] = doc;
+      rows.push(row("unknownFile", "warning", path));
+      continue;
+    }
+    recipeCount += 1;
+    const expId = m[1] as string;
+    const expVer = Number(m[2]);
+    const ref = `${expId}@${expVer}`;
+    seenRefs.add(ref);
+    const res = readRecipeDoc(doc, expId, expVer);
+    if (res.ok) {
+      recipes[ref] = res.doc;
+    } else {
+      pendingFails.push({ ref, path, code: res.code, reason: res.reason });
+    }
+  }
+  if (recipeCount > RECIPE_MAX_PROJECT) {
+    rows.push(row("recipeOverBudget", usedRefs.size > 0 ? "hard" : "warning", "recipes/", `${recipeCount} > ${RECIPE_MAX_PROJECT}`));
+  }
+  for (const pf of pendingFails) {
+    rows.push(row(pf.code, usedRefs.has(pf.ref) ? "hard" : "warning", pf.path, pf.reason));
+  }
+  for (const [mid, map] of Object.entries(maps)) {
+    const mp = mapAt[mid] === undefined ? `maps/${mid}.json` : mapAt[mid];
+    const objs = Array.isArray(map["objects"]) ? map["objects"] : [];
+    for (let i = 0; i < objs.length; i++) {
+      const obj = objs[i];
+      if (!isObj(obj)) continue;
+      const hasAsset = typeof obj["assetId"] === "string" && obj["assetId"].length > 0;
+      const badAsset = Object.hasOwn(obj, "assetId") && obj["assetId"] !== undefined && !hasAsset;
+      const hasRecipe = Object.hasOwn(obj, "recipe") && obj["recipe"] !== undefined;
+      if (badAsset || hasAsset === hasRecipe) {
+        rows.push(row("invalidValue", "hard", `${mp}#/objects/${i}`, hasAsset && hasRecipe ? "both assetId and recipe" : "needs assetId or recipe"));
+        continue;
+      }
+      if (!hasRecipe) continue;
+      const rec = obj["recipe"];
+      const base = `${mp}#/objects/${i}/recipe`;
+      if (!isObj(rec) || !onlyKeys(rec, OBJ_RECIPE_KEYS)) {
+        rows.push(row("invalidValue", "hard", base, "bad recipe object"));
+        continue;
+      }
+      const seed = rec["seed"];
+      if (seed !== undefined && (!isInt(seed) || seed < RECIPE_MIN_SEED || seed > RECIPE_MAX_SEED)) {
+        rows.push(row("invalidValue", "hard", `${base}/seed`, "bad seed"));
+      }
+      const ref = rec["ref"];
+      if (typeof ref !== "string") {
+        rows.push(row("invalidValue", "hard", `${base}/ref`, "missing ref"));
+        continue;
+      }
+      if (isUnsafeRef(ref)) {
+        rows.push(row("recipeInvalid", "hard", `${base}/ref`, ref));
+        continue;
+      }
+      if (recipePathOf(ref) === null) {
+        rows.push(row("invalidValue", "hard", `${base}/ref`, ref));
+        continue;
+      }
+      if (!seenRefs.has(ref)) {
+        rows.push(row("recipeRefMissing", "hard", `${base}/ref`, ref));
+        continue;
+      }
+      const rdoc = recipes[ref];
+      const rawP = rec["params"];
+      if (rdoc === undefined || rawP === undefined) continue;
+      if (!isObj(rawP)) {
+        rows.push(row("recipeParamInvalid", "warning", `${base}/params`, "params must be object"));
+        continue;
+      }
+      const decls = isObj(rdoc["params"]) ? rdoc["params"] : {};
+      for (const [k, v] of Object.entries(rawP)) {
+        const d = decls[k];
+        if (!isObj(d)) {
+          rows.push(row("recipeParamInvalid", "warning", `${base}/params/${k}`, "unknown param"));
+          continue;
+        }
+        const bad = d["type"] === "bool" ? typeof v !== "boolean" : d["type"] === "ramp" ? typeof v !== "string" || v.length === 0 : !isInt(v) || (isInt(d["min"]) && v < d["min"]) || (isInt(d["max"]) && v > d["max"]);
+        if (bad) {
+          rows.push(row("recipeParamInvalid", "warning", `${base}/params/${k}`, "invalid value"));
+        }
+      }
+    }
+  }
+  return { recipes, unknownFiles, rows };
+}
+
+/** H4 recipeExportDeferred guard (RE1a-RE1e): refuses export when any map object carries recipe. */
+export function exportRecipeRows(files: ProjectFiles): ReportRow[] {
+  const rows: ReportRow[] = [];
+  for (const [path, doc] of Object.entries(files)) {
+    if (!path.startsWith("maps/") || !path.endsWith(".json") || !isObj(doc)) continue;
+    const objs = Array.isArray(doc["objects"]) ? doc["objects"] : [];
+    for (let i = 0; i < objs.length; i++) {
+      const obj = objs[i];
+      if (!isObj(obj) || !Object.hasOwn(obj, "recipe") || obj["recipe"] === undefined) continue;
+      const ref = isObj(obj["recipe"]) && typeof obj["recipe"]["ref"] === "string" ? obj["recipe"]["ref"] : undefined;
+      rows.push(row("recipeExportDeferred", "hard", `${path}#/objects/${i}/recipe`, ref));
+    }
+  }
+  return rows;
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 93aa9a4..aa10053 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1415
+1420
diff --git a/tests/project/re1c2-project-recipe.test.ts b/tests/project/re1c2-project-recipe.test.ts
new file mode 100644
index 0000000..f930c41
--- /dev/null
+++ b/tests/project/re1c2-project-recipe.test.ts
@@ -0,0 +1,114 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { prefix } from "../../src/editor/project/home.ts";
+import { readProject } from "../../src/project/load/index.ts";
+import { exportRecipeRows } from "../../src/project/read/index.ts";
+import { gameZip, shipped } from "../../tools/export/game.ts";
+import { buildGame } from "../../tools/maker/export.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { loadFixture } from "../tools/demo-fixture.ts";
+
+const MAP = "maps/map_01JDAM00000000000000000001.json";
+const PID = "project_01JDAP00000000000000000001";
+const RECIPE = {
+  kind: "art-recipe",
+  formatVersion: 1,
+  id: "moss-crate",
+  version: 1,
+  name: "Moss Crate",
+  size: { w: 19, h: 27 },
+  params: { moss: { type: "int", default: 1, min: 0, max: 3 } },
+  ops: [{ op: "base", id: "crate" }],
+};
+const cloneDemo = (): Record<string, unknown> => structuredClone(loadFixture()) as Record<string, unknown>;
+const objsOf = (files: Record<string, unknown>): Record<string, unknown>[] => (files[MAP] as { objects: Record<string, unknown>[] }).objects;
+
+test("RE1c2 readProject: loads valid recipes/, objects[].recipe with default seed, and warns recipeParamInvalid", () => {
+  const files = cloneDemo();
+  files["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
+  objsOf(files).push({ id: "mc-1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1", params: { moss: 9, extra: true } } });
+  const load = readProject(files);
+  assert.equal(load.ok, true);
+  assert.ok(load.project !== null && Object.hasOwn(load.project.recipes, "moss-crate@1"));
+  const warns = load.report.filter((r) => r.code === "recipeParamInvalid" && r.severity === "warning");
+  assert.equal(warns.length, 2);
+});
+
+test("RE1c2 mutual exclusion & seed validation: both/neither assetId+recipe and bad seed fail with H2 invalidValue", () => {
+  const both = cloneDemo();
+  objsOf(both).push({ id: "b1", assetId: "asset_07aac8f778572536", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1" } });
+  const rBoth = readProject(both);
+  assert.equal(rBoth.ok, false);
+  assert.equal(rBoth.report.some((r) => r.code === "invalidValue" && r.severity === "hard" && r.path.endsWith("#/objects/3")), true);
+  const neither = cloneDemo();
+  objsOf(neither).push({ id: "n1", at: { c: 1, r: 1 } });
+  const rNeither = readProject(neither);
+  assert.equal(rNeither.ok, false);
+  assert.equal(rNeither.report.some((r) => r.code === "invalidValue" && r.severity === "hard" && r.path.endsWith("#/objects/3")), true);
+  const badSeed = cloneDemo();
+  badSeed["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
+  objsOf(badSeed).push({ id: "s1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1", seed: 1.5 } });
+  objsOf(badSeed).push({ id: "s2", at: { c: 2, r: 1 }, recipe: { ref: "moss-crate@1", seed: -1 } });
+  objsOf(badSeed).push({ id: "s3", at: { c: 3, r: 1 }, recipe: { ref: "moss-crate@1", seed: 4294967296 } });
+  const rSeed = readProject(badSeed);
+  assert.equal(rSeed.ok, false);
+  assert.equal(rSeed.report.filter((r) => r.code === "invalidValue" && r.path.endsWith("/recipe/seed")).length, 3);
+  const okSeed = cloneDemo();
+  okSeed["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
+  objsOf(okSeed).push({ id: "s4", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1", seed: 3000000000 } });
+  objsOf(okSeed).push({ id: "s5", at: { c: 2, r: 1 }, recipe: { ref: "moss-crate@1", seed: 4294967295 } });
+  const rOk = readProject(okSeed);
+  assert.equal(rOk.report.some((r) => r.path.endsWith("/recipe/seed")), false);
+  assert.equal(rOk.ok, true);
+});
+
+test("RE1c2 ref trust & closure severity: traversal -> H4 recipeInvalid, missing -> H3 recipeRefMissing, unused bad recipe warns only", () => {
+  const files = cloneDemo();
+  files["recipes/unused@1.json"] = { ...RECIPE, id: "unused", extra: true };
+  files["recipes/not-a-recipe.json"] = { kind: "other" };
+  objsOf(files).push({ id: "t1", at: { c: 1, r: 1 }, recipe: { ref: "../escape@1" } });
+  objsOf(files).push({ id: "m1", at: { c: 2, r: 1 }, recipe: { ref: "missing-crate@1" } });
+  const load = readProject(files);
+  assert.equal(load.ok, false);
+  assert.equal(load.report.some((r) => r.code === "recipeInvalid" && r.severity === "hard" && r.path.endsWith("#/objects/3/recipe/ref")), true);
+  assert.equal(load.report.some((r) => r.code === "recipeRefMissing" && r.severity === "hard" && r.path.endsWith("#/objects/4/recipe/ref")), true);
+  assert.equal(load.report.some((r) => r.code === "recipeInvalid" && r.severity === "warning" && r.path === "recipes/unused@1.json"), true);
+  assert.equal(load.report.some((r) => r.code === "unknownFile" && r.severity === "warning" && r.path === "recipes/not-a-recipe.json"), true);
+});
+
+test("RE1c2 project recipe count cap (>256) and closure-used invalid recipe fail H4", () => {
+  const files = cloneDemo();
+  files["recipes/bad-used@1.json"] = { ...RECIPE, id: "bad-used", extra: true };
+  objsOf(files).push({ id: "u1", at: { c: 1, r: 1 }, recipe: { ref: "bad-used@1" } });
+  for (let i = 1; i <= 256; i++) {
+    files[`recipes/r${i}@1.json`] = { ...RECIPE, id: `r${i}` };
+  }
+  const load = readProject(files);
+  assert.equal(load.ok, false);
+  assert.equal(load.report.some((r) => r.code === "recipeInvalid" && r.severity === "hard" && r.path === "recipes/bad-used@1.json"), true);
+  assert.equal(load.report.some((r) => r.code === "recipeOverBudget" && r.severity === "hard" && r.path === "recipes/"), true);
+});
+
+test("RE1c2 recipeExportDeferred guard: exportRecipeRows, buildGame and gameZip refuse recipe objects and never ship recipes/", async () => {
+  assert.equal(shipped("recipes/moss-crate@1.json"), false);
+  const files = cloneDemo();
+  files["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
+  objsOf(files).push({ id: "mc-1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1" } });
+  const rows = exportRecipeRows(files);
+  assert.equal(rows.length === 1 && rows[0]?.code === "recipeExportDeferred" && rows[0]?.severity === "hard", true);
+  const text: Record<string, string> = {};
+  for (const [k, v] of Object.entries(files)) {
+    text[k] = JSON.stringify(v);
+  }
+  const store = memoryStore();
+  for (const [k, v] of Object.entries(text)) {
+    await store.write(`${prefix(PID)}${k}`, v);
+  }
+  const built = await buildGame(store, PID, async () => "");
+  assert.equal(built.ok, false);
+  if (!built.ok) {
+    assert.equal(built.lines.some((l) => l.includes("recipeExportDeferred")), true);
+  }
+  const fakePlay = { "build.json": `{\n  "commit": "${"a".repeat(40)}",\n  "node": "v24",\n  "files": {}\n}\n`, "index.html": '<canvas id="board"></canvas>' };
+  await assert.rejects(gameZip(fakePlay, text, {}), /recipeExportDeferred/);
+});
diff --git a/tools/export/game.ts b/tools/export/game.ts
index 8720781..ee588d6 100644
--- a/tools/export/game.ts
+++ b/tools/export/game.ts
@@ -1,6 +1,6 @@
 import { FILES } from "../play-stage/game.ts";
 import { zipStore } from "./zip.ts";
-export const KEEP_OUT = ["notes/", "sprite-recipes/"];
+export const KEEP_OUT = ["notes/", "sprite-recipes/", "recipes/"];
 export const shipped = (path: string): boolean => path.endsWith(".json") && !path.split("/").includes(".deleted") && !KEEP_OUT.some((pre) => path.startsWith(pre));
 export const filesModule = (text: Readonly<Record<string, string>>): string => `export default {\n${Object.entries(text).filter(([path]) => shipped(path)).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, body]) => `${JSON.stringify(path)}: ${body}`).join(",\n")}\n};\n`;
 export function markPage(html: string): string {
@@ -8,7 +8,21 @@ export function markPage(html: string): string {
   return html.replace(`<canvas id="board">`, `<canvas id="board" data-game="${FILES}">`);
 }
 const sha256 = async (data: Uint8Array): Promise<string> => [...new Uint8Array(await crypto.subtle.digest("SHA-256", data.slice()))].map((b) => b.toString(16).padStart(2, "0")).join("");
+function hasRecipeObject(text: Readonly<Record<string, string>>): boolean {
+  for (const [path, body] of Object.entries(text)) {
+    if (!shipped(path) || !path.startsWith("maps/")) continue;
+    let parsed: unknown;
+    try { parsed = JSON.parse(body); } catch { continue; }
+    if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as Record<string, unknown>)["objects"])) continue;
+    const objs = (parsed as Record<string, unknown>)["objects"] as unknown[];
+    if (objs.some((o) => typeof o === "object" && o !== null && Object.hasOwn(o, "recipe") && (o as Record<string, unknown>)["recipe"] !== undefined)) return true;
+  }
+  return false;
+}
 export async function gameZip(play: Readonly<Record<string, string>>, text: Readonly<Record<string, string>>, assets: Readonly<Record<string, Uint8Array>>): Promise<Uint8Array> {
+  if (hasRecipeObject(text)) {
+    throw new Error("Can't build: recipeExportDeferred");
+  }
   const raw = play["build.json"];
   if (raw === undefined) throw new Error("Can't build: build.json");
   const commit = /\n {2}"commit": "([0-9a-f]{40})",\n/.exec(raw)?.[1];
diff --git a/tools/maker/export.ts b/tools/maker/export.ts
index c22e479..df6b6ac 100644
--- a/tools/maker/export.ts
+++ b/tools/maker/export.ts
@@ -1,6 +1,7 @@
 import { prefix } from "../../src/editor/project/home.ts";
 import { emptyBoard, playLine, poolLines, stageNames, testGate } from "../../src/editor/project/test-gate.ts";
 import { readProject } from "../../src/project/load/index.ts";
+import { exportRecipeRows } from "../../src/project/read/index.ts";
 import { gameZip } from "../export/game.ts";
 import { openProject } from "../play-stage/project.ts";
 import { assetRows } from "./asset-check.ts";
@@ -25,7 +26,7 @@ export async function buildGame(store: MakerStore, id: string, get: (path: strin
   if (!parsed.ok) return { ok: false, lines: [parsed.message] };
   const load = readProject(parsed.files);
   const rows = await assetRows(store, prefix(id), parsed.files);
-  const gate = testGate([...load.report, ...rows], load.readOnly, stageNames(load), poolLines(load));
+  const gate = testGate([...load.report, ...rows, ...exportRecipeRows(parsed.files)], load.readOnly, stageNames(load), poolLines(load));
   if (!gate.allowed) return { ok: false, lines: gate.lines };
   const opened = openProject(parsed.files);
   if (opened.docs === null) return { ok: false, lines: [playLine(opened.error)] };
```
