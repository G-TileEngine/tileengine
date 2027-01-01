# Step SB-1c — Bake Sketchbook Debug tab additions (Op-ID, Marks, display-only Normals, Art Health, Macros M1–M8, Copy checks.json, Copy Macros for AI, paletteLock pill)

- **Step:** Phase 1c.4, Step SB-1c (r1, ChatA) — UI kit. Plan row 12.
- **Branch:** `step/sb-1c-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `87aedc806d0753c733e828d4f8d5e3ec6cb26e88` (or the docs-only commit that added `docs/maker/steps/step-sb-1c.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1c.md`). `87aedc80` (v14b) is a docs-only update; no product file changed since `f19f0f79`.
- **Expected trial tree:** `b72a514a744fa9b2e3884279b773436f5850ded8` (`tests/FLOOR` `1796` -> `1806`).
- **Step size:** 400 changed lines (`+369 -31`), above the <= 350 preferred target and within the <= 400 hard cap.
- **EA ruling SB-1c-R1 (no split):** v2 includes UX's rulings and fits in 400 counted lines without compacting statements, so it ships as one step. It is over the 350 preferred target because it adds three views, two accordions, three copy actions, the pill and the expandable Op-ID note, plus 10 tests. Splitting would repeat the Debug shell wiring in a second step. This v3 rebases v2 onto 87aedc80 with a byte-identical product diff and replaces the earlier SB-1c kits.

## Goal

Add the SB-1c Debug tab additions from `docs/maker/phase-1c4-slice-plan.md` row 12 and UX `docs/maker/bake-sketchbook-1c4-ux-v2.md` §5, §6.1, §7 and §10:

- A second chip row `Op-ID · Marks · Normals`, each a `class="pick"` toggle with `aria-pressed`.
- **Op-ID:** `panelOpId` over the `bakeRecipeInspect` attribution, one stable colour per drawing step. Tapping the picture names the step under the chips, e.g. `"Step 1 · crate"`, or `"No drawing step here (outline or empty)."`. At 360 px wide (max-width 375px), the note is one line with an ellipsis, beside a 44×44 ? button with aria-expanded. The button expands and collapses the note in place and keeps focus. Do not use ⋯.
- **Marks:** `panelLintOverlay` of the pixels behind every `warn` and `fail` check. Tapping a failing check in Art Health switches to Marks and shows only that check's pixels; tapping it again shows all marks.
- **Normals:** display-only `bakeRecipeNormalMap` RGBA. No editing, nothing stored, nothing exported.
- **Art Health** accordion, open by default, using the SB-1b2b accordion pattern: score badge, a count pill for warnings plus fails (hidden at zero), and the 1× OK / 1× fail readability pill. Fail checks come first, then warnings, outside the inner scroll, so the first one is fully visible at 360 without scrolling. Each shows its level, a plain title, the lint message, and Fix: plus the plain suggestion only when there is a suggestion. A Show M4-style button appears only when a macro matches. Passing checks fold into "✓ N checks pass", followed by "Tap a check to mark its pixels"; only these go into the inner scrolling list (max height 112 px).
- **Macros M1–M8** accordion, closed by default, same pattern. Each row shows id, name and rule, with a 44 px `Copy` for that macro. `Show M4` opens the accordion and marks that macro. M9 is alias-only and is not shown. Opening a macro never inserts code into the recipe.
- Debug thumb bar: `Copy checks.json` (primary) and `Copy Macros for AI`, using the SB-1b2b three-step copy fallback and toast ownership. Copy toasts have no Undo.
- **paletteLock pill** on the Palette recipe summary card: a display-only <span>, not a button. "✓ Palette lock" when the current recipe's paletteLock check passes. When it fails, the same pill uses the fail colours from tokens.css (--danger, --danger-soft, --danger-line) and reads "✗ Palette lock · N", where N is the number of off-palette pixels. Never hide it and never style it like a disabled button. If the recipe could not be checked, it reads "Palette lock not checked".

Zero edits to `src/` or `play-stage`, zero writes to the project, never calls any AI service. Debug content never changes baked output or stored data (Law 10).

## Rulings

- **Reuse SB-1b2b patterns:** accordion toggle keeps focus on itself after Enter or Space (`focusTab` `"health"` / `"macros"`); copy tries `navigator.clipboard.writeText`, then a hidden textarea `execCommand("copy")`, then an inline read-only selectable textarea (`"Select and copy the text below."`); each toast owns its undo and release, and a Copy toast has no undo action. The Debug body (`.sb-debug-body`) scrolls inside itself so the thumb bar stays visible; accordion lists scroll inside themselves.
- **Normals are display-only.** The Normals chip only changes the view.
- **`paletteLock` pill is display-only,** so it is a `<span>`, not a button, and has no `aria-pressed`.
- **UX placement of the pill:** the pill stays display-only on the Palette recipe summary card and shows with or without a reference.
- **checks.json** is exactly the shipped `recipe-lint` v1 envelope `{ kind, formatVersion, ok, recipeRef, score, metrics, checks }` (`fixHint` included), pretty-printed with 2-space indent, as a session copy only (DSK `bake-sketchbook-colour-format-rulings.md` §4). Colour-lint results are not included. No download.
- **Plain fix line:** the shipped `fixHint` is a structured action object, so the plain fix line shows the check's `suggestion`, the plain-language fix that ships beside `fixHint`. If there is no suggestion, omit the fix line entirely: no empty or placeholder row.
- **Macro links (UX):** bgContrast has no link. readability1x links by failure reason when the gate gives one: face reasons (faceTooSmall, eyesMerged, eyeTooSmall, eyeContrast) -> M2, weaponMerged -> M3; otherwise M2. footGap -> M1, contrastSpan -> M3, mirrorWeaponTrap -> M4, fillRatio and outlineDoubles -> M5, vfxGroundShadow -> M8. A check with no macro renders no link element at all.
- **Spacing:** every tap target in this kit's UI is at least 44×44 px, with at least 8 px between adjacent tap targets, including the Sketchbook tabs while Debug is open.
- **Copy tabs:** Palette and Debug copy actions share the existing three-step copy and toast path. Changing tabs clears an inline copy fallback.
- **Memory (Law 13):** heap snapshots over 10 rounds showed compiled V8 code growing, as on the base build; DOM nodes, listeners, closures and canvases stayed constant, so no heap fix was needed.
- **Roll 4 dimming on a 1× readability fail** is already shipped: `rollVariants` marks a candidate a keeper only when `read.pass`, and SB-1b dims non-keepers. No change here.
- **SB-1b1 test update:** `tests/tools/sb-1b1-debug-tab.test.ts` asserted that Debug has no thumb bar. SB-1c adds the Debug thumb bar, so that one assertion now checks for `Copy checks.json`.

## Done means

1. Debug shows a second chip row `Op-ID`, `Marks`, `Normals`; each is a `class="pick"` button with `aria-pressed`, and the chosen view draws in the preview with its name in the header.
2. On Op-ID, tapping the picture shows the drawing step that owns that pixel (`"Step N · <op id>"`, or the op kind when the op has no id), or `"No drawing step here (outline or empty)."`.
3. Marks shows the pixels behind warnings and fails; tapping a check in Art Health shows only that check's pixels, and tapping it again restores all marks.
4. Normals draws the pre-outline normal map and offers no editing.
5. Art Health is open by default (aria-expanded="true"), shows the score, the warning/fail count pill and the 1× readability pill, lists fails first and then warnings with level, title, message and a Fix: line only when the check has a suggestion, and folds passes into "✓ N checks pass" inside the inner scroll. Enter and Space keep focus on its toggle.
6. Macros M1–M8 is closed by default, lists exactly M1–M8 with id, name, rule and a 44 px `Copy`, and `Show M<n>` opens it on that macro. M9 is never shown.
7. `Copy checks.json` copies the recipe-lint v1 envelope; `Copy Macros for AI` copies all eight macros; each macro `Copy` copies that one. All three fallback paths work, the inline textarea is read-only, and the copy toast has no Undo button.
8. Palette shows the display-only `paletteLock` pill on the recipe summary card, with or without a reference.
9. Debug views, accordions and copies leave the baked recipe and the project files unchanged. Zero `src/`, `play-stage`, data or permanent-pin edits. 0 idle rAF, 0 intervals.
10. All gates pass (`FLOOR 1806`, `npm run green`, `depcruise src tools`, `b2s` 37 ok with check 11 at 0 resizes, `f4b1` 14 ok, and live Chrome UI check at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1`).

## Out of scope

- Colour tab, `colour-lint`, download buttons, normal-map export, editing normals or macros.
- Any edits to `src/`, `docs/`, data recipes, goldens, fixtures, or the 7 permanent pins.

## Files

