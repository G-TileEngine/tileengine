import type { Notice } from "../../core/notice.ts";
import { SHADOW_ID, badClipHitStop, badClipOffsets, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, DEFAULT_MOVE_CLIP, FEEL, FX_PLAYER, frameAt, frameStart, frameStepAt, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, castChunks, type Caster, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";

export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string; readonly moveClip?: string; readonly actionStartMs?: number };
export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number }; readonly nudge?: { readonly x: number; readonly y: number }; readonly frame?: number };
export type SceneWorld = {
  readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number;
  readonly assets: Readonly<Record<string, SceneAsset>>; readonly layers: readonly SceneLayer[];
  readonly units: readonly SceneUnit[]; readonly objects: readonly SceneObject[]; readonly overlays: readonly Overlay[]; /** Effects are values: to change one, the host replaces the effects array and the object; pushing into the same array or editing an object in place is not seen (step 34a; seam 37). */ readonly effects?: readonly LiveFx[]; readonly rev?: number; readonly seeThroughCanopy?: boolean;
  readonly style?: ShoreStyle; readonly waterTiles?: Readonly<Record<string, readonly number[]>>;
};
export type SceneClock = { readonly tMs: number; readonly stepMs: number; readonly lite?: boolean; readonly reduce?: boolean; readonly shake?: ShakeSetting; readonly reduceFlashes?: boolean };
export const NOTICES_MAX = 1024;
export type SceneLink = { scene(world: SceneWorld, at?: SceneClock): RenderScene; readonly notices: readonly Notice[]; readonly fired: readonly LiveEvent[]; readonly views: Readonly<Record<string, number>>; pixels(id: string): Pixels | undefined; readonly shake: { readonly x: number; readonly y: number }; readonly lit: FxLit; readonly lagged: () => number };

const AT_REST = { dx: 0, dy: 0 };
const NO_OBJECTS: readonly SceneObject[] = [], NO_OVERLAYS: readonly Overlay[] = [], NO_LIT: FxLit = { lights: [] }; // one shared empty set, so a clockless frame keeps the plan cache (Ruling 6)

export function pickClip(asset: SceneAsset, action: string, facing: SceneUnit["facing"], moveClip?: string): { readonly clip?: Clip; readonly frame?: number; readonly flipX: boolean } {
  const dir = facing === "N" ? "up" : facing === "E" ? "right" : facing === "W" ? "left" : "down", mirror = dir === "left" ? "right" : dir === "right" ? "left" : "", find = (name: string): Clip | undefined => asset.clips?.find((c) => c.name === name);
  if (action === "move" && moveClip !== undefined && moveClip !== DEFAULT_MOVE_CLIP) {
    const custom = find(moveClip);
    if (custom !== undefined) return { clip: custom, flipX: dir === "left" && asset.noMirror !== true };
    const idle = find("idle");
    if (idle !== undefined) return { clip: idle, flipX: false };
    return { frame: asset.clips?.[0]?.frames[0] ?? ZERO, flipX: false };
  }
  if (action === "move") {
    const walk = find(`walk_${dir}`);
    if (walk !== undefined) return { clip: walk, flipX: false };
    if (mirror !== "" && asset.noMirror !== true) {
      const walkFlip = find(`walk_${mirror}`);
      if (walkFlip !== undefined) return { clip: walkFlip, flipX: true };
    }
  }
  for (const name of action === "die" ? ["die", "hit", "idle"] : action === "idle" ? ["idle"] : [action, "idle"]) {
    const exact = find(`${name}-${dir}`) ?? find(`${name}_${dir}`) ?? (name === "move" ? find(dir) : undefined);
    if (exact !== undefined) return { clip: exact, flipX: false };
    if (mirror !== "" && asset.noMirror !== true) { const flip = find(`${name}-${mirror}`) ?? find(`${name}_${mirror}`); if (flip !== undefined) return { clip: flip, flipX: true }; }
    for (const alt of [`${name}-down`, name, `${name}-left`, `${name}-right`, `${name}-up`]) { const hit = find(alt); if (hit !== undefined) return { clip: hit, flipX: false }; }
  }
  return { frame: asset.clips?.[0]?.frames[0] ?? ZERO, flipX: false };
}
const shown = (world: SceneWorld): SceneUnit[] => world.units.filter((u) => (u.alive || u.action === "die") && world.assets[u.sprite] !== undefined);
const who = (id: string, sheet: string, tile?: number): string => { const base = tile === undefined ? id : `${id}#${tile}`; return sheet === id ? base : `${base} (sheet ${sheet})`; };
const unitKey = (world: SceneWorld): string => JSON.stringify([world.cols, world.rows, world.tileW, world.tileH, world.mapSeed, shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)).map((u) => JSON.stringify([u.id, u.sprite, u.at.c, u.at.r, u.offset?.dx ?? null, u.offset?.dy ?? null, u.facing, u.action ?? null, u.moveClip ?? null, u.actionStartMs ?? null]))]);

