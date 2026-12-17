import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock } from "../../../src/core/clock/index.ts";
import { ART_B, CAP_B, createDriver, HUD_BAND, SUN_DEFAULT, SUN_SKY, VIEW_B, type DriverOptions, type HostEnv, type SunPane } from "../../../src/runtime/host/raf-driver.ts";
import { SUN_FS, SUN_GL, SUN_GL_FALLBACK, SUN_STAGES } from "../../../src/runtime/canvas/sun-gl.ts";
import { sunApply, sunTables, sunTop, type DrawCmd, type RenderScene } from "../../../src/runtime/render/index.ts";
import { FakeCanvas } from "../canvas/fake-canvas.ts";
type Mode = { gl: boolean; bits: number; link: boolean; polls: number; fence: boolean };
const OK: Mode = { gl: true, bits: 23, link: true, polls: 0, fence: true }, NAMES = ["TEXTURE_2D", "RGBA", "RGBA8", "R8", "RED", "UNSIGNED_BYTE", "NEAREST", "CLAMP_TO_EDGE", "TEXTURE_MIN_FILTER", "TEXTURE_MAG_FILTER", "TEXTURE_WRAP_S", "TEXTURE_WRAP_T", "UNPACK_ALIGNMENT", "UNPACK_COLORSPACE_CONVERSION_WEBGL", "NONE", "VERTEX_SHADER", "FRAGMENT_SHADER", "LINK_STATUS", "HIGH_FLOAT", "TRIANGLES", "SYNC_GPU_COMMANDS_COMPLETE", "SYNC_STATUS", "SIGNALED", "COLOR_BUFFER_BIT"];
/** Frames before the first graded one: Test's first frame (the plain picture), the art canvas sized (r6), then one undrawn frame per stage (the fences signal at once unless the mode says not). */
const SETUP = SUN_STAGES.length + 2;
/** A fake WebGL2 whose one draw runs the JS reference (sunTables + sunApply) on what was uploaded, so the driver's wiring is checked in node; the real shader is checked against the same reference in Chrome (kit smoke). */
const fakeGl = (c: FakeCanvas, mode: Mode, log: GlLog): object | null => {
  log.canvas = c;
  if (!mode.gl) return null;
  const k: Record<string, number> = { ...Object.fromEntries(NAMES.map((n, i) => [n, i + 1])), TEXTURE0: 100 }, u: Record<string, number[]> = {}, tex: unknown[] = [];
  let unit = 0, polls = mode.polls, vp = [0, 0], wiped = false;
  const at = (name: string): number => (log.at[name] = log.frame);
  const live = (): boolean => (log.lost ? ((log.afterLost += 1), false) : true);
  /** r7: every GL call is logged by frame (a reused frame makes none). */
  const counted = (gl: Record<string, unknown>): object => Object.fromEntries(Object.entries(gl).map(([n, v]) => [n, typeof v === "function" ? (...a: unknown[]) => (log.glf.push(log.frame), (v as (...b: unknown[]) => unknown)(...a)) : v]));
  return counted({
    ...k, clearColor: () => undefined, clear: () => ((wiped = true), c.px.fill(0)), getExtension: () => (mode.polls > 0 ? {} : null), getShaderPrecisionFormat: () => ({ precision: mode.bits }), isContextLost: () => log.lost,
    createShader: () => ({}), shaderSource: () => undefined, compileShader: (sh: object) => at(log.at.vs === undefined ? "vs" : "fs") && sh, createProgram: () => ({}), attachShader: () => undefined, linkProgram: () => at("link"), useProgram: () => undefined, flush: () => undefined, fenceSync: () => (log.fences.push(log.frame), {}), getSyncParameter: () => (mode.fence ? k.SIGNALED : 0),
    getProgramParameter: (_: object, n: number) => (n === k.LINK_STATUS ? (at("check"), mode.link) : (polls -= 1) < 0),
    getUniformLocation: (_: object, name: string) => name, uniform1i: (at: string, v: number) => (u[at] = [v]), uniform2f: (at: string, a: number, b: number) => (u[at] = [a, b]),
    createTexture: () => ((log.textures += 1), {}), deleteTexture: () => undefined, bindTexture: () => undefined, texParameteri: () => undefined, pixelStorei: () => undefined, viewport: (_x: number, _y: number, w: number, h: number) => (vp = [w, h]), texStorage2D: () => (log.allocs.push(log.frame), at(unit === 0 ? "art" : "mask")),
    activeTexture: (v: number) => (unit = v - (k.TEXTURE0 ?? 0)),
    texSubImage2D: (...a: unknown[]) => live() && ((tex[unit] = a[8]), unit === 0 ? log.ups.push([a[4] as number, a[5] as number, log.frame]) : log.masks.push(a[8] as Uint8Array)),
    drawArrays: () => {
      /** r7: setup's "warm" draws without a clear first (apply clears, then draws). */
      if (!live()) return;
      if (!wiped) return void (log.warms.push([...vp, (tex[1] as Uint8Array | undefined)?.some((v) => v > 0) === true ? 1 : 0]), at("warm"));
      wiped = false;
      const src = tex[0] as FakeCanvas, [w = 0, h = 0] = u.view ?? [], [tw, th] = u.tile ?? [], rgba = new Uint8ClampedArray(w * h * 4), p = (i: number): number => src.px[Math.floor(i / w) * src.width + (i % w)] ?? 0;
      for (let i = 0; i < w * h; i += 1) rgba.set([(p(i) >>> 16) & 255, (p(i) >>> 8) & 255, p(i) & 255, 255], i * 4);
      sunApply(rgba, sunTables(w, h, tw ?? 1, th ?? 1, u.sky?.[0] === 1), tex[1] as Uint8Array);
      assert.deepEqual(vp, [w, h], "the viewport is the view");
      for (let i = 0; i < w * h; i += 1) c.px[(c.height - h + Math.floor(i / w)) * c.width + (i % w)] = ((255 << 24) | ((rgba[i * 4] ?? 0) << 16) | ((rgba[i * 4 + 1] ?? 0) << 8) | (rgba[i * 4 + 2] ?? 0)) >>> 0;
      log.draws += 1;
    },
  });
};
/** r6: `ups` art uploads (w, h, frame), `fences`, `allocs` (texStorage2D) and `sized` (any canvas resized) by frame, `drawn` the frames the driver drew. */
type GlLog = { canvas?: FakeCanvas; mode: Mode; draws: number; ups: [number, number, number][]; textures: number; masks: Uint8Array[]; lost: boolean; afterLost: number; frame: number; at: Record<string, number>; fences: number[]; allocs: number[]; sized: number[]; drawn: number[]; backs: number[]; glf: number[]; warms: number[][]; reads: number[] };
const glLog = (mode: Mode = OK): GlLog => ({ mode, draws: 0, ups: [], textures: 0, masks: [], lost: false, afterLost: 0, frame: 0, at: {}, fences: [], allocs: [], sized: [], drawn: [], backs: [], glf: [], warms: [], reads: [] });

