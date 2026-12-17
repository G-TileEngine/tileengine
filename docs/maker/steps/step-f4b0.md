# step-f4b0: sheet alpha at load (prerequisite for F4b1 r3; fixes QA F1 on PR #161)

Step id: step-f4b0          Revision: **r1** (EA kit, 2026-12-17)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **the F4b0 kit commit**: CoS's one docs-only push of this kit to main (this guide plus `handoff/steps/tests/step-f4b0/`), made directly on main `4820c014a173c5e810fefcc594a26e7a80ed4e2b`. Find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-f4b0.md`. Cut your branch from that kit commit: never from `4820c014`, which lacks the kit, and never from a later main.
Step size: measure from the kit commit, **never from `4820c014`**, which would count the kit commit's docs and kit lines: `sh scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-f4b0.md)"`. Run it on a clean tree with no untracked files; the script counts every line of an untracked file. It must print `step-size: 46 changed lines (+34 -12) against <the kit commit's first 8>: under 150: below the normal band`.
Branch: **step/step-f4b0-r1-chatA**, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA only, no A/B), one QA review, and a rework round only if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f4b0-r1-chatA` only.
Hand-back location: handback/step-f4b0/r1/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths).
Order: **F4b0 (this step) → F4b1 r3** (PR #161's code rebased onto F4b0, unchanged) **→ F4b2** → F5 → F6 → RE.

Depends on (read only): `docs/qa/step-f4b1-r2-pr161-review.md`, `docs/qa/step-f4b1-r2-served-check.md`, `docs/maker/steps/step-f4b1.md` (r2), `docs/maker/steps/step-f3c-b2s.md` (the setup stages and the warm stage, r7), `src/runtime/canvas/sun-gl.ts` L12 and L106–125, `src/runtime/render/sun.ts` (`sunTop`).
Kit: `handoff/steps/tests/step-f4b0/` (`readback.mjs`, `SHA256SUMS`), on main in the kit commit, so it is at your base. Check it with `(cd handoff/steps/tests/step-f4b0 && sha256sum -c SHA256SUMS)`. Never edit the guide or the kit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
When Test (and the phone trial page) first shows the sunny look, the engine needs to know which pixels of each standing unit or object are solid. That decides what stands "on top" of the light shafts. Until now it found out by copying each picture back out of the graphics chip, in the middle of a frame, the first time it needed it. On phones that copy is slow. The F4b1 r2 trial page loads the demo's real pictures, so its "warm" setup frame paid for 8 of these copies: 31.7 ms on the S21 and 8.9 ms on the Red Magic, against an 8 ms limit. After this step the play page reads each unit or object picture's solid pixels once, while the picture loads, outside any frame. No frame ever copies a picture back again.

## Why this step exists (QA F1 on PR #161)
- **Found by QA.** On both phones, the F4b1 r2 trial page (`f4b/`, commit `faea7c6c`) broke the 8 ms setup gate (CoS 11 Dec: every setup stage frame other than context at most 8 ms) in the **warm** frame. S21 Chrome: warm 0.1 ms in a 31.7 ms frame. Red Magic Game Space WebView: 0.0 ms in an 8.9 ms frame. Every other row passed. On `f3c-b/` r7 the warm frame was about 1.5 ms.
- **The cause.** `sun-gl.ts` L124: the warm stage first runs `warm.prime()`, the last plain frame's sun pass (`raf-driver.ts` L117–118, r7 QA F3), and only then its one draw. The trial times only that draw (`trial.ts` tags `drawArrays`), so the work before it shows as "0.1 in a 31.7 ms frame". The sun pass (`sunTop`) asks `alphaOf` (`raf-driver.ts` L88–94) for each standing sheet's alpha. A sheet loaded from a picture has no host pixels, so `alphaOf` calls `art.frame()` (`canvas2d.ts` L113–117): a new canvas, a drawImage and a **whole-sheet `getImageData`**. On phones that is a synchronous GPU readback. The demo has 8 such sheets in view: 5 unit sheets of 144 × 240, the oak (50 × 69), the second oak (46 × 64) and the house (80 × 66).
- **Why it is new in F4b1 r2.** `f3c-b/` used the bundled fixture, which has no pictures: every sprite came from host pixels, so nothing was ever read back. F4b1 r2 opens the demo project Test opens, with its real pictures.
- **Which frame pays.** The cost lands in the first frame that runs the sun pass after the pictures load. On phones the link wait lasts many frames, so the pictures arrive before warm and warm pays. Headless, with the page's own order, the 8 reads land in a **graded** frame instead. Either way it is a frame-gate fault. `readback.mjs` shows both on the live `f4b/` page (EA trial record).
- The maker's own Test runs the same play page (`startMatch` in `tools/play-stage/page.ts`) with the project's pictures, so it takes the same path. This step covers Test too.

## Decisions
- **D1 Split, not raise (the 400-line hard cap).** The clean fix plus its counted test is 46 lines. Folded into F4b1, PR #161's 395 counted lines would become 441, and even the code alone would make 411. The cap is a hard 400 (split, never raise), and trimming F4b1's own code would not be clean. So the fix is its own small prerequisite step on main, below the normal 150–400 band on purpose. It is a bug fix with one test, not a feature. F4b1 r3 then rebases PR #161's code onto F4b0 unchanged and stays at **395** (EA trial: 395, +367 −28, against F4b0).
- **D2 Read the alpha at load, in the host.** The play page already decodes each picture in `keep` (`tools/play-stage/page.ts`), in the `createImageBitmap` callback, which is a task outside any animation frame. There it now reads the picture's pixels once, on a throwaway `willReadFrequently: true` 2D canvas. That makes it a CPU read with no GPU sync. The page hands the pixels to the driver through a new optional driver option, `alpha`.
- **D3 The driver stays game-agnostic.** `src/runtime/host/raf-driver.ts` gains `alpha?: (id) => Pixels | undefined`, named and documented. `alphaOf` asks `o.pixels?.(id) ?? o.alpha?.(id)`. Only when the host gives neither does it fall back to its old one-time read of the loaded sheet (`art.frame()`), so other hosts and tests behave as before. No game rule, no format change, nothing in `src/core/**` or `src/sim/**`.
- **D4 What is read, and the bounds (Laws 12, 13).** Only unit and object pictures are read (`keep(id, file, read = false)`, called with `!pic.tiles`). Tilesets and backdrops never are: the on-top mask reads only standing units and objects, and a backdrop could be large. `alphas` holds one entry per such picture, as `sheets` does, so it is bounded by the project's picture count and freed with the page. The demo has 9 such pictures, about 0.9 MB. Named defaults: `read = false` (no read unless asked), and `alpha` absent (the driver's old read).
- **D5 The same mask.** The alpha channel read on the CPU from the decoded bitmap equals the old GPU read-back. EA compared all 10 demo PNGs: 0 alpha px differ. The new unit test checks that the mask is the same with and without `alpha`.
- **D6 Rejected fixes.** (a) Reading in the driver's `load` callback: when the picture is already loaded, its promise settles in the same frame's microtasks. That only hides the cost from the trial's timer, so it would game the gate. (b) Reading the GPU-backed sheet canvas at load (`g.getImageData`): it keeps a GPU readback, now at load, and may make Chrome drop the sheet's acceleration. (c) Spreading reads over idle frames: more code and state for no gain. (d) Making the host's `pixels` return the loaded pictures: that changes the draw path (generated canvases, byte budgets).
- **D7 Where the cost goes.** One CPU read per unit or object picture, once per page, during picture loading: about 0.9 MB of pixels for the demo's 9 such pictures (the 8 in view plus one more unit sheet). That is between frames, like the decode itself, not in any setup or graded frame. The first graded frame does not change: warm still runs its sun pass, so nothing in the first graded frame is cold. EA headless: warm 2.4–3.0 ms with `SLOW=200` (r2: 3.7–6.9 ms with 8 reads); first graded 1.4–3.8 ms; full trial worst other setup frame 1.4 ms, first graded 1.4 ms.
- **D8 The kit smoke (not counted).** `readback.mjs` opens the phone trial page (`?hold=1`, 390 × 844, dpr 3) and FAILs if any animation frame calls `getImageData`. `SLOW` (default 200) holds the look's link "not done" for that many polls, as a phone's slow compile does, so the pictures load before warm, the phones' order. `SLOW=0` keeps the page's own order. On main the trial page opens the bundled fixture, which has no pictures, so the smoke prints `READBACK SMOKE NOT EXERCISED` and exits 3. That is expected for this step. The real check is F4b1 r3's `f4b/` page, where it must PASS at `SLOW=200` and `SLOW=0`. The unit test is this step's own gate.
- **D9 Unchanged.** `tools/art-bake/body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` stays `cb9e37b4`. The setup stages, `sun-gl.ts`, the trial page and its timer, and every F3c-b/F4b1 gate stay as they are.

