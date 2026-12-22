# Step M1-1j: shared searchable bottom drawer and Map Overview (Part 1, shell chrome slice j)

**Done means:** the stage pickers Paint (also opened by Walls) and Objects are the shared searchable bottom drawer: a search box, the pack chips All, Fantasy, Neon, Store, Mine and the same pick chips with the same actions as before; and the top-right Map pill opens the Map Overview, a panel over the stage with the stage size, a compact minimap of the painted tiles, walls, objects and units, tap-to-jump, Fit and recentre, Stages & maps and Close. Every action that worked before still works.

- **Shared searchable drawer (`tools/maker/drawer.ts`, new; `tool-bar.ts`, `stage.ts`, `home.ts`, `app.css`):** `drawerHtml()` draws one bottom drawer in place of the old Paint and Objects tool sheets. It keeps `class="tool-sheet drawer"`, `data-sheet="paint"` / `data-sheet="objects"`, the Close button (`s:tool:paint`, `s:tool:objects`), the headings Paint and Objects, the lines "Pick a ground, then tap tiles.", "Pick art, then tap a tile.", "Pick one, then tap a tile." / "Add a second stage to link to.", the "Painting X · Tap more tiles" status and every pick button exactly as it was (`class="pick"`, `s:paint:<id>`, `s:art:<id>`, `s:aim:<kind>`), so painting, placing, links, Undo and the pinned b2s smoke are unchanged. The placed-object sheet and the More sheet stay plain tool sheets.
  - **Search:** an `<input type="search" class="drawer-find" data-drawer-find="<key>">` (44 px tall). Typing filters the drawn items by label, case-insensitively, in place (`home.ts` `drawerFind`), so the box keeps focus. When nothing matches, "Nothing matches" shows. The search text is kept per drawer key while the drawer is closed.
  - **Pack chips:** `All · Fantasy · Neon · Store · Mine`, read from the static `DRAWER_CHIPS` registry in `registry.ts` through `drawerChips()`, so Part 2 and Part 3 add chips there without rewriting the drawer. Each chip is 44 px tall (`s:drawer:chip:<key>:<chip>`); the row scrolls sideways inside itself, with no page overflow. The chip row does not shrink (`flex-shrink: 0`), so in the Objects drawer, where the sheet reaches its 46vh cap, the row stays 46 px and every chip stays fully drawn and tappable over its whole 44 px; the item list gives up the height instead. Filtering uses the shared `drawerList()` from `registry.ts`. Until the Part 2 packs bring pack tags, the built-in grounds and the Empty project's starter art and recipes are tagged Fantasy, and the project's own object art and recipes are tagged Mine; link chips sit under the list and are not filtered.
  - **Scroll kept:** `home.ts` remembers each drawer's item-list scroll and chip-row scroll before every repaint and puts them back after it, per drawer key (`drawerScroll`, a map capped at 16 keys, oldest dropped first, Law 13). So the scroll survives chip taps, closing and reopening.
  - Read-only projects still cannot open Paint or Objects, as before.
- **Map Overview (`drawer.ts`, `chrome.ts`, `stage.ts`, `home.ts`, `app.css`):** the Map pill now sends `s:map` (it sent `s:recentre`). `s:map` opens or closes the overview `<div class="map-overview" role="dialog" data-sheet="map">`, a panel over the stage under the pills; it is not a Studio Sheet, so there is no `sheet studio`. It shows the stage name and size (`cols×rows`), a minimap with one cell per tile coloured by its ground or terrain tone, units marked and object cells marked, and the buttons Fit and recentre (`s:recentre`), Stages & maps (`m:switch`) and Close (`s:map:close`, 48x48). Tapping a minimap cell (`s:map:go:<c>,<r>`) centres the camera on that tile at the current zoom (clamped to the map) and closes the overview. Fit and recentre, Close, a second Map tap, opening a Game menu page and switching stage or project all close it. Read-only projects can open it. The Recentre pill on the stage and the Camera lens's Fit and recentre still fit and recentre, and now also close the overview.
- M1-1a to M1-1i and M1-2b, the persistent stage DOM (`grid-patch.ts`, `mountHtml`, `noteHtml`), `MakerCommand` Undo/Redo, the action gate and the save flushes are unchanged.

## Scope & layer rules

- **Maker only:** `tools/maker/` drawer, chrome, stage, tool bar, home and styles. No engine, reader, schema or version change. The maker only authors data; the engine runs the rules.
- **Registry:** the pack chips are read from `DRAWER_CHIPS`; no new shell layout data.
- **Tests:** `tests/tools/m1-1j-drawer.test.ts` (4 new); `tests/tools/m1-1h-chrome.test.ts` updated for the Map pill action `s:map`; `tests/tools/re1d-editor-recipes.test.ts` updated so its "no recipe-editing UI" check allows the drawer search box; `tests/FLOOR` 1505 to 1509.

## Out of scope / do not touch

