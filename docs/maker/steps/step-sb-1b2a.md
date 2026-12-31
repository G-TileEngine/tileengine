# Step SB-1b2a — Bake Sketchbook Palette tab part A (3rd tab, Reference card, Guide on Sketch, Ramp highlight, Clear Reference + Undo)

- **Step:** Phase 1c.4, Step SB-1b2a (r2, ChatA; rework of r1) — UI kit.
- **Branch:** `step/sb-1b2a-r2-chatA` (never push to `main`).
- **Base:** `origin/main` `d7d8e21592de95f56a9b68f642b24e4bdb19a6cc` (or the docs-only commit that added `docs/maker/steps/step-sb-1b2a.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b2a.md`).
- **Expected trial tree:** `c61e59ccef8d20ebc90e1f4152dc6acffa680c40` (`tests/FLOOR` `1787` -> `1790`).
- **Step size:** 349 changed lines (`+319 -30`), within the <= 350 preferred target and <= 400 hard cap (Clear Reference Undo included).

## Goal

Add the third Bake Sketchbook tab (`Sketch · Palette · Debug`) and Palette tab part A: Reference card (dropped picture thumbnail, `24×28` guide canvas from `ref.extract.underlay`, `Guide on Sketch` toggle, `0–6` extracted ramp rows with in-place selection), empty no-reference state with `Go to Sketch`, `Clear Reference` with bottom Undo toast, Sketch-side faint `24×28` guide underlay and nearest-locked-ramp pixel outline highlight, and the `"N ramps · in Palette"` subtitle on Sketch's reference row. Zero edits to `src/` or `play-stage`, zero writes to the project.

## EA ruling SB-1b2-R1 (split)

- **SB-1b2a:** third tab (`Sketch · Palette · Debug`), reference card with thumbnail, `24×28` guide canvas, `Guide on Sketch`, `0–6` ramp rows with in-place selection, empty state, `Clear Reference` (with Undo toast — fit at 349 lines <= 350), Sketch guide underlay and ramp highlight, and `"N ramps · in Palette"` subtitle.
- **SB-1b2b:** recipe summary card, `Locked palette` 38-ramp accordion, and `Copy Ramps for AI`.

## UX rulings (SB-1b2-UX1..4)

- **SB-1b2-UX1 (UX):** `Guide on Sketch` defaults to **Off** when a reference loads. It persists for the session across tab and recipe switches, and resets to **Off** on reopen and on `Clear Reference`. Spec §5 is right; the mockup showing On is wrong.
- **SB-1b2-UX2 (UX):** `Copy Ramps for AI` belongs to SB-1b2b, so it is not in this kit.
- **SB-1b2-UX3 (UX):** `Clear Reference`:
  - Acts immediately with no confirmation, plus an undo through the existing bottom toast, `"Reference cleared · Undo"`.
  - Keeps the decoded reference in memory only until that toast closes, then drops it (Law 13, bounded memory).
  - Undo restores the reference, the guide state and the selection as they were.
  - Uses the existing toast mechanism with no new timers or rAF beyond what it already uses (Law 19).
- **SB-1b2-UX4 (UX):** No disabled or dead buttons. With no reference:
  - The empty card says `"No reference loaded. Tap Change on Sketch to pick a picture."`.
  - The guide toggle is hidden.
  - The thumb bar hides `Clear Reference` and shows one full-width live `"Go to Sketch"` button, at least 44 px. It switches to Sketch and pulses the `Change` button once.
  - The pulse is a CSS animation with a static highlight under `prefers-reduced-motion`, and no JS timers.
  - It does not open the picker.

## Done means

