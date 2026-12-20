# Step M1-1e: Empty project starter-pack and recipe access, lazy copy (Part 1, Item 1, slice e)

**Done means:** a new Empty project is still created lean: its saved files are exactly the Empty template's (project.json, one map, one stage, one setup, the catalogue slice), with no `assets/` and no `recipes/`. Inside that Empty project the Stage drawers offer the built-in starter art from the app bundle (the demo template's art, already shipped with the maker): the Paint tool and the tile sheet paint the starter terrain, and the Objects picker lists the starter baked objects (oak-400-32, house-red-32, oak-417-32) and the starter recipe object (Moss Crate), each with its picture. Nothing is copied into the project until the creator first uses an item. On the first paint stroke in an Empty project with no ground tileset, the starter tileset's AssetMeta is copied into `project.assets` and the map gets the demo's ground layer; on the first placement of a starter baked object its AssetMeta is copied; on the first placement of a starter recipe its recipe doc is copied. The same save that writes that edit also writes the copied picture bytes into `assets/<assetId>.png`, byte-identical to the pack, together with the lazily added project.json meta and recipe docs, in one commit. After that the Empty project is self-contained: save and reload draw the same board, the reader opens it with no hard rows, and only items actually used are stored (an Undo keeps a copied file that is no longer used, which stays a valid, unreferenced asset or recipe). Undo and Redo revert and re-apply the paint or placement through the existing `MakerCommand` history, with 0 `#app` writes. Demo projects and every non-Empty project behave exactly as before: the starter pack is offered only to projects that carry the Empty template's stage id. The Empty map stays 1x1 as on main; growing Empty to a normal blank grid is an open plan question (UX and Data & Save Keeper) and is not part of this step. The M1-1a2 persistent stage DOM and dirty-cell patching, the M1-1b camera, the M1-1c selection and `MakerCommand` Undo/Redo (`MAX_UNDO = 50`, Studio Sheet Back), the M1-1d unified hit-testing, the action `gate` and the save flushes before Test, Export and stage switch are unchanged. With 4 new tests in `tests/tools/m1-1e-starter.test.ts` (FLOOR `1473` -> `1477`), 274 counted numstat lines (+256 -18) in the EA trial.

## Scope & layer rules

- **Starter pack (`tools/maker/starter.ts`, new):** the starter pack is the demo template already bundled with the maker; no new pack field and no stored pack reference are added to project files. `setStarter(demo, pictures)` is called once when Home loads the templates. `starterEmpty(files)` is true when the files hold `stages/stage_01JDEM00000000000000000003.json` (stampNew keeps stage ids, so every Empty project and its copies carry it; Demo does not). The module lists starter baked objects and recipes, serves starter pictures as blob URLs for drawing, adds asset meta or recipe text to the in-memory files on first use, and finds the starter picture bytes that the store still lacks.
- **Stage (`tools/maker/stage.ts`):** the Objects picker adds starter baked objects and starter recipes that the project does not own yet. Footprints and recipe drawing read the starter recipe docs for listing only; they are not written until placement. `s:put` calls `starterPlace` before `commitMap`. Both paint paths (a paint stroke and tile-sheet painting) go through `painted`, which applies `starterGround` first. The Stage save (`writeMap` and `writeParts`) goes through `starterSave`, which adds missing starter picture bytes and, for an Empty project, plans the JSON writes against the stored tree, so copied project.json meta and recipes are saved even when the in-memory files already hold them. Paint stays a draft until Done or leaving the paint tool, and the existing flush before Test, Export and stage switch is unchanged.
- **Pictures (`tools/maker/map-pictures.ts`, `tools/maker/recipe-pictures.ts`):** for an Empty project, pictures not in the store are loaded from the starter pack, and asset meta falls back to the starter meta. Starter blob URLs are kept across picture reloads. Other projects draw as before.
- **Home (`tools/maker/home.ts`):** one line, `setStarter(demo, pics.demo)`, after the templates load.
- **Undo:** history snapshots hold the map (and stage) only, as before. Undo removes the painted tiles or the placed object from the board; the copied files stay in the project, unused and valid.
- **Layer rules:** the maker only authors data and the engine runs the rules; `src/core/`, `src/sim/` and `src/editor/` are untouched. `tools/maker/*.ts` must not contain `kind === ` (P2) and must not contain the More or Play glyphs (F1). Starter JSON is read through `parseProject`, so the maker keeps one `JSON.parse`.

## Out of scope / do not touch

