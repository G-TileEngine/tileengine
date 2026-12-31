# Step SB-1r r1 (v2 rework): Bake Sketchbook Reference row & off-main-thread local file decode

- **Step id:** `step-sb-1r` (Phase 1c.4 slice `SB-1r`, Maker UI, ChatA only, rework round 1 after M1)
- **Branch:** `step/sb-1r-r1-chatA`
- **Hand-back:** `handback/step-sb-1r/r1/HANDBACK.md` (plus `changed-files.txt` and `stat.txt`)
- **Base:** `origin/main` `49f7b4ab9469febbadec6e2ba4bc65d73526d02c` (`FLOOR 1769`), or the docs-only commit that added `docs/maker/steps/step-sb-1r.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1r.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add the Sketch tab Reference row and local file decode to the Bake Sketchbook, landing after `SB-1b` and before `SB-1b2`, with decode and palette extraction moved off the main thread into a `tools/maker` module Worker (`tools/maker/sketchbook-ref-worker.ts`) to fix QA must-fix M1. Reuse shipped `downscaleRef` and `extractRefPalette` from `src/art/ref-palette.ts` via `src/art/index.ts`. Decode pictures whose long side is at most `4096` (`REF_PALETTE_DEFAULTS.sourceMaxSide`) at native size so extracted ramps and thumbnails match the pure `src/art` extract bit-for-bit (avoiding `SB-1b` r1 M2). Bound-resize only pictures over `4096` using `createImageBitmap(file, { resizeWidth, resizeHeight, resizeQuality: "high" })`. Show a busy state while decoding, terminate the in-flight worker immediately on Close or re-pick, raise a notice on 0 ramps or failure, label the file input `Change`, and keep the reference session-only (writes nothing to the project). Zero edits to `src/` (so no phone rows are required). With one tab built, no tab bar is drawn (UX v2 §2).

Specs, all on main:

- `docs/maker/bake-sketchbook-1c4-ux-v2.md` (§2 lines 48–60, §4 line 154, §5 line 179).
- `docs/maker/phase-1c4-slice-plan.md` (row 6 `SB-1r`).
- `docs/maker/phase-1c4-checklist.md` (row `SB-1r`).
- `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (§4.6).
- `docs/qa/step-sb-1b-r1-kit-review-v1.md`, `docs/qa/step-sb-1b-r1-kit-review-v2.md`, `docs/qa/step-sb-1b-r1-kit-review-v3.md` (M1 large-photo and M2 palette-drift lessons).
- `docs/qa/step-sb-1b-r2-kit-review.md` (focus trap deferred to `SB-1b1`).

Bump `tests/FLOOR` from `1769` to `1775` (6 new tests).

Scope:
- `tools/maker/build.ts` (emit `tools/maker/sketchbook-ref-worker.ts` as its own module entry in the stamped Maker bundle)
- `tools/maker/sketchbook-ref-worker.ts` (new: module Worker decoding `File`/`Blob` via `createImageBitmap` + `OffscreenCanvas`, running unchanged `decodeRefPixels`, closing bitmaps and canvas in `finally`, posting back the small `SketchRef` with transferable thumbnail buffer)
- `tools/maker/sketchbook-ref.ts` (new: `hasRefWorker`, `cancelRefDecode`, `decodeRefInWorker`, `refDecodeTarget`, `readBitmapPixels`, `decodeRefPixels`, `decodeImageFile` fallback, `refRowHtml`, `mountRef` reusing `downscaleRef`, `extractRefPalette`, `REF_PALETTE_DEFAULTS` via `src/art/index.ts` and `drawThumb` from `sketchbook-picker.ts`)
- `tools/maker/sketchbook.ts` (session `ref` and `refBusy` state, monotonic `refSeq` stale-token guard, `cancelRefDecode()` on `sb:close` / `sketchReset` / `openSketchbook`, `sketchBeginRef`, `sketchApplyRef`, `sketchSetRef`, `sketchRefError`, render `refRowHtml` above `rollStripHtml`, mount reference thumbnail)
- `tools/maker/home.ts` (wire `change` event on `input[data-sb-ref]` with busy paint before Worker decode, and fallback notice + main-thread path only if `Worker` or `OffscreenCanvas` is absent)
- `tools/maker/app.css` (Reference row layout, 44×44 thumb, `Change` button and busy state using `var(--*)` tokens only)
- `tests/tools/sb-1b-roll-ref.test.ts` (remove the temporary "no reference row" assertion from `SB-1b` r2)
- `tests/tools/sb-1r-ref-row.test.ts` (new, 6 tests pinning `<=4096` native decode to pure `src/art`, `>4096` bound-resize, busy state + stale token guard, 0-ramp & error notices, session-only, and Worker terminate-on-Close + stale-drop + fallback detection)
- `tests/FLOOR` (`1769` → `1775`)

## Verbatim UX v2 quotes (`docs/maker/bake-sketchbook-1c4-ux-v2.md`)

### Reference row (§4 line 154, §5 line 179)

> | Reference row | SB-1b | Thumbnail, name, "6 ramps · in Palette", and **`Change`**. This is the only `Change` button. Before SB-1b no reference row is drawn; Before SB-1b2 the text reads only "6 ramps". The 24×28 guide is drawn faintly (35 %) under the grid; its on/off switch lives on Palette. |

> If SB-1b draws a reference row before SB-1b2 exists, the faint guide is off by default until Palette provides the toggle.

## Rulings

