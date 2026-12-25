import assert from "node:assert/strict";
import { it } from "node:test";
import { DEMO_QUEUE_SKILLS, QUEUE_DEFAULTS, WIRE_ORIENTS, createQueuePlayback, legalWireTiles, previewQueue, type GridPos, type PlaybackOutcome, type QueuedAction, type QueueUnit, type WireOrient } from "../../tools/play-stage/combat-queue.ts";
import { PAUSE_CLOSED, ROAM_DEFAULTS, advancePhase, pauseReduce, roamStep, roamTapPath, roamWalkPose, type PauseEvent, type PauseState, type StagePhase } from "../../tools/play-stage/roam-afterglow.ts";
import { H4B_DEFAULTS, LOOT_CRATE, findAdjacentInteractable, openFlash, passageAt, solidInteractableTiles, toastText, triggerInteractable, type AreaId, type Interactable } from "../../tools/play-stage/roam-interact.ts";

const H4C = { seeds: 12, steps: 300, cols: 8, rows: 6, maxAura: 100, startAura: 60, startUlt: 75, endAuraGain: 25, stepMs: 420, seedMix: 7919, prngAdd: 0x6d2b79f5, u32: 4294967296, foes: 3, jitterMs: 300, hitDmg: 120 } as const;
const NO_HAZARDS: readonly GridPos[] = [], OBSTACLES: readonly GridPos[] = [{ c: 3, r: 2 }, { c: 3, r: 4 }, { c: 5, r: 1 }, { c: 6, r: 3 }];
const DPAD: readonly (readonly [number, number])[] = [[0, -1], [0, 1], [1, 0], [-1, 0]];
const PAUSE_EVENTS: readonly PauseEvent[] = ["open", "close", "toggle-auto", "auto-used", "fs-failed", "fs-ok"];
const RANK: Readonly<Record<StagePhase, number>> = { combat: 0, "area-clear": 1, roam: 2 };
const NO_TEXT = "";
const key = (p: GridPos): string => p.c + "," + p.r;
const same = (a: GridPos, b: GridPos): boolean => a.c === b.c && a.r === b.r;
const inBounds = (p: GridPos): boolean => Number.isInteger(p.c) && Number.isInteger(p.r) && p.c >= 0 && p.c < H4C.cols && p.r >= QUEUE_DEFAULTS.minRow && p.r < H4C.rows;
const walkable = (p: GridPos, blocked: readonly GridPos[]): boolean => inBounds(p) && !blocked.some((b) => same(b, p));
const mulberry32 = (seed: number): (() => number) => {
  let a = seed >>> 0;
  return (): number => {
    a = (a + H4C.prngAdd) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / H4C.u32;
  };
};
const pick = <T>(rnd: () => number, xs: readonly T[]): T => xs[Math.floor(rnd() * xs.length)] as T;
const seeds = (): number[] => Array.from({ length: H4C.seeds }, (_, i) => (i + 1) * H4C.seedMix);
const randTile = (rnd: () => number): GridPos => ({ c: Math.floor(rnd() * 13) - 2, r: Math.floor(rnd() * 10) - 2 });
type MutUnit = { id: string; label: string; name: string; side: "me" | "foe"; at: GridPos; hp: number; maxHp: number; alive: boolean };
const unit = (id: string, side: "me" | "foe", c: number, r: number, hp: number): MutUnit => ({ id, label: id, name: id, side, at: { c, r }, hp, maxHp: hp, alive: true });
const freshUnits = (): MutUnit[] => [unit("arbiter", "me", 1, 3, 120), unit("kestrel", "me", 2, 4, 90), unit("ronin-1", "foe", 4, 3, 240), unit("ronin-2", "foe", 5, 2, 210), unit("ronin-3", "foe", 6, 4, 180)];
const replay = (name: string, run: (seed: number) => string): void => {
  const t0 = performance.now();
  for (const seed of seeds()) assert.equal(run(seed), run(seed), "seed " + seed + " replay differs");
  console.log("h4c " + name + " chaos: " + H4C.seeds + " seeds x " + H4C.steps + " ops = " + H4C.seeds * H4C.steps + " ops, x2 replay, " + (performance.now() - t0).toFixed(1) + " ms");
};

