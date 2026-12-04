import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, joints, SK, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { buildPack, IDLE_MS, WALK_MS, type UnitRow } from "../../tools/art-bake/pack.ts";
import { QK, quadJoints } from "../../tools/art-bake/quad.ts";
import { FOLK } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { FACINGS, FRAMES, frameOf, HEEL, LIFT, turned, view, walkSheet } from "../../tools/art-bake/walk.ts";

// From the kit's ref/ref-art2b4-walks.py: each unit's walk sheet (4 x 5 cells of 36 x 48) and its 3 idle cells (= unitSheet, the base's pins).
const PINS: Readonly<Record<string, readonly [string, string]>> = {
  knight: ["43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b", "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b"],
  archer: ["34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938", "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f"],
  cleric: ["b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2", "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def"],
  villager: ["0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2", "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc"],
  merchant: ["dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399", "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b"],
  wolf: ["b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396", "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946"],
};
const UNITS: readonly Unit[] = [...FOLK, WOLF];
const SHEETS = new Map(UNITS.map((u) => [u.name, walkSheet(u)]));
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const sheetOf = (u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } => {
  const s = SHEETS.get(u.name);
  if (s === undefined) {
    throw new Error(u.name);
  }
  return s;
};
const cellOf = (u: Unit, n: number): Uint8Array => {
  const s = sheetOf(u);
  const out = new Uint8Array(CELL.w * CELL.h * 4);
  for (let y = 0; y < CELL.h; y++) out.set(s.rgba.subarray(((Math.floor(n / 4) * CELL.h + y) * s.w + (n % 4) * CELL.w) * 4, ((Math.floor(n / 4) * CELL.h + y) * s.w + (n % 4 + 1) * CELL.w) * 4), y * CELL.w * 4);
  return out;
};
const rows = (c: Uint8Array, y0: number, y1: number): Uint8Array => c.subarray(y0 * CELL.w * 4, y1 * CELL.w * 4);
const alpha = (c: Uint8Array): boolean[] => Array.from({ length: CELL.w * CELL.h }, (_v, i) => Number(c[i * 4 + 3]) > 0);
const flip = (m: readonly boolean[]): boolean[] => m.map((_b, i) => at(m, i - (i % CELL.w) + CELL.w - 1 - (i % CELL.w)));
const len = (a: V3, b: V3): number => Math.hypot(at(a, 0) - at(b, 0), at(a, 1) - at(b, 1), at(a, 2) - at(b, 2));
const pick = (j: Readonly<Record<string, V3>>, k: string): V3 => {
  const v = j[k];
  if (v === undefined) {
    throw new Error(k);
  }
  return v;
};
const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;

test("each unit's walk sheet matches the ref: 4 columns x 5 rows of 36 x 48, its idle cells 0-2 the unchanged unitSheet", () => {
  for (const u of UNITS) {
    const s = sheetOf(u);
    const idle = unitSheet(u);
    const pin = PINS[u.name];
    assert.deepEqual([s.w, s.h, sha(s.rgba), idle.w, idle.h, sha(idle.rgba)], [144, 240, pin?.[0], 108, 48, pin?.[1]], u.name);
    for (let y = 0; y < CELL.h; y++) assert.deepEqual(s.rgba.subarray(y * 144 * 4, (y * 144 + 108) * 4), idle.rgba.subarray(y * 108 * 4, (y + 1) * 108 * 4), `${u.name} idle row ${y}`);
    assert.equal(sha(walkSheet(u).rgba), sha(s.rgba), `${u.name} twice`);
    const colours = new Set(Array.from({ length: s.w * s.h }, (_v, i) => i).filter((i) => Number(s.rgba[i * 4 + 3]) > 0).map((i) => Array.from(s.rgba.subarray(i * 4, i * 4 + 3)).join()));
    assert.ok(colours.size <= (u.name === "cleric" ? 18 : 16), `${u.name}: ${colours.size} colours`);
  }
});

