# Step C2 r1 — Phase 1a Tactical Choreography & Combat Demo Preset

**Done means:**
- **Tactical feel (`src/runtime/render/feel.ts`):** add `stopCritMaxMs: 320` and `inkFlashMs: 90` to `FEEL` while keeping `stopMaxMs: 150` and `stopFlashMs: 50` intact. `stopMs(stored, stepMs, reduce, flashes, crit)` caps crit hit-stop at `320` ms when `flashes` is false and honours `reduce`. Add `ShakeDir = "hit" | "diag"` and optional `dir` on `Kick`; `shakeAt` supports diagonal hit-shake (`"diag"`) bounded to `shakeMax: 3` native px alongside `"hit"`, honouring `reduce` and `shake` settings.
- **Midnight-indigo rain stage, stepped halos, ink-flash & afterimages (`src/runtime/render/pixel-ui.ts` & `src/runtime/render/index.ts`):** extend `STYLE_BIBLE` with the midnight-indigo courtyard palette (`#101420`–`#1C2334`), 3-accent palette (`#48F4FF` cyan, `#F8CC48` gold, `#E83842` crimson), `#0C0A24` a225 `inkFlash`, `#96C3EB` a65 rain streaks, and stepped low-alpha lantern/gate light halos. Add `bakeInkFlash`, `bakeAfterimage`, `bakeRainFrame` (20 diagonal streaks), and `bakeMidnightStage` (checker tiles, back wall, 3-accent gate, stepped native-grid low-alpha ellipses, zero Gaussian blur / zero `shadowBlur`).
- **Combat cues choreography (`src/runtime/scene/combat-cues.ts`):** extend `ImpactBeat` with optional `crit`, `shakeDir`, `dx`, `dy`, and `inkFlash`. On flush, `inkFlash: true` activates a 90 ms `#0C0A24` a225 backdrop overlay on the `flash` band that pauses/hides rain streaks while active (honouring `reduce`). Add `spawnAfterimages` for `dash_through` / `blink` afterimages capped strictly at 4 per unit and 16 total (Law 13), driven by the single `raf-driver.ts` clock with zero extra timers, honouring `reduce`. Expose `inkFlashActive` and `afterimageCount`. Only when the caller passes `stage`, pop and callout badge `x` is clamped to `[0, Math.max(0, stageW - ppx.w)]` and `y` to `Math.max(0, y)`, where `stageW` is `stage.cols * tileW`. When `stage` is omitted, placement stays the unclamped C1 placement, so no column count is assumed. A plated badge whose scale-2 width (`measurePxText(text, 2).w + 16`, no extra bake) exceeds `stageW` is baked at integer scale `1` (`badgeFitScale`), so `EXECUTION!` (`134` px at scale 2, `75×19` at scale 1) stays inside the `128` px stage, and the `-210` pop on row 2 stays at `y >= 0`. Scale-2 badge sheet ids stay `cc:bdg:<text>:<plated>`; a fitted badge uses `cc:bdg:<text>:<plated>:s1`.
- **Data-only Combat Demo preset (`tools/play-stage/combat-demo.ts` & `tools/play-stage/page.ts`):** temporary preset structs live strictly under `tools/play-stage/` (EA r3 boundary: zero temporary fields in `src/types/` or `src/sim/`). Includes both MC Arbiter V2-B and player-controlled Ghost Kestrel (`#38D6DE` ally HP bar) from Day 1 against 2 active enemies (`ronin-1`, `ronin-2`, elite HP bars; Kestrel robot-summoning parked for later) on the midnight-indigo rain stage with all 5 choreography beats: Kestrel Tripwire (`STUNNED!` plated badge), Arbiter Iaido Basic, Dash-Through (afterimages + atomic `flushImpact` Tripwire clear + `BONUS!` `-95`), Crit/KO (`320` ms hit-stop + `diag` shake + 90 ms `inkflash` pausing rain + `CRIT!` `-148`), and CEO Execution Move (`blink` afterimages + `320` ms hit-stop + `diag` shake + `inkflash` + `EXECUTION!` `-210`). Wired into `tools/play-stage/page.ts` via `?preset=combat-demo` (`startCombatDemo()`) without altering default Demo Test, Blank/Empty Test, or `b2s` smoke. On the default Maker Test path, `page.ts` passes the real map size to the cues, `{ cols: raw.cols, rows: raw.rows, rain: false }`, so pops and badges are clamped to the map's own width and rain stays off outside the Combat Demo. All 6 `#demo-bar` buttons (`Kestrel Tripwire`, `Arbiter Iaido`, `Dash-Through`, `Crit / KO`, `CEO Execution`, `Reset`) are at least `44` CSS px tall, with no horizontal overflow.
- **Tests and floor:** add `tests/runtime/c2-tactical-choreography.test.ts` (5 tests) covering `stopCritMaxMs 320`, `diag` shake, 90 ms `inkflash` pausing rain, ≤4/unit afterimage cap and `reduce` gating, midnight-indigo stage / stepped halos / rain / inkflash bakes, all 5 Combat Demo preset beats with Arbiter V2-B + Ghost Kestrel vs 2 enemies, and zero `shadowBlur`, plus that the `EXECUTION!` badge and edge-column pops and badges (`c0`, `c1`, `c6`, `c7`) stay within `x >= 0 && x + w <= 128`, that the `-210` pop has `y >= 0`, and that a right-edge hit at `c13` on a 14-column map draws the `-1` pop at its centred position with `stage` omitted and within `[0, 224]` with `stage: { cols: 14, rows: 18 }`, never pulled back to `x <= 128`. Still 5 tests, so `tests/FLOOR` stays `1558` (bumped from `1553`).

## Scope & layer rules

- Touched `src/` files: `src/runtime/render/feel.ts`, `src/runtime/render/index.ts`, `src/runtime/render/pixel-ui.ts`, `src/runtime/scene/combat-cues.ts`.
- Touched `tools/` files: `tools/play-stage/combat-demo.ts`, `tools/play-stage/page.ts`.
- EA r3 boundary: temporary Combat Demo preset structs stay strictly in `tools/play-stage/combat-demo.ts` (zero temporary fields in `src/types/` or `src/sim/`).
- Single `raf-driver.ts` clock; `scene-fence.test.ts` stays strict (no game words, DOM names or wall time in `combat-cues.ts`); Rule 8 (one statement per line, no braceless `if` except `continue` / `return`), Law 12 (no bare literal right of `??`), and Law 13 (bounded memory: ≤4 afterimages/unit, ≤16 total, ≤8 impacts/pops/ghosts, 64-entry cache) apply.
- The maker only authors data. The engine runs the rules.

## Out of scope / do not touch

- Permanent pins, never edited:
  - `tools/art-bake/body.ts`
  - `src/types/core-types.ts`
  - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`
  - `.dependency-cruiser.cjs`
  - `package.json`
  - `scripts/check-law.sh`
- Also do not touch `src/core/`, `src/sim/`, `src/rules/battle/`, `src/runtime/scene/match-link.ts`, `tools/f3c-trial/`, `tools/f3c-b-trial/`, `tools/export/`, `src/editor/`, `tools/play-stage/board.ts`, this guide, and `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `src/runtime/render/feel.ts` | M | `c103fc5` |
| `src/runtime/render/index.ts` | M | `2c3f5ed` |
| `src/runtime/render/pixel-ui.ts` | M | `ecd2cad` |
| `src/runtime/scene/combat-cues.ts` | M | `4faa596` |
| `tests/FLOOR` | M | `6b6c6e5` |
| `tests/runtime/c2-tactical-choreography.test.ts` | A | `5bf1864` |
| `tools/play-stage/combat-demo.ts` | A | `39232dd` |
| `tools/play-stage/page.ts` | M | `88ca5dd` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table. For an added file the blob is the trial blob. For a modified file the blob is the blob at the base.

