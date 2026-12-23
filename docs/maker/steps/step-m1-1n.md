# Step M1-1n r1 — Collapsible Active-Canvas Tray, Erase & Events dock tools

**Done means:**
- **Collapsible Active-Canvas Tray (Slice C item 0, shared `drawerHtml()` in `tools/maker/drawer.ts`):**
  - Every shared drawer (`Paint`, the `Objects` stamp picker, and the new `Events` drawer) opens **expanded** with a **Minimize** `btn icon` (`data-act="s:drawer:min:<key>"`, `aria-label="Minimize"`, inline SVG chevron, `>=44px`) beside `Close` in `.sheet-head`.
  - Minimized, the same top-level drawer node renders the **collapsed active strip** (`~68px`, `.tool-sheet.drawer.tray-min`) right above the bottom dock: the active swatch/thumbnail + label pill on the left (tapping it expands), an **Expand** `btn icon` (`data-act="s:drawer:max:<key>"`, `aria-label="Expand palette"`, `>=44px`, chevron pointing up) and `Close` on the right. The strip is the active-mode indicator (no extra status bar).
  - **Auto-minimize** when a swatch is picked in `Paint`, art is picked in `Objects`, a link type is picked in `Events`, or the first canvas stroke/tap happens while the drawer is expanded. Typing in Search or tapping pack chips never collapses it. Expanding restores the kept search text, pack chip and scroll (already held by `drawer.ts`). Closing or switching tools resets the minimized state so the next fresh open is expanded.
  - Minimized state is kept per drawer key in a bounded set (`SCROLL_KEYS_MAX = 16`, Law 13). The strip lives inside the existing drawer node, so the `M1-1a2` persistent `.grid` DOM (`grid-patch.ts`) survives collapse/expand, painting while collapsed, and Undo/Redo.
- **`Erase` dock tool (`s:tool:erase`, `editable`):** `tools/maker/chrome.ts` ships `DOCK_CAPS = ["eraseTool", "eventsTool"]`, so the live dock is **`Paint · Erase · Events · More`**; `.toolbar.dock6` keeps `grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr);` so the 4 slots fill the bar evenly (`>=44px`, 0 overflow) at `390x844` and `360x800`. Read-only shows only `More`.
  - `Erase` shows one compact `Erasing · Tap tiles to clear · Done` strip above the dock (no palette). Each tap clears the tapped tile's terrain back to `Floor`, removes the prop/object covering that cell (whole multi-tile prop) and removes any stage link on the cell. **Units are never removed.** Each tap that changes something is saved at once with **one combined `{ map, stage }` Undo** snapshot. `Done` (or tapping `Erase` again) closes the strip. The Side Rail tucks while `Erase` is active.
- **`Events` dock tool (`s:tool:events`, `editable`):** a shared searchable drawer listing `Stairs`, `Door`, `Gate` (disabled with `Add a second stage to link to.` when there is no other stage). Picking a type and tapping a free tile opens the existing `Goes to` sheet; tapping an existing link shows its `Door to <stage> · Tile c,r` line with `Autosave here` and `Remove link` (`btn danger`) in the drawer tail and expands the tray. While `Events` is open, linked cells get a dashed highlight (`.cell.ev`). Side Rail tucks while active.
  - **One home for stage links:** the `Link` buttons (`linkBtns`) and the linked-tile `Autosave here` / `Remove link` controls leave the tile `Add here` / `Unit` sheet, and the `Stairs · Door · Gate` chips leave the `Objects` drawer. `Add here` is now pure unit placement.
- **Tests and floor:** update 5 existing Maker tests whose assertions targeted the 2-slot dock, the Objects/Add-here link chips, or the expanded Paint drawer after a pick; add `tests/tools/m1-1n-tray-erase-events.test.ts` (5 tests); bump `tests/FLOOR` from `1528` to `1533`.

## Scope & layer rules

