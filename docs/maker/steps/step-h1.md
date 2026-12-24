# Step H1 r1 — Style B Full-Screen Stage Framing

**Done means:** on `?preset=combat-demo`, the Combat Test Realm renders with `32×32` native tiles, crisp integer Nearest-Neighbor scaling, camera-driven horizontal corridor bleed, and cached upper temple eaves (with glowing lanterns and crimson torii) and lower stone balustrade + dark wet roof foreground layers filling 100% of the viewport on both `390×844` and `360×800` (zero dead bottom void, and the floor spanning the full viewport width with no plain side gutters); when the viewport aspect requires it (or `?frame=vertical`), framing falls back cleanly to the vertical moonlit-torii courtyard orientation; and a mobile-friendly Roam-only D-pad (`44×44 CSS px` touch targets, 0 overflow) appears in Roam/Exploration mode (`?preset=roam-demo` and non-contest Play stages) and is omitted in Combat (`?preset=combat-demo` and battle stages). Editor stays on calm `r62`, zero `src/sim/` edits, and all 4 idle unit tiles stay fully on screen at `360×800` (DPR 3 and DPR 1) and `390×844` on corridor and vertical framing. All C2/C2b cues and existing tests stay green.

Trial size: `347` counted lines (`+317 -30`), under the `350` target (hard cap `400`).

## v3 fix (QA must-fix: live `360×800` dropped to `s 1` and opened side gutters)

The live Combat Demo canvas backing store equals its CSS size, not CSS × DPR: `#board` is `360×800` at `360×800` DPR 3 and `390×844` at `390×844` DPR 3, and the same CSS size at DPR 1. `planStageFrame` therefore receives `devW 360` or `390`. v2 set `minArtW` to `192`, so live `360×800` used `s = floor(360 / 192) = 1`, `artW 360`, `camX -52`: sprites at half size, and plain `#101420` side gutters beside the `256` px floor.

v3 puts `STAGE_FRAME.minArtW` back to `176` (not `160`: `floor(1170 / 160) = 7` would make `artW 167`, narrower than the idle span). With `176`, the live sizes are `s 2` on `360×800` and `390×844` (CSS-backed) and `s 6` on `1080×2400` and `1170×2532` (only if a browser passes a DPR-3 backing). Art width is `180` at `360` and `1080`, and `195` at `390` and `1170`. Both are at most the `256` px corridor, so the floor spans the full viewport width and corridor bleed stays on.

The 4 idle units now span 5 tiles (`160` art px) instead of 6 (`192`): Arbiter stays at column 1, Kestrel at column 2, Ronin-1 at column 4, and Ronin-2 moves from column 6 to column 5. Idle camera focus is the centre of that formation (world x `112`), not the map midpoint (`128`), because a centre focus at `artW 180` would put Arbiter's tile at art x `-6`. With focus `112`, `camX` is `22` at `artW 180` and `15` at `artW 195`. Idle tiles then sit at art x `10..42`, `42..74`, `106..138`, `138..170` (`artW 180`) and `17..49`, `49..81`, `113..145`, `145..177` (`artW 195`), all inside `[0, artW]`.

Execution used to dash to `{c: 5, r: 2}`, which is now Ronin-2's cell, so its `dashTo` is `{c: 4, r: 2}`, still beside Ronin-2. After a beat, camera focus is the centre of the living units' columns, so a beat that moves the fight right does not push Kestrel off the left edge. Roam still follows Arbiter, so an East step pans the corridor.

## What this step adds

1. **`32×32` native tiles & Style B full-screen framing (`tools/play-stage/stage-frame.ts`, `tools/play-stage/combat-demo.ts`).**
   - `COMBAT_DEMO_STAGE` moves to `tileW: 32, tileH: 32` (`cols: 8, rows: 6`, corridor `256×192` native px) with crisp `32×32` Style Bible unit sprites (`cd:arbiter`, `cd:kestrel`, `cd:ronin-1`, `cd:ronin-2`, `cd:tripwire`).
   - `planStageFrame(devW, devH, cols, rows, tileW, tileH, focusX?, prefer?)` picks integer Nearest-Neighbor scale `s = max(1, min(floor(devW / minArtW), floor(devH / mapH)))` with `minArtW 176`. Live behaviour: `360×800` (CSS-backed, DPR 3 or DPR 1) `s 2` → `artW 180`; `390×844` (CSS-backed, DPR 3) `s 2` → `artW 195`; `1080×2400` `s 6` → `artW 180`; `1170×2532` `s 6` → `artW 195`. In every case `artW <= 256`, so the floor fills the viewport width. It splits vertical slack into `eavesH` and `roofH` so `eavesH + rows * tileH + roofH === artH` (zero dead bottom void), and computes camera-driven corridor bleed `camX` clamped to `[0, mapW - artW]` with `camY = -eavesH`.
   - Idle Combat Demo units: Arbiter `c1`, Kestrel `c2`, Ronin-1 `c4`, Ronin-2 `c5`. Idle focus is the formation centre, world x `112`.
   - When the viewport aspect is ultra-tall (`devH / devW >= 2.35`), narrower than `5` native tiles, or `?frame=vertical` is passed, `orientation` falls back to `"vertical"`.
2. **Cached temple eaves & dark wet roof foreground (`src/runtime/render/pixel-ui.ts`, `src/runtime/render/index.ts`).**
   - `bakeTempleEaves(w, h, orientation)`: Style B corridor eaves with ribbed roof, shoji panels, 3 warm amber lanterns with stepped halos, and right-side crimson torii with glowing cyan crest; vertical fallback with moonlit sky, centered crimson torii, and flanking lanterns. Zero Gaussian blur.
   - `bakeRoofForeground(w, h, orientation)`: stone balustrade + staggered dark wet roof-tile courses filling down to the bottom edge (with `4` px shake bleed so `±3` px `shakeCam` never reveals void).
   - `createFrameCache()` caches static eaves/roof bakes with a Law 13 cap (`STAGE_FRAME.cacheMax = 4`), giving zero per-frame rebake.
   - `cd:stage` remains in `backdrop` behind `standing`, preserving C2b unit visibility; eaves and roof draw as `fxGround` overlays behind standing units and cues.
3. **Roam-only D-pad (`tools/play-stage/dpad.ts`, `tools/play-stage/page.ts`).**
   - `createDpad(onStep)` renders `#roam-dpad` anchored bottom-left with 4 directional buttons (`N`, `W`, `E`, `S`), each `44×44 CSS px`, zero horizontal overflow on `390×844` and `360×800`.
   - Mounted only in Roam/Exploration: `?preset=roam-demo` (walks Arbiter across the corridor with live camera bleed) and `startMatch` stages where `!match.sides.contest`. Omitted in `?preset=combat-demo` and contested battle stages.

## Scope and layer rules