## Files (every file's blob must equal this table)
| File | Change | Blob before (4820c014) | Blob after | Counted (+/−) |
|---|---|---|---|---|
| `src/runtime/host/raf-driver.ts` | edit | `2072ec16070d10171932b2a37ff3263bbbdc9887` | `0a008e182de723311c7578ba503e103620c4c1be` | +4 −2 |
| `tools/play-stage/page.ts` | edit | `0c8a51cd91b8561088ba6f4c0e5a366e842af4b4` | `2b0972aa737531a296d17f6226815f11eaa2749c` | +11 −5 |
| `tests/runtime/render/sun-driver.test.ts` | edit | `35298c892bebfea0d3bc7a494a01f3ee4b10b48b` | `0ea5bb7915fdb87b9bcd57f567c8c83ea93f6e61` | +18 −4 |
| `tests/FLOOR` | edit | `f9ec74edf1803ba32d14509adf47867a9d278f48` (1360) | `5a57e1b8d455bf67f56fb36e672aab73aa821ec7` (1361) | +1 −1 |
| **Total** | | | | **46 (+34 −12)** |

Check with `git ls-tree HEAD <file>` on your tip. The diffs below are exact; apply them as written.

## The code (make exactly this)

### `src/runtime/host/raf-driver.ts` (edit)
```diff
diff --git a/src/runtime/host/raf-driver.ts b/src/runtime/host/raf-driver.ts
index 2072ec1..0a008e1 100644
--- a/src/runtime/host/raf-driver.ts
+++ b/src/runtime/host/raf-driver.ts
@@ -23,6 +23,8 @@ export type DriverOptions = {
   readonly capFps?: number;
   readonly stallMs?: number;
   readonly pixels?: (id: string) => Pixels | undefined;
+  /** F4b0 (QA F1): a loaded sheet's pixels, read once by the host as it loads (outside any frame), for the on-top mask's alpha. Default: none, so the driver reads the loaded sheet back (getImageData) in the first frame that needs it. */
+  readonly alpha?: (id: string) => Pixels | undefined;
   readonly imagesMax?: number; // a6 (s34): loaded or asked ids kept (default 256); never drops one drawn this frame or named by the scene
   /** F3c-b: compose at one art px per pixel, apply the sunny look (sun.ts), then scale up (default SUN_DEFAULT). */
   readonly sun?: boolean;
@@ -85,9 +87,9 @@ export function createDriver(o: DriverOptions): Driver {
     [vis, tf] = [v, t];
     Object.assign(pane.style, { visibility: v, transform: t });
   };
-  /** Alpha for the "on top" mask: the host's pixels, else one read of the loaded sheet, kept for at most imagesMax ids. */
+  /** Alpha for the "on top" mask: the host's pixels or alpha, else one read of the loaded sheet, kept for at most imagesMax ids. */
   const alphaOf = (id: string): Pixels | undefined => {
-    const px = o.pixels?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
+    const px = o.pixels?.(id) ?? o.alpha?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
     if (px !== undefined || hit !== undefined || img?.width === undefined || img.height === undefined || art === null) return px ?? hit;
     const got = (alphas.size >= max ? alphas.clear() : undefined, art.frame(id, 0, img.width, img.height));
     return got === undefined ? got : (alphas.set(id, got), got);
```

