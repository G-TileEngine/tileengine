# Step H4a r1 — Combat → Free Roam "Afterglow", Free Roam D-pad + Tap-to-Move, and `||` Pause/Settings Sheet

**Done means:** on `?preset=combat-demo`, clearing wave 1 and tapping `END` still starts wave 2 (`W2/2`), and when the final enemy of the final wave (`W2/2`) falls and `READY` playback has finished, the stage shows a brief **`AREA CLEAR`** beat (named constant `ROAM_DEFAULTS.areaClearMs` = `800 ms`, timed on the one engine clock, still shown with `prefers-reduced-motion`), then the Combat skill deck, `END`/`READY`, queue/picker/WIRE trays and the bottom-left orbs slide out (CSS transition, none under `prefers-reduced-motion`) and the **Free Roam HUD** slides in: the top-left portrait plate swaps the `CTR` pips (and companion badge) for calm **`HP` + `ULT`** bars (ruby `HP` fill, purple-to-cyan `ULT` fill, portrait kept), and the top-right pill flips `W1/2 | 2X | ||` → **`ROAM | ||`** (`2X` hidden, `||` stays `||` and `≥44×44 CSS px`). In Free Roam the bottom-left **4-button D-pad** (`#roam-dpad.h4a`, `46×46 CSS px` per arm, Style B dark/gold chrome) is visible (hidden in Combat); each arm tap glides the actor one tile in that direction (rows `≥1`, inside the grid, never onto an alive unit), and **tap-to-move** works too: tapping an empty walkable tile shows the cyan tile reticle + step path and glides the actor there along `findAutoWalkPath` (reusing `clientToStageTile`), with new movement ignored while a glide is running. `?readonly=1` blocks D-pad and tap movement. Tapping `||` in **both** Combat and Free Roam pauses the clock and opens a mobile-safe **Pause/Settings sheet** (`PAUSED`) with `ENTER FULLSCREEN` / `EXIT FULLSCREEN`, the `AUTO-FULLSCREEN ON FIRST TAP: OFF/ON` toggle (when ON, the next stage tap attempts `requestFullscreen()` once), a non-interactive `QTE Choice Bar — Coming in Q4` slot row, and `RESUME`; `RESUME`, `Escape`, or a tap on the dim backdrop closes it and resumes the clock, and the HUD + D-pad are hidden behind the sheet. When `document.fullscreenEnabled` is not true, the API is missing, or `requestFullscreen()`/`exitFullscreen()` rejects, nothing throws and the sheet shows the calm inline status `Fullscreen unavailable in this browser`, with `0` console/page errors and `0` unhandled rejections. Every visible `<button>` in Combat, Free Roam (4 D-pad arms `≥46×46`, `||`) and the Pause/Settings sheet holds `≥44×44 CSS px` with `0` pairwise overlap and `0` viewport overflow on both `360×800` and `390×844`. The passage (`>>`/`<<`), generic `Interactable` contract, futuristic Loot Crate and bottom-right `INTERACT` pad stay deferred to `H4b`. Editor stays on calm `r62`, zero `src/sim/` or `src/core/` edits, zero schema bumps, and all H1/H2/H3/H3b framing, Roam D-pad and Maker tests stay green.

Trial size: `320` counted lines (`+304 -16`), within the `320` target (hard cap `400`).

## What this step adds

1. **Pure Afterglow, Free Roam and Pause logic (`tools/play-stage/roam-afterglow.ts`, DOM-free so root tests can import it).**
   - `StagePhase` (`"combat" | "area-clear" | "roam"`), `ROAM_DEFAULTS` (Law 12 named defaults: `areaClearMs: 800`, `roamStepMs: 150`, `finalWave: 2`, `dpadArmPx: 46`, sheet sizes), `advancePhase(phase, wave, foesAlive, nowMs, clearAtMs)` (combat → area-clear only on the final wave with no foes alive, then → roam after `800 ms`).
   - `roamHudView(hp, maxHp, ult)` (wave label `ROAM`, `HP` + `ULT` bar resources), `roamStep` (D-pad bounds + alive-unit block), `roamTapPath` (range-`0` `findAutoWalkPath` onto an empty tile), `roamWalkPose` (smooth glide fraction along the path).
   - `PauseState` + `pauseReduce`, and `requestStageFullscreen(doc, enter)` which never throws and resolves to `null` or `FULLSCREEN_UNAVAILABLE`.
   - `planRoamDpadLayout` and `planPauseSheetLayout` for the mobile geometry checks.
2. **Afterglow DOM (`tools/play-stage/roam-ui.ts`).**
   - `createRoamUi(callbacks)` mounts the `AREA CLEAR` banner, the Free Roam D-pad (46 px arms, slide-in animation, none under reduced motion) and the `#pause-layer` / `#pause-sheet` Pause/Settings sheet; while the sheet is open it hides `#combat-hud` and the D-pad.
3. **Free Roam glide on the stage (`tools/play-stage/combat-demo.ts`).**
   - `startRoamWalk(path, nowMs, stepMs)` and `roamWalking(nowMs)`; the scene draws the actor gliding between tiles, plus the cyan reticle and step path, and clears them when the glide ends (reduced motion snaps).
4. **Combat HUD touches (`tools/play-stage/combat-hud.ts`).**
   - Bar fills carry their tone class so the Free Roam `HP` bar is ruby; `#combat-hud.roam` slides out the Combat-only parts.
5. **Combat Demo wiring (`tools/play-stage/page.ts`).**
   - Tracks `phase`, starts `AREA CLEAR` after playback ends on the final wave, switches the HUD to the Free Roam view and shows the D-pad; `||` opens the Pause sheet (pauses the clock) instead of toggling pause; routes canvas taps in Free Roam to tap-to-move; `END` no longer resets the room once the final wave is cleared; auto-fullscreen runs once on the next stage tap.

## Scope and layer rules

- Play/Test-side only (`tools/play-stage/`, `tests/runtime/`, `tests/FLOOR`); the maker editor stays on calm `r62`.
- Zero `src/sim/`, `src/core/`, `src/types/`, `src/art/`, or `tools/maker/` edits; zero schema bumps.
- One clock: the `AREA CLEAR` beat, the Free Roam glide and playback all use `clock.now()` inside the driver's `view()`. Zero `setTimeout` chains or second clocks.
- Law 12 named defaults, Rule 8 one statement per line (including tests), zero `kind ===` added in `tools/play-stage/`.