test("a humanoid frame moves the legs only: bone lengths kept, the standing foot on the ground (ankle y 3.2, toe y 1.2), the trailing heel and the swing foot lifted, forward +z, alternating", () => {
  for (const u of FOLK) {
    const rest = joints(u.w);
    assert.deepEqual(u.rig.joints(u.w), rest, u.name);
    for (let f = 0; f < FRAMES; f++) {
      const j = frameOf(u)(rest, f);
      assert.deepEqual(Object.keys(j).sort(), Object.keys(rest).sort());
      for (const k of Object.keys(rest).filter((n) => !/^(hip|knee|ankle|toe)[LR]$/.test(n))) assert.deepEqual(j[k], rest[k], `${u.name} ${f} ${k}`);
      for (const s of ["L", "R"]) {
        const ankle = pick(j, `ankle${s}`);
        assert.ok(near(len(pick(j, `hip${s}`), pick(j, `knee${s}`)), SK.THIGH) && near(len(pick(j, `knee${s}`), ankle), SK.SHIN), `${u.name} ${f} ${s}`);
        assert.ok(near(len(ankle, pick(j, `toe${s}`)), len(pick(rest, `ankle${s}`), pick(rest, `toe${s}`))) && near(at(pick(j, `toe${s}`), 0), at(ankle, 0)));
        const lift = at(s === "L" ? [HEEL, LIFT, 0, 0] : [0, 0, HEEL, LIFT], f);
        assert.ok(near(at(ankle, 1), SK.ANKLE_Y + lift) && near(at(pick(j, `toe${s}`), 1), 1.2 + lift), `${u.name} ${f} ${s} ground`);
      }
      const lead = at(pick(j, "ankleR"), 2) - at(pick(j, "ankleL"), 2);
      assert.ok(at([lead > 8, lead > 2 && lead < 8, lead < -6, lead < -2 && lead > -6], f), `${u.name} ${f} stride`);
    }
  }
});

test("the Wolf trots: the front-left with the hind-right, every QK bone length kept, the body, head and tail still", () => {
  const rest = quadJoints(WOLF.w);
  const legs = (s: string): [string, string, number][] => [[`fhip${s}`, `fknee${s}`, QK.FORE_UP], [`fknee${s}`, `fpaw${s}`, QK.FORE_LOW], [`hhip${s}`, `hknee${s}`, QK.HIND_UP], [`hknee${s}`, `hhock${s}`, QK.HIND_MID], [`hhock${s}`, `hpaw${s}`, QK.HIND_LOW]];
  for (let f = 0; f < FRAMES; f++) {
    const j = frameOf(WOLF)(rest, f);
    for (const k of Object.keys(rest).filter((n) => !/^(f|h)(knee|paw|hock)[LR]$/.test(n))) assert.deepEqual(j[k], rest[k], `${f} ${k}`);
    for (const [a, b, l] of [...legs("L"), ...legs("R")]) assert.ok(near(len(pick(j, a), pick(j, b)), l), `${f} ${a}-${b}`);
    const up = (k: string): number => at(pick(j, k), 1) - at(pick(rest, k), 1);
    const ahead = (k: string): number => at(pick(j, k), 2) - at(pick(rest, k), 2);
    const want = [ahead("fpawL") > 1 && ahead("hpawR") > 1 && ahead("fpawR") < -1 && ahead("hpawL") < -1, up("fpawR") > 1 && up("hpawL") > 1 && near(up("fpawL"), 0) && near(up("hpawR"), 0), ahead("fpawR") > 1 && ahead("hpawL") > 1 && ahead("fpawL") < -1 && ahead("hpawR") < -1, up("fpawL") > 1 && up("hpawR") > 1 && near(up("fpawR"), 0) && near(up("hpawL"), 0)];
    assert.ok(at(want, f), `the Wolf frame ${f}`);
  }
});

