import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { bakeRecipe, createRecipeAtlasCache, RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES, type BakedAtlas } from "../../src/art/index.ts";
import { createClock } from "../../src/core/clock/index.ts";
import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { buildDrawList, DEFAULT_MOVE_CLIP, fitView, frameStepAt } from "../../src/runtime/render/index.ts";
import { createSceneLink, pickClip, type SceneAsset, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { assetOf } from "../../tools/play-stage/art.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const ZERO = 0, TILE = 32, STEP_MS = 16, NO_CLIPS: readonly [] = [];
const WALK_MAP_SHA = "3c1916fd0439075d348e288fc447b99d7bf6de5f0090d142e4d51c7f524cdd34";
const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
type Doc = Record<string, unknown>;

function buildSyntheticClipsDoc(extraClips?: Readonly<Record<string, unknown>>): Doc {
  const doc = JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc;
  const clips = doc["clips"] as Record<string, Doc>, wd = clips["walk_down"] as Doc;
  clips["walk_right"] = structuredClone(wd);
  clips["walk_left"] = structuredClone(wd);
  clips["walk_up"] = structuredClone(wd);
  return extraClips === undefined ? doc : { ...doc, clips: { ...clips, ...extraClips } };
}

function bakeAsset(id: string, doc: Doc): { asset: SceneAsset; cache: ReturnType<typeof createRecipeAtlasCache>; atlas: BakedAtlas } {
  const cache = createRecipeAtlasCache(), baked = cache.getOrBake(id + "@1", doc, undefined, ZERO, TILE);
  assert.equal(baked.ok, true);
  const atlas = (baked as { ok: true; atlas: BakedAtlas }).atlas;
  const meta = { kind: "sprite", layout: "packed", anchor: { x: atlas.anchor[0], y: atlas.anchor[1], units: "px" }, frames: atlas.frames, clips: atlas.clips };
  const asset = assetOf(meta, id, atlas.w, atlas.h, { w: TILE, h: TILE, from: "map" });
  assert.notEqual(asset, null);
  return { asset: asset as SceneAsset, cache, atlas };
}

const FIT = fitView(390, 844, 2, TILE, TILE), CAM = { x: ZERO, y: ZERO, devX: ZERO, devY: ZERO };

test("W-2 walk_down/right/left/up, idle, mirrored offset negation, reduceMotion and determinism", () => {
  assert.equal(sha(text("tests/fixtures/w-2/walk-map.json")), WALK_MAP_SHA);
  assert.equal(DEFAULT_MOVE_CLIP, "walk_<direction>");
  const { asset } = bakeAsset("walker", buildSyntheticClipsDoc());
  assert.equal(pickClip(asset, "idle", "S").clip?.name, "idle");
  assert.deepEqual(["S", "E", "W", "N"].map((f) => pickClip(asset, "move", f as "S" | "E" | "W" | "N").clip?.name), ["walk_down", "walk_right", "walk_left", "walk_up"]);
  const noLeft: SceneAsset = { ...asset, clips: (asset.clips ?? NO_CLIPS).filter((c) => c.name !== "walk_left") };
  const mir = pickClip(noLeft, "move", "W");
  assert.deepEqual([mir.clip?.name, mir.flipX], ["walk_right", true]);
  const world: SceneWorld = {
    cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { walker: noLeft }, layers: [], objects: [], overlays: [],
    units: [
      { id: "u1", sprite: "walker", at: { c: 2, r: 2 }, offset: { dx: 0.25, dy: 0 }, facing: "E", alive: true, action: "move" },
      { id: "u2", sprite: "walker", at: { c: 2, r: 2 }, offset: { dx: 0.25, dy: 0 }, facing: "W", alive: true, action: "move" },
    ],
  };
  const link = createSceneLink();
  const sA = link.scene(world, { tMs: 200, stepMs: STEP_MS }), sB = link.scene(world, { tMs: 200, stepMs: STEP_MS });
  const dA = buildDrawList(sA, FIT, CAM, 200, STEP_MS), dB = buildDrawList(sB, FIT, CAM, 200, STEP_MS);
  assert.deepEqual(dA, dB);
  assert.equal(dA.cmds.length, 2);
  assert.deepEqual(dA.cmds.map((c) => c.flipX), [false, true]);
  assert.equal(dA.cmds[1]?.flipX, true);
  const still: SceneWorld = { ...world, units: [{ id: "e", sprite: "walker", at: { c: 2, r: 2 }, offset: null, facing: "E", alive: true, action: "move" }, { id: "w", sprite: "walker", at: { c: 2, r: 2 }, offset: null, facing: "W", alive: true, action: "move" }] };
  const mLink = createSceneLink(), dxAt = (tMs: number): readonly (number | undefined)[] => buildDrawList(mLink.scene(still, { tMs, stepMs: STEP_MS }), FIT, CAM, tMs, STEP_MS).cmds.map((c) => c.dx / FIT.s);
  assert.deepEqual([dxAt(ZERO), dxAt(150)], [[62, 62], [63, 61]]);
  assert.equal((dxAt(150)[1] ?? ZERO) - (dxAt(150)[0] ?? ZERO), -2);
  const redScene = link.scene(world, { tMs: 200, stepMs: STEP_MS, reduce: true });
  const redDraw = buildDrawList(redScene, FIT, CAM, 200, STEP_MS);
  assert.deepEqual(redScene.standing.map((st) => [st.frame, st.clip]), [[0, undefined], [0, undefined]]);
  assert.equal(redDraw.dueMs, Infinity);
});

test("W-2 action clip timing, offsets, return to walk/idle on end, and per-character moveClip override", () => {
  const wd = (JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc)["clips"] as Record<string, Doc>;
  const walkFrames = wd["walk_down"]?.["frames"] as Doc[];
  const doc = buildSyntheticClipsDoc({
    slash: { size: { w: 36, h: 28 }, foot: [18, 26], loop: false, hitStop: "step", frames: [{ ms: 90, offset: [-1, 0], ops: walkFrames[0]?.["ops"] }, { ms: 120, offset: [3, -1], ops: walkFrames[1]?.["ops"] }] },
  });
  const { asset } = bakeAsset("striker", doc);
  const baseWorld: SceneWorld = {
    cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { striker: asset }, layers: [], objects: [], overlays: [],
    units: [{ id: "u1", sprite: "striker", at: { c: 2, r: 2 }, offset: null, facing: "S", alive: true, action: "slash", actionStartMs: 100 }],
  };
  const link = createSceneLink();
  const s0 = link.scene(baseWorld, { tMs: 120, stepMs: STEP_MS }), s1 = link.scene(baseWorld, { tMs: 200, stepMs: STEP_MS }), sDoneIdle = link.scene(baseWorld, { tMs: 360, stepMs: STEP_MS });
  const d0 = buildDrawList(s0, FIT, CAM, 120, STEP_MS), d1 = buildDrawList(s1, FIT, CAM, 200, STEP_MS);
  assert.deepEqual([s0.standing[0]?.clip?.name, s1.standing[0]?.clip?.name, sDoneIdle.standing[0]?.clip?.name], ["slash", "slash", "idle"]);
  assert.equal((d1.cmds[0]?.dx ?? ZERO) - (d0.cmds[0]?.dx ?? ZERO), 4 * FIT.s);
  const dueWorld: SceneWorld = { ...baseWorld, units: [{ id: "u1", sprite: "striker", at: { c: 2, r: 2 }, offset: null, facing: "S", alive: true, action: "slash", actionStartMs: 500 }] };
  const dueLink = createSceneLink(), dueAt = (tMs: number): number => buildDrawList(dueLink.scene(dueWorld, { tMs, stepMs: STEP_MS }), FIT, CAM, tMs, STEP_MS).dueMs;
  assert.deepEqual([dueAt(400), dueAt(520), dueAt(600)], [500, 596, 724]);
  const during = Array.from({ length: 224 }, (_, i) => 500 + i), dues = during.map(dueAt);
  assert.equal(dues.every((d, i) => (d ?? ZERO) > (during[i] ?? ZERO) && d <= 724), true);
  assert.equal(dueLink.scene(dueWorld, { tMs: 724, stepMs: STEP_MS }).standing[0]?.clip?.name, "idle");
  const movingWorld: SceneWorld = { ...baseWorld, units: [{ id: "u1", sprite: "striker", at: { c: 2, r: 2 }, offset: { dx: 0.5, dy: 0 }, facing: "E", alive: true, action: "slash", actionStartMs: 100 }] };
  assert.equal(link.scene(movingWorld, { tMs: 360, stepMs: STEP_MS }).standing[0]?.clip?.name, "walk_right");
  const blitzWorld: SceneWorld = { ...baseWorld, units: [{ id: "arbiter", sprite: "striker", at: { c: 2, r: 2 }, offset: { dx: 0.5, dy: 0 }, facing: "E", alive: true, action: "move", moveClip: "blitz" }] };
  const noticesBefore = link.notices.length, blitzScene = link.scene(blitzWorld, { tMs: 400, stepMs: STEP_MS }), idleScene = link.scene({ ...blitzWorld, units: [{ id: "arbiter", sprite: "striker", at: { c: 2, r: 2 }, offset: null, facing: "E", alive: true, action: "idle" }] }, { tMs: 400, stepMs: STEP_MS });
  assert.deepEqual([blitzScene.standing[0]?.clip?.name, blitzScene.standing[0]?.frame], ["idle", idleScene.standing[0]?.frame]);
  assert.notEqual(blitzScene.standing[0]?.clip?.name, "walk_right");
  assert.equal(pickClip({ ...asset, clips: (asset.clips ?? NO_CLIPS).filter((c) => c.name !== "idle") }, "move", "E", "blitz").clip, undefined);
  assert.equal(link.notices.length, noticesBefore);
});

test("W-2 Law 19 zero per-sprite timers, one shared rAF loop and cache within RECIPE_ATLAS_CACHE_MAX", () => {
  const origTimeout = globalThis.setTimeout, origInterval = globalThis.setInterval;
  let timers = ZERO, rafScheduled = ZERO, rafPending: ((ts: number) => void) | null = null;
  globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
    timers += 1;
    return origTimeout(...args);
  }) as typeof setTimeout;
  globalThis.setInterval = ((...args: Parameters<typeof setInterval>) => {
    timers += 1;
    return origInterval(...args);
  }) as typeof setInterval;
  try {
    const { asset, cache } = bakeAsset("walker", buildSyntheticClipsDoc());
    const link = createSceneLink(), clock = createClock({ stepMs: STEP_MS });
    const world: SceneWorld = { cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { walker: asset }, layers: [], objects: [], overlays: [], units: [{ id: "u1", sprite: "walker", at: { c: 2, r: 2 }, offset: { dx: 0.25, dy: 0 }, facing: "S", alive: true, action: "move" }] };
    const noopCtx = {
      imageSmoothingEnabled: false, fillStyle: "", globalAlpha: 1,
      setTransform: () => undefined, fillRect: () => undefined, clearRect: () => undefined,
      drawImage: () => undefined, save: () => undefined, restore: () => undefined, translate: () => undefined, scale: () => undefined, beginPath: () => undefined, rect: () => undefined, clip: () => undefined,
    };
    const makeCanvas = (): HostCanvas => ({ width: ZERO, height: ZERO, clientWidth: 390, clientHeight: 844, getContext: () => noopCtx as never });
    const env: HostEnv = {
      requestAnimationFrame: (cb) => {
        rafScheduled += 1;
        rafPending = cb;
        return rafScheduled;
      },
      cancelAnimationFrame: () => {
        rafPending = null;
      },
      devicePixelRatio: 2,
      document: { visibilityState: "visible", addEventListener: () => undefined, removeEventListener: () => undefined, createElement: () => makeCanvas() },
    };
    const driver = createDriver({
      env, canvas: makeCanvas(), clock, load: async () => ({}),
      view: () => ({ scene: link.scene(world, { tMs: clock.now(), stepMs: STEP_MS }), x: ZERO, y: ZERO, s: 2 }),
    });
    driver.start();
    for (let t = ZERO; t <= 480; t += 160) {
      const cb = rafPending as ((ts: number) => void) | null;
      rafPending = null;
      cb?.(t);
    }
    driver.dispose();
    assert.equal(timers, ZERO);
    assert.equal(rafScheduled >= 1 && rafScheduled <= 6, true);
    assert.equal(cache.stats().entries <= RECIPE_ATLAS_CACHE_MAX && cache.stats().bytes <= RECIPE_ATLAS_CACHE_MAX_BYTES, true);
  } finally {
    globalThis.setTimeout = origTimeout;
    globalThis.setInterval = origInterval;
  }
});