### `tools/play-stage/page.ts` (edit)
```diff
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 0c8a51c..2b0972a 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -1,5 +1,5 @@
 import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
-import { createLighting, fitView } from "../../src/runtime/render/index.ts";
+import { createLighting, fitView, type Pixels } from "../../src/runtime/render/index.ts";
 import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
 import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
 import type { LinkEvent } from "../../src/rules/session/links.ts";
@@ -30,7 +30,7 @@ clip.style.background = CLEAR;
 Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
 const match = createMatch(docs);
 const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
-const sheets = new Map<string, OffscreenCanvas>(), misses: string[] = [];
+const sheets = new Map<string, OffscreenCanvas>(), alphas = new Map<string, Pixels>(), misses: string[] = [];
 type BackSheet = { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
 let painted: BackSheet[] | null = null, held: { src: object; list: BackSheet[] | null; scene: ReturnType<typeof link.scene> } | null = null;
 const cam: PlayCam = createCam(1);
@@ -58,7 +58,7 @@ const hud = createHud({
   restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
 });
 const driver = createDriver({
-  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: CLEAR, load, pixels, sun: true, sunPane: pane, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
+  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: CLEAR, load, pixels, alpha: (id) => alphas.get(id), sun: true, sunPane: pane, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
   view: () => {
     if (!seated) seat();
     const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
@@ -68,7 +68,7 @@ const driver = createDriver({
     return { scene, lights: litPlan(lighting, match.looks, link.lit), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
   },
 });
-const keep = (id: string, file: string) => (bmp: Bitmap): void => {
+const keep = (id: string, file: string, read = false) => (bmp: Bitmap): void => {
   const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d");
   if (g === null) {
     throw new Error(file);
@@ -76,9 +76,15 @@ const keep = (id: string, file: string) => (bmp: Bitmap): void => {
   g.imageSmoothingEnabled = false;
   g.drawImage(bmp, 0, 0);
   sheets.set(id, canvas);
+  /** F4b0 (QA F1): a unit or object picture's pixels (the on-top mask's alpha), read once as it loads, on the CPU, so no frame reads a sheet back. One per such picture (as sheets), tiles and backdrops never. */
+  if (read) {
+    const cpu = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d", { willReadFrequently: true });
+    cpu?.drawImage(bmp, 0, 0);
+    alphas.set(id, { w: bmp.width, h: bmp.height, data: (cpu ?? g).getImageData(0, 0, bmp.width, bmp.height).data });
+  }
 };
 const pics = picturesFor(docs.manifest, docs.map, docs.sprites ?? {});
-void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.file, depth: 1, repeat: "none" }, docs.art, (blob) => createImageBitmap(blob), keep(pic.assetId, pic.file), pic.tiles ? "Tile picture" : "Unit picture"))).then((rows) => {
+void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.file, depth: 1, repeat: "none" }, docs.art, (blob) => createImageBitmap(blob), keep(pic.assetId, pic.file, !pic.tiles), pic.tiles ? "Tile picture" : "Unit picture"))).then((rows) => {
   const shown = rows.flatMap((row, i) => (row.row === null ? [] : [{ assetId: pics[i]?.assetId ?? "", w: row.row.sheet.fw, h: row.row.sheet.fh }])), lines = [...rows.flatMap((row) => (row.miss === null ? [] : [row.miss])), ...match.pictures(shown).map((id) => `Picture ${id} can't be drawn: check its tile, frame and grid`)];
   misses.push(...lines);
   driver.stats.failed += lines.length;
