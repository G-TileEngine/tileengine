import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { bakeRecipe, RECIPE_DEFAULT_SEED, type RollResult } from "../../src/art/index.ts";
import { mountSketchCanvas, openSketchbook, sketchAct, sketchReset, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
import { pickRollSlot, rollStripHtml, SB_ROLL_DEFAULTS } from "../../tools/maker/sketchbook-roll.ts";
const ZERO = 0, EMPTY_OBJ = "{}", STRIDE = 4, DEMO = join(process.cwd(), "data/templates/demo.tileproj");
const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
const demoFiles = (): Record<string, string> => ({
  "project.json": readText("project.json"),
  ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"),
  [D_MP]: readText(D_MP),
  "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"),
  "recipes/stone-lantern@1.json": readText("recipes/stone-lantern@1.json"),
});
const fakeCtx = (): { ctx: Canvas2DLike; painted: () => number } => {
  let count = ZERO;
  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: () => void (count += 1) }, painted: () => count };
};
test("SB-1b: Sketch tab renders Bake + Roll 4 Variants thumb bar, and no tab bar or reference row", () => {
  sketchReset();
  openSketchbook(demoFiles(), D_ST, null);
  const html = sketchSheet();
  assert.doesNotMatch(html, /role="tablist"/);
  assert.doesNotMatch(html, /sb-ref-row|data-sb-ref/);
  assert.match(html, /data-act="sb:bake">Bake<\/button>/);
  assert.match(html, /data-act="sb:roll">Roll 4 Variants<\/button>/);
  assert.doesNotMatch(html, /class="sb-roll-strip"/);
  sketchReset();
});
test("SB-1b: Roll 4 on stone-lantern@1 produces 4 distinct pixel variants and pick -> re-bake is byte-identical", () => {
  sketchReset();
  const files = demoFiles(), snap = JSON.stringify(files);
  const lanternDoc = JSON.parse(files["recipes/stone-lantern@1.json"] ?? EMPTY_OBJ) as unknown;
  openSketchbook(files, D_ST, null);
  sketchAct("sb:pick:ref:stone-lantern@1");
  sketchAct("sb:roll");
  const html = sketchSheet();
  assert.match(html, /class="sb-roll-strip"/);
  for (let s = ZERO; s < 4; s++) {
    assert.match(html, new RegExp('data-act="sb:roll:pick:' + String(s) + '"'));
  }
  const roll = sketchState().roll;
  assert.equal(roll !== null && roll.ok, true);
  if (roll === null || !roll.ok) return;
  assert.equal(new Set(roll.variants.map((v) => Buffer.from(v.rgba).toString("hex"))).size, 4);
  for (const v of roll.variants) {
    if (!v.keeper) continue;
    sketchAct("sb:roll:pick:" + String(v.slot));
    const st = sketchState();
    assert.equal(st.seed, v.seed);
    assert.deepEqual(st.params, v.params);
    const rebake = bakeRecipe(lanternDoc, st.params, st.seed, st.tile);
    assert.equal(rebake.ok, true);
    if (!rebake.ok) continue;
    assert.deepEqual(rebake.baked.rgba, v.rgba);
  }
  const canvases = new Map<string, ReturnType<typeof fakeCtx>>();
  mountSketchCanvas({
    querySelector: (sel: string) => {
      const f = fakeCtx();
      canvases.set(sel, f);
      return { getContext: () => f.ctx };
    },
  });
  assert.equal(canvases.get('canvas[data-sb-roll="0"]')?.painted(), 1);
  assert.equal(canvases.get('canvas[data-sb-roll="3"]')?.painted(), 1);
  assert.equal(SB_ROLL_DEFAULTS.thumbPx, 44);
  assert.equal(JSON.stringify(files), snap);
  sketchReset();
});
test("SB-1b: dimmed non-keeper stays visible and shows its reason on tap without changing seed", () => {
  const dimRoll: RollResult = {
    ok: true, canonicalHash: "abc",
    variants: [{ slot: ZERO, seed: 99, params: {}, rgba: new Uint8Array(16), w: 2, h: 2, keeper: false, reasons: ["silhouetteEmpty", "lowContrast"] }],
  };
  const out = pickRollSlot(dimRoll, ZERO);
  assert.equal(out.tag, "flagged");
  if (out.tag === "flagged") {
    assert.match(out.reason, /Variant 1: silhouetteEmpty, lowContrast/);
  }
  const html = rollStripHtml(dimRoll, null, out.tag === "flagged" ? out.reason : null);
  assert.match(html, /class="pick" data-dim="1"/);
  assert.match(html, /✕/);
  assert.match(html, /class="sb-roll-note"/);
});
test("SB-1b: switching recipes clears Roll 4 strip and restores origin/default seed", () => {
  sketchReset();
  openSketchbook(demoFiles(), D_ST, null);
  sketchAct("sb:pick:ref:stone-lantern@1");
  sketchAct("sb:roll");
  assert.notEqual(sketchState().roll, null);
  sketchAct("sb:pick:ref:moss-crate@1");
  assert.equal(sketchState().roll, null);
  assert.equal(sketchState().seed, RECIPE_DEFAULT_SEED);
  sketchReset();
});