/** Each 2D context's own drawImage, kept so a second getContext of the same canvas wraps it once. */
type Draw = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number) => void;
const raw = new WeakMap<object, Draw>();
/** A sun driver on a fake board of w x h CSS px whose canvases also answer "webgl2" with the fake GL; run(n) runs n frames (forced draws unless touch is false), and open() is the next Test open in the same page. */
const rig = (w: number, h: number, view: DriverOptions["view"], more: Partial<DriverOptions> & { log?: GlLog; warn?: (m: string) => void; dpr?: number } = {}) => {
  const log = more.log ?? glLog();
  class Canvas extends FakeCanvas {
    constructor(w?: number, h?: number) {
      super();
      [this.width, this.height] = [w ?? this.width, h ?? this.height];
    }
    override get width(): number { return super.width; }
    override set width(v: number) { super.width = (log.sized.push(log.frame), v); }
    override getContext(id: "2d"): ReturnType<FakeCanvas["getContext"]> {
      if ((id as string) === SUN_GL.context) return fakeGl(this, log.mode, log) as ReturnType<FakeCanvas["getContext"]>;
      const ctx = super.getContext(id), px = (): Uint32Array => this.px, draw = ctx === null ? undefined : (raw.get(ctx) ?? (ctx.drawImage.bind(ctx) as Draw));
      const put = (img: { data: Uint8ClampedArray }): void => img.data.forEach((_, i) => (i % 4 === 0 ? (px()[i / 4] = (((img.data[i + 3] ?? 0) << 24) | ((img.data[i] ?? 0) << 16) | ((img.data[i + 1] ?? 0) << 8) | (img.data[i + 2] ?? 0)) >>> 0) : 0));
      const back = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void => ((img === log.canvas ? log.backs.push(log.frame) : 0), draw?.(img, sx, sy, sw, sh, dx, dy, dw, dh));
      if (ctx !== null && draw !== undefined) {
        raw.set(ctx, draw);
      }
      const hole = (x: number, y: number, cw: number, ch: number): void => (this.log.push({ smoothing: false, op: "clear" }), px().forEach((_, i) => (i % this.width >= x && i % this.width < x + cw && Math.floor(i / this.width) >= y && Math.floor(i / this.width) < y + ch ? (px()[i] = 0) : 0)));
      /** r7: a see-through fill draws nothing (the fake's colours are all opaque). */
      const fill = ctx?.fillRect.bind(ctx), see = (x: number, y: number, cw: number, ch: number): void => (ctx?.fillStyle === "rgba(0, 0, 0, 0)" ? undefined : fill?.(x, y, cw, ch));
      return ctx === null ? null : Object.assign(ctx, { putImageData: put, drawImage: back, clearRect: hole, fillRect: see, createImageData: (cw: number, ch: number) => ({ data: new Uint8ClampedArray(cw * ch * 4) }), getImageData: (x: number, y: number, cw: number, ch: number) => (log.reads.push(log.frame), { data: Uint8ClampedArray.from({ length: cw * ch * 4 }, (_, i) => ((px()[(y + Math.floor(i / 4 / cw)) * this.width + x + (Math.floor(i / 4) % cw)] ?? 0) >>> ([16, 8, 0, 24][i % 4] ?? 0)) & 255) }) });
    }
  }
  const queue: ((ts: number) => void)[] = [], board = Object.assign(new Canvas(), { clientWidth: w, clientHeight: h });
  const env = { requestAnimationFrame: (cb: (ts: number) => void) => queue.push(cb), cancelAnimationFrame: () => undefined, devicePixelRatio: more.dpr ?? 1, document: { visibilityState: "visible", addEventListener: () => undefined, removeEventListener: () => undefined, createElement: () => new Canvas() }, OffscreenCanvas: Canvas, ...(more.warn === undefined ? {} : { warn: more.warn }) } as unknown as HostEnv;
  /** r7: the page's one GL pane; `screen` is what shows: the board, and the pane (if visible, by its transform) through the board's clear px. */
  const pane = Object.assign(new Canvas(), { style: { visibility: "", transform: "" } });
  const screen = (): Uint32Array => board.px.map((p, i) => {
    const [tx = 0, ty = 0, k = 1] = (pane.style.transform.match(/-?[\d.]+/g) ?? []).map(Number), x = Math.floor((i % board.width - tx) / k), y = Math.floor((Math.floor(i / board.width) - ty) / k);
    return p >>> 24 !== 0 || pane.style.visibility !== "visible" || x < 0 || y < 0 || x >= pane.width ? p : (pane.px[y * pane.width + x] ?? 0);
  });
  const make = (): ReturnType<typeof createDriver> => createDriver({ sun: true, sunPane: pane as unknown as SunPane, load: () => Promise.reject(new Error("none")), ...more, env, canvas: board, clock: createClock(), view });
  let driver = make(), ts = (driver.start(), 0);
  const run = (n: number, touch = true): Uint32Array => {
    for (let i = 0; i < n; i += 1) {
      const d0 = driver.stats.draws;
      queue.shift()?.((ts += 16, (log.frame += 1), touch ? driver.touch() : undefined, ts));
      log.drawn.push(...(driver.stats.draws > d0 ? [log.frame] : []));
    }
    return screen();
  };
  const open = (): void => ((queue.length = 0), driver.dispose(), (driver = make()), driver.start());
  return { get driver() { return driver; }, board, pane, run, log, open };
};
const SCENE: RenderScene = { cols: 6, rows: 4, tileW: 16, tileH: 16, mapSeed: 1, ground: [], above: [], standing: [], overlays: [] };
const INK = new Uint8ClampedArray(8 * 8 * 4).map((_, i) => [100, 150, 200, 255][i % 4] ?? 0), SHEET = { id: "hud", columns: 1, fw: 8, fh: 8 };
const HUDDED: RenderScene = { ...SCENE, overlays: [{ band: HUD_BAND, sheet: SHEET, x: 8, y: 8 }, { band: "flash", sheet: SHEET, x: 40, y: 8 }] };
const pixels = (): { w: number; h: number; data: Uint8ClampedArray } => ({ w: 8, h: 8, data: INK });
/** The look-off frame of `scene` on a 96 x 64 board at s 1 (the ungraded art view's visible part). */
const offFrame = (scene: RenderScene): Uint32Array => {
  const r = rig(96, 64, () => ({ scene, x: 0, y: 0, s: 1 }), { pixels, sun: false }), px = r.run(3);
  return (r.driver.dispose(), px);
};
/** The JS reference on the look-off frame: the 97 x 65 art view (one px past each edge, black), the mask 1 off the map. */
const reference = (off: Uint32Array, sky: boolean): Uint32Array => {
  const [w, h] = [97, 65], rgba = new Uint8ClampedArray(w * h * 4), top = new Uint8Array(w * h).map((_, i) => (i % w >= 96 || i >= 64 * w ? 1 : 0)), out = new Uint32Array(96 * 64);
  for (let i = 0; i < w * h; i += 1) rgba.set(i % w < 96 && i < 64 * w ? [((off[Math.floor(i / w) * 96 + (i % w)] ?? 0) >>> 16) & 255, ((off[Math.floor(i / w) * 96 + (i % w)] ?? 0) >>> 8) & 255, (off[Math.floor(i / w) * 96 + (i % w)] ?? 0) & 255, 255] : [0, 0, 0, 255], i * 4);
  sunApply(rgba, sunTables(w, h, 16, 16, sky), top);
  out.forEach((_, i) => (out[i] = ((255 << 24) | ((rgba[(Math.floor(i / 96) * w + (i % 96)) * 4] ?? 0) << 16) | ((rgba[(Math.floor(i / 96) * w + (i % 96)) * 4 + 1] ?? 0) << 8) | (rgba[(Math.floor(i / 96) * w + (i % 96)) * 4 + 2] ?? 0)) >>> 0));
  return out;
};
const inHud = (i: number): boolean => i % 96 >= 8 && i % 96 < 16 && i >= 8 * 96 && i < 16 * 96;
test("F3c-b2: one GL pass grades the world exactly as the JS reference does, once; the HUD is drawn after it, ungraded (UX addendum 2)", () => {
  const off = offFrame(HUDDED), ref = reference(offFrame({ ...HUDDED, overlays: HUDDED.overlays.filter((o) => o.band !== HUD_BAND) }), SUN_SKY), r = rig(96, 64, () => ({ scene: HUDDED, x: 0, y: 0, s: 1 }), { pixels }), on = r.run(SETUP + 2, false);
  assert.equal(off[10 * 96 + 10], 0xff6496c8, "the HUD sprite as drawn");
  on.forEach((p, i) => assert.equal(p, inHud(i) ? off[i] : ref[i], `px ${i % 96},${Math.floor(i / 96)}: ${inHud(i) ? "the HUD, ungraded" : "the world, graded once"}`));
  assert.deepEqual([r.driver.sun.passes, r.driver.sun.bytes], [r.log.draws, 128 * 128 * (VIEW_B + ART_B + CAP_B)]);
  r.driver.dispose();
});
test("F3c-b2: without WebGL2, without highp or with a failed link the frame draws ungraded, and the fallback is said once", () => {
  const off = offFrame(HUDDED);
  for (const [mode, why] of [[{ ...OK, gl: false }, "no WebGL2"], [{ ...OK, bits: 10 }, "no highp float"], [{ ...OK, link: false }, "shader link"]] as const) {
    const said: string[] = [], r = rig(96, 64, () => ({ scene: HUDDED, x: 0, y: 0, s: 1 }), { pixels, log: glLog(mode), warn: (m) => said.push(m) });
    assert.deepEqual([r.run(SETUP + 4, false), r.driver.sun.passes, r.log.draws, said], [off, 0, 0, [`sunny look ${SUN_GL_FALLBACK}: ${why}`]]);
    r.driver.dispose();
  }
});
test("F3c-b2: a lost context draws ungraded with no GL call until it is restored; a compile still running draws ungraded too", () => {
  const off = offFrame(HUDDED), said: string[] = [], r = rig(96, 64, () => ({ scene: HUDDED, x: 0, y: 0, s: 1 }), { pixels, log: glLog({ ...OK, polls: 3, fence: false }), warn: (m) => said.push(m) });
  let k = 0;
  for (; r.log.draws === 0 && k < SETUP + 7 * SUN_GL.linkWaitFrames; k += 1) {
    const px = r.run(1, false);
    assert.ok(r.log.draws > 0 || px.every((p, i) => p === off[i]), `frame ${k + 1}: ungraded`);
  }
  assert.ok(k > SETUP + 5 * (SUN_GL.linkWaitFrames - 1), `parallel compile, fences never signalled: each GPU stage waited out the last one's fence (r6, r7: size fences only a regrow), bounded (N3): ${k} frames`);
  const graded = r.run(1, false), gl = r.log.canvas;
  assert.ok(r.log.draws > 0 && gl !== undefined);
  [r.log.lost] = [true, gl.fire("webglcontextlost")];
  assert.deepEqual([r.run(5), r.log.afterLost, said], [off, 0, [`sunny look ${SUN_GL_FALLBACK}: context lost`]]);
  [r.log.lost] = [false, gl.fire("webglcontextrestored")];
  assert.deepEqual([r.run(SETUP + 7 * SUN_GL.linkWaitFrames, false), said.length], [graded, 1], "restored (set up again, no forced redraw): graded, nothing more said");
  r.driver.dispose();
});
test("F3c-b2: a drawn frame equal to the last graded one reuses its image: no upload, no GL pass (QA must-fix 3); the next Test open in the same page takes over the one look (EA r5 ruling 1)", () => {
  let scene = HUDDED;
  const r = rig(96, 64, () => ({ scene, x: 0, y: 0, s: 1 }), { pixels }), first = r.run(SETUP + 2, false), uploads = r.log.ups.length;
  assert.deepEqual([r.run(5), r.log.ups.length, r.log.draws], [first, uploads, uploads - 1], "five forced redraws: same image, nothing uploaded or drawn (the warm-up's one upload aside)");
  assert.ok(r.driver.sun.skips >= 5);
  scene = { ...scene, overlays: [...scene.overlays, { band: "flash", sheet: SHEET, x: 24, y: 24 }] };
  r.run(2);
  assert.ok(r.log.ups.length > uploads, "a changed draw list is uploaded and graded again");
  const at = { ...r.log.at }, textures = r.log.textures, graded = r.run(1);
  assert.deepEqual([(r.open(), r.run(1, false)), r.log.at, r.log.textures, r.driver.sun.passes], [graded, at, textures, 1], "Test open 2: setup 0, the same GL objects, graded from its first frame");
  r.driver.dispose();
});
test("F3c-b2 r6: named defaults (Law 12), a highp shader; setup runs one stage per frame that draws nothing, one GPU piece each behind the last one's fence, the warm-up uploading the full view, the plain picture shown untouched until the last (V1); a zoom step reallocates and resizes nothing (Law 13, N1)", () => {
  assert.deepEqual([SUN_DEFAULT, SUN_SKY, VIEW_B, ART_B, CAP_B, HUD_BAND, SUN_GL_FALLBACK, SUN_GL.context, SUN_GL.highpBits, SUN_GL.capStep, SUN_GL.linkWaitFrames, SUN_GL.growPx], [false, true, 1, 4, 9, "ui", "ungraded", "webgl2", 23, 64, 30, 2 ** 18]);
  assert.deepEqual(SUN_FS.split("\n").slice(0, 3), ["#version 300 es", "precision highp float;", "precision highp int;"]);
  let s = 3, n = 0;
  const still: RenderScene = { ...SCENE, overlays: [{ band: "flash", sheet: SHEET, x: 0, y: 8 }] }, r = rig(96, 64, () => ({ scene: r.log.draws === 0 ? still : { ...SCENE, overlays: [{ band: "flash", sheet: SHEET, x: 8 * (n++ % 4), y: 8 }] }, x: 0, y: 0, s }), { sunFloorS: () => 1 });
  const plain = r.run(1, false);
  for (let i = 1; i < SETUP; i += 1) assert.deepEqual([r.run(1, false), r.log.draws, r.driver.stats.draws], [plain, 0, 1], `setup frame ${i + 1}: the plain picture, not drawn again`);
  assert.deepEqual(r.log.at, { vs: 4, fs: 5, link: 6, check: 8, art: 10, mask: 11, warm: 13 }, "nothing in the first frame; the art canvas sized; then context, vs, fs, link, the wait, check, size, art, mask, upload, warm-up, show and settle each in its own undrawn frame");
  assert.deepEqual([r.log.fences, r.log.allocs, r.log.ups, r.log.masks.length, r.log.backs, r.log.sized.filter((f) => f > 2)], [[6, 10, 11, 12, 13, 14], [10, 11], [[97, 65, 12]], 1, [], [3]], "r7: a fence after the link and each GPU stage; one texture a frame; the first full uploads (art and mask) of the pinch floor's view in their own frame; the GL pane sized once, before its context, in the context's frame (size then has nothing to do), never copied onto a 2D canvas");
  assert.equal((r.run(1, false), r.log.draws), 1, "graded from the frame after setup");
  const buffer = r.log.masks.at(-1)?.buffer;
  for (const to of [3, 1, 2, 3, 1, 2]) {
    const n0 = r.log.masks.length;
    s = to;
    r.run(3);
    const w = Math.floor(96 / to) + 1, h = Math.floor(64 / to) + 1, last = r.log.masks.at(-1);
    assert.deepEqual([last?.length, r.driver.sun.bytes, r.log.canvas?.width, r.log.canvas?.height], [w * h, 128 * 128 * (VIEW_B + ART_B + CAP_B), 128, 128], `s ${to}: the art canvas and mask buffer keep the GL capacity`);
    assert.ok(r.log.masks.length >= n0 + 2 && r.log.masks.slice(n0).every((m) => m === last) && last?.buffer === buffer, "one view while the view holds, of the one mask buffer (r6: no zoom step makes another)");
  }
  assert.deepEqual([r.log.textures, r.driver.sun.allocs], [2, 1], "the GL canvas and two textures made once, for the pinch floor's view");
  r.driver.dispose();
});
test("F3c-b2s (QA r5, ?cell=48 zoom steps): a view past the capacity regrows it once, straight to growPx px, in frames that draw nothing (the plain picture meanwhile); no drawn frame makes a texture or sizes a canvas", () => {
  const g = rig(96, 64, () => ({ scene: SCENE, x: 0, y: 0, s: [2, 1, 3][Math.min(2, Math.floor(g.log.frame / (SETUP + 2)))] ?? 1 }));
  g.run(3 * (SETUP + 2), false);
  assert.deepEqual([g.log.textures, g.driver.sun.allocs, g.log.canvas?.width, g.log.canvas?.height], [4, 2, 640, 448], "no floor given: s 2, then 1, then 3: a larger view regrows the capacity once, straight to growPx px of its shape, and it never shrinks");
  assert.deepEqual([g.log.allocs.filter((f) => g.log.drawn.includes(f)), g.log.sized.filter((f) => f > 1 && g.log.drawn.includes(f))], [[], []], "no texture made and no canvas sized in a drawn frame");
  g.driver.dispose();
});
test("F3c-b2s (r6 smoke): a page that redraws every frame unchanged (a new scene object each frame, as Test's FX lights make) still sets up and regrows, one stage in each reused frame, and grades", () => {
  const e = rig(96, 64, () => ({ scene: { ...SCENE }, x: 0, y: 0, s: e.log.frame > 3 * SETUP ? 1 : 2 }));
  e.run(3 * SETUP, false);
  const p0 = e.driver.sun.passes;
  assert.deepEqual([e.driver.stats.draws, p0 > 0, e.log.textures], [3 * SETUP, true, 2], "every frame drawn, set up in the reused ones, then graded");
  e.run(3 * SETUP, false);
  assert.deepEqual([e.log.textures, e.driver.sun.passes > p0, e.log.allocs.length], [4, true, 4], "past the capacity: regrown once in reused frames, then graded again");
  e.driver.dispose();
});
test("F3c-b2s (QA r5, zoom steps with the look off): forced redraws through s 1, 3, 2 never resize the art canvas, sized once for the pinch floor's view in a frame that draws nothing", () => {
  const o = rig(96, 64, () => ({ scene: SCENE, x: 0, y: 0, s: [1, 3, 2, 1, 3][Math.floor(o.log.frame / 4) % 5] ?? 1 }), { log: glLog({ ...OK, gl: false }), sunFloorS: () => 1 });
  o.run(40);
  assert.deepEqual([o.log.sized.filter((f) => f > 2), o.driver.stats.draws > 30], [[3], true], "no canvas sized after the first two frames but the GL pane, once, in the frame that asked for its context (r7)");
  o.driver.dispose();
});
test("F3c-b2: the on-top mask refills one reused Set, never holding more than this list's standing cmds (QA's F3c-b1 note)", () => {
  const draw = (dx: number): DrawCmd => ({ band: "base", sheet: "u", sx: 0, sy: 0, sw: 4, sh: 4, dx, dy: 0, dw: 4, dh: 4, op: "normal", flipX: false });
  const out = new Uint8Array(24 * 4), stand = new Set([0, 2, 4]);
  sunTop({ cmds: [draw(0), draw(4), draw(8), draw(12), draw(16)], dueMs: Infinity, stand: [1, 3] }, 24, 4, () => undefined, out, [0, 0, 20, 4], stand);
  assert.deepEqual([...stand], [1, 3], "the last frame's marks are gone");
  assert.deepEqual([...out.subarray(0, 24)], [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1], "stands 1 and 3 on top, base 2 and 4 cleared, off-map 1");
  sunTop({ cmds: [draw(0)], dueMs: Infinity }, 24, 4, () => undefined, out, [0, 0, 20, 4], stand);
  assert.equal(stand.size, 0, "a list with no standing cmds empties it");
  sunTop({ cmds: [], dueMs: Infinity }, 24, 4, () => undefined, out, [2.5, 1, 30, 3], stand);
  assert.deepEqual([...out], [...out].map((_, i) => (i % 24 < 2.5 || Math.floor(i / 24) < 1 || Math.floor(i / 24) >= 3 ? 1 : 0)), "r6: the row fill marks off the map exactly as the per-px rule (a map edge between px, a map past the view)");
});
test("F3c-b2 r7 (phone tables r6, WebView): the GL pane shows the graded view under the board's hole, never copied onto a 2D canvas; a reused frame makes no GL call and redraws nothing; the board stays whole until the first graded frame and closes again on a lost context", () => {
  const r = rig(96, 64, () => ({ scene: HUDDED, x: 0, y: 0, s: 1 }), { pixels }), whole = (): boolean => r.board.px.every((p) => p >>> 24 !== 0);
  for (let i = 0; i < SETUP; i += 1) assert.ok((r.run(1, false), whole() && r.log.draws === 0), `setup frame ${i + 1}: the board whole (the plain picture), the pane under it`);
  assert.equal(r.pane.style.visibility, "visible", "shown by the show stage, still under the plain picture");
  assert.deepEqual(r.log.warms, [[97, 65, 1]], "QA F3: the warm-up draws the whole floor view (art px + 1) and runs the last plain frame's sun pass (the mask the warm draw reads is filled), so the first graded frame runs nothing cold");
  r.run(1, false);
  assert.deepEqual([r.log.draws, whole(), r.board.px.filter((p) => p >>> 24 !== 0).length, r.pane.style.transform], [1, false, 64, "translate(0px, -63px) scale(1)"], "graded: the board keeps the HUD band only, the pane's bottom-left view placed over the hole");
  const gl = r.log.glf.length, ink = r.board.log.length, drawn = r.driver.stats.draws;
  r.run(5);
  assert.deepEqual([r.log.glf.length, r.board.log.length, r.driver.stats.draws - drawn, r.log.backs, [SUN_GL.attrs.alpha, SUN_GL.attrs.premultipliedAlpha, SUN_GL.attrs.preserveDrawingBuffer]], [gl, ink, 5, [], [true, true, false]], "five reused frames: no GL call, no board draw; no frame ever drew the pane onto a 2D canvas; the pane clear outside its view, nothing preserved");
  [r.log.lost] = [true, r.pane.fire("webglcontextlost")];
  r.run(2, false);
  assert.deepEqual([whole(), r.pane.style.visibility], [true, "hidden"], "lost: the next frame redraws the plain picture over the whole board, the pane hidden");
  r.driver.dispose();
});
test("F3c-b2 r7 (QA F4, zoom steps): with no HUD band the board over the shown pane stays clear whatever the view, so a scale step draws nothing on it", () => {
  let s = 1;
  const r = rig(96, 64, () => ({ scene: SCENE, x: 0, y: 0, s }), { pixels });
  r.run(SETUP + 1, false);
  const ink = r.board.log.length, draws = r.log.draws;
  s = 2;
  r.run(1, false);
  assert.deepEqual([r.log.draws - draws, r.board.log.length - ink, r.board.px.some((p) => p >>> 24 !== 0)], [1, 0, false], "the step grades anew on the pane; the board: no call, no ink");
  r.driver.dispose();
});
test("F3c-b2s r7b (QA R3): the pane's translate is rounded in device px (then divided by the device pixel ratio), so the composited pane lands on whole device px at any pan, ratio or board size", () => {
  for (const [dpr, cssW] of [[3, 96], [2.8125, 96.4]] as const) {
    let x = 0;
    const r = rig(cssW, 64, () => ({ scene: SCENE, x, y: 0, s: 3 }), { pixels, dpr });
    r.run(SETUP + 1, false);
    for (x of [0, 0.25, 0.5, 0.75, 1.5]) {
      r.run(1, false);
      assert.deepEqual((r.pane.style.transform.match(/-?[\d.]+/g) ?? []).slice(0, 2).map((v) => Math.abs(Number(v) * dpr - Math.round(Number(v) * dpr)) < 1e-6), [true, true], `dpr ${dpr}, pan +${x}: translate ${r.pane.style.transform} is whole device px`);
    }
    r.driver.dispose();
  }
});
test("F4b0 (QA F1): with the host's alpha the on-top mask reads alpha(id), never the loaded sheet (no getImageData in any frame); without it the driver reads the sheet back once, to the same mask", async () => {
  const sheet = new FakeCanvas(), scene: RenderScene = { ...SCENE, standing: [{ kind: "unit", sheet: { id: "u", columns: 1, fw: 16, fh: 16 }, c: 1, r: 1 }] }, asked: string[] = [];
  [sheet.width, sheet.height] = [16, 16];
  sheet.px.forEach((_, i) => (sheet.px[i] = i % 16 < 8 ? 0xff336699 : 0));
  const alpha = (id: string): { w: number; h: number; data: Uint8ClampedArray } => (asked.push(id), { w: 16, h: 16, data: Uint8ClampedArray.from({ length: 16 * 16 * 4 }, (_, i) => (i / 4) % 16 < 8 ? 255 : 0) });
  const mask = async (more: Partial<DriverOptions>): Promise<[Uint8Array | undefined, number[]]> => {
    const r = rig(96, 64, () => ({ scene, x: 0, y: 0, s: 1 }), { load: () => Promise.resolve(sheet), ...more });
    for (let i = 0; i < SETUP + 3; i += 1) await new Promise((ok) => setImmediate(ok, r.run(1, false)));
    return (r.driver.dispose(), [r.log.masks.at(-1), r.log.reads]);
  };
  const [given, none] = await mask({ alpha }), [read, once] = await mask({});
  assert.deepEqual([none, asked.includes("u"), once.length], [[], true, 1], "alpha given: asked for u, nothing read back; omitted: the sheet read back once");
  assert.ok(given !== undefined && read !== undefined && given.some((v, i) => v === 1 && i % 97 < 96 && i < 64 * 97) && given.every((v, i) => v === read[i]), "the unit is on top in the mask, the same either way");
});
