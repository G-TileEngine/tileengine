import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { PALETTE, rgb, type RefPixels } from "../../src/art/index.ts";
import { SB_PALETTE_DEFAULTS } from "../../tools/maker/sketchbook-palette.ts";
import { mountSketchCanvas, openSketchbook, sketchAct, sketchDropUndo, sketchKey, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
const ROOT = join(process.cwd(), "data/templates/demo.tileproj"), D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json", ZERO = 0, ONE = 1, STRIDE = 4, REF_SIDE = 16, HALF = 8, FULL = 255, NO_KEY = "";
const readText = (rel: string): string => readFileSync(join(ROOT, rel), "utf8");
const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@2.json": readText("recipes/stone-lantern@2.json") });
function fakeRef(): RefPixels {
  const rgba = new Uint8Array(REF_SIDE * REF_SIDE * STRIDE), stone = rgb(PALETTE.ramps.stone?.[2] ?? NO_KEY), wood = rgb(PALETTE.ramps.roof_wood?.[2] ?? NO_KEY);
  for (let y = ZERO; y < REF_SIDE; y++) {
    for (let x = ZERO; x < REF_SIDE; x++) {
      const i = (y * REF_SIDE + x) * STRIDE, c = x < HALF ? stone : wood;
      rgba.set([c[ZERO], c[ONE], c[2], FULL], i);
    }
  }
  return { w: REF_SIDE, h: REF_SIDE, rgba };
}
const fakeCtx = (): { ctx: Canvas2DLike; data: () => Uint8ClampedArray | null } => {
  let held: Uint8ClampedArray | null = null;
  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: (img) => void (held = img.data) }, data: () => held };
};
test("SB-1b2a: 3-tab bar (Sketch · Palette · Debug), empty Palette state, Go to Sketch pulse without picker, and 3-tab keys", () => {
  sketchReset();
  const files = demoFiles(), snap = JSON.stringify(files);
  openSketchbook(files, D_ST, null);
  assert.match(sketchSheet(), /role="tablist"[^>]*>.*Sketch.*Palette.*Debug/);
  const tabEl = { focus: () => undefined, getAttribute: (k: string) => (k === "role" ? "tab" : null) };
  const host = { querySelector: () => ({ querySelectorAll: () => [tabEl] }), ownerDocument: { activeElement: tabEl } };
  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host), "sb:tabk:palette");
  sketchAct("sb:tabk:palette");
  assert.equal(sketchKey({ key: "ArrowRight", target: tabEl }, host), "sb:tabk:debug");
  assert.equal(sketchKey({ key: "ArrowLeft", target: tabEl }, host), "sb:tabk:sketch");
  const empty = sketchSheet();
  assert.match(empty, /No reference loaded. Tap Change on Sketch to pick a picture./);
  assert.match(empty, /data-act="sb:pal:goSketch"[^>]*>Go to Sketch/);
  assert.doesNotMatch(empty, /data-act="sb:pal:guide"|data-act="sb:pal:clear"|disabled/);
  sketchAct("sb:pal:goSketch");
  assert.deepEqual([sketchState().tab, sketchState().pickerOpen, sketchState().pulseChange], ["sketch", false, true]);
  assert.match(sketchSheet(), /class="btn ghost sb-ref-btn" data-pulse="1"/);
  assert.equal(JSON.stringify(files), snap);
  sketchReset();
});
test("SB-1b2a: reference card, 0-6 ramps, Guide on Sketch default Off + persistence, ramp highlight on Sketch, and in Palette subtitle", () => {
  sketchReset();
  const files = demoFiles(), snap = JSON.stringify(files);
  openSketchbook(files, D_ST, null);
  assert.equal(sketchSetRef("ref.png", fakeRef()), true);
  assert.equal(sketchState().guideOn, SB_PALETTE_DEFAULTS.defaultGuide);
  assert.match(sketchSheet(), /ramps? · in Palette<\/span>/);
  sketchAct("sb:tab:palette");
  const html = sketchSheet();
  assert.match(html, /Reference · ref.png/);
  assert.match(html, /data-sb-pal-guide="1"/);
  assert.match(html, /data-act="sb:pal:guide" aria-pressed="false"[^>]*>.*Off/);
  assert.match(html, /data-act="sb:pal:clear"[^>]*>Clear Reference/);
  sketchAct("sb:pal:guide");
  sketchAct("sb:pal:ramp:0");
  assert.deepEqual([sketchState().guideOn, sketchState().selectedRamp], [true, ZERO]);
  const picCv = fakeCtx(), gdCv = fakeCtx();
  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-pal-pic") ? { getContext: () => picCv.ctx } : s.includes("data-sb-pal-guide") ? { getContext: () => gdCv.ctx } : null) });
  assert.ok((gdCv.data()?.some((v) => v > ZERO)) ?? false);
  sketchAct("sb:tab:sketch");
  const withFx = fakeCtx();
  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-canvas") ? { getContext: () => withFx.ctx } : null) });
  sketchAct("sb:pal:guide");
  sketchAct("sb:pal:ramp:0");
  const plain = fakeCtx();
  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-canvas") ? { getContext: () => plain.ctx } : null) });
  assert.notDeepEqual(withFx.data(), plain.data());
  sketchAct("sb:pal:guide");
  sketchAct("sb:pick:ref:stone-lantern@2");
  assert.equal(sketchState().guideOn, true);
  assert.equal(JSON.stringify(files), snap);
  sketchReset();
});
test("SB-1b2a: Clear Reference resets guide and selection, returns Undo toast, Undo restores state, and dropUndo releases memory", () => {
  sketchReset();
  const files = demoFiles();
  openSketchbook(files, D_ST, null);
  sketchSetRef("ref.png", fakeRef());
  sketchAct("sb:tab:palette");
  sketchAct("sb:pal:guide");
  sketchAct("sb:pal:ramp:0");
  const cleared = sketchAct("sb:pal:clear");
  assert.deepEqual([cleared.toast, sketchState().ref, sketchState().guideOn, sketchState().selectedRamp], [SB_PALETTE_DEFAULTS.clearToast, null, false, null]);
  const undone = sketchAct("sb:pal:undo");
  assert.deepEqual([undone.toast, sketchState().ref?.name, sketchState().guideOn, sketchState().selectedRamp], [null, "ref.png", true, ZERO]);
  sketchAct("sb:pal:clear");
  sketchDropUndo();
  sketchAct("sb:pal:undo");
  assert.equal(sketchState().ref, null);
  sketchAct("sb:close");
  openSketchbook(files, D_ST, null);
  assert.equal(sketchState().guideOn, SB_PALETTE_DEFAULTS.defaultGuide);
  sketchReset();
});