- Maker UI & editor layer only (`tools/maker/` and `tests/`). Zero changes to `src/core/`, `src/sim/`, `src/runtime/`, `src/editor/`, `tools/play-stage/`, or stored project/stage JSON schemas (links keep today's `stairs` / `door` / `gate` shape).
- `maker-law.test.ts`: zero hex/rgb/hsl colour literals outside `tools/maker/tokens.css`.
- `f1-look-kit`: no forbidden glyphs (`⋯`, `▶` absent from `tools/maker/*.ts`), `>=44px` touch targets, single primary on Stage (`s:test`), zero horizontal overflow at `390x844` and `360x800`, no nested `.sheet.studio`.
- Rule 8 (one statement per line, including tests), Law 10 (reader never rewrites stored data), Law 12 (no bare literal right of `??`), Law 13 (bounded memory), and P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`) apply.
- Keep Play pill `aria-label="Test"`, `M1-1a2` persistent `.grid` DOM, `MakerCommand` Undo/Redo and save flushes.

## Out of scope / do not touch

- **Deferred to a small Test-camera slice:** the `tools/play-stage/` Test-mode bugs — `Recentre` doing nothing in a Blank project (`match.ts` `recentreTarget()` returns null with no alive unit on `side === me`; fallback to map centre) and the Blank project's zoomed-in Test start / blocked pinch-out (`camera-touch.ts` `floorS` / `seatCam` / `zoomAt` `sMin`, `board.ts` `fit`; Blank maps use the 16 px fallback cell, Demo uses `tileSize` 32). Full Slice C lands at 349 counted lines, so adding them would cross the ≤350 target; `tools/play-stage/` is untouched here.
- Slice D (`M1-1o`: Toy-Box colour tokens & picture icons), the drag-handle toggle on the drawer top (Minimize/Expand buttons and the active pill cover the toggle), and the carried note about the Object radial hub label contrast.
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `src/core/`, `src/sim/`, `src/runtime/`, `tools/play-stage/`, this guide, and `gh-pages`. The M1-1n builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `04cad1a` |
| `tests/tools/f1-look-kit.test.ts` | M | `294ddec` |
| `tests/tools/f4a-tools.test.ts` | M | `46fa713` |
| `tests/tools/f4b2b-objects-tool.test.ts` | M | `14ecf6a` |
| `tests/tools/m1-1h-chrome.test.ts` | M | `5a7d7d6` |
| `tests/tools/m1-1j-drawer.test.ts` | M | `c392eaf` |
| `tests/tools/m1-1n-tray-erase-events.test.ts` | A | `7b283e1` |
| `tools/maker/app.css` | M | `adf8f9d` |
| `tools/maker/chrome.ts` | M | `52fe41e` |
| `tools/maker/drawer.ts` | M | `9f17489` |
| `tools/maker/stage.ts` | M | `0e82da2` |
| `tools/maker/tool-bar.ts` | M | `50d9ed8` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1n-tray-erase-events.test.ts` (5):
  1. Dock shows `Paint`, `Erase`, `Events`, `More` on editable stages; read-only keeps only `More`, and `s:tool:erase` / `s:tool:events` do nothing there.
  2. Tray: Paint opens expanded with Minimize; Minimize/Expand toggle; a swatch pick collapses to the strip showing `Wall block`; the first stroke keeps it collapsed; painting continues while collapsed; Undo/Redo work; a fresh open is expanded.
  3. Tray memory bound (Law 13): with 17 minimized keys the oldest is dropped.
  4. Erase: clears a wall block to Floor, removes the House covering the tapped cell, removes a stage link, leaves units; one Undo restores the link, the next restores the House; `Done` closes the strip.
  5. Events: drawer lists `Stairs`, `Door`, `Gate`; placing a Door link, tapping it shows `Door to Cellar` with `Autosave here` and `Remove link`; linked cells carry `.ev`; `Remove link` clears it.
- Updated existing Maker tests (5 files): `tests/tools/f1-look-kit.test.ts` (expand the Paint drawer before checking the pressed chip), `tests/tools/f4a-tools.test.ts` (4-slot dock; the Objects link test now runs through `Events`), `tests/tools/f4b2b-objects-tool.test.ts` and `tests/tools/m1-1j-drawer.test.ts` (Objects drawer has no link chips; Events lists them), `tests/tools/m1-1h-chrome.test.ts` (4-slot dock).

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `534657b810a9bf2732415dddf269693270d3de9c` (FLOOR 1528). Current `origin/main` is that commit, a docs-only child of the M1-1m merge. If main has moved only by docs commits, or CoS has pushed the M1-1n kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1n.md` and cut `step/m1-1n-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `8d5d0eac`, tree `b991e264` on `534657b8`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 9030a57..04cad1a 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1528
+1533
diff --git a/tests/tools/f1-look-kit.test.ts b/tests/tools/f1-look-kit.test.ts
index 323e768..294ddec 100644
--- a/tests/tools/f1-look-kit.test.ts
+++ b/tests/tools/f1-look-kit.test.ts
@@ -84,7 +84,7 @@ test("F1 pickers: every aria-pressed button is a .pick chip or a framed-pill tog
   const colour = knobWidget({ id: "tint", label: "Tint", type: "colour" }, "--danger");
   assert.match(colour, /class="pick"[^>]*aria-pressed="true"><span class="sw" style="background:var\(--danger\)"><\/span>/);
   const { host, io } = await demo("f1pick");
-  const paint = await stageClick("s:paint:floor", STAGE, await stageClick("s:tool:paint", STAGE, host, io), io);
+  const picked = await stageClick("s:paint:floor", STAGE, await stageClick("s:tool:paint", STAGE, host, io), io), paint = await stageClick("s:drawer:max:paint", STAGE, picked, io);
   assert.match(stageScreen(STAGE, paint), /class="pick" data-act="s:paint:floor" aria-pressed="true"/);
   assert.match(stageScreen(STAGE, paint), /class="pick" data-act="s:paint:water" aria-pressed="false"/);
 });
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index 4693731..46fa713 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -51,13 +51,13 @@ test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; the M1-
   assert.ok(html.startsWith('<button type="button" class="stage-pill" data-act="m:switch">'));
   const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
   assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:undo", "s:map", "s:test", "m:menu"]);
-  assert.deepEqual(tools(html), [["paint", "false", ""], ["more", "false", ""]]);
-  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "More"]);
-  assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
+  assert.deepEqual(tools(html), [["paint", "false", ""], ["erase", "false", ""], ["events", "false", ""], ["more", "false", ""]]);
+  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Erase", "Events", "More"]);
+  assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", "", "", ""]);
   const rules = await step("s:tool:rules", host, io);
   assert.deepEqual(rules.then, ["r:open"]);
   await rulesAct("r:open", STAGE, host, { ...io, bytes: () => new Uint8Array(16) });
-  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false"]);
+  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "false", "false"]);
   rulesShut();
 });
 
@@ -73,6 +73,7 @@ test("F4a Paint: chips from the terrain list with the cell's t-tone swatch; noth
   assert.deepEqual([html.includes("Add here"), html.includes('class="cell t-floor on"'), out.dirty], [false, false, false]);
   out = await step("s:paint:water", out, io);
   out = await step(`s:cell:${floor}`, out, io);
+  out = await step("s:drawer:max:paint", out, io);
   html = stageScreen(STAGE, out);
   assert.equal(cellOf(html, "water"), floor);
   assert.deepEqual(picks(html).map((p) => p[1]), ["false", "true", "false"]);
@@ -86,14 +87,15 @@ test("F4a Paint: chips from the terrain list with the cell's t-tone swatch; noth
   assert.equal(cellOf(stageScreen(STAGE, out), "floor"), floor);
 });
 