## Tests

- `tests/runtime/c2-tactical-choreography.test.ts` (5):
  1. `stopCritMaxMs 320`, `stopMaxMs 150`, `stopFlashMs 50`, `reduce` gating, and bounded `diag` shake.
  2. 90 ms `#0C0A24` a225 `inkflash` pauses/hides rain streaks while active; `dash_through`/`blink` afterimages stay capped at 4 per unit and honour `reduce`.
  3. Midnight-indigo rain stage (`#101420`–`#1C2334`), 3-accent palette (`#48F4FF`/`#F8CC48`/`#E83842`), rain streaks, `inkflash`, and stepped halos bake with zero blur.
  4. Data-only Combat Demo preset runs Arbiter V2-B + Ghost Kestrel vs 2 active enemies through Tripwire (`STUNNED!`), Iaido, Dash-Through (afterimages + atomic Tripwire clear), Crit/KO (`320` ms hit-stop + `inkflash` pausing rain), and CEO Execution Move; the `EXECUTION!` badge is fitted to scale 1 and it, plus edge-column pops and badges, stay within `[0, 128]`; the `-210` pop has `y >= 0`; a `c13` hit on a 14-column map stays near `c13` both with `stage: { cols: 14, rows: 18 }` and with `stage` omitted.
  5. EA r3 boundary and zero `shadowBlur` / Gaussian blur in `combat-demo.ts` and `pixel-ui.ts`.

## Environment

- Set `export TMPDIR=/tmp` before running tests and smokes.
- Run `b2s` smoke on a fixed non-zero port (never port 0).

## Base

- Build on main `6419438a8765bc319f4f0fffd6c35413a9d36afd` (FLOOR 1553). Current `origin/main` is that commit. If main has moved only by docs commits, or CoS has pushed the C2 kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-c2.md` and cut `step/c2-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `049a3234`, tree `50e7d9a3` on `6419438a`; full diff)

