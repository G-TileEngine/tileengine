# step-f3c-b2s: the GPU look is shown as it is (QA's F3c-b2 r6 phone tables; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2s          Revision: **r7c** (EA kit, 2026-12-13; the new cut after QA's r7b recheck, `docs/qa/step-f3c-b2-r7b-recheck.md` (sha256 `8a184a7f9972567a7d668b8176f793abb59efe7d349aab60edec831ba76ca378`): **R4** (the play page's board background covered the GL pane), **R2b** (the screenshot moment, b2t's `?hold=1`) and the checklist's 2.625 note, on top of r7b's R1, R2 and R3 from QA's r7 kit review `docs/qa/step-f3c-b2-r7-kit-review.md` (sha256 `db0addb0bc2ad0cb7ad9ef62c85135c961dad872d44d34655dede93ca5ad71cf`); **same branch and names as r7**; stacked on F3c-b2 r6, **unchanged**, below it and F3c-b2t r7 above it). **r7 supersedes F3c-b2s r6** (builder branch `step/step-f3c-b2s-r6-chatA`, PR #156, never merged): r7 is a whole re-cut of this step on F3c-b2 r6, r6's code plus the r7 Rulings below. r6 failed QA's r6 phone tables (`docs/qa/step-f3c-b2-r6-phone-tables.md`, sha256 `110c94efae24aa921355173c2dd158093199473a3f589e1a31dbc1f95f291dd9`; addendum 1 sha256 `468ee1777323ba944b2791becd8974f43db9f8af893b0c199f1e4d2ff9fda378`; addendum 2 sha256 `c8998b0c5fed2de4d8b5541414f2aa9494308eaac57072d2eba1aeee71f339ef`) on F1 (Red Magic WebView: the copy of the graded picture onto the board, 8.2 to 9.2 ms a frame), F3 (the `size` setup frame over 8 ms), F4 (zoom steps above other graded frames), F5 (the first graded frame at 8.1 ms) and, in the trial page, F2 (V2) and F6 (the dropped share); F2 and F6 are step-f3c-b2t r7's.
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **F3c-b2 r6's builder head** (branch `step/step-f3c-b2-r6-chatA`, `9d88aa4e`, after QA's OK on it), or main after F3c-b2 r6 merges. Its counted files (src, tests, tools, data, fixtures, scripts, package.json) must equal F3c-b2 r6's trial tree **`7b64ad5f87901f0fa9625a9e0bad8142bbde4310`**; EA's r7 trial applies F3c-b2 r6's patch byte for byte on main `c6f45d7c` (tree `fbaae86a91d7c3dd180f08c61b481ac46d879911`). Green on that base: **1352 pass, 0 fail** (`tests/FLOOR` 1352). If any counted file differs, stop and report (EA re-cuts).
Branch: step/step-f3c-b2s-r7-chatA, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2s-r7-chatA` only.
Hand-back location: handback/step-f3c-b2s/r7/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).

> **F3c-b2 and F3c-b2s merge together, and only after the phone rows pass.** QA's OK on the code is not enough: the merge waits on the CEO's rows from the r7 trial page (step-f3c-b2t r7, stacked on this step; § Phone-run checklist) on the Red Magic (Chrome and the stock Browser via Game Space) and the S21. Publishing the trial page needs the CEO's typed OK.

Depends on (cited by sha, read only; builders never edit `docs/**`):
- **QA's r6 phone tables and addenda 1 and 2** (shas above): F1, F3, F4 and F5 are this step's (Rulings 1 to 8).
- **F3c-b2 r6's guide** (`docs/maker/steps/step-f3c-b2.md`, sha256 `bcd26e5637cbf72bc8a887a60f8b27ca3e7aad0acfd8d9b0baa5815544439f39`): everything there stands (one WebGL2 pass at highp, no read-back, one look per page, the HUD ungraded, the named fallback, the unchanged-frame skip, `VIEW_B`/`ART_B`/`CAP_B`).
- **F3c-b2s r6's guide** (`docs/maker/steps/step-f3c-b2s.md` on main, sha256 `a6ee6624f76e304acec345caa167dd4e8ae471cedc93df18586de71b3f5409d2`): its Rulings 1 to 8 stand as r7 carries them (setup one GPU piece per undrawn frame behind polled fences; the art canvas and mask buffer only grow; a drawn frame never allocates; one regrow to `growPx`; a reused frame may run one stage; the row fill), except where Rulings 1 to 8 below change them.
- **QA's r6 kit review** (sha256 `6611d513e90a0ef98790962fbd4fd8d389fe52ea85bfa0aa64e18b1c25c5733b`), notes N2 and N5 (folded in: Ruling 9).
- BUILD_GUIDE.md: Law 12 (every default named), Law 13 (every buffer has a stated bound), Rule 8 (one statement per line; a braceless `if` only for `return` or `continue`), the one-clock rule (no clock or randomness in `src/**`). handoff/HAND-BACK.md.
- **The CEO's rules (typed, 10 Dec, via CoS):** a **4 ms target** per frame, 8 ms only a backstop. **CoS choice A (11 Dec):** the GPU context's one frame at the first Test open is reported, not gated.
- **The CEO's r7 ruling (13 Dec, via CoS):** present GL directly, never `drawImage(glCanvas)`; upload only when the picture changed, reused frames touch nothing on the GL side, `preserveDrawingBuffer` false; show GL only after its first graded frame, else the 2D board, the swap a toggle, never a reflow, the HUD above, the GL canvas `pointer-events: none`; the GL backing tracks the board backing in the undrawn setup stages; "blit" renamed "present" and a GL to 2D copy counter asserted 0; explain and move the `size` frame; 400 counted lines per step.
Read first: `src/runtime/canvas/sun-gl.ts`, `src/runtime/host/raf-driver.ts` and `tools/play-stage/page.ts` as F3c-b2 r6 leaves them, then the shipped test, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-b2s/` (4 files plus `SHA256SUMS`, sha256 `bc7ab1cf3864c1dd6eb83abf0a3d24915c4cb043609d06ee8dcb172eddf4bbed`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/runtime/render/sun-driver.test.ts` verbatim to the same path in the repo (it replaces F3c-b2's); the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
The graded picture reaches the screen the way the GPU drew it, on every browser the CEO uses: no copy from the GL canvas onto a 2D canvas anywhere, a frame that reuses the last picture costs nothing on the GPU side, the plain picture until the first graded frame, no setup frame but the context's over 8 ms, a first graded frame with nothing cold left, and zoom steps that cost what other graded frames cost. No game rule, no stored field, no setting, nothing in `src/core` or `src/sim`.

## Why r7 (plain words)
On the Red Magic's stock Browser (Android WebView, opened through Game Space) every frame cost 8 to 10 ms more with the look on. The reason: r6 drew the graded picture on a hidden GPU canvas, then copied it onto the 2D picture, then copied that onto the board. Copying a GPU canvas into a 2D canvas makes the phone wait for the GPU and pull the picture back, and WebView does it slowly. Chrome hides most of that cost; WebView does not.
Now the GPU canvas **is** the picture on screen. It sits under the board in the board's own box, and the board above it is clear wherever the graded picture shows, so the screen shows the GPU's picture as it is: drawn once, copied nowhere. The board keeps only the HUD band on top. Until the first graded frame the board shows the plain picture, whole, as before; if the GPU context is lost, it shows the plain picture again on the next frame. A frame that shows the same picture as the last one now makes no GPU call and no board draw at all.
**r7c (QA's r7b recheck, plain words):** on the standalone play page, the trial page and exported games, the page's own stylesheet gave the board a dark background, and that background was painted over the GL picture: with the look on you saw the HUD and nothing of the game, while every timing and check still passed. The maker's Test had no such background, which is why the kit smoke never saw it. The background is gone from the board (the colour under the picture stays on the clip box), and a new smoke check looks at a play page's real screen. The trial page also gets `?hold=1`, a still page for the phone screenshots. r7b's fixes stay: after "Back to maker" a dark box no longer stays over the maker, and the GL picture's position is rounded to whole screen pixels (QA's recheck withdrew its own finding on that, and the rounding stays as ruled). Three smaller fixes ride along from r7.
Three smaller fixes ride along. (1) The **"size" setup frame** cost 7.5 to 10 ms on the phones although its own work was 0.0 ms: changing a GPU canvas's size after its context exists makes the phone remake the canvas's drawing memory, and that cost landed in the frame after the call, uncounted. The canvas is now sized before its context is made, inside the context's frame (the one frame already accepted), and "size" only resizes on a real regrow. (2) The **first graded frame** (8.1 ms on the S21) ran two things for the first time: the sun-mask code and a full-size GPU draw. The warm-up now runs both while nothing is drawn. (3) **Zoom steps** cost more than other graded frames: r6 copied the picture again at each new scale. That copy is gone, and with no HUD on screen a zoom step now draws nothing on the board at all.

## Rulings
1. **Present the GL pane directly (CEO ruling 1; QA F1).** The page gives the driver one on-screen canvas, the GL pane (`sunPane`; play-stage: `#board-look`, made once per page and reused by every Test open, so one GL context per page as F3c-b2's one look per page). The look is `sunGl(pane, () => pane, warn)`, keyed by the pane. The pane sits in a clip box (`#board-clip`) placed just before the board in the DOM, so it paints under it; `place()` gives the clip the board's own fixed box (`overflow: hidden`, `pointer-events: none`). The pane is absolute at 0,0 with `transform-origin: 0 0`, `image-rendering: pixelated` and no CSS size, so its intrinsic size is its capacity in px. Each graded frame the driver sets its transform to `translate(ox/k px, (oy/k − (cap.h − h)·s/k) px) scale(s/k)`, each translate value rounded in device px and then divided by the device pixel ratio (Ruling 11), with `k` = the board's backing px per CSS px, so the pane's graded view (its bottom-left `w × h`, GL's origin) lands exactly where the plain picture would; it writes `visibility` and `transform` only when they change. **No `drawImage` of the GL canvas anywhere** (the r6 `back` canvas and its composite are gone); a 2D canvas never reads GL pixels. `SUN_GL.attrs` becomes `alpha: true, premultipliedAlpha: true`, so the pane is clear outside its view.
2. **Upload only when the picture changed (CEO ruling 2).** A drawn frame whose signature equals the last graded one (F3c-b2's QA must-fix 3) now returns before any GL call and before any board draw: no upload, no clear, no draw, no style write. `preserveDrawingBuffer` stays false: the browser keeps showing the pane's last composited picture until the pane is drawn again, and `apply` clears it (transparent) and draws `viewport(0, 0, w, h)` every time it draws.
3. **Show GL only after its first graded frame (CEO ruling 3).** Setup's last GPU stage is now **show** (r6's "back" composite is gone): it clears the pane and makes it visible, under the board, which still holds the whole plain picture, so the pane's first composite lands in a frame that draws nothing. The first graded frame then clears the board over the view: the swap is a paint, never a reflow (no element moves or resizes). From then on the board holds only the HUD band (via `boardPen`, translated and scaled onto the board) and is redrawn only when the HUD or its view changes. A lost context under a shown look asks for a draw (`prep` returns true when `shown` and `!look.fits(cap)`), and that frame redraws the plain picture over the whole board and hides the pane; no WebGL2 never shows it; `dispose` hides it.
4. **The GL backing tracks the board backing in undrawn frames only (CEO ruling 4; QA F3).** `ready()` sizes the pane to the floor's capacity **before** `getContext` (`gl === null && cap.w === 0`), so its drawing buffer is made once, in the context's frame. The `size` stage is a no-op unless the view outgrew the capacity (`fits(cw, ch) || !size(cw, ch) || fenced(g)`): only a regrow resizes the pane, and every regrow runs in frames that draw nothing (r6 Rulings 3 and 6). `size()` sets the capacity first, then resizes the canvas only on a change, and returns whether it did; a restored context re-sizes on its first `ready`.
5. **"blit" is "present"; GL to 2D copies are counted and must be 0 (CEO ruling 5).** In this step's code, docs and the trial readout, r6's "blit" (the board's 2D work) is **present**. The copy counter lives in the tests and the trial (not in `src`, which stays free of timers and counters): the shipped test records every `drawImage` of the GL canvas (`log.backs`) and asserts none, for every frame; the kit smoke's check 15 counts `drawImage` calls whose source is a WebGL canvas over the whole run and asserts 0; the trial page prints the count (step-f3c-b2t r7).
6. **The `size` frame, explained and moved (CEO ruling 6; QA F3).** r6 made the context on a canvas at the browser's default 300 × 150 and then, one frame later, set its size to the capacity. Setting a canvas's `width`/`height` after its context exists reallocates its drawing buffer (and, for a composited canvas, its compositor resources); the call returns at once, and the real cost lands in the GPU process and in that frame's present, which the stage's own CPU timer never sees (QA: 0.0 to 0.1 ms in a 7.5 to 10.1 ms frame). r7 sizes before the context, so that allocation joins the context's accepted frame; the `size` stage now only polls. Headless proxy (× 4 CPU): the frame after `check` drops from 4.2 to 5.9 ms (r6) to 1.6 to 2.5 ms (r7b; § EA trial record).
7. **Nothing cold in the first graded frame (QA F5).** Setup's `warm` stage now runs the driver's last sun pass (`warm.prime()`: the plain frame's own `sunTop` call, kept as `prime`; graded frames don't replace it) and a full-view draw (`viewport(0, 0, cw, ch)`, r6 drew 1 px), so the first graded frame runs no code and no GPU path for the first time. Headless proxy (× 4, plain set, 372 × 681): the first graded frame is noisy on this shared box, 7.2 to 10.2 ms in three runs of r7's page and 9.0 to 14.6 ms in four of r7b's (no setup code changed between them); the worst other setup frame is 5.6 to 6.5 ms in both. The phones decide (QA F5).
8. **Zoom steps (QA F4).** r6's step paid for the copy at a new scale (the GL picture onto the art canvas, then the art canvas onto the board at the new scale); both copies are gone (Ruling 1). What a step still does beyond another graded frame: one transform write and, only if the HUD band has something in it, the board's HUD redraw. With no HUD band the board stays clear whatever the view (its key is empty), so a step draws nothing on the board; the page paints the letterbox under the pane (the clip's background is the board's clear colour, `CLEAR` in page.ts). With a HUD band the board is cleared and the band redrawn (a clear and the band's draws, no full-board fill).
9. **QA's r6 kit notes N2 and N5 (folded in).** **N2** (QA r6 kit review): Test with FX lights live and a seat above the pinch floor may never set the look up (every frame redraws, and a frame that reuses the last image is needed for a stage); the carry below now says so in plain words. **N5** (doc drifts): the b2t guide's stage mapping (`texStorage2D` → art then mask), its GPU allocs rule (at most `REGROW_ALLOCS` past the floor, none in a frame that draws anew) and its named values (`REGROW_ALLOCS`) are corrected in step-f3c-b2t r7's Rulings 4, 6 and 9; this kit's VERIFY expects `texStorage2D calls in sun-gl.ts: 2 (make() only)`, as the code has. **N1** (a resize re-seats Test unnoticed) is step-f3c-b2t r7's Ruling 11b.
10. **Back to maker leaves nothing on the page (QA R1; r7b).** `stop()` (Back to maker, a stage link's travel and `end.go`) now also hides the clip box: `clip.style.display = "none"`, after `driver.dispose()`. Without it the board was removed but the clip's `#0d1220` box stayed over the maker's editor (the r6 board canvas was removed with the page). The pane stays (one look per page, one GL context). `place()` sets the clip to `display: "block"` with the board's box on every Test open, so the next Test shows it again with the same pane. The base's `tests/tools/stage-links.test.ts` pins `stop()`'s exact text; its one assertion (+1 −1) now names the new body. The kit smoke's check 16 runs the whole flow: Test, graded picture, Back to maker (the clip is `display: none`, the board and HUD are gone, 5 sampled px of the old board box are not Test's `#0d1220`), Test again (the clip shown, the same pane just before the board, one GL context, 0 copies, 0 page errors).
11. **The pane lands on whole device px (QA R3, withdrawn by QA's recheck; r7b).** The driver rounds each translate value in device px, then divides by the device pixel ratio (`snap`: `Math.round((v / k) * dpr) / dpr`; `dpr` is `env.devicePixelRatio`, `k` if it is missing), so the composited pane sits on a whole device px at any pan, ratio or board size and the compositor never has to round it. The shipped test asserts it at dpr 3 and 2.8125 for pans 0, +0.25, +0.5, +0.75 and +1.5 art px. **EA's finding (for QA):** EA's probe at the real backing size (the board at `k` 3 and 2.8125; the `devicePixelContentBoxSize` field dropped) compared every hole px on r7's unchanged code, at those pans, in sequences with and without a reset: 0 px off, edge rows and columns exact (2.0 to 2.3 million px per pan). QA's mismatches (dpr 3: −4 bad, −2 and −5 fine; dpr 2.8125: −2 bad, −3 fine) are reproduced by arithmetic from the computed style: it prints the matrix at about 6 significant digits (−1.33333 × 3 = −3.99999; −0.711111 × 2.8125 = −1.9999997), and flooring a reference built from it lands one device px off. EA reads that as a reference artefact. The snap is still shipped, as ruled: placement no longer depends on the compositor's own rounding. The smoke's check 15 compares every px of the hole at the real backing size against a placement derived from the pan (not from the style string), asserts whole device px, and runs at 390 and 360 (dpr 3) and 384 (dpr 2.8125). Plants P11 (no snap; the shipped test) and R3b (CSS-px rounding; the smoke) fail it. EA could not make the smoke fail on r7's old code, because r7's old code was already exact at the pixels in this headless Chrome; QA's recheck withdrew R3 (its reference was the serialized style string); the snap stays as ruled, and plants P11 and R3b are the proof. The on-device check is the screenshot compare (Phone-run checklist, item 5).
12. **No opaque background above the pane (QA R4; r7c).** `tools/play-stage/index.html` styled the board `#board{…;background:#0d1220;…}`. A CSS background paints beneath a canvas's own pixels but above whatever is behind the element, so on every page built from it (the standalone play page, the trial page, exported games and APKs, which ship that same `index.html`) the board's clear hole showed `#0d1220` and never the GL pane: the look was drawn, timed and `readPixels`-checked, and nothing of it showed. r7c removes the board's `background` there (one line). **The rule:** wherever the pane is used, no element above it (the board, or anything between the board and the pane) has an opaque background; the letterbox colour lives on the clip box under the pane (`#board-clip`, `CLEAR` in page.ts), and plain mode still shows the plain picture because the driver's plain frame clears and draws the board opaquely (`backend.beginFrame(fit, clear)`, then the art). **Where EA looked** (every page, template, export path and CSS file in `tools/`): `tools/play-stage/index.html` (fixed; `html,body` keep their background, which is below the clip box); `tools/export/game.ts` (ships that `index.html`, adding only a `data-game` attribute); `tools/play-stage/page.ts` (the travel board has no style; `place()` sets position and size only; the clip box paints `CLEAR`); `tools/play-stage/hud.ts` (backgrounds on the HUD buttons and the banner only); `tools/maker/home.ts` (the maker's own `#board` has no background), `tools/maker/app.css` and `tokens.css` (nothing on the canvas or the board); `tools/baseline`, `tools/f3c-trial`, `tools/device-page` and `tools/effect-designer` (they never pass `sunPane`, so no pane). **Proof:** the kit smoke's check 17 runs on a page built from the play-stage page (the standalone play page; the b2t verify also runs it on the trial page with `?hold=1`): the look-on screen is the GL graded picture at every px of the hole (0 off by more than 2, so not a flat colour) and differs from the look-off screen (WebGL2 denied) while keeping its landmarks (luma correlation); plant R4 brings the background back and the check fails (1 colour on screen, every hole px off). **Line budget:** the fix costs 2 counted lines (index.html +1 −1). B was at 400 of 400, so two lines were trimmed: the comment above `stop()` is folded into the existing `CLEAR` comment, and a `dispose()` line in the R3 test is gone. Nothing moved to b2t (nothing in B belongs there); B stays at 400.

## Files (every counted file's blob must equal this table)
| File | + | − | blob |
|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | 1 | 0 | `4299284e377058eb15fc8c918ce924e04ac458a2` |
| `src/runtime/canvas/sun-gl.ts` | 69 | 36 | `0dfddc8ca8ff8e9daf98ce3455cce7908213b3b5` |
| `src/runtime/host/raf-driver.ts` | 88 | 14 | `2072ec16070d10171932b2a37ff3263bbbdc9887` |
| `src/runtime/render/sun.ts` | 4 | 1 | `8f4780016fe93abd1ade6ea1b432521755715f59` |
| `tests/FLOOR` | 1 | 1 | `7776e09b80fce84eb262118324f2200122106b83` |
| `tests/runtime/render/sun-driver.test.ts` | 126 | 35 | `35298c892bebfea0d3bc7a494a01f3ee4b10b48b` |
| `tests/tools/stage-links.test.ts` | 1 | 1 | `1816d591df0f3eba819d1ba761f1f22d8a05c85a` |
| `tools/play-stage/index.html` | 1 | 1 | `58de0c513b880c7b12398106870ec6f8caf0ad67` |
| `tools/play-stage/page.ts` | 17 | 3 | `2d6c95fd3a6d31ac3f4d2fc556f5ab8a748aca2d` |
Counted: **400** lines of 400 (numstat against the base; `tests/runtime/render/sun-driver.test.ts` is the kit's, verbatim). `tests/FLOOR` = the base's pass count + 6 (r6's 3, r7's 2 and r7b's 1 new test). `tests/tools/stage-links.test.ts` is one assertion (+1 −1, Ruling 10).

## The diff (make exactly this; the shipped test is in the kit)
```diff
diff --git a/src/runtime/canvas/canvas2d.ts b/src/runtime/canvas/canvas2d.ts
index 75645cf..4299284 100644
--- a/src/runtime/canvas/canvas2d.ts
+++ b/src/runtime/canvas/canvas2d.ts
@@ -4,6 +4,7 @@ export { SUN_FS, SUN_GL, SUN_GL_FALLBACK, SUN_STAGES, SUN_VS, sunGl, type Gl, ty
 
 export type Ctx2D = {
   imageSmoothingEnabled: boolean; globalCompositeOperation: string; fillStyle: unknown;
+  clearRect?: (x: number, y: number, w: number, h: number) => void;
   save(): void; restore(): void; beginPath(): void; rect(x: number, y: number, w: number, h: number): void; clip(): void;
   fillRect(x: number, y: number, w: number, h: number): void; translate(x: number, y: number): void; scale(x: number, y: number): void; fill?(): void;
   drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void; createImageData?(w: number, h: number): { data: Uint8ClampedArray }; putImageData?(data: { data: Uint8ClampedArray }, x: number, y: number): void; getImageData?(x: number, y: number, w: number, h: number): { data: Uint8ClampedArray };
diff --git a/src/runtime/canvas/sun-gl.ts b/src/runtime/canvas/sun-gl.ts
index e09c056..0dfddc8 100644
--- a/src/runtime/canvas/sun-gl.ts
+++ b/src/runtime/canvas/sun-gl.ts
@@ -1,22 +1,28 @@
 import { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH } from "../render/index.ts";
 /** F3c-b2 (EA rulings 10 and 11 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
- * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing. */
-export const SUN_GL = { context: "webgl2", attrs: { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false }, highpBits: 23, capStep: 64, linkWaitFrames: 30 } as const;
+ * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing.
+ * r6 (phone tables r5): a drawn frame never allocates (`fits` says no and the frame shows the plain picture); a view past the capacity regrows it once, straight to `growPx` (at least that view), in frames that draw nothing.
+ * r7 (phone tables r6, WebView): the GL canvas is the page's own on-screen canvas, shown under the board, so a graded frame is drawn once, by the GPU, and never copied onto a 2D canvas (GL to 2D stalls 8 to 10 ms a frame in Android WebView); with alpha, its pixels outside the graded view are clear. */
+export const SUN_GL = { context: "webgl2", attrs: { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false }, highpBits: 23, capStep: 64, linkWaitFrames: 30, growPx: 2 ** 18 } as const;
 /** Named fallback: no WebGL2, no fragment highp (mediump cannot hold the U4 gate), a failed compile or link, or a lost context draw the frame ungraded, said once, until the context is restored. */
 export const SUN_GL_FALLBACK = "ungraded";