## Out of scope / do not touch

- Deferred to `H4b`: passage (`>>`/`<<`), generic `Interactable` contract, futuristic Loot Crate, bottom-right `INTERACT` pad.
- `?preset=roam-demo` keeps the H1 `#roam-dpad` (`44×44`) unchanged.
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `tools/maker/`, `src/editor/`, `tools/export/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `6ad20cc` | `5882485` |
| `tests/runtime/h4a-roam-pause.test.ts` | A | — | `b53e245` |
| `tools/play-stage/combat-demo.ts` | M | `c52864e` | `ef1480f` |
| `tools/play-stage/combat-hud.ts` | M | `0ca7876` | `51cea9a` |
| `tools/play-stage/page.ts` | M | `10ecdcc` | `d2466ac` |
| `tools/play-stage/roam-afterglow.ts` | A | — | `e30e6df` |
| `tools/play-stage/roam-ui.ts` | A | — | `f96c182` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/h4a-roam-pause.test.ts` (4 tests). `tests/FLOOR` goes from `1581` to `1585`.
  1. `advancePhase`: wave 1 cleared stays `combat`; final wave with a foe alive stays `combat`; final wave cleared enters `area-clear`, stays there at `799 ms` and reaches `roam` at `800 ms`; `roamHudView` returns `ROAM` with `HP` + `ULT` and no `CTR`.
  2. `roamStep` moves one tile and rejects edges, row `0` and alive units; `roamTapPath` returns the walk path onto an empty tile and `null` for occupied, own or row-`0` tiles; `roamWalkPose` gives the halfway glide and the finished pose.
  3. `pauseReduce` open/close, auto-fullscreen arm/use, and fallback status; `requestStageFullscreen` returns the fallback (never throws) when the API is missing, disabled, or rejects, and `null` on success.
  4. `planRoamDpadLayout` arms `≥46×46` and the Pause/Settings buttons `≥44×44`, with `0` pairwise overlap and `0` viewport overflow on `360×800` and `390×844`.

## Gates

