# Step M1-1b: Maker camera and Recentre pill (Part 1, Item 1, slice b)

Kit revision r2 (2026-12-20). It fixes the two blockers from the QA review of the r1 kit: the stage body padding that offset the camera (B1), and a map resize that kept the old camera (B2). The builder branch stays `step/m1-1b-r1-chatA` and the hand-back stays under `handback/step-m1-1b/r1/`, because the builder has not run this step yet.

**Done means:** `tools/maker/camera.ts` is the pure shell camera `{ x, y, s }` with `defaultCamera`, `panBy`, `zoomAt`, `clampCamera` and `recentreCamera`; the default framing shows about 13-16 tiles across at 390 px portrait on a large map, and a small map sits centred at no more than the 48 px cell; a one-finger drag past the 12 px tap threshold pans and stays where it is released, and that release never clicks a cell; a two-finger pinch zooms around the touch midpoint, and the mouse wheel zooms for desktop testing; the camera is applied as `transform: translate3d(...) scale(...)` with `transform-origin: 0 0` on the mounted `.grid`, so pan and zoom rebuild no DOM and keep M1-1a2's dirty-cell patching; the camera is kept across edits, tool and panel changes and repaints, and the Studio Sheet snapshot in `tools/maker/studio.ts` carries `{ x, y, s }` so `← Back to Stage` restores the exact pan and zoom with the selection, sheet, tool and Undo stack; the camera resets to the default on a stage or project switch, on a map resize (a change of the map's columns or rows, on the same stage) and on Recentre; `.body.stage` has no padding, so the grid's origin is the stage body's top-left corner and the camera's view, pointer and clamp math line up with what is drawn; the Maker Stage screen has a Recentre pill (at least 44x44 CSS px, accessible name `"Recentre"`, sized to its text with no clipping at 390x844 and 360x800); the Play / Test HUD Recentre button in `tools/play-stage/hud.ts` no longer clips its label; the action `gate` and the save flushes before Test, Export and stage switch are untouched; with 6 new tests in `tests/tools/m1-1b-camera.test.ts` (FLOOR `1458` -> `1464`), 270 counted numstat lines (+265 -5) in the EA trial, `npm run green` 1464/0, tools tsc 0, check:diff 0, Checks r1 7/7, b2s 37/37 ok with the HUD byte-identical look on vs off, and all five permanent pins untouched.

## Scope & layer rules

- **Camera math (`tools/maker/camera.ts`, new):**
  - `defaultCamera(view)`: on a map wider than the view at the 48 px cell, the scale is `view width / (14 x 48)`, so about 14 tiles are across (inside 13-16). On a map that fits, the scale is 1, or smaller only if needed to fit the width. The scale stays between 0.25 and 2.
  - `clampCamera`: an axis where the scaled map is smaller than the view is centred; a larger axis cannot move past its edges. `panBy` adds the drag and clamps. `zoomAt(cam, factor, px, py, view)` keeps the map point under `(px, py)` fixed, then clamps. `recentreCamera` is the default framing. `isDrag` is true from 12 px of movement. `cameraCss` writes the transform.
  - The live camera is kept per stage, project and map size. `cameraFor(key, view)` adds the view's `cols` and `rows` to the key and returns the default when that full key changes, which resets it on a stage or project switch and on a map resize (6x9 to 24x24 gives the large-map framing of about 14 tiles across; a panned and zoomed 24x24 shrunk to 6x9 gives the centred small map). `dropCamera()` forgets it, which is how Recentre resets.
