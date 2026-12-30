# Step SB-1a r1: Bake Sketchbook shell and live Sketch preview

- **Step id:** `step-sb-1a` (Phase 1c.4 slice `SB-1a`, ChatA only)
- **Branch:** `step/sb-1a-r1-chatA`
- **Hand-back:** `handback/step-sb-1a/r1/HANDBACK.md`
- **Base:** `origin/main` `8b544a884bb6a06797737ee673c0a79a6cdc999c` (`FLOOR 1742`), or the docs-only commit that added `docs/maker/steps/step-sb-1a.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1a.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Build the first Bake Sketchbook UI slice: open Bake Sketchbook from `More → Studios` on the shared `studioShell`, resolve the initial recipe from the selected map object (or the first valid project recipe), bake it live on a nearest-neighbour `<canvas>` via `src/art/index.ts`, support `1× · 2× · 4×` zoom, `Grid`, `Foot`, full-width `Bake`, and all three empty states. No tab bar and no recipe picker bottom sheet yet (the picker is split into `SB-1a2`).

Specs, all on main in `docs/maker/`:

- `docs/maker/bake-sketchbook-1c4-ux-v2.md` (§1, §2, §3.1–3.2, §3.6–3.8, §4). Primary screen design.
- `docs/maker/phase-1c4-slice-plan.md` (11-slice v2 plan: `SB-1a` row and `SB-1a2` split).
- `docs/maker/bake-sketchbook-colour-format-rulings.md` (DSK rulings win on shapes).
- `docs/maker/master-plan-2026-12-23.md` (line 71 wins on on-screen wording; lines 58–60 no dead buttons).
- `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (art-module and baker boundaries).

Bump `tests/FLOOR` from `1742` to `1750` (8 new tests).

Scope:
- `tools/maker/studio.ts`
- `tools/maker/tool-bar.ts`
- `tools/maker/stage.ts`
- `tools/maker/home.ts`
- `tools/maker/sketchbook.ts` (new)
- `tools/maker/app.css`
- `tests/tools/sb-1a-sketchbook.test.ts` (new)
- `tests/tools/f4a-tools.test.ts` (update More launcher assertion for `bakeSketchbook` + `effects`)
- `tests/FLOOR`

## Rulings (SB-1a-R1 through SB-1a-R6)

- **SB-1a-R1 (Picker split):** The recipe picker bottom sheet (`bake-sketchbook-1c4-ux-v2.md` §3.3–3.5) is split out as `SB-1a2` so both UI slices stay within the 350-line target.
- **SB-1a-R2 (`studioShell` tail slot):** `studioShell(kind, backAct, title, body, backLabel = "← Back to Stage", tail = "")` gains an optional 6th argument `tail = ""` rendered right after `<h1>` inside `<header class="topbar studio-head">`. Existing 4-arg and 5-arg callers stay byte-identical; include a unit test that proves exact byte-identity.
- **SB-1a-R3 (Default zoom):** Default zoom on open is `4×` (`SB_DEFAULT_ZOOM = 4`).
- **SB-1a-R4 (Empty-state priority):** When a project has no valid recipes in `recipes/`, choose the empty-state copy in strict priority order:
  1. `invalid` — `recipes/` contains at least one `.json` file but none are valid: *"This project's art recipes can't be shown. Open a project with working recipes to see its art here."*
  2. `starters` — `starterEmpty(files)` is true and `starterRecipes(files)` is non-empty: *"This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here."*
  3. `default` — otherwise: *"This project doesn't have any art recipes. Open a project that includes recipes to see its art here."*
- **SB-1a-R5 (`Grid` is never a dead toggle):** At `2×` and `4×`, `Grid` draws a 1 px line between every sprite pixel. At `1×`, `Grid` draws a 1 px line every 8 sprite pixels (`SB_GRID_STEP_1X = 8`). Unit-test both `1×` and `2×`/`4×`.
- **SB-1a-R6 (Read-only recipe header in SB-1a):** The recipe name and `vN` version badge are plain non-tappable text (`<span>`, never `<button>`). Nothing tappable that does nothing.

## 1. Shell & launcher wiring

1. `tools/maker/tool-bar.ts`: set `STUDIO_CAPS = ["bakeSketchbook"]`. `moreSheet()` already has the `bakeSketchbook` entry in `STUDIOS` and keeps the flat 2-studio launcher (`Bake Sketchbook`, `Effects`) compatible with `m1-1m-dock-studios-bugs.test.ts`. Update `tests/tools/f4a-tools.test.ts` to expect `["bakeSketchbook", "Bake Sketchbook", "", ""]` before `["effects", "Effects", "", ""]`.
2. `tools/maker/stage.ts`: add `bakeSketchbook: ["sb:open"]` to `moreRow`.
3. `tools/maker/studio.ts`: add optional 6th param `tail = ""` to `studioShell` (SB-1a-R2).
4. `tools/maker/home.ts`:
   - Route `sb:open`: call `studioOpen(state.stageId, snap)` with `snap = stageSess()`, call `openSketchbook(state.files, state.stageId, snap.sel)`, and repaint.
   - Route `sb:*`: call `sketchAct(act)`; if `closed`, call `studioBack(state.stageId, stageSess())`; repaint.
   - Include `sketchSheet()` in the stage `child` string, call `mountSketchCanvas(root)` after `mount()`, and call `sketchReset()` in `leaveGame()`.
5. Header bar: pass `backLabel = "←"` (44×44 touch target so `Bake Sketchbook` never truncates at 360 px) and `tail` = `● Offline` status chip (`role="status"`, not a button). No tab bar (`role="tablist"` absent).

## 2. Initial recipe resolution & ordering