- Environment: `export TMPDIR=/tmp`
- `npm run green`: exit 0, `1585` pass, `0` fail, `FLOOR 1585`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `320` counted lines as the target (`350` max target), `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live phone-size check at `360×800` DPR 3, `360×800` DPR 1, and `390×844` DPR 3: `?preset=combat-demo` starts with the D-pad hidden and `W1/2 | 1X | ||`; `||` opens the Pause/Settings sheet (Fullscreen toggle, Auto-Fullscreen toggle, QTE slot, `RESUME`), sheet buttons `≥44×44`, `0` overlap/overflow, and closing with `Escape` restores the Combat HUD; with fullscreen disabled or `requestFullscreen()` rejecting, the sheet shows `Fullscreen unavailable in this browser` with `0` errors; after wave 2 is cleared by real taps, `AREA CLEAR` shows for about `800 ms`, then Free Roam shows `ROAM | ||`, `HP` + `ULT` with no `CTR` pips, no deck or orbs, and the 4-arm D-pad (`46×46`); D-pad taps and an empty-tile tap move the actor, and the D-pad stops at the edge; `||` in Free Roam opens and closes the sheet; `0.0 px` HUD delta during Combat playback; `IAIDO [A]` → `WIRE` → `READY` still works; `?readonly=1`, `?preset=roam-demo` and `?frame=vertical` unchanged; `0` console/page errors, `0` `readPixels`.

## Base

- Build on main `f90b08bc67205e4fdc4e6a9a8e1049fbae9e646f` (`FLOOR 1581`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h4a.md`. Never build on a later main that has other work.
- Branch `step/h4a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `5bc78668` on `f90b08bc`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 6ad20cc..5882485 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1581
+1585
diff --git a/tests/runtime/h4a-roam-pause.test.ts b/tests/runtime/h4a-roam-pause.test.ts
new file mode 100644
index 0000000..b53e245
--- /dev/null
+++ b/tests/runtime/h4a-roam-pause.test.ts
@@ -0,0 +1,62 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { FULLSCREEN_UNAVAILABLE, PAUSE_CLOSED, advancePhase, pauseReduce, planPauseSheetLayout, planRoamDpadLayout, requestStageFullscreen, roamHudView, roamStep, roamTapPath, roamWalkPose } from "../../tools/play-stage/roam-afterglow.ts";
+import { planCombatHudLayout, type HudRect } from "../../tools/play-stage/combat-hud-model.ts";
+
+const overlaps = (a: HudRect, b: HudRect): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
+const inside = (b: HudRect, w: number, h: number): boolean => b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h;
+
+describe("H4a Afterglow Free Roam, D-pad and Pause/Settings sheet", () => {
+  it("moves combat -> AREA CLEAR (800 ms) -> roam only once the final wave is cleared", () => {
+    assert.deepEqual(advancePhase("combat", 1, 0, 1000, 0), { phase: "combat", clearAtMs: 0 });
+    assert.deepEqual(advancePhase("combat", 2, 1, 1000, 0), { phase: "combat", clearAtMs: 0 });
+    const clear = advancePhase("combat", 2, 0, 1000, 0);
+    assert.deepEqual(clear, { phase: "area-clear", clearAtMs: 1000 });
+    assert.equal(advancePhase(clear.phase, 2, 0, 1799, clear.clearAtMs).phase, "area-clear");
+    assert.equal(advancePhase(clear.phase, 2, 0, 1800, clear.clearAtMs).phase, "roam");
+    assert.equal(advancePhase("roam", 2, 0, 9000, 1000).phase, "roam");
+    const view = roamHudView(120, 120, 0);
+    assert.deepEqual([view.waveLabel, view.resources.map((r) => r.label), view.resources.some((r) => r.id === "ctr")], ["ROAM", ["HP", "ULT"], false]);
+  });
+  it("steps the Free Roam D-pad within bounds and off alive units, and paths tap-to-move onto empty tiles", () => {
+    const blocked = [{ c: 2, r: 4 }];
+    assert.deepEqual([roamStep({ c: 1, r: 3 }, 1, 0, 8, 6, blocked), roamStep({ c: 1, r: 3 }, 1, 1, 8, 6, blocked), roamStep({ c: 0, r: 3 }, -1, 0, 8, 6, blocked), roamStep({ c: 1, r: 1 }, 0, -1, 8, 6, blocked), roamStep({ c: 7, r: 5 }, 0, 1, 8, 6, blocked)], [{ c: 2, r: 3 }, null, null, null, null]);
+    assert.deepEqual(roamTapPath({ c: 1, r: 3 }, { c: 4, r: 4 }, 8, 6, blocked), [{ c: 1, r: 3 }, { c: 2, r: 3 }, { c: 3, r: 3 }, { c: 4, r: 3 }, { c: 4, r: 4 }]);
+    assert.deepEqual([roamTapPath({ c: 1, r: 3 }, { c: 2, r: 4 }, 8, 6, blocked), roamTapPath({ c: 1, r: 3 }, { c: 1, r: 3 }, 8, 6, blocked), roamTapPath({ c: 1, r: 3 }, { c: 3, r: 0 }, 8, 6, blocked)], [null, null, null]);
+    const walk = { path: [{ c: 1, r: 3 }, { c: 2, r: 3 }, { c: 3, r: 3 }], startMs: 0, stepMs: 150 };
+    assert.deepEqual([roamWalkPose(walk, 75), roamWalkPose(walk, 300)], [{ from: { c: 1, r: 3 }, to: { c: 2, r: 3 }, frac: 0.5, done: false }, { from: { c: 3, r: 3 }, to: { c: 3, r: 3 }, frac: 0, done: true }]);
+  });
+  it("tracks the Pause/Settings sheet and falls back calmly when fullscreen is missing or rejects", async () => {
+    const open = pauseReduce(PAUSE_CLOSED, "open");
+    assert.deepEqual([open.open, pauseReduce(open, "close").open], [true, false]);
+    const armed = pauseReduce(open, "toggle-auto");
+    assert.deepEqual([armed.autoFs, armed.armed, pauseReduce(armed, "auto-used").armed, pauseReduce(armed, "toggle-auto").armed], [true, true, false, false]);
+    assert.equal(pauseReduce(open, "fs-failed").status, FULLSCREEN_UNAVAILABLE);
+    assert.equal(pauseReduce(pauseReduce(open, "fs-failed"), "fs-ok").status, null);
+    assert.equal(await requestStageFullscreen({ documentElement: {} }, true), FULLSCREEN_UNAVAILABLE);
+    assert.equal(await requestStageFullscreen({ fullscreenEnabled: false, documentElement: { requestFullscreen: () => Promise.resolve() } }, true), FULLSCREEN_UNAVAILABLE);
+    assert.equal(await requestStageFullscreen({ fullscreenEnabled: true, documentElement: { requestFullscreen: () => Promise.reject(new Error("denied")) } }, true), FULLSCREEN_UNAVAILABLE);
+    let calls = 0;
+    assert.equal(await requestStageFullscreen({ fullscreenEnabled: true, documentElement: { requestFullscreen: () => ((calls += 1), Promise.resolve()) } }, true), null);
+    assert.equal(await requestStageFullscreen({ fullscreenEnabled: true, fullscreenElement: {}, documentElement: {}, exitFullscreen: () => Promise.reject(new Error("x")) }, false), FULLSCREEN_UNAVAILABLE);
+    assert.equal(calls, 1);
+  });
+  it("keeps Free Roam D-pad arms >= 46x46 and Pause/Settings buttons >= 44x44 with 0 overlap and 0 overflow", () => {
+    for (const [w, h] of [[360, 800], [390, 844]] as const) {
+      const dpad = planRoamDpadLayout(w, h), pauseBtn = planCombatHudLayout(w, h).buttons.filter((b) => b.id === "pause"), sheet = planPauseSheetLayout(w, h);
+      assert.equal(dpad.arms.length, 4);
+      for (const arm of dpad.arms) {
+        assert.ok(arm.w >= 46 && arm.h >= 46 && inside(arm, w, h));
+      }
+      const roamBoxes = [...dpad.arms, ...pauseBtn];
+      for (const b of pauseBtn) assert.ok(b.w >= 44 && b.h >= 44);
+      for (const b of sheet.buttons) assert.ok(b.w >= 44 && b.h >= 44 && inside(b, w, h));
+      assert.ok(inside(sheet.sheet, w, h) && inside(dpad.pad, w, h));
+      for (const boxes of [roamBoxes, [...sheet.buttons, sheet.qteSlot]]) {
+        for (const [i, a] of boxes.entries()) {
+          for (const b of boxes.slice(i + 1)) assert.equal(overlaps(a, b), false);
+        }
+      }
+    }
+  });
+});
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
index c52864e..ef1480f 100644
--- a/tools/play-stage/combat-demo.ts
+++ b/tools/play-stage/combat-demo.ts
@@ -3,6 +3,7 @@ import { createCombatCues, type CueUnitInfo } from "../../src/runtime/scene/comb
 import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
 import { STAGE_FRAME, createFrameCache, type StageFrame } from "./stage-frame.ts";
 import { wireBeamTiles, type GridPos, type WireOrient } from "./combat-queue.ts";
+import { roamWalkPose, type RoamWalk } from "./roam-afterglow.ts";
 export type DemoMoveId = "tripwire" | "iaido" | "dash-through" | "crit-ko" | "execution";
 export type DemoUnitSpec = { readonly id: string; readonly name: string; readonly side: "me" | "foe"; readonly control: "player" | "ai"; readonly role: "mc" | "ally" | "elite"; readonly at: { readonly c: number; readonly r: number }; readonly facing: SceneUnit["facing"]; readonly val: number; readonly maxVal: number };
 export type DemoMoveSpec = { readonly id: DemoMoveId; readonly label: string; readonly actor: string; readonly target: string; readonly amount: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs: number; readonly crit: boolean; readonly shake: number; readonly shakeDir: ShakeDir; readonly inkFlash: boolean; readonly dashTo?: { readonly c: number; readonly r: number }; readonly setsTrap?: boolean; readonly clearsTrap?: boolean };
@@ -141,13 +142,24 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     cues.noteMotion(actor.id, { id: target.id, side: target.side, val: target.val, maxVal: target.maxVal, at: { ...target.at }, sprite: "cd:" + target.id, facing: target.facing, alive: target.alive }, dx, dy, nowMs);
     return true;
   };
+  let walk: RoamWalk | null = null, walkTarget: GridPos | null = null;
   const scene = (nowMs: number, frame?: StageFrame): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
     cues.tick(nowMs, reduce, shakeMode);
     const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
+    const pose = walk === null ? null : roamWalkPose(walk, nowMs);
+    if (walk !== null && pose !== null && pose.done) {
+      walk = null;
+      walkTarget = null;
+    }
     const sceneUnits: SceneUnit[] = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
     const infoMap = new Map<string, CueUnitInfo>(units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
     const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
-    const standing: Standing[] = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx * tileW, oy: u.offset.dy * tileH }) }));
+    const glide = pose !== null && !pose.done ? pose : null;
+    const standing: Standing[] = cuUnits.map((u): Standing => {
+      const g = glide !== null && u.id === "arbiter" ? glide : null, c = g === null ? u.at.c : g.from.c, r = g === null ? u.at.r : g.from.r;
+      const ox = (u.offset === null ? 0 : u.offset.dx) + (g === null ? 0 : (g.to.c - g.from.c) * g.frac), oy = (u.offset === null ? 0 : u.offset.dy) + (g === null ? 0 : (g.to.r - g.from.r) * g.frac);
+      return { kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c, r, flipX: u.facing === "W", ...(ox === 0 && oy === 0 ? {} : { ox: ox * tileW, oy: oy * tileH }) };
+    });
     const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
     const frameLayers: Overlay[] = [];
     if (frame !== undefined) {
@@ -172,8 +184,9 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
       ...pv.path.map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
       ...units.filter((u) => u.alive && pv.targetIds.includes(u.id)).map((u): Overlay => ({ band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: u.at.c * tileW, y: u.at.r * tileH })),
     ];
+    const roamLayers: Overlay[] = walkTarget === null ? [] : [...(walk === null ? [] : walk.path.slice(1).map((q): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: q.c * tileW, y: q.r * tileH }))), { band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: walkTarget.c * tileW, y: walkTarget.r * tileH }];
     const trapLayers: Overlay[] = trapAt === null ? [] : wireBeamTiles(trapAt, trapOrient, cols, rows).map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-" + trapOrient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH }));
-    const overlays: Overlay[] = [...frameLayers, ...wirePreview, ...previewLayers, ...trapLayers, ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    const overlays: Overlay[] = [...frameLayers, ...wirePreview, ...previewLayers, ...trapLayers, ...roamLayers, ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
     const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
     return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
   };
@@ -199,8 +212,18 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     focus = (Math.min(...live.map((it) => it.at.c)) + Math.max(...live.map((it) => it.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
     return true;
   };
+  const startRoamWalk = (path: readonly GridPos[], nowMs: number, stepMs: number): void => {
+    const lead = units.find((u) => u.id === "arbiter" && u.alive), end = path[path.length - 1];
+    if (lead === undefined || end === undefined || path.length < 2) return;
+    walk = { path: path.map((q) => ({ ...q })), startMs: nowMs, stepMs: reduce ? 1 : stepMs };
+    walkTarget = { ...end };
+    lead.facing = end.c < lead.at.c ? "W" : end.c > lead.at.c ? "E" : lead.facing;
+    lead.at = { ...end };
+    focus = (lead.at.c + STAGE_FRAME.half) * COMBAT_DEMO_STAGE.tileW;
+  };
+  const roamWalking = (nowMs: number): boolean => walk !== null && !roamWalkPose(walk, nowMs).done;
   const setPreview = (next: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null): void => {
     preview = next;
   };
-  return { trigger, placeWire, moveUnit, stepRoam, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
+  return { trigger, placeWire, moveUnit, stepRoam, startRoamWalk, roamWalking, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
 }
diff --git a/tools/play-stage/combat-hud.ts b/tools/play-stage/combat-hud.ts
index 0ca7876..51cea9a 100644
--- a/tools/play-stage/combat-hud.ts
+++ b/tools/play-stage/combat-hud.ts
@@ -140,7 +140,7 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
       gauges.append(row);
     }
     for (const bar of model.bars) {
-      const row = mk("div", { className: "ch-row" }), box = mk("div", { className: "ch-bar" }), fill = mk("div", { className: "ch-bar-fill" });
+      const row = mk("div", { className: "ch-row" }), box = mk("div", { className: "ch-bar" }), fill = mk("div", { className: "ch-bar-fill " + bar.tone });
       fill.style.width = pct(bar.value, bar.max);
       box.append(fill);
       row.append(mk("span", { className: "ch-lbl ch-ult-lbl", textContent: bar.label }), box);
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 10ecdcc..d2466ac 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -22,6 +22,8 @@ import { createCombatHud } from "./combat-hud.ts";
 import { HUD_DEFAULTS, type CombatHudState } from "./combat-hud-model.ts";
 import { DEMO_QUEUE_SKILLS, MOVE_SKILL_SPEC, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, legalWireTiles, pickDefaultWireTile, previewQueue, type GridPos, type QueuedAction, type QueueUnit, type WireOrient } from "./combat-queue.ts";
 import { createDpad } from "./dpad.ts";
+import { PAUSE_CLOSED, ROAM_DEFAULTS, advancePhase, pauseReduce, requestStageFullscreen, roamHudView, roamStep, roamTapPath, type PauseState, type StagePhase } from "./roam-afterglow.ts";
+import { createRoamUi } from "./roam-ui.ts";
 import { clientToStageTile, planStageFrame, type FramePreference, type StageFrame } from "./stage-frame.ts";
 import { DEV } from "./dev.ts"; // dev-only
 
@@ -241,13 +243,14 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
   }
   const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr")), badges = ["A", "B", "C", "D"], hazards: readonly GridPos[] = [], playback = createQueuePlayback();
   const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0", readOnly = q.get("readonly") === "1";
+  let phase: StagePhase = "combat", clearAtMs = 0, pause: PauseState = PAUSE_CLOSED;
   let aura = 60, ult = 75, ctr = maxCtr, wave = 1, qSeq = 0, pickingSkill: string | null = null, wireState: { tile: GridPos | null; orient: WireOrient } | null = null, queue: QueuedAction[] = [];
   const liveUnits = (): QueueUnit[] => {
     let fi = 0;
     return demo.units.map((u) => ({ id: u.id, label: u.side === "foe" ? (badges[fi++] ?? QUEUE_DEFAULTS.fallbackBadge) : "M", name: u.name.split(" ")[0] ?? u.name, side: u.side, at: u.at, hp: u.val, maxHp: u.maxVal, alive: u.alive }));
   };
   const hudState = (): CombatHudState => {
-    const units = liveUnits(), mc = demo.units.find((u) => u.id === "arbiter"), ally = demo.units.find((u) => u.id === "kestrel");
+    const units = liveUnits(), mc = demo.units.find((u) => u.id === "arbiter"), ally = demo.units.find((u) => u.id === "kestrel"), roam = phase === "roam", rv = roamHudView(mc ? mc.val : 0, mc ? mc.maxVal : 120, ult);
     const prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
     const foes = units.filter((u) => u.side === "foe" && u.alive), blocked = units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at), pick = pickingSkill !== null ? DEMO_QUEUE_SKILLS[pickingSkill] : undefined;
     const targetPicker = pick !== undefined && foes.length > 0 ? { skillId: pick.id, skillLabel: pick.label, targets: foes.map((f) => ({ id: f.id, badge: f.label, name: f.name, hp: f.hp, maxHp: f.maxHp, stepsOnHazard: findAutoWalkPath(prev.projectedPos, f.at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick.range).stepsOnHazard })) } : undefined;
@@ -259,17 +262,17 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     const wirePrev = wireState !== null ? { legal, tile: wireState.tile, orient: wireState.orient } : undefined;
     demo.setPreview(path.length > 0 || targetIds.length > 0 || wirePrev !== undefined ? { path, targetIds, ...(wirePrev === undefined ? {} : { wire: wirePrev }) } : null);
     return {
-      unitId: "arbiter", unitName: "Arbiter", waveLabel: "W" + wave + "/2", readOnly, playing: playback.isPlaying(), auraDelta: prev.auraDelta - wCost,
+      unitId: "arbiter", unitName: "Arbiter", waveLabel: roam ? rv.waveLabel : "W" + wave + "/2", readOnly, playing: playback.isPlaying(), auraDelta: prev.auraDelta - wCost,
       disabledSkills: Object.values(DEMO_QUEUE_SKILLS).filter((s) => !prev.canQueue(s)).map((s) => s.id), targetPicker, wirePicker: wireState !== null ? { orient: wireState.orient, canConfirm: wireState.tile !== null && wireSpec !== undefined && prev.canQueue(wireSpec) } : undefined,
       queue: queue.map((a) => ({ id: a.id, label: a.label + " [" + a.targetLabel + "]" })),
-      speed: clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.fastScale : HUD_DEFAULTS.normalScale, paused: clock.paused,
-      resources: [
+      speed: clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.fastScale : HUD_DEFAULTS.normalScale, paused: false,
+      resources: roam ? rv.resources : [
         { id: "hp", label: "HP", shape: "orb", tone: "ruby", value: mc ? mc.val : 0, max: mc ? mc.maxVal : 120 },
         { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: Math.max(QUEUE_DEFAULTS.zero, prev.projectedAura - wCost), max: 100 },
         { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: ctr, max: maxCtr },
         { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: prev.projectedUlt, max: 100 },
       ],
-      companion: showComp && ally !== undefined ? { id: ally.id, name: "Kestrel", hp: ally.val, maxHp: ally.maxVal } : undefined,
+      companion: !roam && showComp && ally !== undefined ? { id: ally.id, name: "Kestrel", hp: ally.val, maxHp: ally.maxVal } : undefined,
       skills: [{ id: "iaido", label: "IAIDO", cost: 0 }, { id: "dash", label: "DASH", cost: 15 }, { id: "wire", label: "WIRE", cost: 20 }, { id: "ult", label: "ULT", emphasis: "ult" }],
     };
   };
@@ -279,11 +282,9 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       hud.update(hudState());
     },
     onPause: () => {
-      if (clock.paused) {
-        clock.resume();
-      } else {
-        clock.pause();
-      }
+      pause = pauseReduce(pause, "open");
+      clock.pause();
+      ui.showPause(pause, document.fullscreenElement !== null);
       hud.update(hudState());
     },
     onSkill: (id) => {
@@ -336,7 +337,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       queue = [];
       pickingSkill = null;
       wireState = null;
-      if (!demo.units.some((u) => u.side === "foe" && u.alive)) {
+      if (phase === "combat" && wave < ROAM_DEFAULTS.finalWave && !demo.units.some((u) => u.side === "foe" && u.alive)) {
         demo.reset();
         wave = wave === 1 ? 2 : 1;
       }
@@ -347,6 +348,21 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     },
   });
   onCombatTick = (nowMs: number): void => {
+    const was = phase, next = advancePhase(phase, wave, demo.units.filter((u) => u.side === "foe" && u.alive).length, nowMs, clearAtMs);
+    phase = playback.isPlaying() && was === "combat" ? "combat" : next.phase;
+    clearAtMs = next.clearAtMs;
+    if (phase !== was) {
+      ui.showAreaClear(phase === "area-clear");
+      if (phase === "roam") {
+        queue = [];
+        pickingSkill = null;
+        wireState = null;
+        demo.setPreview(null);
+        hud.el.classList.add("roam");
+        ui.showDpad(true, !reduceMotion);
+      }
+      hud.update(hudState());
+    }
     if (!playback.isPlaying()) return;
     const emitted = playback.tick(nowMs, {
       cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows, hazards,
@@ -369,7 +385,59 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       hud.update(hudState());
     }
   };
+  const resume = (): void => {
+    pause = pauseReduce(pause, "close");
+    clock.resume();
+    ui.showPause(pause, document.fullscreenElement !== null);
+    hud.update(hudState());
+  };
+  const fullscreen = (enter: boolean): void => {
+    void requestStageFullscreen(document, enter).then((status) => {
+      pause = pauseReduce(pause, status === null ? "fs-ok" : "fs-failed");
+      ui.showPause(pause, document.fullscreenElement !== null);
+    });
+  };
+  const ui = createRoamUi({
+    onStep: (dc, dr) => {
+      if (readOnly || phase !== "roam" || pause.open || demo.roamWalking(clock.now())) return;
+      const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
+      if (lead === undefined) return;
+      const to = roamStep(lead.at, dc, dr, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, demo.units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at));
+      if (to !== null) {
+        demo.startRoamWalk([lead.at, to], clock.now(), ROAM_DEFAULTS.roamStepMs);
+      }
+      driver.touch();
+    },
+    onResume: resume,
+    onFullscreen: () => fullscreen(document.fullscreenElement === null),
+    onAutoFullscreen: () => ui.showPause((pause = pauseReduce(pause, "toggle-auto")), document.fullscreenElement !== null),
+  });
+  ui.showPause(pause, false);
+  window.addEventListener("keydown", (ev) => {
+    if (ev.key === "Escape" && pause.open) {
+      resume();
+    }
+  });
+  document.addEventListener("fullscreenchange", () => ui.showPause(pause, document.fullscreenElement !== null));
   canvas.addEventListener("pointerdown", (ev) => {
+    if (pause.armed) {
+      pause = pauseReduce(pause, "auto-used");
+      fullscreen(true);
+    }
+    if (pause.open || phase === "area-clear") return;
+    if (phase === "roam") {
+      if (readOnly || lastFrame === null || demo.roamWalking(clock.now())) return;
+      const rb = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1);
+      const hit = clientToStageTile(ev.clientX, ev.clientY, canvas.getBoundingClientRect(), rb.devW, rb.devH, lastFrame, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
+      const lead = demo.units.find((u) => u.id === "arbiter" && u.alive);
+      if (hit === null || lead === undefined) return;
+      const path = roamTapPath(lead.at, hit, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, demo.units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at));
+      if (path !== null) {
+        demo.startRoamWalk(path, clock.now(), ROAM_DEFAULTS.roamStepMs);
+      }
+      driver.touch();
+      return;
+    }
     if (readOnly || playback.isPlaying() || lastFrame === null) return;
     const b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1);
     const hit = clientToStageTile(ev.clientX, ev.clientY, canvas.getBoundingClientRect(), b.devW, b.devH, lastFrame, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
diff --git a/tools/play-stage/roam-afterglow.ts b/tools/play-stage/roam-afterglow.ts
new file mode 100644
index 0000000..e30e6df
--- /dev/null
+++ b/tools/play-stage/roam-afterglow.ts
@@ -0,0 +1,79 @@
+import { type HudRect } from "./combat-hud-model.ts";
+import { findAutoWalkPath, QUEUE_DEFAULTS, type GridPos } from "./combat-queue.ts";
+import { DPAD_DIRS } from "./stage-frame.ts";
+
+export type StagePhase = "combat" | "area-clear" | "roam";
+export const ROAM_DEFAULTS = { areaClearMs: 800, roamStepMs: 150, finalWave: 2, dpadArmPx: 46, dpadGapPx: 4, dpadInsetPx: 12, sheetW: 300, sheetPadPx: 12, rowH: 48, rowGapPx: 8, titleH: 32, zero: 0, origin: { c: 0, r: 1 }, noStatus: "", one: 1 } as const;
+export const FULLSCREEN_UNAVAILABLE = "Fullscreen unavailable in this browser";
+export const QTE_SLOT_TEXT = "QTE Choice Bar \u2014 Coming in Q4";
+export function advancePhase(phase: StagePhase, wave: number, foesAlive: number, nowMs: number, clearAtMs: number): { readonly phase: StagePhase; readonly clearAtMs: number } {
+  if (phase === "combat" && wave >= ROAM_DEFAULTS.finalWave && foesAlive === ROAM_DEFAULTS.zero) return { phase: "area-clear", clearAtMs: nowMs };
+  if (phase === "area-clear" && nowMs - clearAtMs >= ROAM_DEFAULTS.areaClearMs) return { phase: "roam", clearAtMs };
+  return { phase, clearAtMs };
+}
+export function roamHudView(hp: number, maxHp: number, ult: number): { readonly waveLabel: string; readonly resources: readonly { readonly id: string; readonly label: string; readonly shape: "bar"; readonly tone: "ruby" | "ult"; readonly value: number; readonly max: number }[] } {
+  return { waveLabel: "ROAM", resources: [{ id: "hp", label: "HP", shape: "bar", tone: "ruby", value: hp, max: maxHp }, { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: ult, max: 100 }] };
+}
+const same = (a: GridPos, b: GridPos): boolean => a.c === b.c && a.r === b.r;
+export function roamStep(at: GridPos, dc: number, dr: number, cols: number, rows: number, blocked: readonly GridPos[]): GridPos | null {
+  const to = { c: at.c + dc, r: at.r + dr };
+  if (to.c < ROAM_DEFAULTS.zero || to.c >= cols || to.r < QUEUE_DEFAULTS.minRow || to.r >= rows) return null;
+  return blocked.some((b) => same(b, to)) ? null : to;
+}
+export function roamTapPath(from: GridPos, hit: GridPos, cols: number, rows: number, blocked: readonly GridPos[]): readonly GridPos[] | null {
+  if (same(from, hit) || hit.r < QUEUE_DEFAULTS.minRow || blocked.some((b) => same(b, hit))) return null;
+  const path = findAutoWalkPath(from, hit, cols, rows, blocked, [], QUEUE_DEFAULTS.zero);
+  const end = path.tiles[path.tiles.length - ROAM_DEFAULTS.one];
+  return path.reachable && path.tiles.length > ROAM_DEFAULTS.one && end !== undefined && same(end, hit) ? path.tiles : null;
+}
+export type RoamWalk = { readonly path: readonly GridPos[]; readonly startMs: number; readonly stepMs: number };
+export function roamWalkPose(walk: RoamWalk, nowMs: number): { readonly from: GridPos; readonly to: GridPos; readonly frac: number; readonly done: boolean } {
+  const steps = Math.max(ROAM_DEFAULTS.one, walk.path.length - ROAM_DEFAULTS.one), t = Math.max(ROAM_DEFAULTS.zero, (nowMs - walk.startMs) / Math.max(ROAM_DEFAULTS.one, walk.stepMs));
+  const i = Math.min(steps - ROAM_DEFAULTS.one, Math.floor(t)), from = walk.path[i] ?? ROAM_DEFAULTS.origin, to = walk.path[i + ROAM_DEFAULTS.one] ?? from;
+  const done = t >= steps;
+  return { from: done ? to : from, to, frac: done ? ROAM_DEFAULTS.zero : t - i, done };
+}
+export type PauseState = { readonly open: boolean; readonly autoFs: boolean; readonly armed: boolean; readonly status: string | null };
+export const PAUSE_CLOSED: PauseState = { open: false, autoFs: false, armed: false, status: null };
+export type PauseEvent = "open" | "close" | "toggle-auto" | "auto-used" | "fs-failed" | "fs-ok";
+export function pauseReduce(s: PauseState, ev: PauseEvent): PauseState {
+  if (ev === "open") return { ...s, open: true };
+  if (ev === "close") return { ...s, open: false };
+  if (ev === "toggle-auto") return { ...s, autoFs: !s.autoFs, armed: !s.autoFs };
+  if (ev === "auto-used") return { ...s, armed: false };
+  if (ev === "fs-failed") return { ...s, status: FULLSCREEN_UNAVAILABLE };
+  return { ...s, status: null };
+}
+export type FullscreenDoc = { readonly fullscreenEnabled?: boolean | undefined; readonly fullscreenElement?: unknown; readonly documentElement: { requestFullscreen?: (() => Promise<void>) | undefined }; exitFullscreen?: (() => Promise<void>) | undefined };
+export async function requestStageFullscreen(doc: FullscreenDoc, enter: boolean): Promise<string | null> {
+  try {
+    if (doc.fullscreenEnabled !== true) return FULLSCREEN_UNAVAILABLE;
+    if (enter) {
+      const req = doc.documentElement.requestFullscreen;
+      if (typeof req !== "function") return FULLSCREEN_UNAVAILABLE;
+      await req.call(doc.documentElement);
+      return null;
+    }
+    if (doc.fullscreenElement === null || doc.fullscreenElement === undefined) return null;
+    const exit = doc.exitFullscreen;
+    if (typeof exit !== "function") return FULLSCREEN_UNAVAILABLE;
+    await exit.call(doc);
+    return null;
+  } catch {
+    return FULLSCREEN_UNAVAILABLE;
+  }
+}
+export type RoamDpadLayout = { readonly pad: HudRect; readonly arms: readonly HudRect[] };
+export function planRoamDpadLayout(viewW: number, viewH: number): RoamDpadLayout {
+  const arm = ROAM_DEFAULTS.dpadArmPx, gap = ROAM_DEFAULTS.dpadGapPx, side = arm * 3 + gap * 2, x0 = ROAM_DEFAULTS.dpadInsetPx, y0 = viewH - ROAM_DEFAULTS.dpadInsetPx - side;
+  const arms = DPAD_DIRS.map((d): HudRect => ({ id: "dpad-" + d.dir, x: x0 + (d.col - ROAM_DEFAULTS.one) * (arm + gap), y: y0 + (d.row - ROAM_DEFAULTS.one) * (arm + gap), w: arm, h: arm }));
+  return { pad: { id: "roam-dpad", x: x0, y: y0, w: Math.min(side, viewW), h: side }, arms };
+}
+export type PauseSheetLayout = { readonly sheet: HudRect; readonly fullscreenBtn: HudRect; readonly autoBtn: HudRect; readonly qteSlot: HudRect; readonly resumeBtn: HudRect; readonly buttons: readonly HudRect[] };
+export function planPauseSheetLayout(viewW: number, viewH: number): PauseSheetLayout {
+  const d = ROAM_DEFAULTS, w = Math.min(d.sheetW, viewW - d.sheetPadPx * 2), inner = w - d.sheetPadPx * 2, rowsH = d.titleH + d.rowH * 4 + d.rowGapPx * 4 + d.sheetPadPx * 2;
+  const x = Math.floor((viewW - w) / 2), y = Math.floor((viewH - rowsH) / 2), rx = x + d.sheetPadPx, step = d.rowH + d.rowGapPx, top = y + d.sheetPadPx + d.titleH + d.rowGapPx;
+  const fullscreenBtn: HudRect = { id: "pause-fullscreen", x: rx, y: top, w: inner, h: d.rowH }, autoBtn: HudRect = { id: "pause-auto-fullscreen", x: rx, y: top + step, w: inner, h: d.rowH };
+  const qteSlot: HudRect = { id: "pause-qte-slot", x: rx, y: top + step * 2, w: inner, h: d.rowH }, resumeBtn: HudRect = { id: "pause-resume", x: rx, y: top + step * 3, w: inner, h: d.rowH };
+  return { sheet: { id: "pause-sheet", x, y, w, h: rowsH }, fullscreenBtn, autoBtn, qteSlot, resumeBtn, buttons: [fullscreenBtn, autoBtn, resumeBtn] };
+}
diff --git a/tools/play-stage/roam-ui.ts b/tools/play-stage/roam-ui.ts
new file mode 100644
index 0000000..f96c182
--- /dev/null
+++ b/tools/play-stage/roam-ui.ts
@@ -0,0 +1,56 @@
+import { DPAD_DIRS } from "./stage-frame.ts";
+import { QTE_SLOT_TEXT, ROAM_DEFAULTS, type PauseState } from "./roam-afterglow.ts";
+const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>): HTMLElementTagNameMap[K] => Object.assign(document.createElement(tag), props);
+const ROAM_CSS = "#area-clear{position:fixed;left:0;right:0;top:96px;z-index:25;text-align:center;font:700 28px monospace;letter-spacing:6px;color:#f8cc48;text-shadow:0 0 10px #000,2px 2px 0 #0a0b14;pointer-events:none;display:none}#area-clear.on{display:block}#roam-dpad.h4a button{width:46px;height:46px;min-width:46px;min-height:46px;padding:0;border:2px solid #8a7340;border-radius:8px;background:#161c2c;color:#48f4ff;font-size:16px;line-height:1;box-sizing:border-box;touch-action:manipulation}#roam-dpad.h4a button:active{border-color:#48f4ff;background:#1e2940}#roam-dpad.h4a{grid-template-columns:repeat(3,46px);grid-template-rows:repeat(3,46px);gap:4px;left:12px;bottom:12px;animation:h4a-slide .42s ease both}#roam-dpad.h4a.still{animation:none}#roam-dpad.h4a .dpad-hub{grid-column:2;grid-row:2;border-color:#8a7340;border-radius:50%}@keyframes h4a-slide{from{transform:translateY(180px);opacity:0}to{transform:none;opacity:1}}#pause-layer{position:fixed;inset:0;z-index:40;background:rgba(6,8,16,.62);display:none}#pause-layer.on{display:block}#pause-sheet{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,calc(100vw - 24px));padding:12px;display:flex;flex-direction:column;gap:8px;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;font-family:monospace;color:#eef4ff;box-sizing:border-box}#pause-sheet *{box-sizing:border-box}.ps-title{height:32px;flex:none;display:flex;align-items:center;justify-content:center;font:700 15px monospace;letter-spacing:3px;color:#f8cc48}.ps-btn{height:48px;flex:none;margin:0;padding:0 8px;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 13px monospace;cursor:pointer;touch-action:manipulation}.ps-btn.on{border-color:#48f4ff;color:#48f4ff}.ps-qte{height:48px;flex:none;display:flex;align-items:center;justify-content:center;border:1px dashed #485878;color:#8fa3c8;font:700 12px monospace}.ps-status{position:absolute;left:0;right:0;top:100%;margin-top:6px;text-align:center;font:700 11px monospace;color:#f8cc48}#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:transform .42s ease,opacity .42s ease}#combat-hud.roam .ch-orbs,#combat-hud.roam .ch-end,#combat-hud.roam .ch-skill,#combat-hud.roam #combat-queue,#combat-hud.roam #combat-picker,#combat-hud.roam #combat-wire-tray,#combat-hud.roam .ch-clear,#combat-hud.roam .ch-pback,#combat-hud.roam .ch-tcard,#combat-hud.roam .ch-wtray,#combat-hud.roam .ch-worient,#combat-hud.roam .ch-wconfirm{transform:translateY(220px);opacity:0;pointer-events:none}#combat-hud.roam [data-hud=speed]{display:none!important}#combat-hud .ch-bar-fill.ruby{background:linear-gradient(180deg,#ff6670,#c82438)}@media (prefers-reduced-motion:reduce){#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:none}#roam-dpad.h4a{animation:none}}";
+export type RoamUiCallbacks = { readonly onStep: (dc: number, dr: number) => void; readonly onResume: () => void; readonly onFullscreen: () => void; readonly onAutoFullscreen: () => void };
+export type RoamUiHandle = { showAreaClear(on: boolean): void; showDpad(on: boolean, slideIn: boolean): void; showPause(state: PauseState, fullscreenOn: boolean): void };
+export function createRoamUi(cb: RoamUiCallbacks): RoamUiHandle {
+  const banner = mk("div", { id: "area-clear", textContent: "AREA CLEAR" });
+  const pad = mk("div", { id: "roam-dpad" });
+  pad.className = "h4a";
+  pad.setAttribute("role", "group");
+  Object.assign(pad.style, { position: "fixed", left: "12px", bottom: "12px", zIndex: "20", touchAction: "none", userSelect: "none", display: "none" });
+  pad.append(mk("span", { className: "dpad-hub" }));
+  for (const d of DPAD_DIRS) {
+    const b = mk("button", { type: "button", textContent: d.glyph });
+    b.setAttribute("aria-label", d.label);
+    b.dataset["dir"] = d.dir;
+    b.style.gridColumn = String(d.col);
+    b.style.gridRow = String(d.row);
+    b.addEventListener("click", () => cb.onStep(d.dc, d.dr));
+    pad.append(b);
+  }
+  const layer = mk("div", { id: "pause-layer" }), sheet = mk("div", { id: "pause-sheet" });
+  sheet.setAttribute("role", "dialog");
+  const fsBtn = mk("button", { type: "button", className: "ps-btn" }), autoBtn = mk("button", { type: "button", className: "ps-btn" }), resumeBtn = mk("button", { type: "button", className: "ps-btn", textContent: "RESUME" });
+  fsBtn.dataset["hud"] = "pause-fullscreen";
+  autoBtn.dataset["hud"] = "pause-auto-fullscreen";
+  resumeBtn.dataset["hud"] = "pause-resume";
+  fsBtn.addEventListener("click", cb.onFullscreen);
+  autoBtn.addEventListener("click", cb.onAutoFullscreen);
+  resumeBtn.addEventListener("click", cb.onResume);
+  const qte = mk("div", { className: "ps-qte", textContent: QTE_SLOT_TEXT }), status = mk("div", { className: "ps-status" });
+  sheet.append(mk("div", { className: "ps-title", textContent: "PAUSED" }), fsBtn, autoBtn, qte, resumeBtn, status);
+  layer.append(sheet);
+  layer.addEventListener("click", (ev) => {
+    if (ev.target === layer) {
+      cb.onResume();
+    }
+  });
+  document.body.append(mk("style", { textContent: ROAM_CSS }), banner, pad, layer);
+  return {
+    showAreaClear: (on) => banner.classList.toggle("on", on),
+    showDpad: (on, animate) => {
+      pad.style.display = on ? "grid" : "none";
+      pad.classList.toggle("still", !animate);
+    },
+    showPause: (state, fullscreenOn) => {
+      layer.classList.toggle("on", state.open);
+      for (const n of document.querySelectorAll<HTMLElement>("#combat-hud, #roam-dpad")) n.style.visibility = state.open ? "hidden" : "";
+      fsBtn.textContent = fullscreenOn ? "EXIT FULLSCREEN" : "ENTER FULLSCREEN";
+      autoBtn.textContent = "AUTO-FULLSCREEN ON FIRST TAP: " + (state.autoFs ? "ON" : "OFF");
+      autoBtn.classList.toggle("on", state.autoFs);
+      status.textContent = state.status ?? ROAM_DEFAULTS.noStatus;
+    },
+  };
+}
```
