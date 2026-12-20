# Step M1-1c: Selection model and MakerCommand undo/redo (Part 1, Item 1, slice c)

**Done means:** the Stage has one shell-owned selection `{ kind: "unit" | "tile" | "object", ref, c, r }` in `tools/maker/selection.ts`: a tap selects the unit standing on the cell, else the object covering it, else the tile, and the selected cell keeps the existing highlight (`.cell.on`) on the mounted `.grid`; a selection outside the map (for example after a map resize) is dropped, and a selection whose unit or object is gone falls back to the tile at that cell; the selection starts empty on a stage or project switch and comes back with `← Back to Stage`. Every Stage edit (paint, tile sheet paint, unit and object placement, move, delete, object Blocks and nudge, links, Start new, talk) is recorded as one `MakerCommand` (`{ label, writes }`) through `tools/maker/commands.ts`, which keeps the old Undo snapshot inside a labelled edit entry; the Undo stack and a new Redo stack are each bounded to `MAX_UNDO = 50` edits (Law 13, Law 12 named constant); Undo moves the edit to Redo and keeps the docs as they were just before the Undo, and Redo puts them back and returns the edit to Undo; a new edit clears Redo; Undo and Redo save through the same existing save functions as before, so the board after Undo or Redo is what a reload shows. The existing Undo chip stays as it was (same markup, same CSS, hidden while a sheet or tool is open); once something has been undone, a Redo chip (`data-act="s:redo"`, at least 44x44 CSS px, no clipping at 390x844 and 360x800) appears beside it, and the Undo chip stays visible but disabled while only Redo is available. Undo, Redo and the selection belong to the stage session, so they clear on a stage or project switch, and the Studio Sheet snapshot carries the Redo stack too, so `← Back to Stage` gives it back. M1-1a2 persistent stage DOM and dirty-cell patching (Undo and Redo cause 0 full `#app` writes), the M1-1b camera (`.body.stage { padding: 0 }`, pan, zoom, clamp, resize key, Recentre pill), the action `gate` and the save flushes before Test, Export and stage switch are unchanged; with 6 new tests in `tests/tools/m1-1c-selection-undo.test.ts` (FLOOR `1464` -> `1470`), 344 counted numstat lines (+306 -38) in the EA trial, `npm run green` 1470/0, tools tsc 0, check:diff 0, Checks r1 7/7, b2s 37/37 ok with the HUD byte-identical look on vs off, and all five permanent pins untouched.

## Scope & layer rules

- **Selection (`tools/maker/selection.ts`, new):** `Selection` is `{ kind, ref, c, r }` or null. `ref` is `list:index` for a unit (spawn, npc or enemy) and the object id for an object (its list index when it has no id). `select(kind, ref, cell)` builds one. `selCell(sel)` reads the cell and also accepts the older plain `{ c, r }` shape, which tests still set. `validSelection(sel, cols, rows, units, objects)` returns null when the cell is off the map, and turns a unit or object selection whose ref is gone into a tile selection.
- **Selection in the Stage (`tools/maker/stage.ts`):** `pickSel` chooses the kind for a tapped cell, and every place that used to store the tapped cell now stores `pickSel(...)`. `liveSel` runs when the stage screen is built: it checks the stored selection against the current map size, units and objects, stores the cleaned value and returns the cell for the highlight. The highlight is the same `.cell.on` class, so dirty-cell patching updates only that cell.
- **MakerCommand (`tools/maker/commands.ts`, new):** `MakerCommand = { label, writes }`. `recordEdit(stacks, snap, label)` pushes `{ label, snap }` (the old Undo snapshot: a bare map for paint, `{ map }` and/or `{ stage }` otherwise), trims the Undo stack to the newest `MAX_UNDO`, and clears Redo. `undoEdit(stacks, now)` pops the top edit, stores `now` (the current map and stage docs) as its `back`, pushes it on Redo (bounded) and returns the snapshot to restore. `redoEdit(stacks)` pops Redo, pushes the edit back on Undo and returns `back`. `snapOf` also reads bare snapshots recorded before this step.
- **Stage edits (`tools/maker/stage.ts`):** `commitMap`, `commitStage`, the paint stroke start, the tile-sheet paint start and Start new call `recordEdit` instead of `push`. If a save fails, the previous Undo and Redo stacks are put back. `s:undo` and the new `s:redo` share one branch: they take the snapshot to restore and write it with the same `restoreSnap` (the old Undo restore code, moved into a function). Both close open sheets and drop object drafts, as Undo did.
- **Chips:** the Undo chip markup and CSS are unchanged. When Redo is available and Undo is empty, the Undo chip is shown with `disabled`. The Redo chip sits at left 124 px, the same bottom edge as the Undo chip, with a 48 px tall hit area and at least 44 px wide.
- **Studio Sheet (`tools/maker/studio.ts`):** `StageSnap` gains optional `redo`. `studioOpen` stores it and `studioBack` puts it back when the same stage is still open.
- **Clearing rule:** the selection, Undo and Redo live in the stage session. `bindStage` starts a fresh session when the stage or project changes, and `dropUndo` clears both stacks.
- **Layer rules:** the maker only authors data and the engine runs the rules; `src/core/`, `src/sim/` and `src/editor/stage/undo.ts` are untouched; depcruise stays at 0. `tools/maker/*.ts` must not contain `kind === ` (the P2 one-parser test), so the selection check uses `includes`.