function combatRun(seed: number): string {
  const rnd = mulberry32(seed), units = freshUnits(), playback = createQueuePlayback(), log: string[] = [], refunds: number[] = [];
  let queue: QueuedAction[] = [], batch: QueuedAction[] = [], aura: number = H4C.startAura, ult: number = H4C.startUlt, now = 0, seq = 0, ops = 0;
  const actor = (): MutUnit | undefined => units.find((u) => u.id === "arbiter");
  const foes = (): MutUnit[] => units.filter((u) => u.side === "foe");
  const occupied = (p: GridPos, except: string): boolean => units.some((u) => u.alive && u.id !== except && same(u.at, p));
  const check = (ok: boolean, why: string): void => assert.ok(ok, "seed " + seed + " op " + ops + ": " + why);
  const preview = () => previewQueue({ actorId: "arbiter", aura, ult, cols: H4C.cols, rows: H4C.rows }, queue, units, NO_HAZARDS, DEMO_QUEUE_SKILLS);
  const audit = (): void => {
    const prev = preview(), me = actor();
    check(Number.isFinite(prev.projectedAura) && prev.projectedAura >= 0 && prev.projectedAura <= H4C.maxAura, "projectedAura " + prev.projectedAura);
    check(Number.isFinite(prev.projectedUlt) && prev.projectedUlt >= 0 && prev.projectedUlt <= QUEUE_DEFAULTS.maxUlt, "projectedUlt " + prev.projectedUlt);
    check(Number.isFinite(aura) && aura >= 0 && aura <= H4C.maxAura && Number.isFinite(ult) && ult >= 0 && ult <= QUEUE_DEFAULTS.maxUlt, "live aura/ult " + aura + "/" + ult);
    for (const s of prev.steps) check(Number.isFinite(s.auraAfter) && s.auraAfter >= 0 && s.auraAfter <= H4C.maxAura && inBounds(s.endPos), "step preview " + s.auraAfter + " " + key(s.endPos));
    check(inBounds(prev.projectedPos), "projectedPos out of bounds " + key(prev.projectedPos));
    check(me === undefined || (inBounds(me.at) && !occupied(me.at, me.id)), "actor out of bounds or on living unit " + key(me?.at ?? prev.projectedPos));
    const queued = queue.filter((a) => a.targetType === "tile" && a.tile !== undefined).map((a) => a.tile as GridPos);
    for (const t of legalWireTiles(H4C.cols, H4C.rows, units, [...queued, prev.projectedPos])) {
      check(inBounds(t) && !occupied(t, "") && !same(t, prev.projectedPos) && !queued.some((q) => same(q, t)), "illegal legal-wire tile " + key(t));
    }
  };
  const enqueue = (): void => {
    const kind = pick(rnd, ["iaido", "dash", "ult", "wire", "move", "move", "wire"] as const), id = "q-" + (++seq);
    if (kind === "wire" || kind === "move") {
      const pool = [...units.map((u) => u.at), preview().projectedPos], tile = rnd() < 0.5 ? pick(rnd, pool) : randTile(rnd), orient: WireOrient = pick(rnd, WIRE_ORIENTS).id;
      const base = { id, targetId: "tile:" + key(tile), tile };
      if (kind === "wire") {
        queue.push({ ...base, skillId: "wire", label: "WIRE", targetType: "tile", targetLabel: "TILE", cost: DEMO_QUEUE_SKILLS["wire"]?.cost ?? QUEUE_DEFAULTS.zero, orient });
      } else {
        queue.push({ ...base, skillId: "move", label: "MOVE", targetType: "move", targetLabel: key(tile), cost: QUEUE_DEFAULTS.zero });
      }
      return;
    }
    const spec = DEMO_QUEUE_SKILLS[kind];
    if (spec === undefined) return;
    const targetId = rnd() < 0.15 ? "ghost-" + seq : pick(rnd, [...foes().map((f) => f.id), "kestrel"]);
    queue.push({ id, skillId: spec.id, label: spec.label, targetId, targetLabel: targetId, cost: spec.cost });
  };
  const ready = (): void => {
    if (queue.length === 0 || playback.isPlaying()) return;
    batch = queue;
    aura = Math.max(QUEUE_DEFAULTS.zero, aura - batch.reduce((s, a) => s + a.cost, 0));
    queue = [];
    playback.start(batch, now);
  };
  const live = {
    cols: H4C.cols, rows: H4C.rows, hazards: NO_HAZARDS, actor: (): QueueUnit | undefined => actor(),
    target: (id: string): QueueUnit | undefined => units.find((u) => u.id === id),
    blocked: (aid: string): readonly GridPos[] => units.filter((u) => u.alive && u.id !== aid).map((u) => u.at),
    skill: (id: string) => DEMO_QUEUE_SKILLS[id],
    refund: (amt: number): void => {
      refunds.push(amt);
      aura = Math.min(H4C.maxAura, aura + amt);
    },
    execute: (step: QueuedAction, path: { readonly tiles: readonly GridPos[] }): void => {
      const me = actor(), end = path.tiles[path.tiles.length - 1], sp = DEMO_QUEUE_SKILLS[step.skillId];
      if (me !== undefined && step.targetType !== "tile" && end !== undefined) {
        me.at = { ...end };
      }
      ult = sp === undefined ? ult : sp.clearsUlt === true ? QUEUE_DEFAULTS.zero : Math.min(QUEUE_DEFAULTS.maxUlt, ult + sp.ultGain);
      const foe = units.find((u) => u.id === step.targetId && u.side === "foe" && u.alive);
      if (foe !== undefined && step.targetType !== "tile" && step.targetType !== "move") {
        foe.hp = Math.max(0, foe.hp - H4C.hitDmg);
        foe.alive = foe.hp > 0;
      }
    },
  };
  const tick = (): void => {
    now += Math.floor(rnd() * H4C.stepMs * 2);
    const before = refunds.length, emitted: readonly PlaybackOutcome[] = playback.tick(now, live);
    for (const o of emitted) {
      const step = batch.find((a) => a.id === o.actionId);
      const wantRefund = o.outcome === "cancel_and_refund" ? step?.cost : QUEUE_DEFAULTS.zero;
      check(o.refundedAura === wantRefund, o.outcome + " refunded " + o.refundedAura + " for " + o.actionId);
      log.push(o.skillId + ":" + o.outcome + ":" + o.refundedAura + ":" + (o.reason ?? NO_TEXT));
    }
    const cancelled = emitted.filter((o) => o.outcome === "cancel_and_refund").length;
    check(refunds.length - before === cancelled, "refund calls " + (refunds.length - before) + " vs cancels " + cancelled);
  };
  const mutateFoe = (): void => {
    const list = foes(), spot = { c: 4, r: 3 };
    if (list.length === 0) {
      if (!occupied(spot, "")) {
        units.push(unit("ronin-1", "foe", 4, 3, 240));
      }
      return;
    }
    const f = pick(rnd, list), roll = rnd(), to = { c: Math.floor(rnd() * H4C.cols), r: 1 + Math.floor(rnd() * (H4C.rows - 1)) };
    if (roll < 0.4) {
      f.alive = false;
      f.hp = 0;
    } else if (roll < 0.7 && !occupied(f.at, f.id)) {
      f.alive = true;
      f.hp = f.maxHp;
    } else if (roll < 0.85) {
      units.splice(units.indexOf(f), 1);
    } else if (!occupied(to, "")) {
      f.at = to;
    }
  };
  for (let i = 0; i < H4C.steps; i++) {
    ops = i;
    const roll = rnd();
    if (roll < 0.42) {
      enqueue();
    } else if (roll < 0.52 && queue.length > 0) {
      queue.splice(Math.floor(rnd() * queue.length), 1);
    } else if (roll < 0.62) {
      ready();
    } else if (roll < 0.82) {
      tick();
    } else if (roll < 0.94) {
      mutateFoe();
    } else if (roll < 0.97) {
      queue = [];
    } else {
      aura = Math.min(H4C.maxAura, aura + H4C.endAuraGain);
    }
    audit();
  }
  for (let i = 0; i < H4C.cols && playback.isPlaying(); i++) {
    now += H4C.stepMs;
    tick();
    audit();
  }
  return JSON.stringify({ units, queue, aura, ult, outcomes: playback.outcomes, log, refunds });
}