- Play/Test-side only; the maker editor stays on calm `r62`.
- No game rules (HP, mana, card cost) enter `src/core/` or `src/sim/`.
- One clock: the existing rAF clock. No extra timers.
- Law 12 named defaults (`STAGE_FRAME`), Law 13 bounded memory (`cacheMax: 4`), Rule 8 one statement per line (including tests), zero `shadowBlur`.

## Out of scope / do not touch

- Do NOT pull H2 (Triple-A Combat HUD v2) or H3 (Smart Target / Queue → `READY`) into H1.
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `tools/maker/`, `src/editor/`, `tools/export/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `src/runtime/render/index.ts` | M | `bae1cf9` | `6aec50f` |
| `src/runtime/render/pixel-ui.ts` | M | `20ec7d1` | `600b1ec` |
| `tests/FLOOR` | M | `24458d2` | `1c631e1` |
| `tests/runtime/c2-tactical-choreography.test.ts` | M | `fd63f58` | `8f15baa` |
| `tests/runtime/c2b-combat-demo-visibility.test.ts` | M | `5544f63` | `ed60919` |
| `tests/runtime/h1-stage-framing.test.ts` | A | — | `1b1a061` |
| `tools/play-stage/combat-demo.ts` | M | `fad337a` | `0880b12` |
| `tools/play-stage/dpad.ts` | A | — | `690fdd4` |
| `tools/play-stage/page.ts` | M | `de95584` | `68ea628` |
| `tools/play-stage/stage-frame.ts` | A | — | `16dab6f` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/h1-stage-framing.test.ts` (5 tests). `tests/FLOOR` goes from `1563` to `1568`.
  1. `32×32` native tiles and integer NN scale on `390×844` and `360×800`, using the sizes the live page passes (`360×800` expects `s 2` / `180×400`; `1080×2400` expects `s 6` / `180×400`; `390×844` expects `s 2` / `195×422`; `1170×2532` expects `s 6` / `195×422`) with `eavesH + rows * tileH + roofH === artH` (zero dead bottom void).
  2. Camera-driven corridor bleed (`camX` tracks focus within `[0, mapW - artW]`) and vertical fallback on ultra-tall aspect or explicit `"vertical"`.
  3. Bounded cache reuse (`cacheMax = 4`, Law 13) and deterministic eaves/roof bakes with non-empty alpha down to the bottom row.
  4. Combat Demo scene attaches cached eaves/roof layers without per-frame rebake, and `stepRoam` moves Arbiter and updates camera focus; `DPAD_DIRS` exposes `N/W/E/S`.
  5. At the live `360×800`, `1080×2400`, `390×844` and `1170×2532` sizes, on both `corridor` and `vertical` framing, `artW <= mapW` (floor fills the viewport width, corridor bleed on) and all 4 idle unit tiles (`c * 32 - camX` to `+ 32`) stay inside `[0, artW]`, using the demo's idle focus.
- `tests/runtime/c2-tactical-choreography.test.ts`: `stageW` expectation updated from `128` to `256` (`8 × 32`).
- `tests/runtime/c2b-combat-demo-visibility.test.ts`: derives `TILE`, `STAGE_W`, `STAGE_H` from `COMBAT_DEMO_STAGE`, allows `≥95%` idle sprite visibility (diagonal rain streak), and keeps the fitted-board `shakeCam` test at `s = 1`.

## Gates

- Environment: `export TMPDIR=/tmp`
- `npm run green`: exit 0, `1568` pass, `0` fail, `FLOOR 1568`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `350` counted lines as the target, `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live phone-size check at `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3, with no backing-store override: `?preset=combat-demo` fills the full screen, the floor spans the full viewport width with no plain side gutters, zero dead bottom void, all 4 idle sprites fully on screen, `#demo-bar` buttons `≥44 px`, `#roam-dpad` omitted; `?preset=roam-demo` shows `#roam-dpad` (`44×44 px`) and an East tap pans the corridor, including at `360×800`; `?preset=combat-demo&frame=vertical` shows vertical fallback with the same full-width floor and all 4 idle sprites on screen; 0 overflow and 0 page errors.

## Base

- Build on main `db6d264cc0a5f034aaf478ef8a8e294609d875bb` (`FLOOR 1563`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h1.md`. Never build on a later main that has other work.
- Branch `step/h1-r1-chatA`. Never push to main.

## Reference diff (EA trial `12acd6cf`, tree `4320f83b` on `db6d264c`; full diff)

```diff
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index bae1cf9..6aec50f 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -21,4 +21,4 @@ export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleR
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
 export { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex, rint, sunApply, sunTables, sunTop, type Lighting, type Regime, type SunTables } from "./sun.ts";
-export { GLYPHS_5X7, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeMidnightStage, bakeRainFrame, bakeSlashArc, drawPxText, measurePxText, type Rgba } from "./pixel-ui.ts";
+export { GLYPHS_5X7, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeMidnightStage, bakeRainFrame, bakeRoofForeground, bakeSlashArc, bakeTempleEaves, drawPxText, measurePxText, type Rgba, type StageOrientation } from "./pixel-ui.ts";
diff --git a/src/runtime/render/pixel-ui.ts b/src/runtime/render/pixel-ui.ts
index 20ec7d1..600b1ec 100644
--- a/src/runtime/render/pixel-ui.ts
+++ b/src/runtime/render/pixel-ui.ts
@@ -159,3 +159,72 @@ export function bakeSlashArc(size: number, crit: boolean): Pixels {
   }
   return px;
 }