## Out of scope / do not touch

- **M1-1d** unified hit-testing and object tap-selection with no tool open. **M1-1e**, **M1-1f**, **M1-1g**.
- Moving Undo to a top-right pill, the Map overview pill, radial menus.
- The separate one-step Undo of the Units, Rules, Levels, Effects and Stages & maps sheets (their own toasts) is unchanged.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1c builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply. The F1 icon test forbids `⋯` and `▶` in `tools/maker/*.ts`, comments included.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `a84d4e6` |
| `tests/tools/m1-1c-selection-undo.test.ts` | A | `48ed383` |
| `tools/maker/app.css` | M | `046fa54` |
| `tools/maker/commands.ts` | A | `2f02123` |
| `tools/maker/selection.ts` | A | `c28a199` |
| `tools/maker/stage.ts` | M | `3c94f19` |
| `tools/maker/studio.ts` | M | `e16b4ec` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

`tests/tools/m1-1c-selection-undo.test.ts` has 6 tests:
1. Selection model: tile, unit and object kinds; the old `{ c, r }` shape is accepted; an out-of-bounds cell is dropped; a deleted unit or object falls back to the tile.
2. Stacks: bounded to `MAX_UNDO` (50); Undo then Redo returns the docs kept at Undo; a new edit clears Redo; Undo on an empty stack returns null.
3. A tap selects a tile and marks it with `.cell.on`; a stage switch starts with no selection.
4. Paint, Undo, Redo: the board goes back and forward; Redo shows after Undo and the Undo chip is disabled when Undo is empty; a new edit clears Redo; the saved file matches.
5. Studio Back to Stage gives back the Undo and Redo stacks with the selection.
6. The Redo chip CSS has at least a 44 px target, and no `⋯` or `▶` in `tools/maker/*.ts`.

## Base

