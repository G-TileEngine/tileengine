# Step SB-1b1 — Bake Sketchbook Debug tab (4 creator panels + Sketch/Debug tab bar)

- **Step:** Phase 1c.4, Step SB-1b1 (r2, ChatA; rework of r1) — UI kit.
- **Branch:** `step/sb-1b1-r2-chatA` (never push to `main`).
- **Base:** `origin/main` `cc7ef9c2904393fcfe42ed53b4e81db9894a35a8` (or the docs-only commit that added `docs/maker/steps/step-sb-1b1.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b1.md`).
- **Expected trial tree:** `1383bd1cc0c082b70369561b0803d9a5d17d1a90` (`tests/FLOOR` `1783` -> `1787`).
- **Step size:** 385 changed lines (`+366 -19`), above the preferred <= 350 target and within the <= 400 hard cap. The extra lines over r1 (325) implement and test the scroll-intent fix.

## Goal

Add the first Bake Sketchbook tab bar (`Sketch · Debug`) and the `Debug` tab hosting the 4 existing creator debug panels from `src/art/debug-panels.ts` (`panelSilhouette`, `panelValueCheck`, `panelStageZoom`, `panelOnionFoot`) through `src/art/index.ts`, with zero edits to `src/` and zero writes to the project.

## UX rulings (SB-1b1-UX1..4)

- **SB-1b1-UX1:** Silhouette is the default. The chosen panel persists for the session across tab and recipe switches and resets only when the Sketchbook is reopened.
- **SB-1b1-UX2:** Integer scaling only:
  - Silhouette, Grey and Onion draw at 4× nearest-neighbour unless that won't fit the preview card's width at 360. Then use the largest integer that fits, 3× then 2×. The 50×69 oak fits at 4× (200×276).
  - The header's `W×H` always shows the sprite's real size, never the displayed size.
  - `1× / 4×` stays at native scale. If 1× and 4× won't fit side by side, stack them with 1× on top.
  - Name the scale default and choice per Law 12 (`SB_DEBUG_DEFAULTS`).
- **SB-1b1-UX3:** The header shows name plus `vN` with an ellipsis on the left, and `"<Panel> · W×H"` on the right. No stage badge; the Op-ID badge waits for SB-1c. Onion shows the sprite plus the foot crosshair with no banner, even for a single frame.
- **SB-1b1-UX4:**
  - (a) The preview card flex-grows above the 4-chip row (no thumb bar on Debug before SB-1c).
  - (b) `Tab` and `Shift+Tab` are trapped in the topmost open dialog: the picker sheet, else the Sketchbook. `Escape` closes the picker, else the Sketchbook. The tablist supports `ArrowLeft`, `ArrowRight`, `Home` and `End`.
  - Chips and tabs stay at least 44 px, and switching panels must not reset the preview's scroll position.

## EA ruling SB-1b1-R1 (preview scroll)

- The preview keeps one saved scroll intent `{left, top}` for the session's Debug view.
- It's written only by the user's scroll events on `.sb-stage`, never by repaint.
- After each repaint, apply the saved intent. The browser may clamp what's shown, but the clamped value is never written back.
- Make sure a scroll event that a repaint triggers by setting `scrollLeft`/`scrollTop` doesn't overwrite the intent. Ignore it with a flag set around the restore, or compare it to the requested value.
- Name the default `{0,0}` per Law 12. Recipe-switch and reopen behaviour stays as in r1.

Implementation: the default is `SB_DEBUG_DEFAULTS.defaultScroll = { left: 0, top: 0 }`. Scroll events are delivered asynchronously by the browser, so each stage remembers the position actually shown after restoring (the requested value, as clamped by the browser). A scroll event updates only the axes whose position differs from that remembered position. Events from a detached or previous stage are ignored. Sketch and Debug share this preview, as they did in r1.

Recipe switch and reopen, as in r1:
- **Recipe switch:** choosing another recipe does not reset the preview scroll. The picker is on the Sketch tab; the current position carries from Debug to Sketch, through the recipe change, and back to Debug. The new recipe shows that position, clamped to what it can scroll. In v2 the saved intent itself is also kept, so returning to a recipe that can scroll further shows it again.
- **Reopen:** closing the Sketchbook and opening it again starts a new session with the preview at `{0,0}`, on Sketch, with Silhouette as the Debug default.

## Done means

1. Opening a populated Bake Sketchbook shows a `role="tablist"` (`Sketch`, `Debug`, each >= 44 px tall) above a `role="tabpanel"`; empty states (`noProject`, `noRecipes`, `corrupt`) remain without tabs.
2. Switching to `Debug` defaults to `Silhouette` (`silhouette`), persists the chosen panel across tab switches and recipe switches in the same Sketchbook session, and resets to `Silhouette` only when the Sketchbook is closed and reopened.
3. The 4 chips (`Silhouette`, `Grey`, `1× / 4×`, `Onion`) use `<button class="pick" aria-pressed="...">`, are >= 44×44 px, and draw pixel-exact outputs of `panelSilhouette`, `panelValueCheck`, `panelStageZoom`, and `panelOnionFoot` via `src/art/index.ts`.
4. `Silhouette`, `Grey`, and `Onion` scale by the largest integer in `SB_DEBUG_DEFAULTS.fallbackScales` (`4, 3, 2, 1`) whose `sprite.w * scale` fits the preview stage width (`minStageW: 308` fallback at 360); `1× / 4×` stays native and stacks 1× above 4× when `w + gap + w * 4` exceeds the stage width.
5. Header shows name + `vN` on the left and `<Panel> · W×H` (true sprite `W×H`, never scaled canvas dimensions) on the right; Onion draws sprite + foot crosshair with no banner.
6. `Tab`/`Shift+Tab` stay trapped inside the topmost open dialog (picker sheet, else Sketchbook); `Escape` closes the picker first, then the Sketchbook; tablist handles `ArrowLeft`, `ArrowRight`, `Home`, `End` and moves focus to the newly selected tab.
7. Switching Debug panels preserves the preview's scroll intent per SB-1b1-R1. At 360×800, with the 80×32 Wide Wall at `scrollLeft` 12, `1× / 4×` → `Onion` → `Silhouette` → `1× / 4×` ends at `scrollLeft` 12. A 40×140 recipe keeps `scrollTop` 61 across panel switches. A repaint-triggered clamp does not change the intent.
8. Nothing on the Debug tab writes to the project or triggers a save.
9. All tests and gates pass (`FLOOR 1787`, `npm run green`, `depcruise`, `b2s` 37 ok with check 11 at 0 resizes, `f4b1` 14 ok, and headless Chrome UI check at `390×844 DPR 3`, `360×800 DPR 3`, and `360×800 DPR 1` including a wide prop).