test("W-2 one-frame non-looping action clip schedules its end and returns to idle (MF-3)", () => {
  const wd = (JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc)["clips"] as Record<string, Doc>;
  const walkFrames = wd["walk_down"]?.["frames"] as Doc[];
  assert.deepEqual(frameStepAt({ name: "jab", frames: [1], ms: [90], loop: false }, ZERO, STEP_MS, ZERO), { frame: 1, step: 0, nextMs: 96, ended: false });
  assert.deepEqual([frameStepAt({ name: "jab", frames: [1], ms: [90], loop: false }, 96, STEP_MS, ZERO).ended, frameStepAt({ name: "idle", frames: [0], ms: [90] }, ZERO, STEP_MS, ZERO).nextMs], [true, Infinity]);
  const { asset } = bakeAsset("jabber", buildSyntheticClipsDoc({ jab: { size: { w: 36, h: 28 }, foot: [18, 26], loop: false, frames: [{ ms: 90, ops: walkFrames[0]?.["ops"] }] } }));
  const world: SceneWorld = { cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { jabber: asset }, layers: [], objects: [], overlays: [], units: [{ id: "u1", sprite: "jabber", at: { c: 2, r: 2 }, offset: null, facing: "S", alive: true, action: "jab", actionStartMs: 500 }] };
  const link = createSceneLink(), at = (tMs: number): readonly [string | undefined, number] => [link.scene(world, { tMs, stepMs: STEP_MS }).standing[0]?.clip?.name, buildDrawList(link.scene(world, { tMs, stepMs: STEP_MS }), FIT, CAM, tMs, STEP_MS).dueMs];
  assert.deepEqual([at(520), at(596)], [["jab", 596], ["idle", Infinity]]);
});

