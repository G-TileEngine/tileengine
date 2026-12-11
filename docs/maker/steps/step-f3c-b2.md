# step-f3c-b2: the sunny look in Test and exported games, on the GPU (one WebGL2 pass, no read-back; GL buffers made once at the pinch floor's capacity; setup one stage per frame; the HUD drawn ungraded; a named ungraded fallback; the unchanged-frame skip; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2          Revision: r4 (EA kit, 2026-12-11). r3 got QA's OK on the kit (`docs/qa/step-f3c-b2-b2t-r3-kit-review.md`, sha256 `adbeb1ca89fc476fcfda7ec1bf4b740fc23ed54c38839ef0cee830c9e2dfa567`) and on the code (PR #149; `docs/qa/step-f3c-b2-r3-handback-review.md`, sha256 `f6530bc1c1fa95c3430ee2fa05b874f3646082605d604b84a7512e304e8c5557`) but **failed the CEO's phone tables** (QA `docs/qa/step-f3c-b2-r3-phone-tables.md`, sha256 `fa6d51a016e8de1a4dfdcccef8e014182ccd94f991a04a4fde895ac307363db2`): look-on zoom p95 10.2–11.1 ms on the S21 and 10.4–13.0 ms on the Red Magic (look-off zoom 2.9 ms on the S21); GL setup 9.3 and 8.7 ms at boot on the Red Magic and 33.9 ms (S21) and 43.8 ms (Red Magic) of cold compile + link inside one frame, with no parallel compile on either phone; and the Red Magic slower with the look off (8.5–8.9 ms) than on (5.8–7.6 ms). r4 fixes the two blockers (Rulings 16 and 6) and adds the metric that answers the third (Ruling 17). r3's PRs #149 and #150 are superseded (CoS closes them; nothing of r3 merges).
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main `a31d9402f300243103636ab6a363179501c247b9`** (F3c-b1 merged; its counted files equal F3c-b1's trial tree `cec4bb94`; the F3c-b2 and F3c-b2t r3 kits, the s8c v2 smoke and QA's r3 reviews and phone tables are on main as docs). Green on that base is **1346 pass, 0 fail** (`tests/FLOOR` 1346). If main has moved by the go-line with docs-only commits, branch from CoS's kit-push commit; if any counted file moved, stop and report (EA re-cuts; G2 alone only re-sums the floor, Ruling 13).
Branch: step/step-f3c-b2-r4-chatA, from CoS's kit-push commit on main. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2-r4-chatA` only.
Hand-back location: handback/step-f3c-b2/r4/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).

> **F3c-b2 merges only after a phone row passes.** QA's OK on the code is not enough: the merge waits on the CEO's phone rows from the r4 trial page (step-f3c-b2t r4; § Phone-run checklist) on the Red Magic and the S21, and on his answers to § Open CEO questions. Publishing the trial page needs the CEO's typed OK.

Depends on (cited by sha, read only; builders never edit `docs/**`):
- **F3c-b1's guide**, `docs/maker/steps/step-f3c-b1.md` (sha256 `69b93f18be6fe63cecfb61483d125c8bc0278e16c3d63fbab8bfc230d8d07135`): the chain, rounding, anchors, mask and U4 gate (Rulings 1–12), unchanged here. QA's F3c-b1 kit review (sha256 `dcfa14e82266976e785bcf2fb1cef24b3de487e9236c187d15128d0b2de04944`) and postmerge (sha256 `0b4f59d942b994ed7e90220d183d147571b996f724003cfe0f359ca909a39363`).
- **QA's F3c-b2 r3 hand-back review** `docs/qa/step-f3c-b2-r3-handback-review.md` (sha256 `f6530bc1c1fa95c3430ee2fa05b874f3646082605d604b84a7512e304e8c5557`), **the r3 kit review** (sha256 `adbeb1ca89fc476fcfda7ec1bf4b740fc23ed54c38839ef0cee830c9e2dfa567`) and **the r3 phone tables** `docs/qa/step-f3c-b2-r3-phone-tables.md` (sha256 `fa6d51a0…`, above): the failure this revision answers. r3's guide on main, `docs/maker/steps/step-f3c-b2.md` (sha256 `a8f9c64d35277665b91f168b0b5c0c5fde44908509ccaf343c26fb962a85d7d1`), is replaced by this guide in the kit push.
- UX's ruling `F3C-B-RULING-Q2.md` (sha256 `d43cb773c72be4131e4d284f11f99021b8aa5f1aecbec5b228fd69361d128094`) and addendum `F3C-B-RULING-Q2-ADDENDUM-r1.md` (sha256 `ca5806f2b13adc682fd5290f55b84ccc2a9b6c7be9a8767e3ced84a3f97bb4c3`), held in the kit share folder, not pushed. Addendum point 2 (the HUD kept out of the look) is Ruling 4.
- The plan `docs/maker/ux/maker-overhaul-plan.md` (sha256 `981b6874e809277842ad3e6d5502edf99bd1740dd3e4a3ad57976ff13f238b18`) § (i); the F3c-T guide (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`), the F3c-T3 guide (sha256 `330ca5fa8f5b1f42172de4a68cdc1d75d739185933a0c8c0d7962b5add7543f0`) and the F3c-a guide (sha256 `ba412c9143dc738dc41266ba1009a1b583049085b074a53e1a98f00276095080`).
- BUILD_GUIDE.md (sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`): Law 12 (no silent defaults), Law 13 (every cache has a stated bound), Rule 8 (one statement per line), the one-clock rule. handoff/HAND-BACK.md (sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).
- **The CEO's rules (typed, 10 Dec, via CoS):** every build slice is judged at a **4 ms target**, with 8 ms only a backstop; his "fix later" covers only the floor pan.
- **CoS decision for the CEO (11 Dec; the CEO typed "Whichever option is best"):** a one-time GPU setup of up to 8 ms when Test opens is accepted and is not spread further; the 4 ms target applies to every frame of play; the plain (ungraded) picture is accepted with no WebGL2, while the context is lost, and for the first frames after opening.
Read first: `src/runtime/host/raf-driver.ts` (`createDriver`, the frame path), `src/runtime/render/sun.ts` (F3c-b1; the JS reference), `src/runtime/canvas/canvas2d.ts`, `tools/play-stage/page.ts`, the shipped test, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-b2/` (4 files plus `SHA256SUMS`, sha256 `fb931ff12efb1019ae64d38d1015b8bca91c36f12d1cdd33a510caaa51caffc5`; it replaces r2's folder of the same name). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/runtime/render/sun-driver.test.ts` (new) verbatim to the same path in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Show the sunny look in Test and in exported games exactly as F3c-b1 defined it, with the HUD left ungraded, at phone frame rates: the per-pixel chain runs once per graded frame in one WebGL2 fragment pass, and nothing reads the frame back to the CPU. If the device has no WebGL2, no highp float, a failed shader or a lost context, Test draws the same frames ungraded and says so once. No game clock, no stored field, no setting, no game rule.