- Growing the Empty template from 1x1 to a normal blank grid, and adding a ground layer to the template: open UX / Data & Save Keeper question, not this step. `data/templates/` is unchanged.
- Starter units, NPCs and enemies: Empty projects have no units, so Test and Export still show the existing "Place a unit on this stage to test it." until a unit exists. Adding starter units is not part of this step.
- The house-red-32 starter object is 2 tiles wide and cannot fit the 1x1 Empty map; it is listed but cannot be placed there. This follows from the 1x1 size above.
- Fantasy and Neon packs, the shared searchable drawer, Sprite Studio, Effect Designer and Build game.
- M1-1f and M1-1g.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1e builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `3ffc420` |
| `tests/tools/m1-1e-starter.test.ts` | A | `c42ecff` |
| `tools/maker/home.ts` | M | `ade2298` |
| `tools/maker/map-pictures.ts` | M | `ce88e25` |
| `tools/maker/recipe-pictures.ts` | M | `7433a51` |
| `tools/maker/stage.ts` | M | `2dd4935` |
| `tools/maker/starter.ts` | A | `6852e3b` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

`tests/tools/m1-1e-starter.test.ts` has 4 tests:
1. Starter pack: an Empty template is detected and Demo is not; starter baked objects (3) and the moss-crate recipe are listed only for Empty; Demo files are returned unchanged.
2. Lazy copy: a first paint copies only the tileset meta and adds one ground layer, and repeating it changes nothing; placing oak copies only the oak meta; placing the recipe copies only the recipe text; Demo files are never changed.
3. Starter bytes: only listed starter pictures missing from the store are returned, with the pack's byte length; none once stored; none for Demo.
4. Wiring: Home calls `setStarter(demo, pics.demo)`; both Stage saves call `starterSave`; no `tools/maker/*.ts` has the forbidden glyphs or `kind === `.

## Base

- Build on main `8545e15dbf9f485ded2547fd7652a30429f822b5` (FLOOR 1473). Current `origin/main` is that commit, a docs-only child of `1bdc1087222a2cdcce447783b72af7787e8f16b7` (the M1-1d merge, PR #182) that adds the M1-1d QA kit review, branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1e kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1e.md` and cut `step/m1-1e-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `e0684f9d`, tree `57dc5dc7` on `8545e15d`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 2478883..3ffc420 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1473
+1477
diff --git a/tests/tools/m1-1e-starter.test.ts b/tests/tools/m1-1e-starter.test.ts
new file mode 100644
index 0000000..c42ecff
--- /dev/null
+++ b/tests/tools/m1-1e-starter.test.ts
@@ -0,0 +1,79 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { setStarter, starterBytes, starterEmpty, starterFiles, starterGround, starterObjects, starterPlace, starterRecipeDoc, starterRecipes } from "../../tools/maker/starter.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const load = (name: string): { text: Record<string, string>; pics: Record<string, Uint8Array> } => {
+  const base = join(root, "data/templates", name + ".tileproj"), text: Record<string, string> = {}, pics: Record<string, Uint8Array> = {};
+  const walk = (dir: string, pre: string): void => {
+    for (const e of readdirSync(dir, { withFileTypes: true })) {
+      const p = join(dir, e.name), rel = pre + e.name;
+      if (e.isDirectory()) {
+        walk(p, rel + "/");
+      } else if (e.name.endsWith(".png")) {
+        pics[rel] = new Uint8Array(readFileSync(p));
+      } else {
+        text[rel] = readFileSync(p, "utf8");
+      }
+    }
+  };
+  walk(base, "");
+  return { text, pics };
+};
+const demo = load("demo"), empty = load("empty");
+setStarter(demo.text, demo.pics);
+const obj = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null ? v as Record<string, unknown> : {});
+const assets = (files: Record<string, string>): string[] => Object.keys(obj(obj(JSON.parse(files["project.json"] ?? "{}"))["project"])["assets"] ?? {}).sort();
+
+test("M1-1e starter pack: Empty is detected, Demo is not; starter baked objects and recipes are listed only for Empty", () => {
+  assert.equal(starterEmpty(empty.text), true);
+  assert.equal(starterEmpty(demo.text), false);
+  const objs = starterObjects(empty.text).map((o) => o.id).sort();
+  assert.deepEqual(objs, ["asset_07aac8f778572536", "asset_4e35d3f410735c07", "asset_fdf4ea322976111f"]);
+  assert.deepEqual(starterObjects(demo.text), []);
+  assert.deepEqual(Object.keys(starterRecipes(empty.text)), ["recipes/moss-crate@1.json"]);
+  assert.deepEqual(Object.keys(starterFiles(demo.text)).sort(), Object.keys(demo.text).sort());
+  assert.equal(starterRecipeDoc(demo.text, "recipes/none@1.json"), undefined);
+});
+
+test("M1-1e lazy copy: first paint copies only the tileset meta and adds the ground layer; placing copies only that object or recipe", () => {
+  const map = obj(JSON.parse(empty.text["maps/map_01JDEM00000000000000000002.json"] ?? "{}"));
+  assert.deepEqual(assets(empty.text), []);
+  const g = starterGround(empty.text, map);
+  assert.deepEqual(assets(g.files), ["asset_1acb525986a436a3"]);
+  assert.equal((g.map["layers"] as unknown[]).length, 1);
+  assert.deepEqual(starterGround(g.files, g.map).files, g.files);
+  const oak = starterPlace(g.files, "asset_07aac8f778572536", null);
+  assert.deepEqual(assets(oak), ["asset_07aac8f778572536", "asset_1acb525986a436a3"]);
+  assert.equal(Object.hasOwn(oak, "recipes/moss-crate@1.json"), false);
+  const rec = starterPlace(oak, "recipe:moss-crate@1", "moss-crate@1");
+  assert.equal(rec["recipes/moss-crate@1.json"], demo.text["recipes/moss-crate@1.json"]);
+  assert.deepEqual(assets(rec), assets(oak));
+  assert.deepEqual(starterGround(demo.text, map).files, demo.text);
+  assert.equal(starterPlace(demo.text, "asset_07aac8f778572536", null), demo.text);
+});
+
+test("M1-1e starter bytes: only listed starter pictures the store lacks are written", async () => {
+  const g = starterGround(empty.text, obj(JSON.parse(empty.text["maps/map_01JDEM00000000000000000002.json"] ?? "{}")));
+  const have = new Set<string>();
+  const store = { readBlob: async (p: string) => (have.has(p) ? new Uint8Array(1) : null) } as unknown as Parameters<typeof starterBytes>[0];
+  const miss = await starterBytes(store, "p/", g.files);
+  assert.deepEqual(miss.map((m) => m.path), ["assets/asset_1acb525986a436a3.png"]);
+  assert.equal(miss[0]?.bytes.length, demo.pics["assets/asset_1acb525986a436a3.png"]?.length);
+  have.add("p/assets/asset_1acb525986a436a3.png");
+  assert.deepEqual(await starterBytes(store, "p/", g.files), []);
+  assert.deepEqual(await starterBytes(store, "p/", demo.text), []);
+});
+
+test("M1-1e wiring: templates feed the starter pack; saves write starter bytes; no banned glyphs or kind checks", () => {
+  assert.equal(readFileSync(join(root, "tools/maker/home.ts"), "utf8").includes("setStarter(demo, pics.demo)"), true);
+  assert.equal(readFileSync(join(root, "tools/maker/stage.ts"), "utf8").split("await starterSave(").length - 1, 2);
+  for (const f of readdirSync(join(root, "tools/maker")).filter((n) => n.endsWith(".ts"))) {
+    const src = readFileSync(join(root, "tools/maker", f), "utf8");
+    assert.equal(/\u22ef|\u25b6/.test(src), false, f);
+    assert.equal(src.includes("kind === "), false, f);
+  }
+});
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 67055a5..ade2298 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -26,6 +26,7 @@ import { forgetMount, mountHtml, noteHtml, studioBack, studioOpen } from "./stud
 import { dropStage, keptStage, patchStage, type Node as PatchNode } from "./grid-patch.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
 import { loadPictures } from "./map-pictures.ts";