test("W-2 Law 10 read/bake/save and absence guarantee for legacy grid sprites", () => {
  const oldRaw = text("data/recipes/moss-crate@1.json"), clipRaw = text("tests/fixtures/w-1a/synthetic-clips.json");
  const oldDoc = JSON.parse(oldRaw) as Doc, clipDoc = JSON.parse(clipRaw) as Doc;
  assert.equal(bakeRecipe(oldDoc, undefined, ZERO, TILE).ok, true);
  assert.equal(createRecipeAtlasCache().getOrBake("c@1", clipDoc, undefined, ZERO, TILE).ok, true);
  const mutated = JSON.parse(clipRaw) as Doc;
  ((mutated["clips"] as Doc)["idle"] as Doc)["hitStop"] = "bogus";
  ((mutated["clips"] as Doc)["idle"] as Doc)["extraUnknown"] = 7;
  const savedMut = JSON.stringify(mutated);
  assert.equal(createRecipeAtlasCache().getOrBake("m@1", mutated, undefined, ZERO, TILE).ok, false);
  assert.equal(JSON.stringify(mutated), savedMut);
  const gridAsset = assetOf({ kind: "sprite", frame: { w: 16, h: 16 }, clips: [{ name: "idle", frames: [0, 1], fps: 8 }] }, "legacy", 32, 16, { w: 16, h: 16, from: "map" });
  assert.notEqual(gridAsset, null);
  const link = createSceneLink();
  const world: SceneWorld = { cols: 4, rows: 4, tileW: 16, tileH: 16, mapSeed: ZERO, assets: { legacy: gridAsset as SceneAsset }, layers: [], objects: [], overlays: [], units: [{ id: "g1", sprite: "legacy", at: { c: 1, r: 1 }, offset: null, facing: "S", alive: true }] };
  const dl = buildDrawList(link.scene(world, { tMs: ZERO, stepMs: STEP_MS }), FIT, CAM, ZERO, STEP_MS);
  assert.equal(dl.cmds.length, 1);
  assert.deepEqual([dl.cmds[0]?.sx, dl.cmds[0]?.sy, dl.cmds[0]?.sw, dl.cmds[0]?.sh], [ZERO, ZERO, 16, 16]);
});