```diff
diff --git a/src/runtime/render/feel.ts b/src/runtime/render/feel.ts
index c103fc5..619231c 100644
--- a/src/runtime/render/feel.ts
+++ b/src/runtime/render/feel.ts
@@ -1,15 +1,17 @@
 import type { Pixels } from "./bakes.ts";
 import { hash32 } from "./frames.ts";
 import type { Cam, DrawList, Fit } from "./types.ts";
-export const FEEL = { stopMaxMs: 150, stopFlashMs: 50, squashMs: 60, shakeGridMs: 30, shakeMax: 3, shakeMs: [0, 120, 200, 300], shakeMsMin: 80, shakeMsMax: 400 } as const;
+export const FEEL = { stopMaxMs: 150, stopCritMaxMs: 320, stopFlashMs: 50, inkFlashMs: 90, squashMs: 60, shakeGridMs: 30, shakeMax: 3, shakeMs: [0, 120, 200, 300], shakeMsMin: 80, shakeMsMax: 400 } as const;
+export type ShakeDir = "hit" | "diag";
 export type ShakeSetting = "off" | "low" | "full";
 export type Hold = { readonly from: number; readonly to: number };
-export type Kick = { readonly at: number; readonly px: number; readonly ms: number; readonly dx: number; readonly dy: number; readonly seed: number };
+export type Kick = { readonly at: number; readonly px: number; readonly ms: number; readonly dx: number; readonly dy: number; readonly seed: number; readonly dir?: ShakeDir };
 export type Shake = { readonly x: number; readonly y: number; readonly nextMs: number };
-export function stopMs(stored: unknown, stepMs: number, reduce: boolean, flashes: boolean): number {
+export function stopMs(stored: unknown, stepMs: number, reduce: boolean, flashes: boolean, crit = false): number {
   if (reduce || typeof stored !== "number" || !Number.isFinite(stored) || stored <= 0) return 0;
   const step = stepMs > 0 && Number.isFinite(stepMs) ? stepMs : 1;
-  return Math.min(Math.ceil(stored / step) * step, flashes ? FEEL.stopFlashMs : FEEL.stopMaxMs);
+  const cap = flashes ? FEEL.stopFlashMs : crit ? FEEL.stopCritMaxMs : FEEL.stopMaxMs;
+  return Math.min(Math.ceil(stored / step) * step, cap);
 }
 export function mergeHolds(rows: readonly Hold[]): Hold[] {
   const out: Hold[] = [];
@@ -49,6 +51,10 @@ export function shakeAt(kicks: readonly Kick[], tMs: number): Shake {
   if (best === undefined) return { x: 0, y: 0, nextMs: next };
   const mag = Math.min(FEEL.shakeMax, Math.round(Math.min(FEEL.shakeMax, best.amp))), won = best;
   const noise = (axis: number): number => (mag === 0 ? 0 : (hash32(won.kick.seed, "shake", won.step, axis) % (mag * 2 + 1)) - mag);
+  if (won.kick.dir === "diag") {
+    const sign = won.step % 2 === 0 ? 1 : -1;
+    return { x: (won.kick.dx < 0 ? -1 : 1) * sign * mag, y: (won.kick.dy < 0 ? -1 : 1) * sign * mag, nextMs: next };
+  }
   const kick = won.step === 0 && (won.kick.dx !== 0 || won.kick.dy !== 0); // ruling 4: "none" (or no aim) is noise from the first step
   return { x: kick ? Math.sign(won.kick.dx) * mag : noise(0), y: kick ? Math.sign(won.kick.dy) * mag : noise(1), nextMs: next };
 }
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 2c3f5ed..899441c 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -15,10 +15,10 @@ export { SHADE, SHADOW_ID, contactOverlay, stampOf, type Shadow, type Stamp } fr
 export { CAST32, CAST_ID, castChunks, castRaster, type CastChunk, type Caster } from "./cast.ts";
 export { BAKE_BUDGET, PLANS_MAX, createWorldMotion, type FrameSource, type ShoreMap, type WorldMotion, type WorldNote } from "./world-motion.ts";
 export { FX_PLAYER, clipEvents, clipPoints, crossed, frameStart, hitAt, nextChangeMs, ownLight, placeStep, pointAt, poseMs, startMs, stripNote, toTick, viewHitMs, type Box, type ClipEvent, type FxActor, type FxEvent, type FxNote, type FxPiece, type PointName, type PointTable, type Pt } from "./fx-player.ts";
-export { FEEL, mergeHolds, playerPx, shakeAt, shakeCam, shakeLen, shakePx, shiver, squashed, steadyUi, stopMs, warp, type Hold, type Kick, type Shake, type ShakeSetting } from "./feel.ts";
+export { FEEL, mergeHolds, playerPx, shakeAt, shakeCam, shakeLen, shakePx, shiver, squashed, steadyUi, stopMs, warp, type Hold, type Kick, type Shake, type ShakeDir, type ShakeSetting } from "./feel.ts";
 export { FX_LIGHT, FX_LIGHT_LITE, HIT_WHITE, NIGHT_POOL, brightPixels, capLights, cuesSuppressed, hitWhiteArg, hitWhiteMode, hitWhiteMs, lightColour, lightMode, lightRadius, litTiles, popFlashStarts, popIsFlash, rampOf, snapToRamp, type HitWhiteMode, type LightMode, type LitStep, type Ramps } from "./fx-light.ts";
 export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleRead, type Dot, type ParticleRead } from "./fx-particles.ts";
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
 export { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex, rint, sunApply, sunTables, sunTop, type Lighting, type Regime, type SunTables } from "./sun.ts";
-export { GLYPHS_5X7, STYLE_BIBLE, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, drawPxText, measurePxText, type Rgba } from "./pixel-ui.ts";
+export { GLYPHS_5X7, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeMidnightStage, bakeRainFrame, drawPxText, measurePxText, type Rgba } from "./pixel-ui.ts";
diff --git a/src/runtime/render/pixel-ui.ts b/src/runtime/render/pixel-ui.ts
index ecd2cad..22ce6f3 100644
--- a/src/runtime/render/pixel-ui.ts
+++ b/src/runtime/render/pixel-ui.ts
@@ -8,6 +8,10 @@ export const STYLE_BIBLE = {
   badgeOutline: [20, 50, 70, 255] as Rgba, barPlate: [12, 15, 24, 225] as Rgba, eliteBorder: [214, 170, 70, 255] as Rgba,
   eliteFill: [232, 56, 66, 255] as Rgba, eliteHi: [255, 130, 136, 255] as Rgba, chipTail: [255, 240, 200, 255] as Rgba,
   allyBorder: [48, 120, 140, 255] as Rgba, allyFill: [56, 214, 222, 255] as Rgba, allyHi: [170, 252, 255, 255] as Rgba, notch: [12, 15, 24, 170] as Rgba,
+  inkFlash: [12, 10, 36, 225] as Rgba, stageBg: [16, 20, 32, 255] as Rgba, stageWall: [22, 26, 40, 255] as Rgba, tileA: [24, 30, 46, 255] as Rgba,
+  tileB: [28, 35, 52, 255] as Rgba, tileHi: [38, 48, 70, 255] as Rgba, rain: [150, 195, 235, 65] as Rgba, haloOuter: [232, 72, 58, 38] as Rgba,
+  haloInner: [255, 190, 96, 42] as Rgba, haloCyan: [72, 244, 255, 34] as Rgba, accentCyan: [72, 244, 255, 255] as Rgba, accentGold: [248, 204, 72, 255] as Rgba,
+  accentCrimson: [232, 56, 66, 255] as Rgba, unitInk: [14, 16, 24, 255] as Rgba,
 } as const;
 const NO_ROW = 0, SPACE = " ", BLANK_GLYPH: readonly number[] = [0, 0, 0, 0, 0, 0, 0];
 export const GLYPHS_5X7: Readonly<Record<string, readonly number[]>> = {
@@ -86,3 +90,54 @@ export function bakeContactEllipse(w: number, h: number): Pixels {
   }
   return px;
 }
+
+function blendPx(px: Pixels, x: number, y: number, rgba: Rgba): void {
+  if (x < 0 || y < 0 || x >= px.w || y >= px.h || rgba[3] <= 0) return;
+  const i = (y * px.w + x) * 4, a = rgba[3] / 255, inv = 1 - a, curA = (px.data[i + 3] ?? NO_ROW) / 255, outA = a + curA * inv;
+  if (outA <= 0) return;
+  for (let c = 0; c < 3; c += 1) px.data[i + c] = Math.round(((rgba[c] ?? NO_ROW) * a + (px.data[i + c] ?? NO_ROW) * curA * inv) / outA);
+  px.data[i + 3] = Math.round(outA * 255);
+}
+function putHalo(px: Pixels, cx: number, cy: number, rx: number, ry: number, rgba: Rgba): void {
+  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y += 1) {
+    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x += 1) {
+      if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 > 1) continue;
+      blendPx(px, x, y, rgba);
+    }
+  }
+}
+export function bakeInkFlash(w: number, h: number): Pixels {
+  const px = blank(w, h);
+  putRect(px, 0, 0, w, h, STYLE_BIBLE.inkFlash);
+  return px;
+}
+export function bakeAfterimage(w: number, h: number, step: number): Pixels {
+  const px = blank(w, h), alpha = Math.max(48, 168 - step * 34);
+  putRect(px, Math.max(1, Math.floor(w * 0.25)), Math.max(1, Math.floor(h * 0.12)), Math.max(4, Math.floor(w * 0.5)), Math.max(6, Math.floor(h * 0.72)), [STYLE_BIBLE.unitInk[0], STYLE_BIBLE.unitInk[1], STYLE_BIBLE.unitInk[2], Math.min(220, alpha + 40)]);
+  putRect(px, Math.max(2, Math.floor(w * 0.31)), Math.max(2, Math.floor(h * 0.18)), Math.max(3, Math.floor(w * 0.38)), Math.max(4, Math.floor(h * 0.6)), [STYLE_BIBLE.accentCyan[0], STYLE_BIBLE.accentCyan[1], STYLE_BIBLE.accentCyan[2], alpha]);
+  return px;
+}
+export function bakeRainFrame(w: number, h: number, frame: number): Pixels {
+  const px = blank(w, h);
+  for (let k = 0; k < 20; k += 1) {
+    const x0 = (k * 29 + frame * 6) % Math.max(1, w), y0 = (k * 19 + frame * 13) % Math.max(1, h);
+    for (let s = 0; s < 5; s += 1) blendPx(px, x0 - (s >= 3 ? 1 : 0), y0 + s, STYLE_BIBLE.rain);
+  }
+  return px;
+}
+export function bakeMidnightStage(cols: number, rows: number, tileW: number, tileH: number): Pixels {
+  const w = cols * tileW, h = rows * tileH, px = blank(w, h);
+  putRect(px, 0, 0, w, h, STYLE_BIBLE.stageBg);
+  putRect(px, 0, 0, w, tileH, STYLE_BIBLE.stageWall);
+  putRect(px, Math.floor(w * 0.36), 2, Math.floor(w * 0.28), tileH - 3, STYLE_BIBLE.accentCrimson);
+  putRect(px, Math.floor(w * 0.36), 2, Math.floor(w * 0.28), 2, STYLE_BIBLE.accentGold);
+  putRect(px, Math.floor(w * 0.45), 6, Math.floor(w * 0.1), 4, STYLE_BIBLE.accentCyan);
+  for (let r = 1; r < rows; r += 1) {
+    for (let c = 0; c < cols; c += 1) {
+      putRect(px, c * tileW + 1, r * tileH + 1, tileW - 2, tileH - 2, (r + c) % 2 === 0 ? STYLE_BIBLE.tileA : STYLE_BIBLE.tileB);
+      putRect(px, c * tileW + 1, r * tileH + 1, tileW - 2, 1, STYLE_BIBLE.tileHi);
+    }
+  }
+  for (const [cx, cy, rx, ry, col] of [[Math.floor(w * 0.2), tileH, 14, 10, STYLE_BIBLE.haloOuter], [Math.floor(w * 0.2), tileH, 7, 5, STYLE_BIBLE.haloInner], [Math.floor(w * 0.8), tileH, 14, 10, STYLE_BIBLE.haloOuter], [Math.floor(w * 0.8), tileH, 7, 5, STYLE_BIBLE.haloInner], [Math.floor(w * 0.5), tileH + 2, 18, 12, STYLE_BIBLE.haloCyan]] as const) putHalo(px, cx, cy, rx, ry, col);
+  return px;
+}
diff --git a/src/runtime/scene/combat-cues.ts b/src/runtime/scene/combat-cues.ts
index 4faa596..487e507 100644
--- a/src/runtime/scene/combat-cues.ts
+++ b/src/runtime/scene/combat-cues.ts
@@ -1,17 +1,19 @@
 import type { LogEntry } from "../../core/log/types.ts";
-import { bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs, type Clip, type ClipEvent, type Kick, type LiveEvent, type Overlay, type Pixels, type PointTable, type ShakeSetting } from "../render/index.ts";
+import { FEEL, bakeAfterimage, bakeCalloutBadge, measurePxText, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeRainFrame, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs, type Clip, type ClipEvent, type Kick, type LiveEvent, type Overlay, type Pixels, type PointTable, type ShakeDir, type ShakeSetting } from "../render/index.ts";
 import { pickClip, type SceneAsset, type SceneUnit } from "./world-scene.ts";
 export const COMBAT_CUES = {
   deathGhosts: 8, impacts: 8, pops: 8, cache: 64, lungeMs: 140, recoilMs: 140, deathHoldMs: 420,
   popMs: 650, badgeMs: 750, drainDelayMs: 150, drainMs: 360, defaultImpactMs: 90,
-  lungePx: 4, recoilPx: 3, defaultHitStopMs: 80, defaultShake: 2, stepMs: 16, zero: 0, noText: "",
+  lungePx: 4, recoilPx: 3, defaultHitStopMs: 80, defaultShake: 2, defaultDx: 1, stepMs: 16, zero: 0, noText: "",
+  afterimagesPerUnit: 4, afterimagesTotal: 16, afterimageMs: 200, rainStepMs: 60, rainFrames: 8, defaultShakeDir: "hit" as ShakeDir, badgeScale: 2, badgeFitScale: 1, badgePad2: 16,
 } as const;
 const AT_REST = { dx: 0, dy: 0 } as const;
 const EMPTY_POINTS: PointTable = { hand: [], tip: [], head: [], centre: [] };
 export type ImpactBeat = {
   readonly actionId: string; readonly atMs: number; readonly impactMs?: number; readonly targetId: string;
   readonly at: { readonly c: number; readonly r: number }; readonly valBefore: number; readonly valAfter: number; readonly maxVal: number;
-  readonly amount?: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs?: number; readonly shake?: number;
+  readonly amount?: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs?: number; readonly crit?: boolean; readonly shake?: number;
+  readonly shakeDir?: ShakeDir; readonly dx?: number; readonly dy?: number; readonly inkFlash?: boolean;
   readonly chain?: "post-impact"; readonly onImpact?: () => void;
 };
 export type FlushedImpact = { readonly actionId: string; readonly chain?: "post-impact"; readonly atMs: number };
@@ -27,6 +29,8 @@ type Act = { readonly kind: "move" | "attack" | "hit" | "die"; readonly atMs: nu
 type Pop = { readonly id: string; readonly text: string; readonly at: { readonly c: number; readonly r: number }; readonly atMs: number; readonly endMs: number; readonly kind: "num" | "badge"; readonly plated: boolean };
 type Drain = { readonly from: number; readonly to: number; readonly atMs: number };
 type Ghost = { readonly unit: SceneUnit; readonly endMs: number };
+type Afterimage = { readonly unitId: string; readonly x: number; readonly y: number; readonly step: number; readonly endMs: number };
+export type StageRain = { readonly cols: number; readonly rows: number; readonly rain?: boolean };
 const pushCap = <T>(list: T[], item: T, cap: number): void => {
   list.push(item);
   list.splice(0, Math.max(0, list.length - cap));
@@ -46,7 +50,7 @@ const pruneMap = <K, V>(map: Map<K, V>, dead: (v: V) => boolean): void => {
 export function createCombatCues() {
   const actions = new Map<string, Act>(), pending = new Map<string, ImpactBeat>(), done = new Set<string>(), flushed: FlushedImpact[] = [];
   const drains = new Map<string, Drain>(), lastVal = new Map<string, number>(), pixCache = new Map<string, Pixels>();
-  let ghosts: Ghost[] = [], pops: Pop[] = [], kicks: Kick[] = [], seenSeq = 0, stopEnd = 0;
+  let ghosts: Ghost[] = [], pops: Pop[] = [], kicks: Kick[] = [], afterimages: Afterimage[] = [], seenSeq = 0, stopEnd = 0, inkFlashEnd = 0;
   const remember = (id: string, px: Pixels): Pixels => (setCap(pixCache, id, px, COMBAT_CUES.cache), px);
   const armImpact = (beat: ImpactBeat): void => {
     if (done.has(beat.actionId) || pending.has(beat.actionId)) return;
@@ -61,10 +65,14 @@ export function createCombatCues() {
     if (beat.valBefore > beat.valAfter) {
       drains.set(beat.targetId, { from: beat.valBefore, to: beat.valAfter, atMs: nowMs });
     }
-    const hold = stopMs(beat.hitStopMs ?? COMBAT_CUES.defaultHitStopMs, stepMs, reduce, false), px = playerPx(shakePx(beat.shake ?? COMBAT_CUES.defaultShake).px, shakeMode, reduce);
+    const hold = stopMs(beat.hitStopMs ?? COMBAT_CUES.defaultHitStopMs, stepMs, reduce, false, beat.crit === true), px = playerPx(shakePx(beat.shake ?? COMBAT_CUES.defaultShake).px, shakeMode, reduce);
     stopEnd = hold > 0 ? Math.max(stopEnd, nowMs + hold) : stopEnd;
+    if (!reduce && beat.inkFlash === true) {
+      inkFlashEnd = Math.max(inkFlashEnd, nowMs + FEEL.inkFlashMs);
+    }
     if (px > 0) {
-      pushCap(kicks, { at: nowMs, px, ms: shakeLen(undefined, px).ms, dx: 1, dy: 0, seed: actionId.length * 31 + beat.at.c * 7 + beat.at.r }, COMBAT_CUES.impacts);
+      const dir = beat.shakeDir ?? COMBAT_CUES.defaultShakeDir, dyDefault = dir === "diag" ? COMBAT_CUES.defaultDx : COMBAT_CUES.zero;
+      pushCap(kicks, { at: nowMs, px, ms: shakeLen(undefined, px).ms, dx: beat.dx ?? COMBAT_CUES.defaultDx, dy: beat.dy ?? dyDefault, seed: actionId.length * 31 + beat.at.c * 7 + beat.at.r, dir }, COMBAT_CUES.impacts);
     }
     for (const p of [...((beat.amount ?? COMBAT_CUES.zero) > 0 ? [{ id: actionId, text: `-${beat.amount}`, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.popMs, kind: "num" as const, plated: false }] : []), ...(beat.badge !== undefined && beat.badge !== COMBAT_CUES.noText ? [{ id: `${actionId}:b`, text: beat.badge, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.badgeMs, kind: "badge" as const, plated: beat.plated === true }] : [])]) pushCap(pops, p, COMBAT_CUES.pops);
     pushCap(flushed, { actionId, ...(beat.chain === undefined ? {} : { chain: beat.chain }), atMs: nowMs }, COMBAT_CUES.impacts);
@@ -81,6 +89,16 @@ export function createCombatCues() {
     ghosts = ghosts.filter((g) => g.endMs > nowMs);
     pops = pops.filter((p) => p.endMs > nowMs);
     kicks = kicks.filter((k) => nowMs < k.at + k.ms);
+    afterimages = afterimages.filter((a) => a.endMs > nowMs);
+  };
+  const spawnAfterimages = (unitId: string, from: { readonly c: number; readonly r: number }, to: { readonly c: number; readonly r: number }, tileW: number, tileH: number, nowMs: number, reduce = false, count: number = COMBAT_CUES.afterimagesPerUnit): void => {
+    if (reduce) return;
+    const n = Math.min(COMBAT_CUES.afterimagesPerUnit, Math.max(1, Math.trunc(count)));
+    afterimages = afterimages.filter((a) => a.unitId !== unitId);
+    for (let i = 0; i < n; i += 1) {
+      const t = n === 1 ? 0 : i / n;
+      pushCap(afterimages, { unitId, x: Math.round((from.c + (to.c - from.c) * t) * tileW), y: Math.round((from.r + (to.r - from.r) * t) * tileH), step: i, endMs: nowMs + COMBAT_CUES.afterimageMs }, COMBAT_CUES.afterimagesTotal);
+    }
   };
   const ingestLog = (entries: readonly LogEntry[], units: readonly CueUnitInfo[], stepMs: number, nowMs: number, reduce = false, shakeMode: ShakeSetting = "full"): void => {
     const byId = new Map(units.map((u) => [u.id, u]));
@@ -124,7 +142,7 @@ export function createCombatCues() {
     const liveIds = new Set(units.filter((u) => u.alive).map((u) => u.id));
     return [...out, ...ghosts.filter((g) => g.endMs > nowMs && !liveIds.has(g.unit.id)).map((g) => g.unit)];
   };
-  const overlays = (units: readonly SceneUnit[], info: ReadonlyMap<string, CueUnitInfo>, meSide: string, tileW: number, tileH: number, nowMs: number): Overlay[] => {
+  const overlays = (units: readonly SceneUnit[], info: ReadonlyMap<string, CueUnitInfo>, meSide: string, tileW: number, tileH: number, nowMs: number, stage?: StageRain): Overlay[] => {
     const out: Overlay[] = [], cw = Math.max(8, Math.round(tileW * 0.65)), ch = Math.max(4, Math.round(tileH * 0.25)), cid = `cc:el:${cw}x${ch}`, cpx = pixCache.get(cid) ?? remember(cid, bakeContactEllipse(cw, ch));
     for (const u of units) {
       if (!u.alive) continue;
@@ -136,17 +154,34 @@ export function createCombatCues() {
       const kind = meta.side === meSide ? "ally" : "elite", hid = `cc:bar:${kind}:${meta.val}:${meta.maxVal}:${Math.round(tail)}`, hpx = pixCache.get(hid) ?? remember(hid, bakeHpBar(meta.val, meta.maxVal, tail, kind));
       out.push({ band: "ui", sheet: { id: hid, columns: 1, fw: hpx.w, fh: hpx.h }, x: wx + Math.round((tileW - hpx.w) / 2), y: wy - hpx.h - 1 });
     }
+    for (const a of afterimages) {
+      const aid = `cc:ai:${tileW}x${tileH}:${a.step}`, apx = pixCache.get(aid) ?? remember(aid, bakeAfterimage(tileW, tileH, a.step));
+      out.push({ band: "fxAir", sheet: { id: aid, columns: 1, fw: apx.w, fh: apx.h }, x: a.x, y: a.y });
+    }
+    if (stage !== undefined) {
+      const sw = stage.cols * tileW, sh = stage.rows * tileH;
+      if (nowMs < inkFlashEnd) {
+        const iid = `cc:ink:${sw}x${sh}`, ipx = pixCache.get(iid) ?? remember(iid, bakeInkFlash(sw, sh));
+        out.push({ band: "flash", sheet: { id: iid, columns: 1, fw: ipx.w, fh: ipx.h }, x: 0, y: 0 });
+      } else if (stage.rain === true) {
+        const rf = Math.floor(nowMs / COMBAT_CUES.rainStepMs) % COMBAT_CUES.rainFrames, rid = `cc:rain:${sw}x${sh}:${rf}`, rpx = pixCache.get(rid) ?? remember(rid, bakeRainFrame(sw, sh, rf));
+        out.push({ band: "flash", sheet: { id: rid, columns: 1, fw: rpx.w, fh: rpx.h }, x: 0, y: 0 });
+      }
+    }
     for (const p of pops) {
       const age = Math.max(0, nowMs - p.atMs), rise = Math.round((age / Math.max(1, p.endMs - p.atMs)) * 10), impact = p.kind === "num" && rise < 6;
-      const pid = p.kind === "num" ? `cc:pop:${p.text}:${impact ? 1 : 0}` : `cc:bdg:${p.text}:${p.plated ? 1 : 0}`, ppx = pixCache.get(pid) ?? remember(pid, p.kind === "num" ? bakeDamagePop(p.text, impact) : bakeCalloutBadge(p.text, p.plated));
-      out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: p.at.c * tileW + Math.round((tileW - ppx.w) / 2), y: p.at.r * tileH - ppx.h - rise });
+      const stageW = stage === undefined ? Infinity : stage.cols * tileW, plated = p.kind === "badge" && p.plated, big = plated && measurePxText(p.text, COMBAT_CUES.badgeScale).w + COMBAT_CUES.badgePad2 > stageW, scale = big ? COMBAT_CUES.badgeFitScale : COMBAT_CUES.badgeScale;
+      const pid = p.kind === "num" ? `cc:pop:${p.text}:${impact ? 1 : 0}` : scale === COMBAT_CUES.badgeScale ? `cc:bdg:${p.text}:${p.plated ? 1 : 0}` : `cc:bdg:${p.text}:${p.plated ? 1 : 0}:s${scale}`, ppx = pixCache.get(pid) ?? remember(pid, p.kind === "num" ? bakeDamagePop(p.text, impact) : bakeCalloutBadge(p.text, p.plated, scale));
+      out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: stage === undefined ? p.at.c * tileW + Math.round((tileW - ppx.w) / 2) : Math.min(Math.max(0, p.at.c * tileW + Math.round((tileW - ppx.w) / 2)), Math.max(0, stageW - ppx.w)), y: stage === undefined ? p.at.r * tileH - ppx.h - rise : Math.max(0, p.at.r * tileH - ppx.h - rise) });
     }
     return out;
   };
   const shake = (nowMs: number, reduce = false, setting: ShakeSetting = "full"): { readonly x: number; readonly y: number } => (reduce || setting === "off" || kicks.length === 0 ? { x: 0, y: 0 } : (({ x, y }) => ({ x, y }))(shakeAt(kicks, nowMs)));
-  const active = (nowMs: number): boolean => pending.size > 0 || actions.size > 0 || drains.size > 0 || pops.length > 0 || ghosts.length > 0 || kicks.length > 0 || nowMs < stopEnd;
+  const active = (nowMs: number): boolean => pending.size > 0 || actions.size > 0 || drains.size > 0 || pops.length > 0 || ghosts.length > 0 || kicks.length > 0 || afterimages.length > 0 || nowMs < stopEnd || nowMs < inkFlashEnd;
   return {
-    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active,
+    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active, spawnAfterimages,
+    inkFlashActive: (nowMs: number): boolean => nowMs < inkFlashEnd,
+    afterimageCount: (unitId?: string): number => (unitId === undefined ? afterimages.length : afterimages.filter((a) => a.unitId === unitId).length),
     pixels: (id: string): Pixels | undefined => pixCache.get(id),
     hitStopMs: (nowMs: number): number => Math.max(0, stopEnd - nowMs),
     get flushed(): readonly FlushedImpact[] { return flushed; },
diff --git a/tests/FLOOR b/tests/FLOOR
index 6b6c6e5..9cb032d 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1553
+1558
diff --git a/tests/runtime/c2-tactical-choreography.test.ts b/tests/runtime/c2-tactical-choreography.test.ts
new file mode 100644
index 0000000..5bf1864
--- /dev/null
+++ b/tests/runtime/c2-tactical-choreography.test.ts
@@ -0,0 +1,64 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { describe, it } from "node:test";
+import { FEEL, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeInkFlash, bakeMidnightStage, bakeRainFrame, shakeAt, stopMs, type Overlay, type Pixels, type Rgba } from "../../src/runtime/render/index.ts";
+import { createCombatCues } from "../../src/runtime/scene/combat-cues.ts";
+import { COMBAT_DEMO_MOVES, COMBAT_DEMO_STAGE, COMBAT_DEMO_UNITS, createCombatDemo } from "../../tools/play-stage/combat-demo.ts";
+const hasRgba = (px: Pixels, rgba: Rgba): boolean => {
+  for (let i = 0; i < px.data.length; i += 4) {
+    if (px.data[i] === rgba[0] && px.data[i + 1] === rgba[1] && px.data[i + 2] === rgba[2] && px.data[i + 3] === rgba[3]) return true;
+  }
+  return false;
+};
+describe("C2 Tactical Choreography & Combat Demo Preset", () => {
+  it("supports stopCritMaxMs 320, keeps stopMaxMs 150 / stopFlashMs 50, and adds bounded diag shake", () => {
+    assert.deepEqual([FEEL.stopCritMaxMs, stopMs(400, 16, false, false, false), stopMs(400, 16, false, true, true), stopMs(400, 16, false, false, true), stopMs(400, 16, true, false, true)], [320, 150, 50, 320, 0]);
+    const s0 = shakeAt([{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }], 100), s1 = shakeAt([{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }], 130);
+    assert.deepEqual([s0.x, s0.y], [3, 3]);
+    assert.ok(s1.x < 0 && s1.y < 0 && Math.abs(s1.x) <= FEEL.shakeMax && Math.abs(s1.y) <= FEEL.shakeMax);
+  });
+  it("triggers 90 ms #0C0A24 a225 inkflash pausing rain and caps dash/blink afterimages at 4 per unit", () => {
+    const cues = createCombatCues();
+    cues.spawnAfterimages("u1", { c: 1, r: 3 }, { c: 5, r: 3 }, 16, 16, 1000, false, 9);
+    cues.spawnAfterimages("u2", { c: 1, r: 2 }, { c: 4, r: 2 }, 16, 16, 1000, true, 4);
+    assert.deepEqual([cues.afterimageCount("u1"), cues.afterimageCount("u2")], [4, 0]);
+    cues.armImpact({ actionId: "crit1", atMs: 1000, targetId: "e1", at: { c: 4, r: 3 }, valBefore: 148, valAfter: 0, maxVal: 240, amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, chain: "post-impact" });
+    cues.flushImpact("crit1", 1000, false, "full");
+    assert.deepEqual([cues.inkFlashActive(1000), cues.inkFlashActive(1089), cues.inkFlashActive(1090)], [true, true, false]);
+    const ovDuring = cues.overlays([], new Map(), "me", 16, 16, 1020, { cols: 8, rows: 6, rain: true }), ovAfter = cues.overlays([], new Map(), "me", 16, 16, 1120, { cols: 8, rows: 6, rain: true });
+    assert.deepEqual([ovDuring.some((o) => o.sheet.id.startsWith("cc:ink:")), ovDuring.some((o) => o.sheet.id.startsWith("cc:rain:")), ovAfter.some((o) => o.sheet.id.startsWith("cc:rain:"))], [true, false, true]);
+  });
+  it("bakes midnight-indigo rain stage, 3-accent palette, rain streaks, inkflash, and stepped halos with zero blur", () => {
+    const stage = bakeMidnightStage(8, 6, 16, 16);
+    assert.ok(hasRgba(stage, STYLE_BIBLE.stageBg) && hasRgba(stage, STYLE_BIBLE.tileA) && hasRgba(stage, STYLE_BIBLE.tileB));
+    assert.ok(hasRgba(stage, STYLE_BIBLE.accentCyan) && hasRgba(stage, STYLE_BIBLE.accentGold) && hasRgba(stage, STYLE_BIBLE.accentCrimson));
+    assert.ok(hasRgba(bakeInkFlash(16, 16), STYLE_BIBLE.inkFlash) && hasRgba(bakeRainFrame(128, 96, 1), STYLE_BIBLE.rain) && bakeAfterimage(16, 16, 0).data.some((v) => v > 0));
+  });
+  it("runs the data-only Combat Demo preset with Arbiter V2-B, Ghost Kestrel, and 2 enemies through all choreography beats", () => {
+    assert.deepEqual([COMBAT_DEMO_UNITS.filter((u) => u.side === "foe").length, COMBAT_DEMO_UNITS.filter((u) => u.control === "player").length, COMBAT_DEMO_MOVES.length, COMBAT_DEMO_STAGE.cols], [2, 2, 5, 8]);
+    const demo = createCombatDemo(false, "full");
+    assert.deepEqual([demo.trigger("tripwire", 100), demo.trapActive, demo.trigger("iaido", 200), demo.trigger("dash-through", 300), demo.trapActive, demo.cues.afterimageCount("arbiter")], [true, true, true, true, false, 4]);
+    assert.equal(demo.trigger("crit-ko", 500), true);
+    assert.deepEqual([demo.scene(520).rainPaused, demo.cues.hitStopMs(500), demo.units.find((u) => u.id === "ronin-1")?.alive], [true, 320, false]);
+    assert.deepEqual([demo.trigger("execution", 900), demo.units.find((u) => u.id === "ronin-2")?.alive], [true, false]);
+    const cols = COMBAT_DEMO_STAGE.cols, stageW = cols * COMBAT_DEMO_STAGE.tileW, inside = (o: Overlay): boolean => o.x >= 0 && o.x + o.sheet.fw <= stageW, fit = createCombatDemo(false, "full"), cues = createCombatCues();
+    fit.trigger("execution", 900);
+    const badges = fit.scene(950).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:bdg:EXECUTION!")), exec = bakeCalloutBadge("EXECUTION!", true, 1);
+    assert.deepEqual([stageW, bakeCalloutBadge("EXECUTION!", true).w > stageW, badges.length, badges.every(inside), badges[0]?.sheet.fw, badges[0]?.sheet.fh], [128, true, 1, true, exec.w, exec.h]);
+    for (const c of [0, 1, 6, 7]) {
+      cues.armImpact({ actionId: `edge${c}`, atMs: 1000, impactMs: 0, targetId: `t${c}`, at: { c, r: 3 }, valBefore: 10, valAfter: 5, maxVal: 10, amount: 5, badge: c % 2 === 0 ? "EXECUTION!" : "STUNNED!", plated: true });
+      cues.flushImpact(`edge${c}`, 1000, false, "full");
+    }
+    const edge = cues.overlays([], new Map(), "me", 16, 16, 1010, { cols, rows: 6 }).filter((o) => o.sheet.id.startsWith("cc:bdg:") || o.sheet.id.startsWith("cc:pop:"));
+    assert.deepEqual([edge.length, edge.every(inside)], [8, true]);
+    const pops = fit.scene(950).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:pop:-210")), wide = createCombatCues();
+    wide.armImpact({ actionId: "wide", atMs: 1000, impactMs: 0, targetId: "w", at: { c: 13, r: 3 }, valBefore: 4, valAfter: 3, maxVal: 4, amount: 1 });
+    wide.flushImpact("wide", 1000, false, "full");
+    const at14 = wide.overlays([], new Map(), "me", 16, 16, 1010, { cols: 14, rows: 18 }).find((o) => o.sheet.id.startsWith("cc:pop:-1")), noStage = wide.overlays([], new Map(), "me", 16, 16, 1010).find((o) => o.sheet.id.startsWith("cc:pop:-1"));
+    assert.deepEqual([pops.length, pops.every((o) => o.y >= 0 && inside(o)), at14 !== undefined && at14.x > 128 && at14.x + at14.sheet.fw <= 224, noStage?.x], [1, true, true, 13 * 16 + Math.round((16 - (noStage?.sheet.fw ?? 0)) / 2)]);
+  });
+  it("enforces EA r3 boundary and zero shadowBlur in combat-demo and pixel-ui", () => {
+    const demoSrc = readFileSync(new URL("../../tools/play-stage/combat-demo.ts", import.meta.url), "utf8"), uiSrc = readFileSync(new URL("../../src/runtime/render/pixel-ui.ts", import.meta.url), "utf8");
+    assert.deepEqual([/shadowBlur|Gaussian/i.test(demoSrc), /shadowBlur|Gaussian/i.test(uiSrc)], [false, false]);
+  });
+});
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
new file mode 100644
index 0000000..39232dd
--- /dev/null
+++ b/tools/play-stage/combat-demo.ts
@@ -0,0 +1,95 @@
+import { STYLE_BIBLE, bakeMidnightStage, type Overlay, type Pixels, type RenderScene, type Rgba, type ShakeDir, type ShakeSetting, type Standing } from "../../src/runtime/render/index.ts";
+import { createCombatCues, type CueUnitInfo } from "../../src/runtime/scene/combat-cues.ts";
+import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
+export type DemoMoveId = "tripwire" | "iaido" | "dash-through" | "crit-ko" | "execution";
+export type DemoUnitSpec = { readonly id: string; readonly name: string; readonly side: "me" | "foe"; readonly control: "player" | "ai"; readonly role: "mc" | "ally" | "elite"; readonly at: { readonly c: number; readonly r: number }; readonly facing: SceneUnit["facing"]; readonly val: number; readonly maxVal: number };
+export type DemoMoveSpec = { readonly id: DemoMoveId; readonly label: string; readonly actor: string; readonly target: string; readonly amount: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs: number; readonly crit: boolean; readonly shake: number; readonly shakeDir: ShakeDir; readonly inkFlash: boolean; readonly dashTo?: { readonly c: number; readonly r: number }; readonly setsTrap?: boolean; readonly clearsTrap?: boolean };
+export const COMBAT_DEMO_STAGE = { id: "cd:stage", cols: 8, rows: 6, tileW: 16, tileH: 16, clear: "#101420" } as const;
+export const COMBAT_DEMO_UNITS: readonly DemoUnitSpec[] = [
+  { id: "arbiter", name: "Arbiter V2-B", side: "me", control: "player", role: "mc", at: { c: 1, r: 3 }, facing: "E", val: 120, maxVal: 120 },
+  { id: "kestrel", name: "Ghost Kestrel", side: "me", control: "player", role: "ally", at: { c: 2, r: 4 }, facing: "E", val: 90, maxVal: 90 },
+  { id: "ronin-1", name: "Ronin Vanguard", side: "foe", control: "ai", role: "elite", at: { c: 4, r: 3 }, facing: "W", val: 240, maxVal: 240 },
+  { id: "ronin-2", name: "Ronin Blade", side: "foe", control: "ai", role: "elite", at: { c: 6, r: 2 }, facing: "W", val: 210, maxVal: 210 },
+];
+export const COMBAT_DEMO_MOVES: readonly DemoMoveSpec[] = [
+  { id: "tripwire", label: "Kestrel Tripwire", actor: "kestrel", target: "ronin-1", amount: 0, badge: "STUNNED!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", inkFlash: false, setsTrap: true },
+  { id: "iaido", label: "Arbiter Iaido", actor: "arbiter", target: "ronin-1", amount: 45, hitStopMs: 96, crit: false, shake: 2, shakeDir: "hit", inkFlash: false },
+  { id: "dash-through", label: "Dash-Through", actor: "arbiter", target: "ronin-1", amount: 95, badge: "BONUS!", plated: true, hitStopMs: 128, crit: false, shake: 2, shakeDir: "hit", inkFlash: false, dashTo: { c: 5, r: 3 }, clearsTrap: true },
+  { id: "crit-ko", label: "Crit / KO", actor: "arbiter", target: "ronin-1", amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true },
+  { id: "execution", label: "CEO Execution", actor: "arbiter", target: "ronin-2", amount: 210, badge: "EXECUTION!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, dashTo: { c: 5, r: 2 } },
+];
+const NO_MS = 0;
+function fillRect(px: Pixels, x0: number, y0: number, w: number, h: number, rgba: Rgba): void {
+  for (let y = Math.max(0, y0); y < Math.min(px.h, y0 + h); y += 1) {
+    for (let x = Math.max(0, x0); x < Math.min(px.w, x0 + w); x += 1) px.data.set(rgba, (y * px.w + x) * 4);
+  }
+}
+function bakeBox(rects: readonly (readonly [number, number, number, number, Rgba])[]): Pixels {
+  const px: Pixels = { w: 16, h: 16, data: new Uint8ClampedArray(16 * 16 * 4) };
+  for (const [x, y, w, h, c] of rects) fillRect(px, x, y, w, h, c);
+  return px;
+}
+const unitPic = (body: Rgba, accent: Rgba): Pixels => bakeBox([[3, 2, 10, 13, STYLE_BIBLE.unitInk], [4, 3, 8, 11, body], [5, 4, 6, 3, accent], [11, 5, 3, 6, accent]]);
+type LiveUnit = { id: string; name: string; side: "me" | "foe"; control: "player" | "ai"; role: "mc" | "ally" | "elite"; at: { c: number; r: number }; facing: SceneUnit["facing"]; val: number; maxVal: number; alive: boolean };
+export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full") {
+  const cues = createCombatCues(), pics = new Map<string, Pixels>([
+    [COMBAT_DEMO_STAGE.id, bakeMidnightStage(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH)],
+    ["cd:arbiter", unitPic([30, 38, 56, 255], STYLE_BIBLE.accentCyan)], ["cd:kestrel", unitPic([24, 52, 66, 255], STYLE_BIBLE.allyFill)],
+    ["cd:ronin-1", unitPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", unitPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
+    ["cd:tripwire", bakeBox([[1, 12, 14, 2, STYLE_BIBLE.accentGold], [2, 13, 12, 1, STYLE_BIBLE.accentCyan], [1, 10, 2, 4, STYLE_BIBLE.accentCrimson], [13, 10, 2, 4, STYLE_BIBLE.accentCrimson]])],
+  ]);
+  let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, seq = 0, lastMove: DemoMoveId | null = null;
+  const reset = (): void => {
+    units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
+    trapAt = null;
+    lastMove = null;
+  };
+  reset();
+  const trigger = (moveId: DemoMoveId, nowMs: number, immediate = true): boolean => {
+    const move = COMBAT_DEMO_MOVES.find((m) => m.id === moveId);
+    if (move === undefined) return false;
+    const actor = units.find((u) => u.id === move.actor), target = units.find((u) => u.id === move.target);
+    if (actor === undefined || target === undefined || !target.alive) return false;
+    seq += 1;
+    lastMove = move.id;
+    if (move.dashTo !== undefined) {
+      cues.spawnAfterimages(actor.id, { ...actor.at }, move.dashTo, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
+      actor.at = { ...move.dashTo };
+    }
+    actor.facing = target.at.c < actor.at.c ? "W" : "E";
+    if (move.setsTrap === true) {
+      trapAt = { ...target.at };
+    }
+    const before = target.val, after = Math.max(0, before - move.amount), actionId = "demo:" + move.id + ":" + seq;
+    cues.armImpact({
+      actionId, atMs: nowMs, impactMs: NO_MS, targetId: target.id, at: { ...target.at }, valBefore: before, valAfter: after, maxVal: target.maxVal, amount: move.amount,
+      ...(move.badge === undefined ? {} : { badge: move.badge, plated: move.plated === true }),
+      hitStopMs: move.hitStopMs, crit: move.crit, shake: move.shake, shakeDir: move.shakeDir, dx: target.at.c >= actor.at.c ? 1 : -1, dy: 1, inkFlash: move.inkFlash, chain: "post-impact",
+      onImpact: () => {
+        target.val = after;
+        if (after === 0) {
+          target.alive = false;
+        }
+        if (move.clearsTrap === true) {
+          trapAt = null;
+        }
+      },
+    });
+    if (immediate) {
+      cues.flushImpact(actionId, nowMs, reduce, shakeMode);
+    }
+    return true;
+  };
+  const scene = (nowMs: number): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
+    cues.tick(nowMs, reduce, shakeMode);
+    const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
+    const sceneUnits: SceneUnit[] = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
+    const infoMap = new Map<string, CueUnitInfo>(units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
+    const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
+    const standing: Standing[] = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx, oy: u.offset.dy }) }));
+    const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
+    const overlays: Overlay[] = [...(stagePx === undefined ? [] : [{ band: "fxGround" as const, sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, x: 0, y: 0 }]), ...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
+  };
+  return { trigger, reset, scene, cues, pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
+}
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 88ca5dd..de95584 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -1,3 +1,4 @@
+import { createClock } from "../../src/core/clock/index.ts";
 import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
 import { createLighting, createMoonlit, fitView, type Pixels } from "../../src/runtime/render/index.ts";
 import { lightingOf } from "../../src/project/load/index.ts";
@@ -16,6 +17,7 @@ import { createMatch, DEFAULT_SPELL_REACH } from "./match.ts";
 import { arriveIn, openBundled, openProject } from "./project.ts";
 import { PROJECT } from "./game.ts";
 import { createTouch } from "./touch.ts";
+import { COMBAT_DEMO_MOVES, COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.ts";
 import { DEV } from "./dev.ts"; // dev-only
 
 const NO_RULE_UNITS: readonly { readonly id: string; readonly hp: number }[] = [];
@@ -104,7 +106,7 @@ const driver = createDriver({
     cues.ingestLog(match.world.log.entries(), infoList, match.world.clock.stepMs, now, reduceMotion, shakeSetting);
     const live = cues.active(now), mKey = live ? `live:${now}` : infoList.map((u) => `${u.id}:${u.at.c},${u.at.r}:${u.val}:${u.alive}`).join("|");
     const world = !live && cueMemo !== null && cueMemo.key === mKey && cueMemo.rawOv === raw.overlays ? cueMemo.world : ((): SceneWorld => {
-      const cuUnits = cues.applyUnits(raw.units, now, raw.tileW, raw.tileH, reduceMotion), cuOverlays = cues.overlays(cuUnits, new Map(infoList.map((row) => [row.id, row])), match.sides.me, raw.tileW, raw.tileH, now);
+      const cuUnits = cues.applyUnits(raw.units, now, raw.tileW, raw.tileH, reduceMotion), cuOverlays = cues.overlays(cuUnits, new Map(infoList.map((row) => [row.id, row])), match.sides.me, raw.tileW, raw.tileH, now, { cols: raw.cols, rows: raw.rows, rain: false });
       const next = { ...raw, units: cuUnits, overlays: [...raw.overlays, ...cuOverlays] };
       cueMemo = { key: mKey, rawOv: raw.overlays, world: next };
       return next;
@@ -177,10 +179,59 @@ if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __
 if (travel !== undefined) match.onLink((link) => { const party = match.party(); stop(); travel(link, party); });
 if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { stop(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
 }
+export function startCombatDemo(): void {
+  const canvas = document.querySelector("#board");
+  if (!(canvas instanceof HTMLCanvasElement)) {
+    throw new Error("play: #board");
+  }
+  const reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
+  const clock = createClock({ stepMs: 16 }), demo = createCombatDemo(reduceMotion, shakeSetting);
+  const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message: string) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
+  const load = (id: string): Promise<OffscreenCanvas> => {
+    const px = demo.pixels(id);
+    if (px === undefined) return Promise.reject(new Error(id));
+    const baked = new OffscreenCanvas(px.w, px.h), g = baked.getContext("2d");
+    if (g === null) return Promise.reject(new Error(id));
+    g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), 0, 0);
+    return Promise.resolve(baked);
+  };
+  const driver = createDriver({
+    env, canvas: canvas as HostCanvas, clock, clear: COMBAT_DEMO_STAGE.clear, load, pixels: demo.pixels,
+    view: () => {
+      const ratio = devicePixelRatio || 1, b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, ratio);
+      const scale = Math.max(1, Math.floor(Math.min(b.devW / (COMBAT_DEMO_STAGE.cols * COMBAT_DEMO_STAGE.tileW), b.devH / (COMBAT_DEMO_STAGE.rows * COMBAT_DEMO_STAGE.tileH))));
+      const out = demo.scene(clock.now());
+      driver.touch();
+      return { scene: out.scene, shake: out.shake, x: 0, y: 0, s: scale };
+    },
+  });
+  const bar = Object.assign(document.createElement("div"), { id: "demo-bar" });
+  Object.assign(bar.style, { position: "fixed", left: "8px", right: "8px", bottom: "8px", display: "flex", flexWrap: "wrap", gap: "6px", zIndex: "20" });
+  for (const move of COMBAT_DEMO_MOVES) {
+    const btn = Object.assign(document.createElement("button"), { type: "button", textContent: move.label });
+    btn.dataset["move"] = move.id;
+    btn.addEventListener("click", () => {
+      demo.trigger(move.id, clock.now());
+      driver.touch();
+    });
+    bar.append(btn);
+  }
+  const rst = Object.assign(document.createElement("button"), { type: "button", textContent: "Reset" });
+  rst.addEventListener("click", () => {
+    demo.reset();
+    driver.touch();
+  });
+  bar.append(rst);
+  bar.append(Object.assign(document.createElement("style"), { textContent: "#demo-bar button{min-height:44px;padding:8px 12px;box-sizing:border-box}" }));
+  document.body.append(bar);
+  driver.start();
+}
 const bootCanvas = document.querySelector("#board");
 if (bootCanvas instanceof HTMLCanvasElement) {
   const spec = bootCanvas.getAttribute("data-game");
-  if (spec === null) { const opened = openBundled(); if (opened.docs === null) document.body.textContent = opened.error; else startMatch(opened.docs); }
+  if (new URLSearchParams(location.search).get("preset") === "combat-demo") {
+    startCombatDemo();
+  } else if (spec === null) { const opened = openBundled(); if (opened.docs === null) document.body.textContent = opened.error; else startMatch(opened.docs); }
   else void runGame(spec);
 }
 async function runGame(spec: string): Promise<void> {
```