- **Applying the camera (`tools/maker/home.ts`):** after every Stage paint, including patched paints, `applyCamera` sets the transform on the mounted `.grid`. It reads the column count from the grid's `grid-template-columns` and the row count from the cell count, and the view size from `.body.stage`. Pan, pinch and wheel only change the transform, never the DOM. `.body.stage` also gets `padding: 0`, because `.body` otherwise has `padding: 16px 16px calc(20px + env(safe-area-inset-bottom))`, which puts the grid 16 px right and down of the border box that the view size (`clientWidth`/`clientHeight`) and the pointer positions (`getBoundingClientRect()`) use. With no padding the two line up: small maps are centred, zoom keeps the point under the pointer or pinch midpoint fixed, and a pan to the far edge stops exactly at the view edge. The Recentre pill sits after the stage body and is positioned against the viewport, so it does not move.
- **Gestures (`tools/maker/home.ts`):** pointer listeners on the document act only when the pointer starts inside `.body.stage` on the Stage screen. One pointer pans once it moves 12 px or more; the existing clean-tap guard already ignores a cell click after a move of 12 px or more, so a drag never clicks a cell. Two pointers pinch: the distance ratio zooms around the midpoint, and midpoint movement pans. A wheel over the stage body zooms around the pointer. `.body.stage` gets `overflow: hidden; touch-action: none` so the browser does not scroll or zoom instead.
- **Studio Sheet (`tools/maker/studio.ts`):** `StageSnap` gains optional `cam`. `studioOpen` stores a copy of the live camera, and `studioBack` puts it back when the same stage is still open. If the map was resized while the sheet was open, the next `applyCamera` sees a different map size in the key and uses the default framing instead, so Back to Stage restores the camera only when the map size is unchanged.
- **Recentre pill:** `stageScreen` in `tools/maker/stage.ts` adds `<button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>` after the stage body, and `s:recentre` is a no-op in `stageClick`. The click handler in `home.ts` answers `s:recentre` with `dropCamera()` and a repaint, outside the action gate because it changes no data. CSS: absolute, right 12 px, above the toolbar, `min-width` and `min-height` 44 px, `width: max-content`, `white-space: nowrap`.
- **Play / Test HUD (`tools/play-stage/hud.ts`):** `#recentre` was a fixed 48x48 box, which clipped the word Recentre. It is now `min-width:48px;height:48px;width:max-content;padding:0 12px;white-space:nowrap`. It is sized to its label, at least 44 px on each side, with no clipping or overflow at 390 and 360 px wide (the exact width depends on the font).
- **Stability-first:** M1-1a2 patching, the `gate` and the save flushes are unchanged. The camera never changes stage data.
- **Layer rules:** the maker only authors data and the engine runs the rules; `src/core/` and `src/sim/` are untouched; depcruise stays at 0.

## Out of scope / do not touch

- **M1-1c** selection model and `MakerCommand` undo. **M1-1d** unified hit-testing. **M1-1e**, **M1-1f**, **M1-1g**.
- Map overview pill and camera jump, full-screen edge-to-edge stage canvas, registry chrome.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1b builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply. The F1 icon test forbids `⋯` and `▶` in `tools/maker/*.ts`, comments included.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `d1d4b21` |
| `tests/tools/m1-1b-camera.test.ts` | A | `c3c74d3` |
| `tools/maker/app.css` | M | `2776f1b` |
| `tools/maker/camera.ts` | A | `fd1e13d` |
| `tools/maker/home.ts` | M | `66fcfb9` |
| `tools/maker/stage.ts` | M | `9a448fc` |
| `tools/maker/studio.ts` | M | `317ebb4` |
| `tools/play-stage/hud.ts` | M | `5fb8812` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

`tests/tools/m1-1b-camera.test.ts` has 6 tests:
1. Default framing: about 13-16 tiles across at 390 px on a 40x40 map; a 6x9 map stays at scale 1 or less and is centred.
2. Pan stays where released; clamp stops at the map edges and centres a small map; zoom keeps the point under the touch fixed; Recentre gives the default; the transform string.
3. Drag-vs-tap guard: under 12 px is a tap, from 12 px is a drag; the cell click guard is still in `home.ts`.
4. Map resize: 6x9 to 24x24 on the same stage gives the default large-map framing, about 14 tiles across; a panned and zoomed 24x24 shrunk to 6x9 gives the centred small map; Studio Sheet Back to Stage keeps the camera when the map size is unchanged and gives the default when the size changed.
5. The camera is kept for the same stage key, restored by `studioBack`, and reset by `dropCamera` and by a new stage key; `home.ts` applies the transform and handles `s:recentre`.
6. Recentre pill markup and CSS in the Maker and the Play HUD: at least 44 px, `aria-label="Recentre"`, `white-space: nowrap`, `width: max-content`.

## Base

