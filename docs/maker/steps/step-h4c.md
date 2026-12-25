# Step H4c r1 v2: Combat Test Realm Chaos Test

- **Step id:** `step-h4c` (Combat Test Realm Chaos Test `r1`, ChatA only)
- **Branch:** `step/h4c-r1-chatA`
- **Hand-back:** `handback/step-h4c/r1/HANDBACK.md`
- **Base:** `origin/main` `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` (`FLOOR 1602`)

## Goal

Add a standalone, deterministic, seeded chaos/fuzz test for the Combat Test Realm under `tests/runtime/`, with zero game-code injection, and bump `tests/FLOOR` from `1602` to `1605`. The test imports the three play-stage modules as they are and hammers them with thousands of seeded hostile action sequences. It hunts for crashes, `NaN`, softlocks, Aura/ULT leaks, illegal `WIRE` tiles, out-of-bounds or blocked landings, and crate double-loot.

### Test 1: `combat-queue.ts` hostile chaos

- 12 seeds x 300 ops (3,600 ops), each seed run twice for replay.
- Randomly queues `IAIDO`, `DASH`, `ULT` (on living or missing targets, including Kestrel), `WIRE` and `MOVE` (on unit tiles, dead-unit tiles, the actor's projected position, and random tiles from column -2 to 10 and row -2 to 7), removes a random chip mid-queue, pushes past the 4-chip queue, starts playback the way READY does (live Aura drops by the batch cost, floored at 0), ticks playback on a seeded clock, and kills, revives, removes or moves foes between ticks.
- After every op: no throw and no `NaN`; `projectedAura`, every step `auraAfter` and live `aura` stay within 0..100; `projectedUlt` and live `ult` stay within 0..100; every `cancel_and_refund` refunds exactly that step's cost and every executed step refunds 0, with one refund call per cancel; the actor stays in bounds (`0 <= c < cols`, `1 <= r < rows`) and never stands on a living non-actor unit; every step `endPos` and `projectedPos` stay in bounds; `legalWireTiles` (called with the queued wire tiles plus `projectedPos`, as the page does) never returns an out-of-bounds tile, a living unit's tile, the projected actor tile, or a queued wire tile.

### Test 2: `roam-afterglow.ts` hostile chaos

- 12 seeds x 300 ops (3,600 ops), each seed run twice for replay.
- Calls `advancePhase` with random waves 0..3, random foe counts, and a clock that advances, pauses or jitters backwards: the phase rank `combat` < `area-clear` < `roam` never drops and never skips, `area-clear` starts only on the final wave with no foes alive, and an `area-clear` whose clock is at least `800 ms` past `clearAtMs` is `roam` (no softlock).
- Spams D-pad `N`/`S`/`E`/`W` and tap-to-move (`roamTapPath`, then `roamWalkPose` at a jittered time) over targets from column -2 to 10 and row -2 to 7, including the row 0 wall and obstacle tiles: the actor never leaves walkable bounds and never lands on a blocked tile, and every path tile and walk pose stays walkable.
- Spams `pauseReduce` with `open`, `close`, `toggle-auto`, `auto-used`, `fs-failed` and `fs-ok` in hostile orders: flags stay boolean, `armed` never holds while auto fullscreen is off, each event does what it says, and only `open`/`close` change `open`.

### Test 3: `roam-interact.ts` hostile chaos

- 12 seeds x 300 ops (3,600 ops), each seed run twice for replay.
- Spams D-pad steps and tap-to-move in `"combat"` and `"alcove"`, takes the `>>`/`<<` passage whenever the actor stands on it (as the page does), presses `INTERACT` the way the page does (only when `findAdjacentInteractable` finds something), also calls `triggerInteractable` directly on the crate for re-tap and out-of-range attempts, and advances or jitters the clock.
- Asserts: the actor stays in bounds and never stands on the solid crate or the combat obstacle. This is judged independently of `solidInteractableTiles`: bounds and the row 0 wall come from `walkable(p, [])`, and the crate is judged from `items` (`item.solid`, `item.area`, `item.at`) plus `LOOT_CRATE.area` and `LOOT_CRATE.at`, with the combat obstacle `{ c: 4, r: 2 }` hardcoded. The same independent check covers every tile of an accepted tap path. `solidInteractableTiles` is still used to drive movement, as the page does, but never as the oracle; `INTERACT` is only offered next to an unopened crate in its own area; a direct re-tap on a consumed crate changes nothing; the crate is never consumed from a diagonal, out-of-range or other-area press; the crate opens at most once (`openCount <= 1`) and stays consumed across any number of `>>`/`<<` round-trips; `openFlash` stays within 0..1 and is 0 once `openMs` has passed; the toast is empty once `toastMs` has passed.

### Determinism

- PRNG is `mulberry32`, seeded with `(i + 1) * 7919` for `i` in 0..11 (seeds 7919, 15838, ... 95028). No `Math.random()`, no `setTimeout`, `setInterval` or `requestAnimationFrame`, no DOM.
- Each run returns a JSON summary of its final state and event log. The same seed run twice must give byte-identical summaries.
- A failed invariant names the seed and the op index, so any find can be replayed exactly.

## Out of scope / do not touch

- Zero edits to `tools/play-stage/`, `tools/maker/`, `src/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).
- If the chaos test finds a real bug in `tools/play-stage/`, do not fix it in this step: stop and report the seed, the op and the failing invariant in `HANDBACK.md`.
- No new dependency. No schema bump. No browser test.

## Decisions

- Seeds: 12 per test, `(i + 1) * 7919`. Ops: 300 per seed, 3,600 per test, 10,800 in all, doubled by the replay check.
- PRNG: `mulberry32`, pure and deterministic.
- Live Aura and ULT follow the page: READY subtracts the whole batch cost floored at 0, a refund adds the cost capped at 100, an executed skill adds its ULT gain capped at 100 (ULT clears it to 0), and END TURN adds 25 capped at 100.
- Executed unit skills deal 120 damage in the harness so foes can die mid-playback and later chips cancel.
- A revive or respawn in the harness never puts a living foe on a tile another living unit holds, because that overlap would be the harness's doing, not the actor landing there.
- `INTERACT` from a diagonal or out-of-range tile is modelled as the page does it: the button only triggers what `findAdjacentInteractable` returns. A direct `triggerInteractable` by id does not check distance, so the test does not feed its result back into state for those attempts.
- v2 (QA M1): in v1 the Test 3 landing check used `blocked()`, which is built from `solidInteractableTiles`, so a `solidInteractableTiles` that returned `[]` still passed. v2 adds the independent `onSolid` oracle described under Test 3. With `solidInteractableTiles` temporarily returning `[]`, the v1 test passed and the v2 test fails with `seed 7919 op 98: tap path crosses solid or out-of-bounds tile 5,3`. The product module was restored afterwards.
- Trial result: no `tools/play-stage/` bug found. All three tests pass, and the whole file runs in about 0.4 s.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `f1c7d2b9800105fbdbb9efd666d3331b84fec34d` |
| `tests/runtime/h4c-combat-chaos.test.ts` | new | 276 | `3550551fb4aee3862971393f84081e49cbcf84d1` |

**Done means:**
- `bash scripts/step-size.sh eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` <= `300` target, hard cap `400` (trial `278` changed lines, `+277 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0 with no output.
- `TMPDIR=/tmp npm run green` exits 0 (`1605 pass / 0 fail`, `FLOOR 1605`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`).
- `node --test tests/runtime/h4c-combat-chaos.test.ts` passes `3/3`, and the whole file finishes well under `500 ms`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- `tools/play-stage/`, `tools/maker/`, `src/`, `scripts/`, `package.json` and the 6 permanent pins show no diff.

## Base

- Build on main `eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` (`FLOOR 1602`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-h4c.md`. Never build on a later main that has other work.
- Branch `step/h4c-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `d78a92f4` on `eb8fba9a`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 3c8cfd3..f1c7d2b 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1602
+1605
diff --git a/tests/runtime/h4c-combat-chaos.test.ts b/tests/runtime/h4c-combat-chaos.test.ts
new file mode 100644
index 0000000..3550551
--- /dev/null
+++ b/tests/runtime/h4c-combat-chaos.test.ts
@@ -0,0 +1,276 @@
+import assert from "node:assert/strict";
+import { it } from "node:test";
+import { DEMO_QUEUE_SKILLS, QUEUE_DEFAULTS, WIRE_ORIENTS, createQueuePlayback, legalWireTiles, previewQueue, type GridPos, type PlaybackOutcome, type QueuedAction, type QueueUnit, type WireOrient } from "../../tools/play-stage/combat-queue.ts";
+import { PAUSE_CLOSED, ROAM_DEFAULTS, advancePhase, pauseReduce, roamStep, roamTapPath, roamWalkPose, type PauseEvent, type PauseState, type StagePhase } from "../../tools/play-stage/roam-afterglow.ts";
+import { H4B_DEFAULTS, LOOT_CRATE, findAdjacentInteractable, openFlash, passageAt, solidInteractableTiles, toastText, triggerInteractable, type AreaId, type Interactable } from "../../tools/play-stage/roam-interact.ts";
+
+const H4C = { seeds: 12, steps: 300, cols: 8, rows: 6, maxAura: 100, startAura: 60, startUlt: 75, endAuraGain: 25, stepMs: 420, seedMix: 7919, prngAdd: 0x6d2b79f5, u32: 4294967296, foes: 3, jitterMs: 300, hitDmg: 120 } as const;
+const NO_HAZARDS: readonly GridPos[] = [], OBSTACLES: readonly GridPos[] = [{ c: 3, r: 2 }, { c: 3, r: 4 }, { c: 5, r: 1 }, { c: 6, r: 3 }];
+const DPAD: readonly (readonly [number, number])[] = [[0, -1], [0, 1], [1, 0], [-1, 0]];
+const PAUSE_EVENTS: readonly PauseEvent[] = ["open", "close", "toggle-auto", "auto-used", "fs-failed", "fs-ok"];
+const RANK: Readonly<Record<StagePhase, number>> = { combat: 0, "area-clear": 1, roam: 2 };
+const NO_TEXT = "";
+const key = (p: GridPos): string => p.c + "," + p.r;
+const same = (a: GridPos, b: GridPos): boolean => a.c === b.c && a.r === b.r;
+const inBounds = (p: GridPos): boolean => Number.isInteger(p.c) && Number.isInteger(p.r) && p.c >= 0 && p.c < H4C.cols && p.r >= QUEUE_DEFAULTS.minRow && p.r < H4C.rows;
+const walkable = (p: GridPos, blocked: readonly GridPos[]): boolean => inBounds(p) && !blocked.some((b) => same(b, p));
+const mulberry32 = (seed: number): (() => number) => {
+  let a = seed >>> 0;
+  return (): number => {
+    a = (a + H4C.prngAdd) >>> 0;
+    let t = a;
+    t = Math.imul(t ^ (t >>> 15), t | 1);
+    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
+    return ((t ^ (t >>> 14)) >>> 0) / H4C.u32;
+  };
+};
+const pick = <T>(rnd: () => number, xs: readonly T[]): T => xs[Math.floor(rnd() * xs.length)] as T;
+const seeds = (): number[] => Array.from({ length: H4C.seeds }, (_, i) => (i + 1) * H4C.seedMix);
+const randTile = (rnd: () => number): GridPos => ({ c: Math.floor(rnd() * 13) - 2, r: Math.floor(rnd() * 10) - 2 });
+type MutUnit = { id: string; label: string; name: string; side: "me" | "foe"; at: GridPos; hp: number; maxHp: number; alive: boolean };
+const unit = (id: string, side: "me" | "foe", c: number, r: number, hp: number): MutUnit => ({ id, label: id, name: id, side, at: { c, r }, hp, maxHp: hp, alive: true });
+const freshUnits = (): MutUnit[] => [unit("arbiter", "me", 1, 3, 120), unit("kestrel", "me", 2, 4, 90), unit("ronin-1", "foe", 4, 3, 240), unit("ronin-2", "foe", 5, 2, 210), unit("ronin-3", "foe", 6, 4, 180)];
+const replay = (name: string, run: (seed: number) => string): void => {
+  const t0 = performance.now();
+  for (const seed of seeds()) assert.equal(run(seed), run(seed), "seed " + seed + " replay differs");
+  console.log("h4c " + name + " chaos: " + H4C.seeds + " seeds x " + H4C.steps + " ops = " + H4C.seeds * H4C.steps + " ops, x2 replay, " + (performance.now() - t0).toFixed(1) + " ms");
+};
+
+function combatRun(seed: number): string {
+  const rnd = mulberry32(seed), units = freshUnits(), playback = createQueuePlayback(), log: string[] = [], refunds: number[] = [];
+  let queue: QueuedAction[] = [], batch: QueuedAction[] = [], aura: number = H4C.startAura, ult: number = H4C.startUlt, now = 0, seq = 0, ops = 0;
+  const actor = (): MutUnit | undefined => units.find((u) => u.id === "arbiter");
+  const foes = (): MutUnit[] => units.filter((u) => u.side === "foe");
+  const occupied = (p: GridPos, except: string): boolean => units.some((u) => u.alive && u.id !== except && same(u.at, p));
+  const check = (ok: boolean, why: string): void => assert.ok(ok, "seed " + seed + " op " + ops + ": " + why);
+  const preview = () => previewQueue({ actorId: "arbiter", aura, ult, cols: H4C.cols, rows: H4C.rows }, queue, units, NO_HAZARDS, DEMO_QUEUE_SKILLS);
+  const audit = (): void => {
+    const prev = preview(), me = actor();
+    check(Number.isFinite(prev.projectedAura) && prev.projectedAura >= 0 && prev.projectedAura <= H4C.maxAura, "projectedAura " + prev.projectedAura);
+    check(Number.isFinite(prev.projectedUlt) && prev.projectedUlt >= 0 && prev.projectedUlt <= QUEUE_DEFAULTS.maxUlt, "projectedUlt " + prev.projectedUlt);
+    check(Number.isFinite(aura) && aura >= 0 && aura <= H4C.maxAura && Number.isFinite(ult) && ult >= 0 && ult <= QUEUE_DEFAULTS.maxUlt, "live aura/ult " + aura + "/" + ult);
+    for (const s of prev.steps) check(Number.isFinite(s.auraAfter) && s.auraAfter >= 0 && s.auraAfter <= H4C.maxAura && inBounds(s.endPos), "step preview " + s.auraAfter + " " + key(s.endPos));
+    check(inBounds(prev.projectedPos), "projectedPos out of bounds " + key(prev.projectedPos));
+    check(me === undefined || (inBounds(me.at) && !occupied(me.at, me.id)), "actor out of bounds or on living unit " + key(me?.at ?? prev.projectedPos));
+    const queued = queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile as GridPos);
+    for (const t of legalWireTiles(H4C.cols, H4C.rows, units, [...queued, prev.projectedPos])) {
+      check(inBounds(t) && !occupied(t, "") && !same(t, prev.projectedPos) && !queued.some((q) => same(q, t)), "illegal legal-wire tile " + key(t));
+    }
+  };
+  const enqueue = (): void => {
+    const kind = pick(rnd, ["iaido", "dash", "ult", "wire", "move", "move", "wire"] as const), id = "q-" + (++seq);
+    if (kind === "wire" || kind === "move") {
+      const pool = [...units.map((u) => u.at), preview().projectedPos], tile = rnd() < 0.5 ? pick(rnd, pool) : randTile(rnd), orient: WireOrient = pick(rnd, WIRE_ORIENTS).id;
+      const base = { id, targetId: "tile:" + key(tile), tile };
+      if (kind === "wire") {
+        queue.push({ ...base, skillId: "wire", label: "WIRE", targetType: "tile", targetLabel: "TILE", cost: DEMO_QUEUE_SKILLS["wire"]?.cost ?? QUEUE_DEFAULTS.zero, orient });
+      } else {
+        queue.push({ ...base, skillId: "move", label: "MOVE", targetType: "move", targetLabel: key(tile), cost: QUEUE_DEFAULTS.zero });
+      }
+      return;
+    }
+    const spec = DEMO_QUEUE_SKILLS[kind];
+    if (spec === undefined) return;
+    const targetId = rnd() < 0.15 ? "ghost-" + seq : pick(rnd, [...foes().map((f) => f.id), "kestrel"]);
+    queue.push({ id, skillId: spec.id, label: spec.label, targetId, targetLabel: targetId, cost: spec.cost });
+  };
+  const ready = (): void => {
+    if (queue.length === 0 || playback.isPlaying()) return;
+    batch = queue;
+    aura = Math.max(QUEUE_DEFAULTS.zero, aura - batch.reduce((s, a) => s + a.cost, 0));
+    queue = [];
+    playback.start(batch, now);
+  };
+  const live = {
+    cols: H4C.cols, rows: H4C.rows, hazards: NO_HAZARDS, actor: (): QueueUnit | undefined => actor(),
+    target: (id: string): QueueUnit | undefined => units.find((u) => u.id === id),
+    blocked: (aid: string): readonly GridPos[] => units.filter((u) => u.alive && u.id !== aid).map((u) => u.at),
+    skill: (id: string) => DEMO_QUEUE_SKILLS[id],
+    refund: (amt: number): void => {
+      refunds.push(amt);
+      aura = Math.min(H4C.maxAura, aura + amt);
+    },
+    execute: (step: QueuedAction, path: { readonly tiles: readonly GridPos[] }): void => {
+      const me = actor(), end = path.tiles[path.tiles.length - 1], sp = DEMO_QUEUE_SKILLS[step.skillId];
+      if (me !== undefined && step.targetType !== "tile" && end !== undefined) {
+        me.at = { ...end };
+      }
+      ult = sp === undefined ? ult : sp.clearsUlt === true ? QUEUE_DEFAULTS.zero : Math.min(QUEUE_DEFAULTS.maxUlt, ult + sp.ultGain);
+      const foe = units.find((u) => u.id === step.targetId && u.side === "foe" && u.alive);
+      if (foe !== undefined && step.targetType !== "tile" && step.targetType !== "move") {
+        foe.hp = Math.max(0, foe.hp - H4C.hitDmg);
+        foe.alive = foe.hp > 0;
+      }
+    },
+  };
+  const tick = (): void => {
+    now += Math.floor(rnd() * H4C.stepMs * 2);
+    const before = refunds.length, emitted: readonly PlaybackOutcome[] = playback.tick(now, live);
+    for (const o of emitted) {
+      const step = batch.find((a) => a.id === o.actionId);
+      const wantRefund = o.outcome === "cancel_and_refund" ? step?.cost : QUEUE_DEFAULTS.zero;
+      check(o.refundedAura === wantRefund, o.outcome + " refunded " + o.refundedAura + " for " + o.actionId);
+      log.push(o.skillId + ":" + o.outcome + ":" + o.refundedAura + ":" + (o.reason ?? NO_TEXT));
+    }
+    const cancelled = emitted.filter((o) => o.outcome === "cancel_and_refund").length;
+    check(refunds.length - before === cancelled, "refund calls " + (refunds.length - before) + " vs cancels " + cancelled);
+  };
+  const mutateFoe = (): void => {
+    const list = foes(), spot = { c: 4, r: 3 };
+    if (list.length === 0) {
+      if (!occupied(spot, "")) {
+        units.push(unit("ronin-1", "foe", 4, 3, 240));
+      }
+      return;
+    }
+    const f = pick(rnd, list), roll = rnd(), to = { c: Math.floor(rnd() * H4C.cols), r: 1 + Math.floor(rnd() * (H4C.rows - 1)) };
+    if (roll < 0.4) {
+      f.alive = false;
+      f.hp = 0;
+    } else if (roll < 0.7 && !occupied(f.at, f.id)) {
+      f.alive = true;
+      f.hp = f.maxHp;
+    } else if (roll < 0.85) {
+      units.splice(units.indexOf(f), 1);
+    } else if (!occupied(to, "")) {
+      f.at = to;
+    }
+  };
+  for (let i = 0; i < H4C.steps; i++) {
+    ops = i;
+    const roll = rnd();
+    if (roll < 0.42) {
+      enqueue();
+    } else if (roll < 0.52 && queue.length > 0) {
+      queue.splice(Math.floor(rnd() * queue.length), 1);
+    } else if (roll < 0.62) {
+      ready();
+    } else if (roll < 0.82) {
+      tick();
+    } else if (roll < 0.94) {
+      mutateFoe();
+    } else if (roll < 0.97) {
+      queue = [];
+    } else {
+      aura = Math.min(H4C.maxAura, aura + H4C.endAuraGain);
+    }
+    audit();
+  }
+  for (let i = 0; i < H4C.cols && playback.isPlaying(); i++) {
+    now += H4C.stepMs;
+    tick();
+    audit();
+  }
+  return JSON.stringify({ units, queue, aura, ult, outcomes: playback.outcomes, log, refunds });
+}
+
+function afterglowRun(seed: number): string {
+  const rnd = mulberry32(seed), log: string[] = [];
+  let phase: StagePhase = "combat", clearAtMs = 0, now = 0, at: GridPos = { c: 1, r: 3 }, pause: PauseState = PAUSE_CLOSED, ops = 0;
+  const check = (ok: boolean, why: string): void => assert.ok(ok, "seed " + seed + " op " + ops + ": " + why);
+  for (let i = 0; i < H4C.steps; i++) {
+    ops = i;
+    const roll = rnd(), was = phase;
+    if (roll < 0.25) {
+      now = Math.max(0, now + (rnd() < 0.15 ? -1 : 1) * Math.floor(rnd() * H4C.jitterMs));
+      const wave = Math.floor(rnd() * 4), foesAlive = rnd() < 0.5 ? 0 : 1 + Math.floor(rnd() * H4C.foes), next = advancePhase(phase, wave, foesAlive, now, clearAtMs);
+      phase = next.phase;
+      clearAtMs = next.clearAtMs;
+      check(RANK[phase] >= RANK[was] && RANK[phase] - RANK[was] <= 1, "phase regressed or skipped " + was + " -> " + phase);
+      check(was !== "combat" || phase !== "area-clear" || (wave >= ROAM_DEFAULTS.finalWave && foesAlive === 0), "area-clear before final wave cleared");
+      check(was !== "area-clear" || now - clearAtMs < ROAM_DEFAULTS.areaClearMs || phase === "roam", "area-clear softlocked after " + ROAM_DEFAULTS.areaClearMs + " ms");
+    } else if (roll < 0.5) {
+      const [dc, dr] = pick(rnd, DPAD), to = roamStep(at, dc, dr, H4C.cols, H4C.rows, OBSTACLES);
+      if (to !== null) {
+        check(walkable(to, OBSTACLES) && Math.abs(to.c - at.c) + Math.abs(to.r - at.r) === 1, "D-pad step to illegal tile " + key(to));
+        at = to;
+      }
+    } else if (roll < 0.75) {
+      const hit = randTile(rnd), path = roamTapPath(at, hit, H4C.cols, H4C.rows, OBSTACLES);
+      if (path !== null) {
+        check(walkable(hit, OBSTACLES) && same(path[path.length - 1] ?? at, hit), "tap path accepted illegal target " + key(hit));
+        for (const p of path) check(walkable(p, OBSTACLES), "walk path crosses blocked or out-of-bounds tile " + key(p));
+        at = path[path.length - 1] ?? at;
+        const pose = roamWalkPose({ path, startMs: now, stepMs: ROAM_DEFAULTS.roamStepMs }, now + rnd() * 2000 - 200);
+        check(walkable(pose.from, OBSTACLES) && walkable(pose.to, OBSTACLES) && Number.isFinite(pose.frac) && pose.frac >= 0 && pose.frac < 1, "walk pose invalid");
+      }
+    } else {
+      const ev = pick(rnd, PAUSE_EVENTS), before = pause;
+      pause = pauseReduce(pause, ev);
+      check(typeof pause.open === "boolean" && typeof pause.autoFs === "boolean" && typeof pause.armed === "boolean", "pause flags not boolean");
+      check(!pause.armed || pause.autoFs, "pause armed while auto fullscreen is off");
+      check(ev !== "open" || pause.open, "open did not open pause");
+      check(ev !== "close" || !pause.open, "close did not close pause");
+      check(ev !== "toggle-auto" || (pause.autoFs === !before.autoFs && pause.armed === pause.autoFs), "toggle-auto inconsistent");
+      check(ev !== "fs-failed" || pause.status !== null, "fs-failed left no status");
+      check(ev !== "fs-ok" || pause.status === null, "fs-ok left a status");
+      check(ev === "open" || ev === "close" || pause.open === before.open, ev + " changed open");
+    }
+    check(walkable(at, OBSTACLES), "actor off walkable tiles at " + key(at));
+    log.push(phase + ":" + key(at) + ":" + Number(pause.open) + Number(pause.autoFs) + Number(pause.armed) + ":" + (pause.status ?? NO_TEXT));
+  }
+  return JSON.stringify({ phase, clearAtMs, at, pause, log });
+}
+
+function interactRun(seed: number): string {
+  const rnd = mulberry32(seed), log: string[] = [];
+  let area: AreaId = "combat", at: GridPos = { c: 1, r: 3 }, items: readonly Interactable[] = [LOOT_CRATE], now = 0, openCount = 0, wasConsumed = false, ops = 0, hops = 0;
+  const check = (ok: boolean, why: string): void => assert.ok(ok, "seed " + seed + " op " + ops + ": " + why);
+  const blocked = (): GridPos[] => [...solidInteractableTiles(items, area), ...(area === "combat" ? [{ c: 4, r: 2 }] : [])];
+  const onSolid = (p: GridPos): boolean => items.some((item) => item.solid && item.area === area && same(p, item.at)) || (area === LOOT_CRATE.area && same(p, LOOT_CRATE.at)) || (area === "combat" && same(p, { c: 4, r: 2 }));
+  const hop = (): void => {
+    const p = passageAt(area, at);
+    if (p === null) return;
+    area = p.to;
+    at = { ...p.spawn };
+    hops += 1;
+  };
+  for (let i = 0; i < H4C.steps; i++) {
+    ops = i;
+    const roll = rnd();
+    if (roll < 0.3) {
+      const [dc, dr] = pick(rnd, DPAD), to = roamStep(at, dc, dr, H4C.cols, H4C.rows, blocked());
+      at = to ?? at;
+      hop();
+    } else if (roll < 0.55) {
+      const spots: readonly GridPos[] = [{ c: 7, r: 3 }, { c: 0, r: 3 }, { c: 5, r: 3 }, { c: 1, r: 3 }, { c: 6, r: 3 }];
+      const hit = rnd() < 0.3 ? pick(rnd, spots) : randTile(rnd), path = roamTapPath(at, hit, H4C.cols, H4C.rows, blocked());
+      if (path !== null) {
+        for (const p of path) check(walkable(p, []) && !onSolid(p), "tap path crosses solid or out-of-bounds tile " + key(p));
+        at = path[path.length - 1] ?? at;
+      }
+      hop();
+    } else if (roll < 0.8) {
+      const crate = items[0] ?? LOOT_CRATE, dist = Math.abs(crate.at.c - at.c) + Math.abs(crate.at.r - at.r), near = findAdjacentInteractable(at, items, area);
+      const consumedBefore = crate.consumed;
+      if (near !== null) {
+        check(area === crate.area && dist === 1 && !crate.consumed, "INTERACT lit when not adjacent, wrong area, or consumed");
+        items = triggerInteractable(items, near.id, now).interactables;
+      } else if (rnd() < 0.5) {
+        const got = triggerInteractable(items, LOOT_CRATE.id, now);
+        check(!consumedBefore || (JSON.stringify(got.interactables) === JSON.stringify(items) && got.toast === ""), "re-tap changed consumed crate");
+        check(consumedBefore || area !== crate.area || dist !== 1, "INTERACT dark next to an unopened crate");
+      }
+      check(near !== null || consumedBefore || !(items[0] ?? LOOT_CRATE).consumed, "INTERACT consumed the crate from diagonal, out of range, or another area");
+    } else now = Math.max(0, now + (rnd() < 0.15 ? -Math.floor(rnd() * H4C.jitterMs) : Math.floor(rnd() * 900)));
+    const crate = items[0] ?? LOOT_CRATE;
+    openCount += crate.consumed && !wasConsumed ? 1 : 0;
+    check(!wasConsumed || crate.consumed, "consumed crate reverted across play");
+    wasConsumed = crate.consumed;
+    check(openCount <= 1, "crate opened " + openCount + " times");
+    check(walkable(at, []) && !onSolid(at), "actor on solid crate, unit, or out of bounds at " + key(at) + " in " + area);
+    const flash = openFlash(crate, now, rnd() < 0.5), later = openFlash(crate, now + Math.floor(rnd() * 3000) - 500, false);
+    check([flash, later].every((f) => Number.isFinite(f) && f >= 0 && f <= 1), "open flash out of range " + flash + "/" + later);
+    if (crate.openedAtMs !== undefined) {
+      check(openFlash(crate, crate.openedAtMs + H4B_DEFAULTS.openMs, false) === 0, "open flash did not end");
+      check(toastText(items, crate.openedAtMs + H4B_DEFAULTS.toastMs) === "", "toast did not expire at toastMs");
+      check(now < crate.openedAtMs + H4B_DEFAULTS.toastMs || toastText(items, now) === "", "toast still showing after toastMs");
+    }
+    log.push(area + ":" + key(at) + ":" + Number(crate.consumed) + ":" + openCount + ":" + hops);
+  }
+  return JSON.stringify({ area, at, items, openCount, hops, log });
+}
+
+it("H4c combat-queue: hostile queue edits, playback cancels, Aura/ULT caps, legal WIRE tiles and deterministic replay", () => replay("combat-queue", combatRun));
+it("H4c roam-afterglow: phase never regresses or softlocks, D-pad and tap walks stay walkable, pause stays consistent, deterministic replay", () => replay("roam-afterglow", afterglowRun));
+it("H4c roam-interact: passage round-trips, solid crate, INTERACT range, no double loot, timers expire, deterministic replay", () => replay("roam-interact", interactRun));
```