+import { setStarter } from "./starter.ts";
 import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
 import { startMatch } from "../play-stage/page.ts";
 import { ENGINE_VERSION } from "../../src/index.ts";
@@ -444,6 +445,7 @@ async function boot(): Promise<void> {
     const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
     const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files.filter((f) => typeof f !== "string" || !templatePicture(f))) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
     for (const path of body.files.filter((f): f is string => typeof f === "string" && templatePicture(f))) pics[path.includes("/demo.tileproj/") ? "demo" : "empty"][path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = await bytesOf(path);
+    setStarter(demo, pics.demo);
     templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
   } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
 }
diff --git a/tools/maker/map-pictures.ts b/tools/maker/map-pictures.ts
index ecab083..ce88e25 100644
--- a/tools/maker/map-pictures.ts
+++ b/tools/maker/map-pictures.ts
@@ -7,7 +7,10 @@ import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
 import { readPicture } from "../play-stage/picture.ts";
 import { parseProject } from "./project-files.ts";
 import type { MakerStore } from "./store.ts";
+import { starterIds, starterEmpty, starterKept, starterMetaIn, starterUrl } from "./starter.ts";
 type Obj = Record<string, unknown>;
+/** No ground tileset on the map: chips keep their tone fill. */
+const NO_TILESET = "";
 type Pic = { readonly url: string; readonly w: number; readonly h: number };
 /** app.css `.cell` is 48 CSS px; a cell's pictures scale to it. */
 const CELL_CSS = 48;
@@ -24,7 +27,13 @@ export async function loadPictures(store: MakerStore, folder: string, files: Doc
     if (blob === null || pic === null || !pic.ok) continue;
     out[id] = { url: url(blob), w: pic.w, h: pic.h };
   }
