# Step U-1a r1: Units List, Bottom Toast, Unit Sheet Home & Tabs, Stats Inline Reset

- **Step id:** `step-u-1a` (Phase 1b Maker Step `U-1a r1`, ChatA only)
- **Branch:** `step/u-1a-r1-chatA`
- **Hand-back:** `handback/step-u-1a/r1/HANDBACK.md`
- **Base:** `origin/main` `42ec10763c51d5d2c81cdeed61d4363075c0a3ec` (`FLOOR 1605`)

## Goal

Implement Phase 1b Maker Step `U-1a` from `docs/maker/master-plan-2026-12-23.md` (§2.2 and 1b.1 `U-1a`): full-row whole-card tap on the Units list, `•••` menu with `Edit` above `Delete`, solid bottom-anchored `Changed · Undo` toast with swipe-to-dismiss, Unit sheet home header and tabs (`Abilities` default, `Stats`), clean mobile Stats rows with inline `↺` reset through `MakerCommand` Undo/Redo, and scroll-position preservation across Apply/Add/edit re-renders. Bump `tests/FLOOR` from `1605` to `1609`.

### 1. Units list (`tools/maker/units.ts`, `tools/maker/app.css`)

- Whole card / full-row tap opens the Unit editor (`data-act="u:open:<id>"` on the card container as well as the inner `card-hit` button, while preserving the `class="card">${thumb("units")}` F1 thumbnail structure).
- No `>` chevron and no `"· Tap card to edit"` subtitle/hint.
- `•••` menu (`sess.mode === "menu"`) renders `Edit` (`data-act="u:open:<id>"` with `icon("edit")`) above `Delete` (`data-act="u:delete"`, `btn danger`), using existing `icon()` helpers (never literal `⋯` or `▶`).

### 2. Bottom `Changed · Undo` toast (`tools/maker/home.ts`, `tools/maker/studio.ts`, `tools/maker/app.css`)

- Anchor the toast at the bottom of the viewport above the safe-area inset with a solid hit-box (`pointer-events: auto`, `box-shadow: var(--sheet-shadow)`, `Undo` button `>= 48x48` CSS px).
- Swipe-to-dismiss (`toastSwipeDismiss(dx, dy)`, threshold `TOAST_SWIPE_PX = 28`) handles both `pointermove` and `pointerup` on `.toast` (outside `[data-act="undo"]`) and calls `syncToast()` without full DOM repaint.

### 3. Unit sheet home + tabs (`Abilities` default, `Stats`) + Stats rows with inline `↺` (`tools/maker/units.ts`, `tools/maker/home.ts`, `tools/maker/app.css`)

- Single top-level `section.sheet.studio` via `studioShell("unit", "u:back", name, ...)` — never nest `.sheet.studio` inside `.sheet.studio`.
- Compact unit home header (`.unit-head`) keeps the rename button (`data-act="u:rename"`, `icon("edit")`) and `Start from a role` button.
- Tabs (`.unit-tabs`, `role="tablist"`): `Abilities` (`data-act="u:tab:abilities"`, default active on `openUnit` / `u:open:`) and `Stats` (`data-act="u:tab:stats"`, switchable even in `readOnly`). Every tab button is `>= 48x44` CSS px. Zero `"Coming soon"` placeholders and zero dead `Art` tab.
- Stats rows (`.stat-row`): clean mobile stat card with label, live value (`data-val`), slider (`input.knob`), and inline `↺` reset button (`44x44` CSS px, `data-act="u:reset:<key>"`) when overridden (or `Default` tag when at default; live slider input swaps `[data-stat-def]` to `↺` in place).
- Unit edits, resets, and deletes record snapshots through `MakerCommand` (`recordEdit`, `undoEdit`, `redoEdit`, `canRedo` from `tools/maker/commands.ts`), emit the bottom `Changed · Undo` toast, support `u:undo` and `u:redo`, and keep the Unit sheet open when undoing an edit on a still-existing unit.

### 4. Scroll-position preservation on Apply/Add/edit (`tools/maker/studio.ts`, `tools/maker/home.ts`)

- Pure helpers `studioScrollKey`, `captureStudioScroll`, and `restoreStudioScroll` in `tools/maker/studio.ts` snapshot and restore `scrollTop` on `section.sheet.studio`, `.studio-body`, and `.studio-body > .body` around `mount()` in `home.ts`.
- Keyed by `data-studio`, `data-unit`, and `data-tab`, so Apply/Add/edit/reset on the same unit and tab preserves scroll position while switching tabs or opening another unit starts at the top.

## Out of scope / do not touch

