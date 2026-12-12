import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock } from "../../../src/core/clock/index.ts";
import { ART_B, CAP_B, createDriver, HUD_BAND, SUN_DEFAULT, SUN_SKY, VIEW_B, type DriverOptions, type HostEnv } from "../../../src/runtime/host/raf-driver.ts";
import { SUN_FS, SUN_GL, SUN_GL_FALLBACK, SUN_STAGES } from "../../../src/runtime/canvas/sun-gl.ts";
import { sunApply, sunTables, sunTop, type DrawCmd, type RenderScene } from "../../../src/runtime/render/index.ts";
import { FakeCanvas } from "../canvas/fake-canvas.ts";
type Mode = { gl: boolean; bits: number; link: boolean; polls: number; fence: boolean };
const OK: Mode = { gl: true, bits: 23, link: true, polls: 0, fence: true }, NAMES = ["TEXTURE_2D", "RGBA", "RGBA8", "R8", "RED", "UNSIGNED_BYTE", "NEAREST", "CLAMP_TO_EDGE", "TEXTURE_MIN_FILTER", "TEXTURE_MAG_FILTER", "TEXTURE_WRAP_S", "TEXTURE_WRAP_T", "UNPACK_ALIGNMENT", "UNPACK_COLORSPACE_CONVERSION_WEBGL", "NONE", "VERTEX_SHADER", "FRAGMENT_SHADER", "LINK_STATUS", "HIGH_FLOAT", "TRIANGLES", "SYNC_GPU_COMMANDS_COMPLETE", "SYNC_STATUS", "SIGNALED"];
/** Frames before the first graded one: Test's first frame (the plain picture), then one undrawn frame per stage (the fences signal at once unless the mode says not). */
const SETUP = SUN_STAGES.length + 1;
/** A fake WebGL2 whose one draw runs the JS reference (sunTables + sunApply) on what was uploaded, so the driver's wiring is checked in node; the real shader is checked against the same reference in Chrome (kit smoke). */
const fakeGl = (c: FakeCanvas, mode: Mode, log: GlLog): object | null => {
  log.canvas = c;
  if (!mode.gl) return null;
  const k: Record<string, number> = { ...Object.fromEntries(NAMES.map((n, i) => [n, i + 1])), TEXTURE0: 100 }, u: Record<string, number[]> = {}, tex: unknown[] = [];
  let unit = 0, polls = mode.polls, vp = [0, 0];
  const at = (name: string): number => (log.at[name] = log.frame);
  const live = (): boolean => (log.lost ? ((log.afterLost += 1), false) : true);
  return {
    ...k, getExtension: () => (mode.polls > 0 ? {} : null), getShaderPrecisionFormat: () => ({ precision: mode.bits }), isContextLost: () => log.lost,
    createShader: () => ({}), shaderSource: () => undefined, compileShader: (sh: object) => at(log.at.vs === undefined ? "vs" : "fs") && sh, createProgram: () => ({}), attachShader: () => undefined, linkProgram: () => at("link"), useProgram: () => undefined, flush: () => undefined, fenceSync: () => ({}), getSyncParameter: () => (mode.fence ? k.SIGNALED : 0),
    getProgramParameter: (_: object, n: number) => (n === k.LINK_STATUS ? (at("check"), mode.link) : (polls -= 1) < 0),
    getUniformLocation: (_: object, name: string) => name, uniform1i: (at: string, v: number) => (u[at] = [v]), uniform2f: (at: string, a: number, b: number) => (u[at] = [a, b]),
    createTexture: () => ((log.textures += 1), {}), bindTexture: () => undefined, texParameteri: () => undefined, pixelStorei: () => undefined, viewport: (_x: number, _y: number, w: number, h: number) => (vp = [w, h]), texStorage2D: () => at("alloc"),
    activeTexture: (v: number) => (unit = v - (k.TEXTURE0 ?? 0)),
    texSubImage2D: (...a: unknown[]) => live() && ((tex[unit] = a[8]), unit === 0 ? (log.uploads += 1) : log.masks.push(a[8] as Uint8Array)),
    drawArrays: () => {
      if (!live() || vp[0] === 1) return at("warm");
      const src = tex[0] as FakeCanvas, [w = 0, h = 0] = u.view ?? [], [tw, th] = u.tile ?? [], rgba = new Uint8ClampedArray(w * h * 4), p = (i: number): number => src.px[Math.floor(i / w) * src.width + (i % w)] ?? 0;
      for (let i = 0; i < w * h; i += 1) rgba.set([(p(i) >>> 16) & 255, (p(i) >>> 8) & 255, p(i) & 255, 255], i * 4);
      sunApply(rgba, sunTables(w, h, tw ?? 1, th ?? 1, u.sky?.[0] === 1), tex[1] as Uint8Array);
      assert.deepEqual(vp, [w, h], "the viewport is the view");
      for (let i = 0; i < w * h; i += 1) c.px[(c.height - h + Math.floor(i / w)) * c.width + (i % w)] = ((255 << 24) | ((rgba[i * 4] ?? 0) << 16) | ((rgba[i * 4 + 1] ?? 0) << 8) | (rgba[i * 4 + 2] ?? 0)) >>> 0;
      log.draws += 1;
    },
  };
};
type GlLog = { canvas?: FakeCanvas; mode: Mode; draws: number; uploads: number; textures: number; masks: Uint8Array[]; lost: boolean; afterLost: number; frame: number; at: Record<string, number> };
const glLog = (mode: Mode = OK): GlLog => ({ mode, draws: 0, uploads: 0, textures: 0, masks: [], lost: false, afterLost: 0, frame: 0, at: {} });

