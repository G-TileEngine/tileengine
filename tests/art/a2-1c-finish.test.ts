import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { bakeRecipe, bakeRecipeInspect, bayerStep, textureOffset, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
import { PALETTE, ramp, rgb } from "../../src/art/palette.ts";
const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SIDE = 16, SEED = 0, TILE = 32, STRIDE = 4, NO_OP = -1, CLEAR = 0;
const NO_RGB: readonly number[] = [];
const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
const v2 = (ops: readonly unknown[], extra: Record<string, unknown> = {}, size = SIDE): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "finish-test", version: 1, name: "Finish Test", size: { w: size, h: size }, ops, ...extra });
const rgbaOf = (doc: unknown): Uint8Array => {
  const b = bakeRecipe(doc, undefined, SEED, TILE);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? b.baked.rgba : new Uint8Array(0);
};
const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
const colourAt = (rgba: Uint8Array, x: number, y: number, w = SIDE): string => [...rgba.subarray((y * w + x) * STRIDE, (y * w + x) * STRIDE + 3)].join(",");
const stepColour = (m: string, s: number): string => (ramp(m)[s] ?? NO_RGB).join(",");
const alphaAt = (rgba: Uint8Array, x: number, y: number, w = SIDE): number => rgba[(y * w + x) * STRIDE + 3] ?? CLEAR;
const owners = (doc: unknown): Int16Array => {
  const b = bakeRecipeInspect(doc, undefined, SEED, TILE);
  assert.equal(b.ok, true, JSON.stringify(b));
  return b.ok ? b.attribution.opIndex : new Int16Array(0);
};
const inspectSame = (doc: unknown): boolean => {
  const b = bakeRecipeInspect(doc, undefined, SEED, TILE);
  return b.ok && same(b.baked.rgba, rgbaOf(doc));
};
const BACK = { op: "rect", x: 2, y: 2, w: 10, h: 10, mat: "crate", shade: { kind: "flat", step: 3 } };
const FRONT = { op: "rect", x: 7, y: 5, w: 6, h: 5, mat: "steel", shade: { kind: "flat", step: 4 } };
const SPHERE = { op: "rect", x: 2, y: 2, w: 12, h: 12, mat: "crate", shade: { kind: "sphere" } };
const LIFTED = { ...MOSS, formatVersion: 2 };
test("A2-1c finish off: v2-lifted moss-crate, finish absent or all defaults off, stays byte-identical to v1 moss-crate@1", () => {
  for (const tile of [32, 48]) {
    const v1 = bakeRecipe(MOSS, undefined, SEED, tile);
    assert.equal(v1.ok && (tile === 48 || sha(v1.baked.rgba) === MOSS_SHA), true);
    for (const extra of [{}, { finish: {} }, { finish: { selout: false } }, { finish: { dither: "none" } }, { finish: { outline: "tinted" } }]) {
      const v2b = bakeRecipe({ ...LIFTED, ...extra }, undefined, SEED, tile);
      assert.equal(v1.ok && v2b.ok && same(v1.baked.rgba, v2b.baked.rgba), true, JSON.stringify(extra));
    }
  }
  assert.equal(validateArtRecipe({ ...MOSS, finish: { selout: true } }).ok, false);
});
test("A2-1c sel-out: internal material boundaries darken the back part by 1 step, same-material neighbours and the outer outline stay", () => {
  const plain = rgbaOf(v2([BACK, FRONT])), sel = rgbaOf(v2([BACK, FRONT], { finish: { selout: true } }));
  assert.equal(colourAt(plain, 6, 6), stepColour("crate", 3));
  assert.equal(colourAt(sel, 6, 6), stepColour("crate", 2));
  assert.equal(colourAt(sel, 8, 4), stepColour("crate", 2));
  assert.equal(colourAt(sel, 5, 6), stepColour("crate", 3));
  assert.equal(colourAt(sel, 7, 6), stepColour("steel", 4));
  for (const [x, y] of [[1, 1], [1, 6], [6, 1], [13, 6], [6, 12]] as const) {
    assert.equal(colourAt(sel, x, y), colourAt(plain, x, y));
  }
  const twin = { ...FRONT, mat: "crate", shade: { kind: "flat", step: 3 } };
  assert.equal(same(rgbaOf(v2([BACK, twin], { finish: { selout: true } })), rgbaOf(v2([BACK, twin]))), true);
  const roles = [{ ...BACK, role: "body" }, { ...twin, role: "cloak" }];
  assert.equal(colourAt(rgbaOf(v2(roles, { finish: { selout: true } })), 6, 6), stepColour("crate", 2));
});
test("A2-1c AO: radius 1 darkens the contact ring, radius 2 adds the second ring, both 1 step with the default AO steps", () => {
  const ao1 = rgbaOf(v2([BACK, FRONT], { finish: { ao: {} } })), ao2 = rgbaOf(v2([BACK, FRONT], { finish: { ao: { radius: 2 } } }));
  assert.equal(colourAt(ao1, 6, 6), stepColour("crate", 2));
  assert.equal(colourAt(ao1, 5, 6), stepColour("crate", 3));
  assert.equal(colourAt(ao2, 6, 6), stepColour("crate", 2));
  assert.equal(colourAt(ao2, 5, 6), stepColour("crate", 2));
  assert.equal(colourAt(ao2, 4, 6), stepColour("crate", 3));
  assert.equal(colourAt(ao2, 7, 6), stepColour("steel", 4));
  const both = rgbaOf(v2([BACK, FRONT], { finish: { selout: true, ao: { radius: 2 } } }));
  assert.equal(colourAt(both, 6, 6), stepColour("crate", 1));
  assert.equal(colourAt(both, 5, 6), stepColour("crate", 2));
});
test("A2-1c dither: finish.dither and per-op shade.dither follow bayerStep of the continuous shade, and never dither twice", () => {
  const plain = rgbaOf(v2([SPHERE])), fin = rgbaOf(v2([SPHERE], { finish: { dither: "bayer4" } })), op = rgbaOf(v2([{ ...SPHERE, shade: { kind: "sphere", dither: "bayer4" } }]));
  let changed = 0;
  for (let i = 0; i < plain.length; i++) {
    changed += plain[i] === fin[i] ? 0 : 1;
  }
  assert.equal(changed > 0, true);
  assert.equal(same(fin, op), true);
  assert.equal(same(rgbaOf(v2([{ ...SPHERE, shade: { kind: "sphere", dither: "bayer4" } }], { finish: { dither: "bayer4" } })), op), true);
  assert.equal(same(rgbaOf(v2([BACK], { finish: { dither: "bayer4" } })), rgbaOf(v2([BACK]))), true);
  const n = ramp("crate").length;
  assert.equal(bayerStep(3, 2, 2, n), 3);
  const shapeSphere = { op: "shape", mat: "stone", tree: { kind: "circle", c: [8, 8], r: 6 }, light: "none", shade: { kind: "sphere", dither: "bayer4" } };
  assert.equal(same(rgbaOf(v2([shapeSphere])), rgbaOf(v2([{ ...shapeSphere, shade: { kind: "sphere" } }], { finish: { dither: "bayer4" } }))), true);
});
test("A2-1c textures: shingle, brick, bark and leafCluster offset owned pixels by textureOffset on rect, ellipse and shape ops", () => {
  const ell = { op: "ellipse", cx: 8, cy: 8, rx: 5, ry: 5, mat: "crate", shade: { kind: "flat", step: 3 } };
  const shp = { op: "shape", mat: "crate", tree: { kind: "circle", c: [8, 8], r: 5 }, light: "none", shade: { kind: "flat", step: 3 } };
  for (const kind of ["shingle", "brick", "bark", "leafCluster"] as const) {
    for (const base of [BACK, ell, shp]) {
      const shade = { ...(base.shade as Record<string, unknown>), texture: kind }, doc = v2([{ ...base, shade }]);
      const got = rgbaOf(doc), own = owners(doc);
      let checked = 0, moved = 0;
      for (let y = 0; y < SIDE; y++) {
        for (let x = 0; x < SIDE; x++) {
          if ((own[y * SIDE + x] ?? NO_OP) !== 0) {
            continue;
          }
          const off = textureOffset(kind, x, y, { seed: SEED, opIndex: 0 });
          assert.equal(colourAt(got, x, y), stepColour("crate", Math.max(0, Math.min(ramp("crate").length - 1, 3 + off))), `${kind} ${x},${y}`);
          checked++;
          moved += off === 0 ? 0 : 1;
        }
      }
      assert.equal(checked > 0 && moved > 0, true, kind);
      assert.equal(inspectSame(doc), true);
    }
  }
  const covered = v2([{ ...BACK, shade: { kind: "flat", step: 3, texture: "brick" } }, BACK]);
  assert.equal(same(rgbaOf(covered), rgbaOf(v2([BACK]))), true);
});
test("A2-1c outline ink: outer outline pixels take the palette outline colour, interior and alpha stay, inspect matches bake", () => {
  const plain = rgbaOf(v2([BACK, FRONT])), ink = rgbaOf(v2([BACK, FRONT], { finish: { outline: "ink" } })), tinted = rgbaOf(v2([BACK, FRONT], { finish: { outline: "tinted" } }));
  const inkColour = rgb(PALETTE.outline.colour).join(",");
  assert.equal(same(plain, tinted), true);
  let outline = 0;
  for (let y = 0; y < SIDE; y++) {
    for (let x = 0; x < SIDE; x++) {
      const isOutline = alphaAt(plain, x, y) === 255 && colourAt(plain, x, y) !== colourAt(plain, 4, 4) && colourAt(plain, x, y) !== colourAt(plain, 8, 6);
      assert.equal(alphaAt(ink, x, y), alphaAt(plain, x, y));
      if (isOutline) {
        assert.equal(colourAt(ink, x, y), inkColour);
        outline++;
      } else {
        assert.equal(colourAt(ink, x, y), colourAt(plain, x, y));
      }
    }
  }
  assert.equal(outline > 0, true);
  assert.notEqual(colourAt(plain, 1, 6), inkColour);
});
test("A2-1c order and parity: ops, sel-out, AO, dither, outer outline; bakeRecipeInspect rgba equals bakeRecipe rgba with every finish on", () => {
  const all = { selout: true, ao: { radius: 2 }, dither: "bayer4", outline: "ink" };
  const docs = [v2([BACK, FRONT], { finish: all }), v2([SPHERE, FRONT], { finish: all }), v2([{ ...SPHERE, shade: { kind: "sphere", texture: "leafCluster" } }, FRONT], { finish: all }), { ...LIFTED, finish: all }];
  for (const doc of docs) {
    assert.equal(inspectSame(doc), true);
  }
  const noOutlineInk = rgbaOf(v2([BACK, FRONT], { finish: { selout: true, ao: { radius: 2 } } })), withInk = rgbaOf(v2([BACK, FRONT], { finish: { selout: true, ao: { radius: 2 }, outline: "ink" } }));
  assert.equal(colourAt(withInk, 6, 6), colourAt(noOutlineInk, 6, 6));
  assert.equal(colourAt(withInk, 6, 6), stepColour("crate", 1));
  const own = owners(v2([BACK, FRONT], { finish: all }));
  assert.equal(own[1 * SIDE + 6], -1);
  const carved = v2([{ ...BACK, shade: { kind: "flat", step: 3, texture: "brick" } }, { op: "carve", mask: { kind: "rect", x: 4, y: 4, w: 2, h: 2 } }], { finish: all });
  assert.equal(inspectSame(carved), true);
  assert.equal(owners(carved)[4 * SIDE + 4], -1);
  for (const tile of [32, 48]) {
    const b = bakeRecipe(MOSS, undefined, SEED, tile);
    assert.equal(b.ok && (tile === 48 || sha(b.baked.rgba) === MOSS_SHA), true);
  }
});