- Deferred cleanly to `U-1b`: Preview-on-stage card and read-only `Art` tab.
- Deferred cleanly to `U-2a`: Abilities tab cards, bottom Add button, and picker restyle with Search on top.
- Deferred cleanly to `U-3`: Ability details, Reach pills, `7x7` grid, and full-bleed effect preview.
- Zero edits to `src/`, `tools/play-stage/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).
- Zero raw colours outside `tools/maker/tokens.css`, zero literal `⋯` or `▶` in `tools/maker/*.ts`, zero `kind ===` in `tools/maker/*.ts`, zero schema bumps, zero new dependencies.

## Decisions

- Keeping `class="card">${thumb("units")}` with `data-act="u:open:<id>"` on the card container gives true whole-card / thumbnail tap-to-open while preserving the F1 card-thumbnail contract untouched.
- Appending new CSS rules at the end of `tools/maker/app.css` preserves every existing toast and layout rule tested by `s1-sweep-touch-blank.test.ts` and `m1-1m-dock-studios-bugs.test.ts`.
- Pure scroll-preservation and toast-swipe helpers live in `tools/maker/studio.ts` so they are directly unit-tested without triggering `home.ts` browser boot.
- Trial verification: `1609/1609` green (`FLOOR 1609`), `3/3` sequential `b2s` smokes PASS, and live headless Chrome verification across `360x800@3`, `360x800@1`, and `390x844@3` passed with `0` overlap, `0` overflow, all visible buttons `>= 44x44`, and `0` console/page errors.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `bc53f50fc41001b15824b185907439c81465770d` |
| `tests/editor/u1a-unit-sheet.test.ts` | new | 103 | `11822d6828884290c5e27beff5ea877766a8ce33` |
| `tools/maker/app.css` | update | 234 | `d7af626ec66a826075dbb996e2bf6a3d8983616b` |
| `tools/maker/home.ts` | update | 802 | `699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b` |
| `tools/maker/studio.ts` | update | 90 | `598139b390291790c5679eceab524a818b2c9fa9` |
| `tools/maker/units.ts` | update | 291 | `b5285ab34af47bac607d62ec17b92fb033a9408a` |

**Done means:**
- `bash scripts/step-size.sh 42ec10763c51d5d2c81cdeed61d4363075c0a3ec` <= `350` target, hard cap `400` (trial `341` changed lines, `+304 -37`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0 with no output.
- `TMPDIR=/tmp npm run green` exits 0 (`1609 pass / 0 fail`, `FLOOR 1609`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/editor/u1a-unit-sheet.test.ts` passes `4/4`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live mobile layout check (`360x800` & `390x844` DPR 3): all visible buttons `>= 44x44`, `0` overlap, `0` horizontal overflow, single non-nested `section.sheet.studio`, `0` console/page errors.
- `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the 6 permanent pins show no diff.

## Base

- Build on main `42ec10763c51d5d2c81cdeed61d4363075c0a3ec` (`FLOOR 1605`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-u-1a.md`. Never build on a later main that has other work.
- Branch `step/u-1a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `722480ef` on `42ec1076`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index f1c7d2b..bc53f50 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1605
+1609
diff --git a/tests/editor/u1a-unit-sheet.test.ts b/tests/editor/u1a-unit-sheet.test.ts
new file mode 100644
index 0000000..11822d6
--- /dev/null
+++ b/tests/editor/u1a-unit-sheet.test.ts
@@ -0,0 +1,103 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix } from "../../src/editor/project/home.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { captureStudioScroll, restoreStudioScroll, toastSwipeDismiss, TOAST_SWIPE_PX, type ScrollNode } from "../../tools/maker/studio.ts";
+import { bindUnits, openUnit, unitCanRedo, unitClick, unitEditing, unitPage, unitSheet, unitTab, unitTail } from "../../tools/maker/units.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const KNIGHT = "unit_01JDAN00000000000000000001";
+const ZERO = 0;
+
+function walk(dir: string, base = ""): Record<string, string> {
+  const out: Record<string, string> = {};
+  for (const name of readdirSync(dir)) {
+    const full = join(dir, name);
+    const next = base === "" ? name : `${base}/${name}`;
+    Object.assign(out, statSync(full).isDirectory() ? walk(full, next) : { [next]: readFileSync(full, "utf8") });
+  }
+  return out;
+}
+
+const DEMO = walk(join(root, "data/templates/demo.tileproj"));
+
+async function seededIo() {
+  const store = memoryStore();
+  for (const [rel, text] of Object.entries(DEMO)) {
+    await store.write(`${prefix("proj_u1a")}${rel}`, text);
+  }
+  return { store, id: "proj_u1a", now: "2026-12-25T23:00:00Z", bytes: (): Uint8Array => new Uint8Array(16).fill(3) };
+}
+
+test("U-1a Units list: whole-card tap, no chevron or Tap card to edit, menu puts Edit above Delete", async () => {
+  bindUnits("u1a-list");
+  const tail = unitTail(DEMO, false);
+  assert.match(tail, /<div data-act="u:open:[^"]+" class="card"><span class="thumb"/);
+  assert.equal(tail.includes("Tap card to edit") || tail.includes("M9 6l6 6-6 6"), false);
+  const io = await seededIo();
+  const host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
+  await unitClick(`u:menu:${KNIGHT}`, host, io);
+  const menu = unitSheet();
+  assert.ok(menu.indexOf(`data-act="u:open:${KNIGHT}"`) >= ZERO && menu.indexOf('data-act="u:delete"') > menu.indexOf(`data-act="u:open:${KNIGHT}"`));
+  await unitClick(`u:open:${KNIGHT}`, host, io);
+  assert.equal(unitEditing() && unitSheet() === "", true);
+});
+
+test("U-1a Unit sheet: Abilities default, Stats switches in readOnly, single sheet, zero Coming soon", async () => {
+  bindUnits("u1a-tabs");
+  openUnit(KNIGHT);
+  assert.equal(unitTab(), "abilities");
+  const abilHtml = unitPage(DEMO, false, null);
+  assert.equal([...abilHtml.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
+  assert.ok(abilHtml.includes('aria-selected="true" data-act="u:tab:abilities"'));
+  assert.equal(abilHtml.includes("Coming soon") || abilHtml.includes('data-act="u:tab:art"') || abilHtml.includes('class="stat-row"'), false);
+  await unitClick("u:tab:stats", { files: DEMO, rev: 1, readOnly: true, dirty: false }, await seededIo());
+  assert.equal(unitTab(), "stats");
+  const statHtml = unitPage(DEMO, false, null);
+  assert.ok(statHtml.includes('aria-selected="true" data-act="u:tab:stats"') && statHtml.includes('class="stat-row"'));
+});
+
+test("U-1a Stats inline reset: ↺ resets via MakerCommand Undo/Redo and emits Changed · Undo", async () => {
+  bindUnits("u1a-stats");
+  openUnit(KNIGHT);
+  const io = await seededIo();
+  let host = { files: DEMO, rev: 1, readOnly: false, dirty: false };
+  await unitClick("u:tab:stats", host, io);
+  const setHit = await unitClick("u:stat:unit_hp:18", host, io);
+  assert.equal(setHit.toast, "Changed · Undo");
+  host = { files: setHit.files, rev: setHit.rev, readOnly: false, dirty: setHit.dirty };
+  assert.ok(unitPage(host.files, false, null).includes('data-act="u:reset:unit_hp"') && unitPage(host.files, false, null).includes(">↺</button>"));
+  const resetHit = await unitClick("u:reset:unit_hp", host, io);
+  assert.equal(resetHit.toast, "Changed · Undo");
+  host = { files: resetHit.files, rev: resetHit.rev, readOnly: false, dirty: resetHit.dirty };
+  assert.equal(unitPage(host.files, false, null).includes('data-act="u:reset:unit_hp"'), false);
+  const undoHit = await unitClick("u:undo", host, io);
+  assert.equal(unitEditing() && unitCanRedo(), true);
+  assert.ok(unitPage(undoHit.files, false, null).includes('data-act="u:reset:unit_hp"'));
+  const redoHit = await unitClick("u:redo", { files: undoHit.files, rev: undoHit.rev, readOnly: false, dirty: undoHit.dirty }, io);
+  assert.equal(redoHit.toast, "Changed · Undo");
+  assert.equal(unitPage(redoHit.files, false, null).includes('data-act="u:reset:unit_hp"'), false);
+});
+
+test("U-1a Bottom toast & scroll preservation: solid hit-box, swipe threshold, scrollTop kept on edit", () => {
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  assert.ok(css.includes(".toast { pointer-events: auto;") && css.includes("bottom: calc(16px + env(safe-area-inset-bottom));"));
+  assert.ok(home.includes("toastSwipeDismiss(") && home.includes("syncToast()"));
+  assert.equal(toastSwipeDismiss(10, 8), false);
+  assert.equal(toastSwipeDismiss(TOAST_SWIPE_PX, ZERO) && toastSwipeDismiss(-TOAST_SWIPE_PX, ZERO) && toastSwipeDismiss(ZERO, TOAST_SWIPE_PX), true);
+  const makeTree = (unit: string, tab: string, innerTop: number): { root: ScrollNode; inner: ScrollNode } => {
+    const inner: ScrollNode = { scrollTop: innerTop, getAttribute: (k) => (k === "data-unit" ? unit : k === "data-tab" ? tab : null) };
+    const body: ScrollNode = { scrollTop: ZERO };
+    const sheet: ScrollNode = { scrollTop: ZERO, getAttribute: (k) => (k === "data-studio" ? "unit" : null), querySelector: (sel) => (sel === ".studio-body" ? body : sel === ".studio-body > .body" ? inner : null) };
+    return { root: { scrollTop: ZERO, querySelector: (sel) => (sel === "section.sheet.studio" ? sheet : null) }, inner };
+  };
+  const snap = captureStudioScroll(makeTree(KNIGHT, "abilities", 210).root);
+  const same = makeTree(KNIGHT, "abilities", ZERO);
+  assert.equal(restoreStudioScroll(same.root, snap) && same.inner.scrollTop === 210, true);
+  const other = makeTree(KNIGHT, "stats", ZERO);
+  assert.equal(restoreStudioScroll(other.root, snap) === false && other.inner.scrollTop === ZERO, true);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 7b2af43..d7af626 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -217,3 +217,18 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .app:has(.toast.above) .studio-scrim > .sheet.studio { padding-bottom: calc(96px + env(safe-area-inset-bottom)); box-sizing: border-box; }
 .app:has(.tool-sheet.tray-min) .toast:not(.above) { bottom: calc(154px + env(safe-area-inset-bottom)); }
 .app:has(.scrim:not(.studio-scrim)) .toast:not(.above), .app:has(.tool-sheet:not(.tray-min)) .toast:not(.above) { top: calc(12px + env(safe-area-inset-top)); bottom: auto; }
+
+/* U-1a: Units list full-row card hit-box, Unit sheet home & tabs, Stats rows with inline reset, solid bottom toast. */
+.card[data-act] { cursor: pointer; }
+.unit-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
+.unit-name-btn { flex: 1; min-width: 140px; text-align: left; display: inline-flex; align-items: center; gap: 6px; }
+.unit-tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
+.unit-tab { min-height: 48px; min-width: 44px; padding: 0 12px; border-radius: 12px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); font-weight: 700; }
+.unit-tab[aria-selected="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
+.stat-row { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: var(--radius); background: var(--surface); border: 1px solid var(--line); }
+.stat-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; }
+.stat-label { font-weight: 700; font-size: 0.92rem; color: var(--ink); }
+.stat-meta { display: inline-flex; align-items: center; gap: 8px; }
+.stat-val { font-weight: 700; font-size: 0.95rem; color: var(--ink); min-width: 24px; text-align: right; }
+.stat-reset { min-width: 44px; min-height: 44px; width: 44px; height: 44px; font-size: 1.15rem; }
+.toast { pointer-events: auto; box-shadow: var(--sheet-shadow); }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 60441c4..699dc8f 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -24,7 +24,7 @@ import { browserDriver } from "./fx-strip.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell, stageRadialTap } from "./stage.ts";
 import { DOCK_H, EDGE_PAD, RADIAL_REACH, clampRing } from "./radial.ts";
 import type { SpriteBox } from "./hit-test.ts";