```

### `tests/runtime/render/sun-driver.test.ts` (edit)
```diff
diff --git a/tests/runtime/render/sun-driver.test.ts b/tests/runtime/render/sun-driver.test.ts
index 35298c8..0ea5bb7 100644
--- a/tests/runtime/render/sun-driver.test.ts
+++ b/tests/runtime/render/sun-driver.test.ts
@@ -42,8 +42,8 @@ const fakeGl = (c: FakeCanvas, mode: Mode, log: GlLog): object | null => {
   });
 };
 /** r6: `ups` art uploads (w, h, frame), `fences`, `allocs` (texStorage2D) and `sized` (any canvas resized) by frame, `drawn` the frames the driver drew. */
-type GlLog = { canvas?: FakeCanvas; mode: Mode; draws: number; ups: [number, number, number][]; textures: number; masks: Uint8Array[]; lost: boolean; afterLost: number; frame: number; at: Record<string, number>; fences: number[]; allocs: number[]; sized: number[]; drawn: number[]; backs: number[]; glf: number[]; warms: number[][] };
-const glLog = (mode: Mode = OK): GlLog => ({ mode, draws: 0, ups: [], textures: 0, masks: [], lost: false, afterLost: 0, frame: 0, at: {}, fences: [], allocs: [], sized: [], drawn: [], backs: [], glf: [], warms: [] });
+type GlLog = { canvas?: FakeCanvas; mode: Mode; draws: number; ups: [number, number, number][]; textures: number; masks: Uint8Array[]; lost: boolean; afterLost: number; frame: number; at: Record<string, number>; fences: number[]; allocs: number[]; sized: number[]; drawn: number[]; backs: number[]; glf: number[]; warms: number[][]; reads: number[] };
+const glLog = (mode: Mode = OK): GlLog => ({ mode, draws: 0, ups: [], textures: 0, masks: [], lost: false, afterLost: 0, frame: 0, at: {}, fences: [], allocs: [], sized: [], drawn: [], backs: [], glf: [], warms: [], reads: [] });
 
 /** Each 2D context's own drawImage, kept so a second getContext of the same canvas wraps it once. */
 type Draw = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number) => void;
