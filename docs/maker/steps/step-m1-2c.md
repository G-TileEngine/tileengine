# Step M1-2c r1 — Night light pools, FX_LIGHT caps and lite-tier fallback

**Done means:**
- **Named lite-tier and night-pool constants (Law 12):** `src/runtime/render/fx-light.ts` exports `FX_LIGHT_LITE = { perEffect: 1, onScreen: 2, res: 8 }`, `NIGHT_POOL = { radiusTiles: 2.5, colour: FX_LIGHT.colour }`, and `capLights(world, fx, lite)` (enforcing `FX_LIGHT.onScreen` = 4 in normal mode and `FX_LIGHT_LITE.onScreen` = 2 in lite mode, keeping active FX lights first and filling remaining slots with world pools). `src/runtime/render/index.ts` re-exports them.
- **On-screen and per-effect cap enforcement in render core:**
  - `src/runtime/render/fx-live.ts` uses `FX_LIGHT_LITE.perEffect` (1) and `FX_LIGHT_LITE.onScreen` (2) when `lite` is true (and `FX_LIGHT.perEffect` = 2, `FX_LIGHT.onScreen` = 4 otherwise), keeping the existing `fxLightsOverCap` notice and steady-pop downgrade.
  - `src/runtime/render/light.ts` accepts an optional `lite?: boolean` argument on `createLighting().plan(...)`, enforces `capLights(lights, fx?.lights, isLite)` across combined world + FX lights, and includes `lite` in its memoization key so toggling lite re-plans immediately while steady frames stay cached.
- **Night light pools and lite fallback in Play / Test:**
  - `tools/play-stage/looks.ts` exports `LIGHT_RES_LITE = FX_LIGHT_LITE.res` (8), `isNightLightSource(label)`, and `nightPools(map, manifest, cell)`, deriving warm light pools (centred on each object's footprint, radius `NIGHT_POOL.radiusTiles * Math.min(cell.w, cell.h)`, colour `NIGHT_POOL.colour`) from standing map objects whose asset name, assetId, recipe ref or id matches warm light sources (houses, cottages, buildings, windows, braziers, lanterns, torches, lamps, campfires, hearths, beacons, candles) via `standAll` / `seatOf`, skipping trees, crates and off-map or blocked-over rows.
  - `litPlan(lighting, looks, lit, regime, lite, pools)` merges `pools` **only when `regime === "night"`** (so day, morning and evening stay 100% identical to M1-2b with zero night pool leak), switches resolution from `LIGHT_RES` (4) to `LIGHT_RES_LITE` (8) in lite mode (4x fewer light cells), passes `lite` to `lighting.plan(...)`, and preserves array identity (via a `WeakMap`) so `createLighting` keeps its frame-to-frame cache hit rate.
  - `tools/play-stage/page.ts` computes `pools` once per match when `regime === "night"`, reads `driver.stats.lite` each frame, and passes it into both `link.scene(..., { ..., lite })` and `litPlan(..., lite, pools)`.
- **Tests and floor:** `tests/runtime/render/night-pools.test.ts` (5 tests) covers `capLights`, combined `createLighting().plan` caps & lite cache re-plan, `createFxLive` lite `perEffect` (1) & `onScreen` (2) caps, `nightPools` (including the Demo house at 3,6), and `litPlan` night-only pools & `LIGHT_RES_LITE` fallback; `tests/FLOOR` bumps from `1514` to `1519`.

## Scope & layer rules

- Pure render math stays in `src/runtime/render/`: no DOM, no `window`/`document`, no wall time, no project-loader or host imports (`render-core.test.ts` and `canvas2d.test.ts` purity tests stay green).
- Asset-name matching (`isNightLightSource`) and map-object extraction (`nightPools`) live in `tools/play-stage/looks.ts`, reusing `standAll` (`src/core/grid/`) and `seatOf` (`src/project/read/placed.ts`) just as `tools/play-stage/objects.ts` does.
- Zero schema or version changes; zero new stored fields; no edits to `docs/maker/data/project-format.md` or `tools/maker/`.
- Rule 8 (one statement per line), Law 10 (reader never rewrites stored data), Law 12 (no bare literal right of `??`), and Law 13 (bounded memory; zero per-frame pool allocations) apply.

## Out of scope / do not touch

- Horizon backdrop / sky band hook: M1-2d.
- Uncapped Dev Bench flag, HUD and leak guard: M1-2e.
- `project.settings.effectTier` (Auto / Deluxe / Classic UI): M1-3e.
- Maker UI chrome, Lighting lens, radial wheel, drawers, or `tools/maker/`: unchanged.
- Permanent pins and do-not-touch trees:
  - `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`)
  - `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS` (`cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`)
  - `src/types/core-types.ts` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`)
  - `.dependency-cruiser.cjs` (blob `6fa4688e86cd71b71224138fc0c0657755b19780`)
  - `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, this guide, and `gh-pages`. The M1-2c builder never publishes `gh-pages`.

## Files