-import { forgetMount, mountHtml, noteHtml, studioBack, studioOpen } from "./studio.ts";
+import { captureStudioScroll, forgetMount, mountHtml, noteHtml, restoreStudioScroll, studioBack, studioOpen, toastSwipeDismiss } from "./studio.ts";
 import { applyTheme, railShut, readTheme, setTheme, settingsPage } from "./rail.ts";
 import { dropStage, keptStage, patchStage, type Node as PatchNode } from "./grid-patch.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
@@ -168,7 +168,9 @@ function paint(): void {
     const edit = unitEditing() ? `<div class="scrim studio-scrim">${unitPage(state.files, state.readOnly, state.banner)}</div>` : "";
     const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
+    const scrollSnap = captureStudioScroll(root);
     mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
+    restoreStudioScroll(root, scrollSnap);
     applyCamera(root, state.stageId);
     placeRadial(root);
     mountPreview(root, browserDriver);
@@ -379,8 +381,17 @@ async function run(act: string): Promise<void> {
     if (act.startsWith("u:stat:") && hit.banner === null && !hadBanner && typeof hit.shown === "string") {
       const key = act.split(":")[2] ?? "", span = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-val="${key}"]`) : null;
       if (span !== null) span.textContent = hit.shown;
-      const sib = span?.nextElementSibling;
-      if (sib instanceof HTMLElement && sib.tagName === "P" && sib.textContent === "Same as army") { const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn ghost"; btn.setAttribute("data-act", `u:reset:${key}`); btn.textContent = "Reset"; sib.replaceWith(btn); }
+      const defTag = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-stat-def="${key}"]`) : null;
+      if (defTag instanceof HTMLElement) {
+        const label = document.querySelector(`label[for="k-${key}"]`)?.textContent ?? key;
+        const btn = document.createElement("button");
+        btn.type = "button";
+        btn.className = "btn ghost icon stat-reset";
+        btn.setAttribute("data-act", `u:reset:${key}`);
+        btn.setAttribute("aria-label", `Reset ${label}`);
+        btn.textContent = "↺";
+        defTag.replaceWith(btn);
+      }
       syncToast();
       return;
     }
