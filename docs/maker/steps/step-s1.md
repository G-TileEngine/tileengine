# Step S1 r1 — Phase 0 Sweep: Blank cells, Test banner clearance & toast overlap fixes

**Done means:**
- **P1-1 — Blank project stage cells `>= 44 px` tap target & unpainted-Blank Test edge case (`tools/maker/camera.ts`, `tools/play-stage/looks.ts`):**
  - Export `MIN_CELL = 44` from `tools/maker/camera.ts` and floor `wide` in `defaultCamera(v)` at `Math.max(MIN_CELL / CELL, v.w / (ACROSS * CELL))` so wide maps such as Blank (`14x18`) open at `44x44 px` cells at both `390x844` and `360x800` (with 0 horizontal overflow and pan preserved), while narrow maps such as Demo (`6x9`) stay `48x48 px` centred and `M1-1a2` persistent `.grid` DOM stays intact.
  - Draw a 1 px floor-tile grid border (`0x364863` on `x === 0 || y === 0`) on frame 0 (`floor`) of `dressPx("play:ground")` in `tools/play-stage/looks.ts` so an unpainted Blank project with placed units shows a clear tactical floor grid and all placed units in Test mode (while Demo and painted Blank continue using their loaded tileset pictures).
- **P1-2 — Stage Test banner clears the right-edge side-rail toggle (`tools/maker/app.css`):**
  - Add `.body.stage > .banner { margin-right: 56px; }` (keeping `.body.stage > .banner:first-child { margin-top: 62px; }` intact) so the Test-gate banner's `Dismiss` button never clips or overlaps `.rail-tab` (`s:rail:toggle`) at `390x844` or `360x800`.
- **P1-3 + `M1-1n`/`M1-1o` QA toast overlap fixes (`tools/maker/app.css`):**
  - Keep `.toast.above { top: auto; bottom: calc(16px + env(safe-area-inset-bottom)); z-index: 6; }` and swipe-to-dismiss intact.
  - Reserve bottom clearance inside open studio sheets when a toast is shown (`.app:has(.toast.above) .studio-scrim > .sheet.studio { padding-bottom: calc(96px + env(safe-area-inset-bottom)); box-sizing: border-box; }`) so `.studio-body` ends cleanly above the toast and zero Effects studio controls (`Reset to default`, sliders, `Test`) sit underneath it.
  - Lift the stage toast above the collapsed active-canvas tray strip (`.app:has(.tool-sheet.tray-min) .toast:not(.above) { bottom: calc(154px + env(safe-area-inset-bottom)); }`) so `Changed · Undo` never covers `.tray-min` after adding a stage or painting while collapsed.
  - Position the stage toast at the top safe area while a modal bottom sheet (`Add here`, `Pick a unit`, etc.) or expanded tool drawer is open (`.app:has(.scrim:not(.studio-scrim)) .toast:not(.above), .app:has(.tool-sheet:not(.tray-min)) .toast:not(.above) { top: calc(12px + env(safe-area-inset-top)); bottom: auto; }`) so zero sheet or drawer controls are obscured while keeping `Undo` and swipe-to-dismiss active.
- **Tests and floor:** update `tests/tools/m1-1b-camera.test.ts` (2 default-framing assertions updated from `13-16` tiles across to `CELL * s >= MIN_CELL && s <= 1`); add `tests/tools/s1-sweep-touch-blank.test.ts` (4 tests); bump `tests/FLOOR` from `1537` to `1541`.

## Scope & layer rules