function afterglowRun(seed: number): string {
  const rnd = mulberry32(seed), log: string[] = [];
  let phase: StagePhase = "combat", clearAtMs = 0, now = 0, at: GridPos = { c: 1, r: 3 }, pause: PauseState = PAUSE_CLOSED, ops = 0;
  const check = (ok: boolean, why: string): void => assert.ok(ok, "seed " + seed + " op " + ops + ": " + why);
  for (let i = 0; i < H4C.steps; i++) {
    ops = i;
    const roll = rnd(), was = phase;
    if (roll < 0.25) {
      now = Math.max(0, now + (rnd() < 0.15 ? -1 : 1) * Math.floor(rnd() * H4C.jitterMs));
      const wave = Math.floor(rnd() * 4), foesAlive = rnd() < 0.5 ? 0 : 1 + Math.floor(rnd() * H4C.foes), next = advancePhase(phase, wave, foesAlive, now, clearAtMs);
      phase = next.phase;
      clearAtMs = next.clearAtMs;
      check(RANK[phase] >= RANK[was] && RANK[phase] - RANK[was] <= 1, "phase regressed or skipped " + was + " -> " + phase);
      check(was !== "combat" || phase !== "area-clear" || (wave >= ROAM_DEFAULTS.finalWave && foesAlive === 0), "area-clear before final wave cleared");
      check(was !== "area-clear" || now - clearAtMs < ROAM_DEFAULTS.areaClearMs || phase === "roam", "area-clear softlocked after " + ROAM_DEFAULTS.areaClearMs + " ms");
    } else if (roll < 0.5) {
      const [dc, dr] = pick(rnd, DPAD), to = roamStep(at, dc, dr, H4C.cols, H4C.rows, OBSTACLES);
      if (to !== null) {
        check(walkable(to, OBSTACLES) && Math.abs(to.c - at.c) + Math.abs(to.r - at.r) === 1, "D-pad step to illegal tile " + key(to));
        at = to;
      }
    } else if (roll < 0.75) {
      const hit = randTile(rnd), path = roamTapPath(at, hit, H4C.cols, H4C.rows, OBSTACLES);
      if (path !== null) {
        check(walkable(hit, OBSTACLES) && same(path[path.length - 1] ?? at, hit), "tap path accepted illegal target " + key(hit));
        for (const p of path) check(walkable(p, OBSTACLES), "walk path crosses blocked or out-of-bounds tile " + key(p));
        at = path[path.length - 1] ?? at;
        const pose = roamWalkPose({ path, startMs: now, stepMs: ROAM_DEFAULTS.roamStepMs }, now + rnd() * 2000 - 200);
        check(walkable(pose.from, OBSTACLES) && walkable(pose.to, OBSTACLES) && Number.isFinite(pose.frac) && pose.frac >= 0 && pose.frac < 1, "walk pose invalid");
      }
    } else {
      const ev = pick(rnd, PAUSE_EVENTS), before = pause;
      pause = pauseReduce(pause, ev);
      check(typeof pause.open === "boolean" && typeof pause.autoFs === "boolean" && typeof pause.armed === "boolean", "pause flags not boolean");
      check(!pause.armed || pause.autoFs, "pause armed while auto fullscreen is off");
      check(ev !== "open" || pause.open, "open did not open pause");
      check(ev !== "close" || !pause.open, "close did not close pause");
      check(ev !== "toggle-auto" || (pause.autoFs === !before.autoFs && pause.armed === pause.autoFs), "toggle-auto inconsistent");
      check(ev !== "fs-failed" || pause.status !== null, "fs-failed left no status");
      check(ev !== "fs-ok" || pause.status === null, "fs-ok left a status");
      check(ev === "open" || ev === "close" || pause.open === before.open, ev + " changed open");
    }
    check(walkable(at, OBSTACLES), "actor off walkable tiles at " + key(at));
    log.push(phase + ":" + key(at) + ":" + Number(pause.open) + Number(pause.autoFs) + Number(pause.armed) + ":" + (pause.status ?? NO_TEXT));
  }
  return JSON.stringify({ phase, clearAtMs, at, pause, log });
}

