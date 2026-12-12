# step-f3c-b2s: the GPU look sets up and zooms steadily (QA's F3c-b2 r5 phone tables; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2s          Revision: r6 (EA kit, 2026-12-12; **new in r6**, numbered with its stack: F3c-b2 r6 below it, F3c-b2t r6 above it). F3c-b2 r5 passed QA's hand-back review (`docs/qa/step-f3c-b2-r5-handback-review.md`, sha256 `43fa7acae993c447ec624a48ffd58f94db16487cc8e084d196a59bddd87537dc`) and QA's r5b rework check (`docs/qa/step-f3c-b2-b2t-r5b-rework-check.md`, sha256 `c06bde28287d70faf636b477c17662373d68a92e7c53d094d7cda1bebdded479`), but **failed QA's r5 phone tables** (`docs/qa/step-f3c-b2-r5-phone-tables.md`, sha256 `469e0568e962c8f980403aa6a3d1694805d953610c604de69b62b440fe8f1f4f`) on five items: (1) setup frames over 8 ms; (2) a Red Magic zoom-step gap; (3) capacity growth during the `?cell=48` walk; (4) Red Magic `?cell=48` Test open 2 at p95 9.5–9.8 ms; (5) V2, the trial's scale seated after the page's first frame. F3c-b2 sits at 396 of its 400 counted lines and the fixes need about 225, so they are this stacked step; this guide and F3c-b2 r6's supersede the r5 kit PRs #153 and #154 (CoS closes them; nothing of r5's kits merges).
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **F3c-b2 r6's builder head** (branch `step/step-f3c-b2-r6-chatA`, after QA's OK on it), or main after F3c-b2 r6 merges. Its counted files must equal F3c-b2 r6's trial tree **`7b64ad5f87901f0fa9625a9e0bad8142bbde4310`** (commit `cd82b5fa35018278294376e0b6b61bdde789be6c`, on main `bfa775e9`). Green on that base: **1352 pass, 0 fail** (`tests/FLOOR` 1352). If any counted file differs, stop and report (EA re-cuts).
Branch: step/step-f3c-b2s-r6-chatA, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2s-r6-chatA` only.
Hand-back location: handback/step-f3c-b2s/r6/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).

> **F3c-b2 and F3c-b2s merge together, and only after the phone rows pass.** QA's OK on the code is not enough: the merge waits on the CEO's rows from the r6 trial page (step-f3c-b2t r6, stacked on this step; § Phone-run checklist) on the Red Magic and the S21. Publishing the trial page needs the CEO's typed OK.

Depends on (cited by sha, read only; builders never edit `docs/**`):
- **QA's r5 phone tables** (sha256 `469e0568e962c8f980403aa6a3d1694805d953610c604de69b62b440fe8f1f4f`): the five items this step answers, one Ruling each (Rulings 1–5).
- **F3c-b2 r6's guide** (`docs/maker/steps/step-f3c-b2.md` after the kit push, sha256 `bcd26e5637cbf72bc8a887a60f8b27ca3e7aad0acfd8d9b0baa5815544439f39`): everything there stands (one WebGL2 pass at highp, no read-back, one look per page, the HUD ungraded, the named fallback, the unchanged-frame skip, `VIEW_B`/`ART_B`/`CAP_B`). This step changes only what the Rulings below name.
- BUILD_GUIDE.md: Law 12 (every default named), Law 13 (every buffer has a stated bound), Rule 8 (one statement per line; a braceless `if` only for `return` or `continue`), the one-clock rule (no clock or randomness in `src/**`). handoff/HAND-BACK.md.
- **The CEO's rules (typed, 10 Dec, via CoS):** every slice is judged at a **4 ms target** per frame, with 8 ms only a backstop; "fix later" covers only the `?cell=48` floor pan.
- **CoS choice A for the CEO (11 Dec):** the GPU context's one frame at the first Test open is reported, not gated; the plain picture shows meanwhile; no prewarm while the editor idles.
Read first: `src/runtime/canvas/sun-gl.ts` and `src/runtime/host/raf-driver.ts` as F3c-b2 r6 leaves them, then the shipped test, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-b2s/` (4 files plus `SHA256SUMS`, sha256 `cc097708590d336d560c1b0a9e2f0b3e64e224697396bd55ca161e51f98457fe`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/runtime/render/sun-driver.test.ts` verbatim to the same path in the repo (it replaces F3c-b2's); the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
The look F3c-b2 draws, made steady on the phones: no setup frame but the context's over 8 ms, the first graded frame with nothing left to do for the first time, zoom steps that cost what other graded frames cost (look on or off), a walk past the project's pinch floor that grows the GPU buffers at most once and never in a frame that draws anew, and a trial page that measures what players get. No game rule, no stored field, no setting, nothing in `src/core` or `src/sim`.

## Why r6 (plain words)
QA's phone tables found five things. (1) **Opening Test:** the step that made all the GPU memory at once, and the first real picture, each took more than 8 ms on a phone. Now the memory is made one piece per frame (size, then the picture's texture, then the mask's), each piece waits until the phone says the last one is done, and the first full upload and the first copy back are done while nothing is drawn, so the first real picture has nothing new to do. (2) **Zooming on the Red Magic** cost more than other frames. With the look off the art canvas was still resized each zoom step, and the mask buffer was remade each step; now both only ever grow, and only in frames that draw nothing. (3) **The `?cell=48` walk** grew the GPU memory six times as it zoomed out, in frames that were drawing. Now the memory is sized once for this project's pinch floor; a walk past it (only `?cell` or `?kx` can) grows it once, straight to a bounded size, in frames that draw nothing new, with the plain picture meanwhile. (4) **Test open 2 at `?cell=48`** was not an open: r5's trial left the camera at the floor row's zoom and loaded no art, so the row timed the floor pan again (the CEO's "fix later"). r6's trial opens it at Test's own seat with the page's art, as the maker does. (5) **V2:** the trial set its zoom after the page's first frame; the trial now seats Test's camera inside the first frame's own callback, before anything draws, and checks the first drawn frame's scale.
While testing, EA found that Test redraws every frame whenever FX lights are live (the lights plan is a new object each step, so the driver sees a change), which meant setup and growth could wait forever for a frame that draws nothing. A frame that only reuses the last image has the same spare time, so it may now run one setup stage too (Ruling 6).

## Rulings
1. **Setup, one GPU piece per frame, each behind the last one's fence (QA item 1).** **Root cause:** r5's `alloc` stage sized the GL canvas and made both textures in one frame (9–14.5 ms on the phones), and the first graded frame made the first full uploads and the first composite back. **Fix:** `SUN_STAGES` = `["context", "vs", "fs", "link", "wait", "check", "size", "art", "mask", "upload", "warm", "back", "settle"]`. `size` (the GL canvas at the capacity), `art` (unit 0, immutable `texStorage2D` RGBA8) and `mask` (unit 1, R8) are three stages; `upload` sends the host's whole art canvas and mask buffer once; `warm` is the 1 px draw; `back` composites 1 px of the GL canvas onto the art canvas (at the capacity's far corner, outside the view the board shows); `settle` waits. Every GPU stage ends on `fenced()` (a fence, a flush, the wait count reset) and the next starts only when `gate()` sees it signalled, or after `SUN_GL.linkWaitFrames` frames. So the first graded frame repeats work the GPU has already done once.
2. **Zoom steps resize nothing, look on or off (QA item 2).** **Root cause:** with the look off (no GL capacity) the art canvas followed the view, and with it on the mask buffer was a new `Uint8Array` whenever the view's size changed. **Fix:** the driver's art canvas and mask buffer (`room`) only grow: `grow(w, h)` sizes both to at least the view rounded up to `capStep` (and the look's capacity), only in a frame that draws nothing (the floor's view) or by skipping one draw when a view is past them; the mask the look reads is `room.subarray(0, w * h)`, a view of the one buffer, re-taken on the new buffer when it grows. Test open 2 starts at the look's capacity (`grow(1, 1)` at construction).
3. **Capacity: sized once; past it, one regrow (QA item 3; Law 13).** **Root cause:** r5 regrew by each larger view during the walk, in the frame that drew it. **Fix:** setup sizes the capacity for the pinch floor's view (`sunFloorS`). A drawn frame never allocates: `fits(w, h)` is false past the capacity, so that frame draws the plain picture and `fits` records the size it turned down (`want`); `wait` is then true and the next frames that draw nothing new rerun the stages from `size` (`REGROW_AT`), straight to `SUN_GL.growPx` (2^18) px of that view's shape (at least the view), deleting the textures they replace. **Bound:** capacity ≤ max(the largest view asked, `growPx` px of its shape) rounded up to `capStep`; the driver's bytes stay `room × VIEW_B + art canvas × ART_B + capacity × CAP_B` (headless `?cell=48`: about 3.8 MB, under the 8 MB gate).
4. **Test open 2 (QA item 4): measured and explained.** r5's trial ran open 2 at the floor row's scale with no art loaded (every frame graded at the floor's 373 × 502 art px), so its 9.5–9.8 ms on the Red Magic is the floor pan's cost, which the CEO's "fix later" covers; it is not a setup cost (QA saw 0 setup calls). r6's trial (step-f3c-b2t r6) opens it at Test's seat with the page's loader and splits its frame (look, blit, rest). The on-top mask's off-the-map fill now runs a row at a time (`sunTop`), the same px as before.
5. **V2 (QA item 5)** is the trial page's (step-f3c-b2t r6: the trial seats the camera in the first frame's callback and checks the first drawn frame's scale). Nothing here.
6. **A frame that reuses the last image may run one stage (EA r6 find).** Test redraws every frame while FX lights are live (the scene link's lit set is a new object each pose step, so `lighting.plan` misses its cache and the driver's `rev` moves), so "only in frames that draw nothing" could starve setup and regrowth. A frame whose signature equals the last graded one does no art redraw, upload or GL pass (the blit only), so `drawSun` runs `quiet()`: one look stage, only once the art canvas already holds the floor's view (sizing it then would blank the image the frame shows). The FX lights redraw is a carry for its owner.
7. **Named defaults (Law 12).** `SUN_GL.growPx` 2^18; `SUN_STAGES` and `REGROW_AT` (`SUN_STAGES.indexOf("size")`); `WARM_PX` 1; the driver's `NO_CAP` 0. F3c-b2's names stand.
8. **Floor.** `tests/FLOOR` = the base's pass count + 3 (two r6 driver tests and the reused-frame test): 1355 on F3c-b2 r6.

## Files (every counted file's blob must equal this table)
| File | Change | Lines | Blob (trial) |
|---|---|---|---|
| `src/runtime/canvas/sun-gl.ts` | edited | +52 −31 | `3e655835bf286ac32badb742d7aad05a3bdcd5b6` |
| `src/runtime/host/raf-driver.ts` | edited | +40 −8 | `a3f643def9a67a70499087fb9f90b4b9671ccd13` |
| `src/runtime/render/sun.ts` | edited | +4 −1 | `8f4780016fe93abd1ade6ea1b432521755715f59` |
| `tests/FLOOR` | edited | +1 −1 | `4422c3ed26a1f93be30fa02e8af715916f7baceb` |
| `tests/runtime/render/sun-driver.test.ts` | shipped in the kit, copied verbatim | +64 −23 | `2d79fd99585fb21ee59a02628e0e297e2b0d3816` |

Counted: 225 lines against F3c-b2 r6 (limit 400 per step; numstat, `handback/**` and `package-lock.json` excluded).

## The diff (make exactly this; the shipped test is in the kit)
```diff
diff --git a/src/runtime/canvas/sun-gl.ts b/src/runtime/canvas/sun-gl.ts
index e09c056..3e65583 100644
--- a/src/runtime/canvas/sun-gl.ts
+++ b/src/runtime/canvas/sun-gl.ts
@@ -1,22 +1,27 @@
 import { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH } from "../render/index.ts";
 /** F3c-b2 (EA rulings 10 and 11 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
- * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing. */
-export const SUN_GL = { context: "webgl2", attrs: { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false }, highpBits: 23, capStep: 64, linkWaitFrames: 30 } as const;
+ * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing.
+ * r6 (phone tables r5): a drawn frame never allocates (`fits` says no and the frame shows the plain picture); a view past the capacity regrows it once, straight to `growPx` (at least that view), in frames that draw nothing. */
+export const SUN_GL = { context: "webgl2", attrs: { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false }, highpBits: 23, capStep: 64, linkWaitFrames: 30, growPx: 2 ** 18 } as const;
 /** Named fallback: no WebGL2, no fragment highp (mediump cannot hold the U4 gate), a failed compile or link, or a lost context draw the frame ungraded, said once, until the context is restored. */
 export const SUN_GL_FALLBACK = "ungraded";