## Why r4 (plain words)
r3 moved the look onto the graphics chip and passed the still and pan rows, but the phones showed three things. (1) **Zoom:** every pinch step changes the size of the view, and r3 then remade the graphics chip's drawing surface and both pictures it uploads at the new size, all inside that frame; that remaking cost 10–13 ms on a zoom step (with the look off, zoom stayed at 3 ms). r4 makes those once, big enough for the most zoomed-out view the pinch allows, and each frame draws into the corner it needs: a zoom step remakes nothing. (2) **Opening Test:** r3 made the GPU context and compiled and linked the shader in one go: 9 ms before the first frame on the Red Magic and 34–44 ms inside one frame, because neither phone compiles in the background. r4 splits that setup into eight small steps, one per frame, and waits a few frames before asking whether the shader is ready, so the phone's graphics process can finish it on its own; the plain picture shows until the look is ready (CoS's decision for you). (3) **Red Magic slower with the look off:** with the look off our code does strictly less (the same drawing minus the GPU pass), so the extra 2.5 ms comes from the phone, not from the step: either the last copy to the screen is slower from a canvas the phone keeps in ordinary memory when nothing GPU-drawn touches it, or the phone runs its clocks lower while the graphics chip idles. The r4 trial page times that copy and a fixed CPU workload in every row, so the next phone run tells which. The missing dither with the look off is expected: the dither is part of the look.

## Rulings
1. **Scope.** F3c-b2 adds the `sun` option to `createDriver` (`SUN_DEFAULT` false) and its `sunFloorS` hint (Ruling 16) and turns it on in `tools/play-stage/page.ts` (Test and exported games); every other caller keeps it off and draws as on the base. New: `src/runtime/canvas/sun-gl.ts` (the GPU pass) and the shipped test. sun.ts gains only the reused standing Set (Ruling 9); `sunTables`, `sunApply`, the chain and the U4 gate are unchanged. r2's packed tables, `LOOK_BYTES_MAX`, the fit cache, `FIT_BUILD_SLICE_MS`, `SUN_READ` and `HostEnv.now` are **not** in r3 or r4 (there is no table to build).
2. **Keyed only to runtime view state (DSK 1 and 2).** The inputs are the art view's size, the scene's tile size and this frame's draw list; the skip signature is a runtime value, never stored. No project, map, stage or profile field; no seed, setting or switch. If a build finds it needs a stored input, stop and report.
3. **The path (one GPU pass per graded frame).** With `sun` on, the driver keeps one ordinary 2D art canvas of (`artW` + 1) × (`artH` + 1) px (one px past each edge for the sub-art-px pan; **no** `willReadFrequently`), and the look keeps one GL canvas and two textures made once at a capacity (Ruling 16). Per graded frame: draw the world cmds on the art canvas; fill the mask (`sunTop`, CPU, from the draw list); `look.apply` sets `viewport(0, 0, w, h)`, uploads the art canvas (`texSubImage2D`, unit 0) and the w × h mask (`texSubImage2D`, R8, unit 1) into the bottom-left corner of the capacity textures, sets the `tile`, `view` and `sky` uniforms, draws one full-screen triangle, and draws the GL canvas's w × h bottom-left corner (canvas y from cap.h − h) back 1:1 onto the art canvas; the HUD cmds are drawn onto the art canvas (Ruling 4); then one scaled `drawImage` to the board. **No `getImageData`, `putImageData` or `readPixels` per frame** (the mask's alpha lookup still reads each loaded sheet once, kept for at most `imagesMax` ids, as in r2). EA note: QA preferred drawing GL straight to the board (Ruling 16 says why r4 keeps the corner copy back onto the art canvas: the HUD stays at art resolution, as UX ruled). The trial page times the copy as "composite".
4. **The HUD is outside the look (UX addendum r1, point 2).** As r2: cmds in `HUD_BAND` (`"ui"`) leave the world list and are drawn after the look through `hudPen`, ungraded, in Test and in export; self-lit world effects (glow and flash bands) stay graded; Test's page HUD is markup over the board. **Proof:** test 2 (the HUD sprite equals the look-off frame, every other px equals the reference); kit smoke check 4 (outside the board 0 px differ with the look on and off); plants U1, U2.
5. **The shader (`SUN_FS`, GLSL ES 3.0).** `precision highp float;` and `precision highp int;` (lines 2 and 3; mediump cannot hold the U4 gate). It computes, per art px, F3c-b1's chain in the same order of operations as `sunTables` then `sunApply`: glow, vignette (smoothstep) and wash rounded to 1/`QUANT`, the shaft field rounded up, the Bayer-dithered shaft only where the mask is 0, the sky band when `sky` is 1, then `floor(texel·255 + 0.5)·m + o`, `rint` (half to even) and the clamp. Its constants are written into the source from sun.ts's named constants when the module loads (one source of truth; a refinement of the ruling's "uniforms or a small texture"); the uniforms are the tile size, the view size and the sky switch. Row `j` counts from the top (`view.y − 1 − gl_FragCoord.y`; `view` is the w × h uniform, since the textures are now the capacity's size and `textureSize` no longer gives the view). **The far tail:** the JS reference rounds the shaft field up in float64, so a field far below the bands still lights Bayer cell 0 until it underflows below 2^-1075; float32 underflows first, so the shader also keeps the largest band term's log and lights cell 0 while `ln − t/fade > −1075·ln 2` (`F64_ZERO_LN`). Without this rule the probe found 477 px off on the far-tail rows; with it, 0.
6. **The named fallback (`SUN_GL_FALLBACK` = `"ungraded"`) and the staged setup (r4, phone item 2).** No WebGL2, fragment highp under `SUN_GL.highpBits` (23) bits, a missing shader or program, a failed link, or a lost context: the frame is drawn ungraded (the art canvas as composed, the HUD, the board) and the driver says `sunny look ungraded: <why>` once per driver through `HostEnv.warn` (page.ts passes `console.warn`; `NO_WARN` otherwise). `webglcontextlost` is prevented (so the browser may restore) and turns the pass off; `webglcontextrestored` clears the context, program and capacity, so every setup stage runs again, and calls `wake` (the driver's `stats.rev += 1`). **Root cause of r3's setup frames:** r3 made the context, compiled both shaders, linked and asked for the link status all when the driver was made or in one frame; with no `KHR_parallel_shader_compile`, asking for the status makes the phone finish the whole compile there (33.9 and 43.8 ms). **r4:** nothing is made when the driver is created. `ready(cw, ch)` runs at most one stage of `SUN_STAGES` per drawn frame: `context` (getContext, the highp check, ask for `KHR_parallel_shader_compile`), `vs` (create and compile), `fs`, `link`, `wait` (`SUN_GL.linkWaitFrames` = 8 frames, or until `COMPLETION_STATUS_KHR` says done, so a GPU process that compiles in the background is not made to finish early by our question), `check` (LINK_STATUS, useProgram, samplers, uniform locations), `alloc` (Ruling 16) and `warm` (one 1 × 1 draw and a flush, for drivers that compile at the first draw). Setup never runs in Test's first frame (`stats.draws` 0, the frame that builds everything) or in a frame that used its whole build budget (`art.stats.capped`). Until the last stage the frame is drawn plain (CoS's decision), the driver asks for the next frame (`AGAIN`) while setup runs, including the frame after the last stage, and the first graded frame is the frame after `warm`. `apply` is called only in a frame where `ready` said true. **Proof:** tests 2, 3 and 5 (test 5 pins the frame of every stage); kit smoke checks 7–10 (no fallback said when on; WebGL2 denied says `no WebGL2` once and draws; `WEBGL_lose_context` says `context lost` once and grades again after `restoreContext`; check 10: the stages land one per frame, in order, then graded); plants F1–F7, A3, S1–S5, D6.
7. **Memory (Law 13).** `VIEW_B` = 5 B per art px of the view (the art canvas 4, the mask 1) plus `CAP_B` = 9 B per px of the GPU capacity (the GL canvas 4, the art texture 4, the mask texture 1). One mask buffer, kept while the view size holds and made again only when it changes; the GL canvas and two textures made once at the capacity (Ruling 16), grown only when a view is larger; nothing else. `sun.bytes` reports `w·h·VIEW_B + cap.w·cap.h·CAP_B` and `sun.allocs` how often the capacity was made (Test at 390 in the headless smoke: about 3 MiB). **Proof:** test 5; plants D4, M1–M3, R1.
8. **The unchanged-frame skip (r1 QA must-fix 3, kept).** A drawn frame whose view, pan, tile size, look state (`on`), loaded art, lights and draw list equal the last graded frame's reuses that image: no upload and no GL pass. A frame that wanted the look but could not apply it leaves the signature empty, so the next frame tries again. **Proof:** test 5; kit smoke check 1; plants K1–K3.
9. **The mask's standing Set (QA's F3c-b1 note, kept from r2).** `sunTop` takes one Set the driver reuses every frame, cleared and refilled; it never holds more than this list's standing cmds. **Proof:** test 7; plant M4.
10. **Where the GPU pass lives (layer rule).** `sun-gl.ts` is part of the canvas backend (`src/runtime/canvas/`), not the render core: it touches the GL context and canvas events. The host imports the backend only through `canvas2d.ts` (law step 29), so `canvas2d.ts` re-exports it (one line plus its comment). The law test "the canvas lives only in the backend and the host driver" (`tests/runtime/canvas/canvas2d.test.ts`) lists the files allowed to touch the canvas; the step adds `runtime/canvas/sun-gl.ts` to that list (as r3). That list entry is the only change to an existing test besides `tests/FLOOR`; QA, check it is right.
11. **The U4 gate (unchanged, plus a GPU check).** The JS float chain stays in src as the reference, with no clock; F3c-b1's node gate still prints `U4 gate: 0 px off by more than 2`. The kit smoke checks the shader on Chrome's GPU (SwiftShader in headless) against the reference on the same uploaded art and mask: **0 px off by more than 2** at 390 and 360, at the smoke zoom and at `s` 1 (the largest art view, where the far tail shows). The trial page (step-f3c-b2t r4) runs the same check on each phone's GPU.
12. **Named defaults (Law 12).** `SUN_DEFAULT` false; `SUN_SKY` true (U3's sky band in Test and export; the U4 gate runs with it off); `HUD_BAND` `"ui"`; `VIEW_B` 5 and `CAP_B` 9; `AGAIN` −Infinity (draw the next frame while setup runs); `sunFloorS` absent = the current scale; `NO_WARN`; `SUN_GL` (`context` `"webgl2"`, `attrs` alpha/antialias/depth/stencil/premultipliedAlpha/preserveDrawingBuffer all false, `highpBits` 23, `capStep` 64, `linkWaitFrames` 8); `SUN_STAGES` (the eight stage names, in order); `WARM_PX` 1; `SUN_GL_FALLBACK` `"ungraded"`; `PARALLEL` (`KHR_parallel_shader_compile`, `0x91b1`); `NO_BITS` 0; `F64_ZERO_LN`; `NO_STAND`. No bare literal default.
13. **Floor (G2 re-sum rule).** `tests/FLOOR` = the base's pass count + 6 (six driver tests): 1352 on `a31d9402`. If G2 merges first, re-sum: G2's floor + 6.
14. **Smokes.** The 25 smokes (s8c with the v2 smoke already on main) and the kit smoke pass at 390 and 360. If a smoke fails, rerun it solo the same number of times on your tree and on the base and record both rates (known base flakes: s8c shop hero, s6b-levels timeouts). F3c-a's kit smoke reads the art view back and is superseded (r2 Ruling 14); it is not run.
15. **Phone budget (the CEO's 4 ms rule; CoS's decision of 11 Dec).** Every frame of play is judged at the 4 ms target, 8 ms the backstop. A zoom step allocates nothing on the GPU (Ruling 16): the trial counts GPU allocations per row (must be 0; a row with any is FAIL) and splits scale-step frames from the others. The one-time setup is spread one stage per frame, and no setup frame may pass 8 ms: the trial prints each stage's own ms and the ms of the frame it landed in, and the worst setup frame against 8 ms. If a phone's cold `check` or `warm` stage still passes 8 ms, see § Open CEO questions.
16. **The GPU buffers, made once at the pinch floor's capacity (r4, phone item 1; Law 13).** **Root cause of r3's zoom frames:** each pinch step changes the art view's w × h, and r3 then set the GL canvas's width and height (the browser remakes its drawing buffer) and re-specified both textures with `texImage2D` at the new size, all in that frame; look-off zoom does the same 2D canvas resize at 2.9 ms on the S21, so the cost is the GPU-side remake. **r4:** the GL canvas and both textures are made once (`texStorage2D`, immutable) at a capacity rounded up to `SUN_GL.capStep` (64) px, during setup (`alloc` stage), for the largest art view the pinch allows: the driver's new option `sunFloorS?: () => number` gives the smallest scale (page.ts passes `floorS(canvas.width / CSS width, cell)`, the pinch floor at the backing px per CSS px touch.ts uses), and the driver sizes the capacity for that view (+1 px each way). Each frame uploads into the bottom-left w × h corner (`texSubImage2D`), sets `viewport(0, 0, w, h)` and the `view` uniform, and copies that corner back. A view larger than the capacity (a host without `sunFloorS`, or a resize) grows it once, grow-only (`sun.allocs` counts). `sunFloorS` is called only while setup runs, so no frame pays a layout read. **QA's preferred "GL straight to the board"** would turn the board into a WebGL canvas and rework the HUD and the fallback; it does not fit the 400-line cap, and the composite measured 0.2–0.6 ms on QA's r3 phone tables, so r4 keeps the corner copy. **Proof:** test 5 (a zoom loop at s 3, 1, 2 with the floor hint: capacity 128 × 128 made once, two textures; without the hint it grows once); kit smoke check 11 (a walk across every pinch level and back at 390 and 360: `texStorage2D` 0 times, the GL canvas size unchanged); plants R1–R5, D5.
17. **The look-off question (phone item 3; not blocking).** With the look off the driver does the look-on work minus the GPU pass: the same art canvas, size and skip, and nothing in the step costs more. The Red Magic's 8.5–8.9 ms look-off against 5.8–7.6 ms look-on is therefore the phone, one of: (a) the scaled copy to the board reads an art canvas whose last write was a 2D draw (which the phone may keep in CPU memory and upload on each copy) instead of a GPU image; (b) lower clocks while the graphics chip idles (it fits the even slowdown across still, pan and zoom). The r4 trial page prints per row the board copy's p95 (`blit`) and a fixed CPU workload's p50 (`cpu probe`, `PROBE_N` 200 000 steps): (a) shows as a larger blit look-off than look-on; (b) as a slower probe look-off. EA cuts the fix from that row (for (a), keeping the board's source a GPU image in look-off too).