- **SB-1r-R1 (native `<=4096`, bound-resize only `>4096`):** `SB_REF_DECODE_MAX_SIDE = REF_PALETTE_DEFAULTS.sourceMaxSide` (`4096`). Pictures with `max(w, h) <= 4096` decode via `createImageBitmap(file)` with no resize options and pass native RGBA bytes to `downscaleRef` and `extractRefPalette`, pinning them bit-for-bit to pure `src/art` and eliminating `SB-1b` r1 M2 palette drift. Pictures with `max(w, h) > 4096` (e.g. 50 MP `8160×6144` and 108 MP `12000×9000` phone photos) bound-resize to long side `4096` via `createImageBitmap(file, { resizeWidth, resizeHeight, resizeQuality: "high" })`.
- **SB-1r-R2 (EXIF orientation & bounded memory):** `createImageBitmap(file)` applies EXIF orientation by default (`imageOrientation: "from-image"`). `readBitmapPixels` wraps `ImageData.data` in a zero-copy `Uint8Array(img.data.buffer, img.data.byteOffset, img.data.byteLength)` view, clears `cv.width = 0; cv.height = 0`, and closes `bmp` in `finally` (Law 13). On the fallback path, `URL.revokeObjectURL` runs in `finally`.
- **SB-1r-R3 (file input markup & empty subtitle):** The `Change` control uses `<label class="btn ghost sb-ref-btn">Change<input type="file" data-sb-ref="1" accept="image/png,image/jpeg,image/webp" aria-label="Change"></label>` (matching `tools/maker/art.ts`), with `data-busy="1"` and `disabled` while decoding. When no reference is loaded and not busy, the title is `No reference` and the subtitle is blank (`""`) so nothing clips at `360×800`.
- **SB-1r-R4 (busy state & stale-token guard):** Picking a file calls `sketchBeginRef()` and paints immediately before decode, setting `aria-busy="true" data-busy="1"` on `.sb-ref-row`, subtitle `Reading…`, and `disabled` on the input. A module-level monotonic `refSeq` counter increments on `sketchBeginRef`, `openSketchbook`, `sketchReset`, and `sb:close`; stale async completions or errors are ignored.
- **SB-1r-R5 (0 ramps & decode failure notices):** A 0-ramp picture shows `No colour ramps found in that picture.` in `.sb-note`; a decode error shows `Couldn't read that reference picture.`. In both cases any previously loaded valid reference is kept unchanged. Focus trap and Escape-to-close remain deferred to `SB-1b1` per `SB-1b-R7`.
- **SB-1r-R6 (off-main-thread module Worker):** Decode and `decodeRefPixels` run in `tools/maker/sketchbook-ref-worker.ts`, emitted as its own ES module entry by `tools/maker/build.ts`. The worker imports `src/art` only via `src/art/index.ts` (through `sketchbook-ref.ts`), receives the `File` structured-cloned, decodes with `createImageBitmap` + `OffscreenCanvas`, runs unchanged `downscaleRef` + `extractRefPalette`, closes its own bitmaps and canvas in `finally`, and posts back only the small `SketchRef` using transferable `[ref.thumb.rgba.buffer]`. Result stays bit-identical to pure `src/art`.
- **SB-1r-R7 (terminate on Close / re-pick):** `sb:close`, `sketchReset`, `openSketchbook`, and any new pick while busy call `cancelRefDecode()`, which immediately calls `worker.terminate()`, clears the worker handle, and settles any pending promise as `{ tag: "cancelled" }`. A fresh worker is created lazily on the next pick. `refSeq` stays as a second line of defence. No clock, no `requestAnimationFrame` loop, and no timers are added (Law 19 untouched); every default is named in `SB_REF_DEFAULTS` (Law 12).
- **SB-1r-R8 (fallback when Worker/OffscreenCanvas unavailable):** If `Worker` or `OffscreenCanvas` is unavailable, `home.ts` shows the notice `Background decode unavailable; reading on main thread.` and runs the main-thread `decodeImageFile` path with its busy state. Both gated phone browsers support module Workers (Chromium 80+, caniuse `mdn-api_worker_worker_ecmascript_modules`) and `OffscreenCanvas` 2D (Chromium 69+, caniuse `offscreencanvas`): S21 Ultra Chrome and Red Magic 9 Pro Game Space stock-Browser Android WebView are modern Chromium, so the Worker is always the normal path.

## M1 main-thread responsiveness & Close-during-Reading (EA trial on `49f7b4ab`, headless Chrome `390×844 DPR 3`)

QA's exact M1 repro (open Bake Sketchbook, Roll 4, set CDP CPU throttle 4×, pick `photo-4000x3000.jpg`, tap Close during `Reading…`):

| Check | CPU throttle | Longest main-thread long task | Close latency / total | Worker created / terminated | Main-thread bitmaps / ref URLs | Late result after reopen |
| --- | --- | ---: | ---: | --- | --- | --- |
| Full load `photo-4000x3000.jpg` | 1× | **`0 ms`** (0 long tasks ≥ 50 ms) | `7277.1 ms` total | `1 / 0` | `0 / 0` | — |
| Full load `photo-4000x3000.jpg` | 4× | **`0 ms`** (0 long tasks ≥ 50 ms) | `1565.0 ms` total (warm) | `1 / 0` | `0 / 0` | — |
| Tap Close during `Reading…` (`4000×3000`) | 4× | **`0 ms`** | **`56.3 ms`** tap → closed | **`1 / 1`** | `0 / 0` | dropped (`No reference` after 1.5 s) |

Re-measured QA checks on the Worker rework:
- **EXIF orientations 1, 6, 8:** all three decode upright portrait (`1452` non-transparent thumb px, `3 ramps`), top-middle `[220, 30, 30, 255]`, bottom-middle `[31, 30, 220, 255]`.
- **Extract bit-identity & M2:** `<= 4096` pinned bit-for-bit to pure `src/art`; `two.png` (`800×600`) yields **`3 ramps`** (no M2 regression).
- **Over-4096 & fake `20000×20000`:** `8160×6144` (`1864.0 ms`, `6 ramps`), `12000×9000` (`8379.6 ms`, `6 ramps`), and `jpg-huge-claim.jpg` (SOF0 patched to `20000×20000`: `7037.2 ms`, `6 ramps`, 0 errors) are all held to long side `<= 4096`.
- **Stale guard on re-pick:** picking `s64.png` while `4096×4096` is in-flight terminates the first worker (`created: 2, terminated: 1`) and settles on `ref.png` (`4 ramps`).
- **Notices, idle, leaks & OPFS:** `blank.png` → `No colour ramps found in that picture.` (`27.9 ms`), `corrupt.png` → `Couldn't read that reference picture.` (`23.6 ms`), both keeping previous valid ref; `0` idle `requestAnimationFrame` over 400 ms; steady DOM (`315` nodes across valid loads); JS heap after GC `9954 KiB` → `9646 KiB` across 6 loads; OPFS `29` files before → `29` after (0 writes, Law 10); no decode/hash cache (Law 13).

## Headless Chrome bounds (EA trial on `49f7b4ab`, `stone-lantern@1` with Reference row + Roll 4 strip + thumb bar open)

All controls ≥ `44×44`, 0 overlaps, 0 console errors, no tab bar, no page scroll, no studio overflow.

