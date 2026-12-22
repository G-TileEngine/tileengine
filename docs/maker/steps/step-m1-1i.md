# Step M1-1i: collapsible right-edge side rail, Lighting lens, Project Settings and Theme (Part 1, shell chrome slice i)

**Done means:** the Maker stage has a collapsible right-edge side rail with the four lenses Colours / Materials, Lighting / Night, Camera and Stage Rules, tucked away while painting; the Lighting lens edits `stage.lighting` (Inherit deletes it, never `null`) and `project.settings.lighting` and the stage shows the resolved lighting at once; and the Game menu has Project Settings, a full-screen Studio Sheet with the Theme choice Device, Light, Dark and the Project / House Settings home. Every action that worked before still works.

- **Side rail (`tools/maker/rail.ts`, new; `stage.ts`, `app.css`):** a 44x44 edge tab on the right edge, level with Recentre (`top: calc(var(--header-h) + 64px)`), opens and closes the rail (`s:rail:toggle`). Open, it shows four 44x44 lens buttons from `slotItems("rail", ...)` in `registry.ts`, with the `lighting` capability granted: Colours / Materials, Lighting / Night, Camera, Stage Rules. The rail is drawn only on the stage screen, below the top-right pills, and does not overlap the pills, Recentre, the Undo / Redo chips or the painting Done chip. While the Paint tool is open or a painting chip is up, the rail (tab, buttons and lens panel) is not drawn, and it comes back as it was when painting ends. Leaving the game shuts the rail. Read-only projects can open the rail and look at every lens; their edit buttons are disabled.
  - **Colours / Materials** (`s:rail:lens:colours`): lists the Paint sheet's ground chips (picture or tone swatch, label). Tapping one (`s:rail:paint:<id>`) opens Paint with that ground picked, so no new colour system is added.
  - **Camera** (`s:rail:lens:camera`): Fit and recentre (`s:recentre`), Zoom in and Zoom out (`s:cam:in`, `s:cam:out`, x1.25 around the view centre through the existing `zoomAt` and camera clamp in `home.ts`).
  - **Stage Rules** (`s:rail:rules`): hands on to `r:open`, the existing `rules-panel.ts` sheet. More, then Rules still opens it too.
- **Lighting / Night (`rail:lighting`):** "This stage" offers Inherit plus Day, Morning, Evening, Night; "Project default" offers Day, Morning, Evening, Night; the lens shows the resolved lighting (stage, then project, then day). Inherit deletes `stage.lighting` and never writes `null` (project-format r47 §6.5, CN-033 §2). A stage pick is one stage edit through `commitStage`, so it is saved at once and goes on the `MakerCommand` Undo / Redo stack. A project pick saves `project.json` through `saveDocs`; it is not on the stage Undo stack, because Undo snapshots hold the map and stage only. The Maker stage shows the resolved lighting live as a tint layer `<div class="lit-layer lit-<lighting>">` over the stage body (a sibling of `.body.stage`, so the persistent stage DOM patch swaps it when it changes); day has no tint, morning, evening and night use token colours. An empty `<div class="rail-slot" data-slot="horizon">` under the pickers is the seam for the M1-2d Horizon backdrop picker.
- **Project Settings (`game-menu.ts`, `home.ts`, `rail.ts`, `index.html`):** the Game menu gets a Project Settings row (`m:settings`). It is a `menuView` "settings" drawn by `settingsPage()` as `studioShell("settings", ...)` inside only `<div class="scrim studio-scrim" data-sheet="settings">`, so there is exactly one `sheet studio`. It takes the Studio snapshot like the other Studio Sheets, and "← Back to Stage" restores it.
  - **Theme:** Appearance, Theme: Device, Light, Dark (`m:theme:<choice>`). The hardcoded `data-theme="light"` leaves `index.html`; a small inline script in `index.html` applies the stored choice before first paint, and Light when nothing is stored. Light and Dark set `data-theme`; Device sets `data-theme="device"` and `data-appearance="system"`, which `tokens.css` already follows with `prefers-color-scheme`. The choice is kept in `localStorage` under `tileengine/theme`, read and written in try/catch for private mode. `home.ts` applies it again at boot.
  - **Project / House Settings:** shows the project default lighting and points to the Lighting lens. An empty `<div class="settings-slot" data-slot="effect-tier">` is the seam for M1-3e's `project.settings.effectTier` (Auto, Deluxe, Classic), which is not added here.
- M1-1a to M1-1h and M1-2b, the persistent stage DOM, `MakerCommand` Undo/Redo, the action gate and the save flushes are unchanged.

## Scope & layer rules

- **Maker only:** `tools/maker/` rail, stage, Game menu, home, styles and page. No engine, reader, schema or version change. The maker only authors data; the engine runs the rules.
- **Registry:** rail lenses are read from `registry.ts`; no new shell layout data.
- **Tests:** `tests/tools/m1-1i-rail.test.ts` (4 new); `tests/tools/f2a2-menu-kit.test.ts` updated for the Project Settings row; `tests/FLOOR` 1501 to 1505.

