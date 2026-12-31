import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { downscaleRef, extractRefPalette, type RefPixels } from "../../src/art/index.ts";
import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchRefError, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
import { cancelRefDecode, decodeImageFile, decodeRefInWorker, decodeRefPixels, hasRefWorker, refDecodeTarget, refRowHtml, SB_REF_DECODE_MAX_SIDE, SB_REF_DEFAULTS, type WorkerLike, type WorkerRes } from "../../tools/maker/sketchbook-ref.ts";
const ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 255, DEMO = join(process.cwd(), "data/templates/demo.tileproj");
const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@1.json": readFileSync(join(process.cwd(), "data/recipes/stone-lantern@1.json"), "utf8") });
const quadrantPixels = (w: number, h: number): RefPixels => {
  const rgba = new Uint8Array(w * h * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      const i = (y * w + x) * STRIDE, r = x >= w / 2, b = y >= h / 2;
      rgba[i] = r ? (b ? 230 : 40) : (b ? 40 : 200);
      rgba[i + ONE] = r ? (b ? 200 : 170) : (b ? 60 : 40);
      rgba[i + 2] = r ? (b ? 40 : 60) : (b ? 200 : 40);
      rgba[i + 3] = ALPHA;
    }
  }
  return { w, h, rgba };
};
const fakeCtx = (): { ctx: Canvas2DLike; painted: () => number } => {
  let count = ZERO;
  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: () => void (count += ONE) }, painted: () => count };
};
async function withFakeBrowserDecode(natW: number, natH: number, run: (calls: unknown[]) => Promise<void>): Promise<void> {
  const g = globalThis as unknown as Record<string, unknown>, saved = { Image: g["Image"], URL: g["URL"], createImageBitmap: g["createImageBitmap"], document: g["document"] }, calls: unknown[] = [];
  class FakeImg {
    src = "";
    naturalWidth = ZERO;
    naturalHeight = ZERO;
    async decode(): Promise<void> { Object.assign(this, { naturalWidth: natW, naturalHeight: natH }); }
  }
  g["Image"] = FakeImg;
  g["URL"] = { createObjectURL: () => "blob:fake", revokeObjectURL: () => undefined };
  g["createImageBitmap"] = async (_b: Blob, opts?: { resizeWidth: number; resizeHeight: number; resizeQuality: string }) => {
    calls.push(opts);
    return { width: opts === undefined ? natW : opts.resizeWidth, height: opts === undefined ? natH : opts.resizeHeight, close: () => undefined };
  };
  g["document"] = { createElement: () => ({ width: ZERO, height: ZERO, getContext: () => ({ drawImage: () => undefined, getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * STRIDE).fill(ALPHA) }) }) }) };
  try {
    await run(calls);
  } finally {
    Object.assign(g, saved);
  }
}
test("SB-1r: Sketch tab renders Reference row with Change label, blank empty subtitle, and no tab bar", () => {
  sketchReset();
  openSketchbook(demoFiles(), D_ST, null);
  const html = sketchSheet();
  assert.match(html, /role="tablist"/);
  assert.match(html, /class="sb-ref-row" aria-label="Reference picture"/);
  assert.match(html, /class="sb-ref-name">No reference<\/span><span class="sb-ref-sub"><\/span>/);
  assert.match(html, /accept="image\/png,image\/jpeg,image\/webp" aria-label="Change"/);
  sketchReset();
});
test("SB-1r: <=4096 picture decodes at native size and pins to pure src/art downscaleRef and extractRefPalette", async () => {
  const px = quadrantPixels(64, 48), ref = decodeRefPixels("house-ref.png", px);
  assert.deepEqual(ref.thumb, downscaleRef(px));
  assert.deepEqual(ref.extract, extractRefPalette(px));
  assert.equal(ref.ramps > ZERO, true);
  await withFakeBrowserDecode(64, 48, async (calls) => {
    const out = await decodeImageFile(new Blob([new Uint8Array([ONE])]));
    assert.deepEqual(calls, [undefined]);
    assert.equal(out.w, 64);
    assert.equal(out.h, 48);
  });
});
test("SB-1r: >4096 picture bound-resizes with createImageBitmap resizeQuality high; <=4096 stays native", async () => {
  assert.deepEqual(refDecodeTarget(4000, 3000), { w: 4000, h: 3000, resized: false });
  assert.deepEqual(refDecodeTarget(4096, 4096), { w: 4096, h: 4096, resized: false });
  assert.deepEqual(refDecodeTarget(8160, 6144), { w: SB_REF_DECODE_MAX_SIDE, h: 3084, resized: true });
  assert.deepEqual(refDecodeTarget(12000, 9000), { w: SB_REF_DECODE_MAX_SIDE, h: 3072, resized: true });
  await withFakeBrowserDecode(12000, 9000, async (calls) => {
    const out = await decodeImageFile(new Blob([new Uint8Array([ONE])]));
    assert.deepEqual(calls[ZERO], { resizeWidth: 4096, resizeHeight: 3072, resizeQuality: "high" });
    assert.equal(out.w, 4096);
    assert.equal(out.h, 3072);
  });
});
test("SB-1r: busy state disables Change while decoding and stale tokens after close are ignored", () => {
  sketchReset();
  openSketchbook(demoFiles(), D_ST, null);
  const token = sketchBeginRef(SB_REF_DEFAULTS.fallbackNote), busyHtml = sketchSheet();
  assert.match(busyHtml, /aria-busy="true" data-busy="1"/);
  assert.match(busyHtml, /class="sb-ref-sub">Reading…<\/span>/);
  assert.match(busyHtml, /aria-label="Change" disabled>/);
  assert.equal(sketchState().toast, SB_REF_DEFAULTS.fallbackNote);
  sketchAct("sb:close");
  openSketchbook(demoFiles(), D_ST, null);
  assert.equal(sketchSetRef("late.png", quadrantPixels(32, 32), token), false);
  sketchRefError(SB_REF_DEFAULTS.badFile, token);
  assert.equal(sketchState().ref, null);
  assert.equal(sketchState().toast, null);
  sketchReset();
});
test("SB-1r: 0 ramps and decode errors raise notices, keep previous ref, and stay session-only", () => {
  sketchReset();
  const files = demoFiles(), snap = JSON.stringify(files);
  openSketchbook(files, D_ST, null);
  assert.equal(sketchSetRef("sheet1_locs.png", quadrantPixels(48, 36)), true);
  const prev = sketchState().ref;
  assert.notEqual(prev, null);
  assert.equal(sketchSetRef("empty.png", { w: 16, h: 16, rgba: new Uint8Array(16 * 16 * STRIDE) }), false);
  assert.equal(sketchState().ref, prev);
  assert.equal(sketchState().toast, SB_REF_DEFAULTS.emptyRamps);
  sketchRefError(SB_REF_DEFAULTS.badFile);
  assert.equal(sketchState().ref, prev);
  assert.equal(sketchState().toast, SB_REF_DEFAULTS.badFile);
  const refCv = fakeCtx(), mainCv = fakeCtx();
  mountSketchCanvas({ querySelector: (s) => s.includes("data-sb-ref-cv") ? { getContext: () => refCv.ctx } : s.includes("data-sb-canvas") ? { getContext: () => mainCv.ctx } : null });
  assert.equal(refCv.painted(), ONE);
  assert.equal(JSON.stringify(files), snap);
  assert.match(refRowHtml(prev, false), /ramps? · in Palette<\/span>/);
  sketchReset();
});
test("SB-1r: worker terminates on Close during Reading, drops stale result, and falls back when Worker unavailable", async () => {
  const g = globalThis as unknown as Record<string, unknown>, saved = { Worker: g["Worker"], OffscreenCanvas: g["OffscreenCanvas"] };
  const workers: { terminated: boolean; sent: number; reply: (m: WorkerRes) => void }[] = [];
  class FakeWorker implements WorkerLike {
    onmessage: ((ev: { readonly data: WorkerRes }) => void) | null = null;
    onerror: (() => void) | null = null;
    rec = { terminated: false, sent: ZERO, reply: (m: WorkerRes) => this.onmessage?.({ data: m }) };
    constructor() { workers.push(this.rec); }
    postMessage(): void { this.rec.sent += ONE; }
    terminate(): void { this.rec.terminated = true; }
  }
  g["Worker"] = FakeWorker;
  g["OffscreenCanvas"] = () => undefined;
  try {
    assert.equal(hasRefWorker(), true);
    sketchReset();
    openSketchbook(demoFiles(), D_ST, null);
    const tok1 = sketchBeginRef();
    const p1 = decodeRefInWorker("big.jpg", new Blob([new Uint8Array([ONE])]), tok1);
    assert.equal(workers.length, ONE);
    sketchAct("sb:close");
    assert.equal(workers[ZERO]?.terminated, true);
    assert.deepEqual(await p1, { tag: "cancelled" });
    openSketchbook(demoFiles(), D_ST, null);
    const tok2 = sketchBeginRef(), ref = decodeRefPixels("ok.png", quadrantPixels(32, 32));
    const p2 = decodeRefInWorker("ok.png", new Blob([new Uint8Array([ONE])]), tok2);
    workers[ONE]?.reply({ ok: true, token: tok1, ref });
    workers[ONE]?.reply({ ok: true, token: tok2, ref });
    const out2 = await p2;
    assert.equal(out2.tag, "ok");
    assert.equal(out2.tag === "ok" && sketchApplyRef(out2.ref, tok2), true);
    assert.equal(sketchState().ref?.name, "ok.png");
    cancelRefDecode();
    g["Worker"] = undefined;
    assert.equal(hasRefWorker(), false);
  } finally {
    cancelRefDecode();
    Object.assign(g, saved);
    sketchReset();
  }
});