- Fantasy and Neon packs, Store and Mine pack contents, drawer snap heights (Peek / Full) and the Units drawer: later slices. Contextual radial wheel: M1-1k. Horizon backdrop picker: M1-2d. `project.settings.effectTier`: M1-3e.
- Drawer search text, chip and scroll are kept in memory for the session only; they are not saved in the project.
- Do not touch `src/core/`, `src/sim/`, `tools/f3c-trial/`, `tools/f3c-b-trial/`, `handoff/steps/tests/step-f3c-b2s/` or its `SHA256SUMS`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, the guide, or `gh-pages`. The M1-1j builder never publishes `gh-pages`.
- F1 icon rule (no `⋯` or `▶` characters in `tools/maker/*.ts`), P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`), Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `4990204` |
| `tests/tools/m1-1h-chrome.test.ts` | M | `f0b061f` |
| `tests/tools/m1-1j-drawer.test.ts` | A | `40b8e6a` |
| `tests/tools/re1d-editor-recipes.test.ts` | M | `7d0e17f` |
| `tools/maker/app.css` | M | `4f337e6` |
| `tools/maker/chrome.ts` | M | `021a710` |
| `tools/maker/drawer.ts` | A | `3429881` |
| `tools/maker/home.ts` | M | `977edc3` |
| `tools/maker/stage.ts` | M | `04dcd95` |
| `tools/maker/tool-bar.ts` | M | `8cf3874` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1j-drawer.test.ts` (4):
  1. Paint, Walls and Objects open the shared drawer with the search box, the chips All, Fantasy, Neon, Store, Mine and the same pick actions; art comes before the link chips; the placed-object sheet stays a plain tool sheet; read-only opens no drawer.
  2. A pack chip and the search text filter the items case-insensitively; an empty result shows Nothing matches; each drawer keeps its search and chip while closed; an unknown chip changes nothing.
  3. Each drawer key keeps its item-list and chip-row scroll, and the kept-scroll map stays bounded; the `.drawer-chips` rule in `tools/maker/app.css` sets `flex-shrink: 0` (or `flex: none`), so the chip row cannot shrink below its chips.
  4. The Map pill sends `s:map` and opens the Map Overview with the stage size, one minimap cell per tile, unit and object marks, Fit and recentre, Stages & maps and Close; a minimap tap, Close or a second Map tap shuts it; the Recentre pill stays; read-only can open it; no `sheet studio`.

## Base