@@ -69,7 +69,7 @@ const rig = (w: number, h: number, view: DriverOptions["view"], more: Partial<Dr
       const hole = (x: number, y: number, cw: number, ch: number): void => (this.log.push({ smoothing: false, op: "clear" }), px().forEach((_, i) => (i % this.width >= x && i % this.width < x + cw && Math.floor(i / this.width) >= y && Math.floor(i / this.width) < y + ch ? (px()[i] = 0) : 0)));
       /** r7: a see-through fill draws nothing (the fake's colours are all opaque). */
       const fill = ctx?.fillRect.bind(ctx), see = (x: number, y: number, cw: number, ch: number): void => (ctx?.fillStyle === "rgba(0, 0, 0, 0)" ? undefined : fill?.(x, y, cw, ch));
-      return ctx === null ? null : Object.assign(ctx, { putImageData: put, drawImage: back, clearRect: hole, fillRect: see, createImageData: (cw: number, ch: number) => ({ data: new Uint8ClampedArray(cw * ch * 4) }) });
+      return ctx === null ? null : Object.assign(ctx, { putImageData: put, drawImage: back, clearRect: hole, fillRect: see, createImageData: (cw: number, ch: number) => ({ data: new Uint8ClampedArray(cw * ch * 4) }), getImageData: (x: number, y: number, cw: number, ch: number) => (log.reads.push(log.frame), { data: Uint8ClampedArray.from({ length: cw * ch * 4 }, (_, i) => ((px()[(y + Math.floor(i / 4 / cw)) * this.width + x + (Math.floor(i / 4) % cw)] ?? 0) >>> ([16, 8, 0, 24][i % 4] ?? 0)) & 255) }) });
     }
   }
   const queue: ((ts: number) => void)[] = [], board = Object.assign(new Canvas(), { clientWidth: w, clientHeight: h });
@@ -80,7 +80,7 @@ const rig = (w: number, h: number, view: DriverOptions["view"], more: Partial<Dr
     const [tx = 0, ty = 0, k = 1] = (pane.style.transform.match(/-?[\d.]+/g) ?? []).map(Number), x = Math.floor((i % board.width - tx) / k), y = Math.floor((Math.floor(i / board.width) - ty) / k);
     return p >>> 24 !== 0 || pane.style.visibility !== "visible" || x < 0 || y < 0 || x >= pane.width ? p : (pane.px[y * pane.width + x] ?? 0);
   });
-  const make = (): ReturnType<typeof createDriver> => createDriver({ sun: true, sunPane: pane as unknown as SunPane, ...more, env, canvas: board, clock: createClock(), view, load: () => Promise.reject(new Error("none")) });
+  const make = (): ReturnType<typeof createDriver> => createDriver({ sun: true, sunPane: pane as unknown as SunPane, load: () => Promise.reject(new Error("none")), ...more, env, canvas: board, clock: createClock(), view });
   let driver = make(), ts = (driver.start(), 0);
   const run = (n: number, touch = true): Uint32Array => {
     for (let i = 0; i < n; i += 1) {
@@ -245,3 +245,17 @@ test("F3c-b2s r7b (QA R3): the pane's translate is rounded in device px (then di
     }
   }
 });
