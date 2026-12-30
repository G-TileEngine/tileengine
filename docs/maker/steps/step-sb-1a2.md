# Step SB-1a2 r1: Bake Sketchbook recipe picker bottom sheet

- **Step id:** `step-sb-1a2` (Phase 1c.4 slice `SB-1a2`, ChatA only)
- **Branch:** `step/sb-1a2-r1-chatA`
- **Hand-back:** `handback/step-sb-1a2/r1/HANDBACK.md`
- **Base:** `origin/main` `8801bfaa3229f3006434ce0921a54ae44d4bc4af` (`FLOOR 1750`), or the docs-only commit that added `docs/maker/steps/step-sb-1a2.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1a2.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Upgrade the Sketch preview card's read-only recipe name + version from `SB-1a` into the 48 px raised indigo recipe button (`aria-haspopup="dialog"`, `aria-expanded`, SVG chevron) and implement the modal **Choose a recipe** bottom sheet: height `min(624px, calc(100dvh - 210px))` (624 px at 390×844, 590 px at 360×800), subtitle counts, 44×44 close button, scrim tap, downward grab-swipe, Escape, and focus return. Group versions newest-first (`@10` before `@2`), sort groups alphabetically, show the `Latest` pill, disambiguate duplicate names by id, show `✓ Current` / `On map` tags, bake visible row thumbnails lazily via `IntersectionObserver` + session cache (cap `RECIPE_MAX_PROJECT = 256`, fallback when `IntersectionObserver` is absent), and switch seed/params with `RECIPE_DEFAULT_SEED` while restoring the origin ref's seed and params on return. Session-only: never write to the project. Do not nest `.sheet.studio`, and keep the `SB-1a` `[data-studio="sketchbook"]` CSS reset.

Specs, all on main in `docs/maker/`:

- `docs/maker/bake-sketchbook-1c4-ux-v2.md` (§3.3–3.6, lines 81–125). Primary recipe button & bottom-sheet design.
- `docs/maker/phase-1c4-slice-plan.md` (11-slice v2 plan, row 3 `SB-1a2`).
- `docs/maker/bake-sketchbook-colour-format-rulings.md` (DSK rulings win on shapes).
- `docs/maker/master-plan-2026-12-23.md` (line 71 wins on on-screen wording; lines 58–60 no dead buttons).
- `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (art-module and baker boundaries).

Bump `tests/FLOOR` from `1750` to `1758` (8 new tests).

Scope:
- `tools/maker/sketchbook-picker.ts` (new)
- `tools/maker/sketchbook.ts`
- `tools/maker/home.ts`
- `tools/maker/app.css`
- `tests/tools/sb-1a-sketchbook.test.ts` (update SB-1a-R6 read-only assertion to expect the raised recipe button)
- `tests/tools/sb-1a2-picker.test.ts` (new, 8 unit tests)
- `tests/FLOOR`

## UX v2 §3.3–3.6 (verbatim from `docs/maker/bake-sketchbook-1c4-ux-v2.md`, lines 81–125)

> ### 3.3 Recipe button on the preview card
>
> - The recipe name at the top of the Sketch preview card becomes a raised indigo button: **48 px tall**, filling the space to the left of the size and zoom text, with a 2 px outline, lip shadow, the name, a version badge and a down chevron. Example: **Pine Tree Starter   v1   ⌄**.
> - Use `--toy-indigo-a`, `--toy-indigo-b`, `--toy-indigo-ink`, `--toy-line`, `--toy-rim` and `--toy-lip`. Pressed state moves the button down like other Toy-Box buttons.
> - Names are 1–40 characters. A long name ends in an ellipsis; the version badge and chevron never shrink. The full name is in the accessible label.
> - Make it a real `<button>` with `aria-haspopup="dialog"` and `aria-expanded`, labelled `Choose recipe, current Pine Tree Starter, version 1`. While open, the chevron points up.
> - Keep the same button when the project has only one recipe, so the version and the recipe's place stay consistent.
> - This button exists **only on Sketch**. Palette and Debug show the current name and version as plain, non-tappable text. Colour checks the current stage's semantic colours.
>
> ### 3.4 Recipe list bottom sheet
>
> - Tapping the recipe button opens a modal bottom sheet titled **Choose a recipe**, over a scrim. Height 624 px at 390×844 and 590 px at 360×800, including the bottom safe-area padding. The top part of the preview stays visible behind the scrim.
> - Fixed header: grab handle, title, subtitle **8 recipes · 9 versions in this project** (or **1 recipe in this project**, **4 recipes in this project** when no recipe has several versions), and a 44×44 close button.
> - Only the list body scrolls (`overflow-y: auto; overscroll-behavior: contain`). Lock scrolling and interaction on the page behind it. The header stays fixed.
> - Each row is one button, at least **64 px** tall, with 9 px between rows:
>   - left: 48×48 thumbnail, nearest-neighbour, fitted without distortion;
>   - middle: the recipe's `name` and, underneath, its size (for example `32×40 px`). If different ids share the same display name, put that row's id after the size so the creator can tell them apart;
>   - right: version badge `v1`, `v2`, etc.
> - The current row has the selected fill (`--toy-on`), a gold outline (`--toy-gold`) and the text **✓ Current**. If it is the exact recipe of the object the Sketchbook opened from, the text reads **✓ Current · On map**. If the creator has switched away, the object's original row shows **On map** as plain text, and the newly chosen row shows **✓ Current**. Never use colour alone to mark the current recipe.
> - Thumbnails are baked lazily for visible rows and cached. Each uses the seed and params that choosing that row would use (§3.6). If a thumbnail cannot be drawn, keep the row and show a plain placeholder tile; choosing it shows the existing preview error in the main preview.
> - Open the sheet with the current row fully visible inside the list; if it is already within the first screen, start at the top.
> - Tapping a different row closes the sheet and redraws Sketch immediately. Tapping the current row closes the sheet and changes nothing, including any Roll 4 preview.
> - The close button, a tap on the scrim, a downward swipe on the handle, Escape, and Android Back close only the sheet and keep the current recipe. Return focus to the recipe button.
> - No search field in SB-1a. If later phone tests with large projects show that scrolling is slow, search can be added inside this same sheet.
>
> ### 3.5 Several versions of the same id
>
> - Every stored version is its own row. Versions of one id stay together, **newest numeric version first** (v10, v2, v1).
> - Order the id groups alphabetically, case-insensitively, by the name of each group's newest valid version. Break ties by recipe id. Each row shows that version's own name, even if the name changed between versions.
> - When an id has more than one version, mark its highest valid version with a small **Latest** pill. Do not add an upgrade button.
> - Opening from a map object always shows the version that object pins. Published versions are immutable, and choosing another version in the Sketchbook never repins the object.
>
> ### 3.6 Seed, params and tile
>
> | What is shown | Seed | Params |
> |---|---|---|
> | The exact ref of the object the Sketchbook opened from | That object's `recipe.seed`; **0** if absent | That object's `recipe.params`, with the recipe's defaults for the rest |
> | Any other recipe chosen from the list, **including another version of the same id** | **0** (`RECIPE_DEFAULT_SEED`) | That recipe's default params |
> | The first recipe shown because no recipe object was selected | **0** | That recipe's default params |
> | Returning to the original object's exact ref during the same session | Restore that object's seed (or 0) | Restore that object's params |
>
> - Do not carry one object's seed or params over to a different recipe or version: another version may declare different params.
> - All previews use the current map's resolved tile size: `map.tile`, else `settings.tileSize`, else 16 (`resolveRecipeTile`).
> - Choosing a different ref clears the previous recipe's Roll 4 strip, selected variant, selected debug operation and lint results, and recomputes what the current view needs. Keep zoom, Grid and Foot. Keep the dropped reference picture and the guide toggle, because the reference belongs to the whole Sketchbook session. Roll 4 for the new recipe derives its variant seeds from the new recipe and its base seed above.
> - Ignore a late redraw from the previously chosen recipe so it cannot replace the new one.

