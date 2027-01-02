                                                                 
                                                 
                                                                                                                                                                                                                        
                                                                                                                                                                                                                                      
                                                                                                                                                                                                                                                                                                                                
                                                                                                                            
                                                                                                                                                                                                               
                                                                                                                                                                                                                                                             
                                                                                                                                                                                                                                          
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
export const QUEUE_DEFAULTS = { maxQueueLen: 4, maxBfsVisited: 128, stepMs: 420, defaultRange: 1, minRow: 1, zero: 0, safeCost: 1, hazardPenalty: 16, maxUlt: 100, infCost: 999999, fallbackBadge: "?", defaultWireOrient: "h"               }         ;
export const WIRE_ORIENTS                                                                                                           = [{ id: "h", glyph: "—", dc: 1, dr: 0 }, { id: "v", glyph: "|", dc: 0, dr: 1 }, { id: "d1", glyph: "/", dc: 1, dr: -1 }, { id: "d2", glyph: "\\", dc: 1, dr: 1 }];
export const MOVE_SKILL_SPEC                 = { id: "move", label: "MOVE", cost: 0, targetType: "tile", range: 0, ultGain: 0 };
export const DEMO_QUEUE_SKILLS                                           = { iaido: { id: "iaido", label: "IAIDO", cost: 0, targetType: "unit", range: 1, ultGain: 15 }, dash: { id: "dash", label: "DASH", cost: 15, targetType: "unit", range: 1, ultGain: 20 }, wire: { id: "wire", label: "WIRE", cost: 20, targetType: "tile", range: 2, ultGain: 0 }, ult: { id: "ult", label: "ULT", cost: 0, targetType: "unit", range: 2, ultGain: 0, clearsUlt: true } };
const DIRS                                         = [[1, 0], [-1, 0], [0, 1], [0, -1]], UNREACHABLE           = { tiles: [], stepsOnHazard: false, reachable: false };
const keyOf = (p         )         => p.c + "," + p.r, dist = (a         , b         )         => Math.abs(a.c - b.c) + Math.abs(a.r - b.r);
const inGrid = (p         , cols        , rows        )          => p.c >= QUEUE_DEFAULTS.zero && p.c < cols && p.r >= QUEUE_DEFAULTS.minRow && p.r < rows;
export function legalWireTiles(cols        , rows        , units                      , queuedTiles                     = [])                     {
  const taken = new Set        ([...units.filter((u) => u.alive).map((u) => keyOf(u.at)), ...queuedTiles.map(keyOf)]);
  return Array.from({ length: Math.max(QUEUE_DEFAULTS.zero, rows - QUEUE_DEFAULTS.minRow) * cols }, (_, i) => ({ c: i % cols, r: QUEUE_DEFAULTS.minRow + Math.floor(i / cols) })).filter((p) => !taken.has(keyOf(p)));
}
export function pickDefaultWireTile(legal                    , actorAt         , foes                      )                 {
  if (legal.length === QUEUE_DEFAULTS.zero) return null;
  const near = foes.filter((f) => f.alive).sort((a, b) => dist(actorAt, a.at) - dist(actorAt, b.at))[QUEUE_DEFAULTS.zero];
  const midC = near !== undefined ? (actorAt.c + near.at.c) / 2 : actorAt.c + 1, midR = near !== undefined ? (actorAt.r + near.at.r) / 2 : actorAt.r;
  return [...legal].sort((a, b) => (Math.abs(a.c - midC) + Math.abs(a.r - midR)) - (Math.abs(b.c - midC) + Math.abs(b.r - midR)) || a.c - b.c || a.r - b.r)[QUEUE_DEFAULTS.zero] ?? null;
}
export function wireBeamTiles(center         , orient            , cols        , rows        )                     {
  const spec = WIRE_ORIENTS.find((o) => o.id === orient) ?? WIRE_ORIENTS[QUEUE_DEFAULTS.zero];
  return spec === undefined ? [center] : [-1, 0, 1].map((k) => ({ c: center.c + spec.dc * k, r: center.r + spec.dr * k })).filter((p) => inGrid(p, cols, rows));
}
export function findAutoWalkPath(from         , targetAt         , cols        , rows        , blocked                    , hazards                    , range         = QUEUE_DEFAULTS.defaultRange)           {
  if (dist(from, targetAt) <= range) return { tiles: [from], stepsOnHazard: false, reachable: true };
  const blockSet = new Set(blocked.map(keyOf)), hazSet = new Set(hazards.map(keyOf)), startKey = keyOf(from);
  const best = new Map                ([[startKey, QUEUE_DEFAULTS.zero]]), prev = new Map                 (), open                                                     = [{ pos: from, cost: QUEUE_DEFAULTS.zero }];
  for (let visited = QUEUE_DEFAULTS.zero; open.length > QUEUE_DEFAULTS.zero && visited < QUEUE_DEFAULTS.maxBfsVisited;) {
    open.sort((a, b) => a.cost - b.cost);
    const cur = open.shift();
    if (cur === undefined) continue;
    const ck = keyOf(cur.pos);
    if (cur.cost > (best.get(ck) ?? QUEUE_DEFAULTS.infCost)) continue;
    visited += 1;
    if (dist(cur.pos, targetAt) <= range) {
      const tiles            = [cur.pos];
      for (let p = prev.get(ck); p !== undefined; p = prev.get(keyOf(p))) tiles.push(p);
      return { tiles: tiles.reverse(), stepsOnHazard: tiles.slice(1).some((t) => hazSet.has(keyOf(t))), reachable: true };
    }
    for (const [dc, dr] of DIRS) {
      const nc = cur.pos.c + dc, nr = cur.pos.r + dr, next          = { c: nc, r: nr }, nk = keyOf(next);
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
function evalStep(action              , pos         , cols        , rows        , blocked                    , hazards                    , target                       , skill                            , usedTiles                     )                                                                   {
  if (skill === undefined) return { path: UNREACHABLE, reason: "unknown_skill" };
  const blockSet = new Set(blocked.map(keyOf)), t = action.tile, tk = t !== undefined ? keyOf(t) : "";
  if (action.targetType === "tile") {
    const ok = t !== undefined && inGrid(t, cols, rows) && !blockSet.has(tk) && tk !== keyOf(pos) && !usedTiles.has(tk);
    return { path: ok ? { tiles: [pos], stepsOnHazard: false, reachable: true } : UNREACHABLE, reason: ok ? undefined : "tile_blocked" };
  }
  if (action.targetType === "move") {
    const path = t !== undefined && inGrid(t, cols, rows) && !blockSet.has(tk) ? findAutoWalkPath(pos, t, cols, rows, blocked, hazards, QUEUE_DEFAULTS.zero) : UNREACHABLE;
    return { path, reason: path.reachable ? undefined : "tile_blocked" };
  }
  const path = target?.alive ? findAutoWalkPath(pos, target.at, cols, rows, blocked, hazards, skill.range) : UNREACHABLE;
  return { path, reason: !target?.alive ? "target_ko" : !path.reachable ? "unreachable" : undefined };
}
export function previewQueue(initial                                                                                                                         , queue                         , units                      , hazards                    , skills                                          )               {
  const actor = units.find((u) => u.id === initial.actorId), capped = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
  let pos          = actor !== undefined ? actor.at : { c: QUEUE_DEFAULTS.zero, r: QUEUE_DEFAULTS.minRow }, aura = initial.aura, ult = initial.ult;
  const blocked = units.filter((u) => u.alive && u.id !== initial.actorId).map((u) => u.at), usedTiles = new Set        (), steps                     = [];
  for (const action of capped) {
    const skill = skills[action.skillId] ?? (action.targetType === "move" ? MOVE_SKILL_SPEC : undefined);
    const ev = evalStep(action, pos, initial.cols, initial.rows, blocked, hazards, units.find((u) => u.id === action.targetId && u.alive), skill, usedTiles);
    const reason = ev.reason ?? (aura < action.cost ? "low_aura" : undefined);
    if (reason === undefined && skill !== undefined) {
      aura -= action.cost;
      ult = skill.clearsUlt === true ? QUEUE_DEFAULTS.zero : Math.min(QUEUE_DEFAULTS.maxUlt, ult + skill.ultGain);
      pos = ev.path.tiles[ev.path.tiles.length - 1] ?? pos;
      if (action.targetType === "tile" && action.tile !== undefined) {
        usedTiles.add(keyOf(action.tile));
      }
    }
    steps.push({ action, valid: reason === undefined, ...(reason === undefined ? {} : { reason }), path: ev.path, endPos: pos, auraAfter: aura });
  }
  return { steps, projectedAura: aura, auraDelta: aura - initial.aura, projectedUlt: ult, projectedPos: pos, canQueue: (skill                )          => capped.length < QUEUE_DEFAULTS.maxQueueLen && aura >= skill.cost };
}
export function createQueuePlayback(stepMs         = QUEUE_DEFAULTS.stepMs) {
  let pending                 = [], playing = false, nextAtMs         = QUEUE_DEFAULTS.zero, outcomes                    = [];
  const start = (queue                         , nowMs        )       => {
    pending = queue.slice(QUEUE_DEFAULTS.zero, QUEUE_DEFAULTS.maxQueueLen);
    playing = pending.length > QUEUE_DEFAULTS.zero;
    nextAtMs = nowMs;
    outcomes = [];
  };
  const tick = (nowMs        , live              )                             => {
    const emitted                    = [];
    const noUsed = new Set        ();
    while (playing && pending.length > QUEUE_DEFAULTS.zero && nowMs >= nextAtMs) {
      const step = pending.shift();
      if (step === undefined) continue;
      const actor = live.actor(), skill = live.skill(step.skillId) ?? (step.targetType === "move" ? MOVE_SKILL_SPEC : undefined);
      const ev = !actor?.alive ? { path: UNREACHABLE, reason: "actor_ko" } : evalStep(step, actor.at, live.cols, live.rows, live.blocked(actor.id), live.hazards, live.target(step.targetId), skill, noUsed);
      const rec                  = ev.reason !== undefined ? { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "cancel_and_refund", refundedAura: step.cost, reason: ev.reason } : { actionId: step.id, skillId: step.skillId, targetId: step.targetId, outcome: "executed", refundedAura: QUEUE_DEFAULTS.zero };
      outcomes.push(rec);
      emitted.push(rec);
      if (ev.reason !== undefined) {
        live.refund(step.cost);
      } else {
        live.execute(step, ev.path, nowMs);
        nextAtMs = nowMs + stepMs;
        break;
      }
    }
    playing = pending.length > QUEUE_DEFAULTS.zero;
    return emitted;
  };
  return { start, tick, isPlaying: ()          => playing, get outcomes()                             { return outcomes; } };
}