function layersOf(world: SceneWorld, wm: WorldMotion, reduce: boolean): { ground: TileLayer[]; above: TileLayer[] } {
  const ground: TileLayer[] = [], above: TileLayer[] = [];
  for (const layer of world.layers) {
    if (!layer.visible || layer.tileset === null) continue;
    const asset = world.assets[layer.tileset]; if (asset === undefined) continue;
    const anims: Record<number, Clip> = {}, motion: Record<number, TileMotion> = {}, props = asset.tileProps ?? {};
    for (const [id, prop] of Object.entries(props)) { const clip = prop.anim === undefined ? undefined : asset.clips?.find((c) => c.name === prop.anim); if (clip !== undefined) anims[Number(id)] = clip; }
    if (!reduce) { const ids = new Set<number>(layer.tiles.filter((t): t is number => typeof t === "number")); for (const id of Object.keys(props)) ids.add(Number(id)); for (const tile of ids) { const prop = props[String(tile)], chosen = pickMotion(asset.motion, prop?.motion, undefined), own = prop !== undefined && (prop.motion !== undefined || prop.anim !== undefined); const planned = chosen === null || layer.tileset === null ? null : wm.plan(chosen, asset.styled === true ? world.style?.ramps : undefined, anims[tile] !== undefined, asset.sheet.fw, asset.sheet.fh, who(layer.tileset, asset.sheet.id, own ? tile : undefined)); if (planned !== null) motion[tile] = planned; } }
    const row: TileLayer = { sheet: asset.sheet, tiles: layer.tiles, ...(Object.keys(anims).length > 0 ? { anims } : {}), ...(Object.keys(motion).length > 0 ? { motion } : {}) };
    (layer.aboveUnits ? above : ground).push(row);
  }
  return { ground, above };
}