+export type StageOrientation = "corridor" | "vertical";
+function putTorii(px: Pixels, tx: number, tw: number, top: number, foot: number): void {
+  const mid = tx + Math.floor(tw / 2);
+  putRect(px, tx - 4, top, tw + 8, 5, STYLE_BIBLE.accentCrimson);
+  putRect(px, tx - 4, top, tw + 8, 2, STYLE_BIBLE.accentGold);
+  putRect(px, tx + 2, top + 10, tw - 4, 4, STYLE_BIBLE.accentCrimson);
+  putRect(px, tx + 6, top + 5, 6, Math.max(0, foot - top - 5), STYLE_BIBLE.accentCrimson);
+  putRect(px, tx + tw - 12, top + 5, 6, Math.max(0, foot - top - 5), STYLE_BIBLE.accentCrimson);
+  putRect(px, mid - 5, top + 16, 10, 12, STYLE_BIBLE.accentCyan);
+  putHalo(px, mid, top + 22, 18, 14, STYLE_BIBLE.haloCyan);
+}
+function putLantern(px: Pixels, lx: number, ly: number, lh: number): void {
+  putRect(px, lx - 4, ly, 8, lh, STYLE_BIBLE.accentCrimson);
+  putRect(px, lx - 2, ly + 2, 4, Math.max(2, lh - 4), STYLE_BIBLE.accentGold);
+  putHalo(px, lx, ly + Math.floor(lh / 2), 16, 12, STYLE_BIBLE.haloOuter);
+  putHalo(px, lx, ly + Math.floor(lh / 2), 8, 6, STYLE_BIBLE.haloInner);
+}
+/** H1: cached upper temple eaves + lanterns + crimson torii layer (Style B corridor or vertical fallback). */
+export function bakeTempleEaves(w: number, h: number, orientation: StageOrientation): Pixels {
+  const px = blank(Math.max(1, w), Math.max(1, h));
+  putRect(px, 0, 0, px.w, px.h, STYLE_BIBLE.stageBg);
+  if (orientation === "vertical") {
+    const mx = Math.floor(px.w * 0.78), my = Math.floor(px.h * 0.24), ty = Math.max(8, px.h - 16), tw = Math.max(44, Math.floor(px.w * 0.42));
+    putHalo(px, mx, my, 16, 16, STYLE_BIBLE.tileHi);
+    putHalo(px, mx, my, 8, 8, STYLE_BIBLE.rain);
+    putRect(px, 0, ty, px.w, px.h - ty, STYLE_BIBLE.stageWall);
+    putRect(px, 0, ty, px.w, 2, STYLE_BIBLE.tileHi);
+    putTorii(px, Math.floor((px.w - tw) / 2), tw, Math.max(6, ty - Math.min(54, Math.floor(px.h * 0.62))), ty);
+    for (const f of [0.18, 0.82]) putLantern(px, Math.floor(px.w * f), Math.max(4, ty - 18), 10);
+    return px;
+  }
+  const ridgeH = Math.min(Math.floor(px.h * 0.34), 34), curbH = Math.min(6, px.h), wallH = Math.max(0, px.h - ridgeH - curbH);
+  putRect(px, 0, 0, px.w, px.h - curbH, STYLE_BIBLE.stageWall);
+  for (let x = 0; x < px.w; x += 8) {
+    putRect(px, x, 2, 2, Math.max(0, ridgeH - 4), STYLE_BIBLE.outline);
+    putRect(px, x + 2, 2, 1, Math.max(0, ridgeH - 4), STYLE_BIBLE.tileHi);
+  }
+  for (let x = 8; x < Math.floor(px.w * 0.66); x += 28) {
+    putRect(px, x, ridgeH + 6, 18, Math.max(0, wallH - 12), STYLE_BIBLE.tileA);
+    putRect(px, x + 8, ridgeH + 6, 2, Math.max(0, wallH - 12), STYLE_BIBLE.outline);
+  }
+  for (const f of [0.14, 0.36, 0.56]) putLantern(px, Math.floor(px.w * f), ridgeH + 6, 12);
+  putTorii(px, Math.floor(px.w * 0.66), Math.max(46, Math.floor(px.w * 0.24)), Math.max(4, ridgeH - 8), Math.max(20, px.h - curbH));
+  putRect(px, 0, px.h - curbH, px.w, curbH, STYLE_BIBLE.tileB);
+  putRect(px, 0, px.h - curbH, px.w, 1, STYLE_BIBLE.tileHi);
+  return px;
+}
+/** H1: cached stone balustrade + dark wet roof-tile foreground layer (zero dead bottom void). */
+export function bakeRoofForeground(w: number, h: number, orientation: StageOrientation): Pixels {
+  const px = blank(Math.max(1, w), Math.max(1, h)), railH = Math.min(14, px.h), step = orientation === "vertical" ? 42 : 36;
+  putRect(px, 0, 0, px.w, px.h, STYLE_BIBLE.stageBg);
+  putRect(px, 0, 0, px.w, railH, STYLE_BIBLE.stageWall);
+  putRect(px, 0, 0, px.w, 2, STYLE_BIBLE.tileHi);
+  putRect(px, 0, Math.max(0, railH - 2), px.w, 2, STYLE_BIBLE.outline);
+  for (let x = 6; x < px.w; x += step) {
+    putRect(px, x, 0, 6, railH, STYLE_BIBLE.tileB);
+    putRect(px, x, 0, 6, 2, STYLE_BIBLE.tileHi);
+    putRect(px, x + 6, 0, 1, railH, STYLE_BIBLE.outline);
+  }
+  for (let row = 0, y = railH; y < px.h; row += 1, y += 10) {
+    const off = (row % 2) * 8;
+    for (let x = -off; x < px.w; x += 16) {
+      putRect(px, x + 1, y + 1, 14, 8, (row + Math.floor((x + off) / 16)) % 2 === 0 ? STYLE_BIBLE.tileA : STYLE_BIBLE.stageWall);
+      putRect(px, x + 1, y + 1, 14, 1, STYLE_BIBLE.tileHi);
+      putRect(px, x, y, 16, 1, STYLE_BIBLE.outline);
+    }
+  }
+  return px;
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 24458d2..1c631e1 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1563
+1568
diff --git a/tests/runtime/c2-tactical-choreography.test.ts b/tests/runtime/c2-tactical-choreography.test.ts
index fd63f58..8f15baa 100644
--- a/tests/runtime/c2-tactical-choreography.test.ts
+++ b/tests/runtime/c2-tactical-choreography.test.ts
@@ -44,7 +44,7 @@ describe("C2 Tactical Choreography & Combat Demo Preset", () => {
     const cols = COMBAT_DEMO_STAGE.cols, stageW = cols * COMBAT_DEMO_STAGE.tileW, inside = (o: Overlay): boolean => o.x >= 0 && o.x + o.sheet.fw <= stageW, fit = createCombatDemo(false, "full"), cues = createCombatCues();
     fit.trigger("execution", 900);
     const badges = fit.scene(950).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:bdg:EXECUTION!")), exec = bakeCalloutBadge("EXECUTION!", true, 1);
-    assert.deepEqual([stageW, bakeCalloutBadge("EXECUTION!", true).w > stageW, badges.length, badges.every(inside), badges[0]?.sheet.id, badges[0]?.sheet.fw, badges[0]?.sheet.fh], [128, false, 1, true, "cc:bdg:EXECUTION!:1", exec.w, exec.h]);
+    assert.deepEqual([stageW, bakeCalloutBadge("EXECUTION!", true).w > stageW, badges.length, badges.every(inside), badges[0]?.sheet.id, badges[0]?.sheet.fw, badges[0]?.sheet.fh], [256, false, 1, true, "cc:bdg:EXECUTION!:1", exec.w, exec.h]);
     for (const c of [0, 1, 6, 7]) {
       cues.armImpact({ actionId: `edge${c}`, atMs: 1000, impactMs: 0, targetId: `t${c}`, at: { c, r: 3 }, valBefore: 10, valAfter: 5, maxVal: 10, amount: 5, badge: c % 2 === 0 ? "EXECUTION!" : "STUNNED!", plated: true });
       cues.flushImpact(`edge${c}`, 1000, false, "full");
diff --git a/tests/runtime/c2b-combat-demo-visibility.test.ts b/tests/runtime/c2b-combat-demo-visibility.test.ts
index 5544f63..ed60919 100644
--- a/tests/runtime/c2b-combat-demo-visibility.test.ts
+++ b/tests/runtime/c2b-combat-demo-visibility.test.ts
@@ -7,7 +7,7 @@ import { FakeCanvas, type Raster } from "./canvas/fake-canvas.ts";
 type Demo = ReturnType<typeof createCombatDemo>;
 type Frame = { readonly view: FakeCanvas; readonly sc: RenderScene; readonly cmds: readonly DrawCmd[] };
 type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
-const STAGE_W = 128, STAGE_H = 96, TILE = 16, UNIT_IDS = ["cd:arbiter", "cd:kestrel", "cd:ronin-1", "cd:ronin-2"];
+const TILE = COMBAT_DEMO_STAGE.tileW, STAGE_W = COMBAT_DEMO_STAGE.cols * TILE, STAGE_H = COMBAT_DEMO_STAGE.rows * TILE, UNIT_IDS = ["cd:arbiter", "cd:kestrel", "cd:ronin-1", "cd:ronin-2"];
 const pack = (px: Pixels, i: number): number => {
   const a = px.data[i * 4 + 3] ?? 0;
   if (a === 0) return 0;
@@ -75,7 +75,7 @@ describe("C2b Combat Demo unit visibility", () => {
     for (const id of UNIT_IDS) {
       const unitAt = idle.cmds.findIndex((c) => c.sheet === id), got = unitPixels(demo, idle, id);
       assert.ok(unitAt > stageAt, id + " draws after cd:stage");
-      assert.ok(got.distinct >= 100 && got.visible === got.distinct, id + " visible " + got.visible + "/" + got.distinct);
+      assert.ok(got.distinct >= 100 && got.visible * 20 >= got.distinct * 19, id + " visible " + got.visible + "/" + got.distinct);
     }
     const ellipseAt = idle.cmds.map((c, i) => (c.sheet.startsWith("cc:el:") ? i : -1)).filter((i) => i >= 0), firstUnit = Math.min(...UNIT_IDS.map((id) => idle.cmds.findIndex((c) => c.sheet === id)));
     assert.deepEqual([ellipseAt.length, ellipseAt.every((i) => i > stageAt && i < firstUnit)], [4, true]);
@@ -143,7 +143,7 @@ describe("C2b Combat Demo unit visibility", () => {
   });
 
   it("lets screen shake move the camera on maps that fit the view, and keeps it still with shake off or reduce", () => {
-    const fit = fitView(390, 844, 3, TILE, TILE), zero = snapCamera(0, 0, fit.s), kick: Kick[] = [{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }];
+    const fit = fitView(390, 844, 1, TILE, TILE), zero = snapCamera(0, 0, fit.s), kick: Kick[] = [{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }];
     assert.ok(COMBAT_DEMO_STAGE.cols * TILE <= fit.artW && COMBAT_DEMO_STAGE.rows * TILE <= fit.artH);
     const on = shakeAt(kick, 100), full = shakeCam(zero, playerPx(on.x, "full", false) * fit.s, playerPx(on.y, "full", false) * fit.s, COMBAT_DEMO_STAGE.cols * TILE, COMBAT_DEMO_STAGE.rows * TILE, fit);
     assert.ok(on.x !== 0 && on.y !== 0);
diff --git a/tests/runtime/h1-stage-framing.test.ts b/tests/runtime/h1-stage-framing.test.ts
new file mode 100644
index 0000000..1b1a061
--- /dev/null
+++ b/tests/runtime/h1-stage-framing.test.ts
@@ -0,0 +1,79 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { STYLE_BIBLE, bakeRoofForeground, bakeTempleEaves } from "../../src/runtime/render/index.ts";
+import { COMBAT_DEMO_STAGE, COMBAT_DEMO_UNITS, createCombatDemo } from "../../tools/play-stage/combat-demo.ts";
+import { DPAD_DIRS, STAGE_FRAME, createFrameCache, planStageFrame } from "../../tools/play-stage/stage-frame.ts";
+
+describe("H1 Style B Full-Screen Stage Framing", () => {
+  it("uses 32x32 native tiles and crisp integer NN scale with zero dead bottom void on 390x844 and 360x800", () => {
+    assert.deepEqual([COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH], [32, 32]);
+    for (const [devW, devH, wantS, wantW, wantH] of [
+      [1170, 2532, 6, 195, 422],
+      [390, 844, 2, 195, 422],
+      [1080, 2400, 6, 180, 400],
+      [360, 800, 2, 180, 400],
+    ] as const) {
+      const f = planStageFrame(devW, devH, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
+      assert.deepEqual([f.s, f.artW, f.artH, f.orientation, f.bleedX], [wantS, wantW, wantH, "corridor", COMBAT_DEMO_STAGE.cols * COMBAT_DEMO_STAGE.tileW > wantW]);
+      assert.equal(f.eavesH + COMBAT_DEMO_STAGE.rows * COMBAT_DEMO_STAGE.tileH + f.roofH, f.artH);
+      assert.equal(f.camY, -f.eavesH);
+    }
+  });
+
+  it("drives corridor bleed from camera focus and falls back to vertical when aspect requires it", () => {
+    const left = planStageFrame(1170, 2532, 8, 6, 32, 32, 16);
+    const right = planStageFrame(1170, 2532, 8, 6, 32, 32, 240);
+    assert.ok(left.camX === 0 && right.camX === 256 - right.artW && right.camX > left.camX);
+    const tall = planStageFrame(960, 2400, 8, 6, 32, 32);
+    const forced = planStageFrame(1170, 2532, 8, 6, 32, 32, undefined, "vertical");
+    assert.deepEqual([tall.orientation, forced.orientation], ["vertical", "vertical"]);
+    const wide = planStageFrame(2532, 1170, 8, 6, 32, 32);
+    assert.equal(wide.bleedX, false);
+  });
+
+  it("caches static temple eaves and roof foreground layers with bounded memory (Law 13) and zero per-frame rebake", () => {
+    const cache = createFrameCache();
+    const a = cache.eaves(264, 114, "corridor");
+    const b = cache.eaves(264, 114, "corridor");
+    assert.equal(a.px, b.px);
+    for (let i = 0; i < 8; i += 1) {
+      cache.roof(200 + i, 100, i % 2 === 0 ? "corridor" : "vertical");
+    }
+    assert.ok(cache.size() <= STAGE_FRAME.cacheMax);
+    const eaves = bakeTempleEaves(256, 110, "corridor");
+    const vert = bakeTempleEaves(195, 110, "vertical");
+    const roof = bakeRoofForeground(256, 120, "corridor");
+    assert.ok(eaves.data.some((v, i) => i % 4 === 0 && v === STYLE_BIBLE.accentCrimson[0]));
+    assert.ok(vert.data.some((v, i) => i % 4 === 0 && v === STYLE_BIBLE.accentCyan[0]));
+    assert.equal(roof.data[(roof.h - 1) * roof.w * 4 + 3], 255);
+  });
+
+  it("attaches cached eaves/roof layers to Combat Demo scenes and steps Arbiter in Roam mode", () => {
+    const demo = createCombatDemo();
+    const f = planStageFrame(1170, 2532, 8, 6, 32, 32, demo.focusX());
+    const s1 = demo.scene(100, f).scene;
+    assert.ok(s1.overlays.some((o) => o.sheet.id.startsWith("cd:eaves:")));
+    assert.ok(s1.overlays.some((o) => o.sheet.id.startsWith("cd:roof:")));
+    assert.equal(demo.cacheSize(), 2);
+    demo.scene(200, f);
+    assert.equal(demo.cacheSize(), 2);
+    const before = demo.focusX();
+    assert.equal(demo.stepRoam(1, 0), true);
+    assert.notEqual(demo.focusX(), before);
+    assert.deepEqual(DPAD_DIRS.map((d) => d.dir), ["N", "W", "E", "S"]);
+  });
+  it("fills the full viewport width and keeps all 4 idle unit tiles inside [0, artW] at the live 360x800, 1080x2400, 390x844 and 1170x2532 sizes on corridor and vertical framing", () => {
+    const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE, demo = createCombatDemo();
+    for (const [devW, devH] of [[360, 800], [1080, 2400], [390, 844], [1170, 2532]] as const) {
+      for (const prefer of ["corridor", "vertical"] as const) {
+        const f = planStageFrame(devW, devH, cols, rows, tileW, tileH, demo.focusX(), prefer), tag = devW + "x" + devH + " " + prefer;
+        assert.equal(f.orientation, prefer, tag);
+        assert.ok(f.artW <= cols * tileW && f.bleedX, tag + " artW " + f.artW + " mapW " + cols * tileW);
+        for (const u of COMBAT_DEMO_UNITS) {
+          const x0 = u.at.c * tileW - f.camX;
+          assert.ok(x0 >= 0 && x0 + tileW <= f.artW, tag + " " + u.id + " tile x " + x0 + ".." + (x0 + tileW) + " artW " + f.artW);
+        }
+      }
+    }
+  });
+});
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
index fad337a..0880b12 100644
--- a/tools/play-stage/combat-demo.ts
+++ b/tools/play-stage/combat-demo.ts
@@ -1,50 +1,77 @@
 import { STYLE_BIBLE, bakeMidnightStage, type Overlay, type Pixels, type RenderScene, type Rgba, type ShakeDir, type ShakeSetting, type Standing } from "../../src/runtime/render/index.ts";
 import { createCombatCues, type CueUnitInfo } from "../../src/runtime/scene/combat-cues.ts";
 import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
+import { STAGE_FRAME, createFrameCache, type StageFrame } from "./stage-frame.ts";
 export type DemoMoveId = "tripwire" | "iaido" | "dash-through" | "crit-ko" | "execution";
 export type DemoUnitSpec = { readonly id: string; readonly name: string; readonly side: "me" | "foe"; readonly control: "player" | "ai"; readonly role: "mc" | "ally" | "elite"; readonly at: { readonly c: number; readonly r: number }; readonly facing: SceneUnit["facing"]; readonly val: number; readonly maxVal: number };
 export type DemoMoveSpec = { readonly id: DemoMoveId; readonly label: string; readonly actor: string; readonly target: string; readonly amount: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs: number; readonly crit: boolean; readonly shake: number; readonly shakeDir: ShakeDir; readonly inkFlash: boolean; readonly dashTo?: { readonly c: number; readonly r: number }; readonly setsTrap?: boolean; readonly clearsTrap?: boolean };
-export const COMBAT_DEMO_STAGE = { id: "cd:stage", cols: 8, rows: 6, tileW: 16, tileH: 16, clear: "#101420" } as const;
+export const COMBAT_DEMO_STAGE = { id: "cd:stage", cols: 8, rows: 6, tileW: 32, tileH: 32, clear: "#101420" } as const;
 export const COMBAT_DEMO_UNITS: readonly DemoUnitSpec[] = [
   { id: "arbiter", name: "Arbiter V2-B", side: "me", control: "player", role: "mc", at: { c: 1, r: 3 }, facing: "E", val: 120, maxVal: 120 },
   { id: "kestrel", name: "Ghost Kestrel", side: "me", control: "player", role: "ally", at: { c: 2, r: 4 }, facing: "E", val: 90, maxVal: 90 },
   { id: "ronin-1", name: "Ronin Vanguard", side: "foe", control: "ai", role: "elite", at: { c: 4, r: 3 }, facing: "W", val: 240, maxVal: 240 },
-  { id: "ronin-2", name: "Ronin Blade", side: "foe", control: "ai", role: "elite", at: { c: 6, r: 2 }, facing: "W", val: 210, maxVal: 210 },
+  { id: "ronin-2", name: "Ronin Blade", side: "foe", control: "ai", role: "elite", at: { c: 5, r: 2 }, facing: "W", val: 210, maxVal: 210 },
 ];
 export const COMBAT_DEMO_MOVES: readonly DemoMoveSpec[] = [
   { id: "tripwire", label: "Kestrel Tripwire", actor: "kestrel", target: "ronin-1", amount: 0, badge: "STUNNED!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", inkFlash: false, setsTrap: true },
   { id: "iaido", label: "Arbiter Iaido", actor: "arbiter", target: "ronin-1", amount: 45, hitStopMs: 96, crit: false, shake: 2, shakeDir: "hit", inkFlash: false },
   { id: "dash-through", label: "Dash-Through", actor: "arbiter", target: "ronin-1", amount: 95, badge: "BONUS!", plated: true, hitStopMs: 128, crit: false, shake: 2, shakeDir: "hit", inkFlash: false, dashTo: { c: 5, r: 3 }, clearsTrap: true },
   { id: "crit-ko", label: "Crit / KO", actor: "arbiter", target: "ronin-1", amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true },
-  { id: "execution", label: "CEO Execution", actor: "arbiter", target: "ronin-2", amount: 210, badge: "EXECUTION!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, dashTo: { c: 5, r: 2 } },
+  { id: "execution", label: "CEO Execution", actor: "arbiter", target: "ronin-2", amount: 210, badge: "EXECUTION!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, dashTo: { c: 4, r: 2 } },
 ];
-const NO_MS = 0;
+const NO_MS = 0, TILE_PX = COMBAT_DEMO_STAGE.tileW, IDLE_X = (Math.min(...COMBAT_DEMO_UNITS.map((u) => u.at.c)) + Math.max(...COMBAT_DEMO_UNITS.map((u) => u.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
 function fillRect(px: Pixels, x0: number, y0: number, w: number, h: number, rgba: Rgba): void {
   for (let y = Math.max(0, y0); y < Math.min(px.h, y0 + h); y += 1) {
     for (let x = Math.max(0, x0); x < Math.min(px.w, x0 + w); x += 1) px.data.set(rgba, (y * px.w + x) * 4);
   }
 }
 function bakeBox(rects: readonly (readonly [number, number, number, number, Rgba])[]): Pixels {
-  const px: Pixels = { w: 16, h: 16, data: new Uint8ClampedArray(16 * 16 * 4) };
+  const px: Pixels = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) };
   for (const [x, y, w, h, c] of rects) fillRect(px, x, y, w, h, c);
   return px;
 }
-const unitPic = (body: Rgba, accent: Rgba): Pixels => bakeBox([[3, 2, 10, 13, STYLE_BIBLE.unitInk], [4, 3, 8, 11, body], [5, 4, 6, 3, accent], [11, 5, 3, 6, accent]]);
+const arbiterPic = (): Pixels => bakeBox([
+  [4, 5, 24, 4, STYLE_BIBLE.unitInk], [5, 6, 22, 2, STYLE_BIBLE.tileHi], [8, 3, 16, 3, STYLE_BIBLE.unitInk],
+  [7, 9, 18, 20, STYLE_BIBLE.unitInk], [9, 10, 14, 17, [30, 38, 56, 255]], [10, 10, 12, 3, STYLE_BIBLE.accentCyan],
+  [10, 14, 12, 4, STYLE_BIBLE.accentCrimson], [22, 13, 4, 12, STYLE_BIBLE.accentCyan],
+]);
+const kestrelPic = (): Pixels => bakeBox([
+  [9, 5, 14, 16, STYLE_BIBLE.unitInk], [5, 10, 22, 6, STYLE_BIBLE.unitInk], [10, 6, 12, 14, [24, 52, 66, 255]],
+  [6, 11, 20, 4, STYLE_BIBLE.allyFill], [12, 10, 8, 6, STYLE_BIBLE.accentCyan], [14, 22, 4, 3, STYLE_BIBLE.accentCrimson],
+]);
+const roninPic = (body: Rgba, accent: Rgba): Pixels => bakeBox([
+  [6, 4, 20, 5, STYLE_BIBLE.unitInk], [8, 5, 16, 3, accent], [7, 9, 18, 20, STYLE_BIBLE.unitInk],
+  [9, 10, 14, 17, body], [10, 11, 12, 3, accent], [22, 12, 4, 13, accent],
+]);
 type LiveUnit = { id: string; name: string; side: "me" | "foe"; control: "player" | "ai"; role: "mc" | "ally" | "elite"; at: { c: number; r: number }; facing: SceneUnit["facing"]; val: number; maxVal: number; alive: boolean };
 export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full") {
-  const cues = createCombatCues(), pics = new Map<string, Pixels>([
+  const cues = createCombatCues(), frameCache = createFrameCache(), pics = new Map<string, Pixels>([
     [COMBAT_DEMO_STAGE.id, bakeMidnightStage(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH)],
-    ["cd:arbiter", unitPic([30, 38, 56, 255], STYLE_BIBLE.accentCyan)], ["cd:kestrel", unitPic([24, 52, 66, 255], STYLE_BIBLE.allyFill)],
-    ["cd:ronin-1", unitPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", unitPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
-    ["cd:tripwire", bakeBox([[1, 12, 14, 2, STYLE_BIBLE.accentGold], [2, 13, 12, 1, STYLE_BIBLE.accentCyan], [1, 10, 2, 4, STYLE_BIBLE.accentCrimson], [13, 10, 2, 4, STYLE_BIBLE.accentCrimson]])],
+    ["cd:arbiter", arbiterPic()], ["cd:kestrel", kestrelPic()],
+    ["cd:ronin-1", roninPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", roninPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
+    ["cd:tripwire", bakeBox([[2, 24, 28, 3, STYLE_BIBLE.accentGold], [4, 25, 24, 1, STYLE_BIBLE.accentCyan], [2, 20, 4, 8, STYLE_BIBLE.accentCrimson], [26, 20, 4, 8, STYLE_BIBLE.accentCrimson]])],
   ]);
-  let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, seq = 0, lastMove: DemoMoveId | null = null;
+  let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, seq = 0, lastMove: DemoMoveId | null = null, focus = IDLE_X;
   const reset = (): void => {
     units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
     trapAt = null;
     lastMove = null;
+    focus = IDLE_X;
   };
   reset();
+  const stepRoam = (dc: number, dr: number): boolean => {
+    const lead = units.find((u) => u.id === "arbiter" && u.alive);
+    if (lead === undefined) return false;
+    const nc = Math.max(0, Math.min(COMBAT_DEMO_STAGE.cols - 1, lead.at.c + dc)), nr = Math.max(1, Math.min(COMBAT_DEMO_STAGE.rows - 1, lead.at.r + dr));
+    if (nc === lead.at.c && nr === lead.at.r) return false;
+    if (units.some((u) => u.alive && u.id !== lead.id && u.at.c === nc && u.at.r === nr)) return false;
+    lead.at = { c: nc, r: nr };
+    if (dc !== 0) {
+      lead.facing = dc < 0 ? "W" : "E";
+    }
+    focus = (lead.at.c + STAGE_FRAME.half) * COMBAT_DEMO_STAGE.tileW;
+    return true;
+  };
   const trigger = (moveId: DemoMoveId, nowMs: number, immediate = true): boolean => {
     const move = COMBAT_DEMO_MOVES.find((m) => m.id === moveId);
     if (move === undefined) return false;
@@ -57,6 +84,8 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
       actor.at = { ...move.dashTo };
     }
     actor.facing = target.at.c < actor.at.c ? "W" : "E";
+    const live = units.filter((u) => u.alive);
+    focus = (Math.min(...live.map((u) => u.at.c)) + Math.max(...live.map((u) => u.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
     if (move.setsTrap === true) {
       trapAt = { ...target.at };
     }
@@ -82,7 +111,7 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     cues.noteMotion(actor.id, { id: target.id, side: target.side, val: target.val, maxVal: target.maxVal, at: { ...target.at }, sprite: "cd:" + target.id, facing: target.facing, alive: target.alive }, dx, dy, nowMs);
     return true;
   };
-  const scene = (nowMs: number): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
+  const scene = (nowMs: number, frame?: StageFrame): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
     cues.tick(nowMs, reduce, shakeMode);
     const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
     const sceneUnits: SceneUnit[] = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
@@ -90,9 +119,21 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
     const standing: Standing[] = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx * tileW, oy: u.offset.dy * tileH }) }));
     const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
-    const overlays: Overlay[] = [...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    const frameLayers: Overlay[] = [];
+    if (frame !== undefined) {
+      const bleed = STAGE_FRAME.shakeBleed, layerW = Math.max(cols * tileW, frame.artW) + bleed * 2, layerX = Math.min(STAGE_FRAME.zero, frame.camX) - bleed;
+      if (frame.eavesH > 0) {
+        const eaves = frameCache.eaves(layerW, frame.eavesH + tileH + bleed, frame.orientation);
+        frameLayers.push({ band: "fxGround", sheet: { id: eaves.id, columns: 1, fw: eaves.px.w, fh: eaves.px.h }, x: layerX, y: -(frame.eavesH + bleed) });
+      }
+      if (frame.roofH > 0) {
+        const roof = frameCache.roof(layerW, frame.roofH + bleed, frame.orientation);
+        frameLayers.push({ band: "fxGround", sheet: { id: roof.id, columns: 1, fw: roof.px.w, fh: roof.px.h }, x: layerX, y: rows * tileH });
+      }
+    }
+    const overlays: Overlay[] = [...frameLayers, ...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
     const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
     return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
   };
-  return { trigger, reset, scene, cues, pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
+  return { trigger, stepRoam, reset, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
 }
diff --git a/tools/play-stage/dpad.ts b/tools/play-stage/dpad.ts
new file mode 100644
index 0000000..690fdd4
--- /dev/null
+++ b/tools/play-stage/dpad.ts
@@ -0,0 +1,26 @@
+import { DPAD_DIRS } from "./stage-frame.ts";
+export type DpadHandle = {
+  readonly el: HTMLElement;
+  remove(): void;
+};
+/** H1: Roam-only mobile D-pad (44x44 CSS px touch targets, omitted in Combat). */
+export function createDpad(onStep: (dc: number, dr: number) => void): DpadHandle {
+  const el = Object.assign(document.createElement("div"), { id: "roam-dpad" });
+  el.setAttribute("role", "group");
+  el.setAttribute("aria-label", "Roam D-pad");
+  Object.assign(el.style, { position: "fixed", left: "12px", bottom: "16px", zIndex: "20", display: "grid", gridTemplateColumns: "repeat(3, 44px)", gridTemplateRows: "repeat(3, 44px)", gap: "2px", touchAction: "none", userSelect: "none" });
+  el.append(Object.assign(document.createElement("style"), { textContent: "#roam-dpad button{width:44px;height:44px;min-width:44px;min-height:44px;padding:0;border:2px solid #2a344a;border-radius:6px;background:#161c2c;color:#c8d8ec;font-size:16px;line-height:1;box-sizing:border-box;touch-action:manipulation}#roam-dpad button:active{border-color:#48f4ff;color:#48f4ff;background:#1e2940}#roam-dpad .dpad-hub{grid-column:2;grid-row:2;border:2px solid #222b3e;border-radius:6px;background:#101420}" }));
+  const hub = Object.assign(document.createElement("span"), { className: "dpad-hub" });
+  hub.setAttribute("aria-hidden", "true");
+  el.append(hub);
+  for (const item of DPAD_DIRS) {
+    const btn = Object.assign(document.createElement("button"), { type: "button", textContent: item.glyph });
+    btn.setAttribute("aria-label", item.label);
+    btn.dataset["dir"] = item.dir;
+    Object.assign(btn.style, { gridColumn: String(item.col), gridRow: String(item.row) });
+    btn.addEventListener("click", () => onStep(item.dc, item.dr));
+    el.append(btn);
+  }
+  document.body.append(el);
+  return { el, remove: () => el.remove() };
+}
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index de95584..68ea628 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -18,6 +18,8 @@ import { arriveIn, openBundled, openProject } from "./project.ts";
 import { PROJECT } from "./game.ts";
 import { createTouch } from "./touch.ts";
 import { COMBAT_DEMO_MOVES, COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.ts";
+import { createDpad } from "./dpad.ts";
+import { planStageFrame, type FramePreference } from "./stage-frame.ts";
 import { DEV } from "./dev.ts"; // dev-only
 
 const NO_RULE_UNITS: readonly { readonly id: string; readonly hp: number }[] = [];
@@ -150,12 +152,28 @@ const place = (): void => { const box = boardBox(innerHeight - (match.view().xp
 };
 const onResize = (): void => { place(); seated = false; };
 place(); addEventListener("resize", onResize);
+const dpad = match.sides.contest ? null : createDpad((dc, dr) => {
+  if (match.world.phases.battle === "actMenu") {
+    match.wait();
+  }
+  const cur = match.selected === null ? undefined : match.world.units.get(match.selected), unit = cur !== undefined && cur.alive && cur.side === match.sides.me ? cur : match.world.units.all().find((u) => u.alive && u.side === match.sides.me);
+  if (unit === undefined) return;
+  if (match.selected !== unit.id) {
+    match.feed({ type: "SelectUnit", unitId: unit.id });
+  }
+  match.feed({ type: "TargetCell", at: { c: unit.at.c + dc, r: unit.at.r + dr } });
+  driver.touch();
+});
 const stop = (): void => {
   driver.dispose();
   removeEventListener("resize", onResize);
   clip.style.display = "none";
 };
-end.go = (): void => { stop(); if (back !== undefined) back(); };
+const leave = (): void => {
+  stop();
+  dpad?.remove();
+};
+end.go = (): void => { leave(); if (back !== undefined) back(); };
 seat();
 if (aim?.unitId !== undefined) {
   const mine = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId && u.side === match.sides.me);
@@ -176,14 +194,15 @@ if (aim?.unitId !== undefined) {
   }
 }
 if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs, __load: load }); // dev-only
-if (travel !== undefined) match.onLink((link) => { const party = match.party(); stop(); travel(link, party); });
-if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { stop(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
+if (travel !== undefined) match.onLink((link) => { const party = match.party(); leave(); travel(link, party); });
+if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { leave(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
 }
-export function startCombatDemo(): void {
+export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
   const canvas = document.querySelector("#board");
   if (!(canvas instanceof HTMLCanvasElement)) {
     throw new Error("play: #board");
   }
+  const rawFrame = new URLSearchParams(location.search).get("frame"), prefer: FramePreference = rawFrame === "vertical" || rawFrame === "corridor" ? rawFrame : "auto";
   const reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
   const clock = createClock({ stepMs: 16 }), demo = createCombatDemo(reduceMotion, shakeSetting);
   const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message: string) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
@@ -199,12 +218,20 @@ export function startCombatDemo(): void {
     env, canvas: canvas as HostCanvas, clock, clear: COMBAT_DEMO_STAGE.clear, load, pixels: demo.pixels,
     view: () => {
       const ratio = devicePixelRatio || 1, b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, ratio);
-      const scale = Math.max(1, Math.floor(Math.min(b.devW / (COMBAT_DEMO_STAGE.cols * COMBAT_DEMO_STAGE.tileW), b.devH / (COMBAT_DEMO_STAGE.rows * COMBAT_DEMO_STAGE.tileH))));
-      const out = demo.scene(clock.now());
+      const frame = planStageFrame(b.devW, b.devH, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, demo.focusX(), prefer);
+      const out = demo.scene(clock.now(), frame);
       driver.touch();
-      return { scene: out.scene, shake: out.shake, x: 0, y: 0, s: scale };
+      return { scene: out.scene, shake: out.shake, x: frame.camX, y: frame.camY, s: frame.s };
     },
   });
+  if (mode === "roam") {
+    createDpad((dc, dr) => {
+      demo.stepRoam(dc, dr);
+      driver.touch();
+    });
+    driver.start();
+    return;
+  }
   const bar = Object.assign(document.createElement("div"), { id: "demo-bar" });
   Object.assign(bar.style, { position: "fixed", left: "8px", right: "8px", bottom: "8px", display: "flex", flexWrap: "wrap", gap: "6px", zIndex: "20" });
   for (const move of COMBAT_DEMO_MOVES) {
@@ -228,9 +255,9 @@ export function startCombatDemo(): void {
 }
 const bootCanvas = document.querySelector("#board");
 if (bootCanvas instanceof HTMLCanvasElement) {
-  const spec = bootCanvas.getAttribute("data-game");
-  if (new URLSearchParams(location.search).get("preset") === "combat-demo") {
-    startCombatDemo();
+  const spec = bootCanvas.getAttribute("data-game"), preset = new URLSearchParams(location.search).get("preset");
+  if (preset === "combat-demo" || preset === "roam-demo") {
+    startCombatDemo(preset === "roam-demo" ? "roam" : "combat");
   } else if (spec === null) { const opened = openBundled(); if (opened.docs === null) document.body.textContent = opened.error; else startMatch(opened.docs); }
   else void runGame(spec);
 }
diff --git a/tools/play-stage/stage-frame.ts b/tools/play-stage/stage-frame.ts
new file mode 100644
index 0000000..16dab6f
--- /dev/null
+++ b/tools/play-stage/stage-frame.ts
@@ -0,0 +1,45 @@
+import { bakeRoofForeground, bakeTempleEaves, type Pixels, type StageOrientation } from "../../src/runtime/render/index.ts";
+export const STAGE_FRAME = { minArtW: 176, verticalRatio: 2.35, minCorridorTilesW: 5, eavesShare: 0.48, shakeBleed: 4, cacheMax: 4, zero: 0, one: 1, half: 0.5 } as const;
+export type FramePreference = "auto" | StageOrientation;
+export type StageFrame = { readonly s: number; readonly artW: number; readonly artH: number; readonly eavesH: number; readonly roofH: number; readonly camX: number; readonly camY: number; readonly orientation: StageOrientation; readonly bleedX: boolean };
+/** H1: Style B full-screen integer NN stage framing with corridor bleed and vertical fallback. */
+export function planStageFrame(devW: number, devH: number, cols: number, rows: number, tileW: number, tileH: number, focusX?: number, prefer: FramePreference = "auto"): StageFrame {
+  const safeW = Math.max(STAGE_FRAME.one, Math.floor(devW)), safeH = Math.max(STAGE_FRAME.one, Math.floor(devH)), mapW = cols * tileW, mapH = rows * tileH;
+  const s = Math.max(STAGE_FRAME.one, Math.min(Math.floor(safeW / STAGE_FRAME.minArtW), Math.floor(safeH / Math.max(STAGE_FRAME.one, mapH))));
+  const artW = Math.floor(safeW / s), artH = Math.floor(safeH / s);
+  const orientation: StageOrientation = prefer === "vertical" ? "vertical" : prefer === "corridor" ? "corridor" : safeH / safeW >= STAGE_FRAME.verticalRatio || artW < STAGE_FRAME.minCorridorTilesW * tileW ? "vertical" : "corridor";
+  const extraH = Math.max(STAGE_FRAME.zero, artH - mapH), eavesH = Math.floor(extraH * STAGE_FRAME.eavesShare), roofH = extraH - eavesH;
+  const bleedX = mapW > artW, maxCamX = Math.max(STAGE_FRAME.zero, mapW - artW), targetX = focusX ?? mapW * STAGE_FRAME.half;
+  const camX = bleedX ? Math.max(STAGE_FRAME.zero, Math.min(maxCamX, Math.round(targetX - artW * STAGE_FRAME.half))) : Math.floor((mapW - artW) * STAGE_FRAME.half);
+  return { s, artW, artH, eavesH, roofH, camX, camY: -eavesH, orientation, bleedX };
+}
+/** H1: bounded cache (Law 13) for static temple eaves and roof foreground bakes. */
+export function createFrameCache() {
+  const cache = new Map<string, Pixels>();
+  const remember = (id: string, bake: () => Pixels): { readonly id: string; readonly px: Pixels } => {
+    const hit = cache.get(id);
+    if (hit !== undefined) return { id, px: hit };
+    if (cache.size >= STAGE_FRAME.cacheMax) {
+      const oldest = cache.keys().next().value;
+      if (oldest !== undefined) {
+        cache.delete(oldest);
+      }
+    }
+    const px = bake();
+    cache.set(id, px);
+    return { id, px };
+  };
+  return {
+    eaves: (w: number, h: number, orientation: StageOrientation) => remember(`cd:eaves:${orientation}:${w}x${h}`, () => bakeTempleEaves(w, h, orientation)),
+    roof: (w: number, h: number, orientation: StageOrientation) => remember(`cd:roof:${orientation}:${w}x${h}`, () => bakeRoofForeground(w, h, orientation)),
+    get: (id: string): Pixels | undefined => cache.get(id),
+    size: (): number => cache.size,
+  };
+}
+export type DpadDir = "N" | "S" | "W" | "E";
+export const DPAD_DIRS: readonly { readonly dir: DpadDir; readonly dc: number; readonly dr: number; readonly label: string; readonly glyph: string; readonly col: number; readonly row: number }[] = [
+  { dir: "N", dc: 0, dr: -1, label: "Move up", glyph: "▲", col: 2, row: 1 },
+  { dir: "W", dc: -1, dr: 0, label: "Move left", glyph: "◀", col: 1, row: 2 },
+  { dir: "E", dc: 1, dr: 0, label: "Move right", glyph: "▶", col: 3, row: 2 },
+  { dir: "S", dc: 0, dr: 1, label: "Move down", glyph: "▼", col: 2, row: 3 },
+];
```
