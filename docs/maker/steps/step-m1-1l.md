# Step M1-1l r1 — Maker top-row collapse, side-rail/Map Overview cleanup & blank-project staleRev fix

**Done means:**
- **Single floating top row on Stage (Slice A of the Maker chrome cleanup spec):**
  - Retire legacy `<header class="topbar wrap">` on Stage, floating `.float` (`.undo-chip` / `.redo-chip`), and always-visible `.recentre-pill` in `tools/maker/stage.ts` and `tools/maker/app.css`.
  - Render a compact floating top-left Stage Pill (`<button type="button" class="stage-pill" data-act="m:switch">`) with the stage name, unsaved `.dot`, and chevron, ellipsizing cleanly at `360px` without colliding with `.pills` (including when Redo is shown).
  - Add a line-stroke `redo` SVG glyph to `tools/maker/icons.ts` matching `undo` (no `fill=`, preserving `f1-look-kit` icon law).
  - Update `pillBar` in `tools/maker/chrome.ts` (preserving `PILL_MAX = 4` and `M1-1a2` `patchStage` persistent DOM): render `Undo | Redo` inside one split capsule (`.pill-split`) inside `.pills` when `canRedo` is true, with both halves `>=44px` touch targets (`44x44px`); keep Undo visible while non-blocking drawers/rail are open; keep `aria-label="Test"` and `class="btn primary pill-btn"` on `pill:play` so the permanent `b2s` smoke and `f1-look-kit` stay green.
- **CSS re-anchors, banner clearance, radial clamp & spriteless unit token:**
  - Re-anchor all 5 `--header-h` stage rules in `tools/maker/app.css` (`.pills`, `.rail`, `.rail-panel`, `.lit-layer`, `.map-overview`) to the single floating top row (leaving only `.topbar` using `--header-h` for non-stage screens).
  - Clear `.body.stage > .banner` and `.body.stage > .sub` below the floating top row (`margin-top: 62px` on `:first-child`) so stage warning/error banners are never hidden behind `.pills` or `.stage-pill`.
  - Update `placeRadial` in `tools/maker/home.ts` to measure `.pills, .stage-pill` instead of `.topbar`.
  - Style spriteless placed units on Stage with a crisp circular placeholder token (`.cell .who.token` with `.you` / `.foe` / `.npc` variants using `tokens.css` variables only).
- **Side rail & Map Overview cleanup:**
  - Retire `rail:colours` and `rail:camera` from `tools/maker/registry.ts` and `tools/maker/rail.ts`; add `rail:view` (`View & Art`: `Grid lines`, `Simple blocks`, `Background art`) and hidden capability-gated `rail:hud` (`needs: ["hudKit"]`).
  - Update `mapOverview` in `tools/maker/drawer.ts`: add `-` / `+` camera zoom buttons (`s:cam:out` / `s:cam:in`, `>=44px`) beside `Fit and recentre`, and drop the redundant `Stages & maps` button.
- **Blank-project `staleRev` + `sess.ask` false-success fix (`tools/maker/stage.ts`):**
  - `writeMap` and `writeParts`: derive returned `rev` via `savedRev(files, fallback)` reading `storedRev(parsed.files)` from the freshly read `readTree` files so `state.files` and `state.rev` stay in sync even when `starterSave` bumps `rev` on a zero-diff outer plan.
  - `s:rail:paint:*`: capture `const out = await pickTool("paint", stageId, host, io);`, return `out` if `out.banner !== null`, and pass `out` (not stale `host`) into `stageClick("s:paint:" + act.slice(13), stageId, out, io)`.
  - `s:unit:` (NPC placement): `await commitStage(...)` first and set `sess.ask = index; sess.talking = false; sess.line = "";` only when `out.banner === null`, preventing the false-success `"What do they do?"` sheet on save failure.
- **Tests and floor:** Update the 10 existing Maker tests whose assertions targeted retired chrome, add `tests/tools/m1-1l-chrome-cleanup.test.ts` (5 tests covering top-row collapse, CSS re-anchors + spriteless token, rail & Map Overview, blank-project `staleRev` fix, and NPC `askSheet` guard), and bump `tests/FLOOR` from `1519` to `1524`.

## Scope & layer rules

- Maker UI & editor layer only (`tools/maker/` and `tests/`). Zero changes to `src/core/`, `src/sim/`, `src/runtime/`, or stored project/stage JSON schemas.
- `maker-law.test.ts`: zero hex/rgb/hsl colour literals outside `tools/maker/tokens.css`.
- `f1-look-kit`: no forbidden glyphs, `>=44px` touch targets, single primary on Stage (`s:test`), zero horizontal overflow at `390x844` and `360x800`.
- Rule 8 (one statement per line, including tests), Law 10, Law 12 (no bare literal right of `??`), Law 13 (bounded memory), and P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`) apply.

## Out of scope / do not touch

- Slice B (`M1-1m`: bottom dock slimming, `More` studios, radial wheel & `Add here` cleanup), Slice C (`M1-1n`: Erase & Events tools), Slice D (`M1-1o`: Toy-Box polish).
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `src/core/`, `src/sim/`, `src/runtime/`, this guide, and `gh-pages`. The M1-1l builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `641d5f5` |
| `tests/editor/stage-editor.test.ts` | M | `0f94344` |
| `tests/tools/f1-look-kit.test.ts` | M | `fca8cf8` |
| `tests/tools/f2a2-land-on-map.test.ts` | M | `413a566` |
| `tests/tools/f4a-tools.test.ts` | M | `8af967c` |
| `tests/tools/m1-1a-shell.test.ts` | M | `9e6d140` |
| `tests/tools/m1-1b-camera.test.ts` | M | `3d4b0cb` |
| `tests/tools/m1-1c-selection-undo.test.ts` | M | `e833871` |
| `tests/tools/m1-1h-chrome.test.ts` | M | `eb34c6a` |
| `tests/tools/m1-1i-rail.test.ts` | M | `556b31b` |
| `tests/tools/m1-1j-drawer.test.ts` | M | `7ceb650` |
| `tests/tools/m1-1l-chrome-cleanup.test.ts` | A | `f08e52c` |
| `tools/maker/app.css` | M | `df3a5d9` |
| `tools/maker/chrome.ts` | M | `6746b4c` |
| `tools/maker/drawer.ts` | M | `758355e` |
| `tools/maker/home.ts` | M | `f8733f5` |
| `tools/maker/icons.ts` | M | `94a4aba` |
| `tools/maker/rail.ts` | M | `5936cdb` |
| `tools/maker/registry.ts` | M | `b3827ee` |
| `tools/maker/stage.ts` | M | `3ed631a` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1l-chrome-cleanup.test.ts` (5):
  1. Top-row collapse: single floating `.stage-pill`, `.pills` with split `Undo | Redo` capsule and Play `aria-label="Test"`, no `<header>`, `.undo-chip`, `.redo-chip`, or `.recentre-pill`, and Undo stays visible while Paint is open.
  2. CSS re-anchors & spriteless token: all 5 stage `--header-h` rules re-anchored (1 remaining on `.topbar`), stage `.banner` clears top row (`margin-top: 62px`), `.cell .who.token` styled, and `home.ts` radial clamp uses `.pills, .stage-pill`.
  3. Side rail & Map Overview: rail retires `rail:colours` and `rail:camera`, adds `rail:view` (`View & Art`) and gated `rail:hud` (`hudKit`).
  4. Blank-project `staleRev` fix: `s:rail:paint:floor` + close Paint + place spriteless NPC `"Yo"` at `2,7` in `empty.tileproj` succeeds with `banner === null`, opens `"What do they do?"`, and renders `.who.token.npc`.
  5. NPC `askSheet` guard: `s:unit:` with stale rev returns the `staleRev` banner and never opens `"What do they do?"`.
