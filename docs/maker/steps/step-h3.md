# Step H3 r1 (v2 kit) — Smart Target Picker + Queue → `READY`

**Done means:** on `?preset=combat-demo`, tapping any `UNIT`-targeted skill (`IAIDO`, `DASH`, `ULT`) opens a steady (unshaken) Smart Target Picker tray directly above the skill dock showing legal foe portrait cards (`A`, `B`, … with gold badge, unit name, HP bar + numeric HP readout, optional `!HAZ` warning tag, and `< BACK` button, every interactive control `≥44×44 CSS px`) while rendering a subtle hazard-aware BFS auto-walk preview path and cyan target corner brackets on the stage. Selecting a target appends a `QueuedAction` to the active unit's queue (capped at `QUEUE_DEFAULTS.maxQueueLen = 4`), displays a compact `READY` queue ribbon (`1: IAIDO [A] > 2: DASH [B]`, tap any chip to remove, plus `CLEAR` `≥44×44`; every queue chip `.ch-qchip` is itself a `≥44×44 CSS px` tap target for `1`–`4` queued actions), replaces `END` with a glowing cyan `READY` button (`72×44`), updates the cyan Aura orb to the pure `previewQueue` projected value with a projected Aura delta badge (e.g. `-15`) right above the cyan orb, and disables skills whose cost exceeds remaining projected Aura. Tapping `READY` reserves queued Aura, locks interactive input (`playing: true`), and executes queued actions step-by-step on the single `raf-driver`/`clock` timeline (zero `setTimeout`, zero second clock; `2X` and `||` continue to drive the single engine clock). Before each queued step executes, the playback coordinator re-validates against live state; if a step is invalidated mid-queue (e.g., target already KO'd by an earlier step), it triggers `cancel_and_refund`, refunding exact unspent Aura without double-charging and recording a deterministic `cancel_and_refund` outcome. Directional `TILE` & orientation targeting for `WIRE` (`— | / \` chips + `SET WIRE > QUEUE`) remains cleanly split into `H3b` (in `H3`, `WIRE` triggers its quick 1-tap demo beat). Optional `?readonly=1` exercises `readOnly` dimming live in Chrome. Every interactive button holds `≥44×44 CSS px` with `0` pairwise overlap, `0` viewport overflow, and `0 px` HUD shift during camera shake on both `360×800` and `390×844`. Editor stays on calm `r62`, zero `src/sim/` or `src/core/` edits, zero schema bumps, and all H1/H2/C2/C2b framing, Roam D-pad, and Maker tests stay green.

Trial size: `350` counted lines (`+319 -31`), within the `350` target (hard cap `400`).

## What this step adds

1. **Pure Smart Target BFS, `previewQueue`, and `READY` Playback Coordinator (`tools/play-stage/combat-queue.ts`).**
   - `QUEUE_DEFAULTS`: Law 12 named defaults (`maxQueueLen: 4`, `maxBfsVisited: 128`, `stepMs: 420`, `defaultRange: 1`, `minRow: 1`, `safeCost: 1`, `hazardPenalty: 16`, `maxUlt: 100`, `infCost: 999999`, `fallbackBadge: "?"`). Zero bare literals right of `??`.
   - `findAutoWalkPath(from, targetAt, cols, rows, blocked, hazards, range)`: bounded deterministic weighted-BFS avoiding blocked/occupied tiles, preferring safe non-hazard routes, and flagging `stepsOnHazard: true` only when no safe path exists.
   - `previewQueue(initial, queue, units, hazards, skills)`: pure deterministic simulator chaining projected actor position, `projectedAura`, `auraDelta`, `projectedUlt`, per-step validity, and `canQueue(skill)` enforcing both remaining projected Aura and `maxQueueLen`.
   - `createQueuePlayback(stepMs)`: single-clock step-by-step coordinator (`start`, `tick`, `isPlaying`, `outcomes`) that re-validates each step against live unit state and triggers `cancel_and_refund` (refunding exact unspent Aura, never double-charging) when invalidated mid-queue.
2. **H3 HUD layout & view-model extensions (`tools/play-stage/combat-hud-model.ts`, `tools/play-stage/combat-hud.ts`).**
   - `planH3OverlayLayout(base, targetIds, queueCount)`: deterministic CSS-pixel rects for `CLEAR` (`56×44`), `READY` queue ribbon (`queueH: 48`) plus its `queueChips` rects (`76×44` each, `chipStep: 84`), Smart Target picker tray, `< BACK` (`64×44`), and target portrait cards (`≥44×44`) with `0` pairwise overlap and `0` viewport overflow on `360×800` and `390×844`.
   - Renders projected Aura delta pill (`.ch-orb-delta`) on the cyan Aura orb, glowing `READY` toggle over `END`, `CLEAR`, tappable queue chips (`76×44`, `9px` monospace so `4` chips fit on `360` wide), Smart Target picker tray, and disabled/locked deck states.
3. **Stage preview overlays & Combat Demo wiring (`tools/play-stage/combat-demo.ts`, `tools/play-stage/page.ts`).**
   - `combat-demo.ts`: adds `setPreview({ path, targetIds })` rendering NN cyan auto-walk tile markers and target corner brackets on `fxGround`/`fxAir`, and accepts optional `targetIdOverride` + `walkTo` in `trigger()`.
   - `page.ts`: wires `UNIT` skills (`IAIDO`, `DASH`, `ULT`) to Smart Target Picker → Queue → `READY` playback on the single `clock` tick, keeps `WIRE` as a 1-tap demo beat (orientation layer deferred to `H3b`), and supports `?readonly=1`.

## Scope and layer rules

- Play/Test-side only; the maker editor stays on calm `r62`.
- Zero `src/sim/`, `src/core/`, `src/types/`, `src/art/`, or `tools/maker/` edits; zero schema bumps.
- One clock: `READY` playback ticks exclusively inside `driver`'s `view()` using `clock.now()`. Zero `setTimeout` chains or second clocks.
- Law 12 named defaults, Law 13 bounded queue (`4`) and BFS visited cap (`128`), Rule 8 one statement per line (including tests), zero `kind ===` in `tools/play-stage/`.

## Out of scope / do not touch

- Do NOT build the `WIRE` directional `TILE` & orientation layer (`— | / \` chips + `SET WIRE > QUEUE`) in `H3` — that is explicitly split into `H3b`.
- Do NOT pull Phase 2.3 Dice QTE (`Q1`–`Q3`) into `H3`.
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `tools/maker/`, `src/editor/`, `tools/export/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `0a02468` | `340b351` |
| `tests/runtime/h3-smart-target-queue.test.ts` | A | — | `9bc3893` |
| `tools/play-stage/combat-demo.ts` | M | `0880b12` | `d7cb2ac` |
| `tools/play-stage/combat-hud-model.ts` | M | `f75b353` | `ce87481` |
| `tools/play-stage/combat-hud.ts` | M | `22430dd` | `890edcf` |
| `tools/play-stage/combat-queue.ts` | A | — | `16cb634` |
| `tools/play-stage/page.ts` | M | `21be84c` | `e66c1a4` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Tests

- New `tests/runtime/h3-smart-target-queue.test.ts` (4 tests). `tests/FLOOR` goes from `1572` to `1576`.
  1. `findAutoWalkPath` routes around hazards when a safe detour exists, flags `stepsOnHazard: true` when a hazard is unavoidable, and returns `reachable: false` when boxed in.
  2. `previewQueue` chains projected actor position, computes `projectedAura` and `auraDelta`, and enforces both remaining projected Aura cost and `QUEUE_DEFAULTS.maxQueueLen`.
  3. `createQueuePlayback` executes queued steps one-by-one on the single engine clock and triggers `cancel_and_refund` with exact Aura refund when a mid-queue target is already KO'd.
  4. `planH3OverlayLayout` holds `≥44×44 CSS px` hitboxes for all H3 interactive controls (`CLEAR`, `READY`, `< BACK`, target portrait cards, and the queue chips for `2` and `4` queued actions) with `0` pairwise overlap and `0` overflow on `360×800` and `390×844`.

## Gates

- Environment: `export TMPDIR=/tmp`
- `npm run green`: exit 0, `1576` pass, `0` fail, `FLOOR 1576`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `350` counted lines as the target, `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts`: `7/7`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live phone-size check at `360×800` DPR 3, `360×800` DPR 1, and `390×844` DPR 3: `?preset=combat-demo` opens Smart Target Picker on `UNIT` skills (`IAIDO`, `DASH`, `ULT`) with `A`/`B` portrait cards + `< BACK` and stage auto-walk preview; queuing `1: IAIDO [A] > 2: DASH [B]` shows the queue ribbon, `CLEAR`, glowing `READY`, and `-15` projected Aura delta above the cyan orb; every visible `<button>` inside `#combat-hud`, including each `.ch-qchip`, measures `≥44×44 CSS px` with `1`–`4` queued chips, `0` overlap and `0` overflow; tapping `READY` plays step-by-step on the single clock with `0.0 px` HUD shift during shake and `0` console/page errors; `?readonly=1` dims/disables deck; `?preset=roam-demo` keeps `#roam-dpad` and omits `#combat-hud`.

## Base

- Build on main `46576cf53602cc315beb55b71f0b0067eed097e7` (`FLOOR 1572`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h3.md`. Never build on a later main that has other work.
- Branch `step/h3-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `f55ddd56` on `46576cf5`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 0a02468..340b351 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1572
+1576
diff --git a/tests/runtime/h3-smart-target-queue.test.ts b/tests/runtime/h3-smart-target-queue.test.ts
new file mode 100644
index 0000000..9bc3893
--- /dev/null
+++ b/tests/runtime/h3-smart-target-queue.test.ts
@@ -0,0 +1,67 @@
+import assert from "node:assert/strict";
+import { describe, it } from "node:test";
+import { planCombatHudLayout, planH3OverlayLayout } from "../../tools/play-stage/combat-hud-model.ts";
+import { DEMO_QUEUE_SKILLS, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, previewQueue, type GridPos, type QueuedAction, type QueueUnit } from "../../tools/play-stage/combat-queue.ts";
+
+const mkUnits = (): QueueUnit[] => [
+  { id: "arbiter", label: "M", name: "Arbiter", side: "me", at: { c: 1, r: 3 }, hp: 120, maxHp: 120, alive: true },
+  { id: "ronin-1", label: "A", name: "Ronin", side: "foe", at: { c: 4, r: 3 }, hp: 240, maxHp: 240, alive: true },
+  { id: "ronin-2", label: "B", name: "Blade", side: "foe", at: { c: 5, r: 2 }, hp: 210, maxHp: 210, alive: true },
+];
+
+describe("H3 Smart Target Picker + Queue -> READY", () => {
+  it("routes hazard-aware BFS around hazards when safe detour exists and flags unavoidable hazards", () => {
+    const safe = findAutoWalkPath({ c: 1, r: 3 }, { c: 4, r: 3 }, 8, 6, [{ c: 4, r: 3 }], [{ c: 2, r: 3 }], 1);
+    assert.deepEqual([safe.reachable, safe.stepsOnHazard, safe.tiles.some((t) => t.c === 2 && t.r === 3)], [true, false, false]);
+    const forced = findAutoWalkPath({ c: 0, r: 1 }, { c: 3, r: 1 }, 4, 2, [{ c: 3, r: 1 }], [{ c: 1, r: 1 }], 1);
+    assert.deepEqual([forced.reachable, forced.stepsOnHazard], [true, true]);
+    assert.equal(findAutoWalkPath({ c: 0, r: 1 }, { c: 4, r: 3 }, 6, 5, [{ c: 1, r: 1 }, { c: 0, r: 2 }], [], 1).reachable, false);
+  });
+
+  it("chains pure previewQueue position, projected Aura delta, and enforces cost & queue cap", () => {
+    const dash = DEMO_QUEUE_SKILLS["dash"], iaido = DEMO_QUEUE_SKILLS["iaido"];
+    assert.ok(dash !== undefined && iaido !== undefined);
+    const q: QueuedAction[] = [{ id: "q1", skillId: "iaido", label: "IAIDO", targetId: "ronin-1", targetLabel: "A", cost: 0 }, { id: "q2", skillId: "dash", label: "DASH", targetId: "ronin-2", targetLabel: "B", cost: 15 }];
+    const prev = previewQueue({ actorId: "arbiter", aura: 25, ult: 75, cols: 8, rows: 6 }, q, mkUnits(), [], DEMO_QUEUE_SKILLS);
+    assert.deepEqual([prev.projectedAura, prev.auraDelta, prev.steps.length, prev.steps.every((s) => s.valid), prev.canQueue(dash), prev.canQueue(iaido)], [10, -15, 2, true, false, true]);
+    const full = Array.from({ length: QUEUE_DEFAULTS.maxQueueLen }, (_, i) => ({ id: "f" + i, skillId: "iaido", label: "IAIDO", targetId: "ronin-1", targetLabel: "A", cost: 0 }));
+    assert.equal(previewQueue({ actorId: "arbiter", aura: 60, ult: 0, cols: 8, rows: 6 }, full, mkUnits(), [], DEMO_QUEUE_SKILLS).canQueue(iaido), false);
+  });
+
+  it("executes READY queue step-by-step on one clock and triggers cancel_and_refund on mid-queue KO", () => {
+    const units = mkUnits();
+    let liveAura = 45;
+    const pb = createQueuePlayback(400);
+    pb.start([{ id: "q1", skillId: "ult", label: "ULT", targetId: "ronin-1", targetLabel: "A", cost: 0 }, { id: "q2", skillId: "dash", label: "DASH", targetId: "ronin-1", targetLabel: "A", cost: 15 }], 1000);
+    const live = {
+      cols: 8, rows: 6, hazards: [] as readonly GridPos[], actor: () => units.find((u) => u.id === "arbiter"), target: (id: string) => units.find((u) => u.id === id), blocked: (aid: string) => units.filter((u) => u.alive && u.id !== aid).map((u) => u.at), skill: (id: string) => DEMO_QUEUE_SKILLS[id],
+      refund: (amt: number) => (liveAura += amt),
+      execute: (step: QueuedAction) => {
+        const idx = units.findIndex((u) => u.id === step.targetId), cur = units[idx];
+        if (cur !== undefined) {
+          units[idx] = { ...cur, hp: 0, alive: false };
+        }
+      },
+    };
+    const r1 = pb.tick(1000, live);
+    assert.deepEqual([r1.length, r1[0]?.outcome, pb.isPlaying(), pb.tick(1200, live).length], [1, "executed", true, 0]);
+    const r2 = pb.tick(1400, live);
+    assert.deepEqual([r2.length, r2[0]?.outcome, r2[0]?.refundedAura, liveAura, pb.isPlaying()], [1, "cancel_and_refund", 15, 60, false]);
+  });
+
+  it("holds >=44 CSS px hitboxes with 0 overlap and 0 overflow for H3 picker, CLEAR, and READY", () => {
+    for (const [w, h] of [[360, 800], [390, 844]] as const) {
+      const base = planCombatHudLayout(w, h), h3 = planH3OverlayLayout(base, ["ronin-1", "ronin-2"], 2), full = planH3OverlayLayout(base, ["ronin-1", "ronin-2"], 4);
+      assert.ok(h3.clearBtn !== null && h3.queueRibbon !== null && h3.pickerTray !== null && h3.pickerBack !== null && full.queueChips.length === 4);
+      for (const b of [...base.buttons, h3.clearBtn, h3.pickerBack, ...h3.targetCards, ...h3.queueChips, ...full.queueChips]) assert.ok(b.w >= 44 && b.h >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, w + "x" + h + " " + b.id);
+      const boxes = [base.portrait, base.topRight, base.orbPlate, ...base.buttons.filter((b) => b.id !== "speed" && b.id !== "pause"), h3.clearBtn, h3.pickerBack, ...h3.targetCards, ...full.queueChips];
+      for (let i = 0; i < boxes.length; i += 1) {
+        for (let j = i + 1; j < boxes.length; j += 1) {
+          const a = boxes[i], b = boxes[j];
+          assert.ok(a !== undefined && b !== undefined);
+          assert.equal(a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y, false, a.id + " vs " + b.id);
+        }
+      }
+    }
+  });
+});
diff --git a/tools/play-stage/combat-demo.ts b/tools/play-stage/combat-demo.ts
index 0880b12..d7cb2ac 100644
--- a/tools/play-stage/combat-demo.ts
+++ b/tools/play-stage/combat-demo.ts
@@ -50,11 +50,15 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     ["cd:arbiter", arbiterPic()], ["cd:kestrel", kestrelPic()],
     ["cd:ronin-1", roninPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", roninPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
     ["cd:tripwire", bakeBox([[2, 24, 28, 3, STYLE_BIBLE.accentGold], [4, 25, 24, 1, STYLE_BIBLE.accentCyan], [2, 20, 4, 8, STYLE_BIBLE.accentCrimson], [26, 20, 4, 8, STYLE_BIBLE.accentCrimson]])],
+    ["cd:path-step", bakeBox([[12, 12, 8, 8, STYLE_BIBLE.accentCyan], [14, 14, 4, 4, [238, 244, 255, 255]]])],
+    ["cd:target-box", bakeBox([[2, 2, 8, 2, STYLE_BIBLE.accentCyan], [2, 2, 2, 8, STYLE_BIBLE.accentCyan], [22, 2, 8, 2, STYLE_BIBLE.accentCyan], [28, 2, 2, 8, STYLE_BIBLE.accentCyan], [2, 28, 8, 2, STYLE_BIBLE.accentCyan], [2, 22, 2, 8, STYLE_BIBLE.accentCyan], [22, 28, 8, 2, STYLE_BIBLE.accentCyan], [28, 22, 2, 8, STYLE_BIBLE.accentCyan]])],
   ]);
   let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, seq = 0, lastMove: DemoMoveId | null = null, focus = IDLE_X;
+  let preview: { readonly path: readonly { readonly c: number; readonly r: number }[]; readonly targetIds: readonly string[] } | null = null;
   const reset = (): void => {
     units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
     trapAt = null;
+    preview = null;
     lastMove = null;
     focus = IDLE_X;
   };
@@ -72,16 +76,18 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
     focus = (lead.at.c + STAGE_FRAME.half) * COMBAT_DEMO_STAGE.tileW;
     return true;
   };