-  for (const old of Object.values(pics).filter((p) => p.url.startsWith("blob:"))) URL.revokeObjectURL(old.url);
+  for (const id of starterEmpty(files) ? starterIds() : []) {
+    const got = Object.hasOwn(out, id) ? null : starterUrl(id), pic = got === null ? null : readPicture(got.bytes);
+    if (got !== null && pic !== null && pic.ok) {
+      out[id] = { url: got.url, w: pic.w, h: pic.h };
+    }
+  }
+  for (const old of Object.values(pics).filter((p) => p.url.startsWith("blob:") && !starterKept(p.url))) URL.revokeObjectURL(old.url);
   pics = out;
   return Object.keys(out).length;
 }
@@ -37,30 +46,30 @@ export function cellPictures(files: ProjectFiles, map: Obj, c: number, r: number
   if (Object.keys(pics).length === 0) return "";
   const manifest = files["project.json"], cell = cellOf(manifest, map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(manifest), cols = typeof map["cols"] === "number" ? map["cols"] : 0;
   const draw = (id: string, n: number | null | undefined, cls: string): string => {
-    const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cell);
+    const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cell);
     return pic === undefined || asset === null || typeof n !== "number" ? "" : frame(pic, asset.sheet, n, kx, ky, cls);
   };
   const tiles = (above: boolean): string => layersOf(map).map((l) => (l.visible && l.aboveUnits === above ? draw(l.tileset ?? "", l.tiles[r * cols + c], "pic") : "")).join("");
   const unit = unitId === null ? undefined : Object.values(files).find((d) => isObj(d) && d["id"] === unitId && typeof d["sprite"] === "string"), sprite = isObj(unit) && typeof unit["sprite"] === "string" ? unit["sprite"] : "";
-  const pic = Object.hasOwn(pics, sprite) ? pics[sprite] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, sprite) ? bag[sprite] : undefined, sprite, pic.w, pic.h, cell), pick = asset === null ? null : pickClip(asset, "idle", "S");
+  const pic = Object.hasOwn(pics, sprite) ? pics[sprite] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, sprite) ? bag[sprite] : starterMetaIn(files, sprite), sprite, pic.w, pic.h, cell), pick = asset === null ? null : pickClip(asset, "idle", "S");
   return `${tiles(false)}${pick === null ? "" : draw(sprite, pick.clip?.frames[0] ?? pick.frame, "tall")}${tiles(true)}`;
 }
 /** A Paint chip's swatch in a tileset game (UX U4): the type's full tile (mask 255, frame 0) at 28 px. "" when the ground layer has no loaded tileset or no cell for the type: the chip keeps its tone fill. */
 export function chipPicture(files: ProjectFiles, map: Obj, type: string): string {
-  const id = layersOf(map).find((layer) => layer.tileset !== null)?.tileset ?? "", bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : undefined;
+  const id = layersOf(map).find((layer) => layer.tileset !== null)?.tileset ?? NO_TILESET, bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : (Object.hasOwn(bag, id) ? undefined : starterMetaIn(files, id));
   const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
   return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
 }
 /** An object art chip's swatch: the sprite's frame 0 fitted into 28 px. "" while its picture isn't loaded. */
 export function artPicture(files: ProjectFiles, map: Obj, id: string): string {
-  const bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cellOf(files["project.json"], map));
+  const bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cellOf(files["project.json"], map));
   const k = asset === null ? 0 : SWATCH / Math.max(asset.sheet.fw, asset.sheet.fh);
   return asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, k, k, "sw");
 }
 /** A placed object's picture in its `at` cell (F4b2): frame 0, foot at the bottom-centre of the footprint's bottom row, moved by its nudge (art px, y down). */
 export function objectPicture(files: ProjectFiles, map: Obj, id: string, wide: number, nudge: { readonly x: number; readonly y: number }): string {
   const cell = cellOf(files["project.json"], map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined;
-  const asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cell);
+  const asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cell);
   const art = asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, kx, ky, "tall obj");
   return art.replace(' style="', ` style="margin-left:${((wide - 1) * CELL_CSS) / 2 + nudge.x * kx}px;margin-bottom:${-nudge.y * ky}px;`);
 }
diff --git a/tools/maker/recipe-pictures.ts b/tools/maker/recipe-pictures.ts
index cf22df7..7433a51 100644
--- a/tools/maker/recipe-pictures.ts
+++ b/tools/maker/recipe-pictures.ts
@@ -3,6 +3,7 @@ import type { PlacedRecipe } from "../../src/editor/stage/objects.ts";
 import { encodePngDataUrl } from "../../src/editor/stage/recipe-art.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
 import { recipePathOf, resolveRecipeTile } from "../../src/project/read/recipe.ts";
+import { starterRecipeDoc } from "./starter.ts";
 import { cellOf } from "../play-stage/art.ts";
 
 type Obj = Record<string, unknown>;
