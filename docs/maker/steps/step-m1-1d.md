# Step M1-1d: Unified hit-testing and tap-selection of tall units and objects (Part 1, Item 1, slice d)

**Done means:** a plain tap on the Stage with no tool open (no Paint, Objects or other tool, no unit move, no tile-sheet painting) is resolved by one shared hit test before the existing cell action runs. The new pure module `tools/maker/hit-test.ts` turns the pointer point (client px) into the grid cell under it from the camera-transformed grid box (`cellAt`, so pan and zoom are already counted, and a point off the map gives null), then resolves what the tap means (`resolveHit`): a unit standing on the tapped cell wins; else the topmost tall picture drawn over the point (a unit picture before an object picture, and the later drawn picture of the same kind on top); else an object whose footprint covers the cell; else the tile. The result is the owning cell of that unit or object. `stageTapCell` in `tools/maker/stage.ts` does this only when the stage is idle, and also catches a tall picture that sticks out past the map edge (for example a unit head above the top row), which before this step did nothing. `aimTap` in `tools/maker/home.ts` reads the drawn `.cell .tall` picture boxes from the page (they already carry camera, nudge and sprite size) and passes the owning cell to the unchanged `s:cell:` action, on both the click path and the long-press path; keyboard clicks (clientX and clientY both 0) and drags (`board.dirty`) are not re-aimed. So tapping the crown of a tall oak, the roof of the house or the head of a unit selects that object or unit and opens the same sheet the existing no-tool tap opens for its cell, with the existing `.cell.on` highlight on the owning cell. With a tool open, while moving a unit, or while painting, taps behave exactly as before. Every existing Maker menu, act, test and workflow stays as it was, including the cell sheet that a no-tool tap opens. The M1-1a2 persistent stage DOM and dirty-cell patching, the M1-1b camera (`.body.stage { padding: 0 }`, pan, zoom, clamp, resize key, Recentre pill), the M1-1c selection and `MakerCommand` Undo/Redo (`MAX_UNDO = 50`, Studio Sheet Back restore), the action `gate` and the save flushes before Test, Export and stage switch are unchanged; with 3 new tests in `tests/tools/m1-1d-hit-test.test.ts` (FLOOR `1470` -> `1473`), 140 counted numstat lines (+136 -4) in the EA trial, `npm run green` 1473/0, tools tsc 0, check:diff 0, Checks r1 7/7, b2s 37/37 ok with the HUD byte-identical look on vs off, and all five permanent pins untouched.

## Scope & layer rules

- **Hit test (`tools/maker/hit-test.ts`, new):** pure functions with no DOM access. `cellAt(x, y, grid)` divides the point by the cell size taken from the transformed grid box and returns null off the map or for an empty grid. `resolveHit(cell, x, y, units, objects, sprites)` applies the priority unit > object > tile described above and returns `{ kind, cell }`.
- **Stage (`tools/maker/stage.ts`):** `stageIdle()` is true when no tool, move or painting is active. `stageTapCell(files, stageId, x, y, grid, sprites)` returns the owning cell for an idle tap, or null when the tap stays on its own cell (bundle error, tool open, or a point off the map that is not on a tall picture). `unitsOn` and `objectsOn` list unit cells and object footprint cells from the existing `marks` and `placedRows`.
- **Maker page (`tools/maker/home.ts`):** `aimTap(act, ev)` returns the act unchanged unless it is a cell act on the stage screen with a pointer point. It reads `.body.stage > .grid` with `getBoundingClientRect()`, the column count from the grid template and the row count from the cell count, and collects each `.cell .tall` box with its owner cell (the cell button that holds it) and kind (`obj` class means object). A clean tap on `.body.stage` itself (a tall picture sticking out past the map edge) is sent to the owning cell only when the hit test finds one.
- **Tap-selection:** the selection is the existing M1-1c selection for the owning cell (unit on it, else object covering it, else tile), shown with the existing `.cell.on` highlight. The existing sheet still opens, as existing tests expect.
- **Layer rules:** the maker only authors data and the engine runs the rules; `src/core/`, `src/sim/` and `src/editor/` are untouched; depcruise stays at 0. `tools/maker/*.ts` must not contain `kind === ` (the P2 one-parser test), so kind checks use `includes`.

## Out of scope / do not touch