`listProjectRecipes(files)` scans only the open project's own `recipes/<id>@<version>.json` (`RECIPE_FILE_RE`), validates each via `readRecipeDoc(raw, id, version)` (accepting v1 and v2; skipping invalid docs; never listing `sprite-recipes/` or unplaced starter recipes), and orders them per UX v2 §3.5:
- Group by `id`, versions sorted descending numerically (`@10` before `@2`).
- Groups sorted alphabetically by newest version's `name` (case-insensitive), tie-breaking by `id`.

`openSketchbook(files, stageId, sel)`:
- Resolves `tile` via `resolveRecipeTile(map, project.settings)`.
- If no valid project recipes exist, enters the empty state per SB-1a-R4 (title **"No recipes in this game yet"**, hidden controls/Bake, single full-width **Back to Stage** button with `data-act="sb:close"`).
- If `sel` is an object selection (`["object"].includes(String(sel["kind"]))` — P2 compliant) whose map object has `recipe.ref`:
  - Exact match in project recipes: open that exact `ref` with its `recipe.seed` (default `RECIPE_DEFAULT_SEED`) and `recipe.params`. No toast.
  - Missing or invalid ref: open the first listed project recipe with `RECIPE_DEFAULT_SEED` and default params, and show the non-blocking status notice: **"This object's recipe can't be shown. Showing <first recipe name>."** (Never auto-switch to another version of the missing id.)
- Otherwise (no selection or `assetId` object): open the first listed project recipe with `RECIPE_DEFAULT_SEED` and default params. No toast.
- Never mutates `files`, project storage, or stage undo state. Closing (`sb:close`) discards session state and restores the stage via `studioBack`.

## 3. Live preview, Grid, Foot, and Bake

- Bake via `bakeRecipe(doc, params, seed, tile)` from `../../src/art/index.ts`. If bake fails, display `baked.reason` plainly in the stage area.
- `drawSketchPreview(ctx, baked, zoom, grid, foot)`:
  - Nearest-neighbour pixel scaling into `ImageData` (`w * zoom` × `h * zoom`).
  - `Grid` (SB-1a-R5): blends 1 px grid lines into `ImageData` every 1 sprite pixel at `2×`/`4×` and every 8 sprite pixels at `1×`.
  - `Foot`: blends horizontal baseline at `baked.foot[1]` and vertical centre line at `baked.foot[0]` into `ImageData`.
  - Blending overlay bytes directly into `ImageData` avoids raw CSS colour literals in `tools/maker/` (maker-law compliant).
- Controls:
  - Segmented `1× · 2× · 4×` (`role="group" aria-label="Zoom"`), `Grid`, `Foot` — each uses `class="pick"` with `aria-pressed` (required by `tests/tools/f1-look-kit.test.ts`) and `min-height: 44px; min-width: 44px`.
  - Bottom thumb bar: single full-width primary **Bake** button (`class="btn primary sb-main"`, `min-height: 52px`, `data-act="sb:bake"`), which re-bakes the current recipe with the current seed/params and clears any fallback notice.
- CSS (`tools/maker/app.css`): use only `var(--*)` tokens from `tools/maker/tokens.css` (zero raw `#`, `rgb(`, or `rgba(` literals — enforced by `tests/editor/maker-law.test.ts`). Zero vertical page scroll at `390×844` and `360×800`.
- Reset the inherited sheet padding so Bake stays inside the viewport: `[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }`. `.sb-bar` keeps `padding: 10px 0 calc(10px + env(safe-area-inset-bottom))`.

## 4. Laws, pins, and size budget

- Zero edits to `src/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`).
- Zero schema bumps, zero format changes, zero CNs.
- Rule 8 (one statement per line), Law 12 (named defaults), P2 (no `kind === `), maker-law (tokens only), F1 pickers (`class="pick"` on `aria-pressed` buttons).
- Size budget: `<= 350` counted lines target, `400` hard cap via `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1a.md)"`.

## 5. Tests

Add 8 unit tests in `tests/tools/sb-1a-sketchbook.test.ts` covering:
1. `SB-1a-R2`: `studioShell` 4-arg byte-identity + 6th-arg `tail` in header.
2. `STUDIO_CAPS` includes `"bakeSketchbook"` and `moreSheet(STUDIO_CAPS)` renders `data-act="s:more:bakeSketchbook"`.
3. `listProjectRecipes` orders `@10` before `@2` and groups alphabetically.
4. `SB-1a-R3/R6`: default `4×` zoom, read-only name + `vN` (not a button), `● Offline` chip, no tab bar, full-width `Bake`.
5. Selected map object exact `ref` + `seed`/`params`, and missing `ref` fallback toast.
6. `SB-1a-R4`: all three empty states in strict priority order (`invalid` > `starters` > `default`), no `Bake`, `Back to Stage` button.
7. `SB-1a-R5`: `drawSketchPreview` draws 8 px grid at `1×`, 1 px cell grid at `2×`/`4×`, and `Foot` crosshair.
8. Zoom/Grid/Foot/Bake actions do not mutate `files`, and `sb:close` discards session state.

Update `tests/tools/f4a-tools.test.ts` so the More launcher expects `Bake Sketchbook` before `Effects`, including in read-only.

Do not add a wall-clock assertion.

## 6. Hand-back

Commit `handback/step-sb-1a/r1/HANDBACK.md` on `step/sb-1a-r1-chatA` quoting: tip SHA, `step-size.sh` line count, `npm run green` test counts and `FLOOR`, `tsc` exit 0, `b2s` and `f4b1` smoke results, and headless Chrome viewport check results.

## Decisions