-test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line when there's no other stage; a picked type on a tile that can't take a link notes Can't link here; on a free tile Goes-to opens with no Add-here, and after saving Objects stays open with the pick cleared", async () => {
+test("F4a Events (M1-1n: stage links moved from Objects): Stairs, Door, Gate with no swatch, disabled with one line when there's no other stage; a picked type on a tile that can't take a link notes Can't link here; on a free tile Goes-to opens with no Add-here, and after saving Objects stays open with the pick cleared", async () => {
   const one = await open("f4aone", DEMO);
-  let html = stageScreen(STAGE, await step("s:tool:objects", one.host, one.io));
+  let html = stageScreen(STAGE, await step("s:tool:events", one.host, one.io));
   assert.deepEqual(picks(html), [["Stairs", "false", "", "off"], ["Door", "false", "", "off"], ["Gate", "false", "", "off"]]);
   assert.match(html, /<p class="sub">Add a second stage to link to\.<\/p>/);
   const { host, io } = await open("f4aobj", twoStages());
-  let out = await step("s:tool:objects", host, io);
+  let out = await step("s:tool:events", host, io);
   out = await step("s:aim:door", out, io);
+  out = await step("s:drawer:max:events", out, io);
   html = stageScreen(STAGE, out);
   assert.deepEqual(picks(html).map((p) => `${p[1]}${p[3]}`), ["false", "true", "false"]);
   out = await step(`s:cell:${unitCell(html)}`, out, io);
@@ -104,7 +106,9 @@ test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line whe
   assert.deepEqual([html.includes("<h2>Door goes to</h2>"), html.includes("Add here"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
   out = await step(`s:to:${OTHER}`, out, io);
   html = stageScreen(STAGE, out);
-  assert.deepEqual([html.includes('data-sheet="objects"'), html.includes("goes to"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
+  out = await step("s:drawer:max:events", out, io);
+  html = stageScreen(STAGE, out);
+  assert.deepEqual([html.includes('data-sheet="events"'), html.includes("goes to"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
   assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
 });
 
diff --git a/tests/tools/f4b2b-objects-tool.test.ts b/tests/tools/f4b2b-objects-tool.test.ts
index 7418b1a..14ecf6a 100644
--- a/tests/tools/f4b2b-objects-tool.test.ts
+++ b/tests/tools/f4b2b-objects-tool.test.ts
@@ -37,7 +37,7 @@ test("F4b2b picker: the Objects sheet lists the project's object art (sprites wi
   const { host, io } = await open("f4b2pick");
   const html = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
   assert.deepEqual([...html.matchAll(/data-act="s:art:([\w-]+)"/g)].map((m) => m[1]), [OAK, HOUSE, "asset_fdf4ea322976111f"]);
-  assert.ok(html.indexOf("s:art:") < html.indexOf("s:aim:stairs"), "art first, then the link chips");
+  assert.equal(html.includes("s:aim:"), false, "M1-1n: the link chips moved to the Events drawer");
 });
 test("F4b2b place: the ghost covers the footprint, red with Can't stand here off the map, green with Place here when it fits; Place writes one row with the manifest's default footprint and Undo takes it back", async () => {
   const { host, io } = await open("f4b2put");
diff --git a/tests/tools/m1-1h-chrome.test.ts b/tests/tools/m1-1h-chrome.test.ts
index 5c3bc61..5a7d7d6 100644
--- a/tests/tools/m1-1h-chrome.test.ts
+++ b/tests/tools/m1-1h-chrome.test.ts
@@ -45,8 +45,8 @@ test("M1-1h dock and pills: the stage draws the six dock slots from the registry
   const { host } = await open("m11hdock", DEMO, STAGE);
   const html = stageScreen(STAGE, host);
   const dock = html.slice(html.indexOf('<nav class="toolbar dock6"'), html.indexOf("</nav>", html.indexOf('<nav class="toolbar dock6"')));
-  assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "More"]);
-  assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:tool:more"]);
+  assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Erase", "Events", "More"]);
+  assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:tool:erase", "s:tool:events", "s:tool:more"]);
   const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
   assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:map", "Map"], ["s:test", "Test"], ["m:menu", "More"]]);
   assert.equal(html.includes('data-act="s:tool:rules"'), false);
diff --git a/tests/tools/m1-1j-drawer.test.ts b/tests/tools/m1-1j-drawer.test.ts
index 7ceb650..c392eaf 100644
--- a/tests/tools/m1-1j-drawer.test.ts
+++ b/tests/tools/m1-1j-drawer.test.ts
@@ -53,8 +53,9 @@ test("M1-1j drawer: Paint, Walls and Objects open the shared drawer with a searc
   assert.ok(walls.includes('data-drawer="paint"') && /data-act="s:paint:wall-block" aria-pressed="true"/.test(walls));
   const objects = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
   assert.ok(objects.includes('data-sheet="objects" data-drawer="objects"') && objects.includes('data-drawer-find="objects"'));
-  assert.ok(objects.indexOf("s:art:") < objects.indexOf("s:aim:stairs"), "art first, then the link chips");
-  assert.deepEqual([...objects.matchAll(/data-act="s:aim:(\w+)"/g)].map((m) => m[1]), ["stairs", "door", "gate"]);
+  assert.equal(objects.includes("s:aim:"), false, "M1-1n: the link chips moved to the Events drawer");
+  const events = stageScreen(STAGE, await run(["s:tool:events"], host, io));
+  assert.deepEqual([...events.matchAll(/data-act="s:aim:(\w+)"/g)].map((m) => m[1]), ["stairs", "door", "gate"]);
   const ro = await open("m11jro", true);
   assert.equal(stageScreen(STAGE, await run(["s:tool:paint", "s:tool:objects"], ro.host, ro.io)).includes("data-drawer="), false);
 });
diff --git a/tests/tools/m1-1n-tray-erase-events.test.ts b/tests/tools/m1-1n-tray-erase-events.test.ts
new file mode 100644
index 0000000..7b283e1
--- /dev/null
+++ b/tests/tools/m1-1n-tray-erase-events.test.ts
@@ -0,0 +1,134 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { drawerIsMin, drawerQuery, drawerSetMin, mapShut } from "../../tools/maker/drawer.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001", OTHER = "stage_01JDAS00000000000000000002", MAP = "maps/map_01JDAM00000000000000000001.json";
+const NOW = "2026-12-23T00:00:00.000Z";
+type Io = { store: ReturnType<typeof memoryStore>; id: string; now: string; bytes: () => Uint8Array };
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const DEMO: Record<string, string> = readDir(join(root, "data/templates/demo.tileproj"));
+function twoStages(link = false): Record<string, string> {
+  const project = JSON.parse(DEMO["project.json"] ?? "{}"), stage = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}");
+  project.project.stages.push(OTHER);
+  if (link) {
+    stage.links = [{ type: "door", at: { c: 5, r: 0 }, to: OTHER }];
+  }
+  return { ...DEMO, "project.json": JSON.stringify(project), [`stages/${STAGE}.json`]: JSON.stringify(stage), [`stages/${OTHER}.json`]: JSON.stringify({ ...stage, id: OTHER, name: "Cellar" }) };
+}
+async function open(id: string, files: Record<string, string> = DEMO, readOnly = false): Promise<{ host: Host; io: Io }> {
+  const parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io: Io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16) };
+  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(STAGE, id);
+  mapShut();
+  for (const key of ["paint", "objects", "events"]) {
+    drawerQuery(key, "");
+    drawerSetMin(key, false);
+  }
+  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
+}
+const run = async (acts: readonly string[], host: Host, io: Io): Promise<StageOut> => {
+  let out: StageOut = { ...host, leave: false, test: false };
+  for (const act of acts) out = await stageClick(act, STAGE, out, io);
+  return out;
+};
+const screen = (out: Host): string => stageScreen(STAGE, out);
+const dock = (html: string): string[] => [...(html.slice(html.indexOf('<nav class="toolbar dock6"')).match(/<span>(\w+)<\/span>/g) ?? [])].map((s) => s.replace(/<\/?span>/g, ""));
+const mapOf = (out: Host): Record<string, unknown> => JSON.parse(out.files[MAP] ?? "{}") as Record<string, unknown>;
+const stageOf = (out: Host): Record<string, unknown> => JSON.parse(out.files[`stages/${STAGE}.json`] ?? "{}") as Record<string, unknown>;
+const tileAt = (html: string, c: number, r: number): string => html.match(new RegExp(`data-act="s:cell:${c},${r}" data-tile="([^"]+)"`))?.[1] ?? "none";
+const terrainAt = (out: Host, c: number, r: number): string => {
+  const logic = mapOf(out)["logic"] as { terrain: number[]; palette: Record<string, string> };
+  return logic.palette[String(logic.terrain[r * 6 + c])] ?? "floor";
+};
+
+test("M1-1n dock: Paint, Erase, Events, More on editable stages; read-only keeps only More", async () => {
+  const { host } = await open("m11ndock");
+  assert.deepEqual(dock(screen(host)), ["Paint", "Erase", "Events", "More"]);
+  const ro = await open("m11ndockro", DEMO, true);
+  assert.deepEqual(dock(screen(ro.host)), ["More"]);
+  const blocked = await run(["s:tool:erase", "s:tool:events"], ro.host, ro.io);
+  assert.equal(/data-sheet="(erase|events)"/.test(screen(blocked)), false);
+});
+test("M1-1n tray: Paint opens expanded with Minimize; a swatch pick or first stroke tucks it to the strip; Expand, the pill, Minimize and Close behave; state resets on close", async () => {
+  const { host, io } = await open("m11ntray");
+  let out = await run(["s:tool:paint"], host, io), html = screen(out);
+  assert.ok(html.includes('class="tool-sheet drawer" role="dialog" data-sheet="paint"') && html.includes('data-act="s:drawer:min:paint" aria-label="Minimize"'));
+  out = await run(["s:drawer:min:paint"], out, io);
+  html = screen(out);
+  assert.ok(html.includes('class="tool-sheet drawer tray-min"') && html.includes('data-act="s:drawer:max:paint" aria-label="Expand palette"') && !html.includes("drawer-find"));
+  out = await run(["s:drawer:max:paint"], out, io);
+  assert.ok(screen(out).includes("data-drawer-find=\"paint\""));
+  out = await run(["s:paint:wall-block"], out, io);
+  html = screen(out);
+  assert.ok(html.includes("tray-min") && html.includes("<span>Wall block</span>") && html.includes('data-act="s:tool:paint" aria-label="Close"'));
+  out = await run(["s:drawer:max:paint", "s:cell:0,0"], out, io);
+  assert.ok(html.includes("tray-min") || screen(out).includes("tray-min"), "first stroke tucks the tray");
+  assert.equal(tileAt(screen(out), 0, 0), "wall-block");
+  out = await run(["s:cell:1,0"], out, io);
+  assert.equal(tileAt(screen(out), 1, 0), "wall-block", "painting continues while collapsed");
+  const undone = await run(["s:undo"], out, io);
+  assert.equal(tileAt(screen(undone), 0, 0), "floor", "Undo takes the stroke back");
+  out = await run(["s:redo"], undone, io);
+  assert.deepEqual([tileAt(screen(out), 0, 0), tileAt(screen(out), 1, 0), screen(out).includes("tray-min")], ["wall-block", "wall-block", true], "Redo restores it and keeps the collapsed tray");
+  out = await run(["s:tool:paint", "s:tool:paint"], out, io);
+  html = screen(out);
+  assert.ok(html.includes('data-sheet="paint"') && !html.includes("tray-min"), "a fresh open is expanded");
+});
+test("M1-1n tray memory is bounded (Law 13): the oldest minimized key goes when more than 16 keys are minimized", () => {
+  for (let i = 0; i < 17; i += 1) drawerSetMin(`k${i}`, true);
+  assert.deepEqual([drawerIsMin("k0"), drawerIsMin("k1"), drawerIsMin("k16")], [false, true, true]);
+  for (let i = 0; i < 17; i += 1) drawerSetMin(`k${i}`, false);
+});
+test("M1-1n Erase: tap clears terrain to Floor, removes the prop covering the cell and a stage link, leaves units, one Undo restores map and stage together", async () => {
+  const { host, io } = await open("m11nerase", twoStages(true));
+  let out = await run(["s:tool:erase"], host, io);
+  const html = screen(out);
+  assert.ok(html.includes('data-sheet="erase"') && html.includes("Erasing · Tap tiles to clear"));
+  out = await run(["s:cell:1,2"], out, io);
+  assert.equal(terrainAt(out, 1, 2), "floor", "wall block cleared to Floor");
+  out = await run(["s:cell:4,6"], out, io);
+  assert.equal((mapOf(out)["objects"] as { id: string }[]).some((o) => o.id === "house-1"), false, "house covering 4,6 removed");
+  out = await run(["s:cell:5,0"], out, io);
+  assert.deepEqual(stageOf(out)["links"], []);
+  out = await run(["s:cell:3,4"], out, io);
+  assert.equal((stageOf(out)["neutrals"] as unknown[]).length, 3, "units untouched");
+  out = await run(["s:undo"], out, io);
+  assert.equal((stageOf(out)["links"] as unknown[]).length, 1, "one Undo restores the link");
+  out = await run(["s:undo"], out, io);
+  assert.equal((mapOf(out)["objects"] as { id: string }[]).some((o) => o.id === "house-1"), true, "one Undo restores the house");
+  out = await run(["s:tool:erase"], out, io);
+  assert.equal(screen(out).includes('data-sheet="erase"'), false, "Done/Erase again closes the strip");
+});
+test("M1-1n Events: links live only in Events; placing, inspecting, Autosave here and Remove link; linked cells highlight while Events is open", async () => {
+  const { host, io } = await open("m11nevents", twoStages());
+  let out = await run(["s:tool:events"], host, io), html = screen(out);
+  assert.ok(html.includes('data-sheet="events"') && html.includes('data-act="s:aim:stairs"'));
+  out = await run(["s:aim:door", "s:cell:5,0", `s:to:${OTHER}`], host, io);
+  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
+  html = screen(out);
+  assert.ok(html.includes('class="cell t-floor ev"') || /class="cell [^"]*\bev\b/.test(html), "linked cell highlighted");
+  out = await run(["s:cell:5,0"], out, io);
+  html = screen(out);
+  assert.ok(html.includes("Autosave here") && html.includes("Remove link") && html.includes("Door to Cellar"));
+  out = await run(["s:autosave"], out, io);
+  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"autosave":true/);
+  out = await run(["s:unlink"], out, io);
+  assert.deepEqual(stageOf(out)["links"], []);
+  const tile = screen(await run(["s:tool:events", "s:cell:4,0"], host, io));
+  assert.equal(tile.includes("s:link:stairs"), false, "Add here no longer offers Link");
+});
\ No newline at end of file
diff --git a/tools/maker/app.css b/tools/maker/app.css
index bbaf974..adf8f9d 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -187,3 +187,9 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .radial .wedge { position: absolute; width: 58px; height: 58px; min-width: 44px; min-height: 44px; margin: -29px 0 0 -29px; padding: 2px; border-radius: 999px; border: 2px solid var(--toy-line); background: var(--surface); color: var(--ink); box-shadow: var(--sheet-shadow); font-size: 0.68rem; line-height: 1.05; overflow-wrap: anywhere; }
 .radial .wedge-page { background: var(--accent-soft); }
 .radial-hub { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); max-width: 64px; font-size: 0.62rem; text-align: center; color: var(--ink); pointer-events: none; }
+.tray-acts { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
+.tool-sheet.drawer.tray-min { flex-direction: row; align-items: center; gap: 8px; min-height: 56px; padding: 6px 10px; overflow: hidden; }
+.tray-pill { flex: 1 1 auto; display: flex; align-items: center; gap: 8px; min-width: 0; min-height: 44px; padding: 0 12px; border-radius: 999px; border: 2px solid var(--line); background: var(--accent-soft); color: var(--ink); font: inherit; font-weight: 700; text-align: left; }
+.tray-pill > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.tray-min .btn.icon[aria-label="Expand palette"] .ico { transform: rotate(180deg); }
+.cell.ev { outline: 3px dashed var(--accent); outline-offset: -3px; }
diff --git a/tools/maker/chrome.ts b/tools/maker/chrome.ts
index cc90c61..52fe41e 100644
--- a/tools/maker/chrome.ts
+++ b/tools/maker/chrome.ts
@@ -3,7 +3,7 @@ import { dockLayout, pillLayout, type ShellCtx } from "./registry.ts";
 /** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
 export type DockHost = { readonly open: string | null; readonly readOnly: boolean; readonly walls: boolean; readonly moving: boolean };
 export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean; readonly canRedo?: boolean };
-export const DOCK_CAPS: readonly string[] = [];
+export const DOCK_CAPS: readonly string[] = ["eraseTool", "eventsTool"];
 const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:erase": "close", "dock:events": "rules", "dock:walls": "wall", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
 const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:erase": "s:tool:erase", "dock:events": "s:tool:events", "dock:walls": "s:dock:walls", "dock:more": "s:tool:more" };
 const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
diff --git a/tools/maker/drawer.ts b/tools/maker/drawer.ts
index 758355e..9f17489 100644
--- a/tools/maker/drawer.ts
+++ b/tools/maker/drawer.ts
@@ -7,9 +7,9 @@ const esc = (t: string): string => [...t].map((ch) => ENT[ch] ?? ch).join("");
 export type DrawerEntry = { readonly id: string; readonly label: string; readonly tags: readonly string[]; readonly html: string };
 /** The pack chips, in registry order. Part 2 and Part 3 add chips to DRAWER_CHIPS in registry.ts, and the drawer shows them. */
 export const drawerChips = (): readonly string[] => DRAWER_CHIPS;
-const CHIP_ALL = "All", NO_STATE = { query: "", chip: CHIP_ALL }, SCROLL_KEYS_MAX = 16, NO_SCROLL = { top: 0, left: 0 };
+const NO_PIC = "", CHIP_ALL = "All", NO_STATE = { query: "", chip: CHIP_ALL }, SCROLL_KEYS_MAX = 16, NO_SCROLL = { top: 0, left: 0 };
 type DrawerState = { query: string; chip: string };
-const states = new Map<string, DrawerState>(), scrolls = new Map<string, { top: number; left: number }>();
+const states = new Map<string, DrawerState>(), scrolls = new Map<string, { top: number; left: number }>(), mins = new Set<string>();
 const stateOf = (key: string): DrawerState => states.get(key) ?? NO_STATE;
 /** The search text and the picked chip of one drawer, kept while it is closed. */
 export const drawerState = (key: string): DrawerState => ({ ...stateOf(key) });
@@ -36,18 +36,46 @@ export function drawerScroll(key: string, top: number, left: number): void {
   }
   scrolls.set(key, { top, left });
 }
+/** M1-1n collapsed active-tray state per drawer key. Bounded like the scroll map: the oldest key goes when the set is full (Law 13). */
+export function drawerSetMin(key: string, on: boolean): void {
+  mins.delete(key);
+  if (!on) {
+    return;
+  }
+  if (mins.size >= SCROLL_KEYS_MAX) {
+    const oldest = mins.keys().next().value;
+    if (oldest !== undefined) {
+      mins.delete(oldest);
+    }
+  }
+  mins.add(key);
+}
+export const drawerIsMin = (key: string): boolean => mins.has(key);
+/** Minimize (s:drawer:min:<key>) or expand (s:drawer:max:<key>) one drawer. Returns true when the action was a tray toggle. */
+export function drawerFold(act: string): boolean {
+  const min = act.startsWith("s:drawer:min:"), key = min ? act.slice(13) : act.startsWith("s:drawer:max:") ? act.slice(13) : "";
+  if (key === "") {
+    return false;
+  }
+  drawerSetMin(key, min);
+  return true;
+}
 export const drawerScrollOf = (key: string): { readonly top: number; readonly left: number } => scrolls.get(key) ?? NO_SCROLL;
 const pressed = (on: boolean): string => `aria-pressed="${on ? "true" : "false"}"`;
 /** True when the entry passes the drawer's search text and chip (the shared registry filter). */
 export const drawerShows = (entry: DrawerEntry, query: string, chip: string): boolean => drawerList([{ id: entry.id, items: [entry] }], query, chip).length > 0;
 export const DRAWER_EMPTY = "Nothing matches";
 /** One drawer: head with Close, search box, chip row, scrolling items, then any extra lines (status, link chips). */
-export function drawerHtml(key: string, title: string, closeAct: string, lead: string, entries: readonly DrawerEntry[], tail: string): string {
+export function drawerHtml(key: string, title: string, closeAct: string, lead: string, entries: readonly DrawerEntry[], tail: string, active: { readonly label: string; readonly pic: string } | null = null): string {
   const now = stateOf(key), close = `<button type="button" class="btn icon" data-act="${esc(closeAct)}" aria-label="Close">${icon("close")}</button>`;
+  if (drawerIsMin(key)) {
+    const pill = active === null ? { label: title, pic: NO_PIC } : active;
+    return `<div class="tool-sheet drawer tray-min" role="dialog" data-sheet="${esc(key)}" data-drawer="${esc(key)}"><button type="button" class="tray-pill" data-act="s:drawer:max:${esc(key)}" aria-label="Expand palette">${pill.pic}<span>${esc(pill.label)}</span></button><button type="button" class="btn icon" data-act="s:drawer:max:${esc(key)}" aria-label="Expand palette">${icon("down")}</button>${close}</div>`;
+  }
   const chips = drawerChips().map((chip) => `<button type="button" class="drawer-chip" data-act="s:drawer:chip:${esc(key)}:${esc(chip)}" ${pressed(chip === now.chip)}>${esc(chip)}</button>`).join("");
   const items = entries.map((entry) => `<span class="drawer-item" data-drawer-item="${esc(entry.label)}" data-tags="${esc(entry.tags.join("|"))}"${drawerShows(entry, now.query, now.chip) ? "" : " hidden"}>${entry.html}</span>`).join("");
   const none = entries.some((entry) => drawerShows(entry, now.query, now.chip)) ? " hidden" : "";
-  return `<div class="tool-sheet drawer" role="dialog" data-sheet="${esc(key)}" data-drawer="${esc(key)}"><div class="sheet-head"><h2>${esc(title)}</h2>${close}</div><input type="search" class="drawer-find" data-drawer-find="${esc(key)}" value="${esc(now.query)}" placeholder="Search ${esc(title)}" aria-label="Search ${esc(title)}" autocomplete="off">${lead}<div class="drawer-chips" data-drawer-chips="${esc(key)}" role="group" aria-label="Packs">${chips}</div><div class="drawer-list chips" data-drawer-list="${esc(key)}">${items}<p class="sub drawer-empty"${none}>${DRAWER_EMPTY}</p></div>${tail}</div>`;
+  return `<div class="tool-sheet drawer" role="dialog" data-sheet="${esc(key)}" data-drawer="${esc(key)}"><div class="sheet-head"><h2>${esc(title)}</h2><span class="tray-acts"><button type="button" class="btn icon" data-act="s:drawer:min:${esc(key)}" aria-label="Minimize">${icon("down")}</button>${close}</span></div><input type="search" class="drawer-find" data-drawer-find="${esc(key)}" value="${esc(now.query)}" placeholder="Search ${esc(title)}" aria-label="Search ${esc(title)}" autocomplete="off">${lead}<div class="drawer-chips" data-drawer-chips="${esc(key)}" role="group" aria-label="Packs">${chips}</div><div class="drawer-list chips" data-drawer-list="${esc(key)}">${items}<p class="sub drawer-empty"${none}>${DRAWER_EMPTY}</p></div>${tail}</div>`;
 }
 export type MiniCell = { readonly tone: string; readonly unit: boolean; readonly object: boolean };
 let overview = false;
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index a66e16f..0e82da2 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -23,9 +23,9 @@ import { icon } from "./icons.ts";
 import { artPicture, cellPictures, chipPicture, objectPicture } from "./map-pictures.ts";
 import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
 import { seg } from "./widgets.ts";
-import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
+import { aimOf, eraseStrip, eventsSheet, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
 import { dockBar, pillBar } from "./chrome.ts";
-import { drawerChip, mapOpen, mapOverview, mapShut, mapToggle, type MiniCell } from "./drawer.ts";
+import { drawerChip, drawerFold, drawerSetMin, mapOpen, mapOverview, mapShut, mapToggle, type MiniCell } from "./drawer.ts";
 import { litPick, railHtml, railTap, withProjectLit, withStageLit } from "./rail.ts";
 import { lightingOf } from "../../src/project/load/index.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
@@ -191,7 +191,7 @@ export function friendlyName(raw: string): string {
   return text.replace(SIZE_RE, "").split(/[-_]+/).filter((part) => part !== "").map((part) => part.slice(0, 1).toUpperCase() + part.slice(1)).join(" ");
 }
 /** Law 12: with no art picked there is no name, and footprintFor gives the 1 x 1 user-art default. */
-const NO_NAME = "";
+const NO_NAME = "", STAGE_FALLBACK = "Stage";
 function tileOf(got: Got): TileSize {
   const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
   return nudgeTile(got.map, project["settings"]);
@@ -237,6 +237,15 @@ function objectTitle(got: Got, row: Placed, art: readonly Chip[] = objectArt(got
   const fallback = row.recipe !== null ? row.recipe.ref : named ?? row.assetId ?? NO_NAME;
   return friendlyName(art.find((chip) => chip.id === cid)?.label ?? fallback);
 }
+/** M1-1n Events tail: the tapped link's name, Autosave here and Remove link. */
+function eventTail(got: Got, names: readonly { readonly id: string; readonly name: string }[]): string {
+  const at = sess.sheet, linked = at === null ? null : linkOn(got.stage, at.c, at.r);
+  if (at === null || linked === null) {
+    return sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
+  }
+  const type = linked["type"], label = type === "stairs" || type === "door" || type === "gate" ? LINK_LABEL[type] : "Link", to = typeof linked["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? STAGE_FALLBACK : "";
+  return `<p class="sub">${esc(label)} to ${esc(to)} · Tile ${at.c},${at.r}</p><div class="tray-acts">${seg("Autosave here", linked["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button></div>`;
+}
 function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
   if (row !== null) {
@@ -309,6 +318,8 @@ function toolHtml(got: Got, host: Host, others: boolean): string {
     return paintSheet(chips, sess.painting, sess.label);
   }
   if (sess.tool === "objects") return objectsHtml(got, others);
+  if (sess.tool === "erase") return eraseStrip();
+  if (sess.tool === "events") return eventsSheet(sess.aim, others, eventTail(got, stageRows(host.files)));
   if (sess.tool !== "more") return "";
   return moreSheet();
 }
@@ -373,8 +384,8 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const tokenCls = mark === null || unitPics.includes('class="tall"') ? "" : mark.pill === "Enemy" ? " token foe" : mark.pill === "You" ? " token you" : " token npc";
     const who = mark === null ? "" : `<span class="who${tokenCls}">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const pics = unitPics + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
-    const marked = `${coversBy.has(`${c},${r}`) ? " data-obj" : ""}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
-    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
+    const marked = `${coversBy.has(`${c},${r}`) ? " data-obj" : ""}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`, lit = sess.tool === "events" && word !== "" ? " ev" : "";
+    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}${lit}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
   }
   return `${html}</div>`;
 }
@@ -417,13 +428,12 @@ export function stageScreen(stageId: string, host: Host): string {
   const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
   const bar = `<button type="button" class="stage-pill" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button>`;
   const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
-  const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
-  const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
+  const names = stageRows(host.files);
+  const stood = mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
   const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
-  const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
-  const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
+  const title = mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
   const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
-  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
+  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
   const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}${seg("Simple blocks", sess.simple, "s:simple")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
   const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
   const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
@@ -438,7 +448,7 @@ export function stageScreen(stageId: string, host: Host): string {
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
   const pills = pillBar({ readOnly: host.readOnly, canUndo: canUndo(sess.stack), canRedo: canRedo(sess) });
-  const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint", gridOn: sess.gridOn, simple: sess.simple });
+  const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint" || sess.tool === "erase" || sess.tool === "events", gridOn: sess.gridOn, simple: sess.simple });
   const mapCols = typeof got.map["cols"] === "number" ? got.map["cols"] : 0, mapRows = typeof got.map["rows"] === "number" ? got.map["rows"] : 0, objs = mapOpen() ? placedRows(got.map, tileOf(got)) : [];
   const mini: MiniCell[] = [];
   for (let r = 0; mapOpen() && r < mapRows; r += 1) {
@@ -491,8 +501,9 @@ function dropObject(): void {
 }
 async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io): Promise<StageOut> {
   if (next === null) return kept(host);
-  if (host.readOnly && (next === "paint" || next === "objects")) return kept(host);
+  if (host.readOnly && next !== "more") return kept(host);
   sess.tool = next === sess.tool || next === "rules" ? null : next;
+  for (const key of TRAY_KEYS) drawerSetMin(key, false);
   sess.walls = false;
   sess.movePick = false;
   sess.aim = null;
@@ -511,6 +522,58 @@ function moreRow(name: string, stageId: string, host: Host): StageOut {
   const then = rows[name];
   return then === undefined ? kept(host) : { ...kept(host), then };
 }
+/** M1-1n: the first canvas tap while a picker drawer is expanded tucks it into the collapsed strip. */
+function tuck(key: string): void {
+  drawerSetMin(key, true);
+}
+/** M1-1n Erase tap: terrain back to Floor, the prop covering the cell and any stage link on it go; units stay. One combined { map, stage } Undo. */
+async function eraseTap(got: Got, cell: Cell, host: Host, io: Io): Promise<StageOut> {
+  const hit = placedAt(placedRows(got.map, tileOf(got)), cell), linked = linkOn(got.stage, cell.c, cell.r) !== null, ground = tileId(got.map, cell.c, cell.r) !== FLOOR;
+  sess.note = null;
+  if (hit === null && !linked && !ground) {
+    return kept(host);
+  }
+  if (sess.path === null || sess.stagePath === null) {
+    return { ...host, banner: "Can't open this map", leave: false, test: false };
+  }
+  const bare = hit === null ? got.map : removeObject(got.map, hit.index), stroke = ground ? painted(host, bare, [cell], FLOOR, got.parsed["project.json"]) : { files: host.files, map: bare };
+  const prev = sess.stack, prevRedo = sess.redo;
+  recordEdit(sess, { map: structuredClone(got.map) as Obj, stage: structuredClone(got.stage) as Obj }, "erase");
+  const parts: Record<string, Obj> = { [sess.path]: stroke.map };
+  if (linked) {
+    parts[sess.stagePath] = removeLink(got.stage, cell.c, cell.r);
+  }
+  const out = await saveDocs(io, { ...host, files: stroke.files }, parts);
+  if (out.banner !== null) {
+    sess.stack = prev;
+    sess.redo = prevRedo;
+  }
+  return out;
+}
+/** M1-1n Events tap: an existing link opens its Autosave here / Remove link tail; with a link type picked, a free tile opens Goes-to. */
+function eventTap(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
+  sess.sel = pickSel(got, placed, cell);
+  if (linkOn(got.stage, cell.c, cell.r) !== null) {
+    drawerSetMin("events", false);
+    sess.sheet = cell;
+    sess.note = null;
+    return kept(host);
+  }
+  tuck("events");
+  sess.sheet = null;
+  if (sess.aim === null) {
+    return kept(host);
+  }
+  if (!linkable(got, placed, cell)) {
+    sess.note = "Can't link here";
+    return kept(host);
+  }
+  sess.note = null;
+  sess.sheet = cell;
+  sess.link = sess.aim;
+  sess.aim = null;
+  return kept(host);
+}
 function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
   if (sess.tool !== "objects" || sess.aim === null) return kept(host);
   sess.sel = pickSel(got, placed, cell);
@@ -524,7 +587,7 @@ function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): Sta
   sess.aim = null;
   return kept(host);
 }
-const WALL = "wall-block", MOVE_NOTE = "Tap a unit or object to move";
+const TRAY_KEYS: readonly string[] = ["paint", "objects", "events"], FLOOR = "floor", WALL = "wall-block", MOVE_NOTE = "Tap a unit or object to move";
 function assetsOf(got: Got): Obj {
   const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
   return isObj(project["assets"]) ? project["assets"] : {};
@@ -673,6 +736,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     return kept(host);
   }
   if (drawerChip(act)) return kept(host);
+  if (drawerFold(act)) return kept(host);
   if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
   if (act === "s:simple") {
@@ -780,10 +844,18 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
         recordEdit(sess, structuredClone(map) as Obj, "paint");
       }
       const stroke = painted(host, map, [cell], sess.painting, got.parsed["project.json"]);
+      tuck("paint");
       sess.draft = stroke.map; sess.note = null; sess.sel = pickSel(got, placed, cell); sess.sheet = null;
       return { ...host, files: stroke.files, dirty: true, leave: false, test: false };
     }
-    if ((sess.tool === "objects" || (sess.tool === null && sess.objMoving !== null)) && sess.aim === null) return objectTap(got, placed, cell, host, io);
+    if (sess.tool === "erase") return eraseTap(got, cell, host, io);
+    if (sess.tool === "events") return eventTap(got, placed, cell, host);
+    if ((sess.tool === "objects" || (sess.tool === null && sess.objMoving !== null)) && sess.aim === null) {
+      if (sess.tool === "objects") {
+        tuck("objects");
+      }
+      return objectTap(got, placed, cell, host, io);
+    }
     if (sess.tool !== null) return aimTool(got, placed, cell, host);
     sess.sheet = cell; sess.sel = pickSel(got, placed, cell); sess.view = false; sess.confirm = false; return kept(host);
   }
@@ -793,12 +865,14 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     sess.painting = row.id;
     sess.label = row.label;
     sess.note = null;
+    tuck("paint");
     return kept(host);
   }
-  if (act.startsWith("s:aim:") && sess.tool === "objects" && stageRows(host.files).some((row) => row.id !== stageId)) {
+  if (act.startsWith("s:aim:") && sess.tool === "events" && stageRows(host.files).some((row) => row.id !== stageId)) {
     sess.aim = aimOf(act.slice(6));
     sess.note = null;
-    dropObject();
+    sess.sheet = null;
+    tuck("events");
     return kept(host);
   }
   if (act.startsWith("s:art:") && sess.tool === "objects" && objectArt(got).some((chip) => chip.id === act.slice(6))) {
@@ -806,6 +880,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     sess.art = act.slice(6);
     sess.aim = null;
     sess.note = null;
+    tuck("objects");
     return kept(host);
   }
   if (act === "s:put" && sess.art !== null && sess.ghost !== null) {
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 91eb63b..50d9ed8 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -7,7 +7,7 @@ const esc = (t: string): string => [...t].map((ch) => {
   const hit = ENT[ch];
   return hit === undefined ? ch : hit;
 }).join("");
-export type Tool = "paint" | "objects" | "rules" | "more";
+export type Tool = "paint" | "objects" | "rules" | "more" | "erase" | "events";
 export type LinkKind = keyof typeof LINK_LABEL;
 export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
 export type StudioGroup = "Art & Sprites" | "Effects & Combat" | "Scenes, Story & Game UI" | "Share & Extend";
@@ -30,6 +30,8 @@ const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly na
   { id: "objects", glyph: "objects", name: "Objects" },
   { id: "rules", glyph: "rules", name: "Rules" },
   { id: "more", glyph: "more", name: "More" },
+  { id: "erase", glyph: "close", name: "Erase" },
+  { id: "events", glyph: "rules", name: "Events" },
 ];
 const KINDS: readonly LinkKind[] = ["stairs", "door", "gate"];
 const pressed = (on: boolean): string => `aria-pressed="${on ? "true" : "false"}"`;
@@ -56,17 +58,14 @@ const FANTASY: readonly string[] = ["Fantasy"], MINE: readonly string[] = ["Mine
 /** M1-1j: the Paint drawer (dock Paint and Walls). Built-in grounds are tagged Fantasy until the Part 2 pack tags arrive. */
 export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
   const items: DrawerEntry[] = chips.map((chip) => ({ id: chip.id, label: chip.label, tags: FANTASY, html: `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>` }));
-  const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
-  return drawerHtml("paint", "Paint", "s:tool:paint", `<p class="sub">Pick a ground, then tap tiles.</p>`, items, line);
+  const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`, chip = chips.find((item) => item.id === picked);
+  return drawerHtml("paint", "Paint", "s:tool:paint", `<p class="sub">Pick a ground, then tap tiles.</p>`, items, line, picked === null ? null : { label, pic: chip === undefined ? "" : chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic });
 }
 /** The Objects drawer (F4b2, M1-1j): object art as drawer items (recipes and art the creator made are tagged Mine, starter art Fantasy) over F4a's link chips. */
-export function objectsSheet(aim: LinkKind | null, others: boolean, art: readonly Chip[], picked: string | null, status: string): string {
-  const off = others ? "" : " disabled";
-  const items = KINDS.map((id) => `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>`);
-  const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
+export function objectsSheet(_aim: LinkKind | null, _others: boolean, art: readonly Chip[], picked: string | null, status: string): string {
   const pics: DrawerEntry[] = art.map((chip) => ({ id: chip.id, label: chip.label, tags: chip.tone === "fantasy" ? FANTASY : chip.tone === "mine" ? MINE : NO_PACK, html: `<button type="button" class="pick" data-act="s:art:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic}${esc(chip.label)}</button>` }));
-  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p>`;
-  return drawerHtml("objects", "Objects", "s:tool:objects", top, pics, `${status}<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
+  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p>`, chip = art.find((item) => item.id === picked);
+  return drawerHtml("objects", "Objects", "s:tool:objects", top, pics, status, chip === undefined ? null : { label: chip.label, pic: chip.pic });
 }
 /** The bar's ghost line (UX Option A, 17 Dec): "Place here" (a .btn, 48 px tall) when the spot fits, else "Can't stand here"; Cancel clears the ghost. */
 export function ghostLine(fits: boolean, place: boolean): string {
@@ -97,3 +96,15 @@ export function moreSheet(caps: readonly string[] = STUDIO_CAPS): string {
   });
   return toolSheet("more", "More", sections.join(""));
 }
+const ERASE_DONE = "Done";
+/** M1-1n Erase: no palette drawer, one compact strip above the dock. */
+export function eraseStrip(): string {
+  return `<div class="tool-sheet drawer tray-min" role="dialog" data-sheet="erase"><span class="tray-pill" role="status"><span>Erasing · Tap tiles to clear</span></span><button type="button" class="btn ghost" data-act="s:tool:erase">${ERASE_DONE}</button></div>`;
+}
+/** M1-1n Events: stage links (Stairs, Door, Gate) live here. The tail holds the picked link's Autosave here / Remove link. */
+export function eventsSheet(aim: LinkKind | null, others: boolean, tail: string): string {
+  const off = others ? "" : " disabled";
+  const items: DrawerEntry[] = KINDS.map((id) => ({ id, label: LINK_LABEL[id], tags: FANTASY, html: `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>` }));
+  const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
+  return drawerHtml("events", "Events", "s:tool:events", `<p class="sub">${line}</p>`, items, tail, aim === null ? null : { label: LINK_LABEL[aim], pic: "" });
+}
```

## Verification (EA trial)

- `bash scripts/step-size.sh 534657b810a9bf2732415dddf269693270d3de9c`: **349 changed lines (+304 -45)** (normal, under 350 target / 400 hard cap).
- `npm run green`: **1533 pass, 0 fail**, `check:floor OK (pass 1533, floor 1533)`, `tsc` (root & tools) 0 errors, `eslint --max-warnings 0 .` 0 warnings, `depcruise` 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `node --test tests/tools/checks-box-paths.test.ts`: **7/7 pass**.
- `b2s` smoke on port 4183: **37 ok, 0 FAIL, SMOKE PASS**.
- Live headless Chrome (touch, DPR 3) at `390x844` and `360x800`: **64/64 PASS, 0 FAIL, 0 console/page errors**:
  - Dock renders `Paint · Erase · Events · More` in 4 even full-width columns: `90px 90px 90px 90px` at `390x844` (first x 6, last right 384 of 390) and `82.5px 82.5px 82.5px 82.5px` at `360x800` (last right 354 of 360), 56 px tall; 0 horizontal overflow; Play pill `aria-label="Test"`.
  - Paint opens expanded (357 px tall) with a `48x48` Minimize; Minimize shrinks it to a `68px` strip; Expand (`48x48`) reopens it; picking `Wall block` auto-collapses and the strip pill reads `Wall block`; taps paint while collapsed; strip sits right above the dock; Undo visible and working while collapsed; tapping the pill expands; Close closes; a fresh open is expanded.
  - `.grid` DOM node identity kept across collapse/expand, collapsed painting and Undo/Redo.
  - Erase opens the `68px` `Erasing · Tap tiles to clear · Done` strip; taps clear wall blocks to Floor and remove the multi-tile House (object cells 5 -> 3); units stay (7 -> 7); Undo restores the House; Erase closes.
  - Events opens its drawer with `Stairs`, `Door`, `Gate` (disabled on the one-stage Demo with `Add a second stage to link to.`); empty-tile radial still opens; `Add here` shows only `Your team start`, `NPC`, `Enemy` (no Link).
  - Objects picker from the tile radial opens as a drawer with Minimize, has no link chips, and auto-collapses after an art pick.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` sha256 `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`, `origin/gh-pages` `081c9b94`.
- Non-blocking note: the collapsed Objects strip pill shows the art label as stored (e.g. `oak-400-32`) rather than the humanized `friendlyName()`.

## Handback

- Push branch `step/m1-1n-r1-chatA` to `origin` (never `main`).
- Commit the 3-file handback set under `handback/step-m1-1n/r1/`: `HANDBACK.md`, `changed-files.txt`, and `stat.txt` in the last commit.
- `HANDBACK.md` quotes the tip sha and tree, test counts (green summary only, never a full test log), the `step-size` line, the tools `tsc` count (must be 0), the `b2s` smoke lines, the 4 permanent pin lines (`body.ts` blob, `b2s` sums, `core-types` sha, `depcruise` blob), and a `Helpers & self-review` section.
- Zero local paths: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-m1-1n` must print `handback paths: 0 hits`.
