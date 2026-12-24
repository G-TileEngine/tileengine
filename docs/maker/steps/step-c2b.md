# Step C2b r1 — Combat Demo visibility, readable cues, shake, lunge and hit-stop freeze

**Done means:** on `?preset=combat-demo`, all 4 character sprites (`cd:arbiter`, `cd:kestrel`, `cd:ronin-1`, `cd:ronin-2`) and dash afterimages are visible above the midnight stage; damage numbers and callout badges are world-tile sized and sit in separate lanes from HP bars; screen shake moves the view on maps that fit the screen; lunge, recoil and the death-hold ghost play in the Combat Demo; and every hit-stop, crit or not, visibly freezes rain and motion. A pixel slash arc plays on damaging beats. Hit sparks are not in this step.

Priority if size is tight: 1 hidden sprites, 2 font scale and lanes, 3 `shakeCam` clamp, 4 lunge/recoil/death-hold and visible hit-stop freeze, 5 slash arc. The trial is 343 counted lines, under the 350 target (hard cap 400).

## What was wrong, and the fix

1. **Hidden sprites.** `tools/play-stage/combat-demo.ts` put the opaque midnight stage `cd:stage` in `fxGround` overlays. The non-sun Canvas2D path draws with `chunkedList` in `src/runtime/render/chunk-plan.ts`, which painted every overlay after `standing`, so the stage covered the units. Fix: draw `cd:stage` as a `backdrop` sheet (`depth: 1`, `repeat: "none"`), and make `chunkedList` paint `fxGround` overlays and `fxGround` dots with `standing`, before `above`, matching `buildDrawList`. Later overlays still paint after `above`. Contact ellipses stay on `fxGround`, so they sit above the stage and under the units. The stress rig hash `C` in `tests/runtime/scene/perf-34a.test.ts` changes from `b0e6cf1450dc8271666047eda703faba93cf54884c30a8b0f26a08ed81333dab` to `79fe488d507d076abc9d85e69339e6577b29973a4cce3e7a195260071f056357` because that rig hashes the chunked command order. Hash `L` is unchanged.
2. **Font scale and lanes.** `bakeDamagePop` used scale 4 on impact and 3 while rising. `bakeCalloutBadge` defaulted to scale 2 with plated padding 8 / 6, in world art pixels on 16 px tiles. Fix: damage pops always use scale 1 (5×7 font, 1 px 8-way outline, white impact then gold rise, dark red shadow), about 1 to 1.5 tiles wide. Badges default to scale 1 with plated padding `padX 3`, `padY 2`, keeping the `#0A1622` plate and the gold/cyan double border, about 2 to 4 tiles wide. Trial sizes: pops 14×10 to 26×10, badges `CRIT!` 35×11, `BONUS!` 41×11, `STUNNED!` 53×11, `EXECUTION!` 65×11. `combat-cues.ts` places pops just above the HP-bar lane and badges above the pop's full rise, stops a rising pop before it enters its badge, and shifts a badge sideways when it would hit a bar or pop. With a stage, everything stays in `[0, stageW]` and `y >= 0`. `badgeScale` is 1. The C2 test expectation for the default `EXECUTION!` badge changes: it is no longer wider than 128, and its sheet id stays `cc:bdg:EXECUTION!:1`.
3. **Shake on fitted maps.** `shakeCam` in `feel.ts` clamped the camera to `[0, 0]` when the map is no larger than the art view, so shake did nothing on the Combat Demo. Fix: when `map <= art`, return the moved camera (shake stays bounded by `shakeMax 3`). When `map > art`, keep the old clamp. Shake off and reduce still give zero. The steady UI/HUD is not shaken.
4. **Lunge, recoil, death-hold, hit-stop freeze.** `combat-cues.ts` only set attack/hit/die actions and death ghosts inside `ingestLog()`. Combat Demo `trigger` calls `armImpact` + `flushImpact` directly, so those never fired. Also, `offset` is in tiles, but the demo copied it into `ox`/`oy` as pixels. Fix: add `noteMotion(actorId, target, dx, dy, nowMs)`, which sets the attacker lunge, the target recoil (or die), and a death ghost when the target is not alive. `combat-demo.ts` calls it after `flushImpact`, so a KO target is already dead. Standing `ox`/`oy` are `offset.dx * tileW` and `offset.dy * tileH`, and death ghosts are drawn with the standing units. Hit-stop freeze: a presentation clock (`heldMs`, `holdFrom`, `settle`, `cueNow`) holds rain, lunge, recoil, pops, badges, afterimages, drains and slash arcs while `hitStopMs(now) > 0`. Pending impacts and the ink flash still use wall time, so the stop itself ends on time.
5. **Slash arc.** Add `bakeSlashArc(size, crit)`: a deterministic 3-band crescent, white core, cyan inner edge, gold outer edge (crimson outer edge on crit), no blur. `combat-cues.ts` draws it on `fxAir` for damaging impacts (iaido, dash-through, crit-ko, execution), mirrored when the hit comes from the right, never on tripwire (amount 0) and never with reduce. At most 8 strikes, 160 ms each, 22 px. Hit sparks are dropped so items 1–4 stay under 350 lines.

## Scope and layer rules

- The maker only authors data. The engine runs the rules. No HP, mana or card-cost rules enter the core.
- One clock: the existing raf clock. The presentation clock only subtracts held time; it adds no timers.
- Law 12 named defaults, Law 13 bounded memory (strikes capped at 8, ghosts and afterimages keep their caps), Rule 8 one statement per line, including tests.
- Zero `shadowBlur`. No churn in `src/types/` or `src/sim/`.

## Out of scope / do not touch

- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/runtime/scene/match-link.ts`, `tools/f3c-trial/`, `tools/f3c-b-trial/`, `tools/export/`, `src/editor/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `src/runtime/render/chunk-plan.ts` | M | `cac4c17` | `c579949` |
| `src/runtime/render/feel.ts` | M | `619231c` | `e9fe529` |
| `src/runtime/render/index.ts` | M | `899441c` | `bae1cf9` |
| `src/runtime/render/pixel-ui.ts` | M | `22ce6f3` | `20ec7d1` |
| `src/runtime/scene/combat-cues.ts` | M | `487e507` | `28e5b52` |
| `tests/FLOOR` | M | `9cb032d` | `24458d2` |
| `tests/runtime/c2-tactical-choreography.test.ts` | M | `5bf1864` | `fd63f58` |
| `tests/runtime/c2b-combat-demo-visibility.test.ts` | A | — | `5544f63` |
| `tests/runtime/scene/perf-34a.test.ts` | M | `4f716c1` | `f127290` |
| `tools/play-stage/combat-demo.ts` | M | `39232dd` | `fad337a` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/c2b-combat-demo-visibility.test.ts` (5 tests). `tests/FLOOR` goes from 1558 to 1563.
  1. All 4 Combat Demo units and dash afterimages are drawn above the midnight stage on the chunked Canvas2D path, with contact ellipses between the stage and the units.
  2. HP bars, damage pops and callout badges stay in separate lanes inside the stage on every Combat Demo beat; pops are at most 26 px wide and badges at most 65 px wide and 11 px tall.
  3. A slash arc is drawn on iaido, dash-through, crit-ko and execution, and not on tripwire or with reduce.
  4. `shakeCam` moves the camera on the fitted Combat Demo map, stays at zero with shake off or reduce, and still clamps a corner on a map larger than the view.
  5. After a hit-stop, the attacker lunge and the target recoil have non-zero offsets; rain and standing offsets stay frozen while the stop runs; on crit-ko the `cd:ronin-1` death ghost is held, then gone.
- `tests/runtime/c2-tactical-choreography.test.ts`: the default `EXECUTION!` badge expectation follows the scale-1 badge.
- `tests/runtime/scene/perf-34a.test.ts`: stress hash `C` follows the chunked `fxGround` order.

## Gates

- `export TMPDIR=/tmp`.
- `npm run green`: exit 0, 1563 pass, 0 fail, FLOOR 1563, typecheck, typecheck:tools, eslint, depcruise 0, check:state, check:law, check:diff 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most 350 counted lines as the target, 400 hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7.
- b2s smoke on a non-zero port: 37 ok, SMOKE PASS.
- Live phone-size check of `?preset=combat-demo` at 390×844 and 360×800, DPR 3: all 4 unit sprites visible, dash afterimages visible, all 6 `#demo-bar` buttons at least 44 px, no overflow, no page errors. Default Demo Test: `failed` 0, no errors.