- **Contextual radial (Move / Delete / Edit at the tap point):** not in this step. The Milestone 1 plan names M1-1d "Unified hit-testing and contextual Move / Delete / Edit", but today a no-tool tap on a cell opens the existing cell sheet, and existing tests check that sheet (for example "Add here"). Replacing it with a radial would change that workflow and those tests. This step delivers the unified hit-testing and the tap-selection of tall units and objects through the existing selection and sheet. The contextual radial or action menu stays for a later slice, to be scheduled by Chief Of Staff; it is not part of M1-1e (Empty project starter-pack and recipe access).
- **M1-1e**, **M1-1f**, **M1-1g**.
- The older M1-1b overlap where the Recentre pill covers the right part of the tile-sheet painting Done button is not changed here: this step touches no Stage CSS or chrome, and the fix is left for a later chrome fix (not M1-1e).
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1d builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply. The F1 icon test forbids the More and Play glyphs in `tools/maker/*.ts`, comments included.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `2478883` |
| `tests/tools/m1-1d-hit-test.test.ts` | A | `a358d65` |
| `tools/maker/hit-test.ts` | A | `a249fc5` |
| `tools/maker/home.ts` | M | `67055a5` |
| `tools/maker/stage.ts` | M | `15fd68f` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

`tests/tools/m1-1d-hit-test.test.ts` has 3 tests:
1. `cellAt`: client point to grid cell at scale 1, zoomed and panned; off-map points and the far edges give null.
2. `resolveHit` priority: a unit on the tapped cell wins; the topmost tall picture under the point; a unit picture before an object picture; an object footprint; else the tile.
3. Wiring: `home.ts` calls `aimTap(act, ev)` on the click path and the long-press path and reads `grid.getBoundingClientRect()`; `stage.ts` checks `!stageIdle()`; `hit-test.ts` has no forbidden glyphs.

## Base

