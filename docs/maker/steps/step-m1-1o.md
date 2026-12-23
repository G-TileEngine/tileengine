# Step M1-1o r1 — Toy-Box visual skin, picture icons & Test-mode unit framing fix

**Done means:**
- **QA P0-1 fix — Test mode visibly draws units on both Demo and Blank (`tools/play-stage/camera-touch.ts`, `tools/play-stage/page.ts`):**
  - Export pure helpers `backingOf(canvasW, canvasH, clientW, clientH, dpr)` and `centreTarget(at, cols, rows)` from `tools/play-stage/camera-touch.ts`. `backingOf` reads the canvas's actual backing dimensions and backing ratio when `ResizeObserver` has sized `#board` (falling back to `client * dpr` only before the first resize while `#board` is still the default `300x150`).
  - `tools/play-stage/page.ts` uses `backingOf` in `band()` and `seat()`, tracks `seatKey = "<devW>x<devH>"` so an actual backing resize re-seats once cleanly without clobbering manual camera overrides, centres on `centreTarget(match.recentreTarget(), cols, rows)` (active player unit when present, else map centre — fixing Blank projects with 0 player units), and makes `Recentre` restore both the fitted zoom and centred framing.
  - Result: Demo Test opens framed on all 7/7 units (instead of 3x over-zoomed on an empty top-left corner with `Recentre` clamped to `0,0`), and Blank Test opens framed on placed units / map centre with working `Recentre`.
- **Slice D — Colourful Toy-Box Visual Skin & Picture Icons (`tools/maker/`):**
  - **Tokens (`tools/maker/tokens.css`):** define `--toy-rim`, `--toy-shadow`, and 6 per-tone gradient/ink palettes (`--toy-paint-*`, `--toy-erase-*`, `--toy-events-*`, `--toy-more-*`, `--toy-ok-*`, `--toy-indigo-*`) strictly inside `tokens.css` across all 3 theme blocks (`:root`, `html[data-theme="dark"]`, and `@media (prefers-color-scheme: dark)`). All existing light and dark tokens stay untouched.
  - **Offline multi-tone picture icons (`tools/maker/toy-icons.ts`):** separate module (never inside monochrome `PATHS` in `icons.ts`, keeping `f1-look-kit.test.ts` green) using only `var(--toy-*)` CSS variables (zero raw `#hex`/`rgb(`/`hsl(` literals, keeping `maker-law.test.ts` green). Exports `TOY_ICON_NAMES`, `toyIcon(name)` (`<svg class="toy-ico">`), and `toyBadge(name, tone)` (`<span class="toy-badge" data-tone="...">`).
  - **Declarative `data-tone` wiring:**
    - `tools/maker/chrome.ts`: bottom dock buttons (`Paint`, `Erase`, `Events`, `More`) render `toyIcon` and `data-tone` (placed after `aria-pressed` so existing dock assertions hold); top-row pills keep monochrome `icon` and calm legibility.
    - `tools/maker/radial.ts`: radial wedges carry `data-tone`, `toyIcon`, and a `<span>` label; `.radial-hub` gets a readable pill backing in `app.css`.
    - `tools/maker/tool-bar.ts`: `More` studio cards render a `36x36px` rounded tinted `.toy-badge`.
    - `tools/maker/stage-sheets.ts`: `Add here` unit rows (`Your team start`, `NPC`, `Enemy`) render a `36x36px` rounded tinted `.toy-badge` inside `.place-row` while preserving `btn ghost`.
  - **Tactile styling (`tools/maker/app.css`):** `2px` crisp `--toy-rim` inner rim, vertical per-tone gradients, tactile bottom ledge + `--toy-shadow`, active press dip (`translateY(1px)`), and `>=44px` touch targets with 0 horizontal overflow at `390x844` and `360x800`.
- **Tests and floor:** update `tests/tools/m1-1k-radial.test.ts:36` `wedges` helper regex to read the `<span>` label inside `.wedge` buttons; add `tests/tools/m1-1o-toybox-play-units.test.ts` (4 tests); bump `tests/FLOOR` from `1533` to `1537`.

## Scope & layer rules

- Maker UI (`tools/maker/`), Test-mode camera/framing (`tools/play-stage/camera-touch.ts`, `tools/play-stage/page.ts`), and `tests/` only. Zero changes to `src/core/`, `src/sim/`, `src/art/`, `src/runtime/`, `src/editor/`, or stored project/stage JSON schemas.
- `maker-law.test.ts`: zero hex/rgb/hsl colour literals outside `tools/maker/tokens.css`.
- `f1-look-kit`: monochrome `icons.ts` `PATHS` unchanged (fill only on `play` and `more`), no forbidden glyphs (`⋯`, `▶`), `>=44px` touch targets, single primary on Stage (`s:test`), zero horizontal overflow at `390x844` and `360x800`, no nested `.sheet.studio`.
- Rule 8 (one statement per line, including tests), Law 10 (reader never rewrites stored data), Law 12 (no bare literal right of `??`), Law 13 (bounded memory), and P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`) apply.
- Keep Play pill `aria-label="Test"`, `M1-1a2` persistent `.grid` DOM, `MakerCommand` Undo/Redo, and save flushes.

## Out of scope / do not touch

- **Deferred to the post-`M1-1o` clean-code & regression sweep:** remaining P1/P2 audit items from `pre-sweep-blank-demo-audit.md` (Blank cell size default, Dismiss/rail overlap, toast overlap, Objects drawer raw slugs via `friendlyName()`, Lighting rail dynamic label, dead CSS / unused exports cleanup, `core-types.ts` box-path comment).
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `src/core/`, `src/sim/`, `src/art/`, `src/runtime/`, `src/editor/`, this guide, and `gh-pages`. The M1-1o builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `07b0f42` |
| `tests/tools/m1-1k-radial.test.ts` | M | `524775a` |
| `tests/tools/m1-1o-toybox-play-units.test.ts` | A | `3953f34` |
| `tools/maker/app.css` | M | `5907499` |
| `tools/maker/chrome.ts` | M | `8137adf` |
| `tools/maker/radial.ts` | M | `8d32e86` |
| `tools/maker/stage-sheets.ts` | M | `00607a1` |
| `tools/maker/tokens.css` | M | `cfab23e` |
| `tools/maker/tool-bar.ts` | M | `160bfc4` |
| `tools/maker/toy-icons.ts` | A | `7960199` |
| `tools/play-stage/camera-touch.ts` | M | `88883ec` |
| `tools/play-stage/page.ts` | M | `98fccac` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/m1-1o-toybox-play-units.test.ts` (4):
  1. P0-1 camera backing & Recentre: `backingOf` returns actual backing size and ratio when `canvas.width` differs from `clientWidth * dpr` (`390x664` -> `s = 2` on Demo instead of `6`), preserves hi-DPI `1170x1992` -> `s = 6`, falls back cleanly on `300x150`, and `centreTarget` falls back to map centre when `recentreTarget()` is null.
  2. P0-1 Demo units: `openProject` + `createMatch` + `createSceneLink` on `data/templates/demo.tileproj` exposes all 7 units in `standing` with resolvable assets and pixels.
  3. Slice D tokens & icons: `tokens.css` defines all `--toy-*` tokens in all 3 theme blocks, `toy-icons.ts` has `>=16` offline SVGs with zero raw colour literals, and `icons.ts` monochrome `PATHS` keeps fill only on `play` and `more`.
  4. Slice D wiring: `dockBar`, `radialHtml`, `moreSheet`, and `placeButtons` emit declarative `data-tone` attributes with `.toy-ico` / `.toy-badge`.
