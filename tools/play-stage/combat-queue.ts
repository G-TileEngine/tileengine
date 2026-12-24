export type GridPos = { readonly c: number; readonly r: number };
export type QueueUnit = { readonly id: string; readonly label: string; readonly name: string; readonly side: "me" | "foe"; readonly at: GridPos; readonly hp: number; readonly maxHp: number; readonly alive: boolean };
export type QueueSkillSpec = { readonly id: string; readonly label: string; readonly cost: number; readonly targetType: "unit" | "tile"; readonly range: number; readonly ultGain: number; readonly clearsUlt?: boolean | undefined };
export type QueuedAction = { readonly id: string; readonly skillId: string; readonly label: string; readonly targetId: string; readonly targetLabel: string; readonly cost: number };
export type WalkPath = { readonly tiles: readonly GridPos[]; readonly stepsOnHazard: boolean; readonly reachable: boolean };
export type QueueStepPreview = { readonly action: QueuedAction; readonly valid: boolean; readonly reason?: string | undefined; readonly path: WalkPath; readonly endPos: GridPos; readonly auraAfter: number };
export type QueuePreview = { readonly steps: readonly QueueStepPreview[]; readonly projectedAura: number; readonly auraDelta: number; readonly projectedUlt: number; readonly projectedPos: GridPos; readonly canQueue: (skill: QueueSkillSpec) => boolean };
export type PlaybackOutcome = { readonly actionId: string; readonly skillId: string; readonly targetId: string; readonly outcome: "executed" | "cancel_and_refund"; readonly refundedAura: number; readonly reason?: string | undefined };
export type PlaybackLive = { readonly cols: number; readonly rows: number; readonly hazards: readonly GridPos[]; readonly actor: () => QueueUnit | undefined; readonly target: (id: string) => QueueUnit | undefined; readonly blocked: (actorId: string) => readonly GridPos[]; readonly skill: (id: string) => QueueSkillSpec | undefined; readonly execute: (step: QueuedAction, path: WalkPath, nowMs: number) => void; readonly refund: (amount: number) => void };
export const QUEUE_DEFAULTS = { maxQueueLen: 4, maxBfsVisited: 128, stepMs: 420, defaultRange: 1, minRow: 1, zero: 0, safeCost: 1, hazardPenalty: 16, maxUlt: 100, infCost: 999999, fallbackBadge: "?" } as const;
export const DEMO_QUEUE_SKILLS: Readonly<Record<string, QueueSkillSpec>> = { iaido: { id: "iaido", label: "IAIDO", cost: 0, targetType: "unit", range: 1, ultGain: 15 }, dash: { id: "dash", label: "DASH", cost: 15, targetType: "unit", range: 1, ultGain: 20 }, wire: { id: "wire", label: "WIRE", cost: 20, targetType: "tile", range: 2, ultGain: 0 }, ult: { id: "ult", label: "ULT", cost: 0, targetType: "unit", range: 2, ultGain: 0, clearsUlt: true } };
const DIRS: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]], UNREACHABLE: WalkPath = { tiles: [], stepsOnHazard: false, reachable: false };
const keyOf = (p: GridPos): string => p.c + "," + p.r, dist = (a: GridPos, b: GridPos): number => Math.abs(a.c - b.c) + Math.abs(a.r - b.r);
export function findAutoWalkPath(from: GridPos, targetAt: GridPos, cols: number, rows: number, blocked: readonly GridPos[], hazards: readonly GridPos[], range: number = QUEUE_DEFAULTS.defaultRange): WalkPath {
  if (dist(from, targetAt) <= range) return { tiles: [from], stepsOnHazard: false, reachable: true };
  const blockSet = new Set(blocked.map(keyOf)), hazSet = new Set(hazards.map(keyOf)), startKey = keyOf(from);
  const best = new Map<string, number>([[startKey, QUEUE_DEFAULTS.zero]]), prev = new Map<string, GridPos>(), open: { readonly pos: GridPos; readonly cost: number }[] = [{ pos: from, cost: QUEUE_DEFAULTS.zero }];
  for (let visited = QUEUE_DEFAULTS.zero; open.length > QUEUE_DEFAULTS.zero && visited < QUEUE_DEFAULTS.maxBfsVisited;) {
    open.sort((a, b) => a.cost - b.cost);
    const cur = open.shift();
    if (cur === undefined) continue;
    const ck = keyOf(cur.pos);
    if (cur.cost > (best.get(ck) ?? QUEUE_DEFAULTS.infCost)) continue;
    visited += 1;
    if (dist(cur.pos, targetAt) <= range) {
      const tiles: GridPos[] = [cur.pos];
      for (let p = prev.get(ck); p !== undefined; p = prev.get(keyOf(p))) tiles.push(p);
      return { tiles: tiles.reverse(), stepsOnHazard: tiles.slice(1).some((t) => hazSet.has(keyOf(t))), reachable: true };
    }
    for (const [dc, dr] of DIRS) {
      const nc = cur.pos.c + dc, nr = cur.pos.r + dr, next: GridPos = { c: nc, r: nr }, nk = keyOf(next);
      if (nc < QUEUE_DEFAULTS.zero || nc >= cols || nr < QUEUE_DEFAULTS.minRow || nr >= rows || (blockSet.has(nk) && nk !== startKey)) continue;
      const cost = cur.cost + (hazSet.has(nk) ? QUEUE_DEFAULTS.hazardPenalty : QUEUE_DEFAULTS.safeCost);
      if (cost >= (best.get(nk) ?? QUEUE_DEFAULTS.infCost)) continue;
      best.set(nk, cost);
      prev.set(nk, cur.pos);
      open.push({ pos: next, cost });
    }
  }
  return UNREACHABLE;
}
export function previewQueue(initial: { readonly actorId: string; readonly aura: number; readonly ult: number; readonly cols: number; readonly rows: number }, queue: readonly QueuedAction[], units: readonly QueueUnit[], hazards: readonly GridPos[], skills: Readonly<Record<string, QueueSkillSpec>>): QueuePreview {
  const actor = units.find((u) => u.id === initial.actorId), capped = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
  let pos: GridPos = actor !== undefined ? actor.at : { c: QUEUE_DEFAULTS.zero, r: QUEUE_DEFAULTS.minRow }, aura = initial.aura, ult = initial.ult;
  const blocked = units.filter((u) => u.alive && u.id !== initial.actorId).map((u) => u.at), steps: QueueStepPreview[] = [];
  for (const action of capped) {
    const skill = skills[action.skillId], target = units.find((u) => u.id === action.targetId && u.alive);
    const path = target !== undefined && skill !== undefined ? findAutoWalkPath(pos, target.at, initial.cols, initial.rows, blocked, hazards, skill.range) : UNREACHABLE;
    const reason = skill === undefined ? "unknown_skill" : target === undefined ? "target_ko" : aura < action.cost ? "low_aura" : !path.reachable ? "unreachable" : undefined;
    if (reason === undefined && skill !== undefined) {
      aura -= action.cost;
      ult = skill.clearsUlt === true ? QUEUE_DEFAULTS.zero : Math.min(QUEUE_DEFAULTS.maxUlt, ult + skill.ultGain);
      pos = path.tiles[path.tiles.length - 1] ?? pos;
    }
    steps.push({ action, valid: reason === undefined, ...(reason === undefined ? {} : { reason }), path, endPos: pos, auraAfter: aura });
  }
  return { steps, projectedAura: aura, auraDelta: aura - initial.aura, projectedUlt: ult, projectedPos: pos, canQueue: (skill: QueueSkillSpec): boolean => capped.length < QUEUE_DEFAULTS.maxQueueLen && aura >= skill.cost };
}
export function createQueuePlayback(stepMs: number = QUEUE_DEFAULTS.stepMs) {
  let pending: QueuedAction[] = [], playing = false, nextAtMs: number = QUEUE_DEFAULTS.zero, outcomes: PlaybackOutcome[] = [];
  const start = (queue: readonly QueuedAction[], nowMs: number): void => {
    pending = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
    playing = pending.length > QUEUE_DEFAULTS.zero;
    nextAtMs = nowMs;
    outcomes = [];
  };
  const tick = (nowMs: number, live: PlaybackLive): readonly PlaybackOutcome[] => {
    const emitted: PlaybackOutcome[] = [];
    while (playing && pending.length > QUEUE_DEFAULTS.zero && nowMs >= nextAtMs) {
      const step = pending.shift();
      if (step === undefined) continue;
      const actor = live.actor(), target = live.target(step.targetId), skill = live.skill(step.skillId);
      const path = actor?.alive && target?.alive && skill !== undefined ? findAutoWalkPath(actor.at, target.at, live.cols, live.rows, live.blocked(actor.id), live.hazards, skill.range) : UNREACHABLE;
      const reason = !actor?.alive ? "actor_ko" : !target?.alive ? "target_ko" : skill === undefined ? "unknown_skill" : !path.reachable ? "unreachable" : undefined;
      const rec: PlaybackOutcome = reason !== undefined ? { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "cancel_and_refund", refundedAura: step.cost, reason } : { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "executed", refundedAura: QUEUE_DEFAULTS.zero };
      outcomes.push(rec);
      emitted.push(rec);
      if (reason !== undefined) {
        live.refund(step.cost);
      } else {
        live.execute(step, path, nowMs);
        nextAtMs = nowMs + stepMs;
        break;
      }
    }
    playing = pending.length > QUEUE_DEFAULTS.zero;
    return emitted;
  };
  return { start, tick, isPlaying: (): boolean => playing, get outcomes(): readonly PlaybackOutcome[] { return outcomes; } };
}
