# Step H3b r1 (v2 kit) — `WIRE` Directional `TILE` & Orientation Layer + Direct Tile-Tap `MOVE`

**Done means:** on `?preset=combat-demo`, tapping `WIRE` (when affordable in projected Aura, not `playing`, not `readOnly`) opens a steady (unshaken) **Tile & Orientation layer** directly above the skill dock (and above `#combat-queue` when items are already queued, with `0` overlap) instead of firing immediately: the stage highlights all legal empty tiles (in-bounds, `r >= 1`, unoccupied by any alive unit, not the actor's **projected** position after earlier queued steps such as `1: IAIDO [A]`, and not already claimed by an earlier queued `WIRE` tile), pre-selects a sensible default chokepoint tile between the actor's projected position and nearest alive foe (after `1: IAIDO [A]` the default is `(2,3)`, never the projected actor tile `(3,3)`), so accepting the default with `SET WIRE > QUEUE` keeps Aura at `40` with `-20` and `READY` plants the `WIRE` instead of cancelling it, renders a gold frame on the selected anchor tile plus a glowing cyan 3-tile directional tripwire preview (`—`, `|`, `/`, `\`) clamped to grid bounds, and lets the player tap any highlighted legal tile directly on the canvas to move the anchor (via an exact inverse stage-frame transform that lands on the tapped tile at `360×800` DPR 1/3 and `390×844` DPR 3). The steady tray holds `< BACK`, 4 one-tap orientation chips (`—`, `|`, `/`, `\`), and `SET WIRE > QUEUE`; while open, the cyan Aura orb shows the cumulative projected Aura value and projected Aura delta pill (e.g. `-20`). Tapping `SET WIRE > QUEUE` inserts `WIRE [TILE]` into the `READY` queue ribbon (`1: IAIDO [A] > 2: WIRE [TILE]`) and closes the layer. On `READY` playback, `WIRE [TILE]` re-validates the tile against live state on the single `raf-driver`/`clock` timeline (if now occupied or blocked, triggers `cancel_and_refund` refunding exact unspent Aura) and otherwise plants the oriented cyan tripwire with a `WIRE SET!` cue and `0.0 px` HUD shift during camera shake. Additionally, when no picker or `WIRE` layer is open (and not `playing`/`readOnly`), tapping any reachable empty tile directly on the Combat Demo grid queues a `0`-Aura `MOVE [c,r]` step via the hazard-aware BFS pathfinder into the `READY` ribbon and walks the actor on `READY` playback. Every visible `<button>` inside `#combat-hud` — including `< BACK`, all 4 orientation chips, `SET WIRE > QUEUE`, every `.ch-qchip`, `CLEAR`, `READY`/`END`, 4 skill tiles, `speed`, and `pause` — holds `≥44×44 CSS px` with `0` pairwise overlap and `0` viewport overflow on both `360×800` and `390×844`. Editor stays on calm `r62`, zero `src/sim/` or `src/core/` edits, zero schema bumps, and all H1/H2/H3/C2/C2b framing, Roam D-pad, and Maker tests stay green.

Trial size: `348` counted lines (`+306 -42`), within the `350` target (hard cap `400`).

## What this step adds

1. **Exact canvas client-to-tile inverse transform (`tools/play-stage/stage-frame.ts`).**
   - `clientToStageTile(clientX, clientY, rect, devW, devH, frame, cols, rows, tileW, tileH)`: mirrors `fitView`'s integer `padX`/`padY` and `frame.s`/`camX`/`camY` to map touch/pointer coordinates to exact `{ c, r }` tiles across `360×800` and `390×844` at DPR 1 and DPR 3.
2. **Pure `WIRE` directional `TILE` helpers & `tile`/`move` queue/playback support (`tools/play-stage/combat-queue.ts`).**
   - `WireOrient` (`"h" | "v" | "d1" | "d2"`), `WIRE_ORIENTS`, `MOVE_SKILL_SPEC`, `legalWireTiles`, `pickDefaultWireTile`, and `wireBeamTiles`.
   - Extends `QueuedAction` with optional `targetType?: "unit" | "tile" | "move"`, `tile?: GridPos`, and `orient?: WireOrient`.
   - Unified `evalStep` inside `previewQueue` and `createQueuePlayback`: chains direct `MOVE` position, blocks duplicate `WIRE` tiles in preview, and re-validates live tile occupancy during `READY` playback with exact `cancel_and_refund` Aura refund when blocked mid-queue.
3. **Steady `WIRE` Tile & Orientation tray (`tools/play-stage/combat-hud-model.ts`, `tools/play-stage/combat-hud.ts`).**
   - `planWireTrayLayout(base, queueCount)`: compact 2-row (`100 px` tall) steady tray positioned cleanly above `#combat-queue` (leaving grid rows 1–4 exposed for direct tile tapping), with `< BACK` (`64×44`), 4 orientation chips (`—`, `|`, `/`, `\`, `≥65×44`), and full-width `SET WIRE > QUEUE` (`≥340×44`), holding `0` pairwise overlap and `0` viewport overflow across `0..4` queued chips.
   - Wires `onWireOrient`, `onWireConfirm`, and `onWireCancel` callbacks and renders active chip highlight + disabled state when unaffordable or no legal tile exists.
4. **Directional tripwire stage visuals & Combat Demo canvas-tap wiring (`tools/play-stage/combat-demo.ts`, `tools/play-stage/page.ts`).**
   - `combat-demo.ts`: bakes NN pixel-art `cd:wire-legal`, `cd:wire-sel`, and `cd:wire-h/v/d1/d2` beam overlays; extends `setPreview` with optional `wire`; adds `placeWire(tile, orient, nowMs)` and `moveUnit(unitId, to, nowMs)`; renders active `trapAt` across its oriented `wireBeamTiles`.
   - `page.ts`: routes `WIRE` to the Tile & Orientation layer with cumulative projected Aura delta, computes legal `WIRE` tiles and the default tile against the projected state (queued `WIRE` tiles plus `previewQueue(...).projectedPos`, used for highlights, the default, and canvas tile taps while the layer is open), binds `canvas` `pointerdown` via `clientToStageTile` for both `WIRE` tile picking and direct empty-tile `MOVE` queueing, and executes `tile` and `move` steps on the single engine clock during `READY` playback.

## Scope and layer rules

- Play/Test-side only; the maker editor stays on calm `r62`.
- Zero `src/sim/`, `src/core/`, `src/types/`, `src/art/`, or `tools/maker/` edits; zero schema bumps.
- One clock: `READY` playback ticks exclusively inside `driver`'s `view()` using `clock.now()`. Zero `setTimeout` chains or second clocks.
- Law 12 named defaults, Law 13 bounded queue (`4`) and BFS visited cap (`128`), Rule 8 one statement per line (including tests), zero `kind ===` in `tools/play-stage/`.

## Out of scope / do not touch

- Do NOT pull Phase 2.3 Dice QTE (`Q1`–`Q3`) into `H3b`.
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `tools/maker/`, `src/editor/`, `tools/export/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `340b351` | `6ad20cc` |
| `tests/runtime/h3b-wire-tile-layer.test.ts` | A | — | `ffeb37c` |
| `tools/play-stage/combat-demo.ts` | M | `d7cb2ac` | `c52864e` |
| `tools/play-stage/combat-hud-model.ts` | M | `ce87481` | `5714c19` |
| `tools/play-stage/combat-hud.ts` | M | `890edcf` | `0ca7876` |
| `tools/play-stage/combat-queue.ts` | M | `16cb634` | `1143c75` |
| `tools/play-stage/page.ts` | M | `e66c1a4` | `10ecdcc` |
| `tools/play-stage/stage-frame.ts` | M | `16dab6f` | `1105d57` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/h3b-wire-tile-layer.test.ts` (5 tests). `tests/FLOOR` goes from `1576` to `1581`.
  1. `legalWireTiles`, `pickDefaultWireTile`, and `wireBeamTiles` exclude alive units + already-queued `WIRE` tiles and clamp directional 3-tile beams to grid bounds.
  2. `previewQueue` chains direct `MOVE` position, computes cumulative `WIRE [TILE]` Aura delta, and flags duplicate `WIRE` tiles as `tile_blocked`.
  3. `createQueuePlayback` re-validates `WIRE [TILE]` on `READY` playback and triggers `cancel_and_refund` with exact `20` Aura refund when the tile becomes occupied mid-queue. It also covers QA M1: after `IAIDO [A]` the projected actor tile is `(3,3)`, the old current-position default was `(3,3)`, and with the projected actor tile excluded the default is legal and not `(3,3)`, `previewQueue` marks `WIRE` valid with `auraDelta -20` (`projectedAura 40`), and step-by-step playback moves the actor to `(3,3)` and executes `WIRE` (`executed`, Aura `40`) instead of `cancel_and_refund`.
  4. `clientToStageTile` maps client coordinates to exact `{ c, r }` tiles across `360×800` DPR 1/3 and `390×844` DPR 3.
  5. `planWireTrayLayout` holds `≥44×44 CSS px` hitboxes for every interactive button (`< BACK`, 4 orientation chips, `SET WIRE > QUEUE`, queue chips, `CLEAR`, `READY`, skill dock, top bar) with `0` pairwise overlap and `0` viewport overflow across `0`, `2`, and `4` queued chips on `360×800` and `390×844`.

## Gates

- Environment: `export TMPDIR=/tmp`
- `npm run green`: exit 0, `1581` pass, `0` fail, `FLOOR 1581`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `350` counted lines as the target, `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live phone-size check at `360×800` DPR 3, `360×800` DPR 1, and `390×844` DPR 3: `?preset=combat-demo` queues `1: IAIDO [A]` then opens `WIRE` Tile & Orientation layer cleanly above `#combat-queue` with `-20` cumulative projected Aura delta, `15` visible `<button>`s all `≥44×44 CSS px`, `0` overlap and `0` overflow; orientation chips (`—`, `|`, `/`, `\`) and direct canvas tile taps update the preview; `SET WIRE > QUEUE` tapped **without changing the default tile** adds `2: WIRE [TILE]` (`≥44×44`) and Aura stays `40` with `-20` (does not snap back to `60`); `READY` then executes both `IAIDO [A]` and `WIRE [TILE]` (tripwire planted, Aura `40`); `READY` plays step-by-step on the single clock with `0.0 px` HUD shift during shake and `0` console/page errors; direct empty-tile tap queues `MOVE [c,r]` and moves the actor on `READY`; `?readonly=1` disables deck; `?preset=roam-demo` keeps `#roam-dpad` and omits `#combat-hud`.

## Base

- Build on main `06762c29fd345c1ddece4d31fe02bcd61c1e83a7` (`FLOOR 1576`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h3b.md`. Never build on a later main that has other work.
- Branch `step/h3b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `7cb4864e` on `06762c29`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 340b351..6ad20cc 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1576
+1581
diff --git a/tests/runtime/h3b-wire-tile-layer.test.ts b/tests/runtime/h3b-wire-tile-layer.test.ts
new file mode 100644
index 0000000..ffeb37c
--- /dev/null
+++ b/tests/runtime/h3b-wire-tile-layer.test.ts
@@ -0,0 +1,86 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { planCombatHudLayout, planH3OverlayLayout, planWireTrayLayout } from "../../tools/play-stage/combat-hud-model.ts";
+import { DEMO_QUEUE_SKILLS, MOVE_SKILL_SPEC, createQueuePlayback, legalWireTiles, pickDefaultWireTile, previewQueue, wireBeamTiles, type QueuedAction, type QueueUnit, type WalkPath } from "../../tools/play-stage/combat-queue.ts";
+import { clientToStageTile, planStageFrame } from "../../tools/play-stage/stage-frame.ts";
+
+const UNITS: readonly QueueUnit[] = [
+  { id: "arbiter", label: "M", name: "Arbiter", side: "me", at: { c: 1, r: 3 }, hp: 120, maxHp: 120, alive: true },
+  { id: "kestrel", label: "M", name: "Kestrel", side: "me", at: { c: 2, r: 4 }, hp: 90, maxHp: 90, alive: true },
+  { id: "ronin-1", label: "A", name: "Ronin", side: "foe", at: { c: 4, r: 3 }, hp: 240, maxHp: 240, alive: true },
+  { id: "ronin-2", label: "B", name: "Ronin", side: "foe", at: { c: 5, r: 2 }, hp: 210, maxHp: 210, alive: true },
+];
+
+describe("H3b WIRE directional TILE layer & direct MOVE", () => {
+  it("computes legal wire tiles, default chokepoint, and clamped directional beam tiles", () => {
+    const legal = legalWireTiles(8, 6, UNITS, [{ c: 3, r: 3 }]);
+    assert.deepEqual([legal.length, legal.some((p) => (p.c === 1 && p.r === 3) || (p.c === 3 && p.r === 3))], [35, false]);
+    const def = pickDefaultWireTile(legal, { c: 1, r: 3 }, UNITS.filter((u) => u.side === "foe"));
+    assert.ok(def !== null && legal.some((p) => p.c === def.c && p.r === def.r));
+    assert.deepEqual([wireBeamTiles({ c: 3, r: 3 }, "h", 8, 6).length, wireBeamTiles({ c: 3, r: 3 }, "v", 8, 6).length, wireBeamTiles({ c: 3, r: 3 }, "d1", 8, 6)[0], wireBeamTiles({ c: 0, r: 1 }, "d2", 8, 6)], [3, 3, { c: 2, r: 4 }, [{ c: 0, r: 1 }, { c: 1, r: 2 }]]);
+  });
+  it("previews WIRE [TILE] Aura delta + duplicate-tile block and chains direct MOVE", () => {
+    const q: QueuedAction[] = [
+      { id: "q1", skillId: "move", label: "MOVE", targetType: "move", targetId: "tile:2,3", targetLabel: "2,3", cost: 0, tile: { c: 2, r: 3 } },
+      { id: "q2", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:3,3", targetLabel: "TILE", cost: 20, tile: { c: 3, r: 3 }, orient: "d2" },
+      { id: "q3", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:3,3", targetLabel: "TILE", cost: 20, tile: { c: 3, r: 3 }, orient: "h" },
+    ];
+    const pv = previewQueue({ actorId: "arbiter", aura: 60, ult: 75, cols: 8, rows: 6 }, q, UNITS, [], DEMO_QUEUE_SKILLS);
+    assert.deepEqual([pv.projectedPos, pv.projectedAura, pv.auraDelta, pv.steps.map((s) => s.valid), pv.steps[2]?.reason], [{ c: 2, r: 3 }, 40, -20, [true, true, false], "tile_blocked"]);
+  });
+  it("re-validates WIRE [TILE] on READY playback, refunds Aura if occupied mid-queue, and keeps the default WIRE after IAIDO [A] off the projected actor tile", () => {
+    const units = UNITS.map((u) => ({ ...u, at: { ...u.at } }));
+    let liveAura = 40;
+    const pb = createQueuePlayback(400);
+    pb.start([{ id: "q1", skillId: "move", label: "MOVE", targetType: "move", targetId: "tile:3,3", targetLabel: "3,3", cost: 0, tile: { c: 3, r: 3 } }, { id: "q2", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:3,3", targetLabel: "TILE", cost: 20, tile: { c: 3, r: 3 }, orient: "v" }], 1000);
+    const live = {
+      cols: 8, rows: 6, hazards: [], actor: () => units[0], target: (id: string) => units.find((u) => u.id === id),
+      blocked: (aid: string) => units.filter((u) => u.alive && u.id !== aid).map((u) => u.at),
+      skill: (id: string) => DEMO_QUEUE_SKILLS[id] ?? (id === "move" ? MOVE_SKILL_SPEC : undefined),
+      refund: (amt: number) => (liveAura += amt),
+      execute: (step: QueuedAction, path: WalkPath) => {
+        const end = step.targetType === "move" ? step.tile : step.skillId === "iaido" ? path.tiles[path.tiles.length - 1] : undefined;
+        if (end !== undefined && units[0] !== undefined) {
+          units[0] = { ...units[0], at: { ...end } };
+        }
+      },
+    };
+    const r1 = pb.tick(1000, live), r2 = pb.tick(1400, live);
+    assert.deepEqual([r1[0]?.outcome, units[0]?.at, r2[0]?.outcome, r2[0]?.reason, r2[0]?.refundedAura, liveAura, pb.isPlaying()], ["executed", { c: 3, r: 3 }, "cancel_and_refund", "tile_blocked", 20, 60, false]);
+    const iaido: QueuedAction = { id: "q3", skillId: "iaido", label: "IAIDO", targetId: "ronin-1", targetLabel: "A", cost: 0 }, before = previewQueue({ actorId: "arbiter", aura: 60, ult: 75, cols: 8, rows: 6 }, [iaido], UNITS, [], DEMO_QUEUE_SKILLS);
+    const legal = legalWireTiles(8, 6, UNITS, [before.projectedPos]), foes = UNITS.filter((u) => u.side === "foe"), def = pickDefaultWireTile(legal, before.projectedPos, foes) ?? before.projectedPos;
+    assert.deepEqual([before.projectedPos, pickDefaultWireTile(legalWireTiles(8, 6, UNITS), before.projectedPos, foes), legal.some((l) => l.c === 3 && l.r === 3), def.c === 3 && def.r === 3], [{ c: 3, r: 3 }, { c: 3, r: 3 }, false, false]);
+    const wire: QueuedAction = { id: "q4", skillId: "wire", label: "WIRE", targetType: "tile", targetId: "tile:" + def.c + "," + def.r, targetLabel: "TILE", cost: 20, tile: def, orient: "h" }, pv = previewQueue({ actorId: "arbiter", aura: 60, ult: 75, cols: 8, rows: 6 }, [iaido, wire], UNITS, [], DEMO_QUEUE_SKILLS);
+    units.splice(0, units.length, ...UNITS.map((u) => ({ ...u, at: { ...u.at } })));
+    liveAura = 40;
+    pb.start([iaido, wire], 2000);
+    const r3 = pb.tick(2000, live), r4 = pb.tick(2400, live);
+    assert.deepEqual([pv.steps[1]?.valid, pv.auraDelta, pv.projectedAura, r3[0]?.outcome, units[0]?.at, r4[0]?.outcome, liveAura, pb.isPlaying()], [true, -20, 40, "executed", { c: 3, r: 3 }, "executed", 40, false]);
+  });
+  it("maps client coordinates to exact stage tiles across 360x800 & 390x844 DPR 1 and 3", () => {
+    for (const [cssW, cssH, dpr] of [[360, 800, 1], [360, 800, 3], [390, 844, 3]] as const) {
+      const devW = cssW * dpr, devH = cssH * dpr, frame = planStageFrame(devW, devH, 8, 6, 32, 32, 112);
+      const padX = Math.floor((devW - frame.artW * frame.s) / 2), padY = Math.floor((devH - frame.artH * frame.s) / 2);
+      const cx = (padX + (3.5 * 32 - frame.camX) * frame.s) / dpr, cy = (padY + (2.5 * 32 - frame.camY) * frame.s) / dpr;
+      assert.deepEqual(clientToStageTile(cx, cy, { left: 0, top: 0, width: cssW, height: cssH }, devW, devH, frame, 8, 6, 32, 32), { c: 3, r: 2 });
+    }
+  });
+  it("holds >=44 CSS px hitboxes with 0 overlap and 0 overflow for WIRE tray over 0..4 queue chips", () => {
+    for (const [w, h] of [[360, 800], [390, 844]] as const) {
+      const base = planCombatHudLayout(w, h);
+      for (const qn of [0, 2, 4] as const) {
+        const h3 = planH3OverlayLayout(base, [], qn), wl = planWireTrayLayout(base, qn);
+        const btns = [...base.buttons, ...(h3.clearBtn !== null ? [h3.clearBtn] : []), ...h3.queueChips, wl.backBtn, ...wl.orientBtns, wl.confirmBtn];
+        for (const b of btns) assert.ok(b.w >= 44 && b.h >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, w + "x" + h + " q=" + qn + " " + b.id);
+        const boxes = [base.portrait, base.topRight, base.orbPlate, ...base.buttons.filter((b) => b.id !== "speed" && b.id !== "pause"), ...(h3.clearBtn !== null ? [h3.clearBtn] : []), ...h3.queueChips, wl.backBtn, ...wl.orientBtns, wl.confirmBtn];
+        for (let i = 0; i < boxes.length; i += 1) {
+          for (let j = i + 1; j < boxes.length; j += 1) {
+            const a = boxes[i], b = boxes[j];
+            assert.ok(a !== undefined && b !== undefined);
+            assert.equal(a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y, false, a.id + " vs " + b.id);
+          }
+        }
+      }
+    }
+  });
+});
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
index d7cb2ac..c52864e 100644
--- a/tools/play-stage/combat-demo.ts
+++ b/tools/play-stage/combat-demo.ts
@@ -2,6 +2,7 @@ import { STYLE_BIBLE, bakeMidnightStage, type Overlay, type Pixels, type RenderS
 import { createCombatCues, type CueUnitInfo } from "../../src/runtime/scene/combat-cues.ts";
 import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
 import { STAGE_FRAME, createFrameCache, type StageFrame } from "./stage-frame.ts";
+import { wireBeamTiles, type GridPos, type WireOrient } from "./combat-queue.ts";
 export type DemoMoveId = "tripwire" | "iaido" | "dash-through" | "crit-ko" | "execution";
 export type DemoUnitSpec = { readonly id: string; readonly name: string; readonly side: "me" | "foe"; readonly control: "player" | "ai"; readonly role: "mc" | "ally" | "elite"; readonly at: { readonly c: number; readonly r: number }; readonly facing: SceneUnit["facing"]; readonly val: number; readonly maxVal: number };
 export type DemoMoveSpec = { readonly id: DemoMoveId; readonly label: string; readonly actor: string; readonly target: string; readonly amount: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs: number; readonly crit: boolean; readonly shake: number; readonly shakeDir: ShakeDir; readonly inkFlash: boolean; readonly dashTo?: { readonly c: number; readonly r: number }; readonly setsTrap?: boolean; readonly clearsTrap?: boolean };
@@ -43,6 +44,25 @@ const roninPic = (body: Rgba, accent: Rgba): Pixels => bakeBox([
   [6, 4, 20, 5, STYLE_BIBLE.unitInk], [8, 5, 16, 3, accent], [7, 9, 18, 20, STYLE_BIBLE.unitInk],
   [9, 10, 14, 17, body], [10, 11, 12, 3, accent], [22, 12, 4, 13, accent],
 ]);
+function bakeWireBeam(orient: WireOrient): Pixels {
+  const px: Pixels = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) }, glow: Rgba = [72, 244, 255, 220], core: Rgba = [238, 244, 255, 255];
+  if (orient === "h") {
+    fillRect(px, 0, 14, 32, 4, glow);
+    fillRect(px, 0, 15, 32, 2, core);
+  } else if (orient === "v") {
+    fillRect(px, 14, 0, 4, 32, glow);
+    fillRect(px, 15, 0, 2, 32, core);
+  } else {
+    for (let i = 0; i < 32; i += 1) {
+      const y = orient === "d2" ? i : 31 - i;
+      fillRect(px, i - 1, y - 1, 3, 3, glow);
+      fillRect(px, i, y, 1, 1, core);
+    }
+  }
+  fillRect(px, 13, 13, 6, 6, STYLE_BIBLE.accentGold);
+  fillRect(px, 14, 14, 4, 4, core);
+  return px;
+}
 type LiveUnit = { id: string; name: string; side: "me" | "foe"; control: "player" | "ai"; role: "mc" | "ally" | "elite"; at: { c: number; r: number }; facing: SceneUnit["facing"]; val: number; maxVal: number; alive: boolean };
 export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full") {
   const cues = createCombatCues(), frameCache = createFrameCache(), pics = new Map<string, Pixels>([
@@ -52,12 +72,16 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     ["cd:tripwire", bakeBox([[2, 24, 28, 3, STYLE_BIBLE.accentGold], [4, 25, 24, 1, STYLE_BIBLE.accentCyan], [2, 20, 4, 8, STYLE_BIBLE.accentCrimson], [26, 20, 4, 8, STYLE_BIBLE.accentCrimson]])],
     ["cd:path-step", bakeBox([[12, 12, 8, 8, STYLE_BIBLE.accentCyan], [14, 14, 4, 4, [238, 244, 255, 255]]])],
     ["cd:target-box", bakeBox([[2, 2, 8, 2, STYLE_BIBLE.accentCyan], [2, 2, 2, 8, STYLE_BIBLE.accentCyan], [22, 2, 8, 2, STYLE_BIBLE.accentCyan], [28, 2, 2, 8, STYLE_BIBLE.accentCyan], [2, 28, 8, 2, STYLE_BIBLE.accentCyan], [2, 22, 2, 8, STYLE_BIBLE.accentCyan], [22, 28, 8, 2, STYLE_BIBLE.accentCyan], [28, 22, 2, 8, STYLE_BIBLE.accentCyan]])],
+    ["cd:wire-legal", bakeBox([[1, 1, 30, 30, [40, 180, 210, 42]], [1, 1, 30, 1, [72, 244, 255, 165]], [1, 30, 30, 1, [72, 244, 255, 165]], [1, 1, 1, 30, [72, 244, 255, 165]], [30, 1, 1, 30, [72, 244, 255, 165]]])],
+    ["cd:wire-sel", bakeBox([[0, 0, 32, 2, STYLE_BIBLE.accentGold], [0, 30, 32, 2, STYLE_BIBLE.accentGold], [0, 0, 2, 32, STYLE_BIBLE.accentGold], [30, 0, 2, 32, STYLE_BIBLE.accentGold]])],
+    ["cd:wire-h", bakeWireBeam("h")], ["cd:wire-v", bakeWireBeam("v")], ["cd:wire-d1", bakeWireBeam("d1")], ["cd:wire-d2", bakeWireBeam("d2")],
   ]);
-  let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, seq = 0, lastMove: DemoMoveId | null = null, focus = IDLE_X;
-  let preview: { readonly path: readonly { readonly c: number; readonly r: number }[]; readonly targetIds: readonly string[] } | null = null;
+  let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, trapOrient: WireOrient = "h", seq = 0, lastMove: DemoMoveId | null = null, focus = IDLE_X;
+  let preview: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null = null;
   const reset = (): void => {
     units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
     trapAt = null;
+    trapOrient = "h";
     preview = null;
     lastMove = null;
     focus = IDLE_X;
@@ -137,16 +161,46 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
         frameLayers.push({ band: "fxGround", sheet: { id: roof.id, columns: 1, fw: roof.px.w, fh: roof.px.h }, x: layerX, y: rows * tileH });
       }
     }
-    const pv = preview, previewLayers: Overlay[] = pv === null ? [] : [
+    const pv = preview, wv = pv?.wire, wirePreview: Overlay[] = wv === undefined ? [] : [
+      ...wv.legal.map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-legal", columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
+      ...(wv.tile === null ? [] : [
+        { band: "fxGround" as const, sheet: { id: "cd:wire-sel", columns: 1, fw: tileW, fh: tileH }, x: wv.tile.c * tileW, y: wv.tile.r * tileH },
+        ...wireBeamTiles(wv.tile, wv.orient, cols, rows).map((p): Overlay => ({ band: "fxAir", sheet: { id: "cd:wire-" + wv.orient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
+      ]),
+    ];
+    const previewLayers: Overlay[] = pv === null ? [] : [
       ...pv.path.map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
       ...units.filter((u) => u.alive && pv.targetIds.includes(u.id)).map((u): Overlay => ({ band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: u.at.c * tileW, y: u.at.r * tileH })),
     ];
-    const overlays: Overlay[] = [...frameLayers, ...previewLayers, ...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    const trapLayers: Overlay[] = trapAt === null ? [] : wireBeamTiles(trapAt, trapOrient, cols, rows).map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-" + trapOrient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH }));
+    const overlays: Overlay[] = [...frameLayers, ...wirePreview, ...previewLayers, ...trapLayers, ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
     const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
     return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
   };
-  const setPreview = (next: { readonly path: readonly { readonly c: number; readonly r: number }[]; readonly targetIds: readonly string[] } | null): void => {
+  const placeWire = (tile: GridPos, orient: WireOrient, nowMs: number): boolean => {
+    seq += 1;
+    trapAt = { ...tile };
+    trapOrient = orient;
+    lastMove = "tripwire";
+    const actionId = "demo:wire:" + seq;
+    cues.armImpact({ actionId, atMs: nowMs, impactMs: NO_MS, targetId: "wire", at: { ...tile }, valBefore: 1, valAfter: 1, maxVal: 1, amount: 0, badge: "WIRE SET!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", dx: 1, dy: 1, inkFlash: false, chain: "post-impact", onImpact: () => undefined });
+    cues.flushImpact(actionId, nowMs, reduce, shakeMode);
+    return true;
+  };
+  const moveUnit = (unitId: string, to: GridPos, nowMs: number): boolean => {
+    const u = units.find((it) => it.id === unitId && it.alive);
+    if (u === undefined) return false;
+    if (to.c !== u.at.c || to.r !== u.at.r) {
+      cues.spawnAfterimages(u.id, { ...u.at }, to, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
+      u.facing = to.c < u.at.c ? "W" : to.c > u.at.c ? "E" : u.facing;
+      u.at = { ...to };
+    }
+    const live = units.filter((it) => it.alive);
+    focus = (Math.min(...live.map((it) => it.at.c)) + Math.max(...live.map((it) => it.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
+    return true;
+  };
+  const setPreview = (next: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null): void => {
     preview = next;
   };
-  return { trigger, stepRoam, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
+  return { trigger, placeWire, moveUnit, stepRoam, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
 }
diff --git a/tools/play-stage/combat-hud-model.ts b/tools/play-stage/combat-hud-model.ts
index ce87481..5714c19 100644
--- a/tools/play-stage/combat-hud-model.ts
+++ b/tools/play-stage/combat-hud-model.ts
@@ -7,7 +7,9 @@ export type HudSkillSpec = { readonly id: string; readonly label: string; readon
 export type HudTargetCard = { readonly id: string; readonly badge: string; readonly name: string; readonly hp: number; readonly maxHp: number; readonly stepsOnHazard?: boolean | undefined };
 export type HudTargetPicker = { readonly skillId: string; readonly skillLabel: string; readonly targets: readonly HudTargetCard[] };
 export type HudQueueItem = { readonly id: string; readonly label: string };
-export type CombatHudState = { readonly unitId: string; readonly unitName: string; readonly waveLabel: string; readonly speed: 1 | 2; readonly paused: boolean; readonly readOnly?: boolean | undefined; readonly playing?: boolean | undefined; readonly auraDelta?: number | undefined; readonly disabledSkills?: readonly string[] | undefined; readonly targetPicker?: HudTargetPicker | undefined; readonly queue?: readonly HudQueueItem[] | undefined; readonly resources: readonly HudResourceSlot[]; readonly companion?: HudCompanionSpec | undefined; readonly skills: readonly HudSkillSpec[] };
+export type HudWirePicker = { readonly orient: "h" | "v" | "d1" | "d2"; readonly canConfirm: boolean };
+export type H3bWireLayout = { readonly tray: HudRect; readonly backBtn: HudRect; readonly orientBtns: readonly HudRect[]; readonly confirmBtn: HudRect };
+export type CombatHudState = { readonly unitId: string; readonly unitName: string; readonly waveLabel: string; readonly speed: 1 | 2; readonly paused: boolean; readonly readOnly?: boolean | undefined; readonly playing?: boolean | undefined; readonly auraDelta?: number | undefined; readonly disabledSkills?: readonly string[] | undefined; readonly targetPicker?: HudTargetPicker | undefined; readonly wirePicker?: HudWirePicker | undefined; readonly queue?: readonly HudQueueItem[] | undefined; readonly resources: readonly HudResourceSlot[]; readonly companion?: HudCompanionSpec | undefined; readonly skills: readonly HudSkillSpec[] };
 export type H3OverlayLayout = { readonly clearBtn: HudRect | null; readonly queueRibbon: HudRect | null; readonly queueChips: readonly HudRect[]; readonly pickerTray: HudRect | null; readonly pickerBack: HudRect | null; readonly targetCards: readonly HudRect[] };
 export type CtrTrackView = { readonly ctr: number; readonly maxCtr: number; readonly gapPx: number; readonly segments: readonly { readonly index: number; readonly filled: boolean; readonly widthPx: number }[] };
 export type HudRect = { readonly id: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number };
@@ -52,6 +54,14 @@ export function planH3OverlayLayout(base: CombatHudLayout, targetIds: readonly s
   const cardW = Math.max(HUD_DEFAULTS.minHitPx, Math.floor((trayW - g * (targetIds.length + 1)) / targetIds.length));
   return { clearBtn, queueRibbon, queueChips, pickerTray: { id: "picker-tray", x: p, y: trayY, w: trayW, h: pickerH }, pickerBack: { id: "picker-back", x: p + trayW - g - HUD_DEFAULTS.backW, y: trayY + g, w: HUD_DEFAULTS.backW, h: HUD_DEFAULTS.pickerHeadH }, targetCards: targetIds.map((id, i) => ({ id: "target-" + id, x: p + g + i * (cardW + g), y: trayY + HUD_DEFAULTS.pickerHeadH + g * 2, w: cardW, h: HUD_DEFAULTS.cardH })) };
 }
+export function planWireTrayLayout(base: CombatHudLayout, queueCount: number): H3bWireLayout {
+  const p = HUD_DEFAULTS.padPx, g = HUD_DEFAULTS.gapPx, hit = HUD_DEFAULTS.minHitPx, endBtn = base.buttons.find((b) => b.id === "end"), endY = endBtn !== undefined ? endBtn.y : base.orbPlate.y;
+  const bottom = (queueCount > HUD_DEFAULTS.zero ? endY - g - HUD_DEFAULTS.queueH : Math.min(base.orbPlate.y, endY)) - g, trayH = hit * 2 + g * 3, trayY = Math.max(base.portrait.y + base.portrait.h + g, bottom - trayH), trayW = base.viewW - p * 2;
+  const backBtn: HudRect = { id: "wire-back", x: p + g, y: trayY + g, w: HUD_DEFAULTS.backW, h: hit }, oStart = backBtn.x + backBtn.w + g, oAvail = trayW - g * 3 - backBtn.w, oW = Math.max(hit, Math.floor((oAvail - g * 3) / 4));
+  const orientBtns: HudRect[] = (["h", "v", "d1", "d2"] as const).map((id, i) => ({ id: "wire-orient-" + id, x: oStart + i * (oW + g), y: trayY + g, w: oW, h: hit }));
+  const confirmBtn: HudRect = { id: "wire-confirm", x: p + g, y: trayY + hit + g * 2, w: trayW - g * 2, h: hit };
+  return { tray: { id: "wire-tray", x: p, y: trayY, w: trayW, h: trayH }, backBtn, orientBtns, confirmBtn };
+}
 type RectOp = readonly [number, number, number, number, Rgba];
 const WHITE: Rgba = [238, 244, 255, 255], CLOAK: Rgba = [36, 44, 62, 255], HAT_HI: Rgba = [66, 78, 102, 255];
 function bakeRects(s: number, ops: readonly RectOp[]): Pixels {
diff --git a/tools/play-stage/combat-hud.ts b/tools/play-stage/combat-hud.ts
index 890edcf..0ca7876 100644
--- a/tools/play-stage/combat-hud.ts
+++ b/tools/play-stage/combat-hud.ts
@@ -1,8 +1,8 @@
 import type { Pixels } from "../../src/runtime/render/index.ts";
-import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, planH3OverlayLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
-export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void; readonly onTargetPick?: (targetId: string) => void; readonly onTargetCancel?: () => void; readonly onQueueRemove?: (actionId: string) => void; readonly onQueueClear?: () => void; readonly onReady?: () => void };
+import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, planH3OverlayLayout, planWireTrayLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
+export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void; readonly onTargetPick?: (targetId: string) => void; readonly onTargetCancel?: () => void; readonly onQueueRemove?: (actionId: string) => void; readonly onQueueClear?: () => void; readonly onReady?: () => void; readonly onWireOrient?: (orient: "h" | "v" | "d1" | "d2") => void; readonly onWireConfirm?: () => void; readonly onWireCancel?: () => void };
 export type CombatHudHandle = { readonly el: HTMLElement; update(state: CombatHudState): void; remove(): void };
-const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}.ch-orb-wrap{position:relative;display:flex}.ch-orb-wrap:nth-child(2){align-self:flex-end}.ch-orb-delta{position:absolute;top:-5px;right:-4px;z-index:2;padding:1px 4px;background:#0a1426;border:1px solid #48f4ff;color:#48f4ff;font:700 10px monospace;line-height:11px}.ch-end.ready{border-color:#48f4ff;background:#102b3c;color:#48f4ff;box-shadow:0 0 8px rgba(72,244,255,0.45)}.ch-clear{position:fixed;pointer-events:auto;border:2px solid #8a7340;background:#141a2c;color:#eef4ff;font:700 11px monospace}.ch-queue{position:fixed;pointer-events:auto;display:flex;align-items:center;gap:2px;padding:0 4px;overflow:hidden}.ch-qchip{min-width:44px;min-height:44px;width:76px;border:1px solid #d8b24c;background:#141d32;color:#eef4ff;font:700 9px monospace;padding:0 1px;cursor:pointer;white-space:nowrap;display:flex;align-items:center;justify-content:center}.ch-qsep{color:#f8cc48;font-size:10px;font-weight:700}.ch-picker{position:fixed;pointer-events:auto}.ch-phead{position:absolute;left:8px;top:14px;font:700 12px monospace;color:#f8cc48;letter-spacing:0.6px}.ch-pback{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#182038;color:#eef4ff;font:700 11px monospace}.ch-tcard{position:fixed;pointer-events:auto;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:4px 8px;border:2px solid #d8b24c;background:#121a30;text-align:left}.ch-trow{display:flex;align-items:center;gap:5px;width:100%;font-size:11px;font-weight:700}.ch-tbadge{padding:1px 4px;background:#f8cc48;color:#0c1020;font-size:10px;font-weight:700}.ch-thaz{margin-left:auto;color:#ff6670;font-size:9px}.ch-thp{width:100%;height:6px;background:#1b1620;border:1px solid #6b3040;overflow:hidden}.ch-thp-fill{height:100%;background:#ff4d64}.ch-thp-txt{font-size:9px;color:#b8c8e8}";
+const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}.ch-orb-wrap{position:relative;display:flex}.ch-orb-wrap:nth-child(2){align-self:flex-end}.ch-orb-delta{position:absolute;top:-5px;right:-4px;z-index:2;padding:1px 4px;background:#0a1426;border:1px solid #48f4ff;color:#48f4ff;font:700 10px monospace;line-height:11px}.ch-end.ready{border-color:#48f4ff;background:#102b3c;color:#48f4ff;box-shadow:0 0 8px rgba(72,244,255,0.45)}.ch-clear{position:fixed;pointer-events:auto;border:2px solid #8a7340;background:#141a2c;color:#eef4ff;font:700 11px monospace}.ch-queue{position:fixed;pointer-events:auto;display:flex;align-items:center;gap:2px;padding:0 4px;overflow:hidden}.ch-qchip{min-width:44px;min-height:44px;width:76px;border:1px solid #d8b24c;background:#141d32;color:#eef4ff;font:700 9px monospace;padding:0 1px;cursor:pointer;white-space:nowrap;display:flex;align-items:center;justify-content:center}.ch-qsep{color:#f8cc48;font-size:10px;font-weight:700}.ch-picker{position:fixed;pointer-events:auto}.ch-phead{position:absolute;left:8px;top:14px;font:700 12px monospace;color:#f8cc48;letter-spacing:0.6px}.ch-pback{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#182038;color:#eef4ff;font:700 11px monospace}.ch-tcard{position:fixed;pointer-events:auto;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:4px 8px;border:2px solid #d8b24c;background:#121a30;text-align:left}.ch-trow{display:flex;align-items:center;gap:5px;width:100%;font-size:11px;font-weight:700}.ch-tbadge{padding:1px 4px;background:#f8cc48;color:#0c1020;font-size:10px;font-weight:700}.ch-thaz{margin-left:auto;color:#ff6670;font-size:9px}.ch-thp{width:100%;height:6px;background:#1b1620;border:1px solid #6b3040;overflow:hidden}.ch-thp-fill{height:100%;background:#ff4d64}.ch-thp-txt{font-size:9px;color:#b8c8e8}.ch-wtray{position:fixed;pointer-events:auto}.ch-worient{position:fixed;pointer-events:auto;border:2px solid #8a7340;background:#121a30;color:#48f4ff;font:700 18px monospace}.ch-worient.on{border-color:#f8cc48;background:#1b2c44;color:#eef4ff;box-shadow:inset 0 0 0 1px #48f4ff}.ch-wconfirm{position:fixed;pointer-events:auto;border:2px solid #48f4ff;background:#123044;color:#eef4ff;font:700 12px monospace;letter-spacing:0.8px}";
 const pct = (v: number, m: number): string => Math.max(0, Math.min(100, Math.round((v / m) * 100))) + "%";
 const EMPTY_Q: readonly never[] = [];
 const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>): HTMLElementTagNameMap[K] => Object.assign(document.createElement(tag), props);
@@ -48,7 +48,18 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
   pickerTray.append(pickerHead);
   const miniCanvas = mk("canvas", { width: HUD_DEFAULTS.miniSize, height: HUD_DEFAULTS.miniSize, className: "ch-mini" });
   const skillButtons = new Map<string, HTMLButtonElement>();
-  el.append(portrait, topRight, orbPlate, endBtn, clearBtn, queueBar, pickerTray, pickerBack);
+  const wireTray = mk("div", { id: "combat-wire-tray", className: "ch-plate ch-wtray" }), wireBack = mk("button", { type: "button", className: "ch-btn ch-pback", textContent: "< BACK" }), wireConfirm = mk("button", { type: "button", className: "ch-btn ch-wconfirm", textContent: "SET WIRE > QUEUE" });
+  wireBack.dataset["hud"] = "wire-back";
+  wireBack.addEventListener("click", () => cb.onWireCancel?.());
+  wireConfirm.dataset["hud"] = "wire-confirm";
+  wireConfirm.addEventListener("click", () => cb.onWireConfirm?.());
+  const wireOrients = ([["h", "—"], ["v", "|"], ["d1", "/"], ["d2", "\\"]] as const).map(([id, glyph]) => {
+    const b = mk("button", { type: "button", className: "ch-btn ch-worient", textContent: glyph });
+    b.dataset["hud"] = "wire-orient-" + id;
+    b.addEventListener("click", () => cb.onWireOrient?.(id));
+    return { id, b };
+  });
+  el.append(portrait, topRight, orbPlate, endBtn, clearBtn, queueBar, pickerTray, pickerBack, wireTray, wireBack, wireConfirm, ...wireOrients.map((o) => o.b));
   let lastState = initial;
   const update = (state: CombatHudState): void => {
     lastState = state;
@@ -98,6 +109,23 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
         el.append(tb);
       });
     }
+    const wp = state.wirePicker, showWire = wp !== undefined && !locked, wl = planWireTrayLayout(layout, qItems.length);
+    wireTray.style.display = showWire ? "block" : "none";
+    wireBack.style.display = showWire ? "flex" : "none";
+    wireConfirm.style.display = showWire ? "flex" : "none";
+    wireOrients.forEach((o, i) => {
+      o.b.style.display = showWire ? "flex" : "none";
+      o.b.classList.toggle("on", wp?.orient === o.id);
+      if (showWire) {
+        place(o.b, wl.orientBtns[i]);
+      }
+    });
+    if (showWire) {
+      place(wireTray, wl.tray);
+      place(wireBack, wl.backBtn);
+      place(wireConfirm, wl.confirmBtn);
+      wireConfirm.disabled = !wp.canConfirm;
+    }
     waveEl.textContent = state.waveLabel;
     speedBtn.textContent = state.speed === HUD_DEFAULTS.fastScale ? "2X" : "1X";
     speedBtn.classList.toggle("active", state.speed === HUD_DEFAULTS.fastScale);
diff --git a/tools/play-stage/combat-queue.ts b/tools/play-stage/combat-queue.ts
index 16cb634..1143c75 100644
--- a/tools/play-stage/combat-queue.ts
+++ b/tools/play-stage/combat-queue.ts
@@ -1,16 +1,34 @@
 export type GridPos = { readonly c: number; readonly r: number };
+export type WireOrient = "h" | "v" | "d1" | "d2";
 export type QueueUnit = { readonly id: string; readonly label: string; readonly name: string; readonly side: "me" | "foe"; readonly at: GridPos; readonly hp: number; readonly maxHp: number; readonly alive: boolean };
 export type QueueSkillSpec = { readonly id: string; readonly label: string; readonly cost: number; readonly targetType: "unit" | "tile"; readonly range: number; readonly ultGain: number; readonly clearsUlt?: boolean | undefined };
-export type QueuedAction = { readonly id: string; readonly skillId: string; readonly label: string; readonly targetId: string; readonly targetLabel: string; readonly cost: number };
+export type QueuedAction = { readonly id: string; readonly skillId: string; readonly label: string; readonly targetId: string; readonly targetLabel: string; readonly cost: number; readonly targetType?: "unit" | "tile" | "move" | undefined; readonly tile?: GridPos | undefined; readonly orient?: WireOrient | undefined };
 export type WalkPath = { readonly tiles: readonly GridPos[]; readonly stepsOnHazard: boolean; readonly reachable: boolean };
 export type QueueStepPreview = { readonly action: QueuedAction; readonly valid: boolean; readonly reason?: string | undefined; readonly path: WalkPath; readonly endPos: GridPos; readonly auraAfter: number };
 export type QueuePreview = { readonly steps: readonly QueueStepPreview[]; readonly projectedAura: number; readonly auraDelta: number; readonly projectedUlt: number; readonly projectedPos: GridPos; readonly canQueue: (skill: QueueSkillSpec) => boolean };
 export type PlaybackOutcome = { readonly actionId: string; readonly skillId: string; readonly targetId: string; readonly outcome: "executed" | "cancel_and_refund"; readonly refundedAura: number; readonly reason?: string | undefined };
 export type PlaybackLive = { readonly cols: number; readonly rows: number; readonly hazards: readonly GridPos[]; readonly actor: () => QueueUnit | undefined; readonly target: (id: string) => QueueUnit | undefined; readonly blocked: (actorId: string) => readonly GridPos[]; readonly skill: (id: string) => QueueSkillSpec | undefined; readonly execute: (step: QueuedAction, path: WalkPath, nowMs: number) => void; readonly refund: (amount: number) => void };
-export const QUEUE_DEFAULTS = { maxQueueLen: 4, maxBfsVisited: 128, stepMs: 420, defaultRange: 1, minRow: 1, zero: 0, safeCost: 1, hazardPenalty: 16, maxUlt: 100, infCost: 999999, fallbackBadge: "?" } as const;
+export const QUEUE_DEFAULTS = { maxQueueLen: 4, maxBfsVisited: 128, stepMs: 420, defaultRange: 1, minRow: 1, zero: 0, safeCost: 1, hazardPenalty: 16, maxUlt: 100, infCost: 999999, fallbackBadge: "?", defaultWireOrient: "h" as WireOrient } as const;
+export const WIRE_ORIENTS: readonly { readonly id: WireOrient; readonly glyph: string; readonly dc: number; readonly dr: number }[] = [{ id: "h", glyph: "—", dc: 1, dr: 0 }, { id: "v", glyph: "|", dc: 0, dr: 1 }, { id: "d1", glyph: "/", dc: 1, dr: -1 }, { id: "d2", glyph: "\\", dc: 1, dr: 1 }];
+export const MOVE_SKILL_SPEC: QueueSkillSpec = { id: "move", label: "MOVE", cost: 0, targetType: "tile", range: 0, ultGain: 0 };
 export const DEMO_QUEUE_SKILLS: Readonly<Record<string, QueueSkillSpec>> = { iaido: { id: "iaido", label: "IAIDO", cost: 0, targetType: "unit", range: 1, ultGain: 15 }, dash: { id: "dash", label: "DASH", cost: 15, targetType: "unit", range: 1, ultGain: 20 }, wire: { id: "wire", label: "WIRE", cost: 20, targetType: "tile", range: 2, ultGain: 0 }, ult: { id: "ult", label: "ULT", cost: 0, targetType: "unit", range: 2, ultGain: 0, clearsUlt: true } };
 const DIRS: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]], UNREACHABLE: WalkPath = { tiles: [], stepsOnHazard: false, reachable: false };
 const keyOf = (p: GridPos): string => p.c + "," + p.r, dist = (a: GridPos, b: GridPos): number => Math.abs(a.c - b.c) + Math.abs(a.r - b.r);
+const inGrid = (p: GridPos, cols: number, rows: number): boolean => p.c >= QUEUE_DEFAULTS.zero && p.c < cols && p.r >= QUEUE_DEFAULTS.minRow && p.r < rows;
+export function legalWireTiles(cols: number, rows: number, units: readonly QueueUnit[], queuedTiles: readonly GridPos[] = []): readonly GridPos[] {
+  const taken = new Set<string>([...units.filter((u) => u.alive).map((u) => keyOf(u.at)), ...queuedTiles.map(keyOf)]);
+  return Array.from({ length: Math.max(QUEUE_DEFAULTS.zero, rows - QUEUE_DEFAULTS.minRow) * cols }, (_, i) => ({ c: i % cols, r: QUEUE_DEFAULTS.minRow + Math.floor(i / cols) })).filter((p) => !taken.has(keyOf(p)));
+}
+export function pickDefaultWireTile(legal: readonly GridPos[], actorAt: GridPos, foes: readonly QueueUnit[]): GridPos | null {
+  if (legal.length === QUEUE_DEFAULTS.zero) return null;
+  const near = foes.filter((f) => f.alive).sort((a, b) => dist(actorAt, a.at) - dist(actorAt, b.at))[QUEUE_DEFAULTS.zero];
+  const midC = near !== undefined ? (actorAt.c + near.at.c) / 2 : actorAt.c + 1, midR = near !== undefined ? (actorAt.r + near.at.r) / 2 : actorAt.r;
+  return [...legal].sort((a, b) => (Math.abs(a.c - midC) + Math.abs(a.r - midR)) - (Math.abs(b.c - midC) + Math.abs(b.r - midR)) || a.c - b.c || a.r - b.r)[QUEUE_DEFAULTS.zero] ?? null;
+}
+export function wireBeamTiles(center: GridPos, orient: WireOrient, cols: number, rows: number): readonly GridPos[] {
+  const spec = WIRE_ORIENTS.find((o) => o.id === orient) ?? WIRE_ORIENTS[QUEUE_DEFAULTS.zero];
+  return spec === undefined ? [center] : [-1, 0, 1].map((k) => ({ c: center.c + spec.dc * k, r: center.r + spec.dr * k })).filter((p) => inGrid(p, cols, rows));
+}
 export function findAutoWalkPath(from: GridPos, targetAt: GridPos, cols: number, rows: number, blocked: readonly GridPos[], hazards: readonly GridPos[], range: number = QUEUE_DEFAULTS.defaultRange): WalkPath {
   if (dist(from, targetAt) <= range) return { tiles: [from], stepsOnHazard: false, reachable: true };
   const blockSet = new Set(blocked.map(keyOf)), hazSet = new Set(hazards.map(keyOf)), startKey = keyOf(from);
@@ -39,20 +57,37 @@ export function findAutoWalkPath(from: GridPos, targetAt: GridPos, cols: number,
   }
   return UNREACHABLE;
 }
+function evalStep(action: QueuedAction, pos: GridPos, cols: number, rows: number, blocked: readonly GridPos[], hazards: readonly GridPos[], target: QueueUnit | undefined, skill: QueueSkillSpec | undefined, usedTiles: ReadonlySet<string>): { readonly path: WalkPath; readonly reason: string | undefined } {
+  if (skill === undefined) return { path: UNREACHABLE, reason: "unknown_skill" };
+  const blockSet = new Set(blocked.map(keyOf)), t = action.tile, tk = t !== undefined ? keyOf(t) : "";
+  if (action.targetType === "tile") {
+    const ok = t !== undefined && inGrid(t, cols, rows) && !blockSet.has(tk) && tk !== keyOf(pos) && !usedTiles.has(tk);
+    return { path: ok ? { tiles: [pos], stepsOnHazard: false, reachable: true } : UNREACHABLE, reason: ok ? undefined : "tile_blocked" };
+  }
+  if (action.targetType === "move") {
+    const path = t !== undefined && inGrid(t, cols, rows) && !blockSet.has(tk) ? findAutoWalkPath(pos, t, cols, rows, blocked, hazards, QUEUE_DEFAULTS.zero) : UNREACHABLE;
+    return { path, reason: path.reachable ? undefined : "tile_blocked" };
+  }
+  const path = target?.alive ? findAutoWalkPath(pos, target.at, cols, rows, blocked, hazards, skill.range) : UNREACHABLE;
+  return { path, reason: !target?.alive ? "target_ko" : !path.reachable ? "unreachable" : undefined };
+}
 export function previewQueue(initial: { readonly actorId: string; readonly aura: number; readonly ult: number; readonly cols: number; readonly rows: number }, queue: readonly QueuedAction[], units: readonly QueueUnit[], hazards: readonly GridPos[], skills: Readonly<Record<string, QueueSkillSpec>>): QueuePreview {
   const actor = units.find((u) => u.id === initial.actorId), capped = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
   let pos: GridPos = actor !== undefined ? actor.at : { c: QUEUE_DEFAULTS.zero, r: QUEUE_DEFAULTS.minRow }, aura = initial.aura, ult = initial.ult;
-  const blocked = units.filter((u) => u.alive && u.id !== initial.actorId).map((u) => u.at), steps: QueueStepPreview[] = [];
+  const blocked = units.filter((u) => u.alive && u.id !== initial.actorId).map((u) => u.at), usedTiles = new Set<string>(), steps: QueueStepPreview[] = [];
   for (const action of capped) {
-    const skill = skills[action.skillId], target = units.find((u) => u.id === action.targetId && u.alive);
-    const path = target !== undefined && skill !== undefined ? findAutoWalkPath(pos, target.at, initial.cols, initial.rows, blocked, hazards, skill.range) : UNREACHABLE;
-    const reason = skill === undefined ? "unknown_skill" : target === undefined ? "target_ko" : aura < action.cost ? "low_aura" : !path.reachable ? "unreachable" : undefined;
+    const skill = skills[action.skillId] ?? (action.targetType === "move" ? MOVE_SKILL_SPEC : undefined);
+    const ev = evalStep(action, pos, initial.cols, initial.rows, blocked, hazards, units.find((u) => u.id === action.targetId && u.alive), skill, usedTiles);
+    const reason = ev.reason ?? (aura < action.cost ? "low_aura" : undefined);
     if (reason === undefined && skill !== undefined) {
       aura -= action.cost;
       ult = skill.clearsUlt === true ? QUEUE_DEFAULTS.zero : Math.min(QUEUE_DEFAULTS.maxUlt, ult + skill.ultGain);
-      pos = path.tiles[path.tiles.length - 1] ?? pos;
+      pos = ev.path.tiles[ev.path.tiles.length - 1] ?? pos;
+      if (action.targetType === "tile" && action.tile !== undefined) {
+        usedTiles.add(keyOf(action.tile));
+      }
     }
-    steps.push({ action, valid: reason === undefined, ...(reason === undefined ? {} : { reason }), path, endPos: pos, auraAfter: aura });
+    steps.push({ action, valid: reason === undefined, ...(reason === undefined ? {} : { reason }), path: ev.path, endPos: pos, auraAfter: aura });
   }
   return { steps, projectedAura: aura, auraDelta: aura - initial.aura, projectedUlt: ult, projectedPos: pos, canQueue: (skill: QueueSkillSpec): boolean => capped.length < QUEUE_DEFAULTS.maxQueueLen && aura >= skill.cost };
 }
@@ -66,19 +101,19 @@ export function createQueuePlayback(stepMs: number = QUEUE_DEFAULTS.stepMs) {
   };
   const tick = (nowMs: number, live: PlaybackLive): readonly PlaybackOutcome[] => {
     const emitted: PlaybackOutcome[] = [];
+    const noUsed = new Set<string>();
     while (playing && pending.length > QUEUE_DEFAULTS.zero && nowMs >= nextAtMs) {
       const step = pending.shift();
       if (step === undefined) continue;
-      const actor = live.actor(), target = live.target(step.targetId), skill = live.skill(step.skillId);
-      const path = actor?.alive && target?.alive && skill !== undefined ? findAutoWalkPath(actor.at, target.at, live.cols, live.rows, live.blocked(actor.id), live.hazards, skill.range) : UNREACHABLE;
-      const reason = !actor?.alive ? "actor_ko" : !target?.alive ? "target_ko" : skill === undefined ? "unknown_skill" : !path.reachable ? "unreachable" : undefined;
-      const rec: PlaybackOutcome = reason !== undefined ? { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "cancel_and_refund", refundedAura: step.cost, reason } : { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "executed", refundedAura: QUEUE_DEFAULTS.zero };
+      const actor = live.actor(), skill = live.skill(step.skillId) ?? (step.targetType === "move" ? MOVE_SKILL_SPEC : undefined);
+      const ev = !actor?.alive ? { path: UNREACHABLE, reason: "actor_ko" } : evalStep(step, actor.at, live.cols, live.rows, live.blocked(actor.id), live.hazards, live.target(step.targetId), skill, noUsed);
+      const rec: PlaybackOutcome = ev.reason !== undefined ? { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "cancel_and_refund", refundedAura: step.cost, reason: ev.reason } : { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "executed", refundedAura: QUEUE_DEFAULTS.zero };
       outcomes.push(rec);
       emitted.push(rec);
-      if (reason !== undefined) {
+      if (ev.reason !== undefined) {
         live.refund(step.cost);
       } else {
-        live.execute(step, path, nowMs);
+        live.execute(step, ev.path, nowMs);
         nextAtMs = nowMs + stepMs;
         break;
       }
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index e66c1a4..10ecdcc 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -20,9 +20,9 @@ import { createTouch } from "./touch.ts";
 import { COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.ts";
 import { createCombatHud } from "./combat-hud.ts";
 import { HUD_DEFAULTS, type CombatHudState } from "./combat-hud-model.ts";
-import { DEMO_QUEUE_SKILLS, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, previewQueue, type GridPos, type QueuedAction, type QueueUnit } from "./combat-queue.ts";
+import { DEMO_QUEUE_SKILLS, MOVE_SKILL_SPEC, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, legalWireTiles, pickDefaultWireTile, previewQueue, type GridPos, type QueuedAction, type QueueUnit, type WireOrient } from "./combat-queue.ts";
 import { createDpad } from "./dpad.ts";
-import { planStageFrame, type FramePreference } from "./stage-frame.ts";
+import { clientToStageTile, planStageFrame, type FramePreference, type StageFrame } from "./stage-frame.ts";
 import { DEV } from "./dev.ts"; // dev-only
 
 const NO_RULE_UNITS: readonly { readonly id: string; readonly hp: number }[] = [];
@@ -208,7 +208,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
   const rawFrame = new URLSearchParams(location.search).get("frame"), prefer: FramePreference = rawFrame === "vertical" || rawFrame === "corridor" ? rawFrame : "auto";
   const reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
   const clock = createClock({ stepMs: 16 }), demo = createCombatDemo(reduceMotion, shakeSetting);
-  let onCombatTick: (nowMs: number) => void = () => undefined;
+  let onCombatTick: (nowMs: number) => void = () => undefined, lastFrame: StageFrame | null = null;
   const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message: string) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
   const load = (id: string): Promise<OffscreenCanvas> => {
     const px = demo.pixels(id);
@@ -223,6 +223,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     view: () => {
       const ratio = devicePixelRatio || 1, b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, ratio);
       const frame = planStageFrame(b.devW, b.devH, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, demo.focusX(), prefer);
+      lastFrame = frame;
       const nowMs = clock.now();
       onCombatTick(nowMs);
       const out = demo.scene(nowMs, frame);
@@ -240,7 +241,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
   }
   const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr")), badges = ["A", "B", "C", "D"], hazards: readonly GridPos[] = [], playback = createQueuePlayback();
   const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0", readOnly = q.get("readonly") === "1";
-  let aura = 60, ult = 75, ctr = maxCtr, wave = 1, qSeq = 0, pickingSkill: string | null = null, queue: QueuedAction[] = [];
+  let aura = 60, ult = 75, ctr = maxCtr, wave = 1, qSeq = 0, pickingSkill: string | null = null, wireState: { tile: GridPos | null; orient: WireOrient } | null = null, queue: QueuedAction[] = [];
   const liveUnits = (): QueueUnit[] => {
     let fi = 0;
     return demo.units.map((u) => ({ id: u.id, label: u.side === "foe" ? (badges[fi++] ?? QUEUE_DEFAULTS.fallbackBadge) : "M", name: u.name.split(" ")[0] ?? u.name, side: u.side, at: u.at, hp: u.val, maxHp: u.maxVal, alive: u.alive }));
@@ -251,16 +252,20 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     const foes = units.filter((u) => u.side === "foe" && u.alive), blocked = units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at), pick = pickingSkill !== null ? DEMO_QUEUE_SKILLS[pickingSkill] : undefined;
     const targetPicker = pick !== undefined && foes.length > 0 ? { skillId: pick.id, skillLabel: pick.label, targets: foes.map((f) => ({ id: f.id, badge: f.label, name: f.name, hp: f.hp, maxHp: f.maxHp, stepsOnHazard: findAutoWalkPath(prev.projectedPos, f.at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick.range).stepsOnHazard })) } : undefined;
     const path = targetPicker !== undefined && foes[0] !== undefined ? findAutoWalkPath(prev.projectedPos, foes[0].at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick?.range ?? QUEUE_DEFAULTS.defaultRange).tiles.slice(1) : prev.steps.flatMap((s) => s.path.tiles.slice(1));
-    const targetIds = targetPicker !== undefined ? foes.map((f) => f.id) : queue.map((a) => a.targetId);
-    demo.setPreview(path.length > 0 || targetIds.length > 0 ? { path, targetIds } : null);
+    const targetIds = targetPicker !== undefined ? foes.map((f) => f.id) : queue.filter((a) => a.targetType === undefined || a.targetType === "unit").map((a) => a.targetId);
+    const wireSpec = DEMO_QUEUE_SKILLS["wire"], qTiles = [...queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile as GridPos), prev.projectedPos];
+    const legal = wireState !== null ? legalWireTiles(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, units, qTiles) : [];
+    const wCost = wireState !== null && wireSpec !== undefined ? wireSpec.cost : QUEUE_DEFAULTS.zero;
+    const wirePrev = wireState !== null ? { legal, tile: wireState.tile, orient: wireState.orient } : undefined;
+    demo.setPreview(path.length > 0 || targetIds.length > 0 || wirePrev !== undefined ? { path, targetIds, ...(wirePrev === undefined ? {} : { wire: wirePrev }) } : null);
     return {
-      unitId: "arbiter", unitName: "Arbiter", waveLabel: "W" + wave + "/2", readOnly, playing: playback.isPlaying(), auraDelta: prev.auraDelta,
-      disabledSkills: Object.values(DEMO_QUEUE_SKILLS).filter((s) => !prev.canQueue(s)).map((s) => s.id), targetPicker,
+      unitId: "arbiter", unitName: "Arbiter", waveLabel: "W" + wave + "/2", readOnly, playing: playback.isPlaying(), auraDelta: prev.auraDelta - wCost,
+      disabledSkills: Object.values(DEMO_QUEUE_SKILLS).filter((s) => !prev.canQueue(s)).map((s) => s.id), targetPicker, wirePicker: wireState !== null ? { orient: wireState.orient, canConfirm: wireState.tile !== null && wireSpec !== undefined && prev.canQueue(wireSpec) } : undefined,
       queue: queue.map((a) => ({ id: a.id, label: a.label + " [" + a.targetLabel + "]" })),
       speed: clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.fastScale : HUD_DEFAULTS.normalScale, paused: clock.paused,
       resources: [
         { id: "hp", label: "HP", shape: "orb", tone: "ruby", value: mc ? mc.val : 0, max: mc ? mc.maxVal : 120 },
-        { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: prev.projectedAura, max: 100 },
+        { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: Math.max(QUEUE_DEFAULTS.zero, prev.projectedAura - wCost), max: 100 },
         { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: ctr, max: maxCtr },
         { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: prev.projectedUlt, max: 100 },
       ],
@@ -285,12 +290,15 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       const spec = DEMO_QUEUE_SKILLS[id];
       if (spec === undefined) return;
       if (spec.targetType === "unit") {
+        wireState = null;
         pickingSkill = pickingSkill === id ? null : id;
-      } else if (aura >= spec.cost) {
+      } else if (wireState !== null) {
+        wireState = null;
+      } else {
         pickingSkill = null;
-        demo.trigger("tripwire", clock.now());
-        aura = Math.max(0, aura - spec.cost);
-        driver.touch();
+        const units = liveUnits(), prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
+        const legal = legalWireTiles(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, units, [...queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile as GridPos), prev.projectedPos]);
+        wireState = { tile: pickDefaultWireTile(legal, prev.projectedPos, units.filter((u) => u.side === "foe" && u.alive)), orient: QUEUE_DEFAULTS.defaultWireOrient };
       }
       hud.update(hudState());
     },
@@ -303,13 +311,23 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     },
     onTargetCancel: () => hud.update(((pickingSkill = null), hudState())),
     onQueueRemove: (id) => hud.update(((queue = queue.filter((a) => a.id !== id)), hudState())),
-    onQueueClear: () => hud.update(((queue = []), (pickingSkill = null), hudState())),
+    onWireOrient: (orient) => wireState !== null && hud.update(((wireState = { ...wireState, orient }), hudState())),
+    onWireConfirm: () => {
+      const spec = DEMO_QUEUE_SKILLS["wire"];
+      if (wireState === null || wireState.tile === null || spec === undefined) return;
+      queue = [...queue, { id: "q-" + (++qSeq), skillId: spec.id, label: spec.label, targetType: "tile", targetId: "tile:" + wireState.tile.c + "," + wireState.tile.r, targetLabel: "TILE", cost: spec.cost, tile: wireState.tile, orient: wireState.orient }];
+      wireState = null;
+      hud.update(hudState());
+    },
+    onWireCancel: () => hud.update(((wireState = null), hudState())),
+    onQueueClear: () => hud.update(((queue = []), (pickingSkill = null), (wireState = null), hudState())),
     onReady: () => {
       if (queue.length === 0 || playback.isPlaying()) return;
       const batch = queue;
       aura = Math.max(0, aura - batch.reduce((s, a) => s + a.cost, 0));
       queue = [];
       pickingSkill = null;
+      wireState = null;
       playback.start(batch, clock.now());
       driver.touch();
       hud.update(hudState());
@@ -317,6 +335,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     onEnd: () => {
       queue = [];
       pickingSkill = null;
+      wireState = null;
       if (!demo.units.some((u) => u.side === "foe" && u.alive)) {
         demo.reset();
         wave = wave === 1 ? 2 : 1;
@@ -332,10 +351,16 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     const emitted = playback.tick(nowMs, {
       cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows, hazards,
       actor: () => liveUnits().find((u) => u.id === "arbiter"), target: (id) => liveUnits().find((u) => u.id === id),
-      blocked: (aid) => liveUnits().filter((u) => u.alive && u.id !== aid).map((u) => u.at), skill: (id) => DEMO_QUEUE_SKILLS[id],
+      blocked: (aid) => liveUnits().filter((u) => u.alive && u.id !== aid).map((u) => u.at), skill: (id) => DEMO_QUEUE_SKILLS[id] ?? (id === "move" ? MOVE_SKILL_SPEC : undefined),
       refund: (amt) => (aura = Math.min(100, aura + amt)),
       execute: (step, path, t) => {
-        demo.trigger(step.skillId === "iaido" ? "iaido" : step.skillId === "dash" ? "dash-through" : step.targetId === "ronin-2" ? "execution" : "crit-ko", t, true, step.targetId, path.tiles[path.tiles.length - 1]);
+        if (step.targetType === "tile" && step.tile !== undefined) {
+          demo.placeWire(step.tile, step.orient ?? QUEUE_DEFAULTS.defaultWireOrient, t);
+        } else if (step.targetType === "move" && step.tile !== undefined) {
+          demo.moveUnit("arbiter", step.tile, t);
+        } else {
+          demo.trigger(step.skillId === "iaido" ? "iaido" : step.skillId === "dash" ? "dash-through" : step.targetId === "ronin-2" ? "execution" : "crit-ko", t, true, step.targetId, path.tiles[path.tiles.length - 1]);
+        }
         const sp = DEMO_QUEUE_SKILLS[step.skillId];
         ult = sp === undefined ? ult : sp.clearsUlt === true ? 0 : Math.min(100, ult + sp.ultGain);
       },
@@ -344,6 +369,25 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       hud.update(hudState());
     }
   };
+  canvas.addEventListener("pointerdown", (ev) => {
+    if (readOnly || playback.isPlaying() || lastFrame === null) return;
+    const b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1);
+    const hit = clientToStageTile(ev.clientX, ev.clientY, canvas.getBoundingClientRect(), b.devW, b.devH, lastFrame, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH);
+    if (hit === null || hit.r < QUEUE_DEFAULTS.minRow) return;
+    const units = liveUnits(), prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
+    if (wireState !== null) {
+      const qTiles = [...queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile as GridPos), prev.projectedPos];
+      if (legalWireTiles(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, units, qTiles).some((t) => t.c === hit.c && t.r === hit.r)) {
+        hud.update(((wireState = { ...wireState, tile: hit }), hudState()));
+      }
+      return;
+    }
+    if (pickingSkill !== null || queue.length >= QUEUE_DEFAULTS.maxQueueLen) return;
+    const blocked = units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at);
+    if ((hit.c === prev.projectedPos.c && hit.r === prev.projectedPos.r) || blocked.some((p) => p.c === hit.c && p.r === hit.r) || !findAutoWalkPath(prev.projectedPos, hit, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, QUEUE_DEFAULTS.zero).reachable) return;
+    queue = [...queue, { id: "q-" + (++qSeq), skillId: "move", label: "MOVE", targetType: "move", targetId: "tile:" + hit.c + "," + hit.r, targetLabel: hit.c + "," + hit.r, cost: QUEUE_DEFAULTS.zero, tile: hit }];
+    hud.update(hudState());
+  });
   driver.start();
 }
 const bootCanvas = document.querySelector("#board");
diff --git a/tools/play-stage/stage-frame.ts b/tools/play-stage/stage-frame.ts
index 16dab6f..1105d57 100644
--- a/tools/play-stage/stage-frame.ts
+++ b/tools/play-stage/stage-frame.ts
@@ -43,3 +43,10 @@ export const DPAD_DIRS: readonly { readonly dir: DpadDir; readonly dc: number; r
   { dir: "E", dc: 1, dr: 0, label: "Move right", glyph: "▶", col: 3, row: 2 },
   { dir: "S", dc: 0, dr: 1, label: "Move down", glyph: "▼", col: 2, row: 3 },
 ];
+export function clientToStageTile(clientX: number, clientY: number, rect: { readonly left: number; readonly top: number; readonly width: number; readonly height: number }, devW: number, devH: number, frame: StageFrame, cols: number, rows: number, tileW: number, tileH: number): { readonly c: number; readonly r: number } | null {
+  const safeW = Math.max(STAGE_FRAME.one, rect.width), safeH = Math.max(STAGE_FRAME.one, rect.height);
+  const devX = (clientX - rect.left) * (devW / safeW), devY = (clientY - rect.top) * (devH / safeH);
+  const padX = Math.floor((devW - frame.artW * frame.s) * STAGE_FRAME.half), padY = Math.floor((devH - frame.artH * frame.s) * STAGE_FRAME.half);
+  const c = Math.floor(((devX - padX) / frame.s + frame.camX) / tileW), r = Math.floor(((devY - padY) / frame.s + frame.camY) / tileH);
+  return c >= STAGE_FRAME.zero && c < cols && r >= STAGE_FRAME.zero && r < rows ? { c, r } : null;
+}
```