- Build on main `afeb2ca7b6a9940954230cd81c3e518b8931c8a7` (FLOOR 1505), the docs-only child of the M1-1i merge (PR #189) that adds the M1-1i QA branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1j kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1j.md` and cut `step/m1-1j-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `71d6b096`, tree `c91506e9` on `afeb2ca7`; full diff)

diff --git a/tests/FLOOR b/tests/FLOOR
index 4eb2302..4990204 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1505
+1509
diff --git a/tests/tools/m1-1h-chrome.test.ts b/tests/tools/m1-1h-chrome.test.ts
index 7d2a657..f0b061f 100644
--- a/tests/tools/m1-1h-chrome.test.ts
+++ b/tests/tools/m1-1h-chrome.test.ts
@@ -48,7 +48,7 @@ test("M1-1h dock and pills: the stage draws the six dock slots from the registry
   assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
   assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:dock:walls", "s:tool:objects", "m:units", "s:dock:move", "s:tool:more"]);
   const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
-  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:recentre", "Map"], ["s:test", "Play"], ["m:menu", "More"]]);
+  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:map", "Map"], ["s:test", "Play"], ["m:menu", "More"]]);
   assert.equal(html.includes('data-act="s:tool:rules"'), false);
   const ro = await open("m11hro", DEMO, STAGE, true);
   const roDock = stageScreen(STAGE, ro.host);
diff --git a/tests/tools/m1-1j-drawer.test.ts b/tests/tools/m1-1j-drawer.test.ts
new file mode 100644
index 0000000..40b8e6a
--- /dev/null
+++ b/tests/tools/m1-1j-drawer.test.ts
@@ -0,0 +1,119 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { drawerChip, drawerChips, drawerQuery, drawerScroll, drawerScrollOf, mapShut } from "../../tools/maker/drawer.ts";
+import { DRAWER_CHIPS } from "../../tools/maker/registry.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001";
+const NOW = "2026-12-22T00:00:00.000Z";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const DEMO: Record<string, string> = readDir(join(root, "data/templates/demo.tileproj"));
+async function open(id: string, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const parsed = parseProject(DEMO);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW };
+  for (const [path, body] of Object.entries(DEMO)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(STAGE, id);
+  mapShut();
+  for (const key of ["paint", "objects"]) {
+    drawerQuery(key, "");
+    drawerChip(`s:drawer:chip:${key}:All`);
+  }
+  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
+}
+const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => {
+  let out: StageOut = { ...host, leave: false, test: false };
+  for (const act of acts) out = await stageClick(act, STAGE, out, io);
+  return out;
+};
+const shown = (html: string): string[] => [...html.matchAll(/data-drawer-item="([^"]+)" data-tags="[^"]*"( hidden)?><button/g)].filter((m) => m[2] === undefined).map((m) => m[1] ?? "");
+const emptyShown = (html: string): boolean => /<p class="sub drawer-empty">Nothing matches<\/p>/.test(html);
+
+test("M1-1j drawer: Paint, Walls and Objects open the shared drawer with a search box, the registry chips All, Fantasy, Neon, Store, Mine and the same pick actions; the placed-object sheet stays a plain tool sheet", async () => {
+  const { host, io } = await open("m11jdrawer");
+  assert.deepEqual([...drawerChips()], [...DRAWER_CHIPS]);
+  const paint = stageScreen(STAGE, await run(["s:tool:paint"], host, io));
+  assert.ok(paint.includes('class="tool-sheet drawer" role="dialog" data-sheet="paint" data-drawer="paint"'));
+  assert.ok(paint.includes('<h2>Paint</h2>') && paint.includes('data-drawer-find="paint"') && paint.includes("<p class=\"sub\">Pick a ground, then tap tiles.</p>"));
+  assert.deepEqual([...paint.matchAll(/class="drawer-chip" data-act="s:drawer:chip:paint:(\w+)" aria-pressed="(\w+)"/g)].map((m) => [m[1], m[2]]), [["All", "true"], ["Fantasy", "false"], ["Neon", "false"], ["Store", "false"], ["Mine", "false"]]);
+  assert.deepEqual([...paint.matchAll(/data-act="s:paint:([\w-]+)"/g)].map((m) => m[1]), ["floor", "water", "wall-block"]);
+  const walls = stageScreen(STAGE, await run(["s:tool:paint", "s:dock:walls"], host, io));
+  assert.ok(walls.includes('data-drawer="paint"') && /data-act="s:paint:wall-block" aria-pressed="true"/.test(walls));
+  const objects = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
+  assert.ok(objects.includes('data-sheet="objects" data-drawer="objects"') && objects.includes('data-drawer-find="objects"'));
+  assert.ok(objects.indexOf("s:art:") < objects.indexOf("s:aim:stairs"), "art first, then the link chips");
+  assert.deepEqual([...objects.matchAll(/data-act="s:aim:(\w+)"/g)].map((m) => m[1]), ["stairs", "door", "gate"]);
+  const ro = await open("m11jro", true);
+  assert.equal(stageScreen(STAGE, await run(["s:tool:paint", "s:tool:objects"], ro.host, ro.io)).includes("data-drawer="), false);
+});
+
+test("M1-1j drawer filters: a pack chip and the search text filter the items case-insensitively, an empty result shows Nothing matches, and each drawer keeps its search and chip while closed", async () => {
+  const { host, io } = await open("m11jfilter");
+  let out = await run(["s:tool:objects"], host, io);
+  const all = shown(stageScreen(STAGE, out));
+  assert.ok(all.includes("Moss Crate") && all.length >= 2);
+  out = await run(["s:drawer:chip:objects:Mine"], out, io);
+  assert.deepEqual(shown(stageScreen(STAGE, out)), all);
+  out = await run(["s:drawer:chip:objects:Fantasy", "s:drawer:chip:objects:Neon", "s:drawer:chip:objects:Store"], out, io);
+  const store = stageScreen(STAGE, out);
+  assert.deepEqual([shown(store), emptyShown(store)], [[], true]);
+  out = await run(["s:drawer:chip:objects:All"], out, io);
+  drawerQuery("objects", "MOSS");
+  const moss = stageScreen(STAGE, out);
+  assert.deepEqual([shown(moss), moss.includes('value="MOSS"')], [["Moss Crate"], true]);
+  drawerQuery("objects", "zzz");
+  assert.equal(emptyShown(stageScreen(STAGE, out)), true);
+  out = await run(["s:tool:objects", "s:tool:paint"], out, io);
+  const paint = stageScreen(STAGE, out);
+  assert.deepEqual(shown(paint), ["Floor", "Water", "Wall block"]);
+  out = await run(["s:tool:paint", "s:tool:objects"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes('value="zzz"'), true);
+  out = await run(["s:drawer:chip:paint:Nope", "s:drawer:chip:paint:Fantasy"], out, io);
+  drawerQuery("objects", "");
+});
+
+test("M1-1j drawer scroll: each drawer key keeps its item-list and chip-row scroll, and the map of kept scrolls stays bounded", () => {
+  drawerScroll("paint", 40, 60);
+  assert.deepEqual(drawerScrollOf("paint"), { top: 40, left: 60 });
+  assert.deepEqual(drawerScrollOf("objects"), { top: 0, left: 0 });
+  for (let i = 0; i < 20; i += 1) drawerScroll(`k${i}`, i, 0);
+  assert.deepEqual(drawerScrollOf("paint"), { top: 0, left: 0 });
+  assert.deepEqual(drawerScrollOf("k19"), { top: 19, left: 0 });
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  const chips = /\.drawer-chips \{([^}]*)\}/.exec(css)?.[1] ?? "";
+  assert.match(chips, /flex-shrink:\s*0|flex:\s*none/, ".drawer-chips must not shrink, so the Objects chip row stays as tall as its 44 px chips");
+});
+
+test("M1-1j Map Overview: the Map pill opens the overview with the stage size, a minimap cell per tile, Fit and recentre, Stages & maps and Close; a minimap tap, Close or Fit and recentre shut it; the Recentre pill stays", async () => {
+  const { host, io } = await open("m11jmap");
+  const base = stageScreen(STAGE, host);
+  assert.ok(base.includes('class="pill-btn" data-act="s:map" aria-label="Map"') && base.includes('class="recentre-pill" data-act="s:recentre"'));
+  assert.equal(base.includes("map-overview"), false);
+  let out = await run(["s:map"], host, io);
+  const map = stageScreen(STAGE, out), cols = 6, rows = 9;
+  assert.ok(map.includes('class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"') && map.includes(`Demo stage · ${cols}×${rows}`));
+  assert.equal([...map.matchAll(/data-act="s:map:go:(\d+,\d+)"/g)].length, cols * rows);
+  assert.ok(map.includes('data-act="s:recentre">Fit and recentre<') && map.includes('data-act="m:switch">Stages &amp; maps<') && map.includes('data-act="s:map:close"'));
+  assert.ok(/mini-cell t-\w+ unit"/.test(map) && /mini-cell t-\w+ obj"/.test(map));
+  assert.equal(map.includes("sheet studio"), false);
+  assert.equal(stageScreen(STAGE, await run(["s:map:go:4,6"], out, io)).includes("map-overview"), false);
+  out = await run(["s:map"], out, io);
+  assert.equal(stageScreen(STAGE, await run(["s:map:close"], out, io)).includes("map-overview"), false);
+  out = await run(["s:map", "s:map"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes("map-overview"), false);
+  const ro = await open("m11jmapro", true);
+  assert.equal(stageScreen(STAGE, await run(["s:map"], ro.host, ro.io)).includes("map-overview"), true);
+  mapShut();
+});
diff --git a/tests/tools/re1d-editor-recipes.test.ts b/tests/tools/re1d-editor-recipes.test.ts
index f383a3f..7d0e17f 100644
--- a/tests/tools/re1d-editor-recipes.test.ts
+++ b/tests/tools/re1d-editor-recipes.test.ts
@@ -48,7 +48,7 @@ test("RE1d picker lists recipe chips with PNG swatch and zero recipe-editing UI"
   const html = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
   assert.equal(html.includes('data-act="s:art:recipe:moss-crate@1"') && html.includes("Moss Crate"), true);
   assert.equal(/data-act="s:art:recipe:moss-crate@1"[^>]*><i class="sw"[^>]*data:image\/png;base64,/.test(html), true);
-  assert.equal(/<input|<textarea|<select/.test(html), false);
+  assert.equal(/<input(?![^>]*data-drawer-find)|<textarea|<select/.test(html), false);
 });
 test("RE1d place draws recipe PNG via resolveRecipeTile (tile 32 vs 48) and writes recipe without assetId", async () => {
   const a = await open("re1d_32", 32);
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 75b8c33..4f337e6 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -155,3 +155,20 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .lit-layer.lit-morning { background: var(--accent-soft); opacity: 0.28; }
 .lit-layer.lit-evening { background: var(--warn-soft); opacity: 0.45; }
 .lit-layer.lit-night { background: var(--stage-bg); opacity: 0.5; }
+/* M1-1j shared searchable drawer: search box, pack chips in one horizontal row, scrolling items; 44 px targets, no page overflow. */
+.drawer-find { width: 100%; box-sizing: border-box; min-height: 44px; border: 2px solid var(--line); border-radius: 12px; padding: 0 12px; background: var(--surface); color: var(--ink); font: inherit; }
+.drawer-chips { display: flex; flex-shrink: 0; gap: 8px; overflow-x: auto; max-width: 100%; padding-bottom: 2px; }
+.drawer-chip { flex: none; min-width: 44px; min-height: 44px; padding: 0 14px; border-radius: 999px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); font-weight: 700; }
+.drawer-chip[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); }
+.drawer-list { max-height: 26vh; overflow-y: auto; align-content: flex-start; }
+.drawer-item { display: contents; }
+.drawer-item[hidden], .drawer-empty[hidden] { display: none; }
+.drawer-empty { width: 100%; }
+/* M1-1j Map Overview: a panel over the stage, under the top-right pills. */
+.map-overview { position: absolute; z-index: 4; left: 12px; right: 12px; top: calc(var(--header-h) + 60px); max-height: calc(100dvh - var(--header-h) - 150px); overflow: auto; box-sizing: border-box; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--sheet-shadow); display: flex; flex-direction: column; gap: 8px; }
+.mini-map { display: grid; gap: 1px; justify-content: center; align-self: center; max-width: 100%; overflow: auto; background: var(--line); border: 1px solid var(--line); }
+.mini-cell { min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; }
+.mini-cell.obj { box-shadow: inset 0 0 0 2px var(--accent); }
+.mini-cell.unit { box-shadow: inset 0 0 0 2px var(--danger); }
+.map-acts { display: flex; flex-wrap: wrap; gap: 8px; }
+.map-acts .btn { min-height: 44px; flex: 1 1 auto; }
diff --git a/tools/maker/chrome.ts b/tools/maker/chrome.ts
index d07c599..021a710 100644
--- a/tools/maker/chrome.ts
+++ b/tools/maker/chrome.ts
@@ -5,7 +5,7 @@ export type DockHost = { readonly open: string | null; readonly readOnly: boolea
 export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean };
 const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:walls": "wall", "dock:objects": "objects", "dock:units": "units", "dock:move": "move", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
 const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:walls": "s:dock:walls", "dock:objects": "s:tool:objects", "dock:units": "m:units", "dock:move": "s:dock:move", "dock:more": "s:tool:more" };