-/** Setup (CoS 11 Dec: the one context hitch at the first Test open accepted, no other frame over the 8 ms backstop): one stage per frame that draws nothing (the driver's call), the plain picture until the last. "wait" holds at most `linkWaitFrames` such frames (fewer once the link's fence signals or KHR_parallel_shader_compile says done) so the GPU process finishes the link before it is asked; "warm" is a 1 px draw so a driver that compiles at first draw does it here, and "settle" holds (as "wait") until the GPU has done it, so the first graded frame waits on nothing. */
-export const SUN_STAGES = ["context", "vs", "fs", "link", "wait", "check", "alloc", "warm", "settle"] as const;
-const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 } as const, NO_BITS = 0, WARM_PX = 1;
+/** Setup (CoS 11 Dec: the one context hitch at the first Test open accepted, no other frame over the 8 ms backstop): one stage per frame that draws nothing (the driver's call), the plain picture until the last. "wait" holds at most `linkWaitFrames` such frames (fewer once the link's fence signals or KHR_parallel_shader_compile says done) so the GPU process finishes the link before it is asked; "warm" runs the driver's last sun pass and a full-view draw (r7, QA F3: the first graded frame paid both cold, 8.1 ms on the S21) so a driver that compiles at first draw does it here, and "settle" holds (as "wait") until the GPU has done it, so the first graded frame waits on nothing.
+ * r6: the allocation is three stages, one GPU piece each (the GL canvas size, the art texture, the mask texture, immutable texStorage2D); each GPU stage ends on a fence and the next starts only once it signals (or after `linkWaitFrames`); "upload" makes the first full uploads (the host's art canvas and mask buffer) and "back" the first composite onto the art canvas, each behind a fence too, so the first graded frame does nothing for the first time.
+ * r7: the first size comes with the context (the canvas is sized before getContext, so its drawing buffer is made once, in the context's frame); "size" sizes it only on a regrow. "show" clears it and lets the host show it (still under the plain picture), so its first composite is not the first graded frame's. */
+export const SUN_STAGES = ["context", "vs", "fs", "link", "wait", "check", "size", "art", "mask", "upload", "warm", "show", "settle"] as const;
+const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 } as const, NO_BITS = 0, REGROW_AT = SUN_STAGES.indexOf("size");
 type Obj = object;
