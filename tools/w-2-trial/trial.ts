import { createRecipeAtlasCache, type BakedAtlas } from "../../src/art/index.ts";
import { createClock } from "../../src/core/clock/index.ts";
import { SUN_STAGES } from "../../src/runtime/canvas/sun-gl.ts";
import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { fitView, type Pixels } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { assetOf } from "../play-stage/art.ts";
import { CAP_MS, FLOOR, ends, stats } from "../f3c-trial/table.ts";
import { ASSET_ID, browserLabel, buildClipDoc, formatReadout, walkUnitsAt, type Doc, type WalkMapDoc } from "./model.ts";

/** W-2t browser trial driver: bakes synthetic clips via W-1's atlas cache, drives walking units on the one shared clock (Law 19), draws via W-2's packed-frame path, and prints the F3c-b2t timing readout. */
const ZERO = 0, ONE = 1, TWO = 2, STEP_MS = 16, IDLE_MS = 800, MIN_ROW_MS = 10_000, PROBE_N = 200_000, PROBE_EVERY_MS = 1000;
const CLEAR = "#243044", BACK_ID = "w2:floor", EMPTY = "", DEF_SPEC = "project/files.js";

function must<T>(v: T | null | undefined, msg: string): T {
  if (v === null || v === undefined) {
    throw new Error(msg);
  }
  return v;
}

function makeFloorTile(w: number, h: number): Pixels {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = ZERO; y < h; y += ONE) {
    for (let x = ZERO; x < w; x += ONE) {
      const i = (y * w + x) * 4, edge = x === ZERO || y === ZERO, ck = ((x >> 4) + (y >> 4)) % TWO === ZERO;
      data.set([edge ? 48 : ck ? 38 : 42, edge ? 62 : ck ? 50 : 55, edge ? 86 : ck ? 70 : 76, 255], i);
    }
  }
  return { w, h, data };
}

function toOffscreen(px: Pixels): OffscreenCanvas {
  const c = new OffscreenCanvas(px.w, px.h), g = must(c.getContext("2d"), "w2-trial: 2d context");
  g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), ZERO, ZERO);
  return c;
}

