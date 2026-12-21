# Step M1-1h: live bottom dock, top-right pills, studioShell, Recentre fix, CN-035 Empty template (Part 1, shell chrome slice h)

**Done means:** the Maker stage shows the 6-slot bottom dock and the 4 top-right pills from the static registry, the full-screen Studio Sheets are drawn by `studioShell()` with "← Back to Stage", the Recentre pill no longer overlaps the painting Done button at 360x800 or 390x844, and a new Empty project is the CN-035 14x18 blank grid with one empty ground layer. Every action that worked before still works.

- **Bottom dock (`tools/maker/chrome.ts`, new; `stage.ts`):** `dockBar()` draws `dockLayout()` from `tools/maker/registry.ts`: Paint, Walls, Objects, Units, Move, More. It keeps `class="toolbar dock6"`, `class="tool"` and the `s:tool:paint`, `s:tool:objects` and `s:tool:more` actions, so existing tool paths and the pinned b2s smoke (which waits for `.toolbar`) are unchanged. Read-only projects show only Units and More (registry `editable`). Toy-Box styling (cream surface, dark outline, hard lip, gold active outline, tokens `--toy-*` in `tokens.css` with dark values) applies to the dock only.
  - **Walls** (`s:dock:walls`): opens the Paint sheet with Wall block picked; a second tap closes it. Paint itself is not marked while Walls is on.
  - **Units** (`m:units`): opens the Units list as a Studio Sheet.
  - **Move** (`s:dock:move`): shows "Tap a unit or object to move"; the next tap on a unit or object starts the existing move (unit move chip or object ghost). A second tap cancels.
  - **Rules** leaves the dock, as planned, and moves into the More sheet as its first row (`s:more:rules` hands on to `s:tool:rules`), so Rules stays reachable until the M1-1i Stage Rules lens.
- **Top-right pills:** `pillBar()` draws `pillLayout()`: Undo (`s:undo`, disabled when there is nothing to undo, hidden when read-only), Map (`s:recentre`, fits and recentres the map until M1-1j adds the Map Overview), Play (`s:test`) and More (`m:menu`, the Game menu). The top bar stays Game menu, stage switcher and Test; the floating Undo and Redo chips stay.
- **studioShell (`studio.ts`, `units.ts`, `effects.ts`, `game-menu.ts`, `home.ts`):** the Unit editor page, the Effect editor, the Units list, the Effects list and Stages & maps are drawn by `studioShell()` with "← Back to Stage". The shell section now carries `sheet studio` so it fills its full-screen scrim. `home.ts` puts `unitPage()` straight inside its `<div class="scrim studio-scrim">` and no longer wraps it in a second `<div class="sheet studio" data-studio="unit">`, so the Unit editor has exactly one `sheet studio` (the `studioShell` section, which carries `data-studio="unit"`) and fills the screen from (0, 0). Opening Stages & maps, the Units list or the Effects list from the stage takes the Studio snapshot (`studioOpen`); "← Back to Stage" (`m:close`) restores it (`studioBack`), as the Unit and Effect editors already did.
- **Recentre:** the Maker Recentre pill moves to the top-left, under the pills (`left: 12px; top: calc(var(--header-h) + 64px)`), clear of the painting Done chip, the Undo chip and the pills.
- **CN-035 Empty template:** `data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json` is 14x18 (252 cells), `logic.terrain` 252 zeros, one ground layer `{ id: "ground", tileset: null, aboveUnits: false, visible: true, tiles: 252 nulls }`. Versions and ids are unchanged. `starterGround` in `starter.ts` puts the starter tileset into that one bare ground layer on first paint instead of adding a second layer.
- **Carry-overs included:** the placed-object sheet title falls back to the asset's `name` (then the asset id), so a worn directional sprite such as the Demo knight sheet shows its name; a window resize or rotation re-clamps the live stage camera at once (`home.ts` resize listener).
- M1-1a to M1-2b, the persistent stage DOM, `MakerCommand` Undo/Redo, the action gate and the save flushes are unchanged.

## Scope & layer rules

- **Maker only:** `tools/maker/` chrome, stage, studio sheets, styles and the Empty template. No engine, reader, schema or version change. The maker only authors data; the engine runs the rules.
- **Registry:** dock and pills are read from `registry.ts`; no new shell layout data.
- **Tests:** `tests/tools/m1-1h-chrome.test.ts` (5 new); `tests/tools/f4a-tools.test.ts` and `tests/tools/f2a2-menu-kit.test.ts` updated for the six-slot dock, the Rules row in More and the Stages & maps Studio Sheet; `tests/FLOOR` 1496 to 1501.

## Out of scope / do not touch

