import assert from "node:assert/strict";
import { test } from "node:test";
import { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type DrawCmd, type SunTables } from "../../../src/runtime/render/index.ts";

test("F3c-b: every constant of the r6b chain is named, with its r6b value (Law 12)", () => {
  assert.deepEqual(GLOW, { radius: 3.2, gain: 0.18, ink: [60, 36, -10], inkScale: 0.8 });
  assert.deepEqual(VIGNETTE, { cx: 6.5 / 12, cy: 5.4 / 11, rx: 6.5 / 12, ry: 6 / 11, from: 0.55, to: 1.15, dim: 0.2, ink: [6, -3, 12] });
  assert.deepEqual(WASH, { corner: 0.9, sx: 0.8, sy: 1.05, radius: 3.6, band: 0.5, bandAt: 0.6, bandWidth: 1.5, fade: 6.5, gain: 0.06, ink: [14, 8, -6] });
  assert.deepEqual(SHAFT, { dir: [0.8, 0.6], bands: [[0.7, 0.32, 0.5], [2.6, 0.42, 0.42], [4.3, 0.26, 0.3]], fade: 4.2, top: 0.64, gain: 1.05, ink: [30, 22, 4] });
  assert.deepEqual([SKY, BAYER, QUANT], [{ steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] }, [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], 65536]);
});

test("F3c-b: the output rounds half to even, then clamps", () => {
  assert.deepEqual([0.5, 1.5, 2.5, 3.5, 4.5, 2.4999].map(rint), [0, 2, 2, 4, 4, 2]);
  const t: SunTables = { w: 4, h: 1, m: Float64Array.from([1, 1, 2, 1]), o: Float64Array.from([0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0, 0, 0, -9, -9, -9]), flags: new Uint8Array(4) };
  const px = Uint8ClampedArray.from([2, 3, 4, 9, 2, 3, 4, 9, 200, 1, 0, 9, 3, 4, 5, 9]);
  sunApply(px, t, new Uint8Array(4));
  assert.deepEqual([...px], [2, 4, 4, 9, 2, 4, 4, 9, 255, 2, 0, 9, 0, 0, 0, 9]);
});

test("F3c-b: glow and wash sit at the view's top-left and the vignette scales with the view, whatever its size", () => {
  const wide = sunTables(384, 160, 32, 32, false), tall = sunTables(160, 384, 32, 32, false);
  assert.equal(wide.m[0], tall.m[0]);
  assert.deepEqual([...wide.o.subarray(0, 3)], [...tall.o.subarray(0, 3)]);
  const mid = (t: SunTables): number => t.m[Math.round(VIGNETTE.cy * t.h) * t.w + Math.round(VIGNETTE.cx * t.w)] ?? 0;
  const far = (t: SunTables): number => t.m[t.w * t.h - 1] ?? 0;
  assert.ok(far(wide) < mid(wide) && far(tall) < mid(tall), "the far corner is dimmed by the vignette");
});

test("F3c-b: the sky band is one tile tall, 8 steps of 16 - 2k Bayer sixteenths at 6/32, and off for the gate run", () => {
  const on = sunTables(64, 64, 32, 32, true), off = sunTables(64, 64, 32, 32, false), rows: number[] = [];
  for (let j = 0; j < 64; j += 4) rows.push(on.flags.subarray(j * 64, (j + 4) * 64).reduce((n, f) => n + (f >> 1), 0));
  assert.deepEqual(rows, [256, 224, 192, 160, 128, 96, 64, 32, 0, 0, 0, 0, 0, 0, 0, 0]);
  assert.equal(off.flags.reduce((n, f) => n + (f >> 1), 0), 0);
  const t: SunTables = { w: 1, h: 1, m: Float64Array.from([1]), o: new Float64Array(3), flags: Uint8Array.from([2]) }, px = Uint8ClampedArray.from([0, 0, 0, 255]);
  sunApply(px, t, new Uint8Array(1));
  assert.deepEqual([...px], [40, 44, 48, 255]);
});

test("F3c-b: the on-top mask comes from this frame's draw list, so a walking unit never takes a shaft stripe", () => {
  const w = 96, h = 64, t = sunTables(w, h, 32, 32, false), alpha = { w: 8, h: 8, data: new Uint8ClampedArray(256).fill(255) };
  const draw = (dx: number): DrawCmd => ({ band: "base", sheet: "u", sx: 0, sy: 0, sw: 8, sh: 8, dx, dy: 40, dw: 8, dh: 8, op: "normal", flipX: false });
  for (const dx of [10, 13, 17, 20]) {
    const top = new Uint8Array(w * h), lit = new Uint8ClampedArray(w * h * 4).fill(100), bare = new Uint8ClampedArray(lit), none = { ...t, flags: t.flags.map((f) => f & 2) };
    sunTop({ cmds: [draw(0), draw(dx), draw(20)], dueMs: Infinity, stand: [1] }, w, h, () => alpha, top, [0, 0, 90, h]);
    sunApply(lit, t, top);
    sunApply(bare, none, top);
    for (let y = 40; y < 48; y += 1) {
      for (let x = dx; x < Math.min(dx + 8, 20); x += 1) assert.equal(lit[(y * w + x) * 4], bare[(y * w + x) * 4] ?? -1, `unit px ${x},${y} at ${dx} took a shaft`);
    }
    assert.equal(top.reduce((n, v) => n + v, 0), 64 - Math.max(0, dx + 8 - 20) * 8 + 6 * h, "a tree drawn after the unit clears its pixels; the 6 columns off the map count as on top");
  }
  assert.ok(t.flags.some((f) => (f & 1) === 1), "the view has shaft cells to dodge");
});