@@ -30,7 +31,7 @@ function urlOf(key: string, baked: BakedRecipe): string {
 function bakeFor(files: ProjectFiles, map: Obj, rec: PlacedRecipe): { readonly baked: BakedRecipe; readonly url: string } | null {
   const path = recipePathOf(rec.ref);
   if (path === null) return null;
-  const doc = files[path];
+  const doc = starterRecipeDoc(files, path);
   if (!isObj(doc)) return null;
   const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
   const tile = resolveRecipeTile(map, project["settings"]);
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 15fd68f..2dd4935 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -16,7 +16,9 @@ import { cachedProject, parseProject } from "./project-files.ts";
 import type { StageSnap } from "./studio.ts";
 import { rulesOpen, rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
-import { commitWrites, readTree, type MakerStore } from "./store.ts";
+import { commitWrites, readTree, type MakerStore, type Write } from "./store.ts";
+import { starterFiles, starterBytes, starterEmpty, starterGround, starterObjects, starterPlace } from "./starter.ts";
+import { recipeDocsOf as recipeDocsStarter } from "../../src/editor/stage/recipe-art.ts";
 import { icon } from "./icons.ts";
 import { artPicture, cellPictures, chipPicture, objectPicture } from "./map-pictures.ts";
 import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
@@ -108,11 +110,20 @@ function tileId(map: Obj, c: number, r: number): string {
 function live(files: DocText): Obj | null {
   if (sess.draft !== null) return sess.draft; if (sess.path === null) return null; const parsed = parseProject(files); if (!parsed.ok) return null; const doc = parsed.files[sess.path]; return isObj(doc) ? structuredClone(doc) as Obj : null;
 }
+/** M1-1e: the writes for a Stage save; in an Empty project the lazily copied starter asset meta, recipe docs and picture bytes are saved in the same commit, even when the map itself is unchanged. */
+async function starterSave(io: Io, files: DocText, next: DocText, rev: number, writes: readonly { readonly path: string; readonly text: string }[]): Promise<Write[]> {
+  const bytes = await starterBytes(io.store, prefix(io.id), files);
+  if (bytes.length === 0 && !starterEmpty(files)) {
+    return [...writes];
+  }
+  const stored = await readTree(io.store, prefix(io.id)), plan = planSave(stored, next, rev, io.now);
+  return [...bytes, ...(plan.ok ? plan.writes : writes)];
+}
 async function writeMap(io: Io, files: DocText, rev: number, map: Obj): Promise<Saved> {
   if (sess.path === null) return { ok: false, error: "writeFailed", message: "Can't open this stage", files, rev, dirty: true };
   const next = { ...files, [sess.path]: JSON.stringify(map) }, plan = planSave(files, next, rev, io.now);
   if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
-  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes);
+  const wrote = await commitWrites(io.store, prefix(io.id), await starterSave(io, files, next, rev, plan.writes));
   if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
   const same = sess.draft === map; if (same) { sess.draft = null; sess.painting = null; sess.label = ""; sess.note = null; }
   return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: !same };
@@ -121,7 +132,7 @@ async function writeParts(io: Io, files: DocText, rev: number, parts: Readonly<R
   const next = { ...files }; for (const [path, doc] of Object.entries(parts)) next[path] = JSON.stringify(doc);
   const plan = planSave(files, next, rev, io.now);
   if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
-  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes);
+  const wrote = await commitWrites(io.store, prefix(io.id), await starterSave(io, files, next, rev, plan.writes));
   if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
   return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: false };
 }
@@ -169,7 +180,9 @@ function objectArt(got: Got): Chip[] {
   }
   const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && meta["clips"] === undefined && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
   const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
-  return [...assets, ...recipes];
+  const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: o.label, tone: "other", pic: artPicture(got.parsed, got.map, o.id) }));
+  const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
+  return [...assets, ...extra, ...recipes, ...more];
 }
 /** A blocking object may not stand on a closed tile, a unit or a link (the maker's own check; the grid rule is objectFits). */
 const busyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => closedType(got.slice, tileId(got.map, cell.c, cell.r)) || placed.some((item) => same(item, cell)) || linkOn(got.stage, cell.c, cell.r) !== null;
@@ -180,7 +193,7 @@ function ghostOf(got: Got): { readonly at: Cell; readonly w: number; readonly h:
 }
 const artFootprint = (got: Got, id: string): { readonly w: number; readonly h: number } => {
   const ref = recipeRefOfChip(id);
-  return ref === null ? footprintFor(id) : recipeDocsOf(got.parsed).find((r) => r.ref === ref)?.footprint ?? ONE_CELL;
+  return ref === null ? footprintFor(id) : recipeDocsStarter(starterFiles(got.parsed)).find((r) => r.ref === ref)?.footprint ?? ONE_CELL;
 };
 function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