- Maker UI (`tools/maker/camera.ts`, `tools/maker/app.css`), Test fallback ground tile (`tools/play-stage/looks.ts`), and `tests/` only. Zero changes to `src/core/`, `src/sim/`, `src/art/`, `src/runtime/`, `src/editor/`, or stored project/stage JSON schemas.
- `maker-law.test.ts`: zero hex/rgb/hsl colour literals outside `tools/maker/tokens.css`.
- `f1-look-kit`: monochrome `icons.ts` `PATHS` unchanged, no forbidden glyphs, `>=44px` touch targets, single primary on Stage (`s:test`), zero horizontal overflow at `390x844` and `360x800`, no nested `.sheet.studio`.
- Rule 8 (one statement per line, including tests), Law 10 (reader never rewrites stored data), Law 12 (no bare literal right of `??`), Law 13 (bounded memory), and P2 one-parser rule (no `kind === ` in `tools/maker/*.ts`) apply.
- Keep Play pill `aria-label="Test"`, `M1-1a2` persistent `.grid` DOM, `MakerCommand` Undo/Redo, and save flushes.

## Out of scope / do not touch

- **Deferred to Sweep `S2` (`S2a`/`S2b`):** `P1-5` (Objects drawer raw slugs / collapsed Objects strip pill), `P1-6` (Lighting rail dynamic label), `P2-1`–`P2-9` (dead CSS, unused exports/params, shared `esc`, pointer dedup, `ReadPixels` check), and permanent pins (`src/types/core-types.ts`).
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `package.json`, `scripts/check-law.sh`, `src/core/`, `src/sim/`, `src/art/`, `src/runtime/`, `src/editor/`, this guide, and `gh-pages`. The S1 builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `tests/FLOOR` | M | `2760076` |
| `tests/tools/m1-1b-camera.test.ts` | M | `a0f60e5` |
| `tests/tools/s1-sweep-touch-blank.test.ts` | A | `a5cd636` |
| `tools/maker/app.css` | M | `4e906c4` |
| `tools/maker/camera.ts` | M | `b5bb748` |
| `tools/play-stage/looks.ts` | M | `03d9781` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/tools/s1-sweep-touch-blank.test.ts` (4):
  1. P1-1 Blank stage cells: `defaultCamera` yields `>= 44 px` cells for `14x18` Blank at both `390x844` and `360x800`, while `6x9` Demo stays `48 px` centred.
  2. P1-1 unpainted Blank Test: `dressPx("play:ground")` draws a distinct floor-tile grid border, and `openProject` + `createMatch` + `createSceneLink` on unpainted `empty.tileproj` with placed units resolves `play:ground` and every standing unit's pixels.
  3. P1-2 stage banner clearance: `app.css` keeps `.body.stage > .banner { margin-right: 56px; }` alongside `.body.stage > .banner:first-child { margin-top: 62px; }`.
  4. P1-3 & toast clearance: `app.css` preserves `.toast.above`, reserves studio bottom clearance when `.toast.above` is present, lifts `.toast:not(.above)` above `.tool-sheet.tray-min`, and moves `.toast:not(.above)` to the top safe area while modal `.scrim:not(.studio-scrim)` sheets or expanded `.tool-sheet` drawers are open.
- Updated existing test (1 file): `tests/tools/m1-1b-camera.test.ts` (default framing assertions updated to `CELL * s >= MIN_CELL && s <= 1`).

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `64ec8d91c30f5471af0250423c390c587624e571` (FLOOR 1537). Current `origin/main` is that commit, a docs-only child of the M1-1o merge. If main has moved only by docs commits, or CoS has pushed the S1 kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-s1.md` and cut `step/s1-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `f5c3a04e`, tree `a33fdac7` on `64ec8d91`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 07b0f42..2760076 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1537
+1541
diff --git a/tests/tools/m1-1b-camera.test.ts b/tests/tools/m1-1b-camera.test.ts
index 3d4b0cb..a0f60e5 100644
--- a/tests/tools/m1-1b-camera.test.ts
+++ b/tests/tools/m1-1b-camera.test.ts
@@ -3,7 +3,7 @@ import { readFileSync } from "node:fs";
 import { join } from "node:path";
 import { test } from "node:test";
 import { fileURLToPath } from "node:url";
-import { ACROSS, CELL, cameraCss, cameraFor, clampCamera, defaultCamera, dropCamera, heldCamera, isDrag, panBy, recentreCamera, setCamera, zoomAt, type View } from "../../tools/maker/camera.ts";
+import { ACROSS, CELL, MIN_CELL, cameraCss, cameraFor, clampCamera, defaultCamera, dropCamera, heldCamera, isDrag, panBy, recentreCamera, setCamera, zoomAt, type View } from "../../tools/maker/camera.ts";
 import { bindStage, stageSess } from "../../tools/maker/stage.ts";
 import { studioBack, studioOpen } from "../../tools/maker/studio.ts";
 
@@ -14,9 +14,10 @@ function near(a: number, b: number): void {
   assert.ok(Math.abs(a - b) < 1e-9, a + " vs " + b);
 }
 
-test("M1-1b default framing: about 13-16 tiles across at 390 px on a large map, small maps fitted and centred", () => {
-  const d = defaultCamera(phone), across = phone.w / (CELL * d.s);
-  assert.ok(across >= 13 && across <= 16, String(across));
+test("M1-1b default framing: at least 44 px cells at 390 px on a large map, small maps fitted and centred", () => {
+  const d = defaultCamera(phone);
+  const cellPx = CELL * d.s;
+  assert.ok(cellPx >= MIN_CELL && d.s <= 1, String(cellPx));
   assert.equal(ACROSS, 14);
   const s = defaultCamera(small), mw = small.cols * CELL * s.s;
   assert.ok(s.s <= 1);
@@ -55,9 +56,10 @@ test("M1-1b map resize re-fits the camera: 6x9 to 24x24 frames about 14 tiles ac
   dropCamera();
   const fitted = cameraFor("p1/stageA", v69);
   assert.deepEqual(fitted, defaultCamera(v69));
-  const grown = cameraFor("p1/stageA", v24), across = v24.w / (CELL * grown.s);
+  const grown = cameraFor("p1/stageA", v24);
+  const cellPx = CELL * grown.s;
   assert.deepEqual(grown, defaultCamera(v24));
-  assert.ok(across >= 13 && across <= 16, String(across));
+  assert.ok(cellPx >= MIN_CELL && grown.s <= 1, String(cellPx));
   const off = panBy(zoomAt(grown, 1.4, 200, 300, v24), -400, -500, v24);
   setCamera(off);
   assert.deepEqual(cameraFor("p1/stageA", v24), off);
diff --git a/tests/tools/s1-sweep-touch-blank.test.ts b/tests/tools/s1-sweep-touch-blank.test.ts
new file mode 100644
index 0000000..a5cd636
--- /dev/null
+++ b/tests/tools/s1-sweep-touch-blank.test.ts
@@ -0,0 +1,70 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
+import { CELL, MIN_CELL, defaultCamera } from "../../tools/maker/camera.ts";
+import { dressPx, picturesOf, sourceOf } from "../../tools/play-stage/looks.ts";
+import { createMatch } from "../../tools/play-stage/match.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const readText = (p: string): string => readFileSync(join(root, p), "utf8");
+
+test("S1 P1-1 Blank stage cells are at least 44 px at 390x844 and 360x800 while narrow Demo stays 48 px centred", () => {
+  const blank390 = defaultCamera({ w: 390, h: 700, cols: 14, rows: 18 });
+  const blank360 = defaultCamera({ w: 360, h: 660, cols: 14, rows: 18 });
+  const demo360 = defaultCamera({ w: 360, h: 660, cols: 6, rows: 9 });
+  assert.ok(CELL * blank390.s >= MIN_CELL);
+  assert.ok(CELL * blank360.s >= MIN_CELL);
+  assert.equal(CELL * demo360.s, CELL);
+  assert.equal(demo360.x, (360 - 6 * CELL) / 2);
+});
+
+test("S1 P1-1 unpainted Blank Test ground tile renders a visible grid border and placed units resolve", () => {
+  const px = dressPx("play:ground");
+  assert.ok(px !== undefined);
+  const edgeR = px.data[0];
+  const fillR = px.data[(1 * px.w + 1) * 4];
+  assert.notEqual(edgeR, fillR);
+  const stagePath = "stages/stage_01JDEM00000000000000000003.json";
+  const unitPath = "units/unit_01JDAN00000000000000000001.json";
+  const baseStage = JSON.parse(readText("data/templates/empty.tileproj/" + stagePath)) as Record<string, unknown>;
+  const files: Record<string, unknown> = {
+    "project.json": JSON.parse(readText("data/templates/empty.tileproj/project.json")),
+    "catalogue/slice.json": JSON.parse(readText("data/templates/empty.tileproj/catalogue/slice.json")),
+    "maps/map_01JDEM00000000000000000002.json": JSON.parse(readText("data/templates/empty.tileproj/maps/map_01JDEM00000000000000000002.json")),
+    "setups/setup_01M7XPE6006A10000000000000.json": JSON.parse(readText("data/templates/empty.tileproj/setups/setup_01M7XPE6006A10000000000000.json")),
+    [stagePath]: { ...baseStage, playerSpawns: [{ c: 6, r: 6 }], neutrals: [{ unitId: "unit_01JDAN00000000000000000001", at: { c: 7, r: 7 }, side: "enemy" }, { unitId: "unit_01JDAN00000000000000000001", at: { c: 8, r: 8 } }] },
+    [unitPath]: JSON.parse(readText("data/templates/demo.tileproj/" + unitPath)),
+  };
+  const opened = openProject(files, "stage_01JDEM00000000000000000003");
+  assert.ok(opened.docs !== null, opened.error ?? "openProject failed");
+  if (opened.docs === null) return;
+  const match = createMatch(opened.docs);
+  const raw = match.scene();
+  assert.equal(raw.layers[0]?.tileset, "play:ground");
+  const link = createSceneLink(sourceOf((id) => match.pixels(id)));
+  const pixels = picturesOf((id) => match.pixels(id), link);
+  const linked = link.scene(raw, { tMs: 0, stepMs: 16, lite: false });
+  const standingUnits = linked.standing.filter((s) => s.kind === "unit");
+  assert.equal(standingUnits.length, 2);
+  for (const unit of standingUnits) {
+    assert.ok(pixels(unit.sheet.id) !== undefined);
+  }
+});
+
+test("S1 P1-2 stage banner clears the right-edge side-rail toggle", () => {
+  const css = readText("tools/maker/app.css");
+  assert.match(css, /\.body\.stage > \.banner \{ margin-right: 56px; \}/);
+  assert.match(css, /\.body\.stage > \.banner:first-child[^{]*\{ margin-top: 62px; \}/);
+});
+
+test("S1 P1-3 and toast rules clear studio controls, collapsed tray strip, and bottom sheets", () => {
+  const css = readText("tools/maker/app.css");
+  assert.match(css, /\.toast\.above \{ top: auto; bottom: calc\(16px \+ env\(safe-area-inset-bottom\)\); z-index: 6; \}/);
+  assert.match(css, /\.app:has\(\.toast\.above\) \.studio-scrim > \.sheet\.studio \{ padding-bottom: calc\(96px \+ env\(safe-area-inset-bottom\)\); box-sizing: border-box; \}/);
+  assert.match(css, /\.app:has\(\.tool-sheet\.tray-min\) \.toast:not\(\.above\) \{ bottom: calc\(154px \+ env\(safe-area-inset-bottom\)\); \}/);
+  assert.match(css, /\.app:has\(\.scrim:not\(\.studio-scrim\)\) \.toast:not\(\.above\)/);
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 5907499..4e906c4 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -211,3 +211,9 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .radial .wedge:active { transform: translateY(1px); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 1px 0 var(--toy-lip); }
 .radial .wedge .toy-ico { width: 16px; height: 16px; }
 .radial-hub { background: var(--surface); border: 1px solid var(--line); border-radius: 999px; padding: 2px 6px; box-shadow: var(--toy-shadow); }
+
+/* S1: keep stage banner clear of the side-rail toggle, and keep toasts clear of studio controls, modal sheets, and trays. */
+.body.stage > .banner { margin-right: 56px; }
+.app:has(.toast.above) .studio-scrim > .sheet.studio { padding-bottom: calc(96px + env(safe-area-inset-bottom)); box-sizing: border-box; }
+.app:has(.tool-sheet.tray-min) .toast:not(.above) { bottom: calc(154px + env(safe-area-inset-bottom)); }
+.app:has(.scrim:not(.studio-scrim)) .toast:not(.above), .app:has(.tool-sheet:not(.tray-min)) .toast:not(.above) { top: calc(12px + env(safe-area-inset-top)); bottom: auto; }
diff --git a/tools/maker/camera.ts b/tools/maker/camera.ts
index fd1e13d..b5bb748 100644
--- a/tools/maker/camera.ts
+++ b/tools/maker/camera.ts
@@ -1,11 +1,11 @@
 /** M1-1b shell camera: pure pan/zoom state { x, y, s } for the mounted stage grid. Cell size is the maker's 48 px cell. */
 export type Cam = { x: number; y: number; s: number };
 export type View = { readonly w: number; readonly h: number; readonly cols: number; readonly rows: number };
-export const CELL = 48, TAP_PX = 12, ACROSS = 14, S_MIN = 0.25, S_MAX = 2;
+export const CELL = 48, MIN_CELL = 44, TAP_PX = 12, ACROSS = 14, S_MIN = 0.25, S_MAX = 2;
 const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
-/** Wider default: about ACROSS (14) tiles across, never zoomed past the 48 px cell; a map narrower than that is fitted and centred. */
+/** Default framing: fits and centres narrow maps, and keeps wide-map cells at least MIN_CELL (44 px) so every tile stays tappable on phones. */
 export function defaultCamera(v: View): Cam {
-  const fitW = v.w / (Math.max(1, v.cols) * CELL), wide = v.w / (ACROSS * CELL);
+  const fitW = v.w / (Math.max(1, v.cols) * CELL), wide = Math.max(MIN_CELL / CELL, v.w / (ACROSS * CELL));
   const s = clamp(v.cols * CELL <= v.w ? Math.min(1, fitW) : wide, S_MIN, S_MAX);
   return clampCamera({ x: 0, y: 0, s }, v);
 }
diff --git a/tools/play-stage/looks.ts b/tools/play-stage/looks.ts
index 76923ab..03d9781 100644
--- a/tools/play-stage/looks.ts
+++ b/tools/play-stage/looks.ts
@@ -64,7 +64,17 @@ const animPx = (rgb: number): Pixels => {
   return { w: TILE * 2, h: TILE, data };
 };
 export function dressPx(id: string): Pixels | undefined {
-  if (id === "play:ground") return strip([0x243044, hex(WATER_RAMP[0]), 0x6b6256]);
+  if (id === "play:ground") {
+    const px = strip([0x243044, hex(WATER_RAMP[0]), 0x6b6256]);
+    for (let y = 0; y < TILE; y += 1) {
+      for (let x = 0; x < TILE; x += 1) {
+        if (x === 0 || y === 0) {
+          put(px.data, (y * TILE * 3 + x) * 4, 0x364863);
+        }
+      }
+    }
+    return px;
+  }
   if (id === "play:canopy") return strip([0x1e6b3a]);
   if (id === "play:brazier") return strip([hex(FLAME_RAMP[0])]);
   if (!id.startsWith("play:anim:")) return undefined;
```