## Rulings (SB-1a2-R1 through SB-1a2-R4)

- **SB-1a2-R1 (Close triggers & focus return):** Close button (`44×44`), scrim tap, downward grab-swipe on `[data-sb-grab="1"]` (`>= 40 px`), and `Escape` close only the picker sheet, keep the current recipe, and return focus to `button[data-act="sb:pick:open"]`. Maker does not use `popstate` for modal sheets, so browser history is left untouched.
- **SB-1a2-R2 (Subtitle singular/plural):** When every id has 1 version: `"1 recipe in this project"` or `"<G> recipes in this project"`. When any id has >1 version: `"<G> recipe · <V> versions in this project"` (G = 1) or `"<G> recipes · <V> versions in this project"` (G > 1).
- **SB-1a2-R3 (Duplicate-name disambiguation):** Compare display names case-insensitively. When more than one distinct recipe `id` shares a display name, append `" · " + id` after the size (`"<w>×<h> px · <id>"`) on those rows.
- **SB-1a2-R4 (Thumbnail fit & cache):** Fit each baked sprite inside `48×48` without distortion via nearest-neighbour sampling (`scale = Math.min(48 / w, 48 / h)`, centred). Cache bakes per session in a `Map<string, BakeResult>` keyed by `ref` (cleared on `openSketchbook`, `sb:close`, and `sketchReset`), capped at `RECIPE_MAX_PROJECT` (256) with oldest-entry eviction. Failed bakes add `.is-err` to the placeholder tile; selecting the row still opens it in the main preview and shows its error banner.

## Implementation notes

1. **Recipe button & modal sheet (`tools/maker/sketchbook-picker.ts`, `tools/maker/sketchbook.ts`):**
   - Replace the read-only `<span class="sb-name">...</span><span class="sb-ver">vN</span>` with `recipeButtonHtml(state.item, state.pickerOpen)`: 48 px raised indigo `<button type="button" class="sb-rec-btn" data-act="sb:pick:open" aria-haspopup="dialog" aria-expanded="..." aria-label="Choose recipe, current <name>, version <v>">` containing `.sb-name`, `.sb-ver`, and inline SVG `.sb-chev` (rotates 180° when open).
   - Render `pickerSheetHtml(...)` as a sibling of `studioShell(...)` inside `<div class="scrim studio-scrim">` — never nest `.sheet.studio`. Use a sibling `.sb-pick-scrim` (`data-act="sb:pick:close"`) behind `<section class="sb-pick-sheet" role="dialog" aria-modal="true" aria-labelledby="sb-pick-title">` so clicks inside the sheet never bubble to the scrim.
   - Store `items`, `origin`, `pickerOpen`, and `returnFocus` in `SketchState`. Selecting the current ref closes the sheet and changes nothing. Selecting any other ref resets to `RECIPE_DEFAULT_SEED` / `undefined` params unless returning to `origin.ref`, which restores `origin.seed` and `origin.params`.
   - `tools/maker/sketchbook-picker.ts` declares `SketchRecipeItem` and `Canvas2DLike`; `tools/maker/sketchbook.ts` imports both and re-exports them for existing importers. The picker does not import `./sketchbook.ts`, so there is no circular import.
2. **Events & mount (`tools/maker/home.ts`, `tools/maker/sketchbook-picker.ts`):**
   - Wire `Escape` (`keydown`) and downward grab-swipe on `[data-sb-grab="1"]` (`pointerdown` / `pointerup` / `pointercancel`) in `tools/maker/home.ts` to dispatch `go("sb:pick:close")` when `sketchPickerOpen()` is true.
   - In `mountPickerSheet`, scroll `.sb-row.is-current` into view only if `offsetTop + offsetHeight > list.clientHeight`, then observe `canvas[data-sb-thumb]` with `IntersectionObserver` (fallback: bake immediately when `IntersectionObserver` is absent). Always disconnect the previous observer on re-mount, close, or `sketchReset`.
3. **CSS (`tools/maker/app.css`):**
   - Keep `[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }` and `.sb-bar` safe-area padding untouched.
   - Use only `var(--*)` tokens from `tools/maker/tokens.css` (zero raw `#`, `rgb(`, or `rgba(` literals). Set `.sb-pick-sheet` to `height: min(624px, calc(100dvh - 210px)); box-sizing: border-box; padding-bottom: env(safe-area-inset-bottom);`.
