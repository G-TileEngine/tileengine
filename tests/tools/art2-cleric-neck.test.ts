import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, unitSheet, unitView, VIEWS, type View } from "../../tools/art-bake/body.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { CLERIC, FOLK } from "../../tools/art-bake/recipes/folk.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2-cleric-neck.py: the Cleric's idle sheet (front, back, side cells) under UX's neck rule (CEO idle eye pass, 3 Dec 13:15 London).
const PIN = "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const steps = (name: string): string[] => Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase()));
const KINDS = ["skin", "wall", "hair"] as const;

// Each pixel of a 1x cell as "<ramp>" or "<ramp>0" (that ramp's darkest step: a line or outline), "" when empty, "other" for any other ramp.
function cell(view: View): string[] {
  const rgba = colourise(unitView({ ...CLERIC, rows: CLERIC.rows.filter((g) => g.name !== "orb") }, view));
  return Array.from({ length: CELL.w * CELL.h }, (_v, i) => {
    if (rgba.subarray(i * 4 + 3, i * 4 + 4).every((a) => a === 0)) return "";
    const h = hex(rgba, i);
    const kind = KINDS.find((k) => steps(k).includes(h));
    if (kind === undefined) return "other";
    return steps(kind).indexOf(h) === 0 ? `${kind}0` : kind;
  });
}

// The neck as UX's rule reads it: the chin row is the row above the robe's top at the cell's middle columns (17, 18); the jaw is that row's head pixels.
function neck(view: View): { readonly k: (x: number, y: number) => string; readonly chin: number; readonly jaw: readonly number[]; readonly width: (y: number) => number } {
  const px = cell(view);
  const k = (x: number, y: number): string => (x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? "" : at(px, y * CELL.w + x));
  const top = Array.from({ length: CELL.h }, (_v, y) => y).find((y) => y > 8 && (k(17, y).startsWith("wall") || k(18, y).startsWith("wall")));
  assert.ok(top !== undefined, `${view}: the robe reaches the middle columns`);
  const chin = top - 1;
  const jaw = Array.from({ length: CELL.w }, (_v, x) => x).filter((x) => k(x, chin).startsWith(view === "back" ? "hair" : "skin") || k(x, chin).startsWith("skin"));
  const width = (y: number): number => Array.from({ length: CELL.w }, (_v, x) => x).filter((x) => k(x, y) !== "").length;
  return { k, chin, jaw, width };
}

test("the Cleric's idle sheet matches the ref under the neck rule: front, back and side cells of 36 x 48, and the other four humanoids keep their rows", () => {
  const sheet = unitSheet(CLERIC);
  assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
  assert.deepEqual(CLERIC.rows.map((g) => (g.name === "orb" ? `orb ${g.ramp}` : g.name)), ["boots", "robe", "sleeves", "hair", "hairback", "orb glow:2"], "no collar row");
  assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
});

test("UX's neck rule, front, back and side at 1x: the robe's neckline touches the chin outline, no dark 2 px block and no gap pixel under the chin", () => {
  for (const view of VIEWS) {
    const { k, chin, jaw } = neck(view);
    assert.deepEqual([chin, jaw.length >= 4], [13, true], `${view}: the chin row and the jaw`);
    const lo = Math.min(...jaw);
    const hi = Math.max(...jaw);
    for (let x = lo; x <= hi; x++) assert.ok(k(x, chin + 1).startsWith("wall"), `${view}: the robe touches the chin at x ${x} (no skin, no gap pixel)`);
    for (let x = lo - 2; x <= hi + 1; x++) {
      const block = k(x, chin + 1) === "wall0" && k(x + 1, chin + 1) === "wall0" && k(x - 1, chin + 1).startsWith("skin") && k(x + 2, chin + 1).startsWith("skin");
      assert.equal(block, false, `${view}: a dark 2 px block under the chin at x ${x}`);
    }
  }
});

test("UX's neck rule, front, back and side at 1x: at most 1 px of neck skin in the opening, and no yoke (no second outline inside the robe under the head)", () => {
  for (const view of VIEWS) {
    const { k, chin, jaw } = neck(view);
    const lo = Math.min(...jaw);
    const hi = Math.max(...jaw);
    let skin = 0;
    for (let y = chin + 1; y <= chin + 4; y++) {
      for (let x = lo - 2; x <= hi + 2; x++) skin += k(x, y).startsWith("skin") ? 1 : 0;
    }
    assert.ok(skin <= 1, `${view}: ${skin} px of neck skin under the chin`);
    for (let y = chin + 1; y <= chin + 4; y++) {
      for (let x = lo - 2; x <= hi + 2; x++) {
        const inner = k(x, y) === "wall0" && k(x - 1, y).startsWith("wall") && k(x + 1, y).startsWith("wall") && k(x, y - 1) === "wall";
        assert.equal(inner, false, `${view}: a second outline inside the robe at (${x}, ${y})`);
      }
    }
  }
});

test("UX's neck rule, front and back at 1x: the robe's opening is no wider than the jaw and its shoulders slope up beside the jaw (no flat shelf)", () => {
  for (const view of ["front", "back"] as const) {
    const { chin, jaw, width } = neck(view);
    assert.ok(width(chin + 1) <= jaw.length + 2, `${view}: the neckline row is ${width(chin + 1)} px for a ${jaw.length} px jaw`);
    for (let y = chin + 2; y <= chin + 3; y++) assert.ok(width(y) > width(y - 1), `${view}: row ${y} wider than row ${y - 1}`);
  }
  const { jaw } = neck("front");
  assert.deepEqual(jaw, [15, 16, 17, 18, 19, 20], "the front jaw with its outline");
});
