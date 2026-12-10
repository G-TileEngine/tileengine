import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock } from "../../../src/core/clock/index.ts";
import { createDriver, FIT_BUILD_SLICE_MS, LOOK_BYTES_MAX, SUN_DEFAULT, SUN_READ, VIEW_B, type DriverOptions, type HostEnv } from "../../../src/runtime/host/raf-driver.ts";
import { SUN_PACK_B, sunApply, sunApplyPacked, sunPackRows, sunPackStart, sunTables, sunTop, type DrawCmd, type RenderScene } from "../../../src/runtime/render/index.ts";
import { FakeCanvas } from "../canvas/fake-canvas.ts";

/** A sun driver on a fake board of w x h CSS px; run(n) draws n forced frames. */
const rig = (Canvas: typeof FakeCanvas, w: number, h: number, view: DriverOptions["view"], more: Partial<DriverOptions> & { dpr?: number; now?: () => number } = {}) => {
  const queue: ((ts: number) => void)[] = [], board = Object.assign(new Canvas(), { clientWidth: w, clientHeight: h });
  const env = { requestAnimationFrame: (cb: (ts: number) => void) => queue.push(cb), cancelAnimationFrame: () => undefined, devicePixelRatio: more.dpr ?? 1, document: { visibilityState: "visible", addEventListener: () => undefined, removeEventListener: () => undefined, createElement: () => new Canvas() }, OffscreenCanvas: Canvas, ...(more.now === undefined ? {} : { now: more.now }) } as unknown as HostEnv;
  const driver = createDriver({ sun: true, ...more, env, canvas: board, clock: createClock(), view, load: () => Promise.reject(new Error("none")) });
  let ts = 0;
  driver.start();
  const run = (n: number): void => {
    for (let i = 0; i < n; i += 1) queue.shift()?.((ts += 16, driver.touch(), ts));
  };
  return { driver, board, run };
};
const SCENE: RenderScene = { cols: 6, rows: 4, tileW: 16, tileH: 16, mapSeed: 1, ground: [], above: [], standing: [], overlays: [] };

test("F3c-b2: the driver's look defaults are named (Law 12)", () => {
  assert.deepEqual([SUN_DEFAULT, SUN_READ, LOOK_BYTES_MAX, VIEW_B, SUN_PACK_B, FIT_BUILD_SLICE_MS], [false, { willReadFrequently: true }, 8 * 2 ** 20, 9, 8, 4]);
});

test("F3c-b2: the look tables rebuild only when the view or tile size changes, never for a placement (QA 5)", () => {
  const sheet = { id: "s", columns: 1, fw: 8, fh: 8 };
  let scene = SCENE;
  const { driver, board, run } = rig(FakeCanvas, 96, 64, () => ({ scene, x: 0, y: 0, s: 1 }));
  run(3);
  for (let c = 0; c < 5; c += 1) {
    scene = { ...scene, standing: [...scene.standing, { kind: "object", sheet, c, r: 2 }] };
    run(2);
  }
  assert.equal(driver.sun.builds, 1, "ten placement frames, one build");
  board.clientWidth = 128;
  run(2);
  scene = { ...scene, tileW: 32, tileH: 32 };
  run(2);
  assert.equal(driver.sun.builds, 3);
  driver.dispose();
});

/** A fake canvas whose context also reads and writes pixels (FakeCanvas keeps 0xAARRGGBB words). */
class ReadCanvas extends FakeCanvas {
  static reads = 0;
  constructor(w?: number, h?: number) {
    super();
    this.width = w ?? this.width;
    this.height = h ?? this.height;
  }
  override getContext(id: "2d"): ReturnType<FakeCanvas["getContext"]> {
    const ctx = super.getContext(id), px = (): Uint32Array => this.px, w = (): number => this.width;
    const read = (x0: number, y0: number, cw: number, ch: number): { data: Uint8ClampedArray } => {
      ReadCanvas.reads += 1;
      const data = new Uint8ClampedArray(cw * ch * 4);
      for (let i = 0; i < cw * ch; i += 1) {
        const p = px()[(y0 + Math.floor(i / cw)) * w() + x0 + (i % cw)] ?? 0;
        data.set([(p >>> 16) & 255, (p >>> 8) & 255, p & 255, p >>> 24], i * 4);
      }
      return { data };
    };
    const write = (img: { data: Uint8ClampedArray }): void => {
      for (let i = 0; i * 4 < img.data.length; i += 1) px()[i] = (((img.data[i * 4 + 3] ?? 0) << 24) | ((img.data[i * 4] ?? 0) << 16) | ((img.data[i * 4 + 1] ?? 0) << 8) | (img.data[i * 4 + 2] ?? 0)) >>> 0;
    };
    return ctx === null ? null : Object.assign(ctx, { getImageData: read, putImageData: write, createImageData: (cw: number, ch: number) => ({ data: new Uint8ClampedArray(cw * ch * 4) }) });
  }
}