## Out of scope

- Recipe-button name-truncation fix (parked; do not change).
- Palette tab (`SB-1b2`), Op-ID / Marks / Normals / Art Health / Macros (`SB-1c`).
- Any edits to `src/`, `docs/`, goldens, fixtures, data recipes, or the 7 permanent pins.

## Files

| File | Action | Base blob SHA (`cc7ef9c2`) | Trial blob SHA |
| --- | --- | --- | --- |
| `tools/maker/sketchbook-debug.ts` | new | — | `8a26435a388ad31c92236891c06a2b8267b6b348` |
| `tools/maker/sketchbook.ts` | edit | `af601fe16e8bbb032efd2b924d2b158be56b0f5b` | `13106baf1fca130420747f17d90d90b08add65f5` |
| `tools/maker/home.ts` | edit | `76b409bf2f9e5831a24850ea220e600404f6d18a` | `e8c00132cf2e05b4f9d8fd506682c698d0cfb604` |
| `tools/maker/app.css` | edit | `447776666e1e5199eafb5966c63d75d9d8211ba5` | `6a8b854849503ebc4c5249b2c7af53f27049814b` |
| `tests/tools/sb-1a-sketchbook.test.ts` | edit | `aa56394bf2f92d89b0679f12086f5f08433d3315` | `4ca5bb036ea570f557f19685e29b661587efd7c0` |
| `tests/tools/sb-1b-roll-ref.test.ts` | edit | `6d805f41459bd3bc5fa52efdea75573c6afe9580` | `42cdea161b9a2c1f802c4347ce01124e2664f354` |
| `tests/tools/sb-1r-ref-row.test.ts` | edit | `330b316f596a83bce79787f9ab0f0a6915702388` | `8801acbfa0adf0692dc1d90914de6aaaa4a17814` |
| `tests/tools/sb-1b1-debug-tab.test.ts` | new | — | `bd1dbfce343601c144813e2e6a9c8eceeddde1e1` |
| `tests/FLOOR` | edit (`1783` -> `1787`) | `7e8e81804fe3a3208ff827658ca5c1707c66d5ef` | `2b8bb9e2cd8de8f58bf4a43e0f531b4330649868` |

## Architectural & style rules

- Reuse `panelSilhouette`, `panelValueCheck`, `panelStageZoom`, `panelOnionFoot`, `DEBUG_PANEL_DEFAULTS` via `src/art/index.ts`; never touch `src/`.
- Styling uses existing `--toy-*` / `tokens.css` tokens (F1).
- No `kind ===` checks (P2).
- One statement per line (Rule 8), named defaults in `SB_DEBUG_DEFAULTS` and tests (Law 12), bounded memory (Law 13), persistent play-stage DOM untouched (M1-1a2), Play pill `aria-label="Test"` untouched, no trailing blank line at EOF.
- No requestAnimationFrame, timers or intervals for scroll handling; one scroll listener per mounted preview stage, released when the stage is replaced or the Sketchbook closes.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Reference UI measurements (trial build)

Verified in headless Chrome on the built Maker (`tools/maker/build.ts`) with 0 console/page errors, 0 controls under 44×44 px, 0 outside viewport, 0 overlaps, `pageScroll: false`, `sheetOverflow: false`:

| Viewport | Tabs (W×H) | Debug controls (min W×H) | Starter `23×30` (`Silhouette` / `Grey` / `Onion` / `1× / 4×`) | Wide `80×32` (`stageW`, `Silhouette`, stacked `1× / 4×`) |
| --- | --- | --- | --- | --- |
| `390×844 DPR 3` | `175×44` / `175×44` | 7 (`48×44`) | `92×120` / `92×120` / `92×120` / `116×120` (meta `23×30`) | `stageW 338`, `4×` (`320×128`), stacked `320×161` (meta `80×32`) |
| `360×800 DPR 3` | `160×44` / `160×44` | 7 (`48×44`) | `92×120` / `92×120` / `92×120` / `116×120` (meta `23×30`) | `stageW 308`, `3×` (`240×96`), stacked `320×161` (meta `80×32`) |
| `360×800 DPR 1` | `160×44` / `160×44` | 7 (`48×44`) | `92×120` / `92×120` / `92×120` / `116×120` (meta `23×30`) | `stageW 308`, `3×` (`240×96`), stacked `320×161` (meta `80×32`) |

Live Chrome scroll checks (values are `[scrollLeft, scrollTop]`):

| Viewport | QA repro: 80×32 `1× / 4×`, set `scrollLeft` 12 → Onion → Silhouette → `1× / 4×` | Vertical: 40×140 Silhouette, set `scrollTop` 61 → Grey → Silhouette | Clamp, recipe switch and reopen |
| --- | --- | --- | --- |
| `390×844 DPR 3` | `[0,0] → [0,0] → [0,0] → [0,0]` (320 px panel fits the 338 px stage, so 12 clamps to 0) | `[0,17] → [0,17] → [0,17]` (560 px canvas in a 543 px stage clamps 61 to 17) | Clamp and reopen start at `[0,0]` |
| `360×800 DPR 3` | `[12,0] → [0,0] → [0,0] → [12,0]` | `[0,61] → [0,61] → [0,61]` | Onion shows `[0,0]`; after switching recipes through Sketch and back, `1× / 4×` shows `[12,0]`. User scrolls to `[0,0]`, and it stays `[0,0]` after panel switches. Reopen: `[0,0]` |
| `360×800 DPR 1` | `[12,0] → [0,0] → [0,0] → [12,0]` | `[0,61] → [0,61] → [0,61]` | Same as `360×800 DPR 3` |