-const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:recentre", "pill:play": "s:test", "pill:more": "m:menu" };
+const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
 const NO_TOOL = "";
 const MORE_DOCK = "s:tool:more", MORE_PILL = "m:menu";
 const glyph = (id: string): string => {
@@ -24,7 +24,7 @@ export function dockBar(host: DockHost): string {
   });
   return '<nav class="toolbar dock6" aria-label="Tools">' + items.join("") + "</nav>";
 }
-/** Top-right pills: Undo, Map (fits and recentres the map), Play (Test) and More (the Game menu). */
+/** Top-right pills: Undo, Map (opens the Map Overview), Play (Test) and More (the Game menu). */
 export function pillBar(host: PillHost): string {
   const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
   const items = pillLayout(ctx).shown.map((item) => {
diff --git a/tools/maker/drawer.ts b/tools/maker/drawer.ts
new file mode 100644
index 0000000..3429881
--- /dev/null
+++ b/tools/maker/drawer.ts
@@ -0,0 +1,71 @@
+import { icon } from "./icons.ts";
+import { DRAWER_CHIPS, drawerList } from "./registry.ts";
+/** M1-1j: the shared searchable bottom drawer. Paint (and Walls) and Objects draw their pickers through it: a search box, the pack chips and one scrolling item list. Pure strings and small per-drawer state; no DOM. */
+const amp = String.fromCharCode(38);
+const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
+const esc = (t: string): string => [...t].map((ch) => ENT[ch] ?? ch).join("");
+export type DrawerEntry = { readonly id: string; readonly label: string; readonly tags: readonly string[]; readonly html: string };
+/** The pack chips, in registry order. Part 2 and Part 3 add chips to DRAWER_CHIPS in registry.ts, and the drawer shows them. */
+export const drawerChips = (): readonly string[] => DRAWER_CHIPS;
+const CHIP_ALL = "All", NO_STATE = { query: "", chip: CHIP_ALL }, SCROLL_KEYS_MAX = 16, NO_SCROLL = { top: 0, left: 0 };
+type DrawerState = { query: string; chip: string };
+const states = new Map<string, DrawerState>(), scrolls = new Map<string, { top: number; left: number }>();
+const stateOf = (key: string): DrawerState => states.get(key) ?? NO_STATE;
+/** The search text and the picked chip of one drawer, kept while it is closed. */
+export const drawerState = (key: string): DrawerState => ({ ...stateOf(key) });
+export function drawerQuery(key: string, query: string): void {
+  states.set(key, { ...stateOf(key), query });
+}
+/** Picks a pack chip of one drawer (s:drawer:chip:<key>:<chip>). Returns true when the action was a chip of a known drawer. */
+export function drawerChip(act: string): boolean {
+  const [key, chip] = act.startsWith("s:drawer:chip:") ? act.slice(14).split(":") : [];
+  if (key === undefined || chip === undefined || !DRAWER_CHIPS.includes(chip)) {
+    return false;
+  }
+  states.set(key, { ...stateOf(key), chip });
+  return true;
+}
+/** Scroll kept per drawer key: the item list (top) and the chip row (left). Bounded: the oldest key goes when the map is full. */
+export function drawerScroll(key: string, top: number, left: number): void {
+  scrolls.delete(key);
+  if (scrolls.size >= SCROLL_KEYS_MAX) {
+    const oldest = scrolls.keys().next().value;
+    if (oldest !== undefined) {
+      scrolls.delete(oldest);
+    }
+  }
+  scrolls.set(key, { top, left });
+}
+export const drawerScrollOf = (key: string): { readonly top: number; readonly left: number } => scrolls.get(key) ?? NO_SCROLL;
+const pressed = (on: boolean): string => `aria-pressed="${on ? "true" : "false"}"`;
+/** True when the entry passes the drawer's search text and chip (the shared registry filter). */
+export const drawerShows = (entry: DrawerEntry, query: string, chip: string): boolean => drawerList([{ id: entry.id, items: [entry] }], query, chip).length > 0;
+export const DRAWER_EMPTY = "Nothing matches";
+/** One drawer: head with Close, search box, chip row, scrolling items, then any extra lines (status, link chips). */
+export function drawerHtml(key: string, title: string, closeAct: string, lead: string, entries: readonly DrawerEntry[], tail: string): string {
+  const now = stateOf(key), close = `<button type="button" class="btn icon" data-act="${esc(closeAct)}" aria-label="Close">${icon("close")}</button>`;
+  const chips = drawerChips().map((chip) => `<button type="button" class="drawer-chip" data-act="s:drawer:chip:${esc(key)}:${esc(chip)}" ${pressed(chip === now.chip)}>${esc(chip)}</button>`).join("");
+  const items = entries.map((entry) => `<span class="drawer-item" data-drawer-item="${esc(entry.label)}" data-tags="${esc(entry.tags.join("|"))}"${drawerShows(entry, now.query, now.chip) ? "" : " hidden"}>${entry.html}</span>`).join("");
+  const none = entries.some((entry) => drawerShows(entry, now.query, now.chip)) ? " hidden" : "";
+  return `<div class="tool-sheet drawer" role="dialog" data-sheet="${esc(key)}" data-drawer="${esc(key)}"><div class="sheet-head"><h2>${esc(title)}</h2>${close}</div><input type="search" class="drawer-find" data-drawer-find="${esc(key)}" value="${esc(now.query)}" placeholder="Search ${esc(title)}" aria-label="Search ${esc(title)}" autocomplete="off">${lead}<div class="drawer-chips" data-drawer-chips="${esc(key)}" role="group" aria-label="Packs">${chips}</div><div class="drawer-list chips" data-drawer-list="${esc(key)}">${items}<p class="sub drawer-empty"${none}>${DRAWER_EMPTY}</p></div>${tail}</div>`;
+}
+export type MiniCell = { readonly tone: string; readonly unit: boolean; readonly object: boolean };
+let overview = false;
+export const mapOpen = (): boolean => overview;
+export function mapShut(): void {
+  overview = false;
+}
+/** The Map pill (s:map) opens or closes the Map Overview. */
+export function mapToggle(): void {
+  overview = !overview;
+}
+const MINI_W = 300, MINI_H = 380, MINI_MIN = 4;
+/** M1-1j Map Overview: a panel over the stage with the stage size, a compact minimap (tap a cell to jump the camera there), Fit and recentre and Stages & maps. */
+export function mapOverview(name: string, cols: number, rows: number, cells: readonly MiniCell[]): string {
+  const px = Math.max(MINI_MIN, Math.floor(Math.min(MINI_W / Math.max(1, cols), MINI_H / Math.max(1, rows))));
+  const mini = cells.map((cell, i) => {
+    const c = i % Math.max(1, cols), r = Math.floor(i / Math.max(1, cols)), mark = cell.unit ? " unit" : cell.object ? " obj" : "";
+    return `<button type="button" class="mini-cell t-${esc(cell.tone)}${mark}" data-act="s:map:go:${c},${r}" aria-label="Go to tile ${c},${r}"></button>`;
+  }).join("");
+  return `<div class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"><div class="sheet-head"><h2>Map Overview</h2><button type="button" class="btn icon" data-act="s:map:close" aria-label="Close">${icon("close")}</button></div><p class="sub">${esc(name)} · ${cols}×${rows}</p><div class="mini-map" style="grid-template-columns:repeat(${cols},${px}px);grid-auto-rows:${px}px">${mini}</div><div class="map-acts"><button type="button" class="btn ghost" data-act="s:recentre">Fit and recentre</button><button type="button" class="btn ghost" data-act="m:switch">Stages &amp; maps</button></div></div>`;
+}
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 2181048..977edc3 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -1,6 +1,7 @@
 const NO_ACT = "";
-const NO_COLS = 0, NO_KEY = "", ZOOM_STEP = 1.25;
-import { cameraCss, cameraFor, clampCamera, dropCamera, heldCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
+const NO_COLS = 0, NO_KEY = "", NO_CHIP = "All", ZOOM_STEP = 1.25;
+import { cameraCss, cameraFor, clampCamera, CELL, dropCamera, heldCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
+import { drawerQuery, drawerScroll, drawerScrollOf, drawerShows, mapShut } from "./drawer.ts";
 import { aimKind } from "../../src/editor/unit/panel.ts";
 import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
 import { asWrites, planSave } from "../../src/editor/project/save.ts";
@@ -62,7 +63,28 @@ const makeNodes = (html: string): readonly PatchNode[] => {
   t.innerHTML = html;
   return Array.from(t.content.childNodes);
 };
+/** M1-1j: keep each drawer's item-list and chip-row scroll across repaints and open/close. */
+function keepDrawers(root: HTMLElement): void {
+  for (const list of root.querySelectorAll("[data-drawer-list]")) {
+    const chips = list.parentElement?.querySelector("[data-drawer-chips]");
+    if (list instanceof HTMLElement) {
+      drawerScroll(list.getAttribute("data-drawer-list") ?? NO_KEY, list.scrollTop, chips instanceof HTMLElement ? chips.scrollLeft : 0);
+    }
+  }
+}
+function putDrawers(root: HTMLElement): void {
+  for (const list of root.querySelectorAll("[data-drawer-list]")) {
+    const got = drawerScrollOf(list.getAttribute("data-drawer-list") ?? NO_KEY), chips = list.parentElement?.querySelector("[data-drawer-chips]");
+    if (list instanceof HTMLElement) {
+      list.scrollTop = got.top;
+    }
+    if (chips instanceof HTMLElement) {
+      chips.scrollLeft = got.left;
+    }
+  }
+}
 function mount(root: HTMLElement, key: string, html: string, stage: string | null = null): void {
+  keepDrawers(root);
   const body = root.querySelector(":scope > .body"), same = painted === key, top = same && body instanceof HTMLElement ? body.scrollTop : 0, left = same && body instanceof HTMLElement ? body.scrollLeft : 0;
   painted = key;
   if (stage !== null && patchStage(root, stage, html, makeNodes)) {
@@ -79,6 +101,7 @@ function mount(root: HTMLElement, key: string, html: string, stage: string | nul
     next.scrollTop = top;
     next.scrollLeft = left;
   }
+  putDrawers(root);
 }
 /** M1-1b: put the live camera on the mounted stage grid; no DOM rebuild. */
 function applyCamera(root: HTMLElement, stageId: string): void {
@@ -181,6 +204,7 @@ async function menuAct(which: string): Promise<void> {
   if (state.stageId !== null && (which === "switch" || which === "units" || which === "effects" || which === "settings")) {
     studioOpen(state.stageId, stageSess());
   }
+  mapShut();
   menuSet(which);
   paint();
 }
@@ -575,13 +599,46 @@ function aimTap(act: string, ev: MouseEvent): string {
   const hit = stageTapCell(state.files, state.stageId, ev.clientX, ev.clientY, { left: box.left, top: box.top, width: box.width, height: box.height, cols, rows: cols > 0 ? cells / cols : 0 }, sprites);
   return hit === null ? act : "s:cell:" + String(hit.c) + "," + String(hit.r);
 }
+/** M1-1j: the drawer search filters the drawn items in place, so the search box keeps focus while typing. */
+function drawerFind(node: HTMLInputElement): void {
+  const key = node.getAttribute("data-drawer-find") ?? NO_KEY, box = node.closest("[data-drawer]"), chip = box?.querySelector(".drawer-chip[aria-pressed='true']")?.textContent ?? NO_CHIP;
+  drawerQuery(key, node.value);
+  if (box === null) {
+    return;
+  }
+  let shown = 0;
+  for (const item of box.querySelectorAll("[data-drawer-item]")) {
+    const tags = (item.getAttribute("data-tags") ?? NO_KEY).split("|"), on = drawerShows({ id: key, label: item.getAttribute("data-drawer-item") ?? NO_KEY, tags, html: "" }, node.value, chip);
+    if (item instanceof HTMLElement) {
+      item.hidden = !on;
+    }
+    shown += on ? 1 : 0;
+  }
+  const empty = box.querySelector(".drawer-empty");
+  if (empty instanceof HTMLElement) {
+    empty.hidden = shown > 0;
+  }
+}
+document.addEventListener("input", (ev) => {
+  if (ev.target instanceof HTMLInputElement && ev.target.hasAttribute("data-drawer-find")) {
+    drawerFind(ev.target);
+  }
+});
 document.addEventListener("click", (ev) => {
   const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
   if (act === "s:recentre") {
     dropCamera();
+    mapShut();
     paint();
     return;
   }
+  if (act !== null && act.startsWith("s:map:go:")) {
+    const got = stageView(), [cs, rs] = act.slice(9).split(","), c = Number(cs), r = Number(rs);
+    if (got !== null && Number.isInteger(c) && Number.isInteger(r)) {
+      const cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
+      setCamera(clampCamera({ x: got.view.w / 2 - (c + 0.5) * CELL * cam.s, y: got.view.h / 2 - (r + 0.5) * CELL * cam.s, s: cam.s }, got.view));
+    }
+  }
   if (act === "s:cam:in" || act === "s:cam:out") {
     const got = stageView();
     if (got !== null) {
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 25bfd93..04dcd95 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -25,6 +25,7 @@ import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
 import { seg } from "./widgets.ts";
 import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
 import { dockBar, pillBar } from "./chrome.ts";
+import { drawerChip, mapOpen, mapOverview, mapShut, mapToggle, type MiniCell } from "./drawer.ts";
 import { litPick, railHtml, railTap, withProjectLit, withStageLit } from "./rail.ts";
 import { lightingOf } from "../../src/project/load/index.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
@@ -47,7 +48,12 @@ const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? am
 type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; redo: Edit[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Selection | Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null; art: string | null; ghost: Cell | null; obj: number | null; objMoving: number | null; walls: boolean; movePick: boolean };
 const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], redo: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null, art: null, ghost: null, obj: null, objMoving: null, walls: false, movePick: false });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
-export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
+export function bindStage(id: string, project: string): void {
+  if (sess.id !== id || sess.project !== project) {
+    sess = blank(id, project);
+    mapShut();
+  }
+}
 export function dropUndo(): void {
   sess.stack = [];
   sess.redo = [];
@@ -181,10 +187,10 @@ function objectArt(got: Got): Chip[] {
       worn.add(doc["sprite"]);
     }
   }
-  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && (meta["clips"] === undefined || objectDirectional(meta["clips"])) && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
-  const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
-  const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: o.label, tone: "other", pic: artPicture(got.parsed, got.map, o.id) }));
-  const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
+  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && (meta["clips"] === undefined || objectDirectional(meta["clips"])) && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "mine", pic: artPicture(got.parsed, got.map, id) }] : []));
+  const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "mine", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
+  const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: o.label, tone: "fantasy", pic: artPicture(got.parsed, got.map, o.id) }));
+  const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "fantasy", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
   return [...assets, ...extra, ...recipes, ...more];
 }
 /** A blocking object may not stand on a closed tile, a unit or a link (the maker's own check; the grid rule is objectFits). */