-/** Setup (CoS 11 Dec: the one context hitch at the first Test open accepted, no other frame over the 8 ms backstop): one stage per frame that draws nothing (the driver's call), the plain picture until the last. "wait" holds at most `linkWaitFrames` such frames (fewer once the link's fence signals or KHR_parallel_shader_compile says done) so the GPU process finishes the link before it is asked; "warm" is a 1 px draw so a driver that compiles at first draw does it here, and "settle" holds (as "wait") until the GPU has done it, so the first graded frame waits on nothing. */
-export const SUN_STAGES = ["context", "vs", "fs", "link", "wait", "check", "alloc", "warm", "settle"] as const;
-const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 } as const, NO_BITS = 0, WARM_PX = 1;
+/** Setup (CoS 11 Dec: the one context hitch at the first Test open accepted, no other frame over the 8 ms backstop): one stage per frame that draws nothing (the driver's call), the plain picture until the last. "wait" holds at most `linkWaitFrames` such frames (fewer once the link's fence signals or KHR_parallel_shader_compile says done) so the GPU process finishes the link before it is asked; "warm" is a 1 px draw so a driver that compiles at first draw does it here, and "settle" holds (as "wait") until the GPU has done it, so the first graded frame waits on nothing.
+ * r6: the allocation is three stages, one GPU piece each (the GL canvas size, the art texture, the mask texture, immutable texStorage2D); each GPU stage ends on a fence and the next starts only once it signals (or after `linkWaitFrames`); "upload" makes the first full uploads (the host's art canvas and mask buffer) and "back" the first composite onto the art canvas, each behind a fence too, so the first graded frame does nothing for the first time. */
+export const SUN_STAGES = ["context", "vs", "fs", "link", "wait", "check", "size", "art", "mask", "upload", "warm", "back", "settle"] as const;
+const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 } as const, NO_BITS = 0, WARM_PX = 1, REGROW_AT = SUN_STAGES.indexOf("size");
 type Obj = object;
 type GlConst = "TEXTURE_2D" | "TEXTURE0" | "RGBA" | "RGBA8" | "R8" | "RED" | "UNSIGNED_BYTE" | "NEAREST" | "CLAMP_TO_EDGE" | "TEXTURE_MIN_FILTER" | "TEXTURE_MAG_FILTER" | "TEXTURE_WRAP_S" | "TEXTURE_WRAP_T" | "UNPACK_ALIGNMENT" | "UNPACK_COLORSPACE_CONVERSION_WEBGL" | "NONE" | "VERTEX_SHADER" | "FRAGMENT_SHADER" | "LINK_STATUS" | "HIGH_FLOAT" | "TRIANGLES" | "SYNC_GPU_COMMANDS_COMPLETE" | "SYNC_STATUS" | "SIGNALED";
 export type Gl = Record<GlConst, number> & {
   createShader(type: number): Obj | null, shaderSource(s: Obj, src: string): void, compileShader(s: Obj): void, getExtension(name: string): unknown, flush(): void, fenceSync(c: number, f: number): Obj | null, getSyncParameter(s: Obj, n: number): unknown, createProgram(): Obj | null, attachShader(p: Obj, s: Obj): void, linkProgram(p: Obj): void, getProgramParameter(p: Obj, n: number): unknown, useProgram(p: Obj): void,
-  getUniformLocation(p: Obj, name: string): Obj | null, uniform1i(at: Obj | null, v: number): void, uniform2f(at: Obj | null, a: number, b: number): void, getShaderPrecisionFormat(s: number, p: number): { readonly precision: number } | null, createTexture(): Obj | null, bindTexture(t: number, tex: Obj | null): void, activeTexture(unit: number): void, texParameteri(t: number, p: number, v: number): void, pixelStorei(p: number, v: number): void, texStorage2D(t: number, levels: number, fmt: number, w: number, h: number): void,
+  getUniformLocation(p: Obj, name: string): Obj | null, uniform1i(at: Obj | null, v: number): void, uniform2f(at: Obj | null, a: number, b: number): void, getShaderPrecisionFormat(s: number, p: number): { readonly precision: number } | null, createTexture(): Obj | null, deleteTexture(tex: Obj | null): void, bindTexture(t: number, tex: Obj | null): void, activeTexture(unit: number): void, texParameteri(t: number, p: number, v: number): void, pixelStorei(p: number, v: number): void, texStorage2D(t: number, levels: number, fmt: number, w: number, h: number): void,
   texSubImage2D(...a: readonly (number | Obj)[]): void, viewport(x: number, y: number, w: number, h: number): void, drawArrays(mode: number, first: number, n: number): void, isContextLost(): boolean,
 };
 export type GlCanvas = { width: number; height: number; getContext(id: typeof SUN_GL.context, attrs: typeof SUN_GL.attrs): Gl | null; addEventListener?(type: string, fn: (e?: { preventDefault(): void }) => void): void };