## Files (every counted file's blob must equal this table)
| File | Change | Trial lines (+/−) | Cap | Blob after (trial) | Blob before (base) |
|---|---|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | edit | +2 −0 | 4 | `75645cfa04605d1c2ac7a9bcebcc7ea5156ad71d` | `cc2fc484d32103c11f14082210b8bfc980ba0726` |
| `src/runtime/canvas/sun-gl.ts` | new | +136 −0 | 142 | `33b69d288d8af359402ebae5eaa3c7eaaa23a729` | new |
| `src/runtime/host/raf-driver.ts` | edit | +83 −6 | 95 | `f9fd1ae756faa5203bde97713c9ee1895d839a88` | `eeeab580d213ec957d2a9623c715360845e928a5` |
| `src/runtime/render/index.ts` | edit | +1 −1 | 4 | `db7f5437a91ce4bbfd5a4ddbb5a22b7fe08c1ec8` | `4e9c23d748b608491dbc562de81ad9060b0f31ed` |
| `src/runtime/render/sun.ts` | edit | +6 −2 | 10 | `1afc4f6932587b1f7a77b6ce07d0dd2cf1126e32` | `e54ef842fd80ee98e5cea82b68adce0b39cab568` |
| `tests/FLOOR` | edit | +1 −1 | 4 | `cdd1bbd776e8d8e26a28f35b4612e5309ebb6ce4` | `cd692fa07fb1d34658cf6e1abe405aae1501b3ab` |
| `tests/runtime/canvas/canvas2d.test.ts` | edit | +1 −1 | 4 | `98318490ae6503705c2eac71f05668891d46b57d` | `9126ba75e4ee8e3940c620574f0c608db76da3ff` |
| `tests/runtime/render/sun-driver.test.ts` | new | +152 −0 | 158 | `ce63bf3787e712bde254a095c689f9c767e8d9d3` | new |
| `tools/play-stage/page.ts` | edit | +3 −3 | 8 | `e59bd44e262bba09ff37ab5bfff8f4a37f483a99` | `1846ee6fd46a93d2c7fa90f72ec7003264219904` |

399 counted lines of 400 (400 is the hard gate; 152 of them the shipped test). Over a cap or the limit, stop and report; don't wrap, split or join lines to fit.