4. **Measured headless Chrome bounds (EA trial, fresh demo project → More → Bake Sketchbook):**
   - `390×844 DPR 3`: closed `recH=48`, `bakeBottom=834/844` (10 px clearance), `minBtn=44`, `outside=[]`, 0 scroll; open sheet `top=220, bottom=844, left=0, right=390, h=624, w=390`, close button `w=44, h=44, left=334, top=242, right=378, bottom=286`, 0 overlap/overflow, `nestedStudio=0`, lazy thumb opaque `1623` px; Escape and scrim tap both close sheet and return focus to `sb:pick:open`.
   - `360×800 DPR 3`: closed `recH=48`, `bakeBottom=790/800` (10 px clearance), `minBtn=44`, `outside=[]`, 0 scroll; open sheet `top=210, bottom=800, left=0, right=360, h=590, w=360`, close button `w=44, h=44, left=304, top=232, right=348, bottom=276`, 0 overlap/overflow, `nestedStudio=0`, lazy thumb opaque `1623` px.
   - `360×800 DPR 1`: closed `recH=48`, `bakeBottom=790/800` (10 px clearance), `minBtn=44`, `outside=[]`, 0 scroll; open sheet `top=210, bottom=800, left=0, right=360, h=590, w=360`, close button `w=44, h=44, left=304, top=232, right=348, bottom=276`, 0 overlap/overflow, `nestedStudio=0`, lazy thumb opaque `1623` px.

## Decisions