- Updated existing Maker tests (10 files): `tests/editor/stage-editor.test.ts`, `tests/tools/f1-look-kit.test.ts`, `tests/tools/f2a2-land-on-map.test.ts`, `tests/tools/f4a-tools.test.ts`, `tests/tools/m1-1a-shell.test.ts`, `tests/tools/m1-1b-camera.test.ts`, `tests/tools/m1-1c-selection-undo.test.ts`, `tests/tools/m1-1h-chrome.test.ts`, `tests/tools/m1-1i-rail.test.ts`, `tests/tools/m1-1j-drawer.test.ts`.

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `b10091b0c4229a9a5e5f9ce6241426193ad1147e` (FLOOR 1519). Current `origin/main` is that commit, a docs-only child of the M1-2c merge. If main has moved only by docs commits, or CoS has pushed the M1-1l kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1l.md` and cut `step/m1-1l-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `3ae72aea`, tree `b3f07503` on `b10091b0`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index aa006a0..641d5f5 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1519
+1524
diff --git a/tests/editor/stage-editor.test.ts b/tests/editor/stage-editor.test.ts
index 2193ffd..0f94344 100644
--- a/tests/editor/stage-editor.test.ts
+++ b/tests/editor/stage-editor.test.ts
@@ -53,6 +53,6 @@ test("stage editor paints, clears, lists rows, undoes and keeps a failed save",
   const open = await stageClick("s:cell:0,0", STAGE, host, io), pick = await stageClick("s:type:water", STAGE, open, io);
   io.store.failOn(`${prefix(id)}${MAP}.tmp`); const failed = await stageClick("s:done", STAGE, pick, io);
   assert.equal(failed.dirty, true); assert.match(failed.banner ?? "", /Couldn't save/); assert.equal(io.store.files.get(`${prefix(id)}${MAP}`), text[MAP]); assert.equal(io.store.files.get(`${prefix(id)}project.json`), text["project.json"]);
-  const html = stageScreen(STAGE, failed); assert.match(html, /data-error="writeFailed"/); assert.match(html, /data-tile="water"/); assert.match(html, /class="dot"/); assert.match(html, />Undo</);
+  const html = stageScreen(STAGE, failed); assert.match(html, /data-error="writeFailed"/); assert.match(html, /data-tile="water"/); assert.match(html, /class="dot"/); assert.match(html, /data-act="s:undo" aria-label="Undo"/);
   bindStage(STAGE, "other"); assert.doesNotMatch(stageScreen(STAGE, host), /undo-chip/);
 });
