                                                        
import { FEEL, bakeAfterimage, bakeCalloutBadge, measurePxText, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeRainFrame, bakeSlashArc, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs,                                                                                                                                    } from "../render/index.js";
import { pickClip,                                 } from "./world-scene.js";
export const COMBAT_CUES = {
  deathGhosts: 8, impacts: 8, pops: 8, cache: 64, lungeMs: 140, recoilMs: 140, deathHoldMs: 420,
  popMs: 650, badgeMs: 750, drainDelayMs: 150, drainMs: 360, defaultImpactMs: 90,
  lungePx: 4, recoilPx: 3, defaultHitStopMs: 80, defaultShake: 2, defaultDx: 1, stepMs: 16, zero: 0, noText: "",
  afterimagesPerUnit: 4, afterimagesTotal: 16, afterimageMs: 200, rainStepMs: 60, rainFrames: 8, defaultShakeDir: "hit"            , badgeScale: 1, badgeFitScale: 1, badgePad: 6, popRisePx: 10, laneGap: 1, hpLaneH: 5, zeroY: 0, strikes: 8, strikeMs: 160, slashPx: 22,
}         ;
const AT_REST = { dx: 0, dy: 0 }         ;
const EMPTY_POINTS             = { hand: [], tip: [], head: [], centre: [] };
                          
                                                                                                          
                                                                                                                                          
                                                                                                                                                              
                                                                                                        
                                                                 
  
                                                                                                                 
                                                                                                                                                                                                                                                                         
                                                                                                                    
export function readClipMeta(asset                        , action        , facing                     )           {
  if (asset === undefined) return { points: EMPTY_POINTS, events: [] };
  const clip = pickClip(asset, action, facing).clip, n = clip?.frames.length ?? COMBAT_CUES.zero;
  if (clip === undefined || n < 1) return { points: EMPTY_POINTS, events: [] };
  return { clip, points: clipPoints(clip.points, n, asset.sheet.fw, asset.sheet.fh).points, events: clipEvents(clip.events, n).events };
}
                                                                                                                                                         
                                                                                                                                                                                                                            
                                                                                   
                                                                  
                                                                                                                                     
                                                                                                                                               
                                                                                                  