-/** `ready(view)` runs at most one setup stage (sized for that art view, one px past each edge) and says whether the look can grade; `apply`, only in a frame where `ready` said true, grades the top-left w x h of `art` and draws it 1:1 onto `back` (the graded w x h sits at the GL canvas's bottom-left); `cap` is that canvas's size and how often it was made. */
-export type SunGl = { ready(view: { readonly artW: number; readonly artH: number }): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; apply(art: Obj, back: { drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void }, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean): boolean };
+/** `ready(view, warm)`, only in a frame that draws nothing, runs at most one setup (or regrow) stage, sized for that art view one px past each edge (at least the largest view `fits` turned down) and warmed with `warm`, and says whether the look can grade. `fits(w, h)`, in a drawn frame, says whether it can grade a w x h view now (no stage, no allocation). `apply`, only in a frame where `fits` said true, grades the top-left w x h of `art` and draws it 1:1 onto `back` (the graded w x h sits at the GL canvas's bottom-left). `cap` is that canvas's size and how often it was made. */
+export type Back = { drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void };
+/** What "upload" sends and "back" draws onto: the host's art canvas, its mask buffer and the art canvas's 2D context, each at least the view. */
+export type Warm = { readonly art: Obj; readonly top: Uint8Array; readonly back: Back };
+export type SunGl = { ready(view: { readonly artW: number; readonly artH: number }, warm: Warm): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; fits: (w: number, h: number) => boolean; apply(art: Obj, back: Back, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean): boolean };
 const f = (n: number): string => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 = (a: readonly number[]): string => `vec3(${a.map(f).join(", ")})`, [DA, DB] = SHAFT.dir;
 /** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
 const F64_ZERO_LN = -1075 * Math.LN2;
@@ -63,9 +68,11 @@ export function sunGl(key: object, make: () => GlCanvas, warn: Ear["warn"]): Sun
 /** One GL pass on `canvas`. `ear.warn` hears the first fallback only; a restored context sets up again, stage by stage, like the first. */
 function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
   let gl: Gl | null = null, stage = 0, dead = false, waited = 0, prog: Obj | null = null, said = false, fence: Obj | null = null;
-  const cap = { w: 0, h: 0, allocs: 0 }, at: Record<"tile" | "view" | "sky", Obj | null> = { tile: null, view: null, sky: null };
-  /** r5: a fence after the link and after the warm-up, polled once a frame (never waited on), says the GPU has done that work. */
+  const cap = { w: 0, h: 0, allocs: 0 }, want = { w: 0, h: 0 }, tex: (Obj | null)[] = [null, null], at: Record<"tile" | "view" | "sky", Obj | null> = { tile: null, view: null, sky: null };
+  /** r5: a fence after the link and after the warm-up, polled once a frame (never waited on), says the GPU has done that work. r6: after every GPU stage, and `gate` lets the next stage run once it signals (or after `linkWaitFrames`). */
   const signalled = (g: Gl): boolean => fence !== null && g.getSyncParameter(fence, g.SYNC_STATUS) === g.SIGNALED;
+  const fenced = (g: Gl): boolean => ((fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0)), g.flush(), (waited = 0), true);
+  const gate = (g: Gl): boolean => fence === null || signalled(g) || (waited += 1) >= SUN_GL.linkWaitFrames ? ((fence = null), (waited = 0), true) : false;
   const fail = (why: string): boolean => ((dead = true), said || ear.warn(`sunny look ${SUN_GL_FALLBACK}: ${why}`), (said = true), false);
   const attach = (g: Gl, type: number, src: string): boolean => {
     const s = g.createShader(type);
@@ -76,20 +83,23 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
     g.attachShader(prog, s);
     return true;
   };
-  /** Grow-only: a view over the capacity remakes the canvas and both textures (unit 0 the art view, unit 1 the mask), rounded up to capStep. */
-  const alloc = (g: Gl, w: number, h: number): void => {
-    if (w <= cap.w && h <= cap.h) return;
-    [cap.w, cap.h] = [Math.max(cap.w, Math.ceil(w / SUN_GL.capStep) * SUN_GL.capStep), Math.max(cap.h, Math.ceil(h / SUN_GL.capStep) * SUN_GL.capStep)];
+  /** Grow-only, rounded up to capStep: the first size is the view asked; a regrow goes straight to `growPx` px of that view's shape (at least the view), so a walk past the capacity regrows once (Law 13). */
+  const size = (w: number, h: number): void => {
+    const k = cap.w === 0 ? 1 : Math.max(1, Math.sqrt(SUN_GL.growPx / (w * h)));
+    [cap.w, cap.h] = [Math.max(cap.w, Math.ceil((w * k) / SUN_GL.capStep) * SUN_GL.capStep), Math.max(cap.h, Math.ceil((h * k) / SUN_GL.capStep) * SUN_GL.capStep)];
     [canvas.width, canvas.height] = [cap.w, cap.h];
-    for (const [unit, fmt] of [g.RGBA8, g.R8].entries()) {
-      g.activeTexture(g.TEXTURE0 + unit);
-      g.bindTexture(g.TEXTURE_2D, g.createTexture());
-      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]] as const) g.texParameteri(g.TEXTURE_2D, k, v);
-      g.texStorage2D(g.TEXTURE_2D, 1, fmt, cap.w, cap.h);
-    }
     cap.allocs += 1;
   };