## Base

- Build on main `0aae876e281db70b60875c5b322024d2304c70a2` (FLOOR 1558). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-c2b.md`. Never build on a later main that has other work.
- Branch `step/c2b-r1-chatA`. Never push to main.

## Reference diff (EA trial `94a8f6e2`, tree `1a36d496` on `0aae876e`; full diff)

```diff
diff --git a/src/runtime/render/chunk-plan.ts b/src/runtime/render/chunk-plan.ts
index cac4c17..c579949 100644
--- a/src/runtime/render/chunk-plan.ts
+++ b/src/runtime/render/chunk-plan.ts
@@ -1,7 +1,8 @@
 import { toDevice } from "./camera.ts";
 import { buildDrawList } from "./draw-list.ts";
-import type { Cam, DrawCmd, DrawList, Fit, RenderScene, TileLayer } from "./types.ts";
+import type { Cam, DrawCmd, DrawList, Fit, RenderScene, SceneDot, TileLayer } from "./types.ts";
 
+const NO_DOTS: readonly SceneDot[] = [];
 export const CHUNK = 16;
 export const chunkId = (above: boolean, layer: number, cx: number, cy: number): string => `chunk:${above ? "a" : "g"}${layer}:${cx},${cy}`;
 export const isStatic = (layer: TileLayer, tile: number | null | undefined): tile is number => tile !== null && tile !== undefined && layer.anims?.[tile] === undefined && layer.motion?.[tile] === undefined;
@@ -33,8 +34,10 @@ export function chunkedList(scene: RenderScene, fit: Fit, cam: Cam, tMs: number,
   };
   if (backdrop !== undefined && backdrop.length > 0) add(buildDrawList({ ...scene, ground: [], above: [], standing: [], overlays: [], dots: [] }, fit, cam, tMs, stepMs));
   paint(scene.ground, false);
-  add(buildDrawList({ ...quiet, ground: [], above: [], overlays: [], dots: [] }, fit, cam, tMs, stepMs));
+  const fxGround = scene.overlays.filter((o) => o.band === "fxGround"), later = scene.overlays.filter((o) => o.band !== "fxGround");
+  const groundDots = scene.dots?.filter((d) => d.band === "fxGround"), laterDots = scene.dots?.filter((d) => d.band !== "fxGround");
+  add(buildDrawList({ ...quiet, ground: [], above: [], overlays: fxGround, dots: groundDots ?? NO_DOTS }, fit, cam, tMs, stepMs));
   paint(scene.above, true);
-  add(buildDrawList({ ...quiet, ground: [], above: [], standing: [] }, fit, cam, tMs, stepMs));
+  add(buildDrawList({ ...quiet, ground: [], above: [], standing: [], overlays: later, dots: laterDots ?? NO_DOTS }, fit, cam, tMs, stepMs));
   return { cmds, dueMs };
 }
diff --git a/src/runtime/render/feel.ts b/src/runtime/render/feel.ts
index 619231c..e9fe529 100644
--- a/src/runtime/render/feel.ts
+++ b/src/runtime/render/feel.ts
@@ -59,7 +59,7 @@ export function shakeAt(kicks: readonly Kick[], tMs: number): Shake {
   return { x: kick ? Math.sign(won.kick.dx) * mag : noise(0), y: kick ? Math.sign(won.kick.dy) * mag : noise(1), nextMs: next };
 }
 export const shakeCam = (cam: Cam, dx: number, dy: number, mapW: number, mapH: number, fit: Fit): Cam => {
-  const axis = (dev: number, delta: number, map: number, art: number): number => { const moved = dev - delta, hi = Math.max((map - art) * fit.s, dev), lo = Math.min(0, dev); return Math.min(hi, Math.max(lo, moved)); };
+  const axis = (dev: number, delta: number, map: number, art: number): number => { const moved = dev - delta, hi = Math.max((map - art) * fit.s, dev), lo = Math.min(0, dev); return map <= art ? moved : Math.min(hi, Math.max(lo, moved)); };
   const devX = axis(cam.devX, dx, mapW, fit.artW), devY = axis(cam.devY, dy, mapH, fit.artH);
   return devX === cam.devX && devY === cam.devY ? cam : { ...cam, devX, devY };
 };
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 899441c..bae1cf9 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -21,4 +21,4 @@ export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleR
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
 export { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex, rint, sunApply, sunTables, sunTop, type Lighting, type Regime, type SunTables } from "./sun.ts";
-export { GLYPHS_5X7, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeMidnightStage, bakeRainFrame, drawPxText, measurePxText, type Rgba } from "./pixel-ui.ts";
+export { GLYPHS_5X7, STYLE_BIBLE, bakeAfterimage, bakeCalloutBadge, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeMidnightStage, bakeRainFrame, bakeSlashArc, drawPxText, measurePxText, type Rgba } from "./pixel-ui.ts";
diff --git a/src/runtime/render/pixel-ui.ts b/src/runtime/render/pixel-ui.ts
index 22ce6f3..20ec7d1 100644
--- a/src/runtime/render/pixel-ui.ts
+++ b/src/runtime/render/pixel-ui.ts
@@ -53,12 +53,12 @@ export function drawPxText(px: Pixels, text: string, ox: number, oy: number, sca
   for (const [dx, dy, sz, col] of [...(shadow === undefined ? [] : [[0, 0, s * 3, shadow] as const]), [-s, -s, s * 3, outline] as const, [0, 0, s, fill] as const]) plot(dx, dy, sz, col);
 }
 export function bakeDamagePop(text: string, impact: boolean): Pixels {
-  const s = impact ? 4 : 3, sz = measurePxText(text, s), px = blank(sz.w + s * 3, sz.h + s * 3);
+  const s = 1, sz = measurePxText(text, s), px = blank(sz.w + s * 3, sz.h + s * 3);
   drawPxText(px, text, s, s, s, impact ? STYLE_BIBLE.dmgImpact : STYLE_BIBLE.dmgRise, STYLE_BIBLE.outline, STYLE_BIBLE.dmgShadow);
   return px;
 }