## The diff (make exactly this; the shipped test is in the kit)
```diff
diff --git a/src/runtime/canvas/canvas2d.ts b/src/runtime/canvas/canvas2d.ts
index cc2fc48..75645cf 100644
--- a/src/runtime/canvas/canvas2d.ts
+++ b/src/runtime/canvas/canvas2d.ts
@@ -1,2 +1,4 @@
 import { CHUNK, LOOK, STEPS, isStatic, type Cam, type DrawOp, type Fit, type LightPlan, type Pixels, type RenderScene, type Renderer, type Sheet, type TileLayer } from "../render/index.ts";
+/** F3c-b2 r3: the look's GPU pass is part of this backend (the host imports the backend through this file only, step 29). */
+export { SUN_FS, SUN_GL, SUN_GL_FALLBACK, SUN_STAGES, SUN_VS, sunGl, type Gl, type GlCanvas, type SunGl } from "./sun-gl.ts";
 
diff --git a/src/runtime/canvas/sun-gl.ts b/src/runtime/canvas/sun-gl.ts
new file mode 100644
index 0000000..33b69d2
--- /dev/null
+++ b/src/runtime/canvas/sun-gl.ts
@@ -0,0 +1,136 @@
+import { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH } from "../render/index.ts";
+/** F3c-b2 (EA rulings 10 and 11 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
+ * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. */
+export const SUN_GL = { context: "webgl2", attrs: { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false }, highpBits: 23, capStep: 64, linkWaitFrames: 8 } as const;
+/** Named fallback: no WebGL2, no fragment highp (mediump cannot hold the U4 gate), a failed compile or link, or a lost context draw the frame ungraded, said once, until the context is restored. */
+export const SUN_GL_FALLBACK = "ungraded";
+/** r4 setup (CoS for the CEO, 11 Dec: one-time setup accepted, no frame over the 8 ms backstop): one stage per drawn frame, the plain picture until the last. "wait" holds `linkWaitFrames` frames (or until KHR_parallel_shader_compile says done) so the GPU process finishes the link before it is asked; "warm" is a 1 px draw so a driver that compiles at first draw does it here. */
+export const SUN_STAGES = ["context", "vs", "fs", "link", "wait", "check", "alloc", "warm"] as const;
+const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 } as const, NO_BITS = 0, WARM_PX = 1;
+type Obj = object;
+type GlConst = "TEXTURE_2D" | "TEXTURE0" | "RGBA" | "RGBA8" | "R8" | "RED" | "UNSIGNED_BYTE" | "NEAREST" | "CLAMP_TO_EDGE" | "TEXTURE_MIN_FILTER" | "TEXTURE_MAG_FILTER" | "TEXTURE_WRAP_S" | "TEXTURE_WRAP_T" | "UNPACK_ALIGNMENT" | "UNPACK_COLORSPACE_CONVERSION_WEBGL" | "NONE" | "VERTEX_SHADER" | "FRAGMENT_SHADER" | "LINK_STATUS" | "HIGH_FLOAT" | "TRIANGLES";
+export type Gl = Record<GlConst, number> & {
+  createShader(type: number): Obj | null, shaderSource(s: Obj, src: string): void, compileShader(s: Obj): void, getExtension(name: string): unknown, flush(): void,
+  createProgram(): Obj | null, attachShader(p: Obj, s: Obj): void, linkProgram(p: Obj): void, getProgramParameter(p: Obj, n: number): unknown, useProgram(p: Obj): void,
+  getUniformLocation(p: Obj, name: string): Obj | null, uniform1i(at: Obj | null, v: number): void, uniform2f(at: Obj | null, a: number, b: number): void, getShaderPrecisionFormat(s: number, p: number): { readonly precision: number } | null,
+  createTexture(): Obj | null, bindTexture(t: number, tex: Obj | null): void, activeTexture(unit: number): void, texParameteri(t: number, p: number, v: number): void, pixelStorei(p: number, v: number): void, texStorage2D(t: number, levels: number, fmt: number, w: number, h: number): void,
+  texSubImage2D(...a: readonly (number | Obj)[]): void, viewport(x: number, y: number, w: number, h: number): void, drawArrays(mode: number, first: number, n: number): void, isContextLost(): boolean,
+};
+export type GlCanvas = { width: number; height: number; getContext(id: typeof SUN_GL.context, attrs: typeof SUN_GL.attrs): Gl | null; addEventListener?(type: string, fn: (e?: { preventDefault(): void }) => void): void };
+/** `ready(cw, ch)` runs at most one setup stage (sized for a cw x ch view); `apply`, only in a frame where `ready` said true, grades `art` and draws it 1:1 onto `back` (the graded w x h sits at the GL canvas's bottom-left); `cap` is that canvas's size and how often it was made. */
+export type SunGl = { ready(cw: number, ch: number): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; apply(art: Obj, back: { drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void }, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean): boolean };
+const f = (n: number): string => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 = (a: readonly number[]): string => `vec3(${a.map(f).join(", ")})`, [DA, DB] = SHAFT.dir;
+/** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
+const F64_ZERO_LN = -1075 * Math.LN2;
+export const SUN_VS = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }";
+/** sunTables + sunApply per art px, in the same order of operations: fields rounded to 1/QUANT (glow, vignette, wash to nearest, the shaft field up), Bayer-dithered shafts only where the mask is 0, the sky band, then rint (half to even) and the clamp. */
+export const SUN_FS = `#version 300 es
+precision highp float;
+precision highp int;
+uniform sampler2D art;
+uniform sampler2D top;
+uniform vec2 tile;
+uniform vec2 view;
+uniform int sky;
+out vec4 colour;
+const float Q = ${f(QUANT)};
+const int BAYER[${BAYER_N}] = int[${BAYER_N}](${BAYER.join(", ")});
+float q(float x) { return floor(x * Q + 0.5) / Q; }
+float sq(float d) { return d * d; }
+float rint(float x) { return floor(x + 0.5) - (floor(x + 0.5) - x == 0.5 && mod(floor(x + 0.5), 2.0) != 0.0 ? 1.0 : 0.0); }
+/** One layer of the chain on (m, o): c * g + ink where it applies. */
+vec4 layer(vec4 mo, bool on, float g, vec3 ink) { return on ? vec4(mo.x * g, mo.yzw * g + ink) : mo; }
+void main() {
+  int i = int(gl_FragCoord.x), j = int(view.y) - 1 - int(gl_FragCoord.y);
+  float x = (float(i) + 0.5) / tile.x, y = (float(j) + 0.5) / tile.y, vw = view.x / tile.x, vh = view.y / tile.y, p = ${f(DA)} * x - ${f(DB)} * y, t = ${f(DB)} * x + ${f(DA)} * y;
+  float sun = q(exp(-length(vec2(x, y)) / ${f(GLOW.radius)}));
+  float e = clamp((length(vec2((x - ${f(VIGNETTE.cx)} * vw) / (${f(VIGNETTE.rx)} * vw), (y - ${f(VIGNETTE.cy)} * vh) / (${f(VIGNETTE.ry)} * vh))) - ${f(VIGNETTE.from)}) / (${f(VIGNETTE.to)} - ${f(VIGNETTE.from)}), 0.0, 1.0), vig = q(e * e * (3.0 - 2.0 * e));
+  float wash = q(clamp(${f(WASH.corner)} * exp(-length(vec2(${f(WASH.sx)} * x, ${f(WASH.sy)} * y)) / ${f(WASH.radius)}) + ${f(WASH.band)} * exp(-sq((p - ${f(WASH.bandAt)}) / ${f(WASH.bandWidth)})) * exp(-t / ${f(WASH.fade)}), 0.0, 1.0));
+  float lit = 0.0, ln = ${f(F64_ZERO_LN)};
+  ${SHAFT.bands.map(([c, w, a]) => `lit += ${f(a)} * exp(-sq((p - ${f(c)}) / ${f(w)})); ln = max(ln, ${f(Math.log(a))} - sq((p - ${f(c)}) / ${f(w)}));`).join(" ")}
+  float v = lit * exp(-t / ${f(SHAFT.fade)}), shaft = y < ${f(SHAFT.top)} ? 0.0 : v > 0.0 ? ceil(v * Q) / Q : ln - t / ${f(SHAFT.fade)} > ${f(F64_ZERO_LN)} ? 1.0 / Q : 0.0;
+  int cell = BAYER[(j % 4) * 4 + i % 4];
+  float kv = 1.0 - ${f(VIGNETTE.dim)} * vig, kw = 1.0 + ${f(WASH.gain)} * wash, m = (1.0 + ${f(GLOW.gain)} * sun) * kv * kw, keep = 1.0 - ${f(SKY.alpha)};
+  vec3 o = (${v3(GLOW.ink)} * ${f(GLOW.inkScale)} * sun * kv + ${v3(VIGNETTE.ink)} * vig) * kw + ${v3(WASH.ink)} * wash;
+  vec4 mo = layer(vec4(m, o), float(cell) / ${f(BAYER_N)} < shaft && texelFetch(top, ivec2(i, j), 0).r == 0.0, ${f(SHAFT.gain)}, ${v3(SHAFT.ink)});
+  mo = layer(mo, sky == 1 && float(j) < tile.y && cell < ${BAYER_N} - ${SKY.keep} * int(floor(${f(SKY.steps)} * float(j) / tile.y)), keep, ${v3(SKY.ink)} * ${f(SKY.alpha)});
+  vec3 c = floor(texelFetch(art, ivec2(i, j), 0).rgb * 255.0 + 0.5) * mo.x + mo.yzw;
+  colour = vec4(clamp(vec3(rint(c.r), rint(c.g), rint(c.b)), 0.0, 255.0) / 255.0, 1.0);
+}`;
+/** One GL pass on `canvas`. `warn` hears the first fallback only; `wake` asks for a redraw when a restored context can grade again. */
+export function sunGl(canvas: GlCanvas, warn: (message: string) => void, wake: () => void): SunGl {
+  let gl: Gl | null = null, stage = 0, dead = false, waited = 0, prog: Obj | null = null, said = false;
+  const cap = { w: 0, h: 0, allocs: 0 }, at: Record<"tile" | "view" | "sky", Obj | null> = { tile: null, view: null, sky: null };
+  const fail = (why: string): boolean => ((dead = true), said || warn(`sunny look ${SUN_GL_FALLBACK}: ${why}`), (said = true), false);
+  /** One shader compiled and attached to the program (made with the first). */
+  const attach = (g: Gl, type: number, src: string): boolean => {
+    const s = g.createShader(type);
+    prog ??= g.createProgram();
+    if (s === null || prog === null) return fail("no shader");
+    g.shaderSource(s, src);
+    g.compileShader(s);
+    g.attachShader(prog, s);
+    return true;
+  };
+  /** Grow-only: a view over the capacity remakes the canvas and both textures (unit 0 the art view, unit 1 the mask), rounded up to capStep. */
+  const alloc = (g: Gl, w: number, h: number): void => {
+    if (w <= cap.w && h <= cap.h) return;
+    [cap.w, cap.h] = [Math.max(cap.w, Math.ceil(w / SUN_GL.capStep) * SUN_GL.capStep), Math.max(cap.h, Math.ceil(h / SUN_GL.capStep) * SUN_GL.capStep)];
+    [canvas.width, canvas.height] = [cap.w, cap.h];
+    for (const [unit, fmt] of [g.RGBA8, g.R8].entries()) {
+      g.activeTexture(g.TEXTURE0 + unit);
+      g.bindTexture(g.TEXTURE_2D, g.createTexture());
+      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]] as const) g.texParameteri(g.TEXTURE_2D, k, v);
+      g.texStorage2D(g.TEXTURE_2D, 1, fmt, cap.w, cap.h);
+    }
+    cap.allocs += 1;
+  };
+  const steps: readonly ((g: Gl, cw: number, ch: number) => boolean)[] = [
+    (g) => ((g.getShaderPrecisionFormat(g.FRAGMENT_SHADER, g.HIGH_FLOAT)?.precision ?? NO_BITS) < SUN_GL.highpBits ? fail("no highp float") : (g.getExtension(PARALLEL.ext), true)),
+    (g) => attach(g, g.VERTEX_SHADER, SUN_VS),
+    (g) => attach(g, g.FRAGMENT_SHADER, SUN_FS),
+    (g) => prog !== null && (g.linkProgram(prog), true),
+    (g) => (g.getExtension(PARALLEL.ext) === null ? (waited += 1) >= SUN_GL.linkWaitFrames : prog !== null && g.getProgramParameter(prog, PARALLEL.done) === true),
+    (g) => {
+      if (prog === null || g.getProgramParameter(prog, g.LINK_STATUS) !== true) return fail("shader link");
+      g.useProgram(prog);
+      for (const [unit, name] of ["art", "top"].entries()) g.uniform1i(g.getUniformLocation(prog, name), unit);
+      g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
+      g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
+      for (const name of ["tile", "view", "sky"] as const) at[name] = g.getUniformLocation(prog, name);
+      return true;
+    },
+    (g, cw, ch) => (alloc(g, cw, ch), true),
+    (g) => (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), g.flush(), true),
+  ];
+  canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), fail("context lost")));
+  canvas.addEventListener?.("webglcontextrestored", () => (([gl, stage, dead, waited, prog, cap.w, cap.h] = [null, 0, false, 0, null, 0, 0]), wake()));
+  const ready = (cw: number, ch: number): boolean => {
+    if (dead || gl?.isContextLost() === true) return false;
+    if (stage === steps.length) return true;
+    gl ??= canvas.getContext(SUN_GL.context, SUN_GL.attrs);
+    if (gl === null) return fail("no WebGL2");
+    stage += steps[stage]?.(gl, cw, ch) === true && !dead ? 1 : 0;
+    return false;
+  };
+  return {
+    ready, cap,
+    apply(art, back, top, w, h, tileW, tileH, on) {
+      const g = gl;
+      if (g === null) return false;
+      alloc(g, w, h);
+      g.viewport(0, 0, w, h);
+      g.activeTexture(g.TEXTURE0);
+      g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, g.RGBA, g.UNSIGNED_BYTE, art);
+      g.activeTexture(g.TEXTURE0 + 1);
+      g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, g.RED, g.UNSIGNED_BYTE, top);
+      g.uniform2f(at.tile, tileW, tileH);
+      g.uniform2f(at.view, w, h);
+      g.uniform1i(at.sky, on ? 1 : 0);
+      g.drawArrays(g.TRIANGLES, 0, 3);
+      back.drawImage(canvas, 0, cap.h - h, w, h, 0, 0, w, h);
+      return true;
+    },
+    get wait() { return !dead && stage < steps.length; },
+  };
+}
diff --git a/src/runtime/host/raf-driver.ts b/src/runtime/host/raf-driver.ts
index eeeab58..f9fd1ae 100644
--- a/src/runtime/host/raf-driver.ts
+++ b/src/runtime/host/raf-driver.ts
@@ -1,4 +1,4 @@
 import { type Clock } from "../../core/clock/index.ts";
-import { canvas2d, type Canvas2D, type CanvasLike } from "../canvas/canvas2d.ts";
-import { backingSize, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, type FrameStamp, type LightPlan, type Pixels, type RenderScene } from "../render/index.ts";
+import { canvas2d, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
+import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunTop, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList } from "../render/index.ts";
 
@@ -14,2 +14,4 @@ export type HostEnv = {
   readonly ResizeObserver?: new (cb: (entries: readonly Resized[]) => void) => { observe(target: object, opts?: { box: string }): void; disconnect(): void };
+  /** F3c-b2: hears the look's one fallback notice (no WebGL2, no highp, a failed compile or a lost context); the page passes the console's warn. */
+  readonly warn?: (message: string) => void;
 };
@@ -24,4 +26,16 @@ export type DriverOptions = {
   readonly imagesMax?: number; // a6 (s34): loaded or asked ids kept (default 256); never drops one drawn this frame or named by the scene
+  /** F3c-b: compose at one art px per pixel, apply the sunny look (sun.ts), then scale up (default SUN_DEFAULT). */
+  readonly sun?: boolean;
+  /** F3c-b2 r4: the smallest scale the host's view will use (Test's pinch floor), so the look's GPU buffers are made once, during setup, for the largest art view (default: the current scale; they grow if a view is larger). */
+  readonly sunFloorS?: () => number;
 };
-export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean } };
+export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean }; readonly sun: { passes: number; skips: number; bytes: number; allocs: number } };
+export const SUN_DEFAULT = false;
+/** U3's sky band in Test and export (the U4 gate runs with it off). */
+export const SUN_SKY = true;
+/** UX addendum (2): the band the look never touches (the in-game HUD). */
+export const HUD_BAND = "ui";
+/** The look's bytes (Law 13, reported as sun.bytes): per art px of the view, the art canvas 4 and the mask 1; per px of the GL capacity, the GL canvas 4, the art texture 4 and the mask texture 1. Nothing else is kept. */
+export const VIEW_B = 5, CAP_B = 9;
+const NO_WARN = (): void => undefined, AGAIN = Number.NEGATIVE_INFINITY;
 const LITE = { frames: 60, onMs: 25, offMs: 18, holdMs: 10_000, holdMaxMs: 300_000, gapMs: 1000 } as const;
@@ -41,3 +55,3 @@ export function createDriver(o: DriverOptions): Driver {
   };
-  const backend = canvas2d(o.canvas, {
+  const opts: Canvas2DOptions = {
     images(id) {
@@ -51,3 +65,55 @@ export function createDriver(o: DriverOptions): Driver {
     ...(o.pixels === undefined ? {} : { pixels: o.pixels }),
-  });
+  };
+  const backend = canvas2d(o.canvas, opts), sun = o.sun ?? SUN_DEFAULT, artC = sun ? opts.makeCanvas(1, 1) : null, artG = artC?.getContext("2d") ?? null, lookC = sun ? opts.makeCanvas(1, 1) : null, look = lookC === null ? null : sunGl(lookC as unknown as GlCanvas, o.env.warn ?? NO_WARN, () => (stats.rev += 1)), art = artC === null ? null : canvas2d(artC, opts), main = o.canvas.getContext("2d");
+  const alphas = new Map<string, Pixels>(), sunStats = { passes: 0, skips: 0, bytes: 0, allocs: 0 }, drawn = art ?? backend;
+  /** UX addendum (2): the HUD band is drawn onto the art view after the look, ungraded; this pen draws without clearing the frame. */
+  const hudPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => art?.drawImage(...a), fillRect: (...a) => art?.fillRect(...a) };
+  /** The mask's standing set, reused every frame (cleared and refilled by sunTop; at most one frame's standing cmds). */
+  const standing = new Set<number>();
+  let top = new Uint8Array(0), graded = "", gradedOf: RenderScene | null = null;
+  /** Alpha for the "on top" mask: the host's pixels, else one read of the loaded sheet, kept for at most imagesMax ids. */
+  const alphaOf = (id: string): Pixels | undefined => {
+    const px = o.pixels?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
+    if (px !== undefined || hit !== undefined || img?.width === undefined || img.height === undefined || art === null) return px ?? hit;
+    if (alphas.size >= max) {
+      alphas.clear();
+    }
+    const got = art.frame(id, 0, img.width, img.height);
+    if (got !== undefined) {
+      alphas.set(id, got);
+    }
+    return got;
+  };
+  /** F3c-b: the frame at 1x on the art canvas (one px past each edge for the sub-art-px pan), the look on the GPU (sun-gl.ts) drawn back over it, the HUD ungraded, then one scaled draw. */
+  const drawSun = (scene: RenderScene, fit: Fit, cam: Cam, base: Cam, view: View): number => {
+    const w = fit.artW + 1, h = fit.artH + 1, fit1: Fit = { ...fit, s: 1, devW: w, devH: h, padX: 0, padY: 0 };
+    const cam1: Cam = { ...cam, devX: Math.floor(cam.devX / fit.s), devY: Math.floor(cam.devY / fit.s) }, raw = buildDrawList(scene, fit1, cam1, o.clock.now(), o.clock.stepMs), list = steadyUi(raw, cam1.devX - Math.floor(base.devX / fit.s), cam1.devY - Math.floor(base.devY / fit.s));
+    if (art === null || artC === null || artG === null || main === null || look === null) return list.dueMs;
+    const setting = look.wait, most = setting ? fitView(fit.devW, fit.devH, Math.min(fit.s, o.sunFloorS?.() ?? fit.s), scene.tileW, scene.tileH) : fit, on = setting && (stats.draws === 0 || art.stats.capped) ? false : look.ready(Math.max(w, most.artW + 1), Math.max(h, most.artH + 1));
+    /** QA must-fix 3: a drawn frame whose draw list, view, pan, lights, tile layers, loaded art and look state equal the last graded frame's reuses that image (no upload, no GL pass). */
+    const sig = `${w}x${h}@${scene.tileW}x${scene.tileH}|${on}|${cam1.devX},${cam1.devY}|${images.size}|${JSON.stringify(view.lights ?? null)}|${JSON.stringify(list.cmds)}`;
+    const world: DrawList = { ...list, cmds: list.cmds.filter((cmd) => cmd.band !== HUD_BAND) }, hud: DrawList = { cmds: list.cmds.filter((cmd) => cmd.band === HUD_BAND), dueMs: list.dueMs };
+    const same = sig === graded && scene.ground === gradedOf?.ground && scene.above === gradedOf.above && !art.busy();
+    sunStats.skips += same ? 1 : 0;
+    if (!same) {
+      art.world(scene, stats.rev);
+      const lights = view.lights;
+      present(art, fit1, world, clear, lights === undefined ? undefined : () => art.lights(lights, fit1, cam1));
+      top = top.length === w * h ? top : new Uint8Array(w * h);
+      if (on) {
+        sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing);
+      }
+      const graded1 = on && look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY);
+      sunStats.passes += graded1 ? 1 : 0;
+      [sunStats.bytes, sunStats.allocs] = [w * h * VIEW_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
+      present(hudPen, fit1, hud, clear);
+      graded = on && !graded1 ? "" : sig;
+      gradedOf = scene;
+    }
+    backend.beginFrame(fit, clear);
+    main.drawImage(artC, 0, 0, w, h, fit.padX - (cam.devX - cam1.devX * fit.s), fit.padY - (cam.devY - cam1.devY * fit.s), w * fit.s, h * fit.s);
+    backend.endFrame();
+    /** While setup runs (one stage per frame, never in Test's first frame or a frame that used its whole build budget), draw again next frame, including the frame after the last stage. */
+    return on || !setting ? list.dueMs : AGAIN;
+  };
   const onVis = (): void => {
@@ -83,3 +149,11 @@ export function createDriver(o: DriverOptions): Driver {
     const stamp: FrameStamp = { rev: stats.rev, tMs: o.clock.now(), s: fit.s, devW: fit.devW, devH: fit.devH, camDevX: cam.devX, camDevY: cam.devY };
-    if (!needsDraw(prev, due, stamp) && !(backend.busy() && (!backend.stats.missing || backend.stats.capped))) return;
+    if (!needsDraw(prev, due, stamp) && !(drawn.busy() && (!drawn.stats.missing || drawn.stats.capped))) return;
+    if (art !== null) {
+      prev = stamp;
+      due = drawSun(current, fit, cam, base, view);
+      stats.draws += 1;
+      lastDraw = ts;
+      evict();
+      return;
+    }
     backend.world(current, stats.rev);
@@ -92,2 +166,3 @@ export function createDriver(o: DriverOptions): Driver {
     stats, backend,
+    sun: sunStats,
     start() { if (disposed) return; live = true; if (handle === 0) handle = o.env.requestAnimationFrame(frame); },
@@ -100,2 +175,4 @@ export function createDriver(o: DriverOptions): Driver {
       o.env.document.removeEventListener("visibilitychange", onVis); ro?.disconnect(); backend.dispose(); images.clear(); asked.clear(); recent.clear(); flight.clear();
+      art?.dispose();
+      alphas.clear();
     },
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 4e9c23d..db7f543 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -21,2 +21,2 @@ export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag }
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
-export { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
+export { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
diff --git a/src/runtime/render/sun.ts b/src/runtime/render/sun.ts
index e54ef84..1afc4f6 100644
--- a/src/runtime/render/sun.ts
+++ b/src/runtime/render/sun.ts
@@ -24,2 +24,4 @@ export const rint = (x: number): number => {
 const NONE = 0, SAME = 1;
+/** A list with no standing cmds (`DrawList.stand` is added only when non-empty). */
+const NO_STAND: readonly number[] = [];
 const q = (x: number): number => Math.round(x * QUANT) / QUANT;
@@ -58,3 +60,3 @@ export function sunTables(w: number, h: number, tileW: number, tileH: number, sk
 /** The "on top" mask, from this frame's draw list (UX Q2b): a pixel is 1 where a standing object or unit (`stand`) is the last base draw, 0 under ground and above-unit tiles (trees). Off the map (outside `map`, view px x0, y0, x1, y1) is 1: no shafts on the letterbox. */
-export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number]): void {
+export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number], stand: Set<number> = new Set()): void {
   const [mx0, my0, mx1, my1] = map;
@@ -63,3 +65,5 @@ export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string)
   }
-  const stand = new Set(list.stand);
+  /** QA (F3c-b1 note): the caller passes one Set it reuses every frame (the driver does), refilled here; it never holds more than this list's standing cmds. */
+  stand.clear();
+  for (const at of list.stand ?? NO_STAND) stand.add(at);
   for (let i = list.stand?.[0] ?? list.cmds.length; i < list.cmds.length; i += 1) {
diff --git a/tests/FLOOR b/tests/FLOOR
index cd692fa..cdd1bbd 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1346
+1352
diff --git a/tests/runtime/canvas/canvas2d.test.ts b/tests/runtime/canvas/canvas2d.test.ts
index 9126ba7..9831849 100644
--- a/tests/runtime/canvas/canvas2d.test.ts
+++ b/tests/runtime/canvas/canvas2d.test.ts
@@ -125,3 +125,3 @@ test("the canvas lives only in the backend and the host driver; the backend impo
   const banned = /\b(Date|performance|requestAnimationFrame|setTimeout|setInterval|setImmediate|queueMicrotask|globalThis|window|document|navigator|self|process|eval|Function|Intl|Temporal|global|require)\b|Math\.random|\bimport\s*\(/;
-  for (const file of walk(root)) assert.equal(dom.test(comments(readFileSync(file, "utf8")).replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/g, "")), ["runtime/canvas/canvas2d.ts", "runtime/host/raf-driver.ts"].map((f) => join(root, f)).includes(file), file);
+  for (const file of walk(root)) assert.equal(dom.test(comments(readFileSync(file, "utf8")).replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/g, "")), ["runtime/canvas/canvas2d.ts", "runtime/canvas/sun-gl.ts", "runtime/host/raf-driver.ts"].map((f) => join(root, f)).includes(file), file);
   for (const file of walk(join(root, "runtime/canvas"))) {
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 1846ee6..e59bd44 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -9,3 +9,3 @@ import { boardBox, fit } from "./board.ts";
 import { picturesFor } from "./art.ts";
-import { centreOn, clamp, createCam, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
+import { centreOn, clamp, createCam, floorS, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
 import { createHud, XP_H } from "./hud.ts";
@@ -35,3 +35,3 @@ const band = (): { s: number; padX: number; padY: number; devW: number; devH: nu
 const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
-const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
+const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, warn: (message: string) => console.warn(message), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
 const load = (id: string): Promise<OffscreenCanvas> => {
@@ -52,3 +52,3 @@ const hud = createHud({
 const driver = createDriver({
-  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels,
+  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels, sun: true, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
   view: () => {
```