-  const steps: readonly ((g: Gl, cw: number, ch: number) => boolean)[] = [
+  /** One immutable texture at the capacity: unit 0 the art view (RGBA8), unit 1 the mask (R8); a regrow deletes the one it replaces. */
+  const make = (g: Gl, unit: number, fmt: number): void => {
+    g.activeTexture(g.TEXTURE0 + unit);
+    g.deleteTexture(tex[unit] ?? null);
+    tex[unit] = g.createTexture();
+    g.bindTexture(g.TEXTURE_2D, tex[unit] ?? null);
+    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]] as const) g.texParameteri(g.TEXTURE_2D, k, v);
+    g.texStorage2D(g.TEXTURE_2D, 1, fmt, cap.w, cap.h);
+  };
+  const steps: readonly ((g: Gl, cw: number, ch: number, warm: Warm) => boolean)[] = [
     (g) => ((g.getShaderPrecisionFormat(g.FRAGMENT_SHADER, g.HIGH_FLOAT)?.precision ?? NO_BITS) < SUN_GL.highpBits ? fail("no highp float") : (g.getExtension(PARALLEL.ext), true)),
     (g) => attach(g, g.VERTEX_SHADER, SUN_VS),
     (g) => attach(g, g.FRAGMENT_SHADER, SUN_FS),
@@ -103,26 +113,37 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       for (const name of ["tile", "view", "sky"] as const) at[name] = g.getUniformLocation(prog, name);
       return true;
     },
-    (g, cw, ch) => (alloc(g, cw, ch), true),
-    (g) => (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), (fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0)), g.flush(), (waited = 0), true),
-    (g) => (waited += 1) >= SUN_GL.linkWaitFrames || signalled(g),
+    (g, cw, ch) => gate(g) && (size(cw, ch), fenced(g)),
+    (g) => gate(g) && (make(g, 0, g.RGBA8), fenced(g)),
+    (g) => gate(g) && (make(g, 1, g.R8), fenced(g)),
+    (g, cw, ch, warm) => gate(g) && (g.activeTexture(g.TEXTURE0), g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RGBA, g.UNSIGNED_BYTE, warm.art), g.activeTexture(g.TEXTURE0 + 1), g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RED, g.UNSIGNED_BYTE, warm.top), fenced(g)),
+    (g) => gate(g) && (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), fenced(g)),
+    (g, _cw, _ch, warm) => gate(g) && (warm.back.drawImage(canvas, 0, cap.h - WARM_PX, WARM_PX, WARM_PX, cap.w - WARM_PX, cap.h - WARM_PX, WARM_PX, WARM_PX), fenced(g)),
+    (g) => gate(g),
   ];
   canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), fail("context lost")));
-  canvas.addEventListener?.("webglcontextrestored", () => (([gl, stage, dead, waited, prog, cap.w, cap.h] = [null, 0, false, 0, null, 0, 0])));
-  const ready = (view: { readonly artW: number; readonly artH: number }): boolean => {
+  canvas.addEventListener?.("webglcontextrestored", () => (([gl, stage, dead, waited, prog, fence, cap.w, cap.h, tex[0], tex[1]] = [null, 0, false, 0, null, null, 0, 0, null, null])));
+  const fits = (w: number, h: number): boolean => w <= cap.w && h <= cap.h;
+  const ready = (view: { readonly artW: number; readonly artH: number }, warm: Warm): boolean => {
     if (dead || gl?.isContextLost() === true) return false;
-    if (stage === steps.length) return true;
+    const w = Math.max(view.artW + 1, want.w), h = Math.max(view.artH + 1, want.h);
+    if (stage === steps.length && fits(w, h)) return true;
+    stage = stage === steps.length ? REGROW_AT : stage;
     gl ??= canvas.getContext(SUN_GL.context, SUN_GL.attrs);
     if (gl === null) return fail("no WebGL2");
-    stage += steps[stage]?.(gl, view.artW + 1, view.artH + 1) === true && !dead ? 1 : 0;
+    stage += steps[stage]?.(gl, w, h, warm) === true && !dead ? 1 : 0;
     return stage === steps.length;
   };
   return {
     ready, cap,
+    fits(w, h) {
+      const ok = !dead && stage === steps.length && fits(w, h);
+      [want.w, want.h] = ok || dead ? [want.w, want.h] : [Math.max(want.w, w), Math.max(want.h, h)];
+      return ok;
+    },
     apply(art, back, top, w, h, tileW, tileH, on) {
       const g = gl;
-      if (g === null) return false;
-      alloc(g, w, h);
+      if (g === null || !fits(w, h)) return false;
       g.viewport(0, 0, w, h);
       g.activeTexture(g.TEXTURE0);
       g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, art);
@@ -135,6 +156,6 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       back.drawImage(canvas, 0, cap.h - h, w, h, 0, 0, w, h);
       return true;
     },
-    get wait() { return !dead && stage < steps.length; },
+    get wait() { return !dead && (stage < steps.length || !fits(want.w, want.h)); },
   };
 }
diff --git a/src/runtime/host/raf-driver.ts b/src/runtime/host/raf-driver.ts
index 2cc49e6..a3f643d 100644
--- a/src/runtime/host/raf-driver.ts
+++ b/src/runtime/host/raf-driver.ts
@@ -1,5 +1,5 @@
 import { type Clock } from "../../core/clock/index.ts";
