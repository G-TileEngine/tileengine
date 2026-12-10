import { type Clock } from "../../core/clock/index.ts";
import { canvas2d, type Canvas2D, type Canvas2DOptions, type CanvasLike } from "../canvas/canvas2d.ts";
import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunApplyPacked, sunPackRows, sunPackStart, sunTop, SUN_PACK_B, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList, type SunPack } from "../render/index.ts";

type Listen = { addEventListener(type: string, fn: () => void): void; removeEventListener(type: string, fn: () => void): void };
type Resized = { readonly devicePixelContentBoxSize?: readonly { readonly inlineSize: number; readonly blockSize: number }[] };
export type HostCanvas = CanvasLike & { readonly clientWidth: number; readonly clientHeight: number };
export type HostEnv = {
  requestAnimationFrame(cb: (ts: number) => void): number;
  cancelAnimationFrame(id: number): void;
  readonly devicePixelRatio: number;
  readonly document: Listen & { readonly visibilityState: string; createElement(tag: "canvas"): CanvasLike };
  readonly OffscreenCanvas?: new (w: number, h: number) => CanvasLike;
  readonly ResizeObserver?: new (cb: (entries: readonly Resized[]) => void) => { observe(target: object, opts?: { box: string }): void; disconnect(): void };
  /** F3c-b2: a ms work timer that only meters sliced look builds, never game time (the page passes the browser's); without one a build finishes in its first frame. */
  readonly now?: () => number;
};
export type View = { readonly scene: RenderScene; readonly x: number; readonly y: number; readonly s: number; readonly lights?: LightPlan; readonly shake?: { readonly x: number; readonly y: number } };
export type DriverOptions = {
  readonly env: HostEnv; readonly canvas: HostCanvas; readonly clock: Clock; readonly view: () => View;
  readonly load: (id: string) => Promise<object>;
  readonly clear?: string; readonly buildsPerFrame?: number; readonly budgetBytes?: number;
  readonly capFps?: number;
  readonly stallMs?: number;
  readonly pixels?: (id: string) => Pixels | undefined;
  readonly imagesMax?: number; // a6 (s34): loaded or asked ids kept (default 256); never drops one drawn this frame or named by the scene
  /** F3c-b: compose at one art px per pixel, apply the sunny look (sun.ts), then scale up (default SUN_DEFAULT). */
  readonly sun?: boolean;
};
export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean }; readonly sun: { builds: number; skips: number; slices: number; sliceMs: number; bytes: number } };
export const SUN_DEFAULT = false;
/** The art view is read back every drawn frame, so its context asks for CPU-side pixels. */
export const SUN_READ = { willReadFrequently: true } as const;
/** UX addendum (2): the band the look never touches (the in-game HUD). */
export const HUD_BAND = "ui";
/** F3c-b2 QA must-fix 1 (Law 12): bytes for the kept look tables (one per fit: view size and tile size), a build in progress and the art view's buffers together; least recently used fits leave first, the current fit never. */
export const LOOK_BYTES_MAX = 8 * 2 ** 20;
/** Art view bytes per px: the art canvas, its read-back and the "on top" mask. */
export const VIEW_B = 9;
/** F3c-b2 QA must-fix 2 (Law 12): look-table build work per frame; a new fit's tables build over frames while the last graded frame (at boot or on a new board size, an ungraded one) shows. */
export const FIT_BUILD_SLICE_MS = 4;
const AGAIN = Number.NEGATIVE_INFINITY;
const LITE = { frames: 60, onMs: 25, offMs: 18, holdMs: 10_000, holdMaxMs: 300_000, gapMs: 1000 } as const;