/** A sun driver on a fake board of w x h CSS px whose canvases also answer "webgl2" with the fake GL; run(n) runs n frames (forced draws unless touch is false), and open() is the next Test open in the same page. */
const rig = (w: number, h: number, view: DriverOptions["view"], more: Partial<DriverOptions> & { log?: GlLog; warn?: (m: string) => void } = {}) => {
  const log = more.log ?? glLog();
  class Canvas extends FakeCanvas {
    constructor(w?: number, h?: number) {
      super();
      [this.width, this.height] = [w ?? this.width, h ?? this.height];
    }
    override getContext(id: "2d"): ReturnType<FakeCanvas["getContext"]> {
      if ((id as string) === SUN_GL.context) return fakeGl(this, log.mode, log) as ReturnType<FakeCanvas["getContext"]>;
      const ctx = super.getContext(id), px = (): Uint32Array => this.px;
      const put = (img: { data: Uint8ClampedArray }): void => img.data.forEach((_, i) => (i % 4 === 0 ? (px()[i / 4] = (((img.data[i + 3] ?? 0) << 24) | ((img.data[i] ?? 0) << 16) | ((img.data[i + 1] ?? 0) << 8) | (img.data[i + 2] ?? 0)) >>> 0) : 0));
      return ctx === null ? null : Object.assign(ctx, { putImageData: put, createImageData: (cw: number, ch: number) => ({ data: new Uint8ClampedArray(cw * ch * 4) }) });
    }
  }
  const queue: ((ts: number) => void)[] = [], board = Object.assign(new Canvas(), { clientWidth: w, clientHeight: h });
  const env = { requestAnimationFrame: (cb: (ts: number) => void) => queue.push(cb), cancelAnimationFrame: () => undefined, devicePixelRatio: 1, document: { visibilityState: "visible", addEventListener: () => undefined, removeEventListener: () => undefined, createElement: () => new Canvas() }, OffscreenCanvas: Canvas, ...(more.warn === undefined ? {} : { warn: more.warn }) } as unknown as HostEnv;
  const make = (): ReturnType<typeof createDriver> => createDriver({ sun: true, ...more, env, canvas: board, clock: createClock(), view, load: () => Promise.reject(new Error("none")) });
  let driver = make(), ts = (driver.start(), 0);
  const run = (n: number, touch = true): Uint32Array => {
    for (let i = 0; i < n; i += 1) queue.shift()?.((ts += 16, (log.frame += 1), touch ? driver.touch() : undefined, ts));
    return board.px.slice();
  };
  const open = (): void => ((queue.length = 0), driver.dispose(), (driver = make()), driver.start());
  return { get driver() { return driver; }, board, run, log, open };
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
  assert.deepEqual([r.driver.sun.passes, r.driver.sun.bytes], [r.log.draws, 97 * 65 * VIEW_B + 128 * 128 * (ART_B + CAP_B)]);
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
  assert.deepEqual([r.run(SETUP + 2, false), r.run(SUN_GL.linkWaitFrames - 1, false), r.log.draws], [off, off, 0], "parallel compile, fences never signalled: ungraded until done, then until settle's linkWaitFrames (N3: bounded)");
  const graded = r.run(5, false), gl = r.log.canvas;
  assert.ok(r.log.draws > 0 && gl !== undefined);
  [r.log.lost] = [true, gl.fire("webglcontextlost")];
  assert.deepEqual([r.run(5), r.log.afterLost, said], [off, 0, [`sunny look ${SUN_GL_FALLBACK}: context lost`]]);
  [r.log.lost] = [false, gl.fire("webglcontextrestored")];
  assert.deepEqual([r.run(SETUP + SUN_GL.linkWaitFrames + 2, false), said.length], [graded, 1], "restored (set up again, no forced redraw): graded, nothing more said");
  r.driver.dispose();
});
test("F3c-b2: a drawn frame equal to the last graded one reuses its image: no upload, no GL pass (QA must-fix 3); the next Test open in the same page takes over the one look (EA r5 ruling 1)", () => {
  let scene = HUDDED;
  const r = rig(96, 64, () => ({ scene, x: 0, y: 0, s: 1 }), { pixels }), first = r.run(SETUP + 2, false), uploads = r.log.uploads;
  assert.deepEqual([r.run(5), r.log.uploads, r.log.draws], [first, uploads, uploads], "five forced redraws: same image, nothing uploaded or drawn");
  assert.ok(r.driver.sun.skips >= 5);
  scene = { ...scene, overlays: [...scene.overlays, { band: "flash", sheet: SHEET, x: 24, y: 24 }] };
  r.run(2);
  assert.ok(r.log.uploads > uploads, "a changed draw list is uploaded and graded again");
  const at = { ...r.log.at }, textures = r.log.textures, graded = r.run(1);
  assert.deepEqual([(r.open(), r.run(1, false)), r.log.at, r.log.textures, r.driver.sun.passes], [graded, at, textures, 1], "Test open 2: setup 0, the same GL objects, graded from its first frame");
  r.driver.dispose();
});
test("F3c-b2 r5: named defaults (Law 12), a highp shader; setup runs one stage per frame that draws nothing, the plain picture shown untouched until the last (V1); a zoom step reallocates and resizes nothing (Law 13, N1)", () => {
  assert.deepEqual([SUN_DEFAULT, SUN_SKY, VIEW_B, ART_B, CAP_B, HUD_BAND, SUN_GL_FALLBACK, SUN_GL.context, SUN_GL.highpBits, SUN_GL.capStep, SUN_GL.linkWaitFrames], [false, true, 1, 4, 9, "ui", "ungraded", "webgl2", 23, 64, 30]);
  assert.deepEqual(SUN_FS.split("\n").slice(0, 3), ["#version 300 es", "precision highp float;", "precision highp int;"]);
  let s = 3, n = 0;
  const still: RenderScene = { ...SCENE, overlays: [{ band: "flash", sheet: SHEET, x: 0, y: 8 }] }, r = rig(96, 64, () => ({ scene: r.log.draws === 0 ? still : { ...SCENE, overlays: [{ band: "flash", sheet: SHEET, x: 8 * (n++ % 4), y: 8 }] }, x: 0, y: 0, s }), { sunFloorS: () => 1 });
  const plain = r.run(1, false);
  for (let i = 1; i < SETUP; i += 1) assert.deepEqual([r.run(1, false), r.log.draws, r.driver.stats.draws], [plain, 0, 1], `setup frame ${i + 1}: the plain picture, not drawn again`);
  assert.deepEqual(r.log.at, { vs: 3, fs: 4, link: 5, check: 7, alloc: 8, warm: 9 }, "nothing in the first frame; then context, vs, fs, link, the wait, check, alloc, warm-up and settle each in its own undrawn frame");
  assert.equal((r.run(1, false), r.log.draws), 1, "graded from the frame after setup");
  for (const to of [3, 1, 2, 3, 1, 2]) {
    const n0 = r.log.masks.length;
    s = to;
    r.run(3);
    const w = Math.floor(96 / to) + 1, h = Math.floor(64 / to) + 1, last = r.log.masks.at(-1);
    assert.deepEqual([last?.length, r.driver.sun.bytes, r.log.canvas?.width, r.log.canvas?.height], [w * h, w * h * VIEW_B + 128 * 128 * (ART_B + CAP_B), 128, 128], `s ${to}: the art canvas keeps the GL capacity`);
    assert.ok(r.log.masks.length >= n0 + 2 && r.log.masks.slice(n0).every((m) => m === last), "one buffer while the view holds");
  }
  assert.deepEqual([r.log.textures, r.driver.sun.allocs], [2, 1], "the GL canvas and two textures made once, for the pinch floor's view");
  r.driver.dispose();
  const g = rig(96, 64, () => ({ scene: SCENE, x: 0, y: 0, s: [2, 1, 3][Math.min(2, Math.floor(g.log.frame / (SETUP + 2)))] ?? 1 }));
  g.run(3 * (SETUP + 2), false);
  assert.deepEqual([g.log.textures, g.driver.sun.allocs, g.log.canvas?.width], [4, 2, 128], "no floor given: s 2, then 1, then 3: a larger view grows the capacity once and it never shrinks");
  g.driver.dispose();
});
test("F3c-b2: the on-top mask refills one reused Set, never holding more than this list's standing cmds (QA's F3c-b1 note)", () => {
  const draw = (dx: number): DrawCmd => ({ band: "base", sheet: "u", sx: 0, sy: 0, sw: 4, sh: 4, dx, dy: 0, dw: 4, dh: 4, op: "normal", flipX: false });
  const out = new Uint8Array(24 * 4), stand = new Set([0, 2, 4]);
  sunTop({ cmds: [draw(0), draw(4), draw(8), draw(12), draw(16)], dueMs: Infinity, stand: [1, 3] }, 24, 4, () => undefined, out, [0, 0, 20, 4], stand);
  assert.deepEqual([...stand], [1, 3], "the last frame's marks are gone");
  assert.deepEqual([...out.subarray(0, 24)], [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1], "stands 1 and 3 on top, base 2 and 4 cleared, off-map 1");
  sunTop({ cmds: [draw(0)], dueMs: Infinity }, 24, 4, () => undefined, out, [0, 0, 20, 4], stand);
  assert.equal(stand.size, 0, "a list with no standing cmds empties it");
});