test("F3c-b2: the HUD band is drawn after the look, byte-identical with the look on and off; the world under it is graded (UX addendum 2)", () => {
  const ink = new Uint8ClampedArray(8 * 8 * 4).map((_, i) => [100, 150, 200, 255][i % 4] ?? 0), sheet = { id: "hud", columns: 1, fw: 8, fh: 8 };
  const scene: RenderScene = { ...SCENE, overlays: [{ band: "ui", sheet, x: 8, y: 8 }, { band: "flash", sheet, x: 40, y: 8 }] };
  const frame = (sun: boolean): Uint32Array => {
    const { driver, board, run } = rig(ReadCanvas, 96, 64, () => ({ scene, x: 0, y: 0, s: 1 }), { pixels: (id) => (id === "hud" ? { w: 8, h: 8, data: ink } : undefined), sun });
    run(3);
    driver.dispose();
    return board.px.slice();
  };
  const on = frame(true), off = frame(false), at = (px: Uint32Array, x: number, y: number): number => px[y * 96 + x] ?? 0;
  assert.equal(at(off, 10, 10), 0xff6496c8, "the HUD sprite as drawn");
  for (let y = 8; y < 16; y += 1) {
    for (let x = 8; x < 16; x += 1) assert.equal(at(on, x, y), at(off, x, y), `HUD px ${x},${y} is ungraded`);
  }
  assert.notEqual(at(on, 42, 10), at(off, 42, 10), "the same sprite in a world band is graded");
});

test("F3c-b2: kept look tables are reused while they fit LOOK_BYTES_MAX, so a return to a zoom level never rebuilds (QA must-fix 1)", () => {
  let s = 1;
  const { driver, run } = rig(FakeCanvas, 96, 64, () => ({ scene: SCENE, x: 0, y: 0, s }));
  const zoom = (to: number): number => (s = to, run(2), driver.sun.builds);
  assert.deepEqual([1, 2, 3, 2, 1, 3, 4, 1, 2].map(zoom), [1, 2, 3, 3, 3, 3, 4, 4, 4], "four small fits, each built once, then reused");
  assert.equal(driver.sun.bytes, [97 * 65, 49 * 33, 33 * 22, 25 * 17].reduce((n, px) => n + px * SUN_PACK_B, 49 * 33 * VIEW_B));
  driver.dispose();
});

/** A board whose own pixels are not kept (phone-sized boards in fake pixels would be slow). */
class QuietCanvas extends FakeCanvas {
  override getContext(id: "2d"): ReturnType<FakeCanvas["getContext"]> {
    const ctx = super.getContext(id);
    return ctx === null ? null : Object.assign(ctx, { drawImage: () => undefined, fillRect: () => undefined });
  }
}

test("F3c-b2: over LOOK_BYTES_MAX the least recently used fit leaves first, never the current one (QA must-fix 1)", () => {
  let s = 2;
  const { driver, run } = rig(QuietCanvas, 680, 680, () => ({ scene: SCENE, x: 0, y: 0, s }));
  const zoom = (to: number): number => (s = to, run(2), driver.sun.builds);
  assert.deepEqual([2, 3, 1, 3, 2].map(zoom), [1, 2, 3, 3, 4], "s 1's build evicts s 2 (least recently used), not s 3");
  assert.equal(driver.sun.bytes, (341 * 341 + 227 * 227 + 681 * 681) * SUN_PACK_B + 341 * 341 * VIEW_B);
  driver.dispose();
});

test("F3c-b2: at every zoom Test allows (pinch floor ceil(44 dpr / cell) to ceil(6 dpr)), 16 and 48 px cells on phone boards, the look stays within LOOK_BYTES_MAX (QA must-fix 1)", () => {
  for (const [w, h] of [[390, 664], [360, 800]] as const) {
    for (const cell of [16, 48]) {
      const dpr = 3, lo = Math.ceil((44 * dpr) / cell), hi = Math.ceil(6 * dpr), walk = [...Array(hi - lo + 1).keys()].map((k) => hi - k);
      let s = hi, most = 0;
      const { driver, run } = rig(QuietCanvas, w, h, () => ({ scene: { ...SCENE, cols: 40, rows: 60, tileW: cell, tileH: cell }, x: 0, y: 0, s }), { dpr });
      for (const to of [...walk, ...walk.reverse().slice(1)]) {
        const built = (s = to, run(1), driver.sun.builds);
        assert.equal((run(1), driver.sun.builds), built, `s ${to}: the current fit is kept`);
        assert.ok(driver.sun.bytes <= LOOK_BYTES_MAX, `${w}x${h} cell ${cell} s ${to}: ${driver.sun.bytes} B`);
        most = Math.max(most, driver.sun.bytes);
      }
      assert.ok(most >= (Math.floor((w * dpr) / lo) + 1) * (Math.floor((h * dpr) / lo) + 1) * (VIEW_B + SUN_PACK_B), "the floor's view and its tables were held");
      driver.dispose();
    }
  }
});