- Side rail, Lighting lens, Project Settings and the theme toggle: M1-1i. Shared searchable drawer and Map Overview: M1-1j. Contextual radial wheel: M1-1k. Play HUD pause sheet and the Game UI Kit: post-M1 MS-22.
- Undo after resize (an old stage Undo snapshot can restore the pre-resize map size) is left out to stay under the size target; it stays a carried note.
- Do not touch `src/core/`, `src/sim/`, `tools/f3c-trial/`, `tools/f3c-b-trial/`, `handoff/steps/tests/step-f3c-b2s/` or its `SHA256SUMS`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, the guide, or `gh-pages`. The M1-1h builder never publishes `gh-pages`.
- F1 icon rule (no `⋯` or `▶` characters in `tools/maker/*.ts`), P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`), Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json` | M | `6f92b84` |
| `tests/FLOOR` | M | `9f43b76` |
| `tests/tools/f2a2-menu-kit.test.ts` | M | `c7047cf` |
| `tests/tools/f4a-tools.test.ts` | M | `19800af` |
| `tests/tools/m1-1h-chrome.test.ts` | A | `7d2a657` |
| `tools/maker/app.css` | M | `69a239f` |
| `tools/maker/chrome.ts` | A | `d07c599` |
| `tools/maker/effects.ts` | M | `d9f2b06` |
| `tools/maker/game-menu.ts` | M | `3007bc6` |
| `tools/maker/home.ts` | M | `9703e2e` |
| `tools/maker/icons.ts` | M | `fa3f789` |
| `tools/maker/stage.ts` | M | `af3f20a` |
| `tools/maker/starter.ts` | M | `0d5e247` |
| `tools/maker/studio.ts` | M | `35ee526` |
| `tools/maker/tokens.css` | M | `9d4b55d` |
| `tools/maker/tool-bar.ts` | M | `97cdd77` |
| `tools/maker/units.ts` | M | `151f4bc` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1h-chrome.test.ts` (5):
  1. The stage draws the six dock slots Paint, Walls, Objects, Units, Move, More with their actions, and the four pills Undo, Map, Play, More; Rules is not in the dock; read-only keeps Units and More and hides the Undo pill.
  2. Walls opens Paint with Wall block picked and closes on a second tap; Move shows its hint and a second tap cancels; More, then Rules, hands on to `s:tool:rules`.
  3. The Empty template is 14x18 with one empty ground layer of 252 null tiles and 252 floor cells, the reader is clean, and first paint keeps one ground layer with the starter tileset.
  4. Stages & maps, the Units list and the Effects list use studioShell with Back to Stage; Levels stays a bottom sheet; the placed-object title falls back to the asset name.
  5. The Unit editor (Knight) from `unitPage` is one `studioShell` section with `sheet studio` and `data-studio="unit"`; the `home.ts` line that mounts `unitPage` inside the stage adds only the `scrim studio-scrim` wrapper, so the mounted Unit editor markup has exactly one `sheet studio`.

## Base

- Build on main `fdd8ee72699ba33347479473801c279cad43daae` (FLOOR 1496). Current `origin/main` is that commit, a docs-only child of the M1-2b merge (PR #187) that adds the M1-2b QA branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1h kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1h.md` and cut `step/m1-1h-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `58e7404d`, tree `fdc22e43` on `fdd8ee72`; full diff)

diff --git a/data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json b/data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json
index 6f0f518..6f92b84 100644
--- a/data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json
+++ b/data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json
@@ -4,7 +4,8 @@
   "id": "map_01JDEM00000000000000000002",
   "rev": 1,
   "name": "Blank",
-  "cols": 1,
-  "rows": 1,
-  "logic": { "terrain": [0], "palette": { "0": "floor" }, "edges": [] }
+  "cols": 14,
+  "rows": 18,
+  "logic": { "terrain": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "palette": { "0": "floor" }, "edges": [] },
+  "layers": [{ "id": "ground", "tileset": null, "aboveUnits": false, "visible": true, "tiles": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null] }]
 }
diff --git a/tests/FLOOR b/tests/FLOOR
index 9639a4c..9f43b76 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1496
+1501
diff --git a/tests/tools/f2a2-menu-kit.test.ts b/tests/tools/f2a2-menu-kit.test.ts
index 40fc026..c7047cf 100644
--- a/tests/tools/f2a2-menu-kit.test.ts
+++ b/tests/tools/f2a2-menu-kit.test.ts
@@ -42,11 +42,11 @@ test("F2a2 game menu: h2 is the game's name, 8 flat rows in UX's order, no eyebr
 
 test('F2a2 stage switcher: h2 "Stages", one eyebrow "Stages", the picked stage shows the check, the others a blank slot', () => {
   const html = stageSwitcher(ROWS, "stage_b", false, "<p>TAIL</p>");
-  assert.ok(html.includes('<div class="sheet-head"><h2>Stages</h2>'));
+  assert.ok(html.includes('data-studio="stages"') && html.includes('data-act="m:close">← Back to Stage</button><h1>Stages &amp; maps</h1>'));
   assert.deepEqual([...html.matchAll(/class="eyebrow">([^<]*)</g)].map((hit) => hit[1]), ["Stages"]);
   assert.ok(html.includes('data-act="stage:stage_a" aria-current="false"><span class="slot"></span><span class="grow">Cave</span>'));
   assert.ok(html.includes(`data-act="stage:stage_b" aria-current="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${DRAW.check}</svg><span class="grow">Town</span>`));
-  assert.ok(html.endsWith("<p>TAIL</p></div></div>"));
+  assert.ok(html.endsWith("<p>TAIL</p></div></section></div>"));
   assert.equal(stageSwitcher(ROWS, "stage_b", true, "").includes("r:menu:stage:"), false);
 });
 
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index 406b290..19800af 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -38,25 +38,25 @@ async function open(id: string, files: Record<string, string>, readOnly = false)
   rulesShut();
   return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
 }
-const tools = (html: string): string[][] => [...html.matchAll(/class="tool" data-act="s:tool:(\w+)" aria-pressed="(\w+)"( disabled)?/g)].map((m) => [m[1] ?? "", m[2] ?? "", m[3] === undefined ? "" : "off"]);
+const tools = (html: string): string[][] => [...html.matchAll(/class="tool" data-act="(?:s:(?:tool|dock)|m):(\w+)" aria-pressed="(\w+)"( disabled)?/g)].map((m) => [m[1] ?? "", m[2] ?? "", m[3] === undefined ? "" : "off"]);
 const picks = (html: string): string[][] => [...html.matchAll(/class="pick" data-act="s:(?:paint|aim):([\w-]+)" aria-pressed="(\w+)"( disabled)?>(?:<span class="sw t-(\w+)"><\/span>)?([^<]+)/g)].map((m) => [m[5] ?? "", m[2] ?? "", m[4] ?? "", m[3] === undefined ? "" : "off"]);
 const rows = (html: string): string[][] => [...html.matchAll(/class="list-row( danger)?" data-act="s:more:(\w+)">.*?<span class="grow">([^<]+)<\/span>(?:<span class="meta">([^<]+)<\/span>)?/g)].map((m) => [m[2] ?? "", m[3] ?? "", m[4] ?? "", m[1] === undefined ? "" : "danger"]);
 const cellOf = (html: string, tile: string): string => html.match(new RegExp(`data-act="s:cell:(\\d+,\\d+)" data-tile="${tile}"`))?.[1] ?? "none";
 const unitCell = (html: string): string => html.match(/data-act="s:cell:(\d+,\d+)"[^>]*aria-label="[^"]*, NPC"/)?.[1] ?? "none";
 const step = async (act: string, host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => stageClick(act, STAGE, host, io);
 
-test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; four equal tools Paint, Objects, Rules, More sit at the bottom, none open; read-only disables Paint and Objects; Rules is marked while its sheet is up", async () => {
+test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; the M1-1h six-slot dock Paint, Walls, Objects, Units, Move, More sits at the bottom, none open; read-only disables Paint, Walls, Objects and Move; Rules moved into More and still opens its sheet", async () => {
   const { host, io } = await open("f4abar", DEMO);
   const html = stageScreen(STAGE, host);
   const top = html.slice(0, html.indexOf("</header>"));
   assert.deepEqual([...top.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["m:menu", "m:switch", "s:test"]);
-  assert.deepEqual(tools(html), [["paint", "false", ""], ["objects", "false", ""], ["rules", "false", ""], ["more", "false", ""]]);
-  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Objects", "Rules", "More"]);
+  assert.deepEqual(tools(html), [["paint", "false", ""], ["walls", "false", ""], ["objects", "false", ""], ["units", "false", ""], ["move", "false", ""], ["more", "false", ""]]);
+  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
   assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
   const rules = await step("s:tool:rules", host, io);
   assert.deepEqual(rules.then, ["r:open"]);
   await rulesAct("r:open", STAGE, host, { ...io, bytes: () => new Uint8Array(16) });
-  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "true", "false"]);
+  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "false", "false", "false", "false"]);
   rulesShut();
 });
 