1. Populated Bake Sketchbook renders `role="tablist"` with 3 tabs (`Sketch · Palette · Debug`, each >= 44 px); `ArrowLeft`, `ArrowRight`, `Home`, `End` cycle all 3 tabs cleanly.
2. With no reference loaded, Palette renders the empty card (`"No reference loaded. Tap Change on Sketch to pick a picture."`), hides `Guide on Sketch` and `Clear Reference`, shows one full-width live `Go to Sketch` button (>= 44 px), and has 0 disabled buttons. Tapping `Go to Sketch` switches to Sketch, pulses `Change` via CSS (`data-pulse="1"`), and leaves the picker closed.
3. With a reference loaded via the existing SB-1r Worker decode, Sketch's reference row reads `"N ramps · in Palette"` (or `"1 ramp · in Palette"`). Palette shows the Reference card with dropped picture thumbnail, `24×28` guide canvas, `Guide on Sketch` defaulting to **Off**, and `0–6` ramp rows (each >= 44 px) showing extracted stops -> nearest locked stops + name.
4. Tapping `Guide on Sketch` toggles On/Off in place, persists across tab and recipe switches, and draws the faint `24×28` guide underlay on Sketch's preview canvas when On.
5. Tapping a ramp row selects/deselects it in place (`--toy-on` + gold outline, no tab switch); returning to Sketch outlines pixels matching that ramp's nearest locked palette ramp without altering any ramp.
6. `Clear Reference` cancels any in-flight Worker decode, clears the reference, resets `Guide on Sketch` to Off and clears ramp selection immediately, and shows the existing bottom toast `"Reference cleared · Undo"`. Tapping `Undo` restores the reference, guide state, and selection; closing/dismissing/expiring the toast or closing Sketchbook drops the held reference.
7. SB-1b1-R1 preview scroll intent is preserved untouched across `Debug -> Palette -> Debug`.
8. Zero project writes, zero `src/` or `play-stage` edits, zero permanent-pin edits, 0 idle rAF/timers, steady heap.
9. All gates pass (`FLOOR 1790`, `npm run green`, `depcruise src tools`, `b2s` 37 ok with check 11 at 0 resizes, `f4b1` 14 ok, and live Chrome UI check at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1`).

## Out of scope

- Recipe summary card, `Locked palette` accordion, and `Copy Ramps for AI` (`SB-1b2b`).
- `✓ Palette lock` pill, Op-ID, Marks, Normals, Art Health, Macros (`SB-1c`).
- Recipe-button name-truncation fix (parked).
- Any edits to `src/`, `docs/`, goldens, fixtures, data recipes, or the 7 permanent pins.

## Files

| File | Action | Base blob SHA (`d7d8e215`) | Trial blob SHA |
| --- | --- | --- | --- |
| `tools/maker/sketchbook-palette.ts` | new | — | `5cd6d2881a93472e5eddbd8d6da79c07c02373db` |
| `tools/maker/sketchbook.ts` | edit | `13106baf1fca130420747f17d90d90b08add65f5` | `56a2549dbade99c551b53be480a7e38f99d1fc02` |
| `tools/maker/sketchbook-debug.ts` | edit | `8a26435a388ad31c92236891c06a2b8267b6b348` | `a0bea5b1dc4ba5a7b52898492be88a1a93b221eb` |
| `tools/maker/sketchbook-ref.ts` | edit | `ab2ee69c444a9e4c75576bbef7266ca465ca3d6f` | `c10c784495b0bc4ee68c870ebb4d6e5a4cd2e2aa` |
| `tools/maker/home.ts` | edit | `e8c00132cf2e05b4f9d8fd506682c698d0cfb604` | `ba02f3587fd3a40c826a3afa0d3c59db57a37a1f` |
| `tools/maker/app.css` | edit | `6a8b854849503ebc4c5249b2c7af53f27049814b` | `d5a840638ead8c771f568f629ab798bb8dac0d37` |
| `tests/tools/sb-1b2a-palette-tab.test.ts` | new | — | `ce25fc46547cd564f02733cf2f601a6f7336ddd8` |
| `tests/tools/sb-1b1-debug-tab.test.ts` | edit | `bd1dbfce343601c144813e2e6a9c8eceeddde1e1` | `0a97b6033a1f8a07affed141bba35ee01ef46838` |
| `tests/tools/sb-1r-ref-row.test.ts` | edit | `8801acbfa0adf0692dc1d90914de6aaaa4a17814` | `ecef009cabc14f11f93a9457caf1a1ad5f0381ad` |
| `tests/FLOOR` | edit (`1787` -> `1790`) | `2b8bb9e2cd8de8f58bf4a43e0f531b4330649868` | `c670086acd059adb0d2f11d35266705a88248e28` |

## Architectural & style rules

- Reuse `extractRefPalette`, `guideMask`, `downscaleRef`, `PALETTE`, `rgb`, `outlineRgb` via `src/art/index.ts`; never touch `src/`.
- Styling uses existing `--toy-*` / `tokens.css` tokens (F1); swatch stops come from palette data.
- Every `aria-pressed` button uses `class="pick"` (F1 pickers); no `kind ===` checks (P2).
- One statement per line (Rule 8), named defaults in `SB_PALETTE_DEFAULTS` and tests (Law 12), bounded memory with undo reference dropped on toast close (Law 13), existing toast timer only — no new rAF or timers (Law 19), M1-1a2 persistent stage DOM and Play pill `aria-label="Test"` untouched, no trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Reference UI measurements (trial build)

Verified in headless Chrome on the built Maker (`tools/maker/build.ts`) with 0 console/page errors, 0 disabled buttons, 0 controls under 44×44 px (min `48×44`), 0 outside viewport, 0 overlaps, `pageScroll: false`, `sheetOverflow: false`:

| Viewport | 3 Tabs (W×H) | Empty Palette (controls / min) | Loaded Palette (6 ramps, controls / min) | Clear + Undo toast | Idle & Heap (30 switches) |
| --- | --- | --- | --- | --- | --- |
| `390×844 DPR 3` | `115.33×44` each | 5 (`48×44`), `Go to Sketch` -> Sketch + pulse, picker closed | 12 (`48×44`), `Guide` default Off, `6 ramps · in Palette` | `"Reference cleared · Undo"` (6 ctrls, 0 ov); Undo restores guide+ramp0 | 0 rAF / 0 timers |
| `360×800 DPR 3` | `105.33×44` each | 5 (`48×44`), `Go to Sketch` -> Sketch + pulse, picker closed | 12 (`48×44`), `Guide` default Off, `6 ramps · in Palette` | `"Reference cleared · Undo"` (6 ctrls, 0 ov); Undo restores guide+ramp0 | 0 rAF / 0 timers |
| `360×800 DPR 1` | `105.33×44` each | 5 (`48×44`), `Go to Sketch` -> Sketch + pulse, picker closed | 12 (`48×44`), `Guide` default Off, `6 ramps · in Palette` | `"Reference cleared · Undo"` (6 ctrls, 0 ov); Undo restores guide+ramp0 | 0 rAF / 0 timers |

Heap (QA & Build Guard, 360×800 DPR 3, same Palette tab): 5.87 MiB before switching, 6.10 MiB after 30 switches, 6.12 MiB after another 30; steady.

3-tab keyboard verified live at all 3 viewports: from Palette, `ArrowRight` -> Debug, `ArrowLeft` -> Palette -> Sketch, `End` -> Debug, `Home` -> Sketch.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1790 pass / 0 fail`, `FLOOR 1790`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1a-sketchbook.test.ts` (33 pass / 0 fail)
5. Sequential smokes: `b2s` (37 ok `SMOKE PASS`, check 11 at 0 resizes) and `f4b1` (14 ok `SMOKE PASS`).
6. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b2a.md)"` (<= 400 cap, target <= 350).
7. Live headless Chrome check at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1` (with ref, without ref, Clear + Undo, 3-tab keys, idle/heap) with screenshots.
8. Commit `handback/step-sb-1b2a/r2/HANDBACK.md`, `changed-files.txt`, and `stat.txt` on `step/sb-1b2a-r2-chatA`.

## Reference diff

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 2b8bb9e..c670086 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1787
+1790
diff --git a/tests/tools/sb-1b1-debug-tab.test.ts b/tests/tools/sb-1b1-debug-tab.test.ts
index bd1dbfc..0a97b60 100644
--- a/tests/tools/sb-1b1-debug-tab.test.ts
+++ b/tests/tools/sb-1b1-debug-tab.test.ts
@@ -77,7 +77,7 @@ test("SB-1b1: focus trap in picker/sketchbook, Escape order, and tablist arrow/H
   assert.deepEqual([focused, prevented], ["a", ONE]);
   sketchKey({ key: "Tab", shiftKey: true, preventDefault: () => void (prevented += ONE) }, host(a));
   assert.deepEqual([focused, prevented], ["b", 2]);
-  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host(tabEl)), "sb:tabk:debug");
+  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host(tabEl)), "sb:tabk:palette");
   sketchAct("sb:tabk:debug");
   assert.equal(sketchKey({ key: "Home", target: tabEl }, host(tabEl)), "sb:tabk:sketch");
   assert.equal(sketchKey({ key: "End", target: tabEl }, host(tabEl)), "sb:tabk:debug");
diff --git a/tests/tools/sb-1b2a-palette-tab.test.ts b/tests/tools/sb-1b2a-palette-tab.test.ts
new file mode 100644
index 0000000..ce25fc4
--- /dev/null
+++ b/tests/tools/sb-1b2a-palette-tab.test.ts
@@ -0,0 +1,99 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { PALETTE, rgb, type RefPixels } from "../../src/art/index.ts";
+import { SB_PALETTE_DEFAULTS } from "../../tools/maker/sketchbook-palette.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchDropUndo, sketchKey, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
+const ROOT = join(process.cwd(), "data/templates/demo.tileproj"), D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json", ZERO = 0, ONE = 1, STRIDE = 4, REF_SIDE = 16, HALF = 8, FULL = 255, NO_KEY = "";
+const readText = (rel: string): string => readFileSync(join(ROOT, rel), "utf8");
+const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@2.json": readText("recipes/stone-lantern@2.json") });
+function fakeRef(): RefPixels {
+  const rgba = new Uint8Array(REF_SIDE * REF_SIDE * STRIDE), stone = rgb(PALETTE.ramps.stone?.[2] ?? NO_KEY), wood = rgb(PALETTE.ramps.roof_wood?.[2] ?? NO_KEY);
+  for (let y = ZERO; y < REF_SIDE; y++) {
+    for (let x = ZERO; x < REF_SIDE; x++) {
+      const i = (y * REF_SIDE + x) * STRIDE, c = x < HALF ? stone : wood;
+      rgba.set([c[ZERO], c[ONE], c[2], FULL], i);
+    }
+  }
+  return { w: REF_SIDE, h: REF_SIDE, rgba };
+}
+const fakeCtx = (): { ctx: Canvas2DLike; data: () => Uint8ClampedArray | null } => {
+  let held: Uint8ClampedArray | null = null;
+  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: (img) => void (held = img.data) }, data: () => held };
+};
+test("SB-1b2a: 3-tab bar (Sketch · Palette · Debug), empty Palette state, Go to Sketch pulse without picker, and 3-tab keys", () => {
+  sketchReset();
+  const files = demoFiles(), snap = JSON.stringify(files);
+  openSketchbook(files, D_ST, null);
+  assert.match(sketchSheet(), /role="tablist"[^>]*>.*Sketch.*Palette.*Debug/);
+  const tabEl = { focus: () => undefined, getAttribute: (k: string) => (k === "role" ? "tab" : null) };
+  const host = { querySelector: () => ({ querySelectorAll: () => [tabEl] }), ownerDocument: { activeElement: tabEl } };
+  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host), "sb:tabk:palette");
+  sketchAct("sb:tabk:palette");
+  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host), "sb:tabk:debug");
+  assert.equal(sketchKey({ key: "ArrowLeft", target: tabEl }, host), "sb:tabk:sketch");
+  const empty = sketchSheet();
+  assert.match(empty, /No reference loaded. Tap Change on Sketch to pick a picture./);
+  assert.match(empty, /data-act="sb:pal:goSketch"[^>]*>Go to Sketch/);
+  assert.doesNotMatch(empty, /data-act="sb:pal:guide"|data-act="sb:pal:clear"|disabled/);
+  sketchAct("sb:pal:goSketch");
+  assert.deepEqual([sketchState().tab, sketchState().pickerOpen, sketchState().pulseChange], ["sketch", false, true]);
+  assert.match(sketchSheet(), /class="btn ghost sb-ref-btn" data-pulse="1"/);
+  assert.equal(JSON.stringify(files), snap);
+  sketchReset();
+});
+test("SB-1b2a: reference card, 0-6 ramps, Guide on Sketch default Off + persistence, ramp highlight on Sketch, and in Palette subtitle", () => {
+  sketchReset();
+  const files = demoFiles(), snap = JSON.stringify(files);
+  openSketchbook(files, D_ST, null);
+  assert.equal(sketchSetRef("ref.png", fakeRef()), true);
+  assert.equal(sketchState().guideOn, SB_PALETTE_DEFAULTS.defaultGuide);
+  assert.match(sketchSheet(), /ramps? · in Palette<\/span>/);
+  sketchAct("sb:tab:palette");
+  const html = sketchSheet();
+  assert.match(html, /Reference · ref.png/);
+  assert.match(html, /data-sb-pal-guide="1"/);
+  assert.match(html, /data-act="sb:pal:guide" aria-pressed="false"[^>]*>.*Off/);
+  assert.match(html, /data-act="sb:pal:clear"[^>]*>Clear Reference/);
+  sketchAct("sb:pal:guide");
+  sketchAct("sb:pal:ramp:0");
+  assert.deepEqual([sketchState().guideOn, sketchState().selectedRamp], [true, ZERO]);
+  const picCv = fakeCtx(), gdCv = fakeCtx();
+  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-pal-pic") ? { getContext: () => picCv.ctx } : s.includes("data-sb-pal-guide") ? { getContext: () => gdCv.ctx } : null) });
+  assert.ok((gdCv.data()?.some((v) => v > ZERO)) ?? false);
+  sketchAct("sb:tab:sketch");
+  const withFx = fakeCtx();
+  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-canvas") ? { getContext: () => withFx.ctx } : null) });
+  sketchAct("sb:pal:guide");
+  sketchAct("sb:pal:ramp:0");
+  const plain = fakeCtx();
+  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-canvas") ? { getContext: () => plain.ctx } : null) });
+  assert.notDeepEqual(withFx.data(), plain.data());
+  sketchAct("sb:pal:guide");
+  sketchAct("sb:pick:ref:stone-lantern@2");
+  assert.equal(sketchState().guideOn, true);
+  assert.equal(JSON.stringify(files), snap);
+  sketchReset();
+});
+test("SB-1b2a: Clear Reference resets guide and selection, returns Undo toast, Undo restores state, and dropUndo releases memory", () => {
+  sketchReset();
+  const files = demoFiles();
+  openSketchbook(files, D_ST, null);
+  sketchSetRef("ref.png", fakeRef());
+  sketchAct("sb:tab:palette");
+  sketchAct("sb:pal:guide");
+  sketchAct("sb:pal:ramp:0");
+  const cleared = sketchAct("sb:pal:clear");
+  assert.deepEqual([cleared.toast, sketchState().ref, sketchState().guideOn, sketchState().selectedRamp], [SB_PALETTE_DEFAULTS.clearToast, null, false, null]);
+  const undone = sketchAct("sb:pal:undo");
+  assert.deepEqual([undone.toast, sketchState().ref?.name, sketchState().guideOn, sketchState().selectedRamp], [null, "ref.png", true, ZERO]);
+  sketchAct("sb:pal:clear");
+  sketchDropUndo();
+  sketchAct("sb:pal:undo");
+  assert.equal(sketchState().ref, null);
+  sketchAct("sb:close");
+  openSketchbook(files, D_ST, null);
+  assert.equal(sketchState().guideOn, SB_PALETTE_DEFAULTS.defaultGuide);
+  sketchReset();
+});
diff --git a/tests/tools/sb-1r-ref-row.test.ts b/tests/tools/sb-1r-ref-row.test.ts
index 8801acb..ecef009 100644
--- a/tests/tools/sb-1r-ref-row.test.ts
+++ b/tests/tools/sb-1r-ref-row.test.ts
@@ -114,7 +114,7 @@ test("SB-1r: 0 ramps and decode errors raise notices, keep previous ref, and sta
   mountSketchCanvas({ querySelector: (s) => s.includes("data-sb-ref-cv") ? { getContext: () => refCv.ctx } : s.includes("data-sb-canvas") ? { getContext: () => mainCv.ctx } : null });
   assert.equal(refCv.painted(), ONE);
   assert.equal(JSON.stringify(files), snap);
-  assert.match(refRowHtml(prev, false), /ramps?<\/span>/);
+  assert.match(refRowHtml(prev, false), /ramps? · in Palette<\/span>/);
   sketchReset();
 });
 test("SB-1r: worker terminates on Close during Reading, drops stale result, and falls back when Worker unavailable", async () => {
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 6a8b854..d5a8406 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -376,9 +376,33 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-ref-btn[data-busy="1"] { opacity: 0.6; pointer-events: none; }
 .sb-ref-btn input[type="file"] { display: none; }
 /* SB-1b1: Sketch · Debug tab bar and Debug creator-panel chips. */
-.sb-tabs { flex: none; display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px; padding: 4px; border-radius: 16px; background: var(--toy-bottom); border: 2px solid var(--toy-rim); box-sizing: border-box; }
+.sb-tabs { flex: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; border-radius: 16px; background: var(--toy-bottom); border: 2px solid var(--toy-rim); box-sizing: border-box; }
 .sb-tab { min-height: 44px; min-width: 44px; border-radius: 12px; border: 2px solid transparent; background: transparent; color: var(--toy-line); font-weight: 800; font-size: 0.9rem; cursor: pointer; white-space: nowrap; }
 .sb-tab[aria-selected="true"] { background: var(--toy-on); border-color: var(--toy-gold); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 2px 0 var(--toy-lip); }
 .sb-panel { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
 .sb-debug-chips { flex: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; padding-bottom: calc(10px + env(safe-area-inset-bottom)); }
 .sb-debug-chips .pick { min-height: 44px; min-width: 44px; padding: 0 4px; font-size: 0.82rem; font-weight: 700; white-space: nowrap; }
+/* SB-1b2a: Palette tab reference card, 24x28 guide, ramp rows, empty state, and Change pulse. */
+.sb-pal-empty { flex: 1; display: grid; place-items: center; text-align: center; }
+.sb-pal-msg { margin: 0; max-width: 280px; color: var(--muted); font-size: 0.92rem; line-height: 1.4; }
+.sb-pal-card { flex: 1; min-height: 0; gap: 8px; overflow: hidden; }
+.sb-pal-top { flex: none; display: flex; align-items: stretch; gap: 8px; }
+.sb-pal-fig { margin: 0; flex: none; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.72rem; font-weight: 700; color: var(--muted); }
+.sb-pal-pic, .sb-pal-guide { display: block; border-radius: 10px; background: var(--bg); image-rendering: pixelated; image-rendering: crisp-edges; }
+.sb-pal-pic { width: 64px; height: 64px; border: 1px solid var(--line); }
+.sb-pal-guide { width: 48px; height: 56px; border: 2px dashed var(--toy-line); padding: 3px; box-sizing: content-box; }
+.sb-pal-card > .pick { flex: 1 1 auto; min-width: 44px; min-height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 8px; border-radius: 14px; border: 2px solid var(--toy-line); background: var(--toy-face); color: var(--toy-line); font-weight: 800; font-size: 0.86rem; cursor: pointer; box-sizing: border-box; }
+.sb-pal-card > .pick[aria-pressed="true"] { background: var(--toy-on); border-color: var(--toy-gold); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 3px 0 var(--toy-lip); }
+.sb-guide-state { font-size: 0.78rem; font-weight: 700; opacity: 0.85; }
+.sb-ramp-head { flex: none; display: flex; justify-content: space-between; align-items: center; font-size: 0.7rem; font-weight: 800; letter-spacing: 0.03em; color: var(--muted); }
+.sb-ramp-list { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; padding: 2px; }
+.sb-ramp-list .pick { flex: none; width: 100%; min-height: 44px; padding: 4px 8px; border-radius: 12px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); display: flex; align-items: center; gap: 6px; cursor: pointer; box-sizing: border-box; }
+.sb-ramp-list .pick[aria-pressed="true"] { background: var(--toy-on); border-color: var(--toy-gold); outline: 2px solid var(--toy-gold); }
+.sb-swatches { flex: 1 1 0; height: 22px; display: flex; border-radius: 6px; overflow: hidden; border: 1px solid var(--toy-line); }
+.sb-swatch { flex: 1 1 0; height: 100%; }
+.sb-ramp-arrow { flex: none; font-size: 0.8rem; color: var(--muted); }
+.sb-ramp-name { flex: none; width: 72px; text-align: left; font-size: 0.76rem; font-weight: 800; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+@keyframes sb-pulse { 0%, 100% { box-shadow: 0 0 0 0 var(--toy-gold); } 50% { box-shadow: 0 0 0 5px var(--toy-gold); } }
+.sb-ref-btn[data-pulse="1"] { animation: sb-pulse 600ms ease-out 1; }
+@media (prefers-reduced-motion: reduce) { .sb-ref-btn[data-pulse="1"] { animation: none; outline: 3px solid var(--toy-gold); outline-offset: 2px; } }
+@media (max-width: 375px) { .sb-pal-pic { width: 52px; height: 52px; } .sb-pal-guide { width: 42px; height: 49px; } .sb-pal-card > .pick { min-height: 52px; } }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index e8c0013..ba02f35 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -19,7 +19,7 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
-import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchDropUndo, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
 import { decodeImageFile, decodeRefInWorker, hasRefWorker, SB_REF_DEFAULTS } from "./sketchbook-ref.ts";
 import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
@@ -42,7 +42,7 @@ import type { LinkEvent } from "../../src/rules/session/links.ts";
 import { keptLine, readAutosave, writeAutosave } from "./session.ts";
 import { esc } from "./html.ts";
 const OPFS = "This browser can't save projects here. Open the app from its web address.";
-type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
+type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | "sketch" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
 const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
 let kept = new Map<string, string>();
 let hero: Hero | null = null;
@@ -133,7 +133,7 @@ function placeRadial(root: HTMLElement): void {
   ring.style.left = at.x + "px";
   ring.style.top = at.y + "px";
 }
-const toastHtml = (): string => state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
+const toastHtml = (): string => state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || sketchOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
 function syncToast(): void {
   const host = app(), old = host.querySelector(".toast"), html = toastHtml();
   if (html === "") {
@@ -370,10 +370,27 @@ async function run(act: string): Promise<void> {
     paint();
     return;
   }
-  if (act.startsWith("sb:") && state.screen === "stage") {
-    const res = sketchAct(act);
-    if (res.closed && state.stageId !== null) {
-      studioBack(state.stageId, stageSess());
+  if ((act.startsWith("sb:") || (act === "undo" && state.undo === "sketch")) && state.screen === "stage") {
+    const res = sketchAct(act === "undo" ? "sb:pal:undo" : act);
+    if (res.closed) {
+      if (state.undo === "sketch") {
+        window.clearTimeout(timer);
+        state.toast = null;
+        state.undo = null;
+      }
+      if (state.stageId !== null) studioBack(state.stageId, stageSess());
+    } else if (res.toast !== undefined) {
+      window.clearTimeout(timer);
+      state.toast = res.toast;
+      state.undo = res.toast === null ? null : "sketch";
+      if (res.toast !== null) {
+        timer = window.setTimeout(() => {
+          state.toast = null;
+          state.undo = null;
+          sketchDropUndo();
+          if (state.screen === "stage") paint();
+        }, 6000);
+      }
     }
     paint();
     return;
@@ -657,6 +674,7 @@ function toastPointer(ev: PointerEvent): void {
     window.clearTimeout(timer);
     state.toast = null;
     state.undo = null;
+    sketchDropUndo();
     swallowClick = true;
     syncToast();
     return;
diff --git a/tools/maker/sketchbook-debug.ts b/tools/maker/sketchbook-debug.ts
index 8a26435..a0bea5b 100644
--- a/tools/maker/sketchbook-debug.ts
+++ b/tools/maker/sketchbook-debug.ts
@@ -1,7 +1,7 @@
 import { DEBUG_PANEL_DEFAULTS, panelOnionFoot, panelSilhouette, panelStageZoom, panelValueCheck, type BakedRecipe, type BakeResult, type DebugPanel } from "../../src/art/index.ts";
 import { esc } from "./html.ts";
 import type { Canvas2DLike, PickerHost, SketchRecipeItem } from "./sketchbook-picker.ts";
-export type SketchTab = "sketch" | "debug";
+export type SketchTab = "sketch" | "palette" | "debug";
 export type DebugPanelKey = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot";
 export const SB_DEBUG_DEFAULTS = {
   defaultTab: "sketch" as SketchTab,
@@ -15,7 +15,7 @@ export const SB_DEBUG_DEFAULTS = {
   defaultScroll: Object.freeze({ left: 0, top: 0 }),
 } as const;
 const D = SB_DEBUG_DEFAULTS, FOCUS_SEL = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
-export const SB_TABS: readonly { readonly key: SketchTab; readonly label: string }[] = [{ key: "sketch", label: "Sketch" }, { key: "debug", label: "Debug" }];
+export const SB_TABS: readonly { readonly key: SketchTab; readonly label: string }[] = [{ key: "sketch", label: "Sketch" }, { key: "palette", label: "Palette" }, { key: "debug", label: "Debug" }];
 export const SB_DEBUG_PANELS: readonly { readonly key: DebugPanelKey; readonly label: string }[] = [
   { key: "silhouette", label: "Silhouette" },
   { key: "valueCheck", label: "Grey" },
@@ -137,7 +137,10 @@ export function handleSketchKey(ev: KeyEventLike, root: KeyHost, pickerOpen: boo
   if (pickerOpen) return null;
   const target = ev.target as FocusEl | null;
   if (target?.getAttribute?.("role") !== "tab") return null;
-  if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") return activeTab === "sketch" ? "sb:tabk:debug" : "sb:tabk:sketch";
+  if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
+    const i = SB_TABS.findIndex((t) => t.key === activeTab), dir = ev.key === "ArrowRight" ? D.one : -D.one;
+    return "sb:tabk:" + (SB_TABS[(i + dir + SB_TABS.length) % SB_TABS.length]?.key ?? D.defaultTab);
+  }
   if (ev.key === "Home") return "sb:tabk:sketch";
   if (ev.key === "End") return "sb:tabk:debug";
   return null;
diff --git a/tools/maker/sketchbook-palette.ts b/tools/maker/sketchbook-palette.ts
new file mode 100644
index 0000000..5cd6d28
--- /dev/null
+++ b/tools/maker/sketchbook-palette.ts
@@ -0,0 +1,95 @@
+import { outlineRgb, PALETTE, rgb as parseHex, type BakedRecipe, type RefUnderlay } from "../../src/art/index.ts";
+import { esc } from "./html.ts";
+import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
+import type { SketchRef } from "./sketchbook-ref.ts";
+export const SB_PALETTE_DEFAULTS = {
+  defaultGuide: false, thumbPx: 64, guideScale: 2, guideR: 148, guideG: 163, guideB: 184, guideAlpha: 0.35,
+  hlR: 255, hlG: 214, hlB: 102, hlA: 0.95, zero: 0, one: 1, rgbaStep: 4, maxByte: 255,
+  emptyMsg: "No reference loaded. Tap Change on Sketch to pick a picture.", clearToast: "Reference cleared · Undo",
+} as const;
+const D = SB_PALETTE_DEFAULTS, NO_STOPS: readonly string[] = [], NO_ROW = "";
+const swatchHtml = (stops: readonly string[]): string => '<span class="sb-swatches" aria-hidden="true">' + stops.map((hex) => '<span class="sb-swatch" style="background:' + esc(hex) + '"></span>').join("") + "</span>";
+export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null): string {
+  if (ref === null) {
+    return '<section class="sb-card sb-pal-empty"><p class="sb-pal-msg">' + esc(D.emptyMsg) + '</p></section><div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:pal:goSketch">Go to Sketch</button></div>';
+  }
+  const ramps = ref.extract.ramps, gw = ref.extract.underlay.w * D.guideScale, gh = ref.extract.underlay.h * D.guideScale;
+  const count = String(ramps.length) + (ramps.length === D.one ? " RAMP" : " RAMPS");
+  const rows = ramps.map((r, i) => {
+    const locked = PALETTE.ramps[r.nearest.ramp] ?? NO_STOPS, on = selectedRamp === i;
+    return '<button type="button" class="pick" data-act="sb:pal:ramp:' + String(i) + '" aria-pressed="' + (on ? "true" : "false") + '">' + swatchHtml(r.stops) + '<span class="sb-ramp-arrow" aria-hidden="true">→</span>' + swatchHtml(locked) + '<span class="sb-ramp-name">' + esc(r.nearest.ramp) + "</span></button>";
+  }).join("");
+  const top = '<div class="sb-pal-top"><figure class="sb-pal-fig"><canvas class="sb-pal-pic" data-sb-pal-pic="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas><figcaption>Dropped picture</figcaption></figure><figure class="sb-pal-fig"><canvas class="sb-pal-guide" data-sb-pal-guide="1" width="' + String(gw) + '" height="' + String(gh) + '"></canvas><figcaption>' + String(ref.extract.underlay.w) + "×" + String(ref.extract.underlay.h) + ' guide</figcaption></figure><button type="button" class="pick" data-act="sb:pal:guide" aria-pressed="' + (guideOn ? "true" : "false") + '"><span>Guide on Sketch</span><span class="sb-guide-state">' + (guideOn ? "On" : "Off") + "</span></button></div>";
+  return '<section class="sb-card sb-pal-card"><div class="sb-head"><span class="sb-name">Reference · ' + esc(ref.name) + "</span></div>" + top + '<div class="sb-ramp-head"><span>FROM REFERENCE · ' + esc(count) + '</span><span>NEAREST LOCKED</span></div><div class="sb-ramp-list" role="group" aria-label="Extracted colour ramps">' + rows + '</div></section><div class="sb-bar"><button type="button" class="btn ghost sb-main" data-act="sb:pal:clear">Clear Reference</button></div>';
+}
+export function mountPaletteCanvases(root: PickerHost, ref: SketchRef | null): void {
+  if (ref === null) return;
+  const pic = root.querySelector('canvas[data-sb-pal-pic="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+  const pCtx = pic !== null && typeof pic.getContext === "function" ? pic.getContext("2d") : null;
+  if (pCtx !== null) {
+    drawThumb(pCtx, { w: ref.thumb.w, h: ref.thumb.h, rgba: ref.thumb.rgba, foot: [D.zero, D.zero], k: D.one, shadow: [], warnings: [] }, D.thumbPx);
+  }
+  const gd = root.querySelector('canvas[data-sb-pal-guide="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+  const gCtx = gd !== null && typeof gd.getContext === "function" ? gd.getContext("2d") : null;
+  if (gCtx === null) return;
+  const u = ref.extract.underlay, cw = u.w * D.guideScale, ch = u.h * D.guideScale, img = gCtx.createImageData(cw, ch), dst = img.data;
+  for (let y = D.zero; y < u.h; y++) {
+    const row = u.mask[y] ?? NO_ROW;
+    for (let x = D.zero; x < u.w; x++) {
+      if (row[x] !== "1") continue;
+      for (let dy = D.zero; dy < D.guideScale; dy++) {
+        for (let dx = D.zero; dx < D.guideScale; dx++) {
+          const i = ((y * D.guideScale + dy) * cw + x * D.guideScale + dx) * D.rgbaStep;
+          dst.set([D.guideR, D.guideG, D.guideB, D.maxByte], i);
+        }
+      }
+    }
+  }
+  gCtx.putImageData(img, D.zero, D.zero);
+}
+export function drawGuideUnderlay(dst: Uint8ClampedArray, cw: number, ch: number, underlay: RefUnderlay): void {
+  if (cw <= D.zero || ch <= D.zero || underlay.w <= D.zero || underlay.h <= D.zero) return;
+  const a = Math.round((underlay.alpha > D.zero ? underlay.alpha : D.guideAlpha) * D.maxByte);
+  for (let y = D.zero; y < ch; y++) {
+    const row = underlay.mask[Math.min(underlay.h - D.one, Math.floor((y * underlay.h) / ch))] ?? NO_ROW;
+    for (let x = D.zero; x < cw; x++) {
+      if (row[Math.min(underlay.w - D.one, Math.floor((x * underlay.w) / cw))] !== "1") continue;
+      const i = (y * cw + x) * D.rgbaStep;
+      if ((dst[i + 3] ?? D.zero) > D.zero) continue;
+      dst.set([D.guideR, D.guideG, D.guideB, a], i);
+    }
+  }
+}
+const rgbKey = (r: number, g: number, b: number): number => (r << 16) | (g << 8) | b;
+export function drawRampHighlight(dst: Uint8ClampedArray, baked: BakedRecipe, zoom: number, rampName: string): void {
+  const hexes = PALETTE.ramps[rampName];
+  if (hexes === undefined) return;
+  const hexKey = (h: string): number => rgbKey(...parseHex(h));
+  const keys = new Set<number>(hexes.map(hexKey));
+  const ol = outlineRgb(rampName);
+  keys.add(rgbKey(ol[D.zero], ol[D.one], ol[2]));
+  const hit = (x: number, y: number): boolean => {
+    if (x < D.zero || y < D.zero || x >= baked.w || y >= baked.h) return false;
+    const i = (y * baked.w + x) * D.rgbaStep;
+    return (baked.rgba[i + 3] ?? D.zero) > D.zero && keys.has(rgbKey(baked.rgba[i] ?? D.zero, baked.rgba[i + D.one] ?? D.zero, baked.rgba[i + 2] ?? D.zero));
+  };
+  const cw = baked.w * zoom, paint = (x: number, y: number): void => {
+    const i = (y * cw + x) * D.rgbaStep, inv = D.one - D.hlA;
+    dst[i] = Math.round((dst[i] ?? D.zero) * inv + D.hlR * D.hlA);
+    dst[i + D.one] = Math.round((dst[i + D.one] ?? D.zero) * inv + D.hlG * D.hlA);
+    dst[i + 2] = Math.round((dst[i + 2] ?? D.zero) * inv + D.hlB * D.hlA);
+    dst[i + 3] = D.maxByte;
+  };
+  for (let py = D.zero; py < baked.h; py++) {
+    for (let px = D.zero; px < baked.w; px++) {
+      if (!hit(px, py)) continue;
+      const edge = (on: boolean, x0: number, y0: number, dx: number, dy: number): void => {
+        for (let k = D.zero; on && k < zoom; k++) paint(x0 + dx * k, y0 + dy * k);
+      };
+      edge(!hit(px, py - D.one), px * zoom, py * zoom, D.one, D.zero);
+      edge(!hit(px, py + D.one), px * zoom, (py + D.one) * zoom - D.one, D.one, D.zero);
+      edge(!hit(px - D.one, py), px * zoom, py * zoom, D.zero, D.one);
+      edge(!hit(px + D.one, py), (px + D.one) * zoom - D.one, py * zoom, D.zero, D.one);
+    }
+  }
+}
diff --git a/tools/maker/sketchbook-ref.ts b/tools/maker/sketchbook-ref.ts
index ab2ee69..c10c784 100644
--- a/tools/maker/sketchbook-ref.ts
+++ b/tools/maker/sketchbook-ref.ts
@@ -108,11 +108,11 @@ export async function decodeImageFile(file: Blob): Promise<RefPixels> {
   const bmp = target.resized ? await g.createImageBitmap(file, { resizeWidth: target.w, resizeHeight: target.h, resizeQuality: "high" }) : await g.createImageBitmap(file);
   return readBitmapPixels(bmp, g.document.createElement("canvas"));
 }
-const rampLabel = (n: number): string => String(n) + (n === D.one ? " ramp" : " ramps");
-export function refRowHtml(ref: SketchRef | null, busy: boolean): string {
+const rampLabel = (n: number): string => String(n) + (n === D.one ? " ramp · in Palette" : " ramps · in Palette");
+export function refRowHtml(ref: SketchRef | null, busy: boolean, pulseChange = false): string {
   const thumb = ref === null ? '<span class="sb-ref-thumb is-empty" aria-hidden="true">IMG</span>' : '<span class="sb-ref-thumb"><canvas data-sb-ref-cv="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas></span>';
   const title = ref === null ? D.noRefTitle : ref.name, sub = busy ? D.busyText : ref === null ? EMPTY : rampLabel(ref.ramps);
-  const busyRow = busy ? ' aria-busy="true" data-busy="1"' : EMPTY, busyBtn = busy ? ' data-busy="1"' : EMPTY, disAttr = busy ? " disabled" : EMPTY;
+  const busyRow = busy ? ' aria-busy="true" data-busy="1"' : EMPTY, busyBtn = (busy ? ' data-busy="1"' : EMPTY) + (pulseChange ? ' data-pulse="1"' : EMPTY), disAttr = busy ? " disabled" : EMPTY;
   return '<section class="sb-ref-row" aria-label="Reference picture"' + busyRow + ">" + thumb + '<div class="sb-ref-copy"><span class="sb-ref-name">' + esc(title) + '</span><span class="sb-ref-sub">' + esc(sub) + '</span></div><label class="btn ghost sb-ref-btn"' + busyBtn + '>Change<input type="file" data-sb-ref="1" accept="image/png,image/jpeg,image/webp" aria-label="Change"' + disAttr + "></label></section>";
 }
 export function mountRef(root: PickerHost, ref: SketchRef | null): void {
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index 13106ba..56a2549 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -1,4 +1,4 @@
-import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues, type RefPixels, type RollResult } from "../../src/art/index.ts";
+import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues, type RefPixels, type RefUnderlay, type RollResult } from "../../src/art/index.ts";
 import type { DocText } from "../../src/editor/project/home.ts";
 import { readRecipeDoc, RECIPE_FILE_RE, resolveRecipeTile } from "../../src/project/read/index.ts";
 import { parseProject } from "./project-files.ts";
@@ -9,6 +9,7 @@ import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRe
 import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
 import { cancelRefDecode, decodeRefPixels, mountRef, refRowHtml, SB_REF_DEFAULTS, type SketchRef } from "./sketchbook-ref.ts";
 import { debugTabHtml, handleSketchKey, mountDebugCanvas, SB_DEBUG_DEFAULTS, tabBarHtml, type DebugPanelKey, type KeyEventLike, type KeyHost, type SketchTab } from "./sketchbook-debug.ts";
+import { drawGuideUnderlay, drawRampHighlight, mountPaletteCanvases, paletteTabHtml, SB_PALETTE_DEFAULTS } from "./sketchbook-palette.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
 export type { Canvas2DLike, DebugPanelKey, SketchRecipeItem, SketchTab };
@@ -20,12 +21,14 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; guideOn: boolean; selectedRamp: number | null; pulseChange: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, roll: null, pickedSlot: null, rollNote: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, pulseChange: false, roll: null, pickedSlot: null, rollNote: null });
+type ClearedRef = { readonly ref: SketchRef; readonly guideOn: boolean; readonly selectedRamp: number | null };
 let state: SketchState = blankState();
-let refSeq = ZERO;
+let refSeq = ZERO, clearedRef: ClearedRef | null = null;
+export const sketchDropUndo = (): void => void (clearedRef = null);
 /** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
 export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
   const byId = new Map<string, SketchRecipeItem[]>();
@@ -79,12 +82,14 @@ export const sketchState = (): Readonly<SketchState> => state;
 export function sketchReset(): void {
   clearThumbCache();
   cancelRefDecode();
+  clearedRef = null;
   refSeq += 1;
   state = blankState();
 }
 export function openSketchbook(files: DocText, stageId: string, sel: unknown): { readonly toast: string | null } {
   clearThumbCache();
   cancelRefDecode();
+  clearedRef = null;
   refSeq += 1;
   const parsed = parseProject(files), docs: Obj = parsed.ok ? parsed.files : {};
   const items = listProjectRecipes(docs), tile = tileForStage(docs, stageId);
@@ -107,11 +112,15 @@ export function openSketchbook(files: DocText, stageId: string, sel: unknown): {
   state = { ...blankState(), open: true, items, origin, item: chosen, seed, params, tile, toast, baked };
   return { toast };
 }
-export function sketchAct(act: string): { readonly closed: boolean } {
+export function sketchAct(act: string): { readonly closed: boolean; readonly toast?: string | null } {
   if (!state.open) return { closed: false };
+  if (act !== "sb:pal:goSketch" && state.pulseChange) {
+    state = { ...state, pulseChange: false };
+  }
   if (act === "sb:close") {
     clearThumbCache();
     cancelRefDecode();
+    clearedRef = null;
     refSeq += 1;
     state = blankState();
     return { closed: true };
@@ -125,11 +134,41 @@ export function sketchAct(act: string): { readonly closed: boolean } {
     state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, roll: null, pickedSlot: null, rollNote: null, baked: bakeRecipe(next.doc, params, seed, state.tile) };
     return { closed: false };
   }
-  if (act === "sb:tab:sketch" || act === "sb:tab:debug" || act === "sb:tabk:sketch" || act === "sb:tabk:debug") {
-    const nextTab: SketchTab = act.endsWith("debug") ? "debug" : "sketch";
-    state = { ...state, tab: nextTab, focusTab: act.startsWith("sb:tabk:") };
+  if (act.startsWith("sb:tab:") || act.startsWith("sb:tabk:")) {
+    const raw = act.slice(act.lastIndexOf(":") + 1);
+    if (raw === "sketch" || raw === "palette" || raw === "debug") {
+      state = { ...state, tab: raw, focusTab: act.startsWith("sb:tabk:") };
+    }
+    return { closed: false };
+  }
+  if (act === "sb:pal:guide" && state.ref !== null) {
+    state = { ...state, guideOn: !state.guideOn };
     return { closed: false };
   }
+  if (act.startsWith("sb:pal:ramp:") && state.ref !== null) {
+    const idx = Number(act.slice(12));
+    if (isInt(idx) && idx >= ZERO && idx < state.ref.extract.ramps.length) {
+      state = { ...state, selectedRamp: state.selectedRamp === idx ? null : idx };
+    }
+    return { closed: false };
+  }
+  if (act === "sb:pal:goSketch") {
+    state = { ...state, tab: "sketch", pulseChange: true };
+    return { closed: false };
+  }
+  if (act === "sb:pal:clear") {
+    cancelRefDecode();
+    refSeq += 1;
+    clearedRef = state.ref === null ? null : { ref: state.ref, guideOn: state.guideOn, selectedRamp: state.selectedRamp };
+    state = { ...state, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null };
+    return { closed: false, toast: clearedRef === null ? null : SB_PALETTE_DEFAULTS.clearToast };
+  }
+  if (act === "sb:pal:undo" && clearedRef !== null) {
+    const prev = clearedRef;
+    clearedRef = null;
+    state = { ...state, ref: prev.ref, refBusy: false, guideOn: prev.guideOn, selectedRamp: prev.selectedRamp };
+    return { closed: false, toast: null };
+  }
   if (act === "sb:debug:silhouette" || act === "sb:debug:valueCheck" || act === "sb:debug:stageZoom" || act === "sb:debug:onionFoot") {
     state = { ...state, debugPanel: act.slice(9) as DebugPanelKey };
     return { closed: false };
@@ -179,7 +218,8 @@ export function sketchApplyRef(next: SketchRef, token?: number): boolean {
     state = { ...state, refBusy: false, toast: SB_REF_DEFAULTS.emptyRamps };
     return false;
   }
-  state = { ...state, ref: next, refBusy: false, toast: null };
+  clearedRef = null;
+  state = { ...state, ref: next, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, toast: null };
   return true;
 }
 export function sketchSetRef(name: string, px: RefPixels, token?: number): boolean {
@@ -190,7 +230,7 @@ export function sketchRefError(message: string, token?: number): void {
   if (!state.open || (token !== undefined && token !== refSeq)) return;
   state = { ...state, refBusy: false, toast: message };
 }
-export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: SketchZoom, grid: boolean, foot: boolean): void {
+export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: SketchZoom, grid: boolean, foot: boolean, underlay: RefUnderlay | null = null, highlightRamp: string | null = null): void {
   const cw = baked.w * zoom, ch = baked.h * zoom, img = ctx.createImageData(cw, ch), dst = img.data, src = baked.rgba;
   for (let py = ZERO; py < baked.h; py++) {
     for (let px = ZERO; px < baked.w; px++) {
@@ -206,6 +246,12 @@ export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: S
       }
     }
   }
+  if (underlay !== null) {
+    drawGuideUnderlay(dst, cw, ch, underlay);
+  }
+  if (highlightRamp !== null) {
+    drawRampHighlight(dst, baked, zoom, highlightRamp);
+  }
   const tint = (x: number, y: number, r: number, g: number, b: number, a: number): void => {
     const i = (y * cw + x) * RGBA_STEP, inv = 1 - a;
     dst[i] = Math.round((dst[i] ?? ZERO) * inv + r * a);
@@ -262,11 +308,15 @@ export function mountSketchCanvas(root: CanvasHost): void {
   }
   if (state.tab === "debug") {
     mountDebugCanvas(root, state.baked, state.debugPanel);
+  } else if (state.tab === "palette") {
+    mountPaletteCanvases(root, state.ref);
   } else {
     if (state.baked !== null && state.baked.ok) {
       const el = root.querySelector('canvas[data-sb-canvas="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
       const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
-      if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
+      const underlay = state.guideOn && state.ref !== null ? state.ref.extract.underlay : null;
+      const hl = state.selectedRamp !== null && state.ref !== null ? (state.ref.extract.ramps[state.selectedRamp]?.nearest.ramp ?? null) : null;
+      if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot, underlay, hl);
     }
     mountRef(root, state.ref);
     mountRoll(root, state.roll);
@@ -302,8 +352,8 @@ export function sketchSheet(): string {
     : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
-  const sketchInner = '<section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div>';
-  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel) : sketchInner;
+  const sketchInner = '<section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy, state.pulseChange) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div>';
+  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel) : state.tab === "palette" ? paletteTabHtml(state.ref, state.guideOn, state.selectedRamp) : sketchInner;
   const body = '<div class="sb-wrap">' + tabBarHtml(state.tab) + '<div class="sb-panel" role="tabpanel" id="sb-panel-' + state.tab + '" aria-labelledby="sb-tab-' + state.tab + '">' + panelInner + "</div></div>";
   const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
   return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
```