| File | Action | Blob |
|---|---|---|
| `src/runtime/render/fx-light.ts` | M | `d3ca770` |
| `src/runtime/render/fx-live.ts` | M | `d66abf8` |
| `src/runtime/render/index.ts` | M | `4a2703d` |
| `src/runtime/render/light.ts` | M | `299af21` |
| `tests/FLOOR` | M | `aa006a0` |
| `tests/runtime/render/night-pools.test.ts` | A | `9c7fb1f` |
| `tools/play-stage/looks.ts` | M | `76923ab` |
| `tools/play-stage/page.ts` | M | `1b91808` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/runtime/render/night-pools.test.ts` (5):
  1. `FX_LIGHT_LITE` (`perEffect: 1, onScreen: 2, res: 8`) and `NIGHT_POOL` constants, and `capLights` enforcing 4 (normal) and 2 (lite) with active FX lights prioritised ahead of world light pools.
  2. `createLighting().plan` capping combined world + FX lights to 4 (normal) and 2 (lite), prioritising FX lights in lite, re-planning on lite toggle, and hitting the memo cache when unchanged.
  3. `createFxLive` in lite mode enforcing both `FX_LIGHT_LITE.perEffect` (1 per effect, emitting `fxLightsOverCap`) and `FX_LIGHT_LITE.onScreen` (2 across multiple effects on screen), with `pop` downgraded to `steady`.
  4. `nightPools` extracting warm pools from standing light sources (including `house-1` / `house-red-32` in `data/templates/demo.tileproj` centred at 4, 6.5 tiles), skipping trees/crates and off-map rows via `standAll`.
  5. `litPlan` applying `pools` only in `"night"` (never in `"day"`, `"morning"`, or `"evening"`), using `LIGHT_RES` (4) in normal mode and `LIGHT_RES_LITE` (8) in lite mode, and preserving `createLighting` plan caching.

## Base

- Build on main `3ab396599f7b47369b817067e5da18feba05afa2` (FLOOR 1514). Current `origin/main` is that commit, a docs-only child of the M1-1k merge. If main has moved only by docs commits, or CoS has pushed the M1-2c kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-2c.md` and cut `step/m1-2c-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `71491791`, tree `47f3a058` on `3ab39659`; full diff)

```diff
diff --git a/src/runtime/render/fx-light.ts b/src/runtime/render/fx-light.ts
index fb2e3d7..d3ca770 100644
--- a/src/runtime/render/fx-light.ts
+++ b/src/runtime/render/fx-light.ts
@@ -54,3 +54,18 @@ export function brightPixels(img: Pixels, ramps: Ramps | undefined): Pixels {
 }
 export const popIsFlash = (tiles: number, tilePx: number): boolean => (Math.PI * (tiles * tilePx) ** 2) / (FX_LIGHT.screenW * FX_LIGHT.screenH) >= FX_LIGHT.flashShare;
 export const popFlashStarts = (steps: readonly LitStep[], tilePx: number, startMs = 0): number[] => steps.flatMap((step) => (lightMode(step) === "pop" && popIsFlash(lightRadius(step.light_radius).tiles, tilePx) ? [startMs + step.at] : []));
+/** M1-2c (Law 12): lite-tier lighting caps and coarser light grid cell size (4x fewer squares). */
+export const FX_LIGHT_LITE = { perEffect: 1, onScreen: 2, res: 8 } as const;
+/** M1-2c (Law 12): default warm night light pool radius (tiles) and warm amber colour. */
+export const NIGHT_POOL = { radiusTiles: 2.5, colour: FX_LIGHT.colour } as const;
+/** M1-2c: enforces FX_LIGHT.onScreen (4 normal, FX_LIGHT_LITE.onScreen = 2 in lite) across FX and world lights, keeping active FX lights first. */
+export function capLights<T>(world: readonly T[], fx?: readonly T[], lite = false): readonly T[] {
+  const cap = lite ? FX_LIGHT_LITE.onScreen : FX_LIGHT.onScreen;
+  const fxList = fx === undefined ? [] : fx;
+  if (world.length + fxList.length <= cap) {
+    return fxList.length === 0 ? world : [...fxList, ...world];
+  }
+  const keepFx = fxList.slice(0, cap);
+  const room = cap - keepFx.length;
+  return room <= 0 ? keepFx : [...keepFx, ...world.slice(0, room)];
+}
diff --git a/src/runtime/render/fx-live.ts b/src/runtime/render/fx-live.ts
index 44d3ac8..d66abf8 100644
--- a/src/runtime/render/fx-live.ts
+++ b/src/runtime/render/fx-live.ts
@@ -2,7 +2,7 @@ import { anchorPx } from "./draw-list.ts";
 import { clipMs, footAt, hash32, instanceOffset } from "./frames.ts";
 import { playerPx, shakeAt, shakeLen, shakePx, stopMs, warp, type Kick, type ShakeSetting } from "./feel.ts";
 import { pieceLook } from "./fx-look.ts";
