import type { LogEntry } from "../../core/log/types.ts";
import { FEEL, bakeAfterimage, bakeCalloutBadge, measurePxText, bakeContactEllipse, bakeDamagePop, bakeHpBar, bakeInkFlash, bakeRainFrame, clipEvents, clipPoints, playerPx, shakeAt, shakeLen, shakePx, stopMs, type Clip, type ClipEvent, type Kick, type LiveEvent, type Overlay, type Pixels, type PointTable, type ShakeDir, type ShakeSetting } from "../render/index.ts";
import { pickClip, type SceneAsset, type SceneUnit } from "./world-scene.ts";
export const COMBAT_CUES = {
  deathGhosts: 8, impacts: 8, pops: 8, cache: 64, lungeMs: 140, recoilMs: 140, deathHoldMs: 420,
  popMs: 650, badgeMs: 750, drainDelayMs: 150, drainMs: 360, defaultImpactMs: 90,
  lungePx: 4, recoilPx: 3, defaultHitStopMs: 80, defaultShake: 2, defaultDx: 1, stepMs: 16, zero: 0, noText: "",
  afterimagesPerUnit: 4, afterimagesTotal: 16, afterimageMs: 200, rainStepMs: 60, rainFrames: 8, defaultShakeDir: "hit" as ShakeDir, badgeScale: 2, badgeFitScale: 1, badgePad2: 16,
} as const;
const AT_REST = { dx: 0, dy: 0 } as const;
const EMPTY_POINTS: PointTable = { hand: [], tip: [], head: [], centre: [] };
export type ImpactBeat = {
  readonly actionId: string; readonly atMs: number; readonly impactMs?: number; readonly targetId: string;
  readonly at: { readonly c: number; readonly r: number }; readonly valBefore: number; readonly valAfter: number; readonly maxVal: number;
  readonly amount?: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs?: number; readonly crit?: boolean; readonly shake?: number;
  readonly shakeDir?: ShakeDir; readonly dx?: number; readonly dy?: number; readonly inkFlash?: boolean;
  readonly chain?: "post-impact"; readonly onImpact?: () => void;
};
export type FlushedImpact = { readonly actionId: string; readonly chain?: "post-impact"; readonly atMs: number };
export type CueUnitInfo = { readonly id: string; readonly side: string; readonly val: number; readonly maxVal: number; readonly at: { readonly c: number; readonly r: number }; readonly sprite: string; readonly facing: SceneUnit["facing"]; readonly alive: boolean };
export type ClipMeta = { readonly clip?: Clip; readonly points: PointTable; readonly events: readonly ClipEvent[] };
export function readClipMeta(asset: SceneAsset | undefined, action: string, facing: SceneUnit["facing"]): ClipMeta {
  if (asset === undefined) return { points: EMPTY_POINTS, events: [] };
  const clip = pickClip(asset, action, facing).clip, n = clip?.frames.length ?? COMBAT_CUES.zero;
  if (clip === undefined || n < 1) return { points: EMPTY_POINTS, events: [] };
  return { clip, points: clipPoints(clip.points, n, asset.sheet.fw, asset.sheet.fh).points, events: clipEvents(clip.events, n).events };
}
type Act = { readonly kind: "move" | "attack" | "hit" | "die"; readonly atMs: number; readonly endMs: number; readonly dx: number; readonly dy: number };
type Pop = { readonly id: string; readonly text: string; readonly at: { readonly c: number; readonly r: number }; readonly atMs: number; readonly endMs: number; readonly kind: "num" | "badge"; readonly plated: boolean };
type Drain = { readonly from: number; readonly to: number; readonly atMs: number };
type Ghost = { readonly unit: SceneUnit; readonly endMs: number };
type Afterimage = { readonly unitId: string; readonly x: number; readonly y: number; readonly step: number; readonly endMs: number };
export type StageRain = { readonly cols: number; readonly rows: number; readonly rain?: boolean };
const pushCap = <T>(list: T[], item: T, cap: number): void => {
  list.push(item);
  list.splice(0, Math.max(0, list.length - cap));
};
const setCap = <K, V>(map: Map<K, V>, key: K, val: V, cap: number): void => {
  if (!map.has(key) && map.size >= cap) {
    map.delete(map.keys().next().value as K);
  }
  map.set(key, val);
};
const pruneMap = <K, V>(map: Map<K, V>, dead: (v: V) => boolean): void => {
  for (const [k, v] of [...map]) {
    if (!dead(v)) continue;
    map.delete(k);
  }
};
export function createCombatCues() {
  const actions = new Map<string, Act>(), pending = new Map<string, ImpactBeat>(), done = new Set<string>(), flushed: FlushedImpact[] = [];
  const drains = new Map<string, Drain>(), lastVal = new Map<string, number>(), pixCache = new Map<string, Pixels>();
  let ghosts: Ghost[] = [], pops: Pop[] = [], kicks: Kick[] = [], afterimages: Afterimage[] = [], seenSeq = 0, stopEnd = 0, inkFlashEnd = 0;
  const remember = (id: string, px: Pixels): Pixels => (setCap(pixCache, id, px, COMBAT_CUES.cache), px);
  const armImpact = (beat: ImpactBeat): void => {
    if (done.has(beat.actionId) || pending.has(beat.actionId)) return;
    setCap(pending, beat.actionId, beat, COMBAT_CUES.impacts);
  };
  const flushImpact = (actionId: string, nowMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): boolean => {
    const beat = pending.get(actionId);
    if (beat === undefined) return false;
    pending.delete(actionId);
    done.add(actionId);
    beat.onImpact?.();
    if (beat.valBefore > beat.valAfter) {
      drains.set(beat.targetId, { from: beat.valBefore, to: beat.valAfter, atMs: nowMs });
    }
    const hold = stopMs(beat.hitStopMs ?? COMBAT_CUES.defaultHitStopMs, stepMs, reduce, false, beat.crit === true), px = playerPx(shakePx(beat.shake ?? COMBAT_CUES.defaultShake).px, shakeMode, reduce);
    stopEnd = hold > 0 ? Math.max(stopEnd, nowMs + hold) : stopEnd;
    if (!reduce && beat.inkFlash === true) {
      inkFlashEnd = Math.max(inkFlashEnd, nowMs + FEEL.inkFlashMs);
    }
    if (px > 0) {
      const dir = beat.shakeDir ?? COMBAT_CUES.defaultShakeDir, dyDefault = dir === "diag" ? COMBAT_CUES.defaultDx : COMBAT_CUES.zero;
      pushCap(kicks, { at: nowMs, px, ms: shakeLen(undefined, px).ms, dx: beat.dx ?? COMBAT_CUES.defaultDx, dy: beat.dy ?? dyDefault, seed: actionId.length * 31 + beat.at.c * 7 + beat.at.r, dir }, COMBAT_CUES.impacts);
    }
    for (const p of [...((beat.amount ?? COMBAT_CUES.zero) > 0 ? [{ id: actionId, text: `-${beat.amount}`, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.popMs, kind: "num" as const, plated: false }] : []), ...(beat.badge !== undefined && beat.badge !== COMBAT_CUES.noText ? [{ id: `${actionId}:b`, text: beat.badge, at: beat.at, atMs: nowMs, endMs: nowMs + COMBAT_CUES.badgeMs, kind: "badge" as const, plated: beat.plated === true }] : [])]) pushCap(pops, p, COMBAT_CUES.pops);
    pushCap(flushed, { actionId, ...(beat.chain === undefined ? {} : { chain: beat.chain }), atMs: nowMs }, COMBAT_CUES.impacts);
    return true;
  };
  const flushByEvent = (events: readonly LiveEvent[], nowMs: number, reduce = false, shakeMode: ShakeSetting = "full"): number => events.reduce((n, ev) => n + ((ev.type === "fx:hit" || (ev.type === "clip:event" && ev.name === "contact")) && flushImpact(ev.fx, nowMs, reduce, shakeMode) ? 1 : 0), 0);
  const tick = (nowMs: number, reduce = false, shakeMode: ShakeSetting = "full", stepMs: number = COMBAT_CUES.stepMs): void => {
    for (const [id, beat] of [...pending]) {
      if (nowMs < beat.atMs + (beat.impactMs ?? COMBAT_CUES.defaultImpactMs)) continue;
      flushImpact(id, nowMs, reduce, shakeMode, stepMs);
    }
    pruneMap(actions, (a) => nowMs > a.endMs);
    pruneMap(drains, (d) => nowMs > d.atMs + COMBAT_CUES.drainDelayMs + COMBAT_CUES.drainMs);
    ghosts = ghosts.filter((g) => g.endMs > nowMs);
    pops = pops.filter((p) => p.endMs > nowMs);
    kicks = kicks.filter((k) => nowMs < k.at + k.ms);
    afterimages = afterimages.filter((a) => a.endMs > nowMs);
  };
  const spawnAfterimages = (unitId: string, from: { readonly c: number; readonly r: number }, to: { readonly c: number; readonly r: number }, tileW: number, tileH: number, nowMs: number, reduce = false, count: number = COMBAT_CUES.afterimagesPerUnit): void => {
    if (reduce) return;
    const n = Math.min(COMBAT_CUES.afterimagesPerUnit, Math.max(1, Math.trunc(count)));
    afterimages = afterimages.filter((a) => a.unitId !== unitId);
    for (let i = 0; i < n; i += 1) {
      const t = n === 1 ? 0 : i / n;
      pushCap(afterimages, { unitId, x: Math.round((from.c + (to.c - from.c) * t) * tileW), y: Math.round((from.r + (to.r - from.r) * t) * tileH), step: i, endMs: nowMs + COMBAT_CUES.afterimageMs }, COMBAT_CUES.afterimagesTotal);
    }
  };
  const ingestLog = (entries: readonly LogEntry[], units: readonly CueUnitInfo[], stepMs: number, nowMs: number, reduce = false, shakeMode: ShakeSetting = "full"): void => {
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
  const applyUnits = (units: readonly SceneUnit[], nowMs: number, tileW: number, tileH: number, reduce = false): SceneUnit[] => {
    const out = units.map((u): SceneUnit => {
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
  const overlays = (units: readonly SceneUnit[], info: ReadonlyMap<string, CueUnitInfo>, meSide: string, tileW: number, tileH: number, nowMs: number, stage?: StageRain): Overlay[] => {
    const out: Overlay[] = [], cw = Math.max(8, Math.round(tileW * 0.65)), ch = Math.max(4, Math.round(tileH * 0.25)), cid = `cc:el:${cw}x${ch}`, cpx = pixCache.get(cid) ?? remember(cid, bakeContactEllipse(cw, ch));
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
      if (nowMs < inkFlashEnd) {
        const iid = `cc:ink:${sw}x${sh}`, ipx = pixCache.get(iid) ?? remember(iid, bakeInkFlash(sw, sh));
        out.push({ band: "flash", sheet: { id: iid, columns: 1, fw: ipx.w, fh: ipx.h }, x: 0, y: 0 });
      } else if (stage.rain === true) {
        const rf = Math.floor(nowMs / COMBAT_CUES.rainStepMs) % COMBAT_CUES.rainFrames, rid = `cc:rain:${sw}x${sh}:${rf}`, rpx = pixCache.get(rid) ?? remember(rid, bakeRainFrame(sw, sh, rf));
        out.push({ band: "flash", sheet: { id: rid, columns: 1, fw: rpx.w, fh: rpx.h }, x: 0, y: 0 });
      }
    }
    for (const p of pops) {
      const age = Math.max(0, nowMs - p.atMs), rise = Math.round((age / Math.max(1, p.endMs - p.atMs)) * 10), impact = p.kind === "num" && rise < 6;
      const stageW = stage === undefined ? Infinity : stage.cols * tileW, plated = p.kind === "badge" && p.plated, big = plated && measurePxText(p.text, COMBAT_CUES.badgeScale).w + COMBAT_CUES.badgePad2 > stageW, scale = big ? COMBAT_CUES.badgeFitScale : COMBAT_CUES.badgeScale;
      const pid = p.kind === "num" ? `cc:pop:${p.text}:${impact ? 1 : 0}` : scale === COMBAT_CUES.badgeScale ? `cc:bdg:${p.text}:${p.plated ? 1 : 0}` : `cc:bdg:${p.text}:${p.plated ? 1 : 0}:s${scale}`, ppx = pixCache.get(pid) ?? remember(pid, p.kind === "num" ? bakeDamagePop(p.text, impact) : bakeCalloutBadge(p.text, p.plated, scale));
      out.push({ band: "ui", sheet: { id: pid, columns: 1, fw: ppx.w, fh: ppx.h }, x: stage === undefined ? p.at.c * tileW + Math.round((tileW - ppx.w) / 2) : Math.min(Math.max(0, p.at.c * tileW + Math.round((tileW - ppx.w) / 2)), Math.max(0, stageW - ppx.w)), y: stage === undefined ? p.at.r * tileH - ppx.h - rise : Math.max(0, p.at.r * tileH - ppx.h - rise) });
    }
    return out;
  };
  const shake = (nowMs: number, reduce = false, setting: ShakeSetting = "full"): { readonly x: number; readonly y: number } => (reduce || setting === "off" || kicks.length === 0 ? { x: 0, y: 0 } : (({ x, y }) => ({ x, y }))(shakeAt(kicks, nowMs)));
  const active = (nowMs: number): boolean => pending.size > 0 || actions.size > 0 || drains.size > 0 || pops.length > 0 || ghosts.length > 0 || kicks.length > 0 || afterimages.length > 0 || nowMs < stopEnd || nowMs < inkFlashEnd;
  return {
    armImpact, flushImpact, flushByEvent, ingestLog, tick, applyUnits, overlays, shake, active, spawnAfterimages,
    inkFlashActive: (nowMs: number): boolean => nowMs < inkFlashEnd,
    afterimageCount: (unitId?: string): number => (unitId === undefined ? afterimages.length : afterimages.filter((a) => a.unitId === unitId).length),
    pixels: (id: string): Pixels | undefined => pixCache.get(id),
    hitStopMs: (nowMs: number): number => Math.max(0, stopEnd - nowMs),
    get flushed(): readonly FlushedImpact[] { return flushed; },
    get pendingCount(): number { return pending.size; },
    get ghostCount(): number { return ghosts.length; },
  };
}