const mirrorPx = (px        )         => {
  const out         = { w: px.w, h: px.h, data: new Uint8ClampedArray(px.data.length) };
  for (let y = 0; y < px.h; y += 1) {
    for (let x = 0; x < px.w; x += 1) out.data.set(px.data.subarray((y * px.w + x) * 4, (y * px.w + x) * 4 + 4), (y * px.w + (px.w - 1 - x)) * 4);
  }
  return out;
};
const pushCap =    (list     , item   , cap        )       => {
  list.push(item);
  list.splice(0, Math.max(0, list.length - cap));
};
const setCap =       (map           , key   , val   , cap        )       => {
  if (!map.has(key) && map.size >= cap) {
    map.delete(map.keys().next().value     );
  }
  map.set(key, val);
};
const pruneMap =       (map           , dead                   )       => {
  for (const [k, v] of [...map]) {
    if (!dead(v)) continue;
    map.delete(k);
  }
};
export function createCombatCues() {
  const actions = new Map             (), pending = new Map                    (), done = new Set        (), flushed                  = [];
  const drains = new Map               (), lastVal = new Map                (), pixCache = new Map                ();
  let heldMs = 0, holdFrom                = null, strikes           = [], ghosts          = [], pops        = [], kicks         = [], afterimages               = [], seenSeq = 0, stopEnd = 0, inkFlashEnd = 0;
  const remember = (id        , px        )         => (setCap(pixCache, id, px, COMBAT_CUES.cache), px);
  const armImpact = (beat            )       => {
    if (done.has(beat.actionId) || pending.has(beat.actionId)) return;
    setCap(pending, beat.actionId, beat, COMBAT_CUES.impacts);
  };
  const settle = (nowMs        )       => {
    if (holdFrom !== null && nowMs >= stopEnd) {
      heldMs += Math.max(0, stopEnd - holdFrom);
      holdFrom = null;
    }
  };
  const cueNow = (nowMs        )         => {
    settle(nowMs);
    return (holdFrom !== null && nowMs < stopEnd ? holdFrom : nowMs) - heldMs;
  };
  const flushImpact = (actionId        , nowMs        , reduce = false, shakeMode               = "full", stepMs         = COMBAT_CUES.stepMs)          => {
    const beat = pending.get(actionId);
    if (beat === undefined) return false;
    pending.delete(actionId);
    done.add(actionId);
    beat.onImpact?.();
    if (beat.valBefore > beat.valAfter) {
      drains.set(beat.targetId, { from: beat.valBefore, to: beat.valAfter, atMs: cueNow(nowMs) });
    }
    if (!reduce && (beat.amount ?? COMBAT_CUES.zero) > 0) {
      pushCap(strikes, { at: beat.at, dx: beat.dx ?? COMBAT_CUES.defaultDx, crit: beat.crit === true, endMs: cueNow(nowMs) + COMBAT_CUES.strikeMs }, COMBAT_CUES.strikes);
    }
    const hold = stopMs(beat.hitStopMs ?? COMBAT_CUES.defaultHitStopMs, stepMs, reduce, false, beat.crit === true), px = playerPx(shakePx(beat.shake ?? COMBAT_CUES.defaultShake).px, shakeMode, reduce);
    settle(nowMs);
    if (hold > 0 && holdFrom === null) {
      holdFrom = nowMs;
    }
    stopEnd = hold > 0 ? Math.max(stopEnd, nowMs + hold) : stopEnd;
    if (!reduce && beat.inkFlash === true) {
      inkFlashEnd = Math.max(inkFlashEnd, nowMs + FEEL.inkFlashMs);
    }
    if (px > 0) {
      const dir = beat.shakeDir ?? COMBAT_CUES.defaultShakeDir, dyDefault = dir === "diag" ? COMBAT_CUES.defaultDx : COMBAT_CUES.zero;
      pushCap(kicks, { at: nowMs, px, ms: shakeLen(undefined, px).ms, dx: beat.dx ?? COMBAT_CUES.defaultDx, dy: beat.dy ?? dyDefault, seed: actionId.length * 31 + beat.at.c * 7 + beat.at.r, dir }, COMBAT_CUES.impacts);
    }
    const cue = cueNow(nowMs);
    for (const p of [...((beat.amount ?? COMBAT_CUES.zero) > 0 ? [{ id: actionId, text: `-${beat.amount}`, at: beat.at, atMs: cue, endMs: cue + COMBAT_CUES.popMs, kind: "num"         , plated: false }] : []), ...(beat.badge !== undefined && beat.badge !== COMBAT_CUES.noText ? [{ id: `${actionId}:b`, text: beat.badge, at: beat.at, atMs: cue, endMs: cue + COMBAT_CUES.badgeMs, kind: "badge"         , plated: beat.plated === true }] : [])]) pushCap(pops, p, COMBAT_CUES.pops);
    pushCap(flushed, { actionId, ...(beat.chain === undefined ? {} : { chain: beat.chain }), atMs: nowMs }, COMBAT_CUES.impacts);
    return true;
  };
  const flushByEvent = (events                      , nowMs        , reduce = false, shakeMode               = "full")         => events.reduce((n, ev) => n + ((ev.type === "fx:hit" || (ev.type === "clip:event" && ev.name === "contact")) && flushImpact(ev.fx, nowMs, reduce, shakeMode) ? 1 : 0), 0);
  const tick = (wallMs        , reduce = false, shakeMode               = "full", stepMs         = COMBAT_CUES.stepMs)       => {
    const nowMs = cueNow(wallMs);
    for (const [id, beat] of [...pending]) {
      if (wallMs < beat.atMs + (beat.impactMs ?? COMBAT_CUES.defaultImpactMs)) continue;
      flushImpact(id, wallMs, reduce, shakeMode, stepMs);
    }
    pruneMap(actions, (a) => nowMs > a.endMs);
    pruneMap(drains, (d) => nowMs > d.atMs + COMBAT_CUES.drainDelayMs + COMBAT_CUES.drainMs);
    ghosts = ghosts.filter((g) => g.endMs > nowMs);
    pops = pops.filter((p) => p.endMs > nowMs);
    kicks = kicks.filter((k) => nowMs < k.at + k.ms);
    afterimages = afterimages.filter((a) => a.endMs > nowMs);
  strikes = strikes.filter((k) => k.endMs > nowMs);
  };
  const spawnAfterimages = (unitId        , from                                            , to                                            , tileW        , tileH        , wallMs        , reduce = false, count         = COMBAT_CUES.afterimagesPerUnit)       => {
    const nowMs = cueNow(wallMs);
    if (reduce) return;
    const n = Math.min(COMBAT_CUES.afterimagesPerUnit, Math.max(1, Math.trunc(count)));
    afterimages = afterimages.filter((a) => a.unitId !== unitId);
    for (let i = 0; i < n; i += 1) {
      const t = n === 1 ? 0 : i / n;
      pushCap(afterimages, { unitId, x: Math.round((from.c + (to.c - from.c) * t) * tileW), y: Math.round((from.r + (to.r - from.r) * t) * tileH), step: i, endMs: nowMs + COMBAT_CUES.afterimageMs }, COMBAT_CUES.afterimagesTotal);
    }
  };
  const ingestLog = (entries                     , units                        , stepMs        , nowMs        , reduce = false, shakeMode               = "full")       => {
    const byId = new Map(units.map((u) => [u.id, u]));
    for (const u of units) {
      if (lastVal.has(u.id)) continue;
      lastVal.set(u.id, u.val);
    }
    for (const entry of entries) {
      if (entry.seq <= seenSeq) continue;
      seenSeq = entry.seq;
      const act = entry.action, atMs = entry.tick * stepMs, actor = byId.get(act.actor);
      if (act.kind === "move" && actor !== undefined) {
        actions.set(actor.id, { kind: "move", atMs, endMs: atMs + (act.durationMs ?? COMBAT_CUES.lungeMs), dx: 0, dy: 0 });
      }
      if (act.kind !== "ability") continue;
      const tid = act.target !== null && act.target.pipe === "unit" ? act.target.unitId : undefined, target = tid === undefined ? undefined : byId.get(tid);
      const dx = actor !== undefined && target !== undefined ? Math.sign(target.at.c - actor.at.c) : COMBAT_CUES.zero, dy = actor !== undefined && target !== undefined ? Math.sign(target.at.r - actor.at.r) : COMBAT_CUES.zero;
      if (actor !== undefined) {
        actions.set(actor.id, { kind: "attack", atMs, endMs: atMs + COMBAT_CUES.lungeMs, dx, dy });
      }
      if (target === undefined) continue;
      const prev = lastVal.get(target.id) ?? target.val, diff = Math.max(0, prev - target.val);
      actions.set(target.id, { kind: target.alive ? "hit" : "die", atMs, endMs: atMs + COMBAT_CUES.recoilMs, dx, dy });
      if (!target.alive) {
        pushCap(ghosts, { unit: { id: target.id, sprite: target.sprite, at: target.at, offset: null, facing: target.facing, alive: true, action: "die" }, endMs: nowMs + COMBAT_CUES.deathHoldMs }, COMBAT_CUES.deathGhosts);
      }
      armImpact({ actionId: `cast:${entry.seq}`, atMs, targetId: target.id, at: target.at, valBefore: prev, valAfter: target.val, maxVal: target.maxVal, amount: diff, chain: "post-impact" });
    }
    for (const u of units) lastVal.set(u.id, u.val);
    tick(nowMs, reduce, shakeMode, stepMs);
  };
  const applyUnits = (units                      , wallMs        , tileW        , tileH        , reduce = false)              => {
    const nowMs = cueNow(wallMs);
    const out = units.map((u)            => {
      const a = actions.get(u.id);
      if (a === undefined || nowMs > a.endMs) return u;
      if (reduce || (a.kind !== "attack" && a.kind !== "hit")) return { ...u, action: a.kind };
      const t = Math.max(0, Math.min(1, (nowMs - a.atMs) / Math.max(1, a.endMs - a.atMs))), peak = t < 0.5 ? t * 2 : (1 - t) * 2;
      const mag = Math.round((a.kind === "attack" ? COMBAT_CUES.lungePx : COMBAT_CUES.recoilPx) * peak), base = u.offset ?? AT_REST;
      return { ...u, action: a.kind, offset: { dx: base.dx + (a.dx * mag) / tileW, dy: base.dy + (a.dy * mag) / tileH } };
    });
    const liveIds = new Set(units.filter((u) => u.alive).map((u) => u.id));
    return [...out, ...ghosts.filter((g) => g.endMs > nowMs && !liveIds.has(g.unit.id)).map((g) => g.unit)];
  };
  const overlays = (units                      , info                                  , meSide        , tileW        , tileH        , wallMs        , stage            )            => {
    const nowMs = cueNow(wallMs);
    const out            = [], cw = Math.max(8, Math.round(tileW * 0.65)), ch = Math.max(4, Math.round(tileH * 0.25)), cid = `cc:el:${cw}x${ch}`, cpx = pixCache.get(cid) ?? remember(cid, bakeContactEllipse(cw, ch));
    for (const u of units) {
      if (!u.alive) continue;
      const off = u.offset ?? AT_REST, wx = Math.round((u.at.c + off.dx) * tileW), wy = Math.round((u.at.r + off.dy) * tileH);
      out.push({ band: "fxGround", sheet: { id: cid, columns: 1, fw: cpx.w, fh: cpx.h }, x: wx + Math.round((tileW - cpx.w) / 2), y: wy + tileH - cpx.h });
      const meta = info.get(u.id);
      if (meta === undefined || !meta.alive) continue;
      const d = drains.get(u.id), tail = d === undefined ? meta.val : nowMs <= d.atMs + COMBAT_CUES.drainDelayMs ? d.from : d.to + (d.from - d.to) * Math.max(0, 1 - (nowMs - d.atMs - COMBAT_CUES.drainDelayMs) / COMBAT_CUES.drainMs);
      const kind = meta.side === meSide ? "ally" : "elite", hid = `cc:bar:${kind}:${meta.val}:${meta.maxVal}:${Math.round(tail)}`, hpx = pixCache.get(hid) ?? remember(hid, bakeHpBar(meta.val, meta.maxVal, tail, kind));
      out.push({ band: "ui", sheet: { id: hid, columns: 1, fw: hpx.w, fh: hpx.h }, x: wx + Math.round((tileW - hpx.w) / 2), y: wy - hpx.h - 1 });
    }
    for (const a of afterimages) {
      const aid = `cc:ai:${tileW}x${tileH}:${a.step}`, apx = pixCache.get(aid) ?? remember(aid, bakeAfterimage(tileW, tileH, a.step));
      out.push({ band: "fxAir", sheet: { id: aid, columns: 1, fw: apx.w, fh: apx.h }, x: a.x, y: a.y });
    }
    if (stage !== undefined) {
      const sw = stage.cols * tileW, sh = stage.rows * tileH;
      if (wallMs < inkFlashEnd) {
        const iid = `cc:ink:${sw}x${sh}`, ipx = pixCache.get(iid) ?? remember(iid, bakeInkFlash(sw, sh));
        out.push({ band: "flash", sheet: { id: iid, columns: 1, fw: ipx.w, fh: ipx.h }, x: 0, y: 0 });
      } else if (stage.rain === true) {
        const rf = Math.floor(nowMs / COMBAT_CUES.rainStepMs) % COMBAT_CUES.rainFrames, rid = `cc:rain:${sw}x${sh}:${rf}`, rpx = pixCache.get(rid) ?? remember(rid, bakeRainFrame(sw, sh, rf));
        out.push({ band: "flash", sheet: { id: rid, columns: 1, fw: rpx.w, fh: rpx.h }, x: 0, y: 0 });
      }
    }
                                                              
  const stageW = stage === undefined ? Infinity : stage.cols * tileW, stageH = stage === undefined ? Infinity : stage.rows * tileH;
  const clampX = (x        , w        )         => (stage === undefined ? x : Math.min(Math.max(COMBAT_CUES.zeroY, x), Math.max(COMBAT_CUES.zeroY, stageW - w)));
  const clampY = (y        , h        )         => (stage === undefined ? y : Math.min(Math.max(COMBAT_CUES.zeroY, y), Math.max(COMBAT_CUES.zeroY, stageH - h)));
  const hits = (a     , b     )          => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const bars        = out.filter((o) => o.sheet.id.startsWith("cc:bar:")).map((o) => ({ x: o.x, y: o.y, w: o.sheet.fw, h: o.sheet.fh }));
  const scaleOf = (p     )         => (p.plated && measurePxText(p.text, COMBAT_CUES.badgeScale).w + COMBAT_CUES.badgePad > stageW ? COMBAT_CUES.badgeFitScale : COMBAT_CUES.badgeScale);
  const idOf = (p     )         => (scaleOf(p) === COMBAT_CUES.badgeScale ? "cc:bdg:" + p.text + ":" + (p.plated ? 1 : 0) : "cc:bdg:" + p.text + ":" + (p.plated ? 1 : 0) + ":s" + scaleOf(p));
  const badgePx = (p     )         => pixCache.get(idOf(p)) ?? remember(idOf(p), bakeCalloutBadge(p.text, p.plated, scaleOf(p)));
  const popH = (p     )         => (pixCache.get("cc:pop:" + p.text + ":1") ?? remember("cc:pop:" + p.text + ":1", bakeDamagePop(p.text, true))).h;
  const laneTop = (p     )         => p.at.r * tileH - COMBAT_CUES.hpLaneH - COMBAT_CUES.laneGap;
  const popBase = (p     )         => laneTop(p) - popH(p);
  const popFloor = (p     , b                 )         => (b === undefined ? -Infinity : clampY(popBase(p) - COMBAT_CUES.popRisePx - COMBAT_CUES.laneGap - badgePx(b).h, badgePx(b).h) + badgePx(b).h + COMBAT_CUES.laneGap);
  const riseOf = (p     )         => Math.round((Math.max(0, nowMs - p.atMs) / Math.max(1, p.endMs - p.atMs)) * COMBAT_CUES.popRisePx);
  const mateBadge = (p     )                  => pops.find((b) => b.kind === "badge" && b.id === p.id + ":b");
  const matePop = (b     )                  => pops.find((q) => q.kind === "num" && q.id + ":b" === b.id);
  const popBox = (p     )      => {
    const px = pixCache.get("cc:pop:" + p.text + ":1") ?? remember("cc:pop:" + p.text + ":1", bakeDamagePop(p.text, true)), b = mateBadge(p);
    return { x: clampX(p.at.c * tileW + Math.round((tileW - px.w) / 2), px.w), y: Math.max(popFloor(p, b), popBase(p) - riseOf(p)), w: px.w, h: px.h };
  };
  const placed        = [];
  for (const k of strikes) {
    const aid = "cc:slash:" + (k.crit ? "crit" : "hit"), flip = k.dx < 0, arcId = flip ? aid + ":w" : aid;
    const arc = pixCache.get(aid) ?? remember(aid, bakeSlashArc(COMBAT_CUES.slashPx, k.crit));
    if (flip) {
      remember(arcId, mirrorPx(arc));
    }
    out.push({ band: "fxAir", sheet: { id: arcId, columns: 1, fw: arc.w, fh: arc.h }, x: Math.round(k.at.c * tileW + tileW * 0.5 - arc.w / 2) + (flip ? -2 : 2), y: Math.round(k.at.r * tileH + tileH * 0.5 - arc.h / 2) });
  }
  for (const p of pops) {
    if (p.kind !== "num") continue;
    const rise = riseOf(p), impact = rise < 6, pid = "cc:pop:" + p.text + ":" + (impact ? 1 : 0), ppx = pixCache.get(pid) ?? remember(pid, bakeDamagePop(p.text, impact)), box = popBox(p);
    placed.push(box);
    out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: box.x, y: stage === undefined ? box.y : Math.max(COMBAT_CUES.zeroY, box.y) });
  }
  for (const p of pops) {
    if (p.kind !== "badge") continue;
    const bpx = badgePx(p), q = matePop(p), w = bpx.w, h = bpx.h;
    let box      = { x: clampX(p.at.c * tileW + Math.round((tileW - w) / 2), w), y: clampY((q === undefined ? laneTop(p) : popFloor(q, p) - COMBAT_CUES.laneGap) - h, h), w, h };
    const blockers = [...bars, ...placed];
    if (blockers.some((o) => hits(box, o))) {
      const cx = p.at.c * tileW + tileW * 0.5, sides = [clampX(Math.round(cx + tileW * 0.5), w), clampX(Math.round(cx - tileW * 0.5 - w), w)].map((x)      => ({ ...box, x }));
      box = sides.find((s) => !blockers.some((o) => hits(s, o))) ?? box;
    }
    placed.push(box);
    out.push({ band: "ui", sheet: { id: idOf(p), columns: 1, fw: w, fh: h }, x: box.x, y: box.y });
  }
  return out;
  };
  const noteMotion = (actorId        , target             , dx        , dy        , wallMs        )       => {
    const nowMs = cueNow(wallMs);
    actions.set(actorId, { kind: "attack", atMs: nowMs, endMs: nowMs + COMBAT_CUES.lungeMs, dx, dy });
    actions.set(target.id, { kind: target.alive ? "hit" : "die", atMs: nowMs, endMs: nowMs + COMBAT_CUES.recoilMs, dx, dy });
    if (!target.alive) {
      pushCap(ghosts, { unit: { id: target.id, sprite: target.sprite, at: target.at, offset: null, facing: target.facing, alive: true, action: "die" }, endMs: nowMs + COMBAT_CUES.deathHoldMs }, COMBAT_CUES.deathGhosts);
    }
  };
  const shake = (nowMs        , reduce = false, setting               = "full")                                             => (reduce || setting === "off" || kicks.length === 0 ? { x: 0, y: 0 } : (({ x, y }) => ({ x, y }))(shakeAt(kicks, nowMs)));
  const active = (nowMs        )          => pending.size > 0 || actions.size > 0 || drains.size > 0 || pops.length > 0 || ghosts.length > 0 || kicks.length > 0 || afterimages.length > 0 || nowMs < stopEnd || nowMs < inkFlashEnd;
  return {
    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active, spawnAfterimages, noteMotion, cueNow,
    inkFlashActive: (nowMs        )          => nowMs < inkFlashEnd,
    afterimageCount: (unitId         )         => (unitId === undefined ? afterimages.length : afterimages.filter((a) => a.unitId === unitId).length),
    pixels: (id        )                     => pixCache.get(id),
    hitStopMs: (nowMs        )         => Math.max(0, stopEnd - nowMs),
    get flushed()                           { return flushed; },
    get pendingCount()         { return pending.size; },
    get ghostCount()         { return ghosts.length; },
  };
}