@@ -604,22 +615,26 @@ document.querySelector("#app")?.addEventListener("wheel", (ev) => {
   const box = got.body.getBoundingClientRect(), cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
   showCam(got.grid, zoomAt(cam, Math.exp(-w.deltaY / 400), w.clientX - box.left, w.clientY - box.top, got.view));
 }, { passive: false });
-const CLEAN_TAP_PX = 12, TOAST_SWIPE_PX = 28;
+const CLEAN_TAP_PX = 12;
 let toastDrag: { id: number; x: number; y: number } | null = null;
 function toastPointer(ev: PointerEvent): void {
   if (ev.type === "pointerdown") {
-    if (state.toast === null || !(ev.target instanceof Element) || ev.target.closest(".toast") === null || ev.target.closest("[data-act='undo']") !== null) return;
+    if (state.toast === null || !(ev.target instanceof Element) || ev.target.closest(".toast") === null || ev.target.closest("[data-act='undo']") !== null) {
+      return;
+    }
     toastDrag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
     return;
   }
-  if (toastDrag === null || ev.pointerId !== toastDrag.id) return;
-  if (ev.type === "pointermove" && Math.hypot(ev.clientX - toastDrag.x, ev.clientY - toastDrag.y) >= TOAST_SWIPE_PX) {
+  if (toastDrag === null || ev.pointerId !== toastDrag.id) {
+    return;
+  }
+  if ((ev.type === "pointermove" || ev.type === "pointerup") && toastSwipeDismiss(ev.clientX - toastDrag.x, ev.clientY - toastDrag.y)) {
     toastDrag = null;
     window.clearTimeout(timer);
     state.toast = null;
     state.undo = null;
     swallowClick = true;
-    paint();
+    syncToast();
     return;
   }
   if (ev.type !== "pointermove") {
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index 53ad68f..598139b 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -51,3 +51,40 @@ export function forgetMount(): void {
 export function noteHtml(html: string): void {
   lastHtml = html;
 }
+
+export type ScrollSnap = { readonly key: string; readonly top: number; readonly body: number; readonly inner: number };
+export type ScrollNode = { scrollTop: number; getAttribute?: (name: string) => string | null; querySelector?: (sel: string) => ScrollNode | null };
+const NO_ATTR = "";
+const TOP_SCROLL = 0;
+export const TOAST_SWIPE_PX = 28;
+export const toastSwipeDismiss = (dx: number, dy: number): boolean => Math.hypot(dx, dy) >= TOAST_SWIPE_PX;
+export function studioScrollKey(root: ScrollNode): string | null {
+  const sheet = root.querySelector?.("section.sheet.studio") ?? null;
+  if (sheet === null) return null;
+  const kind = sheet.getAttribute?.("data-studio") ?? NO_ATTR;
+  const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
+  return `${kind}|${inner?.getAttribute?.("data-unit") ?? NO_ATTR}|${inner?.getAttribute?.("data-tab") ?? NO_ATTR}`;
+}
+export function captureStudioScroll(root: ScrollNode): ScrollSnap | null {
+  const key = studioScrollKey(root);
+  const sheet = key === null ? null : (root.querySelector?.("section.sheet.studio") ?? null);
+  if (key === null || sheet === null) return null;
+  const body = sheet.querySelector?.(".studio-body") ?? null;
+  const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
+  return { key, top: sheet.scrollTop, body: body?.scrollTop ?? TOP_SCROLL, inner: inner?.scrollTop ?? TOP_SCROLL };
+}
+export function restoreStudioScroll(root: ScrollNode, snap: ScrollSnap | null): boolean {
+  if (snap === null || studioScrollKey(root) !== snap.key) return false;
+  const sheet = root.querySelector?.("section.sheet.studio") ?? null;
+  if (sheet === null) return false;
+  const body = sheet.querySelector?.(".studio-body") ?? null;
+  const inner = sheet.querySelector?.(".studio-body > .body") ?? null;
+  sheet.scrollTop = snap.top;
+  if (body !== null) {
+    body.scrollTop = snap.body;
+  }
+  if (inner !== null) {
+    inner.scrollTop = snap.inner;
+  }
+  return true;
+}
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index c64dde4..b5285ab 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -1,5 +1,6 @@
 import { abilityAct, abilityOpen, abilityShut, abilityView, type AbilityPlay } from "./ability-panel.ts";
 import { icon, thumb } from "./icons.ts";
+import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
 import { studioShell } from "./studio.ts";
 import { addClick, addShut } from "./add-ability.ts";
 import { planSave } from "../../src/editor/project/save.ts";
@@ -8,24 +9,40 @@ import { applyRole, deleteUnit, newUnit, renameUnit, resetStat, setStat, shown,
 import { onTeam, setTeam } from "../../src/editor/unit/team.ts";
 import { parseProject } from "./project-files.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
-import { knobWidget, seg, type KnobSpec } from "./widgets.ts";
+import { seg, type KnobSpec } from "./widgets.ts";
 import { esc } from "./html.ts";
 type Obj = Record<string, unknown>;
 type DocText = Readonly<Record<string, string>>;
 type Snap = { readonly files: DocText; readonly hidden: readonly string[] };
-type Sess = { project: string; mode: "add" | "rename" | "role" | "menu" | "note" | "edit" | null; unit: string; name: string; hint: string; lines: string[]; hidden: string[]; stack: Snap[] };
+export type UnitTab = "abilities" | "stats";
+type Sess = { project: string; mode: "add" | "rename" | "role" | "menu" | "note" | "edit" | null; tab: UnitTab; unit: string; name: string; hint: string; lines: string[]; hidden: string[]; stack: unknown[]; redo: Edit[] };
 type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
 export type UnitHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly toast?: string | null; readonly shown?: string; readonly play?: AbilityPlay };
 export type UnitIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
-const blank = (project: string): Sess => ({ project, mode: null, unit: "", name: "", hint: "", lines: [], hidden: [], stack: [] });
+const DEFAULT_TAB: UnitTab = "abilities";
+const RESET_GLYPH = "↺";
+const blank = (project: string): Sess => ({ project, mode: null, tab: DEFAULT_TAB, unit: "", name: "", hint: "", lines: [], hidden: [], stack: [], redo: [] });
 let sess: Sess = blank(""), skel: Obj | null = null;
 export function rememberUnit(doc: unknown): void { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
 export function bindUnits(id: string): void { if (sess.project !== id) sess = blank(id); }
 export function unitLine(value: string): void { sess.name = value; }
 export function unitEditing(): boolean { return sess.mode === "edit" || sess.mode === "rename" || sess.mode === "role"; }
-export function openUnit(id: string): void { abilityShut(); addShut(); sess.unit = id; sess.mode = "edit"; sess.hint = ""; }
+export function unitTab(): UnitTab {
+  return sess.tab;
+}
+export function unitCanRedo(): boolean {
+  return canRedo(sess);
+}
+export function openUnit(id: string): void {
+  abilityShut();
+  addShut();
+  sess.unit = id;
+  sess.mode = "edit";
+  sess.tab = DEFAULT_TAB;
+  sess.hint = "";
+}
 function bagOf(files: DocText): Record<string, Obj> | null {
   const got = parseProject(files); if (!got.ok) return null; const bag: Record<string, Obj> = {};
   for (const [path, doc] of Object.entries(got.files)) if (isObj(doc)) bag[path] = doc; return bag;
@@ -67,24 +84,47 @@ function specOf(knob: Obj): KnobSpec | null {
 }
 function ownNum(unit: Obj, key: string): number | null { const stats = isObj(unit["stats"]) ? unit["stats"] : null, bag = stats === null ? undefined : stats[key]; return isObj(bag) && typeof bag["value"] === "number" ? bag["value"] : null; }
 const kept = (host: Host): UnitHit => ({ files: host.files, rev: host.rev, banner: null, dirty: host.dirty });
-async function save(io: UnitIo, host: Host, before: Record<string, Obj>, after: Record<string, Obj>, toast: string, slice = ""): Promise<UnitHit> {
-  const prev = sess.stack; sess.stack = [{ files: host.files, hidden: [...sess.hidden] }];
+async function save(io: UnitIo, host: Host, before: Record<string, Obj>, after: Record<string, Obj>, toast: string, slice = "", label = "Edit unit"): Promise<UnitHit> {
+  const prevStack = [...sess.stack];
+  const prevRedo = [...sess.redo];
+  recordEdit(sess, { files: host.files, hidden: [...sess.hidden] } satisfies Snap, label);
   const wrote = await commit(io, host.files, host.rev, texts(host.files, before, after, slice));
-  if (!wrote.ok) { sess.stack = prev; return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true }; }
+  if (!wrote.ok) {
+    sess.stack = prevStack;
+    sess.redo = prevRedo;
+    return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true };
+  }
   return { files: wrote.files, rev: wrote.rev, banner: null, dirty: false, toast };
 }
 function unitDoc(bag: Record<string, Obj>, id: string): { readonly path: string; readonly doc: Obj } | null {
   const path = `units/${id}.json`, doc = bag[path]; return isObj(doc) ? { path, doc } : null;
 }
-function statBlock(unit: Obj, knob: Obj, army: Obj | null): string {
-  const spec = specOf(knob); if (spec === null || spec.type !== "slider") return "";
-  const own = ownNum(unit, spec.id), armyValue = armyNum(army, knob), shownValue = own ?? armyValue; if (shownValue === null) return "";
-  const reset = own === null ? `<p class="sub">Same as army</p>` : `<button type="button" class="btn ghost" data-act="u:reset:${esc(spec.id)}">Reset</button>`;
-  return `${knobWidget({ ...spec, min: spec.min ?? null, max: spec.max ?? null, step: spec.step ?? null }, shownValue)}${reset}`;
+function statBlock(unit: Obj, knob: Obj, army: Obj | null, readOnly: boolean): string {
+  const spec = specOf(knob);
+  if (spec === null || spec.type !== "slider") {
+    return "";
+  }
+  const own = ownNum(unit, spec.id);
+  const armyValue = armyNum(army, knob);
+  const shownValue = own ?? armyValue;
+  if (shownValue === null) {
+    return "";
+  }
+  const id = esc(spec.id);
+  const label = esc(spec.label);
+  const min = typeof spec.min === "number" ? String(spec.min) : "";
+  const max = typeof spec.max === "number" ? String(spec.max) : "";
+  const step = typeof spec.step === "number" ? String(spec.step) : "1";
+  const val = esc(String(shownValue));
+  const reset = own === null || readOnly
+    ? `<span class="sub stat-def" data-stat-def="${id}">Default</span>`
+    : `<button type="button" class="btn ghost icon stat-reset" data-act="u:reset:${id}" aria-label="Reset ${label}">${RESET_GLYPH}</button>`;
+  const range = `<input id="k-${id}" class="knob" type="range" min="${esc(min)}" max="${esc(max)}" step="${esc(step)}" value="${val}" data-knob="${id}" aria-label="${label}"${readOnly ? " disabled" : ""}>`;
+  return `<div class="stat-row" data-stat-row="${id}"><div class="stat-head"><label class="stat-label" for="k-${id}">${label}</label><span class="stat-meta"><span class="stat-val" data-val="${id}">${val}</span>${reset}</span></div>${range}</div>`;
 }
 export function unitTail(files: DocText, readOnly: boolean): string {
   const bag = bagOf(files); if (bag === null) return "";
-  const cards = shown(bag, sess.hidden).map((row) => `<div class="card">${thumb("units")}<button type="button" class="grow card-hit" data-act="u:open:${esc(row.id)}"><span class="name">${esc(row.name)}</span></button>${readOnly ? "" : `<button type="button" class="btn icon" data-act="u:menu:${esc(row.id)}" aria-label="Menu ${esc(row.name)}">${icon("more")}</button>`}</div>`).join("");
+  const cards = shown(bag, sess.hidden).map((row) => `<div data-act="u:open:${esc(row.id)}" class="card">${thumb("units")}<button type="button" class="grow card-hit" data-act="u:open:${esc(row.id)}"><span class="name">${esc(row.name)}</span></button>${readOnly ? "" : `<button type="button" class="btn icon" data-act="u:menu:${esc(row.id)}" aria-label="Menu ${esc(row.name)}">${icon("more")}</button>`}</div>`).join("");
   const add = readOnly ? "" : `<button type="button" class="btn ghost stage-row" data-act="u:add">${icon("plus")}Add unit</button>`;
   return `<h2>Units</h2>${cards}${add}`;
 }
@@ -99,30 +139,72 @@ function sheet(): string {
   const close = `<button type="button" class="btn ghost" data-act="u:close">Close</button>`;
   if (sess.mode === "note") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Can't delete</h2>${sess.lines.map((line) => `<p>${esc(line)}</p>`).join("")}${close}</div></div>`;
   if (sess.mode === "add" || sess.mode === "rename") return `<div class="scrim"><div class="sheet" role="dialog"><h2>${sess.mode === "add" ? "Unit name" : "Rename"}</h2><input class="name-field" data-unit value="${esc(sess.name)}" aria-label="Unit name"><p class="hint">${esc(sess.hint || "1-40 characters")}</p><button type="button" class="btn primary" data-act="${sess.mode === "add" ? "u:create" : "u:save-name"}">${sess.mode === "add" ? "Add" : `${icon("save")}Save`}</button>${close}</div></div>`;
-  if (sess.mode === "menu") return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(sess.name || "Unit")}</h2><button type="button" class="btn danger" data-act="u:delete">Delete</button>${close}</div></div>`;
+  if (sess.mode === "menu") {
+    return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(sess.name || "Unit")}</h2><button type="button" class="btn ghost" data-act="u:open:${esc(sess.unit)}">${icon("edit")}Edit</button><button type="button" class="btn danger" data-act="u:delete">Delete</button>${close}</div></div>`;
+  }
   return "";
 }
 export function unitSheet(): string { return sess.mode === "add" || sess.mode === "menu" || sess.mode === "note" ? sheet() : ""; }
 export function unitPage(files: DocText, readOnly: boolean, banner: string | null): string {
-  const bag = bagOf(files), hit = bag === null ? null : unitDoc(bag, sess.unit); if (bag === null || hit === null) return "";
-  const { knobs, presets, army } = roster(bag), roles = rolesOf(knobs, presets), name = typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit";
-  const stats = knobs.filter((knob) => knob["per_unit"] === true && knob["type"] === "slider").map((knob) => statBlock(hit.doc, knob, army)).join("");
+  const bag = bagOf(files);
+  const hit = bag === null ? null : unitDoc(bag, sess.unit);
+  if (bag === null || hit === null) {
+    return "";
+  }
+  const { knobs, presets, army } = roster(bag);
+  const roles = rolesOf(knobs, presets);
+  const name = typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit";
+  const stats = knobs.filter((knob) => knob["per_unit"] === true && knob["type"] === "slider").map((knob) => statBlock(hit.doc, knob, army, readOnly)).join("");
   const team = readOnly ? "" : `${seg("On your team", onTeam(bag, sess.unit), "t:team")}<p class="sub">Starts on your team's start tiles, in this order.</p>`;
   const abilities = abilityView(bag, hit.doc, readOnly);
   const roleBtn = readOnly || roles.length === 0 ? "" : `<button type="button" class="btn ghost" data-act="u:role">Start from a role</button>`;
   const roleSheet = sess.mode !== "role" ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>Start from a role</h2>${roles.map((role) => `<button type="button" class="btn ghost" data-act="u:apply:${esc(role.id)}">${esc(role.label)}</button>`).join("")}<button type="button" class="btn ghost" data-act="u:close">Close</button></div></div>`;
   const note = banner === null ? "" : `<p class="banner bad" role="alert">${esc(banner)}</p>`;
-  const rename = readOnly ? "" : `<p class="sub">Name</p><button type="button" class="btn ghost" data-act="u:rename">${icon("edit")}${esc(name)}</button>`;
-  return studioShell("unit", "u:back", name, `<div class="body">${note}${rename}${roleBtn}${stats}${team}${abilities}</div>`) + (sess.mode === "rename" ? sheet() : "") + roleSheet;
+  const rename = readOnly ? "" : `<button type="button" class="btn ghost unit-name-btn" data-act="u:rename">${icon("edit")}${esc(name)}</button>`;
+  const head = rename === "" && roleBtn === "" ? "" : `<div class="unit-head">${rename}${roleBtn}</div>`;
+  const tabs = `<div class="unit-tabs" role="tablist" aria-label="Unit sections"><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "abilities" ? "true" : "false"}" data-act="u:tab:abilities">Abilities</button><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "stats" ? "true" : "false"}" data-act="u:tab:stats">Stats</button></div>`;
+  const panel = sess.tab === "abilities" ? abilities : `${stats}${team}`;
+  return studioShell("unit", "u:back", name, `<div class="body" data-unit="${esc(sess.unit)}" data-tab="${sess.tab}">${note}${head}${tabs}${panel}</div>`) + (sess.mode === "rename" ? sheet() : "") + roleSheet;
 }
-async function undo(io: UnitIo, host: Host): Promise<UnitHit> {
-  const snap = sess.stack.pop(); if (snap === undefined) return { ...kept(host), toast: null };
-  const next: Record<string, string> = { ...host.files }; for (const [path, text] of Object.entries(snap.files)) next[path] = text;
+async function applySnap(io: UnitIo, host: Host, snap: Snap, prevStack: unknown[], prevRedo: Edit[], toast: string | null): Promise<UnitHit> {
+  const next: Record<string, string> = { ...host.files };
+  for (const [path, text] of Object.entries(snap.files)) {
+    next[path] = text;
+  }
   const wrote = await commit(io, host.files, host.rev, next);
-  if (!wrote.ok) { sess.stack = [snap]; return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true }; }
+  if (!wrote.ok) {
+    sess.stack = prevStack;
+    sess.redo = prevRedo;
+    return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true };
+  }
   sess.hidden = [...snap.hidden];
-  for (const path of Object.keys(host.files)) if (snap.files[path] === undefined && path.startsWith("units/") && path.endsWith(".json")) sess.hidden.push(path.slice("units/".length, -".json".length));
-  sess.mode = null; sess.lines = []; return { files: wrote.files, rev: wrote.rev, banner: null, dirty: false, toast: null };
+  for (const path of Object.keys(host.files)) {
+    if (snap.files[path] === undefined && path.startsWith("units/") && path.endsWith(".json")) {
+      sess.hidden.push(path.slice("units/".length, -".json".length));
+    }
+  }
+  const stay = sess.mode === "edit" && snap.files[`units/${sess.unit}.json`] !== undefined && !sess.hidden.includes(sess.unit);
+  sess.mode = stay ? "edit" : null;
+  sess.lines = [];
+  return { files: wrote.files, rev: wrote.rev, banner: null, dirty: false, toast };
+}
+async function undo(io: UnitIo, host: Host): Promise<UnitHit> {
+  const prevStack = [...sess.stack];
+  const prevRedo = [...sess.redo];
+  const snap = undoEdit(sess, { files: host.files, hidden: [...sess.hidden] } satisfies Snap) as Snap | null;
+  if (snap === null) {
+    return { ...kept(host), toast: null };
+  }
+  return applySnap(io, host, snap, prevStack, prevRedo, null);
+}
+async function redo(io: UnitIo, host: Host): Promise<UnitHit> {
+  const prevStack = [...sess.stack];
+  const prevRedo = [...sess.redo];
+  const snap = redoEdit(sess) as Snap | null;
+  if (snap === null) {
+    return kept(host);
+  }
+  return applySnap(io, host, snap, prevStack, prevRedo, "Changed · Undo");
 }
 function clamp(knob: Obj, value: number): number {
   const min = typeof knob["min"] === "number" ? knob["min"] : value, max = typeof knob["max"] === "number" ? knob["max"] : value, step = typeof knob["step"] === "number" && knob["step"] > 0 ? knob["step"] : 1;
@@ -131,7 +213,16 @@ function clamp(knob: Obj, value: number): number {
 export async function unitClick(act: string, host: Host, io: UnitIo): Promise<UnitHit> {
   if (act === "u:close") { sess.mode = sess.mode === "rename" || sess.mode === "role" ? "edit" : null; sess.hint = ""; sess.lines = []; return kept(host); }
   if (act === "u:back") { sess.mode = null; sess.hint = ""; addShut(); return kept(host); }
-  if (act === "u:undo") return undo(io, host);
+  if (act === "u:tab:abilities" || act === "u:tab:stats") {
+    sess.tab = act === "u:tab:stats" ? "stats" : "abilities";
+    return kept(host);
+  }
+  if (act === "u:undo") {
+    return undo(io, host);
+  }
+  if (act === "u:redo") {
+    return redo(io, host);
+  }
   if (host.readOnly) return { ...kept(host), banner: "Made with a newer TileEngine. Open only." };
   if (act.startsWith("a:") || act.startsWith("k:") || act.startsWith("g:")) {
     const live = bagOf(host.files); if (live === null) return { ...kept(host), banner: "Can't open this project" };
@@ -152,7 +243,10 @@ export async function unitClick(act: string, host: Host, io: UnitIo): Promise<Un
   if (act === "u:add") { sess.mode = "add"; sess.name = "New unit"; sess.hint = ""; return kept(host); }
   if (act === "u:role") { sess.mode = "role"; return kept(host); }
   if (act === "u:rename") { const bag = bagOf(host.files), hit = bag === null ? null : unitDoc(bag, sess.unit); sess.name = hit !== null && typeof hit.doc["name"] === "string" ? hit.doc["name"] : ""; sess.hint = ""; sess.mode = "rename"; return kept(host); }
-  if (act.startsWith("u:open:")) { abilityShut(); addShut(); sess.unit = act.slice(7); sess.mode = "edit"; sess.hint = ""; return kept(host); }
+  if (act.startsWith("u:open:")) {
+    openUnit(act.slice(7));
+    return kept(host);
+  }
   if (act.startsWith("u:menu:")) { const bag = bagOf(host.files), id = act.slice(7), hit = bag === null ? null : unitDoc(bag, id); sess.unit = id; sess.name = hit !== null && typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit"; sess.mode = "menu"; return kept(host); }
   const bag = bagOf(host.files); if (bag === null) return { ...kept(host), banner: "Can't open this project" };
   if (act === "u:create" || act === "u:save-name") {
@@ -170,7 +264,10 @@ export async function unitClick(act: string, host: Host, io: UnitIo): Promise<Un
   }
   if (act === "u:delete") {
     const got = deleteUnit(bag, sess.unit); if (!got.ok) { sess.mode = "note"; sess.lines = [...got.reasons]; return kept(host); }
-    sess.stack = [{ files: host.files, hidden: [...sess.hidden] }]; sess.hidden = [...sess.hidden, sess.unit]; sess.mode = null; sess.lines = [];
+    recordEdit(sess, { files: host.files, hidden: [...sess.hidden] } satisfies Snap, "Delete unit");
+    sess.hidden = [...sess.hidden, sess.unit];
+    sess.mode = null;
+    sess.lines = [];
     return { ...kept(host), toast: "Deleted · Undo" };
   }
   const cur = unitDoc(bag, sess.unit); if (cur === null) return { ...kept(host), banner: "Can't open this" };
```