Idle at all 3 viewports: 0 `requestAnimationFrame`, 0 `setTimeout`, 0 `setInterval` while Debug is open, before and after 30 panel switches. JS heap stayed between 6.85 and 6.92 MiB after warmup and two further sets of 30 switches; 56 event listeners and 1143 DOM nodes throughout. OPFS contents were unchanged by the scroll checks.

Keyboard verified live in Chrome: `ArrowLeft` selects `Sketch` (`#sb-tab-sketch`), `End` selects `Debug` (`#sb-tab-debug`), first `Escape` closes picker sheet only, second `Escape` closes Sketchbook.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1787 pass / 0 fail`, `FLOOR 1787`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts` (30 pass / 0 fail)
5. Sequential smokes: `b2s` (37 ok `SMOKE PASS`, check 11 at 0 resizes) and `f4b1` (14 ok `SMOKE PASS`).
6. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b1.md)"` (<= 400 cap, target <= 350).
7. Live headless Chrome check (including the scroll checks above) at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1` on Debug (all 4 panels + wide prop) with screenshots.
8. Commit `handback/step-sb-1b1/r2/HANDBACK.md`, `changed-files.txt`, and `stat.txt` on `step/sb-1b1-r2-chatA`.

## Reference diff

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 7e8e818..2b8bb9e 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1783
+1787
diff --git a/tests/tools/sb-1a-sketchbook.test.ts b/tests/tools/sb-1a-sketchbook.test.ts
index aa56394..4ca5bb0 100644
--- a/tests/tools/sb-1a-sketchbook.test.ts
+++ b/tests/tools/sb-1a-sketchbook.test.ts
@@ -36,7 +36,7 @@ test("SB-1a-R3/R6: default 4x zoom, read-only name + vN, Offline chip, no tab ba
   assert.match(html, /class="sb-chip"[^>]*>.*Offline/);
   assert.match(html, /<span class="sb-name">Moss Crate<\/span><span class="sb-ver">v1<\/span>/);
   assert.match(html, /<button[^>]*data-act="sb:pick:open"[^>]*aria-haspopup="dialog"/);
-  assert.doesNotMatch(html, /role="tablist"/);
+  assert.match(html, /role="tablist"/);
   assert.match(html, /data-act="sb:zoom:4" aria-pressed="true"/);
   assert.match(html, /data-act="sb:bake">Bake<\/button>/);
   sketchReset();
diff --git a/tests/tools/sb-1b-roll-ref.test.ts b/tests/tools/sb-1b-roll-ref.test.ts
index 6d805f4..42cdea1 100644
--- a/tests/tools/sb-1b-roll-ref.test.ts
+++ b/tests/tools/sb-1b-roll-ref.test.ts
@@ -23,7 +23,7 @@ test("SB-1b: Sketch tab renders Bake + Roll 4 Variants thumb bar and no tab bar"
   sketchReset();
   openSketchbook(demoFiles(), D_ST, null);
   const html = sketchSheet();
-  assert.doesNotMatch(html, /role="tablist"/);
+  assert.match(html, /role="tablist"/);
   assert.match(html, /data-act="sb:bake">Bake<\/button>/);
   assert.match(html, /data-act="sb:roll">Roll 4 Variants<\/button>/);
   assert.doesNotMatch(html, /class="sb-roll-strip"/);
diff --git a/tests/tools/sb-1b1-debug-tab.test.ts b/tests/tools/sb-1b1-debug-tab.test.ts
new file mode 100644
index 0000000..bd1dbfc
--- /dev/null
+++ b/tests/tools/sb-1b1-debug-tab.test.ts
@@ -0,0 +1,146 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { bakeRecipe, panelOnionFoot, panelSilhouette, panelStageZoom, panelValueCheck, type BakedRecipe } from "../../src/art/index.ts";
+import { debugDisplayScale, resolveDebugPanel, SB_DEBUG_DEFAULTS, type FocusEl } from "../../tools/maker/sketchbook-debug.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchKey, sketchReset, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
+const ROOT = join(process.cwd(), "data/templates/demo.tileproj"), D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json", EMPTY_OBJ = "{}";
+const ZERO = 0, ONE = 1, STRIDE = 4, STAGE_360 = 308, WIDE_W = 80, WIDER_W = 110, OAK_W = 50, OAK_H = 69, STACK_W = 64, STACK_H = 32, QA_LEFT = 12, TALL_W = 40, TALL_H = 140, STAGE_H = 499, QA_TOP = 61;
+const readText = (rel: string): string => readFileSync(join(ROOT, rel), "utf8");
+const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@2.json": readText("recipes/stone-lantern@2.json") });
+const fakeBaked = (w: number, h: number): BakedRecipe => ({ w, h, foot: [Math.floor(w / 2), h - ONE] as readonly [number, number], rgba: new Uint8Array(w * h * STRIDE).fill(200), k: "art-recipe", shadow: null, warnings: [] } as unknown as BakedRecipe);
+const fakeCtx = (): { ctx: Canvas2DLike; last: () => { w: number; h: number; data: Uint8ClampedArray } | null } => {
+  let held: { w: number; h: number; data: Uint8ClampedArray } | null = null;
+  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: (img) => void (held = { w: ZERO, h: ZERO, data: img.data }) }, last: () => held };
+};
+test("SB-1b1: Sketch · Debug tab bar, default Silhouette, persistence across tabs/recipes, reset on reopen, and empty state has no tabs", () => {
+  sketchReset();
+  const files = demoFiles(), snap = JSON.stringify(files);
+  openSketchbook(files, D_ST, null);
+  assert.match(sketchSheet(), /role="tablist"[^>]*>.*Sketch.*Debug/);
+  assert.equal(sketchState().debugPanel, SB_DEBUG_DEFAULTS.defaultPanel);
+  sketchAct("sb:roll");
+  sketchAct("sb:roll:pick:1");
+  const pickedSeed = sketchState().seed, pickedParams = sketchState().params;
+  sketchAct("sb:tab:debug");
+  const dbgHtml = sketchSheet();
+  assert.match(dbgHtml, /data-act="sb:debug:silhouette" aria-pressed="true"/);
+  assert.match(dbgHtml, /class="sb-meta">Silhouette · 19×27<\/span>/);
+  assert.doesNotMatch(dbgHtml, /class="sb-bar"/);
+  sketchAct("sb:debug:onionFoot");
+  sketchAct("sb:tab:sketch");
+  assert.equal(sketchState().seed, pickedSeed);
+  assert.deepEqual(sketchState().params, pickedParams);
+  sketchAct("sb:pick:ref:stone-lantern@2");
+  sketchAct("sb:tab:debug");
+  assert.equal(sketchState().debugPanel, "onionFoot");
+  assert.match(sketchSheet(), /class="sb-meta">Onion · 23×30<\/span>/);
+  sketchAct("sb:close");
+  openSketchbook(files, D_ST, null);
+  assert.deepEqual([sketchState().tab, sketchState().debugPanel, JSON.stringify(files)], ["sketch", "silhouette", snap]);
+  openSketchbook({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP) }, D_ST, null);
+  assert.doesNotMatch(sketchSheet(), /role="tablist"/);
+  sketchReset();
+});
+test("SB-1b1: integer scale fallback at 360 (oak 4x, wide 3x/2x), 1x / 4x stacking, true WxH header, and pixel-exact panels", () => {
+  assert.deepEqual([debugDisplayScale(OAK_W, STAGE_360), debugDisplayScale(WIDE_W, STAGE_360), debugDisplayScale(WIDER_W, STAGE_360)], [4, 3, 2]);
+  const oak = fakeBaked(OAK_W, OAK_H), wide = fakeBaked(WIDE_W, STACK_H), stack = fakeBaked(STACK_W, STACK_H);
+  assert.deepEqual([resolveDebugPanel(oak, "silhouette", STAGE_360).scale, resolveDebugPanel(wide, "valueCheck", STAGE_360).scale], [4, 3]);
+  const sideBySide = resolveDebugPanel(oak, "stageZoom", STAGE_360), stacked = resolveDebugPanel(stack, "stageZoom", STAGE_360);
+  assert.deepEqual([sideBySide.stacked, sideBySide.scale, stacked.stacked, stacked.scale, stacked.panel.w, stacked.panel.h], [false, ONE, true, ONE, STACK_W * 4, STACK_H + ONE + STACK_H * 4]);
+  const files = demoFiles(), wideDoc = JSON.parse(files["recipes/stone-lantern@2.json"] ?? EMPTY_OBJ) as Record<string, unknown>;
+  const wideRec = { ...wideDoc, id: "wide-wall", version: 1, name: "Wide Wall", size: { w: WIDE_W, h: STACK_H } };
+  files["recipes/wide-wall@1.json"] = JSON.stringify(wideRec);
+  sketchReset();
+  openSketchbook(files, D_ST, null);
+  sketchAct("sb:pick:ref:wide-wall@1");
+  sketchAct("sb:tab:debug");
+  const html = sketchSheet(), baked = bakeRecipe(wideRec, undefined, undefined, STACK_H);
+  assert.ok(baked.ok);
+  assert.match(html, /class="sb-meta">Silhouette · 80×32<\/span>/);
+  assert.match(html, /width="240" height="96"/);
+  const { ctx, last } = fakeCtx();
+  mountSketchCanvas({ querySelector: (sel: string) => (sel === 'canvas[data-sb-debug-canvas="1"]' ? { width: ZERO, height: ZERO, style: {}, getContext: () => ctx } : sel === '[data-sb-stage="1"]' ? { clientWidth: STAGE_360 } : null) });
+  assert.equal(last()?.data.length, 240 * 96 * STRIDE);
+  assert.deepEqual([panelSilhouette(baked.baked).w, panelValueCheck(baked.baked).w, panelStageZoom(baked.baked).w, panelOnionFoot(baked.baked, baked.baked.foot).w], [WIDE_W, WIDE_W, WIDE_W * 5 + ONE, WIDE_W]);
+  sketchReset();
+});
+test("SB-1b1: focus trap in picker/sketchbook, Escape order, and tablist arrow/Home/End keys", () => {
+  sketchReset();
+  openSketchbook(demoFiles(), D_ST, null);
+  let focused = "", prevented = ZERO;
+  const mk = (id: string, role = ""): FocusEl => ({ focus: () => void (focused = id), getAttribute: (k) => (k === "role" ? role : null) });
+  const a = mk("a"), b = mk("b"), p1 = mk("p1"), p2 = mk("p2"), tabEl = mk("t", "tab");
+  const host = (active: FocusEl) => ({ querySelector: (sel: string) => ({ querySelectorAll: () => (sel === ".sb-pick-sheet" ? [p1, p2] : [a, b]) }), ownerDocument: { activeElement: active } });
+  sketchKey({ key: "Tab", preventDefault: () => void (prevented += ONE) }, host(b));
+  assert.deepEqual([focused, prevented], ["a", ONE]);
+  sketchKey({ key: "Tab", shiftKey: true, preventDefault: () => void (prevented += ONE) }, host(a));
+  assert.deepEqual([focused, prevented], ["b", 2]);
+  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host(tabEl)), "sb:tabk:debug");
+  sketchAct("sb:tabk:debug");
+  assert.equal(sketchKey({ key: "Home", target: tabEl }, host(tabEl)), "sb:tabk:sketch");
+  assert.equal(sketchKey({ key: "End", target: tabEl }, host(tabEl)), "sb:tabk:debug");
+  assert.equal(sketchKey({ key: "Escape" }, host(a)), "sb:close");
+  sketchAct("sb:pick:open");
+  sketchKey({ key: "Tab", preventDefault: () => void (prevented += ONE) }, host(p2));
+  assert.equal(focused, "p1");
+  assert.equal(sketchKey({ key: "Escape" }, host(p1)), "sb:pick:close");
+  sketchAct("sb:pick:close");
+  sketchReset();
+});
+const paintMount = (): unknown => {
+  mountSketchCanvas({ querySelector: (sel: string) => (sel === '[data-sb-stage="1"]' ? { scrollLeft: ZERO, scrollTop: ZERO, clientWidth: STAGE_360 } : null) });
+  return sketchState().stageScroll;
+};
+test("SB-1b1: scroll intent survives QA's 1× / 4× → Onion → Silhouette → 1× / 4× repro, vertical scrolling, and repaint clamps", () => {
+  const view = (w: number, h: number) => {
+    const files = demoFiles(), doc = JSON.parse(files["recipes/stone-lantern@2.json"] ?? EMPTY_OBJ) as Record<string, unknown>;
+    files["recipes/scroll-fixture@1.json"] = JSON.stringify({ ...doc, id: "scroll-fixture", version: ONE, size: { w, h } });
+    sketchReset();
+    openSketchbook(files, D_ST, null);
+    sketchAct("sb:pick:ref:scroll-fixture@1");
+    sketchAct("sb:tab:debug");
+  };
+  const paint = (panel: string, user?: readonly [number, number]) => {
+    sketchAct("sb:debug:" + panel);
+    const baked = sketchState().baked;
+    assert.ok(baked !== null && baked.ok);
+    const res = resolveDebugPanel(baked.baked, sketchState().debugPanel, STAGE_360), pos = [ZERO, ZERO];
+    let fire = (): void => undefined;
+    const stage = { clientWidth: STAGE_360, isConnected: true, addEventListener: (_type: "scroll", fn: () => void): void => void (fire = fn) };
+    ["scrollLeft", "scrollTop"].forEach((key, i) => Object.defineProperty(stage, key, { get: () => pos[i], set: (v: number) => void (pos[i] = Math.min(Math.max(ZERO, i === ZERO ? res.panel.w * res.scale - STAGE_360 : res.panel.h * res.scale - STAGE_H), Math.max(ZERO, v))) }));
+    mountSketchCanvas({ querySelector: (sel: string) => (sel === '[data-sb-stage="1"]' ? stage : null) });
+    fire();
+    if (user !== undefined) {
+      Object.assign(stage, { scrollLeft: user[ZERO], scrollTop: user[ONE] });
+      fire();
+    }
+    return { pos, stage, fire: (): void => fire() };
+  };
+  view(WIDE_W, STACK_H);
+  assert.deepEqual(sketchState().stageScroll, SB_DEBUG_DEFAULTS.defaultScroll);
+  paint("stageZoom", [QA_LEFT, ZERO]);
+  assert.deepEqual([paint("onionFoot").pos[ZERO], paint("silhouette").pos[ZERO], paint("stageZoom").pos[ZERO]], [ZERO, ZERO, QA_LEFT]);
+  view(TALL_W, TALL_H);
+  paint("silhouette", [ZERO, QA_TOP]);
+  assert.deepEqual([paint("valueCheck").pos[ONE], paint("silhouette").pos[ONE]], [QA_TOP, QA_TOP]);
+  view(WIDE_W, TALL_H);
+  paint("stageZoom", [QA_LEFT, QA_TOP]);
+  const clamped = paint("onionFoot");
+  assert.equal(clamped.pos[ZERO], ZERO);
+  const intended = { left: QA_LEFT, top: QA_TOP };
+  assert.deepEqual(sketchState().stageScroll, intended);
+  clamped.stage.isConnected = false;
+  const small = paint("stageZoom");
+  Object.assign(clamped.stage, { scrollTop: ZERO });
+  clamped.fire();
+  assert.deepEqual([sketchState().stageScroll, small.pos], [intended, [QA_LEFT, QA_TOP]]);
+  sketchAct("sb:tab:sketch");
+  sketchAct("sb:pick:ref:moss-crate@1");
+  assert.deepEqual(paintMount(), intended);
+  sketchAct("sb:close");
+  openSketchbook(demoFiles(), D_ST, null);
+  assert.deepEqual(sketchState().stageScroll, SB_DEBUG_DEFAULTS.defaultScroll);
+  sketchReset();
+});
diff --git a/tests/tools/sb-1r-ref-row.test.ts b/tests/tools/sb-1r-ref-row.test.ts
index 330b316..8801acb 100644
--- a/tests/tools/sb-1r-ref-row.test.ts
+++ b/tests/tools/sb-1r-ref-row.test.ts
@@ -51,7 +51,7 @@ test("SB-1r: Sketch tab renders Reference row with Change label, blank empty sub
   sketchReset();
   openSketchbook(demoFiles(), D_ST, null);
   const html = sketchSheet();
-  assert.doesNotMatch(html, /role="tablist"/);
+  assert.match(html, /role="tablist"/);
   assert.match(html, /class="sb-ref-row" aria-label="Reference picture"/);
   assert.match(html, /class="sb-ref-name">No reference<\/span><span class="sb-ref-sub"><\/span>/);
   assert.match(html, /accept="image\/png,image\/jpeg,image\/webp" aria-label="Change"/);
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 4477766..6a8b854 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -375,3 +375,10 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-ref-btn { flex: none; min-width: 72px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; border: 2px solid var(--toy-line); background: linear-gradient(180deg, var(--toy-paint-a), var(--toy-paint-b)); color: var(--toy-paint-ink); border-radius: 12px; font-weight: 700; font-size: 0.84rem; cursor: pointer; box-sizing: border-box; }
 .sb-ref-btn[data-busy="1"] { opacity: 0.6; pointer-events: none; }
 .sb-ref-btn input[type="file"] { display: none; }
+/* SB-1b1: Sketch · Debug tab bar and Debug creator-panel chips. */
+.sb-tabs { flex: none; display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px; padding: 4px; border-radius: 16px; background: var(--toy-bottom); border: 2px solid var(--toy-rim); box-sizing: border-box; }
+.sb-tab { min-height: 44px; min-width: 44px; border-radius: 12px; border: 2px solid transparent; background: transparent; color: var(--toy-line); font-weight: 800; font-size: 0.9rem; cursor: pointer; white-space: nowrap; }
+.sb-tab[aria-selected="true"] { background: var(--toy-on); border-color: var(--toy-gold); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 2px 0 var(--toy-lip); }
+.sb-panel { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
+.sb-debug-chips { flex: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; padding-bottom: calc(10px + env(safe-area-inset-bottom)); }
+.sb-debug-chips .pick { min-height: 44px; min-width: 44px; padding: 0 4px; font-size: 0.82rem; font-weight: 700; white-space: nowrap; }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 76b409b..e8c0013 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -19,7 +19,7 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
-import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
 import { decodeImageFile, decodeRefInWorker, hasRefWorker, SB_REF_DEFAULTS } from "./sketchbook-ref.ts";
 import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
@@ -816,9 +816,12 @@ function sbGrabPointer(ev: PointerEvent): void {
   }
 }
 document.addEventListener("keydown", (ev) => {
-  if (ev.key !== "Escape" || !sketchPickerOpen()) return;
-  ev.preventDefault();
-  go("sb:pick:close");
+  if (!sketchOpen()) return;
+  const act = sketchKey(ev, app());
+  if (act !== null) {
+    ev.preventDefault();
+    void go(act);
+  }
 });
 document.addEventListener("change", (ev) => {
   const node = ev.target;
diff --git a/tools/maker/sketchbook-debug.ts b/tools/maker/sketchbook-debug.ts
new file mode 100644
index 0000000..8a26435
--- /dev/null
+++ b/tools/maker/sketchbook-debug.ts
@@ -0,0 +1,144 @@
+import { DEBUG_PANEL_DEFAULTS, panelOnionFoot, panelSilhouette, panelStageZoom, panelValueCheck, type BakedRecipe, type BakeResult, type DebugPanel } from "../../src/art/index.ts";
+import { esc } from "./html.ts";
+import type { Canvas2DLike, PickerHost, SketchRecipeItem } from "./sketchbook-picker.ts";
+export type SketchTab = "sketch" | "debug";
+export type DebugPanelKey = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot";
+export const SB_DEBUG_DEFAULTS = {
+  defaultTab: "sketch" as SketchTab,
+  defaultPanel: "silhouette" as DebugPanelKey,
+  defaultScale: 4,
+  fallbackScales: [4, 3, 2, 1] as readonly number[],
+  minStageW: 308,
+  zero: 0,
+  one: 1,
+  rgbaStep: 4,
+  defaultScroll: Object.freeze({ left: 0, top: 0 }),
+} as const;
+const D = SB_DEBUG_DEFAULTS, FOCUS_SEL = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
+export const SB_TABS: readonly { readonly key: SketchTab; readonly label: string }[] = [{ key: "sketch", label: "Sketch" }, { key: "debug", label: "Debug" }];
+export const SB_DEBUG_PANELS: readonly { readonly key: DebugPanelKey; readonly label: string }[] = [
+  { key: "silhouette", label: "Silhouette" },
+  { key: "valueCheck", label: "Grey" },
+  { key: "stageZoom", label: "1× / 4×" },
+  { key: "onionFoot", label: "Onion" },
+];
+const PANEL_BUILD: Readonly<Record<DebugPanelKey, (b: BakedRecipe) => DebugPanel>> = {
+  silhouette: (b) => panelSilhouette(b),
+  valueCheck: (b) => panelValueCheck(b),
+  stageZoom: (b) => panelStageZoom(b),
+  onionFoot: (b) => panelOnionFoot(b, b.foot),
+};
+const DEFAULT_LABEL = "Silhouette";
+export const debugPanelLabel = (key: DebugPanelKey): string => SB_DEBUG_PANELS.find((p) => p.key === key)?.label ?? DEFAULT_LABEL;
+export function debugDisplayScale(spriteW: number, maxW: number = D.minStageW): number {
+  const limit = maxW > D.zero ? maxW : D.minStageW;
+  for (const s of D.fallbackScales) {
+    if (spriteW * s <= limit) return s;
+  }
+  return D.one;
+}
+export function stackStageZoom(panel: DebugPanel, w: number, h: number): DebugPanel {
+  const gap = DEBUG_PANEL_DEFAULTS.panelGap, bigW = w * DEBUG_PANEL_DEFAULTS.zoom, bigH = h * DEBUG_PANEL_DEFAULTS.zoom;
+  const outW = Math.max(w, bigW), outH = h + gap + bigH, rgba = new Uint8Array(outW * outH * D.rgbaStep);
+  const bg = panel.rgba.subarray((w * D.rgbaStep), (w + D.one) * D.rgbaStep);
+  for (let i = D.zero; i < rgba.length; i += D.rgbaStep) rgba.set(bg, i);
+  for (let y = D.zero; y < h; y++) {
+    const src = y * panel.w * D.rgbaStep, dst = y * outW * D.rgbaStep;
+    rgba.set(panel.rgba.subarray(src, src + w * D.rgbaStep), dst);
+  }
+  const ox = w + gap;
+  for (let y = D.zero; y < bigH; y++) {
+    const src = (y * panel.w + ox) * D.rgbaStep, dst = (y + h + gap) * outW * D.rgbaStep;
+    rgba.set(panel.rgba.subarray(src, src + bigW * D.rgbaStep), dst);
+  }
+  return { id: "stageZoom", w: outW, h: outH, rgba };
+}
+export function resolveDebugPanel(baked: BakedRecipe, key: DebugPanelKey, maxW: number = D.minStageW): { readonly panel: DebugPanel; readonly scale: number; readonly stacked: boolean } {
+  const limit = maxW > D.zero ? maxW : D.minStageW, raw = PANEL_BUILD[key](baked);
+  if (key === "stageZoom") {
+    return raw.w > limit ? { panel: stackStageZoom(raw, baked.w, baked.h), scale: D.one, stacked: true } : { panel: raw, scale: D.one, stacked: false };
+  }
+  return { panel: raw, scale: debugDisplayScale(baked.w, limit), stacked: false };
+}
+export function drawDebugPanel(ctx: Canvas2DLike, panel: DebugPanel, scale: number): void {
+  const cw = panel.w * scale, ch = panel.h * scale;
+  if (cw <= D.zero || ch <= D.zero) return;
+  const img = ctx.createImageData(cw, ch), dst = img.data;
+  for (let sy = D.zero; sy < panel.h; sy++) {
+    for (let sx = D.zero; sx < panel.w; sx++) {
+      const si = (sy * panel.w + sx) * D.rgbaStep;
+      const r = panel.rgba[si] ?? D.zero, g = panel.rgba[si + D.one] ?? D.zero, b = panel.rgba[si + 2] ?? D.zero, a = panel.rgba[si + 3] ?? D.zero;
+      for (let dy = D.zero; dy < scale; dy++) {
+        for (let dx = D.zero; dx < scale; dx++) {
+          const di = ((sy * scale + dy) * cw + sx * scale + dx) * D.rgbaStep;
+          dst[di] = r;
+          dst[di + D.one] = g;
+          dst[di + 2] = b;
+          dst[di + 3] = a;
+        }
+      }
+    }
+  }
+  ctx.putImageData(img, D.zero, D.zero);
+}
+export function tabBarHtml(active: SketchTab): string {
+  const btns = SB_TABS.map((t) => {
+    const on = t.key === active;
+    return '<button type="button" class="sb-tab" role="tab" id="sb-tab-' + t.key + '" aria-selected="' + (on ? "true" : "false") + '" aria-controls="sb-panel-' + t.key + '" tabindex="' + (on ? "0" : "-1") + '" data-act="sb:tab:' + t.key + '">' + esc(t.label) + "</button>";
+  }).join("");
+  return '<div class="sb-tabs" role="tablist" aria-label="Sketchbook tabs">' + btns + "</div>";
+}
+export function debugTabHtml(item: SketchRecipeItem, baked: BakeResult | null, active: DebugPanelKey, maxW: number = D.minStageW): string {
+  const size = baked !== null && baked.ok ? String(baked.baked.w) + "×" + String(baked.baked.h) : String(item.w) + "×" + String(item.h);
+  const meta = debugPanelLabel(active) + " · " + size;
+  let stageHtml = '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.ok ? "" : baked.reason) + "</p>";
+  if (baked !== null && baked.ok) {
+    const res = resolveDebugPanel(baked.baked, active, maxW), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
+    stageHtml = '<canvas class="sb-canvas" data-sb-debug-canvas="1" width="' + String(cw) + '" height="' + String(ch) + '" style="width:' + String(cw) + "px;height:" + String(ch) + 'px" aria-label="' + esc(item.name + " " + debugPanelLabel(active)) + '"></canvas>';
+  }
+  const chips = SB_DEBUG_PANELS.map((p) => '<button type="button" class="pick" data-act="sb:debug:' + p.key + '" aria-pressed="' + (p.key === active ? "true" : "false") + '">' + esc(p.label) + "</button>").join("");
+  return '<section class="sb-card"><div class="sb-head"><span class="sb-name">' + esc(item.name) + '</span><span class="sb-ver">v' + String(item.version) + '</span><span class="sb-meta">' + esc(meta) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div></section><div class="sb-debug-chips" role="group" aria-label="Debug panels">' + chips + "</div>";
+}
+type DebugCanvasEl = { width?: number; height?: number; style?: { width?: string; height?: string }; getContext?: (k: "2d") => Canvas2DLike | null };
+export function mountDebugCanvas(root: PickerHost, baked: BakeResult | null, active: DebugPanelKey): void {
+  if (baked === null || !baked.ok) return;
+  const el = root.querySelector('canvas[data-sb-debug-canvas="1"]') as DebugCanvasEl | null;
+  if (el === null || typeof el.getContext !== "function") return;
+  const stage = root.querySelector('[data-sb-stage="1"]') as { clientWidth?: number } | null;
+  const maxW = stage !== null && typeof stage.clientWidth === "number" && stage.clientWidth > D.zero ? stage.clientWidth : D.minStageW;
+  const res = resolveDebugPanel(baked.baked, active, maxW), cw = res.panel.w * res.scale, ch = res.panel.h * res.scale;
+  el.width = cw;
+  el.height = ch;
+  if (el.style !== undefined) {
+    el.style.width = String(cw) + "px";
+    el.style.height = String(ch) + "px";
+  }
+  const ctx = el.getContext("2d");
+  if (ctx !== null) {
+    drawDebugPanel(ctx, res.panel, res.scale);
+  }
+}
+export type FocusEl = { focus?: () => void; getAttribute?: (k: string) => string | null; closest?: (sel: string) => unknown };
+export type KeyEventLike = { readonly key: string; readonly shiftKey?: boolean; readonly target?: unknown; preventDefault?: () => void };
+export type KeyHost = PickerHost & { querySelectorAll?: (sel: string) => Iterable<FocusEl>; ownerDocument?: { activeElement?: unknown } };
+export function handleSketchKey(ev: KeyEventLike, root: KeyHost, pickerOpen: boolean, activeTab: SketchTab): string | null {
+  if (ev.key === "Escape") return pickerOpen ? "sb:pick:close" : "sb:close";
+  if (ev.key === "Tab") {
+    const scope = root.querySelector(pickerOpen ? ".sb-pick-sheet" : '[data-studio="sketchbook"]') as { querySelectorAll?: (s: string) => Iterable<FocusEl> } | null;
+    const list = scope !== null && typeof scope.querySelectorAll === "function" ? [...scope.querySelectorAll(FOCUS_SEL)] : [];
+    if (list.length === D.zero) return null;
+    const active = root.ownerDocument?.activeElement ?? (globalThis as { document?: { activeElement?: unknown } }).document?.activeElement;
+    const idx = list.indexOf(active as FocusEl), last = list.length - D.one;
+    const next = ev.shiftKey === true ? (idx <= D.zero ? last : idx - D.one) : (idx < D.zero || idx >= last ? D.zero : idx + D.one);
+    ev.preventDefault?.();
+    list[next]?.focus?.();
+    return null;
+  }
+  if (pickerOpen) return null;
+  const target = ev.target as FocusEl | null;
+  if (target?.getAttribute?.("role") !== "tab") return null;
+  if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") return activeTab === "sketch" ? "sb:tabk:debug" : "sb:tabk:sketch";
+  if (ev.key === "Home") return "sb:tabk:sketch";
+  if (ev.key === "End") return "sb:tabk:debug";
+  return null;
+}
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index af601fe..13106ba 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -8,9 +8,10 @@ import { studioShell } from "./studio.ts";
 import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRef, pickerSheetHtml, recipeButtonHtml, type Canvas2DLike, type PickerHost, type SketchOrigin, type SketchRecipeItem } from "./sketchbook-picker.ts";
 import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
 import { cancelRefDecode, decodeRefPixels, mountRef, refRowHtml, SB_REF_DEFAULTS, type SketchRef } from "./sketchbook-ref.ts";
+import { debugTabHtml, handleSketchKey, mountDebugCanvas, SB_DEBUG_DEFAULTS, tabBarHtml, type DebugPanelKey, type KeyEventLike, type KeyHost, type SketchTab } from "./sketchbook-debug.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
-export type { Canvas2DLike, SketchRecipeItem };
+export type { Canvas2DLike, DebugPanelKey, SketchRecipeItem, SketchTab };
 export const SB_ZOOM_LEVELS: readonly SketchZoom[] = [1, 2, 4];
 export const SB_DEFAULT_ZOOM: SketchZoom = 4;
 export const SB_GRID_STEP_1X = 8;
@@ -19,10 +20,10 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, roll: null, pickedSlot: null, rollNote: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, roll: null, pickedSlot: null, rollNote: null });
 let state: SketchState = blankState();
 let refSeq = ZERO;
 /** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
@@ -103,7 +104,7 @@ export function openSketchbook(files: DocText, stageId: string, sel: unknown): {
   const { seed, params } = paramsForRef(chosen.ref, origin);
   const toast = placed !== null && exact === undefined ? "This object's recipe can't be shown. Showing " + chosen.name + "." : null;
   const baked = bakeRecipe(chosen.doc, params, seed, tile);
-  state = { open: true, empty: null, items, origin, pickerOpen: false, returnFocus: false, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked, ref: null, refBusy: false, roll: null, pickedSlot: null, rollNote: null };
+  state = { ...blankState(), open: true, items, origin, item: chosen, seed, params, tile, toast, baked };
   return { toast };
 }
 export function sketchAct(act: string): { readonly closed: boolean } {
@@ -124,6 +125,15 @@ export function sketchAct(act: string): { readonly closed: boolean } {
     state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, roll: null, pickedSlot: null, rollNote: null, baked: bakeRecipe(next.doc, params, seed, state.tile) };
     return { closed: false };
   }
+  if (act === "sb:tab:sketch" || act === "sb:tab:debug" || act === "sb:tabk:sketch" || act === "sb:tabk:debug") {
+    const nextTab: SketchTab = act.endsWith("debug") ? "debug" : "sketch";
+    state = { ...state, tab: nextTab, focusTab: act.startsWith("sb:tabk:") };
+    return { closed: false };
+  }
+  if (act === "sb:debug:silhouette" || act === "sb:debug:valueCheck" || act === "sb:debug:stageZoom" || act === "sb:debug:onionFoot") {
+    state = { ...state, debugPanel: act.slice(9) as DebugPanelKey };
+    return { closed: false };
+  }
   if (act === "sb:zoom:1" || act === "sb:zoom:2" || act === "sb:zoom:4") {
     state = { ...state, zoom: Number(act.slice(8)) as SketchZoom };
     return { closed: false };
@@ -220,18 +230,48 @@ export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: S
   ctx.putImageData(img, ZERO, ZERO);
 }
 export type CanvasHost = PickerHost;
+export const sketchKey = (ev: KeyEventLike, root: KeyHost): string | null => (state.open ? handleSketchKey(ev, root, state.pickerOpen, state.tab) : null);
+type ScrollIntent = { readonly left: number; readonly top: number };
+type ScrollStage = { scrollLeft?: number; scrollTop?: number; isConnected?: boolean; addEventListener?: (type: "scroll", listener: () => void) => void };
+let scrollStage: ScrollStage | null = null, shownScroll: ScrollIntent = SB_DEBUG_DEFAULTS.defaultScroll;
+function mountStageScroll(root: CanvasHost): void {
+  const stage = root.querySelector('[data-sb-stage="1"]') as ScrollStage | null;
+  if (stage === null || typeof stage.scrollLeft !== "number" || typeof stage.scrollTop !== "number") {
+    scrollStage = null;
+    return;
+  }
+  stage.scrollLeft = state.stageScroll.left;
+  stage.scrollTop = state.stageScroll.top;
+  shownScroll = { left: stage.scrollLeft, top: stage.scrollTop };
+  if (stage === scrollStage) return;
+  scrollStage = stage;
+  stage.addEventListener?.("scroll", () => {
+    const { scrollLeft: left, scrollTop: top } = stage;
+    if (!state.open || stage !== scrollStage || stage.isConnected === false || typeof left !== "number" || typeof top !== "number") return;
+    if (left === shownScroll.left && top === shownScroll.top) return;
+    const intent = state.stageScroll;
+    state = { ...state, stageScroll: { left: left === shownScroll.left ? intent.left : left, top: top === shownScroll.top ? intent.top : top } };
+    shownScroll = { left, top };
+  });
+}
 export function mountSketchCanvas(root: CanvasHost): void {
   if (!state.open) {
+    scrollStage = null;
     disconnectThumbObserver();
     return;
   }
-  if (state.baked !== null && state.baked.ok) {
-    const el = root.querySelector('canvas[data-sb-canvas="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
-    const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
-    if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
+  if (state.tab === "debug") {
+    mountDebugCanvas(root, state.baked, state.debugPanel);
+  } else {
+    if (state.baked !== null && state.baked.ok) {
+      const el = root.querySelector('canvas[data-sb-canvas="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+      const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
+      if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
+    }
+    mountRef(root, state.ref);
+    mountRoll(root, state.roll);
   }
-  mountRef(root, state.ref);
-  mountRoll(root, state.roll);
+  mountStageScroll(root);
   if (state.pickerOpen) {
     mountPickerSheet(root, state.items, state.origin, state.tile);
     return;
@@ -242,6 +282,11 @@ export function mountSketchCanvas(root: CanvasHost): void {
     const btn = root.querySelector('button[data-act="sb:pick:open"]') as { focus?: () => void } | null;
     btn?.focus?.();
   }
+  if (state.focusTab) {
+    state = { ...state, focusTab: false };
+    const tab = root.querySelector('[role="tab"][aria-selected="true"]') as { focus?: () => void } | null;
+    tab?.focus?.();
+  }
 }
 export function sketchSheet(): string {
   if (!state.open) return "";
@@ -257,7 +302,9 @@ export function sketchSheet(): string {
     : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
-  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div></div>';
+  const sketchInner = '<section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div>';
+  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel) : sketchInner;
+  const body = '<div class="sb-wrap">' + tabBarHtml(state.tab) + '<div class="sb-panel" role="tabpanel" id="sb-panel-' + state.tab + '" aria-labelledby="sb-tab-' + state.tab + '">' + panelInner + "</div></div>";
   const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
   return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
 }
```
