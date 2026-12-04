import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { QK, quadJoints } from "../../tools/art-bake/quad.ts";
import { FOLK, MERCHANT } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";
import { walkSheet } from "../../tools/art-bake/walk.ts";

// From the kit's ref/ref-art2b3.py: the Wolf's idle sheet (front, back, side cells) and the 6 sheets as one black-fill silhouette sheet.
const PIN = "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946";
const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
const count = (m: readonly boolean[], x0: number, x1: number, y0: number, y1: number): number => m.filter((b, i) => b && i % CELL.w >= x0 && i % CELL.w < x1 && Math.floor(i / CELL.w) >= y0 && Math.floor(i / CELL.w) < y1).length;
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const ramp = (name: string): Set<string> => new Set(Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase())));

test("the Wolf's idle sheet matches the ref: front, back and side cells of 36 x 48 with the foot at (18, 46), on its own quadruped rig", () => {
  const sheet = unitSheet(WOLF);
  assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
  assert.deepEqual([WOLF.name, WOLF.from, WOLF.w, WOLF.skin, WOLF.visor, WOLF.noMirror], ["wolf", "new (UX)", 1, "stone:4", false, false]);
  assert.equal(FOLK.some((u) => u.rig === WOLF.rig), false, "the humanoids keep the biped rig");
});

test("the quadruped rig: every leg bone keeps its length, the paws stand on the ground, the sides mirror in x, the far legs stand 1 back or forward", () => {
  const len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const w of [1, 0.9]) {
    const j = quadJoints(w);
    const p = (n: string): V3 => j[n] as V3;
    for (const s of ["L", "R"]) {
      const got = [len(p(`fhip${s}`), p(`fknee${s}`)), len(p(`fknee${s}`), p(`fpaw${s}`)), len(p(`hhip${s}`), p(`hknee${s}`)), len(p(`hknee${s}`), p(`hhock${s}`)), len(p(`hhock${s}`), p(`hpaw${s}`))];
      assert.deepEqual(got.map((v) => Math.round(v * 1e9) / 1e9), [QK.FORE_UP, QK.FORE_LOW, QK.HIND_UP, QK.HIND_MID, QK.HIND_LOW], `${w} ${s}`);
      assert.ok([p(`fpaw${s}`)[1], p(`hpaw${s}`)[1]].every((y) => y > 1.2 && y < 1.6), `${w} ${s} paws`);
      assert.deepEqual([Math.abs(p(`fhip${s}`)[0]), Math.abs(p(`hhip${s}`)[0])], [QK.FORE_W * w, QK.HIND_W * w]);
    }
    assert.deepEqual([p("fhipL")[2] - p("fhipR")[2], p("hhipL")[2] - p("hhipR")[2], p("fhipL")[1], p("hhipL")[1]], [2, -2, p("fhipR")[1], p("hhipR")[1]]);
  }
});

test("palette rules for the Wolf: at most 16 colours, all from stone and wall, alpha only 0 or 255, every edge pixel a ramp's darkest step", () => {
  const sheet = unitSheet(WOLF);
  const used = new Set<string>();
  const allowed = new Set([...ramp("stone"), ...ramp("wall")]);
  const darkest = new Set([ramp("stone"), ramp("wall")].map((r) => [...r][0]));
  for (let i = 0; i < sheet.w * sheet.h; i++) {
    const a = sheet.rgba[i * 4 + 3];
    assert.ok(a === 0 || a === 255, `alpha ${i}`);
    if (a === 0) continue;
    used.add(hex(sheet.rgba, i));
    const x = i % sheet.w;
    const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || Math.abs((n % sheet.w) - x) > 1 || (x % CELL.w === 0 && n === i - 1) || (x % CELL.w === CELL.w - 1 && n === i + 1));
    if (edge) assert.ok(darkest.has(hex(sheet.rgba, i)), `edge px ${i}`);
  }
  assert.ok(used.size <= 16 && [...used].every((h) => allowed.has(h)), `${used.size} colours`);
});