| Viewport | Console errors | Tab bar | Page scroll | Reference row (`[x, y, w, h]`) | `Change` button | Roll 4 tiles (4×) | `Bake` / `Roll 4 Variants` | Min control (`w×h`) |
| --- | ---: | --- | --- | --- | --- | --- | --- | --- |
| `390×844 DPR 3` | 0 | none | false | `[12, 610, 366, 64]` | `78.67×44` | `87×80` (`y: 684..764`) | `179×52` / `179×52` (`y: 782..834`) | `58.66×44` |
| `360×800 DPR 3` | 0 | none | false | `[12, 566, 336, 64]` | `78.67×44` | `79.5×80` (`y: 640..720`) | `164×52` / `164×52` (`y: 738..790`) | `55.33×44` |
| `360×800 DPR 1` | 0 | none | false | `[12, 566, 336, 64]` | `78.67×44` | `79.5×80` (`y: 640..720`) | `164×52` / `164×52` (`y: 738..790`) | `55.33×44` |

## Decisions

- **Size:** 386 changed lines (`+377 -9`) against `49f7b4ab`. Above the 350 soft target due to adding the module Worker (`sketchbook-ref-worker.ts`), `build.ts` entry, terminate-on-close lifecycle, fallback guard, and Worker unit test; within the 400 hard cap (`150-400: normal`).
- **Reuse:** `tools/maker/sketchbook-ref.ts` imports `downscaleRef`, `extractRefPalette`, and `REF_PALETTE_DEFAULTS` only through `src/art/index.ts`, and `sketchbook-ref-worker.ts` reuses `readBitmapPixels`, `refDecodeTarget`, and `decodeRefPixels` with zero circular imports (`depcruise src tools` exits 0).
- **No `src/` edits / no CN:** Zero changes to `src/` (so no phone rows); speeding up `sha256Hex` in `src/art/ref-palette.ts` is noted as a possible optional future slice. Session-only; writes nothing to the project. v1 goldens and bake bytes stay unchanged.

## Files

| File | Delta | Blob SHA (trial) |
| --- | --- | --- |
| `tests/FLOOR` | +1 −1 | `23f6521b133e0309984184c1de65dae0e4325e6b` |
| `tests/tools/sb-1b-roll-ref.test.ts` | +1 −2 | `3b6f549328e99c24faa30cda493dfc3c3030ab77` |
| `tests/tools/sb-1r-ref-row.test.ts` (new) | +160 −0 | `6365e330de2d698284d9662a7856f37e0d331de4` |
| `tools/maker/app.css` | +10 −0 | `447776666e1e5199eafb5966c63d75d9d8211ba5` |
| `tools/maker/build.ts` | +2 −0 | `e40783974856c254acf886f669c8b20adcb0b257` |
| `tools/maker/home.ts` | +15 −1 | `76b409bf2f9e5831a24850ea220e600404f6d18a` |
| `tools/maker/sketchbook-ref-worker.ts` (new) | +26 −0 | `7bb27c7fad7de67d9c398d286673d24adafe7a6e` |
| `tools/maker/sketchbook-ref.ts` (new) | +124 −0 | `ab2ee69c444a9e4c75576bbef7266ca465ca3d6f` |
| `tools/maker/sketchbook.ts` | +38 −5 | `af601fe16e8bbb032efd2b924d2b158be56b0f5b` |

## Out of scope / do not touch

- Speeding up `sha256Hex` in `src/art/ref-palette.ts` (optional future slice; zero `src/` edits here).
- Dialog focus trap and Escape-to-close (`SB-1b1`).
- Palette tab, faint 24×28 guide toggle, or ramp highlight (`SB-1b2`).
- Debug tab, tab bar, Op-ID, Marks, Normals, Art Health, Macros, or Colour tab.
- Do not edit `src/`, `scripts/`, `package.json`, or `package-lock.json`.
- Do not write the project, map objects, or device storage from the Sketchbook.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1r.md)"` <= 400 hard cap (target <= 350; EA trial: 386 changed lines, `+377 -9`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (430 modules, 0 violations, including `sketchbook-ref-worker.ts`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1775 pass / 0 fail`, `FLOOR 1775`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts` passes (`40 pass / 0 fail`).
- M1 headless Chrome at 4× CDP CPU throttle and unthrottled 1× on `photo-4000x3000.jpg`: longest main-thread task well under 1 s (EA trial: `0 ms`, 0 long tasks ≥ 50 ms at both 1× and 4×); tapping Close during `Reading…` at 4× closes Sketchbook promptly (EA trial: `56.3 ms`), terminates the in-flight worker (`1 created / 1 terminated`), drops the late result, and leaks 0 bitmaps or object URLs.
- `<= 4096` picture decodes at native size (no resize options) and pins bit-for-bit to pure `src/art` `downscaleRef` + `extractRefPalette` (`two.png` gives 3 ramps, no M2); `> 4096` and fake `20000×20000` bound-resize with `createImageBitmap` `resizeQuality: "high"` to `<= 4096`; EXIF orientations 6, 8, and 1 render upright.
- Headless Chrome at `390×844 DPR 3`, `360×800 DPR 3`, and `360×800 DPR 1` with Reference row + Roll 4 strip + thumb bar open: 0 console errors, no tab bar, no page scroll, 0 overlaps, 0 overflow, every control ≥ `44×44`, 0 idle rAF, 0 OPFS writes, steady DOM and heap.
- b2s smoke: `37 ok`, `SMOKE PASS`. f4b1 smoke: `14 ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged.
- Branch `step/sb-1r-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `a962d3e0ba811a05be3cbcd639bf384bdba60423`, on base `49f7b4ab`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index ff5a506..23f6521 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1769
+1775
diff --git a/tests/tools/sb-1b-roll-ref.test.ts b/tests/tools/sb-1b-roll-ref.test.ts
index ef885ad..3b6f549 100644
--- a/tests/tools/sb-1b-roll-ref.test.ts
+++ b/tests/tools/sb-1b-roll-ref.test.ts
@@ -19,12 +19,11 @@ const fakeCtx = (): { ctx: Canvas2DLike; painted: () => number } => {
   let count = ZERO;
   return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: () => void (count += 1) }, painted: () => count };
 };