- **Size:** EA trial tree (git write-tree) `7da62be7c7fb2d8e1c5078104111783cc718a8d7` is `348` changed lines (`+327 -21`), within the `350` target. The trial commit is `8b50abe00fb08b1a035774e610a1f9b4ed02cd4c`.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tools/maker/sketchbook-picker.ts` | new | 122 | `77d09792a47c20a903552606d1de73aae76686e7` |
| `tools/maker/sketchbook.ts` | update | 215 | `21bdbf9e2c1801084ae37578605d207ef911dad4` |
| `tools/maker/home.ts` | update | 865 | `e59ca8475549d34d2ea46d5a43149e48426b75de` |
| `tools/maker/app.css` | update | 357 | `f9d851dd7debe8fed2ae13e1446b721fbceb4cb8` |
| `tests/tools/sb-1a-sketchbook.test.ts` | update | 103 | `aa56394bf2f92d89b0679f12086f5f08433d3315` |
| `tests/tools/sb-1a2-picker.test.ts` | new | 106 | `03525c9c3a9d13ad13d06a37b28bb14d61d7ded2` |
| `tests/FLOOR` | update | 1 | `11ad8113c23abb178fc61af4fc94af676447e5f7` |

## Out of scope / do not touch

- No tab bar, search field, Roll 4, reference row, Palette, Debug or Colour.
- No format change and zero schema bumps. No CN.
- Do not edit `src/`, `scripts/`, `package.json`, or `package-lock.json`.
- Do not write the project, the map object, or device storage from the Sketchbook or picker.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1a2.md)"` <= 350 target, hard cap 400 (EA trial: 348 changed lines, `+327 -21`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (no dependency violations, including no circular imports).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1758 pass / 0 fail`, `FLOOR 1758`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts` passes.
- b2s smoke: `37 ok`, `SMOKE PASS`. f4b1 smoke: `SMOKE PASS`.
- Headless Chrome at `390×844 DPR 3`, `360×800 DPR 3` and `360×800 DPR 1` (sheet closed and open): 0 errors, no page scroll, sheet bottom `<= innerHeight` and right `<= innerWidth` (624 px @390, 590 px @360), close button and every control `>= 44×44 px` and fully inside the viewport, 0 overlap/overflow, lazy thumbnails baked, Escape and scrim tap close sheet and return focus to the recipe button.
- 7/7 permanent pins unchanged.
- Branch `step/sb-1a2-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `7da62be7c7fb2d8e1c5078104111783cc718a8d7`, on base `8801bfaa`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index cfdfb83..11ad811 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1750
+1758
diff --git a/tests/tools/sb-1a-sketchbook.test.ts b/tests/tools/sb-1a-sketchbook.test.ts
index 125d919..aa56394 100644
--- a/tests/tools/sb-1a-sketchbook.test.ts
+++ b/tests/tools/sb-1a-sketchbook.test.ts
@@ -35,7 +35,7 @@ test("SB-1a-R3/R6: default 4x zoom, read-only name + vN, Offline chip, no tab ba
   const html = sketchSheet();
   assert.match(html, /class="sb-chip"[^>]*>.*Offline/);
   assert.match(html, /<span class="sb-name">Moss Crate<\/span><span class="sb-ver">v1<\/span>/);
-  assert.doesNotMatch(html, /<button[^>]*>[^<]*Moss Crate/);
+  assert.match(html, /<button[^>]*data-act="sb:pick:open"[^>]*aria-haspopup="dialog"/);
   assert.doesNotMatch(html, /role="tablist"/);
   assert.match(html, /data-act="sb:zoom:4" aria-pressed="true"/);
   assert.match(html, /data-act="sb:bake">Bake<\/button>/);
diff --git a/tests/tools/sb-1a2-picker.test.ts b/tests/tools/sb-1a2-picker.test.ts
new file mode 100644
index 0000000..03525c9
--- /dev/null
+++ b/tests/tools/sb-1a2-picker.test.ts
@@ -0,0 +1,106 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import test from "node:test";
+import { RECIPE_DEFAULT_SEED } from "../../src/art/index.ts";
+import { RECIPE_MAX_PROJECT } from "../../src/project/read/index.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchPickerOpen, sketchReset, sketchSheet, sketchState, type Canvas2DLike, type SketchRecipeItem } from "../../tools/maker/sketchbook.ts";
+import { bakeThumb, buildPickerRows, clearThumbCache, drawThumb, mountPickerSheet, pickerSubtitle, SB_THUMB_SIZE, thumbCacheSize } from "../../tools/maker/sketchbook-picker.ts";
+const ZERO = 0, NONE_STR = "none", DEMO = join(process.cwd(), "data/templates/demo.tileproj"), D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
+const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
+const baseRecipe = (): Record<string, unknown> => JSON.parse(readText("recipes/moss-crate@1.json")) as Record<string, unknown>;
+const makeMulti = (placedRef?: string, placedSeed?: number, placedParams?: Record<string, unknown>): Record<string, string> => {
+  const b = baseRecipe(), map = JSON.parse(readText(D_MP)) as { objects: Record<string, unknown>[] };
+  if (placedRef !== undefined) {
+    map.objects = [{ id: "o1", c: 1, r: 1, recipe: { ref: placedRef, seed: placedSeed, params: placedParams } }];
+  }
+  return { "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: JSON.stringify(map), "recipes/moss-crate@1.json": JSON.stringify({ ...b, id: "moss-crate", version: 1, name: "Moss Crate" }), "recipes/moss-crate@2.json": JSON.stringify({ ...b, id: "moss-crate", version: 2, name: "Moss Crate" }), "recipes/moss-crate@10.json": JSON.stringify({ ...b, id: "moss-crate", version: 10, name: "Moss Crate" }), "recipes/oak-box@1.json": JSON.stringify({ ...b, id: "oak-box", version: 1, name: "Moss Crate" }), "recipes/apple@1.json": JSON.stringify({ ...b, id: "apple", version: 1, name: "Apple" }) };
+};
+test("SB-1a2: recipe button has aria-haspopup, aria-expanded and SVG chevron and opens Choose a recipe sheet", () => {
+  sketchReset();
+  openSketchbook({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json") }, D_ST, null);
+  const closed = sketchSheet();
+  assert.match(closed, /class="sb-rec-btn" data-act="sb:pick:open" aria-haspopup="dialog" aria-expanded="false" aria-label="Choose recipe, current Moss Crate, version 1".*<svg class="sb-chev"/);
+  assert.doesNotMatch(closed, /class="sb-pick-sheet"/);
+  sketchAct("sb:pick:open");
+  assert.equal(sketchPickerOpen(), true);
+  assert.match(sketchSheet(), /aria-expanded="true".*<h2 id="sb-pick-title">Choose a recipe<\/h2>.*1 recipe in this project/);
+  sketchReset();
+});
+test("SB-1a2: pickerSubtitle formats singular, plural and multi-version counts", () => {
+  const mk = (id: string, version: number): SketchRecipeItem => ({ ref: id + "@" + String(version), id, version, name: id, w: 16, h: 16, doc: {} });
+  assert.deepEqual([pickerSubtitle([mk("a", 1)]), pickerSubtitle([mk("a", 1), mk("b", 1)]), pickerSubtitle([mk("a", 2), mk("a", 1)]), pickerSubtitle([mk("a", 2), mk("a", 1), mk("b", 1)])], ["1 recipe in this project", "2 recipes in this project", "1 recipe · 2 versions in this project", "2 recipes · 3 versions in this project"]);
+});
+test("SB-1a2: rows group @10 before @2, sort alphabetically, show Latest pill and disambiguate duplicate names", () => {
+  sketchReset();
+  openSketchbook(makeMulti(), D_ST, null);
+  const rows = buildPickerRows(sketchState().items, "apple@1", null);
+  assert.deepEqual(rows.map((r) => r.item.ref), ["apple@1", "moss-crate@10", "moss-crate@2", "moss-crate@1", "oak-box@1"]);
+  assert.deepEqual(rows.map((r) => r.latest), [false, true, false, false, false]);
+  assert.deepEqual(rows.map((r) => r.dupName), [false, true, true, true, true]);
+  assert.deepEqual([rows[1]?.sizeLabel ?? NONE_STR, rows[4]?.sizeLabel ?? NONE_STR], ["19×27 px · moss-crate", "19×27 px · oak-box"]);
+  sketchReset();
+});
+test("SB-1a2: Current and On map tags update on switch and tapping current row changes nothing", () => {
+  sketchReset();
+  openSketchbook(makeMulti("moss-crate@2", 77, { moss: 3 }), D_ST, { kind: "object", ref: "o1" });
+  const tagOf = (ref: string) => buildPickerRows(sketchState().items, sketchState().item?.ref ?? NONE_STR, sketchState().origin?.ref ?? null).find((r) => r.item.ref === ref)?.tag;
+  assert.equal(tagOf("moss-crate@2"), "✓ Current · On map");
+  sketchAct("sb:pick:open");
+  const before = sketchState().baked;
+  sketchAct("sb:pick:ref:moss-crate@2");
+  assert.deepEqual([sketchPickerOpen(), sketchState().baked === before], [false, true]);
+  sketchAct("sb:pick:ref:apple@1");
+  assert.deepEqual([tagOf("apple@1"), tagOf("moss-crate@2")], ["✓ Current", "On map"]);
+  sketchReset();
+});
+test("SB-1a2: seed and params reset to RECIPE_DEFAULT_SEED on other recipes/versions and restore on origin return", () => {
+  sketchReset();
+  openSketchbook(makeMulti("moss-crate@2", 42, { moss: 3, lush: false }), D_ST, { kind: "object", ref: "o1" });
+  sketchAct("sb:pick:ref:moss-crate@10");
+  assert.deepEqual([sketchState().seed, sketchState().params], [RECIPE_DEFAULT_SEED, undefined]);
+  sketchAct("sb:pick:ref:moss-crate@2");
+  assert.deepEqual([sketchState().seed, sketchState().params], [42, { moss: 3, lush: false }]);
+  sketchReset();
+});
+test("SB-1a2: drawThumb fits sprite nearest-neighbour in 48x48 and thumb cache caps at RECIPE_MAX_PROJECT", () => {
+  clearThumbCache();
+  const item: SketchRecipeItem = { ref: "moss-crate@1", id: "moss-crate", version: 1, name: "Moss Crate", w: 19, h: 27, doc: baseRecipe() }, res = bakeThumb(item, null, 16);
+  let out: Uint8ClampedArray = new Uint8ClampedArray(0);
+  const ctx: Canvas2DLike = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: (img) => (out = img.data) };
+  assert.equal(res.ok, true);
+  if (res.ok) {
+    drawThumb(ctx, res.baked);
+  }
+  assert.ok(out.length === SB_THUMB_SIZE * SB_THUMB_SIZE * 4 && out.filter((v, i) => i % 4 === 3 && v > ZERO).length > 200);
+  for (let i = 0; i < RECIPE_MAX_PROJECT + 5; i++) {
+    bakeThumb({ ...item, ref: "r" + String(i) + "@1", id: "r" + String(i) }, null, 16);
+  }
+  assert.equal(thumbCacheSize(), RECIPE_MAX_PROJECT);
+  clearThumbCache();
+});
+test("SB-1a2: mountPickerSheet falls back when IntersectionObserver is absent and marks broken thumbs", () => {
+  clearThumbCache();
+  const g = globalThis as { IntersectionObserver?: unknown }, prevIO = g.IntersectionObserver;
+  g.IntersectionObserver = undefined;
+  try {
+    const drawn: string[] = [], errs: string[] = [];
+    const mkC = (ref: string) => ({ getAttribute: () => ref, getContext: () => ({ createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: () => drawn.push(ref) }), parentElement: { classList: { add: (c: string) => errs.push(ref + ":" + c) } } });
+    mountPickerSheet({ querySelector: () => ({ clientHeight: 400, querySelector: () => null, querySelectorAll: () => [mkC("ok@1"), mkC("bad@1")] }) }, [{ ref: "ok@1", id: "ok", version: 1, name: "Ok", w: 19, h: 27, doc: baseRecipe() }, { ref: "bad@1", id: "bad", version: 1, name: "Bad", w: 16, h: 16, doc: { broken: true } }], null, 16);
+    assert.deepEqual([drawn, errs], [["ok@1"], ["bad@1:is-err"]]);
+  } finally {
+    g.IntersectionObserver = prevIO;
+    clearThumbCache();
+  }
+});
+test("SB-1a2: close returns focus to recipe button and session never mutates project files", () => {
+  sketchReset();
+  const files = makeMulti(), snap = JSON.stringify(files);
+  openSketchbook(files, D_ST, null);
+  sketchAct("sb:pick:open");
+  sketchAct("sb:pick:close");
+  let focused = false;
+  mountSketchCanvas({ querySelector: (sel: string) => (sel === 'button[data-act="sb:pick:open"]' ? { focus: () => (focused = true) } : null) });
+  assert.deepEqual([focused, JSON.stringify(files)], [true, snap]);
+  sketchReset();
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 5b1d351..f9d851d 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -312,7 +312,7 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); display: inline-block; }
 .sb-wrap { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; padding: 10px 12px 0; box-sizing: border-box; overflow: hidden; }
 .sb-card { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: 16px; background: var(--surface); border: 1px solid var(--line); box-sizing: border-box; }
-.sb-head { display: flex; align-items: center; gap: 8px; min-height: 32px; }
+.sb-head { display: flex; align-items: center; gap: 8px; min-height: 48px; }
 .sb-name { font-weight: 700; font-size: 0.98rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
 .sb-ver { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.76rem; font-weight: 700; }
 .sb-meta { margin-left: auto; flex: none; color: var(--muted); font-size: 0.8rem; font-weight: 600; white-space: nowrap; }
@@ -327,3 +327,31 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-empty-area { flex: 1; display: grid; place-items: center; }
 .sb-empty { max-width: 320px; text-align: center; display: flex; flex-direction: column; gap: 8px; padding: 18px; }
 .sb-empty h2 { margin: 0; font-size: 1.05rem; }
+/* SB-1a2: raised indigo recipe button + Choose a recipe modal bottom sheet. */
+.sb-rec-btn { flex: 1 1 auto; min-width: 0; min-height: 48px; padding: 0 12px; border-radius: 14px; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; text-align: left; border: 2px solid var(--toy-line); background: linear-gradient(180deg, var(--toy-indigo-a), var(--toy-indigo-b)); color: var(--toy-indigo-ink); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 3px 0 var(--toy-lip); font-weight: 700; box-sizing: border-box; }
+.sb-rec-btn:active { transform: translateY(2px); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 1px 0 var(--toy-lip); }
+.sb-rec-btn .sb-name { flex: 1 1 auto; min-width: 0; }
+.sb-chev { flex: none; transition: transform 120ms ease; }
+.sb-rec-btn[aria-expanded="true"] .sb-chev { transform: rotate(180deg); }
+.sb-pick-layer { position: fixed; inset: 0; z-index: 7; display: flex; align-items: flex-end; justify-content: center; }
+.sb-pick-scrim { position: absolute; inset: 0; background: var(--scrim); }
+.sb-pick-sheet { position: relative; z-index: 1; width: min(390px, 100%); height: min(624px, calc(100dvh - 210px)); box-sizing: border-box; display: flex; flex-direction: column; background: var(--surface); color: var(--ink); border-radius: 20px 20px 0 0; box-shadow: var(--sheet-shadow); padding-bottom: env(safe-area-inset-bottom); overflow: hidden; }
+.sb-grab { flex: none; display: flex; justify-content: center; padding: 10px 0 4px; touch-action: none; cursor: grab; }
+.sb-grab-bar { width: 40px; height: 4px; border-radius: 999px; background: var(--line); }
+.sb-pick-head { flex: none; display: flex; align-items: center; gap: 10px; padding: 4px 12px 10px 16px; border-bottom: 1px solid var(--line); }
+.sb-pick-titles { flex: 1 1 auto; min-width: 0; }
+.sb-pick-titles h2 { margin: 0; font-size: 1.08rem; font-weight: 700; line-height: 1.25; }
+.sb-pick-sub { margin: 2px 0 0; font-size: 0.8rem; color: var(--muted); }
+.sb-pick-close { flex: none; min-width: 44px; min-height: 44px; padding: 0; display: inline-grid; place-items: center; font-size: 1rem; }
+.sb-pick-list { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 9px; box-sizing: border-box; }
+.sb-row { flex: none; width: 100%; min-height: 64px; padding: 8px 10px; border-radius: 14px; border: 2px solid var(--line); background: var(--surface-2); color: var(--ink); display: flex; align-items: center; gap: 10px; text-align: left; cursor: pointer; box-sizing: border-box; }
+.sb-row.is-current { background: var(--toy-on); border-color: var(--toy-gold); outline: 2px solid var(--toy-gold); }
+.sb-thumb { flex: none; width: 48px; height: 48px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); display: grid; place-items: center; overflow: hidden; }
+.sb-thumb.is-err { background: var(--surface-2); border-style: dashed; }
+.sb-thumb canvas { width: 48px; height: 48px; image-rendering: pixelated; image-rendering: crisp-edges; display: block; }
+.sb-row-mid { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
+.sb-row-name { font-weight: 700; font-size: 0.94rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.sb-row-meta { font-size: 0.78rem; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.sb-tag { font-size: 0.76rem; font-weight: 700; color: var(--toy-indigo-ink); }
+.sb-row-end { flex: none; display: inline-flex; align-items: center; gap: 6px; }
+.sb-latest { padding: 2px 7px; border-radius: 999px; background: var(--ok-soft); border: 1px solid var(--ok); color: var(--ok); font-size: 0.72rem; font-weight: 700; }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index bb94866..e59ca84 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -19,7 +19,8 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
-import { mountSketchCanvas, openSketchbook, sketchAct, sketchReset, sketchSheet } from "./sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchPickerOpen, sketchReset, sketchSheet } from "./sketchbook.ts";
+import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell, stageRadialTap } from "./stage.ts";
@@ -799,11 +800,31 @@ function holdPointer(ev: PointerEvent): void {
   }
   held = null;
 }
+let sbGrab: { id: number; y: number } | null = null;
+function sbGrabPointer(ev: PointerEvent): void {
+  if (!sketchPickerOpen()) return;
+  if (ev.type === "pointerdown") {
+    sbGrab = ev.target instanceof Element && ev.target.closest('[data-sb-grab="1"]') !== null ? { id: ev.pointerId, y: ev.clientY } : null;
+    return;
+  }
+  if (sbGrab === null || ev.pointerId !== sbGrab.id || (ev.type !== "pointerup" && ev.type !== "pointercancel")) return;
+  const swiped = ev.type === "pointerup" && ev.clientY - sbGrab.y >= SB_SWIPE_CLOSE_PX;
+  sbGrab = null;
+  if (swiped) {
+    go("sb:pick:close");
+  }
+}
+document.addEventListener("keydown", (ev) => {
+  if (ev.key !== "Escape" || !sketchPickerOpen()) return;
+  ev.preventDefault();
+  go("sb:pick:close");
+});
 const POINTER_EVENTS = ["pointerdown", "pointermove", "pointerup", "pointercancel"] as const;
 for (const kind of POINTER_EVENTS) {
   document.addEventListener(kind, (ev) => {
     const p = ev as PointerEvent;
     toastPointer(p);
+    sbGrabPointer(p);
     track(p);
   }, true);
   document.addEventListener(kind, (ev) => {
diff --git a/tools/maker/sketchbook-picker.ts b/tools/maker/sketchbook-picker.ts
new file mode 100644
index 0000000..77d0979
--- /dev/null
+++ b/tools/maker/sketchbook-picker.ts
@@ -0,0 +1,122 @@
+import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues } from "../../src/art/index.ts";
+import { RECIPE_MAX_PROJECT } from "../../src/project/read/index.ts";
+import { esc } from "./html.ts";
+export type SketchRecipeItem = { readonly ref: string; readonly id: string; readonly version: number; readonly name: string; readonly w: number; readonly h: number; readonly doc: unknown };
+export type Canvas2DLike = { createImageData(w: number, h: number): { readonly data: Uint8ClampedArray }; putImageData(img: { readonly data: Uint8ClampedArray }, x: number, y: number): void };
+export type SketchOrigin = { readonly ref: string; readonly seed: number; readonly params: RecipeParamValues | undefined };
+export type PickerRowView = { readonly item: SketchRecipeItem; readonly latest: boolean; readonly dupName: boolean; readonly isCurrent: boolean; readonly isOrigin: boolean; readonly sizeLabel: string; readonly tag: string };
+export type PickerHost = { querySelector(sel: string): unknown };
+export const SB_THUMB_SIZE = 48, SB_SWIPE_CLOSE_PX = 40;
+const ZERO = 0, RGBA_STEP = 4, EMPTY_STR = "";
+const CHEV_SVG = '<svg class="sb-chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
+const thumbCache = new Map<string, BakeResult>();
+let activeObserver: { disconnect(): void } | null = null;
+export function disconnectThumbObserver(): void {
+  activeObserver?.disconnect();
+  activeObserver = null;
+}
+export function clearThumbCache(): void {
+  thumbCache.clear();
+  disconnectThumbObserver();
+}
+export const thumbCacheSize = (): number => thumbCache.size;
+export const pickerSubtitle = (items: readonly SketchRecipeItem[]): string => {
+  const groups = new Set(items.map((it) => it.id)).size, base = String(groups) + (groups === 1 ? " recipe" : " recipes");
+  return items.length > groups ? base + " · " + String(items.length) + " versions in this project" : base + " in this project";
+};
+export function buildPickerRows(items: readonly SketchRecipeItem[], currentRef: string, originRef: string | null): PickerRowView[] {
+  const countById = new Map<string, number>(), highestById = new Map<string, number>(), idsByName = new Map<string, Set<string>>();
+  for (const it of items) {
+    countById.set(it.id, (countById.get(it.id) ?? ZERO) + 1);
+    highestById.set(it.id, Math.max(highestById.get(it.id) ?? ZERO, it.version));
+    const key = it.name.toLowerCase(), set = idsByName.get(key) ?? new Set<string>();
+    set.add(it.id);
+    idsByName.set(key, set);
+  }
+  return items.map((item) => {
+    const latest = (countById.get(item.id) ?? ZERO) > 1 && highestById.get(item.id) === item.version;
+    const dupName = (idsByName.get(item.name.toLowerCase())?.size ?? ZERO) > 1;
+    const isCurrent = item.ref === currentRef, isOrigin = originRef !== null && item.ref === originRef;
+    const sizeBase = String(item.w) + "×" + String(item.h) + " px", sizeLabel = dupName ? sizeBase + " · " + item.id : sizeBase;
+    const tag = isCurrent && isOrigin ? "✓ Current · On map" : isCurrent ? "✓ Current" : isOrigin ? "On map" : EMPTY_STR;
+    return { item, latest, dupName, isCurrent, isOrigin, sizeLabel, tag };
+  });
+}
+export const paramsForRef = (ref: string, origin: SketchOrigin | null): { readonly seed: number; readonly params: RecipeParamValues | undefined } =>
+  origin !== null && origin.ref === ref ? { seed: origin.seed, params: origin.params } : { seed: RECIPE_DEFAULT_SEED, params: undefined };
+export function bakeThumb(item: SketchRecipeItem, origin: SketchOrigin | null, tile: number): BakeResult {
+  const hit = thumbCache.get(item.ref);
+  if (hit !== undefined) return hit;
+  const { seed, params } = paramsForRef(item.ref, origin), res = bakeRecipe(item.doc, params, seed, tile);
+  if (thumbCache.size >= RECIPE_MAX_PROJECT) {
+    const oldest = thumbCache.keys().next().value;
+    if (oldest !== undefined) {
+      thumbCache.delete(oldest);
+    }
+  }
+  thumbCache.set(item.ref, res);
+  return res;
+}
+export function drawThumb(ctx: Canvas2DLike, baked: BakedRecipe, size = SB_THUMB_SIZE): void {
+  const img = ctx.createImageData(size, size), dst = img.data, src = baked.rgba, scale = Math.min(size / baked.w, size / baked.h);
+  const dw = Math.max(1, Math.round(baked.w * scale)), dh = Math.max(1, Math.round(baked.h * scale)), ox = Math.floor((size - dw) / 2), oy = Math.floor((size - dh) / 2);
+  for (let y = ZERO; y < dh; y++) {
+    const sy = Math.min(baked.h - 1, Math.floor((y * baked.h) / dh));
+    for (let x = ZERO; x < dw; x++) {
+      const sx = Math.min(baked.w - 1, Math.floor((x * baked.w) / dw)), si = (sy * baked.w + sx) * RGBA_STEP, di = ((oy + y) * size + (ox + x)) * RGBA_STEP;
+      dst[di] = src[si] ?? ZERO;
+      dst[di + 1] = src[si + 1] ?? ZERO;
+      dst[di + 2] = src[si + 2] ?? ZERO;
+      dst[di + 3] = src[si + 3] ?? ZERO;
+    }
+  }
+  ctx.putImageData(img, ZERO, ZERO);
+}
+export const recipeButtonHtml = (item: SketchRecipeItem, open: boolean): string =>
+  '<button type="button" class="sb-rec-btn" data-act="sb:pick:open" aria-haspopup="dialog" aria-expanded="' + (open ? "true" : "false") + '" aria-label="' + esc("Choose recipe, current " + item.name + ", version " + String(item.version)) + '"><span class="sb-name">' + esc(item.name) + '</span><span class="sb-ver">v' + String(item.version) + "</span>" + CHEV_SVG + "</button>";
+export function pickerSheetHtml(items: readonly SketchRecipeItem[], currentRef: string, originRef: string | null): string {
+  const rows = buildPickerRows(items, currentRef, originRef).map((r) => {
+    const cls = r.isCurrent ? "sb-row is-current" : "sb-row", cur = r.isCurrent ? ' aria-current="true"' : EMPTY_STR;
+    const tag = r.tag === EMPTY_STR ? EMPTY_STR : '<span class="sb-tag">' + esc(r.tag) + "</span>", latest = r.latest ? '<span class="sb-latest">Latest</span>' : EMPTY_STR;
+    return '<button type="button" class="' + cls + '" data-act="sb:pick:ref:' + esc(r.item.ref) + '" data-sb-row="' + esc(r.item.ref) + '"' + cur + '><span class="sb-thumb"><canvas data-sb-thumb="' + esc(r.item.ref) + '" width="' + String(SB_THUMB_SIZE) + '" height="' + String(SB_THUMB_SIZE) + '" aria-hidden="true"></canvas></span><span class="sb-row-mid"><span class="sb-row-name">' + esc(r.item.name) + '</span><span class="sb-row-meta">' + esc(r.sizeLabel) + "</span>" + tag + '</span><span class="sb-row-end">' + latest + '<span class="sb-ver">v' + String(r.item.version) + "</span></span></button>";
+  }).join("");
+  return '<div class="sb-pick-layer"><div class="sb-pick-scrim" data-act="sb:pick:close"></div><section class="sb-pick-sheet" role="dialog" aria-modal="true" aria-labelledby="sb-pick-title"><div class="sb-grab" data-sb-grab="1"><span class="sb-grab-bar" aria-hidden="true"></span></div><header class="sb-pick-head"><div class="sb-pick-titles"><h2 id="sb-pick-title">Choose a recipe</h2><p class="sb-pick-sub">' + esc(pickerSubtitle(items)) + '</p></div><button type="button" class="btn ghost sb-pick-close" data-act="sb:pick:close" aria-label="Close">✕</button></header><div class="sb-pick-list" data-sb-list="1">' + rows + "</div></section></div>";
+}
+type ThumbCanvas = { getAttribute(name: string): string | null; getContext?: (k: "2d") => Canvas2DLike | null; parentElement?: { classList?: { add(c: string): void } } | null };
+type ThumbObs = { observe(t: unknown): void; unobserve(t: unknown): void; disconnect(): void };
+type ThumbObsCtor = new (cb: (entries: readonly { isIntersecting: boolean; target: unknown }[]) => void, opts: { root: unknown }) => ThumbObs;
+type ScrollList = { clientHeight?: number; querySelector(s: string): { offsetTop?: number; offsetHeight?: number; scrollIntoView?: (o: { block: string }) => void } | null; querySelectorAll(s: string): Iterable<ThumbCanvas> };
+export function mountPickerSheet(root: PickerHost, items: readonly SketchRecipeItem[], origin: SketchOrigin | null, tile: number): void {
+  disconnectThumbObserver();
+  const list = root.querySelector('[data-sb-list="1"]') as ScrollList | null;
+  if (list === null) return;
+  const cur = list.querySelector(".sb-row.is-current");
+  if (cur !== null && typeof list.clientHeight === "number" && typeof cur.offsetTop === "number" && typeof cur.offsetHeight === "number" && cur.offsetTop + cur.offsetHeight > list.clientHeight) {
+    cur.scrollIntoView?.({ block: "nearest" });
+  }
+  const byRef = new Map(items.map((it) => [it.ref, it]));
+  const paintOne = (el: ThumbCanvas): void => {
+    const ref = el.getAttribute("data-sb-thumb"), item = ref === null ? undefined : byRef.get(ref);
+    if (item === undefined || typeof el.getContext !== "function") return;
+    const res = bakeThumb(item, origin, tile), ctx = el.getContext("2d");
+    if (!res.ok || ctx === null) {
+      el.parentElement?.classList?.add("is-err");
+      return;
+    }
+    drawThumb(ctx, res.baked);
+  };
+  const canvases = [...list.querySelectorAll("canvas[data-sb-thumb]")], IO = (globalThis as { IntersectionObserver?: ThumbObsCtor }).IntersectionObserver;
+  if (typeof IO !== "function") {
+    canvases.forEach(paintOne);
+    return;
+  }
+  const obs = new IO((entries) => {
+    for (const entry of entries) {
+      if (!entry.isIntersecting) continue;
+      obs.unobserve(entry.target);
+      paintOne(entry.target as ThumbCanvas);
+    }
+  }, { root: list });
+  activeObserver = obs;
+  canvases.forEach((c) => obs.observe(c));
+}
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index e29c60e..21bdbf9 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -5,10 +5,10 @@ import { parseProject } from "./project-files.ts";
 import { esc } from "./html.ts";
 import { starterEmpty, starterRecipes } from "./starter.ts";
 import { studioShell } from "./studio.ts";
+import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRef, pickerSheetHtml, recipeButtonHtml, type Canvas2DLike, type PickerHost, type SketchOrigin, type SketchRecipeItem } from "./sketchbook-picker.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
-export type SketchRecipeItem = { readonly ref: string; readonly id: string; readonly version: number; readonly name: string; readonly doc: unknown };
-export type Canvas2DLike = { createImageData(w: number, h: number): { readonly data: Uint8ClampedArray }; putImageData(img: { readonly data: Uint8ClampedArray }, x: number, y: number): void };
+export type { Canvas2DLike, SketchRecipeItem };
 export const SB_ZOOM_LEVELS: readonly SketchZoom[] = [1, 2, 4];
 export const SB_DEFAULT_ZOOM: SketchZoom = 4;
 export const SB_GRID_STEP_1X = 8;
@@ -17,10 +17,10 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null });
 let state: SketchState = blankState();
 /** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
 export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
@@ -33,7 +33,9 @@ export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
     const checked = readRecipeDoc(raw, id, ver);
     if (!checked.ok) continue;
     const rawName = checked.doc["name"], name = typeof rawName === "string" && rawName.length > ZERO ? rawName : id;
-    const entry: SketchRecipeItem = { ref: id + "@" + String(ver), id, version: ver, name, doc: raw };
+    const sizeObj = isObj(checked.doc["size"]) ? checked.doc["size"] : {};
+    const w = isInt(sizeObj["w"]) ? sizeObj["w"] : DEFAULT_TILE, h = isInt(sizeObj["h"]) ? sizeObj["h"] : DEFAULT_TILE;
+    const entry: SketchRecipeItem = { ref: id + "@" + String(ver), id, version: ver, name, w, h, doc: raw };
     const list = byId.get(id);
     if (list === undefined) {
       byId.set(id, [entry]);
@@ -68,11 +70,14 @@ function tileForStage(parsed: Obj, stageId: string): number {
   return resolveRecipeTile(isObj(map) ? map : {}, proj["settings"]);
 }
 export const sketchOpen = (): boolean => state.open;
+export const sketchPickerOpen = (): boolean => state.open && state.pickerOpen;
 export const sketchState = (): Readonly<SketchState> => state;
 export function sketchReset(): void {
+  clearThumbCache();
   state = blankState();
 }
 export function openSketchbook(files: DocText, stageId: string, sel: unknown): { readonly toast: string | null } {
+  clearThumbCache();
   const parsed = parseProject(files), docs: Obj = parsed.ok ? parsed.files : {};
   const items = listProjectRecipes(docs), tile = tileForStage(docs, stageId);
   if (items.length === ZERO) {
@@ -87,19 +92,29 @@ export function openSketchbook(files: DocText, stageId: string, sel: unknown): {
     state = { ...blankState(), open: true, empty: "default", tile };
     return { toast: null };
   }
-  const seed = exact !== undefined && placed !== null ? placed.seed : RECIPE_DEFAULT_SEED;
-  const params = exact !== undefined && placed !== null ? placed.params : undefined;
+  const origin: SketchOrigin | null = exact !== undefined && placed !== null ? { ref: exact.ref, seed: placed.seed, params: placed.params } : null;
+  const { seed, params } = paramsForRef(chosen.ref, origin);
   const toast = placed !== null && exact === undefined ? "This object's recipe can't be shown. Showing " + chosen.name + "." : null;
   const baked = bakeRecipe(chosen.doc, params, seed, tile);
-  state = { open: true, empty: null, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked };
+  state = { open: true, empty: null, items, origin, pickerOpen: false, returnFocus: false, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked };
   return { toast };
 }
 export function sketchAct(act: string): { readonly closed: boolean } {
   if (!state.open) return { closed: false };
   if (act === "sb:close") {
+    clearThumbCache();
     state = blankState();
     return { closed: true };
   }
+  if (act === "sb:pick:open" && state.item !== null) return (state = { ...state, pickerOpen: true, returnFocus: false }, { closed: false });
+  if (act === "sb:pick:close" && state.pickerOpen) return (state = { ...state, pickerOpen: false, returnFocus: true }, { closed: false });
+  if (act.startsWith("sb:pick:ref:") && state.item !== null) {
+    const ref = act.slice(12), next = ref === state.item.ref ? null : state.items.find((it) => it.ref === ref);
+    if (next === undefined) return { closed: false };
+    const { seed, params } = next === null ? state : paramsForRef(next.ref, state.origin);
+    state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, baked: bakeRecipe(next.doc, params, seed, state.tile) };
+    return { closed: false };
+  }
   if (act === "sb:zoom:1" || act === "sb:zoom:2" || act === "sb:zoom:4") {
     state = { ...state, zoom: Number(act.slice(8)) as SketchZoom };
     return { closed: false };
@@ -158,14 +173,27 @@ export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: S
   }
   ctx.putImageData(img, ZERO, ZERO);
 }
-export type CanvasHost = { querySelector(sel: string): { getContext?: (k: "2d") => Canvas2DLike | null } | null };
+export type CanvasHost = PickerHost;
 export function mountSketchCanvas(root: CanvasHost): void {
-  if (!state.open || state.baked === null || !state.baked.ok) return;
-  const el = root.querySelector('canvas[data-sb-canvas="1"]');
-  if (el === null || typeof el.getContext !== "function") return;
-  const ctx = el.getContext("2d");
-  if (ctx === null) return;
-  drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
+  if (!state.open) {
+    disconnectThumbObserver();
+    return;
+  }
+  if (state.baked !== null && state.baked.ok) {
+    const el = root.querySelector('canvas[data-sb-canvas="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+    const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
+    if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
+  }
+  if (state.pickerOpen) {
+    mountPickerSheet(root, state.items, state.origin, state.tile);
+    return;
+  }
+  disconnectThumbObserver();
+  if (state.returnFocus) {
+    state = { ...state, returnFocus: false };
+    const btn = root.querySelector('button[data-act="sb:pick:open"]') as { focus?: () => void } | null;
+    btn?.focus?.();
+  }
 }
 export function sketchSheet(): string {
   if (!state.open) return "";
@@ -181,6 +209,7 @@ export function sketchSheet(): string {
     : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
-  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head"><span class="sb-name">' + esc(state.item.name) + '</span><span class="sb-ver">v' + String(state.item.version) + '</span><span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button></div></div>';
-  return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + "</div>";
+  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button></div></div>';
+  const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
+  return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
 }
```
