import { px } from "./camera.js";
                                       

export const footAt = (c        , r        , tileW        , tileH        , dx = 0, dy = 0)                           => ({ x: c * tileW + px(tileW / 2) + dx, y: (r + 1) * tileH + dy });

export const badMs = (ms         )          => Array.isArray(ms) ? ms.some((v) => !(Number.isInteger(v) && (v          ) >= 1)) : ms != null;

export function clipMs(clip      , stepMs        )           {
  const fps = typeof clip.fps === "number" && Number.isFinite(clip.fps) && clip.fps > 0 ? clip.fps : 8, ms = Array.isArray(clip.ms) && clip.ms.length > 0 && !badMs(clip.ms) ? clip.ms : null;
  return clip.frames.map((_, i) => Math.max(1, px((ms === null ? 1000 / fps : ms[Math.min(i, ms.length - 1)] ?? ZERO) / stepMs)) * stepMs);
}

export function frameAt(clip                  , tMs        , stepMs        , offsetMs = 0)                                    {
  if (clip === undefined || clip.frames.length === 0) return { frame: 0, nextMs: Infinity };
  const ms = clipMs(clip, stepMs);
  if (clip.frames.length === 1) return { frame: clip.frames[0] ?? ZERO, nextMs: Infinity };
  const total = ms.reduce((sum, n) => sum + n, 0);
  let t = tMs + offsetMs;
  const loop = clip.loop !== false;
  if (loop) {
    t = ((t % total) + total) % total;
  } else if (t >= total) return { frame: clip.frames[clip.frames.length - 1] ?? ZERO, nextMs: Infinity };
  let at = 0;
  for (let i = 0; i < ms.length; i += 1) {
    const n = ms[i] ?? ZERO;
    if (t < at + n) return { frame: clip.frames[i] ?? ZERO, nextMs: tMs + at + n - t };
    at += n;
  }
  return { frame: clip.frames[ms.length - 1] ?? ZERO, nextMs: Infinity };
}

export function hash32(mapSeed        , assetId        , c        , r        )         {
  let hash = 2166136261;
  for (const n of [mapSeed, c, r]) {
    for (let i = 0; i < 4; i += 1) hash = Math.imul(hash ^ (((n >>> 0) >>> (8 * i)) & 255), 16777619) >>> 0;
  }
  for (let i = 0; i < assetId.length; i += 1) {
    const u = assetId.charCodeAt(i);
    hash = Math.imul(hash ^ (u & 255), 16777619) >>> 0;
    hash = Math.imul(hash ^ ((u >>> 8) & 255), 16777619) >>> 0;
  }
  return hash;
}

export function instanceOffset(clip                  , stepMs        , mapSeed        , assetId        , c        , r        )         {
  const loopMs = clip !== undefined && clip.frames.length > 0 ? clipMs(clip, stepMs).reduce((sum, n) => sum + n, 0) : 0;
  return loopMs > 0 ? hash32(mapSeed, assetId, c, r) % loopMs : 0;
}
const isOffsetPair = (v         )          => Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && Number.isSafeInteger(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]);
export const badClipHitStop = (clip      )          => Object.hasOwn(clip, "hitStop") && clip.hitStop !== undefined && clip.hitStop !== "freeze" && clip.hitStop !== "step";
export const badClipOffsets = (clip      )          => Object.hasOwn(clip, "offsets") && clip.offsets !== undefined && (!Array.isArray(clip.offsets) || clip.offsets.length !== clip.frames.length || !clip.offsets.every(isOffsetPair));
export const DEFAULT_MOVE_CLIP = "walk_<direction>";
const ZERO = 0;
const ZERO_OFFSET                            = Object.freeze([0, 0]         );
export function frameStepAt(clip                  , tMs        , stepMs        , offsetMs = 0)                                                                                                      {
  if (clip === undefined || clip.frames.length === 0) return { frame: 0, step: 0, nextMs: Infinity, ended: false };
  const ms = clipMs(clip, stepMs);
  if (clip.frames.length === 1) {
    const total1 = ms[0] ?? ZERO;
    const ends1 = clip.loop === false && tMs + offsetMs < total1;
    return { frame: clip.frames[0] ?? ZERO, step: 0, nextMs: ends1 ? tMs + total1 - (tMs + offsetMs) : Infinity, ended: clip.loop === false && tMs + offsetMs >= total1 };
  }
  const total = ms.reduce((sum, n) => sum + n, 0);
  let t = tMs + offsetMs;
  const loop = clip.loop !== false;
  if (loop) {
    t = ((t % total) + total) % total;
  } else if (t >= total) return { frame: clip.frames[clip.frames.length - 1] ?? ZERO, step: clip.frames.length - 1, nextMs: Infinity, ended: true };
  let at = 0;
  for (let i = 0; i < ms.length; i += 1) {
    const n = ms[i] ?? ZERO;
    if (t < at + n) return { frame: clip.frames[i] ?? ZERO, step: i, nextMs: tMs + at + n - t, ended: false };
    at += n;
  }
  return { frame: clip.frames[ms.length - 1] ?? ZERO, step: ms.length - 1, nextMs: Infinity, ended: !loop };
}
export function clipOffsetAt(clip                  , step        , flipX = false)                            {
  if (clip === undefined || badClipOffsets(clip) || !Array.isArray(clip.offsets)) return ZERO_OFFSET;
  const pair = clip.offsets[step]                                         ;
  if (pair === undefined) return ZERO_OFFSET;
  return flipX ? [pair[0] === 0 ? 0 : -pair[0], pair[1]] : pair;
}