/** A placed object's foot moves from its `at` cell's centre to the bottom-centre of its footprint's bottom row (art px; `at` is the bottom-left cell, the footprint grows right and up), then by its checked nudge (r44: x right, y down). */
const objectShift = (o: SceneObject, world: SceneWorld): { readonly ox: number; readonly oy: number } => {
  const nudge = o.nudge ?? NO_NUDGE;
  return { ox: (((o.footprint ?? ONE_TILE).w - 1) * world.tileW) / 2 + nudge.x, oy: nudge.y };
};
/** Law 12 (r44): an absent nudge is {x: 0, y: 0}. */
const NO_NUDGE = { x: 0, y: 0 } as const;
const ONE_TILE = { w: 1, h: 1 } as const;
/** Placed objects move to the bottom-centre of their footprint as a draw offset (ox), so the row sort stays by `at` (standings pushes one object entry per object whose asset is known, in list order). */
function placeObjects(list: Standing[], world: SceneWorld): Standing[] {
  const objs = world.objects.filter((o) => world.assets[o.assetId] !== undefined);
  let n = 0;
  return list.map((st) => {
    if (st.kind !== "object") {
      return st;
    }
    const o = objs[n];
    n += 1;
    if (o === undefined) {
      return st;
    }
    const { ox, oy } = objectShift(o, world);
    return ox === 0 && oy === 0 ? st : { ...st, ...(ox === 0 ? {} : { ox }), ...(oy === 0 ? {} : { oy }) };
  });
}
const DEFAULT_STEP_MS = 16, ZERO = 0, EMPTY = "", DEFAULT_ACT = "idle";
function standings(world: SceneWorld, wm: WorldMotion, reduce: boolean, tMs?: number, stepMs = DEFAULT_STEP_MS): Standing[] {
  const out: Standing[] = [];
  for (const o of world.objects) { const asset = world.assets[o.assetId]; if (asset === undefined) continue; const chosen = reduce ? null : pickMotion(asset.motion, undefined, o.motion); const planned = chosen === null ? null : wm.plan(chosen, asset.styled === true ? world.style?.ramps : undefined, false /* EA 33i A/B ruling 2: objects never play a clip yet, so clips never block sway */, asset.sheet.fw, asset.sheet.fh, who(o.assetId, asset.sheet.id)); out.push({ kind: "object", sheet: asset.sheet, c: o.at.c, r: o.at.r, ...(o.z === undefined ? {} : { z: o.z }), ...(o.frame === undefined ? {} : { frame: o.frame }), ...(planned === null ? {} : { motion: planned }) }); }
  for (const u of shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))) {
    const asset = world.assets[u.sprite];
    if (asset === undefined) continue;
    if (reduce && asset.sheet.frames !== undefined && asset.clips !== undefined && asset.clips.length > 0) {
      const idleFrame = asset.clips.find((c) => c.name === "idle")?.frames[0] ?? asset.clips[0]?.frames[0] ?? ZERO;
      out.push({ kind: "unit", sheet: asset.sheet, c: u.at.c, r: u.at.r, key: u.id, ...(u.offset === null ? {} : { dx: u.offset.dx * world.tileW, dy: u.offset.dy * world.tileH }), frame: idleFrame });
      continue;
    }
    let act = u.action ?? DEFAULT_ACT;
    let pick = pickClip(asset, act, u.facing, u.moveClip);
    if (act !== "idle" && act !== "move" && act !== "die" && u.actionStartMs !== undefined && tMs !== undefined && pick.clip !== undefined && pick.clip.loop === false && frameStepAt(pick.clip, Math.max(0, tMs - u.actionStartMs), stepMs).ended) {
      act = u.offset !== null ? "move" : "idle";
      pick = pickClip(asset, act, u.facing, u.moveClip);
    }
    const useStart = act !== "idle" && act !== "move" && u.actionStartMs !== undefined;
    out.push({ kind: "unit", sheet: asset.sheet, c: u.at.c, r: u.at.r, key: u.id, ...(u.offset === null ? {} : { dx: u.offset.dx * world.tileW, dy: u.offset.dy * world.tileH }), ...(pick.clip === undefined ? {} : { clip: pick.clip }), ...(useStart ? { clipStartMs: u.actionStartMs } : {}), ...(pick.frame === undefined ? {} : { frame: pick.frame }), ...(pick.flipX ? { flipX: true } : {}) });
  }
  return out;
}
type Lag = { clip: Clip; lag: number; from: number; ms: number };
const hitOf = (e: LiveFx, clip: Clip | undefined, step: number): number => { const n = clip?.frames.length ?? 0, ev = n >= 1 && clip !== undefined ? clipEvents(clip.events, n).events : [], start = startMs(e.start_on, e.castMs, n >= 1 ? clip : undefined, ev, step), contact = ev.find((row) => row.name === "contact"), off = e.hitOffsetMs, peak = e.lungePeakMs, contactMs = contact !== undefined && clip !== undefined ? e.castMs + frameStart(clip, contact.frame, step) : undefined; return hitAt(e.castMs, step, { ...(off !== undefined && Number.isFinite(off) ? { effectHitMs: start + off } : {}), ...(contactMs === undefined ? {} : { contactMs }), ...(peak === undefined ? {} : { lungePeakMs: peak }) }); };
const bare = (st: Standing, frame: number, extra: Partial<Standing>): Standing => { const { clip, ...rest } = st; return clip === st.clip ? { ...rest, frame, ...extra } : { ...rest, frame, ...extra }; };
function applyFeel(lags: Map<string, Lag>, base: readonly Standing[], world: SceneWorld, clock: SceneClock): Standing[] {
  const effects = world.effects ?? [], pose = poseMs(clock.tMs, clock.lite === true), step = clock.stepMs, reduce = clock.reduce === true, grid = clock.lite === true ? 60 : 30, by = new Map<string, Standing>(), bag = new Map<string, Hold[]>(), squashy = new Map<string, number>(), victim = new Set<string>(), looks = new Map<string, string>();
  for (const st of base) if (st.kind === "unit" && st.key !== undefined) by.set(st.key, st);
  for (const id of [...lags.keys()]) if (!by.has(id)) lags.delete(id);
  for (const e of effects) { if (!Number.isFinite(e.castMs)) continue; const hit = hitOf(e, by.get(e.caster)?.clip, step), stop = stopMs(e.hit_stop_ms, step, reduce, clock.reduceFlashes === true); if (stop > 0) for (const id of [e.caster, ...(e.target === undefined ? [] : [e.target])]) { if (!by.has(id)) continue; const list = bag.get(id) ?? []; list.push({ from: hit, to: hit + stop }); bag.set(id, list); if (id === e.target && pose >= hit && pose < hit + stop) victim.add(id); } if (e.squash === true && !reduce && e.target !== undefined && (by.get(e.target)?.sheet.fh ?? 0) > 2 && pose >= hit && pose < hit + FEEL.squashMs) squashy.set(e.target, Math.ceil(hit / grid) * grid); const who = e.hit_white_target === "caster" ? e.caster : e.hit_white_target === "stamp" ? undefined : e.target; if (who !== undefined) { const arg = hitWhiteArg(e, hit, pose, world.style?.ramps); if (arg !== null) looks.set(who, `hw:${arg}`); } }
  return base.map((st) => {
    const next = ((): Standing => {
    if (st.kind !== "unit" || st.key === undefined) return st;
    const id = st.key, clip = st.clip; let rec = lags.get(id);
    if (clip === undefined) { lags.delete(id); const held = mergeHolds(bag.get(id) ?? []).find((h) => pose >= h.from && pose < h.to), ox = held !== undefined && victim.has(id) ? shiver(pose, held.from, grid) : 0; return ox === 0 && !squashy.has(id) ? st : { ...st, ...(ox === 0 ? {} : { ox }), ...(squashy.has(id) ? { squash: true } : {}) }; } // a clipless victim still shivers and squashes
    if (rec !== undefined && rec.clip !== clip) { lags.delete(id); rec = undefined; }
    const active = mergeHolds(bag.get(id) ?? []).find((h) => pose >= h.from && pose < h.to), off = instanceOffset(clip, step, world.mapSeed, `${st.sheet.id}#${id}`, 0, 0);
    if (active !== undefined) { const lag = rec === undefined ? 0 : rec.from === active.from ? rec.lag : rec.lag + rec.ms; lags.set(id, { clip, lag, from: active.from, ms: active.to - active.from }); const ox = victim.has(id) ? shiver(pose, active.from, grid) : 0; return bare(st, frameAt(clip, active.from - lag, step, off).frame, { ...(ox === 0 ? {} : { ox }), ...(squashy.has(id) ? { squash: true } : {}) }); }
    if (rec !== undefined && rec.ms > 0 && pose >= rec.from + rec.ms) { rec = { clip, lag: rec.lag + rec.ms, from: rec.from + rec.ms, ms: 0 }; lags.set(id, rec); }
    if (squashy.has(id)) return bare(st, frameAt(clip, Math.max(squashy.get(id) ?? pose, rec?.from ?? -Infinity) - (rec?.lag ?? 0), step, off).frame, { squash: true, ...(rec !== undefined && rec.lag > 0 ? { lagMs: rec.lag } : {}) });
    return rec !== undefined && rec.lag > 0 ? { ...st, lagMs: rec.lag } : st;
    })(); const hw = st.key === undefined ? undefined : looks.get(st.key); return hw === undefined ? next : { ...next, look: hw };
  });
}