-import { FX_LIGHT, hitWhiteArg, hitWhiteMs, lightColour, lightMode, lightRadius, litTiles, popIsFlash, rampOf, type Ramps } from "./fx-light.ts";
+import { FX_LIGHT, FX_LIGHT_LITE, hitWhiteArg, hitWhiteMs, lightColour, lightMode, lightRadius, litTiles, popIsFlash, rampOf, type Ramps } from "./fx-light.ts";
 import { FX_BUDGET, PARTICLES, capCounts, particleAt, particleRead, variantSeed } from "./fx-particles.ts";
 import { isTravel, pathAt } from "./fx-path.ts";
 import { clipEvents, clipPoints, frameStart, hitAt, nextChangeMs, ownLight, placeStep, poseMs, startMs, stripNote, viewHitMs, type Box, type FxActor, type FxEvent, type FxNote, type FxPiece, type PointTable } from "./fx-player.ts";
@@ -87,7 +87,7 @@ export function createFxLive(): FxLive {
           if (warn !== null && p.clip !== undefined) { const box = strips.get(p.clip) ?? { ids: new Set<string>(), full: false }; strips.set(p.clip, box); if (!box.full && !box.ids.has(p.sheet.id)) { notes.push(warn); if (box.ids.size < 64) box.ids.add(p.sheet.id); else box.full = true; } }
           const aimed = (p.anchor ?? "caster") === "target" ? target : caster, cell = aimed !== null ? aimed.actor : e.at ?? null, actor = aimed === null ? null : aimed.actor;
           const mode0 = lightMode(p);
-          if (cell === null) { if (mode0 !== "off") { used += 1; if (used > (lite ? 1 : FX_LIGHT.perEffect) && !warned) { notes.push({ code: "fxLightsOverCap", message: e.id }); warned = true; } } continue; }
+          if (cell === null) { if (mode0 !== "off") { used += 1; if (used > (lite ? FX_LIGHT_LITE.perEffect : FX_LIGHT.perEffect) && !warned) { notes.push({ code: "fxLightsOverCap", message: e.id }); warned = true; } } continue; }
           slot.actor = actor; slot.mem = mem; slot.i = i; slot.spawn = p.attach !== "follow"; slot.freeze = !slot.spawn && p.detach === "hit"; slot.pose = pose; slot.hit = hit;
           let placed = placeStep(p, start, drawT, hit, atUnit, footAt(cell.c, cell.r, grid.tileW, grid.tileH), grid.tileW, grid.tileH, grid.stepMs);
           let ang = p.angle; const ac = caster?.actor ?? e.at, bc = target?.actor ?? e.at;
@@ -100,11 +100,11 @@ export function createFxLive(): FxLive {
           if (parts != null && placed !== null) { const seed = hash32(grid.mapSeed, e.id, i, seeded.seed), ramp = rampOf([p.tint_ramp, e.tint_ramp], grid.ramps).ramp, centre = mid(placed, grid.tileW, grid.tileH), band = "kind" in placed ? "fxAir" as const : placed.band === "ui" ? "flash" as const : placed.band; for (let n = 0, nCap = caps.counts[i] ?? 0; n < (lite ? Math.ceil(nCap / 2) : nCap); n += 1) { const dot = particleAt(parts, n, seed, drawT - (start + p.at), ramp, grid.reduce === true, grid.tileW); if (dot !== null) bag.push({ born: start + p.at, ei, si: i, pi: n, dot: { band, x: centre.x + dot.x * scale.k, y: centre.y + dot.y * scale.k, size: dot.size * scale.k, colour: dot.colour, alpha: dot.alpha } }); } }
           else if (placed !== null && drew < FX_BUDGET.effect && fxDraws < FX_BUDGET.total) { drew += 1; fxDraws += 1; const look = pieceLook(p.sheet.fw, p.sheet.fh, p.outline, p.blend, ang, rampOf([p.tint_ramp, e.tint_ramp], grid.ramps).ramp, lite, p.kind === "stamp" ? stamp : null, p.kind === "stamp"); const extra = { ...(look === undefined ? {} : { look }), ...(scale.k > 1 ? { scale: scale.k } : {}), ...(p.blend === "add" ? { op: "add" as const } : {}) }; if ("kind" in placed) standing.push(Object.assign(placed, ownLight(p) ? extra : { sceneLit: true as const, ...extra })); else overlays.push(Object.assign(placed, ownLight(p) ? { selfLit: true as const, ...extra } : extra)); }
           if (mode0 === "off") continue;
-          used += 1; if (used > (lite ? 1 : FX_LIGHT.perEffect)) { if (!warned) { notes.push({ code: "fxLightsOverCap", message: e.id }); warned = true; } continue; }
+          used += 1; if (used > (lite ? FX_LIGHT_LITE.perEffect : FX_LIGHT.perEffect)) { if (!warned) { notes.push({ code: "fxLightsOverCap", message: e.id }); warned = true; } continue; }
           const rad = lightRadius(p.light_radius); if (rad.bad) notes.push({ code: "outOfRange", message: "light_radius" });
           const steady = lite || (grid.flashes === true && mode0 === "pop" && popIsFlash(rad.tiles, FX_LIGHT.flashTilePx)), tiles = litTiles(steady ? "steady" : mode0, rad.tiles, drawT, start + p.at, p.ms), col = lightColour(p, e.tint_ramp, grid.ramps);
           if (col.missing.length > 0 && !rampNoted) { notes.push({ code: "fxRampMissing", message: e.id }); rampNoted = true; }
-          if (!(tiles > 0) || placed === null || want.length >= FX_LIGHT.onScreen) continue;
+          if (!(tiles > 0) || placed === null || want.length >= (lite ? FX_LIGHT_LITE.onScreen : FX_LIGHT.onScreen)) continue;
           const centre = litAt(placed, grid, scale.k); want.push({ x: centre.x, y: centre.y, radius: tiles * grid.tileW, colour: col.colour, keepInDim: true });
         }
         spent[ei] = drew;
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 83b1c6c..4a2703d 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -16,7 +16,7 @@ export { CAST32, CAST_ID, castChunks, castRaster, type CastChunk, type Caster }
 export { BAKE_BUDGET, PLANS_MAX, createWorldMotion, type FrameSource, type ShoreMap, type WorldMotion, type WorldNote } from "./world-motion.ts";
 export { FX_PLAYER, clipEvents, clipPoints, crossed, frameStart, hitAt, nextChangeMs, ownLight, placeStep, pointAt, poseMs, startMs, stripNote, toTick, viewHitMs, type Box, type ClipEvent, type FxActor, type FxEvent, type FxNote, type FxPiece, type PointName, type PointTable, type Pt } from "./fx-player.ts";
 export { FEEL, mergeHolds, playerPx, shakeAt, shakeCam, shakeLen, shakePx, shiver, squashed, steadyUi, stopMs, warp, type Hold, type Kick, type Shake, type ShakeSetting } from "./feel.ts";
-export { FX_LIGHT, HIT_WHITE, brightPixels, cuesSuppressed, hitWhiteArg, hitWhiteMode, hitWhiteMs, lightColour, lightMode, lightRadius, litTiles, popFlashStarts, popIsFlash, rampOf, snapToRamp, type HitWhiteMode, type LightMode, type LitStep, type Ramps } from "./fx-light.ts";
+export { FX_LIGHT, FX_LIGHT_LITE, HIT_WHITE, NIGHT_POOL, brightPixels, capLights, cuesSuppressed, hitWhiteArg, hitWhiteMode, hitWhiteMs, lightColour, lightMode, lightRadius, litTiles, popFlashStarts, popIsFlash, rampOf, snapToRamp, type HitWhiteMode, type LightMode, type LitStep, type Ramps } from "./fx-light.ts";
 export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleRead, type Dot, type ParticleRead } from "./fx-particles.ts";
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
diff --git a/src/runtime/render/light.ts b/src/runtime/render/light.ts
index c41cc4d..299af21 100644
--- a/src/runtime/render/light.ts
+++ b/src/runtime/render/light.ts
@@ -1,3 +1,4 @@
+import { capLights } from "./fx-light.ts";
 import { createSight, openCell, type Blockers } from "./visibility.ts";
 import type { Cam, Fit, Overlay, RenderScene, Sheet, Standing, TileLayer } from "./types.ts";
 