test("UX's Wolf reads in its cells: a ruff wider than the head, a bushy tail behind the hind legs, mirrorable fronts, a side longer than tall", () => {
  const [front, back, side] = [mask(WOLF, "front"), mask(WOLF, "back"), mask(WOLF, "side")];
  const widest = (m: readonly boolean[], y0: number, y1: number): number => Math.max(...Array.from({ length: y1 - y0 }, (_v, k) => count(m, 0, CELL.w, y0 + k, y0 + k + 1)));
  assert.ok(widest(front, 31, 37) >= widest(front, 24, 28) + 4, "the ruff is wider than the head");
  const sheet = unitSheet(WOLF).rgba;
  const cream = Array.from({ length: CELL.h }, (_v, y) => Array.from({ length: CELL.w }, (_w, x) => ramp("wall").has(hex(sheet, y * 108 + x)))).flat();
  assert.ok(cream.filter((b, i) => b && Math.floor(i / CELL.w) >= 29 && Math.floor(i / CELL.w) < 38).length >= 40, "a cream ruff under the head");
  assert.ok(count(side, 0, 9, 34, 43) >= 40 && count(side, 0, 9, 39, 43) > count(side, 0, 9, 34, 38), "a bushy tail, widest at its tip");
  for (const m of [front, back]) assert.ok(m.every((b, i) => b === m[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]), "symmetric");
  const cols = Array.from({ length: CELL.w }, (_v, x) => count(side, x, x + 1, 0, CELL.h)).filter((n) => n > 0).length;
  const rowsUsed = Array.from({ length: CELL.h }, (_v, y) => count(side, 0, CELL.w, y, y + 1)).filter((n) => n > 0).length;
  assert.ok(cols >= rowsUsed + 4, `side ${cols} x ${rowsUsed}`);
});

test("the 6 silhouettes read apart: the black-fill sheet matches the ref and the Wolf differs from each humanoid by at least 200 px in every view", () => {
  const units = [...FOLK, WOLF];
  const black = new Uint8Array(108 * 48 * 4 * 6);
  units.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
    black[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
  }));
  assert.equal(sha(black), SILHOUETTES6);
  for (const v of VIEWS) {
    const w = mask(WOLF, v);
    for (const u of FOLK) assert.ok(mask(u, v).filter((b, i) => b !== w[i]).length >= 200, `${u.name} ${v}`);
  }
});

test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 4 x 5 cells, the foot anchor, the format facings, mirrorable", () => {
  const { images, rows } = buildPack();
  assert.deepEqual([images.length, rows.slice(4, 9).map((r) => r.file)], [10, FOLK.map((u) => `pack/${u.name}-32.png`)]);
  const r = at(rows, 9) as UnitRow;
  assert.deepEqual(Object.keys(r), ["file", "kind", "recipe", "name", "from", "w", "h", "rgbaSha256", "tile", "grid", "anchor", "clips", "noMirror", "shadow"]);
  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 144, 240, sha(walkSheet(WOLF).rgba), false]);
  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
});

test("bad Wolf data throws and names the row: an unknown joint, a rig with no head, a bad ramp", () => {
  const row = { name: "x", layer: "outer", ramp: "stone:4", shape: { k: "ell", at: "nope", dx: 0, dy: 0, rx: 1, ry: 1 } } as const;
  assert.throws(() => unitView({ ...WOLF, rows: [row] }, "side"), /^Error: art-bake: garment "x" has no joint "nope"$/);
  assert.throws(() => unitView({ ...WOLF, rows: [{ ...row, shape: { k: "tube", a: "tail0", b: "tail9", ra: 1, rb: 1 } }] }, "front"), /^Error: art-bake: garment "x" has no joint "tail9"$/);
  const noHead = (w: number): Readonly<Record<string, V3>> => Object.fromEntries(Object.entries(quadJoints(w)).filter(([k]) => k !== "head"));
  assert.throws(() => unitView({ ...WOLF, rig: { ...WOLF.rig, joints: noHead }, rows: [] }, "back"), /^Error: art-bake: garment "nape" has no joint "head"$/);
  assert.throws(() => unitView({ ...WOLF, rig: { joints: noHead, base: () => [] }, rows: [] }, "front"), /^Error: art-bake: unit "wolf" has no joint "head"$/);
  assert.throws(() => unitView({ ...WOLF, skin: "stone:9" }, "front"), /^Error: art-bake: garment "haunch" has ramp "stone:9"$/);
});

test("a slab notch of 0 is no notch, even on a slab with a front gap (QA ART2b2 carry)", () => {
  const coat = (notch: { notch?: number }): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, gap: 2.6, ...notch } } : g)) });
  assert.deepEqual(unitView(coat({ notch: 0 }), "front").step, unitView(coat({}), "front").step);
  assert.notDeepEqual(unitView(coat({ notch: 1 }), "front").step, unitView(coat({}), "front").step);
  for (const view of ["back", "side"] as const) assert.deepEqual(unitView(coat({}), view).step, unitView(MERCHANT, view).step, `the gap is front-only: ${view}`);
});