@@ -422,7 +428,15 @@ export function stageScreen(stageId: string, host: Host): string {
     return `<button type="button" class="pick" data-act="s:rail:paint:${esc(row.id)}"${host.readOnly ? " disabled" : ""}>${pic === "" ? `<span class="sw t-${tone(row.id)}"></span>` : pic}${esc(row.label)}</button>`;
   }).join("");
   const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint", swatches });
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}`;
+  const mapCols = typeof got.map["cols"] === "number" ? got.map["cols"] : 0, mapRows = typeof got.map["rows"] === "number" ? got.map["rows"] : 0, objs = mapOpen() ? placedRows(got.map, tileOf(got)) : [];
+  const mini: MiniCell[] = [];
+  for (let r = 0; mapOpen() && r < mapRows; r += 1) {
+    for (let c = 0; c < mapCols; c += 1) {
+      mini.push({ tone: tone(tileId(got.map, c, r)), unit: placed.some((m) => m.c === c && m.r === r), object: objs.some((row) => row.cells.some((at) => at.c === c && at.r === r)) });
+    }
+  }
+  const overMap = mapOpen() ? mapOverview(name, mapCols, mapRows, mini) : "";
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${overMap}${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}`;
 }
 /** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
 function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
@@ -533,6 +547,15 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act === "s:test") return { ...host, leave: false, test: true };
   if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
   if (act === "s:recentre") return kept(host);
+  if (act === "s:map") {
+    mapToggle();
+    return kept(host);
+  }
+  if (act === "s:map:close" || act.startsWith("s:map:go:")) {
+    mapShut();
+    return kept(host);
+  }
+  if (drawerChip(act)) return kept(host);
   if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
   if (act === "s:simple") {
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 97cdd77..8cf3874 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -1,5 +1,6 @@
 import { icon, type IconName } from "./icons.ts";
 import { LINK_LABEL } from "./stage-sheets.ts";
+import { drawerHtml, type DrawerEntry } from "./drawer.ts";
 const amp = String.fromCharCode(38);
 const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
 const esc = (t: string): string => [...t].map((ch) => {
@@ -37,19 +38,21 @@ function toolSheet(tool: Tool, title: string, inner: string): string {
   const close = `<button type="button" class="btn icon" data-act="s:tool:${tool}" aria-label="Close">${icon("close")}</button>`;
   return `<div class="tool-sheet" role="dialog" data-sheet="${tool}"><div class="sheet-head"><h2>${title}</h2>${close}</div>${inner}</div>`;
 }
+const FANTASY: readonly string[] = ["Fantasy"], MINE: readonly string[] = ["Mine"], NO_PACK: readonly string[] = [];
+/** M1-1j: the Paint drawer (dock Paint and Walls). Built-in grounds are tagged Fantasy until the Part 2 pack tags arrive. */
 export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
