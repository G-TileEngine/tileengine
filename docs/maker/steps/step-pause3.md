# Step Pause Item 3: one-step code tidy (tools tsc to 0 and gated, recipe interpreter out of exported games, test temp-dir teardown, prune `ui-shell/mock-effects-v3/`)

**Done means:** `npx tsc -p tools/tsconfig.json --noEmit` exits 0 with no output (the TS18047 in `tools/effect-designer/page.ts` and the two TS7053 in `tools/maker/home.ts` are fixed) and `npm run green` runs that tools tsc through the new `typecheck:tools` script, so a tools regression fails green; the Maker site build writes a release play tree `play-game/<stamp>/` beside the Test tree `play-stage/<stamp>/`, where the seam module `tools/play-stage/placed-source.ts` is built from `tools/play-stage/placed-frozen.ts`, so the release tree and every game the Maker's Build game exports hold zero `src/art/*.js` and zero `recipe-objects.js`, while live Maker Test keeps the full recipe-object support unchanged; the release `play-game/<stamp>/build.json` is written by the same builder and its sha256 sums match the release files, deterministically; `tests/tools/export-11a.test.ts` removes its `s11a-play-` and `s11a-www-` temp folders, and the `apk-11b-*` folders and the stray `apk-build.json` left by `tests/tools/apk-11b.test.ts` and `tests/tools/apk.test.ts` are removed too, so `npm test` with `TMPDIR` pointed at an empty scratch folder leaves 0 entries; `ui-shell/mock-effects-v3/` (2 files, 2 lines) is deleted and `tools/f3c-trial/` and `tools/f3c-b-trial/` are untouched; all with 2 new tests in `tests/tools/pause3-release-export.test.ts` (FLOOR `1441` -> `1443`), 168 counted numstat lines (+147 -21) in the EA trial, `npm run green` 1443/0, tools tsc 0, Checks r1 7/7, b2s 37/37 ok, and all four permanent pins plus `gh-pages` `081c9b94` untouched.

## Scope & layer rules

- **tools tsc to 0 and gated (`tools/effect-designer/page.ts`, `tools/maker/home.ts`, `package.json`):**
  - `page.ts` redo: capture `const held = undone;` before the `await commit`, return if it is null, and read `held.entry` / `held.moves` (the module-level `let undone` can change across the `await`). `entry = heldEntry` uses a local `const heldEntry = held.entry;` taken after the null check. The edited long line also changes `?? 0` to `?? NO_REV` with a named `const NO_REV = 0;`, because check:diff Law 12 flags a bare literal right of `??` on a changed line. Behaviour is unchanged.
  - `tests/editor/effect-e7-carries.test.ts` asserts the page source text `redoGroup(docs, held.entry, held.moves,` instead of `undone.`.
  - `home.ts` `aimAt`: add `"behaviourId" in doc &&` before `typeof doc["behaviourId"] === "string"`.
  - `package.json`: add `"typecheck:tools": "tsc -p tools/tsconfig.json --noEmit"` and call `npm run typecheck:tools` in `green` right after `typecheck`.
- **Trim the recipe interpreter from exported games (`tools/play-stage/`, `tools/maker/`):**
  - New `tools/play-stage/placed-source.ts` (Test seam): re-exports `objectsWithRecipes` from `./recipe-objects.ts`. `tools/play-stage/board.ts` imports `objectsWithRecipes` from `./placed-source.ts`.
  - New `tools/play-stage/placed-frozen.ts` (release seam): same `objectsWithRecipes` shape, returns `{ objects: objectsOf(map, tile), assets: {}, pixels: new Map() }` from `./objects.ts`, and imports nothing from `recipe-objects.ts` or `src/art/`. RE1f export already bakes every used recipe into a frozen PNG `assetId`, so an exported game only draws `assetId` rows.
  - `tools/play-stage/build.ts`: `export const FROZEN = ["tools/play-stage/placed-source.ts", "tools/play-stage/placed-frozen.ts"] as const;` and a 5th parameter `game = false`. When `game` is true and the walk reaches `placed-source.ts`, it reads `placed-frozen.ts` instead but still writes it as `placed-source.js`, so `board.js` is byte-identical in both trees and the walk never reaches `recipe-objects.ts` or `src/art/`. Default calls are unchanged.
  - `tools/maker/build.ts`: after the Test tree, build `play-game/<stamp>/` with `playBuild(..., dev, true)` and remove stale stamp folders there, as for `play-stage/`.
  - `tools/maker/export.ts`: add `gameBase(url)`, which is `playBase(url)` with `/play-stage/` replaced by `/play-game/`. `playBase` is unchanged. `tools/maker/home.ts` Build game fetches from `gameBase(import.meta.url)`.
  - The release tree keeps `src/project/read/recipe.js` (the recipe reader, reached by other imports). The gate is zero `src/art/*.js` and zero `recipe-objects.js`.
  - QA requirement (a): the new test checks the release `build.json`: `commit` is the build sha, its keys are exactly the release files, every sha256 matches, and a second release build into an empty folder gives an identical tree.
  - QA requirement (b): the new test exports `data/templates/demo.tileproj` through `buildGame` with the release tree and asserts the zip has zero `src/art/*.js`, zero `recipe-objects.js` and no `placed-frozen.js`, holds `placed-source.js` and a baked `project/assets/asset_*.png`, has no `recipes/` in `project/files.js`, and its `build.json` sums match every entry; `buildGame` with the live Test tree still succeeds. Existing export tests (11a, RE1e, RE1f) stay green.
