# Step M1-1m r1 — Bottom dock slimming, progressive More Studios launcher, radial/Add-here cleanup & 3 phone-test Maker fixes

**Done means:**
- **Bottom dock slimming (Slice B of the Maker chrome cleanup spec):**
  - Update `tools/maker/registry.ts`, `tools/maker/chrome.ts`, and `tools/maker/app.css`: retire `dock:objects`, `dock:move`, and `dock:units`; gate `dock:erase` (`needs: ["eraseTool"]`), `dock:events` (`needs: ["eventsTool"]`), and `dock:walls` (`needs: ["wallsTool"]`) via `DOCK_CAPS = []` so `M1-1m` renders strictly **`Paint · More`** (`More` stays available in read-only mode; `DOCK_MAX = 6` preserved; `sess.tool = "objects"` stays intact for the tile-radial `Object` picker and `placedSheet`).
  - Update `.toolbar.dock6` in `tools/maker/app.css` to `grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr);` (the `none` reset is required: base `.toolbar { grid-template-columns: repeat(4, 1fr); }` otherwise keeps 4 explicit columns, so `Paint` and `More` would sit in the left half) so 1-, 2-, and 4-slot docks fill the bar evenly with `>=44px` touch targets and 0 overflow at `390x844` and `360x800`.
- **4-bucket progressive `More` Studios launcher (`tools/maker/tool-bar.ts` & `tools/maker/stage.ts`):**
  - Repurpose `moreSheet` as the heavy-hitter Studios & Sibling Tools launcher backed by a static capability-gated `STUDIOS` registry across 4 permanent `STUDIO_GROUPS` (`Art & Sprites`, `Effects & Combat`, `Scenes, Story & Game UI`, `Share & Extend`): render flat `.studio-card` buttons with zero eyebrows when 1–3 studios are live (`Effects` only today, available in read-only too), and auto-group under the 4 permanent eyebrows when 4+ studios are live.
  - `s:more:effects` hands on to `["m:effects"]` on the shared `studioShell` (`← Back to Stage`). Remove stage-level toggles/actions (`Rules`, `View`, `Background art`, `Resize`, `Rename`, `Start new`) from `moreSheet`.
- **Game Menu deduplication & `Stages & maps` active-stage actions (`tools/maker/game-menu.ts` & `tools/maker/stage.ts`):**
  - Keep `Units` in `☰` Game Menu and remove `Effects` (now exclusively in bottom-dock `More`).
  - Add active-stage actions (`Rename`, `Resize`, and `Start new` with `btn danger`) under a `This stage` section in `Stages & maps` (`stageSwitcher`); `s:more:fresh` closes `Stages & maps` (`m:close`) before opening `s:fresh` confirm.
- **Radial wheel, `Add here` sheet, precision `placedSheet` & `friendlyName()` (`tools/maker/radial.ts`, `tools/maker/tool-bar.ts`, `tools/maker/stage.ts`):**
  - Tile radial: strictly **`Object`** and **`Unit`** (retire `Add`, `Paint`, `Close`).
  - Unit radial: drop duplicate `Edit` wedge (`What do they do?`, `Move`, `Details`, `Test` only when unit has a runnable encounter, `Remove`).
  - Object radial: drop `Close` wedge, keep `Turn / Facing` (when directional), `Move`, `Blocks`, `Details`, `Remove`.
  - Strip `Ground` (`Floor`) and `Terrain` (`Water`, `Wall block`) from the `Add here` tile sheet, keeping strictly `Your team start`, `NPC`, `Enemy` (and stage `Link` until `M1-1n`).
  - Slim `placedSheet` to precision-only (`Facing` if directional, `Blocks the way`, 4-arrow `Nudge`, `Done`; drop duplicate `Move` & `Delete`).
  - Add pure `friendlyName()` helper (humanizing slugs like `house-red-32` -> `House Red` while leaving readable labels intact) and apply it to both the Object radial hub and `placedSheet` title.
- **3 phone-test Maker fixes:**
  1. **Blank Paint drawer swatches (`tools/maker/starter.ts`, `tools/maker/map-pictures.ts`):** Add read-only `starterGroundId()` and fall back to it in `chipPicture()` so brand-new Empty projects show starter ground tile swatches (`Floor`, `Water`, `Wall block`) before the first paint stroke without mutating stored project data (Law 10).
  2. **`Changed · Undo` toast (`tools/maker/app.css`, `tools/maker/home.ts`):** Bottom-anchor `.toast.above` and `.app:has(.tool-sheet) .toast:not(.above)` clear of `← Back`, add pointer swipe-to-dismiss (`>=28px`), and stop click-through on non-Undo toast areas.
  3. **House sprite selection stacking (`tools/maker/app.css`):** Exclude `.cell` from `button:active` `filter` so tapping a cell never creates a stacking context; layer `.cell .pic` (`z-index: 0`), `.cell .tall.obj` (`z-index: 1`), and `.cell.on::after` (`z-index: 2`) so selected-tile grass never punches a hole through multi-tile House sprites.
- **Tests and floor:** Update the 9 existing Maker/editor tests whose assertions targeted retired dock/More/radial/`Add here` UI, add `tests/tools/m1-1m-dock-studios-bugs.test.ts` (4 tests), and bump `tests/FLOOR` from `1524` to `1528`.

## Scope & layer rules

- Maker UI & editor layer only (`tools/maker/` and `tests/`). Zero changes to `src/core/`, `src/sim/`, `src/runtime/`, `tools/play-stage/`, or stored project/stage JSON schemas.
- `maker-law.test.ts`: zero hex/rgb/hsl colour literals outside `tools/maker/tokens.css`.
- `f1-look-kit`: no forbidden glyphs, `>=44px` touch targets, single primary on Stage (`s:test`), zero horizontal overflow at `390x844` and `360x800`.
- Rule 8 (one statement per line, including tests), Law 10 (reader never rewrites stored data), Law 12 (no bare literal right of `??`), Law 13 (bounded memory), and P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`) apply.

## Out of scope / do not touch

- Slice C (`M1-1n`: Collapsible Active-Canvas Tray, `Erase` & `Events` tools), Slice D (`M1-1o`: Toy-Box colour tokens & picture icons), and `tools/play-stage/` (Test-mode Recentre & Blank zoom).
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `src/core/`, `src/sim/`, `src/runtime/`, `tools/play-stage/`, this guide, and `gh-pages`. The M1-1m builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `9030a57` |
| `tests/editor/stage-place.test.ts` | M | `7038dd1` |
| `tests/tools/f1-look-kit.test.ts` | M | `323e768` |
| `tests/tools/f2a2-menu-kit.test.ts` | M | `19095e3` |
| `tests/tools/f2b-my-games.test.ts` | M | `35b0338` |
| `tests/tools/f3b-pack.test.ts` | M | `1c284e9` |
| `tests/tools/f4a-tools.test.ts` | M | `4693731` |
| `tests/tools/m1-1a-shell.test.ts` | M | `2edf6c2` |
| `tests/tools/m1-1h-chrome.test.ts` | M | `5c3bc61` |
| `tests/tools/m1-1k-radial.test.ts` | M | `42ed7e0` |
| `tests/tools/m1-1m-dock-studios-bugs.test.ts` | A | `0cda5dd` |
| `tools/maker/app.css` | M | `bbaf974` |
| `tools/maker/chrome.ts` | M | `cc90c61` |
| `tools/maker/game-menu.ts` | M | `85b1390` |
| `tools/maker/home.ts` | M | `a967c39` |
| `tools/maker/map-pictures.ts` | M | `a9f933d` |
| `tools/maker/radial.ts` | M | `65710c9` |
| `tools/maker/registry.ts` | M | `1bbe020` |
| `tools/maker/stage.ts` | M | `a66e16f` |
| `tools/maker/starter.ts` | M | `28b06fa` |
| `tools/maker/tool-bar.ts` | M | `91eb63b` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1m-dock-studios-bugs.test.ts` (4):
  1. Progressive `More` Studios launcher: flat `Effects` card with 0 eyebrows for 1–3 live; 4 permanent `STUDIO_GROUPS` eyebrows when 4+ live.
  2. `friendlyName()` humanization (`house-red-32` -> `House Red`, `oak_tree_32` -> `Oak Tree`, readable labels unchanged) applied to both Object radial hub and `placedSheet`.
  3. Brand-new Empty project Paint swatches preview starter ground tileset (`Floor`, `Water`, `Wall block`) before any paint stroke without mutating stored project data (Law 10).
  4. CSS regression locks for bottom-anchored `.toast.above`, `.cell` selection stacking (`button:active:not(:disabled):not(.cell)`, `.cell .pic { z-index: 0 }`, `.cell.on::after { z-index: 2 }`), and the `.toolbar.dock6` column reset (`grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr);`).