-test("SB-1b: Sketch tab renders Bake + Roll 4 Variants thumb bar, and no tab bar or reference row", () => {
+test("SB-1b: Sketch tab renders Bake + Roll 4 Variants thumb bar and no tab bar", () => {
   sketchReset();
   openSketchbook(demoFiles(), D_ST, null);
   const html = sketchSheet();
   assert.doesNotMatch(html, /role="tablist"/);
-  assert.doesNotMatch(html, /sb-ref-row|data-sb-ref/);
   assert.match(html, /data-act="sb:bake">Bake<\/button>/);
   assert.match(html, /data-act="sb:roll">Roll 4 Variants<\/button>/);
   assert.doesNotMatch(html, /class="sb-roll-strip"/);
diff --git a/tests/tools/sb-1r-ref-row.test.ts b/tests/tools/sb-1r-ref-row.test.ts
new file mode 100644
index 0000000..6365e33
--- /dev/null
+++ b/tests/tools/sb-1r-ref-row.test.ts
@@ -0,0 +1,160 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import test from "node:test";
+import { downscaleRef, extractRefPalette, type RefPixels } from "../../src/art/index.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchRefError, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
+import { cancelRefDecode, decodeImageFile, decodeRefInWorker, decodeRefPixels, hasRefWorker, refDecodeTarget, refRowHtml, SB_REF_DECODE_MAX_SIDE, SB_REF_DEFAULTS, type WorkerLike, type WorkerRes } from "../../tools/maker/sketchbook-ref.ts";
+const ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 255, DEMO = join(process.cwd(), "data/templates/demo.tileproj");
+const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
+const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
+const demoFiles = (): Record<string, string> => ({ "project.json": readText("project.json"), ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"), [D_MP]: readText(D_MP), "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"), "recipes/stone-lantern@1.json": readText("recipes/stone-lantern@1.json") });
+const quadrantPixels = (w: number, h: number): RefPixels => {
+  const rgba = new Uint8Array(w * h * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      const i = (y * w + x) * STRIDE, r = x >= w / 2, b = y >= h / 2;
+      rgba[i] = r ? (b ? 230 : 40) : (b ? 40 : 200);
+      rgba[i + ONE] = r ? (b ? 200 : 170) : (b ? 60 : 40);
+      rgba[i + 2] = r ? (b ? 40 : 60) : (b ? 200 : 40);
+      rgba[i + 3] = ALPHA;
+    }
+  }
+  return { w, h, rgba };
+};
+const fakeCtx = (): { ctx: Canvas2DLike; painted: () => number } => {
+  let count = ZERO;
+  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: () => void (count += ONE) }, painted: () => count };
+};
+async function withFakeBrowserDecode(natW: number, natH: number, run: (calls: unknown[]) => Promise<void>): Promise<void> {
+  const g = globalThis as unknown as Record<string, unknown>, saved = { Image: g["Image"], URL: g["URL"], createImageBitmap: g["createImageBitmap"], document: g["document"] }, calls: unknown[] = [];
+  class FakeImg {
+    src = "";
+    naturalWidth = ZERO;
+    naturalHeight = ZERO;
+    async decode(): Promise<void> { Object.assign(this, { naturalWidth: natW, naturalHeight: natH }); }
+  }
+  g["Image"] = FakeImg;
+  g["URL"] = { createObjectURL: () => "blob:fake", revokeObjectURL: () => undefined };
+  g["createImageBitmap"] = async (_b: Blob, opts?: { resizeWidth: number; resizeHeight: number; resizeQuality: string }) => {
+    calls.push(opts);
+    return { width: opts === undefined ? natW : opts.resizeWidth, height: opts === undefined ? natH : opts.resizeHeight, close: () => undefined };
+  };
+  g["document"] = { createElement: () => ({ width: ZERO, height: ZERO, getContext: () => ({ drawImage: () => undefined, getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * STRIDE).fill(ALPHA) }) }) }) };
+  try {
+    await run(calls);
+  } finally {
+    Object.assign(g, saved);
+  }
+}
+test("SB-1r: Sketch tab renders Reference row with Change label, blank empty subtitle, and no tab bar", () => {
+  sketchReset();
+  openSketchbook(demoFiles(), D_ST, null);
+  const html = sketchSheet();
+  assert.doesNotMatch(html, /role="tablist"/);
+  assert.match(html, /class="sb-ref-row" aria-label="Reference picture"/);
+  assert.match(html, /class="sb-ref-name">No reference<\/span><span class="sb-ref-sub"><\/span>/);
+  assert.match(html, /accept="image\/png,image\/jpeg,image\/webp" aria-label="Change"/);
+  sketchReset();
+});
+test("SB-1r: <=4096 picture decodes at native size and pins to pure src/art downscaleRef and extractRefPalette", async () => {
+  const px = quadrantPixels(64, 48), ref = decodeRefPixels("house-ref.png", px);
+  assert.deepEqual(ref.thumb, downscaleRef(px));
+  assert.deepEqual(ref.extract, extractRefPalette(px));
+  assert.equal(ref.ramps > ZERO, true);
+  await withFakeBrowserDecode(64, 48, async (calls) => {
+    const out = await decodeImageFile(new Blob([new Uint8Array([ONE])]));
+    assert.deepEqual(calls, [undefined]);
+    assert.equal(out.w, 64);
+    assert.equal(out.h, 48);
+  });
+});
+test("SB-1r: >4096 picture bound-resizes with createImageBitmap resizeQuality high; <=4096 stays native", async () => {
+  assert.deepEqual(refDecodeTarget(4000, 3000), { w: 4000, h: 3000, resized: false });
+  assert.deepEqual(refDecodeTarget(4096, 4096), { w: 4096, h: 4096, resized: false });
+  assert.deepEqual(refDecodeTarget(8160, 6144), { w: SB_REF_DECODE_MAX_SIDE, h: 3084, resized: true });
+  assert.deepEqual(refDecodeTarget(12000, 9000), { w: SB_REF_DECODE_MAX_SIDE, h: 3072, resized: true });
+  await withFakeBrowserDecode(12000, 9000, async (calls) => {
+    const out = await decodeImageFile(new Blob([new Uint8Array([ONE])]));
+    assert.deepEqual(calls[ZERO], { resizeWidth: 4096, resizeHeight: 3072, resizeQuality: "high" });
+    assert.equal(out.w, 4096);
+    assert.equal(out.h, 3072);
+  });
+});
+test("SB-1r: busy state disables Change while decoding and stale tokens after close are ignored", () => {
+  sketchReset();
+  openSketchbook(demoFiles(), D_ST, null);
+  const token = sketchBeginRef(SB_REF_DEFAULTS.fallbackNote), busyHtml = sketchSheet();
+  assert.match(busyHtml, /aria-busy="true" data-busy="1"/);
+  assert.match(busyHtml, /class="sb-ref-sub">Reading…<\/span>/);
+  assert.match(busyHtml, /aria-label="Change" disabled>/);
+  assert.equal(sketchState().toast, SB_REF_DEFAULTS.fallbackNote);
+  sketchAct("sb:close");
+  openSketchbook(demoFiles(), D_ST, null);
+  assert.equal(sketchSetRef("late.png", quadrantPixels(32, 32), token), false);
+  sketchRefError(SB_REF_DEFAULTS.badFile, token);
+  assert.equal(sketchState().ref, null);
+  assert.equal(sketchState().toast, null);
+  sketchReset();
+});
+test("SB-1r: 0 ramps and decode errors raise notices, keep previous ref, and stay session-only", () => {
+  sketchReset();
+  const files = demoFiles(), snap = JSON.stringify(files);
+  openSketchbook(files, D_ST, null);
+  assert.equal(sketchSetRef("sheet1_locs.png", quadrantPixels(48, 36)), true);
+  const prev = sketchState().ref;
+  assert.notEqual(prev, null);
+  assert.equal(sketchSetRef("empty.png", { w: 16, h: 16, rgba: new Uint8Array(16 * 16 * STRIDE) }), false);
+  assert.equal(sketchState().ref, prev);
+  assert.equal(sketchState().toast, SB_REF_DEFAULTS.emptyRamps);
+  sketchRefError(SB_REF_DEFAULTS.badFile);
+  assert.equal(sketchState().ref, prev);
+  assert.equal(sketchState().toast, SB_REF_DEFAULTS.badFile);
+  const refCv = fakeCtx(), mainCv = fakeCtx();
+  mountSketchCanvas({ querySelector: (s) => s.includes("data-sb-ref-cv") ? { getContext: () => refCv.ctx } : s.includes("data-sb-canvas") ? { getContext: () => mainCv.ctx } : null });
+  assert.equal(refCv.painted(), ONE);
+  assert.equal(JSON.stringify(files), snap);
+  assert.match(refRowHtml(prev, false), /ramps?<\/span>/);
+  sketchReset();
+});
+test("SB-1r: worker terminates on Close during Reading, drops stale result, and falls back when Worker unavailable", async () => {
+  const g = globalThis as unknown as Record<string, unknown>, saved = { Worker: g["Worker"], OffscreenCanvas: g["OffscreenCanvas"] };
+  const workers: { terminated: boolean; sent: number; reply: (m: WorkerRes) => void }[] = [];
+  class FakeWorker implements WorkerLike {
+    onmessage: ((ev: { readonly data: WorkerRes }) => void) | null = null;
+    onerror: (() => void) | null = null;
+    rec = { terminated: false, sent: ZERO, reply: (m: WorkerRes) => this.onmessage?.({ data: m }) };
+    constructor() { workers.push(this.rec); }
+    postMessage(): void { this.rec.sent += ONE; }
+    terminate(): void { this.rec.terminated = true; }
+  }
+  g["Worker"] = FakeWorker;
+  g["OffscreenCanvas"] = () => undefined;
+  try {
+    assert.equal(hasRefWorker(), true);
+    sketchReset();
+    openSketchbook(demoFiles(), D_ST, null);
+    const tok1 = sketchBeginRef();
+    const p1 = decodeRefInWorker("big.jpg", new Blob([new Uint8Array([ONE])]), tok1);
+    assert.equal(workers.length, ONE);
+    sketchAct("sb:close");
+    assert.equal(workers[ZERO]?.terminated, true);
+    assert.deepEqual(await p1, { tag: "cancelled" });
+    openSketchbook(demoFiles(), D_ST, null);
+    const tok2 = sketchBeginRef(), ref = decodeRefPixels("ok.png", quadrantPixels(32, 32));
+    const p2 = decodeRefInWorker("ok.png", new Blob([new Uint8Array([ONE])]), tok2);
+    workers[ONE]?.reply({ ok: true, token: tok1, ref });
+    workers[ONE]?.reply({ ok: true, token: tok2, ref });
+    const out2 = await p2;
+    assert.equal(out2.tag, "ok");
+    assert.equal(out2.tag === "ok" && sketchApplyRef(out2.ref, tok2), true);
+    assert.equal(sketchState().ref?.name, "ok.png");
+    cancelRefDecode();
+    g["Worker"] = undefined;
+    assert.equal(hasRefWorker(), false);
+  } finally {
+    cancelRefDecode();
+    Object.assign(g, saved);
+    sketchReset();
+  }
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index a43b31c..4477766 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -365,3 +365,13 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-roll-top { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 0 4px; font-size: 0.74rem; font-weight: 700; box-sizing: border-box; }
 .sb-roll-strip .pick canvas { width: 44px; height: 44px; image-rendering: pixelated; image-rendering: crisp-edges; display: block; border-radius: 6px; background: var(--bg); }
 .sb-roll-note { margin: 0; padding: 6px 10px; border-radius: 10px; background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--ink); font-size: 0.78rem; }
+/* SB-1r: Reference row on Sketch tab. */
+.sb-ref-row { flex: none; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 14px; background: var(--surface); border: 1px solid var(--line); box-sizing: border-box; }
+.sb-ref-thumb { flex: none; width: 44px; height: 44px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); display: grid; place-items: center; overflow: hidden; font-size: 0.72rem; font-weight: 700; color: var(--muted); }
+.sb-ref-thumb canvas { width: 44px; height: 44px; image-rendering: pixelated; image-rendering: crisp-edges; display: block; }
+.sb-ref-copy { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
+.sb-ref-name { font-weight: 700; font-size: 0.88rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.sb-ref-sub { font-size: 0.76rem; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.sb-ref-btn { flex: none; min-width: 72px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; border: 2px solid var(--toy-line); background: linear-gradient(180deg, var(--toy-paint-a), var(--toy-paint-b)); color: var(--toy-paint-ink); border-radius: 12px; font-weight: 700; font-size: 0.84rem; cursor: pointer; box-sizing: border-box; }
+.sb-ref-btn[data-busy="1"] { opacity: 0.6; pointer-events: none; }
+.sb-ref-btn input[type="file"] { display: none; }
diff --git a/tools/maker/build.ts b/tools/maker/build.ts
index 9f587a2..e407839 100644
--- a/tools/maker/build.ts
+++ b/tools/maker/build.ts
@@ -4,11 +4,13 @@ import { dirname, join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { ROOT, build as playBuild, refuse, release, sha, toJs } from "../play-stage/build.ts";
 const ENTRY = "tools/maker/home.ts";
+const REF_WORKER = "tools/maker/sketchbook-ref-worker.ts";
 /** Templates are copied as bytes (pictures stay binary-safe); everything else is text. */
 const collect = (root: string, dev: boolean): Map<string, string | Buffer> => {
   const bag = new Map<string, string | Buffer>(), seen = new Set<string>(), temps: string[] = [];
   const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); const raw = readFileSync(join(root, rel === "tools/maker/catalogue.json" ? "behaviour-library/behaviours.json" : rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
   const walkDir = (dir: string, rel: string): void => { for (const name of readdirSync(dir).sort()) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) walkDir(path, next); else { const key = `templates/${next}`; bag.set(key, readFileSync(path)); temps.push(key); } } };
+  walk(REF_WORKER);
   walk(ENTRY); bag.set("tokens.css", readFileSync(join(root, "tools/maker/tokens.css"), "utf8")); bag.set("app.css", readFileSync(join(root, "tools/maker/app.css"), "utf8")); walkDir(join(root, "data/templates"), ""); bag.set("templates/files.json", `${JSON.stringify({ files: temps }, null, 2)}\n`); return bag;
 };
 /** `<out>/maker/index.html` is the only unstamped file. The stamp is 12 hex chars of the sorted path+sha list. */
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index e59ca84..76b409b 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -19,7 +19,8 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
-import { mountSketchCanvas, openSketchbook, sketchAct, sketchPickerOpen, sketchReset, sketchSheet } from "./sketchbook.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchApplyRef, sketchBeginRef, sketchPickerOpen, sketchRefError, sketchReset, sketchSetRef, sketchSheet } from "./sketchbook.ts";
+import { decodeImageFile, decodeRefInWorker, hasRefWorker, SB_REF_DEFAULTS } from "./sketchbook-ref.ts";
 import { SB_SWIPE_CLOSE_PX } from "./sketchbook-picker.ts";
 import { mountPreview, stopPreview } from "./fx-preview.ts";
 import { browserDriver } from "./fx-strip.ts";
@@ -819,6 +820,19 @@ document.addEventListener("keydown", (ev) => {
   ev.preventDefault();
   go("sb:pick:close");
 });
+document.addEventListener("change", (ev) => {
+  const node = ev.target;
+  if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-sb-ref")) return;
+  const file = node.files?.[0];
+  node.value = "";
+  if (file === undefined) return;
+  const useWorker = hasRefWorker(), token = sketchBeginRef(useWorker ? undefined : SB_REF_DEFAULTS.fallbackNote);
+  paint();
+  const done = useWorker
+    ? decodeRefInWorker(file.name, file, token).then((o) => void (o.tag === "ok" ? sketchApplyRef(o.ref, token) : o.tag === "err" ? sketchRefError(SB_REF_DEFAULTS.badFile, token) : undefined))
+    : decodeImageFile(file).then((px) => void sketchSetRef(file.name, px, token)).catch(() => sketchRefError(SB_REF_DEFAULTS.badFile, token));
+  void done.then(() => paint());
+});
 const POINTER_EVENTS = ["pointerdown", "pointermove", "pointerup", "pointercancel"] as const;
 for (const kind of POINTER_EVENTS) {
   document.addEventListener(kind, (ev) => {
diff --git a/tools/maker/sketchbook-ref-worker.ts b/tools/maker/sketchbook-ref-worker.ts
new file mode 100644
index 0000000..7bb27c7
--- /dev/null
+++ b/tools/maker/sketchbook-ref-worker.ts
@@ -0,0 +1,26 @@
+import { decodeRefPixels, readBitmapPixels, refDecodeTarget, SB_REF_DEFAULTS, type BmpLike, type RawCanvasLike, type ResizeOpts, type WorkerRes } from "./sketchbook-ref.ts";
+type Req = { readonly token: number; readonly name: string; readonly file: Blob };
+type WorkerScope = { onmessage: ((ev: { readonly data: Req }) => void) | null; postMessage(msg: WorkerRes, transfer?: readonly ArrayBufferLike[]): void; readonly createImageBitmap?: (b: Blob, opts?: ResizeOpts) => Promise<BmpLike>; readonly OffscreenCanvas?: new (w: number, h: number) => RawCanvasLike };
+const scope = globalThis as unknown as WorkerScope;
+async function runDecode(file: Blob) {
+  if (typeof scope.createImageBitmap !== "function" || scope.OffscreenCanvas === undefined) {
+    throw new Error("worker decode unavailable");
+  }
+  const raw = await scope.createImageBitmap(file);
+  const target = refDecodeTarget(raw.width, raw.height);
+  let bmp = raw;
+  if (target.resized) {
+    raw.close();
+    bmp = await scope.createImageBitmap(file, { resizeWidth: target.w, resizeHeight: target.h, resizeQuality: "high" });
+  }
+  return readBitmapPixels(bmp, new scope.OffscreenCanvas(SB_REF_DEFAULTS.one, SB_REF_DEFAULTS.one));
+}
+scope.onmessage = (ev) => {
+  const { token, name, file } = ev.data;
+  void runDecode(file).then((px) => {
+    const ref = decodeRefPixels(name, px);
+    scope.postMessage({ ok: true, token, ref }, [ref.thumb.rgba.buffer]);
+  }).catch(() => {
+    scope.postMessage({ ok: false, token });
+  });
+};
diff --git a/tools/maker/sketchbook-ref.ts b/tools/maker/sketchbook-ref.ts
new file mode 100644
index 0000000..ab2ee69
--- /dev/null
+++ b/tools/maker/sketchbook-ref.ts
@@ -0,0 +1,124 @@
+import { downscaleRef, extractRefPalette, REF_PALETTE_DEFAULTS, type Downscaled, type PaletteExtract, type RefPixels } from "../../src/art/index.ts";
+import { esc } from "./html.ts";
+import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
+export type SketchRef = { readonly name: string; readonly w: number; readonly h: number; readonly thumb: Downscaled; readonly ramps: number; readonly extract: PaletteExtract };
+export type RefDecodeTarget = { readonly w: number; readonly h: number; readonly resized: boolean };
+export type RefWorkerOutcome = { readonly tag: "ok"; readonly ref: SketchRef } | { readonly tag: "err" } | { readonly tag: "cancelled" };
+export type BmpLike = { readonly width: number; readonly height: number; close(): void };
+export type RawCanvasLike = { width: number; height: number; getContext(k: "2d"): { drawImage(src: unknown, x: number, y: number): void; getImageData(x: number, y: number, w: number, h: number): { readonly data: Uint8ClampedArray } } | null };
+export type ResizeOpts = { readonly resizeWidth: number; readonly resizeHeight: number; readonly resizeQuality: "high" };
+export type WorkerRes = { readonly ok: true; readonly token: number; readonly ref: SketchRef } | { readonly ok: false; readonly token: number };
+export type WorkerLike = { onmessage: ((ev: { readonly data: WorkerRes }) => void) | null; onerror: (() => void) | null; onmessageerror?: (() => void) | null; postMessage(msg: { readonly token: number; readonly name: string; readonly file: Blob }): void; terminate(): void };
+export const SB_REF_DECODE_MAX_SIDE = REF_PALETTE_DEFAULTS.sourceMaxSide;
+export const SB_REF_DEFAULTS = { thumbPx: 44, zero: 0, one: 1, maxRefName: 36, emptyName: "Reference", noRefTitle: "No reference", busyText: "Reading…", emptyRamps: "No colour ramps found in that picture.", badFile: "Couldn't read that reference picture.", fallbackNote: "Background decode unavailable; reading on main thread.", workerFile: "./sketchbook-ref-worker.js" } as const;
+const D = SB_REF_DEFAULTS, EMPTY = "";
+type Host = { readonly Worker?: new (url: URL, opts: { readonly type: "module" }) => WorkerLike; readonly OffscreenCanvas?: unknown; readonly createImageBitmap?: (b: Blob, opts?: ResizeOpts) => Promise<BmpLike>; readonly document?: { createElement(tag: "canvas"): RawCanvasLike }; readonly Image?: new () => { src: string; naturalWidth: number; naturalHeight: number; decode(): Promise<void> }; readonly URL?: { createObjectURL(b: Blob): string; revokeObjectURL(u: string): void } };
+let refWorker: WorkerLike | null = null, refBusyWorker = false, finishPending: ((out: RefWorkerOutcome) => void) | null = null;
+export const hasRefWorker = (): boolean => {
+  const g = globalThis as unknown as Host;
+  return typeof g.Worker === "function" && typeof g.OffscreenCanvas === "function";
+};
+export function cancelRefDecode(): void {
+  const done = finishPending;
+  refWorker?.terminate();
+  refWorker = null;
+  refBusyWorker = false;
+  done?.({ tag: "cancelled" });
+}
+export function decodeRefInWorker(name: string, file: Blob, token: number): Promise<RefWorkerOutcome> {
+  const g = globalThis as unknown as Host;
+  if (typeof g.Worker !== "function" || typeof g.OffscreenCanvas !== "function") return Promise.resolve({ tag: "err" });
+  if (refBusyWorker || refWorker === null) {
+    cancelRefDecode();
+    refWorker = new g.Worker(new URL(D.workerFile, import.meta.url), { type: "module" });
+  }
+  const worker = refWorker;
+  refBusyWorker = true;
+  return new Promise<RefWorkerOutcome>((resolve) => {
+    const settle = (out: RefWorkerOutcome): void => {
+      if (finishPending !== settle) return;
+      finishPending = null;
+      refBusyWorker = false;
+      resolve(out);
+    };
+    finishPending = settle;
+    worker.onmessage = (ev) => {
+      if (ev.data.token !== token) return;
+      settle(ev.data.ok ? { tag: "ok", ref: ev.data.ref } : { tag: "err" });
+    };
+    worker.onerror = worker.onmessageerror = () => void (cancelRefDecode(), settle({ tag: "err" }));
+    worker.postMessage({ token, name, file });
+  });
+}
+export function refDecodeTarget(w: number, h: number): RefDecodeTarget {
+  const long = Math.max(w, h);
+  if (long <= SB_REF_DECODE_MAX_SIDE) return { w, h, resized: false };
+  const scale = SB_REF_DECODE_MAX_SIDE / long;
+  return { w: Math.max(D.one, Math.round(w * scale)), h: Math.max(D.one, Math.round(h * scale)), resized: true };
+}
+export function readBitmapPixels(bmp: BmpLike, cv: RawCanvasLike): RefPixels {
+  try {
+    if (bmp.width > SB_REF_DECODE_MAX_SIDE || bmp.height > SB_REF_DECODE_MAX_SIDE || bmp.width < D.one || bmp.height < D.one) {
+      throw new Error("bounded decode unavailable");
+    }
+    cv.width = bmp.width;
+    cv.height = bmp.height;
+    const ctx = cv.getContext("2d");
+    if (ctx === null) {
+      throw new Error("2d context unavailable");
+    }
+    ctx.drawImage(bmp, D.zero, D.zero);
+    const img = ctx.getImageData(D.zero, D.zero, bmp.width, bmp.height);
+    return { w: bmp.width, h: bmp.height, rgba: new Uint8Array(img.data.buffer, img.data.byteOffset, img.data.byteLength) };
+  } finally {
+    cv.width = D.zero;
+    cv.height = D.zero;
+    bmp.close();
+  }
+}
+const shortName = (raw: string): string => {
+  const clean = raw.trim();
+  if (clean.length === D.zero) return D.emptyName;
+  return clean.length > D.maxRefName ? clean.slice(D.zero, D.maxRefName - D.one) + "…" : clean;
+};
+export function decodeRefPixels(name: string, px: RefPixels): SketchRef {
+  const thumb = downscaleRef(px), extract = extractRefPalette(px);
+  return { name: shortName(name), w: px.w, h: px.h, thumb, ramps: extract.ramps.length, extract };
+}
+export async function decodeImageFile(file: Blob): Promise<RefPixels> {
+  const g = globalThis as unknown as Host;
+  if (typeof g.createImageBitmap !== "function" || g.document === undefined || g.Image === undefined || g.URL === undefined) {
+    throw new Error("image decode unavailable");
+  }
+  const url = g.URL.createObjectURL(file);
+  let natW: number = D.zero, natH: number = D.zero;
+  try {
+    const img = new g.Image();
+    img.src = url;
+    await img.decode();
+    natW = img.naturalWidth;
+    natH = img.naturalHeight;
+  } finally {
+    g.URL.revokeObjectURL(url);
+  }
+  if (natW < D.one || natH < D.one) {
+    throw new Error("reference size unreadable");
+  }
+  const target = refDecodeTarget(natW, natH);
+  const bmp = target.resized ? await g.createImageBitmap(file, { resizeWidth: target.w, resizeHeight: target.h, resizeQuality: "high" }) : await g.createImageBitmap(file);
+  return readBitmapPixels(bmp, g.document.createElement("canvas"));
+}
+const rampLabel = (n: number): string => String(n) + (n === D.one ? " ramp" : " ramps");
+export function refRowHtml(ref: SketchRef | null, busy: boolean): string {
+  const thumb = ref === null ? '<span class="sb-ref-thumb is-empty" aria-hidden="true">IMG</span>' : '<span class="sb-ref-thumb"><canvas data-sb-ref-cv="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas></span>';
+  const title = ref === null ? D.noRefTitle : ref.name, sub = busy ? D.busyText : ref === null ? EMPTY : rampLabel(ref.ramps);
+  const busyRow = busy ? ' aria-busy="true" data-busy="1"' : EMPTY, busyBtn = busy ? ' data-busy="1"' : EMPTY, disAttr = busy ? " disabled" : EMPTY;
+  return '<section class="sb-ref-row" aria-label="Reference picture"' + busyRow + ">" + thumb + '<div class="sb-ref-copy"><span class="sb-ref-name">' + esc(title) + '</span><span class="sb-ref-sub">' + esc(sub) + '</span></div><label class="btn ghost sb-ref-btn"' + busyBtn + '>Change<input type="file" data-sb-ref="1" accept="image/png,image/jpeg,image/webp" aria-label="Change"' + disAttr + "></label></section>";
+}
+export function mountRef(root: PickerHost, ref: SketchRef | null): void {
+  if (ref === null) return;
+  const el = root.querySelector('canvas[data-sb-ref-cv="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+  const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
+  if (ctx === null) return;
+  drawThumb(ctx, { w: ref.thumb.w, h: ref.thumb.h, rgba: ref.thumb.rgba, foot: [D.zero, D.zero], k: D.one, shadow: [], warnings: [] }, D.thumbPx);
+}
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index 99a806d..af601fe 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -1,4 +1,4 @@
-import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues, type RollResult } from "../../src/art/index.ts";
+import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues, type RefPixels, type RollResult } from "../../src/art/index.ts";
 import type { DocText } from "../../src/editor/project/home.ts";
 import { readRecipeDoc, RECIPE_FILE_RE, resolveRecipeTile } from "../../src/project/read/index.ts";
 import { parseProject } from "./project-files.ts";
@@ -7,6 +7,7 @@ import { starterEmpty, starterRecipes } from "./starter.ts";
 import { studioShell } from "./studio.ts";
 import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRef, pickerSheetHtml, recipeButtonHtml, type Canvas2DLike, type PickerHost, type SketchOrigin, type SketchRecipeItem } from "./sketchbook-picker.ts";
 import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
+import { cancelRefDecode, decodeRefPixels, mountRef, refRowHtml, SB_REF_DEFAULTS, type SketchRef } from "./sketchbook-ref.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
 export type { Canvas2DLike, SketchRecipeItem };
@@ -18,11 +19,12 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; ref: SketchRef | null; refBusy: boolean; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, roll: null, pickedSlot: null, rollNote: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, ref: null, refBusy: false, roll: null, pickedSlot: null, rollNote: null });
 let state: SketchState = blankState();
+let refSeq = ZERO;
 /** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
 export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
   const byId = new Map<string, SketchRecipeItem[]>();
@@ -75,10 +77,14 @@ export const sketchPickerOpen = (): boolean => state.open && state.pickerOpen;
 export const sketchState = (): Readonly<SketchState> => state;
 export function sketchReset(): void {
   clearThumbCache();
+  cancelRefDecode();
+  refSeq += 1;
   state = blankState();
 }
 export function openSketchbook(files: DocText, stageId: string, sel: unknown): { readonly toast: string | null } {
   clearThumbCache();
+  cancelRefDecode();
+  refSeq += 1;
   const parsed = parseProject(files), docs: Obj = parsed.ok ? parsed.files : {};
   const items = listProjectRecipes(docs), tile = tileForStage(docs, stageId);
   if (items.length === ZERO) {
@@ -97,13 +103,15 @@ export function openSketchbook(files: DocText, stageId: string, sel: unknown): {
   const { seed, params } = paramsForRef(chosen.ref, origin);
   const toast = placed !== null && exact === undefined ? "This object's recipe can't be shown. Showing " + chosen.name + "." : null;
   const baked = bakeRecipe(chosen.doc, params, seed, tile);
-  state = { open: true, empty: null, items, origin, pickerOpen: false, returnFocus: false, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked, roll: null, pickedSlot: null, rollNote: null };
+  state = { open: true, empty: null, items, origin, pickerOpen: false, returnFocus: false, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked, ref: null, refBusy: false, roll: null, pickedSlot: null, rollNote: null };
   return { toast };
 }
 export function sketchAct(act: string): { readonly closed: boolean } {
   if (!state.open) return { closed: false };
   if (act === "sb:close") {
     clearThumbCache();
+    cancelRefDecode();
+    refSeq += 1;
     state = blankState();
     return { closed: true };
   }
@@ -148,6 +156,30 @@ export function sketchAct(act: string): { readonly closed: boolean } {
   return { closed: false };
 }
 /** Pure nearest-neighbour canvas renderer + Grid (1 px cell at 2x/4x, 8 px at 1x) + Foot overlay. */
+export function sketchBeginRef(notice?: string): number {
+  refSeq += 1;
+  if (state.open) {
+    state = { ...state, refBusy: true, toast: notice === undefined ? state.toast : notice };
+  }
+  return refSeq;
+}
+export function sketchApplyRef(next: SketchRef, token?: number): boolean {
+  if (!state.open || (token !== undefined && token !== refSeq)) return false;
+  if (next.ramps === ZERO) {
+    state = { ...state, refBusy: false, toast: SB_REF_DEFAULTS.emptyRamps };
+    return false;
+  }
+  state = { ...state, ref: next, refBusy: false, toast: null };
+  return true;
+}
+export function sketchSetRef(name: string, px: RefPixels, token?: number): boolean {
+  if (!state.open || (token !== undefined && token !== refSeq)) return false;
+  return sketchApplyRef(decodeRefPixels(name, px), token);
+}
+export function sketchRefError(message: string, token?: number): void {
+  if (!state.open || (token !== undefined && token !== refSeq)) return;
+  state = { ...state, refBusy: false, toast: message };
+}
 export function drawSketchPreview(ctx: Canvas2DLike, baked: BakedRecipe, zoom: SketchZoom, grid: boolean, foot: boolean): void {
   const cw = baked.w * zoom, ch = baked.h * zoom, img = ctx.createImageData(cw, ch), dst = img.data, src = baked.rgba;
   for (let py = ZERO; py < baked.h; py++) {
@@ -198,6 +230,7 @@ export function mountSketchCanvas(root: CanvasHost): void {
     const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
     if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
   }
+  mountRef(root, state.ref);
   mountRoll(root, state.roll);
   if (state.pickerOpen) {
     mountPickerSheet(root, state.items, state.origin, state.tile);
@@ -224,7 +257,7 @@ export function sketchSheet(): string {
     : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
-  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div></div>';
+  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + refRowHtml(state.ref, state.refBusy) + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div></div>';
   const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
   return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
 }
```