## Tests (the shipped test, `tests/runtime/render/sun-driver.test.ts`, sha256 `20e05c4df47a6c53e034f6e68a9b300e5128102c846ba405e0d45b3af40c0c07`)
A fake WebGL2 whose one draw runs the JS reference (`sunTables` + `sunApply`) on what the driver uploaded; the real shader is checked against the same reference in Chrome (kit smoke check 5).
1. one GL pass grades the world exactly as the JS reference does, once; the HUD is drawn after it, ungraded (UX addendum 2)
2. without WebGL2, without highp or with a failed link the frame draws ungraded, and the fallback is said once
3. a lost context draws ungraded with no GL call until it is restored; a compile still running draws ungraded too
4. a drawn frame equal to the last graded one reuses its image: no upload, no GL pass (QA must-fix 3)
5. named defaults (Law 12), a highp shader; setup runs one stage per drawn frame, the plain picture until the last; a zoom step reallocates nothing (Law 13)
6. the on-top mask refills one reused Set, never holding more than this list's standing cmds (QA's F3c-b1 note)

## Plants (`plants-f3c-b2.py`, 38; each alone must fail a test)
- D1 the sun default is on
- D2 Test's sky band is off
- D3 the sky switch never reaches the shader
- D4 CAP_B 9 -> 5 (the GL canvas and art texture are not counted)
- D5 capStep 64 -> 32
- D6 linkWaitFrames 8 -> 2
- U1 the HUD is graded (HUD_BAND names no band, so the ui band stays in the world list)
- U2 the HUD is not drawn after the look
- F1 a pass runs while setup is unfinished or the context is lost (no ungraded fallback)
- F2 no WebGL2 is not said
- F3 a lost context is not heard
- F4 a restored context is not heard
- F5 a restored context asks for no redraw
- F6 a failed link is not checked
- F7 a restored context keeps the old setup (no stage re-run on the new context)
- H1 the shader drops to mediump
- H2 the highp check is dropped
- H3 highpBits 23 -> 10
- A1 two GL draws per pass
- A2 two GL passes per graded frame
- A3 setup is never driven to the end (no AGAIN)
- K1 the skip is off (every drawn frame is uploaded and graded)
- K2 the skip ignores a changed draw list
- K3 the skip ignores the look state (an ungraded frame is kept once the pass is ready)
- M1 the mask buffer is made again every frame
- M2 the mask is unbounded (four bytes per art px)
- M3 a new texture every pass
- M4 the reused standing Set is not cleared, so the last frame's marks stay
- R1 the GL buffers follow the view (remade whenever its size differs)
- R2 the pinch floor is ignored (the capacity grows at the first zoom-out)
- R3 the viewport is the whole capacity
- R4 the copy-back reads the canvas top, not the drawn bottom-left
- R5 the shader is told the capacity as the view size
- S1 two setup stages in one frame
- S2 no wait before the link is asked
- S3 no warm-up draw
- S4 setup starts in Test's first frame
- S5 the frame that ends setup is graded too (setup and a pass in one frame)