- Updated existing Maker & editor tests (9 files): `tests/editor/stage-place.test.ts`, `tests/tools/f1-look-kit.test.ts`, `tests/tools/f2a2-menu-kit.test.ts`, `tests/tools/f2b-my-games.test.ts`, `tests/tools/f3b-pack.test.ts`, `tests/tools/f4a-tools.test.ts`, `tests/tools/m1-1a-shell.test.ts`, `tests/tools/m1-1h-chrome.test.ts`, `tests/tools/m1-1k-radial.test.ts`.

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `124c22fc35799ee5ebb0866270e5f67820cf622d` (FLOOR 1524). Current `origin/main` is that commit, a docs-only child of the M1-1l merge. If main has moved only by docs commits, or CoS has pushed the M1-1m kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1m.md` and cut `step/m1-1m-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `ddb6c2b8`, tree `8840979b` on `124c22fc`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 641d5f5..9030a57 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1524
+1528
diff --git a/tests/editor/stage-place.test.ts b/tests/editor/stage-place.test.ts
index 51872f8..7038dd1 100644
--- a/tests/editor/stage-place.test.ts
+++ b/tests/editor/stage-place.test.ts
@@ -58,7 +58,7 @@ test("place rows, moves, talk and start new", async () => {
   rememberTalk(skeleton()); const id = "project_01JDAP00000000000000000001", io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16).fill(1) };
   for (const [path, body] of Object.entries(text)) await io.store.write(`${prefix(id)}${path}`, body);
   bindStage(STAGE, id); const host: Host = { files: text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
-  const open = await stageClick("s:cell:2,8", STAGE, host, io); assert.match(stageScreen(STAGE, open), /Your team start/); assert.match(stageScreen(STAGE, open), />Floor</);
+  const open = await stageClick("s:cell:2,8", STAGE, host, io); assert.match(stageScreen(STAGE, open), /Your team start/); assert.doesNotMatch(stageScreen(STAGE, open), /data-act="s:type:floor"/);
   const ask = await stageClick("s:unit:" + CLERIC, STAGE, await stageClick("s:place:npc", STAGE, open, io), io); assert.match(stageScreen(STAGE, ask), /Just stand here/); assert.equal(stageScreen(STAGE, ask).includes("Hostile"), false);
   const limit = talkLimit(parsed.files["catalogue/slice.json"] as Obj); assert.ok(limit !== null); if (limit === null) return;
   const talking = await stageClick("s:talk-open", STAGE, ask, io); assert.equal([...stageLine(`${"x".repeat(limit)}yy`, limit)].length, limit); stageLine("Smoke hello", limit);
diff --git a/tests/tools/f1-look-kit.test.ts b/tests/tools/f1-look-kit.test.ts
index fca8cf8..323e768 100644
--- a/tests/tools/f1-look-kit.test.ts
+++ b/tests/tools/f1-look-kit.test.ts
@@ -84,9 +84,9 @@ test("F1 pickers: every aria-pressed button is a .pick chip or a framed-pill tog
   const colour = knobWidget({ id: "tint", label: "Tint", type: "colour" }, "--danger");
   assert.match(colour, /class="pick"[^>]*aria-pressed="true"><span class="sw" style="background:var\(--danger\)"><\/span>/);
   const { host, io } = await demo("f1pick");
-  const cell = await stageClick("s:cell:0,0", STAGE, host, io);
-  assert.match(stageScreen(STAGE, cell), /class="pick" data-act="s:type:floor" aria-pressed="true"/);
-  assert.match(stageScreen(STAGE, cell), /class="pick" data-act="s:type:water" aria-pressed="false"/);
+  const paint = await stageClick("s:paint:floor", STAGE, await stageClick("s:tool:paint", STAGE, host, io), io);
+  assert.match(stageScreen(STAGE, paint), /class="pick" data-act="s:paint:floor" aria-pressed="true"/);
+  assert.match(stageScreen(STAGE, paint), /class="pick" data-act="s:paint:water" aria-pressed="false"/);
 });
 
 test("F1 toggles: every on/off toggle (rules and knob toggles, Grid lines, Autosave here, On your team) is a two-option § 5 framed pill: the label as text outside the frame, then Off and On, exactly one pressed; only the option that isn't set carries the act; 40 px frame, 48 px options, 30 px accent pill", async () => {
diff --git a/tests/tools/f2a2-menu-kit.test.ts b/tests/tools/f2a2-menu-kit.test.ts
index c73d835..19095e3 100644
--- a/tests/tools/f2a2-menu-kit.test.ts
+++ b/tests/tools/f2a2-menu-kit.test.ts
@@ -31,9 +31,9 @@ test("F2a2 icons: UX's six drawings, byte for byte, in the icon set (UX ruling 0
 test("F2a2 game menu: h2 is the game's name, 9 flat rows in UX's order plus Project Settings, no eyebrow, a grabber and a 48px close", () => {
   const html = gameMenu(HOST);
   assert.match(html, /^<div class="scrim" data-sheet="game-menu"><div class="sheet" role="dialog"><div class="grabber"><\/div><div class="sheet-head"><h2>Quest<\/h2><button type="button" class="btn icon" data-act="m:close" aria-label="Close">/);
-  assert.deepEqual(acts(html), ["m:close", "m:switch", "m:units", "m:effects", "m:levels", "m:settings", "b:row", "build", "save", "m:games"]);
-  assert.deepEqual([...html.matchAll(/<span class="grow">([^<]*)<\/span>/g)].map((hit) => hit[1]), ["Stages &amp; maps", "Units", "Effects", "Levels &amp; XP", "Project Settings", "Save", "My games"]);
-  assert.equal(html.split(DRAW.chevron ?? "").length - 1, 7);
+  assert.deepEqual(acts(html), ["m:close", "m:switch", "m:units", "m:levels", "m:settings", "b:row", "build", "save", "m:games"]);
+  assert.deepEqual([...html.matchAll(/<span class="grow">([^<]*)<\/span>/g)].map((hit) => hit[1]), ["Stages &amp; maps", "Units", "Levels &amp; XP", "Project Settings", "Save", "My games"]);
+  assert.equal(html.split(DRAW.chevron ?? "").length - 1, 6);
   assert.ok(html.includes(`${DRAW.games}</svg><span class="grow">My games</span>`));
   assert.equal(html.includes("eyebrow"), false);
   assert.equal(html.includes("btn primary"), false);
@@ -43,7 +43,7 @@ test("F2a2 game menu: h2 is the game's name, 9 flat rows in UX's order plus Proj
 test('F2a2 stage switcher: h2 "Stages", one eyebrow "Stages", the picked stage shows the check, the others a blank slot', () => {
   const html = stageSwitcher(ROWS, "stage_b", false, "<p>TAIL</p>");
   assert.ok(html.includes('data-studio="stages"') && html.includes('data-act="m:close">← Back to Stage</button><h1>Stages &amp; maps</h1>'));
-  assert.deepEqual([...html.matchAll(/class="eyebrow">([^<]*)</g)].map((hit) => hit[1]), ["Stages"]);
+  assert.deepEqual([...html.matchAll(/class="eyebrow">([^<]*)</g)].map((hit) => hit[1]), ["Stages", "This stage"]);
   assert.ok(html.includes('data-act="stage:stage_a" aria-current="false"><span class="slot"></span><span class="grow">Cave</span>'));
   assert.ok(html.includes(`data-act="stage:stage_b" aria-current="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${DRAW.check}</svg><span class="grow">Town</span>`));
   assert.ok(html.endsWith("<p>TAIL</p></div></section></div>"));
@@ -54,7 +54,7 @@ test("F2a2 eyebrow: the exact rule, used six times in the maker (the switcher, F
   const css = read("tools/maker/app.css");
   assert.ok(css.includes(".eyebrow { margin: 4px 0 0; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }"));
   assert.ok(css.includes(".grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }"));
-  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 6);
+  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 8);
 });
 
 test("F2a2 menu view: only the six named views; anything else throws (Law 12)", () => {
diff --git a/tests/tools/f2b-my-games.test.ts b/tests/tools/f2b-my-games.test.ts
index 52cd516..35b0338 100644
--- a/tests/tools/f2b-my-games.test.ts
+++ b/tests/tools/f2b-my-games.test.ts
@@ -48,7 +48,7 @@ test("F2b My games: the hero and All games over the list, New project after it,
   assert.ok(home.includes('    bindStage(state.stageId, state.current ?? "");\n    keepStage(state.stageId);\n'));
   assert.equal(home.split("keepStage(").length - 1, 3);
   assert.ok(home.includes("if (!landOn(id, text, null)) return;"));
-  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 6);
+  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 8);
   assert.ok(home.includes('${icon("more")}</button>${icon("chevron")}</article>'));
   assert.ok(read("tools/maker/app.css").includes(".list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }"));
 });
diff --git a/tests/tools/f3b-pack.test.ts b/tests/tools/f3b-pack.test.ts
index f37228d..1c284e9 100644
--- a/tests/tools/f3b-pack.test.ts
+++ b/tests/tools/f3b-pack.test.ts
@@ -81,8 +81,8 @@ test("F3b maker map (UX U2–U5): picture cells drop words and fill, Simple bloc
   out = await stageClick("s:simple", STAGE, out, io);
   html = stageScreen(STAGE, out);
   assert.deepEqual([html.includes("pic-on"), html.includes('class="pic"'), html.match(/class="cell t-floor"/g)?.length], [false, false, 47]);
-  out = await stageClick("s:tool:more", STAGE, out, io);
-  assert.match(stageScreen(STAGE, out), /<span class="meta">Grid lines on · Simple blocks on<\/span>/);
+  out = await stageClick("s:view", STAGE, out, io);
+  assert.match(stageScreen(STAGE, out), /aria-pressed="true" aria-label="Simple blocks: On">/);
   out = await stageClick("s:tool:paint", STAGE, await stageClick("s:simple", STAGE, out, io), io);
   html = stageScreen(STAGE, out);
   assert.deepEqual([...html.matchAll(/data-act="s:paint:([\w-]+)"[^>]*><i class="sw" style="width:28px;height:28px;background:url\(blob:\d+\) (-\d+px -\d+px) \/ 448px 924px no-repeat"><\/i>/g)].map((m) => [m[1], m[2]]), [["floor", "-0px -0px"], ["water", "-28px -728px"], ["wall-block", "-168px -896px"]]);
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index 8af967c..4693731 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -40,7 +40,7 @@ async function open(id: string, files: Record<string, string>, readOnly = false)
 }
 const tools = (html: string): string[][] => [...html.matchAll(/class="tool" data-act="(?:s:(?:tool|dock)|m):(\w+)" aria-pressed="(\w+)"( disabled)?/g)].map((m) => [m[1] ?? "", m[2] ?? "", m[3] === undefined ? "" : "off"]);
 const picks = (html: string): string[][] => [...html.matchAll(/class="pick" data-act="s:(?:paint|aim):([\w-]+)" aria-pressed="(\w+)"( disabled)?>(?:<span class="sw t-(\w+)"><\/span>)?([^<]+)/g)].map((m) => [m[5] ?? "", m[2] ?? "", m[4] ?? "", m[3] === undefined ? "" : "off"]);
-const rows = (html: string): string[][] => [...html.matchAll(/class="list-row( danger)?" data-act="s:more:(\w+)">.*?<span class="grow">([^<]+)<\/span>(?:<span class="meta">([^<]+)<\/span>)?/g)].map((m) => [m[2] ?? "", m[3] ?? "", m[4] ?? "", m[1] === undefined ? "" : "danger"]);
+const rows = (html: string): string[][] => [...html.matchAll(/class="list-row(?: studio-card)?( danger)?" data-act="s:more:(\w+)">.*?<span class="grow">([^<]+)<\/span>(?:<span class="meta">([^<]+)<\/span>)?/g)].map((m) => [m[2] ?? "", m[3] ?? "", m[4] ?? "", m[1] === undefined ? "" : "danger"]);
 const cellOf = (html: string, tile: string): string => html.match(new RegExp(`data-act="s:cell:(\\d+,\\d+)" data-tile="${tile}"`))?.[1] ?? "none";
 const unitCell = (html: string): string => html.match(/data-act="s:cell:(\d+,\d+)"[^>]*aria-label="[^"]*, NPC"/)?.[1] ?? "none";
 const step = async (act: string, host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => stageClick(act, STAGE, host, io);
@@ -51,13 +51,13 @@ test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; the M1-
   assert.ok(html.startsWith('<button type="button" class="stage-pill" data-act="m:switch">'));
   const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
   assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:undo", "s:map", "s:test", "m:menu"]);
-  assert.deepEqual(tools(html), [["paint", "false", ""], ["walls", "false", ""], ["objects", "false", ""], ["units", "false", ""], ["move", "false", ""], ["more", "false", ""]]);
-  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
+  assert.deepEqual(tools(html), [["paint", "false", ""], ["more", "false", ""]]);
+  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "More"]);
   assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
   const rules = await step("s:tool:rules", host, io);
   assert.deepEqual(rules.then, ["r:open"]);
   await rulesAct("r:open", STAGE, host, { ...io, bytes: () => new Uint8Array(16) });
-  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "false", "false", "false", "false"]);
+  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false"]);
   rulesShut();
 });
 
