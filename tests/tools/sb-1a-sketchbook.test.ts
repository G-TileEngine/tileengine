import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { RECIPE_DEFAULT_SEED } from "../../src/art/index.ts";
import { drawSketchPreview, listProjectRecipes, openSketchbook, SB_DEFAULT_ZOOM, sketchAct, sketchOpen, sketchReset, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
import { setStarter } from "../../tools/maker/starter.ts";
import { studioShell } from "../../tools/maker/studio.ts";
import { moreSheet, STUDIO_CAPS } from "../../tools/maker/tool-bar.ts";
const DEMO = join(process.cwd(), "data/templates/demo.tileproj"), EMPTY = join(process.cwd(), "data/templates/empty.tileproj");
const readText = (dir: string, rel: string): string => readFileSync(join(dir, rel), "utf8");
const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json", E_ST = "stage_01JDEM00000000000000000003";
const EMPTY_PROJECT_JSON = "{}";
const loadDemo = (): Record<string, string> => ({ "project.json": readText(DEMO, "project.json"), ["stages/" + D_ST + ".json"]: readText(DEMO, "stages/" + D_ST + ".json"), [D_MP]: readText(DEMO, D_MP), "recipes/moss-crate@1.json": readText(DEMO, "recipes/moss-crate@1.json") });
const loadEmpty = (): Record<string, string> => ({ "project.json": readText(EMPTY, "project.json"), ["stages/" + E_ST + ".json"]: readText(EMPTY, "stages/" + E_ST + ".json"), "maps/map_01JDEM00000000000000000002.json": readText(EMPTY, "maps/map_01JDEM00000000000000000002.json") });
test("SB-1a-R2: studioShell existing callers stay byte-identical and 6th arg tail renders in header", () => {
  assert.equal(studioShell("units", "m:close", "Units", "<p>hi</p>"), '<section class="sheet studio" data-studio="units" role="dialog" aria-modal="true"><header class="topbar studio-head"><button type="button" class="btn ghost studio-back" data-act="m:close">← Back to Stage</button><h1>Units</h1></header><div class="studio-body"><p>hi</p></div></section>');
  assert.match(studioShell("sketchbook", "sb:close", "Bake Sketchbook", "<p>ok</p>", "← Back to Stage", '<span class="sb-chip">Offline</span>'), /<h1>Bake Sketchbook<\/h1><span class="sb-chip">Offline<\/span><\/header>/);
});
test("SB-1a: bakeSketchbook is enabled in STUDIO_CAPS and shown in More sheet", () => {
  assert.equal(STUDIO_CAPS.includes("bakeSketchbook"), true);
  assert.match(moreSheet(STUDIO_CAPS), /data-act="s:more:bakeSketchbook"/);
});
test("SB-1a: listProjectRecipes orders @10 before @2 and groups alphabetically", () => {
  const base = JSON.parse(readText(DEMO, "recipes/moss-crate@1.json")) as Record<string, unknown>;
  const rows = listProjectRecipes({ "recipes/crate@2.json": { ...base, id: "crate", version: 2, name: "Crate" }, "recipes/crate@10.json": { ...base, id: "crate", version: 10, name: "Crate" }, "recipes/apple@1.json": { ...base, id: "apple", version: 1, name: "Apple" } });
  assert.deepEqual(rows.map((r) => r.ref), ["apple@1", "crate@10", "crate@2"]);
});
test("SB-1a-R3/R6: default 4x zoom, read-only name + vN, Offline chip, no tab bar, full-width Bake", () => {
  sketchReset();
  const res = openSketchbook(loadDemo(), D_ST, null);
  assert.equal(res.toast, null);
  assert.equal(sketchState().zoom, SB_DEFAULT_ZOOM);
  assert.equal(sketchState().seed, RECIPE_DEFAULT_SEED);
  const html = sketchSheet();
  assert.match(html, /class="sb-chip"[^>]*>.*Offline/);
  assert.match(html, /<span class="sb-name">Moss Crate<\/span><span class="sb-ver">v1<\/span>/);
  assert.match(html, /<button[^>]*data-act="sb:pick:open"[^>]*aria-haspopup="dialog"/);
  assert.doesNotMatch(html, /role="tablist"/);
  assert.match(html, /data-act="sb:zoom:4" aria-pressed="true"/);
  assert.match(html, /data-act="sb:bake">Bake<\/button>/);
  sketchReset();
});
test("SB-1a: selected map object resolves exact ref + seed/params, missing ref shows fallback toast", () => {
  sketchReset();
  const files = loadDemo();
  const map = JSON.parse(files[D_MP] ?? EMPTY_PROJECT_JSON) as Record<string, unknown>;
  map["objects"] = [{ id: "obj_ok", recipe: { ref: "moss-crate@1", seed: 77 } }, { id: "obj_bad", recipe: { ref: "missing@9", seed: 5 } }];
  files[D_MP] = JSON.stringify(map);
  assert.equal(openSketchbook(files, D_ST, { kind: "object", ref: "obj_ok", c: 1, r: 1 }).toast, null);
  assert.equal(sketchState().seed, 77);
  assert.equal(openSketchbook(files, D_ST, { kind: "object", ref: "obj_bad", c: 2, r: 2 }).toast, "This object's recipe can't be shown. Showing Moss Crate.");
  assert.equal(sketchState().seed, RECIPE_DEFAULT_SEED);
  sketchReset();
});
test("SB-1a-R4: empty-state priority is invalid files present, then unplaced starters, then default", () => {
  sketchReset();
  setStarter(loadDemo(), {});
  openSketchbook({ ...loadEmpty(), "recipes/broken@1.json": "{bad" }, E_ST, null);
  assert.equal(sketchState().empty, "invalid");
  assert.doesNotMatch(sketchSheet(), /data-act="sb:bake"/);
  assert.match(sketchSheet(), /data-act="sb:close">Back to Stage<\/button>/);
  openSketchbook(loadEmpty(), E_ST, null);
  assert.equal(sketchState().empty, "starters");
  setStarter({}, {});
  openSketchbook(loadEmpty(), E_ST, null);
  assert.equal(sketchState().empty, "default");
  sketchReset();
});
test("SB-1a-R5: drawSketchPreview draws 1px cell grid at 2x/4x, 8px grid at 1x, and Foot crosshair", () => {
  const baked = { w: 16, h: 16, rgba: new Uint8Array(16 * 16 * 4), foot: [8, 14] as const, k: 1, shadow: [], warnings: [] };
  const run = (zoom: 1 | 2 | 4, grid: boolean, foot: boolean): Uint8ClampedArray => {
    let out: Uint8ClampedArray = new Uint8ClampedArray(0);
    const ctx: Canvas2DLike = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: (img) => {
      out = img.data;
    } };
    drawSketchPreview(ctx, baked, zoom, grid, foot);
    return out;
  };
  const ZERO_ALPHA = 0;
  const at = (buf: Uint8ClampedArray, w: number, x: number, y: number): number => buf[(y * w + x) * 4 + 3] ?? ZERO_ALPHA;
  const z1 = run(1, true, false);
  assert.equal(at(z1, 16, 8, 1) > 0 && at(z1, 16, 1, 8) > 0 && at(z1, 16, 1, 1) === 0, true);
  const z2 = run(2, true, false);
  assert.equal(at(z2, 32, 2, 1) > 0 && at(z2, 32, 1, 2) > 0 && at(z2, 32, 1, 1) === 0, true);
  const z4 = run(4, false, true);
  assert.equal(at(z4, 64, 34, 58) > 0 && at(z4, 64, 2, 58) > 0 && at(z4, 64, 34, 2) > 0, true);
});
test("SB-1a: zoom/Grid/Foot/Bake actions do not mutate files, and close discards session", () => {
  sketchReset();
  const files = loadDemo(), snap = JSON.stringify(files);
  openSketchbook(files, D_ST, null);
  sketchAct("sb:zoom:2");
  sketchAct("sb:grid");
  sketchAct("sb:foot");
  sketchAct("sb:bake");
  assert.equal(sketchState().zoom, 2);
  assert.equal(sketchState().grid, true);
  assert.equal(sketchState().foot, true);
  assert.equal(JSON.stringify(files), snap);
  assert.equal(sketchAct("sb:close").closed, true);
  assert.equal(sketchOpen(), false);
});