export function createSceneLink(source?: FrameSource): SceneLink {
  const notices: Notice[] = [], seen = new WeakSet<SceneAsset>(), bad = new WeakSet<Clip>(), prior = new Set<string>();
  const push = (row: Notice): void => { const k = `${row.code}\0${row.message}`; if (prior.has(k) || notices.length >= NOTICES_MAX) return; notices.push(row); };
  const stamps = new Map<string, Stamp>();
  const casts = new Map<string, Pixels>();
  let castKey: readonly SceneObject[] | null = null, castAssets: SceneWorld["assets"] | null = null, castRev = 0, castList: Overlay[] = [];
  const slots = new Map<string, { readonly id: string; readonly stamp: Stamp; readonly key: string }>();
  let stampN = 0;
  /** One contact shadow under each shown unit whose asset stores a sprite `shadow` (F3c-a): a cached stamp, multiplied in fxGround at the rounded foot. */
  const contacts = (world: SceneWorld): Overlay[] => {
    const out: Overlay[] = [];
    for (const u of shown(world)) {
      const shapes = world.assets[u.sprite]?.shadow;
      if (shapes === undefined) {
        continue;
      }
      let slot = slots.get(u.sprite);
      const key = JSON.stringify(shapes);
      if (slot === undefined || slot.key !== key) {
        const stamp = stampOf(shapes);
        if (stamp === null) {
          continue;
        }
        if (slot !== undefined) {
          stamps.delete(slot.id);
        }
        stampN += 1;
        slot = { id: `${SHADOW_ID}${u.sprite}#${stampN}`, stamp, key };
        slots.set(u.sprite, slot);
        stamps.set(slot.id, stamp);
      }
      const shift = u.offset ?? AT_REST;
      out.push(contactOverlay(slot.id, slot.stamp, footAt(u.at.c, u.at.r, world.tileW, world.tileH, shift.dx * world.tileW, shift.dy * world.tileH)));
    }
    return out;
  };
  /** The per-chunk cast layer (F4b): one multiply overlay per chunk a placed object's stored shadow reaches, rebuilt when the objects list or the assets change. */
  const castLayer = (world: SceneWorld): Overlay[] => {
    if (castKey === world.objects && castAssets === world.assets) {
      return castList;
    }
    castKey = world.objects;
    castAssets = world.assets;
    castRev += 1;
    casts.clear();
    const casters: Caster[] = [];
    for (const o of world.objects) {
      const shapes = world.assets[o.assetId]?.shadow;
      if (shapes === undefined) {
        continue;
      }
      const foot = footAt(o.at.c, o.at.r, world.tileW, world.tileH);
      const { ox, oy } = objectShift(o, world);
      casters.push({ x: foot.x + ox, y: foot.y + oy, shapes });
    }
    const chunks = castChunks(casters, world.cols, world.rows, world.tileW, world.tileH, castRev);
    for (const ch of chunks) {
      casts.set(ch.id, ch.pixels);
    }
    castList = chunks.map((ch) => ch.overlay);
    return castList;
  };
  const live = createFxLive(), see = createSeeThrough(), frames = source ?? ((): undefined => undefined), wm = createWorldMotion(frames), lags = new Map<string, Lag>();
  let fired: LiveEvent[] = [], views: Record<string, number> = {}, last = Number.NEGATIVE_INFINITY, copied = 0, shakeNow = { x: 0, y: 0 }, litNow = NO_LIT, rampNow: ShoreStyle["ramps"], due = Infinity;
  let prev: { assets: SceneWorld["assets"]; layers: SceneWorld["layers"]; objects: readonly SceneObject[]; overlays: readonly Overlay[]; key: string; scene: RenderScene; reduce: boolean; style: SceneWorld["style"]; water: SceneWorld["waterTiles"] } | undefined;
  let fxRev = 0, fxList: readonly LiveFx[] | undefined, seenRev: number | undefined, unitMemo: { rev: number; units: readonly SceneUnit[]; assets: SceneWorld["assets"]; cols: number; rows: number; tileW: number; tileH: number; seed: number; key: string } | undefined, shore: { tiles: readonly (number | null)[] | undefined; ids: readonly number[] | undefined; style: SceneWorld["style"]; cols: number; rows: number; tileW: number; tileH: number; seed: number; reduce: boolean; foam: Overlay[] } | undefined;
  const take = (): void => { while (copied < wm.notes.length) { const n = wm.notes[copied]; copied += 1; if (n !== undefined) push(n); } for (const n of notices) prior.add(`${n.code}\0${n.message}`); };
  const note = (id: string, asset: SceneAsset, tileset: boolean): void => {
    if (seen.has(asset)) return;
    seen.add(asset);
    let fpsBad = false, lenBad = false, both = false, evBad = false, ptBad = false, capBad = false;
    for (const clip of asset.clips ?? []) {
      const invalid = badMs(clip.ms);
      if (invalid && !bad.has(clip)) { bad.add(clip); push({ code: "clipMsInvalid", message: clip.name }); }
      if (!invalid && Array.isArray(clip.ms) && clip.ms.length > 0) { if (clip.ms.length !== clip.frames.length) lenBad = true; if (clip.fps !== undefined) both = true; }
      if (clip.fps !== undefined && !(typeof clip.fps === "number" && Number.isFinite(clip.fps) && clip.fps > 0)) fpsBad = true;
      if (clip.frames.length >= 1 && clip.events != null) for (const row of clipEvents(clip.events, clip.frames.length).notes) { if (row.code === "clipEventInvalid") evBad = true; else if (row.code === "clipEventsOverCap") capBad = true; }
      if (clip.frames.length >= 1 && clip.points != null && clipPoints(clip.points, clip.frames.length, asset.sheet.fw, asset.sheet.fh).notes.length > 0) ptBad = true;
      if (!tileset) {
        if (badClipHitStop(clip)) {
          push({ code: "clipHitStopInvalid", message: `clip "${clip.name}" bad hitStop` });
        }
        if (badClipOffsets(clip)) {
          push({ code: "clipOffsetsInvalid", message: `clip "${clip.name}" bad offsets` });
        }
      }
    }
    if (fpsBad) push({ code: "clipFpsInvalid", message: who(id, asset.sheet.id) });
    if (lenBad) push({ code: "clipMsLength", message: who(id, asset.sheet.id) });
    if (both) push({ code: "clipFpsIgnored", message: who(id, asset.sheet.id) });
    if (evBad) push({ code: "clipEventInvalid", message: who(id, asset.sheet.id) }); if (ptBad) push({ code: "clipPointsInvalid", message: who(id, asset.sheet.id) }); if (capBad) push({ code: "clipEventsOverCap", message: who(id, asset.sheet.id) });
  };
  const link: SceneLink = {
    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id) ?? stamps.get(id)?.pixels ?? casts.get(id), get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
    scene(world, clock) {
      rampNow = world.style?.ramps;
      const reduce = clock?.reduce === true, finite = clock !== undefined && Number.isFinite(clock.tMs), raw = placeObjects(standings(world, wm, reduce, finite && clock !== undefined ? clock.tMs : undefined, clock?.stepMs ?? DEFAULT_STEP_MS), world), base = finite && clock !== undefined ? applyFeel(lags, raw, world, clock) : raw;
      let fxStanding: Standing[] = [], fxOverlays: Overlay[] = [], fxDots: SceneDot[] = [];
      if (finite && clock !== undefined) {
        const grid = { tileW: world.tileW, tileH: world.tileH, stepMs: clock.stepMs, mapSeed: world.mapSeed, ...(clock.lite === undefined ? {} : { lite: clock.lite }), ...(reduce ? { reduce: true } : {}), ...(clock.reduceFlashes === true ? { flashes: true } : {}), ...(clock.shake === undefined ? {} : { shake: clock.shake }), ...(world.style?.ramps === undefined ? {} : { ramps: world.style.ramps }) };
        const stand = new Map<string, Standing>(), byId = new Map<string, SceneUnit>();
        for (const s of raw) if (s.kind === "unit" && s.key !== undefined && !stand.has(s.key)) stand.set(s.key, s);
        for (const u of world.units) if (!byId.has(u.id)) byId.set(u.id, u);
        const out = live.frame(world.effects ?? [], (id, tMs) => { const st = stand.get(id); if (st === undefined) return null; const src = byId.get(id); const rec = lags.get(id), pose = poseMs(clock.tMs, clock.lite === true); const when = rec !== undefined && rec.ms > 0 && pose >= rec.from && pose < rec.from + rec.ms ? rec.from - rec.lag : (tMs ?? clock.tMs) - (rec?.lag ?? 0); return live.unit(st, src?.facing ?? null, src === undefined ? undefined : world.assets[src.sprite]?.box, when, grid); }, last, clock.tMs, grid);
        fired = out.fired; views = out.views; fxStanding = out.standing; fxOverlays = out.overlays; fxDots = out.dots; shakeNow = out.shake; litNow = out.lit; due = out.dueMs;
        const g = clock.lite === true ? FX_PLAYER.liteGridMs : FX_PLAYER.gridMs, pose = poseMs(clock.tMs, clock.lite === true);
        for (const e of world.effects ?? []) { const span = hitWhiteMs(e.hit_white_ms).ms; if (!(span > 0) || !Number.isFinite(e.castMs)) continue; const hit = hitOf(e, stand.get(e.caster)?.clip, clock.stepMs), edge = pose < hit ? hit : pose < hit + span ? hit + span : Infinity; if (Number.isFinite(edge)) { const at = Math.ceil(edge / g) * g; if (at < due) due = at; } }
        for (const row of out.notes) push(row); last = clock.tMs;
      } else { fired = []; views = {}; shakeNow = { x: 0, y: 0 }; litNow = NO_LIT; due = Infinity; }
      const effects = world.effects, revN = typeof world.rev === "number" && Number.isFinite(world.rev) ? world.rev : undefined; if (revN !== undefined && revN !== seenRev) fxRev += 1; seenRev = revN; if (!(effects === fxList || (fxList !== undefined && effects !== undefined && effects.length === fxList.length && effects.every((e, i) => e === fxList?.[i])))) fxRev += 1; fxList = effects;
      const fxKey = finite && clock !== undefined && (effects?.length ?? ZERO) > 0 ? `${poseMs(clock.tMs, clock.lite === true)}:${clock.stepMs}:${clock.lite === true}:${clock.reduceFlashes === true}:${fxRev}` : "";
      const ukHit = unitMemo !== undefined && revN !== undefined && unitMemo.rev === revN && unitMemo.units === world.units && unitMemo.assets === world.assets && unitMemo.cols === world.cols && unitMemo.rows === world.rows && unitMemo.tileW === world.tileW && unitMemo.tileH === world.tileH && unitMemo.seed === world.mapSeed, uk = ukHit && unitMemo !== undefined ? unitMemo.key : unitKey(world); if (revN === undefined) unitMemo = undefined; else unitMemo = { rev: revN, units: world.units, assets: world.assets, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, key: uk }; const clipKey = raw.map((s) => (s.kind === "unit" ? s.clip?.name ?? EMPTY : "")).join(","), key = uk + fxKey + (reduce ? ":r" : "") + ":" + clipKey, objects = world.objects.length === 0 ? NO_OBJECTS : world.objects, overlays = world.overlays.length === 0 ? NO_OVERLAYS : world.overlays, wake = Number.isFinite(due) ? due : undefined, cached = prev, stale = cached !== undefined && cached.scene.dueMs !== undefined && finite && cached.scene.dueMs <= (clock?.tMs ?? Infinity);
      if (cached !== undefined && !stale && cached.scene.dueMs === wake && cached.assets === world.assets && cached.layers === world.layers && cached.objects === objects && cached.overlays === overlays && cached.key === key && cached.style === world.style && cached.water === world.waterTiles && cached.reduce === reduce) { take(); return see(cached.scene, world.seeThroughCanopy); }
      const reuse = cached !== undefined && cached.assets === world.assets && cached.layers === world.layers && cached.style === world.style && cached.reduce === reduce; if (!reuse) for (const [id, asset] of Object.entries(world.assets)) note(id, asset, asset.tileProps !== undefined || world.layers.some((l) => l.tileset === id));
      const built = reuse && cached !== undefined ? { ground: cached.scene.ground, above: cached.scene.above } : layersOf(world, wm, reduce);
      let tiles: readonly (number | null)[] | undefined, name: string | null = null; for (const layer of world.layers) if (layer.visible && !layer.aboveUnits && layer.tileset !== null) { tiles = layer.tiles; name = layer.tileset; }
      const ids = name === null || world.waterTiles === undefined ? undefined : world.waterTiles[name], kept = shore !== undefined && shore.tiles === tiles && shore.ids === ids && shore.style === world.style && shore.cols === world.cols && shore.rows === world.rows && shore.tileW === world.tileW && shore.tileH === world.tileH && shore.seed === world.mapSeed && shore.reduce === reduce ? shore.foam : undefined;
      const foam = kept ?? ((): Overlay[] => { const water = tiles !== undefined && ids !== undefined ? new Uint8Array(world.cols * world.rows) : null; if (water !== null && tiles !== undefined && ids !== undefined) { const wet = new Set(ids); for (let i = 0; i < water.length; i += 1) water[i] = wet.has(tiles[i] ?? -1) ? 1 : 0; } const next = world.style === undefined ? [] : wm.shore(water === null ? null : { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, water }, world.style, reduce); shore = { tiles, ids, style: world.style, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, reduce, foam: next }; return next; })();
      const contact = contacts(world);
      const cast = castLayer(world);
      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 && contact.length === 0 && cast.length === 0 ? world.overlays : [...cast, ...contact, ...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
      prev = { assets: world.assets, layers: world.layers, objects, overlays, key, scene, reduce, style: world.style, water: world.waterTiles }; take(); return see(scene, world.seeThroughCanopy);
    },
  };
  return link;
}