-type GlConst = "TEXTURE_2D" | "TEXTURE0" | "RGBA" | "RGBA8" | "R8" | "RED" | "UNSIGNED_BYTE" | "NEAREST" | "CLAMP_TO_EDGE" | "TEXTURE_MIN_FILTER" | "TEXTURE_MAG_FILTER" | "TEXTURE_WRAP_S" | "TEXTURE_WRAP_T" | "UNPACK_ALIGNMENT" | "UNPACK_COLORSPACE_CONVERSION_WEBGL" | "NONE" | "VERTEX_SHADER" | "FRAGMENT_SHADER" | "LINK_STATUS" | "HIGH_FLOAT" | "TRIANGLES" | "SYNC_GPU_COMMANDS_COMPLETE" | "SYNC_STATUS" | "SIGNALED";
+type GlConst = "TEXTURE_2D" | "COLOR_BUFFER_BIT" | "TEXTURE0" | "RGBA" | "RGBA8" | "R8" | "RED" | "UNSIGNED_BYTE" | "NEAREST" | "CLAMP_TO_EDGE" | "TEXTURE_MIN_FILTER" | "TEXTURE_MAG_FILTER" | "TEXTURE_WRAP_S" | "TEXTURE_WRAP_T" | "UNPACK_ALIGNMENT" | "UNPACK_COLORSPACE_CONVERSION_WEBGL" | "NONE" | "VERTEX_SHADER" | "FRAGMENT_SHADER" | "LINK_STATUS" | "HIGH_FLOAT" | "TRIANGLES" | "SYNC_GPU_COMMANDS_COMPLETE" | "SYNC_STATUS" | "SIGNALED";
 export type Gl = Record<GlConst, number> & {
   createShader(type: number): Obj | null, shaderSource(s: Obj, src: string): void, compileShader(s: Obj): void, getExtension(name: string): unknown, flush(): void, fenceSync(c: number, f: number): Obj | null, getSyncParameter(s: Obj, n: number): unknown, createProgram(): Obj | null, attachShader(p: Obj, s: Obj): void, linkProgram(p: Obj): void, getProgramParameter(p: Obj, n: number): unknown, useProgram(p: Obj): void,
-  getUniformLocation(p: Obj, name: string): Obj | null, uniform1i(at: Obj | null, v: number): void, uniform2f(at: Obj | null, a: number, b: number): void, getShaderPrecisionFormat(s: number, p: number): { readonly precision: number } | null, createTexture(): Obj | null, bindTexture(t: number, tex: Obj | null): void, activeTexture(unit: number): void, texParameteri(t: number, p: number, v: number): void, pixelStorei(p: number, v: number): void, texStorage2D(t: number, levels: number, fmt: number, w: number, h: number): void,
-  texSubImage2D(...a: readonly (number | Obj)[]): void, viewport(x: number, y: number, w: number, h: number): void, drawArrays(mode: number, first: number, n: number): void, isContextLost(): boolean,
+  getUniformLocation(p: Obj, name: string): Obj | null, uniform1i(at: Obj | null, v: number): void, uniform2f(at: Obj | null, a: number, b: number): void, getShaderPrecisionFormat(s: number, p: number): { readonly precision: number } | null, createTexture(): Obj | null, deleteTexture(tex: Obj | null): void, bindTexture(t: number, tex: Obj | null): void, activeTexture(unit: number): void, texParameteri(t: number, p: number, v: number): void, pixelStorei(p: number, v: number): void, texStorage2D(t: number, levels: number, fmt: number, w: number, h: number): void,
+  texSubImage2D(...a: readonly (number | Obj)[]): void, viewport(x: number, y: number, w: number, h: number): void, drawArrays(mode: number, first: number, n: number): void, isContextLost(): boolean, clearColor(r: number, g: number, b: number, a: number): void, clear(mask: number): void,
 };
 export type GlCanvas = { width: number; height: number; getContext(id: typeof SUN_GL.context, attrs: typeof SUN_GL.attrs): Gl | null; addEventListener?(type: string, fn: (e?: { preventDefault(): void }) => void): void };
-/** `ready(view)` runs at most one setup stage (sized for that art view, one px past each edge) and says whether the look can grade; `apply`, only in a frame where `ready` said true, grades the top-left w x h of `art` and draws it 1:1 onto `back` (the graded w x h sits at the GL canvas's bottom-left); `cap` is that canvas's size and how often it was made. */
-export type SunGl = { ready(view: { readonly artW: number; readonly artH: number }): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; apply(art: Obj, back: { drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void }, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean): boolean };
+/** `ready(view, warm)`, only in a frame that draws nothing, runs at most one setup (or regrow) stage, sized for that art view one px past each edge (at least the largest view `fits` turned down) and warmed with `warm`, and says whether the look can grade. `fits(w, h)`, in a drawn frame, says whether it can grade a w x h view now (no stage, no allocation). `apply`, only in a frame where `fits` said true, grades the top-left w x h of `art` onto the GL canvas, 1:1 at its bottom-left, the rest clear. `cap` is that canvas's size and how often it was made. */
+/** What "upload" sends and "show" calls: the host's art canvas and mask buffer, each at least the view, and the host's hook that shows the GL canvas. */
+export type Warm = { readonly art: Obj; readonly top: Uint8Array; show(): void; prime(): void };
+export type SunGl = { ready(view: { readonly artW: number; readonly artH: number }, warm: Warm): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; fits: (w: number, h: number) => boolean; apply(art: Obj, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean): boolean };
 const f = (n: number): string => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 = (a: readonly number[]): string => `vec3(${a.map(f).join(", ")})`, [DA, DB] = SHAFT.dir;
 /** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
 const F64_ZERO_LN = -1075 * Math.LN2;
@@ -63,9 +69,11 @@ export function sunGl(key: object, make: () => GlCanvas, warn: Ear["warn"]): Sun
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
@@ -76,20 +84,26 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
     g.attachShader(prog, s);
     return true;
   };
-  /** Grow-only: a view over the capacity remakes the canvas and both textures (unit 0 the art view, unit 1 the mask), rounded up to capStep. */
-  const alloc = (g: Gl, w: number, h: number): void => {
-    if (w <= cap.w && h <= cap.h) return;
-    [cap.w, cap.h] = [Math.max(cap.w, Math.ceil(w / SUN_GL.capStep) * SUN_GL.capStep), Math.max(cap.h, Math.ceil(h / SUN_GL.capStep) * SUN_GL.capStep)];
-    [canvas.width, canvas.height] = [cap.w, cap.h];
-    for (const [unit, fmt] of [g.RGBA8, g.R8].entries()) {
-      g.activeTexture(g.TEXTURE0 + unit);
-      g.bindTexture(g.TEXTURE_2D, g.createTexture());
-      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]] as const) g.texParameteri(g.TEXTURE_2D, k, v);
-      g.texStorage2D(g.TEXTURE_2D, 1, fmt, cap.w, cap.h);
-    }
+  /** Grow-only, rounded up to capStep: the first size is the view asked; a regrow goes straight to `growPx` px of that view's shape (at least the view), so a walk past the capacity regrows once (Law 13). */
+  const size = (w: number, h: number): boolean => {
+    const k = cap.w === 0 ? 1 : Math.max(1, Math.sqrt(SUN_GL.growPx / (w * h)));
+    const [cw, ch] = [Math.max(cap.w, Math.ceil((w * k) / SUN_GL.capStep) * SUN_GL.capStep), Math.max(cap.h, Math.ceil((h * k) / SUN_GL.capStep) * SUN_GL.capStep)];
+    [cap.w, cap.h] = [cw, ch];
+    if (cw === canvas.width && ch === canvas.height) return false;
+    [canvas.width, canvas.height] = [cw, ch];
     cap.allocs += 1;
+    return true;
+  };
+  /** One immutable texture at the capacity: unit 0 the art view (RGBA8), unit 1 the mask (R8); a regrow deletes the one it replaces. */
+  const make = (g: Gl, unit: number, fmt: number): void => {
+    g.activeTexture(g.TEXTURE0 + unit);
+    g.deleteTexture(tex[unit] ?? null);
+    tex[unit] = g.createTexture();
+    g.bindTexture(g.TEXTURE_2D, tex[unit] ?? null);
+    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]] as const) g.texParameteri(g.TEXTURE_2D, k, v);
+    g.texStorage2D(g.TEXTURE_2D, 1, fmt, cap.w, cap.h);
   };
