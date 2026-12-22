# Step M1-1k: contextual radial wheel on tap-selected Units, Objects and Tiles (Part 1, shell chrome slice k)

**Done means:** with no tool open, a plain tap on the stage selects what is under the finger and opens the contextual radial wheel around it instead of the cell sheet: a Unit wheel with "What do they do?" pinned first on page 1, an Object wheel with Turn / Facing (only on objects with facing frames), and a Tile wheel. Every wedge is 58 px (at least 44 px), the wheel stays inside the screen at 390x844 and 360x800, and every action that worked before is still reachable from the wheel or from the sheet it opens.

- **Radial module (`tools/maker/radial.ts`, new):**
  - `radialPages(items, first)` applies the hard 6x2 radial cap of the M1-1a registry (`radialPages` in `registry.ts`): at most 6 wedges a ring and at most 2 rings. Up to 6 actions sit on one ring; with more, page 1 holds 5 actions plus More and page 2 holds Back plus up to 5 actions (at most 10 actions). `first` ("what", the Unit "What do they do?") is kept first on page 1. The page wedges read plain More and Back.
  - `clampRing(x, y, radius, vw, vh, pad)` moves the ring centre so every wedge within `radius` of it stays inside the viewport, with a safe padding on each side (top under the header, bottom above the dock, left and right edges).
  - `RADIAL_ACTIONS` is the static list of actions per kind (unit, object, tile), so Part 2 and Part 3 add actions there without rewriting the wheel.
  - `radialHtml(view)` draws a clear catch layer (a tap outside closes the wheel) and the ring: wedges placed on a circle of reach 92 px around the centre, each 58x58 px.
- **Opening (`home.ts`, `stage.ts`):** on the Stage screen, a plain cell tap (or hold) with no tool, paint, move or dock Move pick waiting, in an editable project, is sent as `s:rad:open:<c>,<r>`. The M1-1d re-aim still picks the unit or tall object picture under the finger. The tapped cell is selected as before (M1-1c). A touch hold (about 0.5 s or more) opens the wheel on finger lift; the click the browser then sends for that same hold is swallowed once, so it cannot land on the new catch layer and close the wheel it just opened (r1 fix). The next real touch starts fresh, so a later tap outside still closes the wheel. The direct `s:cell:` action still opens the existing cell sheet, so existing tests and every sheet entry stay as they are. Read-only projects keep today's behaviour (no sheet, no wheel). While Paint, Objects, Walls, a move or the dock Move pick is active, taps work exactly as before.
- **Unit wheel:** "What do they do?", Move, Edit, Details, Test, Remove.
  - "What do they do?" is pinned first. For an NPC it opens the existing "What do they do?" sheet (Just stand here, Talk, talk line and Save). For a team or enemy unit it opens that unit's editor (Unit Studio).
  - Move starts the existing unit move ("Moving X · Tap a tile"). Edit opens the unit editor. Test runs the existing unit Test. Remove deletes the unit as one undoable edit.
  - Details opens the existing unit sheet (Edit, Move, Delete, Test, and What do they do? for an NPC).