- **Temp-dir teardown (`tests/tools/export-11a.test.ts`, `tests/tools/apk-11b.test.ts`, `tests/tools/apk.test.ts`):**
  - `export-11a`: `after(() => rmSync(playDir, ...))` for the module-level `s11a-play-` folder, and `try/finally` around the `s11a-www-` folder in `apkOk`.
  - `apk-11b`: `dir()` records every `apk-11b-` folder it makes and an `after` hook removes them all (9 leaked before).
  - `apk.test`: the www test writes `apk-build.json` beside its temp folder, which lands in `TMPDIR`; its `finally` now removes that file too.
  - Gate: `TMPDIR=<empty scratch> npm test`, then the scratch folder holds 0 entries.
- **Prune `ui-shell/mock-effects-v3/`:** delete `effects-v3.css` and `js/fx-render.js` (2 counted lines). The `ui-shell/**` eslint ignore may stay.
- **Layer rules:** nothing game-specific enters `src/core/` or `src/sim/`; neither is touched. The maker only authors and packages data; the engine runs the rules.

## Out of scope / do not touch

- **`tools/f3c-trial/` and `tools/f3c-b-trial/` stay completely untouched.** They are live dependencies of 8 test files and `tools/export/debug-globals.ts`; retiring them is a later, separate split step.
- The APK demo export (`demoZip` in `tools/apk/build.ts`) still builds the Test play tree, so an APK made from it still carries the interpreter. Only the Maker's Build game reads the release tree in this step.
- The carried RE1f note (direct `gameZip` on invalid recipe JSON throws a raw JSON error) is not in this step.
- Do not touch `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The Pause Item 3 builder never publishes `gh-pages`.
- Rule 8 (one statement per line) and Law 12 (no bare literal right of `??`) apply to every line this step adds or changes; legacy multi-statement lines are fine until edited.

## Files

| File | Action | Blob |
|---|---|---|
| `package.json` | M | `6c78dd7` |
| `tests/FLOOR` | M | `1eb0c5e` |
| `tests/editor/effect-e7-carries.test.ts` | M | `74e8b73` |
| `tests/tools/apk-11b.test.ts` | M | `0e28494` |
| `tests/tools/apk.test.ts` | M | `59a388c` |
| `tests/tools/export-11a.test.ts` | M | `dec1d73` |
| `tests/tools/pause3-release-export.test.ts` | A | `95424f0` |
| `tools/effect-designer/page.ts` | M | `373f58a` |
| `tools/maker/build.ts` | M | `9f587a2` |
| `tools/maker/export.ts` | M | `744867f` |
| `tools/maker/home.ts` | M | `63e5836` |
| `tools/play-stage/board.ts` | M | `69abfbf` |
| `tools/play-stage/build.ts` | M | `765198a` |
| `tools/play-stage/placed-frozen.ts` | A | `b37f5af` |
| `tools/play-stage/placed-source.ts` | A | `1de5ef5` |
| `ui-shell/mock-effects-v3/effects-v3.css` | D | - |
| `ui-shell/mock-effects-v3/js/fx-render.js` | D | - |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Reference diff (EA trial `52812399`, tree `5006a37a`; full diff from main `182f17ff`)

```diff
diff --git a/package.json b/package.json
index c911d3b..6c78dd7 100644
--- a/package.json
+++ b/package.json
@@ -10,6 +10,7 @@
   "scripts": {
     "test": "node --test \"tests/**/*.test.ts\"",
     "typecheck": "tsc --noEmit -p tsconfig.json",
+    "typecheck:tools": "tsc -p tools/tsconfig.json --noEmit",
     "lint": "eslint --max-warnings 0 .",
     "deps": "depcruise src --config .dependency-cruiser.cjs",
     "check:state": "sh scripts/check-state.sh",
@@ -17,7 +18,7 @@
     "check:floor": "node scripts/check-floor.ts",
     "check:diff": "node scripts/check-diff.ts",
     "sim": "node scripts/sim.ts",
-    "green": "npm run check:floor && npm run typecheck && npm run lint && npm run deps && npm run check:state && npm run check:law && npm run check:diff"
+    "green": "npm run check:floor && npm run typecheck && npm run typecheck:tools && npm run lint && npm run deps && npm run check:state && npm run check:law && npm run check:diff"
   },
   "devDependencies": {
     "@types/node": "24.19.2",
diff --git a/tests/FLOOR b/tests/FLOOR
index 4d851a7..1eb0c5e 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1441
+1443
diff --git a/tests/editor/effect-e7-carries.test.ts b/tests/editor/effect-e7-carries.test.ts
index 5d1c8f7..74e8b73 100644
--- a/tests/editor/effect-e7-carries.test.ts
+++ b/tests/editor/effect-e7-carries.test.ts
@@ -46,7 +46,7 @@ test("E7 carries QA E5 report-only writer items: the next seq is past the highes
 });
 test("E7 carries, page: the mint comes from ulid.ts, a reload purges effects/.deleted/ (S2), Redo after Undo through redoGroup with its storage error toasted, a new Save closes the redo", () => {
   const page = readFileSync(new URL("../../tools/effect-designer/page.ts", import.meta.url), "utf8");
-  for (const s of ['import { minter } from "./ulid.ts";', "minter(() => Date.now(), (n) => crypto.getRandomValues(new Uint8Array(n)))", "await purgeTrash(store);", "const gone = trashGone(r, got.moves); if (gone !== null) undone = null;", "Not redone: its deleted copy is gone (a reload cleared it, maybe in another tab). Nothing was changed.", "redoGroup(docs, undone.entry, undone.moves,", "say(\"Undone.\"); redoBtn();", "Not redone: storage error", "trash = []; undone = null;", "revs[m.to] = Number(m.doc[\"rev\"] ?? 0)"]) assert.ok(page.includes(s), s);
+  for (const s of ['import { minter } from "./ulid.ts";', "minter(() => Date.now(), (n) => crypto.getRandomValues(new Uint8Array(n)))", "await purgeTrash(store);", "const gone = trashGone(r, got.moves); if (gone !== null) undone = null;", "Not redone: its deleted copy is gone (a reload cleared it, maybe in another tab). Nothing was changed.", "redoGroup(docs, held.entry, held.moves,", "say(\"Undone.\"); redoBtn();", "Not redone: storage error", "trash = []; undone = null;", "revs[m.to] = Number(m.doc[\"rev\"] ?? 0)"]) assert.ok(page.includes(s), s);
   assert.ok(!/const B32|Math\.random|localStorage/.test(page));
 });
 test("E7 carries DSK D8.1(a): a redo whose .deleted copy is gone fails cleanly: nothing written, the missing file named so the page drops only that redo; any other refusal or a success names nothing", async () => {
diff --git a/tests/tools/apk-11b.test.ts b/tests/tools/apk-11b.test.ts
index ff17ed5..0e28494 100644
--- a/tests/tools/apk-11b.test.ts
+++ b/tests/tools/apk-11b.test.ts
@@ -2,13 +2,21 @@ import assert from "node:assert/strict";
 import { mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
 import { tmpdir } from "node:os";
 import { join } from "node:path";
-import { test } from "node:test";
+import { after, test } from "node:test";
 import { demoZip, gameWww, listFiles, patchGradle, zipCommit } from "../../tools/apk/build.ts";
 import { gameZip } from "../../tools/export/game.ts";
 import { zipStore } from "../../tools/export/zip.ts";
 import { build, ROOT } from "../../tools/play-stage/build.ts";
 const enc = new TextEncoder();
-const dir = (): string => mkdtempSync(join(tmpdir(), "apk-11b-"));
+const made: string[] = [];
+const dir = (): string => {
+  const d = mkdtempSync(join(tmpdir(), "apk-11b-"));
+  made.push(d);
+  return d;
+};
+after(() => {
+  for (const d of made) rmSync(d, { recursive: true, force: true });
+});
 const readTree = (root: string): Record<string, string> => Object.fromEntries(listFiles(root).map((name) => [name, readFileSync(join(root, name), "utf8")]));
 const files = (rows: readonly (readonly [string, string])[]): Uint8Array => zipStore(rows.map(([name, body]) => ({ name, data: enc.encode(body) })));
 const COMMIT = "c".repeat(40);
diff --git a/tests/tools/apk.test.ts b/tests/tools/apk.test.ts
index bf90795..59a388c 100644
--- a/tests/tools/apk.test.ts
+++ b/tests/tools/apk.test.ts
@@ -43,7 +43,10 @@ test("the www folder is a play-only static build: no network URL, no editor file
     assert.equal(body.minSdk, 26);
     assert.equal(body.androidScheme, "https");
     assert.equal(body.appId, APP_ID);
-  } finally { rmSync(out, { recursive: true, force: true }); }
+  } finally {
+    rmSync(out, { recursive: true, force: true });
+    rmSync(join(out, "..", "apk-build.json"), { force: true });
+  }
 });
 
 test("patchMainActivity is rewritten after a sync overwrite and patchGradle keeps minSdk 26 and portrait", () => {
diff --git a/tests/tools/export-11a.test.ts b/tests/tools/export-11a.test.ts
index 1087e5e..dec1d73 100644
--- a/tests/tools/export-11a.test.ts
+++ b/tests/tools/export-11a.test.ts
@@ -1,11 +1,11 @@
 import assert from "node:assert/strict";
 import { createHash } from "node:crypto";
-import { mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
+import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
 import { tmpdir } from "node:os";
 import { dirname, join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { crc32 as zlibCrc } from "node:zlib";
-import { test } from "node:test";
+import { after, test } from "node:test";
 import { prefix } from "../../src/editor/project/home.ts";
 import { debugGlobals, networkUrls, playOnly } from "../../tools/apk/build.ts";
 import { gameZip, shipped } from "../../tools/export/game.ts";
@@ -21,6 +21,9 @@ const MAP = "maps/map_01JDAM00000000000000000001.json";
 const STAGE = "stages/stage_01JDAS00000000000000000001.json";
 const playDir = mkdtempSync(join(tmpdir(), "s11a-play-"));
 build(playDir, "a".repeat(40));
+after(() => {
+  rmSync(playDir, { recursive: true, force: true });
+});
 const walk = (root: string): Record<string, string> => Object.fromEntries(readdirSync(root, { recursive: true, withFileTypes: true }).flatMap((ent) => (ent.isFile() ? [[join(ent.parentPath, ent.name).slice((root.endsWith("/") ? root : `${root}/`).length).replaceAll("\\", "/"), readFileSync(join(ent.parentPath, ent.name), "utf8")] as [string, string]] : [])));
 const demo = (): Record<string, string> => walk(fileURLToPath(new URL("../../fixtures/demo.tileproj/", import.meta.url)));
 const play = walk(playDir);
@@ -31,8 +34,10 @@ const banned = (text: string): boolean => ["@te/project-write", "createWritable"
 const clean = (entries: readonly { name: string; data: Uint8Array }[]): boolean => entries.every((entry) => !entry.name.split("/").includes("migrations") && !entry.name.includes("project-write") && !banned(textOf(entry.data)));
 const apkOk = (entries: readonly { name: string; data: Uint8Array }[]): boolean => {
   const dir = mkdtempSync(join(tmpdir(), "s11a-www-"));
-  for (const entry of entries) writeFileSync((mkdirSync(dirname(join(dir, entry.name)), { recursive: true }), join(dir, entry.name)), entry.data);
-  return networkUrls(dir).length === 0 && playOnly(dir).length === 0 && debugGlobals(dir).length === 0 && ours(textOf(entries.find((entry) => entry.name === "build.json")?.data ?? new Uint8Array()));
+  try {
+    for (const entry of entries) writeFileSync((mkdirSync(dirname(join(dir, entry.name)), { recursive: true }), join(dir, entry.name)), entry.data);
+    return networkUrls(dir).length === 0 && playOnly(dir).length === 0 && debugGlobals(dir).length === 0 && ours(textOf(entries.find((entry) => entry.name === "build.json")?.data ?? new Uint8Array()));
+  } finally { rmSync(dir, { recursive: true, force: true }); }
 };
 test("11a zip: zipStore writes a stored zip that unzipStore reads back byte for byte, with Node's zlib CRC-32", () => {
   const hello = new TextEncoder().encode("hello");
diff --git a/tests/tools/pause3-release-export.test.ts b/tests/tools/pause3-release-export.test.ts
new file mode 100644
index 0000000..95424f0
--- /dev/null
+++ b/tests/tools/pause3-release-export.test.ts
@@ -0,0 +1,80 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join, relative } from "node:path";
+import { after, test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix } from "../../src/editor/project/home.ts";
+import { unzipStore } from "../../tools/export/zip.ts";
+import { build as makerBuild } from "../../tools/maker/build.ts";
+import { buildGame, gameBase, playBase } from "../../tools/maker/export.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { build as playBuild } from "../../tools/play-stage/build.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url)), DEMO = join(root, "data/templates/demo.tileproj"), PID = "project_01JDAP00000000000000000001", SHA = "a".repeat(40);
+const site = mkdtempSync(join(tmpdir(), "pause3-site-"));
+after(() => {
+  rmSync(site, { recursive: true, force: true });
+});
+makerBuild(site, SHA);
+const stamp = readdirSync(join(site, "maker")).find((name) => name !== "index.html") ?? "";
+const filesIn = (dir: string): string[] => readdirSync(dir, { recursive: true, withFileTypes: true }).flatMap((e) => (e.isFile() ? [relative(dir, join(e.parentPath, e.name)).replaceAll("\\", "/")] : [])).sort();
+const tree = (dir: string): Record<string, string> => Object.fromEntries(filesIn(dir).map((rel) => [rel, readFileSync(join(dir, rel), "utf8")]));
+const sha = (text: string): string => createHash("sha256").update(text).digest("hex");
+const interpreter = (names: readonly string[]): string[] => names.filter((n) => n.startsWith("src/art/") || n.endsWith("recipe-objects.js") || n.endsWith("placed-frozen.js"));
+
+test("Pause3 release tree: play-game/<stamp>/ ships no recipe interpreter, keeps the Test tree whole, and its build.json names every file by sha256", () => {
+  const testDir = join(site, "play-stage", stamp), gameDir = join(site, "play-game", stamp);
+  assert.equal(statSync(join(gameDir, "build.json")).isFile(), true);
+  const testFiles = filesIn(testDir), gameFiles = filesIn(gameDir);
+  assert.equal(testFiles.includes("tools/play-stage/recipe-objects.js") && testFiles.some((n) => n.startsWith("src/art/")), true);
+  assert.deepEqual(interpreter(gameFiles), []);
+  assert.deepEqual(gameFiles, testFiles.filter((n) => !interpreter([n]).includes(n)));
+  const doc = JSON.parse(readFileSync(join(gameDir, "build.json"), "utf8")) as { commit: string; files: Record<string, string> };
+  assert.equal(doc.commit, SHA);
+  assert.deepEqual(Object.keys(doc.files).sort(), gameFiles.filter((n) => n !== "build.json"));
+  for (const [name, sum] of Object.entries(doc.files)) assert.equal(sha(readFileSync(join(gameDir, name), "utf8")), sum, name);
+  const again = mkdtempSync(join(tmpdir(), "pause3-again-"));
+  try {
+    playBuild(again, SHA, root, false, true);
+    assert.deepEqual(tree(again), tree(gameDir));
+  } finally {
+    rmSync(again, { recursive: true, force: true });
+  }
+  const differing = gameFiles.filter((n) => n !== "build.json" && readFileSync(join(gameDir, n), "utf8") !== readFileSync(join(testDir, n), "utf8"));
+  assert.deepEqual(differing, ["tools/play-stage/placed-source.js"]);
+  assert.match(readFileSync(join(gameDir, "tools/play-stage/placed-source.js"), "utf8"), /objectsOf/);
+  assert.match(readFileSync(join(testDir, "tools/play-stage/placed-source.js"), "utf8"), /recipe-objects/);
+});
+
+test("Pause3 Build game reads the release tree, and the exported demo zip has zero src/art/*.js and zero recipe-objects.js", async () => {
+  assert.equal(gameBase("http://127.0.0.1/maker/abc123def456/tools/maker/home.js"), "http://127.0.0.1/play-game/abc123def456/");
+  assert.equal(playBase("http://127.0.0.1/maker/abc123def456/tools/maker/home.js"), "http://127.0.0.1/play-stage/abc123def456/");
+  assert.match(readFileSync(join(root, "tools/maker/home.ts"), "utf8"), /gameBase\(import\.meta\.url\)/);
+  const store = memoryStore(), text: Record<string, string> = {};
+  for (const rel of filesIn(DEMO)) {
+    if (rel.startsWith("assets/")) {
+      await store.writeBytes(`${prefix(PID)}assets/${rel.slice(7)}`, new Uint8Array(readFileSync(join(DEMO, rel))));
+      continue;
+    }
+    text[rel] = readFileSync(join(DEMO, rel), "utf8");
+    await store.write(`${prefix(PID)}${rel}`, text[rel] ?? "");
+  }
+  const game = tree(join(site, "play-game", stamp));
+  const built = await buildGame(store, PID, async (p) => game[p] ?? "");
+  assert.equal(built.ok, true);
+  if (!built.ok) return;
+  const entries = unzipStore(built.bytes), names = entries.map((e) => e.name);
+  assert.deepEqual(interpreter(names), []);
+  assert.equal(names.includes("tools/play-stage/placed-source.js") && names.includes("tools/play-stage/objects.js"), true);
+  assert.equal(names.some((n) => n.startsWith("project/assets/asset_") && n.endsWith(".png")), true);
+  assert.equal(new TextDecoder().decode(entries.find((e) => e.name === "project/files.js")?.data ?? new Uint8Array()).includes("recipes/"), false);
+  const meta = JSON.parse(new TextDecoder().decode(entries.find((e) => e.name === "build.json")?.data ?? new Uint8Array())) as { files: Record<string, string> };
+  for (const e of entries) {
+    if (e.name === "build.json") continue;
+    assert.equal(createHash("sha256").update(e.data).digest("hex"), meta.files[e.name], e.name);
+  }
+  const live = tree(join(site, "play-stage", stamp)), liveBuilt = await buildGame(store, PID, async (p) => live[p] ?? "");
+  assert.equal(liveBuilt.ok, true);
+});
diff --git a/tools/effect-designer/page.ts b/tools/effect-designer/page.ts
index 806ba44..373f58a 100644
--- a/tools/effect-designer/page.ts
+++ b/tools/effect-designer/page.ts
@@ -29,6 +29,8 @@ let view: View = VIEW0, intent: Intent | null = intentFor(q.get("kind")), ramp:
 let docs: Record<string, Row> = {}, trash: string[] = []; const taken = new Set<string>(), revs: Record<string, number | null> = {};
 let chosen: Work | null = null, prev: Work | null = null, shelf: Card[] = [], picked: string[] = [], anchor: FxDocValues | null = null, rolls: number[] = [], layer = "", mm: Mixer | null = null, kids: Child[] = [], kidAt = 0, kidOn = -1, punch = 0, motes = false;
 let fitted = false, undone: { entry: Entry; moves: Move[]; docs: Record<string, Row> } | null = null;
+/** Law 12: a move whose doc has no rev counts as rev 0. */
+const NO_REV = 0;
 const fit = (): number => fitZoom(canvas.clientWidth, canvas.clientHeight, devicePixelRatio, STRIP.cols * 16, STRIP.rows * 16); view = zoom(view, fit());
 const store = opfsStore(await navigator.storage.getDirectory()), mint = minter(() => Date.now(), (n) => crypto.getRandomValues(new Uint8Array(n)));
 await purgeTrash(store);
@@ -92,13 +94,17 @@ const undo = async (): Promise<void> => { if (entry === undefined) return; const
   const done = await commit(store, got.docs, revs, { moves: got.moves }); if ("error" in done) { say(`${done.error} ${done.name}`); return; }
   docs = { ...got.docs }; entry = undefined; undone = { entry: held, moves: got.moves, docs: got.docs }; for (const m of got.moves) { trash.push(m.to); revs[m.from] = null; revs[m.to] = Number(m.doc["rev"] ?? 0); } for (const [k, d] of Object.entries(docs)) revs[k] = Number(d["rev"]); say("Undone."); redoBtn();
 } catch (e) { say(`Not undone: storage error (${e instanceof Error ? e.message : "error"}). Nothing was changed.`); } };
-const redo = async (): Promise<void> => { if (undone === null) return; try {
-  const got = redoGroup(docs, undone.entry, undone.moves, at()); if ("error" in got) { say(got.error); return; }
+const redo = async (): Promise<void> => {
+  const held = undone;
+  if (held === null) return;
+  const heldEntry = held.entry;
+  try {
+  const got = redoGroup(docs, held.entry, held.moves, at()); if ("error" in got) { say(got.error); return; }
   const r = await commit(store, got.docs, revs, { moves: got.moves });
   const gone = trashGone(r, got.moves); if (gone !== null) undone = null;
   if (gone !== null) { say("Not redone: its deleted copy is gone (a reload cleared it, maybe in another tab). Nothing was changed."); return; }
   if ("error" in r) { say(`${r.error} ${r.name}`); return; }
-  docs = got.docs; entry = undone.entry; undone = null; for (const m of got.moves) { revs[m.from] = null; revs[m.to] = Number(m.doc["rev"] ?? 0); } for (const [k, d] of Object.entries(docs)) revs[k] = Number(d["rev"]); say("Redone. One undo.", "Undo");
+  docs = got.docs; entry = heldEntry; undone = null; for (const m of got.moves) { revs[m.from] = null; revs[m.to] = Number(m.doc["rev"] ?? NO_REV); } for (const [k, d] of Object.entries(docs)) revs[k] = Number(d["rev"]); say("Redone. One undo.", "Undo");
 } catch (e) { say(`Not redone: storage error (${e instanceof Error ? e.message : "error"}). Nothing was changed.`); } };
 draw(); boot(); new IntersectionObserver((es) => { const next = seen(view, es.some((e) => e.isIntersecting)); if (next === view) return; view = next; boot(); }, { rootMargin: "320px 0px 320px 0px" }).observe(canvas);
 document.querySelector("#save")?.addEventListener("click", () => void save()); document.querySelector("#undo")?.addEventListener("click", () => void undo());
diff --git a/tools/maker/build.ts b/tools/maker/build.ts
index a27b150..9f587a2 100644
--- a/tools/maker/build.ts
+++ b/tools/maker/build.ts
@@ -24,6 +24,12 @@ export function build(out: string, commit: string, root: string = ROOT, dev = fa
   for (const name of readdirSync(maker)) if (name !== stamp && name !== "index.html") rmSync(join(maker, name), { recursive: true });
   const playRoot = join(out, "play-stage"); playBuild(join(playRoot, stamp), commit, root, dev);
   for (const name of readdirSync(playRoot)) if (name !== stamp) rmSync(join(playRoot, name), { recursive: true });
+  const gameRoot = join(out, "play-game");
+  playBuild(join(gameRoot, stamp), commit, root, dev, true);
+  for (const name of readdirSync(gameRoot)) {
+    if (name === stamp) continue;
+    rmSync(join(gameRoot, name), { recursive: true });
+  }
   const files: Record<string, string> = { "maker/index.html": sha(html) }; for (const name of names) files[`maker/${stamp}/${name}`] = sha(bag.get(name) ?? "");
   const body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files }, null, 2)}\n`;
   writeFileSync(join(out, "build.json"), body); return body;
diff --git a/tools/maker/export.ts b/tools/maker/export.ts
index ae1140d..744867f 100644
--- a/tools/maker/export.ts
+++ b/tools/maker/export.ts
@@ -20,6 +20,10 @@ export function playBase(url: string): string {
   if (slash < 0) throw new Error("Can't build: /maker/");
   return `${url.slice(0, at)}/play-stage/${rest.slice(0, slash)}/`;
 }
+/** Build game reads the release play tree (play-game/<stamp>/), which ships no recipe interpreter. */
+export function gameBase(url: string): string {
+  return playBase(url).replace("/play-stage/", "/play-game/");
+}
 export async function buildGame(store: MakerStore, id: string, get: (path: string) => Promise<string>): Promise<{ readonly ok: true; readonly bytes: Uint8Array } | { readonly ok: false; readonly lines: readonly string[] }> {
   const text = await readTree(store, prefix(id));
   const parsed = parseProject(text);
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index d1fc229..63e5836 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -7,7 +7,7 @@ import { heroCard, heroOf, type Hero } from "./hero.ts";
 import { buildButton, buildSheet, type BuildSheet, type BuildView } from "./build-sheet.ts";
 import { icon, thumb } from "./icons.ts";
 import { budgetsRow, budgetsTap } from "./budgets.ts";
-import { buildGame, playBase } from "./export.ts";
+import { buildGame, gameBase } from "./export.ts";
 import { bindRooms, roomClick, roomLine, roomSheet, roomTail } from "./rooms.ts";
 import { bindUnits, openUnit, rememberUnit, unitClick, unitCount, unitEditing, unitLine, unitPage, unitSheet, unitTail } from "./units.ts";
 import { addFind, rememberAbility } from "./add-ability.ts";
@@ -196,7 +196,7 @@ async function beginTest(aim?: AimAt & { readonly stageId?: string }, held?: Ses
 function aimAt(text: DocText, unit: string, ability: string | null): AimAt {
   if (ability === null) return { unitId: unit };
   const parsed = parseProject(text); let behaviour = "";
-  if (parsed.ok) for (const [path, doc] of Object.entries(parsed.files)) if (path.startsWith("setups/") && typeof doc === "object" && doc !== null && !Array.isArray(doc) && "id" in doc && doc["id"] === ability && typeof doc["behaviourId"] === "string") behaviour = doc["behaviourId"];
+  if (parsed.ok) for (const [path, doc] of Object.entries(parsed.files)) if (path.startsWith("setups/") && typeof doc === "object" && doc !== null && !Array.isArray(doc) && "id" in doc && doc["id"] === ability && "behaviourId" in doc && typeof doc["behaviourId"] === "string") behaviour = doc["behaviourId"];
   const aim = aimKind(behaviour);
   return { unitId: unit, abilityId: ability, ...(aim === undefined ? {} : { aim }) };
 }
@@ -326,7 +326,7 @@ async function buildNow(): Promise<void> {
   built = null;
   building = "busy"; state.problems = []; paint();
   try {
-    const got = await buildGame(store, id, async (path) => { const res = await fetch(new URL(path, playBase(import.meta.url))); if (!res.ok) throw new Error(`Can't build: ${path}`); return res.text(); });
+    const got = await buildGame(store, id, async (path) => { const res = await fetch(new URL(path, gameBase(import.meta.url))); if (!res.ok) throw new Error(`Can't build: ${path}`); return res.text(); });
     if (!got.ok) { state.banner = got.lines.join(" "); building = "idle"; paint(); return; }
     builtFile = new File([got.bytes as BlobPart], `${id}-game.zip`, { type: "application/zip" });
     download(builtFile);
diff --git a/tools/play-stage/board.ts b/tools/play-stage/board.ts
index b39f1cc..69abfbf 100644
--- a/tools/play-stage/board.ts
+++ b/tools/play-stage/board.ts
@@ -1,4 +1,4 @@
-import { objectsWithRecipes } from "./recipe-objects.ts";
+import { objectsWithRecipes } from "./placed-source.ts";
 import { installOne } from "../../src/rules/behaviours/registry.ts";
 import { reachCells, walkTo } from "../../src/rules/move/path.ts";
 import { STEP_PATTERN } from "../../src/rules/move/step-pattern.ts";
diff --git a/tools/play-stage/build.ts b/tools/play-stage/build.ts
index d0b5ca4..765198a 100644
--- a/tools/play-stage/build.ts
+++ b/tools/play-stage/build.ts
@@ -31,12 +31,14 @@ export function release(src: string, rel = ""): string {
     return true;
   }).join("\n");
 }
-export function build(out: string, commit: string, root: string = ROOT, dev = false): string {
+export const FROZEN = ["tools/play-stage/placed-source.ts", "tools/play-stage/placed-frozen.ts"] as const;
+/** `game`: the release tree for exported games, where placed-source.ts is read from placed-frozen.ts (no recipe interpreter). */
+export function build(out: string, commit: string, root: string = ROOT, dev = false, game = false): string {
   if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("build: commit must be a full 40-character sha");
   const bj = join(out, "build.json"), prior = existsSync(out) && readdirSync(out).length > 0, text = prior && existsSync(bj) ? readFileSync(bj, "utf8") : "";
   if (prior && (text === "" || !ours(text) || !onlyBuild(out, text))) throw new Error(text === "" ? `build: ${out} is not empty; give an empty folder` : `build: ${out}/build.json is not one this builder wrote (commit, node, entry, files) or the folder holds other files; give an empty folder`);
   const bag = new Map<string, string>(), seen = new Set<string>();
-  const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); if (rel.includes("editor")) throw new Error(`build: ${rel}`); const raw = readFileSync(join(root, rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
+  const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); if (rel.includes("editor")) throw new Error(`build: ${rel}`); const raw = readFileSync(join(root, game && rel === FROZEN[0] ? FROZEN[1] : rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
   walk(ENTRY); bag.set("index.html", toHtml(readFileSync(join(root, PAGE), "utf8")));
   const files = Object.fromEntries([...bag].sort(([a], [b]) => (a < b ? -1 : 1))), sums = Object.fromEntries(Object.keys(files).map((k) => [k, sha(files[k] ?? "")]));
   const body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: sums }, null, 2)}\n`;
diff --git a/tools/play-stage/placed-frozen.ts b/tools/play-stage/placed-frozen.ts
new file mode 100644
index 0000000..b37f5af
--- /dev/null
+++ b/tools/play-stage/placed-frozen.ts
@@ -0,0 +1,11 @@
+import { objectsOf } from "./objects.ts";
+import type { TileSize } from "../../src/project/read/placed.ts";
+import type { Pixels } from "../../src/runtime/render/bakes.ts";
+import type { SceneAsset, SceneObject } from "../../src/runtime/scene/world-scene.ts";
+
+export type BakedMapObjects = { readonly objects: readonly SceneObject[]; readonly assets: Readonly<Record<string, SceneAsset>>; readonly pixels: ReadonlyMap<string, Pixels> };
+
+/** Release seam for exported games: every used recipe is already a frozen PNG assetId (RE1f), so only assetId rows are drawn and no recipe interpreter ships. */
+export function objectsWithRecipes(_manifest: unknown, map: unknown, tile: TileSize | undefined): BakedMapObjects {
+  return { objects: objectsOf(map, tile), assets: {}, pixels: new Map<string, Pixels>() };
+}
diff --git a/tools/play-stage/placed-source.ts b/tools/play-stage/placed-source.ts
new file mode 100644
index 0000000..1de5ef5
--- /dev/null
+++ b/tools/play-stage/placed-source.ts
@@ -0,0 +1,2 @@
+/** Test / play-stage seam: live recipe objects are baked in the browser. The release (exported game) build swaps this module for placed-frozen.ts, because RE1f export bakes every used recipe into a frozen PNG. */
+export { objectsWithRecipes } from "./recipe-objects.ts";
diff --git a/ui-shell/mock-effects-v3/effects-v3.css b/ui-shell/mock-effects-v3/effects-v3.css
deleted file mode 100644
index d299d74..0000000
--- a/ui-shell/mock-effects-v3/effects-v3.css
+++ /dev/null
@@ -1 +0,0 @@
-/* Moved to the private repo G-TileEngine/tileengine-private at `from-public/ui-shell/mock-effects-v3/effects-v3.css`, sha256 `c0cb79c7af3cfe1e3cac3eb9bf6c45a4c2f60bc51015ab14431a66a7a731150b`, on 2026-11-19 at the CEO's request. Ask CoS for access. */
diff --git a/ui-shell/mock-effects-v3/js/fx-render.js b/ui-shell/mock-effects-v3/js/fx-render.js
deleted file mode 100644
index 2be2d42..0000000
--- a/ui-shell/mock-effects-v3/js/fx-render.js
+++ /dev/null
@@ -1 +0,0 @@
-// Moved to the private repo G-TileEngine/tileengine-private at `from-public/ui-shell/mock-effects-v3/js/fx-render.js`, sha256 `16cc8f3cbc0808c07761b09c27cac10fe8758e5168413532df76a06389888cf6`, on 2026-11-19 at the CEO's request. Ask CoS for access.
```

## Verification

- `npm run green` (now including `typecheck:tools`): 1443 pass, 0 fail (FLOOR 1443); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations (201 modules, 568 deps); `eslint` 0 warnings; root `tsc` clean; tools `tsc` 0 errors.
- `bash scripts/step-size.sh <base>`: 168 changed lines (+147 -21), under the 400 cap.
- Temp leak: `npm test` with `TMPDIR` set to an empty scratch folder leaves 0 entries.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on a non-zero port: 37/37 ok (`SMOKE PASS`).
- The EA trial patch applies with `git apply --check` on a clean `182f17ff` checkout and gives tree `5006a37a`.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched.