Anchors (each once in its file):
- `src/runtime/host/raf-driver.ts`: D1 ``export const SUN_DEFAULT = false;`` · D2 ``export const SUN_SKY = true;`` · D4 ``export const VIEW_B = 5, CAP_B = 9;`` · U1 ``export const HUD_BAND = "ui";`` · U2 ``      present(hudPen, fit1, hud, clear);⏎`` · F1 ``: look.ready(Math.max(w, most.artW + 1), Math.max(h, most.artH + 1));`` · A2 ``const graded1 = on && look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY);`` · A3 ``return on || !setting ? list.dueMs : AGAIN;`` · K1 ``const same = sig === graded &&`` · K2 ``|${JSON.stringify(list.cmds)}`;`` · K3 ``|${on}|`` · M1 ``top = top.length === w * h ? top : new Uint8Array(w * h);`` · M2 ``top = top.length === w * h ? top : new Uint8Array(w * h);`` · R2 ``Math.min(fit.s, o.sunFloorS?.() ?? fit.s)`` · S4 ``(stats.draws === 0 || art.stats.capped)``
- `src/runtime/canvas/sun-gl.ts`: D3 ``g.uniform1i(at.sky, on ? 1 : 0);`` · D5 ``capStep: 64,`` · D6 ``linkWaitFrames: 8 }`` · F2 ``    if (gl === null) return fail("no WebGL2");`` · F3 ``  canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), fail("context lost")));⏎`` · F4 ``"webglcontextrestored"`` · F5 ``0, 0]), wake())`` · F6 ``if (prog === null || g.getProgramParameter(prog, g.LINK_STATUS) !== true) return fail`` · F7 ``= [null, 0, false, 0, null, 0, 0]`` · H1 ``precision highp float;`` · H2 ``?? NO_BITS) < SUN_GL.highpBits ?`` · H3 ``highpBits: 23,`` · A1 ``      g.drawArrays(g.TRIANGLES, 0, 3);⏎      back.drawImage(`` · M3 ``      g.activeTexture(g.TEXTURE0);⏎      g.texSubImage2D(`` · R1 ``    if (w <= cap.w && h <= cap.h) return;`` · R3 ``      g.viewport(0, 0, w, h);`` · R4 ``back.drawImage(canvas, 0, cap.h - h, w, h,`` · R5 ``g.uniform2f(at.view, w, h);`` · S1 ``    stage += steps[stage]?.(gl, cw, ch) === true && !dead ? 1 : 0;⏎`` · S2 ``(waited += 1) >= SUN_GL.linkWaitFrames`` · S3 ``(g) => (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), g.flush(), true),`` · S5 ``    return false;⏎  };⏎  return {``
- `src/runtime/render/sun.ts`: M4 ``  stand.clear();⏎``

The shader's own maths runs only in a browser, so it is held by kit smoke check 5 (and the trial's on-device check), not by node plants.

## Phone-run checklist (the CEO's run; CoS records it; **F3c-b2's merge waits on these rows**)
Publishing: CoS builds the r4 trial page (step-f3c-b2t r4: `node tools/f3c-b-trial/build.ts <out>` on that step's builder head) and publishes it at the gh-pages subpath `f3c-b/` **only after the CEO's typed OK**. On each phone open `…/f3c-b/`, `…/f3c-b/?cap=60`, `…/f3c-b/?cell=48` and `…/f3c-b/?look=off`, wait for the table (about 40 s), and send a screenshot.
1. **Rows:** still, pan, zoom and floor, each at least 600 frames, on the Red Magic and the S21. Each row prints frame p50/p95/max, the look's CPU cost split (upload, GL draw, composite), GPU p95 (or n/a), dropped (against the idle panel, and at 60 Hz), hitches, MB and PASS/FAIL; r4 adds per row GPU allocations, frames over 8 ms, the board blit p95, the CPU probe p50 and the 4 ms target met or missed, and on the zoom row the scale-step frames' p95 against the other frames'; the header prints the panel, each GL setup stage with its own ms and the ms of the frame it landed in, the worst setup frame against 8 ms, boot ms and whether a GPU timer exists; the foot prints the GL-vs-reference check on that phone.
2. **Pass:** every row PASS on both phones, plain and capped: frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB, no context loss, ≥ 600 frames, GPU allocs 0; and the header's worst setup frame PASS (≤ 8 ms). Read with the CEO's 4 ms target: each row says met or missed, and the zoom row's scale-step p95 should sit with its other frames. The floor pan is covered by the CEO's "fix later" ruling if it alone fails. `?look=off` is the same-device baseline: the look's own cost is the difference between the two tables.
3. **Check line:** `GL vs the JS reference on this device …: 0 px off by more than 2`. Anything else means this phone's GPU rounds differently: send it to EA before any merge.
4. **Look:** Test opens plain for its first few frames (setup, about 16), then graded (glow top-left, vignette, shafts on grass and trees, none on houses or units, sky band in the top row); the HUD looks exactly as before.
5. **The look-off question (Ruling 17):** on the Red Magic, the plain and `?look=off` tables' blit p95 and cpu probe p50, side by side; send both to EA.
If any row fails (other than the floor pan), F3c-b2 does not merge; EA reads the split and cuts the follow-up.

## Acceptance
- Every counted file's blob equals the Files table; 399 counted lines or fewer; nothing else changed.
- `npm ci && npm run green` exits 0 at 1352 or more, 0 failing; `check:floor`, `check:diff` (findings 0), `check:state` and `check:law` exit 0.
- F3c-b1's gate test still prints `sky band off for gate run` and `U4 gate: 0 px off by more than 2`.
- `tsc -p tools/tsconfig.json`: only tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) TS7053; tools/maker/home.ts(194,266) TS7053; root tsc 0 errors; `eslint --max-warnings 0` clean; Rule 8 scan 0.
- `plants-f3c-b2.py` 38/38; F3c-b1's 35/35 and every earlier set as listed in § EA trial record.
- The 25 smokes and the kit smoke pass at 390 and 360 (kit smoke: GL vs the reference 0 px off by more than 2 at both widths, s 2 and s 1).
- Nothing in `src/core/**` or `src/sim/**`; no game rule; no clock in `src/**`; no `getImageData`, `putImageData`, `readPixels` or `willReadFrequently` in raf-driver.ts or sun-gl.ts; `tools/art-bake/body.ts` blob `4977e22c…`.

## Must NOT
No edits outside the Files list. Nothing in `src/core/**`, `src/sim/**`, `src/project/**`, `src/rules/**`, `tools/maker/**`, `tools/art-bake/**`, `tools/export/**`, `tools/f3c-trial/**`, `tools/f3c-b-trial/**` (step-f3c-b2t), `data/**`, `fixtures/**`, `docs/**`, any kit folder, any existing test or smoke other than the law-test list entry (Ruling 10) and `tests/FLOOR`, the root `package.json` or `package-lock.json`. No game rule. No stored field, setting, switch or slider; no clock, timer or randomness in `src/**`. No WebGL1 fallback path, no mediump path, no second GL pass, no read-back. No dependency, no version bump. No bare literal default. Never publish the trial page (CoS does, after the CEO's typed OK).

## Not in this step (carries)
- **F4b:** placed props skipped by shafts, cast shadows, the per-chunk cast layer (as r2).
- **If a phone fails on the composite or upload:** EA's next cut draws the GL canvas straight to the board and the HUD after it at board scale (a UX ruling), or keeps the art view as a texture between frames.
- **A cold compile over 8 ms** (if the phones show one): see § Open CEO questions.
- **Phone item 3's fix:** cut from the r4 phone row (Ruling 17).
- **WebGL1 or mediump phones:** they get the ungraded look; a mediump variant of the chain would need its own U4 proof.

## Open CEO questions (CoS raises them with the phone rows; the merge waits on his answers)
Decided already (CoS for the CEO, 11 Dec): a one-time GPU setup of up to 8 ms when Test opens is fine and is not spread further; the plain picture is the fallback for phones without the GPU look and for the first frames after opening. One question remains, and **CoS asks it only if a phone's setup line shows a stage over 8 ms**:
1. **A slow single setup step (making the GPU context, or the first-ever shader compile).** r4 spreads the GPU setup over about 16 frames, one small step each, and waits a few frames before asking the phone whether the shader is ready. Chrome keeps compiled shaders in a cache, so only the first open after Chrome is installed or updated compiles from cold. Making the GPU context is one browser call that cannot be split (r3's 9.3 ms at boot on the Red Magic was mostly that and the compile start). Your two phones cannot compile in the background, so that cold compile may still land in one frame and pass 8 ms (r3 measured 34–44 ms), while the plain picture is on screen. **If the phone table shows it, which do you prefer?** (a) Accept it: one short hitch while the picture is still plain, when Test opens (for a slow compile, only the first open after a Chrome install or update; later opens use the cache). (b) Compile in a background worker instead (a bigger change, its own step). (c) A simpler shader that compiles faster (a different look, which needs a new colour proof). EA recommends (a).

## Open points for QA (EA)
None blocking. (1) The law-test list entry (Ruling 10). (2) The GL→art→board order kept over QA's preferred GL→board (Rulings 3 and 16). (3) The constants baked into the shader source rather than passed as uniforms (Ruling 5). (4) `JSON.stringify` in the skip signature, kept from r2. (5) The headless composite rose to about 3 ms (SwiftShader copying a corner of a larger canvas); read the composite column on the phones, where r3's was 0.2–0.6 ms. (6) `sunFloorS` is a host hint read only during setup: check page.ts passes the same floor as touch.ts's pinch.

## EA trial record
EA trialled this guide locally (not on GitHub): trial commit `f6d141bbb205d15ab5d14f85aa19eb42a1c41871`, tree `fd9f7b90e86dc7e5e1a77754a43be3e9a57de6b5` (step-f3c-b2t r4's trial page is stacked on it: `fa5c85fc4c02d6c3e372d125f72abbc818b5d1ef, tree ecb67232bc12aeef676f8537266c1dc061000792`), on main `a31d9402`; the fresh-clone verify applied `f3c-b2-trial.patch` with `git am` on `a31d9402`. 399 counted lines of 400. Green 1352/1352; the gate: `U4 gate: 0 px off by more than 2, worst 2`; plants F3c-b2 38/38 and F3c-b1 35/35, F3c-a 38/38, F3c-T3 21/21, F3c-T2 18/18, F3c-T 18/18, F3b 32/32, G1 38/38, F4a 26/26, ART2b4 30/30 (r1, cited), ART2b3 35/35 (r1, cited), ART2 terrain-look 27/27 (r1, cited), ART1e 40/40 (r1, cited), F3a 24/24, F2b 25/25, ART1d3 32/32 (r1, cited), ART1d2 30/30 (r1, cited), ART1d1 31/31 (r1, cited), ART1c1 34/34 (r1, cited), ART1b2 18/18 (r1, cited), ART1b1 38/38 (r1, cited), F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; stale sets: the same failures on base and trial (`verify-out/stale.txt`); the 25 smokes: 24 of 25 pass in the sequential run; failed: s6c-checkpoint (see the solo rates); s6c-checkpoint's one sequential failure was six 15 s waits at 360 after the first timed out (the maker editor's resize steppers, not Test); EA reran it solo, alternating (its one trial failure, the first run, was the same six waits at 390): trial 7 of 8 pass, base 8 of 8 (`verify-out/s6c-solo.txt`); the base: 24 of 25 give the same counts; s6c-checkpoint: trial ok=12 fail=6, base ok=18 fail=0.
s8c-baseline-walk (v2) solo, alternating base and trial: s8c trial: 10 of 10 solo runs pass; s8c base: 10 of 10 solo runs pass.
The kit smoke on the trial:
```text
ok   1 look on the GPU, held frames reuse it @390: GL passes 22 in 38 drawn frames (8 before a 1 s hold), held frames reusing the graded image 8 -> 8 over the hold, then 12 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 390x664 s 2, look memory 1.15 MiB (VIEW_B 14 B per art px)
ok   2 F3c-a shadows still draw @390: 162 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
ok   5 GL equals the JS reference @390 s 2: 196x333 art px, mask ones 51545: 0 px off by more than 2, worst 0
ok   5 GL equals the JS reference @390 s 1: 391x665 art px, mask ones 243688: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 5.10 ms, look CPU side p95: upload 0.30, GL draw 0.10, composite 3.70 ms over 240 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 3.02 MiB (the driver's count)
ok   10 setup one stage per frame @390: context f2, vs f3, fs f4, link f5, check f14, alloc f15, warm f16, graded f17
ok   11 a zoom walk reallocates nothing @390: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, look memory 3.02 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 5.00 ms, max 5.00 ms over 38 frames
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 15 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   9 lost context: ungraded, said once, graded again once restored @390: passes 9 -> 9 while lost (a pan was drawn), 27 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 23 in 39 drawn frames (9 before a 1 s hold), held frames reusing the graded image 8 -> 8 over the hold, then 12 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 360x620 s 2, look memory 0.80 MiB (VIEW_B 14 B per art px)
ok   2 F3c-a shadows still draw @360: 168 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
ok   5 GL equals the JS reference @360 s 2: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 361x621 art px, mask ones 207854: 0 px off by more than 2, worst 0
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 4.70 ms, look CPU side p95: upload 0.30, GL draw 0.00, composite 3.50 ms over 240 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 2.38 MiB (the driver's count)
ok   10 setup one stage per frame @360: context f2, vs f3, fs f4, link f5, check f14, alloc f15, warm f16, graded f17
ok   11 a zoom walk reallocates nothing @360: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 384x640 unchanged, look memory 2.38 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 4.60 ms, max 4.90 ms over 38 frames
ok   7 quiet, no fallback said @360: ok
SMOKE PASS
exit 0
```
The r4 trial page (step-f3c-b2t r4), headless desktop Chrome with SwiftShader GL (**proxy only**: a desktop CPU doing the GPU's work; it shows the page works and the gates read, not phone speed):
```text
PROXY ONLY: headless desktop Chrome, SwiftShader GL (software GPU), not a phone. Rows from the EA fresh-clone run of the F3c-b2t r4 trial page; the phone row decides.

=== plain at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 7.1 in a 10.4 ms frame, vs 0.0 in a 1.5 ms frame, fs 0.0 in a 1.2 ms frame, link 0.1 in a 0.8 ms frame, check 5.8 in a 6.7 ms frame, alloc 0.0 in a 2.9 ms frame, warm 0.2 in a 1.6 ms frame; worst setup frame 10.4 ms FAIL; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 3.0 p95 4.1 max 13.5 | look p95 3.2 (upload 0.5, draw 0.0, composite 2.7; 410 graded, 191 reused) | GPU p95 n/a | over 8 ms 9 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.0 p95 3.7 max 7.9 | look p95 2.9 (upload 0.4, draw 0.1, composite 2.6; 422 graded, 178 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
zoom 600 | frame p50 2.1 p95 3.3 max 8.3 | look p95 2.6 (upload 0.3, draw 0.0, composite 2.4; 320 graded, 280 reused) | GPU p95 n/a | over 8 ms 1 | scale steps p95 3.5 over 33, other frames p95 3.3 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
floor 600 | frame p50 2.5 p95 3.3 max 5.9 | look p95 2.5 (upload 0.4, draw 0.0, composite 2.3; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.0 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
=== ?cap=60 at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 4.4 in a 6.7 ms frame, vs 0.1 in a 1.1 ms frame, fs 0.0 in a 1.2 ms frame, link 0.1 in a 0.7 ms frame, check 5.2 in a 6.1 ms frame, alloc 0.0 in a 3.4 ms frame, warm 0.1 in a 1.1 ms frame; worst setup frame 6.7 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 3.0 p95 4.2 max 14.2 | look p95 3.4 (upload 0.5, draw 0.1, composite 2.9; 410 graded, 191 reused) | GPU p95 n/a | over 8 ms 7 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target missed | PASS
pan 600 | frame p50 2.9 p95 4.0 max 7.4 | look p95 3.1 (upload 0.5, draw 0.0, composite 2.6; 413 graded, 187 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
zoom 601 | frame p50 1.8 p95 3.0 max 4.4 | look p95 2.4 (upload 0.3, draw 0.1, composite 2.1; 322 graded, 279 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.3 over 33, other frames p95 2.9 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
floor 600 | frame p50 2.3 p95 3.1 max 4.4 | look p95 2.3 (upload 0.4, draw 0.0, composite 2.0; 420 graded, 180 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.0 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
=== ?cell=48 at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 5.5 in a 8.2 ms frame, vs 0.0 in a 0.9 ms frame, fs 0.0 in a 0.8 ms frame, link 0.0 in a 0.8 ms frame, check 3.8 in a 4.7 ms frame, alloc 0.0 in a 2.5 ms frame, warm 0.1 in a 0.8 ms frame; worst setup frame 8.2 ms FAIL; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 1; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 4.3 p95 5.6 max 14.4 | look p95 4.8 (upload 0.5, draw 0.1, composite 4.4; 410 graded, 191 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.0 MB | 4 ms target missed | PASS
pan 600 | frame p50 4.4 p95 6.1 max 30.6 | look p95 5.0 (upload 0.4, draw 0.0, composite 4.6; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 7 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.0 MB | 4 ms target missed | PASS
zoom 600 | frame p50 3.1 p95 7.2 max 14.6 | look p95 7.1 (upload 1.1, draw 0.0, composite 6.1; 315 graded, 285 reused) | GPU p95 n/a | over 8 ms 20 | scale steps p95 11.6 over 33, other frames p95 7.1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.9 MB | 4 ms target missed | PASS
floor 600 | frame p50 7.3 p95 10.4 max 14.6 | look p95 9.5 (upload 1.5, draw 0.1, composite 8.1; 420 graded, 180 reused) | GPU p95 n/a | over 8 ms 200 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.9 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
=== ?look=off at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): none seen; worst setup frame 0.0 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.6 p95 0.9 max 1.2 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 191 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
pan 600 | frame p50 0.6 p95 0.8 max 1.1 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 182 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.5 p95 0.8 max 1.0 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 283 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 1.0 over 33, other frames p95 0.8 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
floor 600 | frame p50 0.6 p95 0.8 max 4.0 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 183 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.1 MB | 4 ms target met | PASS
GL vs the JS reference: n/a (look off)
context lost: no
errors: 0 
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 r4 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 4.0 in a 5.4 ms frame, vs 0.0 in a 1.2 ms frame, fs 0.0 in a 1.0 ms frame, link 0.0 in a 1.1 ms frame, check 3.8 in a 4.6 ms frame, alloc 0.0 in a 4.0 ms frame, warm 0.0 in a 0.9 ms frame; worst setup frame 5.4 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 3.8 p95 5.1 max 10.5 | look p95 4.4 (upload 0.4, draw 0.0, composite 4.1; 410 graded, 191 reused) | GPU p95 n/a | over 8 ms 3 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 2.9 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.9 p95 5.1 max 11.6 | look p95 4.4 (upload 0.3, draw 0.0, composite 4.2; 428 graded, 172 reused) | GPU p95 n/a | over 8 ms 2 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 2.9 MB | 4 ms target missed | PASS
zoom 600 | frame p50 3.3 p95 5.7 max 13.5 | look p95 5.2 (upload 0.5, draw 0.0, composite 4.7; 313 graded, 287 reused) | GPU p95 n/a | over 8 ms 6 | scale steps p95 7.9 over 33, other frames p95 5.5 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.9 MB | 4 ms target missed | PASS
floor 600 | frame p50 7.2 p95 9.1 max 10.4 | look p95 7.8 (upload 1.3, draw 0.1, composite 6.6; 428 graded, 172 reused) | GPU p95 n/a | over 8 ms 152 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.9 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
context lost: no
errors: 0 
=== plain at 360x800 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 360x620 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 4.1 in a 6.2 ms frame, vs 0.0 in a 1.0 ms frame, fs 0.0 in a 0.7 ms frame, link 0.1 in a 0.8 ms frame, check 4.5 in a 5.4 ms frame, alloc 0.0 in a 2.2 ms frame, warm 0.1 in a 0.8 ms frame; worst setup frame 6.2 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 2.7 p95 3.4 max 5.3 | look p95 2.5 (upload 0.4, draw 0.0, composite 2.2; 410 graded, 191 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 2.6 p95 3.2 max 5.3 | look p95 2.4 (upload 0.3, draw 0.1, composite 2.2; 416 graded, 184 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 1.5 p95 2.4 max 3.2 | look p95 2.0 (upload 0.3, draw 0.1, composite 1.8; 320 graded, 281 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.1 over 33, other frames p95 2.4 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 1.9 p95 2.6 max 5.5 | look p95 2.0 (upload 0.3, draw 0.1, composite 1.8; 417 graded, 183 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.6 MB | 4 ms target met | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
```

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` lines and the exit codes of typecheck, lint, deps, check:floor, check:diff, check:state and check:law, plus the message of every failing test if any), Gate (the two U4 lines), Plants (each set's count line), Smoke (the 25 smokes with their ok counts, any solo reruns with both rates, the kit smoke's lines including both GL checks per width and PROXY), Shots (the kit smoke's shots and crops, including the HUD on/off pair), tsc (the error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12: every default you kept, including the ones copied from this guide), Helpers & self-review.
**CEO rule (typed OK, 4 Dec):** save only the test summary plus any failure messages; never commit a test-output log.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-b2/` name no box, temp or absolute local path. Gate: `python3 handoff/steps/tests/step-f3c-b2/handback-paths.py handback/step-f3c-b2` prints `handback paths: 0 hits`.