-  const steps: readonly ((g: Gl, cw: number, ch: number) => boolean)[] = [
+  const steps: readonly ((g: Gl, cw: number, ch: number, warm: Warm) => boolean)[] = [
     (g) => ((g.getShaderPrecisionFormat(g.FRAGMENT_SHADER, g.HIGH_FLOAT)?.precision ?? NO_BITS) < SUN_GL.highpBits ? fail("no highp float") : (g.getExtension(PARALLEL.ext), true)),
     (g) => attach(g, g.VERTEX_SHADER, SUN_VS),
     (g) => attach(g, g.FRAGMENT_SHADER, SUN_FS),
@@ -103,26 +117,46 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       for (const name of ["tile", "view", "sky"] as const) at[name] = g.getUniformLocation(prog, name);
       return true;
     },
-    (g, cw, ch) => (alloc(g, cw, ch), true),
-    (g) => (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), (fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0)), g.flush(), (waited = 0), true),
-    (g) => (waited += 1) >= SUN_GL.linkWaitFrames || signalled(g),
+    (g, cw, ch) => gate(g) && (fits(cw, ch) || !size(cw, ch) || fenced(g)),
+    (g) => gate(g) && (make(g, 0, g.RGBA8), fenced(g)),
+    (g) => gate(g) && (make(g, 1, g.R8), fenced(g)),
+    (g, cw, ch, warm) => gate(g) && (g.activeTexture(g.TEXTURE0), g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RGBA, g.UNSIGNED_BYTE, warm.art), g.activeTexture(g.TEXTURE0 + 1), g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RED, g.UNSIGNED_BYTE, warm.top), fenced(g)),
+    (g, cw, ch, warm) => gate(g) && (warm.prime(), g.viewport(0, 0, cw, ch), g.drawArrays(g.TRIANGLES, 0, 3), fenced(g)),
+    (g, _cw, _ch, warm) => gate(g) && (clear(g), warm.show(), fenced(g)),
+    (g) => gate(g),
   ];
+  const clear = (g: Gl): void => {
+    g.clearColor(0, 0, 0, 0);
+    g.clear(g.COLOR_BUFFER_BIT);
+  };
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
+    /** r7: the first size before the context, so its drawing buffer is made once (the context's frame). */
+    if (gl === null && cap.w === 0) {
+      size(w, h);
+    }
     gl ??= canvas.getContext(SUN_GL.context, SUN_GL.attrs);
     if (gl === null) return fail("no WebGL2");
-    stage += steps[stage]?.(gl, view.artW + 1, view.artH + 1) === true && !dead ? 1 : 0;
+    stage += steps[stage]?.(gl, w, h, warm) === true && !dead ? 1 : 0;
     return stage === steps.length;
   };
   return {
     ready, cap,
-    apply(art, back, top, w, h, tileW, tileH, on) {
+    fits(w, h) {
+      const ok = !dead && stage === steps.length && fits(w, h);
+      [want.w, want.h] = ok || dead ? [want.w, want.h] : [Math.max(want.w, w), Math.max(want.h, h)];
+      return ok;
+    },
+    apply(art, top, w, h, tileW, tileH, on) {
       const g = gl;
-      if (g === null) return false;
-      alloc(g, w, h);
+      if (g === null || !fits(w, h)) return false;
+      clear(g);
       g.viewport(0, 0, w, h);
       g.activeTexture(g.TEXTURE0);
       g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, art);
@@ -132,9 +166,8 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       g.uniform2f(at.view, w, h);
       g.uniform1i(at.sky, on ? 1 : 0);
       g.drawArrays(g.TRIANGLES, 0, 3);
-      back.drawImage(canvas, 0, cap.h - h, w, h, 0, 0, w, h);
       return true;
     },
-    get wait() { return !dead && stage < steps.length; },
+    get wait() { return !dead && (stage < steps.length || !fits(want.w, want.h)); },
   };
 }
diff --git a/src/runtime/host/raf-driver.ts b/src/runtime/host/raf-driver.ts
index 2cc49e6..2072ec1 100644
--- a/src/runtime/host/raf-driver.ts
+++ b/src/runtime/host/raf-driver.ts
@@ -1,5 +1,5 @@
 import { type Clock } from "../../core/clock/index.ts";
-import { canvas2d, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
+import { canvas2d, SUN_GL, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
 import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunTop, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList } from "../render/index.ts";
 
 type Listen = { addEventListener(type: string, fn: () => void): void; removeEventListener(type: string, fn: () => void): void };
@@ -28,16 +28,24 @@ export type DriverOptions = {
   readonly sun?: boolean;
   /** F3c-b2 r4: the smallest scale the host's view will use (Test's pinch floor), so the look's GPU buffers are made once, during setup, for the largest art view (default: the current scale; they grow if a view is larger). */
   readonly sunFloorS?: () => number;
+  /** F3c-b2 r7: the page's on-screen canvas for the look, stacked under the board at its top-left (pointer-events none, no CSS size, one per page); the look draws on it and the compositor scales it, so no frame copies GL onto a 2D canvas. Without it the look stays off. */
+  readonly sunPane?: SunPane;
 };
+/** r7: the GL pane's two style fields the driver writes: shown once the look is set up (under the board's plain picture until a graded frame opens the board's hole), and placed over that hole. */
+export type SunPane = GlCanvas & { readonly style: { visibility: string; transform: string } };
 export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean }; readonly sun: { passes: number; skips: number; bytes: number; allocs: number } };
 export const SUN_DEFAULT = false;
 /** U3's sky band in Test and export (the U4 gate runs with it off). */
 export const SUN_SKY = true;
 /** UX addendum (2): the band the look never touches (the in-game HUD). */
 export const HUD_BAND = "ui";
-/** The look's bytes (Law 13, reported as sun.bytes): per art px of the view the mask 1; per px of the art canvas 4 (N1: it is drawn at the GL capacity once that is made, the view its top-left, so a zoom step resizes nothing); per px of the GL capacity, the GL canvas 4, the art texture 4 and the mask texture 1. Nothing else is kept. */
+/** The look's bytes (Law 13, reported as sun.bytes): per px of the art canvas the mask buffer 1 and the canvas 4 (N1, r6: both grow only, in frames that draw nothing, to the GL capacity or else the pinch floor's view, the view their top-left, so a zoom step resizes nothing, look on or off); per px of the GL capacity, the GL canvas 4, the art texture 4 and the mask texture 1. Nothing else is kept. */
 export const VIEW_B = 1, ART_B = 4, CAP_B = 9;
 const NO_WARN = (): void => undefined;
+/** r7: the board over a shown GL pane is see-through but for the HUD band; the host paints the letterbox under the pane (play-stage: the board clip's background), and `PLAIN` marks a board holding the plain picture. */
+const SEE_THROUGH = "rgba(0, 0, 0, 0)", PLAIN = "plain";
+/** EA r6: no look (look off by option) has no capacity, so the art canvas grows for the view alone. */
+const NO_CAP = 0, roundUp = (n: number): number => Math.ceil(n / SUN_GL.capStep) * SUN_GL.capStep;
 const LITE = { frames: 60, onMs: 25, offMs: 18, holdMs: 10_000, holdMaxMs: 300_000, gapMs: 1000 } as const;
 
 export function createDriver(o: DriverOptions): Driver {
@@ -64,11 +72,19 @@ export function createDriver(o: DriverOptions): Driver {
     ...(o.budgetBytes === undefined ? {} : { budgetBytes: o.budgetBytes }),
     ...(o.pixels === undefined ? {} : { pixels: o.pixels }),
   };
-  const backend = canvas2d(o.canvas, opts), sun = o.sun ?? SUN_DEFAULT, artC = sun ? opts.makeCanvas(1, 1) : null, artG = artC?.getContext("2d") ?? null, look = sun ? sunGl(o.env.OffscreenCanvas ?? o.env.document, () => opts.makeCanvas(1, 1) as unknown as GlCanvas, o.env.warn ?? NO_WARN) : null, art = artC === null ? null : canvas2d(artC, opts), main = o.canvas.getContext("2d");
+  const pane = (o.sun ?? SUN_DEFAULT) ? o.sunPane : undefined, backend = canvas2d(o.canvas, opts), sun = pane !== undefined, artC = sun ? opts.makeCanvas(1, 1) : null, artG = artC?.getContext("2d") ?? null, look = pane === undefined ? null : sunGl(pane, () => pane, o.env.warn ?? NO_WARN), art = artC === null ? null : canvas2d(artC, opts), main = o.canvas.getContext("2d");
   const alphas = new Map<string, Pixels>(), sunStats = { passes: 0, skips: 0, bytes: 0, allocs: 0 }, drawn = art ?? backend, standing = new Set<number>();
   /** UX addendum (2): the HUD band is drawn onto the art view after the look, ungraded; this pen draws without clearing the frame. */
   const hudPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => art?.drawImage(...a), fillRect: (...a) => art?.fillRect(...a) };
-  let top = new Uint8Array(0), graded = "", gradedOf: RenderScene | null = null;
+  /** r7: with the look shown the HUD band is drawn on the board instead, over the pane, scaled like the view. */
+  const boardPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => backend.drawImage(...a), fillRect: (...a) => backend.fillRect(...a) };
+  let top = new Uint8Array(0), room = top, graded = "", gradedOf: RenderScene | null = null, shown = false, boardKey = PLAIN, vis = "", tf = "", prime: () => void = (): void => undefined;
+  /** r7: style writes only when they change (a reused frame that does not pan writes nothing). */
+  const put = (v: string, t: string): void => {
+    if (pane === undefined || (v === vis && t === tf)) return;
+    [vis, tf] = [v, t];
+    Object.assign(pane.style, { visibility: v, transform: t });
+  };
   /** Alpha for the "on top" mask: the host's pixels, else one read of the loaded sheet, kept for at most imagesMax ids. */
   const alphaOf = (id: string): Pixels | undefined => {
     const px = o.pixels?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
@@ -76,34 +92,89 @@ export function createDriver(o: DriverOptions): Driver {
     const got = (alphas.size >= max ? alphas.clear() : undefined, art.frame(id, 0, img.width, img.height));
     return got === undefined ? got : (alphas.set(id, got), got);
   };
-  /** F3c-b: the frame at 1x on the art canvas (one px past each edge for the sub-art-px pan), the look on the GPU (sun-gl.ts) drawn back over it, the HUD ungraded, then one scaled draw. */
+  /** F3c-b: the frame at 1x on the art canvas (one px past each edge for the sub-art-px pan), then the look on the GPU (sun-gl.ts) onto the pane. r7: the board shows the plain picture (one scaled draw, HUD included) until a frame grades, then is clear but for the HUD band (the host paints the letterbox under the pane), redrawn only when the HUD or its view changes. */
   const drawSun = (scene: RenderScene, fit: Fit, cam: Cam, base: Cam, view: View): number => {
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
+    /** EA r6: a frame that reuses the last image (no art redraw, upload or GL pass) has an undrawn frame's spare budget, so it may run one look stage too (Test redraws every frame while FX lights are live). */
+    if (same && quiet(fit, scene)) {
+      stats.rev += 1;
+    }
     if (!same) {
       art.world(scene, stats.rev);
       const lights = view.lights;
-      present(art, { ...fit1, devW: Math.max(w, look.cap.w), devH: Math.max(h, look.cap.h) }, world, clear, lights === undefined ? undefined : () => art.lights(lights, fit1, cam1));
-      top = top.length === w * h ? top : new Uint8Array(w * h);
-      const graded1 = on && (sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing), look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY));
+      present(art, { ...fit1, devW: Math.max(w, artC.width), devH: Math.max(h, artC.height) }, world, clear, lights === undefined ? undefined : () => art.lights(lights, fit1, cam1));
+      room = room.length >= w * h ? room : new Uint8Array(w * h);
+      top = top.length === w * h ? top : room.subarray(0, w * h);
+      const tops = (): void => sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing);
+      /** r7 (QA F3): a plain frame keeps its sun pass for setup's "warm" stage, so the first graded frame runs no cold code. */
+      prime = on ? prime : tops;
+      const graded1 = on && (tops(), look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY));
       sunStats.passes += graded1 ? 1 : 0;
