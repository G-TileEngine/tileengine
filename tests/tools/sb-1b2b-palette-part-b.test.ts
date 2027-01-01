import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, test } from "node:test";
import { stripTypeScriptTypes } from "node:module";
import { PALETTE, rgb, type RefPixels } from "../../src/art/index.ts";
import * as projectHome from "../../src/editor/project/home.ts";
import * as makerStoreMod from "../../tools/maker/store.ts";
import { copyToastText, formatCopyRamps, recipeUsedRamps, SB_PALETTE_DEFAULTS, type CopyDoc } from "../../tools/maker/sketchbook-palette.ts";
import * as sketchMod from "../../tools/maker/sketchbook.ts";
import { mountSketchCanvas, openSketchbook, sketchAct, sketchCopyRamps, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
const T = { root: process.cwd() + "/data/templates/demo.tileproj/", stage: "stage_01JDAS00000000000000000001", zero: 0, one: 1, two: 2, stride: 4, width: 2, full: 255, empty: "", ramps: 38, savedTop: 42 };
const demoFiles = (): Record<string, string> => Object.fromEntries(["project.json", "stages/" + T.stage + ".json", "maps/map_01JDAM00000000000000000001.json", "recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"].map((rel) => [rel, readFileSync(T.root + rel, "utf8")]));
function fakeRef(): RefPixels {
  const [stone, wood] = [rgb(PALETTE.ramps.stone?.[T.two] ?? T.empty), rgb(PALETTE.ramps.roof_wood?.[T.two] ?? T.empty)];
  return { w: T.width, h: T.one, rgba: new Uint8Array([...stone, T.full, ...wood, T.full]) };
}
function setup(): Record<string, string> {
  sketchReset();
  const files = demoFiles();
  openSketchbook(files, T.stage, null);
  for (const act of ["sb:pick:ref:stone-lantern@2", "sb:tab:palette"]) sketchAct(act);
  return files;
}
afterEach(sketchReset);
test("SB-1b2b: current recipe card, selected-ramp subtitle, SB-1b2a state intact, and zero project writes", () => {
  const files = setup();
  const snap = JSON.stringify(files);
  assert.match(sketchSheet(), /Stone Lantern \(Pagoda\) · v2/);
  assert.doesNotMatch(sketchSheet(), /Selected ramp: highlights on Sketch/);
  const held: Uint8ClampedArray[] = [];
  const ctx: Canvas2DLike = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * T.stride) }), putImageData: (img) => void held.push(img.data) };
  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-pal-rec") ? { getContext: () => ctx } : null) });
  assert.ok(held[T.zero]?.some((v) => v > T.zero));
  sketchSetRef("ref.png", fakeRef());
  sketchAct("sb:pal:ramp:0");
  assert.match(sketchSheet(), /Selected ramp: highlights on Sketch/);
  assert.equal(JSON.stringify(files), snap);
});
test("SB-1b2b: locked palette accordion closed by default, 38 ramps, used-here markers match recipe, and inner scroll", () => {
  const files = setup();
  const closed = sketchSheet();
  assert.match(closed, /data-act="sb:pal:lock" aria-expanded="false"[^>]*>.*38 ramps · • used here/);
  assert.doesNotMatch(closed, /data-sb-lock-list="1"/);
  sketchAct("sb:pal:lock");
  const open = sketchSheet();
  assert.match(open, /data-act="sb:pal:lock" aria-expanded="true"/);
  assert.match(open, /data-sb-lock-list="1"/);
  assert.deepEqual([open.split('class="sb-lock-row').length - T.one, open.split('class="sb-lock-row is-used"').length - T.one], [T.ramps, recipeUsedRamps(sketchState().item?.doc).size]);
  const used = recipeUsedRamps(sketchState().item?.doc);
  assert.ok(used.has("stone") && used.has("glow") && used.has("leaf"));
  sketchAct("sb:close");
  openSketchbook(files, T.stage, null);
  assert.equal(sketchState().lockOpen, SB_PALETTE_DEFAULTS.defaultLockOpen);
});
test("SB-1b2b: Copy Ramps for AI text format with and without a reference, and live thumb bar buttons", () => {
  setup();
  assert.match(sketchSheet(), /data-act="sb:pal:goSketch"[^>]*>Go to Sketch[\s\S]*data-act="sb:pal:copy"[^>]*>Copy Ramps for AI/);
  const used = recipeUsedRamps(sketchState().item?.doc);
  const noRef = formatCopyRamps(null, used).split("\n");
  assert.deepEqual([noRef[T.zero], noRef.length], ["Locked palette (38 ramps)", T.ramps + T.one]);
  assert.match(noRef.join("\n"), /^stone: #[0-9a-f]{6}.* • used$/m);
  sketchSetRef("ref.png", fakeRef());
  assert.match(sketchSheet(), /data-act="sb:pal:clear"[^>]*>Clear Reference[\s\S]*data-act="sb:pal:copy"[^>]*>Copy Ramps for AI/);
  const refText = formatCopyRamps(sketchState().ref, used);
  assert.match(refText, /^Reference: ref\.png \(2×1, \d+ ramps\)\n/);
  assert.match(refText, /^ramp_1: #[0-9a-f]{6}.* -> nearest [a-z0-9_]+ \(ΔE \d+\.\d\) \[#[0-9a-f]{6}.*\]$/m);
});
test("SB-1b2b: all three copy fallback paths (clipboard, execCommand, inline textarea) and scroll preservation", async () => {
  setup();
  sketchSetRef("ref.png", fakeRef());
  const wrote: string[] = [];
  const r1 = await sketchCopyRamps({ clipboard: { writeText: async (t) => void wrote.push(t) }, doc: null });
  assert.deepEqual([r1.method, r1.toast, wrote[T.zero]], ["clipboard", copyToastText(sketchState().ref), formatCopyRamps(sketchState().ref, recipeUsedRamps(sketchState().item?.doc))]);
  const removed: boolean[] = [];
  const mkDoc = (ok: boolean): CopyDoc => ({ createElement: () => ({ value: T.empty, setAttribute: () => undefined, style: { position: T.empty, left: T.empty, top: T.empty, opacity: T.empty }, focus: () => undefined, select: () => undefined, remove: () => void removed.push(true) }), body: { appendChild: () => undefined }, execCommand: () => ok });
  const failClip = { writeText: (): Promise<void> => Promise.reject(new Error("denied")) };
  const r2 = await sketchCopyRamps({ clipboard: failClip, doc: mkDoc(true) });
  assert.deepEqual([r2.method, removed.length], ["exec", T.one]);
  const scrolls: (() => void)[] = [];
  const box = { scrollTop: T.zero, addEventListener: (_t: string, fn: () => void) => void scrolls.push(fn) };
  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-ramp-list") ? box : null) });
  box.scrollTop = T.savedTop;
  scrolls[T.zero]?.();
  const r3 = await sketchCopyRamps({ clipboard: failClip, doc: mkDoc(false) });
  assert.deepEqual([r3.method, r3.toast], ["inline", null]);
  assert.match(sketchSheet(), /Select and copy the ramps below\.<\/p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly/);
  const boxAfter = { scrollTop: T.zero };
  mountSketchCanvas({ querySelector: (s: string) => (s.includes("data-sb-ramp-list") ? boxAfter : null) });
  assert.equal(boxAfter.scrollTop, T.savedTop);
});
type Harness = { go: (a: string) => void; gate: () => Promise<void>; state: { screen: string; rows: { id: string }[]; toast: { text: string; undo?: () => unknown } | null }; toastHtml: () => string };
async function makerHarness() {
  const store = makerStoreMod.memoryStore();
  const order: string[] = [];
  const stub = (): false => false;
  const timers: (() => void)[] = [];
  const modules = await Promise.all(["../../src/editor/project/save.ts", "../../tools/maker/project-files.ts", "../../tools/maker/html.ts", "../../tools/maker/stage.ts"].map((p) => import(new URL(p, import.meta.url).href) as Promise<Record<string, unknown>>));
  const deps: Record<string, unknown> = Object.assign({}, projectHome, makerStoreMod, sketchMod, ...modules, { paint: stub, mapPictures: async () => undefined, readAutosave: async () => null, forgetBuild: stub, pics: { demo: {}, empty: {} }, history: { pushState: stub }, location: { pathname: "/" }, stageCommit: async (_io: unknown, files: unknown, rev: unknown) => ({ ok: true, files, rev }), sketchCopyRamps: () => sketchCopyRamps({ clipboard: { writeText: async () => undefined }, doc: null }), sketchDropUndo: () => {
    order.push(sketchState().ref === null ? "release" : "release after undo");
    sketchMod.sketchDropUndo();
  }, window: {
    setTimeout: (fn: () => void): number => timers.push(fn),
    clearTimeout: () => timers.splice(T.zero)
  } });
  const env = new Proxy(deps, { has: (t, k) => k in t || (typeof k === "string" && !(k in globalThis)), get: (t, k) => k === Symbol.unscopables ? undefined : k in t ? t[k as string] : stub });
  const raw = readFileSync("tools/maker/home.ts", "utf8");
  const src = raw.slice(T.zero, raw.indexOf("let built: BuildSheet")).split("\n").filter((l) => !l.startsWith("import ")).join("\n").replace("function paint(): void", "function realPaint(): void");
  const init = new Function("env", "with(env){" + stripTypeScriptTypes(src) + "\n" + "return (files) => {\n  store = files.store;\n  templates = { demo: files.data, empty: files.data };\n  return { go, gate: () => gate, state, toastHtml };\n};" + "\n}") as (e: unknown) => (f: unknown) => Harness;
  const h = init(env)({ store, data: demoFiles() });
  const tap = async (...actions: string[]): Promise<void> => {
    for (const a of actions) {
      h.go(a);
      await h.gate();
    }
  };
  return { h, store, order, tap, expire: (): void => timers[timers.length - T.one]?.(), undos: (): number => h.toastHtml().split('data-act="undo"').length - T.one };
}
test("SB-1b2b M1: Demo project deleted from My games shows one Undo button, and Undo restores the project", async () => {
  const m = await makerHarness();
  await m.tap("new", "toname", "create", "m:games");
  const id = m.h.state.rows[T.zero]?.id ?? T.empty;
  assert.deepEqual([m.h.state.screen, m.h.state.rows.length], ["home", T.one]);
  await m.tap("menu:" + id, "delete");
  assert.deepEqual([m.h.state.rows.length, m.h.state.toast?.text, m.undos()], [T.zero, "Deleted · Undo", T.one]);
  await m.tap("undo");
  assert.deepEqual([m.h.state.rows.map((r) => r.id), (await m.store.list(projectHome.LIVE)).filter((n) => n !== ".deleted"), m.h.toastHtml()], [[id], [id], T.empty]);
});
test("SB-1b2b M2: cleared reference is released once on replacement by Copy and once on expiry; Undo restores it before release", async () => {
  const m = await makerHarness();
  setup();
  m.h.state.screen = "stage";
  const clear = async (): Promise<void> => {
    sketchSetRef("ref.png", fakeRef());
    await m.tap("sb:pal:clear");
  };
  for (const [i, end] of [async () => m.tap("sb:pal:copy"), async () => m.expire()].entries()) {
    await clear();
    assert.deepEqual([m.order.length, m.undos(), sketchState().ref], [i, T.one, null]);
    await end();
    assert.deepEqual([m.order.length, m.undos()], [i + T.one, T.zero]);
    m.expire();
    await m.tap("undo");
    assert.deepEqual([m.order.length, sketchState().ref], [i + T.one, null]);
  }
  await clear();
  await m.tap("undo");
  m.expire();
  assert.deepEqual([sketchState().ref?.name, m.h.state.toast, m.order], ["ref.png", null, ["release", "release", "release after undo"]]);
  await clear();
  await m.tap("sb:close");
  m.expire();
  assert.deepEqual([m.h.state.toast, m.order.length], [null, T.two + T.two]);
});