export function createDriver(o: DriverOptions): Driver {
  const stall = o.stallMs ?? 100, clear = o.clear ?? "#000000", max = o.imagesMax ?? 256, stats = { frames: 0, draws: 0, rev: 0, failed: 0, errors: 0, lite: false };
  const images = new Map<string, object>(), asked = new Set<string>(), recent = new Map<string, number>(), flight = new Map<string, { ok: boolean }>();
  const slot = [new Float64Array(LITE.frames), new Float64Array(LITE.frames)];
  let disposed = false, handle = 0, lastTs: number | null = null, frac = 0, lastDraw = Number.NEGATIVE_INFINITY, live = false, exact: { w: number; h: number } | undefined;
  let scene: RenderScene | null = null, prev: FrameStamp | null = null, due = Infinity, broken = Number.NaN, brokeAt = 0, ro: { disconnect(): void } | undefined, lit: LightPlan | undefined;
  let tick = 0, fillN = 0, which = 0, prevP = 0, have = false, heldMs = 0, hold: number = LITE.holdMs, auto = false, mode: "auto" | "on" | "off" = "auto";
  const show = (next: boolean): void => { if (stats.lite !== next) { stats.lite = next; prev = null; } };
  const evict = (): void => { if (asked.size <= max) return; const keep = new Set<string>(); for (const [id, at] of recent) if (at === tick) keep.add(id); const cur = scene; if (cur !== null) { for (const layer of cur.ground) keep.add(layer.sheet.id); for (const layer of cur.above) keep.add(layer.sheet.id); for (const st of cur.standing) keep.add(st.sheet.id); for (const ov of cur.overlays) keep.add(ov.sheet.id); } while (asked.size > max) { let old = "", age = Infinity; for (const id of asked) { if (keep.has(id)) continue; const at = recent.get(id) ?? 0; if (at < age) { age = at; old = id; } } if (old === "") break; const mark = flight.get(old); if (mark !== undefined) mark.ok = false; flight.delete(old); asked.delete(old); images.delete(old); recent.delete(old); } };
  const watch = (gap: number): void => {
    if (!(gap > 0) || gap > LITE.gapMs) return; const buf = slot[which]; if (buf === undefined) return; buf[fillN] = gap; if (++fillN < LITE.frames) return; const p = Array.from(buf).sort((a, b) => a - b)[Math.ceil(0.95 * LITE.frames) - 1] ?? 0; let sum = 0; for (let i = 0; i < LITE.frames; i += 1) sum += buf[i] ?? 0; fillN = 0; which ^= 1;
    if (auto) { heldMs += sum; if (p < LITE.offMs && heldMs >= hold) { auto = false; hold = Math.min(hold * 2, LITE.holdMaxMs); heldMs = 0; have = false; if (mode === "auto") show(false); } } else if (have && p > LITE.onMs && prevP > LITE.onMs) { auto = true; heldMs = 0; have = false; if (mode === "auto") show(true); } else { have = true; prevP = p; }
  };
  const opts: Canvas2DOptions = {
    images(id) {
      recent.set(id, tick); const got = images.get(id); if (got !== undefined) return got;
      if (!asked.has(id)) { asked.add(id); const mark = { ok: true }; flight.set(id, mark); o.load(id).then((img) => { if (disposed || !mark.ok || !asked.has(id)) return; flight.delete(id); images.set(id, img); stats.rev += 1; }, () => { if (!disposed && mark.ok && asked.has(id)) stats.failed += 1; flight.delete(id); }); }
      return undefined;
    },
    makeCanvas(w, h) { const Off = o.env.OffscreenCanvas; if (Off !== undefined) return new Off(w, h); const el = o.env.document.createElement("canvas"); el.width = w; el.height = h; return el; },
    ...(o.buildsPerFrame === undefined ? {} : { buildsPerFrame: o.buildsPerFrame }),
    ...(o.budgetBytes === undefined ? {} : { budgetBytes: o.budgetBytes }),
    ...(o.pixels === undefined ? {} : { pixels: o.pixels }),
  };
  const backend = canvas2d(o.canvas, opts), sun = o.sun ?? SUN_DEFAULT, artC = sun ? opts.makeCanvas(1, 1) : null, artG = artC?.getContext("2d", SUN_READ) ?? null, art = artC === null ? null : canvas2d(artC, opts), main = o.canvas.getContext("2d");
  const alphas = new Map<string, Pixels>(), sunStats = { builds: 0, skips: 0, slices: 0, sliceMs: 0, bytes: 0 }, drawn = art ?? backend;
  /** UX addendum (2): the HUD band is drawn onto the art view after the look, ungraded; this pen draws without clearing the frame. */
  const hudPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => art?.drawImage(...a), fillRect: (...a) => art?.fillRect(...a) };
  const fits = new Map<string, SunPack>(), os = new Float64Array(3), now = o.env.now ?? (() => 0);
  /** Least recently used fits out (never `keep`) until the tables plus `extra` (view buffers, a build in progress) fit LOOK_BYTES_MAX. */
  const fitTo = (keep: string, extra: number): void => {
    const total = (): number => [...fits.values()].reduce((n, t) => n + t.w * t.h * SUN_PACK_B, extra), old = [...fits.keys()].filter((k) => k !== keep);
    while (total() > LOOK_BYTES_MAX && old.length > 0) fits.delete(old.shift() ?? keep);
    sunStats.bytes = total();
  };
  let pending: { readonly key: string; readonly pack: SunPack } | null = null, shown = "";
  /** The mask's standing set, reused every frame (cleared and refilled by sunTop; at most one frame's standing cmds). */
  const standing = new Set<number>();
  let top = new Uint8Array(0), graded = "", gradedOf: RenderScene | null = null;
  /** Alpha for the "on top" mask: the host's pixels, else one read of the loaded sheet, kept for at most imagesMax ids. */
  const alphaOf = (id: string): Pixels | undefined => {
    const px = o.pixels?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
    if (px !== undefined || hit !== undefined || img?.width === undefined || img.height === undefined || art === null) return px ?? hit;
    if (alphas.size >= max) {
      alphas.clear();
    }
    const got = art.frame(id, 0, img.width, img.height);
    if (got !== undefined) {
      alphas.set(id, got);
    }
    return got;
  };
  /** F3c-b: the frame at 1x on the art canvas (one px past each edge for the sub-art-px pan), the look in place, then one scaled draw. Tables rebuild only when the view size or tile size changes. */
  const drawSun = (scene: RenderScene, fit: Fit, cam: Cam, base: Cam, view: View): number => {
    const w = fit.artW + 1, h = fit.artH + 1, fit1: Fit = { ...fit, s: 1, devW: w, devH: h, padX: 0, padY: 0 }, key = `${w}x${h}@${scene.tileW}x${scene.tileH}`;
    const cam1: Cam = { ...cam, devX: Math.floor(cam.devX / fit.s), devY: Math.floor(cam.devY / fit.s) }, raw = buildDrawList(scene, fit1, cam1, o.clock.now(), o.clock.stepMs), list = steadyUi(raw, cam1.devX - Math.floor(base.devX / fit.s), cam1.devY - Math.floor(base.devY / fit.s));
    if (art === null || artC === null || artG === null || main === null) return list.dueMs;
    let tables = fits.get(key);
    if (tables === undefined) {
      const build = pending?.key === key ? pending : { key, pack: sunPackStart(w, h, scene.tileW, scene.tileH, true) }, t0 = now();
      pending = build;
      fitTo(key, w * h * (VIEW_B + SUN_PACK_B));
      tables = sunPackRows(build.pack, () => now() - t0 >= FIT_BUILD_SLICE_MS) ? build.pack : undefined;
      sunStats.slices += 1;
      sunStats.sliceMs = now() - t0;
      sunStats.builds += tables === undefined ? 0 : 1;
    }
    if (tables !== undefined) {
      pending = null;
      fits.delete(key);
      fits.set(key, tables);
      fitTo(key, w * h * VIEW_B);
    } else if (shown === `${fit.devW}x${fit.devH}`) {
      return AGAIN;
    }
    top = top.length === w * h ? top : new Uint8Array(w * h);
    /** QA must-fix 3: a drawn frame whose draw list, fit, pan, lights, tile layers and loaded art equal the last graded frame's reuses that graded image (no read, no grade). */
    const sig = `${key}|${cam1.devX},${cam1.devY}|${images.size}|${JSON.stringify(view.lights ?? null)}|${JSON.stringify(list.cmds)}`;
    const world: DrawList = { ...list, cmds: list.cmds.filter((cmd) => cmd.band !== HUD_BAND) }, hud: DrawList = { cmds: list.cmds.filter((cmd) => cmd.band === HUD_BAND), dueMs: list.dueMs };
    const same = tables !== undefined && sig === graded && scene.ground === gradedOf?.ground && scene.above === gradedOf.above && !art.busy();
    sunStats.skips += same ? 1 : 0;
    if (!same) {
      art.world(scene, stats.rev);
      present(art, fit1, world, clear, view.lights === undefined ? undefined : () => {
        if (view.lights !== undefined) {
          art.lights(view.lights, fit1, cam1);
        }
      });
      const img = tables === undefined ? undefined : artG.getImageData?.(0, 0, w, h);
      if (img !== undefined && tables !== undefined) {
        sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing);
        sunApplyPacked(img.data, tables, top, os);
        artG.putImageData?.(img, 0, 0);
      }
      present(hudPen, fit1, hud, clear);
      graded = tables === undefined ? "" : sig;
      gradedOf = scene;
    }
    backend.beginFrame(fit, clear);
    main.drawImage(artC, 0, 0, w, h, fit.padX - (cam.devX - cam1.devX * fit.s), fit.padY - (cam.devY - cam1.devY * fit.s), w * fit.s, h * fit.s);
    backend.endFrame();
    shown = tables === undefined ? "" : `${fit.devW}x${fit.devH}`;
    return tables === undefined ? AGAIN : list.dueMs;
  };
  const onVis = (): void => {
    if (o.env.document.visibilityState === "hidden") { if (handle !== 0) o.env.cancelAnimationFrame(handle); handle = 0; lastTs = null; frac = 0; return; }
    if (live && !disposed && handle === 0) handle = o.env.requestAnimationFrame(frame);
  };
  const Watch = o.env.ResizeObserver;
  if (Watch !== undefined) {
    const apply = (entries: readonly Resized[]): void => { const box = entries[0]?.devicePixelContentBoxSize?.[0]; if (box !== undefined) exact = { w: box.inlineSize, h: box.blockSize }; };
    try { const watch = new Watch(apply); watch.observe(o.canvas, { box: "device-pixel-content-box" }); ro = watch; }
    catch { const watch = new Watch(apply); watch.observe(o.canvas); ro = watch; }
  }
  o.env.document.addEventListener("visibilitychange", onVis);
  function frame(ts: number): void {
    handle = 0; if (disposed) return;
    handle = o.env.requestAnimationFrame(frame); stats.frames += 1;
    if (lastTs === null) lastTs = ts;
    else {
      const gap = ts - lastTs, span = gap + frac, whole = Math.floor(span); frac = span - whole; lastTs = ts;
      if (whole > stall) o.clock.skip(whole); else o.clock.advance(whole > 0 ? whole : 0); watch(gap);
    }
    if (o.capFps !== undefined && ts - lastDraw < 1000 / o.capFps - 2) return;
    tick += 1;
    let view: View;
    try { if (broken === stats.rev && ts >= brokeAt && ts - brokeAt < 1000) return; view = o.view(); broken = Number.NaN; }
    catch { stats.errors += 1; broken = stats.rev; brokeAt = ts; return; }
    if (view.scene !== scene || view.lights !== lit) { scene = view.scene; lit = view.lights; stats.rev += 1; }
    evict();
    const current = scene; if (current === null) return;
    const dev = exact === undefined ? backingSize(o.canvas.clientWidth, o.canvas.clientHeight, o.env.devicePixelRatio) : backingSize(o.canvas.clientWidth, o.canvas.clientHeight, o.env.devicePixelRatio, exact);
    const fit = fitView(dev.w, dev.h, view.s, current.tileW, current.tileH), base = snapCamera(view.x, view.y, fit.s);
    const cam = shakeCam(base, (view.shake?.x ?? 0) * fit.s, (view.shake?.y ?? 0) * fit.s, current.cols * current.tileW, current.rows * current.tileH, fit);
    const stamp: FrameStamp = { rev: stats.rev, tMs: o.clock.now(), s: fit.s, devW: fit.devW, devH: fit.devH, camDevX: cam.devX, camDevY: cam.devY };
    if (!needsDraw(prev, due, stamp) && !(drawn.busy() && (!drawn.stats.missing || drawn.stats.capped))) return;
    if (art !== null) {
      prev = stamp;
      due = drawSun(current, fit, cam, base, view);
      stats.draws += 1;
      lastDraw = ts;
      evict();
      return;
    }
    backend.world(current, stats.rev);
    const list = steadyUi(chunkedList(current, fit, cam, o.clock.now(), o.clock.stepMs), cam.devX - base.devX, cam.devY - base.devY);
    prev = stamp; due = list.dueMs; stats.draws += 1; lastDraw = ts;
    present(backend, fit, list, clear, view.lights === undefined ? undefined : () => { if (view.lights !== undefined) backend.lights(view.lights, fit, cam); });
    evict();
  }
  return {
    stats, backend,
    sun: sunStats,
    start() { if (disposed) return; live = true; if (handle === 0) handle = o.env.requestAnimationFrame(frame); },
    touch() { stats.rev += 1; },
    catchUp(ms) { o.clock.skip(ms); },
    lite(next) { mode = next; show(next === "on" || (next === "auto" && auto)); },
    dispose() {
      if (disposed) return;
      disposed = true; if (handle !== 0) o.env.cancelAnimationFrame(handle); handle = 0;
      o.env.document.removeEventListener("visibilitychange", onVis); ro?.disconnect(); backend.dispose(); images.clear(); asked.clear(); recent.clear(); flight.clear();
      art?.dispose();
      alphas.clear();
    },
  };
}