-      [sunStats.bytes, sunStats.allocs] = [w * h * VIEW_B + artC.width * artC.height * ART_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
-      present(hudPen, fit1, hud, clear);
+      [sunStats.bytes, sunStats.allocs] = [room.length * VIEW_B + artC.width * artC.height * ART_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
+      if (!graded1) {
+        present(hudPen, fit1, hud, clear);
+      }
       graded = on && !graded1 ? "" : sig;
       gradedOf = scene;
+      shown = graded1;
+    }
+    const ox = fit.padX - (cam.devX - cam1.devX * fit.s), oy = fit.padY - (cam.devY - cam1.devY * fit.s);
+    if (!shown) {
+      put("hidden", tf);
+      boardKey = PLAIN;
+      backend.beginFrame(fit, clear);
+      main.drawImage(artC, 0, 0, w, h, ox, oy, w * fit.s, h * fit.s);
+      backend.endFrame();
+      return list.dueMs;
     }
-    backend.beginFrame(fit, clear);
-    main.drawImage(artC, 0, 0, w, h, fit.padX - (cam.devX - cam1.devX * fit.s), fit.padY - (cam.devY - cam1.devY * fit.s), w * fit.s, h * fit.s);
+    /** The pane at the board's top-left, in CSS px (k board px per CSS px): its graded view (its bottom-left w x h) lands where the plain picture would, the translate rounded in device px (then divided by the device pixel ratio) so the composited pane lands on whole device px (r7b, QA R3). */
+    const k = fit.devW / (o.canvas.clientWidth || fit.devW), dpr = o.env.devicePixelRatio || k;
+    const snap = (v: number): number => Math.round((v / k) * dpr) / dpr;
+    put("visible", `translate(${snap(ox)}px, ${snap(oy - (look.cap.h - h) * fit.s)}px) scale(${fit.s / k})`);
+    /** QA F4 (zoom steps): with no HUD the board stays clear whatever the view, so a scale step redraws nothing on it. */
+    const key = hud.cmds.length === 0 ? "" : `${fit.devW}x${fit.devH}|${fit.padX},${fit.padY},${fit.artW}x${fit.artH}@${fit.s}|${ox},${oy}|${JSON.stringify(hud.cmds)}`;
+    if (key === boardKey) return list.dueMs;
+    boardKey = key;
+    main.clearRect?.(0, 0, fit.devW, fit.devH);
+    backend.beginFrame(fit, SEE_THROUGH);
+    main.translate(ox, oy);
+    main.scale(fit.s, fit.s);
+    present(boardPen, fit1, hud, clear);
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
+  const stageOf = (v: Fit): boolean => artC !== null && artG !== null && look?.wait === true && look.ready(v, { art: artC, top: room, show: () => put("visible", tf), prime: () => prime() });
+  const prep = (fit: Fit, scene: RenderScene): boolean => {
+    const v = floorOf(fit, scene);
+    /** r7: a lost context under a shown look asks for a draw, so the board's hole closes on the plain picture. */
+    return (shown && look !== null && !look.fits(look.cap.w, look.cap.h)) || (!grow(v.artW + 1, v.artH + 1) && stageOf(v));
+  };
+  /** A reused frame runs a stage only once they hold the floor's view (sizing them would blank the image it shows). */
+  const quiet = (fit: Fit, scene: RenderScene): boolean => {
+    const v = floorOf(fit, scene);
+    return artC !== null && artC.width > v.artW && artC.height > v.artH && stageOf(v);
+  };
   const onVis = (): void => {
     if (o.env.document.visibilityState === "hidden") { if (handle !== 0) o.env.cancelAnimationFrame(handle); handle = 0; lastTs = null; frac = 0; return; }
     if (live && !disposed && handle === 0) handle = o.env.requestAnimationFrame(frame);
@@ -136,7 +207,9 @@ export function createDriver(o: DriverOptions): Driver {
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
@@ -164,6 +237,7 @@ export function createDriver(o: DriverOptions): Driver {
       o.env.document.removeEventListener("visibilitychange", onVis); ro?.disconnect(); backend.dispose(); images.clear(); asked.clear(); recent.clear(); flight.clear();
       art?.dispose();
       alphas.clear();
+      put("hidden", tf);
     },
   };
 }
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
index cdd1bbd..7776e09 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1352
+1358
diff --git a/tests/tools/stage-links.test.ts b/tests/tools/stage-links.test.ts
index 1766d5c..1816d59 100644
--- a/tests/tools/stage-links.test.ts
+++ b/tests/tools/stage-links.test.ts
@@ -54,7 +54,7 @@ test("stage link: landing on stairs takes the party to the linked stage, arrivin
   assert.deepEqual(heroAt(createMatch(down.docs, 200)), { c: 1, r: 0 });
   const page = readFileSync("tools/play-stage/page.ts", "utf8");
   assert.equal(page.split("driver.dispose()").length - 1, 1);
-  assert.equal(page.includes('const stop = (): void => { driver.dispose(); removeEventListener("resize", onResize); };'), true);
+  assert.equal(page.includes('const stop = (): void => {\n  driver.dispose();\n  removeEventListener("resize", onResize);\n  clip.style.display = "none";\n};'), true);
 });
 test("stage link rebuild fits the frame budget", () => {
   const files = linked(), from = docsOf(files, A), times: number[] = [];
diff --git a/tools/play-stage/index.html b/tools/play-stage/index.html
index 15a4ec8..58de0c5 100644
--- a/tools/play-stage/index.html
+++ b/tools/play-stage/index.html
@@ -1,6 +1,6 @@
 <!doctype html>
 <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>play</title>
-<style>html,body{margin:0;height:100%;background:#0d1220;overflow:hidden}#board{display:block;width:100%;height:100%;background:#0d1220;touch-action:none;image-rendering:pixelated}</style></head>
+<style>html,body{margin:0;height:100%;background:#0d1220;overflow:hidden}#board{display:block;width:100%;height:100%;touch-action:none;image-rendering:pixelated}</style></head>
 <body><canvas id="board"></canvas>
 <script type="module" src="./page.ts"></script>
 </body></html>
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index e59bd44..2d6c95f 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -20,6 +20,14 @@ export type StartAim = { readonly unitId?: string; readonly abilityId?: string;
 export function startMatch(docs: NonNullable<ReturnType<typeof openBundled>["docs"]>, back?: () => void, aim?: StartAim, travel?: (link: LinkEvent, party: SessionParty) => void): void {
 const canvas = document.querySelector("#board");
 if (!(canvas instanceof HTMLCanvasElement)) throw new Error("play: #board");
+/** F3c-b2 r7: the look's one GL pane in this page (one GL context for every Test open), in a clip box just before this board (so under it); place() gives the box the board's own box, the driver scales and shows the pane in it. */
+const was = document.querySelector("#board-look"), pane = was instanceof HTMLCanvasElement ? was : Object.assign(document.createElement("canvas"), { id: "board-look" }), clip = pane.parentElement?.id === "board-clip" ? pane.parentElement : Object.assign(document.createElement("div"), { id: "board-clip" });
+clip.append(pane);
+canvas.before(clip);
+/** The board's clear colour: the driver's, and the letterbox the clip shows under a shown GL pane (the board is then clear but for the HUD, and no CSS background on the board or above the pane may cover it, QA R4). Back to maker hides the clip box in stop() and place() shows it again, the pane staying (QA R1). */
+const CLEAR = "#0d1220";
+clip.style.background = CLEAR;
+Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
 const match = createMatch(docs);
 const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
 const sheets = new Map<string, OffscreenCanvas>(), misses: string[] = [];
@@ -50,7 +58,7 @@ const hud = createHud({
   restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
 });
 const driver = createDriver({
-  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels, sun: true, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
+  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: CLEAR, load, pixels, sun: true, sunPane: pane, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
   view: () => {
     if (!seated) seat();
     const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
@@ -78,10 +86,16 @@ void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.f
 void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
 const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
 for (const k of ["pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture"] as const) canvas.addEventListener(k, (e) => { const p = { id: e.pointerId, offsetX: e.offsetX, offsetY: e.offsetY, clientX: e.clientX, clientY: e.clientY, timeStamp: e.timeStamp, pointerType: e.pointerType }; if (k === "pointerdown") { canvas.setPointerCapture(e.pointerId); touch.down(p); } else if (k === "pointermove") touch.move(p); else if (k === "pointerup") touch.up(p); else touch.cancel(p); });
-const place = (): void => { const box = boardBox(innerHeight - (match.view().xp === null ? 0 : XP_H)); Object.assign(canvas.style, { position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, touchAction: "none" }); };
+const place = (): void => { const box = boardBox(innerHeight - (match.view().xp === null ? 0 : XP_H)); Object.assign(canvas.style, { position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, touchAction: "none" });
+  Object.assign(clip.style, { display: "block", position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, overflow: "hidden", pointerEvents: "none" });
+};
 const onResize = (): void => { place(); seated = false; };
 place(); addEventListener("resize", onResize);
-const stop = (): void => { driver.dispose(); removeEventListener("resize", onResize); };
+const stop = (): void => {
+  driver.dispose();
+  removeEventListener("resize", onResize);
+  clip.style.display = "none";
+};
 end.go = (): void => { stop(); if (back !== undefined) back(); };
 seat();
 if (aim?.unitId !== undefined) {
```

## Tests (the shipped test, `tests/runtime/render/sun-driver.test.ts`, sha256 `7479ecf389f000d31176f71a5a49177b15b6a49448430e4e6c1bb4cac56026ac`; with sun.test.ts)
- F3c-b2: one GL pass grades the world exactly as the JS reference does, once; the HUD is drawn after it, ungraded (UX addendum 2)
- F3c-b2: without WebGL2, without highp or with a failed link the frame draws ungraded, and the fallback is said once
- F3c-b2: a lost context draws ungraded with no GL call until it is restored; a compile still running draws ungraded too
- F3c-b2: a drawn frame equal to the last graded one reuses its image: no upload, no GL pass (QA must-fix 3); the next Test open in the same page takes over the one look (EA r5 ruling 1)
- F3c-b2 r6: named defaults (Law 12), a highp shader; setup runs one stage per frame that draws nothing, one GPU piece each behind the last one's fence, the warm-up uploading the full view, the plain picture shown untouched until the last (V1); a zoom step reallocates and resizes nothing (Law 13, N1)
- F3c-b2s (QA r5, ?cell=48 zoom steps): a view past the capacity regrows it once, straight to growPx px, in frames that draw nothing (the plain picture meanwhile); no drawn frame makes a texture or sizes a canvas
- F3c-b2s (r6 smoke): a page that redraws every frame unchanged (a new scene object each frame, as Test's FX lights make) still sets up and regrows, one stage in each reused frame, and grades
- F3c-b2s (QA r5, zoom steps with the look off): forced redraws through s 1, 3, 2 never resize the art canvas, sized once for the pinch floor's view in a frame that draws nothing
- F3c-b2: the on-top mask refills one reused Set, never holding more than this list's standing cmds (QA's F3c-b1 note)
- F3c-b2 r7 (phone tables r6, WebView): the GL pane shows the graded view under the board's hole, never copied onto a 2D canvas; a reused frame makes no GL call and redraws nothing; the board stays whole until the first graded frame and closes again on a lost context
- F3c-b2 r7 (QA F4, zoom steps): with no HUD band the board over the shown pane stays clear whatever the view, so a scale step draws nothing on it
- F3c-b2s r7b (QA R3): the pane's translate is rounded in device px (then divided by the device pixel ratio), so the composited pane lands on whole device px at any pan, ratio or board size
- F3c-b: every constant of the r6b chain is named, with its r6b value (Law 12)
- F3c-b: the output rounds half to even, then clamps
- F3c-b: glow and wash sit at the view's top-left and the vignette scales with the view, whatever its size
- F3c-b: the sky band is one tile tall, 8 steps of 16 - 2k Bayer sixteenths at 6/32, and off for the gate run
- F3c-b: the on-top mask comes from this frame's draw list, so a walking unit never takes a shaft stripe

## Plants (`plants-f3c-b2s.py`, 46; each alone must fail a test or the kit smoke)
r7b: P5 is re-anchored on the snapped placement; **P11** (no device-px snap) fails the shipped test; **R1a, R1b and R3b** are smoke plants: each edit is run against `SMOKE_ONLY=onscreen node smoke.mjs` (checks 15 and 16 only; needs `PLAYWRIGHT_CORE` and `CHROME`) and must make it fail. r7c: **R4** (the board's CSS background back in `tools/play-stage/index.html`) is run against `SMOKE_ONLY=playscreen` (check 17 only) and must make it fail.
r6's plants are carried, re-anchored where r7 rewrote their line ("b2 …" are F3c-b2's; G, C, Z, T, Q as r6). New in r7: P1 to P10 (the pane: Rulings 1 to 5 and 8) and F1, F2 (Ruling 7); G4 (the back canvas) is gone with the back canvas. F3c-b2's own `plants-f3c-b2.py` runs on F3c-b2 r6 (its base); F3c-b1's runs in full on the base and without M5 here (carried as "b1 M5").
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
- F1 the warm-up runs no sun pass (the first graded frame runs it cold, r6's 8.1 ms on the S21)
- F2 the warm-up draws 1 px (r6: the first full-view draw lands in the first graded frame)
- b2 S4 a setup stage runs in a frame that draws (Test's first frame, a pan or a building frame)
- b2 V1 every setup frame redraws the board (r4's AGAIN, the frame the trial's floor blip rode on)
- b2 N1 the art canvas follows the view (resized on every zoom step)
- G1 the next GPU stage does not wait for the last one's fence
- G2 the GL canvas and both textures made in one frame
- G3 no first full uploads in setup (the first graded frame makes them)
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
- P1 a graded frame draws the pane onto the board (a GL to 2D copy)
- P2 a reused frame redraws the board
- P3 the plain picture leaves the pane shown
- P4 the board opens no hole over the view (the graded pane stays under the plain board)
- P10 the board over the pane redraws on every scale step with no HUD band (r7's zoom-step extra)
- P5 the pane placed with its top-left on the view (its graded rows sit at its bottom)
- P11 the pane's translate is not rounded in device px (r7b, QA R3)
- P6 a lost context under a shown look asks for no draw (the hole stays open)
- P7 the pane is opaque (alpha false: black around its view)
- P8 the pane is sized in its own setup frame (a realloc after the context, r6's size frame)
- P9 setup never shows the pane (its first composite lands in the first graded frame)
- b1 M5 the off-map edge takes shafts (F3c-b1's M5, re-anchored on the row fill)
- T1 the row fill's left map edge rounds down (a px half off the map counted on it)
- T2 rows above or below the map are cleared too
- R1a Back to maker leaves the clip box up (a dark box over the maker)
- R1b Test's next open never shows the clip box again
- R4 the play page's board gets its CSS background back (it covers the GL pane: the board shows nothing with the look on)
- R3b the pane's translate rounded in CSS px (off the pan's place by up to half a CSS px)

## Kit smoke (`smoke.mjs`; at 390 and 360)
r6's checks 1 to 14 with r7's stages (check 10: context, vs, fs, link, wait, check, art, mask, upload, warm, show, each in its own frame, none in a frame that draws anew; `size` only polls) and three on-screen checks (15 and 16 in r7b, 17 in r7c). The smoke runs the board at its **real backing size**: an init script drops `devicePixelContentBoxSize` from every `ResizeObserver` entry (headless Chrome reports it in CSS px, which made r7's smoke run at 1 backing px per CSS px). **Check 15** (at 390 and 360, dpr 3, and 384, dpr 2.8125): the pane is in a clip box with the board's own box, just before the board, `pointer-events: none`, shown after the first graded frame; at pans 0, +0.25, +0.5, +0.75, +0.5, +1.5 and +1.25 art px (+0.25 at dpr 2.8125) a device-scale screenshot of the board is compared **at every px of the hole** (about 2.0 to 2.3 million px per pan) with the GL output placed where the pan says (derived from the pan, not from the style string): 0 off by more than 2; the pane's translate is whole device px; GL to 2D copies over the whole run 0. **Check 16** (390 and 360): Test, the graded picture, Back to maker: the clip is `display: none`, the board and HUD are gone, none of 5 sampled px of the old board box is Test's `#0d1220` (`elementFromPoint` cannot see a `pointer-events: none` clip, so it reads display and pixels); then Test again: the clip shown, the same pane just before the board, one GL context, 0 copies, 0 page errors. `SMOKE_ONLY=onscreen` runs checks 15 and 16 alone (about 30 s; the smoke plants use it). **Check 17 (r7c, QA R4)** runs on a page built from `tools/play-stage/index.html`, not the maker: the standalone play page served at `/play-stage/<stamp>/` (390 at dpr 3, 384 at dpr 2.8125; `SMOKE_PLAY=<built folder>` and `SMOKE_QUERY` serve another, e.g. the trial page with `?hold=1`). Every px of the board's hole in a device-scale screenshot equals the GL graded picture (0 off by more than 2), so a covered pane fails it; the look-off page (WebGL2 denied) differs from it in more than 2% of the board's px (24 colours against about 1650) with luma correlation above 0.7. `SMOKE_ONLY=playscreen` runs it alone (about 2.5 min). Check 4 (the HUD ungraded) compares graded and plain screenshots on the lost-context page; check 9 restores through the saved `WEBGL_lose_context` and checks the board whole and the pane hidden while lost. Timings print "present" (the board's 2D work). On this step, run this smoke rather than F3c-b2's.

## Phone-run checklist (the CEO's run; CoS records it; **the merge of F3c-b2 and F3c-b2s waits on these rows**)
Publishing: CoS builds the r7 trial page (step-f3c-b2t r7: `node tools/f3c-b-trial/build.ts <out>` on that step's builder head) and publishes it at gh-pages `f3c-b/` **only after the CEO's typed OK**. **Portrait only.** Each set: open the URL, wait for the table, send a screenshot of the whole table.
- **Red Magic, Chrome, 120 Hz (a clean rerun):** `…/f3c-b/`, `…/f3c-b/?cap=60`, `…/f3c-b/?cell=48`, `…/f3c-b/?cell=48&kx=3`, `…/f3c-b/?look=off`. The header must say `Chrome`.
- **Red Magic, the stock Browser opened through Game Space (Android WebView; 60 Hz):** the same five URLs. The header must say `Android WebView (wv: e.g. the Red Magic stock Browser via Game Space)`; that is the set F1 failed.
- **S21 Ultra, Chrome:** the same five URLs; r6's S21 rows must not regress (rows p95 3.8 to 4.1 ms, GPU allocs 0, 0 px off, Test open 2 setup 0; `?cell=48` zoom p95 3.8 to 4.3 ms with at most 2 allocs).
1. **Gate (unchanged from r6, with QA's r7 rulings):** every row PASS: frame p95 ≤ 8.3 ms; **dropped ≤ 1% in whole counts against the row's frames** (`dropped × 100 ≤ frames`: 6 of 600 passes, 7 of 600 fails; printed `6/600 1.0%`); look ≤ 8 MB; no context loss; ≥ 600 frames. The context's frame is reported, not gated; **every other setup frame and the first graded frame ≤ 8 ms**; **Test open 2: GL setup calls 0**; the first-frame line PASS (**the first drawn frame at the trial's seat, and GPU allocs before the seat 0**); the zoom row's scale steps **no more than 1 ms above its other graded frames** (one-sided; read on the plain and `?cap=60` sets, recorded elsewhere). The CEO's **4 ms target** is printed on every row and recorded alongside; the floor pan is covered by "fix later" if it alone fails.
2. **Present and copies:** every row's `present p95` (the board's 2D work; n/a on rows that never redraw the board) and **`GL to 2D copies 0`** on every row and on the last line. In WebView, the look-on rows should now cost about what the `?look=off` rows cost plus the look's upload and draw.
3. **GPU allocations:** 0 on every row; with `?cell=48` or `?kx` the zoom row may show at most 2 (the one regrow); the header's GPU allocs before the seat and in frames that drew anew stay 0.
4. **Check line:** `GL vs the JS reference on this device …: 0 px off by more than 2`.
5. **On-screen compare, per set (EA ruling 5; QA R2a and R2b).** The check line in item 4 reads the GL buffer with `readPixels`: it proves the phone's shader grades like the JS chain, and it **cannot see the compositor** (scaling filter, placement, the edge of the view, the stacking, anything the page puts over the pane). So each phone and browser also sends **two full-screen screenshots, each from its own load** (the OS screenshot, device px; the table of a hold load is not recorded): `…/f3c-b/?hold=1` (look on) and `…/f3c-b/?hold=1&look=off`. `?hold=1` seats Test at the still row's seat, shows the still row's picture and **holds it with no row, table or overlay until the first tap**: take the screenshot while it holds, and do not tap (a tap releases the hold and the table runs). QA compares the board in the two: the look-on board shows the graded picture and not one flat colour (the R4 defect); **no blur** (the look's pixels are as crisp as the look-off picture's); **no half-px seam** at the view's edge (no 1 device px line of another colour or a lighter edge where the picture ends and the letterbox begins); and **no offset** between the two (the same landmarks, e.g. a tile corner or the house's foot, sit on the same device px in both). QA reads this per set; a flat board, a blur, a seam or an offset is a FAIL for that set.
6. **A "no table" stall (EA ruling 7).** One reload per set. A second stall on the same set, or stalls in two sets in one session, is a FAIL for EA to place. The CEO screenshots the stalled page each time.
7. **A zoom one-sided FAIL (EA ruling 8; QA's bounds).** It applies to the zoom row's one-sided verdict alone, never to frame p95, dropped, allocs, setup, copies or the first-frame line. Every other gate on that row and set must pass in the first run. There is exactly one rerun, of the same URL on the same phone and browser, and **both tables are recorded**. A FAIL on the rerun is a FAIL. If the one-sided verdict fails the first run on **two or more sets of one phone's run**, that is a FAIL whatever the reruns say: it is F4 coming back, not noise.
8. **Reading the WebView cost (QA N7).** The board is now see-through over a second composited layer, so every frame blends two full-board layers: that blend is the new WebView cost the look-on rows must show to be below r6's copy. The `?look=off` rows (one opaque layer) are the baseline; QA reads the look-on rows against them on the same browser.
9. **The browser label (QA N6).** The header's kind comes from `; wv)` in the user agent. If the Red Magic stock Browser's UA lacks it, the header says `Chrome`; it also prints the UA's platform part, so QA tells them apart. That is a labelling slip, not a failed set.
10. **A phone at dpr 2.625 (QA's recheck).** On a phone whose dpr is 2.625 (e.g. 412 × 915 CSS px) the board's backing is 1082 px over 1081.5 device px (k 2.6262, not the dpr), so the compositor resamples about 3% of the board's pixels. The plain board gets the same treatment, so the look-off screenshot shows it too. A headless probe cannot settle it; the item 5 screenshots decide, and QA says in the table which phones have this ratio.
If any row fails (other than the floor pan), nothing merges; EA reads the split and cuts the follow-up.

## Acceptance
- Every counted file's blob equals the Files table; 400 counted lines or fewer (cap 400); nothing else changed.
- `npm ci && npm run green` exits 0 at 1358 or more, 0 failing; `check:floor`, `check:diff` (findings 0), `check:state` and `check:law` exit 0; F3c-b1's gate test still prints `U4 gate: 0 px off by more than 2`.
- `tsc -p tools/tsconfig.json`: only the three known lines (tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053); root tsc 0 errors; `eslint --max-warnings 0` clean; Rule 8 scan 0.
- `plants-f3c-b2s.py` 46/46; the other sets as § EA trial record.
- The kit smoke passes at 390 and 360 (37 ok); the 25 smokes give the same counts as on the base.
- Nothing in `src/core/**` or `src/sim/**`; no clock or randomness in `src/**`; no read-back; no `drawImage` of a GL canvas; `tools/art-bake/body.ts` blob `4977e22c…`.

## Must NOT
No edits outside the Files list (`tests/tools/stage-links.test.ts`: only its one `stop()` assertion, Ruling 10); nothing in `src/core/**`, `src/sim/**`, `src/project/**`, `src/rules/**`, any `tools/**` file but `tools/play-stage/page.ts` and `tools/play-stage/index.html` (one line, Ruling 12; step-f3c-b2t owns the trial page), `data/**`, `fixtures/**`, `docs/**`, any kit folder, any other test or smoke (but that one assertion), `package.json` or `package-lock.json`; no WebGL1 or mediump path, no read-back, no `drawImage` or `texImage2D` from the GL canvas, no `preserveDrawingBuffer: true`, no dependency; never publish the trial page (CoS does, after the CEO's typed OK).

## Not in this step (carries)
- The Red Magic WebView rows are the proof of Ruling 1; EA has no WebView here, so the headless numbers below are Chrome only (proxy).
- **FX lights redraw every frame (r6 carry, N2):** the lights plan is a new object each step, so the driver sees a change every frame. Until the FX/lighting slice's one key compare in `lighting.plan` lands, **a Test with FX lights live and a seat above the pinch floor may never turn the look on** (the picture stays plain, at no frame cost).
- The look at `?cell=48` past the pinch floor still regrows once (r6 Ruling 3); "fix later" still covers the `?cell=48` floor pan.

## Open points for QA (EA)
1. **R4 is fixed in one line, and the proof runs on a play-stage page.** `tools/play-stage/index.html` lost the board's `background` (Ruling 12 lists every page, template, export path and CSS file EA checked; exports ship that same `index.html`). Check 17 of the kit smoke compares the look-on screen of the standalone play page with the GL graded picture at every px (0 off), and with the look-off screen. The b2t verify runs it on the trial page too, and plant R4 (the background back) fails it on both. QA: is "no opaque background above the pane" as a rule, with that proof, what QA wants?
2. **B stays at 400 of 400.** The R4 line costs 2 counted lines, paid by two trims: the comment above `stop()` is folded into the existing `CLEAR` comment, and one `dispose()` line in the R3 test is gone. Nothing moved to b2t (nothing in B belongs there). `stage-links.test.ts` still pins `stop()`'s text, unchanged from r7b.
3. **`?hold=1` (b2t Ruling 13) holds until the first tap.** It seats Test, shows the still row's picture (the look graded, or plain with `?look=off`) and waits for a `pointerdown` before any row runs. A tap on the board is also the page's own tap input; the table then runs as usual, and a load used for screenshots records no table. QA: is the still row's seat (the kit smoke's zoom at camera 0, 0) the seat QA wants the screenshots at, and is "tap to release" acceptable?
4. **The look-on timings are new.** Every earlier look-on row (EA's, QA's) was timed with the pane covered. The headless table below was retimed on r7c; the r7b-against-r7c columns are in the table. Headless Chrome on SwiftShader still says little about the phones' two-layer blend; the phone rows are the measurement.
5. **N1 stays a carry** (b2t guide, "Not in this step"); QA accepted that.

## EA trial record
Trial: commit `ab66e159670465ba32f4847e6616501897e74ac8`, tree `77ff62f7f68e667db2d26d3b6889c6b0f4ad007d`, on F3c-b2 r6's patch on main `c6f45d7c` (tree `fbaae86a91d7c3dd180f08c61b481ac46d879911`). EA's fresh-clone check (`tools/verify-f3c-b2s.sh`, from the kit folder; summaries only):
```
# base.txt
main c6f45d7c0192e453738885fa7f151a2a5988aaf1
main tree matches
origin/main 6e8b6acf554884dc4cb5c45703d049b4268c8eda
base (main + F3c-b2 r6, unchanged) 652755e2e742ed7c7398334ad2959e99e0661b47 tree fbaae86a91d7c3dd180f08c61b481ac46d879911
base tree matches F3c-b2 r6's trial tree
base tests/FLOOR 1352
# tree.txt
head e80ab89e92dbb95d7d041d0401c4edd231eca0b5
tree 77ff62f7f68e667db2d26d3b6889c6b0f4ad007d
counted paths match trial tree 77ff62f7f68e667db2d26d3b6889c6b0f4ad007d
src/core unchanged
src/sim unchanged
src/project unchanged
src/rules unchanged
data unchanged
fixtures unchanged
docs unchanged
handoff unchanged
body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6
tests/FLOOR 1358
numstat matches
counted 400 (+308 -92)
# kit-sums.txt
handback-paths.py: OK
plants-f3c-b2s.py: OK
smoke.mjs: OK
tests/runtime/render/sun-driver.test.ts: OK
# kit.txt
sun-driver.test.ts verbatim
# green-summary.txt
ℹ tests 1358
ℹ suites 0
ℹ pass 1358
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1358, floor 1358)
check:state OK (src)
check:law OK (src)
check:diff findings: 0 (base c6f45d7c)
green exit 0
# gate.txt
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2
sky band off for gate run
✔ U4: r6b through the chain is within 2 levels of the r6b checkpoint, 0 px off by more than 2 at 1x (sky band off for the gate run) (356.162965ms)
✔ U4: without the on-top mask, shafts land on a house and the gate fails (360.898002ms)
ℹ pass 2
ℹ fail 0
gate exit 0
# tsc.txt
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to
# tsc-root.txt
root tsc exit 0 (0 errors)
# lint.txt
lint exit 0
# rule8.txt
rule-8 findings: 0
# fences.txt
src lines importing tools/: 0
src/core and src/sim changed files: 0
Math.random or Date or performance in sun.ts, sun-gl.ts and raf-driver.ts: 0
getImageData, putImageData, readPixels or willReadFrequently in raf-driver.ts and sun-gl.ts: 0
texStorage2D calls in sun-gl.ts: 2 (make() only)
drawImage calls in sun-gl.ts: 0 (r7: the pane is never drawn onto a 2D canvas)
drawImage calls in raf-driver.ts naming the pane or the GL canvas: 0
preserveDrawingBuffer: preserveDrawingBuffer: false
precision lines in SUN_FS: 2 highp, 0 lower
# anchors.txt
anchors 42, each once in its file, none inside another in the same file: bad 0
# handback-paths.txt
handback paths: 0 hits
handback paths: 2 hits
# smoke.txt
ok   1 look on the GPU, held frames reuse it @390: GL passes 26 in 35 drawn frames (12 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 1170x1992 s 7, look memory 1.53 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @390: 123 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 35 drawn frames with 13 GL passes, through the first shaft band (crop taken after the walk)
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @390: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 256 -> 1216, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 36761: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2317476: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 2.10 ms, look CPU side p95: upload 1.30, GL draw 0.00, present (the board's 2D work) 0.00 ms over 213 drawn frames, GL to 2D copies 0, gap p95 16.80 ms, dropped (gap > 25 ms) 1 = 0.41%, art view 168x285, look memory 33.25 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @390: context f11 4.9 ms, vs f17 0.8 ms, fs f19 0.4 ms, link f21 0.6 ms, wait f23 0.6 ms, check f27 1.7 ms, art f35 0.7 ms, mask f37 0.4 ms, upload f39 1.3 ms, warm f41 3.9 ms, show f47 0.6 ms, graded f51 2.5 ms; drawn setup frames f2, f3, f7, f9, f13, f15, f29, f33, f45
PROXY @390 setup (proxy only, frame ms per stage): context 4.9, vs 0.8, fs 0.4, link 0.6, wait 0.6, check 1.7, art 0.7, mask 0.4, upload 1.3, warm 3.9, show 0.6; first graded frame 2.5 ms (upload 0.7, GL draw 0.0, present 0.0); worst non-context 3.9 ms
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 2.80 ms, max 3.40 ms over 110 frames
ok   12 Test open 2: setup 0, every drawn frame graded @390: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 17 frames: 17 GL passes + 0 reused
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 14 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @390: s 18 down to 5 and back (27 steps, 33 drawn frames): 2D canvas resizes 0
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2328300 px differ, shot 1170x2532
ok   9 lost context: the board whole and plain, said once, graded again once restored @390: passes 11 -> 11 while lost (a pan was drawn), board alpha 255, pane hidden; 28 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 26 in 32 drawn frames (12 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 1080x1860 s 6, look memory 1.31 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @360: 192 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 36 drawn frames with 12 GL passes, through the first shaft band (crop taken after the walk)
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @360: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 256 -> 1088, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1995414: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 11 at the first frame (the sheets' alpha, once), 11 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 244 frames in 4 s, frame (rAF callback) p95 1.90 ms, look CPU side p95: upload 0.90, GL draw 0.00, present (the board's 2D work) 0.00 ms over 238 drawn frames, GL to 2D copies 0, gap p95 16.80 ms, dropped (gap > 25 ms) 2 = 0.82%, art view 181x311, look memory 27.89 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @360: context f5 4.3 ms, vs f7 0.5 ms, fs f9 0.4 ms, link f11 0.5 ms, wait f13 0.5 ms, check f21 1.3 ms, art f25 0.5 ms, mask f27 0.4 ms, upload f29 1.1 ms, warm f33 2.7 ms, show f39 0.4 ms, graded f43 2.2 ms; drawn setup frames f2, f3, f15, f19, f31, f37
PROXY @360 setup (proxy only, frame ms per stage): context 4.3, vs 0.5, fs 0.4, link 0.5, wait 0.5, check 1.3, art 0.5, mask 0.4, upload 1.1, warm 2.7, show 0.4; first graded frame 2.2 ms (upload 0.8, GL draw 0.0, present 0.0); worst non-context 2.7 ms
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 2.00 ms, max 2.20 ms over 110 frames
ok   12 Test open 2: setup 0, every drawn frame graded @360: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 15 frames: 15 GL passes + 0 reused
ok   7 quiet, no fallback said @360: ok
ok   8 no WebGL2: Test draws ungraded and says so once @360: 14 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @360: s 18 down to 5 and back (27 steps, 34 drawn frames): 2D canvas resizes 0
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 2008800 px differ, shot 1080x2400
ok   9 lost context: the board whole and plain, said once, graded again once restored @360: passes 12 -> 12 while lost (a pan was drawn), board alpha 255, pane hidden; 28 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @390 dpr 3: s 7; +0: 2328300 px, 0 off (worst 0), translate 0.000,-1139.001 dev px; +0.25: 2328300 px, 0 off (worst 0), translate -2.000,-1139.001 dev px; +0.5: 2328300 px, 0 off (worst 0), translate -4.000,-1139.001 dev px; +0.75: 2328300 px, 0 off (worst 0), translate -5.000,-1139.001 dev px; +0.5: 2328300 px, 0 off (worst 0), translate -4.000,-1139.001 dev px; +1.5: 2328300 px, 0 off (worst 0), translate -4.000,-1139.001 dev px; +1.25: 2328300 px, 0 off (worst 0), translate -2.000,-1139.001 dev px; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: true; GL to 2D copies 0
ok   15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @360 dpr 3: s 6; +0: 2008800 px, 0 off (worst 0), translate 0.000,-438.000 dev px; +0.25: 2008800 px, 0 off (worst 0), translate -2.000,-438.000 dev px; +0.5: 2008800 px, 0 off (worst 0), translate -3.000,-438.000 dev px; +0.75: 2008800 px, 0 off (worst 0), translate -5.000,-438.000 dev px; +0.5: 2008800 px, 0 off (worst 0), translate -3.000,-438.000 dev px; +1.5: 2008800 px, 0 off (worst 0), translate -3.000,-438.000 dev px; +1.25: 2008800 px, 0 off (worst 0), translate -2.000,-438.000 dev px; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: true; GL to 2D copies 0
ok   15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @384 dpr 2.8125: s 6; +0: 2043360 px, 0 off (worst 0), translate 0.000,-1175.001 dev px; +0.25: 2043360 px, 0 off (worst 0), translate -2.000,-1175.001 dev px; +0.5: 2043360 px, 0 off (worst 0), translate -3.000,-1175.001 dev px; +0.75: 2043360 px, 0 off (worst 0), translate -5.000,-1175.001 dev px; +1.5: 2043360 px, 0 off (worst 0), translate -3.000,-1175.001 dev px; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: true; GL to 2D copies 0
ok   16 after Back to maker nothing from Test covers the maker; Test opens again with the same pane @390: after Back: clip display none, board gone true, HUD gone true, 0 of 5 sampled px of the old board box are Test's clear colour, pane kept true, GL contexts 1; Test again: clip block, pane visible, same pane before the board true, clip in the board's box true, GL contexts 1, copies 0, page errors 0
ok   16 after Back to maker nothing from Test covers the maker; Test opens again with the same pane @360: after Back: clip display none, board gone true, HUD gone true, 0 of 5 sampled px of the old board box are Test's clear colour, pane kept true, GL contexts 1; Test again: clip block, pane visible, same pane before the board true, clip in the board's box true, GL contexts 1, copies 0, page errors 0
ok   17 on the play-stage page (standalone play) the look-on screen is the GL graded picture and differs from look off @390 dpr 3: +0: 2324664 px, 0 off (worst 0), translate 3.000,-1068.000 dev px; 1797 colours on screen (look off 24); 2324664 of 2330640 board px differ from the look-off screen; luma correlation with look off 0.911; page errors 0
ok   17 on the play-stage page (standalone play) the look-on screen is the GL graded picture and differs from look off @384 dpr 2.8125: +0: 2042547 px, 0 off (worst 0), translate 1.000,-912.999 dev px; 1803 colours on screen (look off 24); 2042547 of 2044440 board px differ from the look-off screen; luma correlation with look off 0.908; page errors 0
SMOKE PASS
exit 0
# s8c-rate.txt
s8c trial: 6 of 6 solo runs pass
s8c base: 6 of 6 solo runs pass
# rerun.txt
first run (inside the verify, shared box under load): s6c-checkpoint ok=17 fail=1 on the trial (FAIL 5 raider @360: page.waitForFunction timeout 15000 ms, a load hitch); the same smoke passes on the base and is unrelated to the GL pane
rerun solo on the trial: s6c-checkpoint ok=18 fail=0 exit=0 port=9960 SMOKE PASS
rerun solo on the base: s6c-checkpoint ok=18 fail=0 exit=0 SMOKE PASS
result: 25 of 25 pass on the trial after one solo rerun; 25 of 25 on the base
```
| Set | Trial | First drawn s / seat | First graded ms | `size` frame ms | Worst other setup ms | Rows p95 ms (still/pan/zoom/floor) | Zoom: steps vs other graded | Present (r6: blit) p95 ms, worst row | GL→2D copies | Look MB | Rows PASS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| plain | r6 | 6/6 | 17.1 | 4.9 | 13.4 | 10.1/8.7/7.1/8.0 | 8.3 vs 7.5 | 0.8 | n/a (r6 copies every graded frame) | 0.7 | 2 of 4 |
| plain | r7b | 6/6 | 14.6 | 2.5 | 8.8 | 5.6/5.2/3.9/4.7 | 4.7 vs 4.0 | n/a | 0 | 0.7 | 4 of 4 |
| plain | r7c | 6/6 | 10.2 | 1.3 | 5.4 | 5.7/5.1/4.2/4.3 | 4.6 vs 4.7 | n/a | 0 | 0.7 | 4 of 4 |
| ?cap=60 | r6 | 6/6 | 22.4 | 4.9 | 10.1 | 8.8/8.9/7.6/7.6 | 8.8 vs 17.6 | 0.9 | n/a (r6 copies every graded frame) | 0.7 | 0 of 4 |
| ?cap=60 | r7b | 6/6 | 8.3 | 1.9 | 6.1 | 5.3/5.6/4.3/4.3 | 5.1 vs 5.1 | n/a | 0 | 0.7 | 4 of 4 |
| ?cap=60 | r7c | 6/6 | 9.0 | 1.2 | 5.2 | 5.3/4.4/4.1/4.7 | 4.2 vs 4.6 | n/a | 0 | 0.7 | 4 of 4 |
| ?look=off | r6 | 6/6 | 0.0 | n/a | 0.0 | 4.7/4.1/3.9/3.4 | 4.5 vs n/a | 1.6 | n/a (r6 copies every graded frame) | 0.2 | 3 of 4 |
| ?look=off | r7b | 6/6 | 0.0 | n/a | 0.0 | 4.1/4.0/3.2/4.2 | 4.8 vs n/a | 1.4 | 0 | 0.7 | 4 of 4 |
| ?look=off | r7c | 6/6 | 0.0 | n/a | 0.0 | 3.6/3.3/3.0/3.5 | 3.5 vs n/a | 1.3 | 0 | 0.7 | 4 of 4 |
| ?cell=48 | r6 | 6/6 | 13.7 | 4.7 | 6.3 | 9.3/8.3/14.6/18.7 | 18.4 vs 16.4 | 1.0 | n/a (r6 copies every graded frame) | 0.7/3.8 | 0 of 4 |
| ?cell=48 | r7b | 6/6 | 8.8 | 1.6 | 6.2 | 5.6/5.2/4.8/6.4 | 6.8 vs 5.1 | 1.8 | 0 | 0.7/3.8 | 4 of 4 |
| ?cell=48 | r7c | 6/6 | 20.4 | 1.3 | 7.8 | 5.2/4.8/5.2/6.3 | 7.7 vs 6.0 | 1.9 | 0 | 0.7/3.8 | 4 of 4 |
| RACE=1 ?cap=60 (resizes around the seat) | r6 | 10/6 | 12.1 | 4.2 | 4.2 | 15.8/15.1/12.8/13.7 | 13.9 vs 12.8 | 0.8 | n/a (r6 copies every graded frame) | 3.8 | 0 of 4 |
| RACE=1 ?cap=60 (resizes around the seat) | r7b | 6/6 | 8.5 | 1.7 | 5.5 | 5.2/5.7/4.2/4.8 | 5.1 vs 5.8 | n/a | 0 | 0.7 | 4 of 4 |
| RACE=1 ?cap=60 (resizes around the seat) | r7c | 6/6 | 7.2 | 1.7 | 5.8 | 5.1/4.9/3.6/4.6 | 4.1 vs 4.3 | n/a | 0 | 0.7 | 4 of 4 |
| ?cell=48&kx=3 | r6 | 6/6 | 18.4 | 5.9 | 5.9 | 8.1/7.7/13.1/17.9 | 17.6 vs 14.8 | 1.0 | n/a (r6 copies every graded frame) | 0.7/3.8 | 2 of 4 |
| ?cell=48&kx=3 | r7b | 6/6 | 8.0 | 1.6 | 6.4 | 5.2/4.9/5.3/6.9 | 8.5 vs 5.6 | 1.5 | 0 | 0.7/3.8 | 4 of 4 |
| ?cell=48&kx=3 | r7c | 6/6 | 7.8 | 1.7 | 7.1 | 4.8/4.8/4.6/6.2 | 6.8 vs 4.7 | 1.9 | 0 | 0.7/3.8 | 4 of 4 |

Rows are one run each (CPU × 4, 372 × 681 at dpr 3; SwiftShader, so the GL work is on the CPU and the numbers are a proxy). r7b's rows were timed with the pane covered by the board's CSS background (R4), so r7c's are the first look-on timings with the pane showing and the compositor work real; r7c is no slower than r7b in any row's p95 (rows p95 4.8 to 6.3 ms against 5.2 to 6.9 ms), and the first graded frame is noisy in both (r7b 8.0 to 14.6 over its runs, r7c 7.2 to 10.2). One outlier: `?cell=48` r7c's first graded frame was 20.4 ms in its table run, and three solo reruns of that set gave 8.3, 8.0 and 7.2 ms (a load hitch on a shared box; its rows all PASS).

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` lines and the exit codes of typecheck, lint, deps, check:floor, check:diff, check:state and check:law, plus the message of every failing test if any), Gate (the two U4 lines), Plants (each set's count line), Smoke (the 25 smokes with their ok counts, any solo reruns with both rates, the kit smoke's lines including PROXY), tsc (the error lines), Rule 8 scan, Size (numstat against the cap), Blobs (each counted file's blob against the Files table), Decisions (Law 12: every default you kept), Helpers & self-review.
**CEO rule (typed OK, 4 Dec):** save only the test summary plus any failure messages; never commit a test-output log.
**No local paths:** `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f3c-b2s` prints `handback paths: 0 hits`.
