import assert from "node:assert/strict";
import { test } from "node:test";
import { COLOUR_LINT_DELTA_E_MIN, CVD_SAFE_SWATCHES, cvdPairVerdict, deltaE00, simulateCvd, simulateCvdPixels, type CvdRgb, type Lab } from "../../src/art/index.ts";

const hex = (h: string): CvdRgb => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const near = (got: number, want: number): void => {
  assert.equal(got.toFixed(4), want.toFixed(4));
};
const SHARMA: readonly (readonly [Lab, Lab, number])[] = [
  [[50.0000, 2.6772, -79.7751], [50.0000, 0.0000, -82.7485], 2.0425],
  [[50.0000, 3.1571, -77.2803], [50.0000, 0.0000, -82.7485], 2.8615],
  [[50.0000, 2.8361, -74.0200], [50.0000, 0.0000, -82.7485], 3.4412],
  [[50.0000, -1.3802, -84.2814], [50.0000, 0.0000, -82.7485], 1.0000],
  [[50.0000, -1.1848, -84.8006], [50.0000, 0.0000, -82.7485], 1.0000],
  [[50.0000, -0.9009, -85.5211], [50.0000, 0.0000, -82.7485], 1.0000],
  [[50.0000, 0.0000, 0.0000], [50.0000, -1.0000, 2.0000], 2.3669],
  [[50.0000, -1.0000, 2.0000], [50.0000, 0.0000, 0.0000], 2.3669],
  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0009], 7.1792],
  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0010], 7.1792],
  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0011], 7.2195],
  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0012], 7.2195],
  [[50.0000, -0.0010, 2.4900], [50.0000, 0.0009, -2.4900], 4.8045],
  [[50.0000, -0.0010, 2.4900], [50.0000, 0.0010, -2.4900], 4.8045],
  [[50.0000, -0.0010, 2.4900], [50.0000, 0.0011, -2.4900], 4.7461],
  [[50.0000, 2.5000, 0.0000], [50.0000, 0.0000, -2.5000], 4.3065],
  [[50.0000, 2.5000, 0.0000], [73.0000, 25.0000, -18.0000], 27.1492],
  [[50.0000, 2.5000, 0.0000], [61.0000, -5.0000, 29.0000], 22.8977],
  [[50.0000, 2.5000, 0.0000], [56.0000, -27.0000, -3.0000], 31.9030],
  [[50.0000, 2.5000, 0.0000], [58.0000, 24.0000, 15.0000], 19.4535],
  [[50.0000, 2.5000, 0.0000], [50.0000, 3.1736, 0.5854], 1.0000],
  [[50.0000, 2.5000, 0.0000], [50.0000, 3.2972, 0.0000], 1.0000],
  [[50.0000, 2.5000, 0.0000], [50.0000, 1.8634, 0.5757], 1.0000],
  [[50.0000, 2.5000, 0.0000], [50.0000, 3.2592, 0.3350], 1.0000],
  [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644],
  [[63.0109, -31.0961, -5.8663], [62.8187, -29.7946, -4.0864], 1.2630],
  [[61.2901, 3.7196, -5.3901], [61.4292, 2.2480, -4.9620], 1.8731],
  [[35.0831, -44.1164, 3.7933], [35.0232, -40.0716, 1.5901], 1.8645],
  [[22.7233, 20.0904, -46.6940], [23.0331, 14.9730, -42.5619], 2.0373],
  [[36.4612, 47.8580, 18.3852], [36.2715, 50.5065, 21.2231], 1.4146],
  [[90.8027, -2.0831, 1.4410], [91.1528, -1.6435, 0.0447], 1.4441],
  [[90.9257, -0.5406, -0.9208], [88.6381, -0.8985, -0.7239], 1.5381],
  [[6.7747, -0.2908, -2.4247], [5.8714, -0.0985, -2.2286], 0.6377],
  [[2.0776, 0.0795, -1.1350], [0.9033, -0.0636, -0.5514], 0.9082],
];

test("A4-1 deltaE00 matches all 34 Sharma pairs to 4 decimals", () => {
  assert.equal(SHARMA.length, 34);
  for (const row of SHARMA) {
    near(deltaE00(row[0], row[1]), row[2]);
  }
});

test("A4-1 deltaE00 is symmetric and zero for equal colours", () => {
  const a: Lab = [50, 2.5, 0], b: Lab = [73, 25, -18];
  assert.equal(deltaE00(a, b), deltaE00(b, a));
  assert.equal(deltaE00(a, a), 0);
});