@@ -108,21 +108,18 @@ test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line whe
   assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
 });
 
-test("F4a More: Background art, View (Grid lines on/off), Start new in danger, Resize (cols×rows), Rename; read-only keeps the first two; each row closes More and hands on to today's sheet", async () => {
+test("F4a More: M1-1m Studios launcher shows flat Effects card (including in read-only); active-stage actions hand on from Stages & maps", async () => {
   const { host, io } = await open("f4amore", DEMO);
   let out = await step("s:tool:more", host, io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)), [["rules", "Rules", "", ""], ["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)), [["effects", "Effects", "", ""]]);
   const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
   const then: (readonly string[] | undefined)[] = [];
-  for (const name of ["rules", "art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
-  assert.deepEqual(then, [["s:tool:rules"], ["b:open"], ["s:view"], ["s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
+  for (const name of ["effects", "art", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
+  assert.deepEqual(then, [["m:effects"], ["b:open"], ["m:close", "s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
   assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
-  out = await step("s:grid", out, io);
-  out = await step("s:tool:more", out, io);
-  assert.equal(rows(stageScreen(STAGE, out))[2]?.[2], "Grid lines off · Simple blocks off");
   const ro = await open("f4aro", DEMO, true);
   out = await step("s:tool:more", ro.host, ro.io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["rules", "art", "view"]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["effects"]);
 });
 
 test("F4a switching: a tool switch or Rules commits open painting like Done; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here sheet", async () => {
diff --git a/tests/tools/m1-1a-shell.test.ts b/tests/tools/m1-1a-shell.test.ts
index 9e6d140..2edf6c2 100644
--- a/tests/tools/m1-1a-shell.test.ts
+++ b/tests/tools/m1-1a-shell.test.ts
@@ -34,15 +34,15 @@ test("M1-1a registry: six static slots dock | rail | drawer | pill | radial | sh
   assert.equal(REGISTRY.every((item) => SLOTS.includes(item.slot)), true);
   assert.equal(new Set(REGISTRY.map((item) => item.id)).size, REGISTRY.length);
   for (const slot of SLOTS) assert.equal(REGISTRY.some((item) => item.slot === slot), true, slot);
-  assert.deepEqual(REGISTRY.filter((item) => item.slot === "dock").map((item) => item.label), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
+  assert.deepEqual(REGISTRY.filter((item) => item.slot === "dock").map((item) => item.label), ["Paint", "Erase", "Events", "Walls", "More"]);
   assert.equal(TOUCH_MIN >= 44, true);
 });
 test("M1-1a caps: the bottom dock shows at most 6 slots, top-right pills at most 4 plus one overflow, and extras are reported", () => {
   const dock = dockLayout(ctx());
   assert.equal(dock.shown.length <= 6 && dock.overflow.length === 0, true);
-  const extra: Item = { id: "dock:extra", slot: "dock", label: "Extra", needs: [], when: () => true };
-  const over = dockLayout(ctx(), [...REGISTRY, extra]);
-  assert.deepEqual([over.shown.length, over.overflow.map((i) => i.id)], [6, ["dock:extra"]]);
+  const extras: Item[] = [1, 2].map((n) => ({ id: `dock:extra${n}`, slot: "dock", label: `Extra ${n}`, needs: [], when: () => true }));
+  const over = dockLayout(ctx({ caps: ["recipes", "eraseTool", "eventsTool", "wallsTool"] }), [...REGISTRY, ...extras]);
+  assert.deepEqual([over.shown.length, over.overflow.map((i) => i.id)], [6, ["dock:extra2"]]);
   const pills = pillLayout(ctx());
   assert.equal(pills.shown.length <= 4, true);
   const more: Item[] = [1, 2].map((n) => ({ id: `pill:x${n}`, slot: "pill", label: `X${n}`, needs: [], when: () => true }));
@@ -58,7 +58,7 @@ test("M1-1a when(ctx): rows hide when their when(ctx) is false, when a needed ca
   assert.equal(slotItems("drawer", ctx()).some((i) => i.id === "drawer:recipes"), true);
   assert.equal(slotItems("rail", ctx()).some((i) => i.id === "rail:lighting"), false);
   const ro = dockLayout(ctx({ readOnly: true })).shown.map((i) => i.label);
-  assert.deepEqual(ro, ["Units", "More"]);
+  assert.deepEqual(ro, ["More"]);
 });
 test("M1-1a paged radial: at most 6 wedges per ring and 2 pages, a next/back page wedge when paging, and Unit What do they do? stays on page 1", () => {
   const unit = ["Move", "Edit", "Ability", "What do they do?", "Test", "Delete"].map((label) => ({ id: label, label }));
diff --git a/tests/tools/m1-1h-chrome.test.ts b/tests/tools/m1-1h-chrome.test.ts
index eb34c6a..5c3bc61 100644
--- a/tests/tools/m1-1h-chrome.test.ts
+++ b/tests/tools/m1-1h-chrome.test.ts
@@ -45,15 +45,15 @@ test("M1-1h dock and pills: the stage draws the six dock slots from the registry
   const { host } = await open("m11hdock", DEMO, STAGE);
   const html = stageScreen(STAGE, host);
   const dock = html.slice(html.indexOf('<nav class="toolbar dock6"'), html.indexOf("</nav>", html.indexOf('<nav class="toolbar dock6"')));
-  assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
-  assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:dock:walls", "s:tool:objects", "m:units", "s:dock:move", "s:tool:more"]);
+  assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "More"]);
+  assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:tool:more"]);
   const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
   assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:map", "Map"], ["s:test", "Test"], ["m:menu", "More"]]);
   assert.equal(html.includes('data-act="s:tool:rules"'), false);
   const ro = await open("m11hro", DEMO, STAGE, true);
   const roDock = stageScreen(STAGE, ro.host);
   const roNav = roDock.slice(roDock.indexOf('<nav class="toolbar dock6"'), roDock.indexOf("</nav>", roDock.indexOf('<nav class="toolbar dock6"')));
-  assert.deepEqual([...roNav.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Units", "More"]);
+  assert.deepEqual([...roNav.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["More"]);
   const roPills = roDock.slice(roDock.indexOf('<div class="pills"'), roDock.indexOf("</div>", roDock.indexOf('<div class="pills"')));
   assert.equal(roPills.includes('aria-label="Undo"'), false);
 });
@@ -63,17 +63,15 @@ test("M1-1h dock Walls and Move: Walls opens Paint with Wall block picked and cl
   let out = await run(["s:dock:walls"], host, io);
   const html = stageScreen(STAGE, out);
   assert.ok(html.includes('data-sheet="paint"'));
-  assert.ok(/data-act="s:dock:walls" aria-pressed="true"/.test(html));
   assert.ok(/data-act="s:tool:paint" aria-pressed="false"/.test(html));
   assert.ok(/data-act="s:paint:wall-block" aria-pressed="true"/.test(html));
   out = await run(["s:dock:walls"], out, io);
   assert.equal(stageScreen(STAGE, out).includes('data-sheet="paint"'), false);
   out = await run(["s:dock:move"], out, io);
   assert.ok(stageScreen(STAGE, out).includes("Tap a unit or object to move"));
-  assert.ok(/data-act="s:dock:move" aria-pressed="true"/.test(stageScreen(STAGE, out)));
   out = await run(["s:dock:move"], out, io);
   assert.equal(stageScreen(STAGE, out).includes("Tap a unit or object to move"), false);
-  assert.deepEqual((await run(["s:tool:more", "s:more:rules"], host, io)).then, ["s:tool:rules"]);
+  assert.deepEqual((await run(["s:tool:more", "s:more:effects"], host, io)).then, ["m:effects"]);
 });
 
 test("M1-1h CN-035 Empty template: 14x18 with one empty ground layer and 252 floor cells, reader clean; first paint keeps one ground layer", () => {
diff --git a/tests/tools/m1-1k-radial.test.ts b/tests/tools/m1-1k-radial.test.ts
index c971bb5..42ed7e0 100644
--- a/tests/tools/m1-1k-radial.test.ts
+++ b/tests/tools/m1-1k-radial.test.ts
@@ -44,7 +44,7 @@ const atOf = (files: unknown, id: string): unknown => objsOf(files).find((o) =>
 test("M1-1k radialPages: at most 6 wedges a ring and 2 rings, More then Back when paging, and a pinned first action stays on page 1", () => {
   const six = radialPages(RADIAL_ACTIONS.unit, "what");
   assert.equal(six.length, 1);
-  assert.deepEqual(six[0]?.map((w) => w.label), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
+  assert.deepEqual(six[0]?.map((w) => w.label), ["What do they do?", "Move", "Details", "Test", "Remove"]);
   const many = Array.from({ length: 14 }, (_, n) => ({ id: "a" + String(n), label: "A" + String(n) }));
   const pages = radialPages([...many, { id: "what", label: "What do they do?" }], "what");
   assert.equal(pages.length, 2);
@@ -69,29 +69,30 @@ test("M1-1k tap-selected unit, object and tile open their contextual wheel; Deta
   const { host, io } = await open("m11k_a");
   let out = await run(["s:rad:open:3,4"], host, io), html = stageScreen(STAGE, out);
   assert.equal(wheel(html), "unit");
-  assert.deepEqual(wedges(html), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
+  assert.deepEqual(wedges(html), ["What do they do?", "Move", "Details", "Test", "Remove"]);
   assert.equal(html.includes('class="radial-layer"'), true);
   assert.equal(html.includes("<h2>"), false);
   out = await run(["s:rad:details"], out, io);
   assert.equal(stageScreen(STAGE, out).includes("What do they do?</button>"), true);
   out = await run(["s:close", "s:rad:open:0,8"], out, io);
-  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["What do they do?", "Move", "Edit", "Details", "Test", "Remove"]);
-  out = await run(["s:rad:edit"], out, io);
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["What do they do?", "Move", "Details", "Test", "Remove"]);
+  out = await run(["s:rad:what"], out, io);
   assert.equal(typeof out.unitId, "string");
   out = await run(["s:rad:open:4,2"], host, io);
   assert.equal(wheel(stageScreen(STAGE, out)), "object");
-  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Move", "Blocks", "Details", "Remove", "Close"]);
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Move", "Blocks", "Details", "Remove"]);
   out = await run(["s:rad:details"], out, io);
   html = stageScreen(STAGE, out);
-  assert.equal(html.includes('data-act="s:obj-move"') && html.includes('data-act="s:nudge:l"'), true);
+  assert.equal(html.includes('data-act="s:obj-move"'), false);
+  assert.equal(html.includes('data-act="s:nudge:l"'), true);
   out = await run(["s:obj-done", "s:tool:objects", "s:rad:open:2,7"], host, io);
   assert.equal(wheel(stageScreen(STAGE, out)), "tile");
-  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Add", "Paint", "Object", "Unit", "Close"]);
-  out = await run(["s:rad:add"], out, io);
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Object", "Unit"]);
+  out = await run(["s:rad:unit"], out, io);
   assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
-  out = await run(["s:close", "s:rad:open:2,7", "s:rad:paint"], out, io);
-  assert.equal(stageScreen(STAGE, out).includes('data-sheet="paint"'), true);
-  out = await run(["s:tool:paint", "s:rad:open:2,7", "s:rad:close"], out, io);
+  out = await run(["s:close", "s:rad:open:2,7", "s:rad:object"], out, io);
+  assert.equal(stageScreen(STAGE, out).includes('data-sheet="objects"'), true);
+  out = await run(["s:tool:objects", "s:rad:open:2,7", "s:rad:close"], out, io);
   assert.equal(wheel(stageScreen(STAGE, out)), null);
   out = await run(["s:cell:2,7"], out, io);
   assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
@@ -103,7 +104,7 @@ test("M1-1k tap-selected unit, object and tile open their contextual wheel; Deta
 test("M1-1k object Turn / Facing cycles the stored facing as one undoable edit, and Remove can be undone", async () => {
   const { host, io } = await open("m11k_turn", FACED);
   let out = await run(["s:rad:open:3,6"], host, io);
-  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Turn / Facing", "Move", "Blocks", "Details", "Remove", "Close"]);
+  assert.deepEqual(wedges(stageScreen(STAGE, out)), ["Turn / Facing", "Move", "Blocks", "Details", "Remove"]);
   const seen: unknown[] = [];
   for (let n = 0; n < 4; n += 1) {
     out = await run(["s:rad:turn"], out, io);
diff --git a/tests/tools/m1-1m-dock-studios-bugs.test.ts b/tests/tools/m1-1m-dock-studios-bugs.test.ts
new file mode 100644
index 0000000..0cda5dd
--- /dev/null
+++ b/tests/tools/m1-1m-dock-studios-bugs.test.ts
@@ -0,0 +1,84 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { chipPicture, loadPictures } from "../../tools/maker/map-pictures.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, friendlyName, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
+import { setStarter } from "../../tools/maker/starter.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { moreSheet, STUDIO_GROUPS } from "../../tools/maker/tool-bar.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001";
+const EMPTY_STAGE = "stage_01JDEM00000000000000000003";
+const EMPTY_MAP = "maps/map_01JDEM00000000000000000002.json";
+const NOW = "2026-12-22T00:00:00.000Z";
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
+}));
+const readBytes = (at: string, base = ""): Record<string, Uint8Array> => Object.assign({}, ...readdirSync(at).map((name) => {
+  const path = join(at, name), next = base === "" ? name : `${base}/${name}`;
+  return statSync(path).isDirectory() ? readBytes(path, next) : name.endsWith(".png") ? { [next]: new Uint8Array(readFileSync(path)) } : {};
+}));
+const DEMO = readDir(join(root, "data/templates/demo.tileproj"));
+const DEMO_BYTES = readBytes(join(root, "data/templates/demo.tileproj"));
+const EMPTY = readDir(join(root, "data/templates/empty.tileproj"));
+
+test("M1-1m progressive More Studios launcher: flat Effects card for 1-3 live, 4 permanent group buckets when 4+ live", () => {
+  const flat = moreSheet();
+  assert.equal(flat.includes("Effects"), true);
+  assert.equal(flat.includes("eyebrow"), false);
+  const grouped = moreSheet(["bakeSketchbook", "combatRoom", "sceneDirector", "mods"]);
+  assert.deepEqual([...grouped.matchAll(/<p class="eyebrow">([^<]+)<\/p>/g)].map((m) => (m[1] ?? "").replace(/&amp;/g, "&")), [...STUDIO_GROUPS]);
+});
+
+test("M1-1m friendlyName humanizes slugs and applies to Object radial hub and placedSheet", async () => {
+  assert.equal(friendlyName("house-red-32"), "House Red");
+  assert.equal(friendlyName("oak_tree_32"), "Oak Tree");
+  assert.equal(friendlyName("House Red"), "House Red");
+  const parsed = parseProject(DEMO);
+  assert.equal(parsed.ok, true);
+  if (!parsed.ok) return;
+  const io = { store: memoryStore(), id: "m11m_name", now: NOW };
+  for (const [p, body] of Object.entries(DEMO)) await io.store.write(`${prefix(io.id)}${p}`, body);
+  bindStage(STAGE, io.id);
+  const host: Host = { files: DEMO, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
+  const rad = await stageClick("s:rad:open:3,6", STAGE, host, io);
+  assert.match(stageScreen(STAGE, rad), /<span class="radial-hub">House Red<\/span>/);
+  const det = await stageClick("s:rad:details", STAGE, rad, io);
+  assert.match(stageScreen(STAGE, det), /<h2>House Red/);
+});
+
+test("M1-1m blank Empty project Paint swatches preview starter ground tileset without mutating stored data (Law 10)", async () => {
+  setStarter(DEMO, DEMO_BYTES);
+  const store = memoryStore();
+  const folder = prefix("m11m_empty");
+  for (const [p, body] of Object.entries(EMPTY)) await store.write(folder + p, body);
+  const before = EMPTY[EMPTY_MAP];
+  const loaded = await loadPictures(store, folder, EMPTY, () => "blob:test-ground");
+  assert.equal(loaded > 0, true);
+  const parsed = parseProject(EMPTY);
+  assert.equal(parsed.ok, true);
+  if (!parsed.ok) return;
+  const map = parsed.files[EMPTY_MAP] as Record<string, unknown>;
+  assert.match(chipPicture(parsed.files, map, "floor"), /class="sw"/);
+  assert.match(chipPicture(parsed.files, map, "water"), /class="sw"/);
+  assert.match(chipPicture(parsed.files, map, "wall-block"), /class="sw"/);
+  assert.equal(EMPTY[EMPTY_MAP], before);
+  bindStage(EMPTY_STAGE, "m11m_empty");
+  const host: Host = { files: EMPTY, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
+  const opened = await stageClick("s:tool:paint", EMPTY_STAGE, host, { store, id: "m11m_empty", now: NOW });
+  assert.match(stageScreen(EMPTY_STAGE, opened), /<i class="sw"/);
+});
+
+test("M1-1m CSS regressions: bottom-anchored toast clear of Back and cell selection stacking keeps House sprite intact", () => {
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  assert.match(css, /\.toast\.above \{ top: auto; bottom: calc\(16px \+ env\(safe-area-inset-bottom\)\); z-index: 6; \}/);
+  assert.match(css, /button:active:not\(:disabled\):not\(\.cell\)/);
+  assert.match(css, /\.toolbar\.dock6 \{ grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax\(0, 1fr\);/);
+  assert.match(css, /\.cell \.pic \{ left: -1px; z-index: 0; \}/);
+  assert.match(css, /\.cell\.on::after \{[^}]*z-index: 2;/);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index df3a5d9..bbaf974 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -18,7 +18,7 @@
 .badge { display: inline-flex; padding: 3px 9px; border-radius: 999px; border: 1.5px solid var(--warn-line); background: var(--warn-soft); color: var(--warn); font-size: 0.78rem; font-weight: 800; }
 .banner { margin: 0; padding: 12px; border-radius: var(--radius); background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--warn); font-weight: 700; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
 .banner.bad { background: var(--danger-soft); border-color: var(--danger-line); color: var(--danger); }
-.toast { position: fixed; left: 16px; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-radius: 14px; background: var(--ink); color: var(--bg); font-weight: 650; }
+.toast { position: fixed; z-index: 6; left: 16px; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-radius: 14px; background: var(--ink); color: var(--bg); font-weight: 650; touch-action: none; }
 .toast .btn { background: transparent; color: var(--bg); border-color: transparent; }
 .scrim { position: fixed; inset: 0; z-index: 5; background: var(--scrim); display: flex; align-items: flex-end; justify-content: center; }
 .sheet { width: min(390px, 100%); max-height: 85vh; overflow: auto; background: var(--surface); color: var(--ink); border-radius: 16px 16px 12px 12px; box-shadow: var(--sheet-shadow); padding: 16px; display: flex; flex-direction: column; gap: 10px; }
@@ -41,18 +41,18 @@ input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border
 }
 .topbar.wrap { flex-wrap: wrap; } .topbar.wrap h1 { flex: 1 1 auto; min-width: 8.5rem; max-width: 100%; } .stage-row { width: 100%; min-height: 48px; flex: none; } .grid { display: grid; width: max-content; }
 .cell { position: relative; box-sizing: border-box; width: 48px; height: 48px; min-width: 48px; min-height: 48px; padding: 2px; border: 1px solid var(--line); color: var(--ink); font-size: 11px; font-weight: 700; line-height: 1.1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
-.grid.off .cell { border-color: transparent; } .cell.on { outline: 3px solid var(--accent); outline-offset: -3px; } .t-floor { background: var(--surface); } .t-water { background: var(--accent-soft); } .t-wall { background: var(--line); } .t-other { background: var(--surface-2); }
+.grid.off .cell { border-color: transparent; } .cell.on { outline: none; } .cell.on::after { content: ""; position: absolute; inset: 0; border: 3px solid var(--accent); pointer-events: none; z-index: 2; } .t-floor { background: var(--surface); } .t-water { background: var(--accent-soft); } .t-wall { background: var(--line); } .t-other { background: var(--surface-2); }
 .cell .who, .cell .pill { font-size: 10px; font-weight: 800; } .pill { border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); padding: 1px 3px; }
 .cell .who.token { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 999px; border: 2px solid var(--surface); box-shadow: var(--shadow); font-size: 11px; line-height: 1; }
 .cell .who.token.you { background: var(--accent); color: var(--accent-ink); }
 .cell .who.token.foe { background: var(--danger); color: var(--accent-ink); }
 .cell .who.token.npc { background: var(--warn-soft); color: var(--warn); border-color: var(--warn-line); }
-.cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
+.cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; z-index: 0; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
 .cell .star { position: absolute; top: 0; left: 1px; font-size: 10px; font-weight: 800; line-height: 1.2; color: var(--ink); background: var(--surface); }
 .ability { max-width: 100%; }
 .ability summary { min-height: 48px; max-width: 100%; display: block; }
 details.ability:not([open]) > :not(summary) { display: none; }
-.toast.above { top: 16px; bottom: auto; z-index: 6; }
+.toast.above { top: auto; bottom: calc(16px + env(safe-area-inset-bottom)); z-index: 6; }
 .dock { display: flex; flex-direction: column; gap: 8px; padding: 8px 16px calc(8px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 1px solid var(--line); }
 .chip { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 6px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--ink); font-size: 0.78rem; font-weight: 600; }
 input.knob { box-sizing: border-box; display: block; width: 100%; height: 48px; min-height: 48px; min-width: 48px; accent-color: var(--accent); }
@@ -113,7 +113,7 @@ button.card.ability-add .grow { min-width: 0; overflow: hidden; } button.card.ab
 .chips { display: flex; flex-wrap: wrap; gap: 8px; }
 .list-row.danger, .list-row.danger > .ico { color: var(--danger); }
 .app:has(.toolbar) .toast:not(.above) { bottom: calc(84px + env(safe-area-inset-bottom)); }
-.app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
+.app:has(.tool-sheet) .toast:not(.above) { top: auto; bottom: calc(84px + env(safe-area-inset-bottom)); }
 .cell.pic-on { background: none; } .cell.pic-on > span:not([class]) { display: none; }
 i.sw { image-rendering: pixelated; }
 .cell .tall.obj { z-index: 1; } .cell[data-obj] { box-shadow: inset 0 0 0 2px var(--accent-soft); } .cell[data-ghost="ok"] { box-shadow: inset 0 0 0 3px var(--accent); } .cell[data-ghost="bad"] { box-shadow: inset 0 0 0 3px var(--danger); } .pad { display: flex; gap: 8px; } .sub.bad { color: var(--danger); }
@@ -124,7 +124,7 @@ i.sw { image-rendering: pixelated; }
 .chip-row .sw { width: 20px; height: 20px; }
 /* M1-1a stability-first responsiveness: no double-tap zoom delay on controls, and pressed feedback. */
 html, body, button { touch-action: manipulation; }
-button:active:not(:disabled) { filter: brightness(0.94); }
+button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 /* M1-1a Studio Sheet shell: full-screen 390x844 sheet in the calm r62 look, with a 44 px Back to Stage target. */
 .studio-scrim { padding: 0; align-items: stretch; }
 .sheet.studio { width: 100%; max-width: none; height: 100dvh; max-height: 100dvh; border-radius: 0; display: flex; flex-direction: column; overflow: auto; }
@@ -136,7 +136,7 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .pill-split .pill-btn { border: 0; border-radius: 0; box-shadow: none; background: transparent; }
 .pill-split .pill-btn + .pill-btn { border-left: 1px solid var(--line); }
 /* M1-1h live chrome: 6-slot Toy-Box bottom dock and calm top-right pills, 44 px targets, no overflow at 360-390 px. Recentre sits top-left under the pills, clear of the painting Done chip. */
-.toolbar.dock6 { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; padding: 8px 6px calc(10px + env(safe-area-inset-bottom)); background: linear-gradient(var(--toy-top), var(--toy-bottom)); border-top: 2px solid var(--toy-line); box-shadow: 0 -2px 0 var(--toy-lip); }
+.toolbar.dock6 { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 6px; padding: 8px 6px calc(10px + env(safe-area-inset-bottom)); background: linear-gradient(var(--toy-top), var(--toy-bottom)); border-top: 2px solid var(--toy-line); box-shadow: 0 -2px 0 var(--toy-lip); }
 .dock6 .tool { min-height: 56px; min-width: 44px; padding: 0 2px; color: var(--toy-line); border: 2px solid var(--toy-line); background: var(--toy-face); box-shadow: 0 3px 0 var(--toy-lip); font-size: 0.7rem; }
 .dock6 .tool > span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
 .dock6 .tool:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 0 0 var(--toy-lip); }
diff --git a/tools/maker/chrome.ts b/tools/maker/chrome.ts
index 6746b4c..cc90c61 100644
--- a/tools/maker/chrome.ts
+++ b/tools/maker/chrome.ts
@@ -3,8 +3,9 @@ import { dockLayout, pillLayout, type ShellCtx } from "./registry.ts";
 /** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
 export type DockHost = { readonly open: string | null; readonly readOnly: boolean; readonly walls: boolean; readonly moving: boolean };
 export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean; readonly canRedo?: boolean };
-const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:walls": "wall", "dock:objects": "objects", "dock:units": "units", "dock:move": "move", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
-const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:walls": "s:dock:walls", "dock:objects": "s:tool:objects", "dock:units": "m:units", "dock:move": "s:dock:move", "dock:more": "s:tool:more" };
+export const DOCK_CAPS: readonly string[] = [];
+const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:erase": "close", "dock:events": "rules", "dock:walls": "wall", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
+const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:erase": "s:tool:erase", "dock:events": "s:tool:events", "dock:walls": "s:dock:walls", "dock:more": "s:tool:more" };
 const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
 const NO_TOOL = "";
 const MORE_DOCK = "s:tool:more", MORE_PILL = "m:menu";
@@ -15,9 +16,9 @@ const glyph = (id: string): string => {
 const pressed = (on: boolean): string => 'aria-pressed="' + (on ? "true" : "false") + '"';
 /** The bottom dock keeps the toolbar class and the s:tool:* actions, so every existing tool path and the pinned smoke still find it. */
 export function dockBar(host: DockHost): string {
-  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
+  const ctx: ShellCtx = { readOnly: host.readOnly, caps: DOCK_CAPS, selection: "none" };
   const items = dockLayout(ctx).shown.map((item) => {
-    const act = DOCK_ACT[item.id] ?? MORE_DOCK, edit = item.id === "dock:paint" || item.id === "dock:walls" || item.id === "dock:objects" || item.id === "dock:move";
+    const act = DOCK_ACT[item.id] ?? MORE_DOCK, edit = item.id !== "dock:more";
     const on = item.id === "dock:walls" ? host.walls : item.id === "dock:move" ? host.moving : item.id === "dock:paint" ? host.open === "paint" && !host.walls : act === "s:tool:" + (host.open ?? NO_TOOL);
     const off = host.readOnly && edit ? " disabled" : "";
     return '<button type="button" class="tool" data-act="' + act + '" ' + pressed(on) + off + ">" + glyph(item.id) + "<span>" + item.label + "</span></button>";
diff --git a/tools/maker/game-menu.ts b/tools/maker/game-menu.ts
index 46e8031..85b1390 100644
--- a/tools/maker/game-menu.ts
+++ b/tools/maker/game-menu.ts
@@ -28,7 +28,7 @@ export function gameMenu(host: MenuHost): string {
   const reason = "Made with a newer TileEngine. Open only.";
   const save = host.readOnly ? `<button type="button" class="list-row" disabled title="${esc(reason)}">${icon("save")}<span class="grow">Save</span>${icon("chevron")}</button>` : row("save", "save", "Save", host.dirty ? "Unsaved" : "Saved");
   const cont = host.resume ? `<button type="button" class="btn ghost" data-act="continue">Continue</button>` : "";
-  const rows = [row("m:switch", "stages", "Stages & maps", count(host.stages, "stage", "stages")), row("m:units", "units", "Units", String(host.units)), row("m:effects", "effects", "Effects", String(host.effects)), row("m:levels", "levels", "Levels & XP", ""), row("m:settings", "grid", "Project Settings", ""), host.budgets, host.build, save, row("m:games", "games", "My games", "")];
+  const rows = [row("m:switch", "stages", "Stages & maps", count(host.stages, "stage", "stages")), row("m:units", "units", "Units", String(host.units)), row("m:levels", "levels", "Levels & XP", ""), row("m:settings", "grid", "Project Settings", ""), host.budgets, host.build, save, row("m:games", "games", "My games", "")];
   return modal("game-menu", `${head(host.name)}${rows.join("")}${cont}`);
 }
 export function stageSwitcher(rows: readonly { readonly id: string; readonly name: string }[], current: string, readOnly: boolean, tail: string): string {
@@ -38,7 +38,8 @@ export function stageSwitcher(rows: readonly { readonly id: string; readonly nam
     const more = readOnly ? "" : `<button type="button" class="btn icon" data-act="r:menu:stage:${esc(item.id)}" aria-label="Menu ${esc(item.name)}">${icon("more")}</button>`;
     return `<div class="pair">${pick}${more}</div>`;
   });
-  return `<div class="scrim studio-scrim" data-sheet="stage-switcher">${studioShell("stages", "m:close", "Stages & maps", `<p class="eyebrow">Stages</p>${items.join("")}${tail}`)}</div>`;
+  const active = readOnly ? "" : `<p class="eyebrow">This stage</p><div class="map-acts"><button type="button" class="btn ghost" data-act="s:more:rename">${icon("edit")}Rename</button><button type="button" class="btn ghost" data-act="s:more:resize">${icon("resize")}Resize</button><button type="button" class="btn danger" data-act="s:more:fresh">Start new</button></div>`;
+  return `<div class="scrim studio-scrim" data-sheet="stage-switcher">${studioShell("stages", "m:close", "Stages & maps", `<p class="eyebrow">Stages</p>${items.join("")}${active}${tail}`)}</div>`;
 }
 export function sectionSheet(name: MenuView, body: string): string {
   if (name === "units" || name === "effects") {
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index f8733f5..a967c39 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -583,7 +583,29 @@ document.querySelector("#app")?.addEventListener("wheel", (ev) => {
   const box = got.body.getBoundingClientRect(), cam = cameraFor((state.current ?? NO_KEY) + "/" + (state.stageId ?? NO_KEY), got.view);
   showCam(got.grid, zoomAt(cam, Math.exp(-w.deltaY / 400), w.clientX - box.left, w.clientY - box.top, got.view));
 }, { passive: false });
-const CLEAN_TAP_PX = 12;
+const CLEAN_TAP_PX = 12, TOAST_SWIPE_PX = 28;
+let toastDrag: { id: number; x: number; y: number } | null = null;
+function toastPointer(ev: PointerEvent): void {
+  if (ev.type === "pointerdown") {
+    if (state.toast === null || !(ev.target instanceof Element) || ev.target.closest(".toast") === null || ev.target.closest("[data-act='undo']") !== null) return;
+    toastDrag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
+    return;
+  }
+  if (toastDrag === null || ev.pointerId !== toastDrag.id) return;
+  if (ev.type === "pointermove" && Math.hypot(ev.clientX - toastDrag.x, ev.clientY - toastDrag.y) >= TOAST_SWIPE_PX) {
+    toastDrag = null;
+    window.clearTimeout(timer);
+    state.toast = null;
+    state.undo = null;
+    swallowClick = true;
+    paint();
+    return;
+  }
+  if (ev.type !== "pointermove") {
+    toastDrag = null;
+  }
+}
+for (const kind of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) document.addEventListener(kind, (ev) => toastPointer(ev as PointerEvent), true);
 const board = { ids: new Set<number>(), x: 0, y: 0, dirty: false };
 const track = (ev: Event): void => {
   const p = ev as PointerEvent;
@@ -647,7 +669,9 @@ document.addEventListener("click", (ev) => {
     swallowClick = false;
     return;
   }
+  const inToast = ev.target instanceof Element && ev.target.closest(".toast") !== null;
   const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null, act = node === null ? null : node.getAttribute("data-act");
+  if (inToast && act !== "undo") return;
   if (act === "s:recentre") {
     dropCamera();
     mapShut();
diff --git a/tools/maker/map-pictures.ts b/tools/maker/map-pictures.ts
index aac79d3..a9f933d 100644
--- a/tools/maker/map-pictures.ts
+++ b/tools/maker/map-pictures.ts
@@ -8,7 +8,7 @@ import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
 import { readPicture } from "../play-stage/picture.ts";
 import { parseProject } from "./project-files.ts";
 import type { MakerStore } from "./store.ts";
-import { starterIds, starterEmpty, starterKept, starterMetaIn, starterUrl } from "./starter.ts";
+import { starterGroundId, starterIds, starterEmpty, starterKept, starterMetaIn, starterUrl } from "./starter.ts";
 type Obj = Record<string, unknown>;
 /** No ground tileset on the map: chips keep their tone fill. */
 const NO_TILESET = "";
@@ -57,7 +57,7 @@ export function cellPictures(files: ProjectFiles, map: Obj, c: number, r: number
 }
 /** A Paint chip's swatch in a tileset game (UX U4): the type's full tile (mask 255, frame 0) at 28 px. "" when the ground layer has no loaded tileset or no cell for the type: the chip keeps its tone fill. */
 export function chipPicture(files: ProjectFiles, map: Obj, type: string): string {
-  const id = layersOf(map).find((layer) => layer.tileset !== null)?.tileset ?? NO_TILESET, bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : (Object.hasOwn(bag, id) ? undefined : starterMetaIn(files, id));
+  const raw = layersOf(map).find((layer) => layer.tileset !== null)?.tileset, id = raw ?? (starterGroundId(files) || NO_TILESET), bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id);
   const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
   return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
 }
diff --git a/tools/maker/radial.ts b/tools/maker/radial.ts
index 008f91b..65710c9 100644
--- a/tools/maker/radial.ts
+++ b/tools/maker/radial.ts
@@ -14,9 +14,9 @@ const NO_PAGE: readonly Wedge[] = [];
 export const WEDGE = 58, RADIAL_REACH = 92, EDGE_PAD = 4, DOCK_H = 80;
 /** M1-1k static radial registry: one action list per tap-selected kind. Part 2 and Part 3 add actions here; the wheel itself never changes. */
 export const RADIAL_ACTIONS: Readonly<Record<RadialKind, readonly RadialAction[]>> = {
-  unit: [{ id: "what", label: "What do they do?" }, { id: "move", label: "Move" }, { id: "edit", label: "Edit" }, { id: "details", label: "Details" }, { id: "try", label: "Test" }, { id: "remove", label: "Remove" }],
-  object: [{ id: "turn", label: "Turn / Facing" }, { id: "move", label: "Move" }, { id: "blocks", label: "Blocks" }, { id: "details", label: "Details" }, { id: "remove", label: "Remove" }, { id: "close", label: "Close" }],
-  tile: [{ id: "add", label: "Add" }, { id: "paint", label: "Paint" }, { id: "object", label: "Object" }, { id: "unit", label: "Unit" }, { id: "close", label: "Close" }],
+  unit: [{ id: "what", label: "What do they do?" }, { id: "move", label: "Move" }, { id: "details", label: "Details" }, { id: "try", label: "Test" }, { id: "remove", label: "Remove" }],
+  object: [{ id: "turn", label: "Turn / Facing" }, { id: "move", label: "Move" }, { id: "blocks", label: "Blocks" }, { id: "details", label: "Details" }, { id: "remove", label: "Remove" }],
+  tile: [{ id: "object", label: "Object" }, { id: "unit", label: "Unit" }],
 };
 /** M1-1k: the hard 6x2 radial cap from the M1-1a registry (at most 6 wedges a ring, 2 rings), with plain More / Back page wedges. */
 export function radialPages(items: readonly RadialAction[], first: string | null = null): readonly (readonly Wedge[])[] {
diff --git a/tools/maker/registry.ts b/tools/maker/registry.ts
index b3827ee..1bbe020 100644
--- a/tools/maker/registry.ts
+++ b/tools/maker/registry.ts
@@ -11,8 +11,8 @@ const on = (kind: SelKind) => (ctx: ShellCtx): boolean => ctx.selection === kind
 const row = (id: string, slot: Slot, label: string, needs: readonly string[] = [], when: (ctx: ShellCtx) => boolean = always): Item => ({ id, slot, label, needs, when });
 /** Every Maker control has exactly one home. Rows for later slices (Walls, Move, lenses, radial wedges) are declared here and shown by the slice that mounts them. */
 export const REGISTRY: readonly Item[] = [
-  row("dock:paint", "dock", "Paint", [], editable), row("dock:walls", "dock", "Walls", [], editable), row("dock:objects", "dock", "Objects", [], editable),
-  row("dock:units", "dock", "Units"), row("dock:move", "dock", "Move", [], editable), row("dock:more", "dock", "More"),
+  row("dock:paint", "dock", "Paint", [], editable), row("dock:erase", "dock", "Erase", ["eraseTool"], editable), row("dock:events", "dock", "Events", ["eventsTool"], editable),
+  row("dock:walls", "dock", "Walls", ["wallsTool"], editable), row("dock:more", "dock", "More"),
   row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:rules", "rail", "Stage Rules"), row("rail:view", "rail", "View & Art"), row("rail:hud", "rail", "Game UI", ["hudKit"]),
   row("drawer:terrain", "drawer", "Terrain"), row("drawer:props", "drawer", "Props"), row("drawer:recipes", "drawer", "Recipes", ["recipes"]), row("drawer:units", "drawer", "Units"), row("drawer:links", "drawer", "Links"),
   row("pill:undo", "pill", "Undo", [], editable), row("pill:map", "pill", "Map"), row("pill:play", "pill", "Play"), row("pill:more", "pill", "More"),
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 3ed631a..a66e16f 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -5,7 +5,7 @@ import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
 import { retile } from "../../src/editor/stage/retile.ts";
 import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
 import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
-import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/editor/stage/sheet.ts";
+import { closedType, sheetRows, typeLabel } from "../../src/editor/stage/sheet.ts";
 import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
 import { canUndo } from "../../src/editor/stage/undo.ts";
 import { canRedo, recordEdit, redoEdit, undoEdit, type Edit } from "./commands.ts";
@@ -183,7 +183,13 @@ const PLACE_BLOCKS = false;
 const NUDGE: Readonly<Record<string, readonly [number, number]>> = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
 const CANT = "Can't stand here";
 /** Law 12 (QA F4a item 18): More's Resize row shows no size when the map has none. */
-const SIZE_UNKNOWN = "";
+const OBJECT_LABEL = "Object", SLUG_RE = /^[a-z0-9]+(?:[-_][a-z0-9]+)+$/, SIZE_RE = /(?:[-_])(?:16|24|32|48|64)$/i;
+/** M1-1m: humanize slug object names (e.g. house-red-32 -> House Red) while leaving readable labels intact. */
+export function friendlyName(raw: string): string {
+  const text = raw.trim();
+  if (text === "" || !SLUG_RE.test(text)) return text === "" ? OBJECT_LABEL : text;
+  return text.replace(SIZE_RE, "").split(/[-_]+/).filter((part) => part !== "").map((part) => part.slice(0, 1).toUpperCase() + part.slice(1)).join(" ");
+}
 /** Law 12: with no art picked there is no name, and footprintFor gives the 1 x 1 user-art default. */
 const NO_NAME = "";
 function tileOf(got: Got): TileSize {
@@ -225,13 +231,16 @@ function faceRow(got: Got, row: Placed): string {
   const opts = faces.filter(([f]) => f === cur || objectDrawnFacing(clips, f)).map(([f, word]) => `<button type="button" class="seg-opt" aria-pressed="${f === cur}" aria-label="Facing: ${word}"${f === cur ? "" : ` data-act="s:obj-face:${f}"`}><span>${word}</span></button>`).join("");
   return `<div class="seg-row"><span class="seg-label">Facing</span><span class="seg" role="group">${opts}</span></div>`;
 }
+function objectTitle(got: Got, row: Placed, art: readonly Chip[] = objectArt(got)): string {
+  const cid = row.recipe !== null ? `${RECIPE_CHIP_PREFIX}${row.recipe.ref}` : row.assetId ?? NO_NAME;
+  const meta = row.assetId === null ? undefined : assetsOf(got)[row.assetId], named = isObj(meta) && typeof meta["name"] === "string" ? meta["name"] : undefined;
+  const fallback = row.recipe !== null ? row.recipe.ref : named ?? row.assetId ?? NO_NAME;
+  return friendlyName(art.find((chip) => chip.id === cid)?.label ?? fallback);
+}
 function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
   if (row !== null) {
-    const cid = row.recipe !== null ? `${RECIPE_CHIP_PREFIX}${row.recipe.ref}` : row.assetId ?? NO_NAME;
-    const meta = row.assetId === null ? undefined : assetsOf(got)[row.assetId], named = isObj(meta) && typeof meta["name"] === "string" ? meta["name"] : undefined;
-    const fallback = row.recipe !== null ? row.recipe.ref : named ?? row.assetId ?? NO_NAME;
-    return placedSheet(art.find((chip) => chip.id === cid)?.label ?? fallback, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row));
+    return placedSheet(objectTitle(got, row, art), row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row));
   }
   return objectsSheet(sess.aim, others, art, sess.art, "");
 }
@@ -301,8 +310,7 @@ function toolHtml(got: Got, host: Host, others: boolean): string {
   }
   if (sess.tool === "objects") return objectsHtml(got, others);
   if (sess.tool !== "more") return "";
-  const cols = got.map["cols"], rows = got.map["rows"], size = typeof cols === "number" && typeof rows === "number" ? `${cols}×${rows}` : SIZE_UNKNOWN;
-  return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size, readOnly: host.readOnly });
+  return moreSheet();
 }
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
 /** M1-1c: the selection for a tapped cell: the unit standing there, else the object covering it, else the tile. */
@@ -410,14 +418,12 @@ export function stageScreen(stageId: string, host: Host): string {
   const bar = `<button type="button" class="stage-pill" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button>`;
   const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
   const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
-  const rows = sheetRows(got.slice, mark !== null);
-  const group = (title: SheetRow["group"]): string => { const mine = rows.filter((row) => row.group === title); return mine.length === 0 || cell === null ? "" : `<p class="sub">${title}</p>${mine.map((row) => `<button type="button" class="pick" data-act="s:type:${esc(row.id)}" aria-pressed="${tileId(got.map, cell.c, cell.r) === row.id ? "true" : "false"}">${esc(row.label)}</button>`).join("")}`; };
   const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
   const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
   const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
   const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
   const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
-  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
+  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
   const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}${seg("Simple blocks", sess.simple, "s:simple")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
   const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
   const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
@@ -501,7 +507,7 @@ function moreRow(name: string, stageId: string, host: Host): StageOut {
   const got = bundle(host.files, stageId);
   const mapId = "error" in got || typeof got.stage["mapRef"] !== "string" ? "" : got.stage["mapRef"];
   if (name === "resize" && mapId === "") return { ...kept(host), banner: "Can't open this map" };
-  const rows: Record<string, readonly string[]> = { rules: ["s:tool:rules"], art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
+  const rows: Record<string, readonly string[]> = { effects: ["m:effects"], art: ["b:open"], fresh: ["m:close", "s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
   const then = rows[name];
   return then === undefined ? kept(host) : { ...kept(host), then };
 }
@@ -561,7 +567,7 @@ function radialActions(got: Got, placed: readonly Mark[], rad: Radial): RadialAc
   return RADIAL_ACTIONS[rad.who].filter((a) => {
     if (["unit"].includes(rad.who) && a.id === "what" && mark !== null && !["npc"].includes(mark.list)) return mark.id !== "";
     if (["unit"].includes(rad.who) && a.id === "what") return mark !== null && ["npc"].includes(mark.list);
-    if (["unit"].includes(rad.who) && (a.id === "edit" || a.id === "try")) return mark !== null && mark.id !== "" && (a.id === "edit" || stageFor(got.parsed, mark.id) !== null);
+    if (["unit"].includes(rad.who) && a.id === "try") return mark !== null && mark.id !== "" && stageFor(got.parsed, mark.id) !== null;
     return !(["object"].includes(rad.who) && a.id === "turn") || (row !== null && nextFacing(got, row) !== null);
   });
 }
@@ -569,7 +575,7 @@ function radialActions(got: Got, placed: readonly Mark[], rad: Radial): RadialAc
 function radialView(got: Got, placed: readonly Mark[], host: Host): string {
   const rad = sess.radial;
   if (rad === null || host.readOnly || !stageRadialTap() || sess.sheet !== null || sess.ask !== null || sess.pick !== null || sess.link !== null || sess.tool !== null) return "";
-  const mark = placed.find((item) => same(item, rad.cell)) ?? null, title = ["unit"].includes(rad.who) && mark !== null ? mark.name : ["object"].includes(rad.who) ? "Object" : "Tile " + String(rad.cell.c) + "," + String(rad.cell.r);
+  const mark = placed.find((item) => same(item, rad.cell)) ?? null, obj = rad.index === null ? null : placedRows(got.map, tileOf(got)).find((item) => item.index === rad.index) ?? null, title = ["unit"].includes(rad.who) && mark !== null ? mark.name : ["object"].includes(rad.who) ? (obj === null ? OBJECT_LABEL : objectTitle(got, obj)) : "Tile " + String(rad.cell.c) + "," + String(rad.cell.r);
   return radialHtml({ who: rad.who, at: String(rad.cell.c) + "," + String(rad.cell.r), title, actions: radialActions(got, placed, rad), first: ["unit"].includes(rad.who) ? "what" : null, page: rad.page });
 }
 function openRadial(got: Got, placed: readonly Mark[], cell: Cell): void {
@@ -626,7 +632,7 @@ async function radialDo(what: string, got: Got, placed: readonly Mark[], stageId
   }
   sess.sheet = rad.cell;
   const mark = placed.find((item) => same(item, rad.cell)) ?? null;
-  const unitAct: Readonly<Record<string, string>> = { what: mark !== null && ["npc"].includes(mark.list) ? "s:ask" : "s:edit", move: "s:move", edit: "s:edit", try: "s:try", remove: "s:delete" }, act = unitAct[what];
+  const unitAct: Readonly<Record<string, string>> = { what: mark !== null && ["npc"].includes(mark.list) ? "s:ask" : "s:edit", move: "s:move", try: "s:try", remove: "s:delete" }, act = unitAct[what];
   if (!["unit"].includes(rad.who) || act === undefined) {
     sess.sheet = null;
     return kept(host);
diff --git a/tools/maker/starter.ts b/tools/maker/starter.ts
index 0d5e247..28b06fa 100644
--- a/tools/maker/starter.ts
+++ b/tools/maker/starter.ts
@@ -92,6 +92,13 @@ export async function starterBytes(store: MakerStore, folder: string, files: Doc
   }
   return out;
 }
+/** Starter ground tileset id for Empty projects before the first paint stroke (read-only preview). */
+export function starterGroundId(files: Readonly<Record<string, unknown>>): string {
+  if (!starterEmpty(files)) return NO_TEXT;
+  const demoMap = Object.keys(docs).filter((p) => p.startsWith("maps/")).map((p) => parse(docs[p])).find((m) => m !== null);
+  const ground = demoMap === undefined || demoMap === null || !Array.isArray(demoMap["layers"]) ? null : demoMap["layers"].find((l) => isObj(l) && typeof l["tileset"] === "string");
+  return isObj(ground) && typeof ground["tileset"] === "string" ? ground["tileset"] : NO_TEXT;
+}
 /** First paint in an Empty project with no ground tileset: copy the starter tileset meta and give the map its ground layer. */
 export function starterGround(files: DocText, map: Obj): { readonly files: DocText; readonly map: Obj } {
   const demoMap = Object.keys(docs).filter((p) => p.startsWith("maps/")).map((p) => parse(docs[p])).find((m) => m !== null);
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 8cf3874..91eb63b 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -10,7 +10,21 @@ const esc = (t: string): string => [...t].map((ch) => {
 export type Tool = "paint" | "objects" | "rules" | "more";
 export type LinkKind = keyof typeof LINK_LABEL;
 export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
-export type MoreHost = { readonly gridOn: boolean; readonly simple: boolean; readonly size: string; readonly readOnly: boolean };
+export type StudioGroup = "Art & Sprites" | "Effects & Combat" | "Scenes, Story & Game UI" | "Share & Extend";
+export type StudioEntry = { readonly id: string; readonly group: StudioGroup; readonly label: string; readonly glyph: IconName; readonly needs: readonly string[] };
+export const STUDIO_GROUPS: readonly StudioGroup[] = ["Art & Sprites", "Effects & Combat", "Scenes, Story & Game UI", "Share & Extend"];
+export const STUDIO_CAPS: readonly string[] = [];
+export const STUDIOS: readonly StudioEntry[] = [
+  { id: "bakeSketchbook", group: "Art & Sprites", label: "Bake Sketchbook", glyph: "image", needs: ["bakeSketchbook"] },
+  { id: "spriteFitter", group: "Art & Sprites", label: "Sprite Fitter", glyph: "image", needs: ["spriteFitter"] },
+  { id: "animStudio", group: "Art & Sprites", label: "Character & Animation Studio", glyph: "units", needs: ["animStudio"] },
+  { id: "effects", group: "Effects & Combat", label: "Effects", glyph: "effects", needs: [] },
+  { id: "combatRoom", group: "Effects & Combat", label: "Combat Test Realm", glyph: "play", needs: ["combatRoom"] },
+  { id: "sceneDirector", group: "Scenes, Story & Game UI", label: "Scene / Cutscene Director", glyph: "stages", needs: ["sceneDirector"] },
+  { id: "hudKit", group: "Scenes, Story & Game UI", label: "Game UI & HUD Kit", glyph: "grid", needs: ["hudKit"] },
+  { id: "shareCodes", group: "Share & Extend", label: "Share Codes", glyph: "save", needs: ["shareCodes"] },
+  { id: "mods", group: "Share & Extend", label: "Creator / Modding Kit", glyph: "more", needs: ["mods"] },
+];
 const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
   { id: "paint", glyph: "paint", name: "Paint" },
   { id: "objects", glyph: "objects", name: "Objects" },
@@ -61,20 +75,25 @@ export function ghostLine(fits: boolean, place: boolean): string {
   return `<div class="chip" role="status">${body}${cancel}</div>`;
 }
 const ARROWS: readonly (readonly [string, string, string])[] = [["l", "←", "Nudge left"], ["u", "↑", "Nudge up"], ["d", "↓", "Nudge down"], ["r", "→", "Nudge right"]];
-/** A placed object's sheet (F4b2): blocks, the 4-arrow nudge pad in art px, Move and Delete. */
+/** A placed object's precision sheet (M1-1m): Facing (if directional), Blocks the way, 4-arrow nudge pad, Done. Move and Remove live on the Object radial. */
 export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string, face = ""): string {
   const pad = ARROWS.map(([dir, glyph, label]) => `<button type="button" class="btn icon" data-act="s:nudge:${dir}" aria-label="${label}">${glyph}</button>`).join("");
-  const body = `${face}${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-move">Move</button><button type="button" class="btn danger" data-act="s:obj-delete">Delete</button><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
+  const body = `${face}${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
   return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
 }
-function row(act: string, glyph: IconName, name: string, meta: string, danger: boolean): string {
-  const tail = meta === "" ? "" : `<span class="meta">${esc(meta)}</span>`;
-  return `<button type="button" class="list-row${danger ? " danger" : ""}" data-act="s:more:${act}">${icon(glyph)}<span class="grow">${name}</span>${tail}${icon("chevron")}</button>`;
+const GROUP_MIN = 4;
+function studioCard(entry: StudioEntry): string {
+  return `<button type="button" class="list-row studio-card" data-act="s:more:${entry.id}">${icon(entry.glyph)}<span class="grow">${esc(entry.label)}</span>${icon("chevron")}</button>`;
 }
-export function moreSheet(host: MoreHost): string {
-  const rows = [row("rules", "rules", "Rules", "", false), row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
-  if (!host.readOnly) {
-    rows.push(row("fresh", "plus", "Start new", "", true), row("resize", "resize", "Resize", host.size, false), row("rename", "edit", "Rename", "", false));
+/** M1-1m progressive Studios launcher: flat cards when 1-3 live, grouped under 4 permanent buckets when 4+ live. */
+export function moreSheet(caps: readonly string[] = STUDIO_CAPS): string {
+  const live = STUDIOS.filter((entry) => entry.needs.every((cap) => caps.includes(cap)));
+  if (live.length < GROUP_MIN) {
+    return toolSheet("more", "More", live.map(studioCard).join(""));
   }
-  return toolSheet("more", "More", rows.join(""));
+  const sections = STUDIO_GROUPS.flatMap((group) => {
+    const mine = live.filter((entry) => entry.group === group);
+    return mine.length === 0 ? [] : [`<p class="eyebrow">${esc(group)}</p>${mine.map(studioCard).join("")}`];
+  });
+  return toolSheet("more", "More", sections.join(""));
 }
```

## Verification (EA trial)

- `bash scripts/step-size.sh 124c22fc35799ee5ebb0866270e5f67820cf622d`: **328 changed lines (+233 -95)** (normal, under 350 target / 400 hard cap).
- `npm run green`: **1528 pass, 0 fail**, `check:floor OK (pass 1528, floor 1528)`, `tsc` (root & tools) 0 errors, `eslint --max-warnings 0 .` 0 warnings, `depcruise` 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `node --test tests/tools/checks-box-paths.test.ts`: **7/7 pass**.
- `b2s` smoke on port 4181: **37 ok, SMOKE PASS** (HUD diff 0 px at 390 & 360, page errors 0).
- **v2 (QA kit review must-fix):** `.toolbar.dock6` now resets `grid-template-columns: none`, so the dock draws 2 equal columns: computed `186px 186px` at `390x844` (`Paint` x 6-192, `More` x 198-384) and `171px 171px` at `360x800` (`Paint` x 6-177, `More` x 183-354), on both Demo and Empty projects. v2 live Chrome re-check (DPR 3, touch): **20/20 PASS, 0 FAIL, 0 console/page errors**. v1 check below kept for the rest of the scope.
- Live headless Chrome (touch) at `390x844` and `360x800` (DPR 3, **30/30 PASS, 0 FAIL, 0 console/page errors**):
  - Bottom dock renders strictly `Paint` · `More` (`>=44px` targets, 0 overflow); v2 fills the full bar width (see v2 note).
  - `More` Studios launcher renders flat `Effects` card (0 eyebrows) and opens `Effects` on `studioShell`.
  - `Changed · Undo` toast in `Effects` is bottom-anchored clear of `← Back to Stage`, edge tap does not click through, and swipe dismisses it immediately.
  - `☰` Game Menu keeps `Units` and drops `Effects`; `Stages & maps` exposes `Rename`, `Resize`, and `Start new` (closing switcher cleanly before opening `s:fresh` confirm).
  - House object radial shows humanized `House Red`, excludes `Close`, keeps `.cell` `filter: none` with `.pic` `z-index: 0`, `.tall.obj` `z-index: 1`, `.cell.on::after` `z-index: 2`; `Details` opens precision-only `placedSheet` (no duplicate `Move`/`Delete`).
  - Empty tile radial renders strictly `Object` & `Unit`; `Add here` has no `Ground`/`Terrain` chips.
  - Brand-new Empty project shows 3 non-blank starter Paint swatches before first stroke, paints `water` cleanly with 0 `staleRev` and persistent `.grid` DOM.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` sha256 `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`, `origin/gh-pages` `081c9b94`.

## Handback

- Push branch `step/m1-1m-r1-chatA` to `origin` (never `main`).
- Commit the 3-file handback set under `handback/step-m1-1m/r1/`: `HANDBACK.md`, `changed-files.txt`, and `stat.txt` in the last commit.
- `HANDBACK.md` quotes the tip sha and tree, test counts (green summary only, never a full test log), the `step-size` line, the tools `tsc` count (must be 0), the `b2s` smoke lines, the 4 permanent pin lines (`body.ts` blob, `b2s` sums, `core-types` sha, `depcruise` blob), and a `Helpers & self-review` section.
- Zero local paths: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-m1-1m` must print `handback paths: 0 hits`.