-  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>`);
+  const items: DrawerEntry[] = chips.map((chip) => ({ id: chip.id, label: chip.label, tags: FANTASY, html: `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>` }));
   const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
-  return toolSheet("paint", "Paint", `<p class="sub">Pick a ground, then tap tiles.</p><div class="chips">${items.join("")}</div>${line}`);
+  return drawerHtml("paint", "Paint", "s:tool:paint", `<p class="sub">Pick a ground, then tap tiles.</p>`, items, line);
 }
-/** The Objects tool (F4b2): object art chips over F4a's link chips. */
+/** The Objects drawer (F4b2, M1-1j): object art as drawer items (recipes and art the creator made are tagged Mine, starter art Fantasy) over F4a's link chips. */
 export function objectsSheet(aim: LinkKind | null, others: boolean, art: readonly Chip[], picked: string | null, status: string): string {
   const off = others ? "" : " disabled";
   const items = KINDS.map((id) => `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>`);
   const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
-  const pics = art.map((chip) => `<button type="button" class="pick" data-act="s:art:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic}${esc(chip.label)}</button>`);
-  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p><div class="chips">${pics.join("")}</div>${status}`;
-  return toolSheet("objects", "Objects", `${top}<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
+  const pics: DrawerEntry[] = art.map((chip) => ({ id: chip.id, label: chip.label, tags: chip.tone === "fantasy" ? FANTASY : chip.tone === "mine" ? MINE : NO_PACK, html: `<button type="button" class="pick" data-act="s:art:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic}${esc(chip.label)}</button>` }));
+  const top = art.length === 0 ? "" : `<p class="sub">Pick art, then tap a tile.</p>`;
+  return drawerHtml("objects", "Objects", "s:tool:objects", top, pics, `${status}<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
 }
 /** The bar's ghost line (UX Option A, 17 Dec): "Place here" (a .btn, 48 px tall) when the spot fits, else "Can't stand here"; Cancel clears the ghost. */
 export function ghostLine(fits: boolean, place: boolean): string {

## Verification

- `npm run green`: 1509 pass, 0 fail (FLOOR 1509); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh afeb2ca7`: 328 changed lines (+309 -19), under the 350 target and the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1509/0, and the folder keeps 0 entries.
- b2s smoke (`CHROME=/usr/bin/google-chrome`) on port 18948: 37 ok, 0 FAIL (`SMOKE PASS`); the b2s folder and its `SHA256SUMS` (`cb9e37b4`) are unchanged.
- Live headless Chrome, touch, built maker, at 390x844 and 360x800, Demo and Empty projects:
  - Paint drawer: 0,410.8 390x357.2 (390) and 0,366.8 360x357.2 (360); search box 358x44 and 328x44. Chips All 52.6x44, Fantasy 94.5x44, Neon 75x44, Store 74.2x44, Mine 71.8x44, in one sideways-scrolling row (Mine partly past the edge, reachable by scrolling). Items Floor, Water, Wall block. Overflow 0 (`scrollWidth` equals `clientWidth`, 390 and 360).
  - Search: "WALL" in Paint leaves Wall block; "moss" in Objects leaves Moss Crate and the box keeps focus; "mosszz" shows Nothing matches; closing and reopening keeps the search text.
  - Chips: Demo Objects shows its 4 items (3 art, Moss Crate) under All and Mine, none under Fantasy, Neon or Store; Empty Objects shows its 4 starter items under All and Fantasy, none under Neon, Store or Mine; an empty chip shows Nothing matches.
  - Scroll kept: the chip row scrolled to 42 (390) or 60 (360) is still there after close and reopen; the item list scrolled to 40 is still there after a chip tap re-renders the drawer.
  - Picking Wall block marks it pressed and shows "Painting Wall block · Tap more tiles"; Walls opens the Paint drawer with Wall block pressed. Painting from the tile sheet shows Done at 299.5,706 64.5x48 (390) and 269.5,662 (360), clear of Recentre at 12,120 98.7x44; Done closes it.
  - Map Overview: the Map pill opens it at 12,116 366x573.2 (Demo, 390) and 12,116 336x594 (360), with 54 minimap cells (Demo 6x9) or 252 (Empty 14x18); 0 `.sheet.studio`, none nested; Close 48x48; Fit and recentre and Stages & maps 44 px tall (side by side at 390, stacked full width at 360); overflow 0.
  - After zooming in, a minimap tap moves the camera (Empty 390: scale 1.13351, translate -185.9,-143.2 to -104.2,-61.6 for tile 12,16) and closes the overview; Fit and recentre closes it and restores the fitted view (Empty 390: 0,95.8 scale 0.5804); Stages & maps opens one Stages & maps Studio Sheet with the overview closed, and Back to Stage returns to the stage; Close and a second Map tap close it. The Recentre pill and the Camera lens's Fit and recentre still work.
  - Chip row height (v2 fix): Objects `.drawer-chips` is 46 px tall with chips 44 px (chips 529..573, row 529..575 at 390; chips 505.2..549.2, row 505.2..551.2 at 360), in Demo and Empty; Paint and Walls drawers 46 px too. A hit test 2 px above the bottom edge of every visible chip lands on that chip: All, Fantasy, Neon, Store at the start of the row, and Mine after scrolling the row to its end (Demo and Empty, 390 and 360). The search box stays 44 px, page overflow 0, 0 console or page errors.
  - Test: Demo opens Test; Empty says "Place a unit on this stage to test it.", as on the base.
  - 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` sha256 `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`.