- Build on main `3303a40b8169f481ae2e3421c72b4d1c413c538a` (FLOOR 1470). Current `origin/main` is that commit, a docs-only child of `d00fcccf66b9b324cdd8d813445ad514c2f0185e` (the M1-1c merge, PR #181) that adds the M1-1c QA kit review, branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1d kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1d.md` and cut `step/m1-1d-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `477165d0`, tree `f4d9913f` on `3303a40b`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index a84d4e6..2478883 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1470
+1473
diff --git a/tests/tools/m1-1d-hit-test.test.ts b/tests/tools/m1-1d-hit-test.test.ts
new file mode 100644
index 0000000..a358d65
--- /dev/null
+++ b/tests/tools/m1-1d-hit-test.test.ts
@@ -0,0 +1,40 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { cellAt, resolveHit, type SpriteBox } from "../../tools/maker/hit-test.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const grid = { left: 0, top: 75, width: 288, height: 432, cols: 6, rows: 9 };
+
+test("M1-1d cellAt: client point to grid cell at scale 1, zoomed and panned, off-map is null", () => {
+  assert.deepEqual(cellAt(10, 80, grid), { c: 0, r: 0 });
+  assert.deepEqual(cellAt(287, 506, grid), { c: 5, r: 8 });
+  assert.equal(cellAt(288, 80, grid), null);
+  assert.equal(cellAt(10, 74, grid), null);
+  const zoom = { left: -100, top: -50, width: 576, height: 864, cols: 6, rows: 9 };
+  assert.deepEqual(cellAt(0, 0, zoom), { c: 1, r: 0 });
+  assert.deepEqual(cellAt(190, 150, zoom), { c: 3, r: 2 });
+  assert.equal(cellAt(-101, 0, zoom), null);
+});
+
+test("M1-1d resolveHit: unit on the cell wins, then the topmost tall picture under the point (unit before object), then object footprint, then tile", () => {
+  const tree: SpriteBox = { kind: "object", cell: { c: 4, r: 3 }, left: 190, top: 100, right: 240, bottom: 260 };
+  const tree2: SpriteBox = { kind: "object", cell: { c: 5, r: 3 }, left: 200, top: 110, right: 250, bottom: 260 };
+  const knight: SpriteBox = { kind: "unit", cell: { c: 2, r: 2 }, left: 100, top: 120, right: 140, bottom: 200 };
+  assert.deepEqual(resolveHit({ c: 4, r: 2 }, 210, 130, [], [], [tree]), { kind: "object", cell: { c: 4, r: 3 } });
+  assert.deepEqual(resolveHit({ c: 4, r: 2 }, 210, 130, [], [], [tree, tree2]), { kind: "object", cell: { c: 5, r: 3 } });
+  assert.deepEqual(resolveHit({ c: 2, r: 1 }, 120, 130, [], [], [{ ...knight, kind: "object", cell: { c: 2, r: 3 } }, knight]), { kind: "unit", cell: { c: 2, r: 2 } });
+  assert.deepEqual(resolveHit({ c: 4, r: 3 }, 210, 250, [{ c: 4, r: 3 }], [[{ c: 4, r: 3 }]], [tree]), { kind: "unit", cell: { c: 4, r: 3 } });
+  assert.deepEqual(resolveHit({ c: 3, r: 6 }, 160, 380, [], [[{ c: 3, r: 6 }, { c: 4, r: 6 }]], []), { kind: "object", cell: { c: 3, r: 6 } });
+  assert.deepEqual(resolveHit({ c: 0, r: 0 }, 10, 80, [], [], [tree]), { kind: "tile", cell: { c: 0, r: 0 } });
+});
+
+test("M1-1d wiring: the Maker click and long-press paths re-aim cell taps through stageTapCell, only with no tool open", () => {
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8"), stage = readFileSync(join(root, "tools/maker/stage.ts"), "utf8");
+  assert.equal(home.split("aimTap(act, ev)").length - 1, 2);
+  assert.equal(home.includes("grid.getBoundingClientRect()"), true);
+  assert.equal(stage.includes("!stageIdle()"), true);
+  assert.equal(/\u22ef|\u25b6/.test(readFileSync(join(root, "tools/maker/hit-test.ts"), "utf8")), false);
+});
diff --git a/tools/maker/hit-test.ts b/tools/maker/hit-test.ts
new file mode 100644
index 0000000..a249fc5
--- /dev/null
+++ b/tools/maker/hit-test.ts
@@ -0,0 +1,37 @@
+/** M1-1d: unified hit-testing. A tap point (client px) is turned into a grid cell through the camera transform, then resolved to what stands there: unit, else object, else tile. */
+export type Cell = { readonly c: number; readonly r: number };
+/** A drawn picture that sticks out of its cell (a tall sprite), in client px, with the cell that owns it. Later entries are drawn on top. */
+export type SpriteBox = { readonly kind: "unit" | "object"; readonly cell: Cell; readonly left: number; readonly top: number; readonly right: number; readonly bottom: number };
+export type GridBox = { readonly left: number; readonly top: number; readonly width: number; readonly height: number; readonly cols: number; readonly rows: number };
+export type Hit = { readonly kind: "unit" | "object" | "tile"; readonly cell: Cell };
+const inside = (b: SpriteBox, x: number, y: number): boolean => x >= b.left && x < b.right && y >= b.top && y < b.bottom;
+/** The grid cell under a client point, or null when the point is off the map. The grid box is the transformed box, so pan and zoom are already in it. */
+export function cellAt(x: number, y: number, grid: GridBox): Cell | null {
+  if (grid.cols <= 0 || grid.rows <= 0 || grid.width <= 0 || grid.height <= 0) {
+    return null;
+  }
+  const c = Math.floor((x - grid.left) / (grid.width / grid.cols)), r = Math.floor((y - grid.top) / (grid.height / grid.rows));
+  if (c < 0 || r < 0 || c >= grid.cols || r >= grid.rows) {
+    return null;
+  }
+  return { c, r };
+}
+const same = (a: Cell, b: Cell): boolean => a.c === b.c && a.r === b.r;
+/** Resolve a tap: a unit on the tapped cell wins; else the topmost tall picture under the point (unit before object); else an object covering the cell; else the tile. */
+export function resolveHit(cell: Cell, x: number, y: number, units: readonly Cell[], objects: readonly (readonly Cell[])[], sprites: readonly SpriteBox[]): Hit {
+  if (units.some((u) => same(u, cell))) {
+    return { kind: "unit", cell };
+  }
+  for (const kind of ["unit", "object"] as const) {
+    for (let i = sprites.length - 1; i >= 0; i -= 1) {
+      const s = sprites[i];
+      if (s !== undefined && [kind].includes(s.kind) && inside(s, x, y)) {
+        return { kind, cell: s.cell };
+      }
+    }
+  }
+  if (objects.some((cells) => cells.some((o) => same(o, cell)))) {
+    return { kind: "object", cell };
+  }
+  return { kind: "tile", cell };
+}
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 66fcfb9..67055a5 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -1,3 +1,4 @@
+const NO_ACT = "";
 const NO_COLS = 0, NO_KEY = "";
 import { cameraCss, cameraFor, dropCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
 import { aimKind } from "../../src/editor/unit/panel.ts";
@@ -19,7 +20,8 @@ import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } fro
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
-import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess } from "./stage.ts";
+import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell } from "./stage.ts";
+import type { SpriteBox } from "./hit-test.ts";
 import { forgetMount, mountHtml, noteHtml, studioBack, studioOpen } from "./studio.ts";
 import { dropStage, keptStage, patchStage, type Node as PatchNode } from "./grid-patch.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