## Out of scope / do not touch

- Horizon backdrop picker: M1-2d. `project.settings.effectTier`: M1-3e. Shared searchable drawer and Map Overview: M1-1j. Contextual radial wheel: M1-1k.
- Project default lighting is saved but not undoable from the stage Undo stack (a carried note).
- Do not touch `src/core/`, `src/sim/`, `tools/f3c-trial/`, `tools/f3c-b-trial/`, `handoff/steps/tests/step-f3c-b2s/` or its `SHA256SUMS`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, the guide, or `gh-pages`. The M1-1i builder never publishes `gh-pages`.
- F1 icon rule (no `⋯` or `▶` characters in `tools/maker/*.ts`), P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`), Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `4eb2302` |
| `tests/tools/f2a2-menu-kit.test.ts` | M | `c73d835` |
| `tests/tools/m1-1i-rail.test.ts` | A | `85ee36a` |
| `tools/maker/app.css` | M | `75b8c33` |
| `tools/maker/game-menu.ts` | M | `46e8031` |
| `tools/maker/home.ts` | M | `2181048` |
| `tools/maker/index.html` | M | `09a2f85` |
| `tools/maker/rail.ts` | A | `0d911f9` |
| `tools/maker/stage.ts` | M | `25bfd93` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1i-rail.test.ts` (4):
  1. The rail is shut by default with its edge tab; opening shows the four registry lenses Colours / Materials, Lighting / Night, Camera, Stage Rules; read-only still sees them.
  2. Colours lists the Paint ground chips, Camera offers fit, zoom in and zoom out, Stage Rules hands on to `r:open`, and the rail tucks away while painting.
  3. Stage Night and Evening are stored on the stage, Inherit deletes `stage.lighting` and never writes null, the tint layer shows the resolved lighting, Undo puts the stage back, and read-only changes nothing.
  4. `project.settings.lighting` is saved and a stage that inherits follows it; the Game menu has Project Settings; the settings page is one studioShell inside one `scrim studio-scrim` with Theme Device, Light, Dark and the Project / House Settings home, with no `effectTier`; `index.html` has no hardcoded `data-theme="light"`.

## Base

- Build on main `a3d9cd7334be0ad81b793bb1fbc4a5a810869889` (FLOOR 1501). Current `origin/main` is that commit, a docs-only child of the M1-1h merge (PR #188) that adds the M1-1h QA branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1i kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1i.md` and cut `step/m1-1i-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `f5cae9c9`, tree `92e16eff` on `a3d9cd73`; full diff)

diff --git a/tests/FLOOR b/tests/FLOOR
index 9f43b76..4eb2302 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1501
+1505
diff --git a/tests/tools/f2a2-menu-kit.test.ts b/tests/tools/f2a2-menu-kit.test.ts
index c7047cf..c73d835 100644
--- a/tests/tools/f2a2-menu-kit.test.ts
+++ b/tests/tools/f2a2-menu-kit.test.ts
@@ -28,12 +28,12 @@ test("F2a2 icons: UX's six drawings, byte for byte, in the icon set (UX ruling 0
   }
 });
 