test("under the still robe: above row 41 each humanoid walk cell is its idle cell (no arm, orb, book or hat moves), no thigh or shin shows, and every unit's 4 walk frames per facing differ from each other and from the stand", () => {
  const marked = (u: Unit): Unit => ({ ...u, rig: { ...u.rig, base: (one) => u.rig.base(one).map((g) => (g.name === "thigh" || g.name === "shin" ? { ...g, ramp: "chimney:3" } : g)) } });
  for (const u of FOLK) {
    for (let r = 1; r <= FRAMES; r++) {
      for (let f = 0; f < FRAMES; f++) {
        const c = cellOf(u, r * 4 + f);
        assert.deepEqual(rows(c, 0, 41), rows(cellOf(u, r - 1), 0, 41), `${u.name} ${at(FACINGS, r - 1)} ${f}`);
        const m = marked(u);
        const posed = { ...m, rig: { ...m.rig, joints: (w: number) => frameOf(u)(m.rig.joints(w), f) } };
        assert.equal(view(posed, at(FACINGS, r - 1)).mat.filter((k) => k === "chimney").length, 0, `${u.name} ${at(FACINGS, r - 1)} ${f}: a leg pokes out`);
      }
    }
  }
  for (const u of UNITS) {
    for (let r = 1; r <= FRAMES; r++) {
      const steps = new Set(Array.from({ length: FRAMES }, (_v, f) => sha(cellOf(u, r * 4 + f))));
      assert.ok(steps.size === FRAMES && !steps.has(sha(cellOf(u, r - 1))), `${u.name} ${at(FACINGS, r - 1)}: a frozen or repeated walk frame`);
    }
  }
});

test("the left is authored, not flipped: cell 3 and walk-left are the side cells' mirror in shape with their own light, and the turn undoes itself", () => {
  for (const u of UNITS) {
    for (const [l, r] of [[3, 2], ...Array.from({ length: FRAMES }, (_v, f) => [16 + f, 12 + f])] as const) {
      assert.deepEqual(alpha(cellOf(u, l)), flip(alpha(cellOf(u, r))), `${u.name} ${l}`);
    }
    const flipped = new Uint8Array(CELL.w * CELL.h * 4);
    const side = cellOf(u, 2);
    for (let i = 0; i < CELL.w * CELL.h; i++) flipped.set(side.subarray((i - (i % CELL.w) + CELL.w - 1 - (i % CELL.w)) * 4, (i - (i % CELL.w) + CELL.w - (i % CELL.w)) * 4), i * 4);
    assert.notDeepEqual(cellOf(u, 3), flipped, `${u.name}: not a pixel flip`);
    for (const v of VIEWS) assert.deepEqual(unitView(turned(turned(u)), v), unitView(u, v), `${u.name} ${v}`);
  }
});

test("the pack: each unit row is a 4 x 5 sheet, idle clips per facing (idle-left on cell 3), 4-frame walk clips at WALK_MS, noMirror unchanged", () => {
  const units = buildPack().rows.slice(4, 10) as UnitRow[];
  assert.deepEqual([IDLE_MS, WALK_MS, FACINGS, FRAMES], [150, 150, ["down", "up", "right", "left"], 4]);
  assert.deepEqual(units.map((r) => [r.name, r.w, r.h, r.rgbaSha256, r.noMirror]), UNITS.map((u) => [u.name, 144, 240, PINS[u.name]?.[0], u.noMirror]));
  for (const r of units) {
    assert.deepEqual([r.tile, r.grid, r.anchor], [{ w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }]);
    assert.deepEqual(r.clips, [...FACINGS.map((f, i) => ({ name: `idle-${f}`, frames: [i], ms: [150] })), ...FACINGS.map((f, i) => ({ name: `walk-${f}`, frames: [0, 1, 2, 3].map((k) => 4 * i + 4 + k), ms: [150, 150, 150, 150] }))]);
  }
});

test("bad walk data throws and names the joint: a humanoid without a hip, a Wolf without a paw", () => {
  const drop = (j: Readonly<Record<string, V3>>, k: string): Readonly<Record<string, V3>> => Object.fromEntries(Object.entries(j).filter(([n]) => n !== k));
  assert.throws(() => frameOf(at(FOLK, 0))(drop(joints(1), "hipR"), 0), /^Error: art-bake: walk has no joint "hipR"$/);
  assert.throws(() => frameOf(WOLF)(drop(quadJoints(1), "hpawL"), 0), /^Error: art-bake: walk has no joint "hpawL"$/);
});
