import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, joints, SK, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { edgeTile } from "../../tools/art-bake/ground.ts";
import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { ARCHER, CLERIC, FOLK, KNIGHT, MERCHANT, VILLAGER } from "../../tools/art-bake/recipes/folk.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";
import { walkSheet } from "../../tools/art-bake/walk.ts";

// From the kit's ref/ref-art2b2.py: each unit's idle sheet (front, back, side cells), RGBA sha256, and the 5 sheets as one black-fill silhouette sheet.
const PINS: Readonly<Record<string, string>> = {
  knight: "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
  archer: "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
  cleric: "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
  villager: "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
  merchant: "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
};
const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
const rows = (m: readonly boolean[]): number[] => Array.from({ length: CELL.h }, (_v, y) => m.slice(y * CELL.w, (y + 1) * CELL.w).filter(Boolean).length);
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const hexes = (rgba: Uint8Array): Set<string> => new Set(Array.from({ length: rgba.length / 4 }, (_v, i) => i).filter((i) => rgba[i * 4 + 3] !== 0).map((i) => hex(rgba, i)));

test("the 5 humanoids' idle sheets match the ref: front, back and side cells of 36 x 48 with the foot at (18, 46)", () => {
  assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
  assert.deepEqual([CELL.w, CELL.h, CELL.foot, VIEWS], [36, 48, [18, 46], ["front", "back", "side"]]);
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PINS[u.name]], u.name);
  }
});

test("the mannequin stands on skeleton5's bones: every bone keeps its length, hips and shoulders their widths, the ankle 13.3 under the hip", () => {
  const len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const w of [1, 0.82]) {
    const j = joints(w);
    for (const s of ["L", "R"]) {
      const p = (n: string): V3 => j[n + s] as V3;
      const got = [len(p("hip"), p("knee")), len(p("knee"), p("ankle")), len(p("sh"), p("elbow")), len(p("elbow"), p("hand"))];
      got.forEach((v, i) => assert.ok(Math.abs(v - at([SK.THIGH, SK.SHIN, SK.UPPER, SK.FORE], i)) < 1e-9, `${w} ${s} bone ${i}`));
      assert.deepEqual([Math.abs(p("hip")[0]), Math.abs(p("sh")[0]), p("hip")[1] - p("ankle")[1]].map((v) => Math.round(v * 1e6) / 1e6), [SK.HIP_W * w, SK.SH_W * w, 13.3].map((v) => Math.round(v * 1e6) / 1e6));
    }
  }
});

test("palette rules: at most 16 colours per unit, all from palette.json's ramps, every edge pixel a ramp's darkest step, and the knight shows no skin", () => {
  const all = new Set(Object.values(PALETTE.ramps).flat().map((h) => h.toLowerCase()));
  const darkest = new Set(Object.values(PALETTE.ramps).map((r) => String(r[0]).toLowerCase()));
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    const used = hexes(sheet.rgba);
    assert.ok(used.size <= (u === CLERIC ? 18 : 16) && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours (the Cleric 18 for its glow orb only, UX look r4 §2)`);
    for (let i = 0; i < sheet.w * sheet.h; i++) {
      const x = i % sheet.w;
      const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || (n % sheet.w) - x > 1 || x - (n % sheet.w) > 1);
      if (sheet.rgba[i * 4 + 3] === 0 || !edge) continue;
      assert.ok(darkest.has(hex(sheet.rgba, i)), `${u.name} edge px ${i}`);
    }
  }
  const skin = new Set(Object.entries(PALETTE.ramps).filter(([name]) => name === "skin").flatMap(([, r]) => r.map((h) => h.toLowerCase())));
  assert.deepEqual([...hexes(unitSheet(KNIGHT).rgba)].filter((h) => skin.has(h)), []);
  for (const r of ["steel:abc", "steel:99", "steel:1", "nope:5"]) assert.throws(() => unitView({ ...KNIGHT, rows: [{ name: "x", layer: "body", ramp: r, shape: { k: "line", a: [0, 0, 0], b: [0, 1, 0], r: 1 } }] }, "front"), new RegExp(`^Error: art-bake: garment "x" has ramp "${r}"$`));
});

test("UX's unit rulings read in the fronts: pauldrons wider than the head, a pointed hood, a triangle robe, the slimmest villager, a brim wider than the shoulders, one quiver", () => {
  const [k, a, c, m] = [KNIGHT, ARCHER, CLERIC, MERCHANT].map((u) => rows(mask(u, "front")));
  const max = (r: readonly number[] | undefined, y0: number, y1: number): number => Math.max(...(r === undefined ? [] : r).slice(y0, y1));
  const first = (r: readonly number[] | undefined): number => (r === undefined ? -1 : r.findIndex((n) => n > 0));
  assert.ok(max(k, 15, 22) >= max(k, 0, 12) + 12, "pauldrons");
  assert.ok(first(a) < first(k) && max(a, 0, 2) <= 2, "hood tip");
  assert.ok(max(c, 40, 46) > max(c, 15, 40), "robe widest at the hem");
  assert.ok(max(m, 0, 10) > max(m, 10, 46), "brim wider than the shoulders");
  const px = FOLK.map((u) => mask(u, "front").filter(Boolean).length);
  assert.equal(Math.min(...px), at(px, FOLK.indexOf(VILLAGER)), "the villager is slimmest");
  for (const u of FOLK) {
    const f = mask(u, "front");
    const mirrored = f.every((b, i) => b === f[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]);
    assert.equal(mirrored, u === KNIGHT || u === VILLAGER, `${u.name} symmetric`);
  }
  assert.deepEqual(FOLK.map((u) => u.noMirror), [true, true, true, false, false]);
});

test("the 5 silhouettes read apart: the black-fill sheet matches the ref and every two units differ by at least 70 front pixels", () => {
  const black = new Uint8Array(108 * 48 * 4 * 5);
  FOLK.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
    black[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
  }));
  assert.equal(sha(black), SILHOUETTES);
  const fronts = FOLK.map((u) => mask(u, "front"));
  for (let p = 0; p < 5; p++) {
    for (let q = p + 1; q < 5; q++) assert.ok(at(fronts, p).filter((b, i) => b !== at(fronts, q)[i]).length >= 70, `${p} ${q}`);
  }
});

test("the pack appends the 5 walk sheets after the house: one file each, 4 x 5 cells, the foot anchor, idle and walk clips per facing, noMirror", () => {
  const { images, rows: all } = buildPack();
  const units = all.slice(4, 9) as UnitRow[];
  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 144, 240, sha(walkSheet(u).rgba), u.noMirror, u.from]));
  for (const r of units) {
    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
  }
  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [10, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
});

test("non-pond edge tiles have one frame (ART2b1 kit review carry)", () => {
  for (const kind of ["path", "stone", "rock"] as const) assert.throws(() => edgeTile(kind, 255, 32, 1), new RegExp(`^Error: art-bake: ${kind} edges have one frame, not frame 1$`));
  assert.doesNotThrow(() => edgeTile("pond", 255, 32, 1));
});