- **Object wheel:** Turn / Facing, Move, Blocks, Details, Remove, Close.
  - Turn / Facing shows only when the object's asset has facing frames (M1-1g). Each tap stores the next drawn facing (S, W, N, E order, skipping facings whose frame was not drawn; nothing stored means South) as one undoable map edit through the existing `setFacing`. Only the stored values "N", "E", "S", "W" are written. The wheel stays open so the creator can turn again; Undo steps back one turn at a time.
  - Blocks toggles "Blocks the way" with the existing check ("Can't stand here"). Move starts the existing object move. Details opens the existing placed-object sheet (Facing, Blocks the way, nudge pad, Move, Delete, Done). Remove deletes the object as one undoable edit. Close closes the wheel.
  - A no-tool tap on an object (its footprint or tall picture) now selects the object and opens its wheel (UX row 46).
  - Move starts the existing object move ("Moving object · Tap a tile") with no tool open. The next stage tap on a tile is routed to the object-move handler even though the Objects tool is off, so the object moves to that tile as one undoable edit, the moving chip clears, and no "Add here" sheet opens (r1 fix: the wheel's Move used to turn the Objects tool off again before the destination tap, so the tap opened "Add here" and the object stayed put). Undo moves the object back.
- **Tile wheel:** Add, Paint, Object, Unit, Close. Add and Unit open the existing "Add here" sheet (Tile c,r; place Your team start / NPC / Enemy; Ground / Terrain; links, and link rows when the tile has a link). Paint opens the Paint drawer, Object opens the Objects drawer. Close closes the wheel.
- **Closing:** a tap outside the wheel (the catch layer), Close, or any other stage action closes it. The wheel sits in a permanent `<div class="radial-layer">`, so opening and closing it keeps the persistent stage DOM (M1-1a2): the grid node is the same before and after.
- M1-1a to M1-1j and M1-2b, `MakerCommand` Undo/Redo, the action gate and the save flushes are unchanged.

## Scope & layer rules

- **Maker only:** `tools/maker/` radial, stage, home and styles. No engine, reader, schema or version change. The maker only authors data; the engine runs the rules. Object facing uses the existing optional `objects[].facing` (project-format r47 CN-034) and writes nothing new.
- **Registry:** the wheel reads the M1-1a caps `RADIAL_WEDGES` and `RADIAL_PAGES` through `registry.ts`; the radial rows `radial:unit`, `radial:object`, `radial:object-face` and `radial:tile` are already declared there.
- **Tests:** `tests/tools/m1-1k-radial.test.ts` (5 new); `tests/FLOOR` 1509 to 1514.

## Out of scope / do not touch

- More than 10 actions on one wheel, Ability / QTE / Talents wedges, link radial actions and object facing on recipes or 1-frame props: later slices. Horizon backdrop picker: M1-2d. `project.settings.effectTier`: M1-3e.
- Do not touch `src/core/`, `src/sim/`, `tools/f3c-trial/`, `tools/f3c-b-trial/`, `handoff/steps/tests/step-f3c-b2s/` or its `SHA256SUMS`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, the guide, or `gh-pages`. The M1-1k builder never publishes `gh-pages`.
- F1 icon rule (no `⋯` or `▶` characters in `tools/maker/*.ts`), P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`), Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `00b89bd` |
| `tests/tools/m1-1k-radial.test.ts` | A | `c971bb5` |
| `tools/maker/app.css` | M | `9290b22` |
| `tools/maker/home.ts` | M | `d6de037` |
| `tools/maker/radial.ts` | A | `008f91b` |
| `tools/maker/stage.ts` | M | `7028067` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1k-radial.test.ts` (4):
  1. `radialPages`: 6 unit actions stay on one ring with "What do they do?" first; 15 actions give 2 rings of at most 6 wedges, More last on page 1, Back first on page 2, the pinned action first, and 10 real actions kept.
  2. `clampRing`: at 390x844 and 360x800, corners and edges clamp so the ring plus its radius stays inside the padding on every side; a centre point stays put.
  3. Taps: an NPC and the Knight open the unit wheel with "What do they do?" first; Details opens the unit sheet; Edit returns the unit id; an oak opens the object wheel without Turn / Facing; object Details opens the placed-object sheet; a tile opens the tile wheel; Add opens "Add here"; Paint opens the Paint drawer; Close shuts the wheel; `s:cell:` still opens "Add here"; read-only and Paint mode open no wheel.
  4. Turn / Facing on a directional object cycles the stored facing W, N, E, S and keeps the wheel open; Undo steps back E, then removes the facing; object Remove deletes one object and Undo restores it.

## Base

- Build on main `0caa1277dbdad96cd9e2558d4c36abf32db2cc52` (FLOOR 1509), the docs-only child of the M1-1j merge (PR #190) that adds the M1-1j QA branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1k kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1k.md` and cut `step/m1-1k-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `b2cf632`, tree `bf975250` on `0caa1277`; full diff)
diff --git a/tests/FLOOR b/tests/FLOOR
index 4990204..00b89bd 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1509
+1514
diff --git a/tests/tools/m1-1k-radial.test.ts b/tests/tools/m1-1k-radial.test.ts
new file mode 100644
index 0000000..c971bb5
--- /dev/null
+++ b/tests/tools/m1-1k-radial.test.ts
@@ -0,0 +1,136 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { clampRing, radialPages, RADIAL_ACTIONS } from "../../tools/maker/radial.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json";
+const NOW = "2026-12-22T00:00:00.000Z";
+type Obj = Record<string, unknown>;
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => (statSync(join(at, name)).isDirectory() ? readDir(join(at, name), base === "" ? name : `${base}/${name}`) : { [base === "" ? name : `${base}/${name}`]: readFileSync(join(at, name), "utf8") })));
+const DEMO: Record<string, string> = readDir(join(root, "data/templates/demo.tileproj"));
+/** The demo with house-1 on the knight's 4-facing sheet, so Turn / Facing applies (as in M1-1g). */
+const facedMap = JSON.parse(DEMO[MAP] ?? "{}") as Obj;
+facedMap["objects"] = (facedMap["objects"] as Obj[]).map((o) => (o["id"] === "house-1" ? { ...o, assetId: "asset_341db3a88e232227" } : o));
+const FACED: Record<string, string> = { ...DEMO, [MAP]: JSON.stringify(facedMap) };
+async function open(id: string, files: Record<string, string> = DEMO, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW };
+  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(STAGE, id);
+  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
+}
+const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => {
+  let out: StageOut = { ...host, leave: false, test: false };
+  for (const act of acts) out = await stageClick(act, STAGE, out, io);
+  return out;
+};
+const wedges = (html: string): string[] => [...html.matchAll(/class="wedge[^"]*" data-act="s:rad:([^"]+)"[^>]*>([^<]*)</g)].map((m) => m[2] ?? "");
+const wheel = (html: string): string | null => /data-radial="(\w+)"/.exec(html)?.[1] ?? null;
+const objsOf = (files: unknown): Obj[] => {
+  const p = parseProject(files as Record<string, string>);
+  return p.ok ? ((p.files[MAP] as Obj)["objects"] as Obj[]) : [];
+};
+const facingOf = (files: unknown, id: string): unknown => objsOf(files).find((o) => o["id"] === id)?.["facing"];
+const atOf = (files: unknown, id: string): unknown => objsOf(files).find((o) => o["id"] === id)?.["at"];
+test("M1-1k radialPages: at most 6 wedges a ring and 2 rings, More then Back when paging, and a pinned first action stays on page 1", () => {
+  const six = radialPages(RADIAL_ACTIONS.unit, "what");
+  assert.equal(six.length, 1);
+  assert.deepEqual(six[0]?.map((w) => w.label), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
+  const many = Array.from({ length: 14 }, (_, n) => ({ id: "a" + String(n), label: "A" + String(n) }));
+  const pages = radialPages([...many, { id: "what", label: "What do they do?" }], "what");
+  assert.equal(pages.length, 2);
+  assert.equal(pages.every((p) => p.length <= 6), true);
+  assert.equal(pages[0]?.[0]?.id, "what");
+  assert.deepEqual(pages[0]?.at(-1), { id: "page:next", label: "More", page: true });
+  assert.deepEqual(pages[1]?.[0], { id: "page:back", label: "Back", page: true });
+  assert.equal(pages.flat().filter((w) => !w.page).length, 10);
+});
+test("M1-1k clampRing: the ring stays inside 390x844 and 360x800 with safe padding on every side", () => {
+  const pad = { top: 60, right: 4, bottom: 84, left: 4 }, radius = 92;
+  for (const [vw, vh] of [[390, 844], [360, 800]] as const) {
+    for (const [x, y] of [[0, 0], [vw, vh], [2, vh - 2], [vw - 2, 2], [200, 400]] as const) {
+      const c = clampRing(x, y, radius, vw, vh, pad);
+      assert.equal(c.x - radius >= pad.left && c.x + radius <= vw - pad.right, true, String(vw) + " x");
+      assert.equal(c.y - radius >= pad.top && c.y + radius <= vh - pad.bottom, true, String(vh) + " y");
+    }
+    assert.deepEqual(clampRing(200, 400, radius, vw, vh, pad), { x: 200, y: 400 });
+  }
+});
+test("M1-1k tap-selected unit, object and tile open their contextual wheel; Details and Add open the existing sheets; tap outside closes", async () => {
+  const { host, io } = await open("m11k_a");
+  let out = await run(["s:rad:open:3,4"], host, io), html = stageScreen(STAGE, out);
+  assert.equal(wheel(html), "unit");
+  assert.deepEqual(wedges(html), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
+  assert.equal(html.includes('class="radial-layer"'), true);
+  assert.equal(html.includes("<h2>"), false);
+  out = await run(["s:rad:details"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes("What do they do?</button>"), true);
+  out = await run(["s:close", "s:rad:open:0,8"], out, io);
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
+  out = await run(["s:rad:edit"], out, io);
+  assert.equal(typeof out.unitId, "string");
+  out = await run(["s:rad:open:4,2"], host, io);
+  assert.equal(wheel(stageScreen(STAGE, out)), "object");
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Move", "Blocks", "Details", "Remove", "Close"]);
+  out = await run(["s:rad:details"], out, io);
+  html = stageScreen(STAGE, out);
+  assert.equal(html.includes('data-act="s:obj-move"') && html.includes('data-act="s:nudge:l"'), true);
+  out = await run(["s:obj-done", "s:tool:objects", "s:rad:open:2,7"], host, io);
+  assert.equal(wheel(stageScreen(STAGE, out)), "tile");
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Add", "Paint", "Object", "Unit", "Close"]);
+  out = await run(["s:rad:add"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
+  out = await run(["s:close", "s:rad:open:2,7", "s:rad:paint"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes('data-sheet="paint"'), true);
+  out = await run(["s:tool:paint", "s:rad:open:2,7", "s:rad:close"], out, io);
+  assert.equal(wheel(stageScreen(STAGE, out)), null);
+  out = await run(["s:cell:2,7"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
+  const ro = await open("m11k_ro", DEMO, true);
+  assert.equal(wheel(stageScreen(STAGE, await run(["s:rad:open:2,7"], ro.host, ro.io))), null);
+  const busy = await open("m11k_busy");
+  assert.equal(wheel(stageScreen(STAGE, await run(["s:tool:paint", "s:rad:open:2,7"], busy.host, busy.io))), null);
+});
+test("M1-1k object Turn / Facing cycles the stored facing as one undoable edit, and Remove can be undone", async () => {
+  const { host, io } = await open("m11k_turn", FACED);
+  let out = await run(["s:rad:open:3,6"], host, io);
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Turn / Facing", "Move", "Blocks", "Details", "Remove", "Close"]);
+  const seen: unknown[] = [];
+  for (let n = 0; n < 4; n += 1) {
+    out = await run(["s:rad:turn"], out, io);
+    seen.push(facingOf(out.files, "house-1"));
+  }
+  assert.deepEqual(seen, ["W", "N", "E", "S"]);
+  assert.equal(wheel(stageScreen(STAGE, out)), "object");
+  out = await run(["s:undo"], out, io);
+  assert.equal(facingOf(out.files, "house-1"), "E");
+  out = await run(["s:undo", "s:undo", "s:undo"], out, io);
+  assert.equal(facingOf(out.files, "house-1"), undefined);
+  out = await run(["s:rad:open:4,2", "s:rad:remove"], host, io);
+  const count = (files: unknown): number => objsOf(files).length;
+  assert.equal(count(out.files), 3);
+  out = await run(["s:undo"], out, io);
+  assert.equal(count(out.files), 4);
+});
+test("M1-1k object wheel Move: the next tile tap moves the object there, clears the moving chip, opens no sheet, and Undo moves it back", async () => {
+  const { host, io } = await open("m11k_move");
+  let out = await run(["s:rad:open:4,2", "s:rad:move"], host, io), html = stageScreen(STAGE, out);
+  assert.equal(html.includes("Moving object"), true);
+  out = await run(["s:cell:2,7"], out, io);
+  html = stageScreen(STAGE, out);
+  assert.deepEqual(atOf(out.files, "oak-1"), { c: 2, r: 7 });
+  assert.equal(html.includes("Moving object"), false);
+  assert.equal(html.includes("<h2>Add here</h2>"), false);
+  assert.equal(wheel(html), null);
+  out = await run(["s:undo"], out, io);
+  assert.deepEqual(atOf(out.files, "oak-1"), { c: 4, r: 2 });
+});
\ No newline at end of file
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 4f337e6..9290b22 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -172,3 +172,10 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .mini-cell.unit { box-shadow: inset 0 0 0 2px var(--danger); }
 .map-acts { display: flex; flex-wrap: wrap; gap: 8px; }
 .map-acts .btn { min-height: 44px; flex: 1 1 auto; }
+/* M1-1k contextual radial wheel: a clear catch layer closes it on a tap outside; wedges are 58 px, at least 44 px. */
+.radial-layer { display: contents; }
+.radial-catch { position: fixed; inset: 0; z-index: 5; }
+.radial { position: fixed; z-index: 6; width: 0; height: 0; }
+.radial .wedge { position: absolute; width: 58px; height: 58px; min-width: 44px; min-height: 44px; margin: -29px 0 0 -29px; padding: 2px; border-radius: 999px; border: 2px solid var(--toy-line); background: var(--surface); color: var(--ink); box-shadow: var(--sheet-shadow); font-size: 0.68rem; line-height: 1.05; overflow-wrap: anywhere; }
+.radial .wedge-page { background: var(--accent-soft); }
+.radial-hub { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); max-width: 64px; font-size: 0.62rem; text-align: center; color: var(--ink); pointer-events: none; }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 977edc3..d6de037 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -21,7 +21,8 @@ import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } fro
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
-import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell } from "./stage.ts";
+import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell, stageRadialTap } from "./stage.ts";
+import { DOCK_H, EDGE_PAD, RADIAL_REACH, clampRing } from "./radial.ts";
 import type { SpriteBox } from "./hit-test.ts";
 import { forgetMount, mountHtml, noteHtml, studioBack, studioOpen } from "./studio.ts";
 import { applyTheme, railShut, readTheme, setTheme, settingsPage } from "./rail.ts";
@@ -48,7 +49,11 @@ let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText
 const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
 const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
 const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
-const go = (act: string): void => { gate = gate.then(() => run(act)).catch(fail); };
+/** M1-1k: a plain tap on a cell with no tool open selects it and opens the contextual radial wheel instead of the cell sheet. */
+function go(act: string): void {
+  const tap = act.startsWith("s:cell:") && state.screen === "stage" && !state.readOnly && stageRadialTap();
+  gate = gate.then(() => run(tap ? "s:rad:open:" + act.slice(7) : act)).catch(fail);
+}
 const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
 function sheet(): string {
   if (state.screen === "pick") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Pick a start</h2><button type="button" class="choice" data-act="tpl:demo" aria-pressed="${state.tpl === "demo" ? "true" : "false"}">Demo</button><button type="button" class="choice" data-act="tpl:empty" aria-pressed="${state.tpl === "empty" ? "true" : "false"}">Empty</button><button type="button" class="btn primary" data-act="toname">Continue</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
@@ -114,6 +119,18 @@ function applyCamera(root: HTMLElement, stageId: string): void {
   grid.style.transformOrigin = "0 0";
   grid.style.transform = cameraCss(cameraFor((state.current ?? NO_KEY) + "/" + stageId, view));
 }
+/** M1-1k: put the open radial wheel on its tapped cell, clamped so every wedge stays inside the viewport and above the dock. */
+function placeRadial(root: HTMLElement): void {
+  const ring = root.querySelector(".radial");
+  if (!(ring instanceof HTMLElement)) {
+    return;
+  }
+  const cell = root.querySelector('[data-act="s:cell:' + (ring.getAttribute("data-at") ?? NO_KEY) + '"]'), box = (cell ?? ring).getBoundingClientRect();
+  const dock = root.querySelector(".toolbar.dock6"), top = root.querySelector(".topbar"), dockTop = dock === null ? window.innerHeight - DOCK_H : dock.getBoundingClientRect().top;
+  const at = clampRing(box.left + box.width / 2, box.top + box.height / 2, RADIAL_REACH, window.innerWidth, window.innerHeight, { top: top === null ? EDGE_PAD : top.getBoundingClientRect().bottom + EDGE_PAD, right: EDGE_PAD, bottom: window.innerHeight - dockTop + EDGE_PAD, left: EDGE_PAD });
+  ring.style.left = at.x + "px";
+  ring.style.top = at.y + "px";
+}
 function paint(): void {
   stopPreview();
   const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
@@ -132,6 +149,7 @@ function paint(): void {
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
     mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
     applyCamera(root, state.stageId);
+    placeRadial(root);
     mountPreview(root, browserDriver);
     return;
   }
@@ -625,6 +643,10 @@ document.addEventListener("input", (ev) => {
   }
 });
 document.addEventListener("click", (ev) => {
+  if (swallowClick) {
+    swallowClick = false;
+    return;
+  }
   const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
   if (act === "s:recentre") {
     dropCamera();
@@ -659,8 +681,21 @@ document.addEventListener("click", (ev) => {
   }
 });
 let held: { act: string; t: number } | null = null;
-document.addEventListener("pointerdown", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null; });
-document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") || ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) go(aimTap(act, ev)); held = null; });
+/** M1-1k: a touch hold opens the wheel on pointerup; the click that follows the same hold is swallowed once, so it does not land on the new catch layer and close the wheel. */
+let swallowClick = false;
+document.addEventListener("pointerdown", (ev) => {
+  const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node?.getAttribute("data-act") ?? NO_ACT;
+  held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null;
+  swallowClick = false;
+});
+document.addEventListener("pointerup", (ev) => {
+  const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node?.getAttribute("data-act") ?? NO_ACT;
+  if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) {
+    swallowClick = true;
+    go(aimTap(act, ev));
+  }
+  held = null;
+});
 document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
 document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
 // M1-1h: a viewport change (rotation, browser chrome) re-clamps the live stage camera to the new view at once.
diff --git a/tools/maker/radial.ts b/tools/maker/radial.ts
new file mode 100644
index 0000000..008f91b
--- /dev/null
+++ b/tools/maker/radial.ts
@@ -0,0 +1,40 @@
+import { radialPages as pageRing, type Wedge } from "./registry.ts";
+const amp = String.fromCharCode(38);
+const ENT: Readonly<Record<string, string>> = {
+  [amp]: amp + "amp;",
+  "<": amp + "lt;",
+  ">": amp + "gt;",
+  [String.fromCharCode(34)]: amp + "quot;",
+  "'": amp + "#39;",
+};
+const esc = (t: string): string => [...t].map((ch) => ENT[ch] ?? ch).join("");
+export type RadialKind = "unit" | "object" | "tile";
+export type RadialAction = { readonly id: string; readonly label: string };
+const NO_PAGE: readonly Wedge[] = [];
+export const WEDGE = 58, RADIAL_REACH = 92, EDGE_PAD = 4, DOCK_H = 80;
+/** M1-1k static radial registry: one action list per tap-selected kind. Part 2 and Part 3 add actions here; the wheel itself never changes. */
+export const RADIAL_ACTIONS: Readonly<Record<RadialKind, readonly RadialAction[]>> = {
+  unit: [{ id: "what", label: "What do they do?" }, { id: "move", label: "Move" }, { id: "edit", label: "Edit" }, { id: "details", label: "Details" }, { id: "try", label: "Test" }, { id: "remove", label: "Remove" }],
+  object: [{ id: "turn", label: "Turn / Facing" }, { id: "move", label: "Move" }, { id: "blocks", label: "Blocks" }, { id: "details", label: "Details" }, { id: "remove", label: "Remove" }, { id: "close", label: "Close" }],
+  tile: [{ id: "add", label: "Add" }, { id: "paint", label: "Paint" }, { id: "object", label: "Object" }, { id: "unit", label: "Unit" }, { id: "close", label: "Close" }],
+};
+/** M1-1k: the hard 6x2 radial cap from the M1-1a registry (at most 6 wedges a ring, 2 rings), with plain More / Back page wedges. */
+export function radialPages(items: readonly RadialAction[], first: string | null = null): readonly (readonly Wedge[])[] {
+  return pageRing(items, first).map((page) => page.map((w) => (w.page ? { ...w, label: w.id === "page:next" ? "More" : "Back" } : w)));
+}
+export type RingPad = { readonly top: number; readonly right: number; readonly bottom: number; readonly left: number };
+/** M1-1k: clamp the ring centre so every wedge (within radius of the centre) stays inside the viewport with the safe padding on each side. */
+export function clampRing(x: number, y: number, radius: number, vw: number, vh: number, pad: RingPad): { readonly x: number; readonly y: number } {
+  const fit = (v: number, lo: number, hi: number): number => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
+  return { x: fit(x, pad.left + radius, vw - pad.right - radius), y: fit(y, pad.top + radius, vh - pad.bottom - radius) };
+}
+export type RadialView = { readonly who: RadialKind; readonly at: string; readonly title: string; readonly actions: readonly RadialAction[]; readonly first: string | null; readonly page: number };
+/** The contextual wheel: a clear catch layer (tap outside closes) and a ring of >= 44 px wedges around the tapped cell. */
+export function radialHtml(view: RadialView): string {
+  const pages = radialPages(view.actions, view.first), page = pages[Math.min(view.page, pages.length - 1)] ?? NO_PAGE, n = Math.max(1, page.length);
+  const wedges = page.map((w, i) => {
+    const a = (i / n) * 2 * Math.PI - Math.PI / 2, dx = Math.round(Math.cos(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10, dy = Math.round(Math.sin(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10;
+    return '<button type="button" class="wedge' + (w.page ? " wedge-page" : "") + '" data-act="s:rad:' + esc(w.id) + '" style="left:' + dx + "px;top:" + dy + 'px">' + esc(w.label) + "</button>";
+  }).join("");
+  return '<div class="radial-catch" data-act="s:rad:close" aria-hidden="true"></div><div class="radial" role="menu" aria-label="' + esc(view.title) + '" data-radial="' + view.who + '" data-at="' + esc(view.at) + '"><span class="radial-hub">' + esc(view.title) + "</span>" + wedges + "</div>";
+}
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 04dcd95..7028067 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -29,6 +29,7 @@ import { drawerChip, mapOpen, mapOverview, mapShut, mapToggle, type MiniCell } f
 import { litPick, railHtml, railTap, withProjectLit, withStageLit } from "./rail.ts";
 import { lightingOf } from "../../src/project/load/index.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
+import { RADIAL_ACTIONS, radialHtml, type RadialAction, type RadialKind } from "./radial.ts";
 import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, setFacing, type Placed } from "../../src/editor/stage/objects.ts";
 import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
 import { nudgeTile, objectDirectional, objectDrawnFacing, readObjectFacing, type ObjFacing, type TileSize } from "../../src/project/read/placed.ts";
@@ -45,8 +46,8 @@ const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null; walls: boolean; movePick: boolean };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null, walls: false, movePick: false });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null; walls: boolean; movePick: boolean; radial: Radial | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null, walls: false, movePick: false, radial: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void {
   if (sess.id !== id || sess.project !== project) {
@@ -64,7 +65,11 @@ export const stageSess = (): StageSnap => sess;
 /** M1-1d: a cell no tap can be on, used when the point is off the map. */
 const OFF_MAP: Cell = { c: -1, r: -1 };
 /** M1-1d: true when no tool is open, so a plain tap may be re-aimed at a tall picture. */
+/** M1-1k: the open contextual wheel: which cell, which kind, and which ring page. */
+type Radial = { cell: Cell; who: RadialKind; index: number | null; page: number };
 export const stageIdle = (): boolean => sess.tool === null && sess.moving === null && sess.painting === null;
+/** M1-1k: a plain tap may open the contextual wheel only with no tool, move, paint or Move pick waiting. */
+export const stageRadialTap = (): boolean => stageIdle() && !sess.movePick && sess.objMoving === null;
 type HitGot = { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj };
 function unitsOn(got: HitGot): Cell[] {
   return marks(got.parsed, got.stage).map((m) => ({ c: m.c, r: m.r }));
@@ -436,7 +441,8 @@ export function stageScreen(stageId: string, host: Host): string {
     }
   }
   const overMap = mapOpen() ? mapOverview(name, mapCols, mapRows, mini) : "";
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${overMap}${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}`;
+  const wheel = radialView(got, placed, host);
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${overMap}${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}<div class="radial-layer">${wheel}</div>`;
 }
 /** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
 function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
@@ -542,9 +548,114 @@ async function dockPick(walls: boolean, stageId: string, host: Host, io: Io): Pr
   sess.note = was ? null : MOVE_NOTE;
   return kept(host);
 }
+const SOUTH = "S", FACES: readonly ObjFacing[] = ["S", "W", "N", "E"];
+/** M1-1k: the next drawn facing after the stored one (South when none is stored), or null when the object has no facing frames. */
+function nextFacing(got: Got, row: Placed): ObjFacing | null {
+  const meta = row.assetId === null ? undefined : assetsOf(got)[row.assetId], clips = isObj(meta) ? meta["clips"] : undefined;
+  if (row.assetId === null || !objectDirectional(clips)) return null;
+  const cur = readObjectFacing(row.facing).facing ?? SOUTH, drawn = FACES.filter((f) => f === cur || objectDrawnFacing(clips, f));
+  return drawn.length < 2 ? null : drawn[(drawn.indexOf(cur) + 1) % drawn.length] ?? null;
+}
+function radialActions(got: Got, placed: readonly Mark[], rad: Radial): RadialAction[] {
+  const mark = placed.find((item) => same(item, rad.cell)) ?? null, row = ["object"].includes(rad.who) ? placedRows(got.map, tileOf(got)).find((item) => item.index === rad.index) ?? null : null;
+  return RADIAL_ACTIONS[rad.who].filter((a) => {
+    if (["unit"].includes(rad.who) && a.id === "what" && mark !== null && !["npc"].includes(mark.list)) return mark.id !== "";
+    if (["unit"].includes(rad.who) && a.id === "what") return mark !== null && ["npc"].includes(mark.list);
+    if (["unit"].includes(rad.who) && (a.id === "edit" || a.id === "try")) return mark !== null && mark.id !== "" && (a.id === "edit" || stageFor(got.parsed, mark.id) !== null);
+    return !(["object"].includes(rad.who) && a.id === "turn") || (row !== null && nextFacing(got, row) !== null);
+  });
+}
+/** M1-1k: the contextual wheel for the tap-selected unit, object or tile; nothing while a sheet or prompt is open. */
+function radialView(got: Got, placed: readonly Mark[], host: Host): string {
+  const rad = sess.radial;
+  if (rad === null || host.readOnly || !stageRadialTap() || sess.sheet !== null || sess.ask !== null || sess.pick !== null || sess.link !== null || sess.tool !== null) return "";
+  const mark = placed.find((item) => same(item, rad.cell)) ?? null, title = ["unit"].includes(rad.who) && mark !== null ? mark.name : ["object"].includes(rad.who) ? "Object" : "Tile " + String(rad.cell.c) + "," + String(rad.cell.r);
+  return radialHtml({ who: rad.who, at: String(rad.cell.c) + "," + String(rad.cell.r), title, actions: radialActions(got, placed, rad), first: ["unit"].includes(rad.who) ? "what" : null, page: rad.page });
+}
+function openRadial(got: Got, placed: readonly Mark[], cell: Cell): void {
+  const sel = pickSel(got, placed, cell), obj = placedAt(placedRows(got.map, tileOf(got)), cell) ?? null;
+  const who: RadialKind = sel !== null && ["unit"].includes(sel.kind) ? "unit" : sel !== null && ["object"].includes(sel.kind) ? "object" : "tile";
+  sess.sel = sel;
+  sess.sheet = null;
+  sess.view = false;
+  sess.confirm = false;
+  sess.radial = { cell, who, index: ["object"].includes(who) && obj !== null ? obj.index : null, page: 0 };
+  mapShut();
+}
+async function radialDo(what: string, got: Got, placed: readonly Mark[], stageId: string, host: Host, io: Io): Promise<StageOut> {
+  const rad = sess.radial;
+  if (rad === null) return kept(host);
+  if (what === "page:next" || what === "page:back") {
+    rad.page = what === "page:next" ? 1 : 0;
+    return kept(host);
+  }
+  if (what === "close") {
+    sess.radial = null;
+    return kept(host);
+  }
+  const row = rad.index === null ? null : placedRows(got.map, tileOf(got)).find((item) => item.index === rad.index) ?? null;
+  if (["object"].includes(rad.who) && row !== null && what === "turn") {
+    const next = nextFacing(got, row);
+    return next === null ? kept(host) : commitMap(io, host, setFacing(got.map, row.index, next), got.map);
+  }
+  if (["object"].includes(rad.who) && row !== null && what === "blocks") {
+    if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, busyAt(got, placed))) {
+      sess.note = CANT;
+      return kept(host);
+    }
+    return commitMap(io, host, setBlocks(got.map, row.index, !row.seat.blocks), got.map);
+  }
+  sess.radial = null;
+  if (what === "details" || what === "add" || what === "unit") {
+    if (["object"].includes(rad.who) && row !== null) {
+      sess.tool = "objects";
+      sess.obj = row.index;
+      return kept(host);
+    }
+    sess.sheet = rad.cell;
+    return kept(host);
+  }
+  if (what === "paint" || what === "object") return pickTool(what === "paint" ? "paint" : "objects", stageId, host, io);
+  if (["object"].includes(rad.who) && row !== null && (what === "move" || what === "remove")) {
+    sess.tool = "objects";
+    sess.obj = row.index;
+    const out = await stageClick(what === "move" ? "s:obj-move" : "s:obj-delete", stageId, host, io);
+    sess.tool = null;
+    sess.obj = null;
+    return out;
+  }
+  sess.sheet = rad.cell;
+  const mark = placed.find((item) => same(item, rad.cell)) ?? null;
+  const unitAct: Readonly<Record<string, string>> = { what: mark !== null && ["npc"].includes(mark.list) ? "s:ask" : "s:edit", move: "s:move", edit: "s:edit", try: "s:try", remove: "s:delete" }, act = unitAct[what];
+  if (!["unit"].includes(rad.who) || act === undefined) {
+    sess.sheet = null;
+    return kept(host);
+  }
+  const out = await stageClick(act, stageId, host, io);
+  sess.sheet = null;
+  return out;
+}
 export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
   if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
   if (act === "s:test") return { ...host, leave: false, test: true };
+  if (act.startsWith("s:rad:")) {
+    const what = act.slice(6);
+    if (what === "close") {
+      sess.radial = null;
+      return kept(host);
+    }
+    if (host.readOnly) return kept(host);
+    const at = bundle(host.files, stageId);
+    if ("error" in at) return kept(host);
+    if (what.startsWith("open:")) {
+      const [cs, rs] = what.slice(5).split(","), c = Number(cs), r = Number(rs);
+      if (!Number.isInteger(c) || !Number.isInteger(r) || !stageRadialTap()) return kept(host);
+      openRadial(at, marks(at.parsed, at.stage), { c, r });
+      return kept(host);
+    }
+    return radialDo(what, at, marks(at.parsed, at.stage), stageId, host, io);
+  }
+  sess.radial = null;
   if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
   if (act === "s:recentre") return kept(host);
   if (act === "s:map") {
@@ -663,7 +774,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       sess.draft = stroke.map; sess.note = null; sess.sel = pickSel(got, placed, cell); sess.sheet = null;
       return { ...host, files: stroke.files, dirty: true, leave: false, test: false };
     }
-    if (sess.tool === "objects" && sess.aim === null) return objectTap(got, placed, cell, host, io);
+    if ((sess.tool === "objects" || (sess.tool === null && sess.objMoving !== null)) && sess.aim === null) return objectTap(got, placed, cell, host, io);
     if (sess.tool !== null) return aimTool(got, placed, cell, host);
     sess.sheet = cell; sess.sel = pickSel(got, placed, cell); sess.view = false; sess.confirm = false; return kept(host);
   }
## Verification

- `npm run green`: 1514 pass, 0 fail (FLOOR 1514); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 0caa1277`: 347 changed lines (+338 -9), under the 350 target and the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1514/0, and the folder keeps 0 entries.
- b2s smoke (`CHROME=/usr/bin/google-chrome`) on port 18961: 37 ok, 0 FAIL (`SMOKE PASS`); GL equals the JS reference, worst 1; the b2s folder and its `SHA256SUMS` (`cb9e37b4`) are unchanged. The smoke only presses New project, Continue, Create, Test and Back to maker, and never taps a stage cell.
- Live headless Chrome, touch, built maker, at 390x844 and 360x800, Demo and Empty projects:
  - Unit: tapping the Knight (0,8) opens the unit wheel, centre 96,613.5 (390) and 96,591.5 (360), wedges "What do they do?", Move, Edit, Details, Test, Remove; the NPC (3,4) opens the same 6 wedges with "What do they do?" first. Wedges 58x58, all inside the viewport, 5 of 5 hit points (centre and 4 edge points 3 px inside) land on the wedge; overflow 0. For the Knight, "What do they do?" and Edit open one Unit Studio (`.sheet.studio`, none nested) with Back to Stage. For the NPC, "What do they do?" opens "Crate placed: What do they do?". Details opens "Knight · Your team". Move shows "Moving Knight · Tap a tile", and tapping tile 2,7 moves the Knight there.
  - Object: the oak (4,2), house (3,6) and Moss Crate (2,5) open the object wheel Move, Blocks, Details, Remove, Close (no facing frames, so no Turn / Facing); Details opens the placed-object sheet. With house-1 put on the knight's 4-facing sheet (dev write, as in the M1-1g test), the wheel shows Turn / Facing, Move, Blocks, Details, Remove, Close. Turn stores W, N, E, S in turn and the wheel stays open; Undo gives E, N, W, then no facing. Both widths, overflow 0, 5 of 5 hit points.
  - Tile: tile 2,7 opens Add, Paint, Object, Unit, Close. Corner tiles: Demo 0,0 and 5,8, and Empty with the map zoomed and panned so the corner tiles sit at the screen edges (Empty 13,0 top-right, 0,17 bottom-left, 13,17 bottom-right; 0,0 top-left is covered by the Recentre pill, and the tap lands on tile 1,0). Clamped centres: left edge 96 (wedges from x 7.1), right edge 294 at 390 and 264 at 360 (wedges end at 382.9 and 352.9), top 171 (wedges from y 79, under the header), bottom 672 (390) and 628 (360) (wedges end at 752 and 708, above the dock at 768 and 724). Every wedge 58x58, inside the viewport, 5 of 5 hit points, overflow 0.
  - A tap outside the wheel and the Close wedge close it. A tap while Paint is picked paints and opens no wheel. Opening and closing the wheel keeps the same grid node (persistent stage DOM).
  - 0 console or page errors.
- r1 QA must-fixes, live headless Chrome, touch (CDP touch events), built maker, at 390x844 and 360x800, Demo:
  - Touch hold of about 0.8 s on tile 2,7, the Knight (0,8) and the oak (4,2), then finger lift: the tile, unit and object wheel is still open after the lift. The event log shows pointerdown and pointerup on the cell and then the synthesized click on `s:rad:close`, which is swallowed. A later real tap on the catch layer outside the wheel closes it. Both widths, all three cells.
  - Object wheel Move: tap the oak (4,2), tap the Move wedge ("Moving object · Tap a tile"), tap tile 2,7. oak-1 moves from 4,2 to 2,7, the "Moving object" chip clears, no "Add here" sheet opens, and Undo moves oak-1 back to 4,2. Both widths.
  - The existing wheel checks still pass: tap-opened unit (Knight, NPC), object and tile wheels with 58x58 wedges, 5 of 5 hit points, all inside the viewport; Turn / Facing on house-1 stores W, N, E, S and Undo gives E; corner and edge cells 0,0, 5,0, 0,8, 5,8 keep every wedge inside with 5 of 5 hits; overflow 0; 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` sha256 `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`.