@@ -13,20 +14,21 @@ export function darkness(wash: number, dim: number): number {
   return Math.floor((1 - (1 - aWash) * (1 - Math.min(d, room))) * STEPS);
 }
 
-export function createLighting(): { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit, allDark?: boolean): LightPlan; readonly stats: { plans: number; squares: number; masks: { computed: number } } } { // squares (s34b R-d): squares the light boxes visit, for the bound test
+export function createLighting(): { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit, allDark?: boolean, lite?: boolean): LightPlan; readonly stats: { plans: number; squares: number; masks: { computed: number } } } { // squares (s34b R-d): squares the light boxes visit, for the bound test
   const sight = createSight(), stats = { plans: 0, squares: 0, masks: sight.stats };
-  let prev: { world: LightWorld; lights: readonly Light[]; wash: number; dim: number; res: number; fx?: FxLit; allDark: boolean; plan: LightPlan } | undefined;
+  let prev: { world: LightWorld; lights: readonly Light[]; wash: number; dim: number; res: number; fx?: FxLit; allDark: boolean; lite: boolean; plan: LightPlan } | undefined;
   const rgb = (hex: string | undefined): string => { const m = hex === undefined ? null : /^#([0-9a-f]{6})$/i.exec(hex); if (m === null || m[1] === undefined) return ""; const n = Number.parseInt(m[1], 16); return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; };
   return {
     stats,
-    plan(world, lights, wash, dim, res, fx, allDark) {
+    plan(world, lights, wash, dim, res, fx, allDark, lite) {
       const darken = allDark === true;
-      if (prev !== undefined && prev.world === world && prev.lights === lights && Object.is(prev.wash, wash) && Object.is(prev.dim, dim) && prev.res === res && prev.fx === fx && prev.allDark === darken) return prev.plan;
+      const isLite = lite === true;
+      if (prev !== undefined && prev.world === world && prev.lights === lights && Object.is(prev.wash, wash) && Object.is(prev.dim, dim) && prev.res === res && prev.fx === fx && prev.allDark === darken && prev.lite === isLite) return prev.plan;
       stats.plans += 1;
       const total = darkness(wash, dim), sw = Math.ceil(world.cols * world.tileW / res), sh = Math.ceil(world.rows * world.tileH / res);
       const level = new Uint8Array(sw * sh), dark = new Uint8Array(sw * sh), span = Math.min(world.tileW, world.tileH), blind = !Number.isFinite(wash) || !Number.isFinite(dim);
       dark.fill(Math.round((total * BANDS_OF_LIGHT) / BANDS_OF_LIGHT));
-      const all = fx === undefined ? lights : [...lights, ...fx.lights], names: string[] = [], tint = all.some((l) => rgb(l.colour) !== "") ? new Uint8Array(sw * sh) : undefined;
+      const all = capLights(lights, fx?.lights, isLite), names: string[] = [], tint = all.some((l) => rgb(l.colour) !== "") ? new Uint8Array(sw * sh) : undefined;
       const tone = (colour: string | undefined): number => { const key = rgb(colour); if (key === "") return 0; let i = names.indexOf(key); if (i < 0) { names.push(key); i = names.length - 1; } return i + 1; };
       for (const light of all) {
         if (blind || (dim > 0 && light.keepInDim !== true && (darken || light.fullyDark === true))) continue;
@@ -47,7 +49,7 @@ export function createLighting(): { plan(world: LightWorld, lights: readonly Lig
         }
       }
       const plan: LightPlan = tint === undefined ? { res, w: sw, h: sh, dark, level } : { res, w: sw, h: sh, dark, level, tint, colours: names };
-      prev = { world, lights, wash, dim, res, ...(fx === undefined ? {} : { fx }), allDark: darken, plan };
+      prev = { world, lights, wash, dim, res, ...(fx === undefined ? {} : { fx }), allDark: darken, lite: isLite, plan };
       return plan;
     },
   };
diff --git a/tests/FLOOR b/tests/FLOOR
index 00b89bd..aa006a0 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1514
+1519
diff --git a/tests/runtime/render/night-pools.test.ts b/tests/runtime/render/night-pools.test.ts
new file mode 100644
index 0000000..9c7fb1f
--- /dev/null
+++ b/tests/runtime/render/night-pools.test.ts
@@ -0,0 +1,101 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { FX_LIGHT, FX_LIGHT_LITE, NIGHT_POOL, capLights, createFxLive, createLighting, type FxPiece, type Light, type LightWorld, type LiveFx, type LiveGrid, type LiveUnit, type Sheet } from "../../../src/runtime/render/index.ts";
+import { LIGHT_RES, LIGHT_RES_LITE, isNightLightSource, litPlan, nightPools } from "../../../tools/play-stage/looks.ts";
+
+const world: LightWorld = { cols: 12, rows: 12, tileW: 32, tileH: 32, blocks: new Uint8Array(144) };
+const pt = (c: number, r: number, colour: string = NIGHT_POOL.colour): Light => ({ x: (c + 0.5) * 32, y: (r + 0.5) * 32, radius: 64, colour });
+const cellLevel = (plan: { readonly res: number; readonly w: number; readonly level: Uint8Array }, c: number, r: number): number => {
+  const x = Math.floor(((c + 0.5) * 32) / plan.res);
+  const y = Math.floor(((r + 0.5) * 32) / plan.res);
+  return plan.level[y * plan.w + x] ?? 0;
+};
+
+test("M1-2c: capLights enforces FX_LIGHT.onScreen (4) and FX_LIGHT_LITE.onScreen (2), keeping FX lights first", () => {
+  assert.deepEqual(FX_LIGHT_LITE, { perEffect: 1, onScreen: 2, res: 8 });
+  assert.deepEqual(NIGHT_POOL, { radiusTiles: 2.5, colour: FX_LIGHT.colour });
+  const w = [1, 2, 3, 4, 5];
+  const f = [10, 20, 30];
+  assert.deepEqual(capLights(w), [1, 2, 3, 4]);
+  assert.deepEqual(capLights(w, undefined, true), [1, 2]);
+  assert.deepEqual(capLights(w, f, false), [10, 20, 30, 1]);
+  assert.deepEqual(capLights(w, f, true), [10, 20]);
+  assert.deepEqual(capLights([1, 2], [10], false), [10, 1, 2]);
+  assert.deepEqual(capLights([1, 2], [10], true), [10, 1]);
+});
+
+test("M1-2c: createLighting().plan caps combined world + FX lights to 4 (2 in lite) and re-plans on lite toggle", () => {
+  const L = createLighting();
+  const pools = [pt(1, 1), pt(10, 1), pt(1, 10), pt(10, 10), pt(5, 5)];
+  const normal = L.plan(world, pools, 0.8, 0, LIGHT_RES);
+  assert.ok(cellLevel(normal, 1, 1) > 0);
+  assert.ok(cellLevel(normal, 10, 10) > 0);
+  assert.equal(cellLevel(normal, 5, 5), 0);
+  const lite = L.plan(world, pools, 0.8, 0, LIGHT_RES, undefined, false, true);
+  assert.notEqual(lite, normal);
+  assert.ok(cellLevel(lite, 1, 1) > 0);
+  assert.ok(cellLevel(lite, 10, 1) > 0);
+  assert.equal(cellLevel(lite, 1, 10), 0);
+  assert.equal(cellLevel(lite, 10, 10), 0);
+  assert.equal(L.plan(world, pools, 0.8, 0, LIGHT_RES, undefined, false, true), lite);
+  const withFx = L.plan(world, pools, 0.8, 0, LIGHT_RES, { lights: [pt(5, 5, "#60d0ff")] }, false, true);
+  assert.ok(cellLevel(withFx, 5, 5) > 0);
+  assert.ok(cellLevel(withFx, 1, 1) > 0);
+  assert.equal(cellLevel(withFx, 10, 1), 0);
+});
+
+test("M1-2c: createFxLive enforces FX_LIGHT_LITE perEffect (1) and onScreen (2) caps in lite mode", () => {
+  const sh: Sheet = { id: "spark", columns: 1, fw: 16, fh: 16 };
+  const piece: FxPiece = { kind: "stamp", sheet: sh, at: 0, ms: 300, light_mode: "pop", light_radius: 2 };
+  const mk = (id: string, c: number): LiveFx => ({ id, castMs: 0, caster: id, at: { c, r: 2 }, pieces: [piece, piece] });
+  const live = createFxLive();
+  const grid: LiveGrid = { tileW: 32, tileH: 32, stepMs: 10, mapSeed: 1, lite: true };
+  const units = new Map<string, LiveUnit>([["e1", live.unit({ kind: "unit", sheet: sh, c: 1, r: 2, key: "e1" }, null, undefined, 0, grid)], ["e2", live.unit({ kind: "unit", sheet: sh, c: 4, r: 2, key: "e2" }, null, undefined, 0, grid)], ["e3", live.unit({ kind: "unit", sheet: sh, c: 7, r: 2, key: "e3" }, null, undefined, 0, grid)]]);
+  const atUnit = (id: string): LiveUnit | null => units.get(id) ?? null;
+  const out = live.frame([mk("e1", 1), mk("e2", 4), mk("e3", 7)], atUnit, 0, 250, grid);
+  assert.equal(out.lit.lights.length, FX_LIGHT_LITE.onScreen);
+  assert.equal(out.lit.lights[0]?.radius, 2 * 32);
+  assert.ok(out.notes.some((n) => n.code === "fxLightsOverCap"));
+});
+
+test("M1-2c: nightPools extracts warm pools from standing light sources (including Demo house) and skips trees, crates and off-map rows", () => {
+  assert.equal(isNightLightSource("house-red-32"), true);
+  assert.equal(isNightLightSource("oak-400-32"), false);
+  assert.equal(isNightLightSource("moss-crate@1"), false);
+  const manifest = JSON.parse(readFileSync("data/templates/demo.tileproj/project.json", "utf8")) as unknown;
+  const map = JSON.parse(readFileSync("data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json", "utf8")) as unknown;
+  const demo = nightPools(map, manifest, { w: 32, h: 32 });
+  assert.equal(demo.length, 1);
+  assert.deepEqual(demo[0], { x: 4 * 32, y: 6.5 * 32, radius: NIGHT_POOL.radiusTiles * 32, colour: NIGHT_POOL.colour });
+  const synthetic = nightPools({
+    cols: 6, rows: 6,
+    objects: [
+      { id: "lantern-1", assetId: "a", at: { c: 1, r: 1 }, footprint: { w: 1, h: 1 } },
+      { id: "torch-off", assetId: "a", at: { c: 9, r: 9 }, footprint: { w: 1, h: 1 } },
+      { id: "brazier-2", recipe: { ref: "brazier@1" }, at: { c: 4, r: 4 }, footprint: { w: 1, h: 1 } },
+    ],
+  }, undefined, { w: 32, h: 32 });
+  assert.equal(synthetic.length, 2);
+});
+
+test("M1-2c: litPlan applies night pools only at night, switches to LIGHT_RES_LITE in lite, and preserves plan cache", () => {
+  const L = createLighting();
+  const looks = { light: world, lights: [] as readonly Light[] };
+  const pools = [pt(4, 6)];
+  const emptyFx = { lights: [] as readonly Light[] };
+  for (const r of ["day", "morning", "evening"] as const) {
+    const p = litPlan(L, looks, emptyFx, r, false, pools);
+    assert.equal(cellLevel(p, 4, 6), 0, r);
+    assert.equal(p.res, LIGHT_RES);
+  }
+  const night = litPlan(L, looks, emptyFx, "night", false, pools);
+  assert.ok(cellLevel(night, 4, 6) > 0);
+  assert.equal(night.res, LIGHT_RES);
+  const before = L.stats.plans;
+  assert.equal(litPlan(L, looks, emptyFx, "night", false, pools), night);
+  assert.equal(L.stats.plans, before);
+  const nightLite = litPlan(L, looks, emptyFx, "night", true, pools);
+  assert.equal(nightLite.res, LIGHT_RES_LITE);
+  assert.ok(cellLevel(nightLite, 4, 6) > 0);
+});
diff --git a/tools/play-stage/looks.ts b/tools/play-stage/looks.ts
index 85bbe61..76923ab 100644
--- a/tools/play-stage/looks.ts
+++ b/tools/play-stage/looks.ts
@@ -1,3 +1,6 @@
+import { standAll } from "../../src/core/grid/index.ts";
+import { seatOf } from "../../src/project/read/placed.ts";
+import { FX_LIGHT_LITE, NIGHT_POOL } from "../../src/runtime/render/fx-light.ts";
 import { LIGHTING_DEFAULT, type Lighting } from "../../src/runtime/render/sun.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { FxLit, Light, LightPlan, LightWorld } from "../../src/runtime/render/light.ts";
@@ -11,7 +14,7 @@ export const DEMO_LOOKS: Looks = { canopy: [[4, 1], [5, 1], [5, 2]], braziers: [
 
 export const WATER_RAMP = ["#1b3a5c", "#2a5d8a", "#4f8fc0", "#cfe8f5"] as const;
 export const FLAME_RAMP = ["#b8401c", "#e8762a", "#f6c04a"] as const;
-export const WASH = 0.5, LIGHT_RES = 4;
+export const WASH = 0.5, LIGHT_RES = 4, LIGHT_RES_LITE = FX_LIGHT_LITE.res;
 /** Law 12 (step-f6b): the colour chips' ramps, one table for Test and the maker's effect preview: Test's own water and fire, the CEO-approved btf-ashroad@3 effect ramps (16 Nov) for frost, holy and venom, and the ART2 pack palette for grass, dirt and stone. rock and bloom have none. */
 export const CHIP_RAMPS: Readonly<Record<string, readonly string[]>> = { grass: palette.ramps.grass, dirt: palette.ramps.dirt, stone: palette.ramps.stone, water: [...WATER_RAMP], fire: [...FLAME_RAMP], frost: SWATCH.styles["btf-ashroad@3"].frost, holy: SWATCH.styles["btf-ashroad@3"].holy, venom: SWATCH.styles["btf-ashroad@3"].venom };
 export const animId = (id: string): string => `play:anim:${id}`;
@@ -29,9 +32,29 @@ export function frameOf(px: Pixels, f: number, fw: number, fh: number): Pixels {
 }
 export const sourceOf = (own: (id: string) => Pixels | undefined): FrameSource => (id, f, fw, fh) => { const px = own(id); return px === undefined ? undefined : frameOf(px, f, fw, fh); };
 export const picturesOf = (own: (id: string) => Pixels | undefined, link: { pixels(id: string): Pixels | undefined }): ((id: string) => Pixels | undefined) => (id) => own(id) ?? link.pixels(id);
-/** M1-2b: the night wash strength per regime (the light plan's wash, 0 to 1). Day, morning and evening keep today's WASH; night deepens it. Night light pools and the lite fallback are M1-2c. */
+/** M1-2b/M1-2c: the night wash strength per regime (the light plan's wash, 0 to 1). Day, morning and evening keep today's WASH; night deepens it and adds warm light pools within FX_LIGHT caps and the lite fallback. */
 export const REGIME_WASH: Readonly<Record<Lighting, number>> = { day: WASH, morning: WASH, evening: WASH, night: 0.8 };
-export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit, regime: Lighting = LIGHTING_DEFAULT): LightPlan => lighting.plan(looks.light, looks.lights, REGIME_WASH[regime], 0, LIGHT_RES, lit);
+const NO_POOLS: readonly Light[] = [];
+const mergedPools = new WeakMap<readonly Light[], WeakMap<readonly Light[], readonly Light[]>>();
+function combinePools(base: readonly Light[], extra: readonly Light[]): readonly Light[] {
+  if (base.length === 0) return extra;
+  if (extra.length === 0) return base;
+  let byExtra = mergedPools.get(base);
+  if (byExtra === undefined) {
+    byExtra = new WeakMap();
+    mergedPools.set(base, byExtra);
+  }
+  let hit = byExtra.get(extra);
+  if (hit === undefined) {
+    hit = [...base, ...extra];
+    byExtra.set(extra, hit);
+  }
+  return hit;
+}
+export function litPlan(lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit, allDark?: boolean, lite?: boolean): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit, regime: Lighting = LIGHTING_DEFAULT, lite = false, pools: readonly Light[] = NO_POOLS): LightPlan {
+  const worldLights = regime === "night" ? combinePools(looks.lights, pools) : looks.lights;
+  return lighting.plan(looks.light, worldLights, REGIME_WASH[regime], 0, lite ? LIGHT_RES_LITE : LIGHT_RES, lit, false, lite);
+}
 type Size = { readonly w: number; readonly h: number };
 const BASE: Size = { w: TILE, h: TILE };
 export const unitAsset = (id: string, cell: Size = BASE): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: cell.w, fh: cell.h }, clips: [{ name: "idle", frames: [0, 1] }] });
@@ -85,3 +108,36 @@ export function nightSwap(manifest: unknown): Map<string, string> {
   }
   return out;
 }