-  const trigger = (moveId: DemoMoveId, nowMs: number, immediate = true): boolean => {
+  const trigger = (moveId: DemoMoveId, nowMs: number, immediate = true, targetIdOverride?: string, walkTo?: { readonly c: number; readonly r: number }): boolean => {
     const move = COMBAT_DEMO_MOVES.find((m) => m.id === moveId);
     if (move === undefined) return false;
-    const actor = units.find((u) => u.id === move.actor), target = units.find((u) => u.id === move.target);
+    const actor = units.find((u) => u.id === move.actor);
+    const target = units.find((u) => u.id === (targetIdOverride ?? move.target));
     if (actor === undefined || target === undefined || !target.alive) return false;
     seq += 1;
     lastMove = move.id;
-    if (move.dashTo !== undefined) {
-      cues.spawnAfterimages(actor.id, { ...actor.at }, move.dashTo, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
-      actor.at = { ...move.dashTo };
+    const dest = walkTo ?? move.dashTo;
+    if (dest !== undefined && (dest.c !== actor.at.c || dest.r !== actor.at.r)) {
+      cues.spawnAfterimages(actor.id, { ...actor.at }, dest, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
+      actor.at = { ...dest };
     }
     actor.facing = target.at.c < actor.at.c ? "W" : "E";
     const live = units.filter((u) => u.alive);
@@ -131,9 +137,16 @@ export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full
         frameLayers.push({ band: "fxGround", sheet: { id: roof.id, columns: 1, fw: roof.px.w, fh: roof.px.h }, x: layerX, y: rows * tileH });
       }
     }
-    const overlays: Overlay[] = [...frameLayers, ...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
+    const pv = preview, previewLayers: Overlay[] = pv === null ? [] : [
+      ...pv.path.map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
+      ...units.filter((u) => u.alive && pv.targetIds.includes(u.id)).map((u): Overlay => ({ band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: u.at.c * tileW, y: u.at.r * tileH })),
+    ];
+    const overlays: Overlay[] = [...frameLayers, ...previewLayers, ...(trapAt === null ? [] : [{ band: "fxGround" as const, sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
     const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
     return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
   };
-  return { trigger, stepRoam, reset, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
+  const setPreview = (next: { readonly path: readonly { readonly c: number; readonly r: number }[]; readonly targetIds: readonly string[] } | null): void => {
+    preview = next;
+  };
+  return { trigger, stepRoam, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
 }
diff --git a/tools/play-stage/combat-hud-model.ts b/tools/play-stage/combat-hud-model.ts
index f75b353..ce87481 100644
--- a/tools/play-stage/combat-hud-model.ts
+++ b/tools/play-stage/combat-hud-model.ts
@@ -4,11 +4,15 @@ export type HudResourceTone = "ruby" | "cyan" | "amber" | "ult";
 export type HudResourceSlot = { readonly id: string; readonly label: string; readonly shape: HudResourceShape; readonly tone: HudResourceTone; readonly value: number; readonly max: number };
 export type HudCompanionSpec = { readonly id: string; readonly name: string; readonly hp: number; readonly maxHp: number };
 export type HudSkillSpec = { readonly id: string; readonly label: string; readonly cost?: number | undefined; readonly emphasis?: "primary" | "ult" | undefined };
-export type CombatHudState = { readonly unitId: string; readonly unitName: string; readonly waveLabel: string; readonly speed: 1 | 2; readonly paused: boolean; readonly readOnly?: boolean | undefined; readonly resources: readonly HudResourceSlot[]; readonly companion?: HudCompanionSpec | undefined; readonly skills: readonly HudSkillSpec[] };
+export type HudTargetCard = { readonly id: string; readonly badge: string; readonly name: string; readonly hp: number; readonly maxHp: number; readonly stepsOnHazard?: boolean | undefined };
+export type HudTargetPicker = { readonly skillId: string; readonly skillLabel: string; readonly targets: readonly HudTargetCard[] };
+export type HudQueueItem = { readonly id: string; readonly label: string };
+export type CombatHudState = { readonly unitId: string; readonly unitName: string; readonly waveLabel: string; readonly speed: 1 | 2; readonly paused: boolean; readonly readOnly?: boolean | undefined; readonly playing?: boolean | undefined; readonly auraDelta?: number | undefined; readonly disabledSkills?: readonly string[] | undefined; readonly targetPicker?: HudTargetPicker | undefined; readonly queue?: readonly HudQueueItem[] | undefined; readonly resources: readonly HudResourceSlot[]; readonly companion?: HudCompanionSpec | undefined; readonly skills: readonly HudSkillSpec[] };
+export type H3OverlayLayout = { readonly clearBtn: HudRect | null; readonly queueRibbon: HudRect | null; readonly queueChips: readonly HudRect[]; readonly pickerTray: HudRect | null; readonly pickerBack: HudRect | null; readonly targetCards: readonly HudRect[] };
 export type CtrTrackView = { readonly ctr: number; readonly maxCtr: number; readonly gapPx: number; readonly segments: readonly { readonly index: number; readonly filled: boolean; readonly widthPx: number }[] };
 export type HudRect = { readonly id: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number };
 export type CombatHudLayout = { readonly viewW: number; readonly viewH: number; readonly portrait: HudRect; readonly topRight: HudRect; readonly orbPlate: HudRect; readonly buttons: readonly HudRect[] };
-export const HUD_DEFAULTS = { minCtr: 1, maxCtr: 3, maxCtrCap: 3, ctrTrackPx: 90, ctrGapPx: 2, minHitPx: 44, padPx: 6, gapPx: 4, topRightW: 138, topRightH: 48, portraitH: 76, orbPlateW: 84, orbPlateH: 108, endW: 72, endH: 44, skillH: 60, normalScale: 1 as const, fastScale: 2 as const, zero: 0, bustSize: 32, miniSize: 16, iconSize: 24, readOnly: false } as const;
+export const HUD_DEFAULTS = { minCtr: 1, maxCtr: 3, maxCtrCap: 3, ctrTrackPx: 90, ctrGapPx: 2, minHitPx: 44, padPx: 6, gapPx: 4, topRightW: 138, topRightH: 48, portraitH: 76, orbPlateW: 84, orbPlateH: 108, endW: 72, endH: 44, clearW: 56, queueH: 48, chipW: 76, chipStep: 84, ribbonInset: 6, ribbonBorder: 2, pickerHeadH: 44, cardH: 52, backW: 64, skillH: 60, normalScale: 1 as const, fastScale: 2 as const, zero: 0, bustSize: 32, miniSize: 16, iconSize: 24, readOnly: false } as const;
 const clampInt = (n: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, Math.floor(n)));
 export function resolveCtrTrack(input: { readonly ctr?: number; readonly maxCtr?: number } | undefined, trackPx: number = HUD_DEFAULTS.ctrTrackPx): CtrTrackView {
   const maxCtr = clampInt(input?.maxCtr ?? HUD_DEFAULTS.maxCtr, HUD_DEFAULTS.minCtr, HUD_DEFAULTS.maxCtrCap);
@@ -38,6 +42,16 @@ export function planCombatHudLayout(viewW: number, viewH: number, skillIds: read
   const skillBtns: HudRect[] = skillIds.map((id, i) => ({ id, x: rowX + i * (tileW + g), y: skillY, w: tileW, h: HUD_DEFAULTS.skillH }));
   return { viewW, viewH, portrait, topRight, orbPlate, buttons: [speedBtn, pauseBtn, endBtn, ...skillBtns] };
 }
+export function planH3OverlayLayout(base: CombatHudLayout, targetIds: readonly string[], queueCount: number): H3OverlayLayout {
+  const p = HUD_DEFAULTS.padPx, g = HUD_DEFAULTS.gapPx, endBtn = base.buttons.find((b) => b.id === "end");
+  const endY = endBtn !== undefined ? endBtn.y : base.orbPlate.y, endX = endBtn !== undefined ? endBtn.x : base.viewW - p - HUD_DEFAULTS.endW;
+  const clearBtn: HudRect | null = queueCount > HUD_DEFAULTS.zero ? { id: "clear", x: endX - g - HUD_DEFAULTS.clearW, y: endY, w: HUD_DEFAULTS.clearW, h: HUD_DEFAULTS.endH } : null;
+  const queueRibbon: HudRect | null = queueCount > HUD_DEFAULTS.zero ? { id: "queue-ribbon", x: p, y: endY - g - HUD_DEFAULTS.queueH, w: base.viewW - p * 2, h: HUD_DEFAULTS.queueH } : null, queueChips: HudRect[] = queueRibbon === null ? [] : Array.from({ length: Math.min(queueCount, 4) }, (_, i) => ({ id: "queue-chip-" + i, x: queueRibbon.x + HUD_DEFAULTS.ribbonInset + i * HUD_DEFAULTS.chipStep, y: queueRibbon.y + HUD_DEFAULTS.ribbonBorder, w: HUD_DEFAULTS.chipW, h: HUD_DEFAULTS.minHitPx }));
+  if (targetIds.length === HUD_DEFAULTS.zero) return { clearBtn, queueRibbon, queueChips, pickerTray: null, pickerBack: null, targetCards: [] };
+  const pickerH = HUD_DEFAULTS.pickerHeadH + HUD_DEFAULTS.cardH + g * 3, bottom = (queueRibbon !== null ? queueRibbon.y : Math.min(base.orbPlate.y, endY)) - g, trayY = Math.max(base.portrait.y + base.portrait.h + g, bottom - pickerH), trayW = base.viewW - p * 2;
+  const cardW = Math.max(HUD_DEFAULTS.minHitPx, Math.floor((trayW - g * (targetIds.length + 1)) / targetIds.length));
+  return { clearBtn, queueRibbon, queueChips, pickerTray: { id: "picker-tray", x: p, y: trayY, w: trayW, h: pickerH }, pickerBack: { id: "picker-back", x: p + trayW - g - HUD_DEFAULTS.backW, y: trayY + g, w: HUD_DEFAULTS.backW, h: HUD_DEFAULTS.pickerHeadH }, targetCards: targetIds.map((id, i) => ({ id: "target-" + id, x: p + g + i * (cardW + g), y: trayY + HUD_DEFAULTS.pickerHeadH + g * 2, w: cardW, h: HUD_DEFAULTS.cardH })) };
+}
 type RectOp = readonly [number, number, number, number, Rgba];
 const WHITE: Rgba = [238, 244, 255, 255], CLOAK: Rgba = [36, 44, 62, 255], HAT_HI: Rgba = [66, 78, 102, 255];
 function bakeRects(s: number, ops: readonly RectOp[]): Pixels {
diff --git a/tools/play-stage/combat-hud.ts b/tools/play-stage/combat-hud.ts
index 22430dd..890edcf 100644
--- a/tools/play-stage/combat-hud.ts
+++ b/tools/play-stage/combat-hud.ts
@@ -1,9 +1,10 @@
 import type { Pixels } from "../../src/runtime/render/index.ts";
-import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
-export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void };
+import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, planH3OverlayLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
+export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void; readonly onTargetPick?: (targetId: string) => void; readonly onTargetCancel?: () => void; readonly onQueueRemove?: (actionId: string) => void; readonly onQueueClear?: () => void; readonly onReady?: () => void };
 export type CombatHudHandle = { readonly el: HTMLElement; update(state: CombatHudState): void; remove(): void };
-const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}";
+const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}.ch-orb-wrap{position:relative;display:flex}.ch-orb-wrap:nth-child(2){align-self:flex-end}.ch-orb-delta{position:absolute;top:-5px;right:-4px;z-index:2;padding:1px 4px;background:#0a1426;border:1px solid #48f4ff;color:#48f4ff;font:700 10px monospace;line-height:11px}.ch-end.ready{border-color:#48f4ff;background:#102b3c;color:#48f4ff;box-shadow:0 0 8px rgba(72,244,255,0.45)}.ch-clear{position:fixed;pointer-events:auto;border:2px solid #8a7340;background:#141a2c;color:#eef4ff;font:700 11px monospace}.ch-queue{position:fixed;pointer-events:auto;display:flex;align-items:center;gap:2px;padding:0 4px;overflow:hidden}.ch-qchip{min-width:44px;min-height:44px;width:76px;border:1px solid #d8b24c;background:#141d32;color:#eef4ff;font:700 9px monospace;padding:0 1px;cursor:pointer;white-space:nowrap;display:flex;align-items:center;justify-content:center}.ch-qsep{color:#f8cc48;font-size:10px;font-weight:700}.ch-picker{position:fixed;pointer-events:auto}.ch-phead{position:absolute;left:8px;top:14px;font:700 12px monospace;color:#f8cc48;letter-spacing:0.6px}.ch-pback{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#182038;color:#eef4ff;font:700 11px monospace}.ch-tcard{position:fixed;pointer-events:auto;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:4px 8px;border:2px solid #d8b24c;background:#121a30;text-align:left}.ch-trow{display:flex;align-items:center;gap:5px;width:100%;font-size:11px;font-weight:700}.ch-tbadge{padding:1px 4px;background:#f8cc48;color:#0c1020;font-size:10px;font-weight:700}.ch-thaz{margin-left:auto;color:#ff6670;font-size:9px}.ch-thp{width:100%;height:6px;background:#1b1620;border:1px solid #6b3040;overflow:hidden}.ch-thp-fill{height:100%;background:#ff4d64}.ch-thp-txt{font-size:9px;color:#b8c8e8}";
 const pct = (v: number, m: number): string => Math.max(0, Math.min(100, Math.round((v / m) * 100))) + "%";
+const EMPTY_Q: readonly never[] = [];
 const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>): HTMLElementTagNameMap[K] => Object.assign(document.createElement(tag), props);
 const place = (el: HTMLElement, r: HudRect | undefined): void => {
   if (r === undefined) return;
@@ -38,10 +39,16 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
   const orbPlate = mk("div", { className: "ch-plate ch-orbs" });
   const endBtn = mk("button", { type: "button", className: "ch-btn ch-end", textContent: "END" });
   endBtn.dataset["hud"] = "end";
-  endBtn.addEventListener("click", cb.onEnd);
+  endBtn.addEventListener("click", () => ((lastState.queue?.length ?? HUD_DEFAULTS.zero) > HUD_DEFAULTS.zero && cb.onReady !== undefined ? cb.onReady() : cb.onEnd()));
+  const clearBtn = mk("button", { type: "button", className: "ch-btn ch-clear", textContent: "CLEAR" }), queueBar = mk("div", { id: "combat-queue", className: "ch-plate ch-queue" }), pickerTray = mk("div", { id: "combat-picker", className: "ch-plate ch-picker" }), pickerHead = mk("span", { className: "ch-phead" }), pickerBack = mk("button", { type: "button", className: "ch-btn ch-pback", textContent: "< BACK" }), targetBtns: HTMLButtonElement[] = [];
+  clearBtn.dataset["hud"] = "clear";
+  clearBtn.addEventListener("click", () => cb.onQueueClear?.());
+  pickerBack.dataset["hud"] = "picker-back";
+  pickerBack.addEventListener("click", () => cb.onTargetCancel?.());
+  pickerTray.append(pickerHead);
   const miniCanvas = mk("canvas", { width: HUD_DEFAULTS.miniSize, height: HUD_DEFAULTS.miniSize, className: "ch-mini" });
   const skillButtons = new Map<string, HTMLButtonElement>();
-  el.append(portrait, topRight, orbPlate, endBtn);
+  el.append(portrait, topRight, orbPlate, endBtn, clearBtn, queueBar, pickerTray, pickerBack);
   let lastState = initial;
   const update = (state: CombatHudState): void => {
     lastState = state;
@@ -54,8 +61,43 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
     const btnMap = new Map(layout.buttons.map((b) => [b.id, b]));
     size(speedBtn, btnMap.get("speed"));
     size(pauseBtn, btnMap.get("pause"));
+    const locked = model.readOnly || state.playing === true, qItems = state.queue ?? EMPTY_Q, hasQ = qItems.length > HUD_DEFAULTS.zero;
     place(endBtn, btnMap.get("end"));
-    endBtn.disabled = model.readOnly;
+    Object.assign(endBtn, { textContent: hasQ ? "READY" : "END", disabled: locked });
+    endBtn.dataset["hud"] = hasQ ? "ready" : "end";
+    endBtn.classList.toggle("ready", hasQ);
+    const h3 = planH3OverlayLayout(layout, state.targetPicker?.targets.map((t) => t.id) ?? EMPTY_Q, qItems.length);
+    clearBtn.disabled = locked;
+    clearBtn.style.display = h3.clearBtn !== null ? "flex" : "none";
+    queueBar.style.display = h3.queueRibbon !== null ? "flex" : "none";
+    place(clearBtn, h3.clearBtn ?? undefined);
+    place(queueBar, h3.queueRibbon ?? undefined);
+    queueBar.replaceChildren();
+    qItems.forEach((item, idx) => {
+      const chip = mk("button", { type: "button", className: "ch-qchip", textContent: (idx + 1) + ": " + item.label, disabled: locked });
+      chip.addEventListener("click", () => cb.onQueueRemove?.(item.id));
+      queueBar.append(...(idx > HUD_DEFAULTS.zero ? [mk("span", { className: "ch-qsep", textContent: ">" }), chip] : [chip]));
+    });
+    targetBtns.splice(HUD_DEFAULTS.zero).forEach((tb) => tb.remove());
+    const picker = state.targetPicker, showPicker = picker !== undefined && h3.pickerTray !== null && !locked;
+    pickerTray.style.display = showPicker ? "block" : "none";
+    pickerBack.style.display = showPicker ? "flex" : "none";
+    if (showPicker && h3.pickerTray !== null && h3.pickerBack !== null) {
+      [pickerTray, pickerBack].forEach((n, i) => place(n, i === 0 ? h3.pickerTray ?? undefined : h3.pickerBack ?? undefined));
+      pickerHead.textContent = picker.skillLabel + " > TARGET";
+      picker.targets.forEach((t, idx) => {
+        const tb = mk("button", { type: "button", className: "ch-btn ch-tcard" }), row = mk("div", { className: "ch-trow" }), hpBar = mk("div", { className: "ch-thp" }), hpFill = mk("div", { className: "ch-thp-fill" });
+        tb.dataset["hud"] = "target-" + t.id;
+        row.append(mk("span", { className: "ch-tbadge", textContent: t.badge }), mk("span", { textContent: t.name }), ...(t.stepsOnHazard === true ? [mk("span", { className: "ch-thaz", textContent: "!HAZ" })] : []));
+        hpFill.style.width = pct(t.hp, t.maxHp);
+        hpBar.append(hpFill);
+        tb.append(row, hpBar, mk("span", { className: "ch-thp-txt", textContent: t.hp + "/" + t.maxHp + " HP" }));
+        tb.addEventListener("click", () => cb.onTargetPick?.(t.id));
+        place(tb, h3.targetCards[idx]);
+        targetBtns.push(tb);
+        el.append(tb);
+      });
+    }
     waveEl.textContent = state.waveLabel;
     speedBtn.textContent = state.speed === HUD_DEFAULTS.fastScale ? "2X" : "1X";
     speedBtn.classList.toggle("active", state.speed === HUD_DEFAULTS.fastScale);
@@ -87,10 +129,12 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
     orbPlate.style.display = model.orbs.length > 0 ? "flex" : "none";
     orbPlate.replaceChildren();
     for (const orb of model.orbs) {
-      const o = mk("div", { className: "ch-orb " + orb.tone }), fill = mk("div", { className: "ch-orb-fill" });
+      const wrap = mk("div", { className: "ch-orb-wrap" }), o = mk("div", { className: "ch-orb " + orb.tone }), fill = mk("div", { className: "ch-orb-fill" });
       fill.style.height = pct(orb.value, orb.max);
       o.append(fill, mk("span", { className: "ch-orb-val", textContent: String(orb.value) }));
-      orbPlate.append(o);
+      const showDelta = orb.tone === "cyan" && state.auraDelta !== undefined && state.auraDelta !== HUD_DEFAULTS.zero;
+      wrap.append(o, ...(showDelta ? [mk("span", { className: "ch-orb-delta", textContent: ((state.auraDelta ?? HUD_DEFAULTS.zero) > HUD_DEFAULTS.zero ? "+" : "") + String(state.auraDelta) })] : []));
+      orbPlate.append(wrap);
     }
     const activeIds = new Set(state.skills.map((s) => s.id));
     for (const [id, b] of skillButtons) {
@@ -114,7 +158,7 @@ export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks)
         skillButtons.set(skill.id, btn);
         el.append(btn);
       }
-      btn.disabled = model.readOnly;
+      btn.disabled = locked || (state.disabledSkills?.includes(skill.id) ?? HUD_DEFAULTS.readOnly);
       place(btn, btnMap.get(skill.id));
     }
   };
diff --git a/tools/play-stage/combat-queue.ts b/tools/play-stage/combat-queue.ts
new file mode 100644
index 0000000..16cb634
--- /dev/null
+++ b/tools/play-stage/combat-queue.ts
@@ -0,0 +1,90 @@
+export type GridPos = { readonly c: number; readonly r: number };
+export type QueueUnit = { readonly id: string; readonly label: string; readonly name: string; readonly side: "me" | "foe"; readonly at: GridPos; readonly hp: number; readonly maxHp: number; readonly alive: boolean };
+export type QueueSkillSpec = { readonly id: string; readonly label: string; readonly cost: number; readonly targetType: "unit" | "tile"; readonly range: number; readonly ultGain: number; readonly clearsUlt?: boolean | undefined };
+export type QueuedAction = { readonly id: string; readonly skillId: string; readonly label: string; readonly targetId: string; readonly targetLabel: string; readonly cost: number };
+export type WalkPath = { readonly tiles: readonly GridPos[]; readonly stepsOnHazard: boolean; readonly reachable: boolean };
+export type QueueStepPreview = { readonly action: QueuedAction; readonly valid: boolean; readonly reason?: string | undefined; readonly path: WalkPath; readonly endPos: GridPos; readonly auraAfter: number };
+export type QueuePreview = { readonly steps: readonly QueueStepPreview[]; readonly projectedAura: number; readonly auraDelta: number; readonly projectedUlt: number; readonly projectedPos: GridPos; readonly canQueue: (skill: QueueSkillSpec) => boolean };
+export type PlaybackOutcome = { readonly actionId: string; readonly skillId: string; readonly targetId: string; readonly outcome: "executed" | "cancel_and_refund"; readonly refundedAura: number; readonly reason?: string | undefined };
+export type PlaybackLive = { readonly cols: number; readonly rows: number; readonly hazards: readonly GridPos[]; readonly actor: () => QueueUnit | undefined; readonly target: (id: string) => QueueUnit | undefined; readonly blocked: (actorId: string) => readonly GridPos[]; readonly skill: (id: string) => QueueSkillSpec | undefined; readonly execute: (step: QueuedAction, path: WalkPath, nowMs: number) => void; readonly refund: (amount: number) => void };
+export const QUEUE_DEFAULTS = { maxQueueLen: 4, maxBfsVisited: 128, stepMs: 420, defaultRange: 1, minRow: 1, zero: 0, safeCost: 1, hazardPenalty: 16, maxUlt: 100, infCost: 999999, fallbackBadge: "?" } as const;
+export const DEMO_QUEUE_SKILLS: Readonly<Record<string, QueueSkillSpec>> = { iaido: { id: "iaido", label: "IAIDO", cost: 0, targetType: "unit", range: 1, ultGain: 15 }, dash: { id: "dash", label: "DASH", cost: 15, targetType: "unit", range: 1, ultGain: 20 }, wire: { id: "wire", label: "WIRE", cost: 20, targetType: "tile", range: 2, ultGain: 0 }, ult: { id: "ult", label: "ULT", cost: 0, targetType: "unit", range: 2, ultGain: 0, clearsUlt: true } };
+const DIRS: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]], UNREACHABLE: WalkPath = { tiles: [], stepsOnHazard: false, reachable: false };
+const keyOf = (p: GridPos): string => p.c + "," + p.r, dist = (a: GridPos, b: GridPos): number => Math.abs(a.c - b.c) + Math.abs(a.r - b.r);
+export function findAutoWalkPath(from: GridPos, targetAt: GridPos, cols: number, rows: number, blocked: readonly GridPos[], hazards: readonly GridPos[], range: number = QUEUE_DEFAULTS.defaultRange): WalkPath {
+  if (dist(from, targetAt) <= range) return { tiles: [from], stepsOnHazard: false, reachable: true };
+  const blockSet = new Set(blocked.map(keyOf)), hazSet = new Set(hazards.map(keyOf)), startKey = keyOf(from);
+  const best = new Map<string, number>([[startKey, QUEUE_DEFAULTS.zero]]), prev = new Map<string, GridPos>(), open: { readonly pos: GridPos; readonly cost: number }[] = [{ pos: from, cost: QUEUE_DEFAULTS.zero }];
+  for (let visited = QUEUE_DEFAULTS.zero; open.length > QUEUE_DEFAULTS.zero && visited < QUEUE_DEFAULTS.maxBfsVisited;) {
+    open.sort((a, b) => a.cost - b.cost);
+    const cur = open.shift();
+    if (cur === undefined) continue;
+    const ck = keyOf(cur.pos);
+    if (cur.cost > (best.get(ck) ?? QUEUE_DEFAULTS.infCost)) continue;
+    visited += 1;
+    if (dist(cur.pos, targetAt) <= range) {
+      const tiles: GridPos[] = [cur.pos];
+      for (let p = prev.get(ck); p !== undefined; p = prev.get(keyOf(p))) tiles.push(p);
+      return { tiles: tiles.reverse(), stepsOnHazard: tiles.slice(1).some((t) => hazSet.has(keyOf(t))), reachable: true };
+    }
+    for (const [dc, dr] of DIRS) {
+      const nc = cur.pos.c + dc, nr = cur.pos.r + dr, next: GridPos = { c: nc, r: nr }, nk = keyOf(next);
+      if (nc < QUEUE_DEFAULTS.zero || nc >= cols || nr < QUEUE_DEFAULTS.minRow || nr >= rows || (blockSet.has(nk) && nk !== startKey)) continue;
+      const cost = cur.cost + (hazSet.has(nk) ? QUEUE_DEFAULTS.hazardPenalty : QUEUE_DEFAULTS.safeCost);
+      if (cost >= (best.get(nk) ?? QUEUE_DEFAULTS.infCost)) continue;
+      best.set(nk, cost);
+      prev.set(nk, cur.pos);
+      open.push({ pos: next, cost });
+    }
+  }
+  return UNREACHABLE;
+}
+export function previewQueue(initial: { readonly actorId: string; readonly aura: number; readonly ult: number; readonly cols: number; readonly rows: number }, queue: readonly QueuedAction[], units: readonly QueueUnit[], hazards: readonly GridPos[], skills: Readonly<Record<string, QueueSkillSpec>>): QueuePreview {
+  const actor = units.find((u) => u.id === initial.actorId), capped = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
+  let pos: GridPos = actor !== undefined ? actor.at : { c: QUEUE_DEFAULTS.zero, r: QUEUE_DEFAULTS.minRow }, aura = initial.aura, ult = initial.ult;
+  const blocked = units.filter((u) => u.alive && u.id !== initial.actorId).map((u) => u.at), steps: QueueStepPreview[] = [];
+  for (const action of capped) {
+    const skill = skills[action.skillId], target = units.find((u) => u.id === action.targetId && u.alive);
+    const path = target !== undefined && skill !== undefined ? findAutoWalkPath(pos, target.at, initial.cols, initial.rows, blocked, hazards, skill.range) : UNREACHABLE;
+    const reason = skill === undefined ? "unknown_skill" : target === undefined ? "target_ko" : aura < action.cost ? "low_aura" : !path.reachable ? "unreachable" : undefined;
+    if (reason === undefined && skill !== undefined) {
+      aura -= action.cost;
+      ult = skill.clearsUlt === true ? QUEUE_DEFAULTS.zero : Math.min(QUEUE_DEFAULTS.maxUlt, ult + skill.ultGain);
+      pos = path.tiles[path.tiles.length - 1] ?? pos;
+    }
+    steps.push({ action, valid: reason === undefined, ...(reason === undefined ? {} : { reason }), path, endPos: pos, auraAfter: aura });
+  }
+  return { steps, projectedAura: aura, auraDelta: aura - initial.aura, projectedUlt: ult, projectedPos: pos, canQueue: (skill: QueueSkillSpec): boolean => capped.length < QUEUE_DEFAULTS.maxQueueLen && aura >= skill.cost };
+}
+export function createQueuePlayback(stepMs: number = QUEUE_DEFAULTS.stepMs) {
+  let pending: QueuedAction[] = [], playing = false, nextAtMs: number = QUEUE_DEFAULTS.zero, outcomes: PlaybackOutcome[] = [];
+  const start = (queue: readonly QueuedAction[], nowMs: number): void => {
+    pending = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
+    playing = pending.length > QUEUE_DEFAULTS.zero;
+    nextAtMs = nowMs;
+    outcomes = [];
+  };
+  const tick = (nowMs: number, live: PlaybackLive): readonly PlaybackOutcome[] => {
+    const emitted: PlaybackOutcome[] = [];
+    while (playing && pending.length > QUEUE_DEFAULTS.zero && nowMs >= nextAtMs) {
+      const step = pending.shift();
+      if (step === undefined) continue;
+      const actor = live.actor(), target = live.target(step.targetId), skill = live.skill(step.skillId);
+      const path = actor?.alive && target?.alive && skill !== undefined ? findAutoWalkPath(actor.at, target.at, live.cols, live.rows, live.blocked(actor.id), live.hazards, skill.range) : UNREACHABLE;
+      const reason = !actor?.alive ? "actor_ko" : !target?.alive ? "target_ko" : skill === undefined ? "unknown_skill" : !path.reachable ? "unreachable" : undefined;
+      const rec: PlaybackOutcome = reason !== undefined ? { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "cancel_and_refund", refundedAura: step.cost, reason } : { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "executed", refundedAura: QUEUE_DEFAULTS.zero };
+      outcomes.push(rec);
+      emitted.push(rec);
+      if (reason !== undefined) {
+        live.refund(step.cost);
+      } else {
+        live.execute(step, path, nowMs);
+        nextAtMs = nowMs + stepMs;
+        break;
+      }
+    }
+    playing = pending.length > QUEUE_DEFAULTS.zero;
+    return emitted;
+  };
+  return { start, tick, isPlaying: (): boolean => playing, get outcomes(): readonly PlaybackOutcome[] { return outcomes; } };
+}
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 21be84c..e66c1a4 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -20,6 +20,7 @@ import { createTouch } from "./touch.ts";
 import { COMBAT_DEMO_STAGE, createCombatDemo } from "./combat-demo.ts";
 import { createCombatHud } from "./combat-hud.ts";
 import { HUD_DEFAULTS, type CombatHudState } from "./combat-hud-model.ts";
+import { DEMO_QUEUE_SKILLS, QUEUE_DEFAULTS, createQueuePlayback, findAutoWalkPath, previewQueue, type GridPos, type QueuedAction, type QueueUnit } from "./combat-queue.ts";
 import { createDpad } from "./dpad.ts";
 import { planStageFrame, type FramePreference } from "./stage-frame.ts";
 import { DEV } from "./dev.ts"; // dev-only
@@ -207,6 +208,7 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
   const rawFrame = new URLSearchParams(location.search).get("frame"), prefer: FramePreference = rawFrame === "vertical" || rawFrame === "corridor" ? rawFrame : "auto";
   const reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, shakeSetting = reduceMotion ? "off" : "full";
   const clock = createClock({ stepMs: 16 }), demo = createCombatDemo(reduceMotion, shakeSetting);
+  let onCombatTick: (nowMs: number) => void = () => undefined;
   const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message: string) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
   const load = (id: string): Promise<OffscreenCanvas> => {
     const px = demo.pixels(id);
@@ -221,7 +223,9 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     view: () => {
       const ratio = devicePixelRatio || 1, b = backingOf(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, ratio);
       const frame = planStageFrame(b.devW, b.devH, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, demo.focusX(), prefer);
-      const out = demo.scene(clock.now(), frame);
+      const nowMs = clock.now();
+      onCombatTick(nowMs);
+      const out = demo.scene(nowMs, frame);
       driver.touch();
       return { scene: out.scene, shake: out.shake, x: frame.camX, y: frame.camY, s: frame.s };
     },
@@ -234,19 +238,31 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
     driver.start();
     return;
   }
-  const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr"));
-  const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0";
-  let aura = 60, ult = 75, ctr = maxCtr, wave = 1;
+  const q = new URLSearchParams(location.search), rawCtr = Number(q.get("ctr")), badges = ["A", "B", "C", "D"], hazards: readonly GridPos[] = [], playback = createQueuePlayback();
+  const maxCtr = rawCtr === 1 || rawCtr === 2 || rawCtr === 3 ? rawCtr : HUD_DEFAULTS.maxCtr, showComp = q.get("companion") !== "0", readOnly = q.get("readonly") === "1";
+  let aura = 60, ult = 75, ctr = maxCtr, wave = 1, qSeq = 0, pickingSkill: string | null = null, queue: QueuedAction[] = [];
+  const liveUnits = (): QueueUnit[] => {
+    let fi = 0;
+    return demo.units.map((u) => ({ id: u.id, label: u.side === "foe" ? (badges[fi++] ?? QUEUE_DEFAULTS.fallbackBadge) : "M", name: u.name.split(" ")[0] ?? u.name, side: u.side, at: u.at, hp: u.val, maxHp: u.maxVal, alive: u.alive }));
+  };
   const hudState = (): CombatHudState => {
-    const mc = demo.units.find((u) => u.id === "arbiter"), ally = demo.units.find((u) => u.id === "kestrel");
+    const units = liveUnits(), mc = demo.units.find((u) => u.id === "arbiter"), ally = demo.units.find((u) => u.id === "kestrel");
+    const prev = previewQueue({ actorId: "arbiter", aura, ult, cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows }, queue, units, hazards, DEMO_QUEUE_SKILLS);
+    const foes = units.filter((u) => u.side === "foe" && u.alive), blocked = units.filter((u) => u.alive && u.id !== "arbiter").map((u) => u.at), pick = pickingSkill !== null ? DEMO_QUEUE_SKILLS[pickingSkill] : undefined;
+    const targetPicker = pick !== undefined && foes.length > 0 ? { skillId: pick.id, skillLabel: pick.label, targets: foes.map((f) => ({ id: f.id, badge: f.label, name: f.name, hp: f.hp, maxHp: f.maxHp, stepsOnHazard: findAutoWalkPath(prev.projectedPos, f.at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick.range).stepsOnHazard })) } : undefined;
+    const path = targetPicker !== undefined && foes[0] !== undefined ? findAutoWalkPath(prev.projectedPos, foes[0].at, COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, blocked, hazards, pick?.range ?? QUEUE_DEFAULTS.defaultRange).tiles.slice(1) : prev.steps.flatMap((s) => s.path.tiles.slice(1));
+    const targetIds = targetPicker !== undefined ? foes.map((f) => f.id) : queue.map((a) => a.targetId);
+    demo.setPreview(path.length > 0 || targetIds.length > 0 ? { path, targetIds } : null);
     return {
-      unitId: "arbiter", unitName: "Arbiter", waveLabel: "W" + wave + "/2",
+      unitId: "arbiter", unitName: "Arbiter", waveLabel: "W" + wave + "/2", readOnly, playing: playback.isPlaying(), auraDelta: prev.auraDelta,
+      disabledSkills: Object.values(DEMO_QUEUE_SKILLS).filter((s) => !prev.canQueue(s)).map((s) => s.id), targetPicker,
+      queue: queue.map((a) => ({ id: a.id, label: a.label + " [" + a.targetLabel + "]" })),
       speed: clock.timeScale === HUD_DEFAULTS.fastScale ? HUD_DEFAULTS.fastScale : HUD_DEFAULTS.normalScale, paused: clock.paused,
       resources: [
         { id: "hp", label: "HP", shape: "orb", tone: "ruby", value: mc ? mc.val : 0, max: mc ? mc.maxVal : 120 },
-        { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: aura, max: 100 },
+        { id: "aura", label: "AURA", shape: "orb", tone: "cyan", value: prev.projectedAura, max: 100 },
         { id: "ctr", label: "CTR", shape: "segments", tone: "amber", value: ctr, max: maxCtr },
-        { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: ult, max: 100 },
+        { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: prev.projectedUlt, max: 100 },
       ],
       companion: showComp && ally !== undefined ? { id: ally.id, name: "Kestrel", hp: ally.val, maxHp: ally.maxVal } : undefined,
       skills: [{ id: "iaido", label: "IAIDO", cost: 0 }, { id: "dash", label: "DASH", cost: 15 }, { id: "wire", label: "WIRE", cost: 20 }, { id: "ult", label: "ULT", emphasis: "ult" }],
@@ -266,14 +282,41 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       hud.update(hudState());
     },
     onSkill: (id) => {
-      const move = id === "iaido" ? "iaido" : id === "dash" ? "dash-through" : id === "wire" ? "tripwire" : demo.units.find((u) => u.id === "ronin-1")?.alive ? "crit-ko" : "execution";
-      demo.trigger(move, clock.now());
-      aura = Math.max(0, aura - (id === "dash" ? 15 : id === "wire" ? 20 : 0));
-      ult = id === "ult" ? 0 : Math.min(100, ult + (id === "iaido" ? 15 : id === "dash" ? 20 : 0));
+      const spec = DEMO_QUEUE_SKILLS[id];
+      if (spec === undefined) return;
+      if (spec.targetType === "unit") {
+        pickingSkill = pickingSkill === id ? null : id;
+      } else if (aura >= spec.cost) {
+        pickingSkill = null;
+        demo.trigger("tripwire", clock.now());
+        aura = Math.max(0, aura - spec.cost);
+        driver.touch();
+      }
+      hud.update(hudState());
+    },
+    onTargetPick: (targetId) => {
+      const spec = pickingSkill !== null ? DEMO_QUEUE_SKILLS[pickingSkill] : undefined, foe = liveUnits().find((u) => u.id === targetId && u.alive);
+      if (spec === undefined || foe === undefined) return;
+      queue = [...queue, { id: "q-" + (++qSeq), skillId: spec.id, label: spec.label, targetId: foe.id, targetLabel: foe.label, cost: spec.cost }];
+      pickingSkill = null;
+      hud.update(hudState());
+    },
+    onTargetCancel: () => hud.update(((pickingSkill = null), hudState())),
+    onQueueRemove: (id) => hud.update(((queue = queue.filter((a) => a.id !== id)), hudState())),
+    onQueueClear: () => hud.update(((queue = []), (pickingSkill = null), hudState())),
+    onReady: () => {
+      if (queue.length === 0 || playback.isPlaying()) return;
+      const batch = queue;
+      aura = Math.max(0, aura - batch.reduce((s, a) => s + a.cost, 0));
+      queue = [];
+      pickingSkill = null;
+      playback.start(batch, clock.now());
       driver.touch();
       hud.update(hudState());
     },
     onEnd: () => {
+      queue = [];
+      pickingSkill = null;
       if (!demo.units.some((u) => u.side === "foe" && u.alive)) {
         demo.reset();
         wave = wave === 1 ? 2 : 1;
@@ -284,6 +327,23 @@ export function startCombatDemo(mode: "combat" | "roam" = "combat"): void {
       hud.update(hudState());
     },
   });
+  onCombatTick = (nowMs: number): void => {
+    if (!playback.isPlaying()) return;
+    const emitted = playback.tick(nowMs, {
+      cols: COMBAT_DEMO_STAGE.cols, rows: COMBAT_DEMO_STAGE.rows, hazards,
+      actor: () => liveUnits().find((u) => u.id === "arbiter"), target: (id) => liveUnits().find((u) => u.id === id),
+      blocked: (aid) => liveUnits().filter((u) => u.alive && u.id !== aid).map((u) => u.at), skill: (id) => DEMO_QUEUE_SKILLS[id],
+      refund: (amt) => (aura = Math.min(100, aura + amt)),
+      execute: (step, path, t) => {
+        demo.trigger(step.skillId === "iaido" ? "iaido" : step.skillId === "dash" ? "dash-through" : step.targetId === "ronin-2" ? "execution" : "crit-ko", t, true, step.targetId, path.tiles[path.tiles.length - 1]);
+        const sp = DEMO_QUEUE_SKILLS[step.skillId];
+        ult = sp === undefined ? ult : sp.clearsUlt === true ? 0 : Math.min(100, ult + sp.ultGain);
+      },
+    });
+    if (emitted.length > 0 || !playback.isPlaying()) {
+      hud.update(hudState());
+    }
+  };
   driver.start();
 }
 const bootCanvas = document.querySelector("#board");
```