- Build on main `e84a8b516de2012c0e889b97b4b9a9b6a61a9296` (FLOOR 1458). Current `origin/main` is that commit `e84a8b516de2012c0e889b97b4b9a9b6a61a9296`, a docs-only child of `f8399c2c97450e2bdae8414dce71eb1c02fe6018` that adds the M1-1a2 QA review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1b kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1b.md` and cut `step/m1-1b-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `a23408b0`, tree `a7672ad4`; full diff from main `e84a8b51`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 2794bbe..d1d4b21 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1458
+1464
diff --git a/tests/tools/m1-1b-camera.test.ts b/tests/tools/m1-1b-camera.test.ts
new file mode 100644
index 0000000..c3c74d3
--- /dev/null
+++ b/tests/tools/m1-1b-camera.test.ts
@@ -0,0 +1,112 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { ACROSS, CELL, cameraCss, cameraFor, clampCamera, defaultCamera, dropCamera, heldCamera, isDrag, panBy, recentreCamera, setCamera, zoomAt, type View } from "../../tools/maker/camera.ts";
+import { bindStage, stageSess } from "../../tools/maker/stage.ts";
+import { studioBack, studioOpen } from "../../tools/maker/studio.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const src = (p: string): string => readFileSync(join(root, p), "utf8");
+const phone: View = { w: 390, h: 700, cols: 40, rows: 40 }, small: View = { w: 360, h: 600, cols: 6, rows: 9 };
+function near(a: number, b: number): void {
+  assert.ok(Math.abs(a - b) < 1e-9, a + " vs " + b);
+}
+
+test("M1-1b default framing: about 13-16 tiles across at 390 px on a large map, small maps fitted and centred", () => {
+  const d = defaultCamera(phone), across = phone.w / (CELL * d.s);
+  assert.ok(across >= 13 && across <= 16, String(across));
+  assert.equal(ACROSS, 14);
+  const s = defaultCamera(small), mw = small.cols * CELL * s.s;
+  assert.ok(s.s <= 1);
+  near(s.x, (small.w - mw) / 2);
+  assert.ok(s.x >= 0);
+});
+
+test("M1-1b pan stays where released, clamp keeps the map in view, pinch zoom keeps the touch midpoint fixed, Recentre resets", () => {
+  const d = defaultCamera(phone);
+  const p = panBy(d, -60, -30, phone);
+  near(p.x, d.x - 60);
+  near(p.y, d.y - 30);
+  const far = panBy(p, -1e6, -1e6, phone), mw = phone.cols * CELL * far.s;
+  near(far.x, phone.w - mw);
+  near(panBy(p, 1e6, 1e6, phone).x, 0);
+  assert.deepEqual(clampCamera(defaultCamera(small), small), defaultCamera(small));
+  const z = zoomAt(p, 1.5, 120, 200, phone);
+  near((120 - z.x) / z.s, (120 - p.x) / p.s);
+  near((200 - z.y) / z.s, (200 - p.y) / p.s);
+  near(z.s, p.s * 1.5);
+  assert.deepEqual(recentreCamera(phone), d);
+  assert.equal(cameraCss(p), "translate3d(" + p.x + "px, " + p.y + "px, 0) scale(" + p.s + ")");
+});
+
+test("M1-1b drag-vs-tap guard: under the threshold is a tap, past it is a drag", () => {
+  assert.equal(isDrag(5, 5), false);
+  assert.equal(isDrag(12, 0), true);
+  assert.equal(isDrag(-9, 9), true);
+  const home = src("tools/maker/home.ts");
+  assert.equal(home.includes('act.startsWith("s:cell:") && board.dirty'), true);
+});
+
+
+test("M1-1b map resize re-fits the camera: 6x9 to 24x24 frames about 14 tiles across, panned and zoomed 24x24 back to 6x9 centres the small map, Studio Back keeps or resets by size", () => {
+  const v69: View = { w: 390, h: 700, cols: 6, rows: 9 }, v24: View = { w: 390, h: 700, cols: 24, rows: 24 };
+  dropCamera();
+  const fitted = cameraFor("p1/stageA", v69);
+  assert.deepEqual(fitted, defaultCamera(v69));
+  const grown = cameraFor("p1/stageA", v24), across = v24.w / (CELL * grown.s);
+  assert.deepEqual(grown, defaultCamera(v24));
+  assert.ok(across >= 13 && across <= 16, String(across));
+  const off = panBy(zoomAt(grown, 1.4, 200, 300, v24), -400, -500, v24);
+  setCamera(off);
+  assert.deepEqual(cameraFor("p1/stageA", v24), off);
+  const shrunk = cameraFor("p1/stageA", v69), mw = v69.cols * CELL * shrunk.s, mh = v69.rows * CELL * shrunk.s;
+  assert.deepEqual(shrunk, defaultCamera(v69));
+  near(shrunk.x, (v69.w - mw) / 2);
+  near(shrunk.y, (v69.h - mh) / 2);
+  assert.deepEqual(cameraFor("p1/stageA", v24), defaultCamera(v24));
+  setCamera(off);
+  studioOpen("stageA", stageSess());
+  assert.equal(studioBack("stageA", stageSess()), true);
+  assert.deepEqual(cameraFor("p1/stageA", v24), off);
+  studioOpen("stageA", stageSess());
+  assert.equal(studioBack("stageA", stageSess()), true);
+  assert.deepEqual(cameraFor("p1/stageA", v69), defaultCamera(v69));
+  dropCamera();
+});
+
+test("M1-1b camera kept across edits and tool changes, restored by Studio Sheet Back to Stage, reset on stage switch and Recentre", () => {
+  dropCamera();
+  bindStage("stageA", "p1");
+  const a = cameraFor("p1/stageA", phone), moved = panBy(a, -80, -40, phone);
+  setCamera(moved);
+  assert.deepEqual(cameraFor("p1/stageA", phone), moved);
+  studioOpen("stageA", stageSess());
+  setCamera(panBy(moved, 30, 10, phone));
+  assert.equal(studioBack("stageA", stageSess()), true);
+  assert.deepEqual(heldCamera(), moved);
+  dropCamera();
+  assert.deepEqual(cameraFor("p1/stageA", phone), defaultCamera(phone));
+  setCamera(moved);
+  assert.deepEqual(cameraFor("p1/stageB", phone), defaultCamera(phone));
+  const home = src("tools/maker/home.ts");
+  assert.equal(home.includes("grid.style.transform = cameraCss("), true);
+  assert.equal(home.includes('act === "s:recentre"'), true);
+});
+
+test("M1-1b Recentre pill: Maker pill and Play HUD pill are at least 44 px, named Recentre, and do not clip their label", () => {
+  const stage = src("tools/maker/stage.ts"), css = src("tools/maker/app.css"), hud = src("tools/play-stage/hud.ts");
+  assert.match(stage, /<button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre<\/button>/);
+  const pill = /\.recentre-pill \{[^}]*\}/.exec(css)?.[0] ?? "";
+  assert.match(pill, /min-width: 44px/);
+  assert.match(pill, /min-height: 44px/);
+  assert.match(pill, /white-space: nowrap/);
+  assert.match(pill, /width: max-content/);
+  assert.equal(hud.includes('id="recentre" type="button">Recentre</button>'), true);
+  const rule = /#recentre\{[^}]*\}/.exec(hud)?.[0] ?? "";
+  assert.match(rule, /white-space:nowrap/);
+  assert.match(rule, /width:max-content/);
+  assert.match(rule, /min-width:48px/);
+  assert.equal(/⋯|▶/.test(src("tools/maker/camera.ts")), false);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index b04e5d1..2776f1b 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -122,3 +122,6 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .studio-scrim { padding: 0; align-items: stretch; }
 .sheet.studio { width: 100%; max-width: none; height: 100dvh; max-height: 100dvh; border-radius: 0; display: flex; flex-direction: column; overflow: auto; }
 .studio-back { min-height: 44px; min-width: 44px; white-space: nowrap; }
+.body.stage { overflow: hidden; touch-action: none; position: relative; padding: 0; }
+.body.stage > .grid { transform-origin: 0 0; will-change: transform; }
+.recentre-pill { position: absolute; z-index: 4; right: 12px; bottom: calc(76px + env(safe-area-inset-bottom)); min-width: 44px; min-height: 44px; padding: 0 14px; border-radius: 999px; white-space: nowrap; width: max-content; }
diff --git a/tools/maker/camera.ts b/tools/maker/camera.ts
new file mode 100644
index 0000000..fd1e13d
--- /dev/null
+++ b/tools/maker/camera.ts
@@ -0,0 +1,45 @@
+/** M1-1b shell camera: pure pan/zoom state { x, y, s } for the mounted stage grid. Cell size is the maker's 48 px cell. */
+export type Cam = { x: number; y: number; s: number };
+export type View = { readonly w: number; readonly h: number; readonly cols: number; readonly rows: number };
+export const CELL = 48, TAP_PX = 12, ACROSS = 14, S_MIN = 0.25, S_MAX = 2;
+const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
+/** Wider default: about ACROSS (14) tiles across, never zoomed past the 48 px cell; a map narrower than that is fitted and centred. */
+export function defaultCamera(v: View): Cam {
+  const fitW = v.w / (Math.max(1, v.cols) * CELL), wide = v.w / (ACROSS * CELL);
+  const s = clamp(v.cols * CELL <= v.w ? Math.min(1, fitW) : wide, S_MIN, S_MAX);
+  return clampCamera({ x: 0, y: 0, s }, v);
+}
+/** Keeps the map in view: an axis smaller than the view is centred, a larger one cannot be dragged past its edges. */
+export function clampCamera(cam: Cam, v: View): Cam {
+  const s = clamp(cam.s, S_MIN, S_MAX), mw = v.cols * CELL * s, mh = v.rows * CELL * s;
+  const x = mw <= v.w ? (v.w - mw) / 2 : clamp(cam.x, v.w - mw, 0);
+  const y = mh <= v.h ? (v.h - mh) / 2 : clamp(cam.y, v.h - mh, 0);
+  return { x, y, s };
+}
+export const panBy = (cam: Cam, dx: number, dy: number, v: View): Cam => clampCamera({ x: cam.x + dx, y: cam.y + dy, s: cam.s }, v);
+/** Zooms by factor, keeping the map point under (px, py) (view px) fixed. */
+export function zoomAt(cam: Cam, factor: number, px: number, py: number, v: View): Cam {
+  const s = clamp(cam.s * factor, S_MIN, S_MAX), k = s / cam.s;
+  return clampCamera({ x: px - (px - cam.x) * k, y: py - (py - cam.y) * k, s }, v);
+}
+export const recentreCamera = (v: View): Cam => defaultCamera(v);
+/** True once a one-finger drag moved past the tap threshold; such a drag pans and never clicks a cell. */
+export const isDrag = (dx: number, dy: number): boolean => Math.hypot(dx, dy) >= TAP_PX;
+export const cameraCss = (cam: Cam): string => "translate3d(" + cam.x + "px, " + cam.y + "px, 0) scale(" + cam.s + ")";
+let cam: Cam | null = null, owner = "";
+/** The live camera for this stage, project and map size; a new stage, project or map size (cols x rows) starts at the default framing. */
+export function cameraFor(key: string, v: View): Cam {
+  const full = key + "/" + String(v.cols) + "x" + String(v.rows);
+  if (cam === null || owner !== full) {
+    owner = full;
+    cam = defaultCamera(v);
+  }
+  return cam;
+}
+export function setCamera(next: Cam): void {
+  cam = next;
+}
+export function dropCamera(): void {
+  cam = null;
+}
+export const heldCamera = (): Cam | null => cam;
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index a7d3bbd..66fcfb9 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -1,3 +1,5 @@
+const NO_COLS = 0, NO_KEY = "";
+import { cameraCss, cameraFor, dropCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
 import { aimKind } from "../../src/editor/unit/panel.ts";
 import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
 import { asWrites, planSave } from "../../src/editor/project/save.ts";
@@ -74,6 +76,17 @@ function mount(root: HTMLElement, key: string, html: string, stage: string | nul
     next.scrollLeft = left;
   }
 }
+/** M1-1b: put the live camera on the mounted stage grid; no DOM rebuild. */
+function applyCamera(root: HTMLElement, stageId: string): void {
+  const body = root.querySelector(":scope > .body.stage"), grid = body === null ? null : body.querySelector(":scope > .grid");
+  if (!(body instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
+    return;
+  }
+  const cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
+  const view = { w: body.clientWidth, h: body.clientHeight, cols, rows: cols > 0 ? cells / cols : 0 };
+  grid.style.transformOrigin = "0 0";
+  grid.style.transform = cameraCss(cameraFor((state.current ?? NO_KEY) + "/" + stageId, view));
+}
 function paint(): void {
   stopPreview();
   const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
@@ -91,6 +104,7 @@ function paint(): void {
     const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
     mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
+    applyCamera(root, state.stageId);
     mountPreview(root, browserDriver);
     return;
   }
@@ -432,6 +446,82 @@ async function boot(): Promise<void> {
   } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
 }
 /** F4b2b (UX Option A detail 5): a board tap counts only when it is a clean tap: one pointer, moved less than CLEAN_TAP_PX (the play stage's tap slop). */
+const touch = new Map<number, { x: number; y: number }>();
+let drag: { x: number; y: number; on: boolean } | null = null, pinch: { d: number; mx: number; my: number } | null = null;
+const stageView = (): { body: HTMLElement; grid: HTMLElement; view: { w: number; h: number; cols: number; rows: number } } | null => {
+  const body = app().querySelector(":scope > .body.stage"), grid = body === null ? null : body.querySelector(":scope > .grid");
+  if (state.screen !== "stage" || !(body instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
+    return null;
+  }
+  const cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
+  return { body, grid, view: { w: body.clientWidth, h: body.clientHeight, cols, rows: cols > 0 ? cells / cols : 0 } };
+};
+const showCam = (grid: HTMLElement, cam: Cam): void => {
+  setCamera(cam);
+  grid.style.transform = cameraCss(cam);
+};
+const pinchNow = (body: HTMLElement): { d: number; mx: number; my: number } => {
+  const [a, b] = [...touch.values()], box = body.getBoundingClientRect();
+  if (a === undefined || b === undefined) {
+    return { d: 1, mx: 0, my: 0 };
+  }
+  return { d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2 - box.left, my: (a.y + b.y) / 2 - box.top };
+};
+function cameraPointer(ev: PointerEvent): void {
+  const got = stageView();
+  if (got === null || !(ev.target instanceof Element) || ev.target.closest(".body.stage") === null) {
+    return;
+  }
+  if (ev.type === "pointerdown") {
+    touch.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
+    if (touch.size === 1) {
+      drag = { x: ev.clientX, y: ev.clientY, on: false };
+    } else if (touch.size === 2) {
+      pinch = pinchNow(got.body);
+      drag = null;
+    }
+    return;
+  }
+  if (ev.type === "pointermove") {
+    if (!touch.has(ev.pointerId)) {
+      return;
+    }
+    touch.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
+    const cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
+    if (pinch !== null && touch.size >= 2) {
+      const now = pinchNow(got.body);
+      showCam(got.grid, panBy(zoomAt(cam, now.d / pinch.d, pinch.mx, pinch.my, got.view), now.mx - pinch.mx, now.my - pinch.my, got.view));
+      pinch = now;
+      return;
+    }
+    if (drag !== null) {
+      drag.on = drag.on || isDrag(ev.clientX - drag.x, ev.clientY - drag.y);
+      if (drag.on) {
+        showCam(got.grid, panBy(cam, ev.clientX - drag.x, ev.clientY - drag.y, got.view));
+        drag.x = ev.clientX;
+        drag.y = ev.clientY;
+      }
+    }
+    return;
+  }
+  touch.delete(ev.pointerId);
+  if (touch.size < 2) {
+    pinch = null;
+  }
+  if (touch.size === 0) {
+    drag = null;
+  }
+}
+for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, (ev) => cameraPointer(ev as PointerEvent));
+document.querySelector("#app")?.addEventListener("wheel", (ev) => {
+  const w = ev as WheelEvent, got = stageView();
+  if (got === null || !(w.target instanceof Element) || w.target.closest(".body.stage") === null) {
+    return;
+  }
+  w.preventDefault();
+  const box = got.body.getBoundingClientRect(), cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
+  showCam(got.grid, zoomAt(cam, Math.exp(-w.deltaY / 400), w.clientX - box.left, w.clientY - box.top, got.view));
+}, { passive: false });
 const CLEAN_TAP_PX = 12;
 const board = { ids: new Set<number>(), x: 0, y: 0, dirty: false };
 const track = (ev: Event): void => {
@@ -449,6 +539,11 @@ const track = (ev: Event): void => {
 for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, track, true);
 document.addEventListener("click", (ev) => {
   const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
+  if (act === "s:recentre") {
+    dropCamera();
+    paint();
+    return;
+  }
   if (act !== null && !(act.startsWith("s:cell:") && board.dirty)) {
     go(act);
   }
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 8d1021a..9a448fc 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -324,7 +324,7 @@ export function stageScreen(stageId: string, host: Host): string {
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
   const undo = host.readOnly || over !== "" || sess.tool !== null || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
 }
 function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
 function dropObject(): void {
@@ -370,6 +370,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
   if (act === "s:test") return { ...host, leave: false, test: true };
   if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
+  if (act === "s:recentre") return kept(host);
   if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
   if (act === "s:simple") {
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index f763eed..317ebb4 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -1,3 +1,4 @@
+import { heldCamera, setCamera, type Cam } from "./camera.ts";
 const amp = String.fromCharCode(38);
 const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
 const esc = (t: string): string => [...t].map((ch) => {
@@ -5,12 +6,12 @@ const esc = (t: string): string => [...t].map((ch) => {
   return hit === undefined ? ch : hit;
 }).join("");
 /** Shell-owned stage state a full-screen Studio Sheet must give back unchanged: selection, open sheet, tool and the Undo stack. Camera (x, y, zoom) joins this snapshot in M1-1b. */
-export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[] };
+export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[]; cam?: Cam | undefined };
 let held: { readonly stage: string; readonly snap: StageSnap } | null = null;
 /** Opening a Studio Sheet: remember the stage and its shell-owned state once (a sheet opened from inside a sheet keeps the first snapshot). */
 export function studioOpen(stage: string, sess: StageSnap): void {
   if (held === null) {
-    held = { stage, snap: { sel: sess.sel, sheet: sess.sheet, tool: sess.tool, stack: sess.stack } };
+    held = { stage, snap: { sel: sess.sel, sheet: sess.sheet, tool: sess.tool, stack: sess.stack, cam: heldCamera() ?? undefined } };
   }
 }
 /** "← Back to Stage": put the remembered selection, sheet, tool and Undo stack back when the same stage is still open. */
@@ -24,6 +25,9 @@ export function studioBack(stage: string, sess: StageSnap): boolean {
   sess.sheet = got.snap.sheet;
   sess.tool = got.snap.tool;
   sess.stack = got.snap.stack;
+  if (got.snap.cam !== undefined) {
+    setCamera({ ...got.snap.cam });
+  }
   return true;
 }
 export const studioHeld = (): string | null => (held === null ? null : held.stage);
diff --git a/tools/play-stage/hud.ts b/tools/play-stage/hud.ts
index 270df63..5fb8812 100644
--- a/tools/play-stage/hud.ts
+++ b/tools/play-stage/hud.ts
@@ -8,7 +8,7 @@ export type HudView = {
 };
 type Btn = { readonly show: boolean; readonly on: boolean };
 type Act = { choose(kind: "basic" | "spell" | "talk"): void; wait(): void; endTurn(): void; restart(): void; menu(): void; recentre(): void; closeTalk(): void };
-const css = `html,body{margin:0}#hud{position:fixed;inset:0;pointer-events:none;font:16px sans-serif;color:#f4efe2}#hud button{pointer-events:auto;min-width:48px;min-height:48px;border:0;border-radius:8px;background:#1c2838;color:#f4efe2}#top{position:absolute;left:0;right:0;top:0;height:${HUD_TOP}px;display:flex;align-items:center;gap:8px;padding:0 8px;background:#101826}#menu{width:48px;height:48px;margin-left:auto}#recentre{width:48px;height:48px;flex:none}#banner{position:absolute;left:0;right:64px;top:0;height:${HUD_TOP}px;box-sizing:border-box;background:#14213d;color:#e8c872;border-top:2px solid #e8c872;border-bottom:2px solid #e8c872}#plate{position:absolute;left:0;right:0;bottom:${ROW_FOOT}px;height:${PLATE_H}px;display:flex;align-items:center;gap:8px;padding:0 8px;background:#101826}#xp{position:absolute;left:0;right:0;bottom:${ROW_FOOT + PLATE_H}px;height:${XP_H}px;display:none;align-items:center;padding:0 8px;background:#101826;color:#f4efe2;pointer-events:none;z-index:2}#face{width:32px;height:32px;background:#2f6fad}#hp{width:120px;height:10px;background:#243044}#hp i{display:block;height:10px;background:#3dd68c}#row{position:absolute;left:0;right:0;bottom:24px;height:64px;display:flex;align-items:center;gap:8px;padding:0 8px}#end{margin-left:auto;margin-right:12px;outline:2px solid #2f6fad}#sheet{position:absolute;left:8px;right:8px;bottom:${ROW_FOOT + PLATE_H}px;max-height:35%;box-sizing:border-box;display:none;overflow:auto;background:#f4efe2;color:#1c140c;padding:8px;border-radius:8px;pointer-events:auto;font-size:16px}#sheet b{display:block}#sheet button{width:48px;height:48px}#veil{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(8,10,16,.72);pointer-events:auto}#card{background:#101826;padding:16px;border:2px solid #e8c872;text-align:center}#card button{margin:8px}#hud #banner{pointer-events:none}#note{position:absolute;left:8px;right:8px;top:${HUD_TOP}px;display:none;padding:4px 8px;background:#14213d;color:#e8c872;pointer-events:none}#noteX{min-width:44px;min-height:44px;pointer-events:auto}#noteX::before{content:"×"}`;
+const css = `html,body{margin:0}#hud{position:fixed;inset:0;pointer-events:none;font:16px sans-serif;color:#f4efe2}#hud button{pointer-events:auto;min-width:48px;min-height:48px;border:0;border-radius:8px;background:#1c2838;color:#f4efe2}#top{position:absolute;left:0;right:0;top:0;height:${HUD_TOP}px;display:flex;align-items:center;gap:8px;padding:0 8px;background:#101826}#menu{width:48px;height:48px;margin-left:auto}#recentre{min-width:48px;height:48px;flex:none;padding:0 12px;white-space:nowrap;width:max-content}#banner{position:absolute;left:0;right:64px;top:0;height:${HUD_TOP}px;box-sizing:border-box;background:#14213d;color:#e8c872;border-top:2px solid #e8c872;border-bottom:2px solid #e8c872}#plate{position:absolute;left:0;right:0;bottom:${ROW_FOOT}px;height:${PLATE_H}px;display:flex;align-items:center;gap:8px;padding:0 8px;background:#101826}#xp{position:absolute;left:0;right:0;bottom:${ROW_FOOT + PLATE_H}px;height:${XP_H}px;display:none;align-items:center;padding:0 8px;background:#101826;color:#f4efe2;pointer-events:none;z-index:2}#face{width:32px;height:32px;background:#2f6fad}#hp{width:120px;height:10px;background:#243044}#hp i{display:block;height:10px;background:#3dd68c}#row{position:absolute;left:0;right:0;bottom:24px;height:64px;display:flex;align-items:center;gap:8px;padding:0 8px}#end{margin-left:auto;margin-right:12px;outline:2px solid #2f6fad}#sheet{position:absolute;left:8px;right:8px;bottom:${ROW_FOOT + PLATE_H}px;max-height:35%;box-sizing:border-box;display:none;overflow:auto;background:#f4efe2;color:#1c140c;padding:8px;border-radius:8px;pointer-events:auto;font-size:16px}#sheet b{display:block}#sheet button{width:48px;height:48px}#veil{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(8,10,16,.72);pointer-events:auto}#card{background:#101826;padding:16px;border:2px solid #e8c872;text-align:center}#card button{margin:8px}#hud #banner{pointer-events:none}#note{position:absolute;left:8px;right:8px;top:${HUD_TOP}px;display:none;padding:4px 8px;background:#14213d;color:#e8c872;pointer-events:none}#noteX{min-width:44px;min-height:44px;pointer-events:auto}#noteX::before{content:"×"}`;
 export function createHud(act: Act): { hideBanner(): void; render(view: HudView): void } {
   const root = document.createElement("div"); root.id = "hud"; root.innerHTML = `<style>${css}</style><div id="top"><span id="pill"></span><button id="recentre" type="button">Recentre</button><button id="menu" type="button">Menu</button></div><div id="note" role="status"><span id="noteText"></span><button id="noteX" type="button" aria-label="Close note"></button></div><button id="banner" type="button">YOUR TURN</button><div id="plate"><i id="face"></i><span id="who"></span><span id="hp"><i></i></span><span id="hpText"></span></div><div id="xp" aria-live="polite"></div><div id="row"><button id="attack" type="button">Attack</button><button id="spell" type="button">Spell</button><button id="talk" type="button">Talk</button><button id="wait" type="button">Wait</button><button id="end" type="button">End turn</button></div><div id="sheet"><b></b><span></span><button id="close" type="button">Close</button></div><div id="veil"><div id="card"><h2></h2><p></p><p id="turns"></p><button id="restart" type="button">Restart</button><button id="back" type="button">Back</button></div></div>`;
   document.body.append(root);
```


## Verification

- `npm run green`: 1464 pass, 0 fail (FLOOR 1464); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings; root `tsc` clean; tools `tsc` 0 errors.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh e84a8b51`: 270 changed lines (+265 -5), under the 400 cap, which leaves the builder headroom.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 8891: 37/37 ok (`SMOKE PASS`); HUD ungraded @390 and @360: 0 px differ outside the board between look on and off.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1464/0, and the folder keeps 0 entries.
- The EA trial patch applies with `git apply --check` on a clean `e84a8b51` checkout and gives tree `a7672ad4`.
- Chrome check of the built maker, headless, touch, at 390x844 and 360x800:
  - B1 centring: the demo 6x9 map margins are left 51 / right 51 and top 134 / bottom 134 px at 390, and left 36 / right 36 and top 112 / bottom 112 px at 360 (difference 0 px).
  - B1 zoom anchor: wheel zoom drift 0 px at 390 and at most 0.13 px at 360; pinch drift 0 px at both widths when the map is larger than the view on both axes. A pinch out from the default 24x24 framing, where the map is a little shorter than the view, moves the anchor 3.6 px at 390 and 3.1 px at 360 on the vertical axis only, because the clamp centres that axis until the map grows past the view; the horizontal drift is 0.
  - B1 far edge: 24x24 at scale 2 panned fully bottom-right, grid right 390 = view width 390 and grid bottom 700 = view height 700 at 390; right 360 = 360 and bottom 656 = 656 at 360 (0 px clip). Panned fully top-left, the grid starts at 0, 0.
  - B2 resize: 6x9 to 24x24 gives `scale(0.580357)` at 390 and `scale(0.535714)` at 360, 14 tiles across, no blank strip. Panned and zoomed 24x24 shrunk to 6x9 gives the centred small map: margins 51/51 and 134/134 at 390, 36/36 and 112/112 at 360.
  - Recentre pill 98.7x44 px, right edge 378 at 390 and 348 at 360, label not clipped, no overflow. Play / Test HUD Recentre is sized to its label (88.9x48 px here), at least 44 px, no clipping or overflow.
  - No page or console errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