| File | Action | Base blob SHA (`87aedc80`) | Trial blob SHA |
| --- | --- | --- | --- |
| `tests/FLOOR` | edit (`1796` -> `1806`) | `b4c6992e70a85109ce93ea5cd60d637566337372` | `8522d8c37137a8d33d4a51ed3bd5e8bc3436dc46` |
| `tests/tools/sb-1b1-debug-tab.test.ts` | edit (Debug thumb bar assertion) | `0a97b6033a1f8a07affed141bba35ee01ef46838` | `4d274ac1ee48deb006b577100db858a32be9df93` |
| `tests/tools/sb-1c-debug-additions.test.ts` | new (10 tests) | — | `b4f60f55c8efcf83cc6e48c2e3aec225ea968782` |
| `tools/maker/app.css` | edit | `c27fd1f23b8747e4113b4deff8fe04e652b95c2b` | `16d7a1e1c53c1d5f4f84d196cdee24ee536d37e9` |
| `tools/maker/home.ts` | edit | `3aa60fb33ab69f351c926284fe28e7702947a280` | `e45f92127e73532db2702d5eee771935c48bd51e` |
| `tools/maker/sketchbook-debug.ts` | edit | `a0bea5b1dc4ba5a7b52898492be88a1a93b221eb` | `87a2d6764703a04801416f4e9bdcc47f244a43ba` |
| `tools/maker/sketchbook-health.ts` | new | — | `97171264b683740aa6306b889939cd73932223d0` |
| `tools/maker/sketchbook-palette.ts` | edit | `618c814af6de923ef54ec464706193bced3ad909` | `2207190b9d5707282e60a4d662cc27975ccab164` |
| `tools/maker/sketchbook.ts` | edit | `4aeb3d5ab62857e0dd58acd2df9974e52093afec` | `dedba45bc359db0bd9ca32bfdb47e7e0b9da1949` |

## Architectural & style rules

- Reuse `lintRecipe`, `RECIPE_MACROS`, `panelOpId`, `panelLintOverlay`, `bakeRecipeInspect`, `opAt` and `bakeRecipeNormalMap` via `src/art/index.ts`; never touch `src/`.
- Styling uses existing tokens (F1). Every `aria-pressed` button has exactly `class="pick"`; at most one `btn primary` per sheet; no `kind ===` checks (P2).
- One statement per line (Rule 8): no comma-expression statements, no chained ternaries, no ternaries or `&&` used as statements, no multiple declarations on a new line. Two edited legacy lines in `tools/maker/sketchbook-debug.ts` already declared `res`, `cw` and `ch` together before this step and only gain the `extra` argument; legacy lines are not retrofitted. Named defaults (Law 12), bounded memory (Law 13), existing toast timer only (Law 19), no trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Reference UI measurements (trial build)

Verified in headless Chrome on the built Maker (tools/maker/build.ts): 0 console/page errors, 0 disabled buttons, 0 controls under 44×44 px. Buttons reported outside the viewport belong to scrolling content. Heap values in the first table are performance.memory after GC.

| Viewport | Debug default (Art Health open) | Op-ID tap | Macros open via Show M5 | Inline checks.json fallback | Palette pill | Idle & heap after GC (30 + 120 toggles) |
| --- | --- | --- | --- | --- | --- | --- |
| 390x844 DPR 3 | 19 ctrls, bar 179x52 + 179x52 | Step 1 · crate | 8 rows, M5 marked | read-only, recipe-lint | display-only ✓ Palette lock | 0 rAF / 0 intervals; 10.48 -> 10.87 MiB; then 11.1, 11.3, 11.47, 11.58 |
| 360x800 DPR 3 | 19 ctrls, bar 164x52 + 164x52 | Step 1 · crate | 8 rows, M5 marked | read-only, recipe-lint | display-only ✓ Palette lock | 0 rAF / 0 intervals; 10.57 -> 10.93 MiB; then 11.13, 11.32, 11.5, 11.6 |
| 360x800 DPR 1 | 19 ctrls, bar 164x52 + 164x52 | Step 1 · crate | 8 rows, M5 marked | read-only, recipe-lint | display-only ✓ Palette lock | 0 rAF / 0 intervals; 10.57 -> 10.93 MiB; then 11.13, 11.33, 11.5, 11.61 |

| Viewport | Smallest Debug-view tap target (px) | Smallest gap between adjacent tap targets | First Art Health check after tapping Op-ID |
| --- | --- | --- | --- |
| 390x844 DPR 3 | 48×44 | 8 px (sb:debug:silhouette / sb:debug:valueCheck) | Fill ratio, y 572–644, fully visible |
| 360x800 DPR 3 | 44×44 | 8 px (sb:debug:silhouette / sb:debug:valueCheck) | Fill ratio, y 598–686, fully visible |
| 360x800 DPR 1 | 44×44 | 8 px (sb:debug:silhouette / sb:debug:valueCheck) | Fill ratio, y 598–686, fully visible |

Copy Macros for AI toast reads "Copied macros for AI." with 0 Undo buttons. Enter then Space on Art Health left focus on sb:dbg:health.

### Heap check (Law 13)

CDP heap after GC, MiB, at 390×844. Round 0 is after a warm-up; each round runs 6 cycles. Debug cycles cover Art Health, Macros, Show M5, Op-ID tap, Marks, Normals and both copy buttons. Palette cycles toggle the locked palette and copy ramps twice. The base comparison was measured on 22683ea4, whose product files are identical to 87aedc80; v2 is this kit.

| Round | Base 22683ea4 Palette | v1 Palette | v1 Debug | v2 Debug |
| --- | --- | --- | --- | --- |
| 0 | 6.434 | 6.935 | 7.106 | 7.110 |
| 1 | 6.508 | 7.002 | 7.211 | 7.207 |
| 2 | 6.541 | 7.073 | 7.230 | 7.229 |
| 3 | 6.555 | 7.040 | 7.264 | 7.271 |
| 4 | 6.570 | 7.096 | 7.272 | 7.279 |
| 5 | 6.591 | 7.120 | 7.317 | 7.346 |
| 6 | 6.723 | 7.278 | 7.515 | 7.533 |
| 7 | 6.735 | 7.285 | 7.520 | 7.533 |
| 8 | 6.735 | 7.292 | 7.529 | 7.541 |
| 9 | 6.761 | 7.320 | 7.548 | 7.566 |
| 10 | 6.774 | 7.340 | 7.572 | 7.569 |
| closed | 6.716 | 7.280 | 7.463 | 7.477 |