+const NIGHT_POOL_MATCH = /\b(house|cottage|barn|inn|tavern|shop|storefront|window|brazier|lantern|torch|lamp|campfire|hearth|beacon|candle)\b/i;
+/** M1-2c: true when a placed object's asset name, recipe ref or id names a warm night light source. */
+export const isNightLightSource = (label: string): boolean => NIGHT_POOL_MATCH.test(label);
+const wholeNum = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const assetNameOf = (manifest: unknown, id: unknown): string => {
+  const bag = isObj(manifest) && isObj(manifest["project"]) && isObj(manifest["project"]["assets"]) ? manifest["project"]["assets"] : {};
+  const meta = typeof id === "string" && Object.hasOwn(bag, id) ? bag[id] : undefined;
+  return isObj(meta) && typeof meta["name"] === "string" ? meta["name"] : "";
+};
+/** M1-2c: warm night light pools derived from standing map objects (windows, houses, lanterns, braziers, torches) via the same standAll rule as objectsOf. */
+export function nightPools(map: unknown, manifest?: unknown, cell: Size = BASE): readonly Light[] {
+  const doc = isObj(map) ? map : {};
+  const list: unknown[] = Array.isArray(doc["objects"]) ? doc["objects"] : [];
+  const cols = wholeNum(doc["cols"]) ? doc["cols"] : 0;
+  const rows = wholeNum(doc["rows"]) ? doc["rows"] : 0;
+  const seats = list.map(seatOf);
+  const radius = NIGHT_POOL.radiusTiles * Math.min(cell.w, cell.h);
+  const out: Light[] = [];
+  standAll(seats, cols, rows).forEach((stand, i) => {
+    const item = list[i];
+    const seat = seats[i];
+    if (stand.code !== null || !isObj(item) || seat === undefined) return;
+    const assetId = typeof item["assetId"] === "string" ? item["assetId"] : "";
+    const recipeRef = isObj(item["recipe"]) && typeof item["recipe"]["ref"] === "string" ? item["recipe"]["ref"] : "";
+    const id = typeof item["id"] === "string" ? item["id"] : "";
+    const label = [assetNameOf(manifest, assetId), assetId, recipeRef, id].join(" ");
+    if (!isNightLightSource(label)) return;
+    const fw = seat.footprint === undefined ? 1 : seat.footprint.w;
+    const fh = seat.footprint === undefined ? 1 : seat.footprint.h;
+    out.push({ x: (seat.at.c + fw / 2) * cell.w, y: (seat.at.r + fh / 2) * cell.h, radius, colour: NIGHT_POOL.colour });
+  });
+  return out;
+}
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 9cee499..1b91808 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -10,7 +10,7 @@ import { boardBox, fit } from "./board.ts";
 import { picturesFor } from "./art.ts";
 import { centreOn, clamp, createCam, floorS, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
 import { createHud, XP_H } from "./hud.ts";
-import { litPlan, nightSwap, picturesOf, sourceOf } from "./looks.ts";
+import { litPlan, nightPools, nightSwap, picturesOf, sourceOf } from "./looks.ts";
 import { createMatch, DEFAULT_SPELL_REACH } from "./match.ts";
 import { arriveIn, openBundled, openProject } from "./project.ts";
 import { PROJECT } from "./game.ts";
@@ -31,7 +31,7 @@ clip.style.background = CLEAR;
 Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
 const match = createMatch(docs);
 /** M1-2b: this stage's time of day, stage.lighting then project.settings.lighting then "day" (r47). */
-const regime = lightingOf(docs.manifest, docs.stage), moon = createMoonlit(), night = regime === "night" ? nightSwap(docs.manifest) : new Map<string, string>();
+const regime = lightingOf(docs.manifest, docs.stage), moon = createMoonlit(), night = regime === "night" ? nightSwap(docs.manifest) : new Map<string, string>(), pools = regime === "night" ? nightPools(docs.map, docs.manifest, match.cell) : [];
 const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
 const sheets = new Map<string, OffscreenCanvas>(), alphas = new Map<string, Pixels>(), misses: string[] = [];
 type BackSheet = { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
@@ -67,8 +67,9 @@ const driver = createDriver({
     const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
     if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
     const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
-    const day = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs }), base = night.size === 0 ? day : moon(day, night), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
-    return { scene, lights: litPlan(lighting, match.looks, link.lit, regime), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
+    const lite = driver.stats.lite;
+    const day = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs, lite }), base = night.size === 0 ? day : moon(day, night), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
+    return { scene, lights: litPlan(lighting, match.looks, link.lit, regime, lite, pools), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
   },
 });
 const keep = (id: string, file: string, read = false) => (bmp: Bitmap): void => {
```

## Verification

- `npm run green`: 1519 pass, 0 fail (FLOOR 1519); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations (202 modules, 572 dependencies); `eslint` 0 warnings/errors; root & tools `tsc` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 3ab39659`: 213 changed lines (+194 -19), well under the 350 target and 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1519 pass, 0 fail, 0 leftovers.
- b2s smoke (`CHROME=/usr/bin/google-chrome`) on non-zero ports (18423 and 18433): 37 ok, 0 FAIL (`SMOKE PASS`); GL equals JS reference worst 1; HUD diff 0 px; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` (`cb9e37b4`) unchanged.
- Live headless Chrome, touch, built Maker + Test at 390x844 and 360x800:
  - Maker Lighting lens -> Night -> Test renders Night regime with visible GL pane, 0 overflow, 0 console/page errors; toggling `__driver.lite("on")` -> `true` and `__driver.lite("off")` -> `false` switches lite fallback cleanly without errors; Back to maker -> Day -> Test produces distinct Day output (no night pool leak) with 0 console/page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` sha256 `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`.