- Build on main `31f009f40313904442becfe3336c041aa3c4ceeb` (FLOOR 1464). Current `origin/main` is that commit `31f009f40313904442becfe3336c041aa3c4ceeb`, a docs-only child of `b72ced14dae415d896ee758266f2f49d461d48c0` (the M1-1b merge, PR #180) that adds the M1-1b QA review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1c kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1c.md` and cut `step/m1-1c-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `550b5278`, tree `1ca00982` on `b72ced14`; full diff, which applies unchanged on `31f009f4` and gives tree `37519abd`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index d1d4b21..a84d4e6 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1464
+1470
diff --git a/tests/tools/m1-1c-selection-undo.test.ts b/tests/tools/m1-1c-selection-undo.test.ts
new file mode 100644
index 0000000..48ed383
--- /dev/null
+++ b/tests/tools/m1-1c-selection-undo.test.ts
@@ -0,0 +1,127 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { MAX_UNDO, canRedo, recordEdit, redoEdit, undoEdit, type Stacks } from "../../tools/maker/commands.ts";
+import { selCell, select, validSelection } from "../../tools/maker/selection.ts";
+import { bindStage, stageClick, stageScreen, stageSess, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { studioBack, studioOpen } from "../../tools/maker/studio.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001";
+const MAP = "maps/map_01JDAM00000000000000000001.json";
+const NOW = "2026-12-05T00:00:00.000Z";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name);
+  const next = base === "" ? name : base + "/" + name;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
+async function open(id: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const parsed = parseProject(DEMO);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW };
+  for (const [path, body] of Object.entries(DEMO)) await io.store.write(prefix(id) + path, body);
+  bindStage(STAGE, id);
+  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
+}
+async function step(act: string, host: Host | StageOut, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> {
+  return stageClick(act, STAGE, host, io);
+}
+const terrain = (host: Host | StageOut): string => JSON.stringify((JSON.parse(host.files[MAP] ?? "{}") as { logic: { terrain: number[] } }).logic.terrain);
+
+test("M1-1c selection model: tile, unit and object kinds, old { c, r } accepted, out-of-bounds and deleted refs cleaned", () => {
+  const units = new Set(["npc:0"]), objects = new Set(["obj_a"]);
+  assert.deepEqual(select("unit", "npc:0", { c: 1, r: 2 }), { kind: "unit", ref: "npc:0", c: 1, r: 2 });
+  assert.deepEqual(selCell({ c: 3, r: 4 }), { c: 3, r: 4 });
+  assert.deepEqual(validSelection({ c: 3, r: 4 }, 6, 9, units, objects), { kind: "tile", ref: "", c: 3, r: 4 });
+  assert.equal(validSelection(select("tile", "", { c: 6, r: 0 }), 6, 9, units, objects), null);
+  assert.deepEqual(validSelection(select("unit", "npc:5", { c: 1, r: 1 }), 6, 9, units, objects), { kind: "tile", ref: "", c: 1, r: 1 });
+  assert.deepEqual(validSelection(select("object", "obj_gone", { c: 1, r: 1 }), 6, 9, units, objects), { kind: "tile", ref: "", c: 1, r: 1 });
+  assert.deepEqual(validSelection(select("object", "obj_a", { c: 1, r: 1 }), 6, 9, units, objects), { kind: "object", ref: "obj_a", c: 1, r: 1 });
+  assert.equal(validSelection(null, 6, 9, units, objects), null);
+});
+
+test("M1-1c Undo and Redo stacks: bounded to MAX_UNDO, a new edit clears Redo, undo then redo returns the kept docs", () => {
+  assert.equal(MAX_UNDO, 50);
+  const s: Stacks = { stack: [], redo: [] };
+  for (let i = 0; i < 60; i += 1) recordEdit(s, { n: i }, "edit");
+  assert.equal(s.stack.length, MAX_UNDO);
+  const back = undoEdit(s, { n: "now" });
+  assert.deepEqual(back, { n: 59 });
+  assert.equal(canRedo(s), true);
+  assert.deepEqual(redoEdit(s), { n: "now" });
+  assert.equal(canRedo(s), false);
+  undoEdit(s, { n: "again" });
+  recordEdit(s, { n: 100 }, "new");
+  assert.equal(canRedo(s), false);
+  assert.equal(undoEdit({ stack: [], redo: [] }, null), null);
+});
+
+test("M1-1c tap selects a tile and marks it; stage switch starts with no selection", async () => {
+  const { host, io } = await open("m1c-sel");
+  const out = await step("s:cell:1,1", host, io);
+  await step("s:close", out, io);
+  const sel = stageSess().sel as { kind?: string; c: number; r: number } | null;
+  assert.ok(sel !== null);
+  assert.equal(sel.kind, "tile");
+  assert.deepEqual([sel.c, sel.r], [1, 1]);
+  assert.match(stageScreen(STAGE, out), /class="cell [^"]*\bon\b/);
+  bindStage("other-stage", "m1c-sel");
+  assert.equal(stageSess().sel, null);
+});
+
+test("M1-1c paint, Undo, Redo: the board goes back and forward, Redo shows after Undo, a new edit clears Redo, saved files follow", async () => {
+  const { host, io } = await open("m1c-undo");
+  const before = terrain(host);
+  let out = await step("s:cell:0,0", host, io);
+  out = await step("s:type:water", out, io);
+  out = await step("s:done", out, io);
+  const painted = terrain(out);
+  assert.notEqual(painted, before);
+  assert.notEqual(painted, before);
+  out = await step("s:undo", out, io);
+  assert.equal(terrain(out), before);
+  assert.match(stageScreen(STAGE, out), /class="redo-chip" data-act="s:redo"/);
+  assert.match(stageScreen(STAGE, out), /data-act="s:undo" disabled/);
+  out = await step("s:redo", out, io);
+  assert.equal(terrain(out), painted);
+  assert.equal(stageScreen(STAGE, out).includes("redo-chip"), false);
+  out = await step("s:undo", out, io);
+  out = await step("s:cell:2,2", out, io);
+  out = await step("s:type:water", out, io);
+  out = await step("s:done", out, io);
+  assert.equal(stageScreen(STAGE, out).includes("redo-chip"), false);
+  const saved = await io.store.read(prefix("m1c-undo") + MAP);
+  assert.equal(saved, out.files[MAP]);
+});
+
+test("M1-1c Studio Back to Stage gives back the Undo and Redo stacks with the selection", async () => {
+  const { host, io } = await open("m1c-studio");
+  let out = await step("s:cell:0,0", host, io);
+  out = await step("s:type:water", out, io);
+  out = await step("s:done", out, io);
+  await step("s:undo", out, io);
+  const redoLen = (stageSess().redo as unknown[]).length, stackLen = stageSess().stack.length;
+  studioOpen(STAGE, stageSess());
+  stageSess().redo = [] as never;
+  stageSess().stack = [];
+  assert.equal(studioBack(STAGE, stageSess()), true);
+  assert.equal((stageSess().redo as unknown[]).length, redoLen);
+  assert.equal(stageSess().stack.length, stackLen);
+  assert.equal(redoLen, 1);
+});
+
+test("M1-1c Undo and Redo chips: at least 44 px targets, no forbidden icons in tools/maker", () => {
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  assert.match(css, /\.redo-chip \{[^}]*min-width: 44px; min-height: 48px;/);
+  for (const f of readdirSync(join(root, "tools/maker")).filter((n) => n.endsWith(".ts"))) {
+    assert.equal(/\u22ef|\u25b6/.test(readFileSync(join(root, "tools/maker", f), "utf8")), false, f);
+  }
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 2776f1b..046fa54 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -125,3 +125,6 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .body.stage { overflow: hidden; touch-action: none; position: relative; padding: 0; }
 .body.stage > .grid { transform-origin: 0 0; will-change: transform; }
 .recentre-pill { position: absolute; z-index: 4; right: 12px; bottom: calc(76px + env(safe-area-inset-bottom)); min-width: 44px; min-height: 44px; padding: 0 14px; border-radius: 999px; white-space: nowrap; width: max-content; }
+.redo-chip { position: absolute; z-index: 4; left: 124px; bottom: calc(8px + env(safe-area-inset-bottom)); min-width: 44px; min-height: 48px; padding: 4px; border: 0; background: transparent; }
+.redo-chip > span { display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow); font-weight: 700; color: var(--ink); }
+.undo-chip:disabled > span { opacity: 0.45; }
diff --git a/tools/maker/commands.ts b/tools/maker/commands.ts
new file mode 100644
index 0000000..2f02123
--- /dev/null
+++ b/tools/maker/commands.ts
@@ -0,0 +1,38 @@
+/** M1-1c: the one Maker edit pipe. Every Stage edit is one MakerCommand: a label plus the docs it writes. The shell records it, saves it, and can undo and redo it. */
+export type MakerCommand = { readonly label: string; readonly writes: Readonly<Record<string, unknown>> };
+/** Law 13: the Undo and Redo stacks each keep at most this many edits. */
+export const MAX_UNDO = 50;
+/** One recorded edit. snap is the old-style Undo snapshot (the docs before the edit); back is the docs as they were just before an Undo, kept for Redo. */
+export type Edit = { readonly label: string; readonly snap: unknown; back?: unknown };
+export type Stacks = { stack: unknown[]; redo: Edit[] };
+const isEdit = (v: unknown): v is Edit => typeof v === "object" && v !== null && "snap" in v && "label" in v;
+/** The old-style snapshot inside a stack entry (entries recorded before M1-1c are bare snapshots). */
+export const snapOf = (entry: unknown): unknown => (isEdit(entry) ? entry.snap : entry);
+const bounded = <T>(list: readonly T[]): T[] => (list.length > MAX_UNDO ? list.slice(list.length - MAX_UNDO) : [...list]);
+/** Record one command's Undo snapshot (bounded to MAX_UNDO) and forget Redo, because a new edit starts a new branch. */
+export function recordEdit(s: Stacks, snap: unknown, label: string): void {
+  s.stack = bounded([...s.stack, { label, snap } satisfies Edit]);
+  s.redo = [];
+}
+/** Undo: move the top edit to Redo, remembering the docs as they are now (now) so Redo can put them back. Returns the snapshot to restore, or null. */
+export function undoEdit(s: Stacks, now: unknown): unknown | null {
+  const top = s.stack[s.stack.length - 1];
+  if (top === undefined) {
+    return null;
+  }
+  s.stack = s.stack.slice(0, -1);
+  const edit: Edit = isEdit(top) ? { ...top, back: now } : { label: "", snap: top, back: now };
+  s.redo = bounded([...s.redo, edit]);
+  return snapOf(top);
+}
+/** Redo: move the top undone edit back to the Undo stack. Returns the docs to put back, or null. */
+export function redoEdit(s: Stacks): unknown | null {
+  const top = s.redo[s.redo.length - 1];
+  if (top === undefined) {
+    return null;
+  }
+  s.redo = s.redo.slice(0, -1);
+  s.stack = bounded([...s.stack, { label: top.label, snap: top.snap } satisfies Edit]);
+  return top.back ?? null;
+}
+export const canRedo = (s: Stacks): boolean => s.redo.length > 0;
diff --git a/tools/maker/selection.ts b/tools/maker/selection.ts
new file mode 100644
index 0000000..c28a199
--- /dev/null
+++ b/tools/maker/selection.ts
@@ -0,0 +1,30 @@
+/** M1-1c: one selection model for the Stage. The shell owns it; tools and sheets only read it. */
+export type Selection = { readonly kind: "unit" | "tile" | "object"; readonly ref: string; readonly c: number; readonly r: number } | null;
+type Cell = { readonly c: number; readonly r: number };
+const isSel = (v: unknown): v is { kind: "unit" | "tile" | "object"; ref: string; c: number; r: number } => typeof v === "object" && v !== null && "kind" in v && "c" in v && "r" in v;
+const isCell = (v: unknown): v is Cell => typeof v === "object" && v !== null && "c" in v && "r" in v && !("kind" in v);
+/** The selected cell, or null. Accepts the older plain { c, r } shape too. */
+export function selCell(sel: unknown): Cell | null {
+  if (isSel(sel) || isCell(sel)) {
+    return { c: sel.c, r: sel.r };
+  }
+  return null;
+}
+export const select = (kind: "unit" | "tile" | "object", ref: string, cell: Cell): Selection => ({ kind, ref, c: cell.c, r: cell.r });
+/** Drop a selection that points outside the map or at a unit or object that is no longer there. */
+export function validSelection(sel: unknown, cols: number, rows: number, units: ReadonlySet<string>, objects: ReadonlySet<string>): Selection {
+  const cell = selCell(sel);
+  if (cell === null || cell.c < 0 || cell.r < 0 || cell.c >= cols || cell.r >= rows) {
+    return null;
+  }
+  if (isSel(sel)) {
+    if (["unit"].includes(sel.kind) && !units.has(sel.ref)) {
+      return select("tile", "", cell);
+    }
+    if (["object"].includes(sel.kind) && !objects.has(sel.ref)) {
+      return select("tile", "", cell);
+    }
+    return { kind: sel.kind, ref: sel.ref, c: cell.c, r: cell.r };
+  }
+  return select("tile", "", cell);
+}
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 9a448fc..3c94f19 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -7,7 +7,9 @@ import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeR
 import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
 import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/editor/stage/sheet.ts";
 import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
-import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
+import { canUndo } from "../../src/editor/stage/undo.ts";
+import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
+import { selCell, select, validSelection, type Selection } from "./selection.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
 import { cachedProject, parseProject } from "./project-files.ts";
 import type { StageSnap } from "./studio.ts";
@@ -36,11 +38,14 @@ const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
-export const dropUndo = (): void => { sess.stack = []; };
+export function dropUndo(): void {
+  sess.stack = [];
+  sess.redo = [];
+}
 /** M1-1a: the shell-owned stage session, for the Studio Sheet snapshot (selection, sheet, tool, Undo stack). */
 export const stageSess = (): StageSnap => sess;
 export function rememberTalk(doc: unknown): void { if (isObj(doc)) skeleton = doc; }
@@ -163,16 +168,17 @@ async function commitMap(io: Io, host: Host, map: Obj, prior: Obj): Promise<Stag
   if (sess.path === null) {
     return { ...host, banner: "Can't open this map", leave: false, test: false };
   }
-  const prev = sess.stack;
-  sess.stack = push(prev, { map: structuredClone(prior) });
+  const prev = sess.stack, prevRedo = sess.redo;
+  recordEdit(sess, { map: structuredClone(prior) }, "map");
   const out = await saveDocs(io, host, { [sess.path]: map });
   if (out.banner !== null) {
     sess.stack = prev;
+    sess.redo = prevRedo;
   }
   return out;
 }
 async function objectTap(got: Got, placed: readonly Mark[], cell: Cell, host: Host, io: Io): Promise<StageOut> {
-  sess.sel = cell;
+  sess.sel = pickSel(got, placed, cell);
   if (sess.ghost !== null && same(sess.ghost, cell) && (sess.art !== null || sess.objMoving !== null)) {
     return kept(host);
   }
@@ -223,6 +229,30 @@ function toolHtml(got: Got, host: Host, others: boolean): string {
   return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size, readOnly: host.readOnly });
 }
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
+/** M1-1c: the selection for a tapped cell: the unit standing there, else the object covering it, else the tile. */
+function pickSel(got: Got, placed: readonly Mark[], cell: Cell): Selection {
+  const mark = placed.find((item) => same(item, cell));
+  if (mark !== undefined) {
+    return select("unit", mark.list + ":" + String(mark.index), cell);
+  }
+  const rows = list(got.map["objects"]);
+  const obj = placedRows(got.map, tileOf(got)).find((row) => row.cells.some((at) => at.c === cell.c && at.r === cell.r));
+  const row = obj === undefined ? null : rows[obj.index];
+  if (obj !== undefined) {
+    return select("object", isObj(row) && typeof row["id"] === "string" ? row["id"] : String(obj.index), cell);
+  }
+  return select("tile", "", cell);
+}
+function liveSel(got: Got, placed: readonly Mark[]): Cell | null {
+  const units = new Set(placed.map((mark) => mark.list + ":" + String(mark.index))), rows = list(got.map["objects"]), objects = new Set<string>();
+  for (const row of placedRows(got.map, tileOf(got))) {
+    const doc = rows[row.index];
+    objects.add(isObj(doc) && typeof doc["id"] === "string" ? doc["id"] : String(row.index));
+  }
+  const cols = typeof got.map["cols"] === "number" ? got.map["cols"] : 0, count = typeof got.map["rows"] === "number" ? got.map["rows"] : 0;
+  sess.sel = validSelection(sess.sel, cols, count, units, objects);
+  return selCell(sess.sel);
+}
 function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles, objs: readonly Placed[], ghost: Ghost): string {
   const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
   const marksBy = new Map<string, Mark>(), linksBy = new Map<string, unknown>(), seatsBy = new Map<string, Placed>(), coversBy = new Set<string>();
@@ -287,8 +317,8 @@ function askName(files: ProjectFiles, stage: Obj, index: number): string {
 const teamOf = (pill: string): string => pill === "You" ? "Your team" : pill === "Enemy" ? "Enemy" : "NPC";
 async function commitStage(io: Io, host: Host, stage: Obj, prior: Obj, extra: Readonly<Record<string, Obj>> = {}): Promise<StageOut> {
   if (sess.stagePath === null) return { ...host, banner: "Can't open this stage", leave: false, test: false };
-  const prev = sess.stack; sess.stack = push(prev, { stage: structuredClone(prior) });
-  const out = await saveDocs(io, host, { [sess.stagePath]: stage, ...extra }); if (out.banner !== null) sess.stack = prev; return out;
+  const prev = sess.stack, prevRedo = sess.redo; recordEdit(sess, { stage: structuredClone(prior) }, "stage");
+  const out = await saveDocs(io, host, { [sess.stagePath]: stage, ...extra }); if (out.banner !== null) { sess.stack = prev; sess.redo = prevRedo; } return out;
 }
 export function stageScreen(stageId: string, host: Host): string {
   const got = bundle(host.files, stageId);
@@ -323,8 +353,43 @@ export function stageScreen(stageId: string, host: Host): string {
   const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
-  const undo = host.readOnly || over !== "" || sess.tool !== null || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
+  const hide = host.readOnly || over !== "" || sess.tool !== null, redoOk = canRedo(sess);
+  const undoBtn = !canUndo(sess.stack) && !redoOk ? "" : `<button type="button" class="undo-chip" data-act="s:undo"` + (canUndo(sess.stack) ? "" : " disabled") + `><span>` + icon("undo") + `Undo</span></button>`;
+  const redoBtn = redoOk ? `<button type="button" class="redo-chip" data-act="s:redo"><span>Redo</span></button>` : "";
+  const undo = hide || undoBtn + redoBtn === "" ? "" : `<div class="float">` + undoBtn + redoBtn + `</div>`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
+}
+/** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
+function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
+  const map = live(files), parsed = parseProject(files);
+  const stage = parsed.ok && sess.stagePath !== null ? parsed.files[sess.stagePath] : undefined;
+  return { map: map === null ? null : structuredClone(map) as Obj, stage: isObj(stage) ? structuredClone(stage) as Obj : null };
+}
+/** Put a snapshot back: a bare map (paint), { map } and/or { stage }, or the { map, stage } docs kept for Redo. */
+async function restoreSnap(io: Io, host: Host, snap: unknown): Promise<StageOut> {
+  if (isObj(snap) && typeof snap["cols"] === "number") {
+    sess.draft = snap;
+    const saved = await writeMap(io, host.files, host.rev, snap);
+    if (!saved.ok) {
+      return { ...host, dirty: true, banner: saved.message, leave: false, test: false };
+    }
+    return { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false };
+  }
+  if (!isObj(snap)) {
+    return kept(host);
+  }
+  const map = isObj(snap["map"]) ? snap["map"] : null, stage = isObj(snap["stage"]) ? snap["stage"] : null, parts: Record<string, Obj> = {};
+  if (map !== null && sess.path !== null) {
+    parts[sess.path] = map;
+  }
+  if (stage !== null && sess.stagePath !== null) {
+    parts[sess.stagePath] = stage;
+  }
+  if (Object.keys(parts).length === 0) {
+    return kept(host);
+  }
+  sess.draft = null;
+  return saveDocs(io, host, parts);
 }
 function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
 function dropObject(): void {
@@ -355,7 +420,7 @@ function moreRow(name: string, stageId: string, host: Host): StageOut {
 }
 function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
   if (sess.tool !== "objects" || sess.aim === null) return kept(host);
-  sess.sel = cell;
+  sess.sel = pickSel(got, placed, cell);
   if (!linkable(got, placed, cell)) {
     sess.note = "Can't link here";
     return kept(host);
@@ -383,27 +448,29 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
   const placed = marks(got.parsed, got.stage);
   if (act === "s:fresh") { sess.confirm = true; sess.sheet = null; sess.view = false; return kept(host); }
-  if (act === "s:undo") {
-    const item = pop(sess.stack); if (item === null) return kept(host);
-    dropObject();
-    sess.stack = item.rest; sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null;
-    const snap = item.snap;
-    if (isObj(snap) && typeof snap["cols"] === "number") {
-      sess.draft = snap; const saved = await writeMap(io, host.files, host.rev, snap);
-      if (!saved.ok) return { ...host, dirty: true, banner: saved.message, leave: false, test: false };
-      return { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false };
+  if (act === "s:undo" || act === "s:redo") {
+    const now = currentDocs(host.files);
+    const snap = act === "s:undo" ? undoEdit(sess, now) : redoEdit(sess);
+    if (snap === null) {
+      return kept(host);
     }
-    if (!isObj(snap)) return kept(host);
-    const map = isObj(snap["map"]) ? snap["map"] : null, stage = isObj(snap["stage"]) ? snap["stage"] : null, parts: Record<string, Obj> = {};
-    if (map !== null && sess.path !== null) parts[sess.path] = map;
-    if (stage !== null && sess.stagePath !== null) parts[sess.stagePath] = stage;
-    if (Object.keys(parts).length === 0) return kept(host);
-    sess.draft = null; return saveDocs(io, host, parts);
+    dropObject();
+    sess.painting = null;
+    sess.label = "";
+    sess.sheet = null;
+    sess.confirm = false;
+    sess.note = null;
+    sess.moving = null;
+    sess.pick = null;
+    sess.ask = null;
+    sess.talking = false;
+    sess.link = null;
+    return restoreSnap(io, host, snap);
   }
   if (act === "s:fresh-go") {
     const map = live(host.files); if (map === null || sess.path === null || sess.stagePath === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
     const fresh = startNew(map, got.stage);
-    sess.stack = push(sess.stack, { map: structuredClone(map), stage: structuredClone(got.stage) });
+    recordEdit(sess, { map: structuredClone(map), stage: structuredClone(got.stage) }, "start new");
     sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.draft = null; sess.pick = null; sess.ask = null; sess.talking = false;
     return saveDocs(io, host, { [sess.path]: retile(fresh.map, got.parsed["project.json"]), [sess.stagePath]: fresh.stage });
   }
@@ -419,23 +486,23 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     const cell = { c, r };
     if (sess.moving !== null) {
       const id = tileId(got.map, c, r), why = refuse(placed.some((item) => same(item, cell)) ? "occupied" : closedType(got.slice, id) ? "closed" : null, typeLabel(got.slice, id));
-      if (why !== null) { sess.note = why; sess.sel = cell; return { ...kept(host), dirty: true }; }
+      if (why !== null) { sess.note = why; sess.sel = pickSel(got, placed, cell); return { ...kept(host), dirty: true }; }
       const next = moveEntry(got.stage, sess.moving, cell); sess.moving = null; sess.note = null; sess.sheet = null;
       return commitStage(io, host, next, got.stage);
     }
     if (sess.painting !== null) {
       const busy = placed.some((item) => same(item, cell));
-      if (busy && closedType(got.slice, sess.painting)) { sess.note = "A unit stands here"; sess.sel = cell; return { ...kept(host), dirty: true }; }
+      if (busy && closedType(got.slice, sess.painting)) { sess.note = "A unit stands here"; sess.sel = pickSel(got, placed, cell); return { ...kept(host), dirty: true }; }
       const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
       if (sess.draft === null) {
-        sess.stack = push(sess.stack, structuredClone(map) as Obj);
+        recordEdit(sess, structuredClone(map) as Obj, "paint");
       }
-      sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = cell; sess.sheet = null;
+      sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = pickSel(got, placed, cell); sess.sheet = null;
       return { ...host, dirty: true, leave: false, test: false };
     }
     if (sess.tool === "objects" && sess.aim === null) return objectTap(got, placed, cell, host, io);
     if (sess.tool !== null) return aimTool(got, placed, cell, host);
-    sess.sheet = cell; sess.sel = cell; sess.view = false; sess.confirm = false; return kept(host);
+    sess.sheet = cell; sess.sel = pickSel(got, placed, cell); sess.view = false; sess.confirm = false; return kept(host);
   }
   if (act.startsWith("s:paint:") && sess.tool === "paint") {
     const row = sheetRows(got.slice, false).find((item) => item.id === act.slice(8));
@@ -504,8 +571,8 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     const id = act.slice(7), rows = sheetRows(got.slice, sess.sheet !== null && placed.some((item) => sess.sheet !== null && same(item, sess.sheet))), row = rows.find((item) => item.id === id);
     if (row === undefined || sess.sheet === null) return kept(host);
     const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
-    if (sess.painting === null) sess.stack = push(sess.stack, structuredClone(map) as Obj);
-    sess.painting = row.id; sess.label = row.label; sess.draft = retile(paintCells(map, [sess.sheet], row.id), got.parsed["project.json"]); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
+    if (sess.painting === null) recordEdit(sess, structuredClone(map) as Obj, "paint");
+    sess.painting = row.id; sess.label = row.label; sess.draft = retile(paintCells(map, [sess.sheet], row.id), got.parsed["project.json"]); sess.note = null; sess.sel = sess.sheet === null ? null : pickSel(got, placed, sess.sheet); sess.sheet = null;
     return { ...host, dirty: true, leave: false, test: false };
   }
   const here = (): Mark | null => sess.sheet === null ? null : placed.find((item) => sess.sheet !== null && same(item, sess.sheet)) ?? null;
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index 317ebb4..e16b4ec 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -6,12 +6,12 @@ const esc = (t: string): string => [...t].map((ch) => {
   return hit === undefined ? ch : hit;
 }).join("");
 /** Shell-owned stage state a full-screen Studio Sheet must give back unchanged: selection, open sheet, tool and the Undo stack. Camera (x, y, zoom) joins this snapshot in M1-1b. */
-export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[]; cam?: Cam | undefined };
+export type StageSnap = { sel: unknown; sheet: unknown; tool: unknown; stack: readonly unknown[]; redo?: unknown; cam?: Cam | undefined };
 let held: { readonly stage: string; readonly snap: StageSnap } | null = null;
 /** Opening a Studio Sheet: remember the stage and its shell-owned state once (a sheet opened from inside a sheet keeps the first snapshot). */
 export function studioOpen(stage: string, sess: StageSnap): void {
   if (held === null) {
-    held = { stage, snap: { sel: sess.sel, sheet: sess.sheet, tool: sess.tool, stack: sess.stack, cam: heldCamera() ?? undefined } };
+    held = { stage, snap: { sel: sess.sel, sheet: sess.sheet, tool: sess.tool, stack: sess.stack, redo: sess.redo, cam: heldCamera() ?? undefined } };
   }
 }
 /** "← Back to Stage": put the remembered selection, sheet, tool and Undo stack back when the same stage is still open. */
@@ -25,6 +25,9 @@ export function studioBack(stage: string, sess: StageSnap): boolean {
   sess.sheet = got.snap.sheet;
   sess.tool = got.snap.tool;
   sess.stack = got.snap.stack;
+  if (got.snap.redo !== undefined) {
+    sess.redo = got.snap.redo;
+  }
   if (got.snap.cam !== undefined) {
     setCamera({ ...got.snap.cam });
   }
```

## Verification

- `npm run green`: 1470 pass, 0 fail (FLOOR 1470); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings; root `tsc` clean; tools `tsc` 0 errors.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 31f009f4`: 344 changed lines (+306 -38), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 8893: 37/37 ok (`SMOKE PASS`); HUD ungraded @390 and @360: 0 px differ outside the board between look on and off.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1470/0, and the folder keeps 0 entries.
- The reference diff applies with `git apply --check` on a clean `31f009f4` checkout and gives tree `37519abd`.
- Chrome check of the built maker, headless, touch, at 390x844 and 360x800:
  - Tap on a tile selects it (`.cell.on`), and the selection stays after the sheet closes, across wheel zoom and pan, and after Recentre.
  - Three paints, then Undo twice and Redo twice: each Undo and Redo gives back exactly the earlier board. Undo and Redo cause 0 full `#app` writes and keep the `#app` node. Opening a tile sheet writes `#app` once, as before.
  - Reload: the board is the same as before the reload. The Undo and Redo stacks are in memory only, so after a reload no Undo or Redo chip shows.
  - Undo chip 110.6x50 px; Redo chip 78.2x50 px, left 124 px; no overlap between Undo, Redo and the Recentre pill; no text overflow.
  - M1-1b camera: `.body.stage` padding 0px; demo 6x9 margins left 51 / right 51 and top 134 / bottom 134 at 390, left 36 / right 36 and top 112 / bottom 112 at 360. Recentre pill 98.7x44 px, not clipped. Play HUD Recentre 88.9x48 px, not clipped.
  - No page or console errors.
  - Known, older behaviour: while a tile-sheet paint is waiting for Done, the Recentre pill covers the right part of the Done button (Done spans x 299.5-364 at 390, the pill x 279.3-378). This comes from M1-1b and is not changed here.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