test("A4-1 Normal mockup pairs match the four published Normal deltaE00 values", () => {
  const pairs: readonly (readonly [string, string, number])[] = [["#3EAA4E", "#CC343A", 70.6], ["#1F6FD6", "#F09618", 57.8], ["#6A3FD1", "#F2C230", 76.6], ["#1D2B53", "#F4EFE2", 74.7]];
  for (const pair of pairs) {
    assert.equal(cvdPairVerdict(hex(pair[0]), hex(pair[1])).deltaE00.normal.toFixed(1), pair[2].toFixed(1));
  }
});

test("A4-1 white, black and greys stay neutral under every simulation", () => {
  const greys: readonly CvdRgb[] = [[255, 255, 255], [0, 0, 0], [128, 128, 128], [64, 64, 64]];
  for (const grey of greys) {
    for (const mode of ["protanopia", "deuteranopia", "tritanopia"] as const) {
      const sim = simulateCvd(grey, mode);
      assert.ok(Math.abs(sim[0] - sim[1]) <= 1 && Math.abs(sim[1] - sim[2]) <= 1, mode);
    }
  }
});

test("A4-1 ally and enemy warn under deuteranopia, and a shape cue does not change the level", () => {
  const ally = hex("#3EAA4E"), enemy = hex("#CC343A");
  const warn = cvdPairVerdict(ally, enemy);
  assert.equal(warn.level, "warn");
  assert.deepEqual(warn.deltaE00, { normal: 70.6, protanopia: 30.6, deuteranopia: 9.4, tritanopia: 68.3 });
  assert.deepEqual(warn.lowest, { mode: "deuteranopia", value: 9.4 });
  assert.equal(warn.limit, COLOUR_LINT_DELTA_E_MIN);
  assert.ok(warn.deltaE00.deuteranopia < COLOUR_LINT_DELTA_E_MIN);
  const cued = cvdPairVerdict(ally, enemy, true);
  assert.equal(cued.level, "warn");
  assert.equal(cued.shapeCue, true);
});

test("A4-1 all three safe swatches pass in Normal and all three simulations", () => {
  assert.equal(CVD_SAFE_SWATCHES.length, 3);
  assert.equal(Object.isFrozen(CVD_SAFE_SWATCHES), true);
  for (const swatch of CVD_SAFE_SWATCHES) {
    assert.equal(Object.isFrozen(swatch), true);
    assert.equal(swatch.ally, swatch.ally.toLowerCase());
    assert.equal(swatch.enemy, swatch.enemy.toLowerCase());
    const verdict = cvdPairVerdict(hex(swatch.ally), hex(swatch.enemy));
    assert.equal(verdict.level, "pass", swatch.allyName);
    assert.ok(verdict.lowest.value >= COLOUR_LINT_DELTA_E_MIN, swatch.allyName);
  }
});

test("A4-1 simulateCvdPixels keeps alpha, does not mutate input, and rejects bad buffers", () => {
  const rgba = new Uint8Array([62, 170, 78, 200, 204, 52, 58, 0]);
  const before = Uint8Array.from(rgba);
  const out = simulateCvdPixels({ w: 2, h: 1, rgba }, "deuteranopia");
  assert.deepEqual([...rgba], [...before]);
  assert.notEqual(out.rgba, rgba);
  assert.equal(out.rgba[3], 200);
  assert.equal(out.rgba[7], 0);
  assert.deepEqual([...out.rgba.slice(0, 3)], [...simulateCvd([62, 170, 78], "deuteranopia")]);
  assert.deepEqual([...out.rgba.slice(4, 7)], [...simulateCvd([204, 52, 58], "deuteranopia")]);
  assert.throws(() => simulateCvdPixels({ w: 0, h: 1, rgba }, "protanopia"), RangeError);
  assert.throws(() => simulateCvdPixels({ w: 257, h: 1, rgba: new Uint8Array(257 * 4) }, "protanopia"), RangeError);
  assert.throws(() => simulateCvdPixels({ w: 2, h: 1, rgba: new Uint8Array(4) }, "protanopia"), RangeError);
  assert.throws(() => simulateCvd([1, 2] as unknown as CvdRgb, "protanopia"), RangeError);
  assert.throws(() => simulateCvd([0, 0, 0], "nope" as never), RangeError);
});

test("A4-1 pinned simulated outputs from the linear Vienot 1999 matrices", () => {
  assert.deepEqual([...simulateCvd(hex("#3EAA4E"), "deuteranopia")], [149, 149, 82]);
  assert.deepEqual([...simulateCvd(hex("#CC343A"), "deuteranopia")], [124, 124, 48]);
  assert.deepEqual([...simulateCvd(hex("#1F6FD6"), "protanopia")], [105, 105, 214]);
  assert.deepEqual([...simulateCvd([255, 255, 255], "tritanopia")], [255, 255, 255]);
});