+test("F4b0 (QA F1): with the host's alpha the on-top mask reads alpha(id), never the loaded sheet (no getImageData in any frame); without it the driver reads the sheet back once, to the same mask", async () => {
+  const sheet = new FakeCanvas(), scene: RenderScene = { ...SCENE, standing: [{ kind: "unit", sheet: { id: "u", columns: 1, fw: 16, fh: 16 }, c: 1, r: 1 }] }, asked: string[] = [];
+  [sheet.width, sheet.height] = [16, 16];
+  sheet.px.forEach((_, i) => (sheet.px[i] = i % 16 < 8 ? 0xff336699 : 0));
+  const alpha = (id: string): { w: number; h: number; data: Uint8ClampedArray } => (asked.push(id), { w: 16, h: 16, data: Uint8ClampedArray.from({ length: 16 * 16 * 4 }, (_, i) => (i / 4) % 16 < 8 ? 255 : 0) });
+  const mask = async (more: Partial<DriverOptions>): Promise<[Uint8Array | undefined, number[]]> => {
+    const r = rig(96, 64, () => ({ scene, x: 0, y: 0, s: 1 }), { load: () => Promise.resolve(sheet), ...more });
+    for (let i = 0; i < SETUP + 3; i += 1) await new Promise((ok) => setImmediate(ok, r.run(1, false)));
+    return (r.driver.dispose(), [r.log.masks.at(-1), r.log.reads]);
+  };
+  const [given, none] = await mask({ alpha }), [read, once] = await mask({});
+  assert.deepEqual([none, asked.includes("u"), once.length], [[], true, 1], "alpha given: asked for u, nothing read back; omitted: the sheet read back once");
+  assert.ok(given !== undefined && read !== undefined && given.some((v, i) => v === 1 && i % 97 < 96 && i < 64 * 97) && given.every((v, i) => v === read[i]), "the unit is on top in the mask, the same either way");
+});
```

### `tests/FLOOR` (edit)
```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index f9ec74e..5a57e1b 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1360
+1361
```

## Tests (1 new; FLOOR 1360 → 1361)
- `tests/runtime/render/sun-driver.test.ts`, "F4b0 (QA F1): with the host's alpha the on-top mask reads alpha(id), never the loaded sheet …". It runs one standing unit whose sheet loads as a picture, through setup into the first graded frame, twice. With `alpha` given, the driver asks `alpha("u")` and no frame calls `getImageData`. With `alpha` left out, the driver reads the sheet back once (in the warm frame, as on the phones). The unit stands on top in the mask, and the mask is the same both ways.
- The rig changes only so it can show this: its 2D contexts gain a `getImageData` that logs the frame (`log.reads`), and a test may now pass its own `load`. Every other test keeps its rejecting `load`.
- Plant (self-check, not committed): change `o.pixels?.(id) ?? o.alpha?.(id)` back to `o.pixels?.(id)`. The F4b0 test must then fail. Restore it afterwards.

## Acceptance
1. Every blob equals the Files table; no other file changes (`git diff --name-only <kit commit> HEAD -- . ':!handback'` lists exactly the 4 files).
2. `npm ci && npm run green` exits 0: `ℹ pass 1361`, `ℹ fail 0`, `check:floor OK (pass 1361, floor 1361)`, `check:law OK (src)`, `check:diff findings: 0`. `eslint --max-warnings 0` clean. `npx tsc -p tools/tsconfig.json --noEmit` shows only the three known error lines, as on the base.
3. Step size, with the command in the header: `46 changed lines (+34 -12)`, under 150.
4. The unit plant above makes the F4b0 test fail (`ℹ fail 1`), and the tree is clean after you restore it.
5. Kit smoke: `PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f4b0/readback.mjs . <port>` prints `READBACK SMOKE NOT EXERCISED` and exits 3, with checks 1–3 ok and `0 in frames, 0 outside frames` (main's trial page has no pictures; D8).
6. B kit smoke: `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` prints 37 ok lines and `SMOKE PASS`.
7. `tools/art-bake/body.ts` is blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 starts `cb9e37b4`.
8. HANDBACK.md has: the head sha and tree, the green summary only, the step-size line, the tools tsc count, the plant line, the readback and B kit smoke lines, the two pin lines (7), and § Helpers & self-review. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b0` prints `handback paths: 0 hits`.