- Updated existing test (1 file): `tests/tools/m1-1k-radial.test.ts` (`wedges` helper regex reads `<span>` label inside `.wedge` buttons).

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `9ebd5790fff1b1cf6c0ad7da7f2b557d29b187f1` (FLOOR 1533). Current `origin/main` is that commit, a docs-only child of the M1-1n merge. If main has moved only by docs commits, or CoS has pushed the M1-1o kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1o.md` and cut `step/m1-1o-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `acaea17e`, tree `d8d9fb4a` on `9ebd5790`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 04cad1a..07b0f42 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1533
+1537
diff --git a/tests/tools/m1-1k-radial.test.ts b/tests/tools/m1-1k-radial.test.ts
index 42ed7e0..524775a 100644
--- a/tests/tools/m1-1k-radial.test.ts
+++ b/tests/tools/m1-1k-radial.test.ts
@@ -33,7 +33,7 @@ const run = async (acts: readonly string[], host: Host, io: { store: ReturnType<
   for (const act of acts) out = await stageClick(act, STAGE, out, io);
   return out;
 };
-const wedges = (html: string): string[] => [...html.matchAll(/class="wedge[^"]*" data-act="s:rad:([^"]+)"[^>]*>([^<]*)</g)].map((m) => m[2] ?? "");
+const wedges = (html: string): string[] => [...html.matchAll(/class="wedge[^"]*" data-act="s:rad:([^"]+)"[^>]*>(?:<svg[^>]*>.*?<\/svg>)?<span>([^<]*)<\/span>/g)].map((m) => m[2] ?? "");
 const wheel = (html: string): string | null => /data-radial="(\w+)"/.exec(html)?.[1] ?? null;
 const objsOf = (files: unknown): Obj[] => {
   const p = parseProject(files as Record<string, string>);
diff --git a/tests/tools/m1-1o-toybox-play-units.test.ts b/tests/tools/m1-1o-toybox-play-units.test.ts
new file mode 100644
index 0000000..3953f34
--- /dev/null
+++ b/tests/tools/m1-1o-toybox-play-units.test.ts
@@ -0,0 +1,96 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
+import { dockBar } from "../../tools/maker/chrome.ts";
+import { ICON_NAMES, icon } from "../../tools/maker/icons.ts";
+import { RADIAL_ACTIONS, radialHtml } from "../../tools/maker/radial.ts";
+import { placeButtons } from "../../tools/maker/stage-sheets.ts";
+import { moreSheet } from "../../tools/maker/tool-bar.ts";
+import { TOY_ICON_NAMES, toyBadge, toyIcon } from "../../tools/maker/toy-icons.ts";
+import { fit } from "../../tools/play-stage/board.ts";
+import { backingOf, centreTarget } from "../../tools/play-stage/camera-touch.ts";
+import { picturesOf, sourceOf } from "../../tools/play-stage/looks.ts";
+import { createMatch } from "../../tools/play-stage/match.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const readJsonTree = (dir: string, base = ""): Record<string, unknown> => {
+  const out: Record<string, unknown> = {};
+  for (const name of readdirSync(dir)) {
+    const full = join(dir, name);
+    const rel = base === "" ? name : `${base}/${name}`;
+    if (statSync(full).isDirectory()) {
+      Object.assign(out, readJsonTree(full, rel));
+    } else if (name.endsWith(".json")) {
+      out[rel] = JSON.parse(readFileSync(full, "utf8")) as unknown;
+    }
+  }
+  return out;
+};
+
+test("M1-1o P0-1: backingOf uses actual canvas backing size and ratio so Test mode does not over-zoom and hide units", () => {
+  const cssBacked = backingOf(390, 664, 390, 664, 3);
+  assert.deepEqual(cssBacked, { devW: 390, devH: 664, ratio: 1 });
+  assert.equal(fit(cssBacked.devW, cssBacked.devH, 6, 9, cssBacked.ratio, { w: 32, h: 32 }).s, 2);
+  const hiDpi = backingOf(1170, 1992, 390, 664, 3);
+  assert.deepEqual(hiDpi, { devW: 1170, devH: 1992, ratio: 3 });
+  assert.equal(fit(hiDpi.devW, hiDpi.devH, 6, 9, hiDpi.ratio, { w: 32, h: 32 }).s, 6);
+  const rawDefault = backingOf(300, 150, 390, 664, 3);
+  assert.deepEqual(rawDefault, { devW: 1170, devH: 1992, ratio: 3 });
+  assert.deepEqual(centreTarget(null, 14, 18), { c: 7, r: 9 });
+  assert.deepEqual(centreTarget({ c: 0, r: 8 }, 6, 9), { c: 0, r: 8 });
+});
+
+test("M1-1o P0-1: Demo Test scene exposes all 7 units with resolvable assets and pixels", () => {
+  const opened = openProject(readJsonTree(join(root, "data/templates/demo.tileproj")));
+  if (opened.docs === null) {
+    assert.fail("demo docs missing");
+  }
+  const match = createMatch(opened.docs);
+  const raw = match.scene();
+  assert.equal(raw.units.length, 7);
+  const link = createSceneLink(sourceOf((id) => match.pixels(id)));
+  const pixels = picturesOf((id) => match.pixels(id), link);
+  const linked = link.scene(raw, { tMs: 0, stepMs: 16, lite: false });
+  const standingUnits = linked.standing.filter((s) => s.kind === "unit");
+  assert.equal(standingUnits.length, 7);
+  for (const unit of standingUnits) {
+    assert.notEqual(pixels(unit.sheet.id), undefined, unit.sheet.id);
+  }
+});
+
+test("M1-1o Slice D: Toy-Box tokens live in all 3 theme blocks of tokens.css and toy-icons use only CSS variables", () => {
+  const css = readFileSync(join(root, "tools/maker/tokens.css"), "utf8");
+  const darkAt = css.indexOf('html[data-theme="dark"]');
+  const mediaAt = css.indexOf("@media (prefers-color-scheme: dark)");
+  const bodyAt = css.indexOf("\nbody");
+  for (const name of ["--toy-rim:", "--toy-shadow:", "--toy-paint-a:", "--toy-erase-a:", "--toy-events-a:", "--toy-more-a:", "--toy-ok-a:", "--toy-indigo-a:"]) {
+    assert.equal(css.slice(0, darkAt).includes(name), true, `light ${name}`);
+    assert.equal(css.slice(darkAt, mediaAt).includes(name), true, `dark ${name}`);
+    assert.equal(css.slice(mediaAt, bodyAt).includes(name), true, `media ${name}`);
+  }
+  assert.ok(TOY_ICON_NAMES.length >= 16);
+  for (const name of TOY_ICON_NAMES) {
+    const svg = toyIcon(name);
+    assert.match(svg, /^<svg class="toy-ico" viewBox="0 0 24 24" aria-hidden="true">.+<\/svg>$/);
+    assert.equal(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/.test(svg), false, name);
+  }
+  assert.deepEqual(ICON_NAMES.filter((n) => icon(n).includes("fill=")), ["play", "more"]);
+});
+
+test("M1-1o Slice D: dock, radial wedges, studio cards, and Add-here rows carry data-tone and multi-tone picture icons", () => {
+  const dock = dockBar({ open: null, readOnly: false, walls: false, moving: false });
+  assert.equal(dock.includes('data-tone="paint"') && dock.includes('data-tone="erase"') && dock.includes('data-tone="events"') && dock.includes('data-tone="more"'), true);
+  assert.equal(dock.includes('class="toy-ico"'), true);
+  const wheel = radialHtml({ who: "unit", at: "0,8", title: "Knight", actions: RADIAL_ACTIONS.unit, first: "what", page: 0 });
+  assert.equal(wheel.includes('data-tone="events"') && wheel.includes('data-tone="paint"') && wheel.includes('data-tone="erase"'), true);
+  assert.equal(wheel.includes('class="toy-ico"'), true);
+  const studios = moreSheet(["bakeSketchbook", "combatRoom", "sceneDirector", "mods"]);
+  assert.equal(studios.includes('class="toy-badge"'), true);
+  const addHere = placeButtons([{ id: "spawn", label: "Your team start" }, { id: "npc", label: "NPC" }, { id: "enemy", label: "Enemy" }]);
+  assert.equal(addHere.includes('class="toy-badge" data-tone="ok"') && addHere.includes('class="toy-badge" data-tone="events"') && addHere.includes('class="toy-badge" data-tone="erase"'), true);
+  assert.equal(toyBadge("effects", "more").includes('data-tone="more"'), true);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index adf8f9d..5907499 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -193,3 +193,21 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .tray-pill > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
 .tray-min .btn.icon[aria-label="Expand palette"] .ico { transform: rotate(180deg); }
 .cell.ev { outline: 3px dashed var(--accent); outline-offset: -3px; }
+
+/* M1-1o: Toy-Box tactile skin, per-tone gradients, multi-tone picture icons, and 36 px studio/unit badges. */
+.toy-ico { width: 22px; height: 22px; flex: none; display: block; }
+.toy-badge { width: 36px; height: 36px; flex: none; border-radius: 10px; display: inline-grid; place-items: center; border: 2px solid var(--toy-rim); box-shadow: 0 2px 0 var(--toy-lip), var(--toy-shadow); }
+.place-row { justify-content: flex-start; gap: 10px; text-align: left; }
+.stage-pill, .pill-btn, .pill-split { box-shadow: inset 0 0 0 2px var(--toy-rim), var(--toy-shadow); }
+.dock6 .tool { box-shadow: inset 0 0 0 2px var(--toy-rim), 0 3px 0 var(--toy-lip), var(--toy-shadow); }
+.dock6 .tool:active:not(:disabled) { transform: translateY(1px); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 1px 0 var(--toy-lip); }
+.dock6 .tool[data-tone="paint"], .radial .wedge[data-tone="paint"], .toy-badge[data-tone="paint"] { background: linear-gradient(180deg, var(--toy-paint-a), var(--toy-paint-b)); color: var(--toy-paint-ink); }
+.dock6 .tool[data-tone="erase"], .radial .wedge[data-tone="erase"], .toy-badge[data-tone="erase"] { background: linear-gradient(180deg, var(--toy-erase-a), var(--toy-erase-b)); color: var(--toy-erase-ink); }
+.dock6 .tool[data-tone="events"], .radial .wedge[data-tone="events"], .toy-badge[data-tone="events"] { background: linear-gradient(180deg, var(--toy-events-a), var(--toy-events-b)); color: var(--toy-events-ink); }
+.dock6 .tool[data-tone="more"], .radial .wedge[data-tone="more"], .toy-badge[data-tone="more"] { background: linear-gradient(180deg, var(--toy-more-a), var(--toy-more-b)); color: var(--toy-more-ink); }
+.dock6 .tool[data-tone="ok"], .radial .wedge[data-tone="ok"], .toy-badge[data-tone="ok"] { background: linear-gradient(180deg, var(--toy-ok-a), var(--toy-ok-b)); color: var(--toy-ok-ink); }
+.dock6 .tool[data-tone="indigo"], .radial .wedge[data-tone="indigo"], .toy-badge[data-tone="indigo"] { background: linear-gradient(180deg, var(--toy-indigo-a), var(--toy-indigo-b)); color: var(--toy-indigo-ink); }
+.radial .wedge { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; box-shadow: inset 0 0 0 2px var(--toy-rim), 0 3px 0 var(--toy-lip), var(--toy-shadow); font-weight: 700; }
+.radial .wedge:active { transform: translateY(1px); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 1px 0 var(--toy-lip); }
+.radial .wedge .toy-ico { width: 16px; height: 16px; }
+.radial-hub { background: var(--surface); border: 1px solid var(--line); border-radius: 999px; padding: 2px 6px; box-shadow: var(--toy-shadow); }
diff --git a/tools/maker/chrome.ts b/tools/maker/chrome.ts
index 52fe41e..8137adf 100644
--- a/tools/maker/chrome.ts
+++ b/tools/maker/chrome.ts
@@ -1,4 +1,5 @@
 import { icon, type IconName } from "./icons.ts";
+import { toyIcon, type ToyIconName, type ToyTone } from "./toy-icons.ts";
 import { dockLayout, pillLayout, type ShellCtx } from "./registry.ts";
 /** M1-1h: the live Maker chrome. The 6-slot bottom dock and the 4 top-right pills are drawn from the static registry (dockLayout, pillLayout). */
 export type DockHost = { readonly open: string | null; readonly readOnly: boolean; readonly walls: boolean; readonly moving: boolean };
@@ -7,6 +8,7 @@ export const DOCK_CAPS: readonly string[] = ["eraseTool", "eventsTool"];
 const GLYPH: Readonly<Record<string, IconName>> = { "dock:paint": "paint", "dock:erase": "close", "dock:events": "rules", "dock:walls": "wall", "dock:more": "more", "pill:undo": "undo", "pill:map": "map", "pill:play": "play", "pill:more": "menu" };
 const DOCK_ACT: Readonly<Record<string, string>> = { "dock:paint": "s:tool:paint", "dock:erase": "s:tool:erase", "dock:events": "s:tool:events", "dock:walls": "s:dock:walls", "dock:more": "s:tool:more" };
 const PILL_ACT: Readonly<Record<string, string>> = { "pill:undo": "s:undo", "pill:map": "s:map", "pill:play": "s:test", "pill:more": "m:menu" };
+const DOCK_ART: Readonly<Record<string, { readonly icon: ToyIconName; readonly tone: ToyTone }>> = { "dock:paint": { icon: "paint", tone: "paint" }, "dock:erase": { icon: "erase", tone: "erase" }, "dock:events": { icon: "events", tone: "events" }, "dock:walls": { icon: "walls", tone: "indigo" }, "dock:more": { icon: "more", tone: "more" } };
 const NO_TOOL = "";
 const MORE_DOCK = "s:tool:more", MORE_PILL = "m:menu";
 const glyph = (id: string): string => {
@@ -21,7 +23,10 @@ export function dockBar(host: DockHost): string {
     const act = DOCK_ACT[item.id] ?? MORE_DOCK, edit = item.id !== "dock:more";
     const on = item.id === "dock:walls" ? host.walls : item.id === "dock:move" ? host.moving : item.id === "dock:paint" ? host.open === "paint" && !host.walls : act === "s:tool:" + (host.open ?? NO_TOOL);
     const off = host.readOnly && edit ? " disabled" : "";
-    return '<button type="button" class="tool" data-act="' + act + '" ' + pressed(on) + off + ">" + glyph(item.id) + "<span>" + item.label + "</span></button>";
+        const art = DOCK_ART[item.id];
+    const tone = art === undefined ? "" : ' data-tone="' + art.tone + '"';
+    const pic = art === undefined ? glyph(item.id) : toyIcon(art.icon);
+    return '<button type="button" class="tool" data-act="' + act + '" ' + pressed(on) + tone + off + ">" + pic + "<span>" + item.label + "</span></button>";
   });
   return '<nav class="toolbar dock6" aria-label="Tools">' + items.join("") + "</nav>";
 }
diff --git a/tools/maker/radial.ts b/tools/maker/radial.ts
index 65710c9..8d32e86 100644
--- a/tools/maker/radial.ts
+++ b/tools/maker/radial.ts
@@ -1,4 +1,5 @@
 import { radialPages as pageRing, type Wedge } from "./registry.ts";
+import { toyIcon, type ToyIconName, type ToyTone } from "./toy-icons.ts";
 const amp = String.fromCharCode(38);
 const ENT: Readonly<Record<string, string>> = {
   [amp]: amp + "amp;",
@@ -12,6 +13,7 @@ export type RadialKind = "unit" | "object" | "tile";
 export type RadialAction = { readonly id: string; readonly label: string };
 const NO_PAGE: readonly Wedge[] = [];
 export const WEDGE = 58, RADIAL_REACH = 92, EDGE_PAD = 4, DOCK_H = 80;
+const WEDGE_ART: Readonly<Record<string, { readonly icon: ToyIconName; readonly tone: ToyTone }>> = { object: { icon: "object", tone: "ok" }, unit: { icon: "unit", tone: "events" }, what: { icon: "unit", tone: "events" }, move: { icon: "move", tone: "paint" }, blocks: { icon: "blocks", tone: "indigo" }, turn: { icon: "turn", tone: "indigo" }, details: { icon: "details", tone: "more" }, try: { icon: "try", tone: "ok" }, remove: { icon: "remove", tone: "erase" } };
 /** M1-1k static radial registry: one action list per tap-selected kind. Part 2 and Part 3 add actions here; the wheel itself never changes. */
 export const RADIAL_ACTIONS: Readonly<Record<RadialKind, readonly RadialAction[]>> = {
   unit: [{ id: "what", label: "What do they do?" }, { id: "move", label: "Move" }, { id: "details", label: "Details" }, { id: "try", label: "Test" }, { id: "remove", label: "Remove" }],
@@ -34,7 +36,10 @@ export function radialHtml(view: RadialView): string {
   const pages = radialPages(view.actions, view.first), page = pages[Math.min(view.page, pages.length - 1)] ?? NO_PAGE, n = Math.max(1, page.length);
   const wedges = page.map((w, i) => {
     const a = (i / n) * 2 * Math.PI - Math.PI / 2, dx = Math.round(Math.cos(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10, dy = Math.round(Math.sin(a) * (RADIAL_REACH - WEDGE / 2) * 10) / 10;
-    return '<button type="button" class="wedge' + (w.page ? " wedge-page" : "") + '" data-act="s:rad:' + esc(w.id) + '" style="left:' + dx + "px;top:" + dy + 'px">' + esc(w.label) + "</button>";
+        const art = WEDGE_ART[w.id];
+    const tone = art === undefined ? "" : ' data-tone="' + art.tone + '"';
+    const pic = art === undefined ? "" : toyIcon(art.icon);
+    return '<button type="button" class="wedge' + (w.page ? " wedge-page" : "") + '" data-act="s:rad:' + esc(w.id) + '"' + tone + ' style="left:' + dx + "px;top:" + dy + 'px">' + pic + "<span>" + esc(w.label) + "</span></button>";
   }).join("");
   return '<div class="radial-catch" data-act="s:rad:close" aria-hidden="true"></div><div class="radial" role="menu" aria-label="' + esc(view.title) + '" data-radial="' + view.who + '" data-at="' + esc(view.at) + '"><span class="radial-hub">' + esc(view.title) + "</span>" + wedges + "</div>";
 }
diff --git a/tools/maker/stage-sheets.ts b/tools/maker/stage-sheets.ts
index 5cd7771..00607a1 100644
--- a/tools/maker/stage-sheets.ts
+++ b/tools/maker/stage-sheets.ts
@@ -1,7 +1,13 @@
 import { icon } from "./icons.ts";
+import { toyBadge, type ToyIconName, type ToyTone } from "./toy-icons.ts";
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-export const placeButtons = (rows: readonly { readonly id: string; readonly label: string }[]): string => rows.map((row) => `<button type="button" class="btn ghost" data-act="s:place:${esc(row.id)}">${esc(row.label)}</button>`).join("");
+const PLACE_ART: Readonly<Record<string, { readonly icon: ToyIconName; readonly tone: ToyTone }>> = { spawn: { icon: "spawn", tone: "ok" }, npc: { icon: "unit", tone: "events" }, enemy: { icon: "enemy", tone: "erase" } };
+export const placeButtons = (rows: readonly { readonly id: string; readonly label: string }[]): string => rows.map((row) => {
+  const art = PLACE_ART[row.id];
+  const badge = art === undefined ? "" : toyBadge(art.icon, art.tone);
+  return `<button type="button" class="btn ghost place-row" data-act="s:place:${esc(row.id)}">${badge}<span>${esc(row.label)}</span></button>`;
+}).join("");
 export const LINK_LABEL = { stairs: "Stairs", door: "Door", gate: "Gate" } as const;
 export const linkRows = (rows: readonly { readonly id: string; readonly name: string }[]): string => rows.map((row) => `<button type="button" class="btn ghost" data-act="s:to:${esc(row.id)}">${esc(row.name)}</button>`).join("");
 export const goesSheet = (label: string, rows: readonly { readonly id: string; readonly name: string }[]): string => `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(label)} goes to</h2>${linkRows(rows)}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
diff --git a/tools/maker/tokens.css b/tools/maker/tokens.css
index 9d4b55d..cfab23e 100644
--- a/tools/maker/tokens.css
+++ b/tools/maker/tokens.css
@@ -35,6 +35,14 @@
   --toy-face: #fffaf0;
   --toy-on: #fff3c4;
   --toy-gold: #d4a017;
+  --toy-rim: #ffffff;
+  --toy-shadow: 0 4px 10px rgba(18,20,26,.16);
+  --toy-paint-a: #e8f4ff; --toy-paint-b: #bfe0ff; --toy-paint-ink: #134a9e;
+  --toy-erase-a: #fff0f1; --toy-erase-b: #ffc9cf; --toy-erase-ink: #a61d31;
+  --toy-events-a: #fff7df; --toy-events-b: #ffdf8e; --toy-events-ink: #8a4b00;
+  --toy-more-a: #f3ecff; --toy-more-b: #dac7ff; --toy-more-ink: #5725a8;
+  --toy-ok-a: #e7fbf0; --toy-ok-b: #b8efc9; --toy-ok-ink: #156236;
+  --toy-indigo-a: #edf0ff; --toy-indigo-b: #cbd4ff; --toy-indigo-ink: #2a3c9e;
   --radius: 16px;
   --stage-bg: #1a2233;
 }
@@ -65,6 +73,14 @@ html[data-theme="dark"] {
   --toy-face: #343844;
   --toy-on: #4a4122;
   --toy-gold: #e0b23a;
+  --toy-rim: #3e4656;
+  --toy-shadow: 0 4px 12px rgba(0,0,0,.45);
+  --toy-paint-a: #1e3554; --toy-paint-b: #14253d; --toy-paint-ink: #9ed0ff;
+  --toy-erase-a: #472129; --toy-erase-b: #32161c; --toy-erase-ink: #ffb3bc;
+  --toy-events-a: #473618; --toy-events-b: #33250f; --toy-events-ink: #ffd875;
+  --toy-more-a: #342452; --toy-more-b: #24183b; --toy-more-ink: #d4b8ff;
+  --toy-ok-a: #183d29; --toy-ok-b: #102a1c; --toy-ok-ink: #8be6aa;
+  --toy-indigo-a: #242d57; --toy-indigo-b: #192040; --toy-indigo-ink: #b8c4ff;
   --shadow: 0 8px 24px rgba(0,0,0,.45);
 }
 @media (prefers-color-scheme: dark) {
@@ -95,6 +111,14 @@ html[data-theme="dark"] {
   --toy-face: #343844;
   --toy-on: #4a4122;
   --toy-gold: #e0b23a;
+  --toy-rim: #3e4656;
+  --toy-shadow: 0 4px 12px rgba(0,0,0,.45);
+  --toy-paint-a: #1e3554; --toy-paint-b: #14253d; --toy-paint-ink: #9ed0ff;
+  --toy-erase-a: #472129; --toy-erase-b: #32161c; --toy-erase-ink: #ffb3bc;
+  --toy-events-a: #473618; --toy-events-b: #33250f; --toy-events-ink: #ffd875;
+  --toy-more-a: #342452; --toy-more-b: #24183b; --toy-more-ink: #d4b8ff;
+  --toy-ok-a: #183d29; --toy-ok-b: #102a1c; --toy-ok-ink: #8be6aa;
+  --toy-indigo-a: #242d57; --toy-indigo-b: #192040; --toy-indigo-ink: #b8c4ff;
     --shadow: 0 8px 24px rgba(0,0,0,.45);
   }
 }
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 50d9ed8..160bfc4 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -1,4 +1,5 @@
 import { icon, type IconName } from "./icons.ts";
+import { toyBadge, type ToyIconName, type ToyTone } from "./toy-icons.ts";
 import { LINK_LABEL } from "./stage-sheets.ts";
 import { drawerHtml, type DrawerEntry } from "./drawer.ts";
 const amp = String.fromCharCode(38);
@@ -81,8 +82,11 @@ export function placedSheet(name: string, blocks: boolean, nudge: { readonly x:
   return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
 }
 const GROUP_MIN = 4;
+const STUDIO_ART: Readonly<Record<string, { readonly icon: ToyIconName; readonly tone: ToyTone }>> = { bakeSketchbook: { icon: "art", tone: "paint" }, spriteFitter: { icon: "art", tone: "indigo" }, animStudio: { icon: "unit", tone: "events" }, effects: { icon: "effects", tone: "more" }, combatRoom: { icon: "try", tone: "erase" }, sceneDirector: { icon: "scene", tone: "indigo" }, hudKit: { icon: "details", tone: "paint" }, shareCodes: { icon: "share", tone: "ok" }, mods: { icon: "more", tone: "more" } };
+const DEFAULT_STUDIO_ART = { icon: "more", tone: "more" } as const;
 function studioCard(entry: StudioEntry): string {
-  return `<button type="button" class="list-row studio-card" data-act="s:more:${entry.id}">${icon(entry.glyph)}<span class="grow">${esc(entry.label)}</span>${icon("chevron")}</button>`;
+  const art = STUDIO_ART[entry.id] ?? DEFAULT_STUDIO_ART;
+  return `<button type="button" class="list-row studio-card" data-act="s:more:${entry.id}">${toyBadge(art.icon, art.tone)}<span class="grow">${esc(entry.label)}</span>${icon("chevron")}</button>`;
 }
 /** M1-1m progressive Studios launcher: flat cards when 1-3 live, grouped under 4 permanent buckets when 4+ live. */
 export function moreSheet(caps: readonly string[] = STUDIO_CAPS): string {
diff --git a/tools/maker/toy-icons.ts b/tools/maker/toy-icons.ts
new file mode 100644
index 0000000..7960199
--- /dev/null
+++ b/tools/maker/toy-icons.ts
@@ -0,0 +1,27 @@
+/** M1-1o: offline multi-tone Toy-Box picture icons (separate from monochrome icons.ts PATHS; colour tokens only via var(--toy-*)). */
+const ART = {
+  paint: `<path d="M12 3a8 8 0 00-1 15.9c1.2.1 2-.7 2-1.7 0-.5-.2-.9-.4-1.3-.3-.4-.1-1 .4-1h2.6a4.5 4.5 0 004.5-4.5C20 6.2 16.4 3 12 3z" fill="var(--toy-paint-b)" stroke="var(--toy-paint-ink)" stroke-width="1.6"/><circle cx="8.5" cy="9.5" r="1.4" fill="var(--toy-erase-ink)"/><circle cx="12" cy="7.5" r="1.4" fill="var(--toy-events-ink)"/><circle cx="15.5" cy="9.5" r="1.4" fill="var(--toy-ok-ink)"/><circle cx="8.5" cy="13.5" r="1.3" fill="var(--toy-more-ink)"/>`,
+  erase: `<path d="M15.5 4.5l4 4-8.5 8.5H6l-2.5-2.5 12-10z" fill="var(--toy-erase-b)" stroke="var(--toy-erase-ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M10.5 9.5l4 4-3.5 3.5H6l-2.5-2.5 7-5z" fill="var(--toy-rim)" stroke="var(--toy-erase-ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 19h8" stroke="var(--toy-erase-ink)" stroke-width="1.8" stroke-linecap="round"/>`,
+  events: `<path d="M12 3l2.6 5.4 6 .8-4.4 4.2 1.1 6L12 16.5 6.7 19.4l1.1-6-4.4-4.2 6-.8z" fill="var(--toy-events-b)" stroke="var(--toy-events-ink)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.2" fill="var(--toy-rim)"/>`,
+  more: `<rect x="4" y="4" width="7" height="7" rx="2" fill="var(--toy-more-b)" stroke="var(--toy-more-ink)" stroke-width="1.6"/><rect x="13" y="4" width="7" height="7" rx="2" fill="var(--toy-paint-b)" stroke="var(--toy-paint-ink)" stroke-width="1.6"/><rect x="4" y="13" width="7" height="7" rx="2" fill="var(--toy-events-b)" stroke="var(--toy-events-ink)" stroke-width="1.6"/><rect x="13" y="13" width="7" height="7" rx="2" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.6"/>`,
+  walls: `<rect x="3" y="5" width="18" height="14" rx="2" fill="var(--toy-indigo-b)" stroke="var(--toy-indigo-ink)" stroke-width="1.6"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4" stroke="var(--toy-indigo-ink)" stroke-width="1.5"/>`,
+  object: `<path d="M4 11l8-6 8 6v9H4z" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 11l9-7 9 7" fill="var(--toy-events-b)" stroke="var(--toy-ok-ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="6" rx="1" fill="var(--toy-rim)" stroke="var(--toy-ok-ink)" stroke-width="1.4"/>`,
+  unit: `<circle cx="12" cy="8" r="3.6" fill="var(--toy-events-b)" stroke="var(--toy-events-ink)" stroke-width="1.6"/><path d="M5 20c1-4 3.5-6 7-6s6 2 7 6z" fill="var(--toy-paint-b)" stroke="var(--toy-events-ink)" stroke-width="1.6" stroke-linejoin="round"/>`,
+  move: `<path d="M12 3v18M3 12h18" stroke="var(--toy-paint-ink)" stroke-width="2" stroke-linecap="round"/><path d="M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" fill="var(--toy-paint-b)" stroke="var(--toy-paint-ink)" stroke-width="1.6" stroke-linejoin="round"/>`,
+  blocks: `<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" fill="var(--toy-indigo-b)" stroke="var(--toy-indigo-ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="var(--toy-rim)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
+  turn: `<path d="M20 12a8 8 0 11-2.3-5.6" fill="none" stroke="var(--toy-indigo-ink)" stroke-width="2" stroke-linecap="round"/><path d="M20 4v5h-5z" fill="var(--toy-indigo-b)" stroke="var(--toy-indigo-ink)" stroke-width="1.5" stroke-linejoin="round"/>`,
+  details: `<path d="M4 7h16M4 12h16M4 17h16" stroke="var(--toy-more-ink)" stroke-width="1.8" stroke-linecap="round"/><circle cx="9" cy="7" r="2.2" fill="var(--toy-more-b)" stroke="var(--toy-more-ink)" stroke-width="1.5"/><circle cx="15" cy="12" r="2.2" fill="var(--toy-events-b)" stroke="var(--toy-more-ink)" stroke-width="1.5"/><circle cx="10" cy="17" r="2.2" fill="var(--toy-paint-b)" stroke="var(--toy-more-ink)" stroke-width="1.5"/>`,
+  try: `<circle cx="12" cy="12" r="9" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.6"/><path d="M10 8l6 4-6 4z" fill="var(--toy-ok-ink)"/>`,
+  remove: `<path d="M5 7h14l-1 13H6z" fill="var(--toy-erase-b)" stroke="var(--toy-erase-ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 7h18M9 4h6v3H9zM10 11v5M14 11v5" stroke="var(--toy-erase-ink)" stroke-width="1.6" stroke-linecap="round"/>`,
+  spawn: `<circle cx="12" cy="8" r="3.5" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.6"/><path d="M5 20c1-4 3.5-6 7-6s6 2 7 6z" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.6"/><path d="M18 4l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L15 6.3l2-.3z" fill="var(--toy-events-b)" stroke="var(--toy-events-ink)" stroke-width="1"/>`,
+  enemy: `<circle cx="12" cy="12" r="8" fill="var(--toy-erase-b)" stroke="var(--toy-erase-ink)" stroke-width="1.6"/><path d="M8 10l2 1.5M16 10l-2 1.5M9 16c1.5-1 4.5-1 6 0" fill="none" stroke="var(--toy-erase-ink)" stroke-width="1.8" stroke-linecap="round"/>`,
+  effects: `<path d="M12 3l2 5.5L19.5 10l-4.5 3.5 1.5 5.5L12 16l-4.5 3 1.5-5.5L4.5 10 10 8.5z" fill="var(--toy-events-b)" stroke="var(--toy-more-ink)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="11.5" r="2" fill="var(--toy-rim)"/>`,
+  art: `<rect x="3" y="5" width="18" height="14" rx="2.5" fill="var(--toy-paint-b)" stroke="var(--toy-paint-ink)" stroke-width="1.6"/><circle cx="9" cy="10" r="2" fill="var(--toy-events-b)" stroke="var(--toy-events-ink)" stroke-width="1.3"/><path d="M4 17l5-5 4 4 3-3 4 4z" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.3" stroke-linejoin="round"/>`,
+  scene: `<rect x="3" y="6" width="18" height="13" rx="2" fill="var(--toy-indigo-b)" stroke="var(--toy-indigo-ink)" stroke-width="1.6"/><path d="M3 10h18M7 6l2 4M13 6l2 4" stroke="var(--toy-indigo-ink)" stroke-width="1.5"/>`,
+  share: `<circle cx="18" cy="6" r="2.6" fill="var(--toy-ok-b)" stroke="var(--toy-ok-ink)" stroke-width="1.5"/><circle cx="6" cy="12" r="2.6" fill="var(--toy-paint-b)" stroke="var(--toy-paint-ink)" stroke-width="1.5"/><circle cx="18" cy="18" r="2.6" fill="var(--toy-events-b)" stroke="var(--toy-events-ink)" stroke-width="1.5"/><path d="M8.4 10.8l7.2-3.6M8.4 13.2l7.2 3.6" stroke="var(--toy-paint-ink)" stroke-width="1.5"/>`,
+} as const;
+export type ToyIconName = keyof typeof ART;
+export type ToyTone = "paint" | "erase" | "events" | "more" | "ok" | "indigo";
+export const TOY_ICON_NAMES = Object.keys(ART) as readonly ToyIconName[];
+export const toyIcon = (name: ToyIconName): string => `<svg class="toy-ico" viewBox="0 0 24 24" aria-hidden="true">${ART[name]}</svg>`;
+export const toyBadge = (name: ToyIconName, tone: ToyTone): string => `<span class="toy-badge" data-tone="${tone}">${toyIcon(name)}</span>`;
diff --git a/tools/play-stage/camera-touch.ts b/tools/play-stage/camera-touch.ts
index 21651a7..88883ec 100644
--- a/tools/play-stage/camera-touch.ts
+++ b/tools/play-stage/camera-touch.ts
@@ -7,6 +7,17 @@ const BASE: Size = { w: TILE, h: TILE };
 const dprOf = (dpr: number): number => (Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
 /** Smallest integer scale whose cell is at least MIN_CELL_CSS at this device pixel ratio. */
 export const floorS = (dpr: number, cell: Size = BASE): number => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / Math.min(cell.w, cell.h)));
+/** Actual canvas backing size and pixel ratio (falls back to client * dpr before the first ResizeObserver pass). */
+export function backingOf(canvasW: number, canvasH: number, clientW: number, clientH: number, dpr: number): { readonly devW: number; readonly devH: number; readonly ratio: number } {
+  const fallback = dprOf(dpr);
+  const raw = canvasW === 300 && canvasH === 150;
+  const devW = !raw && canvasW > 0 ? canvasW : clientW * fallback;
+  const devH = !raw && canvasH > 0 ? canvasH : clientH * fallback;
+  const ratio = clientW > 0 && devW > 0 ? devW / clientW : fallback;
+  return { devW, devH, ratio };
+}
+/** Recentre target: the active player unit when present, else the map centre (Blank projects with 0 player units). */
+export const centreTarget = (at: { readonly c: number; readonly r: number } | null, cols: number, rows: number): { readonly c: number; readonly r: number } => (at !== null ? at : { c: Math.floor(cols / 2), r: Math.floor(rows / 2) });
 export const createCam = (s: number): PlayCam => ({ x: 0, y: 0, s, follow: null });
 export const pan = (cam: PlayCam, dx: number, dy: number): void => { cam.follow = null; cam.x += dx; cam.y += dy; };
 export const follow = (cam: PlayCam, id: string): void => { cam.follow = id; };
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 1b91808..98fccac 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -8,7 +8,7 @@ import type { SessionParty } from "../../src/types/core-types.ts";
 import { loadLayer, type Bitmap } from "./backdrop.ts";
 import { boardBox, fit } from "./board.ts";
 import { picturesFor } from "./art.ts";
-import { centreOn, clamp, createCam, floorS, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
+import { backingOf, centreOn, centreTarget, clamp, createCam, floorS, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
 import { createHud, XP_H } from "./hud.ts";
 import { litPlan, nightPools, nightSwap, picturesOf, sourceOf } from "./looks.ts";
 import { createMatch, DEFAULT_SPELL_REACH } from "./match.ts";
@@ -38,12 +38,26 @@ type BackSheet = { readonly sheet: { readonly id: string; readonly columns: numb
 let painted: BackSheet[] | null = null, held: { src: object; list: BackSheet[] | null; scene: ReturnType<typeof link.scene> } | null = null;
 const cam: PlayCam = createCam(1);
 let seated = false;
+let seatKey = "";
 const dpr = (): number => devicePixelRatio || 1;
-const band = (): { s: number; padX: number; padY: number; devW: number; devH: number } => {
-  const ratio = dpr(), devW = canvas.clientWidth * ratio, devH = canvas.clientHeight * ratio;
-  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio, match.cell), devW, devH };
+const band = (): { s: number; padX: number; padY: number; devW: number; devH: number; ratio: number } => {
+  const b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, dpr());
+  return { ...fit(b.devW, b.devH, match.world.grid.cols, match.world.grid.rows, b.ratio, match.cell), ...b };
+};
+const centreAt = (b: { readonly devW: number; readonly devH: number }): void => {
+  const at = centreTarget(match.recentreTarget(), match.world.grid.cols, match.world.grid.rows);
+  const f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h);
+  centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h);
+  clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell);
+};
+const seat = (): void => {
+  if (canvas.clientWidth <= 0) return;
+  const box = band();
+  seatCam(cam, box.s, box.ratio, match.cell);
+  centreAt(box);
+  seatKey = `${box.devW}x${box.devH}`;
+  seated = true;
 };
-const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
 const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message: string) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
 const load = (id: string): Promise<OffscreenCanvas> => {
   const ready = sheets.get(id); if (ready !== undefined) return Promise.resolve(ready);
@@ -58,13 +72,29 @@ const load = (id: string): Promise<OffscreenCanvas> => {
 const end = { go(): void { location.reload(); } };
 const hud = createHud({
   choose: (kind) => match.choose(kind), wait: () => match.wait(), endTurn: () => match.endTurn(), menu: () => undefined,
-  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
+  restart: () => {
+    if (back !== undefined) {
+      end.go();
+    } else {
+      location.reload();
+    }
+  },
+  closeTalk: () => match.closeTalk(),
+  recentre: () => {
+    const b = band();
+    seatCam(cam, b.s, b.ratio, match.cell);
+    centreAt(b);
+  },
 });
 const driver = createDriver({
   env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: CLEAR, load, pixels, alpha: (id) => alphas.get(id), sun: true, sunPane: pane, lighting: regime, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
   view: () => {
-    if (!seated) seat();
-    const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
+    const probe = band();
+    if (!seated || `${probe.devW}x${probe.devH}` !== seatKey) {
+      seat();
+    }
+    const box = band();
+    const shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
     if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
     const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
     const lite = driver.stats.lite;
```