- EA ruling SB-1a-R1: the recipe picker bottom sheet is split out as `SB-1a2`.
- EA ruling SB-1a-R2: `studioShell` gains optional 6th arg `tail = ""`; existing callers stay byte-identical.
- EA ruling SB-1a-R3: default zoom is `4×`.
- EA ruling SB-1a-R4: empty-state priority is invalid files present, then unplaced starters, then default.
- EA ruling SB-1a-R5: `Grid` is never a dead toggle. `2×` and `4×` draw a line between every sprite pixel; `1×` draws a line every 8 sprite pixels.
- EA ruling SB-1a-R6: in SB-1a the recipe name and `vN` badge are plain read-only text, not a button.
- The header back button uses `backLabel = "←"` so the title **Bake Sketchbook** is not truncated at 360 px. The empty-state thumb-bar button still reads **Back to Stage**.
- Overlay lines are blended into `ImageData`, so `tools/maker/` keeps token-only colours.
- **Size:** EA trial tree (git write-tree) `cf02e4ab395a8697784d0ddc55a99eb8a222932c` is `345` changed lines (`+337 -8`), within the `350` target. The trial commit is `313b4cd06042c2a363b9cd00d7cdb3275a8e667f`.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tools/maker/studio.ts` | update | 109 | `593ab38a181f09a7e2d92ff10b46768485e7554a` |
| `tools/maker/tool-bar.ts` | update | 110 | `5af14c44e9393bcc59adb4d0765dad4138dde2b2` |
| `tools/maker/stage.ts` | update | 990 | `b3b2f94d3983e967ce75d29599076791b9f71253` |
| `tools/maker/home.ts` | update | 844 | `bb94866b4e1c3e959514850e7197ad110213b3f6` |
| `tools/maker/sketchbook.ts` | new | 186 | `e29c60eedb974b7b5705f768791c48b51ab05223` |
| `tools/maker/app.css` | update | 329 | `5b1d3514995973309fa8aaaffae767e0344be516` |
| `tests/tools/sb-1a-sketchbook.test.ts` | new | 103 | `125d919d413a30ef5c78d789a6f59dedff859231` |
| `tests/tools/f4a-tools.test.ts` | update | 148 | `1b25fa3c602e2dec81a5fc729f1cf2c17d818424` |
| `tests/FLOOR` | update | 1 | `cfdfb83dc375ca0d417e7f09d6f9d3a0d520cf89` |

## Out of scope / do not touch

- No recipe picker bottom sheet, recipe button, tab bar, Roll 4, reference row, Palette, Debug or Colour. The picker is `SB-1a2`.
- No format change and zero schema bumps. No CN.
- Do not edit `src/`, `scripts/`, `package.json`, or `package-lock.json`.
- Do not write the project, the map object, or device storage from the Sketchbook.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1a.md)"` <= 350 target, hard cap 400 (EA trial: 345 changed lines, `+337 -8`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1750 pass / 0 fail`, `FLOOR 1750`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts` passes.
- b2s smoke: `37 ok`, `SMOKE PASS`. f4b1 smoke: `SMOKE PASS`.
- Headless Chrome at `390×844 DPR 3`, `360×800 DPR 3` and `360×800 DPR 1`: 0 errors, no page scroll, baked canvas non-empty, every control `>= 44×44 px`, every control's `getBoundingClientRect().bottom` <= `innerHeight` and `top` >= 0, full title visible, Back to Stage closes cleanly.
- 7/7 permanent pins unchanged.
- Branch `step/sb-1a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `cf02e4ab395a8697784d0ddc55a99eb8a222932c`, on base `8b544a88`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 0975dda..cfdfb83 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1742
+1750
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index 46fa713..1b25fa3 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -115,7 +115,7 @@ test("F4a Events (M1-1n: stage links moved from Objects): Stairs, Door, Gate wit
 test("F4a More: M1-1m Studios launcher shows flat Effects card (including in read-only); active-stage actions hand on from Stages & maps", async () => {
   const { host, io } = await open("f4amore", DEMO);
   let out = await step("s:tool:more", host, io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)), [["effects", "Effects", "", ""]]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)), [["bakeSketchbook", "Bake Sketchbook", "", ""], ["effects", "Effects", "", ""]]);
   const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
   const then: (readonly string[] | undefined)[] = [];
   for (const name of ["effects", "art", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
@@ -123,7 +123,7 @@ test("F4a More: M1-1m Studios launcher shows flat Effects card (including in rea
   assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
   const ro = await open("f4aro", DEMO, true);
   out = await step("s:tool:more", ro.host, ro.io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["effects"]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["bakeSketchbook", "effects"]);
 });
 
 test("F4a switching: a tool switch or Rules commits open painting like Done; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here sheet", async () => {
diff --git a/tests/tools/sb-1a-sketchbook.test.ts b/tests/tools/sb-1a-sketchbook.test.ts
new file mode 100644
index 0000000..125d919
--- /dev/null
+++ b/tests/tools/sb-1a-sketchbook.test.ts
@@ -0,0 +1,103 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import test from "node:test";
+import { RECIPE_DEFAULT_SEED } from "../../src/art/index.ts";
+import { drawSketchPreview, listProjectRecipes, openSketchbook, SB_DEFAULT_ZOOM, sketchAct, sketchOpen, sketchReset, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
+import { setStarter } from "../../tools/maker/starter.ts";
+import { studioShell } from "../../tools/maker/studio.ts";
+import { moreSheet, STUDIO_CAPS } from "../../tools/maker/tool-bar.ts";
+const DEMO = join(process.cwd(), "data/templates/demo.tileproj"), EMPTY = join(process.cwd(), "data/templates/empty.tileproj");
+const readText = (dir: string, rel: string): string => readFileSync(join(dir, rel), "utf8");
+const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json", E_ST = "stage_01JDEM00000000000000000003";
+const EMPTY_PROJECT_JSON = "{}";
+const loadDemo = (): Record<string, string> => ({ "project.json": readText(DEMO, "project.json"), ["stages/" + D_ST + ".json"]: readText(DEMO, "stages/" + D_ST + ".json"), [D_MP]: readText(DEMO, D_MP), "recipes/moss-crate@1.json": readText(DEMO, "recipes/moss-crate@1.json") });
+const loadEmpty = (): Record<string, string> => ({ "project.json": readText(EMPTY, "project.json"), ["stages/" + E_ST + ".json"]: readText(EMPTY, "stages/" + E_ST + ".json"), "maps/map_01JDEM00000000000000000002.json": readText(EMPTY, "maps/map_01JDEM00000000000000000002.json") });
+test("SB-1a-R2: studioShell existing callers stay byte-identical and 6th arg tail renders in header", () => {
+  assert.equal(studioShell("units", "m:close", "Units", "<p>hi</p>"), '<section class="sheet studio" data-studio="units" role="dialog" aria-modal="true"><header class="topbar studio-head"><button type="button" class="btn ghost studio-back" data-act="m:close">← Back to Stage</button><h1>Units</h1></header><div class="studio-body"><p>hi</p></div></section>');
+  assert.match(studioShell("sketchbook", "sb:close", "Bake Sketchbook", "<p>ok</p>", "← Back to Stage", '<span class="sb-chip">Offline</span>'), /<h1>Bake Sketchbook<\/h1><span class="sb-chip">Offline<\/span><\/header>/);
+});
+test("SB-1a: bakeSketchbook is enabled in STUDIO_CAPS and shown in More sheet", () => {
+  assert.equal(STUDIO_CAPS.includes("bakeSketchbook"), true);
+  assert.match(moreSheet(STUDIO_CAPS), /data-act="s:more:bakeSketchbook"/);
+});
+test("SB-1a: listProjectRecipes orders @10 before @2 and groups alphabetically", () => {
+  const base = JSON.parse(readText(DEMO, "recipes/moss-crate@1.json")) as Record<string, unknown>;
+  const rows = listProjectRecipes({ "recipes/crate@2.json": { ...base, id: "crate", version: 2, name: "Crate" }, "recipes/crate@10.json": { ...base, id: "crate", version: 10, name: "Crate" }, "recipes/apple@1.json": { ...base, id: "apple", version: 1, name: "Apple" } });
+  assert.deepEqual(rows.map((r) => r.ref), ["apple@1", "crate@10", "crate@2"]);
+});
+test("SB-1a-R3/R6: default 4x zoom, read-only name + vN, Offline chip, no tab bar, full-width Bake", () => {
+  sketchReset();
+  const res = openSketchbook(loadDemo(), D_ST, null);
+  assert.equal(res.toast, null);
+  assert.equal(sketchState().zoom, SB_DEFAULT_ZOOM);
+  assert.equal(sketchState().seed, RECIPE_DEFAULT_SEED);
+  const html = sketchSheet();
+  assert.match(html, /class="sb-chip"[^>]*>.*Offline/);
+  assert.match(html, /<span class="sb-name">Moss Crate<\/span><span class="sb-ver">v1<\/span>/);
+  assert.doesNotMatch(html, /<button[^>]*>[^<]*Moss Crate/);
+  assert.doesNotMatch(html, /role="tablist"/);
+  assert.match(html, /data-act="sb:zoom:4" aria-pressed="true"/);
+  assert.match(html, /data-act="sb:bake">Bake<\/button>/);
+  sketchReset();
+});
+test("SB-1a: selected map object resolves exact ref + seed/params, missing ref shows fallback toast", () => {
+  sketchReset();
+  const files = loadDemo();
+  const map = JSON.parse(files[D_MP] ?? EMPTY_PROJECT_JSON) as Record<string, unknown>;
+  map["objects"] = [{ id: "obj_ok", recipe: { ref: "moss-crate@1", seed: 77 } }, { id: "obj_bad", recipe: { ref: "missing@9", seed: 5 } }];
+  files[D_MP] = JSON.stringify(map);
+  assert.equal(openSketchbook(files, D_ST, { kind: "object", ref: "obj_ok", c: 1, r: 1 }).toast, null);
+  assert.equal(sketchState().seed, 77);
+  assert.equal(openSketchbook(files, D_ST, { kind: "object", ref: "obj_bad", c: 2, r: 2 }).toast, "This object's recipe can't be shown. Showing Moss Crate.");
+  assert.equal(sketchState().seed, RECIPE_DEFAULT_SEED);
+  sketchReset();
+});
+test("SB-1a-R4: empty-state priority is invalid files present, then unplaced starters, then default", () => {
+  sketchReset();
+  setStarter(loadDemo(), {});
+  openSketchbook({ ...loadEmpty(), "recipes/broken@1.json": "{bad" }, E_ST, null);
+  assert.equal(sketchState().empty, "invalid");
+  assert.doesNotMatch(sketchSheet(), /data-act="sb:bake"/);
+  assert.match(sketchSheet(), /data-act="sb:close">Back to Stage<\/button>/);
+  openSketchbook(loadEmpty(), E_ST, null);
+  assert.equal(sketchState().empty, "starters");
+  setStarter({}, {});
+  openSketchbook(loadEmpty(), E_ST, null);
+  assert.equal(sketchState().empty, "default");
+  sketchReset();
+});
+test("SB-1a-R5: drawSketchPreview draws 1px cell grid at 2x/4x, 8px grid at 1x, and Foot crosshair", () => {
+  const baked = { w: 16, h: 16, rgba: new Uint8Array(16 * 16 * 4), foot: [8, 14] as const, k: 1, shadow: [], warnings: [] };
+  const run = (zoom: 1 | 2 | 4, grid: boolean, foot: boolean): Uint8ClampedArray => {
+    let out: Uint8ClampedArray = new Uint8ClampedArray(0);
+    const ctx: Canvas2DLike = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: (img) => {
+      out = img.data;
+    } };
+    drawSketchPreview(ctx, baked, zoom, grid, foot);
+    return out;
+  };
+  const ZERO_ALPHA = 0;
+  const at = (buf: Uint8ClampedArray, w: number, x: number, y: number): number => buf[(y * w + x) * 4 + 3] ?? ZERO_ALPHA;
+  const z1 = run(1, true, false);
+  assert.equal(at(z1, 16, 8, 1) > 0 && at(z1, 16, 1, 8) > 0 && at(z1, 16, 1, 1) === 0, true);
+  const z2 = run(2, true, false);
+  assert.equal(at(z2, 32, 2, 1) > 0 && at(z2, 32, 1, 2) > 0 && at(z2, 32, 1, 1) === 0, true);
+  const z4 = run(4, false, true);
+  assert.equal(at(z4, 64, 34, 58) > 0 && at(z4, 64, 2, 58) > 0 && at(z4, 64, 34, 2) > 0, true);
+});
+test("SB-1a: zoom/Grid/Foot/Bake actions do not mutate files, and close discards session", () => {
+  sketchReset();
+  const files = loadDemo(), snap = JSON.stringify(files);
+  openSketchbook(files, D_ST, null);
+  sketchAct("sb:zoom:2");
+  sketchAct("sb:grid");
+  sketchAct("sb:foot");
+  sketchAct("sb:bake");
+  assert.equal(sketchState().zoom, 2);
+  assert.equal(sketchState().grid, true);
+  assert.equal(sketchState().foot, true);
+  assert.equal(JSON.stringify(files), snap);
+  assert.equal(sketchAct("sb:close").closed, true);
+  assert.equal(sketchOpen(), false);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 9a6a1ab..5b1d351 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -305,3 +305,25 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .fx-card-copy { display: flex; flex-direction: column; gap: 2px; flex: 1 1 auto; min-width: 0; }
 .fx-card-copy .name { font-weight: 700; font-size: 0.92rem; } .fx-card-copy .sub { color: var(--muted); font-size: 0.8rem; }
 .fx-card-tag { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.72rem; font-weight: 600; }
+
+/* SB-1a: Bake Sketchbook shell, sticky preview card, zoom/Grid/Foot controls, thumb bar, empty state. */
+[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }
+.sb-chip { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.78rem; font-weight: 600; white-space: nowrap; }
+.sb-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); display: inline-block; }
+.sb-wrap { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; padding: 10px 12px 0; box-sizing: border-box; overflow: hidden; }
+.sb-card { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: 16px; background: var(--surface); border: 1px solid var(--line); box-sizing: border-box; }
+.sb-head { display: flex; align-items: center; gap: 8px; min-height: 32px; }
+.sb-name { font-weight: 700; font-size: 0.98rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
+.sb-ver { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.76rem; font-weight: 700; }
+.sb-meta { margin-left: auto; flex: none; color: var(--muted); font-size: 0.8rem; font-weight: 600; white-space: nowrap; }
+.sb-stage { flex: 1; min-height: 160px; display: grid; place-items: center; overflow: auto; border-radius: 12px; border: 1px solid var(--line); background-color: var(--bg); background-image: linear-gradient(45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(-45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--surface-2) 75%), linear-gradient(-45deg, transparent 75%, var(--surface-2) 75%); background-size: 16px 16px; background-position: 0 0, 0 8px, 8px -8px, -8px 0; }
+.sb-canvas { image-rendering: pixelated; image-rendering: crisp-edges; display: block; }
+.sb-ctrls { display: flex; align-items: center; gap: 8px; flex: none; }
+.sb-seg { display: flex; flex: 1 1 auto; gap: 6px; }
+.sb-ctrls .pick { min-height: 44px; min-width: 44px; padding: 0 10px; flex: 1 1 0; font-size: 0.86rem; font-weight: 700; }
+.sb-note { margin: 0; padding: 8px 12px; border-radius: 10px; background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--ink); font-size: 0.82rem; flex: none; }
+.sb-bar { flex: none; padding: 10px 0 calc(10px + env(safe-area-inset-bottom)); }
+.sb-main { width: 100%; min-height: 52px; font-size: 0.98rem; font-weight: 700; border-radius: 14px; }
+.sb-empty-area { flex: 1; display: grid; place-items: center; }
+.sb-empty { max-width: 320px; text-align: center; display: flex; flex-direction: column; gap: 8px; padding: 18px; }
+.sb-empty h2 { margin: 0; font-size: 1.05rem; }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 9a3fb9a..bb94866 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -19,6 +19,7 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchReset, sketchSheet } from "./sketchbook.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell, stageRadialTap } from "./stage.ts";
@@ -166,7 +167,7 @@ function paint(): void {
   if (state.screen === "load") { mount(root, state.screen, `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`); return; }
   if (state.screen === "stage" && state.current !== null && state.stageId !== null) {
     const edit = unitEditing() ? `<div class="scrim studio-scrim">${unitPage(state.files, state.readOnly, state.banner)}</div>` : "";
-    const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
+    const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + sketchSheet() + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
     const scrollSnap = captureStudioScroll(root);
     mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
@@ -178,6 +179,7 @@ function paint(): void {
     applyCamera(root, state.stageId);
     placeRadial(root);
     mountPreview(root, browserDriver);
+    mountSketchCanvas(root);
     return;
   }
   const list = (state.screen === "trash" ? state.trash : state.rows).map((row) => state.screen === "trash" ? `<article class="card"><div class="grow"><div class="name">${esc(row.name)}</div><p class="sub">${esc(row.error ?? "In trash")}</p></div><button type="button" class="btn ghost" data-act="restore:${row.id}">Restore</button></article>` : rowHtml(row)).join("");
@@ -218,6 +220,7 @@ async function leaveGame(): Promise<void> {
   rulesShut();
   railShut();
   hideArt();
+  sketchReset();
   menuSet("none");
   forgetBuild();
   state.screen = "home";
@@ -358,6 +361,21 @@ async function run(act: string): Promise<void> {
     if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "level"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
     paint(); return;
   }
+  if (act === "sb:open" && state.screen === "stage" && state.stageId !== null) {
+    const snap = stageSess();
+    studioOpen(state.stageId, snap);
+    openSketchbook(state.files, state.stageId, snap.sel);
+    paint();
+    return;
+  }
+  if (act.startsWith("sb:") && state.screen === "stage") {
+    const res = sketchAct(act);
+    if (res.closed && state.stageId !== null) {
+      studioBack(state.stageId, stageSess());
+    }
+    paint();
+    return;
+  }
   if ((((act.startsWith("e:") || (fxOpen() && act.startsWith("k:"))) && state.screen === "stage") || (act === "undo" && state.undo === "effect")) && store !== null && state.current !== null) {
     if (state.stageId !== null && (act.startsWith("e:open:") || act === "e:new")) {
       studioOpen(state.stageId, stageSess());
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
new file mode 100644
index 0000000..e29c60e
--- /dev/null
+++ b/tools/maker/sketchbook.ts
@@ -0,0 +1,186 @@
+import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues } from "../../src/art/index.ts";
+import type { DocText } from "../../src/editor/project/home.ts";
+import { readRecipeDoc, RECIPE_FILE_RE, resolveRecipeTile } from "../../src/project/read/index.ts";
+import { parseProject } from "./project-files.ts";
+import { esc } from "./html.ts";
+import { starterEmpty, starterRecipes } from "./starter.ts";
+import { studioShell } from "./studio.ts";
+export type SketchZoom = 1 | 2 | 4;
+export type SketchEmptyKind = "invalid" | "starters" | "default";
+export type SketchRecipeItem = { readonly ref: string; readonly id: string; readonly version: number; readonly name: string; readonly doc: unknown };
+export type Canvas2DLike = { createImageData(w: number, h: number): { readonly data: Uint8ClampedArray }; putImageData(img: { readonly data: Uint8ClampedArray }, x: number, y: number): void };
+export const SB_ZOOM_LEVELS: readonly SketchZoom[] = [1, 2, 4];
+export const SB_DEFAULT_ZOOM: SketchZoom = 4;
+export const SB_GRID_STEP_1X = 8;
+const GRID_RGB = 255, GRID_A = 0.28, FOOT_R = 255, FOOT_G = 214, FOOT_B = 102, FOOT_A = 0.92, MAX_BYTE = 255, RGBA_STEP = 4, DEFAULT_TILE = 16, ZERO = 0;
+const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKind = "default";
+const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
+const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
+type Obj = Readonly<Record<string, unknown>>;
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null };
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const blankState = (): SketchState => ({ open: false, empty: null, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null });
+let state: SketchState = blankState();
+/** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
+export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
+  const byId = new Map<string, SketchRecipeItem[]>();
+  for (const [path, raw] of Object.entries(files)) {
+    const match = RECIPE_FILE_RE.exec(path);
+    if (match === null) continue;
+    const id = match[1], ver = Number(match[2]);
+    if (id === undefined || !Number.isInteger(ver)) continue;
+    const checked = readRecipeDoc(raw, id, ver);
+    if (!checked.ok) continue;
+    const rawName = checked.doc["name"], name = typeof rawName === "string" && rawName.length > ZERO ? rawName : id;
+    const entry: SketchRecipeItem = { ref: id + "@" + String(ver), id, version: ver, name, doc: raw };
+    const list = byId.get(id);
+    if (list === undefined) {
+      byId.set(id, [entry]);
+    } else {
+      list.push(entry);
+    }
+  }
+  const groups = [...byId.values()].map((list) => [...list].sort((a, b) => b.version - a.version));
+  groups.sort((a, b) => {
+    const headA = a[ZERO], headB = b[ZERO];
+    if (headA === undefined || headB === undefined) return ZERO;
+    const byName = headA.name.localeCompare(headB.name, undefined, { sensitivity: "base" });
+    return byName !== ZERO ? byName : headA.id.localeCompare(headB.id);
+  });
+  return groups.flat();
+}
+function readPlacedRecipe(parsed: Obj, stageId: string, sel: unknown): { readonly ref: string; readonly seed: number; readonly params: RecipeParamValues | undefined } | null {
+  if (!isObj(sel) || !["object"].includes(String(sel["kind"]))) return null;
+  const selRef = typeof sel["ref"] === "string" ? sel["ref"] : "", stage = parsed["stages/" + stageId + ".json"];
+  if (!isObj(stage) || typeof stage["mapRef"] !== "string") return null;
+  const map = parsed["maps/" + stage["mapRef"] + ".json"];
+  if (!isObj(map) || !Array.isArray(map["objects"])) return null;
+  const hit = (map["objects"] as unknown[]).find((o, i) => isObj(o) && (o["id"] === selRef || String(i) === selRef));
+  if (!isObj(hit) || !isObj(hit["recipe"]) || typeof hit["recipe"]["ref"] !== "string") return null;
+  const rec = hit["recipe"], seed = isInt(rec["seed"]) ? rec["seed"] : RECIPE_DEFAULT_SEED;
+  return { ref: rec["ref"] as string, seed, params: isObj(rec["params"]) ? (rec["params"] as RecipeParamValues) : undefined };
+}
+function tileForStage(parsed: Obj, stageId: string): number {
+  const root = parsed["project.json"], proj = isObj(root) && isObj(root["project"]) ? root["project"] : {};
+  const stage = parsed["stages/" + stageId + ".json"], mapRef = isObj(stage) && typeof stage["mapRef"] === "string" ? stage["mapRef"] : "";
+  const map = mapRef === "" ? {} : parsed["maps/" + mapRef + ".json"];
+  return resolveRecipeTile(isObj(map) ? map : {}, proj["settings"]);
+}
+export const sketchOpen = (): boolean => state.open;
+export const sketchState = (): Readonly<SketchState> => state;
+export function sketchReset(): void {
+  state = blankState();
+}
+export function openSketchbook(files: DocText, stageId: string, sel: unknown): { readonly toast: string | null } {
+  const parsed = parseProject(files), docs: Obj = parsed.ok ? parsed.files : {};
+  const items = listProjectRecipes(docs), tile = tileForStage(docs, stageId);
+  if (items.length === ZERO) {
+    const hasFiles = Object.keys(files).some((p) => p.startsWith("recipes/") && p.endsWith(".json"));
+    const hasStarters = starterEmpty(files) && Object.keys(starterRecipes(files)).length > ZERO;
+    const empty: SketchEmptyKind = hasFiles ? "invalid" : hasStarters ? "starters" : "default";
+    state = { ...blankState(), open: true, empty, tile };
+    return { toast: null };
+  }
+  const placed = readPlacedRecipe(docs, stageId, sel), exact = placed === null ? undefined : items.find((it) => it.ref === placed.ref), chosen = exact ?? items[ZERO];
+  if (chosen === undefined) {
+    state = { ...blankState(), open: true, empty: "default", tile };
+    return { toast: null };
+  }
+  const seed = exact !== undefined && placed !== null ? placed.seed : RECIPE_DEFAULT_SEED;
+  const params = exact !== undefined && placed !== null ? placed.params : undefined;
+  const toast = placed !== null && exact === undefined ? "This object's recipe can't be shown. Showing " + chosen.name + "." : null;
+  const baked = bakeRecipe(chosen.doc, params, seed, tile);
+  state = { open: true, empty: null, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked };
+  return { toast };
+}
+export function sketchAct(act: string): { readonly closed: boolean } {
+  if (!state.open) return { closed: false };
+  if (act === "sb:close") {
+    state = blankState();
+    return { closed: true };
+  }
+  if (act === "sb:zoom:1" || act === "sb:zoom:2" || act === "sb:zoom:4") {
+    state = { ...state, zoom: Number(act.slice(8)) as SketchZoom };
+    return { closed: false };
+  }
+  if (act === "sb:grid") {
+    state = { ...state, grid: !state.grid };
+    return { closed: false };
+  }
+  if (act === "sb:foot") {
+    state = { ...state, foot: !state.foot };
+    return { closed: false };
+  }
+  if (act === "sb:bake" && state.item !== null) {
+    state = { ...state, toast: null, baked: bakeRecipe(state.item.doc, state.params, state.seed, state.tile) };
+    return { closed: false };
+  }
+  return { closed: false };
+}
+/** Pure nearest-neighbour canvas renderer + Grid (1 px cell at 2x/4x, 8 px at 1x) + Foot overlay. */
+export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: SketchZoom, grid: boolean, foot: boolean): void {
+  const cw = baked.w * zoom, ch = baked.h * zoom, img = ctx.createImageData(cw, ch), dst = img.data, src = baked.rgba;
+  for (let py = ZERO; py < baked.h; py++) {
+    for (let px = ZERO; px < baked.w; px++) {
+      const si = (py * baked.w + px) * RGBA_STEP;
+      for (let dy = ZERO; dy < zoom; dy++) {
+        for (let dx = ZERO; dx < zoom; dx++) {
+          const di = ((py * zoom + dy) * cw + (px * zoom + dx)) * RGBA_STEP;
+          dst[di] = src[si] ?? ZERO;
+          dst[di + 1] = src[si + 1] ?? ZERO;
+          dst[di + 2] = src[si + 2] ?? ZERO;
+          dst[di + 3] = src[si + 3] ?? ZERO;
+        }
+      }
+    }
+  }
+  const tint = (x: number, y: number, r: number, g: number, b: number, a: number): void => {
+    const i = (y * cw + x) * RGBA_STEP, inv = 1 - a;
+    dst[i] = Math.round((dst[i] ?? ZERO) * inv + r * a);
+    dst[i + 1] = Math.round((dst[i + 1] ?? ZERO) * inv + g * a);
+    dst[i + 2] = Math.round((dst[i + 2] ?? ZERO) * inv + b * a);
+    dst[i + 3] = Math.max(dst[i + 3] ?? ZERO, Math.round(MAX_BYTE * a));
+  };
+  if (grid) {
+    const step = zoom === 1 ? SB_GRID_STEP_1X : 1;
+    for (let px = step; px < baked.w; px += step) {
+      for (let y = ZERO; y < ch; y++) tint(px * zoom, y, GRID_RGB, GRID_RGB, GRID_RGB, GRID_A);
+    }
+    for (let py = step; py < baked.h; py += step) {
+      for (let x = ZERO; x < cw; x++) tint(x, py * zoom, GRID_RGB, GRID_RGB, GRID_RGB, GRID_A);
+    }
+  }
+  if (foot) {
+    const fx = Math.min(cw - 1, Math.max(ZERO, Math.round((baked.foot[ZERO] + 0.5) * zoom))), fy = Math.min(ch - 1, Math.max(ZERO, Math.round((baked.foot[1] + 0.5) * zoom)));
+    for (let x = ZERO; x < cw; x++) tint(x, fy, FOOT_R, FOOT_G, FOOT_B, FOOT_A);
+    for (let y = ZERO; y < ch; y++) tint(fx, y, FOOT_R, FOOT_G, FOOT_B, FOOT_A);
+  }
+  ctx.putImageData(img, ZERO, ZERO);
+}
+export type CanvasHost = { querySelector(sel: string): { getContext?: (k: "2d") => Canvas2DLike | null } | null };
+export function mountSketchCanvas(root: CanvasHost): void {
+  if (!state.open || state.baked === null || !state.baked.ok) return;
+  const el = root.querySelector('canvas[data-sb-canvas="1"]');
+  if (el === null || typeof el.getContext !== "function") return;
+  const ctx = el.getContext("2d");
+  if (ctx === null) return;
+  drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
+}
+export function sketchSheet(): string {
+  if (!state.open) return "";
+  if (state.empty !== null || state.item === null) {
+    const kind: SketchEmptyKind = state.empty ?? DEFAULT_EMPTY;
+    const body = '<div class="sb-wrap"><div class="sb-empty-area"><section class="card sb-empty"><h2>' + EMPTY_TITLE + '</h2><p class="sub">' + esc(EMPTY_COPY[kind]) + '</p></section></div><div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:close">Back to Stage</button></div></div>';
+    return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + "</div>";
+  }
+  const baked = state.baked;
+  const size = baked !== null && baked.ok ? String(baked.baked.w) + "×" + String(baked.baked.h) + " · " + String(state.zoom) + "×" : String(state.zoom) + "×";
+  const stageHtml = baked !== null && baked.ok
+    ? '<canvas class="sb-canvas" data-sb-canvas="1" width="' + String(baked.baked.w * state.zoom) + '" height="' + String(baked.baked.h * state.zoom) + '" style="width:' + String(baked.baked.w * state.zoom) + "px;height:" + String(baked.baked.h * state.zoom) + 'px" aria-label="' + esc(state.item.name) + ' preview"></canvas>'
+    : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
+  const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
+  const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
+  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head"><span class="sb-name">' + esc(state.item.name) + '</span><span class="sb-ver">v' + String(state.item.version) + '</span><span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button></div></div>';
+  return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + "</div>";
+}
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 0dac079..b3b2f94 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -519,7 +519,7 @@ function moreRow(name: string, stageId: string, host: Host): StageOut {
   const got = bundle(host.files, stageId);
   const mapId = "error" in got || typeof got.stage["mapRef"] !== "string" ? "" : got.stage["mapRef"];
   if (name === "resize" && mapId === "") return { ...kept(host), banner: "Can't open this map" };
-  const rows: Record<string, readonly string[]> = { effects: ["m:effects"], art: ["b:open"], fresh: ["m:close", "s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
+  const rows: Record<string, readonly string[]> = { bakeSketchbook: ["sb:open"], effects: ["m:effects"], art: ["b:open"], fresh: ["m:close", "s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
   const then = rows[name];
   return then === undefined ? kept(host) : { ...kept(host), then };
 }
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index 1b3d485..593ab38 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -30,9 +30,9 @@ export function studioBack(stage: string, sess: StageSnap): boolean {
 }
 export const studioHeld = (): string | null => (held === null ? null : held.stage);
 /** Shared full-screen 390x844 Studio Sheet shell: a calm r62 header with "← Back to Stage" over the sheet body. */
-export function studioShell(kind: string, backAct: string, title: string, body: string, backLabel = "← Back to Stage"): string {
+export function studioShell(kind: string, backAct: string, title: string, body: string, backLabel = "← Back to Stage", tail = ""): string {
   const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">${esc(backLabel)}</button>`;
-  return `<section class="sheet studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1></header><div class="studio-body">${body}</div></section>`;
+  return `<section class="sheet studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1>${tail}</header><div class="studio-body">${body}</div></section>`;
 }
 /** M1-1a r2: the last HTML string mount() wrote into #app, or null when something else wrote #app since. Compared with the new string, never with the browser's serialization of root.innerHTML (Chrome writes `<path/>` back as `<path></path>`). */
 let lastHtml: string | null = null;
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 301b4cb..5af14c4 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -9,7 +9,7 @@ export type Chip = { readonly id: string; readonly label: string; readonly tone:
 export type StudioGroup = "Art & Sprites" | "Effects & Combat" | "Scenes, Story & Game UI" | "Share & Extend";
 export type StudioEntry = { readonly id: string; readonly group: StudioGroup; readonly label: string; readonly glyph: IconName; readonly needs: readonly string[] };
 export const STUDIO_GROUPS: readonly StudioGroup[] = ["Art & Sprites", "Effects & Combat", "Scenes, Story & Game UI", "Share & Extend"];
-export const STUDIO_CAPS: readonly string[] = [];
+export const STUDIO_CAPS: readonly string[] = ["bakeSketchbook"];
 export const STUDIOS: readonly StudioEntry[] = [
   { id: "bakeSketchbook", group: "Art & Sprites", label: "Bake Sketchbook", glyph: "image", needs: ["bakeSketchbook"] },
   { id: "spriteFitter", group: "Art & Sprites", label: "Sprite Fitter", glyph: "image", needs: ["spriteFitter"] },
```