-export function bakeCalloutBadge(text: string, plated: boolean, scale = 2): Pixels {
-  const s = Math.max(1, Math.round(scale)), sz = measurePxText(text, s), padX = plated ? 8 : s * 2, padY = plated ? 6 : s * 2, w = sz.w + padX * 2, h = sz.h + padY * 2, px = blank(w, h);
+export function bakeCalloutBadge(text: string, plated: boolean, scale = 1): Pixels {
+  const s = Math.max(1, Math.round(scale)), sz = measurePxText(text, s), padX = plated ? 3 : s * 2, padY = plated ? 2 : s * 2, w = sz.w + padX * 2, h = sz.h + padY * 2, px = blank(w, h);
   if (plated) {
     putRect(px, 0, 0, w, h, STYLE_BIBLE.badgeGold);
     putRect(px, 2, 2, w - 4, h - 4, STYLE_BIBLE.badgePlate);
@@ -141,3 +141,21 @@ export function bakeMidnightStage(cols: number, rows: number, tileW: number, til
   for (const [cx, cy, rx, ry, col] of [[Math.floor(w * 0.2), tileH, 14, 10, STYLE_BIBLE.haloOuter], [Math.floor(w * 0.2), tileH, 7, 5, STYLE_BIBLE.haloInner], [Math.floor(w * 0.8), tileH, 14, 10, STYLE_BIBLE.haloOuter], [Math.floor(w * 0.8), tileH, 7, 5, STYLE_BIBLE.haloInner], [Math.floor(w * 0.5), tileH + 2, 18, 12, STYLE_BIBLE.haloCyan]] as const) putHalo(px, cx, cy, rx, ry, col);
   return px;
 }
+const putPx = (px: Pixels, x: number, y: number, rgba: Rgba): void => {
+  if (x >= 0 && y >= 0 && x < px.w && y < px.h) {
+    px.data.set(rgba, (y * px.w + x) * 4);
+  }
+};
+/** C2b: deterministic 3-band crescent slash smear (white core, cyan inner edge, accent outer edge), opening toward +x; no blur. */
+export function bakeSlashArc(size: number, crit: boolean): Pixels {
+  const accent = crit ? STYLE_BIBLE.accentCrimson : STYLE_BIBLE.accentGold;
+  const px = blank(size, size), cx = size * 0.3, cy = (size - 1) / 2, outer = size * 0.62, inner = size * 0.4;
+  for (let y = 0; y < size; y += 1) {
+    for (let x = 0; x < size; x += 1) {
+      const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy);
+      if (dx < 0 || d > outer || d < inner) continue;
+      putPx(px, x, y, d >= outer - 1.25 ? accent : d <= inner + 1.25 ? STYLE_BIBLE.accentCyan : STYLE_BIBLE.dmgImpact);
+    }
+  }
+  return px;
+}
diff --git a/src/runtime/scene/combat-cues.ts b/src/runtime/scene/combat-cues.ts
index 487e507..28e5b52 100644
--- a/src/runtime/scene/combat-cues.ts
+++ b/src/runtime/scene/combat-cues.ts
@@ -1,11 +1,11 @@
 import type { LogEntry } from "../../core/log/types.ts";
-import { FEEL, bakeAfterimage, bakeCalloutBadge, measurePxText, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeRainFrame, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs, type Clip, type ClipEvent, type Kick, type LiveEvent, type Overlay, type Pixels, type PointTable, type ShakeDir, type ShakeSetting } from "../render/index.ts";
+import { FEEL, bakeAfterimage, bakeCalloutBadge, measurePxText, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeRainFrame, bakeSlashArc, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs, type Clip, type ClipEvent, type Kick, type LiveEvent, type Overlay, type Pixels, type PointTable, type ShakeDir, type ShakeSetting } from "../render/index.ts";
 import { pickClip, type SceneAsset, type SceneUnit } from "./world-scene.ts";
 export const COMBAT_CUES = {
   deathGhosts: 8, impacts: 8, pops: 8, cache: 64, lungeMs: 140, recoilMs: 140, deathHoldMs: 420,
   popMs: 650, badgeMs: 750, drainDelayMs: 150, drainMs: 360, defaultImpactMs: 90,
   lungePx: 4, recoilPx: 3, defaultHitStopMs: 80, defaultShake: 2, defaultDx: 1, stepMs: 16, zero: 0, noText: "",
-  afterimagesPerUnit: 4, afterimagesTotal: 16, afterimageMs: 200, rainStepMs: 60, rainFrames: 8, defaultShakeDir: "hit" as ShakeDir, badgeScale: 2, badgeFitScale: 1, badgePad2: 16,
+  afterimagesPerUnit: 4, afterimagesTotal: 16, afterimageMs: 200, rainStepMs: 60, rainFrames: 8, defaultShakeDir: "hit" as ShakeDir, badgeScale: 1, badgeFitScale: 1, badgePad: 6, popRisePx: 10, laneGap: 1, hpLaneH: 5, zeroY: 0, strikes: 8, strikeMs: 160, slashPx: 22,
 } as const;
 const AT_REST = { dx: 0, dy: 0 } as const;
 const EMPTY_POINTS: PointTable = { hand: [], tip: [], head: [], centre: [] };
@@ -30,7 +30,15 @@ type Pop = { readonly id: string; readonly text: string; readonly at: { readonly
 type Drain = { readonly from: number; readonly to: number; readonly atMs: number };
 type Ghost = { readonly unit: SceneUnit; readonly endMs: number };
 type Afterimage = { readonly unitId: string; readonly x: number; readonly y: number; readonly step: number; readonly endMs: number };
+type Strike = { readonly at: { readonly c: number; readonly r: number }; readonly dx: number; readonly crit: boolean; readonly endMs: number };
 export type StageRain = { readonly cols: number; readonly rows: number; readonly rain?: boolean };
+const mirrorPx = (px: Pixels): Pixels => {
+  const out: Pixels = { w: px.w, h: px.h, data: new Uint8ClampedArray(px.data.length) };
+  for (let y = 0; y < px.h; y += 1) {
+    for (let x = 0; x < px.w; x += 1) out.data.set(px.data.subarray((y * px.w + x) * 4, (y * px.w + x) * 4 + 4), (y * px.w + (px.w - 1 - x)) * 4);
+  }
+  return out;
+};
 const pushCap = <T>(list: T[], item: T, cap: number): void => {
   list.push(item);
   list.splice(0, Math.max(0, list.length - cap));
@@ -50,12 +58,22 @@ const pruneMap = <K, V>(map: Map<K, V>, dead: (v: V) => boolean): void => {
 export function createCombatCues() {
   const actions = new Map<string, Act>(), pending = new Map<string, ImpactBeat>(), done = new Set<string>(), flushed: FlushedImpact[] = [];
   const drains = new Map<string, Drain>(), lastVal = new Map<string, number>(), pixCache = new Map<string, Pixels>();
-  let ghosts: Ghost[] = [], pops: Pop[] = [], kicks: Kick[] = [], afterimages: Afterimage[] = [], seenSeq = 0, stopEnd = 0, inkFlashEnd = 0;
+  let heldMs = 0, holdFrom: number | null = null, strikes: Strike[] = [], ghosts: Ghost[] = [], pops: Pop[] = [], kicks: Kick[] = [], afterimages: Afterimage[] = [], seenSeq = 0, stopEnd = 0, inkFlashEnd = 0;
   const remember = (id: string, px: Pixels): Pixels => (setCap(pixCache, id, px, COMBAT_CUES.cache), px);
   const armImpact = (beat: ImpactBeat): void => {
     if (done.has(beat.actionId) || pending.has(beat.actionId)) return;
     setCap(pending, beat.actionId, beat, COMBAT_CUES.impacts);
   };
+  const settle = (nowMs: number): void => {
+    if (holdFrom !== null && nowMs >= stopEnd) {
+      heldMs += Math.max(0, stopEnd - holdFrom);
+      holdFrom = null;
+    }
+  };
+  const cueNow = (nowMs: number): number => {
+    settle(nowMs);
+    return (holdFrom !== null && nowMs < stopEnd ? holdFrom : nowMs) - heldMs;
+  };
   const flushImpact = (actionId: string, nowMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): boolean => {
     const beat = pending.get(actionId);
     if (beat === undefined) return false;
@@ -63,9 +81,16 @@ export function createCombatCues() {
     done.add(actionId);
     beat.onImpact?.();
     if (beat.valBefore > beat.valAfter) {
-      drains.set(beat.targetId, { from: beat.valBefore, to: beat.valAfter, atMs: nowMs });
+      drains.set(beat.targetId, { from: beat.valBefore, to: beat.valAfter, atMs: cueNow(nowMs) });
+    }
+    if (!reduce && (beat.amount ?? COMBAT_CUES.zero) > 0) {
+      pushCap(strikes, { at: beat.at, dx: beat.dx ?? COMBAT_CUES.defaultDx, crit: beat.crit === true, endMs: cueNow(nowMs) + COMBAT_CUES.strikeMs }, COMBAT_CUES.strikes);
     }
     const hold = stopMs(beat.hitStopMs ?? COMBAT_CUES.defaultHitStopMs, stepMs, reduce, false, beat.crit === true), px = playerPx(shakePx(beat.shake ?? COMBAT_CUES.defaultShake).px, shakeMode, reduce);
+    settle(nowMs);
+    if (hold > 0 && holdFrom === null) {
+      holdFrom = nowMs;
+    }
     stopEnd = hold > 0 ? Math.max(stopEnd, nowMs + hold) : stopEnd;
     if (!reduce && beat.inkFlash === true) {
       inkFlashEnd = Math.max(inkFlashEnd, nowMs + FEEL.inkFlashMs);
@@ -74,15 +99,17 @@ export function createCombatCues() {
       const dir = beat.shakeDir ?? COMBAT_CUES.defaultShakeDir, dyDefault = dir === "diag" ? COMBAT_CUES.defaultDx : COMBAT_CUES.zero;
       pushCap(kicks, { at: nowMs, px, ms: shakeLen(undefined, px).ms, dx: beat.dx ?? COMBAT_CUES.defaultDx, dy: beat.dy ?? dyDefault, seed: actionId.length * 31 + beat.at.c * 7 + beat.at.r, dir }, COMBAT_CUES.impacts);
     }
-    for (const p of [...((beat.amount ?? COMBAT_CUES.zero) > 0 ? [{ id: actionId, text: `-${beat.amount}`, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.popMs, kind: "num" as const, plated: false }] : []), ...(beat.badge !== undefined && beat.badge !== COMBAT_CUES.noText ? [{ id: `${actionId}:b`, text: beat.badge, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.badgeMs, kind: "badge" as const, plated: beat.plated === true }] : [])]) pushCap(pops, p, COMBAT_CUES.pops);
+    const cue = cueNow(nowMs);
+    for (const p of [...((beat.amount ?? COMBAT_CUES.zero) > 0 ? [{ id: actionId, text: `-${beat.amount}`, at: beat.at, atMs: cue, endMs: cue + COMBAT_CUES.popMs, kind: "num" as const, plated: false }] : []), ...(beat.badge !== undefined && beat.badge !== COMBAT_CUES.noText ? [{ id: `${actionId}:b`, text: beat.badge, at: beat.at, atMs: cue, endMs: cue + COMBAT_CUES.badgeMs, kind: "badge" as const, plated: beat.plated === true }] : [])]) pushCap(pops, p, COMBAT_CUES.pops);
     pushCap(flushed, { actionId, ...(beat.chain === undefined ? {} : { chain: beat.chain }), atMs: nowMs }, COMBAT_CUES.impacts);
     return true;
   };
   const flushByEvent = (events: readonly LiveEvent[], nowMs: number, reduce = false, shakeMode: ShakeSetting = "full"): number => events.reduce((n, ev) => n + ((ev.type === "fx:hit" || (ev.type === "clip:event" && ev.name === "contact")) && flushImpact(ev.fx, nowMs, reduce, shakeMode) ? 1 : 0), 0);
-  const tick = (nowMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): void => {
+  const tick = (wallMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): void => {
+    const nowMs = cueNow(wallMs);
     for (const [id, beat] of [...pending]) {
-      if (nowMs < beat.atMs + (beat.impactMs ?? COMBAT_CUES.defaultImpactMs)) continue;
-      flushImpact(id, nowMs, reduce, shakeMode, stepMs);
+      if (wallMs < beat.atMs + (beat.impactMs ?? COMBAT_CUES.defaultImpactMs)) continue;
+      flushImpact(id, wallMs, reduce, shakeMode, stepMs);
     }
     pruneMap(actions, (a) => nowMs > a.endMs);
     pruneMap(drains, (d) => nowMs > d.atMs + COMBAT_CUES.drainDelayMs + COMBAT_CUES.drainMs);
@@ -90,8 +117,10 @@ export function createCombatCues() {
     pops = pops.filter((p) => p.endMs > nowMs);
     kicks = kicks.filter((k) => nowMs < k.at + k.ms);
     afterimages = afterimages.filter((a) => a.endMs > nowMs);
+  strikes = strikes.filter((k) => k.endMs > nowMs);
   };
-  const spawnAfterimages = (unitId: string, from: { readonly c: number; readonly r: number }, to: { readonly c: number; readonly r: number }, tileW: number, tileH: number, nowMs: number, reduce = false, count: number = COMBAT_CUES.afterimagesPerUnit): void => {
+  const spawnAfterimages = (unitId: string, from: { readonly c: number; readonly r: number }, to: { readonly c: number; readonly r: number }, tileW: number, tileH: number, wallMs: number, reduce = false, count: number = COMBAT_CUES.afterimagesPerUnit): void => {
+    const nowMs = cueNow(wallMs);
     if (reduce) return;
     const n = Math.min(COMBAT_CUES.afterimagesPerUnit, Math.max(1, Math.trunc(count)));
     afterimages = afterimages.filter((a) => a.unitId !== unitId);
@@ -130,7 +159,8 @@ export function createCombatCues() {
     for (const u of units) lastVal.set(u.id, u.val);
     tick(nowMs, reduce, shakeMode, stepMs);
   };
-  const applyUnits = (units: readonly SceneUnit[], nowMs: number, tileW: number, tileH: number, reduce = false): SceneUnit[] => {
+  const applyUnits = (units: readonly SceneUnit[], wallMs: number, tileW: number, tileH: number, reduce = false): SceneUnit[] => {
+    const nowMs = cueNow(wallMs);
     const out = units.map((u): SceneUnit => {
       const a = actions.get(u.id);
       if (a === undefined || nowMs > a.endMs) return u;
@@ -142,7 +172,8 @@ export function createCombatCues() {
     const liveIds = new Set(units.filter((u) => u.alive).map((u) => u.id));
     return [...out, ...ghosts.filter((g) => g.endMs > nowMs && !liveIds.has(g.unit.id)).map((g) => g.unit)];
   };
-  const overlays = (units: readonly SceneUnit[], info: ReadonlyMap<string, CueUnitInfo>, meSide: string, tileW: number, tileH: number, nowMs: number, stage?: StageRain): Overlay[] => {
+  const overlays = (units: readonly SceneUnit[], info: ReadonlyMap<string, CueUnitInfo>, meSide: string, tileW: number, tileH: number, wallMs: number, stage?: StageRain): Overlay[] => {
+    const nowMs = cueNow(wallMs);
     const out: Overlay[] = [], cw = Math.max(8, Math.round(tileW * 0.65)), ch = Math.max(4, Math.round(tileH * 0.25)), cid = `cc:el:${cw}x${ch}`, cpx = pixCache.get(cid) ?? remember(cid, bakeContactEllipse(cw, ch));
     for (const u of units) {
       if (!u.alive) continue;
@@ -160,7 +191,7 @@ export function createCombatCues() {
     }
     if (stage !== undefined) {
       const sw = stage.cols * tileW, sh = stage.rows * tileH;
-      if (nowMs < inkFlashEnd) {
+      if (wallMs < inkFlashEnd) {
         const iid = `cc:ink:${sw}x${sh}`, ipx = pixCache.get(iid) ?? remember(iid, bakeInkFlash(sw, sh));
         out.push({ band: "flash", sheet: { id: iid, columns: 1, fw: ipx.w, fh: ipx.h }, x: 0, y: 0 });
       } else if (stage.rain === true) {
@@ -168,18 +199,67 @@ export function createCombatCues() {
         out.push({ band: "flash", sheet: { id: rid, columns: 1, fw: rpx.w, fh: rpx.h }, x: 0, y: 0 });
       }
     }
-    for (const p of pops) {
-      const age = Math.max(0, nowMs - p.atMs), rise = Math.round((age / Math.max(1, p.endMs - p.atMs)) * 10), impact = p.kind === "num" && rise < 6;
-      const stageW = stage === undefined ? Infinity : stage.cols * tileW, plated = p.kind === "badge" && p.plated, big = plated && measurePxText(p.text, COMBAT_CUES.badgeScale).w + COMBAT_CUES.badgePad2 > stageW, scale = big ? COMBAT_CUES.badgeFitScale : COMBAT_CUES.badgeScale;
-      const pid = p.kind === "num" ? `cc:pop:${p.text}:${impact ? 1 : 0}` : scale === COMBAT_CUES.badgeScale ? `cc:bdg:${p.text}:${p.plated ? 1 : 0}` : `cc:bdg:${p.text}:${p.plated ? 1 : 0}:s${scale}`, ppx = pixCache.get(pid) ?? remember(pid, p.kind === "num" ? bakeDamagePop(p.text, impact) : bakeCalloutBadge(p.text, p.plated, scale));
-      out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: stage === undefined ? p.at.c * tileW + Math.round((tileW - ppx.w) / 2) : Math.min(Math.max(0, p.at.c * tileW + Math.round((tileW - ppx.w) / 2)), Math.max(0, stageW - ppx.w)), y: stage === undefined ? p.at.r * tileH - ppx.h - rise : Math.max(0, p.at.r * tileH - ppx.h - rise) });
+    type Box = { x: number; y: number; w: number; h: number };
+  const stageW = stage === undefined ? Infinity : stage.cols * tileW, stageH = stage === undefined ? Infinity : stage.rows * tileH;
+  const clampX = (x: number, w: number): number => (stage === undefined ? x : Math.min(Math.max(COMBAT_CUES.zeroY, x), Math.max(COMBAT_CUES.zeroY, stageW - w)));
+  const clampY = (y: number, h: number): number => (stage === undefined ? y : Math.min(Math.max(COMBAT_CUES.zeroY, y), Math.max(COMBAT_CUES.zeroY, stageH - h)));
+  const hits = (a: Box, b: Box): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
+  const bars: Box[] = out.filter((o) => o.sheet.id.startsWith("cc:bar:")).map((o) => ({ x: o.x, y: o.y, w: o.sheet.fw, h: o.sheet.fh }));
+  const scaleOf = (p: Pop): number => (p.plated && measurePxText(p.text, COMBAT_CUES.badgeScale).w + COMBAT_CUES.badgePad > stageW ? COMBAT_CUES.badgeFitScale : COMBAT_CUES.badgeScale);
+  const idOf = (p: Pop): string => (scaleOf(p) === COMBAT_CUES.badgeScale ? "cc:bdg:" + p.text + ":" + (p.plated ? 1 : 0) : "cc:bdg:" + p.text + ":" + (p.plated ? 1 : 0) + ":s" + scaleOf(p));
+  const badgePx = (p: Pop): Pixels => pixCache.get(idOf(p)) ?? remember(idOf(p), bakeCalloutBadge(p.text, p.plated, scaleOf(p)));
+  const popH = (p: Pop): number => (pixCache.get("cc:pop:" + p.text + ":1") ?? remember("cc:pop:" + p.text + ":1", bakeDamagePop(p.text, true))).h;
+  const laneTop = (p: Pop): number => p.at.r * tileH - COMBAT_CUES.hpLaneH - COMBAT_CUES.laneGap;
+  const popBase = (p: Pop): number => laneTop(p) - popH(p);
+  const popFloor = (p: Pop, b: Pop | undefined): number => (b === undefined ? -Infinity : clampY(popBase(p) - COMBAT_CUES.popRisePx - COMBAT_CUES.laneGap - badgePx(b).h, badgePx(b).h) + badgePx(b).h + COMBAT_CUES.laneGap);
+  const riseOf = (p: Pop): number => Math.round((Math.max(0, nowMs - p.atMs) / Math.max(1, p.endMs - p.atMs)) * COMBAT_CUES.popRisePx);
+  const mateBadge = (p: Pop): Pop | undefined => pops.find((b) => b.kind === "badge" && b.id === p.id + ":b");
+  const matePop = (b: Pop): Pop | undefined => pops.find((q) => q.kind === "num" && q.id + ":b" === b.id);
+  const popBox = (p: Pop): Box => {
+    const px = pixCache.get("cc:pop:" + p.text + ":1") ?? remember("cc:pop:" + p.text + ":1", bakeDamagePop(p.text, true)), b = mateBadge(p);
+    return { x: clampX(p.at.c * tileW + Math.round((tileW - px.w) / 2), px.w), y: Math.max(popFloor(p, b), popBase(p) - riseOf(p)), w: px.w, h: px.h };
+  };
+  const placed: Box[] = [];
+  for (const k of strikes) {
+    const aid = "cc:slash:" + (k.crit ? "crit" : "hit"), flip = k.dx < 0, arcId = flip ? aid + ":w" : aid;
+    const arc = pixCache.get(aid) ?? remember(aid, bakeSlashArc(COMBAT_CUES.slashPx, k.crit));
+    if (flip) {
+      remember(arcId, mirrorPx(arc));
+    }
+    out.push({ band: "fxAir", sheet: { id: arcId, columns: 1, fw: arc.w, fh: arc.h }, x: Math.round(k.at.c * tileW + tileW * 0.5 - arc.w / 2) + (flip ? -2 : 2), y: Math.round(k.at.r * tileH + tileH * 0.5 - arc.h / 2) });
+  }
+  for (const p of pops) {
+    if (p.kind !== "num") continue;
+    const rise = riseOf(p), impact = rise < 6, pid = "cc:pop:" + p.text + ":" + (impact ? 1 : 0), ppx = pixCache.get(pid) ?? remember(pid, bakeDamagePop(p.text, impact)), box = popBox(p);
+    placed.push(box);
+    out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: box.x, y: stage === undefined ? box.y : Math.max(COMBAT_CUES.zeroY, box.y) });
+  }
+  for (const p of pops) {
+    if (p.kind !== "badge") continue;
+    const bpx = badgePx(p), q = matePop(p), w = bpx.w, h = bpx.h;
+    let box: Box = { x: clampX(p.at.c * tileW + Math.round((tileW - w) / 2), w), y: clampY((q === undefined ? laneTop(p) : popFloor(q, p) - COMBAT_CUES.laneGap) - h, h), w, h };
+    const blockers = [...bars, ...placed];
+    if (blockers.some((o) => hits(box, o))) {
+      const cx = p.at.c * tileW + tileW * 0.5, sides = [clampX(Math.round(cx + tileW * 0.5), w), clampX(Math.round(cx - tileW * 0.5 - w), w)].map((x): Box => ({ ...box, x }));
+      box = sides.find((s) => !blockers.some((o) => hits(s, o))) ?? box;
+    }
+    placed.push(box);
+    out.push({ band: "ui", sheet: { id: idOf(p), columns: 1, fw: w, fh: h }, x: box.x, y: box.y });
+  }
+  return out;
+  };
+  const noteMotion = (actorId: string, target: CueUnitInfo, dx: number, dy: number, wallMs: number): void => {
+    const nowMs = cueNow(wallMs);
+    actions.set(actorId, { kind: "attack", atMs: nowMs, endMs: nowMs + COMBAT_CUES.lungeMs, dx, dy });
+    actions.set(target.id, { kind: target.alive ? "hit" : "die", atMs: nowMs, endMs: nowMs + COMBAT_CUES.recoilMs, dx, dy });
+    if (!target.alive) {
+      pushCap(ghosts, { unit: { id: target.id, sprite: target.sprite, at: target.at, offset: null, facing: target.facing, alive: true, action: "die" }, endMs: nowMs + COMBAT_CUES.deathHoldMs }, COMBAT_CUES.deathGhosts);
     }
-    return out;
   };
   const shake = (nowMs: number, reduce = false, setting: ShakeSetting = "full"): { readonly x: number; readonly y: number } => (reduce || setting === "off" || kicks.length === 0 ? { x: 0, y: 0 } : (({ x, y }) => ({ x, y }))(shakeAt(kicks, nowMs)));
   const active = (nowMs: number): boolean => pending.size > 0 || actions.size > 0 || drains.size > 0 || pops.length > 0 || ghosts.length > 0 || kicks.length > 0 || afterimages.length > 0 || nowMs < stopEnd || nowMs < inkFlashEnd;
   return {
-    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active, spawnAfterimages,
+    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active, spawnAfterimages, noteMotion, cueNow,
     inkFlashActive: (nowMs: number): boolean => nowMs < inkFlashEnd,
     afterimageCount: (unitId?: string): number => (unitId === undefined ? afterimages.length : afterimages.filter((a) => a.unitId === unitId).length),
     pixels: (id: string): Pixels | undefined => pixCache.get(id),
diff --git a/tests/FLOOR b/tests/FLOOR
index 9cb032d..24458d2 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1558
+1563
diff --git a/tests/runtime/c2-tactical-choreography.test.ts b/tests/runtime/c2-tactical-choreography.test.ts
index 5bf1864..fd63f58 100644
--- a/tests/runtime/c2-tactical-choreography.test.ts
+++ b/tests/runtime/c2-tactical-choreography.test.ts
@@ -44,7 +44,7 @@ describe("C2 Tactical Choreography & Combat Demo Preset", () => {
     const cols = COMBAT_DEMO_STAGE.cols, stageW = cols * COMBAT_DEMO_STAGE.tileW, inside = (o: Overlay): boolean => o.x >= 0 && o.x + o.sheet.fw <= stageW, fit = createCombatDemo(false, "full"), cues = createCombatCues();
     fit.trigger("execution", 900);
     const badges = fit.scene(950).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:bdg:EXECUTION!")), exec = bakeCalloutBadge("EXECUTION!", true, 1);
-    assert.deepEqual([stageW, bakeCalloutBadge("EXECUTION!", true).w > stageW, badges.length, badges.every(inside), badges[0]?.sheet.fw, badges[0]?.sheet.fh], [128, true, 1, true, exec.w, exec.h]);
+    assert.deepEqual([stageW, bakeCalloutBadge("EXECUTION!", true).w > stageW, badges.length, badges.every(inside), badges[0]?.sheet.id, badges[0]?.sheet.fw, badges[0]?.sheet.fh], [128, false, 1, true, "cc:bdg:EXECUTION!:1", exec.w, exec.h]);
     for (const c of [0, 1, 6, 7]) {
       cues.armImpact({ actionId: `edge${c}`, atMs: 1000, impactMs: 0, targetId: `t${c}`, at: { c, r: 3 }, valBefore: 10, valAfter: 5, maxVal: 10, amount: 5, badge: c % 2 === 0 ? "EXECUTION!" : "STUNNED!", plated: true });
       cues.flushImpact(`edge${c}`, 1000, false, "full");
diff --git a/tests/runtime/c2b-combat-demo-visibility.test.ts b/tests/runtime/c2b-combat-demo-visibility.test.ts
new file mode 100644
index 0000000..5544f63
--- /dev/null
+++ b/tests/runtime/c2b-combat-demo-visibility.test.ts
@@ -0,0 +1,173 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { canvas2d } from "../../src/runtime/canvas/canvas2d.ts";
+import { FEEL, chunkedList, fitView, playerPx, present, shakeAt, shakeCam, snapCamera, type DrawCmd, type Kick, type Overlay, type Pixels, type RenderScene } from "../../src/runtime/render/index.ts";
+import { COMBAT_DEMO_STAGE, createCombatDemo, type DemoMoveId } from "../../tools/play-stage/combat-demo.ts";
+import { FakeCanvas, type Raster } from "./canvas/fake-canvas.ts";
+type Demo = ReturnType<typeof createCombatDemo>;
+type Frame = { readonly view: FakeCanvas; readonly sc: RenderScene; readonly cmds: readonly DrawCmd[] };
+type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+const STAGE_W = 128, STAGE_H = 96, TILE = 16, UNIT_IDS = ["cd:arbiter", "cd:kestrel", "cd:ronin-1", "cd:ronin-2"];
+const pack = (px: Pixels, i: number): number => {
+  const a = px.data[i * 4 + 3] ?? 0;
+  if (a === 0) return 0;
+  return (((a << 24) >>> 0) + ((px.data[i * 4] ?? 0) << 16) + ((px.data[i * 4 + 1] ?? 0) << 8) + (px.data[i * 4 + 2] ?? 0)) >>> 0;
+};
+const raster = (px: Pixels): Raster => ({ w: px.w, h: px.h, px: Uint32Array.from({ length: px.w * px.h }, (_, i) => pack(px, i)) });
+const render = (demo: Demo, now: number): Frame => {
+  const sc = demo.scene(now).scene, bank = new Map<string, Raster>();
+  for (const id of [...sc.standing.map((u) => u.sheet.id), ...(sc.backdrop ?? []).map((b) => b.sheet.id), ...sc.overlays.map((o) => o.sheet.id)]) {
+    const px = demo.pixels(id);
+    if (px !== undefined) {
+      bank.set(id, raster(px));
+    }
+  }
+  const sized = (w: number, h: number): FakeCanvas => Object.assign(new FakeCanvas(), { width: w, height: h });
+  const view = sized(STAGE_W, STAGE_H), makeCanvas = sized;
+  const r = canvas2d(view, { images: (id) => bank.get(id), makeCanvas });
+  const fit = fitView(STAGE_W, STAGE_H, 1, TILE, TILE), list = chunkedList(sc, fit, snapCamera(0, 0, 1), now, TILE);
+  r.world(sc, 1);
+  present(r, fit, list, "#101420");
+  assert.equal(r.stats.missing, false);
+  return { view, sc, cmds: list.cmds };
+};
+const unitPixels = (demo: Demo, f: Frame, id: string): { visible: number; distinct: number } => {
+  const st = f.sc.standing.find((s) => s.sheet.id === id), px = demo.pixels(id), stage = demo.pixels("cd:stage");
+  if (st === undefined || px === undefined || stage === undefined) return { visible: -1, distinct: 0 };
+  let visible = 0, distinct = 0;
+  for (let y = 0; y < TILE; y += 1) {
+    for (let x = 0; x < TILE; x += 1) {
+      const v = pack(px, y * TILE + (st.flipX === true ? TILE - 1 - x : x)), at = (st.r * TILE + y) * STAGE_W + st.c * TILE + x;
+      if (v === 0 || v === pack(stage, at)) continue;
+      distinct += 1;
+      if (f.view.px[at] === v) {
+        visible += 1;
+      }
+    }
+  }
+  return { visible, distinct };
+};
+const cmdPixels = (demo: Demo, f: Frame, c: DrawCmd): { visible: number; total: number } => {
+  const px = demo.pixels(c.sheet);
+  if (px === undefined) return { visible: -1, total: 0 };
+  let visible = 0, total = 0;
+  for (let y = 0; y < px.h; y += 1) {
+    for (let x = 0; x < px.w; x += 1) {
+      const v = pack(px, y * px.w + x), fx = c.dy + y, fy = c.dx + x;
+      if (v === 0 || fx < 0 || fy < 0 || fx >= STAGE_H || fy >= STAGE_W) continue;
+      total += 1;
+      if (f.view.px[fx * STAGE_W + fy] === v) {
+        visible += 1;
+      }
+    }
+  }
+  return { visible, total };
+};
+const boxOf = (o: Overlay): Box => ({ x: o.x, y: o.y, w: o.sheet.fw, h: o.sheet.fh });
+const hits = (a: Box, b: Box): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
+const BEATS: readonly DemoMoveId[] = ["tripwire", "iaido", "dash-through", "crit-ko", "execution"];
+describe("C2b Combat Demo unit visibility", () => {
+  it("draws all 4 Combat Demo units and dash afterimages above the midnight stage on the chunked Canvas2D path", () => {
+    const demo = createCombatDemo(), idle = render(demo, 60), stageAt = idle.cmds.findIndex((c) => c.sheet === "cd:stage");
+    assert.ok(stageAt >= 0);
+    assert.equal(idle.cmds.filter((c) => c.sheet === "cd:stage").length, 1);
+    assert.deepEqual(idle.sc.overlays.some((o) => o.sheet.id === "cd:stage"), false);
+    for (const id of UNIT_IDS) {
+      const unitAt = idle.cmds.findIndex((c) => c.sheet === id), got = unitPixels(demo, idle, id);
+      assert.ok(unitAt > stageAt, id + " draws after cd:stage");
+      assert.ok(got.distinct >= 100 && got.visible === got.distinct, id + " visible " + got.visible + "/" + got.distinct);
+    }
+    const ellipseAt = idle.cmds.map((c, i) => (c.sheet.startsWith("cc:el:") ? i : -1)).filter((i) => i >= 0), firstUnit = Math.min(...UNIT_IDS.map((id) => idle.cmds.findIndex((c) => c.sheet === id)));
+    assert.deepEqual([ellipseAt.length, ellipseAt.every((i) => i > stageAt && i < firstUnit)], [4, true]);
+    demo.trigger("dash-through", 1000);
+    const dash = render(demo, 1010), dashStage = dash.cmds.findIndex((c) => c.sheet === "cd:stage"), after = dash.cmds.filter((c) => c.sheet.startsWith("cc:ai:"));
+    assert.equal(after.length, 4);
+    for (const c of after) {
+      const got = cmdPixels(demo, dash, c);
+      assert.ok(dash.cmds.indexOf(c) > dashStage && got.total >= 80 && got.visible * 4 >= got.total * 3, c.sheet + " visible " + got.visible + "/" + got.total);
+    }
+    for (const id of ["cd:arbiter", "cd:kestrel"]) {
+      const got = unitPixels(demo, dash, id);
+      assert.ok(got.distinct >= 100 && got.visible * 10 >= got.distinct * 9, id + " after dash visible " + got.visible + "/" + got.distinct);
+    }
+  });
+  it("keeps HP bars, damage pops and callout badges in separate lanes inside the stage on every Combat Demo beat", () => {
+    const demo = createCombatDemo();
+    let checked = 0;
+    BEATS.forEach((move, i) => {
+      const t = 1000 * (i + 1);
+      assert.equal(demo.trigger(move, t), true);
+      for (const dt of [10, 120, 300, 500]) {
+        const ov = demo.scene(t + dt).scene.overlays, bars = ov.filter((o) => o.sheet.id.startsWith("cc:bar:")).map(boxOf), texts = ov.filter((o) => o.sheet.id.startsWith("cc:pop:") || o.sheet.id.startsWith("cc:bdg:"));
+        for (const o of texts) {
+          const b = boxOf(o);
+          assert.ok(b.x >= 0 && b.x + b.w <= STAGE_W && b.y >= 0 && b.y + b.h <= STAGE_H, move + " " + o.sheet.id + " inside stage");
+          assert.ok(b.w <= (o.sheet.id.startsWith("cc:pop:") ? 26 : 65) && b.h <= 11, move + " " + o.sheet.id + " world-tile size " + b.w + "x" + b.h);
+          for (const bar of bars) {
+            assert.equal(hits(b, bar), false, move + " " + o.sheet.id + " overlaps an HP bar");
+          }
+        }
+        const pops = texts.filter((o) => o.sheet.id.startsWith("cc:pop:")).map(boxOf), badges = texts.filter((o) => o.sheet.id.startsWith("cc:bdg:")).map(boxOf);
+        for (const p of pops) {
+          for (const b of badges) {
+            assert.equal(hits(p, b), false, move + " damage pop overlaps callout badge at +" + dt);
+          }
+        }
+        checked += texts.length;
+      }
+    });
+    assert.ok(checked >= 10);
+  });
+  it("draws a slash arc on iaido, dash-through, crit-ko and execution impacts, never on tripwire or with reduce", () => {
+    const demo = createCombatDemo();
+    let t = 1000;
+    for (const move of BEATS) {
+      assert.equal(demo.trigger(move, t), true);
+      const f = render(demo, t + 100), slash = f.cmds.filter((c) => c.sheet.startsWith("cc:slash:"));
+      if (move === "tripwire") {
+        assert.equal(slash.length, 0);
+      } else {
+        assert.equal(slash.length, 1, move);
+        for (const c of slash) {
+          const got = cmdPixels(demo, f, c);
+          assert.ok(got.total >= 20 && got.visible * 2 >= got.total, move + " " + c.sheet + " visible " + got.visible + "/" + got.total);
+        }
+        assert.equal(slash[0]?.sheet.startsWith(move === "crit-ko" || move === "execution" ? "cc:slash:crit" : "cc:slash:hit"), true, move);
+      }
+      assert.deepEqual(render(demo, t + 600).cmds.some((c) => c.sheet.startsWith("cc:slash:")), false, move + " strike ends");
+      t += 1000;
+    }
+    const calm = createCombatDemo(true);
+    calm.trigger("iaido", 1000);
+    assert.equal(calm.scene(1010).scene.overlays.some((o) => o.sheet.id.startsWith("cc:slash:")), false);
+  });
+
+  it("lets screen shake move the camera on maps that fit the view, and keeps it still with shake off or reduce", () => {
+    const fit = fitView(390, 844, 3, TILE, TILE), zero = snapCamera(0, 0, fit.s), kick: Kick[] = [{ at: 100, px: 3, ms: 200, dx: 1, dy: 1, seed: 7, dir: "diag" }];
+    assert.ok(COMBAT_DEMO_STAGE.cols * TILE <= fit.artW && COMBAT_DEMO_STAGE.rows * TILE <= fit.artH);
+    const on = shakeAt(kick, 100), full = shakeCam(zero, playerPx(on.x, "full", false) * fit.s, playerPx(on.y, "full", false) * fit.s, COMBAT_DEMO_STAGE.cols * TILE, COMBAT_DEMO_STAGE.rows * TILE, fit);
+    assert.ok(on.x !== 0 && on.y !== 0);
+    assert.deepEqual([full.devX !== 0, full.devY !== 0, Math.abs(full.devX) <= FEEL.shakeMax * fit.s, Math.abs(full.devY) <= FEEL.shakeMax * fit.s], [true, true, true, true]);
+    for (const [setting, reduce] of [["off", false], ["full", true]] as const) {
+      const still = shakeCam(zero, playerPx(on.x, setting, reduce) * fit.s, playerPx(on.y, setting, reduce) * fit.s, COMBAT_DEMO_STAGE.cols * TILE, COMBAT_DEMO_STAGE.rows * TILE, fit);
+      assert.deepEqual([still.devX, still.devY], [0, 0]);
+    }
+    const wide = fitView(128, 128, 2, TILE, TILE), corner = snapCamera(0, 0, 2);
+    assert.deepEqual(shakeCam(corner, 6, 6, 320, 320, wide), corner);
+  });
+
+  it("lunges, recoils, holds a death ghost on KO, and freezes rain and motion while a hit-stop runs", () => {
+    const demo = createCombatDemo(), stand = (t: number): string[] => demo.scene(t).scene.standing.map((s) => s.sheet.id + "+" + (s.ox ?? 0) + "," + (s.oy ?? 0)), rain = (t: number): string => demo.scene(t).scene.overlays.filter((o) => o.sheet.id.startsWith("cc:rain:")).map((o) => o.sheet.id).join("");
+    demo.trigger("iaido", 1000);
+    assert.ok(demo.cues.hitStopMs(1040) > 0);
+    assert.deepEqual([stand(1010), stand(1040), rain(1010) === rain(1040)], [stand(1010), stand(1010), true]);
+    const after = stand(1000 + demo.cues.hitStopMs(1000) + 40);
+    assert.ok(after.some((s) => s.startsWith("cd:arbiter+") && !s.endsWith("+0,0")), "arbiter lunge " + after.join(" "));
+    assert.ok(after.some((s) => s.startsWith("cd:ronin-1+") && !s.endsWith("+0,0")), "ronin-1 recoil " + after.join(" "));
+    assert.notEqual(rain(1000 + demo.cues.hitStopMs(1000) + 200), rain(1010));
+    demo.trigger("dash-through", 2000);
+    demo.trigger("crit-ko", 3000);
+    assert.equal(demo.units.find((u) => u.id === "ronin-1")?.alive, false);
+    assert.deepEqual([stand(3010).filter((s) => s.startsWith("cd:ronin-1")).length, stand(3300).filter((s) => s.startsWith("cd:ronin-1")).length, stand(3900).filter((s) => s.startsWith("cd:ronin-1")).length], [1, 1, 0]);
+  });
+});
diff --git a/tests/runtime/scene/perf-34a.test.ts b/tests/runtime/scene/perf-34a.test.ts
index 4f716c1..f127290 100644
--- a/tests/runtime/scene/perf-34a.test.ts
+++ b/tests/runtime/scene/perf-34a.test.ts
@@ -14,7 +14,7 @@ const world = (over: Partial<SceneWorld> = {}): SceneWorld => ({ cols: n, rows:
 const fx = (castMs: number): LiveFx => ({ id: `e@${castMs}`, castMs, caster: "u0", target: "u1", hitOffsetMs: 150, hit_stop_ms: 60, squash: true, hit_white_ms: 60, pieces: [{ at: 0, ms: 500, sheet: { id: "slash", columns: 8, fw: 8, fh: 8 }, clip: { name: "s", frames: [0, 1, 2, 3], ms: [60, 60, 60, 60], loop: false }, anchor: "target" }] });
 
 test("stress rig: draws per frame stay in budget, no notices, and the draw list hashes as on 1bd476bd, C as after G2b R5 (step 34a)", () => {
-  for (const [k, frames, want] of [["C", 60, "b0e6cf1450dc8271666047eda703faba93cf54884c30a8b0f26a08ed81333dab"], ["L", 30, "18d97599b307e87da6b1da2809a3c5449839c19c320f64d2232393535234d644"]] as const) {
+  for (const [k, frames, want] of [["C", 60, "79fe488d507d076abc9d85e69339e6577b29973a4cce3e7a195260071f056357"], ["L", 30, "18d97599b307e87da6b1da2809a3c5449839c19c320f64d2232393535234d644"]] as const) {
     const rig = stressRig(STRESS[k] ?? { size: 0, water: false, moving: 0, effects: 0 }, true); for (let f = 0; f < frames; f += 1) rig.frame(f);
     const [most = 0, , notices] = rig.counts(); assert.ok(most <= 300, `${k} ${most}`); assert.equal(notices, 0); assert.equal(rig.hash(), want, k);
   }
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
index 39232dd..fad337a 100644
--- a/tools/play-stage/combat-demo.ts
+++ b/tools/play-stage/combat-demo.ts
@@ -78,6 +78,8 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     if (immediate) {
       cues.flushImpact(actionId, nowMs, reduce, shakeMode);
     }
+    const dx = Math.sign(target.at.c - actor.at.c) || (actor.facing === "W" ? -1 : 1), dy = Math.sign(target.at.r - actor.at.r);
+    cues.noteMotion(actor.id, { id: target.id, side: target.side, val: target.val, maxVal: target.maxVal, at: { ...target.at }, sprite: "cd:" + target.id, facing: target.facing, alive: target.alive }, dx, dy, nowMs);
     return true;
   };
   const scene = (nowMs: number): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
@@ -86,10 +88,11 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     const sceneUnits: SceneUnit[] = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
     const infoMap = new Map<string, CueUnitInfo>(units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
     const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
-    const standing: Standing[] = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx, oy: u.offset.dy }) }));
+    const standing: Standing[] = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx * tileW, oy: u.offset.dy * tileH }) }));
     const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
-    const overlays: Overlay[] = [...(stagePx === undefined ? [] : [{ band: "fxGround" as const, sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, x: 0, y: 0 }]), ...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
-    return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
+    const overlays: Overlay[] = [...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
+    return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
   };
   return { trigger, reset, scene, cues, pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
 }
```
