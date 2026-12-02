import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { arange, at } from "../../tools/art-bake/blocks.ts";
import { bush } from "../../tools/art-bake/recipes/bush.ts";
import { defaultRng } from "../../tools/art-bake/rng.ts";
import { canvasSprite, colourise, newCanvas, stamp, stampAt } from "../../tools/art-bake/sprite.ts";
import { BUSH } from "../../tools/art-bake/stamps.ts";
import { stepOf } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art1c1.py: the frozen B r6b Python (b-r3/style_b3.py bush3).
const sha = (rgba: Uint8Array): string => createHash("sha256").update(rgba).digest("hex");

test("ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  const b32 = bakeOne("bush", 32);
  const b48 = bakeOne("bush", 48);
  assert.deepEqual([b32.sprite.w, b32.sprite.h, b32.sprite.foot, b32.sha256], [31, 24, [16, 20], "3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe"]);
  assert.deepEqual([b48.sprite.w, b48.sprite.h, b48.sprite.foot, b48.sha256], [47, 36, [23, 31], "71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766"]);
  assert.equal(sha(colourise(bush(32, 4).sprite)), "6293dad905b85df09fcacb2ab9d76dbcb19c2b628f0ff498970b3c337aceeda0");
  assert.equal(sha(colourise(bush(48, 4).sprite)), "46a069afd19698fbf3e1387d1660f2a57e25589829250d9ede95e0f0cb0fe49d");
});

test("ART1c1 seeded draws: defaultRng gives numpy's default_rng(seed) values for random() and integers(n), and refuses a seed or bound it can't match (law 12)", () => {
  const r = defaultRng(1);
  assert.deepEqual([r.random(), r.random(), r.random()], [0.5118216247002567, 0.9504636963259353, 0.14415961271963373]);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(() => r.integers(4)), [3, 3, 0, 1, 3, 1]);
  assert.equal(r.random(), 0.8277025938204418);
  const q = defaultRng(901);
  assert.deepEqual([0, 1, 2].map(() => [q.integers(2), q.random()]), [[1, 0.9366345823660002], [1, 0.35191666360541063], [0, 0.5860323659127303]]);
  assert.equal(defaultRng(0).integers(3), 2);
  const one = defaultRng(1);
  assert.deepEqual([one.integers(1), one.random()], [0, 0.5118216247002567]);
  assert.throws(() => defaultRng(-1), /rng seed must be a whole number from 0 to 4294967295/);
  assert.throws(() => defaultRng(2 ** 32), /rng seed must be a whole number from 0 to 4294967295/);
  assert.throws(() => defaultRng(1).integers(0), /integers\(0\) needs a whole number from 1 to 4294967295/);
  assert.deepEqual(arange(-16, 16.01, 6.2), [-16, -9.8, -3.6000000000000014, 2.599999999999998, 8.799999999999997, 14.999999999999996]);
});

test("ART1c1 stamps: the B r3 bush grids byte for byte, each digit shifted and clamped onto the material's ramp as a locked step", () => {
  assert.equal(createHash("sha256").update(JSON.stringify({ BUSH: { 32: BUSH[32], 48: BUSH[48] } })).digest("hex"), "23c35b55043b695f32cd220cac9d355c814bb458bcbc014fc43a0ae3b2e3bc5c");
  const c = newCanvas(3, 2, 0, 0, 1);
  stamp(c, -1, 0, ["0.48", "9..."], "leaf", false, 1);
  assert.deepEqual([c.mat, c.step], [[null, "leaf", "leaf", null, null, null], [-1, 5, 8, -1, -1, -1]]);
  stamp(c, 0, 1, ["13"], "leaf", true, 0);
  assert.deepEqual(c.step.slice(3), [3, 1, -1]);
  assert.deepEqual([...colourise(canvasSprite(c)).subarray(4, 8)], [...stepOf("leaf", 5), 255]);
  stampAt(c, 1.5, 1, ["7"], "fence", false, 0);
  assert.deepEqual([c.mat[1], c.step[1], c.step[4]], ["fence", 5, 1]);
  assert.throws(() => stamp(c, 0, 0, ["a"], "leaf", false, 0), /stamp pixel "a" is not a digit or "\."/);
  assert.throws(() => stampAt(c, 0, 0, [], "leaf", false, 0), /index 0 is outside a list of 0/);
});

test("ART1c1 contact shadow, scale and law 12: the bush's shape in base px from the foot (x right, y down) and its k as the Python returns them, and no new ?? default in tools/art-bake", () => {
  assert.deepEqual([bakeOne("bush", 32).k, bakeOne("bush", 48).k], [1.2, 1.7999999999999998]);
  assert.deepEqual([bakeOne("bush", 32).shadow, bush(48, 4).shadow], [[["e", 4, -1.5, 10, 3.8]], [["e", 4, -1.5, 10, 3.8]]]);
  assert.throws(() => at([7n], 1), /index 1 is outside a list of 1/);
  const dir = join(import.meta.dirname, "../../tools/art-bake");
  const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).sort();
  const defaults = files.flatMap((f) => readFileSync(join(dir, f), "utf8").split("\n").filter((l) => l.includes("??")).map((l) => `${f}: ${l.trim()}`));
  assert.deepEqual(defaults, [
    'bake.ts: const outDir = process.argv[2] ?? fileURLToPath(new URL("./out", import.meta.url));',
    "sprite.ts: const m = grid.mat[y * grid.w + x] ?? null;",
    "sprite.ts: step[i] = Math.min(Math.max(grid.step[y * grid.w + x] ?? 0, 0), top);",
    "sprite.ts: if ((s.mat[i] ?? null) !== null) continue;",
    "sprite.ts: const nb = s.mat[ny * s.w + nx] ?? null;",
    "sprite.ts: const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? 0)) + (rimAt(s, i) ? PALETTE.rim : 0);",
    "sprite.ts: const m = s.mat[i] ?? null;",
    "sprite.ts: const name = m ?? edge[i] ?? null;",
  ]);
});
