# Step SB-1b2b — Bake Sketchbook Palette tab part B (Recipe summary card, Locked palette accordion, Copy Ramps for AI)

- **Step:** Phase 1c.4, Step SB-1b2b (r1, ChatA) — UI kit.
- **Branch:** `step/sb-1b2b-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `ff31ea7fceda8e9290ffab25ad653a34e5ff9046` (or the docs-only commit that added `docs/maker/steps/step-sb-1b2b.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b2b.md`).
- **Expected trial tree:** `aaeda838aa024a084e2710e69172b19e458ebbbc` (`tests/FLOOR` `1790` -> `1796`).
- **Step size:** 379 changed lines (`+326 -53`), above the <= 350 preferred target and within the <= 400 hard cap (including the 1-line parked recipe-button truncation fix).
- **EA ruling SB-1b2b-R3 (size):** Over the 350-line target because of the toast ownership model plus the M1/M2 tests from the QA rework; the 400-line hard cap stands.

## Goal

Finish the Bake Sketchbook Palette tab (part B per EA ruling SB-1b2-R1): read-only current recipe summary card (48×48 thumbnail, `"<name> · v<N>"`, and `"Selected ramp: highlights on Sketch"` subtitle while a ramp is selected), closed-by-default `Locked palette` accordion (`"38 ramps · • used here"` from `PALETTE.ramps`, display-only, inner scroll, used ramps marked), `Copy Ramps for AI` with 3-tier copy fallback (`navigator.clipboard.writeText` -> hidden textarea `execCommand("copy")` -> inline read-only selectable textarea preserving scroll position), live thumb bar in both empty and loaded states, and the 1-line recipe-button name-wrap fix (following UX's own note that it would go in the next Sketch-tab pass). Zero edits to `src/` or `play-stage`, zero writes to the project, never calls any AI service.

## Rulings

- **EA ruling SB-1b2-R1 (split):** SB-1b2b delivers the recipe summary card, the 38-ramp `Locked palette` accordion, and `Copy Ramps for AI`.
- **SB-1b2-UX2 (UX):** `Copy Ramps for AI` formats plain text (`"Reference: <name> (<w>×<h>, <N> ramps)"` + `"ramp_1: #hex … -> nearest <lockedName> (ΔE d) [stops]"`), tries `navigator.clipboard.writeText`, then hidden-textarea `execCommand("copy")`, then an inline read-only selectable textarea above the thumb bar (`"Select and copy the ramps below."`) keeping scroll position; no modal, no dead button, toast `"Copied N ramps for AI."` via the existing swipe-dismissible bottom toast (with no Undo button because the Copy toast has no undo action), offline only.
- **SB-1b2-UX4 follow-on (UX):** With no reference, `Copy Ramps for AI` stays live and copies the locked palette only (`"Locked palette (38 ramps)"` + `"<name>: #hex …"`, used ramps marked `• used`). Empty thumb bar shows `Go to Sketch` + `Copy Ramps for AI`; loaded thumb bar shows `Clear Reference` + `Copy Ramps for AI`; both >= 44 px and fit at 360.
- **Recipe-button truncation note (UX):** Following UX's own note that the Pagoda/Kasuga name truncation would go in the next Sketch-tab pass, `.sb-rec-btn .sb-name` wraps cleanly inside the >= 48 px button (1 CSS line, 0 px clip at 390 and 360, total step size 379 <= 400).
- **EA ruling SB-1b2b-R2 (toast model):** A toast owns its actions. Each toast carries its text, an optional undo action and an optional release action. The Undo button shows exactly when that toast has an undo action, never based on global state. Every way a toast ends runs its release action exactly once: expiry, replacement by another toast, dismissal, or closing the Sketchbook. Undo also ends the toast, with the undo action running first. Project delete (`Deleted · Undo`), `Reference cleared · Undo` and the room, unit, rule, level and effect undo toasts use this model; the Copy toast has no undo action. The existing routing reads `state.undo`, which is only a getter derived from the current toast and stores nothing. Keep this change inside the existing toast code; bounded memory (Law 13), with nothing kept after release. After Enter or Space toggles the accordion, focus stays on its toggle button.

## Done means

1. Palette tab renders the read-only current recipe card with 48×48 baked thumbnail and `"<name> · v<N>"`; while a ramp is selected, its subtitle reads `"Selected ramp: highlights on Sketch"`.
2. `Locked palette` accordion is closed by default (`aria-expanded="false"`), reads `"38 ramps · • used here"`, lists all 38 `PALETTE.ramps` entries as display-only rows when opened, marks ramps used by the current recipe with `•`, scrolls inside itself (`overflow-y: auto`) without page scroll, and resets closed on reopen.
3. `Copy Ramps for AI` formats the exact reference text with a reference loaded, and the 38-ramp locked palette text (marking used ramps) with no reference loaded.
4. All 3 copy paths work: `navigator.clipboard.writeText` -> hidden-textarea `execCommand("copy")` -> inline read-only selectable textarea (`"Select and copy the ramps below."`) above the thumb bar with scroll position preserved. Success shows `"Copied N ramps for AI."` in the existing bottom toast with no dead Undo button.
5. Empty thumb bar shows `Go to Sketch` + `Copy Ramps for AI`; loaded thumb bar shows `Clear Reference` + `Copy Ramps for AI`; all buttons >= 44 px, 0 disabled, 0 page scroll, 0 sheet overflow at `390×844` and `360×800`.
6. Sketch tab's recipe button shows `Stone Lantern (Pagoda)` with 0 px clip at `390×844` and `360×800`.
7. All SB-1b2a state (`Guide on Sketch`, ramp highlight, `Clear Reference` + Undo, SB-1b1-R1 scroll intent, SB-1r Worker decode) stays intact; zero project writes, zero `src/` or `play-stage` edits, zero permanent-pin edits, 0 idle rAF/timers.
8. Deleting a Demo project from My games shows `Deleted · Undo` with 1 Undo button, and Undo restores the project. Clearing a reference and then tapping Copy releases the cleared reference exactly once; expiry also releases it exactly once. Undo restores the reference before release. Enter and Space on the accordion keep focus on its toggle button.
9. All gates pass (`FLOOR 1796`, `npm run green`, `depcruise src tools`, `b2s` 37 ok with check 11 at 0 resizes, `f4b1` 14 ok, and live Chrome UI check at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1`).

## Out of scope

- `✓ Palette lock` pill, Op-ID, Marks, Normals, Art Health, Macros (`SB-1c`).
- Any edits to `src/`, `docs/`, data recipes, goldens, fixtures, or the 7 permanent pins.

## Files

| File | Action | Base blob SHA (`ff31ea7f`) | Trial blob SHA |
| --- | --- | --- | --- |
| `tools/maker/sketchbook-palette.ts` | edit | `5cd6d2881a93472e5eddbd8d6da79c07c02373db` | `618c814af6de923ef54ec464706193bced3ad909` |
| `tools/maker/sketchbook.ts` | edit | `56a2549dbade99c551b53be480a7e38f99d1fc02` | `4aeb3d5ab62857e0dd58acd2df9974e52093afec` |
| `tools/maker/home.ts` | edit | `ba02f3587fd3a40c826a3afa0d3c59db57a37a1f` | `3aa60fb33ab69f351c926284fe28e7702947a280` |
| `tools/maker/app.css` | edit | `d5a840638ead8c771f568f629ab798bb8dac0d37` | `c27fd1f23b8747e4113b4deff8fe04e652b95c2b` |
| `tests/tools/sb-1b2b-palette-part-b.test.ts` | new | — | `b1541ede380371f92e897caeeecf49d4bff3bb2d` |
| `tests/FLOOR` | edit (`1790` -> `1796`) | `c670086acd059adb0d2f11d35266705a88248e28` | `b4c6992e70a85109ce93ea5cd60d637566337372` |