## Must NOT
No edits outside the Files table. Nothing in `src/core/**`, `src/sim/**`, `src/project/**`, `src/rules/**`, `src/types/**`, `src/runtime/canvas/**`, `src/runtime/render/**`, `tools/f3c-b-trial/**`, `tools/f3c-trial/**`, `tools/maker/**`, `tools/export/**`, `tools/art-bake/**`, `fixtures/**`, `data/**`, `docs/**`, any kit folder, `package.json` or `package-lock.json`. No game rule, no format change, no version bump, no dependency. No F4b1 code: that comes in F4b1 r3. Never publish a page (CoS does, after the CEO's typed OK).

## After F4b0: F4b1 r3 and the phone rerun
1. QA reviews F4b0. After QA's PASS, CoS merges it to main.
2. **F4b1 r3** (its own short paste, same ChatA chat as F4b1 r1/r2): PR #161's code (`step/step-f4b1-r2-chatA`, tip `faea7c6c`) rebased onto main with F4b0, F4b1's files unchanged. The only conflict is `tests/FLOOR`, which becomes **1368** (F4b0's 1361 plus F4b1's 7 new tests). EA trial: step size **395 (+367 −28) against F4b0**, green 1368/0, served smoke PASS at 390 and 360, `readback.mjs` PASS at `SLOW=200` and `SLOW=0`.
3. CoS publishes the F4b1 r3 trial page to gh-pages `f4b/` only after the CEO's typed OK. First it runs `served.mjs` (F4b1 r2 kit) and `readback.mjs` (`SLOW=200` and `SLOW=0`) on the exact folder to publish; all must PASS.
4. The CEO reruns both phones (S21 Chrome; Red Magic Game Space Browser/WebView). The gate: every setup frame other than context at most 8 ms, and the first graded frame at most 8 ms. Every other F4b row stays as in QA's PR #161 review.

## EA trial record (2026-12-17, London UTC+0)
- Base main `4820c014a173c5e810fefcc594a26e7a80ed4e2b` (FLOOR 1360). EA trial commit `e1d56b3f34042f243102a5881593bd51d53204dd`, tree `fbea3ea8c10a94b9609de7e74f98bbe376a06c9a` (the kit's `f4b0-trial.patch`).
- F4b0: green 1361 pass / 0 fail, floor OK, check:law OK, check:diff 0; tools tsc 3 known lines (as on main); step size 46 (+34 −12); unit plant P1 caught (fail 1); `readback.mjs` on main's page: NOT EXERCISED, exit 3; B kit smoke 37 ok, SMOKE PASS.
- F4b1 r2 (`faea7c6c`) rebased onto F4b0, FLOOR 1368: tip `fe96b36dac9c029af322d01eaeb7ecc8bf786f48`, tree `474883720c592da6af4db151dc3b721efe6fdca7`. Step size 395 (+367 −28) against F4b0. Green 1368/0. Served smoke PASS (390: 3 of 3 known, 10 chunk draws; 360: 3 of 3, 17). `readback.mjs`: PASS at `SLOW=200` (0 in frames, 9 at load) and `SLOW=0`. Full trial headless (a proxy, not a phone result): worst other setup frame 1.4 ms, first graded 1.4 ms, every row PASS, GPU allocs 0 in graded frames, GL-to-2D copies 0, Test open 2 PASS, V2 seat PASS.
- Plants on the rebased page, `readback.mjs` at `SLOW=200`: P1 (driver ignores `alpha`) and P2 (page passes no `alpha`) both FAIL, with 8 `getImageData` in the warm frame (144x240 ×5, 50x69, 46x64, 80x66).
- The live gh-pages `f4b/` (r2): `readback.mjs` FAIL at `SLOW=200` (8 reads in the warm frame) and at `SLOW=0` (8 reads in a graded frame).