test("F3c-b2: a new fit's tables build over frames, at most FIT_BUILD_SLICE_MS plus one row each, the ungraded frame at boot and the last graded frame on a zoom showing meanwhile (QA must-fix 2)", () => {
  const ink = new Uint8ClampedArray(8 * 8 * 4).map((_, i) => [100, 150, 200, 255][i % 4] ?? 0), scene: RenderScene = { ...SCENE, overlays: [{ band: "flash", sheet: { id: "x", columns: 1, fw: 8, fh: 8 }, x: 40, y: 8 }] };
  let t = 0, s = 1;
  const make = (more: Partial<DriverOptions> & { now?: () => number }) => rig(ReadCanvas, 96, 64, () => ({ scene, x: 0, y: 0, s }), { pixels: () => ({ w: 8, h: 8, data: ink }), ...more });
  const sliced = make({ now: () => (t += 1) }), off = make({ sun: false }), whole = make({});
  [off, whole, sliced].forEach((r) => r.run(1));
  assert.deepEqual(sliced.board.px, off.board.px, "at boot the frame shows ungraded");
  let frames = 1;
  for (; sliced.driver.sun.builds === 0 && frames < 200; frames += 1) {
    assert.ok(sliced.driver.sun.sliceMs <= FIT_BUILD_SLICE_MS + 1, `slice ${sliced.driver.sun.sliceMs} ms`);
    sliced.run(1);
  }
  assert.ok(frames > 10, `${frames} frames`);
  whole.run(1);
  assert.deepEqual(sliced.board.px, whole.board.px, "the sliced tables grade as the whole build does");
  const graded = sliced.board.px.slice(), reads = ReadCanvas.reads;
  s = 2;
  sliced.run(3);
  assert.deepEqual([sliced.board.px, ReadCanvas.reads], [graded, reads], "on a zoom the last graded frame holds while the new fit builds");
  [sliced, off, whole].forEach((r) => r.driver.dispose());
});

test("F3c-b2: the packed tables (SUN_PACK_B bytes per art px), whole or sliced row by row, grade byte for byte as sunTables does (QA must-fix 1)", () => {
  const [w, h, cell] = [391, 665, 48], whole = sunPackStart(w, h, cell, cell, true), rows = sunPackStart(w, h, cell, cell, true);
  let seed = 7, slices = 1;
  const rnd = (): number => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31, a = new Uint8ClampedArray(w * h * 4).map(() => Math.floor(rnd() * 256)), b = a.slice(), top = new Uint8Array(w * h).map(() => (rnd() < 0.3 ? 1 : 0));
  sunPackRows(whole, () => false);
  for (; !sunPackRows(rows, () => true); slices += 1);
  assert.deepEqual([slices, rows.v.byteLength, rows.v], [h, w * h * SUN_PACK_B, whole.v], "row by row, one row per slice, as whole");
  sunApply(a, sunTables(w, h, cell, cell, true), top);
  sunApplyPacked(b, whole, top, new Float64Array(3));
  assert.ok(a.every((v, i) => v === b[i]), "the s 3 view of a 48 px cell on a 1170 x 1992 board");
});

test("F3c-b2: a drawn frame equal to the last graded one reuses its image: no read, no grade (QA must-fix 3)", () => {
  let scene = SCENE;
  const { driver, board, run } = rig(ReadCanvas, 96, 64, () => ({ scene, x: 0, y: 0, s: 1 }));
  const frames = (n: number): number => (run(n), ReadCanvas.reads);
  const first = frames(2), held = frames(5);
  assert.equal(held, first, "five forced redraws of the same frame read nothing");
  assert.ok(driver.sun.skips >= 5, `skips ${driver.sun.skips}`);
  const before = board.px.slice();
  frames(2);
  assert.deepEqual(board.px, before, "the reused image is the graded one");
  scene = { ...scene, overlays: [{ band: "flash", sheet: { id: "x", columns: 1, fw: 8, fh: 8 }, x: 8, y: 8 }] };
  assert.ok(frames(2) > held, "a changed draw list is read and graded again");
  driver.dispose();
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