@@ -191,6 +204,11 @@ function objectsHtml(got: Got, others: boolean): string {
   }
   return objectsSheet(sess.aim, others, art, sess.art, "");
 }
+/** M1-1e: a paint stroke map; in an Empty project with no ground tileset the starter tileset is copied (in memory) and its ground layer added first. */
+function painted(host: Host, map: Obj, cells: readonly Cell[], type: string, project: unknown): { readonly files: DocText; readonly map: Obj } {
+  const ground = starterGround(host.files, map), files = ground.files, root = parseProject(files);
+  return { files, map: retile(paintCells(ground.map, cells, type), root.ok ? root.files["project.json"] : project) };
+}
 async function commitMap(io: Io, host: Host, map: Obj, prior: Obj): Promise<StageOut> {
   if (sess.path === null) {
     return { ...host, banner: "Can't open this map", leave: false, test: false };
@@ -524,8 +542,9 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       if (sess.draft === null) {
         recordEdit(sess, structuredClone(map) as Obj, "paint");
       }
-      sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = pickSel(got, placed, cell); sess.sheet = null;
-      return { ...host, dirty: true, leave: false, test: false };
+      const stroke = painted(host, map, [cell], sess.painting, got.parsed["project.json"]);
+      sess.draft = stroke.map; sess.note = null; sess.sel = pickSel(got, placed, cell); sess.sheet = null;
+      return { ...host, files: stroke.files, dirty: true, leave: false, test: false };
     }
     if (sess.tool === "objects" && sess.aim === null) return objectTap(got, placed, cell, host, io);
     if (sess.tool !== null) return aimTool(got, placed, cell, host);
@@ -557,7 +576,8 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     if (io.bytes === undefined || !objectFits(got.map, at, fp, PLACE_BLOCKS, null, busyAt(got, placed))) return kept(host);
     sess.ghost = null;
     const id = `obj_${ulid(Date.parse(io.now), io.bytes())}`;
-    return commitMap(io, host, ref === null ? addObject(got.map, id, sess.art, at, fp, PLACE_BLOCKS) : addRecipeObject(got.map, id, ref, at, fp, PLACE_BLOCKS), got.map);
+    const art = sess.art;
+    return commitMap(io, { ...host, files: starterPlace(host.files, art, ref) }, ref === null ? addObject(got.map, id, art, at, fp, PLACE_BLOCKS) : addRecipeObject(got.map, id, ref, at, fp, PLACE_BLOCKS), got.map);
   }
   const row = openRow(got);
   if (act === "s:obj-blocks" && row !== null) {
@@ -599,8 +619,12 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     if (row === undefined || sess.sheet === null) return kept(host);
     const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
     if (sess.painting === null) recordEdit(sess, structuredClone(map) as Obj, "paint");
-    sess.painting = row.id; sess.label = row.label; sess.draft = retile(paintCells(map, [sess.sheet], row.id), got.parsed["project.json"]); sess.note = null; sess.sel = sess.sheet === null ? null : pickSel(got, placed, sess.sheet); sess.sheet = null;
-    return { ...host, dirty: true, leave: false, test: false };
+    sess.painting = row.id;
+    sess.label = row.label;
+    const first = painted(host, map, [sess.sheet], row.id, got.parsed["project.json"]);
+    sess.draft = first.map;
+    sess.note = null; sess.sel = sess.sheet === null ? null : pickSel(got, placed, sess.sheet); sess.sheet = null;
+    return { ...host, files: first.files, dirty: true, leave: false, test: false };
   }
   const here = (): Mark | null => sess.sheet === null ? null : placed.find((item) => sess.sheet !== null && same(item, sess.sheet)) ?? null;
   if (act === "s:place:spawn" && sess.sheet !== null) { const at = sess.sheet; sess.sheet = null; return commitStage(io, host, addSpawn(got.stage, at), got.stage); }