-import { canvas2d, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
+import { canvas2d, SUN_GL, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
 import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunTop, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList } from "../render/index.ts";
 
 type Listen = { addEventListener(type: string, fn: () => void): void; removeEventListener(type: string, fn: () => void): void };
@@ -35,9 +35,11 @@ export const SUN_DEFAULT = false;
 export const SUN_SKY = true;
 /** UX addendum (2): the band the look never touches (the in-game HUD). */
 export const HUD_BAND = "ui";
-/** The look's bytes (Law 13, reported as sun.bytes): per art px of the view the mask 1; per px of the art canvas 4 (N1: it is drawn at the GL capacity once that is made, the view its top-left, so a zoom step resizes nothing); per px of the GL capacity, the GL canvas 4, the art texture 4 and the mask texture 1. Nothing else is kept. */
+/** The look's bytes (Law 13, reported as sun.bytes): per px of the art canvas the mask buffer 1 and the canvas 4 (N1, r6: both grow only, in frames that draw nothing, to the GL capacity or else the pinch floor's view, the view their top-left, so a zoom step resizes nothing, look on or off); per px of the GL capacity, the GL canvas 4, the art texture 4 and the mask texture 1. Nothing else is kept. */
 export const VIEW_B = 1, ART_B = 4, CAP_B = 9;
 const NO_WARN = (): void => undefined;
+/** EA r6: no look (look off by option) has no capacity, so the art canvas grows for the view alone. */
+const NO_CAP = 0, roundUp = (n: number): number => Math.ceil(n / SUN_GL.capStep) * SUN_GL.capStep;
 const LITE = { frames: 60, onMs: 25, offMs: 18, holdMs: 10_000, holdMaxMs: 300_000, gapMs: 1000 } as const;
 
 export function createDriver(o: DriverOptions): Driver {
@@ -68,7 +70,7 @@ export function createDriver(o: DriverOptions): Driver {
   const alphas = new Map<string, Pixels>(), sunStats = { passes: 0, skips: 0, bytes: 0, allocs: 0 }, drawn = art ?? backend, standing = new Set<number>();
   /** UX addendum (2): the HUD band is drawn onto the art view after the look, ungraded; this pen draws without clearing the frame. */
   const hudPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => art?.drawImage(...a), fillRect: (...a) => art?.fillRect(...a) };
-  let top = new Uint8Array(0), graded = "", gradedOf: RenderScene | null = null;
+  let top = new Uint8Array(0), room = top, graded = "", gradedOf: RenderScene | null = null;
   /** Alpha for the "on top" mask: the host's pixels, else one read of the loaded sheet, kept for at most imagesMax ids. */
   const alphaOf = (id: string): Pixels | undefined => {
     const px = o.pixels?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
@@ -81,20 +83,25 @@ export function createDriver(o: DriverOptions): Driver {
     const w = fit.artW + 1, h = fit.artH + 1, fit1: Fit = { ...fit, s: 1, devW: w, devH: h, padX: 0, padY: 0 };
     const cam1: Cam = { ...cam, devX: Math.floor(cam.devX / fit.s), devY: Math.floor(cam.devY / fit.s) }, raw = buildDrawList(scene, fit1, cam1, o.clock.now(), o.clock.stepMs), list = steadyUi(raw, cam1.devX - Math.floor(base.devX / fit.s), cam1.devY - Math.floor(base.devY / fit.s));
     if (art === null || artC === null || artG === null || main === null || look === null) return list.dueMs;
-    const on = !look.wait && look.ready(fit);
+    const on = !look.wait && look.fits(w, h);
     /** QA must-fix 3: a drawn frame whose draw list, view, pan, lights, tile layers, loaded art and look state equal the last graded frame's reuses that image (no upload, no GL pass). */
     const sig = `${w}x${h}@${scene.tileW}x${scene.tileH}|${on}|${cam1.devX},${cam1.devY}|${images.size}|${JSON.stringify(view.lights ?? null)}|${JSON.stringify(list.cmds)}`;
     const world: DrawList = { ...list, cmds: list.cmds.filter((cmd) => cmd.band !== HUD_BAND) }, hud: DrawList = { cmds: list.cmds.filter((cmd) => cmd.band === HUD_BAND), dueMs: list.dueMs };
     const same = sig === graded && scene.ground === gradedOf?.ground && scene.above === gradedOf.above && !art.busy();
     sunStats.skips += same ? 1 : 0;
+    /** EA r6: a frame that reuses the last image (no art redraw, upload or GL pass; the blit only) has an undrawn frame's spare budget, so it may run one look stage too (Test redraws every frame while FX lights are live). */
+    if (same && quiet(fit, scene)) {
+      stats.rev += 1;
+    }
     if (!same) {
       art.world(scene, stats.rev);
       const lights = view.lights;
-      present(art, { ...fit1, devW: Math.max(w, look.cap.w), devH: Math.max(h, look.cap.h) }, world, clear, lights === undefined ? undefined : () => art.lights(lights, fit1, cam1));
-      top = top.length === w * h ? top : new Uint8Array(w * h);
+      present(art, { ...fit1, devW: Math.max(w, artC.width), devH: Math.max(h, artC.height) }, world, clear, lights === undefined ? undefined : () => art.lights(lights, fit1, cam1));
+      room = room.length >= w * h ? room : new Uint8Array(w * h);
+      top = top.length === w * h ? top : room.subarray(0, w * h);
       const graded1 = on && (sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing), look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY));
       sunStats.passes += graded1 ? 1 : 0;
-      [sunStats.bytes, sunStats.allocs] = [w * h * VIEW_B + artC.width * artC.height * ART_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
+      [sunStats.bytes, sunStats.allocs] = [room.length * VIEW_B + artC.width * artC.height * ART_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
       present(hudPen, fit1, hud, clear);
       graded = on && !graded1 ? "" : sig;
       gradedOf = scene;
@@ -104,6 +111,29 @@ export function createDriver(o: DriverOptions): Driver {
     backend.endFrame();
     return list.dueMs;
   };
+  /** EA r6 (phone tables r5): the art canvas and the mask buffer only grow, to at least w x h (and the look's capacity) rounded up to capStep, in a frame that draws nothing; says whether they did. */
+  const grow = (w: number, h: number): boolean => {
+    const gw = Math.max(roundUp(w), look?.cap.w ?? NO_CAP), gh = Math.max(roundUp(h), look?.cap.h ?? NO_CAP);
+    if (artC === null || (artC.width >= gw && artC.height >= gh)) return false;
+    [artC.width, artC.height, graded] = [Math.max(artC.width, gw), Math.max(artC.height, gh), ""];
+    room = new Uint8Array(artC.width * artC.height);
+    top = room.subarray(0, top.length);
+    return true;
+  };
+  /** Test open 2 (EA r5 ruling 1): they start at the look's capacity, so its first frame draws graded. */
+  grow(1, 1);
+  /** A frame that draws nothing sizes them for the pinch floor's view (that frame only), so look on or off a zoom step resizes nothing; else it runs at most one look stage (setup or regrow). */
+  const floorOf = (fit: Fit, scene: RenderScene): Fit => fitView(fit.devW, fit.devH, Math.min(fit.s, o.sunFloorS?.() ?? fit.s), scene.tileW, scene.tileH);
+  const stageOf = (v: Fit): boolean => artC !== null && artG !== null && look?.wait === true && look.ready(v, { art: artC, top: room, back: artG });
+  const prep = (fit: Fit, scene: RenderScene): boolean => {
+    const v = floorOf(fit, scene);
+    return !grow(v.artW + 1, v.artH + 1) && stageOf(v);
+  };
+  /** A reused frame runs a stage only once they hold the floor's view (sizing them would blank the image it shows). */
+  const quiet = (fit: Fit, scene: RenderScene): boolean => {
+    const v = floorOf(fit, scene);
+    return artC !== null && artC.width > v.artW && artC.height > v.artH && stageOf(v);
+  };
   const onVis = (): void => {
     if (o.env.document.visibilityState === "hidden") { if (handle !== 0) o.env.cancelAnimationFrame(handle); handle = 0; lastTs = null; frac = 0; return; }
     if (live && !disposed && handle === 0) handle = o.env.requestAnimationFrame(frame);
@@ -136,7 +166,9 @@ export function createDriver(o: DriverOptions): Driver {
     const cam = shakeCam(base, (view.shake?.x ?? 0) * fit.s, (view.shake?.y ?? 0) * fit.s, current.cols * current.tileW, current.rows * current.tileH, fit);
     const stamp: FrameStamp = { rev: stats.rev, tMs: o.clock.now(), s: fit.s, devW: fit.devW, devH: fit.devH, camDevX: cam.devX, camDevY: cam.devY };
     /** EA r5 rulings 1 and 2: while the look sets up, one stage runs in a frame that draws nothing (its whole budget spare, the plain picture still up; never Test's first frame or one that builds), sized for the pinch floor; the stage that finishes asks for a graded draw. */
-    if (!needsDraw(prev, due, stamp) && !(drawn.busy() && (!drawn.stats.missing || drawn.stats.capped))) return void (stats.rev += look?.wait === true && look.ready(fitView(fit.devW, fit.devH, Math.min(fit.s, o.sunFloorS?.() ?? fit.s), current.tileW, current.tileH)) ? 1 : 0);
+    if (!needsDraw(prev, due, stamp) && !(drawn.busy() && (!drawn.stats.missing || drawn.stats.capped))) return void (stats.rev += prep(fit, current) ? 1 : 0);
+    /** A view past them (past the pinch floor) skips this frame's draw: they grow, the last picture stays one frame, and the next frame draws. */
+    if (art !== null && grow(fit.artW + 1, fit.artH + 1)) return;
     if (art !== null) {
       prev = stamp;
       due = drawSun(current, fit, cam, base, view);
diff --git a/src/runtime/render/sun.ts b/src/runtime/render/sun.ts
index 1afc4f6..8f47800 100644
--- a/src/runtime/render/sun.ts
+++ b/src/runtime/render/sun.ts
@@ -60,8 +60,11 @@ export function sunTables(w: number, h: number, tileW: number, tileH: number, sk
 /** The "on top" mask, from this frame's draw list (UX Q2b): a pixel is 1 where a standing object or unit (`stand`) is the last base draw, 0 under ground and above-unit tiles (trees). Off the map (outside `map`, view px x0, y0, x1, y1) is 1: no shafts on the letterbox. */
 export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number], stand: Set<number> = new Set()): void {
   const [mx0, my0, mx1, my1] = map;
+  /** EA r6 (phone tables r5, ?cell=48 open 2): off the map 1, on it 0, a row at a time (native fill, not a branch per px). */
   for (let y = 0; y < h; y += 1) {
-    for (let x = 0; x < w; x += 1) out[y * w + x] = x < mx0 || y < my0 || x >= mx1 || y >= my1 ? 1 : 0;
+    out.fill(1, y * w, y * w + w);
+    const inMap = y >= my0 && y < my1;
+    out.fill(0, y * w + Math.min(w, Math.max(0, Math.ceil(mx0))), inMap ? y * w + Math.max(0, Math.min(w, Math.ceil(mx1))) : y * w);
   }
   /** QA (F3c-b1 note): the caller passes one Set it reuses every frame (the driver does), refilled here; it never holds more than this list's standing cmds. */
   stand.clear();
diff --git a/tests/FLOOR b/tests/FLOOR
index cdd1bbd..4422c3e 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1352
+1355
```

## Tests (the shipped test, `tests/runtime/render/sun-driver.test.ts`, sha256 `39f638759371ff20da5739362d3d26389f2e42598dfeca58d9695f4c025323f3`)
- F3c-b2: one GL pass grades the world exactly as the JS reference does, once; the HUD is drawn after it, ungraded (UX addendum 2) (37.480492ms)
- F3c-b2: without WebGL2, without highp or with a failed link the frame draws ungraded, and the fallback is said once (10.517371ms)
- F3c-b2: a lost context draws ungraded with no GL call until it is restored; a compile still running draws ungraded too (51.191964ms)
- F3c-b2: a drawn frame equal to the last graded one reuses its image: no upload, no GL pass (QA must-fix 3); the next Test open in the same page takes over the one look (EA r5 ruling 1) (22.062643ms)
- F3c-b2 r6: named defaults (Law 12), a highp shader; setup runs one stage per frame that draws nothing, one GPU piece each behind the last one's fence, the warm-up uploading the full view, the plain picture shown untouched until the last (V1); a zoom step reallocates and resizes nothing (Law 13, N1) (57.499132ms)
- F3c-b2s (QA r5, ?cell=48 zoom steps): a view past the capacity regrows it once, straight to growPx px, in frames that draw nothing (the plain picture meanwhile); no drawn frame makes a texture or sizes a canvas (35.781118ms)
- F3c-b2s (r6 smoke): a page that redraws every frame unchanged (a new scene object each frame, as Test's FX lights make) still sets up and regrows, one stage in each reused frame, and grades (76.664719ms)
- F3c-b2s (QA r5, zoom steps with the look off): forced redraws through s 1, 3, 2 never resize the art canvas, sized once for the pinch floor's view in a frame that draws nothing (29.834273ms)
- F3c-b2: the on-top mask refills one reused Set, never holding more than this list's standing cmds (QA's F3c-b1 note) (0.481794ms)
- F3c-b: every constant of the r6b chain is named, with its r6b value (Law 12) (1.2779ms)
- F3c-b: the output rounds half to even, then clamps (0.482168ms)
- F3c-b: glow and wash sit at the view's top-left and the vignette scales with the view, whatever its size (66.665649ms)
- F3c-b: the sky band is one tile tall, 8 steps of 16 - 2k Bayer sixteenths at 6/32, and off for the gate run (6.742946ms)
- F3c-b: the on-top mask comes from this frame's draw list, so a walking unit never takes a shaft stripe (8.42922ms)

## Plants (`plants-f3c-b2s.py`, 30; each alone must fail a test)
The 13 F3c-b2 plants whose anchors this step rewrites are carried, re-anchored ("b2 …"); F3c-b2's own `plants-f3c-b2.py` runs on F3c-b2 r6 (its base). F3c-b1's M5 anchors the per-px off-map line that Ruling 4 replaces with the row fill, so it is carried as "b1 M5"; F3c-b1's `plants-f3c-b1.py` runs in full on the base and without M5 on this step. G = Ruling 1, C = Ruling 3, Z = Ruling 2, T = Ruling 4, Q = Ruling 6.
- b2 D6 linkWaitFrames 30 -> 2
- b2 F1 a pass runs while setup is unfinished or the context is lost (no ungraded fallback)
- b2 F7 a restored context keeps the old setup (no stage re-run on the new context)
- b2 A3 the stage that ends setup asks for no graded frame
- b2 M1 the mask buffer is made again every frame
- b2 M2 the mask is unbounded (four bytes per art px)
- b2 R1 the GL buffers follow the view (remade whenever its size differs)
- b2 S1 two setup stages in one frame
- b2 S7 no settle after the warm-up (the first graded frame waits on the GPU)
- b2 S3 no warm-up draw
- b2 S4 a setup stage runs in a frame that draws (Test's first frame, a pan or a building frame)
- b2 V1 every setup frame redraws the board (r4's AGAIN, the frame the trial's floor blip rode on)
- b2 N1 the art canvas follows the view (resized on every zoom step)
- G1 the next GPU stage does not wait for the last one's fence
- G2 the GL canvas and both textures made in one frame
- G3 no first full uploads in setup (the first graded frame makes them)
- G4 no first composite back in setup
- G5 a GPU stage ends on no fence (the next one never waits)
- C1 a regrow grows only to the view (one regrow per larger level)
- C2 growPx 2^18 -> 2^20
- C3 a view past the art canvas is drawn (and resizes it) in that frame
- C4 a view that fits no longer is not remembered (the look never regrows)
- Z1 Test open 2's art canvas starts at 1 px (its first frame sizes it instead of drawing)
- Z2 the art canvas and mask buffer are not sized in frames that draw nothing
- Z3 each zoom step makes its own mask buffer
- Z4 a regrow leaves the mask view on the buffer it replaced (two kept, the upload reads the old one)
- Q1 a frame reusing the last image runs no look stage (a page that redraws every frame never sets up)
- b1 M5 the off-map edge takes shafts (F3c-b1's M5, re-anchored on the row fill)
- T1 the row fill's left map edge rounds down (a px half off the map counted on it)
- T2 rows above or below the map are cleared too

## Kit smoke (`smoke.mjs`; at 390 and 360)
F3c-b2 r6's checks 1–12, with the stages of Ruling 1 (check 10: each stage in its own frame, in order, none in a frame that draws anew), plus **13** (no WebGL2: Test's whole pinch range with forced redraws resizes no 2D canvas; Ruling 2) and **14** (s 1, past the pinch floor: the first frame plain, the look regrows once with 2 textures only in frames that draw nothing new, then grades; a second walk allocates nothing; Ruling 3). Check 14 runs before check 5's s 1 reference check. On this step, run this smoke rather than F3c-b2's (whose check 10 lists r5's stages).

## Phone-run checklist (the CEO's run; CoS records it; **the merge of F3c-b2 and F3c-b2s waits on these rows**)
Publishing: CoS builds the r6 trial page (step-f3c-b2t r6: `node tools/f3c-b-trial/build.ts <out>` on that step's builder head) and publishes it at gh-pages `f3c-b/` **only after the CEO's typed OK**. On each phone open `…/f3c-b/`, `…/f3c-b/?cap=60`, `…/f3c-b/?cell=48` and `…/f3c-b/?look=off`, wait for the table, send a screenshot; on the S21, also a screen recording of `?cell=48` from the tap to the first row.
1. **Gate (unchanged from r5):** every row PASS on both phones, plain and capped: frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB, no context loss, ≥ 600 frames; the context's frame is reported, not gated (CoS choice A); **every other setup frame and the first graded frame ≤ 8 ms**; **Test open 2: GL setup calls 0**; **no V1 or V2** (the first-frame line PASS; no frame at another zoom in the recording); the zoom row's scale steps **p95 ≤ 8.3 ms and within 1 ms of its other graded frames**. The CEO's **4 ms target** is printed on every row and recorded alongside; the floor pan is covered by "fix later" if it alone fails.
2. **GPU allocations:** 0 on every row; with `?cell=48` (and `?kx`) the zoom row may show at most 2 (the one regrow), and the header's "GPU allocs in frames that drew anew" stays 0.
3. **Check line:** `GL vs the JS reference on this device …: 0 px off by more than 2`.
If any row fails (other than the floor pan), nothing merges; EA reads the split and cuts the follow-up.

## Acceptance
- Every counted file's blob equals the Files table; 225 counted lines or fewer; nothing else changed.
- `npm ci && npm run green` exits 0 at 1355 or more, 0 failing; `check:floor`, `check:diff` (findings 0), `check:state` and `check:law` exit 0; F3c-b1's gate test still prints `U4 gate: 0 px off by more than 2`.
- `tsc -p tools/tsconfig.json`: only the three known lines (tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053); root tsc 0 errors; `eslint --max-warnings 0` clean; Rule 8 scan 0.
- `plants-f3c-b2s.py` 30/30; F3c-b2's 43/43 and F3c-b1's 35/35 on the base; F3c-b1 without M5 (34/34), F3c-a, F3c-T3, F3c-T2 and F3c-T as § EA trial record.
- The kit smoke passes at 390 and 360 (30 ok); the 25 smokes give the same counts as on the base.
- Nothing in `src/core/**` or `src/sim/**`; no clock or randomness in `src/**`; no read-back; `tools/art-bake/body.ts` blob `4977e22c…`.

## Must NOT
No edits outside the Files list. Nothing in `src/core/**`, `src/sim/**`, `src/project/**`, `src/rules/**`, `tools/**` (step-f3c-b2t owns the trial page and its page hook), `data/**`, `fixtures/**`, `docs/**`, any kit folder, any other test or smoke, `package.json` or `package-lock.json`. No game rule, stored field or setting; no clock or randomness in `src/**`; no WebGL1 or mediump path, no second GL pass, no read-back; no dependency; no bare literal default. Never publish the trial page.

## Not in this step (carries)
- **Test redraws every frame while FX lights are live** (the lit set is a new object each pose step; `lighting.plan` caches by identity): a CPU cost on every such frame and the reason for Ruling 6. Owner: the FX/lighting slice; one key compare would fix it.
- **The `?cell=48` floor pan** (the CEO's "fix later"): its cost is the composite of a 373 × 502 art view.
- **slice.json.js** (carried as before), **the maker-Test recording**, and **the Red Magic's clock-down spikes** (no engine fix).
- **The first graded frame on the phones:** headless it is the steady graded cost plus the board's first full paint; if a phone still shows it over 8 ms, EA's next cut moves the board's first full paint into setup.

## Open points for QA (EA)
(1) The three-step stack (F3c-b2 r6 = r5's code re-cut; F3c-b2s; F3c-b2t) instead of one step over 400. (2) Ruling 6 loosens r5's "setup only in frames that draw nothing" to "frames that draw nothing new"; the stage still never runs in a frame that redraws the art, uploads or grades. (3) r5's headless rows ran at 1 board px per CSS px (headless Chrome reports `devicePixelContentBoxSize` in CSS px); r6's runner drops that field so the board is the phone's (1116 × 1503 at 372 × 681, dpr 3), and the r5 numbers in § EA trial record were re-measured the same way.

## EA trial record
EA trialled this guide locally (not on GitHub): trial commit `da5468a9ae2f148046064c73bfe9177e4e88f831`, tree `2460aaa4064a536dd784fb869294fcd3599f2f28`, on F3c-b2 r6's trial `cd82b5fa35018278294376e0b6b61bdde789be6c` (tree `7b64ad5f87901f0fa9625a9e0bad8142bbde4310`) on main `bfa775e9`; 225 counted lines. step-f3c-b2t r6 is stacked on it (`e0132c9b603f98fb739e6cd8c428df2ba06485ac`).
Fresh-clone verify (`tools/verify-f3c-b2s.sh`, out dir `verify-out/`; summaries):
```text
main bfa775e98beff29f13db321265ce5bb38d422d1f
main tree matches
origin/main bfa775e98beff29f13db321265ce5bb38d422d1f
base (main + F3c-b2 r6) 68370eb819f925b45ee7d198fc137cca0c98df82 tree 7b64ad5f87901f0fa9625a9e0bad8142bbde4310
base tree matches F3c-b2 r6's trial tree
base tests/FLOOR 1352
head 1c2d9a93c51423831f80edf7f4dcd66527fd284c
tree 2460aaa4064a536dd784fb869294fcd3599f2f28
counted paths match trial tree 2460aaa4064a536dd784fb869294fcd3599f2f28
src/core unchanged
src/sim unchanged
src/project unchanged
src/rules unchanged
tools unchanged
data unchanged
fixtures unchanged
docs unchanged
handoff unchanged
body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6
tests/FLOOR 1355
numstat matches
counted 225 (+161 -64)
ℹ tests 1355; ℹ pass 1355; ℹ fail 0; check:floor OK (pass 1355, floor 1355); check:state OK (src); check:law OK (src); check:diff findings: 0 (base bfa775e9); green exit 0
driver and sun tests exit 0
lint exit 0
rule-8 findings: 0
src lines importing tools/: 0
src/core and src/sim changed files: 0
Math.random or Date or performance in sun.ts, sun-gl.ts and raf-driver.ts: 0
getImageData, putImageData, readPixels or willReadFrequently in raf-driver.ts and sun-gl.ts: 0
texStorage2D calls in sun-gl.ts: 2 (make() only)
precision lines in SUN_FS: 2 highp, 0 lower
anchors 30, each once in its file, none inside another in the same file: bad 0
plants: F3c-b2s 30/30, F3c-b1 without M5 (carried as b1 M5) 34/34, F3c-a 38/38, F3c-T3 21/21, F3c-T2 18/18, F3c-T 18/18, F3c-b2 on the base (F3c-b2 r6) 43/43, F3c-b1 on the base 35/35
ok   1 look on the GPU, held frames reuse it @390: GL passes 27 in 31 drawn frames (13 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 390x664 s 2, look memory 1.31 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @390: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @390: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 256 -> 448, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @390 s 2: 196x333 art px, mask ones 51545: 0 px off by more than 2, worst 0
ok   5 GL equals the JS reference @390 s 1: 391x665 art px, mask ones 243688: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 11 at the first frame (the sheets' alpha, once), 11 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 7.60 ms, look CPU side p95: upload 0.40, GL draw 0.00, composite 6.30 ms over 241 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 4.21 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @390: context f6 5.2 ms, vs f8 0.6 ms, fs f10 0.5 ms, link f12 0.6 ms, wait f14 0.4 ms, check f18 1.4 ms, size f22 1.3 ms, art f24 0.6 ms, mask f26 0.3 ms, upload f28 1.0 ms, warm f30 0.4 ms, back f34 2.0 ms, graded f40 5.3 ms; drawn setup frames f2, f4, f20, f36
PROXY @390 setup (proxy only, frame ms per stage): context 5.2, vs 0.6, fs 0.5, link 0.6, wait 0.4, check 1.4, size 1.3, art 0.6, mask 0.3, upload 1.0, warm 0.4, back 2.0; first graded frame 5.3 ms (upload 0.2, GL draw 0.0, composite 3.1); worst non-context 2.0 ms
ok   11 a zoom walk reallocates nothing @390: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, 2D canvas resizes 0, look memory 4.21 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 6.40 ms, max 6.50 ms over 38 frames
ok   12 Test open 2: setup 0, every drawn frame graded @390: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 9 frames: 9 GL passes + 0 reused
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 14 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @390: s 6 down to 2 and back (9 steps, 11 drawn frames): 2D canvas resizes 0
ok   9 lost context: ungraded, said once, graded again once restored @390: passes 13 -> 13 while lost (a pan was drawn), 29 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 27 in 31 drawn frames (13 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 360x620 s 2, look memory 1.00 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @360: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @360: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 192 -> 448, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @360 s 2: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 361x621 art px, mask ones 207854: 0 px off by more than 2, worst 0
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 11 at the first frame (the sheets' alpha, once), 11 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 4.90 ms, look CPU side p95: upload 0.40, GL draw 0.10, composite 3.70 ms over 240 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 4.21 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @360: context f5 4.3 ms, vs f7 0.5 ms, fs f9 0.4 ms, link f11 0.6 ms, wait f13 0.5 ms, check f19 1.1 ms, size f21 2.3 ms, art f23 0.6 ms, mask f25 0.4 ms, upload f27 1.0 ms, warm f29 0.5 ms, back f33 2.1 ms, graded f39 3.3 ms; drawn setup frames f2, f3, f17, f35
PROXY @360 setup (proxy only, frame ms per stage): context 4.3, vs 0.5, fs 0.4, link 0.6, wait 0.5, check 1.1, size 2.3, art 0.6, mask 0.4, upload 1.0, warm 0.5, back 2.1; first graded frame 3.3 ms (upload 0.2, GL draw 0.0, composite 1.3); worst non-context 2.3 ms
ok   11 a zoom walk reallocates nothing @360: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, 2D canvas resizes 0, look memory 4.21 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 5.00 ms, max 5.10 ms over 38 frames
ok   12 Test open 2: setup 0, every drawn frame graded @360: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 9 frames: 9 GL passes + 0 reused
ok   7 quiet, no fallback said @360: ok
ok   8 no WebGL2: Test draws ungraded and says so once @360: 14 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @360: s 6 down to 2 and back (9 steps, 10 drawn frames): 2D canvas resizes 0
ok   9 lost context: ungraded, said once, graded again once restored @360: passes 13 -> 13 while lost (a pan was drawn), 28 after restoreContext; said [sunny look ungraded: context lost], errors []
SMOKE PASS
exit 0
smokes (trial vs base): 24 and 24 of 25 exit 0
s6b-levels trial: 4 of 4 solo runs pass
s6b-levels base: 3 of 4 solo runs pass (24 of 25 each: the trial run's s6b-levels and the base run's s6c-checkpoint timed out while EA ran other headless work; s6b-levels rerun solo, alternating)
s8c trial: 4 of 4 solo runs pass
s8c base: 4 of 4 solo runs pass
```
**Headless proxy, r5 against r6 (QA's items).** Headless desktop Chrome, SwiftShader GL, CPU throttled ×4, 372 × 681 CSS px at dpr 3 (board 1116 × 1503 px, the Red Magic's), the same runner for both pages; **proxy only**: a desktop CPU doing the GPU's work, so it shows where the time goes and that the gates read, not phone speed.

| Set | Page | Worst other setup frame | First graded frame | still / pan p95 | Zoom p95 · scale steps vs other | Zoom GPU allocs | Floor p95 | Test open 2 |
|---|---|---|---|---|---|---|---|---|
| plain | r5 | 4.7 ms | 14.5 ms | 7.6 / 8.5 | 6.4 · 7.1 vs 6.4 | 0 | 6.9 | p95 4.6, 179 graded + 0 reused |
| plain | r6 | 6.5 ms | 14.5 ms | 7.2 / 6.9 | 6.4 · 7.1 vs 7.2 (reused 6.3) | 0 | 6.8 | p95 6.1, 91 graded + 89 reused, at s 6 |
| ?cap=60 | r5 | 6.1 ms | 17.2 ms | 8.9 / 8.2 | 6.2 · 8.9 vs 6.0 | 0 | 7.1 | p95 5.6, 179 graded + 0 reused |
| ?cap=60 | r6 | 6.3 ms | 15.4 ms | 7.3 / 6.8 | 5.9 · 6.0 vs 7.5 (reused 5.8) | 0 | 6.5 | p95 5.4, 113 graded + 64 reused, at s 6 |
| ?look=off | r5 | 0.0 ms | 0.0 ms | 2.9 / 2.8 | 2.4 · 2.9 vs 2.3 | 0 | 3.4 | p95 1.0, 0 graded + 0 reused |
| ?look=off | r6 | 0.0 ms | 0.0 ms | 3.2 / 2.9 | 2.3 · 2.8 vs n/a (reused 2.3) | 0 | 3.2 | p95 1.7, 0 graded + 66 reused, at s 6 |
| ?cell=48 | r5 | 4.7 ms | 15.9 ms | 7.5 / 8.2 | 13.4 · 26.3 vs 13.2 | 6 | 16.3 | p95 14.4, 148 graded + 0 reused |
| ?cell=48 | r6 | 5.1 ms | 13.4 ms | 7.9 / 7.2 | 13.8 · 12.2 vs 15.6 (reused 13.5) | 2 | 15.8 | p95 11.6, 124 graded + 55 reused, at s 6 |

The r6 trial page's fresh-clone rows (unthrottled) are in step-f3c-b2t r6's § EA trial record.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` lines and the exit codes of typecheck, lint, deps, check:floor, check:diff, check:state and check:law, plus the message of every failing test if any), Gate (the two U4 lines), Plants (each set's count line), Smoke (the 25 smokes with their ok counts, any solo reruns with both rates, the kit smoke's lines including PROXY), tsc (the error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12: every default you kept), Helpers & self-review.
**CEO rule (typed OK, 4 Dec):** save only the test summary plus any failure messages; never commit a test-output log.
**No local paths:** `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f3c-b2s` prints `handback paths: 0 hits`.