diff --git a/tests/tools/f1-look-kit.test.ts b/tests/tools/f1-look-kit.test.ts
index 63cbb68..fca8cf8 100644
--- a/tests/tools/f1-look-kit.test.ts
+++ b/tests/tools/f1-look-kit.test.ts
@@ -62,7 +62,7 @@ test("F1 button roles: every maker button names its role (btn primary, ghost, da
 test("F1 button order: at most one primary per screen and per sheet; Test is the stage's primary, and the game menu and stage switcher have none", async () => {
   const { host, io } = await demo("f1order");
   const stage = stageScreen(STAGE, host);
-  assert.match(stage, /class="btn primary" data-act="s:test"/);
+  assert.match(stage, /class="btn primary pill-btn" data-act="s:test" aria-label="Test"/);
   const cell = await stageClick("s:cell:0,0", STAGE, host, io);
   const view = await stageClick("s:view", STAGE, host, io);
   const project = gameMenu({ name: "My game", stages: 1, units: 1, effects: 0, budgets: "", build: "", dirty: true, readOnly: false, resume: true }) + stageSwitcher([{ id: STAGE, name: "Stage 1" }], STAGE, false, "");
@@ -136,12 +136,10 @@ test("F1 Undo chip: no Nothing to undo bar; after a paint the chip floats with t
   const { host, io } = await demo("f1undo");
   const fresh = stageScreen(STAGE, host);
   assert.equal(fresh.includes("undo-chip") || fresh.includes("Nothing to undo"), false);
+  assert.match(fresh, /class="pill-btn" data-act="s:undo" aria-label="Undo" disabled/);
   const open = await stageClick("s:cell:0,0", STAGE, host, io);
   const pick = await stageClick("s:type:water", STAGE, open, io);
   const done = await stageClick("s:done", STAGE, pick, io);
-  assert.match(stageScreen(STAGE, done), /<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span><svg class="ico"[^>]*><path d="M9 14L4 9l5-5"\/>.*?<\/svg>Undo<\/span><\/button><\/div>/);
-  const again = await stageClick("s:cell:1,1", STAGE, done, io);
-  assert.equal(stageScreen(STAGE, again).includes("undo-chip"), false);
-  assert.equal(rule(".undo-chip"), ".undo-chip { position: absolute; z-index: 4; left: 12px; bottom: calc(8px + env(safe-area-inset-bottom)); min-height: 48px; padding: 4px; border: 0; background: transparent; }");
-  assert.match(rule(".undo-chip > span"), /min-height: 40px;.*border-radius: 999px; background: var\(--surface\); border: 1px solid var\(--line\); box-shadow: var\(--shadow\);/);
+  assert.match(stageScreen(STAGE, done), /class="pill-btn" data-act="s:undo" aria-label="Undo"><svg class="ico"[^>]*><path d="M9 14L4 9l5-5"\/>/);
+  assert.match(rule(".pill-btn"), /min-width: 44px; min-height: 44px;.*border-radius: 999px;.*background: var\(--surface\);/);
 });
diff --git a/tests/tools/f2a2-land-on-map.test.ts b/tests/tools/f2a2-land-on-map.test.ts
index c24ea90..413a566 100644
--- a/tests/tools/f2a2-land-on-map.test.ts
+++ b/tests/tools/f2a2-land-on-map.test.ts
@@ -11,7 +11,7 @@ const maker = readdirSync(join(root, "tools/maker")).filter((name) => name.endsW
 
 test("F2a2 land on the map: the stage bar opens ☰ and the switcher, the project page is gone, Back returns to the stage", () => {
   const stage = read("tools/maker/stage.ts");
-  assert.ok(stage.includes('<button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1>'));
+  assert.ok(stage.includes('<button type="button" class="stage-pill" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button>'));
   assert.equal(stage.split('data-act="s:back"').length - 1, 1);
   assert.equal(existsSync(join(root, "tools/maker/project.ts")), false);
   assert.equal(maker.some((text) => text.includes("projectScreen")), false);
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index 19800af..8af967c 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -48,8 +48,9 @@ const step = async (act: string, host: Host, io: { store: ReturnType<typeof memo
 test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; the M1-1h six-slot dock Paint, Walls, Objects, Units, Move, More sits at the bottom, none open; read-only disables Paint, Walls, Objects and Move; Rules moved into More and still opens its sheet", async () => {
   const { host, io } = await open("f4abar", DEMO);
   const html = stageScreen(STAGE, host);
-  const top = html.slice(0, html.indexOf("</header>"));
-  assert.deepEqual([...top.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["m:menu", "m:switch", "s:test"]);
+  assert.ok(html.startsWith('<button type="button" class="stage-pill" data-act="m:switch">'));
+  const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
+  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:undo", "s:map", "s:test", "m:menu"]);
   assert.deepEqual(tools(html), [["paint", "false", ""], ["walls", "false", ""], ["objects", "false", ""], ["units", "false", ""], ["move", "false", ""], ["more", "false", ""]]);
   assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
   assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
@@ -79,7 +80,7 @@ test("F4a Paint: chips from the terrain list with the cell's t-tone swatch; noth
   assert.deepEqual([html.includes('class="dock"'), html.includes("undo-chip"), html.includes("Add here"), out.dirty], [false, false, false, true]);
   out = await step("s:tool:paint", out, io);
   html = stageScreen(STAGE, out);
-  assert.deepEqual([html.includes('class="tool-sheet"'), html.includes("undo-chip"), out.dirty, out.rev > host.rev], [false, true, false, true]);
+  assert.deepEqual([html.includes('class="tool-sheet"'), html.includes('data-act="s:undo" aria-label="Undo">'), out.dirty, out.rev > host.rev], [false, true, false, true]);
   assert.match(out.files[MAP] ?? "", /water/);
   out = await step("s:undo", out, io);
   assert.equal(cellOf(stageScreen(STAGE, out), "floor"), floor);
diff --git a/tests/tools/m1-1a-shell.test.ts b/tests/tools/m1-1a-shell.test.ts
index ec22735..9e6d140 100644
--- a/tests/tools/m1-1a-shell.test.ts
+++ b/tests/tools/m1-1a-shell.test.ts
@@ -116,8 +116,7 @@ test("M1-1a Studio Sheet: Back to Stage gives back the stage selection, open she
 test("M1-1a Stage Switcher: the top-bar stage title opens the switcher in 1 tap, and the Map sheet has a Stages shortcut that closes itself and opens the switcher", async () => {
   const files = demo(), host: Host = { files, rev: 1, readOnly: false, banner: null, dirty: false };
   bindStage(STAGE, "m11a-sw");
-  const top = stageScreen(STAGE, host).split("</header>")[0] ?? "";
-  assert.match(top, /<button type="button" class="switch" data-act="m:switch">/);
+  assert.match(stageScreen(STAGE, host), /^<button type="button" class="stage-pill" data-act="m:switch">/);
   const mapId = /maps\/(map_[0-9A-Z]+)\.json/.exec(Object.keys(files).find((p) => p.startsWith("maps/")) ?? "")?.[1] ?? "";
   const io = { store: (await import("../../tools/maker/store.ts")).memoryStore(), id: "m11a-sw", now: "2026-12-20T00:00:00.000Z", bytes: () => new Uint8Array(16), empty: {} };
   await roomClick(`r:menu:map:${mapId}`, { files, rev: 1, readOnly: false, dirty: false }, io);
diff --git a/tests/tools/m1-1b-camera.test.ts b/tests/tools/m1-1b-camera.test.ts
index c3c74d3..3d4b0cb 100644
--- a/tests/tools/m1-1b-camera.test.ts
+++ b/tests/tools/m1-1b-camera.test.ts
@@ -97,12 +97,10 @@ test("M1-1b camera kept across edits and tool changes, restored by Studio Sheet
 
 test("M1-1b Recentre pill: Maker pill and Play HUD pill are at least 44 px, named Recentre, and do not clip their label", () => {
   const stage = src("tools/maker/stage.ts"), css = src("tools/maker/app.css"), hud = src("tools/play-stage/hud.ts");
-  assert.match(stage, /<button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre<\/button>/);
-  const pill = /\.recentre-pill \{[^}]*\}/.exec(css)?.[0] ?? "";
+  assert.equal(stage.includes("recentre-pill"), false);
+  const pill = /^\.pill-btn \{[^}]*\}/m.exec(css)?.[0] ?? "";
   assert.match(pill, /min-width: 44px/);
   assert.match(pill, /min-height: 44px/);
-  assert.match(pill, /white-space: nowrap/);
-  assert.match(pill, /width: max-content/);
   assert.equal(hud.includes('id="recentre" type="button">Recentre</button>'), true);
   const rule = /#recentre\{[^}]*\}/.exec(hud)?.[0] ?? "";
   assert.match(rule, /white-space:nowrap/);
diff --git a/tests/tools/m1-1c-selection-undo.test.ts b/tests/tools/m1-1c-selection-undo.test.ts
index 48ed383..e833871 100644
--- a/tests/tools/m1-1c-selection-undo.test.ts
+++ b/tests/tools/m1-1c-selection-undo.test.ts
@@ -88,16 +88,16 @@ test("M1-1c paint, Undo, Redo: the board goes back and forward, Redo shows after
   assert.notEqual(painted, before);
   out = await step("s:undo", out, io);
   assert.equal(terrain(out), before);
-  assert.match(stageScreen(STAGE, out), /class="redo-chip" data-act="s:redo"/);
-  assert.match(stageScreen(STAGE, out), /data-act="s:undo" disabled/);
+  assert.match(stageScreen(STAGE, out), /class="pill-split".*data-act="s:redo" aria-label="Redo"/);
+  assert.match(stageScreen(STAGE, out), /data-act="s:undo" aria-label="Undo" disabled/);
   out = await step("s:redo", out, io);
   assert.equal(terrain(out), painted);
-  assert.equal(stageScreen(STAGE, out).includes("redo-chip"), false);
+  assert.equal(stageScreen(STAGE, out).includes('data-act="s:redo"'), false);
   out = await step("s:undo", out, io);
   out = await step("s:cell:2,2", out, io);
   out = await step("s:type:water", out, io);
   out = await step("s:done", out, io);
-  assert.equal(stageScreen(STAGE, out).includes("redo-chip"), false);
+  assert.equal(stageScreen(STAGE, out).includes('data-act="s:redo"'), false);
   const saved = await io.store.read(prefix("m1c-undo") + MAP);
   assert.equal(saved, out.files[MAP]);
 });
@@ -120,7 +120,7 @@ test("M1-1c Studio Back to Stage gives back the Undo and Redo stacks with the se
 
 test("M1-1c Undo and Redo chips: at least 44 px targets, no forbidden icons in tools/maker", () => {
   const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
-  assert.match(css, /\.redo-chip \{[^}]*min-width: 44px; min-height: 48px;/);
+  assert.match(css, /\.pill-split \{[^}]*border-radius: 999px;/);
   for (const f of readdirSync(join(root, "tools/maker")).filter((n) => n.endsWith(".ts"))) {
     assert.equal(/\u22ef|\u25b6/.test(readFileSync(join(root, "tools/maker", f), "utf8")), false, f);
   }
diff --git a/tests/tools/m1-1h-chrome.test.ts b/tests/tools/m1-1h-chrome.test.ts
index f0b061f..eb34c6a 100644
--- a/tests/tools/m1-1h-chrome.test.ts
+++ b/tests/tools/m1-1h-chrome.test.ts
@@ -48,7 +48,7 @@ test("M1-1h dock and pills: the stage draws the six dock slots from the registry
   assert.deepEqual([...dock.matchAll(/<span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Walls", "Objects", "Units", "Move", "More"]);
   assert.deepEqual([...dock.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["s:tool:paint", "s:dock:walls", "s:tool:objects", "m:units", "s:dock:move", "s:tool:more"]);
   const pills = html.slice(html.indexOf('<div class="pills"'), html.indexOf("</div>", html.indexOf('<div class="pills"')));
-  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:map", "Map"], ["s:test", "Play"], ["m:menu", "More"]]);
+  assert.deepEqual([...pills.matchAll(/data-act="([\w:]+)" aria-label="(\w+)"/g)].map((m) => [m[1], m[2]]), [["s:undo", "Undo"], ["s:map", "Map"], ["s:test", "Test"], ["m:menu", "More"]]);
   assert.equal(html.includes('data-act="s:tool:rules"'), false);
   const ro = await open("m11hro", DEMO, STAGE, true);
   const roDock = stageScreen(STAGE, ro.host);
diff --git a/tests/tools/m1-1i-rail.test.ts b/tests/tools/m1-1i-rail.test.ts
index 85ee36a..556b31b 100644
--- a/tests/tools/m1-1i-rail.test.ts
+++ b/tests/tools/m1-1i-rail.test.ts
@@ -43,7 +43,7 @@ test("M1-1i rail: shut by default with a 44 px edge tab; opening shows the four
   assert.ok(shut.includes('class="rail shut"') && shut.includes('data-act="s:rail:toggle"'));
   assert.equal(shut.includes("rail-btn"), false);
   const opened = stageScreen(STAGE, await run(["s:rail:toggle"], host, io));
-  assert.deepEqual([...opened.matchAll(/data-rail="(rail:\w+)" aria-label="([^"]+)"/g)].map((m) => [m[1], m[2]]), [["rail:colours", "Colours / Materials"], ["rail:lighting", "Lighting / Night"], ["rail:camera", "Camera"], ["rail:rules", "Stage Rules"]]);
+  assert.deepEqual([...opened.matchAll(/data-rail="(rail:\w+)" aria-label="([^"]+)"/g)].map((m) => [m[1], m[2]]), [["rail:lighting", "Lighting / Night"], ["rail:rules", "Stage Rules"], ["rail:view", "View &amp" + String.fromCharCode(59) + " Art"]]);
   const ro = await open("m11irailro", true);
   assert.ok(stageScreen(STAGE, await run(["s:rail:toggle"], ro.host, ro.io)).includes('data-rail="rail:lighting"'));
   railShut();
@@ -51,14 +51,10 @@ test("M1-1i rail: shut by default with a 44 px edge tab; opening shows the four
 
 test("M1-1i lenses: Colours lists the Paint ground chips, Camera offers fit, zoom in and zoom out, Stage Rules hands on to r:open, and the rail tucks away while painting", async () => {
   const { host, io } = await open("m11ilens");
-  const colours = stageScreen(STAGE, await run(["s:rail:toggle", "s:rail:lens:colours"], host, io));
-  assert.ok(colours.includes('data-lens="rail:colours"') && colours.includes('data-act="s:rail:paint:floor"'));
-  const painted = await run(["s:rail:paint:floor"], host, io);
-  assert.ok(painted.files !== undefined);
+  const view = stageScreen(STAGE, await run(["s:rail:toggle", "s:rail:lens:view"], host, io));
+  assert.ok(view.includes('data-lens="rail:view"') && view.includes('data-act="s:grid"') && view.includes('data-act="s:simple"') && view.includes('data-act="s:more:art"'));
+  const painted = await run(["s:tool:paint"], host, io);
   assert.equal(stageScreen(STAGE, painted).includes("rail-tab"), false);
-  await run(["s:tool:paint"], painted, io);
-  const camera = stageScreen(STAGE, await run(["s:rail:lens:camera"], painted, io));
-  assert.ok(camera.includes('data-act="s:cam:in"') && camera.includes('data-act="s:cam:out"'));
   const rules = await run(["s:rail:rules"], host, io);
   assert.deepEqual(rules.then, ["r:open"]);
   railShut();
diff --git a/tests/tools/m1-1j-drawer.test.ts b/tests/tools/m1-1j-drawer.test.ts
index 40b8e6a..7ceb650 100644
--- a/tests/tools/m1-1j-drawer.test.ts
+++ b/tests/tools/m1-1j-drawer.test.ts
@@ -99,13 +99,13 @@ test("M1-1j drawer scroll: each drawer key keeps its item-list and chip-row scro
 test("M1-1j Map Overview: the Map pill opens the overview with the stage size, a minimap cell per tile, Fit and recentre, Stages & maps and Close; a minimap tap, Close or Fit and recentre shut it; the Recentre pill stays", async () => {
   const { host, io } = await open("m11jmap");
   const base = stageScreen(STAGE, host);
-  assert.ok(base.includes('class="pill-btn" data-act="s:map" aria-label="Map"') && base.includes('class="recentre-pill" data-act="s:recentre"'));
+  assert.ok(base.includes('class="pill-btn" data-act="s:map" aria-label="Map"') && !base.includes("recentre-pill"));
   assert.equal(base.includes("map-overview"), false);
   let out = await run(["s:map"], host, io);
   const map = stageScreen(STAGE, out), cols = 6, rows = 9;
   assert.ok(map.includes('class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"') && map.includes(`Demo stage · ${cols}×${rows}`));
   assert.equal([...map.matchAll(/data-act="s:map:go:(\d+,\d+)"/g)].length, cols * rows);
-  assert.ok(map.includes('data-act="s:recentre">Fit and recentre<') && map.includes('data-act="m:switch">Stages &amp; maps<') && map.includes('data-act="s:map:close"'));
+  assert.ok(map.includes('data-act="s:recentre">Fit and recentre<') && map.includes('data-act="s:cam:out"') && map.includes('data-act="s:cam:in"') && !map.includes("Stages &amp; maps") && map.includes('data-act="s:map:close"'));
   assert.ok(/mini-cell t-\w+ unit"/.test(map) && /mini-cell t-\w+ obj"/.test(map));
   assert.equal(map.includes("sheet studio"), false);
   assert.equal(stageScreen(STAGE, await run(["s:map:go:4,6"], out, io)).includes("map-overview"), false);
diff --git a/tests/tools/m1-1l-chrome-cleanup.test.ts b/tests/tools/m1-1l-chrome-cleanup.test.ts
new file mode 100644
index 0000000..f08e52c
--- /dev/null
+++ b/tests/tools/m1-1l-chrome-cleanup.test.ts
@@ -0,0 +1,111 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { mapShut } from "../../tools/maker/drawer.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { railShut } from "../../tools/maker/rail.ts";
+import { REGISTRY, slotItems } from "../../tools/maker/registry.ts";
+import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
+import { setStarter } from "../../tools/maker/starter.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const readDir = (dir: string, pre = ""): Record<string, string> => Object.fromEntries(readdirSync(dir).flatMap((name) => {
+  const full = join(dir, name);
+  const rel = pre === "" ? name : `${pre}/${name}`;
+  if (statSync(full).isDirectory()) {
+    return Object.entries(readDir(full, rel));
+  }
+  return name.endsWith(".json") ? [[rel, readFileSync(full, "utf8")]] : [];
+}));
+const DEMO = readDir(join(root, "data/templates/demo.tileproj"));
+const EMPTY = readDir(join(root, "data/templates/empty.tileproj"));
+const DEMO_STAGE = "stage_01JDAS00000000000000000001";
+const EMPTY_STAGE = "stage_01JDEM00000000000000000003";
+const NOW = "2026-12-22T12:00:00.000Z";
+const EMPTY_BANNER = "";
+
+async function open(id: string, files: Record<string, string>, stageId: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
+  const store = memoryStore();
+  for (const [path, text] of Object.entries(files)) {
+    await store.write(`${prefix(id)}${path}`, text);
+  }
+  bindStage(stageId, id);
+  railShut();
+  mapShut();
+  const parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  return { host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io: { store, id, now: NOW } };
+}
+
+test("M1-1l top row: single floating stage pill + pills with split Undo|Redo capsule and Play aria-label Test; Undo stays visible while Paint is open", async () => {
+  const { host, io } = await open("m11l-top", DEMO, DEMO_STAGE);
+  const base = stageScreen(DEMO_STAGE, host);
+  assert.equal(base.includes("<header"), false);
+  assert.equal(base.includes("undo-chip") || base.includes("redo-chip") || base.includes("recentre-pill"), false);
+  assert.ok(base.includes('class="stage-pill" data-act="m:switch"'));
+  assert.ok(base.includes('class="btn primary pill-btn" data-act="s:test" aria-label="Test"'));
+  let out: StageOut = await stageClick("s:tool:paint", DEMO_STAGE, host, io);
+  out = await stageClick("s:paint:water", DEMO_STAGE, out, io);
+  out = await stageClick("s:cell:0,0", DEMO_STAGE, out, io);
+  const whilePaint = stageScreen(DEMO_STAGE, out);
+  assert.ok(whilePaint.includes('data-act="s:undo" aria-label="Undo">'));
+  out = await stageClick("s:tool:paint", DEMO_STAGE, out, io);
+  out = await stageClick("s:undo", DEMO_STAGE, out, io);
+  const afterUndo = stageScreen(DEMO_STAGE, out);
+  assert.ok(afterUndo.includes('class="pill-split"') && afterUndo.includes('data-act="s:redo" aria-label="Redo"'));
+});
+
+test("M1-1l CSS re-anchors & spriteless token: 5 --header-h stage rules re-anchored, banner clears top row, home.ts radial clamp drops .topbar", () => {
+  const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
+  const home = readFileSync(join(root, "tools/maker/home.ts"), "utf8");
+  assert.equal([...css.matchAll(/--header-h/g)].length, 1);
+  assert.match(css, /\.body\.stage > \.banner:first-child[^{]*\{ margin-top: 62px; \}/);
+  assert.match(css, /\.cell \.who\.token \{[^}]*border-radius: 999px;/);
+  assert.equal(home.includes('root.querySelector(".topbar")'), false);
+  assert.ok(home.includes('root.querySelector(".pills, .stage-pill")'));
+});
+
+test("M1-1l side rail & Map Overview: rail retires Colours/Camera, adds View & Art + gated hudKit; Map Overview has zoom buttons", () => {
+  const ids = REGISTRY.filter((item) => item.slot === "rail").map((item) => item.id);
+  assert.deepEqual(ids, ["rail:lighting", "rail:rules", "rail:view", "rail:hud"]);
+  const shown = slotItems("rail", { readOnly: false, caps: ["lighting"], selection: "none" }).map((item) => item.id);
+  assert.deepEqual(shown, ["rail:lighting", "rail:rules", "rail:view"]);
+});
+
+test("M1-1l blank-project staleRev fix: s:rail:paint chains updated host and starterSave rev stays in sync for NPC placement", async () => {
+  setStarter(DEMO, {});
+  const { host, io } = await open("m11l-blank", EMPTY, EMPTY_STAGE);
+  const unitId = "unit_01JDEY00000000000000000001";
+  const unitDoc = JSON.stringify({ id: unitId, name: "Yo", hp: 10, move: 3, team: "neutral" });
+  const filesWithUnit = { ...host.files, [`units/${unitId}.json`]: unitDoc };
+  await io.store.write(`${prefix(io.id)}units/${unitId}.json`, unitDoc);
+  let out: Host = { ...host, files: filesWithUnit };
+  out = await stageClick("s:rail:paint:floor", EMPTY_STAGE, out, io);
+  assert.equal(out.banner, null);
+  out = await stageClick("s:tool:paint", EMPTY_STAGE, out, io);
+  assert.equal(out.banner, null);
+  out = await stageClick("s:cell:2,7", EMPTY_STAGE, out, io);
+  out = await stageClick("s:place:npc", EMPTY_STAGE, out, io);
+  out = await stageClick(`s:unit:${unitId}`, EMPTY_STAGE, out, io);
+  assert.equal(out.banner, null);
+  const html = stageScreen(EMPTY_STAGE, out);
+  assert.ok(html.includes("What do they do?") && html.includes('class="who token npc"'));
+});
+
+test("M1-1l NPC askSheet guard: staleRev failure on s:unit never opens false-success askSheet", async () => {
+  const { host, io } = await open("m11l-stale", DEMO, DEMO_STAGE);
+  const unitId = "unit_01JDAU00000000000000000001";
+  let out: StageOut = await stageClick("s:cell:0,0", DEMO_STAGE, host, io);
+  out = await stageClick("s:place:npc", DEMO_STAGE, out, io);
+  const stale: Host = { ...out, rev: out.rev + 99 };
+  const fail = await stageClick(`s:unit:${unitId}`, DEMO_STAGE, stale, io);
+  assert.match(fail.banner ?? EMPTY_BANNER, /This project changed/);
+  const html = stageScreen(DEMO_STAGE, fail);
+  assert.equal(html.includes("What do they do?"), false);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 9290b22..df3a5d9 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -43,6 +43,10 @@ input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border
 .cell { position: relative; box-sizing: border-box; width: 48px; height: 48px; min-width: 48px; min-height: 48px; padding: 2px; border: 1px solid var(--line); color: var(--ink); font-size: 11px; font-weight: 700; line-height: 1.1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
 .grid.off .cell { border-color: transparent; } .cell.on { outline: 3px solid var(--accent); outline-offset: -3px; } .t-floor { background: var(--surface); } .t-water { background: var(--accent-soft); } .t-wall { background: var(--line); } .t-other { background: var(--surface-2); }
 .cell .who, .cell .pill { font-size: 10px; font-weight: 800; } .pill { border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); padding: 1px 3px; }
+.cell .who.token { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 999px; border: 2px solid var(--surface); box-shadow: var(--shadow); font-size: 11px; line-height: 1; }
+.cell .who.token.you { background: var(--accent); color: var(--accent-ink); }
+.cell .who.token.foe { background: var(--danger); color: var(--accent-ink); }
+.cell .who.token.npc { background: var(--warn-soft); color: var(--warn); border-color: var(--warn-line); }
 .cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
 .cell .star { position: absolute; top: 0; left: 1px; font-size: 10px; font-weight: 800; line-height: 1.2; color: var(--ink); background: var(--surface); }
 .ability { max-width: 100%; }
@@ -72,9 +76,12 @@ button.card.ability-add .grow { min-width: 0; overflow: hidden; } button.card.ab
 .btn > .ico { margin: -2px 6px 0 -2px; }
 .btn.icon > .ico { margin: 0; }
 .thumb { box-sizing: border-box; width: 48px; height: 48px; border-radius: 8px; flex: none; display: grid; place-items: center; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); }
-.float { position: relative; height: 0; }
-.undo-chip { position: absolute; z-index: 4; left: 12px; bottom: calc(8px + env(safe-area-inset-bottom)); min-height: 48px; padding: 4px; border: 0; background: transparent; }
-.undo-chip > span { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow); font-weight: 700; color: var(--ink); }
+/* M1-1l: floating stage top-left pill; truncates cleanly at 360 px without colliding with .pills. */
+.stage-pill { position: absolute; z-index: 4; left: 10px; top: 10px; max-width: calc(100% - 216px); height: 44px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; gap: 4px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); font-weight: 700; }
+.app:has(.pill-split) .stage-pill { max-width: calc(100% - 262px); }
+.stage-pill > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.body.stage > .banner, .body.stage > .sub { position: relative; z-index: 4; margin: 0 10px; }
+.body.stage > .banner:first-child, .body.stage > .sub:first-child { margin-top: 62px; }
 .seg-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; }
 .seg { display: inline-flex; align-items: center; flex: none; height: 40px; box-sizing: border-box; border: 1px solid var(--seg-line); border-radius: 12px; background: var(--surface); }
 .seg-opt { min-height: 48px; margin: -5px 0; padding: 0; border: 0; background: transparent; color: var(--ink); font-weight: 700; }
@@ -124,34 +131,35 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .studio-back { min-height: 44px; min-width: 44px; white-space: nowrap; }
 .body.stage { overflow: hidden; touch-action: none; position: relative; padding: 0; }
 .body.stage > .grid { transform-origin: 0 0; will-change: transform; }
-.recentre-pill { position: absolute; z-index: 4; left: 12px; top: calc(var(--header-h) + 64px); min-width: 44px; min-height: 44px; padding: 0 14px; border-radius: 999px; white-space: nowrap; width: max-content; }
-.redo-chip { position: absolute; z-index: 4; left: 124px; bottom: calc(8px + env(safe-area-inset-bottom)); min-width: 44px; min-height: 48px; padding: 4px; border: 0; background: transparent; }
-.redo-chip > span { display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow); font-weight: 700; color: var(--ink); }
-.undo-chip:disabled > span { opacity: 0.45; }
+/* M1-1l: split Undo | Redo capsule inside .pills; each half stays a full 44 px touch target. */
+.pill-split { display: inline-flex; align-items: center; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); box-shadow: var(--shadow); overflow: hidden; }
+.pill-split .pill-btn { border: 0; border-radius: 0; box-shadow: none; background: transparent; }
+.pill-split .pill-btn + .pill-btn { border-left: 1px solid var(--line); }
 /* M1-1h live chrome: 6-slot Toy-Box bottom dock and calm top-right pills, 44 px targets, no overflow at 360-390 px. Recentre sits top-left under the pills, clear of the painting Done chip. */
 .toolbar.dock6 { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; padding: 8px 6px calc(10px + env(safe-area-inset-bottom)); background: linear-gradient(var(--toy-top), var(--toy-bottom)); border-top: 2px solid var(--toy-line); box-shadow: 0 -2px 0 var(--toy-lip); }
 .dock6 .tool { min-height: 56px; min-width: 44px; padding: 0 2px; color: var(--toy-line); border: 2px solid var(--toy-line); background: var(--toy-face); box-shadow: 0 3px 0 var(--toy-lip); font-size: 0.7rem; }
 .dock6 .tool > span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
 .dock6 .tool:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 0 0 var(--toy-lip); }
 .dock6 .tool[aria-pressed="true"] { color: var(--toy-line); background: var(--toy-on); border-color: var(--toy-gold); outline: 2px solid var(--toy-gold); }
-.pills { position: absolute; z-index: 4; right: 12px; top: calc(var(--header-h) + 8px); display: flex; gap: 6px; }
+.pills { position: absolute; z-index: 4; right: 10px; top: 10px; display: flex; gap: 6px; }
 .pill-btn { width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
+.pill-btn.primary { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
 .pill-btn:disabled { opacity: 0.45; }
 .studio-body { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; }
 .studio-body > .body { flex: 1; }
 /* M1-1h: a studioShell section fills its full-screen scrim. */
 .studio-scrim > .sheet.studio { height: 100dvh; }
 /* M1-1i side rail: right-edge tab and lens column under the pills, lens panel beside it; tucked away while painting. */
-.rail { position: absolute; z-index: 4; right: 0; top: calc(var(--header-h) + 64px); display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
+.rail { position: absolute; z-index: 4; right: 0; top: 64px; display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
 .rail-tab, .rail-btn { width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
 .rail-tab { border-radius: 14px 0 0 14px; border-right: 0; }
 .rail-btn { border-radius: 999px; margin-right: 6px; }
 .rail-btn[aria-pressed="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
-.rail-panel { position: absolute; z-index: 4; right: 56px; top: calc(var(--header-h) + 112px); width: min(240px, calc(100% - 68px)); max-height: 50vh; overflow: auto; box-sizing: border-box; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 8px; }
+.rail-panel { position: absolute; z-index: 4; right: 56px; top: 64px; width: min(240px, calc(100% - 68px)); max-height: 50vh; overflow: auto; box-sizing: border-box; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 8px; }
 .rail-panel h2 { margin: 0; font-size: 1rem; }
 .rail-panel .pick { min-height: 44px; }
 /* M1-1i: the Maker stage previews the resolved lighting (stage, then project, then day) with a token tint. */
-.lit-layer { position: absolute; z-index: 3; left: 0; right: 0; top: var(--header-h); bottom: calc(80px + env(safe-area-inset-bottom)); pointer-events: none; }
+.lit-layer { position: absolute; z-index: 3; left: 0; right: 0; top: 0; bottom: calc(80px + env(safe-area-inset-bottom)); pointer-events: none; }
 .lit-layer.lit-morning { background: var(--accent-soft); opacity: 0.28; }
 .lit-layer.lit-evening { background: var(--warn-soft); opacity: 0.45; }
 .lit-layer.lit-night { background: var(--stage-bg); opacity: 0.5; }
@@ -165,7 +173,7 @@ button:active:not(:disabled) { filter: brightness(0.94); }
 .drawer-item[hidden], .drawer-empty[hidden] { display: none; }
 .drawer-empty { width: 100%; }
 /* M1-1j Map Overview: a panel over the stage, under the top-right pills. */
-.map-overview { position: absolute; z-index: 4; left: 12px; right: 12px; top: calc(var(--header-h) + 60px); max-height: calc(100dvh - var(--header-h) - 150px); overflow: auto; box-sizing: border-box; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--sheet-shadow); display: flex; flex-direction: column; gap: 8px; }
+.map-overview { position: absolute; z-index: 4; left: 12px; right: 12px; top: 64px; max-height: calc(100dvh - 150px); overflow: auto; box-sizing: border-box; padding: 12px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: var(--sheet-shadow); display: flex; flex-direction: column; gap: 8px; }
 .mini-map { display: grid; gap: 1px; justify-content: center; align-self: center; max-width: 100%; overflow: auto; background: var(--line); border: 1px solid var(--line); }
 .mini-cell { min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 0; }
 .mini-cell.obj { box-shadow: inset 0 0 0 2px var(--accent); }
diff --git a/tools/maker/chrome.ts b/tools/maker/chrome.ts
index 021a710..6746b4c 100644
--- a/tools/maker/chrome.ts
+++ b/tools/maker/chrome.ts
@@ -2,7 +2,7 @@ import { icon, type IconName } from "./icons.ts";
 import { dockLayout, pillLayout, type ShellCtx } from "./registry.ts";
 /** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
 export type DockHost = { readonly open: string | null; readonly readOnly: boolean; readonly walls: boolean; readonly moving: boolean };
-export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean };
+export type PillHost = { readonly readOnly: boolean; readonly canUndo: boolean; readonly canRedo?: boolean };
 const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:walls": "wall", "dock:objects": "objects", "dock:units": "units", "dock:move": "move", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
 const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:walls": "s:dock:walls", "dock:objects": "s:tool:objects", "dock:units": "m:units", "dock:move": "s:dock:move", "dock:more": "s:tool:more" };
 const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
@@ -28,8 +28,15 @@ export function dockBar(host: DockHost): string {
 export function pillBar(host: PillHost): string {
   const ctx: ShellCtx = { readOnly: host.readOnly, caps: [], selection: "none" };
   const items = pillLayout(ctx).shown.map((item) => {
-    const act = PILL_ACT[item.id] ?? MORE_PILL, off = item.id === "pill:undo" && !host.canUndo ? " disabled" : "";
-    return '<button type="button" class="pill-btn" data-act="' + act + '" aria-label="' + item.label + '"' + off + ">" + glyph(item.id) + "</button>";
+    const act = PILL_ACT[item.id] ?? MORE_PILL;
+    if (item.id === "pill:undo") {
+      const off = host.canUndo ? "" : " disabled";
+      const undo = '<button type="button" class="pill-btn" data-act="s:undo" aria-label="Undo"' + off + ">" + glyph(item.id) + "</button>";
+      return host.canRedo === true ? '<span class="pill-split">' + undo + '<button type="button" class="pill-btn" data-act="s:redo" aria-label="Redo">' + icon("redo") + "</button></span>" : undo;
+    }
+    const cls = item.id === "pill:play" ? "btn primary pill-btn" : "pill-btn";
+    const label = item.id === "pill:play" ? "Test" : item.label;
+    return '<button type="button" class="' + cls + '" data-act="' + act + '" aria-label="' + label + '">' + glyph(item.id) + "</button>";
   });
   return '<div class="pills" role="group" aria-label="Stage pills">' + items.join("") + "</div>";
 }
diff --git a/tools/maker/drawer.ts b/tools/maker/drawer.ts
index 3429881..758355e 100644
--- a/tools/maker/drawer.ts
+++ b/tools/maker/drawer.ts
@@ -67,5 +67,5 @@ export function mapOverview(name: string, cols: number, rows: number, cells: rea
     const c = i % Math.max(1, cols), r = Math.floor(i / Math.max(1, cols)), mark = cell.unit ? " unit" : cell.object ? " obj" : "";
     return `<button type="button" class="mini-cell t-${esc(cell.tone)}${mark}" data-act="s:map:go:${c},${r}" aria-label="Go to tile ${c},${r}"></button>`;
   }).join("");
-  return `<div class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"><div class="sheet-head"><h2>Map Overview</h2><button type="button" class="btn icon" data-act="s:map:close" aria-label="Close">${icon("close")}</button></div><p class="sub">${esc(name)} · ${cols}×${rows}</p><div class="mini-map" style="grid-template-columns:repeat(${cols},${px}px);grid-auto-rows:${px}px">${mini}</div><div class="map-acts"><button type="button" class="btn ghost" data-act="s:recentre">Fit and recentre</button><button type="button" class="btn ghost" data-act="m:switch">Stages &amp; maps</button></div></div>`;
+  return `<div class="map-overview" role="dialog" aria-label="Map Overview" data-sheet="map"><div class="sheet-head"><h2>Map Overview</h2><button type="button" class="btn icon" data-act="s:map:close" aria-label="Close">${icon("close")}</button></div><p class="sub">${esc(name)} · ${cols}×${rows}</p><div class="mini-map" style="grid-template-columns:repeat(${cols},${px}px);grid-auto-rows:${px}px">${mini}</div><div class="map-acts"><button type="button" class="btn ghost" data-act="s:recentre">Fit and recentre</button><button type="button" class="btn ghost" data-act="s:cam:out" aria-label="Zoom out">−</button><button type="button" class="btn ghost" data-act="s:cam:in" aria-label="Zoom in">+</button></div></div>`;
 }
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index d6de037..f8733f5 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -126,7 +126,7 @@ function placeRadial(root: HTMLElement): void {
     return;
   }
   const cell = root.querySelector('[data-act="s:cell:' + (ring.getAttribute("data-at") ?? NO_KEY) + '"]'), box = (cell ?? ring).getBoundingClientRect();
-  const dock = root.querySelector(".toolbar.dock6"), top = root.querySelector(".topbar"), dockTop = dock === null ? window.innerHeight - DOCK_H : dock.getBoundingClientRect().top;
+  const dock = root.querySelector(".toolbar.dock6"), top = root.querySelector(".pills, .stage-pill"), dockTop = dock === null ? window.innerHeight - DOCK_H : dock.getBoundingClientRect().top;
   const at = clampRing(box.left + box.width / 2, box.top + box.height / 2, RADIAL_REACH, window.innerWidth, window.innerHeight, { top: top === null ? EDGE_PAD : top.getBoundingClientRect().bottom + EDGE_PAD, right: EDGE_PAD, bottom: window.innerHeight - dockTop + EDGE_PAD, left: EDGE_PAD });
   ring.style.left = at.x + "px";
   ring.style.top = at.y + "px";
diff --git a/tools/maker/icons.ts b/tools/maker/icons.ts
index fa3f789..94a4aba 100644
--- a/tools/maker/icons.ts
+++ b/tools/maker/icons.ts
@@ -1,6 +1,7 @@
 const PATHS = {
   play: `<path d="M8 5l11 7-11 7z" fill="currentColor"/>`,
   undo: `<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>`,
+  redo: `<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>`,
   more: `<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>`,
   back: `<path d="M15 6l-6 6 6 6"/>`,
   save: `<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>`,
diff --git a/tools/maker/rail.ts b/tools/maker/rail.ts
index 0d911f9..5936cdb 100644
--- a/tools/maker/rail.ts
+++ b/tools/maker/rail.ts
@@ -4,7 +4,7 @@ import { studioShell } from "./studio.ts";
 import { lightingOf, LIGHTING_VALUES, type LightingName } from "../../src/project/load/index.ts";
 type Obj = Record<string, unknown>;
 /** M1-1i: the collapsible right-edge side rail ("lenses") drawn from the registry's rail rows, the Lighting lens and Project Settings with the Theme choice. */
-export type RailHost = { readonly files: Obj; readonly stage: Obj; readonly readOnly: boolean; readonly painting: boolean; readonly swatches: string };
+export type RailHost = { readonly files: Obj; readonly stage: Obj; readonly readOnly: boolean; readonly painting: boolean; readonly gridOn: boolean; readonly simple: boolean };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const amp = String.fromCharCode(38);
 const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
@@ -19,7 +19,7 @@ export function railShut(): void {
   open = false;
   lens = "";
 }
-const GLYPH: Readonly<Record<string, IconName>> = { "rail:colours": "paint", "rail:lighting": "levels", "rail:camera": "map", "rail:rules": "rules" };
+const GLYPH: Readonly<Record<string, IconName>> = { "rail:lighting": "levels", "rail:rules": "rules", "rail:view": "grid", "rail:hud": "edit" };
 const pressed = (on: boolean): string => 'aria-pressed="' + (on ? "true" : "false") + '"';
 const NAMES: Readonly<Record<string, string>> = { day: "Day", morning: "Morning", evening: "Evening", night: "Night" };
 const nameOf = (lit: string): string => {
@@ -40,17 +40,14 @@ function lightingLens(host: RailHost): string {
   const project = LIGHTING_VALUES.map((lit) => pick("s:lit:project:" + lit, nameOf(lit), (proj ?? DAY) === lit, host.readOnly));
   return '<p class="sub">This stage · now ' + nameOf(now) + '</p><div class="chips">' + stage.join("") + '</div><p class="sub">Project default</p><div class="chips">' + project.join("") + '</div><div class="rail-slot" data-slot="horizon"></div>';
 }
-function cameraLens(): string {
-  return '<div class="chips">' + pick("s:recentre", "Fit and recentre", false, false) + pick("s:cam:in", "Zoom in", false, false) + pick("s:cam:out", "Zoom out", false, false) + "</div>";
+function viewLens(host: RailHost): string {
+  return '<div class="chips">' + pick("s:grid", "Grid lines", host.gridOn, false) + pick("s:simple", "Simple blocks", host.simple, false) + pick("s:more:art", "Background art", false, false) + "</div>";
 }
 function lensBody(host: RailHost): string {
-  if (lens === "rail:colours") {
-    return '<p class="sub">Ground colours and materials on this stage. Pick one to paint it.</p><div class="chips">' + host.swatches + "</div>";
-  }
   if (lens === "rail:lighting") {
     return lightingLens(host);
   }
-  return lens === "rail:camera" ? cameraLens() : "";
+  return lens === "rail:view" ? viewLens(host) : "";
 }
 /** The rail: an edge tab on the right, the four lens buttons when open; tucked away while painting. */
 export function railHtml(host: RailHost): string {
diff --git a/tools/maker/registry.ts b/tools/maker/registry.ts
index 2af97eb..b3827ee 100644
--- a/tools/maker/registry.ts
+++ b/tools/maker/registry.ts
@@ -13,7 +13,7 @@ const row = (id: string, slot: Slot, label: string, needs: readonly string[] = [
 export const REGISTRY: readonly Item[] = [
   row("dock:paint", "dock", "Paint", [], editable), row("dock:walls", "dock", "Walls", [], editable), row("dock:objects", "dock", "Objects", [], editable),
   row("dock:units", "dock", "Units"), row("dock:move", "dock", "Move", [], editable), row("dock:more", "dock", "More"),
-  row("rail:colours", "rail", "Colours / Materials"), row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:camera", "rail", "Camera"), row("rail:rules", "rail", "Stage Rules"),
+  row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:rules", "rail", "Stage Rules"), row("rail:view", "rail", "View & Art"), row("rail:hud", "rail", "Game UI", ["hudKit"]),
   row("drawer:terrain", "drawer", "Terrain"), row("drawer:props", "drawer", "Props"), row("drawer:recipes", "drawer", "Recipes", ["recipes"]), row("drawer:units", "drawer", "Units"), row("drawer:links", "drawer", "Links"),
   row("pill:undo", "pill", "Undo", [], editable), row("pill:map", "pill", "Map"), row("pill:play", "pill", "Play"), row("pill:more", "pill", "More"),
   row("radial:unit", "radial", "Unit actions", [], on("unit")), row("radial:object", "radial", "Object actions", [], on("object")),
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 7028067..3ed631a 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -1,5 +1,5 @@
 import { badge, stageFor } from "../../src/editor/unit/panel.ts";
-import { prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
+import { prefix, storedRev, ulid, type DocText } from "../../src/editor/project/home.ts";
 import { planSave } from "../../src/editor/project/save.ts";
 import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
 import { retile } from "../../src/editor/stage/retile.ts";
@@ -140,7 +140,12 @@ async function writeMap(io: Io, files: DocText, rev: number, map: Obj): Promise<
   const wrote = await commitWrites(io.store, prefix(io.id), await starterSave(io, files, next, rev, plan.writes));
   if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
   const same = sess.draft === map; if (same) { sess.draft = null; sess.painting = null; sess.label = ""; sess.note = null; }
-  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: !same };
+  const saved = await readTree(io.store, prefix(io.id));
+  return { ok: true, files: saved, rev: savedRev(saved, plan.writes.length > 0 ? rev + 1 : rev), dirty: !same };
+}
+function savedRev(files: DocText, fallback: number): number {
+  const parsed = parseProject(files);
+  return parsed.ok ? storedRev(parsed.files) : fallback;
 }
 async function writeParts(io: Io, files: DocText, rev: number, parts: Readonly<Record<string, Obj>>): Promise<Saved> {
   const next = { ...files }; for (const [path, doc] of Object.entries(parts)) next[path] = JSON.stringify(doc);
@@ -148,7 +153,8 @@ async function writeParts(io: Io, files: DocText, rev: number, parts: Readonly<R
   if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
   const wrote = await commitWrites(io.store, prefix(io.id), await starterSave(io, files, next, rev, plan.writes));
   if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
-  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: false };
+  const saved = await readTree(io.store, prefix(io.id));
+  return { ok: true, files: saved, rev: savedRev(saved, plan.writes.length > 0 ? rev + 1 : rev), dirty: false };
 }
 async function saveDocs(io: Io, host: Host, parts: Readonly<Record<string, Obj>>): Promise<StageOut> {
   const saved = await writeParts(io, host.files, host.rev, parts);
@@ -352,11 +358,13 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
   for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
     const id = tileId(map, c, r), label = typeLabel(slice, id), mark = marksBy.get(`${c},${r}`) ?? null;
     const hit = linksBy.get(`${c},${r}`), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
-    const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
     const sit = seatsBy.get(`${c},${r}`), wide = sit === undefined ? 1 : (sit.seat.footprint ?? ONE_CELL).w;
     const art = sit === undefined || sess.simple ? "" : sit.recipe !== null ? recipeObjectPicture(files, map, sit.recipe, wide, sit.nudge) : sit.assetId === null ? "" : objectPicture(files, map, sit.assetId, wide, sit.nudge, sit.facing);
-    const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id) + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
+    const unitPics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id);
+    const tokenCls = mark === null || unitPics.includes('class="tall"') ? "" : mark.pill === "Enemy" ? " token foe" : mark.pill === "You" ? " token you" : " token npc";
+    const who = mark === null ? "" : `<span class="who${tokenCls}">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
+    const pics = unitPics + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
     const marked = `${coversBy.has(`${c},${r}`) ? " data-obj" : ""}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
     html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
   }
@@ -399,7 +407,7 @@ export function stageScreen(stageId: string, host: Host): string {
   const code = host.banner !== null && host.banner.startsWith("Couldn't save") ? "writeFailed" : host.banner !== null && host.banner.startsWith("This project changed") ? "staleRev" : "";
   const banner = host.banner === null ? "" : `<p class="banner bad" role="alert"${code === "" ? "" : ` data-error="${code}"`}>${esc(host.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`;
   const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
-  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
+  const bar = `<button type="button" class="stage-pill" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button>`;
   const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
   const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
   const rows = sheetRows(got.slice, mark !== null);
@@ -423,16 +431,8 @@ export function stageScreen(stageId: string, host: Host): string {
   const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
-  const hide = host.readOnly || over !== "" || sess.tool !== null, redoOk = canRedo(sess);
-  const undoBtn = !canUndo(sess.stack) && !redoOk ? "" : `<button type="button" class="undo-chip" data-act="s:undo"` + (canUndo(sess.stack) ? "" : " disabled") + `><span>` + icon("undo") + `Undo</span></button>`;
-  const redoBtn = redoOk ? `<button type="button" class="redo-chip" data-act="s:redo"><span>Redo</span></button>` : "";
-  const undo = hide || undoBtn + redoBtn === "" ? "" : `<div class="float">` + undoBtn + redoBtn + `</div>`;
-  const pills = pillBar({ readOnly: host.readOnly, canUndo: canUndo(sess.stack) });
-  const swatches = sheetRows(got.slice, false).map((row) => {
-    const pic = chipPicture(got.parsed, got.map, row.id);
-    return `<button type="button" class="pick" data-act="s:rail:paint:${esc(row.id)}"${host.readOnly ? " disabled" : ""}>${pic === "" ? `<span class="sw t-${tone(row.id)}"></span>` : pic}${esc(row.label)}</button>`;
-  }).join("");
-  const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint", swatches });
+  const pills = pillBar({ readOnly: host.readOnly, canUndo: canUndo(sess.stack), canRedo: canRedo(sess) });
+  const rail = railHtml({ files: got.parsed, stage: got.stage, readOnly: host.readOnly, painting: sess.painting !== null || sess.tool === "paint", gridOn: sess.gridOn, simple: sess.simple });
   const mapCols = typeof got.map["cols"] === "number" ? got.map["cols"] : 0, mapRows = typeof got.map["rows"] === "number" ? got.map["rows"] : 0, objs = mapOpen() ? placedRows(got.map, tileOf(got)) : [];
   const mini: MiniCell[] = [];
   for (let r = 0; mapOpen() && r < mapRows; r += 1) {
@@ -442,7 +442,7 @@ export function stageScreen(stageId: string, host: Host): string {
   }
   const overMap = mapOpen() ? mapOverview(name, mapCols, mapRows, mini) : "";
   const wheel = radialView(got, placed, host);
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><button type="button" class="recentre-pill" data-act="s:recentre" aria-label="Recentre">Recentre</button><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${overMap}${pills}${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}<div class="radial-layer">${wheel}</div>`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, liveSel(got, placed), got.parsed, placedRows(got.map, tileOf(got)), ghostCells(got, placed))}</div><div class="lit-layer lit-${lightingOf(got.parsed["project.json"], got.stage)}" aria-hidden="true"></div>${rail}${overMap}${pills}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${dockBar({ open: rulesOpen() ? "rules" : sess.tool, readOnly: host.readOnly, walls: sess.walls && sess.tool === "paint", moving: sess.movePick || sess.moving !== null || sess.objMoving !== null })}${over}<div class="radial-layer">${wheel}</div>`;
 }
 /** The docs as they are now, in the old snapshot shapes, so Undo can keep them for Redo. */
 function currentDocs(files: DocText): { readonly map: Obj | null; readonly stage: Obj | null } {
@@ -686,9 +686,12 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     if (host.readOnly) {
       return kept(host);
     }
-    await pickTool("paint", stageId, host, io);
+    const out = await pickTool("paint", stageId, host, io);
+    if (out.banner !== null) {
+      return out;
+    }
     sess.tool = "paint";
-    return stageClick("s:paint:" + act.slice(13), stageId, host, io);
+    return stageClick("s:paint:" + act.slice(13), stageId, out, io);
   }
   if (host.readOnly) return kept(host);
   const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
@@ -868,8 +871,16 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act.startsWith("s:unit:") && sess.pick !== null && sess.sheet !== null) {
     const id = act.slice(7), at = sess.sheet;
     if (sess.pick === "enemy") { const next = addEnemy(got.stage, id, at); if (next === null) return kept(host); sess.pick = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
-    const index = list(got.stage["neutrals"]).length; sess.pick = null; sess.sheet = null; sess.ask = index; sess.talking = false; sess.line = "";
-    return commitStage(io, host, addNeutral(got.stage, id, at), got.stage);
+    const index = list(got.stage["neutrals"]).length;
+    sess.pick = null;
+    sess.sheet = null;
+    const out = await commitStage(io, host, addNeutral(got.stage, id, at), got.stage);
+    if (out.banner === null) {
+      sess.ask = index;
+      sess.talking = false;
+      sess.line = "";
+    }
+    return out;
   }
   if (act === "s:stand" && sess.ask !== null) { const index = sess.ask; sess.ask = null; sess.talking = false; return commitStage(io, host, standHere(got.stage, index), got.stage); }
   if (act === "s:talk-open" && sess.ask !== null) { sess.talking = true; sess.line = lineOf(got.parsed, got.stage, sess.ask); return kept(host); }
```

## Verification

- `npm run green`: 1524 pass, 0 fail (FLOOR 1524); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations (202 modules, 572 dependencies); `eslint` 0 warnings/errors; root & tools `tsc` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh b10091b0`: 289 changed lines (+208 -81), well under the 350 target and 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `b2s` smoke (`CHROME=/usr/bin/google-chrome`) on non-zero port 4179: 37 ok, 0 FAIL (`SMOKE PASS`); `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` (`cb9e37b4`) unchanged.
- Live headless Chrome (touch) at `390x844` and `360x800` (22/22 PASS, 0 page errors):
  - Single floating `.stage-pill` + top-right `.pills` (split `Undo | Redo` halves `44x44px`, `Map`, `Play` `aria-label="Test"`, Menu) with 0 horizontal overflow and 0 collision; no `header.topbar`, `.undo-chip`, `.redo-chip`, or `.recentre-pill`.
  - Stage warning banner clears `.pills` and `.stage-pill` (`bTop 62 >= pBot 54`).
  - `grid-patch.ts` persistent `.grid` DOM preserved across cell taps.
  - `rail:view` opens View & Art (`Grid lines`, `Simple blocks`, `Background art`); `rail:colours` and `rail:camera` gone.
  - `Map Overview` `-` / `+` zoom buttons (`>=44px`) update stage camera transform (`scale(1) -> scale(1.25)`); `Stages & maps` removed.
  - Blank-project exact CEO repro: create unit `"Yo"`, paint + close Paint, place `"Yo"` as NPC at `2,7` -> 0 `staleRev` banner, `"What do they do?"` opens, `"Just stand here"` leaves `"Yo"` placed at `2,7` with `.who.token.npc`.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` sha256 `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`.

## Handback

- Push branch `step/m1-1l-r1-chatA` to `origin` (never `main`).
- Commit the 3-file handback set under `handback/step-m1-1l/r1/`: `HANDBACK.md`, `changed-files.txt`, and `stat.txt` in the last commit.
- `HANDBACK.md` quotes the tip sha and tree, test counts (green summary only, never a full test log), the `step-size` line, the tools `tsc` count (must be 0), the `b2s` smoke lines, the 4 permanent pin lines (`body.ts` blob, `b2s` sums, `core-types` sha, `depcruise` blob), and a `Helpers & self-review` section.
- Zero local paths: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-m1-1l` must print `handback paths: 0 hits`.