The growth levels off and also occurs on the base build. In the v1 Debug snapshots, compiled V8 code accounts for most of the increase; closures, DOM nodes, listeners and canvases did not accumulate. No heap fix was needed.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1806 pass / 0 fail`, `FLOOR 1806`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/tools/sb-1c-debug-additions.test.ts tests/tools/sb-1b2b-palette-part-b.test.ts tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1a-sketchbook.test.ts` (49 pass / 0 fail)
5. Sequential smokes: `b2s` (37 ok `SMOKE PASS`, check 11 at 0 resizes) and `f4b1` (14 ok `SMOKE PASS`).
6. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1c.md)"` (<= 400 cap, target <= 350).
7. Live headless Chrome check at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1` (Debug default, Op-ID tap, Marks, Normals, macros open, inline fallback, Palette pill, idle/heap) with screenshots.
8. Commit `handback/step-sb-1c/r1/HANDBACK.md`, `changed-files.txt`, and `stat.txt` on `step/sb-1c-r1-chatA`.

## Reference diff

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index b4c6992..8522d8c 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1796
+1806
diff --git a/tests/tools/sb-1b1-debug-tab.test.ts b/tests/tools/sb-1b1-debug-tab.test.ts
index 0a97b60..4d274ac 100644
--- a/tests/tools/sb-1b1-debug-tab.test.ts
+++ b/tests/tools/sb-1b1-debug-tab.test.ts
@@ -27,7 +27,7 @@ test("SB-1b1: Sketch · Debug tab bar, default Silhouette, persistence across ta
   const dbgHtml = sketchSheet();
   assert.match(dbgHtml, /data-act="sb:debug:silhouette" aria-pressed="true"/);
   assert.match(dbgHtml, /class="sb-meta">Silhouette · 19×27<\/span>/);
-  assert.doesNotMatch(dbgHtml, /class="sb-bar"/);
+  assert.match(dbgHtml, /class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:dbg:copyChecks">Copy checks.json<\/button>/);
   sketchAct("sb:debug:onionFoot");
   sketchAct("sb:tab:sketch");
   assert.equal(sketchState().seed, pickedSeed);
diff --git a/tests/tools/sb-1c-debug-additions.test.ts b/tests/tools/sb-1c-debug-additions.test.ts
new file mode 100644
index 0000000..b4f60f5
--- /dev/null
+++ b/tests/tools/sb-1c-debug-additions.test.ts
@@ -0,0 +1,153 @@
+import { test, afterEach } from "node:test";
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { lintRecipe, RECIPE_MACROS, type RecipeLintCheck, type RecipeLintReport } from "../../src/art/index.ts";
+import { openSketchbook, sketchAct, sketchCopyDebug, sketchReset, sketchSheet, sketchState } from "../../tools/maker/sketchbook.ts";
+import { checksJsonText, healthHtml, macrosText, paletteLockPillHtml } from "../../tools/maker/sketchbook-health.ts";
+
+const T = { none: "", root: process.cwd() + "/data/templates/demo.tileproj/", stage: "stage_01JDAS00000000000000000001", zero: 0 };
+const demoFiles = (): Record<string, string> => Object.fromEntries(["project.json", "stages/" + T.stage + ".json", "maps/map_01JDAM00000000000000000001.json", "recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"].map((rel) => [rel, readFileSync(T.root + rel, "utf8")]));
+function setup(ref: string): Record<string, string> {
+  sketchReset();
+  const files = demoFiles();
+  openSketchbook(files, T.stage, null);
+  for (const act of ["sb:pick:ref:" + ref, "sb:tab:debug"]) sketchAct(act);
+  return files;
+}
+afterEach(sketchReset);
+
+test("SB-1c: Op-ID, Marks and Normals chips are live toggles, and a tap names the drawing step", () => {
+  setup("moss-crate@1");
+  const html = sketchSheet();
+  for (const label of ["Op-ID", "Marks", "Normals"]) assert.match(html, new RegExp(">" + label + "</button>"));
+  sketchAct("sb:debug:opId");
+  assert.equal(sketchState().debugPanel, "opId");
+  assert.match(sketchSheet(), /data-act="sb:dbg:tap"/);
+  sketchAct("sb:dbg:tap:4,4");
+  assert.notEqual(sketchState().opNote, null);
+  assert.match(sketchSheet(), /Step |No drawing step/);
+  sketchAct("sb:debug:normals");
+  assert.equal(sketchState().debugPanel, "normals");
+  assert.doesNotMatch(sketchSheet(), /data-act="sb:dbg:tap"/);
+  sketchAct("sb:debug:marks");
+  assert.equal(sketchState().debugPanel, "marks");
+});
+
+test("SB-1c: Art Health is open by default, lists warnings with a fix line, and tapping a check marks its pixels", () => {
+  setup("moss-crate@1");
+  const html = sketchSheet();
+  assert.match(html, /data-act="sb:dbg:health" aria-expanded="true"/);
+  assert.match(html, /Art Health/);
+  assert.match(html, /Fix: /);
+  assert.match(html, /checks pass/);
+  sketchAct("sb:dbg:mark:fillRatio");
+  assert.equal(sketchState().debugPanel, "marks");
+  assert.equal(sketchState().markCheck, "fillRatio");
+  sketchAct("sb:dbg:health");
+  assert.equal(sketchState().healthOpen, false);
+  assert.equal(sketchState().focusTab, "health");
+});
+
+test("SB-1c: Copy checks.json copies exactly the recipe-lint v1 envelope and writes nothing", async () => {
+  const files = setup("moss-crate@1");
+  const snap = JSON.stringify(files);
+  const item = sketchState().item;
+  assert.ok(item !== null);
+  const report = lintRecipe(item.doc, { seed: sketchState().seed, tile: sketchState().tile });
+  assert.ok("checks" in report);
+  const text = checksJsonText(report);
+  const parsed = JSON.parse(text) as Record<string, unknown>;
+  assert.deepEqual(Object.keys(parsed), ["kind", "formatVersion", "ok", "recipeRef", "score", "metrics", "checks"]);
+  assert.equal(parsed["kind"], "recipe-lint");
+  const got = await sketchCopyDebug("sb:dbg:copyChecks");
+  assert.ok(got.method === "clipboard" || got.method === "exec" || got.method === "inline");
+  assert.equal(JSON.stringify(files), snap);
+});
+
+test("SB-1c: Macros accordion lists M1 to M8, Show M opens it, and macro copies exclude M9", () => {
+  setup("moss-crate@1");
+  assert.match(sketchSheet(), /data-act="sb:dbg:macros" aria-expanded="false"/);
+  sketchAct("sb:dbg:macros");
+  assert.equal(sketchState().macrosOpen, true);
+  assert.equal(sketchState().focusTab, "macros");
+  const html = sketchSheet();
+  for (const m of RECIPE_MACROS.filter((x) => !x.aliasOnly)) assert.match(html, new RegExp(">" + m.id + "</span>"));
+  assert.doesNotMatch(html, />M9</);
+  sketchAct("sb:dbg:show:M4");
+  assert.equal(sketchState().macrosOpen, true);
+  assert.equal(sketchState().focusMacro, "M4");
+  const all = macrosText(null);
+  assert.match(all, /^M1 /);
+  assert.match(all, /M8 /);
+  assert.doesNotMatch(all, /M9/);
+  assert.match(macrosText("M4"), /^M4 /);
+  assert.doesNotMatch(macrosText("M4"), /M5 /);
+});
+
+test("SB-1c: paletteLock pill is display-only on the Palette recipe card", () => {
+  setup("stone-lantern@2");
+  sketchAct("sb:tab:palette");
+  const html = sketchSheet();
+  assert.match(html, /<span class="sb-pill ok" data-sb-pal-lock="1">✓ Palette lock<\/span>/);
+  assert.doesNotMatch(html, /<button[^>]*data-sb-pal-lock/);
+});
+
+test("SB-1c: debug views and copies leave the baked recipe and stored files unchanged", async () => {
+  const files = setup("moss-crate@1");
+  const snap = JSON.stringify(files);
+  const before = JSON.stringify(sketchState().baked);
+  for (const act of ["sb:debug:opId", "sb:debug:marks", "sb:debug:normals", "sb:dbg:health", "sb:dbg:macros", "sb:dbg:mark:footGap"]) sketchAct(act);
+  await sketchCopyDebug("sb:dbg:copyMacros");
+  await sketchCopyDebug("sb:dbg:copyM:M1");
+  assert.equal(JSON.stringify(sketchState().baked), before);
+  assert.equal(JSON.stringify(files), snap);
+});
+
+function reportWith(...changes: Partial<RecipeLintCheck>[]): RecipeLintReport {
+  setup("moss-crate@1");
+  const report = lintRecipe(sketchState().item?.doc);
+  assert.ok("checks" in report);
+  return { ...report, checks: changes.map((c) => ({ id: "footGap", level: "warn", value: T.zero, limit: T.zero, message: "Check", suggestion: "Change it", pixels: [], ...c })) };
+}
+const health = (report: RecipeLintReport): string => healthHtml(report, sketchState(), true);
+
+test("SB-1c: failed palette lock shows a display-only fail pill with the off-palette pixel count", () => {
+  assert.equal(paletteLockPillHtml(reportWith({ id: "paletteLock", level: "fail", value: 7 })), '<span class="sb-pill bad" data-sb-pal-lock="1">✗ Palette lock · 7</span>');
+  assert.match(readFileSync("tools/maker/app.css", "utf8"), /\.sb-pill\.bad \{ color: var\(--danger\); background: var\(--danger-soft\); border-color: var\(--danger-line\); \}/);
+  assert.match(paletteLockPillHtml(null), /Palette lock/);
+});
+
+test("SB-1c: fix line shows the suggestion and is absent when there is none", () => {
+  assert.match(health(reportWith({ suggestion: "Move the feet" })), /<span class="sb-health-fix">Fix: Move the feet<\/span>/);
+  for (const suggestion of ["", "   "]) assert.doesNotMatch(health(reportWith({ suggestion })), /sb-health-fix|Fix:/);
+});
+
+test("SB-1c: Show M follows the check and readability failure reason, with no link for unmapped checks", () => {
+  const cases: [string, Partial<RecipeLintCheck>[]][] = [
+    ["M1", [{ id: "footGap" }]],
+    ["M2", [{ id: "readability1x" }, { id: "readability1x", reasons: ["faceTooSmall"] }]],
+    ["M3", [{ id: "readability1x", reasons: ["weaponMerged"] }, { id: "contrastSpan" }]],
+    ["M4", [{ id: "mirrorWeaponTrap" }]],
+    ["M5", [{ id: "fillRatio" }, { id: "outlineDoubles" }]],
+    ["M8", [{ id: "vfxGroundShadow" }]],
+    ["", [{ id: "bgContrast" }, { id: "edgeClip" }]],
+  ];
+  for (const [macro, change] of cases.flatMap(([m, list]) => list.map((c): [string, Partial<RecipeLintCheck>] => [m, c]))) assert.deepEqual([...health(reportWith(change)).matchAll(/data-act="sb:dbg:show:([^"]+)"/g)].map((m) => m[1]), macro === T.none ? [] : [macro]);
+  assert.doesNotMatch(health(reportWith({ id: "bgContrast" })), /sb-show-macro|Show M/);
+});
+
+test("SB-1c: failing checks come first outside the inner scroll, and ? expands the Op-ID note", () => {
+  const html = health(reportWith({ id: "footGap", level: "pass" }, { id: "fillRatio", level: "warn" }, { id: "readability1x", level: "fail" }));
+  const inner = html.indexOf("data-sb-health-list");
+  assert.ok(html.indexOf("sb:dbg:mark:readability1x") < html.indexOf("sb:dbg:mark:fillRatio"));
+  assert.ok(html.indexOf("sb:dbg:mark:fillRatio") < inner);
+  assert.ok(html.indexOf("checks pass") > inner);
+  sketchAct("sb:debug:opId");
+  sketchAct("sb:dbg:tap:4,4");
+  assert.match(sketchSheet(), /data-act="sb:dbg:note" aria-expanded="false"[^>]*>\?<\/button>/);
+  sketchAct("sb:dbg:note");
+  assert.match(sketchSheet(), /sb-op-note is-expanded/);
+  assert.match(sketchSheet(), /data-act="sb:dbg:note" aria-expanded="true"[^>]*>\?<\/button>/);
+  sketchAct("sb:dbg:note");
+  assert.match(sketchSheet(), /data-act="sb:dbg:note" aria-expanded="false"/);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index c27fd1f..16d7a1e 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -423,3 +423,32 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-copy-card { flex: none; gap: 6px; padding: 8px 12px; }
 .sb-copy-msg { margin: 0; font-size: 0.78rem; font-weight: 700; color: var(--muted); }
 .sb-copy-box { width: 100%; min-height: 68px; max-height: 92px; padding: 6px 8px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); color: var(--ink); font: 600 0.74rem/1.35 ui-monospace, monospace; resize: none; box-sizing: border-box; }
+.sb-debug-chips { padding-bottom: 0; gap: 8px; grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr)); }
+.sb-debug-extra { grid-template-columns: repeat(3, 1fr); }
+.sb-pill { flex: none; width: fit-content; max-width: 100%; display: inline-flex; align-items: center; min-height: 22px; padding: 0 8px; border-radius: 999px; border: 1px solid var(--line); font-size: 0.72rem; font-weight: 800; white-space: nowrap; }
+.sb-pill.ok { color: var(--ok); background: var(--ok-soft); }
+.sb-pill.warn { color: var(--warn); background: var(--warn-soft); border-color: var(--warn-line); }
+.sb-pill.bad { color: var(--danger); background: var(--danger-soft); border-color: var(--danger-line); }
+.sb-health-card { flex: none; gap: 8px; padding: 6px 8px; }
+.sb-score { flex: none; width: 32px; height: 32px; display: inline-grid; place-items: center; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-weight: 900; }
+.sb-health-list, .sb-macro-list { max-height: 112px; gap: 8px; }
+.sb-wrap:has(.sb-debug-body) > .sb-tabs { gap: 8px; }
+.sb-health-row { display: flex; align-items: stretch; gap: 8px; }
+.sb-health-row > .pick { flex: 1 1 auto; min-height: 44px; display: flex; flex-wrap: wrap; align-items: center; gap: 2px 6px; text-align: left; padding: 4px 10px; border-radius: 12px; font-size: 0.8rem; }
+.sb-health-title, .sb-macro-id, .sb-macro-name { font-weight: 800; }
+.sb-health-msg, .sb-health-fix { flex: 1 0 100%; font-size: 0.74rem; font-weight: 600; }
+.sb-show-macro, .sb-macro-copy { flex: none; min-height: 44px; min-width: 44px; padding: 0 8px; }
+.sb-health-pass, .sb-health-hint, .sb-macro-rule { margin: 0; font-size: 0.74rem; color: var(--muted); }
+.sb-macro-row { flex: none; display: flex; align-items: center; gap: 8px; padding: 4px; border-radius: 8px; background: var(--surface-2); }
+.sb-macro-row.is-focus { outline: 2px solid var(--toy-gold); }
+.sb-macro-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
+.sb-debug-card { flex: none; overflow: hidden; }
+.sb-debug-card .sb-stage { min-height: 120px; }
+.sb-debug-body { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
+.sb-op-note { display: flex; align-items: center; gap: 8px; padding: 4px 4px 4px 12px; }
+.sb-op-note .sb-op-text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
+.sb-op-more { display: none; flex: none; width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; }
+@media (max-width: 375px) {
+  .sb-op-more { display: inline-flex; align-items: center; justify-content: center; }
+  .sb-op-note:not(.is-expanded) .sb-op-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
+  }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 3aa60fb..e45f921 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -1,4 +1,5 @@
 const NO_ACT = "";
+const SB_SCALE_ONE = "1";
 const NO_COLS = 0, NO_KEY = "", NO_CHIP = "All", ZOOM_STEP = 1.25;
 import { cameraCss, cameraFor, clampCamera, CELL, dropCamera, heldCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
 import { drawerQuery, drawerScroll, drawerScrollOf, drawerShows, mapShut } from "./drawer.ts";
@@ -19,7 +20,7 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
-import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchCopyRamps, sketchDropUndo, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchCopyDebug, sketchCopyRamps, sketchDropUndo, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
 import { decodeImageFile, decodeRefInWorker, hasRefWorker, SB_REF_DEFAULTS } from "./sketchbook-ref.ts";
 import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
@@ -400,12 +401,14 @@ async function run(act: string): Promise<void> {
     return;
   }
   if ((act.startsWith("sb:") || (act === "undo" && state.undo === "sketch")) && state.screen === "stage") {
-    const res = act === "sb:pal:copy" ? { closed: false, ...(await sketchCopyRamps()) } : sketchAct(act === "undo" ? "sb:pal:undo" : act);
+    const copying = act === "sb:pal:copy" || act === "sb:dbg:copyChecks" || act === "sb:dbg:copyMacros" || act.startsWith("sb:dbg:copyM:");
+    const copyAction = (): ReturnType<typeof sketchCopyDebug> => act === "sb:pal:copy" ? sketchCopyRamps() : sketchCopyDebug(act);
+    const res = copying ? { closed: false, ...(await copyAction()) } : sketchAct(act === "undo" ? "sb:pal:undo" : act);
     if (res.closed) {
       endToast();
       if (state.stageId !== null) studioBack(state.stageId, stageSess());
-    } else if (res.toast !== undefined && (act !== "sb:pal:copy" || res.toast !== null)) {
-      showToast(res.toast, act === "sb:pal:copy" ? undefined : toastUndo.sketch, act === "sb:pal:copy" ? undefined : sketchDropUndo);
+    } else if (res.toast !== undefined && (!copying || res.toast !== null)) {
+      showToast(res.toast, copying ? undefined : toastUndo.sketch, copying ? undefined : sketchDropUndo);
     }
     paint();
     return;
@@ -711,6 +714,13 @@ const track = (ev: Event): void => {
 
 /** M1-1d: a plain tap on a cell is re-aimed at the unit or tall object picture under the finger, through the camera-transformed grid box. */
 function aimTap(act: string, ev: MouseEvent): string {
+  if (act === "sb:dbg:tap" && ev.target instanceof HTMLCanvasElement) {
+    const box = ev.target.getBoundingClientRect();
+    const scale = Number(ev.target.getAttribute("data-sb-scale") ?? SB_SCALE_ONE);
+    const x = Math.floor((ev.clientX - box.left) / box.width * ev.target.width / scale);
+    const y = Math.floor((ev.clientY - box.top) / box.height * ev.target.height / scale);
+    return "sb:dbg:tap:" + String(x) + "," + String(y);
+  }
   if (!act.startsWith("s:cell:") || state.screen !== "stage" || state.stageId === null || (ev.clientX === 0 && ev.clientY === 0)) {
     return act;
   }
diff --git a/tools/maker/sketchbook-debug.ts b/tools/maker/sketchbook-debug.ts
index a0bea5b..87a2d67 100644
--- a/tools/maker/sketchbook-debug.ts
+++ b/tools/maker/sketchbook-debug.ts
@@ -1,8 +1,9 @@
 import { DEBUG_PANEL_DEFAULTS, panelOnionFoot, panelSilhouette, panelStageZoom, panelValueCheck, type BakedRecipe, type BakeResult, type DebugPanel } from "../../src/art/index.ts";
 import { esc } from "./html.ts";
 import type { Canvas2DLike, PickerHost, SketchRecipeItem } from "./sketchbook-picker.ts";
+import { debugBarHtml, debugCopyCardHtml, healthHtml, macrosHtml, SB_DEBUG_EXTRA, type DebugExtraKey, type DebugHealthView } from "./sketchbook-health.ts";
 export type SketchTab = "sketch" | "palette" | "debug";
-export type DebugPanelKey = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot";
+export type DebugPanelKey = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot" | DebugExtraKey;
 export const SB_DEBUG_DEFAULTS = {
   defaultTab: "sketch" as SketchTab,
   defaultPanel: "silhouette" as DebugPanelKey,
@@ -22,14 +23,15 @@ export const SB_DEBUG_PANELS: readonly { readonly key: DebugPanelKey; readonly l
   { key: "stageZoom", label: "1× / 4×" },
   { key: "onionFoot", label: "Onion" },
 ];
-const PANEL_BUILD: Readonly<Record<DebugPanelKey, (b: BakedRecipe) => DebugPanel>> = {
+const PANEL_BUILD: Readonly<Record<Exclude<DebugPanelKey, DebugExtraKey>, (b: BakedRecipe) => DebugPanel>> = {
   silhouette: (b) => panelSilhouette(b),
   valueCheck: (b) => panelValueCheck(b),
   stageZoom: (b) => panelStageZoom(b),
   onionFoot: (b) => panelOnionFoot(b, b.foot),
 };
 const DEFAULT_LABEL = "Silhouette";
-export const debugPanelLabel = (key: DebugPanelKey): string => SB_DEBUG_PANELS.find((p) => p.key === key)?.label ?? DEFAULT_LABEL;
+export const debugPanelLabel = (key: DebugPanelKey): string => [...SB_DEBUG_PANELS, ...SB_DEBUG_EXTRA].find((p) => p.key === key)?.label ?? DEFAULT_LABEL;
+export const isExtraPanel = (key: DebugPanelKey): key is DebugExtraKey => SB_DEBUG_EXTRA.some((p) => p.key === key);
 export function debugDisplayScale(spriteW: number, maxW: number = D.minStageW): number {
   const limit = maxW > D.zero ? maxW : D.minStageW;
   for (const s of D.fallbackScales) {
@@ -53,12 +55,13 @@ export function stackStageZoom(panel: DebugPanel, w: number, h: number): DebugPa
   }
   return { id: "stageZoom", w: outW, h: outH, rgba };
 }
-export function resolveDebugPanel(baked: BakedRecipe, key: DebugPanelKey, maxW: number = D.minStageW): { readonly panel: DebugPanel; readonly scale: number; readonly stacked: boolean } {
-  const limit = maxW > D.zero ? maxW : D.minStageW, raw = PANEL_BUILD[key](baked);
+export function resolveDebugPanel(baked: BakedRecipe, key: DebugPanelKey, maxW: number = D.minStageW, extra: DebugPanel | null = null): { readonly panel: DebugPanel; readonly scale: number; readonly stacked: boolean } {
+  const limit = maxW > D.zero ? maxW : D.minStageW;
+  const raw = isExtraPanel(key) ? extra ?? panelSilhouette(baked) : PANEL_BUILD[key as keyof typeof PANEL_BUILD](baked);
   if (key === "stageZoom") {
     return raw.w > limit ? { panel: stackStageZoom(raw, baked.w, baked.h), scale: D.one, stacked: true } : { panel: raw, scale: D.one, stacked: false };
   }
-  return { panel: raw, scale: debugDisplayScale(baked.w, limit), stacked: false };
+  return { panel: raw, scale: debugDisplayScale(isExtraPanel(key) ? raw.w : baked.w, limit), stacked: false };
 }
 export function drawDebugPanel(ctx: Canvas2DLike, panel: DebugPanel, scale: number): void {
   const cw = panel.w * scale, ch = panel.h * scale;
@@ -88,25 +91,27 @@ export function tabBarHtml(active: SketchTab): string {
   }).join("");
   return '<div class="sb-tabs" role="tablist" aria-label="Sketchbook tabs">' + btns + "</div>";
 }
-export function debugTabHtml(item: SketchRecipeItem, baked: BakeResult | null, active: DebugPanelKey, maxW: number = D.minStageW): string {
+export function debugTabHtml(item: SketchRecipeItem, baked: BakeResult | null, active: DebugPanelKey, view: DebugHealthView, report: Parameters<typeof healthHtml>[0], extra: DebugPanel | null, focusMacro: string | null, maxW: number = D.minStageW): string {
   const size = baked !== null && baked.ok ? String(baked.baked.w) + "×" + String(baked.baked.h) : String(item.w) + "×" + String(item.h);
   const meta = debugPanelLabel(active) + " · " + size;
   let stageHtml = '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.ok ? "" : baked.reason) + "</p>";
   if (baked !== null && baked.ok) {
-    const res = resolveDebugPanel(baked.baked, active, maxW), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
-    stageHtml = '<canvas class="sb-canvas" data-sb-debug-canvas="1" width="' + String(cw) + '" height="' + String(ch) + '" style="width:' + String(cw) + "px;height:" + String(ch) + 'px" aria-label="' + esc(item.name + " " + debugPanelLabel(active)) + '"></canvas>';
+    const res = resolveDebugPanel(baked.baked, active, maxW, extra), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
+    stageHtml = '<canvas class="sb-canvas" data-sb-debug-canvas="1" data-sb-scale="' + String(res.scale) + '"' + (active === "opId" ? ' data-act="sb:dbg:tap"' : "") + ' width="' + String(cw) + '" height="' + String(ch) + '" style="width:' + String(cw) + "px;height:" + String(ch) + 'px" aria-label="' + esc(item.name + " " + debugPanelLabel(active)) + '"></canvas>';
   }
-  const chips = SB_DEBUG_PANELS.map((p) => '<button type="button" class="pick" data-act="sb:debug:' + p.key + '" aria-pressed="' + (p.key === active ? "true" : "false") + '">' + esc(p.label) + "</button>").join("");
-  return '<section class="sb-card"><div class="sb-head"><span class="sb-name">' + esc(item.name) + '</span><span class="sb-ver">v' + String(item.version) + '</span><span class="sb-meta">' + esc(meta) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div></section><div class="sb-debug-chips" role="group" aria-label="Debug panels">' + chips + "</div>";
+  const chip = (p: { readonly key: DebugPanelKey; readonly label: string }): string => '<button type="button" class="pick" data-act="sb:debug:' + p.key + '" aria-pressed="' + (p.key === active ? "true" : "false") + '">' + esc(p.label) + "</button>";
+  const chips = SB_DEBUG_PANELS.map(chip).join("");
+  const note = view.opNote === null ? "" : '<div class="sb-note sb-op-note' + (view.opExpanded ? " is-expanded" : "") + '"><span id="sb-op-note" class="sb-op-text" role="status">' + esc(view.opNote) + '</span><button type="button" class="btn ghost sb-op-more" data-act="sb:dbg:note" aria-expanded="' + (view.opExpanded ? "true" : "false") + '" aria-controls="sb-op-note" aria-label="Show full drawing step">?</button></div>';
+  return '<div class="sb-debug-body"><section class="sb-card sb-debug-card"><div class="sb-head"><span class="sb-name">' + esc(item.name) + '</span><span class="sb-ver">v' + String(item.version) + '</span><span class="sb-meta">' + esc(meta) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div></section><div class="sb-debug-chips" role="group" aria-label="Debug panels">' + chips + '</div><div class="sb-debug-chips sb-debug-extra" role="group" aria-label="Debug views">' + SB_DEBUG_EXTRA.map(chip).join("") + "</div>" + note + healthHtml(report, view, true) + macrosHtml(view, focusMacro) + debugCopyCardHtml(view) + "</div>" + debugBarHtml();
 }
 type DebugCanvasEl = { width?: number; height?: number; style?: { width?: string; height?: string }; getContext?: (k: "2d") => Canvas2DLike | null };
-export function mountDebugCanvas(root: PickerHost, baked: BakeResult | null, active: DebugPanelKey): void {
+export function mountDebugCanvas(root: PickerHost, baked: BakeResult | null, active: DebugPanelKey, extra: DebugPanel | null = null): void {
   if (baked === null || !baked.ok) return;
   const el = root.querySelector('canvas[data-sb-debug-canvas="1"]') as DebugCanvasEl | null;
   if (el === null || typeof el.getContext !== "function") return;
   const stage = root.querySelector('[data-sb-stage="1"]') as { clientWidth?: number } | null;
   const maxW = stage !== null && typeof stage.clientWidth === "number" && stage.clientWidth > D.zero ? stage.clientWidth : D.minStageW;
-  const res = resolveDebugPanel(baked.baked, active, maxW), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
+  const res = resolveDebugPanel(baked.baked, active, maxW, extra), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
   el.width = cw;
   el.height = ch;
   if (el.style !== undefined) {
@@ -117,6 +122,9 @@ export function mountDebugCanvas(root: PickerHost, baked: BakeResult | null, act
   if (ctx !== null) {
     drawDebugPanel(ctx, res.panel, res.scale);
   }
+  (el as { setAttribute?: (k: string, v: string) => void }).setAttribute?.("data-sb-scale", String(res.scale));
+  const shown = (root.querySelector('[data-sb-copy-box="1"]') ?? root.querySelector('.sb-macro-row.is-focus')) as { scrollIntoView?: (o: { block: string }) => void } | null;
+  shown?.scrollIntoView?.({ block: "nearest" });
 }
 export type FocusEl = { focus?: () => void; getAttribute?: (k: string) => string | null; closest?: (sel: string) => unknown };
 export type KeyEventLike = { readonly key: string; readonly shiftKey?: boolean; readonly target?: unknown; preventDefault?: () => void };
diff --git a/tools/maker/sketchbook-health.ts b/tools/maker/sketchbook-health.ts
new file mode 100644
index 0000000..9717126
--- /dev/null
+++ b/tools/maker/sketchbook-health.ts
@@ -0,0 +1,97 @@
+import { bakeRecipeInspect, bakeRecipeNormalMap, lintRecipe, opAt, panelLintOverlay, panelOpId, RECIPE_MACROS, type BakeResult, type DebugPanel, type MarkPixel, type RecipeLintCheck, type RecipeLintReport, type RecipeParamValues } from "../../src/art/index.ts";
+import { esc } from "./html.ts";
+import type { SketchRecipeItem } from "./sketchbook-picker.ts";
+export type DebugExtraKey = "opId" | "marks" | "normals";
+export type DebugHealthView = { readonly healthOpen: boolean; readonly macrosOpen: boolean; readonly markCheck: string | null; readonly opNote: string | null; readonly opExpanded: boolean; readonly copyFallback: string | null; readonly copyLabel: string };
+export const SB_HEALTH_DEFAULTS = { healthOpen: true, macrosOpen: false, zero: 0, one: 1, stride: 4, shownMacros: 8, stepBase: 1, tabFocus: '[role="tab"][aria-selected="true"]' } as const;
+const D = SB_HEALTH_DEFAULTS;
+const NO_ROW = "";
+export const SB_DEBUG_EXTRA: readonly { readonly key: DebugExtraKey; readonly label: string }[] = [{ key: "opId", label: "Op-ID" }, { key: "marks", label: "Marks" }, { key: "normals", label: "Normals" }];
+const TITLES: Readonly<Record<string, string>> = { edgeClip: "Edge clipped", floatIslands: "Floating parts", fillRatio: "Fill ratio", footGap: "Foot gap", vfxGroundShadow: "Ground shadow on VFX", occludedOps: "Hidden drawing step", mirrorWeaponTrap: "Weapon is mirrored", contrastSpan: "Low contrast", readability1x: "1× readability", outlineDoubles: "Doubled outline", bgContrast: "Background contrast", frameJitter: "Frame jitter", tileSeam: "Tile seam", paletteLock: "Palette lock", sdfBoundsHint: "Missing bounds" };
+const MACRO_FOR: Readonly<Record<string, string>> = { footGap: "M1", readability1x: "M2", contrastSpan: "M3", mirrorWeaponTrap: "M4", fillRatio: "M5", outlineDoubles: "M5", vfxGroundShadow: "M8" };
+const READ_MACRO: Readonly<Record<string, string>> = { faceTooSmall: "M2", eyesMerged: "M2", eyeTooSmall: "M2", eyeContrast: "M2", weaponMerged: "M3" };
+const isObj = (v: unknown): v is Readonly<Record<string, unknown>> => typeof v === "object" && v !== null && !Array.isArray(v);
+export function lintReport(item: SketchRecipeItem, params: RecipeParamValues | undefined, seed: number, tile: number): RecipeLintReport | null {
+  const report = lintRecipe(item.doc, params === undefined ? { seed, tile } : { params, seed, tile });
+  return "checks" in report ? report : null;
+}
+export function checksJsonText(report: RecipeLintReport): string {
+  return JSON.stringify(report, null, D.one + D.one);
+}
+const shownMacros = (): readonly (typeof RECIPE_MACROS)[number][] => RECIPE_MACROS.filter((m) => !m.aliasOnly).slice(D.zero, D.shownMacros);
+export function macrosText(id: string | null): string {
+  const list = shownMacros().filter((m) => id === null || m.id === id);
+  return list.map((m) => m.id + " · " + m.name + "\n" + m.rule + "\n" + JSON.stringify(m.blocks, null, D.one + D.one)).join("\n\n");
+}
+export function extraPanel(key: DebugExtraKey, item: SketchRecipeItem, params: RecipeParamValues | undefined, seed: number, tile: number, baked: BakeResult | null, markCheck: string | null): DebugPanel | null {
+  if (baked === null || !baked.ok) return null;
+  if (key === "normals") {
+    const normal = bakeRecipeNormalMap(item.doc, params, seed, tile);
+    return normal.ok ? { id: "opId", w: normal.normal.w, h: normal.normal.h, rgba: new Uint8Array(normal.normal.rgba) } : null;
+  }
+  if (key === "opId") {
+    const seen = bakeRecipeInspect(item.doc, params, seed, tile);
+    return seen.ok ? panelOpId(seen.attribution) : null;
+  }
+  const report = lintReport(item, params, seed, tile);
+  if (report === null) return null;
+  const w = baked.baked.w;
+  const marks: MarkPixel[] = [];
+  for (const c of report.checks) {
+    if (c.level !== "warn" && c.level !== "fail") continue;
+    if (markCheck !== null && c.id !== markCheck) continue;
+    for (const i of c.pixels) marks.push({ x: i % w, y: Math.floor(i / w) });
+  }
+  return panelLintOverlay(baked.baked, marks);
+}
+export function opNoteFor(item: SketchRecipeItem, params: RecipeParamValues | undefined, seed: number, tile: number, x: number, y: number): string {
+  const seen = bakeRecipeInspect(item.doc, params, seed, tile);
+  if (!seen.ok) return "Could not read this drawing step.";
+  const op = opAt(seen.attribution, x, y);
+  if (op === null) return "No drawing step here (outline or empty).";
+  const ops = isObj(item.doc) && Array.isArray(item.doc["ops"]) ? item.doc["ops"] : [];
+  const raw = ops[op.index];
+  const name = isObj(raw) && typeof raw["id"] === "string" ? raw["id"] : op.op;
+  return "Step " + String(op.index + D.stepBase) + " · " + name;
+}
+const pill = (cls: string, text: string, label: string): string => '<span class="sb-pill ' + cls + '" aria-label="' + esc(label) + '">' + esc(text) + "</span>";
+function macroFor(c: RecipeLintCheck): string | undefined {
+  const reason = c.id === "readability1x" ? c.reasons?.find((r) => READ_MACRO[r] !== undefined) : undefined;
+  return (reason === undefined ? undefined : READ_MACRO[reason]) ?? MACRO_FOR[c.id];
+}
+function checkRowHtml(c: RecipeLintCheck, markCheck: string | null, withMacro: boolean): string {
+  const macro = macroFor(c);
+  const show = withMacro && macro !== undefined ? '<button type="button" class="btn ghost sb-show-macro" data-act="sb:dbg:show:' + macro + '">Show ' + macro + "</button>" : NO_ROW;
+  const fix = typeof c.suggestion === "string" && c.suggestion.trim() !== NO_ROW ? '<span class="sb-health-fix">Fix: ' + esc(c.suggestion) + "</span>" : NO_ROW;
+  const level = c.level === "fail" ? "Fail" : c.level === "info" ? "Info" : "Warning";
+  return '<div class="sb-health-row"><button type="button" class="pick" data-act="sb:dbg:mark:' + c.id + '" aria-pressed="' + (markCheck === c.id ? "true" : "false") + '"><span class="sb-pill ' + (c.level === "fail" ? "bad" : "warn") + '">' + level + '</span><span class="sb-health-title">' + esc(TITLES[c.id] ?? c.id) + '</span><span class="sb-health-msg">' + esc(c.message) + '</span>' + fix + "</button>" + show + "</div>";
+}
+export function healthHtml(report: RecipeLintReport | null, view: DebugHealthView, withMacros: boolean): string {
+  if (report === null) return '<section class="sb-card sb-health-card"><p class="sb-note" role="status">Art Health could not check this recipe.</p></section>';
+  const bad = [...report.checks.filter((c) => c.level === "fail"), ...report.checks.filter((c) => c.level === "warn")];
+  const passed = report.checks.filter((c) => c.level === "pass").length;
+  const read = report.checks.find((c) => c.id === "readability1x");
+  const readOk = read === undefined || read.level === "pass";
+  const count = bad.length === D.zero ? NO_ROW : pill(bad.some((c) => c.level === "fail") ? "bad" : "warn", String(bad.length), String(bad.length) + (bad.length === D.one ? " warning" : " warnings"));
+  const head = '<button type="button" class="btn ghost sb-lock-btn sb-health-btn" data-act="sb:dbg:health" aria-expanded="' + (view.healthOpen ? "true" : "false") + '"><span class="sb-score">' + String(report.score) + '</span><span class="sb-lock-name">Art Health</span>' + count + pill(readOk ? "ok" : "bad", readOk ? "1× OK" : "1× fail", readOk ? "1× readability OK" : "1× readability failed") + "</button>";
+  const rows = bad.map((c) => checkRowHtml(c, view.markCheck, withMacros)).join("");
+  const body = view.healthOpen ? rows + '<div class="sb-lock-list sb-health-list" data-sb-health-list="1" role="region" aria-label="Passing Art Health checks"><p class="sb-health-pass">✓ ' + String(passed) + ' checks pass</p><p class="sb-health-hint">Tap a check to mark its pixels</p></div>' : NO_ROW;
+  return '<section class="sb-card sb-health-card">' + head + body + "</section>";
+}
+export function macrosHtml(view: DebugHealthView, focusMacro: string | null): string {
+  const rows = view.macrosOpen ? '<div class="sb-lock-list sb-macro-list" data-sb-macro-list="1" role="region" aria-label="Macros M1–M8">' + shownMacros().map((m) => '<div class="sb-macro-row' + (focusMacro === m.id ? " is-focus" : NO_ROW) + '" data-sb-macro="' + m.id + '"><span class="sb-macro-id">' + m.id + '</span><span class="sb-macro-text"><span class="sb-macro-name">' + esc(m.name) + '</span><span class="sb-macro-rule">' + esc(m.rule) + '</span></span><button type="button" class="btn ghost sb-macro-copy" data-act="sb:dbg:copyM:' + m.id + '" aria-label="Copy ' + m.id + '">Copy</button></div>').join("") + "</div>" : NO_ROW;
+  return '<section class="sb-card sb-lock-card"><button type="button" class="btn ghost sb-lock-btn" data-act="sb:dbg:macros" aria-expanded="' + (view.macrosOpen ? "true" : "false") + '"><span>Macros M1–M8</span><span class="sb-lock-meta">ready-made fixes</span></button>' + rows + "</section>";
+}
+export function debugCopyCardHtml(view: DebugHealthView): string {
+  if (view.copyFallback === null) return NO_ROW;
+  return '<section class="sb-card sb-copy-card"><p class="sb-copy-msg">Select and copy the text below.</p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly aria-label="' + esc(view.copyLabel) + '">' + esc(view.copyFallback) + "</textarea></section>";
+}
+export function debugBarHtml(): string {
+  return '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:dbg:copyChecks">Copy checks.json</button><button type="button" class="btn ghost sb-main" data-act="sb:dbg:copyMacros">Copy Macros for AI</button></div>';
+}
+export function paletteLockPillHtml(report: RecipeLintReport | null): string {
+  const check = report === null ? undefined : report.checks.find((c) => c.id === "paletteLock");
+  if (check !== undefined && check.level === "pass") return '<span class="sb-pill ok" data-sb-pal-lock="1">✓ Palette lock</span>';
+  if (check === undefined) return '<span class="sb-pill warn" data-sb-pal-lock="1">Palette lock not checked</span>';
+  return '<span class="sb-pill bad" data-sb-pal-lock="1">✗ Palette lock · ' + String(check.value) + "</span>";
+}
diff --git a/tools/maker/sketchbook-palette.ts b/tools/maker/sketchbook-palette.ts
index 618c814..2207190 100644
--- a/tools/maker/sketchbook-palette.ts
+++ b/tools/maker/sketchbook-palette.ts
@@ -66,8 +66,8 @@ export async function copyTextWithFallback(text: string, env: CopyEnv = { clipbo
   }
   return "inline";
 }
-export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null, item: SketchRecipeItem | null = null, lockOpen: boolean = D.defaultLockOpen, copyFallback: string | null = null, usedRamps: ReadonlySet<string>): string {
-  const recCard = item === null ? NO_ROW : '<section class="sb-card sb-pal-rec"><canvas class="sb-pal-rec-thumb" data-sb-pal-rec="1" width="' + String(D.recThumbPx) + '" height="' + String(D.recThumbPx) + '" aria-hidden="true"></canvas><div class="sb-pal-rec-info"><span class="sb-pal-rec-title">' + esc(item.name) + " · v" + String(item.version) + "</span>" + (selectedRamp !== null ? '<span class="sb-pal-rec-sub">' + esc(D.selSub) + "</span>" : NO_ROW) + "</div></section>";
+export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null, item: SketchRecipeItem | null = null, lockOpen: boolean = D.defaultLockOpen, copyFallback: string | null = null, usedRamps: ReadonlySet<string>, lockPill: string = NO_ROW): string {
+  const recCard = item === null ? NO_ROW : '<section class="sb-card sb-pal-rec"><canvas class="sb-pal-rec-thumb" data-sb-pal-rec="1" width="' + String(D.recThumbPx) + '" height="' + String(D.recThumbPx) + '" aria-hidden="true"></canvas><div class="sb-pal-rec-info"><span class="sb-pal-rec-title">' + esc(item.name) + " · v" + String(item.version) + "</span>" + lockPill + (selectedRamp !== null ? '<span class="sb-pal-rec-sub">' + esc(D.selSub) + "</span>" : NO_ROW) + "</div></section>";
   const lockRows = lockOpen ? '<div class="sb-lock-list" data-sb-lock-list="1" role="region" aria-label="Locked palette">' + ALL_RAMPS.map((name) => '<div class="sb-lock-row' + (usedRamps.has(name) ? " is-used" : NO_ROW) + '">' + swatchHtml(PALETTE.ramps[name] ?? NO_STOPS) + '<span class="sb-lock-name">' + esc(name) + "</span>" + (usedRamps.has(name) ? '<span class="sb-lock-used" aria-label="used here">•</span>' : NO_ROW) + "</div>").join("") + "</div>" : NO_ROW;
   const lockCard = '<section class="sb-card sb-lock-card"><button type="button" class="btn ghost sb-lock-btn" data-act="sb:pal:lock" aria-expanded="' + (lockOpen ? "true" : "false") + '"><span>Locked palette</span><span class="sb-lock-meta">' + String(ALL_RAMPS.length) + " ramps · • used here</span></button>" + lockRows + "</section>";
   const copyCard = copyFallback === null ? NO_ROW : '<section class="sb-card sb-copy-card"><p class="sb-copy-msg">' + esc(D.copyFallbackMsg) + '</p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly aria-label="Ramps for AI">' + esc(copyFallback) + "</textarea></section>";
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index 4aeb3d5..dedba45 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -8,7 +8,8 @@ import { studioShell } from "./studio.ts";
 import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRef, pickerSheetHtml, recipeButtonHtml, type Canvas2DLike, type PickerHost, type SketchOrigin, type SketchRecipeItem } from "./sketchbook-picker.ts";
 import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
 import { cancelRefDecode, decodeRefPixels, mountRef, refRowHtml, SB_REF_DEFAULTS, type SketchRef } from "./sketchbook-ref.ts";
-import { debugTabHtml, handleSketchKey, mountDebugCanvas, SB_DEBUG_DEFAULTS, tabBarHtml, type DebugPanelKey, type KeyEventLike, type KeyHost, type SketchTab } from "./sketchbook-debug.ts";
+import { debugTabHtml, handleSketchKey, isExtraPanel, mountDebugCanvas, SB_DEBUG_DEFAULTS, tabBarHtml, type DebugPanelKey, type KeyEventLike, type KeyHost, type SketchTab } from "./sketchbook-debug.ts";
+import { checksJsonText, extraPanel, lintReport, macrosText, opNoteFor, paletteLockPillHtml, SB_HEALTH_DEFAULTS } from "./sketchbook-health.ts";
 import { copyTextWithFallback, copyToastText, drawGuideUnderlay, drawRampHighlight, formatCopyRamps, mountPaletteCanvases, paletteTabHtml, recipeUsedRamps, SB_PALETTE_DEFAULTS, type CopyEnv, type PaletteScroll } from "./sketchbook-palette.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
@@ -21,10 +22,10 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean | "lock"; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; guideOn: boolean; selectedRamp: number | null; lockOpen: boolean; copyFallback: string | null; palScroll: PaletteScroll; pulseChange: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean | "lock" | "health" | "macros" | "note"; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; guideOn: boolean; selectedRamp: number | null; lockOpen: boolean; copyFallback: string | null; healthOpen: boolean; macrosOpen: boolean; markCheck: string | null; opNote: string | null; opExpanded: boolean; focusMacro: string | null; copyLabel: string; palScroll: PaletteScroll; pulseChange: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, lockOpen: SB_PALETTE_DEFAULTS.defaultLockOpen, copyFallback: null, palScroll: SB_PALETTE_DEFAULTS.defaultScroll, pulseChange: false, roll: null, pickedSlot: null, rollNote: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, lockOpen: SB_PALETTE_DEFAULTS.defaultLockOpen, copyFallback: null, healthOpen: SB_HEALTH_DEFAULTS.healthOpen, macrosOpen: SB_HEALTH_DEFAULTS.macrosOpen, markCheck: null, opNote: null, opExpanded: false, focusMacro: null, copyLabel: "", palScroll: SB_PALETTE_DEFAULTS.defaultScroll, pulseChange: false, roll: null, pickedSlot: null, rollNote: null });
 type ClearedRef = { readonly ref: SketchRef; readonly guideOn: boolean; readonly selectedRamp: number | null };
 let state: SketchState = blankState();
 let refSeq = ZERO, clearedRef: ClearedRef | null = null;
@@ -131,13 +132,13 @@ export function sketchAct(act: string): { readonly closed: boolean; readonly toa
     const ref = act.slice(12), next = ref === state.item.ref ? null : state.items.find((it) => it.ref === ref);
     if (next === undefined) return { closed: false };
     const { seed, params } = next === null ? state : paramsForRef(next.ref, state.origin);
-    state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, roll: null, pickedSlot: null, rollNote: null, baked: bakeRecipe(next.doc, params, seed, state.tile) };
+    state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, roll: null, pickedSlot: null, rollNote: null, markCheck: null, opNote: null, focusMacro: null, copyFallback: null, baked: bakeRecipe(next.doc, params, seed, state.tile) };
     return { closed: false };
   }
   if (act.startsWith("sb:tab:") || act.startsWith("sb:tabk:")) {
     const raw = act.slice(act.lastIndexOf(":") + 1);
     if (raw === "sketch" || raw === "palette" || raw === "debug") {
-      state = { ...state, tab: raw, focusTab: act.startsWith("sb:tabk:") };
+      state = { ...state, tab: raw, focusTab: act.startsWith("sb:tabk:"), copyFallback: raw === state.tab ? state.copyFallback : null };
     }
     return { closed: false };
   }
@@ -173,8 +174,26 @@ export function sketchAct(act: string): { readonly closed: boolean; readonly toa
     state = { ...state, ref: prev.ref, refBusy: false, guideOn: prev.guideOn, selectedRamp: prev.selectedRamp };
     return { closed: false, toast: null };
   }
-  if (act === "sb:debug:silhouette" || act === "sb:debug:valueCheck" || act === "sb:debug:stageZoom" || act === "sb:debug:onionFoot") {
-    state = { ...state, debugPanel: act.slice(9) as DebugPanelKey };
+  if (act === "sb:debug:silhouette" || act === "sb:debug:valueCheck" || act === "sb:debug:stageZoom" || act === "sb:debug:onionFoot" || act === "sb:debug:opId" || act === "sb:debug:marks" || act === "sb:debug:normals") {
+    state = { ...state, debugPanel: act.slice(9) as DebugPanelKey, opNote: null, opExpanded: false };
+    return { closed: false };
+  }
+  if (/^sb:dbg:(health$|macros$|note$|mark:|show:|tap:)/.test(act)) {
+    if (act === "sb:dbg:health") {
+      state = { ...state, healthOpen: !state.healthOpen, focusTab: "health" };
+    } else if (act === "sb:dbg:macros") {
+      state = { ...state, macrosOpen: !state.macrosOpen, focusTab: "macros", focusMacro: null };
+    } else if (act.startsWith("sb:dbg:mark:")) {
+      const id = act.slice(12);
+      state = { ...state, markCheck: state.markCheck === id ? null : id, debugPanel: "marks", tab: "debug" };
+    } else if (act.startsWith("sb:dbg:show:")) {
+      state = { ...state, macrosOpen: true, focusMacro: act.slice(12), tab: "debug" };
+    } else if (act.startsWith("sb:dbg:tap:") && state.item !== null) {
+      const [x, y] = act.slice(11).split(",").map(Number);
+      state = { ...state, opNote: opNoteFor(state.item, state.params, state.seed, state.tile, Number(x), Number(y)), opExpanded: false };
+    } else if (act === "sb:dbg:note" && state.opNote !== null) {
+      state = { ...state, opExpanded: !state.opExpanded, focusTab: "note" };
+    }
     return { closed: false };
   }
   if (act === "sb:zoom:1" || act === "sb:zoom:2" || act === "sb:zoom:4") {
@@ -311,6 +330,27 @@ function mountStageScroll(root: CanvasHost): void {
     shownScroll = { left, top };
   });
 }
+const currentReport = (): ReturnType<typeof lintReport> => state.item === null ? null : lintReport(state.item, state.params, state.seed, state.tile);
+const debugExtra = (): ReturnType<typeof extraPanel> => state.item !== null && isExtraPanel(state.debugPanel) ? extraPanel(state.debugPanel, state.item, state.params, state.seed, state.tile, state.baked, state.markCheck) : null;
+export async function sketchCopyDebug(act: string): Promise<{ readonly toast: string | null; readonly method: Awaited<ReturnType<typeof copyTextWithFallback>> }> {
+  if (!state.open || state.item === null) return { toast: null, method: "inline" };
+  let text = "";
+  let label = "checks.json";
+  if (act === "sb:dbg:copyChecks") {
+    const report = currentReport();
+    if (report === null) return { toast: "Could not check this recipe.", method: "inline" };
+    text = checksJsonText(report);
+  } else if (act === "sb:dbg:copyMacros") {
+    text = macrosText(null);
+    label = "macros for AI";
+  } else {
+    label = act.slice(13);
+    text = macrosText(label);
+  }
+  const method = await copyTextWithFallback(text);
+  state = { ...state, copyFallback: method === "inline" ? text : null, copyLabel: label };
+  return { toast: method === "inline" ? null : "Copied " + label + ".", method };
+}
 export function mountSketchCanvas(root: CanvasHost): void {
   if (!state.open) {
     scrollStage = null;
@@ -318,7 +358,7 @@ export function mountSketchCanvas(root: CanvasHost): void {
     return;
   }
   if (state.tab === "debug") {
-    mountDebugCanvas(root, state.baked, state.debugPanel);
+    mountDebugCanvas(root, state.baked, state.debugPanel, debugExtra());
   } else if (state.tab === "palette") {
     mountPaletteCanvases(root, state.ref, state.baked, state.palScroll, (next) => {
       state = { ...state, palScroll: next };
@@ -346,7 +386,8 @@ export function mountSketchCanvas(root: CanvasHost): void {
     btn?.focus?.();
   }
   if (state.focusTab) {
-    const tab = root.querySelector(state.focusTab === "lock" ? 'button[data-act="sb:pal:lock"]' : '[role="tab"][aria-selected="true"]') as { focus?: () => void } | null;
+    const focusSel: Readonly<Record<string, string>> = { lock: 'button[data-act="sb:pal:lock"]', health: 'button[data-act="sb:dbg:health"]', macros: 'button[data-act="sb:dbg:macros"]', note: 'button[data-act="sb:dbg:note"]' };
+    const tab = root.querySelector(focusSel[String(state.focusTab)] ?? SB_HEALTH_DEFAULTS.tabFocus) as { focus?: () => void } | null;
     state = { ...state, focusTab: false };
     tab?.focus?.();
   }
@@ -366,7 +407,7 @@ export function sketchSheet(): string {
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
   const sketchInner = '<section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy, state.pulseChange) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div>';
-  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel) : state.tab === "palette" ? paletteTabHtml(state.ref, state.guideOn, state.selectedRamp, state.item, state.lockOpen, state.copyFallback, recipeUsedRamps(state.item.doc, state.params)) : sketchInner;
+  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel, state, currentReport(), debugExtra(), state.focusMacro) : state.tab === "palette" ? paletteTabHtml(state.ref, state.guideOn, state.selectedRamp, state.item, state.lockOpen, state.copyFallback, recipeUsedRamps(state.item.doc, state.params), paletteLockPillHtml(currentReport())) : sketchInner;
   const body = '<div class="sb-wrap">' + tabBarHtml(state.tab) + '<div class="sb-panel" role="tabpanel" id="sb-panel-' + state.tab + '" aria-labelledby="sb-tab-' + state.tab + '">' + panelInner + "</div></div>";
   const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
   return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
```