## Architectural & style rules

- Reuse `PALETTE`, `rgb`, `outlineRgb` via `src/art/index.ts`; never touch `src/`.
- Styling uses existing `--toy-*` / `tokens.css` tokens (F1); swatch stops come from palette data.
- Every button names its F1 role (`btn primary`/`btn ghost` or `class="pick"` for `aria-pressed`); at most one `btn primary` per sheet; no `kind ===` checks (P2).
- One statement per line (Rule 8): no comma-expression statements, no ternaries or `&&` used as statements, no multiple declarations on a new line (edits to pre-existing legacy lines in `tools/maker/home.ts` only remove statements; legacy lines are not retrofitted), named defaults in `SB_PALETTE_DEFAULTS` and tests (Law 12), bounded memory (Law 13), existing toast timer only — no new rAF or intervals (Law 19), M1-1a2 persistent stage DOM and Play pill `aria-label="Test"` untouched, no trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Reference UI measurements (trial build)

Verified in headless Chrome on the built Maker (`tools/maker/build.ts`) with 0 console/page errors, 0 disabled buttons, 0 controls under 44×44 px (min `48×44`), 0 outside viewport, `pageScroll: false`, `sheetOverflow: false`, `Stone Lantern (Pagoda)` recipe-button clip `0 px` (btn height `48 px`), and `Copy Ramps for AI` toast `"Copied 6 ramps for AI."` with `0` Undo buttons:

| Viewport | Empty Palette (bar W×H) | Accordion Open (38 rows, 5 used) | Loaded Palette (6 ramps, selected sub) | Inline Fallback (scrollTop kept) | Idle & Heap (30 toggles) |
| --- | --- | --- | --- | --- | --- |
| `390×844 DPR 3` | 7 ctrls (`48×44`), `179×52 + 179×52` | innerScroll `148/1374`, 0 ov | 14 ctrls, `179×52 + 179×52` | `33 -> 33`, `readonly`, header ok | 0 rAF / 0 timers; 10.24 -> 11.19 MiB |
| `360×800 DPR 3` | 7 ctrls (`48×44`), `164×52 + 164×52` | innerScroll `148/1374`, 0 ov | 14 ctrls, `164×52 + 164×52` | `36 -> 36`, `readonly`, header ok | 0 rAF / 0 timers; 10.79 -> 11.23 MiB |
| `360×800 DPR 1` | 7 ctrls (`48×44`), `164×52 + 164×52` | innerScroll `148/1374`, 0 ov | 14 ctrls, `164×52 + 164×52` | `36 -> 36`, `readonly`, header ok | 0 rAF / 0 timers; 10.22 -> 11.20 MiB |