diff --git a/tools/maker/starter.ts b/tools/maker/starter.ts
new file mode 100644
index 0000000..6852e3b
--- /dev/null
+++ b/tools/maker/starter.ts
@@ -0,0 +1,123 @@
+/** M1-1e: the built-in starter pack (the demo template's art) offered to Empty projects, copied into the project only on first use. */
+import type { DocText } from "../../src/editor/project/home.ts";
+import type { MakerStore } from "./store.ts";
+import { recipePathOf } from "../../src/project/read/recipe.ts";
+import { parseProject } from "./project-files.ts";
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+/** The Empty template's stage id; stampNew keeps stage ids, so every Empty project (and its copies) has this stage. */
+const EMPTY_STAGE = "stages/stage_01JDEM00000000000000000003.json";
+const PROJECT = "project.json", NO_URL = "", NO_TEXT = "";
+let docs: DocText = {}, pics: Readonly<Record<string, Uint8Array>> = {}, urls: Record<string, string> = {};
+function parse(text: string | undefined): Obj | null {
+  if (text === undefined) {
+    return null;
+  }
+  const got = parseProject({ "doc.json": text }), v = got.ok ? got.files["doc.json"] : null;
+  return isObj(v) ? v : null;
+}
+function assetsIn(root: Obj | null): Obj {
+  const p = root !== null && isObj(root["project"]) ? root["project"] : {};
+  return isObj(p["assets"]) ? p["assets"] : {};
+}
+/** Called once when the maker loads its templates: the demo template's text files and picture bytes. */
+export function setStarter(demo: DocText, pictures: Readonly<Record<string, Uint8Array>>): void {
+  docs = demo;
+  pics = pictures;
+}
+export const starterEmpty = (files: Readonly<Record<string, unknown>>): boolean => Object.hasOwn(files, EMPTY_STAGE);
+const starterAssets = (): Obj => assetsIn(parse(docs[PROJECT]));
+/** Starter asset meta by id (tileset and sprites), for drawing art the project has not copied yet. */
+export function starterMeta(id: string): unknown {
+  const bag = starterAssets();
+  return Object.hasOwn(bag, id) ? bag[id] : undefined;
+}
+/** A blob URL for a starter picture, made once. */
+export function starterUrl(id: string): { readonly url: string; readonly bytes: Uint8Array } | null {
+  const meta = starterMeta(id), ext = isObj(meta) && typeof meta["ext"] === "string" ? meta["ext"] : "png", bytes = pics["assets/" + id + "." + ext];
+  if (bytes === undefined) {
+    return null;
+  }
+  if (!Object.hasOwn(urls, id)) {
+    urls = { ...urls, [id]: URL.createObjectURL(new Blob([new Uint8Array(bytes)])) };
+  }
+  return { url: urls[id] ?? NO_URL, bytes };
+}
+export const starterIds = (): string[] => Object.keys(starterAssets()).filter((id) => starterUrl(id) !== null);
+/** Starter recipe docs (path -> text) the project does not have. */
+export function starterRecipes(files: Readonly<Record<string, unknown>>): DocText {
+  const out: Record<string, string> = {};
+  for (const [path, text] of Object.entries(docs)) {
+    if (path.startsWith("recipes/") && !Object.hasOwn(files, path)) {
+      out[path] = text;
+    }
+  }
+  return out;
+}
+/** A recipe doc for drawing: the project's own, else the starter pack's. */
+export function starterRecipeDoc(files: Readonly<Record<string, unknown>>, path: string): unknown {
+  if (Object.hasOwn(files, path)) return files[path];
+  return starterEmpty(files) ? parse(docs[path]) : undefined;
+}
+/** Starter baked objects for the Objects picker: sprite art with no clips, not already in the project. */
+export function starterObjects(files: Readonly<Record<string, unknown>>): { readonly id: string; readonly label: string }[] {
+  if (!starterEmpty(files)) return [];
+  const own = assetsIn(isObj(files[PROJECT]) ? files[PROJECT] : null);
+  return Object.entries(starterAssets()).flatMap(([id, meta]) => (isObj(meta) && ["sprite"].includes(String(meta["kind"])) && meta["clips"] === undefined && !Object.hasOwn(own, id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id }] : []));
+}
+const withAssets = (files: DocText, ids: readonly string[]): DocText => {
+  const root = parse(files[PROJECT]);
+  if (root === null || !isObj(root["project"]) || ids.length === 0) return files;
+  const have = assetsIn(root), add: Record<string, unknown> = {};
+  for (const id of ids) {
+    if (!Object.hasOwn(have, id) && starterMeta(id) !== undefined) {
+      add[id] = structuredClone(starterMeta(id));
+    }
+  }
+  if (Object.keys(add).length === 0) return files;
+  root["project"]["assets"] = { ...have, ...add };
+  return { ...files, [PROJECT]: JSON.stringify(root) };
+};
+/** M1-1e: picture bytes of starter assets that the files list in project.assets but the store does not have yet. */
+export async function starterBytes(store: MakerStore, folder: string, files: DocText): Promise<{ readonly path: string; readonly bytes: Uint8Array }[]> {
+  if (!starterEmpty(files)) return [];
+  const out: { path: string; bytes: Uint8Array }[] = [];
+  for (const id of Object.keys(assetsIn(parse(files[PROJECT])))) {
+    const got = starterUrl(id), meta = starterMeta(id);
+    if (got === null || !isObj(meta)) continue;
+    const ext = typeof meta["ext"] === "string" ? meta["ext"] : "png", path = "assets/" + id + "." + ext;
+    if ((await store.readBlob(folder + path)) === null) {
+      out.push({ path, bytes: got.bytes });
+    }
+  }
+  return out;
+}
+/** First paint in an Empty project with no ground tileset: copy the starter tileset meta and give the map its ground layer. */
+export function starterGround(files: DocText, map: Obj): { readonly files: DocText; readonly map: Obj } {
+  const demoMap = Object.keys(docs).filter((p) => p.startsWith("maps/")).map((p) => parse(docs[p])).find((m) => m !== null);
+  const ground = demoMap === undefined || demoMap === null || !Array.isArray(demoMap["layers"]) ? null : demoMap["layers"].find((l) => isObj(l) && typeof l["tileset"] === "string");
+  const layers = Array.isArray(map["layers"]) ? map["layers"] : [];
+  if (!starterEmpty(files) || !isObj(ground) || layers.some((l) => isObj(l) && typeof l["tileset"] === "string")) return { files, map };
+  const n = (typeof map["cols"] === "number" ? map["cols"] : 0) * (typeof map["rows"] === "number" ? map["rows"] : 0);
+  const layer = { ...structuredClone(ground), tiles: Array.from({ length: n }, () => null) };
+  return { files: withAssets(files, [String(ground["tileset"])]), map: { ...map, layers: [...layers, layer] } };
+}
+/** Placing a starter object or recipe in an Empty project: copy its asset meta or recipe doc into the in-memory files. */
+export function starterPlace(files: DocText, art: string, recipeRef: string | null): DocText {
+  if (!starterEmpty(files)) return files;
+  if (recipeRef === null) return withAssets(files, [art]);
+  const path = recipePathOf(recipeRef);
+  if (path === null || Object.hasOwn(files, path) || docs[path] === undefined) return files;
+  return { ...files, [path]: docs[path] ?? NO_TEXT };
+}
+/** The files plus the starter recipe docs an Empty project has not copied yet (parsed), for listing and footprints. */
+export function starterFiles<T>(files: Readonly<Record<string, T>>): Record<string, T | unknown> {
+  const out: Record<string, T | unknown> = { ...files };
+  if (!starterEmpty(files as DocText)) return out;
+  for (const [path, doc] of Object.entries(starterRecipes(files))) out[path] = parse(doc);
+  return out;
+}
+/** Starter meta for an asset an Empty project has not copied; undefined for other projects, so their drawing is unchanged. */
+export const starterMetaIn = (files: Readonly<Record<string, unknown>>, id: string): unknown => (starterEmpty(files) ? starterMeta(id) : undefined);
+/** True for a blob URL made for a starter picture, which stays alive across picture reloads. */
+export const starterKept = (url: string): boolean => Object.values(urls).includes(url);
```

## Verification

- `npm run green`: 1477 pass, 0 fail (FLOOR 1477); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 8545e15d`: 274 changed lines (+256 -18), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 8977: 37/37 ok (`SMOKE PASS`); HUD ungraded @390 and @360: 0 px differ outside the board between look on and off.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1477/0, and the folder keeps 0 entries.
- The reference diff applies with `git apply --check` on a clean `8545e15d` checkout and gives tree `57dc5dc7`.
- Chrome check of the built maker, headless, touch, at 390x844 and 360x800 (same results at both sizes):
  - New Empty project: saved files are catalogue/slice.json, the map, project.json, the setup and the stage; no `assets/`, no `recipes/`. Board is one floor cell with no picture.
  - Paint Floor, then leave the Paint tool: the cell draws the starter ground picture; saved files add `assets/asset_1acb525986a436a3.png` (66398 bytes) and the tileset meta in project.json.
  - Objects picker lists oak-400-32, house-red-32, oak-417-32 and Moss Crate. Because the 1x1 cell sits under the Objects sheet at default zoom, the check zooms to scale 2 while the sheet is open, which puts the cell above the sheet.
  - Place oak-400-32: tall oak picture 150x207 on the cell; saved files add `assets/asset_07aac8f778572536.png` (585 bytes). Undo: oak gone, ground stays, 0 `#app` writes, same grid node. Redo: oak back, 0 writes.
  - Undo the oak, place Moss Crate: tall recipe picture 57x81; saved files add `recipes/moss-crate@1.json` (929 bytes). Undo and Redo: 0 `#app` writes, Redo gives the same board.
  - Reload: Home shows Continue; reopening draws the same ground and Moss Crate (only the selection class differs); saved files unchanged.
  - Saved Empty project read by the reader: ok, no hard or warning rows (one info row, tileSizeDefault). Copied PNG and recipe bytes are identical to the demo template's.
  - Test on the Empty project: 0 console or page errors; Test shows the existing "Place a unit on this stage to test it." because an Empty project has no units (see Out of scope).
  - Demo project: Objects chips unchanged; camera padding 0px, margins left 51 / right 51 and top 134 / bottom 134 at 390, left 36 / right 36 and top 112 / bottom 112 at 360; Recentre pill 98.7x44; oak crown over cell 4,0 selects oak 4,2 (M1-1d); Test opens with Play HUD Recentre 88.9x48, not clipped; no overflow; 0 errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
