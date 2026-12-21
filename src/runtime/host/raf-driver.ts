import { type Clock } from "../../core/clock/index.ts";
import { canvas2d, SUN_GL, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
import { LIGHTING_DEFAULT, type Lighting } from "../render/index.ts";
import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunTop, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList } from "../render/index.ts";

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
  /** F3c-b2: hears the look's one fallback notice (no WebGL2, no highp, a failed compile or a lost context); the page passes the console's warn. */
  readonly warn?: (message: string) => void;
};
export type View = { readonly scene: RenderScene; readonly x: number; readonly y: number; readonly s: number; readonly lights?: LightPlan; readonly shake?: { readonly x: number; readonly y: number } };
export type DriverOptions = {
  readonly env: HostEnv; readonly canvas: HostCanvas; readonly clock: Clock; readonly view: () => View;
  readonly load: (id: string) => Promise<object>;
  readonly clear?: string; readonly buildsPerFrame?: number; readonly budgetBytes?: number;
  readonly capFps?: number;
  readonly stallMs?: number;
  readonly pixels?: (id: string) => Pixels | undefined;
  /** F4b0 (QA F1): a loaded sheet's pixels, read once by the host as it loads (outside any frame), for the on-top mask's alpha. Default: none, so the driver reads the loaded sheet back (getImageData) in the first frame that needs it. */
  readonly alpha?: (id: string) => Pixels | undefined;
  readonly imagesMax?: number; // a6 (s34): loaded or asked ids kept (default 256); never drops one drawn this frame or named by the scene
  /** F3c-b: compose at one art px per pixel, apply the sunny look (sun.ts), then scale up (default SUN_DEFAULT). */
  readonly sun?: boolean;
  /** F3c-b2 r4: the smallest scale the host's view will use (Test's pinch floor), so the look's GPU buffers are made once, during setup, for the largest art view (default: the current scale; they grow if a view is larger). */
  readonly sunFloorS?: () => number;
  /** F3c-b2 r7: the page's on-screen canvas for the look, stacked under the board at its top-left (pointer-events none, no CSS size, one per page); the look draws on it and the compositor scales it, so no frame copies GL onto a 2D canvas. Without it the look stays off. */
  readonly sunPane?: SunPane;
  /** M1-2b: the time-of-day regime the sunny look grades with (default LIGHTING_DEFAULT, "day": the M1-2a look). */
  readonly lighting?: Lighting;
};
/** r7: the GL pane's two style fields the driver writes: shown once the look is set up (under the board's plain picture until a graded frame opens the board's hole), and placed over that hole. */
export type SunPane = GlCanvas & { readonly style: { visibility: string; transform: string } };
export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean }; readonly sun: { passes: number; skips: number; bytes: number; allocs: number } };
export const SUN_DEFAULT = false;
/** U3's sky band in Test and export (the U4 gate runs with it off). */
export const SUN_SKY = true;
/** UX addendum (2): the band the look never touches (the in-game HUD). */
export const HUD_BAND = "ui";
/** The look's bytes (Law 13, reported as sun.bytes): per px of the art canvas the mask buffer 1 and the canvas 4 (N1, r6: both grow only, in frames that draw nothing, to the GL capacity or else the pinch floor's view, the view their top-left, so a zoom step resizes nothing, look on or off); per px of the GL capacity, the GL canvas 4, the art texture 4 and the mask texture 1. Nothing else is kept. */
export const VIEW_B = 1, ART_B = 4, CAP_B = 9;
const NO_WARN = (): void => undefined;
/** r7: the board over a shown GL pane is see-through but for the HUD band; the host paints the letterbox under the pane (play-stage: the board clip's background), and `PLAIN` marks a board holding the plain picture. */
const SEE_THROUGH = "rgba(0, 0, 0, 0)", PLAIN = "plain";
/** EA r6: no look (look off by option) has no capacity, so the art canvas grows for the view alone. */
const NO_CAP = 0, roundUp = (n: number): number => Math.ceil(n / SUN_GL.capStep) * SUN_GL.capStep;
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
  const pane = (o.sun ?? SUN_DEFAULT) ? o.sunPane : undefined, backend = canvas2d(o.canvas, opts), sun = pane !== undefined, artC = sun ? opts.makeCanvas(1, 1) : null, artG = artC?.getContext("2d") ?? null, look = pane === undefined ? null : sunGl(pane, () => pane, o.env.warn ?? NO_WARN), art = artC === null ? null : canvas2d(artC, opts), main = o.canvas.getContext("2d");
  const alphas = new Map<string, Pixels>(), sunStats = { passes: 0, skips: 0, bytes: 0, allocs: 0 }, drawn = art ?? backend, standing = new Set<number>();
  /** UX addendum (2): the HUD band is drawn onto the art view after the look, ungraded; this pen draws without clearing the frame. */
  const hudPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => art?.drawImage(...a), fillRect: (...a) => art?.fillRect(...a) };
  /** r7: with the look shown the HUD band is drawn on the board instead, over the pane, scaled like the view. */
  const boardPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => backend.drawImage(...a), fillRect: (...a) => backend.fillRect(...a) };
  let top = new Uint8Array(0), room = top, graded = "", gradedOf: RenderScene | null = null, shown = false, boardKey = PLAIN, vis = "", tf = "", prime: () => void = (): void => undefined;
  /** r7: style writes only when they change (a reused frame that does not pan writes nothing). */
  const put = (v: string, t: string): void => {
    if (pane === undefined || (v === vis && t === tf)) return;
    [vis, tf] = [v, t];
    Object.assign(pane.style, { visibility: v, transform: t });
  };
  /** Alpha for the "on top" mask: the host's pixels or alpha, else one read of the loaded sheet, kept for at most imagesMax ids. */
  const alphaOf = (id: string): Pixels | undefined => {
    const px = o.pixels?.(id) ?? o.alpha?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
    if (px !== undefined || hit !== undefined || img?.width === undefined || img.height === undefined || art === null) return px ?? hit;
    const got = (alphas.size >= max ? alphas.clear() : undefined, art.frame(id, 0, img.width, img.height));
    return got === undefined ? got : (alphas.set(id, got), got);
  };
  /** F3c-b: the frame at 1x on the art canvas (one px past each edge for the sub-art-px pan), then the look on the GPU (sun-gl.ts) onto the pane. r7: the board shows the plain picture (one scaled draw, HUD included) until a frame grades, then is clear but for the HUD band (the host paints the letterbox under the pane), redrawn only when the HUD or its view changes. */
  const drawSun = (scene: RenderScene, fit: Fit, cam: Cam, base: Cam, view: View): number => {
    const w = fit.artW + 1, h = fit.artH + 1, fit1: Fit = { ...fit, s: 1, devW: w, devH: h, padX: 0, padY: 0 };
    const cam1: Cam = { ...cam, devX: Math.floor(cam.devX / fit.s), devY: Math.floor(cam.devY / fit.s) }, raw = buildDrawList(scene, fit1, cam1, o.clock.now(), o.clock.stepMs), list = steadyUi(raw, cam1.devX - Math.floor(base.devX / fit.s), cam1.devY - Math.floor(base.devY / fit.s));
    if (art === null || artC === null || artG === null || main === null || look === null) return list.dueMs;
    const on = !look.wait && look.fits(w, h);
    /** QA must-fix 3: a drawn frame whose draw list, view, pan, lights, tile layers, loaded art and look state equal the last graded frame's reuses that image (no upload, no GL pass). */
    const sig = `${w}x${h}@${scene.tileW}x${scene.tileH}|${on}|${cam1.devX},${cam1.devY}|${images.size}|${JSON.stringify(view.lights ?? null)}|${JSON.stringify(list.cmds)}`;
    const world: DrawList = { ...list, cmds: list.cmds.filter((cmd) => cmd.band !== HUD_BAND) }, hud: DrawList = { cmds: list.cmds.filter((cmd) => cmd.band === HUD_BAND), dueMs: list.dueMs };
    const same = sig === graded && scene.ground === gradedOf?.ground && scene.above === gradedOf.above && !art.busy();
    sunStats.skips += same ? 1 : 0;
    /** EA r6: a frame that reuses the last image (no art redraw, upload or GL pass) has an undrawn frame's spare budget, so it may run one look stage too (Test redraws every frame while FX lights are live). */
    if (same && quiet(fit, scene)) {
      stats.rev += 1;
    }
    if (!same) {
      art.world(scene, stats.rev);
      const lights = view.lights;
      present(art, { ...fit1, devW: Math.max(w, artC.width), devH: Math.max(h, artC.height) }, world, clear, lights === undefined ? undefined : () => art.lights(lights, fit1, cam1));
      room = room.length >= w * h ? room : new Uint8Array(w * h);
      top = top.length === w * h ? top : room.subarray(0, w * h);
      const tops = (): void => sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing);
      /** r7 (QA F3): a plain frame keeps its sun pass for setup's "warm" stage, so the first graded frame runs no cold code. */
      prime = on ? prime : tops;
      const graded1 = on && (tops(), look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY, o.lighting ?? LIGHTING_DEFAULT));
      sunStats.passes += graded1 ? 1 : 0;
      [sunStats.bytes, sunStats.allocs] = [room.length * VIEW_B + artC.width * artC.height * ART_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
      if (!graded1) {
        present(hudPen, fit1, hud, clear);
      }
      graded = on && !graded1 ? "" : sig;
      gradedOf = scene;
      shown = graded1;
    }
    const ox = fit.padX - (cam.devX - cam1.devX * fit.s), oy = fit.padY - (cam.devY - cam1.devY * fit.s);
    if (!shown) {
      put("hidden", tf);
      boardKey = PLAIN;
      backend.beginFrame(fit, clear);
      main.drawImage(artC, 0, 0, w, h, ox, oy, w * fit.s, h * fit.s);
      backend.endFrame();
      return list.dueMs;
    }
    /** The pane at the board's top-left, in CSS px (k board px per CSS px): its graded view (its bottom-left w x h) lands where the plain picture would, the translate rounded in device px (then divided by the device pixel ratio) so the composited pane lands on whole device px (r7b, QA R3). */
    const k = fit.devW / (o.canvas.clientWidth || fit.devW), dpr = o.env.devicePixelRatio || k;
    const snap = (v: number): number => Math.round((v / k) * dpr) / dpr;
    put("visible", `translate(${snap(ox)}px, ${snap(oy - (look.cap.h - h) * fit.s)}px) scale(${fit.s / k})`);
    /** QA F4 (zoom steps): with no HUD the board stays clear whatever the view, so a scale step redraws nothing on it. */
    const key = hud.cmds.length === 0 ? "" : `${fit.devW}x${fit.devH}|${fit.padX},${fit.padY},${fit.artW}x${fit.artH}@${fit.s}|${ox},${oy}|${JSON.stringify(hud.cmds)}`;
    if (key === boardKey) return list.dueMs;
    boardKey = key;
    main.clearRect?.(0, 0, fit.devW, fit.devH);
    backend.beginFrame(fit, SEE_THROUGH);
    main.translate(ox, oy);
    main.scale(fit.s, fit.s);
    present(boardPen, fit1, hud, clear);
    backend.endFrame();
    return list.dueMs;
  };
  /** EA r6 (phone tables r5): the art canvas and the mask buffer only grow, to at least w x h (and the look's capacity) rounded up to capStep, in a frame that draws nothing; says whether they did. */
  const grow = (w: number, h: number): boolean => {
    const gw = Math.max(roundUp(w), look?.cap.w ?? NO_CAP), gh = Math.max(roundUp(h), look?.cap.h ?? NO_CAP);
    if (artC === null || (artC.width >= gw && artC.height >= gh)) return false;
    [artC.width, artC.height, graded] = [Math.max(artC.width, gw), Math.max(artC.height, gh), ""];
    room = new Uint8Array(artC.width * artC.height);
    top = room.subarray(0, top.length);
    return true;
  };
  /** Test open 2 (EA r5 ruling 1): they start at the look's capacity, so its first frame draws graded. */
  grow(1, 1);
  /** A frame that draws nothing sizes them for the pinch floor's view (that frame only), so look on or off a zoom step resizes nothing; else it runs at most one look stage (setup or regrow). */
  const floorOf = (fit: Fit, scene: RenderScene): Fit => fitView(fit.devW, fit.devH, Math.min(fit.s, o.sunFloorS?.() ?? fit.s), scene.tileW, scene.tileH);
  const stageOf = (v: Fit): boolean => artC !== null && artG !== null && look?.wait === true && look.ready(v, { art: artC, top: room, show: () => put("visible", tf), prime: () => prime() });
  const prep = (fit: Fit, scene: RenderScene): boolean => {
    const v = floorOf(fit, scene);
    /** r7: a lost context under a shown look asks for a draw, so the board's hole closes on the plain picture. */
    return (shown && look !== null && !look.fits(look.cap.w, look.cap.h)) || (!grow(v.artW + 1, v.artH + 1) && stageOf(v));
  };
  /** A reused frame runs a stage only once they hold the floor's view (sizing them would blank the image it shows). */
  const quiet = (fit: Fit, scene: RenderScene): boolean => {
    const v = floorOf(fit, scene);
    return artC !== null && artC.width > v.artW && artC.height > v.artH && stageOf(v);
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
    /** EA r5 rulings 1 and 2: while the look sets up, one stage runs in a frame that draws nothing (its whole budget spare, the plain picture still up; never Test's first frame or one that builds), sized for the pinch floor; the stage that finishes asks for a graded draw. */
    if (!needsDraw(prev, due, stamp) && !(drawn.busy() && (!drawn.stats.missing || drawn.stats.capped))) return void (stats.rev += prep(fit, current) ? 1 : 0);
    /** A view past them (past the pinch floor) skips this frame's draw: they grow, the last picture stays one frame, and the next frame draws. */
    if (art !== null && grow(fit.artW + 1, fit.artH + 1)) return;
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
      put("hidden", tf);
    },
  };
}
