import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { NO_OP, SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, bakeRecipe, bakeRecipeInspect, ramp, type ArtRecipe, type SelOutGrid } from "../../src/art/index.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const MOSS = JSON.parse(readFileSync(root + "data/recipes/moss-crate@1.json", "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO = 0, ONE = 1, AUTO = -1;
const NO_RGB: readonly number[] = [], NO_CELL: Cell = { mat: null, step: ZERO, op: NO_OP };
type Cell = { mat: string | null; step: number; op: number; role?: string };
type Made = { g: SelOutGrid; roles: (string | undefined)[] };
type ShadeRow = readonly (readonly number[] | undefined)[];
const fill = (mat: string, step: number, op: number): Cell => ({ mat, step, op });
/** Builds a pre-outline grid from rows of cells. A locked step paints its ramp colour; step -1 paints the colour given in shade. */
function grid(rows: readonly (readonly Cell[])[], shade?: readonly ShadeRow[]): Made {
  const h = rows.length, w = rows[ZERO]?.length ?? ZERO, n = w * h;
  const rgba = new Uint8Array(n * STRIDE), mat: (string | null)[] = [], step: number[] = [], opIndex = new Int16Array(n), roles: (string | undefined)[] = [];
  for (let p = ZERO; p < n; p++) {
    const c = rows[Math.floor(p / w)]?.[p % w] ?? NO_CELL;
    mat.push(c.mat);
    step.push(c.step);
    opIndex[p] = c.op;
    if (c.mat === null) {
      continue;
    }
    const col = c.step >= ZERO ? ramp(c.mat)[c.step] ?? NO_RGB : shade?.[Math.floor(p / w)]?.[p % w] ?? NO_RGB;
    rgba.set([col[ZERO] ?? ZERO, col[ONE] ?? ZERO, col[2] ?? ZERO, OPAQUE], p * STRIDE);
    if (c.role !== undefined) {
      roles[c.op] = c.role;
    }
  }
  return { g: { w, h, rgba, mat, step, opIndex }, roles };
}
const colourAt = (rgba: Uint8Array, w: number, x: number, y: number): string => [...rgba.slice((y * w + x) * STRIDE, (y * w + x) * STRIDE + ALPHA)].join(",");
const stepColour = (m: string, s: number): string => (ramp(m)[s] ?? NO_RGB).join(",");
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
test("A1-1h moss-crate bakes unchanged and the sel-out defaults match the architecture", () => {
  for (const tile of [32, 48]) {
    const plain = bakeRecipe(MOSS, undefined, 11, tile), seen = bakeRecipeInspect(MOSS, undefined, 11, tile);
    assert.ok(plain.ok);
    assert.ok(seen.ok);
    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
  }
  const moss = bakeRecipe(MOSS, undefined, 11, 32);
  assert.ok(moss.ok);
  assert.equal(sha(moss.baked.rgba), MOSS_SHA);
  assert.equal(SEL_OUT_DEFAULTS.seloutSteps, ONE);
  assert.equal(SEL_OUT_DEFAULTS.aoSteps, ONE);
  assert.equal(SEL_OUT_DEFAULTS.aoRadius, ONE);
  assert.equal(SEL_OUT_DEFAULTS.aoMaxRadius, 2);
});
test("A1-1h sel-out darkens only the back part's touching pixel by exactly one ramp step", () => {
  const B = (s: number): Cell => fill("crate", s, ZERO), F = (s: number): Cell => fill("iron", s, ONE);
  const made = grid([[B(4), B(4), B(3), F(2), F(2)], [B(4), B(4), B(ZERO), F(2), F(2)], [B(4), B(4), B(4), B(4), B(4)]]);
  const before = made.g.rgba.slice(), out = applySelOut(made.g);
  assert.deepEqual(made.g.rgba, before);
  assert.equal(out.seloutPixels, 4);
  assert.equal(colourAt(out.rgba, 5, 2, ZERO), stepColour("crate", 2));
  assert.equal(colourAt(out.rgba, 5, 2, ONE), stepColour("crate", ZERO));
  assert.equal(colourAt(out.rgba, 5, 3, ZERO), stepColour("iron", 2));
  assert.equal(colourAt(out.rgba, 5, ONE, ZERO), stepColour("crate", 4));
  assert.equal(colourAt(out.rgba, 5, ZERO, 2), stepColour("crate", 4));
  assert.deepEqual(out.step, [4, 4, 2, 2, 2, 4, 4, ZERO, 2, 2, 4, 4, 4, 3, 3]);
  assert.notEqual(colourAt(out.rgba, 5, 2, ONE), "0,0,0");
  const two = applySelOut(made.g, { steps: 2 });
  assert.equal(colourAt(two.rgba, 5, 2, ZERO), stepColour("crate", ONE));
});
test("A1-1h same-material neighbours of different ops stay untouched unless the roles differ", () => {
  const made = grid([[fill("crate", 4, ZERO), fill("crate", 3, ONE), fill("leaf", 5, 2)]]);
  const same = applySelOut(made.g);
  assert.equal(same.seloutPixels, ONE);
  assert.equal(colourAt(same.rgba, 3, ZERO, ZERO), stepColour("crate", 4));
  assert.equal(colourAt(same.rgba, 3, ONE, ZERO), stepColour("crate", 2));
  const roles = grid([[{ ...fill("crate", 4, ZERO), role: "body" }, { ...fill("crate", 3, ONE), role: "trim" }, fill("leaf", 5, 2)]]);
  const diff = applySelOut(roles.g, { roles: roles.roles });
  assert.equal(diff.seloutPixels, 2);
  assert.equal(colourAt(diff.rgba, 3, ZERO, ZERO), stepColour("crate", 3));
  const noRoles = applySelOut(roles.g);
  assert.equal(noRoles.seloutPixels, ONE);
});
test("A1-1h contact AO fades with distance and clamps the radius to 0..2", () => {
  const B = (): Cell => fill("crate", 4, ZERO), F = (): Cell => fill("iron", 2, ONE);
  const made = grid([[B(), B(), B(), B(), F(), F()]]);
  const r1 = applyContactAo(made.g);
  assert.deepEqual(r1.step, [4, 4, 4, 3, 2, 2]);
  assert.equal(r1.aoPixels, ONE);
  const r2 = applyContactAo(made.g, { radius: 2 });
  assert.deepEqual(r2.step, [4, 4, 3, 3, 2, 2]);
  const deep = applyContactAo(made.g, { radius: 2, steps: 2 });
  assert.deepEqual(deep.step, [4, 4, 3, 2, 2, 2]);
  assert.deepEqual(applyContactAo(made.g, { radius: 9, steps: 2 }).step, deep.step);
  assert.deepEqual(applyContactAo(made.g, { radius: ZERO }).step, [4, 4, 4, 4, 2, 2]);
  assert.deepEqual(applyContactAo(made.g, { radius: -3 }).step, [4, 4, 4, 4, 2, 2]);
  assert.equal(colourAt(r2.rgba, 6, 2, ZERO), stepColour("crate", 3));
});
test("A1-1h outer outline, clear pixels and auto-shaded pixels behave, and bad inputs give an empty result", () => {
  const O: Cell = { mat: null, step: ZERO, op: NO_OP };
  const made = grid([[O, fill("crate", 3, ZERO), fill("iron", 2, ONE), O], [O, { mat: "crate", step: AUTO, op: ZERO }, fill("iron", 2, ONE), O]], [[], [undefined, stepColour("crate", 4).split(",").map(Number)]]);
  const out = applySelOut(made.g);
  assert.equal(colourAt(out.rgba, 4, ZERO, ZERO), "0,0,0");
  assert.equal(out.rgba[ALPHA], ZERO);
  assert.equal(colourAt(out.rgba, 4, ONE, ZERO), stepColour("crate", 2));
  assert.equal(colourAt(out.rgba, 4, ONE, ONE), stepColour("crate", 3));
  assert.equal(out.step[5], 3);
  const both = applyFinishSelOutAo(made.g, { selout: true, ao: { radius: 2 } });
  assert.equal(colourAt(both.rgba, 4, ONE, ONE), stepColour("crate", 2));
  const off = applyFinishSelOutAo(made.g, undefined);
  assert.deepEqual(off.rgba, made.g.rgba);
  assert.deepEqual(applyFinishSelOutAo(made.g, {}).rgba, made.g.rgba);
  assert.deepEqual(applyFinishSelOutAo(made.g, { selout: true }).rgba, out.rgba);
  for (const bad of [{ ...made.g, w: ZERO }, { ...made.g, w: 257 }, { ...made.g, h: 1.5 }, { ...made.g, rgba: new Uint8Array(2) }, { ...made.g, opIndex: new Int16Array(1) }]) {
    const e = applySelOut(bad);
    assert.equal(e.w, ZERO);
    assert.equal(e.rgba.length, ZERO);
  }
  assert.deepEqual(applySelOut(made.g).rgba, out.rgba);
});