function interactRun(seed: number): string {
  const rnd = mulberry32(seed), log: string[] = [];
  let area: AreaId = "combat", at: GridPos = { c: 1, r: 3 }, items: readonly Interactable[] = [LOOT_CRATE], now = 0, openCount = 0, wasConsumed = false, ops = 0, hops = 0;
  const check = (ok: boolean, why: string): void => assert.ok(ok, "seed " + seed + " op " + ops + ": " + why);
  const blocked = (): GridPos[] => [...solidInteractableTiles(items, area), ...(area === "combat" ? [{ c: 4, r: 2 }] : [])];
  const onSolid = (p: GridPos): boolean => items.some((item) => item.solid && item.area === area && same(p, item.at)) || (area === LOOT_CRATE.area && same(p, LOOT_CRATE.at)) || (area === "combat" && same(p, { c: 4, r: 2 }));
  const hop = (): void => {
    const p = passageAt(area, at);
    if (p === null) return;
    area = p.to;
    at = { ...p.spawn };
    hops += 1;
  };
  for (let i = 0; i < H4C.steps; i++) {
    ops = i;
    const roll = rnd();
    if (roll < 0.3) {
      const [dc, dr] = pick(rnd, DPAD), to = roamStep(at, dc, dr, H4C.cols, H4C.rows, blocked());
      at = to ?? at;
      hop();
    } else if (roll < 0.55) {
      const spots: readonly GridPos[] = [{ c: 7, r: 3 }, { c: 0, r: 3 }, { c: 5, r: 3 }, { c: 1, r: 3 }, { c: 6, r: 3 }];
      const hit = rnd() < 0.3 ? pick(rnd, spots) : randTile(rnd), path = roamTapPath(at, hit, H4C.cols, H4C.rows, blocked());
      if (path !== null) {
        for (const p of path) check(walkable(p, []) && !onSolid(p), "tap path crosses solid or out-of-bounds tile " + key(p));
        at = path[path.length - 1] ?? at;
      }
      hop();
    } else if (roll < 0.8) {
      const crate = items[0] ?? LOOT_CRATE, dist = Math.abs(crate.at.c - at.c) + Math.abs(crate.at.r - at.r), near = findAdjacentInteractable(at, items, area);
      const consumedBefore = crate.consumed;
      if (near !== null) {
        check(area === crate.area && dist === 1 && !crate.consumed, "INTERACT lit when not adjacent, wrong area, or consumed");
        items = triggerInteractable(items, near.id, now).interactables;
      } else if (rnd() < 0.5) {
        const got = triggerInteractable(items, LOOT_CRATE.id, now);
        check(!consumedBefore || (JSON.stringify(got.interactables) === JSON.stringify(items) && got.toast === ""), "re-tap changed consumed crate");
        check(consumedBefore || area !== crate.area || dist !== 1, "INTERACT dark next to an unopened crate");
      }
      check(near !== null || consumedBefore || !(items[0] ?? LOOT_CRATE).consumed, "INTERACT consumed the crate from diagonal, out of range, or another area");
    } else now = Math.max(0, now + (rnd() < 0.15 ? -Math.floor(rnd() * H4C.jitterMs) : Math.floor(rnd() * 900)));
    const crate = items[0] ?? LOOT_CRATE;
    openCount += crate.consumed && !wasConsumed ? 1 : 0;
    check(!wasConsumed || crate.consumed, "consumed crate reverted across play");
    wasConsumed = crate.consumed;
    check(openCount <= 1, "crate opened " + openCount + " times");
    check(walkable(at, []) && !onSolid(at), "actor on solid crate, unit, or out of bounds at " + key(at) + " in " + area);
    const flash = openFlash(crate, now, rnd() < 0.5), later = openFlash(crate, now + Math.floor(rnd() * 3000) - 500, false);
    check([flash, later].every((f) => Number.isFinite(f) && f >= 0 && f <= 1), "open flash out of range " + flash + "/" + later);
    if (crate.openedAtMs !== undefined) {
      check(openFlash(crate, crate.openedAtMs + H4B_DEFAULTS.openMs, false) === 0, "open flash did not end");
      check(toastText(items, crate.openedAtMs + H4B_DEFAULTS.toastMs) === "", "toast did not expire at toastMs");
      check(now < crate.openedAtMs + H4B_DEFAULTS.toastMs || toastText(items, now) === "", "toast still showing after toastMs");
    }
    log.push(area + ":" + key(at) + ":" + Number(crate.consumed) + ":" + openCount + ":" + hops);
  }
  return JSON.stringify({ area, at, items, openCount, hops, log });
}

it("H4c combat-queue: hostile queue edits, playback cancels, Aura/ULT caps, legal WIRE tiles and deterministic replay", () => replay("combat-queue", combatRun));
it("H4c roam-afterglow: phase never regresses or softlocks, D-pad and tap walks stay walkable, pause stays consistent, deterministic replay", () => replay("roam-afterglow", afterglowRun));
it("H4c roam-interact: passage round-trips, solid crate, INTERACT range, no double loot, timers expire, deterministic replay", () => replay("roam-interact", interactRun));