-test("F2a2 game menu: h2 is the game's name, 8 flat rows in UX's order, no eyebrow, a grabber and a 48px close", () => {
+test("F2a2 game menu: h2 is the game's name, 9 flat rows in UX's order plus Project Settings, no eyebrow, a grabber and a 48px close", () => {
   const html = gameMenu(HOST);
   assert.match(html, /^<div class="scrim" data-sheet="game-menu"><div class="sheet" role="dialog"><div class="grabber"><\/div><div class="sheet-head"><h2>Quest<\/h2><button type="button" class="btn icon" data-act="m:close" aria-label="Close">/);
-  assert.deepEqual(acts(html), ["m:close", "m:switch", "m:units", "m:effects", "m:levels", "b:row", "build", "save", "m:games"]);
-  assert.deepEqual([...html.matchAll(/<span class="grow">([^<]*)<\/span>/g)].map((hit) => hit[1]), ["Stages &amp; maps", "Units", "Effects", "Levels &amp; XP", "Save", "My games"]);
-  assert.equal(html.split(DRAW.chevron ?? "").length - 1, 6);
+  assert.deepEqual(acts(html), ["m:close", "m:switch", "m:units", "m:effects", "m:levels", "m:settings", "b:row", "build", "save", "m:games"]);
+  assert.deepEqual([...html.matchAll(/<span class="grow">([^<]*)<\/span>/g)].map((hit) => hit[1]), ["Stages &amp; maps", "Units", "Effects", "Levels &amp; XP", "Project Settings", "Save", "My games"]);
+  assert.equal(html.split(DRAW.chevron ?? "").length - 1, 7);
   assert.ok(html.includes(`${DRAW.games}</svg><span class="grow">My games</span>`));
   assert.equal(html.includes("eyebrow"), false);
   assert.equal(html.includes("btn primary"), false);
diff --git a/tests/tools/m1-1i-rail.test.ts b/tests/tools/m1-1i-rail.test.ts
new file mode 100644
index 0000000..85ee36a
--- /dev/null
+++ b/tests/tools/m1-1i-rail.test.ts
@@ -0,0 +1,101 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { railShut, settingsPage } from "../../tools/maker/rail.ts";
+import { gameMenu } from "../../tools/maker/game-menu.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001";
+const NOW = "2026-12-21T00:00:00.000Z";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
+async function open(id: string, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const parsed = parseProject(DEMO);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW };
+  for (const [path, body] of Object.entries(DEMO)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(STAGE, id);
+  railShut();
+  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
+}
+const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => {
+  let out: StageOut = { ...host, leave: false, test: false };
+  for (const act of acts) out = await stageClick(act, STAGE, out, io);
+  return out;
+};
+const doc = (files: Record<string, string>, path: string): Record<string, unknown> => JSON.parse(files[path] ?? "{}") as Record<string, unknown>;
+const stagePath = `stages/${STAGE}.json`;
+
+test("M1-1i rail: shut by default with a 44 px edge tab; opening shows the four registry lenses Colours / Materials, Lighting / Night, Camera, Stage Rules; read-only still sees them", async () => {
+  const { host, io } = await open("m11irail");
+  const shut = stageScreen(STAGE, host);
+  assert.ok(shut.includes('class="rail shut"') && shut.includes('data-act="s:rail:toggle"'));
+  assert.equal(shut.includes("rail-btn"), false);
+  const opened = stageScreen(STAGE, await run(["s:rail:toggle"], host, io));
+  assert.deepEqual([...opened.matchAll(/data-rail="(rail:\w+)" aria-label="([^"]+)"/g)].map((m) => [m[1], m[2]]), [["rail:colours", "Colours / Materials"], ["rail:lighting", "Lighting / Night"], ["rail:camera", "Camera"], ["rail:rules", "Stage Rules"]]);
+  const ro = await open("m11irailro", true);
+  assert.ok(stageScreen(STAGE, await run(["s:rail:toggle"], ro.host, ro.io)).includes('data-rail="rail:lighting"'));
+  railShut();
+});
+
+test("M1-1i lenses: Colours lists the Paint ground chips, Camera offers fit, zoom in and zoom out, Stage Rules hands on to r:open, and the rail tucks away while painting", async () => {
+  const { host, io } = await open("m11ilens");
+  const colours = stageScreen(STAGE, await run(["s:rail:toggle", "s:rail:lens:colours"], host, io));
+  assert.ok(colours.includes('data-lens="rail:colours"') && colours.includes('data-act="s:rail:paint:floor"'));
+  const painted = await run(["s:rail:paint:floor"], host, io);
+  assert.ok(painted.files !== undefined);
+  assert.equal(stageScreen(STAGE, painted).includes("rail-tab"), false);
+  await run(["s:tool:paint"], painted, io);
+  const camera = stageScreen(STAGE, await run(["s:rail:lens:camera"], painted, io));
+  assert.ok(camera.includes('data-act="s:cam:in"') && camera.includes('data-act="s:cam:out"'));
+  const rules = await run(["s:rail:rules"], host, io);
+  assert.deepEqual(rules.then, ["r:open"]);
+  railShut();
+});
+
+test("M1-1i lighting: stage Night, Evening and Morning are stored on the stage, Inherit deletes stage.lighting and never writes null, the stage class shows the resolved lighting, Undo puts the stage back, and read-only changes nothing", async () => {
+  const { host, io } = await open("m11ilit");
+  const night = await run(["s:lit:stage:night"], host, io);
+  assert.equal(doc(night.files, stagePath)["lighting"], "night");
+  assert.ok(stageScreen(STAGE, night).includes("lit-layer lit-night"));
+  const evening = await run(["s:lit:stage:evening"], night, io);
+  assert.equal(doc(evening.files, stagePath)["lighting"], "evening");
+  const inherit = await run(["s:lit:stage:inherit"], evening, io);
+  assert.equal(Object.hasOwn(doc(inherit.files, stagePath), "lighting"), false);
+  assert.ok(stageScreen(STAGE, inherit).includes("lit-layer lit-day"));
+  const undone = await run(["s:undo"], inherit, io);
+  assert.equal(doc(undone.files, stagePath)["lighting"], "evening");
+  const ro = await open("m11ilitro", true);
+  assert.deepEqual((await run(["s:lit:stage:night", "s:lit:project:night"], ro.host, ro.io)).files, DEMO);
+  railShut();
+});
+
+test("M1-1i project lighting and Project Settings: project.settings.lighting is saved, a stage that inherits follows it, the Game menu has Project Settings, and the settings page is one studioShell with Theme Device, Light, Dark and the Project / House Settings home", async () => {
+  const { host, io } = await open("m11iproj");
+  const proj = await run(["s:lit:project:night"], host, io);
+  const manifest = doc(proj.files, "project.json"), project = manifest["project"] as { settings: Record<string, unknown> };
+  assert.equal(project.settings["lighting"], "night");
+  assert.ok(stageScreen(STAGE, proj).includes("lit-layer lit-night"));
+  const lens = stageScreen(STAGE, await run(["s:rail:toggle", "s:rail:lens:lighting"], proj, io));
+  assert.ok(lens.includes('data-lens="rail:lighting"') && lens.includes("Inherit (Night)") && lens.includes('data-slot="horizon"'));
+  assert.ok(gameMenu({ name: "Demo", stages: 1, units: 1, effects: 0, budgets: "", build: "", dirty: false, readOnly: false, resume: false }).includes('data-act="m:settings"'));
+  const page = settingsPage({ "project.json": manifest });
+  assert.equal(page.split("sheet studio").length - 1, 1);
+  assert.ok(page.startsWith('<div class="scrim studio-scrim" data-sheet="settings"><section class="sheet studio" data-studio="settings"'));
+  assert.ok(page.includes("Back to Stage") && page.includes('data-act="m:theme:device"') && page.includes('data-act="m:theme:light"') && page.includes('data-act="m:theme:dark"') && page.includes("Project / House Settings") && page.includes('data-slot="effect-tier"'));
+  assert.equal(page.includes("effectTier"), false);
+  const html = readFileSync(join(root, "tools/maker/index.html"), "utf8");
+  assert.equal(html.includes('data-theme="light"'), false);
+  railShut();
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 69a239f..75b8c33 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -141,3 +141,17 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .studio-body > .body { flex: 1; }
 /* M1-1h: a studioShell section fills its full-screen scrim. */
 .studio-scrim > .sheet.studio { height: 100dvh; }
+/* M1-1i side rail: right-edge tab and lens column under the pills, lens panel beside it; tucked away while painting. */
+.rail { position: absolute; z-index: 4; right: 0; top: calc(var(--header-h) + 64px); display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
+.rail-tab, .rail-btn { width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
+.rail-tab { border-radius: 14px 0 0 14px; border-right: 0; }
+.rail-btn { border-radius: 999px; margin-right: 6px; }
+.rail-btn[aria-pressed="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
+.rail-panel { position: absolute; z-index: 4; right: 56px; top: calc(var(--header-h) + 112px); width: min(240px, calc(100% - 68px)); max-height: 50vh; overflow: auto; box-sizing: border-box; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 8px; }
+.rail-panel h2 { margin: 0; font-size: 1rem; }
+.rail-panel .pick { min-height: 44px; }
+/* M1-1i: the Maker stage previews the resolved lighting (stage, then project, then day) with a token tint. */
+.lit-layer { position: absolute; z-index: 3; left: 0; right: 0; top: var(--header-h); bottom: calc(80px + env(safe-area-inset-bottom)); pointer-events: none; }
+.lit-layer.lit-morning { background: var(--accent-soft); opacity: 0.28; }
+.lit-layer.lit-evening { background: var(--warn-soft); opacity: 0.45; }
+.lit-layer.lit-night { background: var(--stage-bg); opacity: 0.5; }
diff --git a/tools/maker/game-menu.ts b/tools/maker/game-menu.ts
index 3007bc6..46e8031 100644
--- a/tools/maker/game-menu.ts
+++ b/tools/maker/game-menu.ts
@@ -2,8 +2,8 @@ import { icon, type IconName } from "./icons.ts";
 import { studioShell } from "./studio.ts";
 const amp = String.fromCharCode(38);
 const esc = (text: string): string => text.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-export type MenuView = "none" | "menu" | "switch" | "units" | "effects" | "levels";
-const VIEWS: readonly MenuView[] = ["none", "menu", "switch", "units", "effects", "levels"];
+export type MenuView = "none" | "menu" | "switch" | "units" | "effects" | "levels" | "settings";
+const VIEWS: readonly MenuView[] = ["none", "menu", "switch", "units", "effects", "levels", "settings"];
 let view: MenuView = "none";
 export function menuView(): MenuView {
   return view;
@@ -28,7 +28,7 @@ export function gameMenu(host: MenuHost): string {
   const reason = "Made with a newer TileEngine. Open only.";
   const save = host.readOnly ? `<button type="button" class="list-row" disabled title="${esc(reason)}">${icon("save")}<span class="grow">Save</span>${icon("chevron")}</button>` : row("save", "save", "Save", host.dirty ? "Unsaved" : "Saved");
   const cont = host.resume ? `<button type="button" class="btn ghost" data-act="continue">Continue</button>` : "";
-  const rows = [row("m:switch", "stages", "Stages & maps", count(host.stages, "stage", "stages")), row("m:units", "units", "Units", String(host.units)), row("m:effects", "effects", "Effects", String(host.effects)), row("m:levels", "levels", "Levels & XP", ""), host.budgets, host.build, save, row("m:games", "games", "My games", "")];
+  const rows = [row("m:switch", "stages", "Stages & maps", count(host.stages, "stage", "stages")), row("m:units", "units", "Units", String(host.units)), row("m:effects", "effects", "Effects", String(host.effects)), row("m:levels", "levels", "Levels & XP", ""), row("m:settings", "grid", "Project Settings", ""), host.budgets, host.build, save, row("m:games", "games", "My games", "")];
   return modal("game-menu", `${head(host.name)}${rows.join("")}${cont}`);
 }
 export function stageSwitcher(rows: readonly { readonly id: string; readonly name: string }[], current: string, readOnly: boolean, tail: string): string {
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 9703e2e..2181048 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -1,5 +1,5 @@
 const NO_ACT = "";
-const NO_COLS = 0, NO_KEY = "";
+const NO_COLS = 0, NO_KEY = "", ZOOM_STEP = 1.25;
 import { cameraCss, cameraFor, clampCamera, dropCamera, heldCamera, isDrag, panBy, setCamera, zoomAt, type Cam } from "./camera.ts";
 import { aimKind } from "../../src/editor/unit/panel.ts";
 import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
@@ -23,6 +23,7 @@ import { browserDriver } from "./fx-strip.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen, stageSess, stageTapCell } from "./stage.ts";
 import type { SpriteBox } from "./hit-test.ts";
 import { forgetMount, mountHtml, noteHtml, studioBack, studioOpen } from "./studio.ts";
+import { applyTheme, railShut, readTheme, setTheme, settingsPage } from "./rail.ts";
 import { dropStage, keptStage, patchStage, type Node as PatchNode } from "./grid-patch.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
 import { loadPictures } from "./map-pictures.ts";
@@ -127,6 +128,7 @@ function menuSheet(stageId: string): string {
   if (shown === "units") return sectionSheet(shown, unitTail(state.files, state.readOnly));
   if (shown === "effects") return sectionSheet(shown, effectsSection(state.files, state.readOnly));
   if (shown === "levels") return sectionSheet(shown, levelsSection(state.files, state.readOnly));
+  if (shown === "settings") return settingsPage(parseProject(state.files).ok ? (parseProject(state.files) as { files: Record<string, unknown> }).files : {});
   return "";
 }
 function landOn(id: string, files: DocText, stage: string | null): boolean {
@@ -146,6 +148,7 @@ function landOn(id: string, files: DocText, stage: string | null): boolean {
 }
 async function leaveGame(): Promise<void> {
   rulesShut();
+  railShut();
   hideArt();
   menuSet("none");
   forgetBuild();
@@ -170,7 +173,12 @@ async function menuAct(which: string): Promise<void> {
     return;
   }
   if (which === "games") return leaveGame();
-  if (state.stageId !== null && (which === "switch" || which === "units" || which === "effects")) {
+  if (which.startsWith("theme:")) {
+    setTheme(which.slice(6));
+    paint();
+    return;
+  }
+  if (state.stageId !== null && (which === "switch" || which === "units" || which === "effects" || which === "settings")) {
     studioOpen(state.stageId, stageSess());
   }
   menuSet(which);
@@ -445,6 +453,7 @@ const bytesOf = async (path: string): Promise<Uint8Array> => {
   return new Uint8Array(await got.arrayBuffer());
 };
 async function boot(): Promise<void> {
+  applyTheme(readTheme());
   paint();
   try { if (navigator.storage?.getDirectory === undefined) throw new Error(OPFS); store = makerStore(await navigator.storage.getDirectory()); } catch { state.screen = "fatal"; state.banner = OPFS; paint(); return; }
   try {
@@ -573,6 +582,14 @@ document.addEventListener("click", (ev) => {
     paint();
     return;
   }
+  if (act === "s:cam:in" || act === "s:cam:out") {
+    const got = stageView();
+    if (got !== null) {
+      const cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view), step = act === "s:cam:in" ? ZOOM_STEP : 1 / ZOOM_STEP;
+      showCam(got.grid, zoomAt(cam, step, got.view.w / 2, got.view.h / 2, got.view));
+    }
+    return;
+  }
   if (act === null && !board.dirty && ev.target instanceof Element && ev.target.matches(".body.stage")) {
     const over = aimTap("s:cell:", ev);
     if (over !== "s:cell:") {
diff --git a/tools/maker/index.html b/tools/maker/index.html
index d5964a8..09a2f85 100644
--- a/tools/maker/index.html
+++ b/tools/maker/index.html
@@ -1,5 +1,6 @@
 <!doctype html>
-<html lang="en" data-theme="light">
+<html lang="en">
+<script>/* M1-1i theme: stored Device / Light / Dark, Light when nothing is stored. */try{var t=localStorage.getItem("tileengine/theme");if(t==="device"){document.documentElement.setAttribute("data-theme","device");document.documentElement.setAttribute("data-appearance","system")}else{document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")}}catch(e){document.documentElement.setAttribute("data-theme","light")}</script>
 <head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><link rel="icon" href="data:,"><title>My games</title>
 <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">
diff --git a/tools/maker/rail.ts b/tools/maker/rail.ts
new file mode 100644
index 0000000..0d911f9
--- /dev/null
+++ b/tools/maker/rail.ts
@@ -0,0 +1,163 @@
+import { icon, type IconName } from "./icons.ts";
+import { slotItems, type ShellCtx } from "./registry.ts";
+import { studioShell } from "./studio.ts";
+import { lightingOf, LIGHTING_VALUES, type LightingName } from "../../src/project/load/index.ts";
+type Obj = Record<string, unknown>;
+/** M1-1i: the collapsible right-edge side rail ("lenses") drawn from the registry's rail rows, the Lighting lens and Project Settings with the Theme choice. */
+export type RailHost = { readonly files: Obj; readonly stage: Obj; readonly readOnly: boolean; readonly painting: boolean; readonly swatches: string };
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const amp = String.fromCharCode(38);
+const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
+const esc = (t: string): string => [...t].map((ch) => {
+  const hit = ENT[ch];
+  return hit === undefined ? ch : hit;
+}).join("");
+const NO_CAPS: readonly string[] = [], DAY = "day", LIGHT: Theme = "light", NO_LENS = "Lens", NO_VALUE = "";
+const LIT_CAPS: readonly string[] = ["lighting"];
+let open = false, lens = "";
+export function railShut(): void {
+  open = false;
+  lens = "";
+}
+const GLYPH: Readonly<Record<string, IconName>> = { "rail:colours": "paint", "rail:lighting": "levels", "rail:camera": "map", "rail:rules": "rules" };
+const pressed = (on: boolean): string => 'aria-pressed="' + (on ? "true" : "false") + '"';
+const NAMES: Readonly<Record<string, string>> = { day: "Day", morning: "Morning", evening: "Evening", night: "Night" };
+const nameOf = (lit: string): string => {
+  const name = NAMES[lit];
+  return name === undefined ? lit : name;
+};
+const pick = (act: string, label: string, on: boolean, off: boolean): string => '<button type="button" class="pick" data-act="' + act + '" ' + pressed(on) + (off ? " disabled" : "") + ">" + label + "</button>";
+const stored = (doc: Obj): string | null => (typeof doc["lighting"] === "string" && (LIGHTING_VALUES as readonly string[]).includes(doc["lighting"] as string) ? doc["lighting"] as string : null);
+const manifestOf = (files: Obj): Obj => (isObj(files["project.json"]) ? files["project.json"] : {});
+function projectLit(files: Obj): string | null {
+  const root = manifestOf(files), project = isObj(root["project"]) ? root["project"] : {}, settings = isObj(project["settings"]) ? project["settings"] : {};
+  return stored(settings);
+}
+/** Lighting lens: this stage (Inherit deletes stage.lighting, never null) and the project default. M1-2d adds the Horizon backdrop picker in the slot below. */
+function lightingLens(host: RailHost): string {
+  const own = stored(host.stage), proj = projectLit(host.files), now = lightingOf(manifestOf(host.files), host.stage);
+  const stage = [pick("s:lit:stage:inherit", "Inherit (" + nameOf(proj ?? DAY) + ")", own === null, host.readOnly), ...LIGHTING_VALUES.map((lit) => pick("s:lit:stage:" + lit, nameOf(lit), own === lit, host.readOnly))];
+  const project = LIGHTING_VALUES.map((lit) => pick("s:lit:project:" + lit, nameOf(lit), (proj ?? DAY) === lit, host.readOnly));
+  return '<p class="sub">This stage · now ' + nameOf(now) + '</p><div class="chips">' + stage.join("") + '</div><p class="sub">Project default</p><div class="chips">' + project.join("") + '</div><div class="rail-slot" data-slot="horizon"></div>';
+}
+function cameraLens(): string {
+  return '<div class="chips">' + pick("s:recentre", "Fit and recentre", false, false) + pick("s:cam:in", "Zoom in", false, false) + pick("s:cam:out", "Zoom out", false, false) + "</div>";
+}
+function lensBody(host: RailHost): string {
+  if (lens === "rail:colours") {
+    return '<p class="sub">Ground colours and materials on this stage. Pick one to paint it.</p><div class="chips">' + host.swatches + "</div>";
+  }
+  if (lens === "rail:lighting") {
+    return lightingLens(host);
+  }
+  return lens === "rail:camera" ? cameraLens() : "";
+}
+/** The rail: an edge tab on the right, the four lens buttons when open; tucked away while painting. */
+export function railHtml(host: RailHost): string {
+  if (host.painting) {
+    return "";
+  }
+  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [...LIT_CAPS, ...NO_CAPS], selection: "none" };
+  const tab = '<button type="button" class="rail-tab" data-act="s:rail:toggle" aria-label="' + (open ? "Hide side rail" : "Show side rail") + '" ' + pressed(open) + ">" + icon(open ? "chevron" : "back") + "</button>";
+  if (!open) {
+    return '<div class="rail shut">' + tab + "</div>";
+  }
+  const items = slotItems("rail", ctx).map((item) => {
+    const glyph = GLYPH[item.id], act = item.id === "rail:rules" ? "s:rail:rules" : "s:rail:lens:" + item.id.slice(5);
+    return '<button type="button" class="rail-btn" data-act="' + act + '" data-rail="' + item.id + '" aria-label="' + esc(item.label) + '" ' + pressed(lens === item.id) + ">" + (glyph === undefined ? "" : icon(glyph)) + "</button>";
+  });
+  const body = lensBody(host), panel = body === "" ? "" : '<div class="rail-panel" data-lens="' + lens + '" role="group"><h2>' + esc(slotItems("rail", ctx).find((item) => item.id === lens)?.label ?? NO_LENS) + "</h2>" + body + "</div>";
+  return panel + '<div class="rail">' + tab + items.join("") + "</div>";
+}
+/** Rail actions that only change the rail. Returns true when the action was one of them. */
+export function railTap(act: string): boolean {
+  if (act === "s:rail:toggle") {
+    open = !open;
+    lens = "";
+    return true;
+  }
+  if (act.startsWith("s:rail:lens:")) {
+    const next = "rail:" + act.slice(12);
+    lens = lens === next ? "" : next;
+    return true;
+  }
+  if (act === "s:rail:rules") {
+    lens = "";
+    return true;
+  }
+  return false;
+}
+export type LitPick = { readonly level: "stage" | "project"; readonly value: LightingName | null };
+/** s:lit:stage:<inherit|day|morning|evening|night> or s:lit:project:<day|morning|evening|night>; null when the action is not a lighting pick. */
+export function litPick(act: string): LitPick | null {
+  const hit = /^s:lit:(stage|project):(\w+)$/.exec(act);
+  if (hit === null) {
+    return null;
+  }
+  const level = hit[1] === "project" ? "project" : "stage", value = hit[2] ?? NO_VALUE;
+  if (level === "stage" && value === "inherit") {
+    return { level, value: null };
+  }
+  const lit = LIGHTING_VALUES.find((item) => item === value);
+  return lit === undefined ? null : { level, value: lit };
+}
+const copy = (v: unknown): Obj => (isObj(v) ? structuredClone(v) as Obj : {});
+/** The stage doc with this lighting; null (Inherit) deletes stage.lighting, never writes null (r47, CN-033 §2). */
+export function withStageLit(stage: Obj, value: LightingName | null): Obj {
+  const next = copy(stage);
+  if (value === null) {
+    delete next["lighting"];
+  } else {
+    next["lighting"] = value;
+  }
+  return next;
+}
+/** project.json with project.settings.lighting set. */
+export function withProjectLit(root: Obj, value: LightingName): Obj {
+  const next = copy(root), project = isObj(next["project"]) ? next["project"] : {}, settings = isObj(project["settings"]) ? project["settings"] : {};
+  settings["lighting"] = value;
+  project["settings"] = settings;
+  next["project"] = project;
+  return next;
+}
+export type Theme = "device" | "light" | "dark";
+const THEMES: readonly Theme[] = ["device", "light", "dark"];
+const THEME_KEY = "tileengine/theme";
+type Store = { getItem(key: string): string | null; setItem(key: string, value: string): void };
+type Root = { setAttribute(name: string, value: string): void; removeAttribute(name: string): void };
+const store = (): Store => (globalThis as unknown as { localStorage: Store }).localStorage;
+const docRoot = (): Root => (globalThis as unknown as { document: { documentElement: Root } }).document.documentElement;
+export function readTheme(): Theme {
+  try {
+    const got = store().getItem(THEME_KEY);
+    return THEMES.find((item) => item === got) ?? LIGHT;
+  } catch {
+    return "light";
+  }
+}
+/** Light and Dark set data-theme; Device sets data-theme="device" and data-appearance="system", so tokens.css follows prefers-color-scheme. */
+export function applyTheme(theme: Theme): void {
+  const root = docRoot();
+  root.setAttribute("data-theme", theme);
+  if (theme === "device") {
+    root.setAttribute("data-appearance", "system");
+  } else {
+    root.removeAttribute("data-appearance");
+  }
+}
+export function setTheme(theme: string): void {
+  const next = THEMES.find((item) => item === theme) ?? LIGHT;
+  applyTheme(next);
+  try {
+    store().setItem(THEME_KEY, next);
+  } catch {
+    applyTheme(next);
+  }
+}
+/** Project Settings (studioShell): Appearance theme, and the Project / House Settings home (project default lighting; M1-3e adds effectTier here). */
+export function settingsPage(files: Obj): string {
+  const theme = readTheme(), lit = projectLit(files) ?? DAY;
+  const themes = ([["device", "Device"], ["light", "Light"], ["dark", "Dark"]] as const).map(([id, label]) => pick("m:theme:" + id, label, theme === id, false));
+  const body = '<div class="body"><p class="sub">Appearance</p><p class="sub">Theme</p><div class="chips">' + themes.join("") + '</div><p class="sub">Project / House Settings</p>' + '<p>Project default lighting: ' + nameOf(lit) + '</p>' + '<p class="sub">Change the project default lighting in the Lighting lens of the side rail.</p><div class="settings-slot" data-slot="effect-tier"></div></div>';
+  return '<div class="scrim studio-scrim" data-sheet="settings">' + studioShell("settings", "m:close", "Project Settings", body) + "</div>";
+}
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index af3f20a..25bfd93 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -25,6 +25,8 @@ import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
 import { seg } from "./widgets.ts";
 import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
 import { dockBar, pillBar } from "./chrome.ts";
+import { litPick, railHtml, railTap, withProjectLit, withStageLit } from "./rail.ts";
+import { lightingOf } from "../../src/project/load/index.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
 import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, setFacing, type Placed } from "../../src/editor/stage/objects.ts";
 import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
@@ -415,7 +417,12 @@ export function stageScreen(stageId: string, host: Host): string {
   const redoBtn = redoOk ? `<button type="button" class="redo-chip" data-act="s:redo"><span>Redo</span></button>` : "";
   const undo = hide || undoBtn + redoBtn === "" ? "" : `<div class="float">` + undoBtn + redoBtn + `</div>`;
   const pills = pillBar({ readOnly: host.readOnly, canUndo: canUndo(sess.stack) });
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button>${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}`;
+  const swatches = sheetRows(got.slice, false).map((row) => {
+    const pic = chipPicture(got.parsed, got.map, row.id);
+    return `<button type="button" class="pick" data-act="s:rail:paint:${esc(row.id)}"${host.readOnly ? " disabled" : ""}>${pic === "" ? `<span class="sw t-${tone(row.id)}"></span>` : pic}${esc(row.label)}</button>`;
+  }).join("");
+  const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint", swatches });
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}`;
 }
 /** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
 function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
@@ -538,9 +545,31 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     return dockPick(act === "s:dock:walls", stageId, host, io);
   }
   if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
+  if (railTap(act)) {
+    return act === "s:rail:rules" ? { ...kept(host), then: ["r:open"] } : kept(host);
+  }
+  if (act.startsWith("s:rail:paint:")) {
+    if (host.readOnly) {
+      return kept(host);
+    }
+    await pickTool("paint", stageId, host, io);
+    sess.tool = "paint";
+    return stageClick("s:paint:" + act.slice(13), stageId, host, io);
+  }
   if (host.readOnly) return kept(host);
   const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
   const placed = marks(got.parsed, got.stage);
+  const lit = litPick(act);
+  if (lit !== null) {
+    if (lit.level === "stage") {
+      return commitStage(io, host, withStageLit(got.stage, lit.value), got.stage);
+    }
+    const root = got.parsed["project.json"];
+    if (lit.value === null || !isObj(root)) {
+      return kept(host);
+    }
+    return saveDocs(io, host, { "project.json": withProjectLit(root, lit.value) });
+  }
   if (act === "s:fresh") { sess.confirm = true; sess.sheet = null; sess.view = false; return kept(host); }
   if (act === "s:undo" || act === "s:redo") {
     const now = currentDocs(host.files);

## Verification

- `npm run green`: 1505 pass, 0 fail (FLOOR 1505); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh a3d9cd73`: 349 changed lines (+337 -12), under the 350 target and the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1505/0, and the folder keeps 0 entries.
- b2s smoke (`CHROME=/usr/bin/google-chrome`) on port 18946: 37 ok, 0 FAIL (`SMOKE PASS`); the b2s folder and its `SHA256SUMS` (`cb9e37b4`) are unchanged.
- Live headless Chrome, touch, built maker, at 390x844 and 360x800:
  - Rail: shut, the edge tab is 44x44 at 346,120 (390) and 316,120 (360). Open, the four lens buttons are 44x44 each, stacked from y 170, and each centre hit-tests to its own lens. No overlap with the pills (184,64 194x44 at 390; 154,64 194x44 at 360) or Recentre (12,120 98.7x44). Lens panels sit left of the buttons (240 px wide, from x 94 at 390 and x 64 at 360) and every lens button stays tappable. Overflow 0.
  - Painting: with the Paint tool open or the painting chip up, no rail tab or panel is drawn; the Done chip is at 299.5,706 (390) and 269.5,662 (360); the rail returns after painting.
  - Lighting lens: stage Night stores `stage.lighting` "night" and the tint layer is `lit-night`; Evening stores "evening" (`lit-evening`); Inherit removes `stage.lighting` (absent, never null) and the tint falls back to the project or day; project Evening and Morning are saved in `project.settings.lighting` and an inheriting stage follows them at once; a stage Night over project Morning shows night; Undo of Inherit puts stage Night back.
  - Camera lens: Zoom in scales the grid from 1 to 1.25, Zoom out returns to 1. Stage Rules opens the existing Rules sheet ("Rules · Demo stage").
  - Project Settings from the Game menu: exactly one `.sheet.studio`, none nested, at 0,0 (390x876 at 390x844, 360x832 at 360x800, the known sheet padding); "← Back to Stage" at 32,32 (160.8x44); `scrollWidth` equals `clientWidth` (390 and 360). At 360 the title is ellipsized by 3 px.
  - Theme: at start with nothing stored, `data-theme` is "light". Dark sets `data-theme` "dark" and the app background rgb(15, 18, 24); Light sets "light"; Device sets "device" with `data-appearance` "system" and follows the device scheme (dark rgb(15, 18, 24), light rgb(244, 245, 247)). Each choice is stored in `localStorage` and survives a reload (Dark, and Device).
  - 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`.
