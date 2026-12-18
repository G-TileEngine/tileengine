import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { bakeBase, canvasSprite, colourise, crateBase, crateGrid, ellipse, evalShade, fbm, gridSprite, lightShift, newCanvas, newGrid, outlineOf, outlineRgb, PALETTE, place, put, ramp, rect, rgb, sphere, stamp, stampAt, stepOf, vnoise } from "../../src/art/index.ts";
import { fbm as bakeFbm, vnoise as bakeVnoise } from "../../tools/art-bake/blocks.ts";
const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88";
const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
test("RE1a palette: matches palette.json data, exposes ramps, stepOf and outlineBy", () => {
  assert.deepEqual(PALETTE, JSON.parse(readFileSync("tools/art-bake/palette.json", "utf8")));
  assert.equal(Object.keys(PALETTE.ramps).length, 38);
  assert.deepEqual([stepOf("crate", 0), outlineRgb("leaf"), outlineRgb("crate")], [rgb("#2e1c0e"), rgb("#1a1628"), [43, 24, 32]]);
  assert.throws(() => ramp("missing"), /no ramp "missing"/);
  assert.throws(() => stepOf("crate", 99), /no step 99/);
});
test("RE1a noise: vnoise and fbm are deterministic, seed-sensitive, and match tools/art-bake/blocks.ts", () => {
  assert.equal(vnoise(3.5, 7.25, 4, 11), vnoise(3.5, 7.25, 4, 11));
  assert.notEqual(vnoise(3.5, 7.25, 4, 11), vnoise(3.5, 7.25, 4, 12));
  assert.equal(vnoise(3.5, 7.25, 4, 11), bakeVnoise(3.5, 7.25, 4, 11));
  assert.equal(fbm(5.2, 2.8, 6, 42, 4), fbm(5.2, 2.8, 6, 42, 4));
  assert.notEqual(fbm(5.2, 2.8, 6, 42, 4), fbm(5.2, 2.8, 6, 99, 4));
  assert.equal(fbm(5.2, 2.8, 6, 42, 4), bakeFbm(5.2, 2.8, 6, 42, 4));
});
test("RE1a sprite ops: put, rect, ellipse, stamp/stampAt, place with legend + keep mask, outline -> RGBA", () => {
  const g = newGrid(3, 1, null);
  put(g, 0, 0, "leaf", 4);
  put(g, 2, 0, "crate", 2);
  const gs = gridSprite(g), rgba = colourise(gs);
  const px = (x: number, y: number): number[] => [...rgba.subarray((y * gs.w + x) * 4, (y * gs.w + x) * 4 + 4)];
  assert.deepEqual([gs.w, gs.h, gs.foot, outlineOf(gs)[gs.w]], [5, 3, [3, 2], "leaf"]);
  assert.deepEqual([px(0, 1), px(4, 1)], [[...rgb("#1a1628"), 255], [43, 24, 32, 255]]);
  const c = newCanvas(8, 8, 4, 8, 1);
  rect(c, 1, 1, 6, 6, "crate", { kind: "flat", value: 0.5 });
  ellipse(c, 4, 4, 2, 2, "stone", { kind: "sphere" });
  stamp(c, 1, 1, ["2"], "crate", false, 0);
  stampAt(c, 4, 4, ["3"], "stone", false, 0);
  place(c, 0, 1, ["MM"], null, { M: ["leaf", 5] }, false, 0, "crate");
  const cs = canvasSprite(c);
  assert.deepEqual([cs.mat[cs.w], cs.mat[cs.w + 1], cs.step[cs.w + 1]], [null, "leaf", 5]);
});
test("RE1a blocks shading: declarative flat, sphere, lightShift and deterministic noise jitter", () => {
  assert.equal(evalShade({ kind: "flat", value: 0.4 }, 2, 3, 0, 0), 0.4);
  assert.equal(evalShade({ kind: "sphere" }, 0, 0, -0.5, -0.5), sphere(-0.5, -0.5));
  assert.equal(evalShade({ kind: "lightShift", rx: 4, ry: 4 }, 2, 1, 0, 0), lightShift(2, 1, 4, 4) / 4);
  const j1 = evalShade({ kind: "flat", value: 0.5, jitter: { seed: 7, scale: 3, amp: 0.2 } }, 1.5, 2.5, 0, 0);
  assert.equal(j1, evalShade({ kind: "flat", value: 0.5, jitter: { seed: 7, scale: 3, amp: 0.2 } }, 1.5, 2.5, 0, 0));
  assert.notEqual(j1, evalShade({ kind: "flat", value: 0.5, jitter: { seed: 8, scale: 3, amp: 0.2 } }, 1.5, 2.5, 0, 0));
});
test("RE1a crate base: 17x25 grid, 19x27 outlined RGBA at 32 px (and 48 px), foot, k, shadow, determinism", () => {
  const g32 = crateGrid(32), a = bakeBase("crate", 32), w = 17 / 1.3 / 2;
  assert.deepEqual([g32.w, g32.h, a.sprite.w, a.sprite.h, a.sprite.foot, a.k], [17, 25, 19, 27, [10, 26], 1.3]);
  assert.deepEqual(a.shadow, [["e", 1.6, -0.3, w + 1.6, 2.4], ["p", [[w - 0.4, 0.4], [w + 2.6, -0.2], [w + 2.6, -5.0], [w - 0.4, -6.4]]]]);
  const rgba32 = colourise(a.sprite);
  assert.deepEqual(rgba32, colourise(crateBase(32).sprite));
  assert.equal(createHash("sha256").update(rgba32).digest("hex"), CRATE_32_SHA);
  const m48 = crateBase(48);
  assert.deepEqual([m48.sprite.w, m48.sprite.h, m48.sprite.foot], [27, 40, [14, 39]]);
  assert.equal(createHash("sha256").update(colourise(m48.sprite)).digest("hex"), CRATE_48_SHA);
});
test("RE1a dep-check: blocks core->art, sim->art, art->node:fs, art->sharp, and art->editor", () => {
  const cases = [
    ["src/core/x.ts", 'import { PALETTE } from "../art/index.ts";\nexport const p = PALETTE;\n', /core-imports-only-types|only-runtime-editor-import-art/],
    ["src/sim/x.ts", 'import { PALETTE } from "../art/index.ts";\nexport const p = PALETTE;\n', /only-runtime-editor-import-art/],
    ["src/art/x.ts", 'import { readFileSync } from "node:fs";\nexport const f = readFileSync;\n', /art-no-node-or-io/],
    ["src/art/z.ts", 'import sharp from "sharp";\nexport const f = sharp;\n', /art-no-node-or-io/],
    ["src/art/y.ts", 'import { e } from "../editor/e.ts";\nexport const f = e;\n', /art-imports-only-types/],
  ] as const;
  for (const [rel, code, want] of cases) {
    const root = mkdtempSync(join(tmpdir(), "re1a-deps-"));
    try {
      for (const d of ["src/art", "src/core", "src/sim", "src/editor"]) mkdirSync(join(root, d), { recursive: true });
      writeFileSync(join(root, "src/art/index.ts"), "export const PALETTE = 1;\n");
      writeFileSync(join(root, "src/editor/e.ts"), "export const e = 1;\n");
      writeFileSync(join(root, rel), code);
      writeFileSync(join(root, "tsconfig.json"), "{}\n");
      const r = spawnSync(join(process.cwd(), "node_modules/.bin/depcruise"), ["src", "--config", join(process.cwd(), ".dependency-cruiser.cjs")], { cwd: root, encoding: "utf8" });
      assert.ok((r.status ?? 0) > 0, rel);
      assert.match(r.stdout, want, rel);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }
});