Any overlap reported for loaded or fallback states comes from ramp rows clipped outside the scrolling list's visible area. At all three viewports, the project-delete toast shows 1 Undo button and Undo restores the project.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1796 pass / 0 fail`, `FLOOR 1796`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/tools/sb-1b2b-palette-part-b.test.ts tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1a-sketchbook.test.ts` (39 pass / 0 fail)
5. Sequential smokes: `b2s` (37 ok `SMOKE PASS`, check 11 at 0 resizes) and `f4b1` (14 ok `SMOKE PASS`).
6. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b2b.md)"` (<= 400 cap, target <= 350).
7. Live headless Chrome check at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1` (with ref, without ref, accordion open, inline textarea fallback + scroll kept, idle/heap) with screenshots.
8. Commit `handback/step-sb-1b2b/r1/HANDBACK.md`, `changed-files.txt`, and `stat.txt` on `step/sb-1b2b-r1-chatA`.

## Reference diff

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index c670086..b4c6992 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1790
+1796
diff --git a/tests/tools/sb-1b2b-palette-part-b.test.ts b/tests/tools/sb-1b2b-palette-part-b.test.ts
new file mode 100644
index 0000000..b1541ed
--- /dev/null
+++ b/tests/tools/sb-1b2b-palette-part-b.test.ts
@@ -0,0 +1,153 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { afterEach, test } from "node:test";
+import { stripTypeScriptTypes } from "node:module";
+import { PALETTE, rgb, type RefPixels } from "../../src/art/index.ts";
+import * as projectHome from "../../src/editor/project/home.ts";
+import * as makerStoreMod from "../../tools/maker/store.ts";
+import { copyToastText, formatCopyRamps, recipeUsedRamps, SB_PALETTE_DEFAULTS, type CopyDoc } from "../../tools/maker/sketchbook-palette.ts";
+import * as sketchMod from "../../tools/maker/sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchCopyRamps, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
+const T = { root: process.cwd() + "/data/templates/demo.tileproj/", stage: "stage_01JDAS00000000000000000001", zero: 0, one: 1, two: 2, stride: 4, width: 2, full: 255, empty: "", ramps: 38, savedTop: 42 };
+const demoFiles = (): Record<string, string> => Object.fromEntries(["project.json", "stages/" + T.stage + ".json", "maps/map_01JDAM00000000000000000001.json", "recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"].map((rel) => [rel, readFileSync(T.root + rel, "utf8")]));
+function fakeRef(): RefPixels {
+  const [stone, wood] = [rgb(PALETTE.ramps.stone?.[T.two] ?? T.empty), rgb(PALETTE.ramps.roof_wood?.[T.two] ?? T.empty)];
+  return { w: T.width, h: T.one, rgba: new Uint8Array([...stone, T.full, ...wood, T.full]) };
+}
+function setup(): Record<string, string> {
+  sketchReset();
+  const files = demoFiles();
+  openSketchbook(files, T.stage, null);
+  for (const act of ["sb:pick:ref:stone-lantern@2", "sb:tab:palette"]) sketchAct(act);
+  return files;
+}
+afterEach(sketchReset);
+test("SB-1b2b: current recipe card, selected-ramp subtitle, SB-1b2a state intact, and zero project writes", () => {
+  const files = setup();
+  const snap = JSON.stringify(files);
+  assert.match(sketchSheet(), /Stone Lantern \(Pagoda\) · v2/);
+  assert.doesNotMatch(sketchSheet(), /Selected ramp: highlights on Sketch/);
+  const held: Uint8ClampedArray[] = [];
+  const ctx: Canvas2DLike = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * T.stride) }), putImageData: (img) => void held.push(img.data) };
+  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-pal-rec") ? { getContext: () => ctx } : null) });
+  assert.ok(held[T.zero]?.some((v) => v > T.zero));
+  sketchSetRef("ref.png", fakeRef());
+  sketchAct("sb:pal:ramp:0");
+  assert.match(sketchSheet(), /Selected ramp: highlights on Sketch/);
+  assert.equal(JSON.stringify(files), snap);
+});
+test("SB-1b2b: locked palette accordion closed by default, 38 ramps, used-here markers match recipe, and inner scroll", () => {
+  const files = setup();
+  const closed = sketchSheet();
+  assert.match(closed, /data-act="sb:pal:lock" aria-expanded="false"[^>]*>.*38 ramps · • used here/);
+  assert.doesNotMatch(closed, /data-sb-lock-list="1"/);
+  sketchAct("sb:pal:lock");
+  const open = sketchSheet();
+  assert.match(open, /data-act="sb:pal:lock" aria-expanded="true"/);
+  assert.match(open, /data-sb-lock-list="1"/);
+  assert.deepEqual([open.split('class="sb-lock-row').length - T.one, open.split('class="sb-lock-row is-used"').length - T.one], [T.ramps, recipeUsedRamps(sketchState().item?.doc).size]);
+  const used = recipeUsedRamps(sketchState().item?.doc);
+  assert.ok(used.has("stone") && used.has("glow") && used.has("leaf"));
+  sketchAct("sb:close");
+  openSketchbook(files, T.stage, null);
+  assert.equal(sketchState().lockOpen, SB_PALETTE_DEFAULTS.defaultLockOpen);
+});
+test("SB-1b2b: Copy Ramps for AI text format with and without a reference, and live thumb bar buttons", () => {
+  setup();
+  assert.match(sketchSheet(), /data-act="sb:pal:goSketch"[^>]*>Go to Sketch[\s\S]*data-act="sb:pal:copy"[^>]*>Copy Ramps for AI/);
+  const used = recipeUsedRamps(sketchState().item?.doc);
+  const noRef = formatCopyRamps(null, used).split("\n");
+  assert.deepEqual([noRef[T.zero], noRef.length], ["Locked palette (38 ramps)", T.ramps + T.one]);
+  assert.match(noRef.join("\n"), /^stone: #[0-9a-f]{6}.* • used$/m);
+  sketchSetRef("ref.png", fakeRef());
+  assert.match(sketchSheet(), /data-act="sb:pal:clear"[^>]*>Clear Reference[\s\S]*data-act="sb:pal:copy"[^>]*>Copy Ramps for AI/);
+  const refText = formatCopyRamps(sketchState().ref, used);
+  assert.match(refText, /^Reference: ref\.png \(2×1, \d+ ramps\)\n/);
+  assert.match(refText, /^ramp_1: #[0-9a-f]{6}.* -> nearest [a-z0-9_]+ \(ΔE \d+\.\d\) \[#[0-9a-f]{6}.*\]$/m);
+});
+test("SB-1b2b: all three copy fallback paths (clipboard, execCommand, inline textarea) and scroll preservation", async () => {
+  setup();
+  sketchSetRef("ref.png", fakeRef());
+  const wrote: string[] = [];
+  const r1 = await sketchCopyRamps({ clipboard: { writeText: async (t) => void wrote.push(t) }, doc: null });
+  assert.deepEqual([r1.method, r1.toast, wrote[T.zero]], ["clipboard", copyToastText(sketchState().ref), formatCopyRamps(sketchState().ref, recipeUsedRamps(sketchState().item?.doc))]);
+  const removed: boolean[] = [];
+  const mkDoc = (ok: boolean): CopyDoc => ({ createElement: () => ({ value: T.empty, setAttribute: () => undefined, style: { position: T.empty, left: T.empty, top: T.empty, opacity: T.empty }, focus: () => undefined, select: () => undefined, remove: () => void removed.push(true) }), body: { appendChild: () => undefined }, execCommand: () => ok });
+  const failClip = { writeText: (): Promise<void> => Promise.reject(new Error("denied")) };
+  const r2 = await sketchCopyRamps({ clipboard: failClip, doc: mkDoc(true) });
+  assert.deepEqual([r2.method, removed.length], ["exec", T.one]);
+  const scrolls: (() => void)[] = [];
+  const box = { scrollTop: T.zero, addEventListener: (_t: string, fn: () => void) => void scrolls.push(fn) };
+  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-ramp-list") ? box : null) });
+  box.scrollTop = T.savedTop;
+  scrolls[T.zero]?.();
+  const r3 = await sketchCopyRamps({ clipboard: failClip, doc: mkDoc(false) });
+  assert.deepEqual([r3.method, r3.toast], ["inline", null]);
+  assert.match(sketchSheet(), /Select and copy the ramps below\.<\/p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly/);
+  const boxAfter = { scrollTop: T.zero };
+  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-ramp-list") ? boxAfter : null) });
+  assert.equal(boxAfter.scrollTop, T.savedTop);
+});
+type Harness = { go: (a: string) => void; gate: () => Promise<void>; state: { screen: string; rows: { id: string }[]; toast: { text: string; undo?: () => unknown } | null }; toastHtml: () => string };
+async function makerHarness() {
+  const store = makerStoreMod.memoryStore();
+  const order: string[] = [];
+  const stub = (): false => false;
+  const timers: (() => void)[] = [];
+  const modules = await Promise.all(["../../src/editor/project/save.ts", "../../tools/maker/project-files.ts", "../../tools/maker/html.ts", "../../tools/maker/stage.ts"].map((p) => import(new URL(p, import.meta.url).href) as Promise<Record<string, unknown>>));
+  const deps: Record<string, unknown> = Object.assign({}, projectHome, makerStoreMod, sketchMod, ...modules, { paint: stub, mapPictures: async () => undefined, readAutosave: async () => null, forgetBuild: stub, pics: { demo: {}, empty: {} }, history: { pushState: stub }, location: { pathname: "/" }, stageCommit: async (_io: unknown, files: unknown, rev: unknown) => ({ ok: true, files, rev }), sketchCopyRamps: () => sketchCopyRamps({ clipboard: { writeText: async () => undefined }, doc: null }), sketchDropUndo: () => {
+    order.push(sketchState().ref === null ? "release" : "release after undo");
+    sketchMod.sketchDropUndo();
+  }, window: {
+    setTimeout: (fn: () => void): number => timers.push(fn),
+    clearTimeout: () => timers.splice(T.zero)
+  } });
+  const env = new Proxy(deps, { has: (t, k) => k in t || (typeof k === "string" && !(k in globalThis)), get: (t, k) => k === Symbol.unscopables ? undefined : k in t ? t[k as string] : stub });
+  const raw = readFileSync("tools/maker/home.ts", "utf8");
+  const src = raw.slice(T.zero, raw.indexOf("let built: BuildSheet")).split("\n").filter((l) => !l.startsWith("import ")).join("\n").replace("function paint(): void", "function realPaint(): void");
+  const init = new Function("env", "with(env){" + stripTypeScriptTypes(src) + "\n" + "return (files) => {\n  store = files.store;\n  templates = { demo: files.data, empty: files.data };\n  return { go, gate: () => gate, state, toastHtml };\n};" + "\n}") as (e: unknown) => (f: unknown) => Harness;
+  const h = init(env)({ store, data: demoFiles() });
+  const tap = async (...actions: string[]): Promise<void> => {
+    for (const a of actions) {
+      h.go(a);
+      await h.gate();
+    }
+  };
+  return { h, store, order, tap, expire: (): void => timers[timers.length - T.one]?.(), undos: (): number => h.toastHtml().split('data-act="undo"').length - T.one };
+}
+test("SB-1b2b M1: Demo project deleted from My games shows one Undo button, and Undo restores the project", async () => {
+  const m = await makerHarness();
+  await m.tap("new", "toname", "create", "m:games");
+  const id = m.h.state.rows[T.zero]?.id ?? T.empty;
+  assert.deepEqual([m.h.state.screen, m.h.state.rows.length], ["home", T.one]);
+  await m.tap("menu:" + id, "delete");
+  assert.deepEqual([m.h.state.rows.length, m.h.state.toast?.text, m.undos()], [T.zero, "Deleted · Undo", T.one]);
+  await m.tap("undo");
+  assert.deepEqual([m.h.state.rows.map((r) => r.id), (await m.store.list(projectHome.LIVE)).filter((n) => n !== ".deleted"), m.h.toastHtml()], [[id], [id], T.empty]);
+});
+test("SB-1b2b M2: cleared reference is released once on replacement by Copy and once on expiry; Undo restores it before release", async () => {
+  const m = await makerHarness();
+  setup();
+  m.h.state.screen = "stage";
+  const clear = async (): Promise<void> => {
+    sketchSetRef("ref.png", fakeRef());
+    await m.tap("sb:pal:clear");
+  };
+  for (const [i, end] of [async () => m.tap("sb:pal:copy"), async () => m.expire()].entries()) {
+    await clear();
+    assert.deepEqual([m.order.length, m.undos(), sketchState().ref], [i, T.one, null]);
+    await end();
+    assert.deepEqual([m.order.length, m.undos()], [i + T.one, T.zero]);
+    m.expire();
+    await m.tap("undo");
+    assert.deepEqual([m.order.length, sketchState().ref], [i + T.one, null]);
+  }
+  await clear();
+  await m.tap("undo");
+  m.expire();
+  assert.deepEqual([sketchState().ref?.name, m.h.state.toast, m.order], ["ref.png", null, ["release", "release", "release after undo"]]);
+  await clear();
+  await m.tap("sb:close");
+  m.expire();
+  assert.deepEqual([m.h.state.toast, m.order.length], [null, T.two + T.two]);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index d5a8406..c27fd1f 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -331,7 +331,7 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 /* SB-1a2: raised indigo recipe button + Choose a recipe modal bottom sheet. */
 .sb-rec-btn { flex: 1 1 auto; min-width: 0; min-height: 48px; padding: 0 12px; border-radius: 14px; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; text-align: left; border: 2px solid var(--toy-line); background: linear-gradient(180deg, var(--toy-indigo-a), var(--toy-indigo-b)); color: var(--toy-indigo-ink); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 3px 0 var(--toy-lip); font-weight: 700; box-sizing: border-box; }
 .sb-rec-btn:active { transform: translateY(2px); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 1px 0 var(--toy-lip); }
-.sb-rec-btn .sb-name { flex: 1 1 auto; min-width: 0; }
+.sb-rec-btn .sb-name { flex: 1 1 auto; min-width: 0; white-space: normal; line-height: 1.15; font-size: 0.86rem; }
 .sb-chev { flex: none; transition: transform 120ms ease; }
 .sb-rec-btn[aria-expanded="true"] .sb-chev { transform: rotate(180deg); }
 .sb-pick-layer { position: fixed; inset: 0; z-index: 7; display: flex; align-items: flex-end; justify-content: center; }
@@ -406,3 +406,20 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-ref-btn[data-pulse="1"] { animation: sb-pulse 600ms ease-out 1; }
 @media (prefers-reduced-motion: reduce) { .sb-ref-btn[data-pulse="1"] { animation: none; outline: 3px solid var(--toy-gold); outline-offset: 2px; } }
 @media (max-width: 375px) { .sb-pal-pic { width: 52px; height: 52px; } .sb-pal-guide { width: 42px; height: 49px; } .sb-pal-card > .pick { min-height: 52px; } }
+/* SB-1b2b: Palette recipe summary card, locked palette accordion, and Copy Ramps inline fallback. */
+.sb-pal-rec { flex: none; flex-direction: row; align-items: center; gap: 10px; padding: 8px 12px; }
+.sb-pal-rec-thumb { flex: none; width: 48px; height: 48px; border-radius: 10px; background: var(--bg); border: 1px solid var(--line); image-rendering: pixelated; image-rendering: crisp-edges; }
+.sb-pal-rec-info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
+.sb-pal-rec-title { font-weight: 800; font-size: 0.9rem; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.sb-pal-rec-sub { font-size: 0.76rem; font-weight: 700; color: var(--accent); }
+.sb-lock-card { flex: none; gap: 8px; padding: 8px 12px; }
+.sb-lock-btn { width: 100%; min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 10px; border-radius: 12px; font-weight: 800; font-size: 0.84rem; text-align: left; }
+.sb-lock-meta { font-size: 0.74rem; font-weight: 700; color: var(--muted); white-space: nowrap; }
+.sb-lock-list { max-height: 148px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px; padding-right: 2px; -webkit-overflow-scrolling: touch; }
+.sb-lock-row { display: flex; align-items: center; gap: 8px; padding: 4px 8px; border-radius: 8px; background: var(--surface-2); font-size: 0.78rem; font-weight: 700; color: var(--ink); }
+.sb-lock-row.is-used { border: 1px solid var(--toy-gold); }
+.sb-lock-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.sb-lock-used { flex: none; color: var(--accent); font-weight: 900; font-size: 0.95rem; }
+.sb-copy-card { flex: none; gap: 6px; padding: 8px 12px; }
+.sb-copy-msg { margin: 0; font-size: 0.78rem; font-weight: 700; color: var(--muted); }
+.sb-copy-box { width: 100%; min-height: 68px; max-height: 92px; padding: 6px 8px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); color: var(--ink); font: 600 0.74rem/1.35 ui-monospace, monospace; resize: none; box-sizing: border-box; }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index ba02f35..3aa60fb 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -19,7 +19,7 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
-import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchDropUndo, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchCopyRamps, sketchDropUndo, sketchKey, sketchOpen, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
 import { decodeImageFile, decodeRefInWorker, hasRefWorker, SB_REF_DEFAULTS } from "./sketchbook-ref.ts";
 import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
@@ -42,19 +42,19 @@ import type { LinkEvent } from "../../src/rules/session/links.ts";
 import { keptLine, readAutosave, writeAutosave } from "./session.ts";
 import { esc } from "./html.ts";
 const OPFS = "This browser can't save projects here. Open the app from its web address.";
-type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | "sketch" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
-const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
+type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: { readonly text: string; undo: (() => void | Promise<void>) | undefined; release?: (() => void) | undefined } | null; readonly undo: "room" | "unit" | "rule" | "level" | "effect" | "sketch" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
+const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, get undo() { return (Object.keys(toastUndo) as (keyof typeof toastUndo)[]).find((k) => toastUndo[k] === state.toast?.undo) ?? null; }, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
 let kept = new Map<string, string>();
 let hero: Hero | null = null;
 const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
-let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle", shown: Promise<void> = Promise.resolve();
+let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle", shown: Promise<void> = Promise.resolve();
 const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
 const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
 const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
 /** M1-1k: a plain tap on a cell with no tool open selects it and opens the contextual radial wheel instead of the cell sheet. */
 function go(act: string): void {
   const tap = act.startsWith("s:cell:") && state.screen === "stage" && !state.readOnly && stageRadialTap();
-  gate = gate.then(() => run(tap ? "s:rad:open:" + act.slice(7) : act)).catch(fail);
+  gate = gate.then(() => act === "undo" ? undoToast() : run(tap ? "s:rad:open:" + act.slice(7) : act)).catch(fail);
 }
 const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
 function sheet(): string {
@@ -133,7 +133,35 @@ function placeRadial(root: HTMLElement): void {
   ring.style.left = at.x + "px";
   ring.style.top = at.y + "px";
 }
-const toastHtml = (): string => state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || sketchOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
+function endToast(): void {
+  const release = state.toast?.release;
+  window.clearTimeout(timer);
+  state.toast = null;
+  release?.();
+}
+function showToast(text: string | null | undefined, undo?: () => void | Promise<void>, release?: () => void): void {
+  endToast();
+  if (text === null || text === undefined) return;
+  state.toast = { text, undo, release };
+  timer = window.setTimeout(() => {
+    endToast();
+    paint();
+  }, 6000);
+}
+function showHitToast(hit: { readonly toast?: string | null }, kind: keyof typeof toastUndo): void {
+  if (hit.toast === undefined) return;
+  showToast(hit.toast, toastUndo[kind]);
+}
+const toastUndo = { room: () => run("undo"), unit: () => run("undo"), rule: () => run("undo"), level: () => run("undo"), effect: () => run("undo"), sketch: () => run("undo") };
+async function undoToast(): Promise<void> {
+  const t = state.toast;
+  await t?.undo?.();
+  if (t?.undo !== undefined && state.toast === t) {
+    endToast();
+    syncToast();
+  }
+}
+const toastHtml = (): string => state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || sketchOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast.text)}</span>${state.toast.undo === undefined ? "" : '<button type="button" class="btn ghost" data-act="undo">Undo</button>'}</div>`;
 function syncToast(): void {
   const host = app(), old = host.querySelector(".toast"), html = toastHtml();
   if (html === "") {
@@ -222,6 +250,7 @@ async function leaveGame(): Promise<void> {
   rulesShut();
   railShut();
   hideArt();
+  endToast();
   sketchReset();
   menuSet("none");
   forgetBuild();
@@ -298,8 +327,8 @@ async function openId(id: string): Promise<void> { if (store === null) return; c
 async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
 async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
 async function copy(): Promise<void> { if (store === null || state.menu === null) return; const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const id = projectId(Date.now(), bytes()), from = prefix(state.menu), bins: { path: string; bytes: Uint8Array }[] = []; for (const name of await store.list(`${from}assets/`)) { const blob = await store.readBlob(`${from}assets/${name}`); if (blob !== null) bins.push({ path: `assets/${name}`, bytes: new Uint8Array(await blob.arrayBuffer()) }); } const got = await commitWrites(store, prefix(id), [...bins, ...asWrites(duplicate(text, id, nowIso(), state.rows.map((row) => row.name)))]); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
-async function remove(): Promise<void> { if (store === null || state.menu === null) return; const id = state.menu; await movePrefix(store, prefix(id), prefix(id, true)); toastId = id; state.toast = "Deleted · Undo"; state.screen = "home"; window.clearTimeout(timer); timer = window.setTimeout(() => { state.toast = null; paint(); }, 6000); await refresh(); paint(); }
-async function restore(id: string): Promise<void> { if (store === null || id === "") return; const taken = (await store.list(LIVE)).includes(id), text = await readTree(store, prefix(id, true)), plan = restorePlan(id, taken, text, projectId(Date.now(), bytes()), nowIso(), state.rows.map((row) => row.name)); if (taken) { const got = await commitWrites(store, prefix(plan.id), asWrites(plan.files)); if (!got.ok) { say(got.message); return; } for (const rel of Object.keys(text)) await store.remove(`${prefix(id, true)}${rel}`); } else await movePrefix(store, prefix(id, true), prefix(id)); window.clearTimeout(timer); state.toast = null; state.screen = "home"; state.banner = null; await refresh(); paint(); }
+async function remove(): Promise<void> { if (store === null || state.menu === null) return; const id = state.menu; await movePrefix(store, prefix(id), prefix(id, true)); showToast("Deleted · Undo", () => restore(id)); state.screen = "home"; await refresh(); paint(); }
+async function restore(id: string): Promise<void> { if (store === null || id === "") return; const taken = (await store.list(LIVE)).includes(id), text = await readTree(store, prefix(id, true)), plan = restorePlan(id, taken, text, projectId(Date.now(), bytes()), nowIso(), state.rows.map((row) => row.name)); if (taken) { const got = await commitWrites(store, prefix(plan.id), asWrites(plan.files)); if (!got.ok) { say(got.message); return; } for (const rel of Object.keys(text)) await store.remove(`${prefix(id, true)}${rel}`); } else await movePrefix(store, prefix(id, true), prefix(id)); endToast(); state.screen = "home"; state.banner = null; await refresh(); paint(); }
 function saveTrip(link: LinkEvent, party: SessionParty): void { if (store === null || state.current === null) return; const header = { projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION, projectId: state.current, savedAt: nowIso() }; writeAutosave(store, header, link.from, link.to, party).then((res) => { if (!res.ok) { state.banner = res.message; paint(); return; } resume = res.save; }).catch((e: unknown) => { state.banner = `Autosave skipped (${e instanceof Error ? e.message : "error"}). The saved game is kept.`; paint(); }); }
 function enterPlay(docs: PlayReady, scroll: number, aim?: AimAt, next?: Next): void {
   const root = app(), canvas = document.createElement("canvas"); canvas.id = "board"; document.body.append(canvas);
@@ -353,14 +382,14 @@ async function run(act: string): Promise<void> {
   if (state.stageId !== null && store !== null && state.current !== null && ((state.screen === "stage" && ((act.startsWith("r:") && (act === "r:open" || rulesOpen())) || (rulesOpen() && !unitEditing() && act.startsWith("k:")))) || (act === "undo" && state.undo === "rule"))) {
     const hit = await rulesAct(act === "undo" ? "r:undo" : act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
-    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "rule"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
+    showHitToast(hit, "rule");
     paint(); return;
   }
   const unitUndo = act === "undo" && state.undo === "unit";
   if (((act.startsWith("l:") && state.screen === "stage") || (act === "undo" && state.undo === "level")) && store !== null && state.current !== null) {
     const hit = await levelsAct(act === "undo" ? "l:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
-    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "level"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
+    showHitToast(hit, "level");
     paint(); return;
   }
   if (act === "sb:open" && state.screen === "stage" && state.stageId !== null) {
@@ -371,26 +400,12 @@ async function run(act: string): Promise<void> {
     return;
   }
   if ((act.startsWith("sb:") || (act === "undo" && state.undo === "sketch")) && state.screen === "stage") {
-    const res = sketchAct(act === "undo" ? "sb:pal:undo" : act);
+    const res = act === "sb:pal:copy" ? { closed: false, ...(await sketchCopyRamps()) } : sketchAct(act === "undo" ? "sb:pal:undo" : act);
     if (res.closed) {
-      if (state.undo === "sketch") {
-        window.clearTimeout(timer);
-        state.toast = null;
-        state.undo = null;
-      }
+      endToast();
       if (state.stageId !== null) studioBack(state.stageId, stageSess());
-    } else if (res.toast !== undefined) {
-      window.clearTimeout(timer);
-      state.toast = res.toast;
-      state.undo = res.toast === null ? null : "sketch";
-      if (res.toast !== null) {
-        timer = window.setTimeout(() => {
-          state.toast = null;
-          state.undo = null;
-          sketchDropUndo();
-          if (state.screen === "stage") paint();
-        }, 6000);
-      }
+    } else if (res.toast !== undefined && (act !== "sb:pal:copy" || res.toast !== null)) {
+      showToast(res.toast, act === "sb:pal:copy" ? undefined : toastUndo.sketch, act === "sb:pal:copy" ? undefined : sketchDropUndo);
     }
     paint();
     return;
@@ -404,7 +419,7 @@ async function run(act: string): Promise<void> {
       studioBack(state.stageId, stageSess());
     }
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
-    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "effect"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
+    showHitToast(hit, "effect");
     paint(); return;
   }
   if ((act.startsWith("g:") || act.startsWith("u:") || act.startsWith("a:") || act.startsWith("k:") || act.startsWith("t:") || unitUndo) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
@@ -414,7 +429,7 @@ async function run(act: string): Promise<void> {
     }
     const hit = await unitClick(unitUndo ? "u:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
-    if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "unit"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
+    showHitToast(hit, "unit");
     if (state.stageId !== null && !unitEditing()) {
       studioBack(state.stageId, stageSess());
     }
@@ -445,7 +460,7 @@ async function run(act: string): Promise<void> {
       return;
     }
     state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
-    if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "room"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
+    showHitToast(hit, "room");
     const gone = !stageRows(state.files).some((row) => row.id === state.stageId);
     const next = hit.stageId ?? (gone ? stageRows(state.files)[0]?.id ?? null : null);
     if (next !== null) {
@@ -512,7 +527,7 @@ async function run(act: string): Promise<void> {
   if (act === "build:share") return shareBuild();
   if (act === "build:done") return closeBuild();
   if (act.startsWith("open:")) return openId(act.slice(5)); if (act.startsWith("menu:")) { state.menu = act.slice(5); state.screen = "menu"; paint(); return; } if (act === "askrename") { state.name = state.rows.find((item) => item.id === state.menu)?.name ?? ""; state.screen = "rename"; state.banner = null; paint(); return; }
-  if (act === "dore") return rename(); if (act === "duplicate") return copy(); if (act === "delete") return remove(); if (act.startsWith("restore:")) return restore(act.slice(8)); if (act === "undo") return restore(toastId); if (act === "save") return saveNow(); if (act === "test") return beginTest(); if (act === "build") return buildNow(); if (act === "continue" && resume !== null) return beginTest(undefined, resume); if (act === "fix") { state.problems = []; paint(); }
+  if (act === "dore") return rename(); if (act === "duplicate") return copy(); if (act === "delete") return remove(); if (act.startsWith("restore:")) return restore(act.slice(8)); if (act === "undo") return; if (act === "save") return saveNow(); if (act === "test") return beginTest(); if (act === "build") return buildNow(); if (act === "continue" && resume !== null) return beginTest(undefined, resume); if (act === "fix") { state.problems = []; paint(); }
 }
 let built: BuildSheet = null;
 let builtFile: File | null = null;
@@ -671,10 +686,7 @@ function toastPointer(ev: PointerEvent): void {
   }
   if ((ev.type === "pointermove" || ev.type === "pointerup") && toastSwipeDismiss(ev.clientX - toastDrag.x, ev.clientY - toastDrag.y)) {
     toastDrag = null;
-    window.clearTimeout(timer);
-    state.toast = null;
-    state.undo = null;
-    sketchDropUndo();
+    endToast();
     swallowClick = true;
     syncToast();
     return;
diff --git a/tools/maker/sketchbook-palette.ts b/tools/maker/sketchbook-palette.ts
index 5cd6d28..618c814 100644
--- a/tools/maker/sketchbook-palette.ts
+++ b/tools/maker/sketchbook-palette.ts
@@ -1,17 +1,78 @@
-import { outlineRgb, PALETTE, rgb as parseHex, type BakedRecipe, type RefUnderlay } from "../../src/art/index.ts";
+import { outlineRgb, PALETTE, rgb as parseHex, type BakedRecipe, type BakeResult, type RecipeParamValues, type RefUnderlay } from "../../src/art/index.ts";
 import { esc } from "./html.ts";
-import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
+import { drawThumb, type Canvas2DLike, type PickerHost, type SketchRecipeItem } from "./sketchbook-picker.ts";
 import type { SketchRef } from "./sketchbook-ref.ts";
+export type PaletteScroll = { readonly ramp: number; readonly lock: number };
+export type CopyDoc = { createElement(tag: string): { value: string; setAttribute(k: string, v: string): void; style: { position: string; left: string; top: string; opacity: string }; focus(): void; select(): void; remove(): void }; body: { appendChild(el: unknown): void }; execCommand?(cmd: string): boolean };
+export type CopyEnv = { readonly clipboard?: { writeText(text: string): Promise<void> } | null; readonly doc?: CopyDoc | null };
 export const SB_PALETTE_DEFAULTS = {
-  defaultGuide: false, thumbPx: 64, guideScale: 2, guideR: 148, guideG: 163, guideB: 184, guideAlpha: 0.35,
-  hlR: 255, hlG: 214, hlB: 102, hlA: 0.95, zero: 0, one: 1, rgbaStep: 4, maxByte: 255,
+  defaultGuide: false, defaultLockOpen: false, defaultScroll: { ramp: 0, lock: 0 } as PaletteScroll,
+  thumbPx: 64, recThumbPx: 48, guideScale: 2, guideR: 148, guideG: 163, guideB: 184, guideAlpha: 0.35,
+  hlR: 255, hlG: 214, hlB: 102, hlA: 0.95, zero: 0, one: 1, rgbaStep: 4, maxByte: 255, deDigits: 1,
   emptyMsg: "No reference loaded. Tap Change on Sketch to pick a picture.", clearToast: "Reference cleared · Undo",
+  noDoc: {} as Readonly<Record<string, unknown>>, selSub: "Selected ramp: highlights on Sketch", copyFallbackMsg: "Select and copy the ramps below.",
 } as const;
 const D = SB_PALETTE_DEFAULTS, NO_STOPS: readonly string[] = [], NO_ROW = "";
+const ALL_RAMPS: readonly string[] = Object.keys(PALETTE.ramps);
+const isObj = (v: unknown): v is Readonly<Record<string, unknown>> => typeof v === "object" && v !== null && !Array.isArray(v);
 const swatchHtml = (stops: readonly string[]): string => '<span class="sb-swatches" aria-hidden="true">' + stops.map((hex) => '<span class="sb-swatch" style="background:' + esc(hex) + '"></span>').join("") + "</span>";
-export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null): string {
+export function recipeUsedRamps(doc: unknown, params?: RecipeParamValues): ReadonlySet<string> {
+  const recipe = isObj(doc) ? doc : D.noDoc;
+  const mats = isObj(recipe["materials"]) ? recipe["materials"] : D.noDoc;
+  const values: unknown[] = [...Object.values(mats), ...Object.values(params ?? D.noDoc)];
+  for (const op of Array.isArray(recipe["ops"]) ? recipe["ops"] : NO_STOPS) {
+    if (!isObj(op) || typeof op["mat"] !== "string") continue;
+    const m = op["mat"];
+    values.push(m.startsWith("$") ? mats[m.slice(D.one)] : m);
+  }
+  for (const [k, def] of Object.entries(isObj(recipe["params"]) ? recipe["params"] : D.noDoc)) {
+    if (!isObj(def) || def["type"] !== "ramp") continue;
+    values.push(params !== undefined && Object.hasOwn(params, k) ? params[k] : def["default"]);
+  }
+  return new Set(values.filter((v): v is string => typeof v === "string" && Object.hasOwn(PALETTE.ramps, v)));
+}
+export function formatCopyRamps(ref: SketchRef | null, usedRamps: ReadonlySet<string>): string {
   if (ref === null) {
-    return '<section class="sb-card sb-pal-empty"><p class="sb-pal-msg">' + esc(D.emptyMsg) + '</p></section><div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:pal:goSketch">Go to Sketch</button></div>';
+    return ["Locked palette (" + String(ALL_RAMPS.length) + " ramps)", ...ALL_RAMPS.map((name) => name + ": " + (PALETTE.ramps[name] ?? NO_STOPS).join(" ") + (usedRamps.has(name) ? " • used" : NO_ROW))].join("\n");
+  }
+  return ["Reference: " + ref.name + " (" + String(ref.extract.source.w) + "×" + String(ref.extract.source.h) + ", " + String(ref.extract.ramps.length) + " ramps)", ...ref.extract.ramps.map((r, i) => "ramp_" + String(i + D.one) + ": " + r.stops.join(" ") + " -> nearest " + r.nearest.ramp + " (ΔE " + r.nearest.deltaE.toFixed(D.deDigits) + ") [" + (PALETTE.ramps[r.nearest.ramp] ?? NO_STOPS).join(" ") + "]")].join("\n");
+}
+export const copyToastText = (ref: SketchRef | null): string => "Copied " + String(ref === null ? ALL_RAMPS.length : ref.extract.ramps.length) + " ramps for AI.";
+export async function copyTextWithFallback(text: string, env: CopyEnv = { clipboard: (globalThis as { navigator?: { clipboard?: CopyEnv["clipboard"] } }).navigator?.clipboard ?? null, doc: (globalThis as { document?: CopyDoc }).document ?? null }): Promise<"clipboard" | "exec" | "inline"> {
+  if (env.clipboard !== undefined && env.clipboard !== null && typeof env.clipboard.writeText === "function") {
+    try {
+      await env.clipboard.writeText(text);
+      return "clipboard";
+    } catch {
+      // Fall through to execCommand.
+    }
+  }
+  const doc = env.doc;
+  if (doc !== undefined && doc !== null && typeof doc.execCommand === "function") {
+    const ta = doc.createElement("textarea");
+    ta.value = text;
+    ta.setAttribute("readonly", "");
+    Object.assign(ta.style, { position: "fixed", left: "-9999px", top: "0", opacity: "0" });
+    doc.body.appendChild(ta);
+    try {
+      ta.focus();
+      ta.select();
+      if (doc.execCommand("copy")) return "exec";
+    } catch {
+      // Fall through to inline selectable textarea.
+    } finally {
+      ta.remove();
+    }
+  }
+  return "inline";
+}
+export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selectedRamp: number | null, item: SketchRecipeItem | null = null, lockOpen: boolean = D.defaultLockOpen, copyFallback: string | null = null, usedRamps: ReadonlySet<string>): string {
+  const recCard = item === null ? NO_ROW : '<section class="sb-card sb-pal-rec"><canvas class="sb-pal-rec-thumb" data-sb-pal-rec="1" width="' + String(D.recThumbPx) + '" height="' + String(D.recThumbPx) + '" aria-hidden="true"></canvas><div class="sb-pal-rec-info"><span class="sb-pal-rec-title">' + esc(item.name) + " · v" + String(item.version) + "</span>" + (selectedRamp !== null ? '<span class="sb-pal-rec-sub">' + esc(D.selSub) + "</span>" : NO_ROW) + "</div></section>";
+  const lockRows = lockOpen ? '<div class="sb-lock-list" data-sb-lock-list="1" role="region" aria-label="Locked palette">' + ALL_RAMPS.map((name) => '<div class="sb-lock-row' + (usedRamps.has(name) ? " is-used" : NO_ROW) + '">' + swatchHtml(PALETTE.ramps[name] ?? NO_STOPS) + '<span class="sb-lock-name">' + esc(name) + "</span>" + (usedRamps.has(name) ? '<span class="sb-lock-used" aria-label="used here">•</span>' : NO_ROW) + "</div>").join("") + "</div>" : NO_ROW;
+  const lockCard = '<section class="sb-card sb-lock-card"><button type="button" class="btn ghost sb-lock-btn" data-act="sb:pal:lock" aria-expanded="' + (lockOpen ? "true" : "false") + '"><span>Locked palette</span><span class="sb-lock-meta">' + String(ALL_RAMPS.length) + " ramps · • used here</span></button>" + lockRows + "</section>";
+  const copyCard = copyFallback === null ? NO_ROW : '<section class="sb-card sb-copy-card"><p class="sb-copy-msg">' + esc(D.copyFallbackMsg) + '</p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly aria-label="Ramps for AI">' + esc(copyFallback) + "</textarea></section>";
+  if (ref === null) {
+    return recCard + '<section class="sb-card sb-pal-empty"><p class="sb-pal-msg">' + esc(D.emptyMsg) + "</p></section>" + lockCard + copyCard + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:pal:goSketch">Go to Sketch</button><button type="button" class="btn ghost sb-main" data-act="sb:pal:copy">Copy Ramps for AI</button></div>';
   }
   const ramps = ref.extract.ramps, gw = ref.extract.underlay.w * D.guideScale, gh = ref.extract.underlay.h * D.guideScale;
   const count = String(ramps.length) + (ramps.length === D.one ? " RAMP" : " RAMPS");
@@ -20,9 +81,26 @@ export function paletteTabHtml(ref: SketchRef | null, guideOn: boolean, selected
     return '<button type="button" class="pick" data-act="sb:pal:ramp:' + String(i) + '" aria-pressed="' + (on ? "true" : "false") + '">' + swatchHtml(r.stops) + '<span class="sb-ramp-arrow" aria-hidden="true">→</span>' + swatchHtml(locked) + '<span class="sb-ramp-name">' + esc(r.nearest.ramp) + "</span></button>";
   }).join("");
   const top = '<div class="sb-pal-top"><figure class="sb-pal-fig"><canvas class="sb-pal-pic" data-sb-pal-pic="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas><figcaption>Dropped picture</figcaption></figure><figure class="sb-pal-fig"><canvas class="sb-pal-guide" data-sb-pal-guide="1" width="' + String(gw) + '" height="' + String(gh) + '"></canvas><figcaption>' + String(ref.extract.underlay.w) + "×" + String(ref.extract.underlay.h) + ' guide</figcaption></figure><button type="button" class="pick" data-act="sb:pal:guide" aria-pressed="' + (guideOn ? "true" : "false") + '"><span>Guide on Sketch</span><span class="sb-guide-state">' + (guideOn ? "On" : "Off") + "</span></button></div>";
-  return '<section class="sb-card sb-pal-card"><div class="sb-head"><span class="sb-name">Reference · ' + esc(ref.name) + "</span></div>" + top + '<div class="sb-ramp-head"><span>FROM REFERENCE · ' + esc(count) + '</span><span>NEAREST LOCKED</span></div><div class="sb-ramp-list" role="group" aria-label="Extracted colour ramps">' + rows + '</div></section><div class="sb-bar"><button type="button" class="btn ghost sb-main" data-act="sb:pal:clear">Clear Reference</button></div>';
+  return recCard + '<section class="sb-card sb-pal-card"><div class="sb-head"><span class="sb-name">Reference · ' + esc(ref.name) + "</span></div>" + top + '<div class="sb-ramp-head"><span>FROM REFERENCE · ' + esc(count) + '</span><span>NEAREST LOCKED</span></div><div class="sb-ramp-list" data-sb-ramp-list="1" role="group" aria-label="Extracted colour ramps">' + rows + "</div></section>" + lockCard + copyCard + '<div class="sb-bar"><button type="button" class="btn ghost sb-main" data-act="sb:pal:clear">Clear Reference</button><button type="button" class="btn primary sb-main" data-act="sb:pal:copy">Copy Ramps for AI</button></div>';
 }
-export function mountPaletteCanvases(root: PickerHost, ref: SketchRef | null): void {
+type ScrollBox = { scrollTop?: number; addEventListener?: (t: string, fn: () => void, o?: { passive: boolean }) => void };
+export function mountPaletteCanvases(root: PickerHost, ref: SketchRef | null, baked: BakeResult | null = null, savedScroll: PaletteScroll = D.defaultScroll, onScroll?: (next: PaletteScroll) => void): void {
+  const rec = root.querySelector('canvas[data-sb-pal-rec="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+  const rCtx = rec !== null && typeof rec.getContext === "function" ? rec.getContext("2d") : null;
+  if (rCtx !== null && baked !== null && baked.ok) {
+    drawThumb(rCtx, baked.baked, D.recThumbPx);
+  }
+  const cur = { ...savedScroll };
+  for (const key of ["ramp", "lock"] as const) {
+    const el = root.querySelector('[data-sb-' + key + '-list="1"]') as ScrollBox | null;
+    if (el === null || typeof el.scrollTop !== "number") continue;
+    el.scrollTop = cur[key];
+    el.addEventListener?.("scroll", () => {
+      if (el.scrollTop === undefined) return;
+      cur[key] = el.scrollTop;
+      onScroll?.({ ...cur });
+    }, { passive: true });
+  }
   if (ref === null) return;
   const pic = root.querySelector('canvas[data-sb-pal-pic="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
   const pCtx = pic !== null && typeof pic.getContext === "function" ? pic.getContext("2d") : null;
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index 56a2549..4aeb3d5 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -9,7 +9,7 @@ import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRe
 import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
 import { cancelRefDecode, decodeRefPixels, mountRef, refRowHtml, SB_REF_DEFAULTS, type SketchRef } from "./sketchbook-ref.ts";
 import { debugTabHtml, handleSketchKey, mountDebugCanvas, SB_DEBUG_DEFAULTS, tabBarHtml, type DebugPanelKey, type KeyEventLike, type KeyHost, type SketchTab } from "./sketchbook-debug.ts";
-import { drawGuideUnderlay, drawRampHighlight, mountPaletteCanvases, paletteTabHtml, SB_PALETTE_DEFAULTS } from "./sketchbook-palette.ts";
+import { copyTextWithFallback, copyToastText, drawGuideUnderlay, drawRampHighlight, formatCopyRamps, mountPaletteCanvases, paletteTabHtml, recipeUsedRamps, SB_PALETTE_DEFAULTS, type CopyEnv, type PaletteScroll } from "./sketchbook-palette.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
 export type { Canvas2DLike, DebugPanelKey, SketchRecipeItem, SketchTab };
@@ -21,10 +21,10 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; guideOn: boolean; selectedRamp: number | null; pulseChange: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; focusTab: boolean | "lock"; tab: SketchTab; debugPanel: DebugPanelKey; stageScroll: ScrollIntent; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; guideOn: boolean; selectedRamp: number | null; lockOpen: boolean; copyFallback: string | null; palScroll: PaletteScroll; pulseChange: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, pulseChange: false, roll: null, pickedSlot: null, rollNote: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, focusTab: false, tab: SB_DEBUG_DEFAULTS.defaultTab, debugPanel: SB_DEBUG_DEFAULTS.defaultPanel, stageScroll: SB_DEBUG_DEFAULTS.defaultScroll, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, lockOpen: SB_PALETTE_DEFAULTS.defaultLockOpen, copyFallback: null, palScroll: SB_PALETTE_DEFAULTS.defaultScroll, pulseChange: false, roll: null, pickedSlot: null, rollNote: null });
 type ClearedRef = { readonly ref: SketchRef; readonly guideOn: boolean; readonly selectedRamp: number | null };
 let state: SketchState = blankState();
 let refSeq = ZERO, clearedRef: ClearedRef | null = null;
@@ -156,6 +156,10 @@ export function sketchAct(act: string): { readonly closed: boolean; readonly toa
     state = { ...state, tab: "sketch", pulseChange: true };
     return { closed: false };
   }
+  if (act === "sb:pal:lock") {
+    state = { ...state, lockOpen: !state.lockOpen, focusTab: "lock" };
+    return { closed: false };
+  }
   if (act === "sb:pal:clear") {
     cancelRefDecode();
     refSeq += 1;
@@ -219,13 +223,20 @@ export function sketchApplyRef(next: SketchRef, token?: number): boolean {
     return false;
   }
   clearedRef = null;
-  state = { ...state, ref: next, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, toast: null };
+  state = { ...state, ref: next, refBusy: false, guideOn: SB_PALETTE_DEFAULTS.defaultGuide, selectedRamp: null, copyFallback: null, toast: null };
   return true;
 }
 export function sketchSetRef(name: string, px: RefPixels, token?: number): boolean {
   if (!state.open || (token !== undefined && token !== refSeq)) return false;
   return sketchApplyRef(decodeRefPixels(name, px), token);
 }
+export async function sketchCopyRamps(env?: CopyEnv): Promise<{ readonly toast: string | null; readonly method: Awaited<ReturnType<typeof copyTextWithFallback>> }> {
+  if (!state.open) return { toast: null, method: "inline" };
+  const text = formatCopyRamps(state.ref, recipeUsedRamps(state.item?.doc, state.params));
+  const method = await copyTextWithFallback(text, env);
+  state = { ...state, copyFallback: method === "inline" ? text : null };
+  return { toast: method === "inline" ? null : copyToastText(state.ref), method };
+}
 export function sketchRefError(message: string, token?: number): void {
   if (!state.open || (token !== undefined && token !== refSeq)) return;
   state = { ...state, refBusy: false, toast: message };
@@ -309,7 +320,9 @@ export function mountSketchCanvas(root: CanvasHost): void {
   if (state.tab === "debug") {
     mountDebugCanvas(root, state.baked, state.debugPanel);
   } else if (state.tab === "palette") {
-    mountPaletteCanvases(root, state.ref);
+    mountPaletteCanvases(root, state.ref, state.baked, state.palScroll, (next) => {
+      state = { ...state, palScroll: next };
+    });
   } else {
     if (state.baked !== null && state.baked.ok) {
       const el = root.querySelector('canvas[data-sb-canvas="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
@@ -333,8 +346,8 @@ export function mountSketchCanvas(root: CanvasHost): void {
     btn?.focus?.();
   }
   if (state.focusTab) {
+    const tab = root.querySelector(state.focusTab === "lock" ? 'button[data-act="sb:pal:lock"]' : '[role="tab"][aria-selected="true"]') as { focus?: () => void } | null;
     state = { ...state, focusTab: false };
-    const tab = root.querySelector('[role="tab"][aria-selected="true"]') as { focus?: () => void } | null;
     tab?.focus?.();
   }
 }
@@ -353,7 +366,7 @@ export function sketchSheet(): string {
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
   const sketchInner = '<section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage" data-sb-stage="1">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy, state.pulseChange) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div>';
-  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel) : state.tab === "palette" ? paletteTabHtml(state.ref, state.guideOn, state.selectedRamp) : sketchInner;
+  const panelInner = state.tab === "debug" ? debugTabHtml(state.item, baked, state.debugPanel) : state.tab === "palette" ? paletteTabHtml(state.ref, state.guideOn, state.selectedRamp, state.item, state.lockOpen, state.copyFallback, recipeUsedRamps(state.item.doc, state.params)) : sketchInner;
   const body = '<div class="sb-wrap">' + tabBarHtml(state.tab) + '<div class="sb-panel" role="tabpanel" id="sb-panel-' + state.tab + '" aria-labelledby="sb-tab-' + state.tab + '">' + panelInner + "</div></div>";
   const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
   return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
```