@@ -110,18 +110,18 @@ test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line whe
 test("F4a More: Background art, View (Grid lines on/off), Start new in danger, Resize (cols×rows), Rename; read-only keeps the first two; each row closes More and hands on to today's sheet", async () => {
   const { host, io } = await open("f4amore", DEMO);
   let out = await step("s:tool:more", host, io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)), [["rules", "Rules", "", ""], ["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
   const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
   const then: (readonly string[] | undefined)[] = [];
-  for (const name of ["art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
-  assert.deepEqual(then, [["b:open"], ["s:view"], ["s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
+  for (const name of ["rules", "art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
+  assert.deepEqual(then, [["s:tool:rules"], ["b:open"], ["s:view"], ["s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
   assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
   out = await step("s:grid", out, io);
   out = await step("s:tool:more", out, io);
-  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off · Simple blocks off");
+  assert.equal(rows(stageScreen(STAGE, out))[2]?.[2], "Grid lines off · Simple blocks off");
   const ro = await open("f4aro", DEMO, true);
   out = await step("s:tool:more", ro.host, ro.io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["art", "view"]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["rules", "art", "view"]);
 });
 
 test("F4a switching: a tool switch or Rules commits open painting like Done; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here sheet", async () => {
diff --git a/tests/tools/m1-1h-chrome.test.ts b/tests/tools/m1-1h-chrome.test.ts
new file mode 100644
index 0000000..7d2a657
--- /dev/null
+++ b/tests/tools/m1-1h-chrome.test.ts
@@ -0,0 +1,121 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { readProject } from "../../src/project/load/index.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { starterGround } from "../../tools/maker/starter.ts";
+import { setStarter } from "../../tools/maker/starter.ts";
+import { stageSwitcher, sectionSheet } from "../../tools/maker/game-menu.ts";
+import { bindUnits, openUnit, unitPage } from "../../tools/maker/units.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001";
+const NOW = "2026-12-21T00:00:00.000Z";
+const KNIGHT = "unit_01JDAN00000000000000000001";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name);
+  const next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
+const EMPTY: Record<string, string> = readDir(join(root, "data/templates/empty.tileproj"));
+const EMPTY_MAP = "maps/map_01JDEM00000000000000000002.json";
+async function open(id: string, files: Record<string, string>, stage: string, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW };
+  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(stage, id);
+  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
+}
+const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }, stage = STAGE): Promise<StageOut> => {
+  let out: StageOut = { ...host, leave: false, test: false };
+  for (const act of acts) out = await stageClick(act, stage, out, io);
+  return out;
+};
+
+test("M1-1h dock and pills: the stage draws the six dock slots from the registry and the four top-right pills Undo, Map, Play, More; read-only keeps Units and More and hides the Undo pill", async () => {
+  const { host } = await open("m11hdock", DEMO, STAGE);
+  const html = stageScreen(STAGE, host);
+  const dock = html.slice(html.indexOf('<nav class="toolbar dock6"'), html.indexOf("</nav>", html.indexOf('<nav class="toolbar dock6"')));
+  assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
+  assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:dock:walls", "s:tool:objects", "m:units", "s:dock:move", "s:tool:more"]);
+  const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
+  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:recentre", "Map"], ["s:test", "Play"], ["m:menu", "More"]]);
+  assert.equal(html.includes('data-act="s:tool:rules"'), false);
+  const ro = await open("m11hro", DEMO, STAGE, true);
+  const roDock = stageScreen(STAGE, ro.host);
+  const roNav = roDock.slice(roDock.indexOf('<nav class="toolbar dock6"'), roDock.indexOf("</nav>", roDock.indexOf('<nav class="toolbar dock6"')));
+  assert.deepEqual([...roNav.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Units", "More"]);
+  const roPills = roDock.slice(roDock.indexOf('<div class="pills"'), roDock.indexOf("</div>", roDock.indexOf('<div class="pills"')));
+  assert.equal(roPills.includes('aria-label="Undo"'), false);
+});
+
+test("M1-1h dock Walls and Move: Walls opens Paint with Wall block picked and closes on a second tap; Move waits for a tap on a unit or object and starts the existing move; Rules stays reachable from More", async () => {
+  const { host, io } = await open("m11hwalls", DEMO, STAGE);
+  let out = await run(["s:dock:walls"], host, io);
+  const html = stageScreen(STAGE, out);
+  assert.ok(html.includes('data-sheet="paint"'));
+  assert.ok(/data-act="s:dock:walls" aria-pressed="true"/.test(html));
+  assert.ok(/data-act="s:tool:paint" aria-pressed="false"/.test(html));
+  assert.ok(/data-act="s:paint:wall-block" aria-pressed="true"/.test(html));
+  out = await run(["s:dock:walls"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes('data-sheet="paint"'), false);
+  out = await run(["s:dock:move"], out, io);
+  assert.ok(stageScreen(STAGE, out).includes("Tap a unit or object to move"));
+  assert.ok(/data-act="s:dock:move" aria-pressed="true"/.test(stageScreen(STAGE, out)));
+  out = await run(["s:dock:move"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes("Tap a unit or object to move"), false);
+  assert.deepEqual((await run(["s:tool:more", "s:more:rules"], host, io)).then, ["s:tool:rules"]);
+});
+
+test("M1-1h CN-035 Empty template: 14x18 with one empty ground layer and 252 floor cells, reader clean; first paint keeps one ground layer", () => {
+  const map = JSON.parse(EMPTY[EMPTY_MAP] ?? "{}") as Record<string, unknown>, logic = map["logic"] as { terrain: unknown[] }, layers = map["layers"] as Record<string, unknown>[];
+  assert.deepEqual([map["cols"], map["rows"], logic.terrain.length, logic.terrain.every((v) => v === 0)], [14, 18, 252, true]);
+  assert.equal(layers.length, 1);
+  const tiles = layers[0]?.["tiles"] as unknown[];
+  assert.deepEqual([tiles.length, tiles.every((v) => v === null)], [252, true]);
+  const parsed = parseProject(EMPTY);
+  assert.equal(parsed.ok, true);
+  if (!parsed.ok) return;
+  assert.deepEqual(readProject(parsed.files).report.filter((r) => r.code !== "tileSizeDefault"), []);
+  setStarter(readDir(join(root, "data/templates/demo.tileproj")), {});
+  const g = starterGround(EMPTY, map);
+  assert.equal((g.map["layers"] as unknown[]).length, 1);
+  assert.equal(typeof ((g.map["layers"] as Record<string, unknown>[])[0] ?? {})["tileset"], "string");
+});
+
+test("M1-1h Studio Sheets: Stages & maps, Units and Effects lists use studioShell with Back to Stage; the placed-object sheet title falls back to the asset name, not the raw id", async () => {
+  const sw = stageSwitcher([{ id: "a", name: "A" }], "a", false, "");
+  assert.ok(sw.includes('data-studio="stages"') && sw.includes("← Back to Stage"));
+  assert.ok(sectionSheet("units", "<p>u</p>").includes('data-studio="units"') && sectionSheet("effects", "<p>e</p>").includes('data-studio="effects"'));
+  assert.equal(sectionSheet("levels", "<p>l</p>").includes("data-studio"), false);
+  await open("m11hname", DEMO, STAGE);
+  const map = JSON.parse(DEMO["maps/map_01JDAM00000000000000000001.json"] ?? "{}") as { objects?: Record<string, unknown>[] };
+  const objs = map.objects ?? [];
+  assert.ok(objs.length > 0);
+  const src = readFileSync(join(root, "tools/maker/stage.ts"), "utf8");
+  assert.ok(src.includes('named ?? row.assetId ?? NO_NAME'));
+});
+
+test("M1-1h Unit editor: the Unit editor (Knight) is one full-screen studioShell with data-studio unit, and home.ts adds no second sheet studio around unitPage", () => {
+  bindUnits("m11hunit");
+  openUnit(KNIGHT);
+  const page = unitPage(DEMO, false, null);
+  assert.equal([...page.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
+  assert.ok(page.startsWith('<section class="sheet studio" data-studio="unit"'));
+  assert.ok(page.includes("← Back to Stage") && page.includes("<h1>Knight</h1>"));
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  const mountLine = home.split("\n").find((line) => line.includes("unitEditing() ?") && line.includes("unitPage(")) ?? "";
+  assert.ok(mountLine.includes('<div class="scrim studio-scrim">'));
+  assert.equal(mountLine.includes("sheet studio"), false);
+  const composed = '<div class="scrim studio-scrim">' + page + "</div>";
+  assert.equal([...composed.matchAll(/class="[^"]*\bsheet studio\b[^"]*"/g)].length, 1);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 046fa54..69a239f 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -124,7 +124,20 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .studio-back { min-height: 44px; min-width: 44px; white-space: nowrap; }
 .body.stage { overflow: hidden; touch-action: none; position: relative; padding: 0; }
 .body.stage > .grid { transform-origin: 0 0; will-change: transform; }
-.recentre-pill { position: absolute; z-index: 4; right: 12px; bottom: calc(76px + env(safe-area-inset-bottom)); min-width: 44px; min-height: 44px; padding: 0 14px; border-radius: 999px; white-space: nowrap; width: max-content; }
+.recentre-pill { position: absolute; z-index: 4; left: 12px; top: calc(var(--header-h) + 64px); min-width: 44px; min-height: 44px; padding: 0 14px; border-radius: 999px; white-space: nowrap; width: max-content; }
 .redo-chip { position: absolute; z-index: 4; left: 124px; bottom: calc(8px + env(safe-area-inset-bottom)); min-width: 44px; min-height: 48px; padding: 4px; border: 0; background: transparent; }
 .redo-chip > span { display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow); font-weight: 700; color: var(--ink); }
 .undo-chip:disabled > span { opacity: 0.45; }
+/* M1-1h live chrome: 6-slot Toy-Box bottom dock and calm top-right pills, 44 px targets, no overflow at 360-390 px. Recentre sits top-left under the pills, clear of the painting Done chip. */
+.toolbar.dock6 { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; padding: 8px 6px calc(10px + env(safe-area-inset-bottom)); background: linear-gradient(var(--toy-top), var(--toy-bottom)); border-top: 2px solid var(--toy-line); box-shadow: 0 -2px 0 var(--toy-lip); }
+.dock6 .tool { min-height: 56px; min-width: 44px; padding: 0 2px; color: var(--toy-line); border: 2px solid var(--toy-line); background: var(--toy-face); box-shadow: 0 3px 0 var(--toy-lip); font-size: 0.7rem; }
+.dock6 .tool > span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.dock6 .tool:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 0 0 var(--toy-lip); }
+.dock6 .tool[aria-pressed="true"] { color: var(--toy-line); background: var(--toy-on); border-color: var(--toy-gold); outline: 2px solid var(--toy-gold); }
+.pills { position: absolute; z-index: 4; right: 12px; top: calc(var(--header-h) + 8px); display: flex; gap: 6px; }
+.pill-btn { width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
+.pill-btn:disabled { opacity: 0.45; }
+.studio-body { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; }
+.studio-body > .body { flex: 1; }
+/* M1-1h: a studioShell section fills its full-screen scrim. */
+.studio-scrim > .sheet.studio { height: 100dvh; }
diff --git a/tools/maker/chrome.ts b/tools/maker/chrome.ts
new file mode 100644
index 0000000..d07c599
--- /dev/null
+++ b/tools/maker/chrome.ts
@@ -0,0 +1,35 @@
+import { icon, type IconName } from "./icons.ts";
+import { dockLayout, pillLayout, type ShellCtx } from "./registry.ts";
+/** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
+export type DockHost = { readonly open: string | null; readonly readOnly: boolean; readonly walls: boolean; readonly moving: boolean };
+export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean };
+const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:walls": "wall", "dock:objects": "objects", "dock:units": "units", "dock:move": "move", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
+const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:walls": "s:dock:walls", "dock:objects": "s:tool:objects", "dock:units": "m:units", "dock:move": "s:dock:move", "dock:more": "s:tool:more" };
+const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:recentre", "pill:play": "s:test", "pill:more": "m:menu" };
+const NO_TOOL = "";
+const MORE_DOCK = "s:tool:more", MORE_PILL = "m:menu";
+const glyph = (id: string): string => {
+  const name = GLYPH[id];
+  return name === undefined ? "" : icon(name);
+};
+const pressed = (on: boolean): string => 'aria-pressed="' + (on ? "true" : "false") + '"';
+/** The bottom dock keeps the toolbar class and the s:tool:* actions, so every existing tool path and the pinned smoke still find it. */
+export function dockBar(host: DockHost): string {
+  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
+  const items = dockLayout(ctx).shown.map((item) => {
+    const act = DOCK_ACT[item.id] ?? MORE_DOCK, edit = item.id === "dock:paint" || item.id === "dock:walls" || item.id === "dock:objects" || item.id === "dock:move";
+    const on = item.id === "dock:walls" ? host.walls : item.id === "dock:move" ? host.moving : item.id === "dock:paint" ? host.open === "paint" && !host.walls : act === "s:tool:" + (host.open ?? NO_TOOL);
+    const off = host.readOnly && edit ? " disabled" : "";
+    return '<button type="button" class="tool" data-act="' + act + '" ' + pressed(on) + off + ">" + glyph(item.id) + "<span>" + item.label + "</span></button>";
+  });
+  return '<nav class="toolbar dock6" aria-label="Tools">' + items.join("") + "</nav>";
+}
+/** Top-right pills: Undo, Map (fits and recentres the map), Play (Test) and More (the Game menu). */
+export function pillBar(host: PillHost): string {
+  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
+  const items = pillLayout(ctx).shown.map((item) => {
+    const act = PILL_ACT[item.id] ?? MORE_PILL, off = item.id === "pill:undo" && !host.canUndo ? " disabled" : "";
+    return '<button type="button" class="pill-btn" data-act="' + act + '" aria-label="' + item.label + '"' + off + ">" + glyph(item.id) + "</button>";
+  });
+  return '<div class="pills" role="group" aria-label="Stage pills">' + items.join("") + "</div>";
+}
diff --git a/tools/maker/effects.ts b/tools/maker/effects.ts
index 4be07fe..d9f2b06 100644
--- a/tools/maker/effects.ts
+++ b/tools/maker/effects.ts
@@ -5,6 +5,7 @@ import { effectValues, previewBox, SWATCHES } from "./fx-preview.ts";
 import { panelOf, type PanelKnob } from "../../src/editor/unit/panel.ts";
 import { BUNDLED } from "./catalogue.ts";
 import { parseProject } from "./project-files.ts";
+import { studioShell } from "./studio.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { knobWidget, type KnobSpec } from "./widgets.ts";
 import { icon, thumb } from "./icons.ts";
@@ -52,7 +53,7 @@ export function effectsSheet(files: DocText, readOnly: boolean): string {
   const answers = doc !== null && isObj(doc["answers"]) ? doc["answers"] : {}, knobs = panelOf(BUNDLED, { effect: FX_KNOBS }, "effect", answers).sections.flatMap((section) => [...section.knobs]);
   const uses = useRows(bag, openId), used = uses.filter((u) => u.on).map((u) => `<div class="card"><span class="grow"><span class="name">${esc(u.unit)}</span><span class="sub">${esc(u.ability)}</span></span></div>`).join(""), offer = uses.filter((u) => !u.on).map((u) => `<button type="button" class="pick" data-act="e:use:${esc(u.setupId)}">${esc(`${u.unit} · ${u.ability}`)}</button>`).join("");
   const body = knobs.map((knob) => `${knob.id === "tint_ramp" ? `<div class="chip-row">${knobWidget(tintSpec(knob), knob.value)}</div>` : knobWidget(specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="e:reset:${esc(knob.id)}">Reset to default</button>`).join("");
-  return `<div class="scrim studio-scrim" data-sheet="effect"><div class="sheet studio" data-studio="effect" role="dialog"><header class="topbar"><button type="button" class="btn ghost studio-back" data-act="e:close">← Back to Stage</button><h1>${esc(name)}</h1></header>${previewBox(effectValues(doc))}<input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<p class="eyebrow">Used by · ${uses.filter((u) => u.on).length}</p>${used}${offer === "" ? "" : `<p class="eyebrow">Use it on…</p>${offer}`}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button></div></div>`;
+  return `<div class="scrim studio-scrim" data-sheet="effect">${studioShell("effect", "e:close", name, `${previewBox(effectValues(doc))}<input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<p class="eyebrow">Used by · ${uses.filter((u) => u.on).length}</p>${used}${offer === "" ? "" : `<p class="eyebrow">Use it on…</p>${offer}`}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button>`)}</div>`;
 }
 function applyBag(stored: DocText, before: Record<string, Obj>, after: Record<string, Obj>): DocText {
   const next: Record<string, string> = {};
diff --git a/tools/maker/game-menu.ts b/tools/maker/game-menu.ts
index 7b68922..3007bc6 100644
--- a/tools/maker/game-menu.ts
+++ b/tools/maker/game-menu.ts
@@ -1,4 +1,5 @@
 import { icon, type IconName } from "./icons.ts";
+import { studioShell } from "./studio.ts";
 const amp = String.fromCharCode(38);
 const esc = (text: string): string => text.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 export type MenuView = "none" | "menu" | "switch" | "units" | "effects" | "levels";
@@ -37,8 +38,11 @@ export function stageSwitcher(rows: readonly { readonly id: string; readonly nam
     const more = readOnly ? "" : `<button type="button" class="btn icon" data-act="r:menu:stage:${esc(item.id)}" aria-label="Menu ${esc(item.name)}">${icon("more")}</button>`;
     return `<div class="pair">${pick}${more}</div>`;
   });
-  return modal("stage-switcher", `${head("Stages")}<p class="eyebrow">Stages</p>${items.join("")}${tail}`);
+  return `<div class="scrim studio-scrim" data-sheet="stage-switcher">${studioShell("stages", "m:close", "Stages & maps", `<p class="eyebrow">Stages</p>${items.join("")}${tail}`)}</div>`;
 }
 export function sectionSheet(name: MenuView, body: string): string {
+  if (name === "units" || name === "effects") {
+    return `<div class="scrim studio-scrim" data-sheet="menu-${name}">${studioShell(name, "m:close", name === "units" ? "Units" : "Effects", body)}</div>`;
+  }
   return modal(`menu-${name}`, `<div class="sheet-head bare">${close}</div>${body}`);
 }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index ade2298..9703e2e 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -1,6 +1,6 @@
 const NO_ACT = "";
 const NO_COLS = 0, NO_KEY = "";
-import { cameraCss, cameraFor, dropCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
+import { cameraCss, cameraFor, clampCamera, dropCamera, heldCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
 import { aimKind } from "../../src/editor/unit/panel.ts";
 import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
 import { asWrites, planSave } from "../../src/editor/project/save.ts";
@@ -103,7 +103,7 @@ function paint(): void {
   if (state.screen === "missing") { root.innerHTML = `<header class="topbar"><h1>Can't open</h1></header><div class="body"><p class="banner bad" role="alert">${esc(state.banner ?? "Can't open this project")}</p><button type="button" class="btn primary" data-act="back">Back to maker</button></div>`; return; }
   if (state.screen === "load") { mount(root, state.screen, `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`); return; }
   if (state.screen === "stage" && state.current !== null && state.stageId !== null) {
-    const edit = unitEditing() ? `<div class="scrim studio-scrim"><div class="sheet studio" data-studio="unit">${unitPage(state.files, state.readOnly, state.banner)}</div></div>` : "";
+    const edit = unitEditing() ? `<div class="scrim studio-scrim">${unitPage(state.files, state.readOnly, state.banner)}</div>` : "";
     const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
     mount(root, state.screen, stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast, state.stageId);
@@ -158,6 +158,9 @@ async function leaveGame(): Promise<void> {
 }
 async function menuAct(which: string): Promise<void> {
   if (which === "close") {
+    if (state.stageId !== null) {
+      studioBack(state.stageId, stageSess());
+    }
     menuSet("none");
     paint();
     return;
@@ -167,6 +170,9 @@ async function menuAct(which: string): Promise<void> {
     return;
   }
   if (which === "games") return leaveGame();
+  if (state.stageId !== null && (which === "switch" || which === "units" || which === "effects")) {
+    studioOpen(state.stageId, stageSess());
+  }
   menuSet(which);
   paint();
 }
@@ -583,6 +589,20 @@ document.addEventListener("pointerdown", (ev) => { const node = ev.target instan
 document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") || ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) go(aimTap(act, ev)); held = null; });
 document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
 document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
+// M1-1h: a viewport change (rotation, browser chrome) re-clamps the live stage camera to the new view at once.
+window.addEventListener("resize", () => {
+  const cam = heldCamera();
+  if (state.screen !== "stage" || state.stageId === null || cam === null) {
+    return;
+  }
+  const body = app().querySelector(":scope > .body.stage"), grid = body === null ? null : body.querySelector(":scope > .grid");
+  if (!(body instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
+    return;
+  }
+  const cols = Number(/repeat\((\d+)/.exec(grid.style.gridTemplateColumns)?.[1] ?? NO_COLS), cells = grid.querySelectorAll(".cell").length;
+  setCamera(clampCamera(cam, { w: body.clientWidth, h: body.clientHeight, cols, rows: cols > 0 ? cells / cols : 0 }));
+  applyCamera(app(), state.stageId);
+});
 document.addEventListener("visibilitychange", () => {
   const stage = state.screen === "stage";
   if (document.visibilityState !== "hidden") {
diff --git a/tools/maker/icons.ts b/tools/maker/icons.ts
index 88dd789..fa3f789 100644
--- a/tools/maker/icons.ts
+++ b/tools/maker/icons.ts
@@ -23,6 +23,9 @@ const PATHS = {
   close: `<path d="M6 6l12 12M18 6L6 18"/>`,
   chevron: `<path d="M9 6l6 6-6 6"/>`,
   check: `<path d="M5 12l5 5 9-10"/>`,
+  wall: `<path d="M3 5h18v14H3z"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>`,
+  move: `<path d="M12 3v18M3 12h18"/><path d="M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>`,
+  map: `<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>`,
   games: `<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>`,
 } as const;
 export type IconName = keyof typeof PATHS;
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 3ff7190..af3f20a 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -23,7 +23,8 @@ import { icon } from "./icons.ts";
 import { artPicture, cellPictures, chipPicture, objectPicture } from "./map-pictures.ts";
 import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
 import { seg } from "./widgets.ts";
-import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolBar, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
+import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
+import { dockBar, pillBar } from "./chrome.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
 import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, setFacing, type Placed } from "../../src/editor/stage/objects.ts";
 import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
@@ -41,8 +42,8 @@ const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null; walls: boolean; movePick: boolean };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null, walls: false, movePick: false });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
 export function dropUndo(): void {
@@ -209,7 +210,8 @@ function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
   if (row !== null) {
     const cid = row.recipe !== null ? `${RECIPE_CHIP_PREFIX}${row.recipe.ref}` : row.assetId ?? NO_NAME;
-    const fallback = row.recipe !== null ? row.recipe.ref : row.assetId ?? NO_NAME;
+    const meta = row.assetId === null ? undefined : assetsOf(got)[row.assetId], named = isObj(meta) && typeof meta["name"] === "string" ? meta["name"] : undefined;
+    const fallback = row.recipe !== null ? row.recipe.ref : named ?? row.assetId ?? NO_NAME;
     return placedSheet(art.find((chip) => chip.id === cid)?.label ?? fallback, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row));
   }
   return objectsSheet(sess.aim, others, art, sess.art, "");
@@ -412,7 +414,8 @@ export function stageScreen(stageId: string, host: Host): string {
   const undoBtn = !canUndo(sess.stack) && !redoOk ? "" : `<button type="button" class="undo-chip" data-act="s:undo"` + (canUndo(sess.stack) ? "" : " disabled") + `><span>` + icon("undo") + `Undo</span></button>`;
   const redoBtn = redoOk ? `<button type="button" class="redo-chip" data-act="s:redo"><span>Redo</span></button>` : "";
   const undo = hide || undoBtn + redoBtn === "" ? "" : `<div class="float">` + undoBtn + redoBtn + `</div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
+  const pills = pillBar({ readOnly: host.readOnly, canUndo: canUndo(sess.stack) });
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}`;
 }
 /** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
 function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
@@ -457,6 +460,8 @@ async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io):
   if (next === null) return kept(host);
   if (host.readOnly && (next === "paint" || next === "objects")) return kept(host);
   sess.tool = next === sess.tool || next === "rules" ? null : next;
+  sess.walls = false;
+  sess.movePick = false;
   sess.aim = null;
   sess.sheet = null;
   sess.note = null;
@@ -469,7 +474,7 @@ function moreRow(name: string, stageId: string, host: Host): StageOut {
   const got = bundle(host.files, stageId);
   const mapId = "error" in got || typeof got.stage["mapRef"] !== "string" ? "" : got.stage["mapRef"];
   if (name === "resize" && mapId === "") return { ...kept(host), banner: "Can't open this map" };
-  const rows: Record<string, readonly string[]> = { art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
+  const rows: Record<string, readonly string[]> = { rules: ["s:tool:rules"], art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
   const then = rows[name];
   return then === undefined ? kept(host) : { ...kept(host), then };
 }
@@ -486,6 +491,36 @@ function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): Sta
   sess.aim = null;
   return kept(host);
 }
+const WALL = "wall-block", MOVE_NOTE = "Tap a unit or object to move";
+function assetsOf(got: Got): Obj {
+  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
+  return isObj(project["assets"]) ? project["assets"] : {};
+}
+/** Dock Walls opens the Paint sheet with Wall block picked; dock Move waits for a tap on a unit or object, then uses the existing move. */
+async function dockPick(walls: boolean, stageId: string, host: Host, io: Io): Promise<StageOut> {
+  if (walls) {
+    const again = sess.walls && sess.tool === "paint";
+    const out = await pickTool(again ? "paint" : sess.tool === "paint" ? null : "paint", stageId, host, io);
+    if (again) {
+      return out;
+    }
+    sess.tool = "paint";
+    sess.walls = true;
+    const got = bundle(host.files, stageId), row = "error" in got ? undefined : sheetRows(got.slice, false).find((item) => item.id === WALL);
+    if (row !== undefined) {
+      sess.painting = row.id;
+      sess.label = row.label;
+    }
+    return out;
+  }
+  const was = sess.movePick;
+  sess.tool = null;
+  sess.walls = false;
+  sess.sheet = null;
+  sess.movePick = !was;
+  sess.note = was ? null : MOVE_NOTE;
+  return kept(host);
+}
 export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
   if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
   if (act === "s:test") return { ...host, leave: false, test: true };
@@ -498,6 +533,10 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     return kept(host);
   }
   if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
+  if (act === "s:dock:walls" || act === "s:dock:move") {
+    if (host.readOnly) return kept(host);
+    return dockPick(act === "s:dock:walls", stageId, host, io);
+  }
   if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
   if (host.readOnly) return kept(host);
   const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
@@ -539,6 +578,22 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     const [cs, rs] = act.slice(7).split(","), c = Number(cs), r = Number(rs);
     if (!Number.isInteger(c) || !Number.isInteger(r)) return kept(host);
     const cell = { c, r };
+    if (sess.movePick && sess.moving === null && sess.objMoving === null) {
+      sess.movePick = false;
+      const mark = placed.find((item) => same(item, cell)), hit = placedAt(placedRows(got.map, tileOf(got)), cell);
+      sess.sel = pickSel(got, placed, cell);
+      sess.sheet = null;
+      if (mark !== undefined) {
+        sess.moving = { list: mark.list, index: mark.index, name: mark.name };
+        return kept(host);
+      }
+      if (hit !== undefined && hit !== null) {
+        sess.objMoving = hit.index;
+        return kept(host);
+      }
+      sess.note = MOVE_NOTE;
+      return kept(host);
+    }
     if (sess.moving !== null) {
       const id = tileId(got.map, c, r), why = refuse(placed.some((item) => same(item, cell)) ? "occupied" : closedType(got.slice, id) ? "closed" : null, typeLabel(got.slice, id));
       if (why !== null) { sess.note = why; sess.sel = pickSel(got, placed, cell); return { ...kept(host), dirty: true }; }
diff --git a/tools/maker/starter.ts b/tools/maker/starter.ts
index 6852e3b..0d5e247 100644
--- a/tools/maker/starter.ts
+++ b/tools/maker/starter.ts
@@ -100,7 +100,8 @@ export function starterGround(files: DocText, map: Obj): { readonly files: DocTe
   if (!starterEmpty(files) || !isObj(ground) || layers.some((l) => isObj(l) && typeof l["tileset"] === "string")) return { files, map };
   const n = (typeof map["cols"] === "number" ? map["cols"] : 0) * (typeof map["rows"] === "number" ? map["rows"] : 0);
   const layer = { ...structuredClone(ground), tiles: Array.from({ length: n }, () => null) };
-  return { files: withAssets(files, [String(ground["tileset"])]), map: { ...map, layers: [...layers, layer] } };
+  const bare = layers.length === 1 && isObj(layers[0]);
+  return { files: withAssets(files, [String(ground["tileset"])]), map: { ...map, layers: bare ? [layer] : [...layers, layer] } };
 }
 /** Placing a starter object or recipe in an Empty project: copy its asset meta or recipe doc into the in-memory files. */
 export function starterPlace(files: DocText, art: string, recipeRef: string | null): DocText {
diff --git a/tools/maker/studio.ts b/tools/maker/studio.ts
index e16b4ec..35ee526 100644
--- a/tools/maker/studio.ts
+++ b/tools/maker/studio.ts
@@ -37,7 +37,7 @@ export const studioHeld = (): string | null => (held === null ? null : held.stag
 /** Shared full-screen 390x844 Studio Sheet shell: a calm r62 header with "← Back to Stage" over the sheet body. */
 export function studioShell(kind: string, backAct: string, title: string, body: string): string {
   const back = `<button type="button" class="btn ghost studio-back" data-act="${esc(backAct)}">← Back to Stage</button>`;
-  return `<section class="studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1></header><div class="studio-body">${body}</div></section>`;
+  return `<section class="sheet studio" data-studio="${esc(kind)}" role="dialog" aria-modal="true"><header class="topbar studio-head">${back}<h1>${esc(title)}</h1></header><div class="studio-body">${body}</div></section>`;
 }
 /** M1-1a r2: the last HTML string mount() wrote into #app, or null when something else wrote #app since. Compared with the new string, never with the browser's serialization of root.innerHTML (Chrome writes `<path/>` back as `<path></path>`). */
 let lastHtml: string | null = null;
diff --git a/tools/maker/tokens.css b/tools/maker/tokens.css
index b7e35c7..9d4b55d 100644
--- a/tools/maker/tokens.css
+++ b/tools/maker/tokens.css
@@ -28,6 +28,13 @@
   --frame-bg: #0e1118;
   --frame-shadow: 0 20px 60px rgba(0,0,0,.45);
   --header-h: 56px;
+  --toy-top: #f4f1e6;
+  --toy-bottom: #d9d3c2;
+  --toy-line: #2a2a33;
+  --toy-lip: #15151b;
+  --toy-face: #fffaf0;
+  --toy-on: #fff3c4;
+  --toy-gold: #d4a017;
   --radius: 16px;
   --stage-bg: #1a2233;
 }
@@ -51,6 +58,13 @@ html[data-theme="dark"] {
   --soon: #6b7385;
   --focus: #8aa4ff;
   --seg-line: #8a92a3;
+  --toy-top: #2a2d36;
+  --toy-bottom: #1d2028;
+  --toy-line: #0b0c10;
+  --toy-lip: #050507;
+  --toy-face: #343844;
+  --toy-on: #4a4122;
+  --toy-gold: #e0b23a;
   --shadow: 0 8px 24px rgba(0,0,0,.45);
 }
 @media (prefers-color-scheme: dark) {
@@ -74,6 +88,13 @@ html[data-theme="dark"] {
     --soon: #6b7385;
     --focus: #8aa4ff;
     --seg-line: #8a92a3;
+  --toy-top: #2a2d36;
+  --toy-bottom: #1d2028;
+  --toy-line: #0b0c10;
+  --toy-lip: #050507;
+  --toy-face: #343844;
+  --toy-on: #4a4122;
+  --toy-gold: #e0b23a;
     --shadow: 0 8px 24px rgba(0,0,0,.45);
   }
 }
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 6059e2e..97cdd77 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -69,7 +69,7 @@ function row(act: string, glyph: IconName, name: string, meta: string, danger: b
   return `<button type="button" class="list-row${danger ? " danger" : ""}" data-act="s:more:${act}">${icon(glyph)}<span class="grow">${name}</span>${tail}${icon("chevron")}</button>`;
 }
 export function moreSheet(host: MoreHost): string {
-  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
+  const rows = [row("rules", "rules", "Rules", "", false), row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
   if (!host.readOnly) {
     rows.push(row("fresh", "plus", "Start new", "", true), row("resize", "resize", "Resize", host.size, false), row("rename", "edit", "Rename", "", false));
   }
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index e3c97e8..151f4bc 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -1,5 +1,6 @@
 import { abilityAct, abilityOpen, abilityShut, abilityView, type AbilityPlay } from "./ability-panel.ts";
 import { icon, thumb } from "./icons.ts";
+import { studioShell } from "./studio.ts";
 import { addClick, addShut } from "./add-ability.ts";
 import { planSave } from "../../src/editor/project/save.ts";
 import { prefix, ulid } from "../../src/editor/project/home.ts";
@@ -113,7 +114,7 @@ export function unitPage(files: DocText, readOnly: boolean, banner: string | nul
   const roleSheet = sess.mode !== "role" ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>Start from a role</h2>${roles.map((role) => `<button type="button" class="btn ghost" data-act="u:apply:${esc(role.id)}">${esc(role.label)}</button>`).join("")}<button type="button" class="btn ghost" data-act="u:close">Close</button></div></div>`;
   const note = banner === null ? "" : `<p class="banner bad" role="alert">${esc(banner)}</p>`;
   const rename = readOnly ? "" : `<p class="sub">Name</p><button type="button" class="btn ghost" data-act="u:rename">${icon("edit")}${esc(name)}</button>`;
-  return `<header class="topbar"><button type="button" class="btn ghost studio-back" data-act="u:back">← Back to Stage</button><h1>${esc(name)}</h1></header><div class="body">${note}${rename}${roleBtn}${stats}${team}${abilities}</div>${sess.mode === "rename" ? sheet() : ""}${roleSheet}`;
+  return studioShell("unit", "u:back", name, `<div class="body">${note}${rename}${roleBtn}${stats}${team}${abilities}</div>`) + (sess.mode === "rename" ? sheet() : "") + roleSheet;
 }
 async function undo(io: UnitIo, host: Host): Promise<UnitHit> {
   const snap = sess.stack.pop(); if (snap === undefined) return { ...kept(host), toast: null };
## Verification

- `npm run green`: 1501 pass, 0 fail (FLOOR 1501); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh fdd8ee72`: 338 changed lines (+307 -31), under the 350 target and the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1501/0, and the folder keeps 0 entries.
- b2s smoke (`CHROME=/usr/bin/google-chrome`) on port 18943: 37 ok, 0 FAIL (`SMOKE PASS`); the b2s folder and its `SHA256SUMS` (`cb9e37b4`) are unchanged.
- Live headless Chrome, touch, built maker, at 390x844 and 360x800:
  - Dock: Paint, Walls, Objects, Units, Move, More; each slot about 59.7x56 at 390 and 54.7x56 at 360. Pills: Undo, Map, Play, More, each 44x44. Overflow 0 in both directions.
  - Painting (tap a tile, pick a Ground type, the "Painting Floor · Tap more tiles" chip with Done shows): Recentre box 12,120 98.7x44; Done box 299.5,706 64.5x48 at 390 and 269.5,662 64.5x48 at 360; no overlap with Done, the Undo chip or the pills; the Recentre centre hit-tests to `s:recentre`.
  - Studio Sheets: Stages & maps, the Units list and the Effects list each draw `data-studio` with "← Back to Stage" (160.8x44) and return to the stage with the dock; the Unit editor (Knight) draws studioShell full-screen with "← Back to Stage": exactly one `.sheet.studio` in the DOM (a `section` with `data-studio="unit"`, no nested sheet), sheet rect starting at 0,0, "← Back to Stage" at 32,32, and `scrollWidth` equal to `clientWidth` (390 at 390x844, 360 at 360x800). The Effect editor, Units list, Effects list and Stages & maps each draw one un-nested `.sheet.studio` with 0 horizontal overflow (the Effect editor opens over the Effects list, which stays mounted behind it).
  - New project, Empty, Continue, Create: the saved map is 14x18 with 1 layer of 252 tiles, and the stage draws 252 cells.
  - 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched.