const boot = document.querySelector<HTMLCanvasElement>("#board"), spec = boot?.getAttribute("data-game") ?? DEF_SPEC;
if (boot !== null) {
  boot.id = "w2-board";
}
const q = new URLSearchParams(location.search), hold = q.get("hold") === "1", targetFrames = Number(q.get("frames")) > ZERO ? Number(q.get("frames")) : FLOOR, minMs = Number(q.get("minms")) > ZERO ? Number(q.get("minms")) : MIN_ROW_MS;
const sink = new Float64Array(ONE);
const runProbe = (out: number[]): void => {
  const t0 = performance.now();
  for (let i = ZERO; i < PROBE_N; i += ONE) sink[ZERO] = (sink[ZERO] ?? ZERO) + Math.sqrt(i);
  out.push(performance.now() - t0);
};
void (async () => {
  await new Promise<void>((ok) => (document.readyState === "complete" ? ok() : window.addEventListener("load", () => ok(), { once: true })));
  const mod = await import(new URL(spec, document.baseURI).href) as { default: Record<string, unknown> };
  const board = must(boot ?? document.querySelector<HTMLCanvasElement>("#w2-board"), "w2-trial: #board missing");
  board.id = "board";
  board.style.cssText = "position:relative;display:block;width:100%;height:100%;touch-action:none;image-rendering:pixelated";
  const clip = Object.assign(document.createElement("div"), { id: "board-clip" }), pane = Object.assign(document.createElement("canvas"), { id: "board-look" });
  Object.assign(clip.style, { display: "block", position: "fixed", left: "0", top: "0", width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none", background: CLEAR });
  Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
  clip.append(pane);
  board.before(clip);
  const mapDoc = mod.default["walk-map.json"] as WalkMapDoc, clipDoc = buildClipDoc(mod.default["synthetic-clips.json"] as Doc);
  const baked = createRecipeAtlasCache().getOrBake(`${ASSET_ID}@1`, clipDoc, undefined, ZERO, mapDoc.tile.w);
  const atlas: BakedAtlas = must(baked.ok ? baked.atlas : null, "w2-trial: atlas bake failed");
  const asset = must(assetOf({ kind: "sprite", layout: "packed", anchor: { x: atlas.anchor[ZERO], y: atlas.anchor[ONE], units: "px" }, frames: atlas.frames, clips: atlas.clips }, ASSET_ID, atlas.w, atlas.h, { w: mapDoc.tile.w, h: mapDoc.tile.h, from: "map" }), "w2-trial: packed assetOf null");
  const atlasPx: Pixels = { w: atlas.w, h: atlas.h, data: new Uint8ClampedArray(atlas.rgba) }, floorPx = makeFloorTile(mapDoc.tile.w, mapDoc.tile.h);
  const sheets = new Map<string, OffscreenCanvas>([[ASSET_ID, toOffscreen(atlasPx)], [BACK_ID, toOffscreen(floorPx)]]), alphas = new Map<string, Pixels>([[ASSET_ID, atlasPx]]);
  const backdrop = [{ sheet: { id: BACK_ID, columns: ONE, fw: mapDoc.tile.w, fh: mapDoc.tile.h }, depth: ONE, repeat: "both" as const }], link = createSceneLink(), clock = createClock({ stepMs: STEP_MS });
  const ms: number[] = [], gaps: number[] = [], idleGaps: number[] = [], probeMs: number[] = [];
  let phase: "idle" | "run" | "done" = hold ? "done" : "idle", lastRaf = ZERO, runStart = ZERO, lastProbe = ZERO, setupWorstMs = ZERO, ctxMs = ZERO, firstGradedMs = ZERO, seenGraded = false, tableText = EMPTY;
  const rawRaf = window.requestAnimationFrame.bind(window);
  const env = {
    requestAnimationFrame: (cb: (ts: number) => void) => rawRaf((ts: number) => {
      const gap = lastRaf > ZERO ? ts - lastRaf : ZERO;
      lastRaf = ts;
      const t0 = performance.now(), d0 = driver.stats.draws, p0 = driver.sun.passes;
      cb(ts);
      const took = performance.now() - t0, drew = driver.stats.draws > d0, gradedNow = driver.sun.passes > p0;
      if (!seenGraded && gradedNow) {
        [firstGradedMs, seenGraded] = [took, true];
      } else if (!seenGraded && drew) {
        [ctxMs, setupWorstMs] = ctxMs === ZERO ? [took, setupWorstMs] : [ctxMs, Math.max(setupWorstMs, took)];
      }
      if (phase === "idle") {
        void (gap > ZERO ? idleGaps.push(gap) : ZERO);
        runStart = runStart === ZERO ? ts : runStart;
        if (ts - runStart >= IDLE_MS) {
          [phase, runStart, lastProbe] = ["run", ts, ts];
        }
      } else if (phase === "run") {
        void (drew ? ms.push(took) : ZERO);
        void (gap > ZERO ? gaps.push(gap) : ZERO);
        if (ts - lastProbe >= PROBE_EVERY_MS) {
          runProbe(probeMs);
          lastProbe = ts;
        }
        const st = ends(ts - runStart, ms.length, minMs, true, targetFrames, CAP_MS);
        if (st !== "run") {
          phase = "done";
          const dpr = devicePixelRatio || ONE, s = Math.max(TWO, Math.floor((board.width > ZERO ? board.width : board.clientWidth) / (mapDoc.cols * mapDoc.tile.w))), panelMs = idleGaps.length > ZERO ? stats(idleGaps).p50 : STEP_MS;
          tableText = formatReadout({ browser: browserLabel(navigator.userAgent), ua: navigator.userAgent, dpr, boardW: board.width, boardH: board.height, s, panelMs, frames: ms.length, ms, gaps, probeMs, setupWorstMs, ctxMs, firstGradedMs, capped: st === "capped", packedFrames: atlas.frames.length });
          const pre = Object.assign(document.createElement("pre"), { id: "w2-table", textContent: tableText });
          pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
          document.body.append(pre);
        }
      }
    }),
    cancelAnimationFrame: (id: number) => window.cancelAnimationFrame(id),
    document, OffscreenCanvas, ResizeObserver,
    warn: (m: string) => console.warn(m),
    devicePixelRatio,
  } as HostEnv;
  const driver = createDriver({
    env, canvas: board as HostCanvas, clock, clear: CLEAR,
    load: (id: string) => (sheets.has(id) ? Promise.resolve(sheets.get(id) as OffscreenCanvas) : Promise.reject(new Error(id))),
    pixels: (id: string) => (id === ASSET_ID ? atlasPx : id === BACK_ID ? floorPx : undefined),
    alpha: (id: string) => alphas.get(id),
    sun: true, sunPane: pane, lighting: "day",
    view: () => {
      const dpr = devicePixelRatio || ONE, s = Math.max(TWO, Math.floor((board.width > ZERO ? board.width : board.clientWidth) / (mapDoc.cols * mapDoc.tile.w))), devW = board.width > ZERO ? board.width : Math.round(board.clientWidth * dpr), devH = board.height > ZERO ? board.height : Math.round(board.clientHeight * dpr);
      const fit = fitView(devW, devH, s, mapDoc.tile.w, mapDoc.tile.h), now = clock.now(), units = walkUnitsAt(mapDoc.units, mapDoc.cols, mapDoc.rows, now);
      const world: SceneWorld = { cols: mapDoc.cols, rows: mapDoc.rows, tileW: mapDoc.tile.w, tileH: mapDoc.tile.h, mapSeed: ZERO, assets: { [ASSET_ID]: asset }, layers: [], objects: [], overlays: [], units };
      const base = link.scene(world, { tMs: now, stepMs: clock.stepMs, lite: driver.stats.lite, reduce: false });
      driver.touch();
      return { scene: { ...base, backdrop }, x: Math.floor((mapDoc.cols * mapDoc.tile.w - fit.artW) / TWO), y: Math.floor((mapDoc.rows * mapDoc.tile.h - fit.artH) / TWO), s };
    },
  });
  Object.assign(window, { __w2trial: { packedFrames: atlas.frames.length, frames: atlas.frames, stages: SUN_STAGES, draws: () => driver.stats.draws, done: () => phase === "done", table: () => tableText } });
  driver.start();
})();