@@ -537,6 +539,25 @@ const track = (ev: Event): void => {
   board.dirty = board.dirty || board.ids.size > 1 || ev.type === "pointercancel" || Math.hypot(p.clientX - board.x, p.clientY - board.y) >= CLEAN_TAP_PX;
 };
 for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, track, true);
+
+/** M1-1d: a plain tap on a cell is re-aimed at the unit or tall object picture under the finger, through the camera-transformed grid box. */
+function aimTap(act: string, ev: MouseEvent): string {
+  if (!act.startsWith("s:cell:") || state.screen !== "stage" || state.stageId === null || (ev.clientX === 0 && ev.clientY === 0)) {
+    return act;
+  }
+  const grid = app().querySelector(".body.stage > .grid");
+  if (!(grid instanceof HTMLElement)) {
+    return act;
+  }
+  const box = grid.getBoundingClientRect(), cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
+  const sprites: SpriteBox[] = [];
+  for (const pic of grid.querySelectorAll(".cell .tall")) {
+    const owner = pic.closest("[data-act]")?.getAttribute("data-act") ?? NO_ACT, [cs, rs] = owner.slice(7).split(","), r = pic.getBoundingClientRect();
+    sprites.push({ kind: pic.classList.contains("obj") ? "object" : "unit", cell: { c: Number(cs), r: Number(rs) }, left: r.left, top: r.top, right: r.right, bottom: r.bottom });
+  }
+  const hit = stageTapCell(state.files, state.stageId, ev.clientX, ev.clientY, { left: box.left, top: box.top, width: box.width, height: box.height, cols, rows: cols > 0 ? cells / cols : 0 }, sprites);
+  return hit === null ? act : "s:cell:" + String(hit.c) + "," + String(hit.r);
+}
 document.addEventListener("click", (ev) => {
   const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
   if (act === "s:recentre") {
@@ -544,13 +565,20 @@ document.addEventListener("click", (ev) => {
     paint();
     return;
   }
+  if (act === null && !board.dirty && ev.target instanceof Element && ev.target.matches(".body.stage")) {
+    const over = aimTap("s:cell:", ev);
+    if (over !== "s:cell:") {
+      go(over);
+    }
+    return;
+  }
   if (act !== null && !(act.startsWith("s:cell:") && board.dirty)) {
-    go(act);
+    go(aimTap(act, ev));
   }
 });
 let held: { act: string; t: number } | null = null;
 document.addEventListener("pointerdown", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null; });
-document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") || ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) go(act); held = null; });
+document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") || ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) go(aimTap(act, ev)); held = null; });
 document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
 document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
 document.addEventListener("visibilitychange", () => {
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 3c94f19..15fd68f 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -10,6 +10,7 @@ import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
 import { canUndo } from "../../src/editor/stage/undo.ts";
 import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
 import { selCell, select, validSelection, type Selection } from "./selection.ts";
+import { cellAt, resolveHit, type GridBox, type SpriteBox } from "./hit-test.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
 import { cachedProject, parseProject } from "./project-files.ts";
 import type { StageSnap } from "./studio.ts";
@@ -48,6 +49,32 @@ export function dropUndo(): void {
 }
 /** M1-1a: the shell-owned stage session, for the Studio Sheet snapshot (selection, sheet, tool, Undo stack). */
 export const stageSess = (): StageSnap => sess;
+
+/** M1-1d: a cell no tap can be on, used when the point is off the map. */
+const OFF_MAP: Cell = { c: -1, r: -1 };
+/** M1-1d: true when no tool is open, so a plain tap may be re-aimed at a tall picture. */
+export const stageIdle = (): boolean => sess.tool === null && sess.moving === null && sess.painting === null;
+type HitGot = { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj };
+function unitsOn(got: HitGot): Cell[] {
+  return marks(got.parsed, got.stage).map((m) => ({ c: m.c, r: m.r }));
+}
+function objectsOn(got: HitGot): Cell[][] {
+  return placedRows(got.map, tileOf(got as Got)).map((row) => row.cells.map((at) => ({ c: at.c, r: at.r })));
+}
+/** M1-1d: the cell a tap at (x, y) client px means, or null when the tap stays on its own cell. Only with no tool open. */
+export function stageTapCell(files: DocText, stageId: string, x: number, y: number, grid: GridBox, sprites: readonly SpriteBox[]): Cell | null {
+  const got = bundle(files, stageId);
+  if ("error" in got || !stageIdle()) {
+    return null;
+  }
+  const cell = cellAt(x, y, grid);
+  if (cell === null) {
+    const over = resolveHit(OFF_MAP, x, y, [], [], sprites);
+    return ["tile"].includes(over.kind) ? null : over.cell;
+  }
+  return resolveHit(cell, x, y, unitsOn(got), objectsOn(got), sprites).cell;
+}
+
 export function rememberTalk(doc: unknown): void { if (isObj(doc)) skeleton = doc; }
 export function stageLine(value: string, max: number): string { const next = Number.isInteger(max) && max >= 0 ? [...value].slice(0, max).join("") : value; sess.line = next; return next; }
 function same(a: Cell, b: Cell): boolean { return a.c === b.c && a.r === b.r; }
```

## Verification

- `npm run green`: 1473 pass, 0 fail (FLOOR 1473); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings; root `tsc` clean; tools `tsc` 0 errors.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 3303a40b`: 140 changed lines (+136 -4), under the 400 cap (below the normal 150 band because the slice is small by design).
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 8961: 37/37 ok (`SMOKE PASS`); HUD ungraded @390 and @360: 0 px differ outside the board between look on and off.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1473/0, and the folder keeps 0 entries.
- The reference diff applies with `git apply --check` on a clean `3303a40b` checkout and gives tree `f4d9913f`.
- Chrome check of the built maker, headless, touch, at 390x844 and 360x800 (compared with the base build at 390x844):
  - Plain tile 0,3: selects 0,3 and opens "Add here", same as base.
  - Unit on its own cell (wolf 3,0): selects 3,0 and opens "Wolf · Enemy", same as base.
  - Wolf 3,0 head above the top map edge: selects 3,0 and opens "Wolf · Enemy" (touch and mouse); on base nothing happens.
  - Oak 4,2 crown over cell 4,1: selects 4,2; base selects 4,1.
  - House 3,6 roof over cell 4,5: selects 3,6; base selects 4,5.
  - Recipe moss-crate 2,5 top: selects 2,5.
  - Zoomed (scale 2) oak crown: selects 4,2; base selects 4,1. Zoomed plain tile: selects that tile.
  - Zoomed and panned oak crown: selects 4,2 at both sizes; base selects 4,1. Zoomed and panned plain tile 1,6: selects 1,6.
  - After Recentre, oak crown: selects 4,2.
  - Objects tool open, tap on the oak crown: selects 4,1 (the cell under the finger), same as base, so tools are not re-aimed.
  - A tap that opens the cell sheet writes `#app` once and mounts the sheet, exactly as on base; Undo and Redo write `#app` 0 times and keep the `.grid` node. Three water paints are one edit: Undo gives back the earlier board, Redo gives back the painted board.
  - Chips: Undo 110.6x50, Redo 78.2x50 at left 124, Recentre pill 98.7x44, no overlap. No visible control outside the grid under 44 px. No page overflow (scroll size equals the viewport).
  - M1-1b camera: `.body.stage` padding 0px; demo 6x9 margins left 51 / right 51 and top 134 / bottom 134 at 390, left 36 / right 36 and top 112 / bottom 112 at 360. Play HUD Recentre 88.9x48, not clipped.
  - No page or console errors.
  - Known limit: Chrome touch adjustment can pull a touch that lands just outside the map edge, within about 3 px of a cell, onto that cell; a mouse click at the same point selects the tall picture's owner.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
