import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { RECIPE_DEFAULT_SEED } from "../../src/art/index.ts";
import { RECIPE_MAX_PROJECT } from "../../src/project/read/index.ts";
import { mountSketchCanvas, openSketchbook, sketchAct, sketchPickerOpen, sketchReset, sketchSheet, sketchState, type Canvas2DLike, type SketchRecipeItem } from "../../tools/maker/sketchbook.ts";
import { bakeThumb, buildPickerRows, clearThumbCache, drawThumb, mountPickerSheet, pickerSubtitle, SB_THUMB_SIZE, thumbCacheSize } from "../../tools/maker/sketchbook-picker.ts";
const ZERO = 0, NONE_STR = "none", DEMO = join(process.cwd(), "data/templates/demo.tileproj"), D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
const baseRecipe = (): Record<string, unknown> => JSON.parse(readText("recipes/moss-crate@1.json")) as Record<string, unknown>;
const makeMulti = (placedRef?: string, placedSeed?: number, placedParams?: Record<string, unknown>): Record<string, string> => {
  const b = baseRecipe(), map = JSON.parse(readText(D_MP)) as { objects: Record<string, unknown>[] };
  if (placedRef !== undefined) {
    map.objects = [{ id: "o1", c: 1, r: 1, recipe: { ref: placedRef, seed: placedSeed, params: placedParams } }];
  }
  return { "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: JSON.stringify(map), "recipes/moss-crate@1.json": JSON.stringify({ ...b, id: "moss-crate", version: 1, name: "Moss Crate" }), "recipes/moss-crate@2.json": JSON.stringify({ ...b, id: "moss-crate", version: 2, name: "Moss Crate" }), "recipes/moss-crate@10.json": JSON.stringify({ ...b, id: "moss-crate", version: 10, name: "Moss Crate" }), "recipes/oak-box@1.json": JSON.stringify({ ...b, id: "oak-box", version: 1, name: "Moss Crate" }), "recipes/apple@1.json": JSON.stringify({ ...b, id: "apple", version: 1, name: "Apple" }) };
};
test("SB-1a2: recipe button has aria-haspopup, aria-expanded and SVG chevron and opens Choose a recipe sheet", () => {
  sketchReset();
  openSketchbook({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json") }, D_ST, null);
  const closed = sketchSheet();
  assert.match(closed, /class="sb-rec-btn" data-act="sb:pick:open" aria-haspopup="dialog" aria-expanded="false" aria-label="Choose recipe, current Moss Crate, version 1".*<svg class="sb-chev"/);
  assert.doesNotMatch(closed, /class="sb-pick-sheet"/);
  sketchAct("sb:pick:open");
  assert.equal(sketchPickerOpen(), true);
  assert.match(sketchSheet(), /aria-expanded="true".*<h2 id="sb-pick-title">Choose a recipe<\/h2>.*1 recipe in this project/);
  sketchReset();
});
test("SB-1a2: pickerSubtitle formats singular, plural and multi-version counts", () => {
  const mk = (id: string, version: number): SketchRecipeItem => ({ ref: id + "@" + String(version), id, version, name: id, w: 16, h: 16, doc: {} });
  assert.deepEqual([pickerSubtitle([mk("a", 1)]), pickerSubtitle([mk("a", 1), mk("b", 1)]), pickerSubtitle([mk("a", 2), mk("a", 1)]), pickerSubtitle([mk("a", 2), mk("a", 1), mk("b", 1)])], ["1 recipe in this project", "2 recipes in this project", "1 recipe · 2 versions in this project", "2 recipes · 3 versions in this project"]);
});
test("SB-1a2: rows group @10 before @2, sort alphabetically, show Latest pill and disambiguate duplicate names", () => {
  sketchReset();
  openSketchbook(makeMulti(), D_ST, null);
  const rows = buildPickerRows(sketchState().items, "apple@1", null);
  assert.deepEqual(rows.map((r) => r.item.ref), ["apple@1", "moss-crate@10", "moss-crate@2", "moss-crate@1", "oak-box@1"]);
  assert.deepEqual(rows.map((r) => r.latest), [false, true, false, false, false]);
  assert.deepEqual(rows.map((r) => r.dupName), [false, true, true, true, true]);
  assert.deepEqual([rows[1]?.sizeLabel ?? NONE_STR, rows[4]?.sizeLabel ?? NONE_STR], ["19×27 px · moss-crate", "19×27 px · oak-box"]);
  sketchReset();
});
test("SB-1a2: Current and On map tags update on switch and tapping current row changes nothing", () => {
  sketchReset();
  openSketchbook(makeMulti("moss-crate@2", 77, { moss: 3 }), D_ST, { kind: "object", ref: "o1" });
  const tagOf = (ref: string) => buildPickerRows(sketchState().items, sketchState().item?.ref ?? NONE_STR, sketchState().origin?.ref ?? null).find((r) => r.item.ref === ref)?.tag;
  assert.equal(tagOf("moss-crate@2"), "✓ Current · On map");
  sketchAct("sb:pick:open");
  const before = sketchState().baked;
  sketchAct("sb:pick:ref:moss-crate@2");
  assert.deepEqual([sketchPickerOpen(), sketchState().baked === before], [false, true]);
  sketchAct("sb:pick:ref:apple@1");
  assert.deepEqual([tagOf("apple@1"), tagOf("moss-crate@2")], ["✓ Current", "On map"]);
  sketchReset();
});
test("SB-1a2: seed and params reset to RECIPE_DEFAULT_SEED on other recipes/versions and restore on origin return", () => {
  sketchReset();
  openSketchbook(makeMulti("moss-crate@2", 42, { moss: 3, lush: false }), D_ST, { kind: "object", ref: "o1" });
  sketchAct("sb:pick:ref:moss-crate@10");
  assert.deepEqual([sketchState().seed, sketchState().params], [RECIPE_DEFAULT_SEED, undefined]);
  sketchAct("sb:pick:ref:moss-crate@2");
  assert.deepEqual([sketchState().seed, sketchState().params], [42, { moss: 3, lush: false }]);
  sketchReset();
});
test("SB-1a2: drawThumb fits sprite nearest-neighbour in 48x48 and thumb cache caps at RECIPE_MAX_PROJECT", () => {
  clearThumbCache();
  const item: SketchRecipeItem = { ref: "moss-crate@1", id: "moss-crate", version: 1, name: "Moss Crate", w: 19, h: 27, doc: baseRecipe() }, res = bakeThumb(item, null, 16);
  let out: Uint8ClampedArray = new Uint8ClampedArray(0);
  const ctx: Canvas2DLike = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: (img) => (out = img.data) };
  assert.equal(res.ok, true);
  if (res.ok) {
    drawThumb(ctx, res.baked);
  }
  assert.ok(out.length === SB_THUMB_SIZE * SB_THUMB_SIZE * 4 && out.filter((v, i) => i % 4 === 3 && v > ZERO).length > 200);
  for (let i = 0; i < RECIPE_MAX_PROJECT + 5; i++) {
    bakeThumb({ ...item, ref: "r" + String(i) + "@1", id: "r" + String(i) }, null, 16);
  }
  assert.equal(thumbCacheSize(), RECIPE_MAX_PROJECT);
  clearThumbCache();
});
test("SB-1a2: mountPickerSheet falls back when IntersectionObserver is absent and marks broken thumbs", () => {
  clearThumbCache();
  const g = globalThis as { IntersectionObserver?: unknown }, prevIO = g.IntersectionObserver;
  g.IntersectionObserver = undefined;
  try {
    const drawn: string[] = [], errs: string[] = [];
    const mkC = (ref: string) => ({ getAttribute: () => ref, getContext: () => ({ createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: () => drawn.push(ref) }), parentElement: { classList: { add: (c: string) => errs.push(ref + ":" + c) } } });
    mountPickerSheet({ querySelector: () => ({ clientHeight: 400, querySelector: () => null, querySelectorAll: () => [mkC("ok@1"), mkC("bad@1")] }) }, [{ ref: "ok@1", id: "ok", version: 1, name: "Ok", w: 19, h: 27, doc: baseRecipe() }, { ref: "bad@1", id: "bad", version: 1, name: "Bad", w: 16, h: 16, doc: { broken: true } }], null, 16);
    assert.deepEqual([drawn, errs], [["ok@1"], ["bad@1:is-err"]]);
  } finally {
    g.IntersectionObserver = prevIO;
    clearThumbCache();
  }
});
test("SB-1a2: close returns focus to recipe button and session never mutates project files", () => {
  sketchReset();
  const files = makeMulti(), snap = JSON.stringify(files);
  openSketchbook(files, D_ST, null);
  sketchAct("sb:pick:open");
  sketchAct("sb:pick:close");
  let focused = false;
  mountSketchCanvas({ querySelector: (sel: string) => (sel === 'button[data-act="sb:pick:open"]' ? { focus: () => (focused = true) } : null) });
  assert.deepEqual([focused, JSON.stringify(files)], [true, snap]);
  sketchReset();
});
