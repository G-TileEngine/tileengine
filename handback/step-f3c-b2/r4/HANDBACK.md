# Hand-back step-f3c-b2 r4

Step file: docs/maker/steps/step-f3c-b2.md r4
Base commit: ff68774e93faa3849956855f29758c49ff680d3f
Code head: 1efcbc1bcd595b257337088d13476f5871e38642
Code tree: ae8c11efda59f30e2d345e5f2580b085fe7c950b
Branch: step/step-f3c-b2-r4-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

This hand-back is the commit after the code head. The code head is the parent.

## Changed files
M	src/runtime/canvas/canvas2d.ts
A	src/runtime/canvas/sun-gl.ts
M	src/runtime/host/raf-driver.ts
M	src/runtime/render/index.ts
M	src/runtime/render/sun.ts
M	tests/FLOOR
M	tests/runtime/canvas/canvas2d.test.ts
A	tests/runtime/render/sun-driver.test.ts
M	tools/play-stage/page.ts

## Green
Code head 1efcbc1bcd595b257337088d13476f5871e38642, tree ae8c11efda59f30e2d345e5f2580b085fe7c950b.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1352
ℹ suites 0
ℹ pass 1352
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 185 modules, 521 dependencies cruised)
check:floor: exit 0 (pass 1352, floor 1352)
check:diff: exit 0 (findings: 0, base ff68774e)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2
The sky line is printed twice in that run, once on each side of the U4 line.

## Plants
Each set left the tree clean. No set was left dirty.
plants-f3c-b2.py: 38/38 caught
plants-f3c-b1.py: 35/35 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught
plants-f3b.py: 32/32 caught
plants-g1.py: 38/38 caught
plants-f4a.py: 26/26 caught
plants-art2b4-walks.py: 30/30 (r1, cited)
plants-art2b3.py: 35/35 (r1, cited)
plants-art2-terrain-look.py: 27/27 (r1, cited)
plants-art1e.py: 40/40 (r1, cited)
plants-f3a.py: 24/24 caught
plants-f2b.py: 25/25 caught
plants-art1d3.py: 32/32 (r1, cited)
plants-art1d2.py: 30/30 (r1, cited)
plants-art1d1.py: 31/31 (r1, cited)
plants-art1c1.py: 34/34 (r1, cited)
plants-art1b2.py: 18/18 (r1, cited)
plants-art1b1.py: 38/38 (r1, cited)
plants-f2a2b.py: 27/27 caught
plants-f2a2a.py: 16/16 caught
plants-f2a1.py: 12/12 caught
plants-f0c.py: 13/13 caught
The unlisted stale sets in the trial record were not re-run. They are not gates.

## Smoke
Each of the 25 smokes ran solo, at 390 and 360. All passed on the first run. No solo rerun. The known base flakes (s8c shop hero, s6b-levels timeouts, s6c-checkpoint waits) did not fire. ok counts are @390 then @360.
s0-play-input: 7, 7
s3-test: 9, 9
s4a-stage-paint: 8, 8
s4b-stage-place: 8, 8
s4c-stages-maps: 9, 9
s5a-units: 8, 8
s5b-abilities: 8, 8
s5c-add-ability: 8, 8
s6a-win-rules: 9, 9
s6b-levels: 8, 8
s6c-checkpoint: 9, 9
s6d-baseline: 7, 7
s7-stage-links: 10, 10
s8-autosave-links: 8, 8
s8c-baseline-walk: 4, 4
s9-art-backgrounds: 6, 6
s9b-art-upload: 7, 7
s9c-link-markers: 3, 3
s10b-effect-data: 4, 4
s10c-effect-editor: 4, 4
s10d-builtin-effects: 4, 4
s11a-export-mvp: 3, 3
s11a2-ready-sheet: 3, 3
s11b-debug-apk: 3, 3
s11c1-budgets: 3, 3

Kit smoke (exit 0, SMOKE PASS). The proxy lines were taken while the plant sets were still running, so the frame p95 is higher than the trial record. Proxy only, not a gate. GL checks are 0 px off by more than 2 at both widths, at s 2 and at s 1.
ok   1 look on the GPU, held frames reuse it @390: GL passes 22 in 38 drawn frames (8 before a 1 s hold), held frames reusing the graded image 9 -> 9 over the hold, then 12 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 390x664 s 2, look memory 1.15 MiB (VIEW_B 14 B per art px)
ok   2 F3c-a shadows still draw @390: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
ok   5 GL equals the JS reference @390 s 2: 196x333 art px, mask ones 51545: 0 px off by more than 2, worst 0
ok   5 GL equals the JS reference @390 s 1: 391x665 art px, mask ones 243688: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 9.20 ms, look CPU side p95: upload 0.50, GL draw 0.10, composite 7.70 ms over 239 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 3.02 MiB (the driver's count)
ok   10 setup one stage per frame @390: context f2, vs f3, fs f4, link f5, check f14, alloc f15, warm f16, graded f17
ok   11 a zoom walk reallocates nothing @390: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, look memory 3.02 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 9.00 ms, max 9.20 ms over 38 frames
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 15 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   9 lost context: ungraded, said once, graded again once restored @390: passes 8 -> 8 while lost (a pan was drawn), 25 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 22 in 38 drawn frames (8 before a 1 s hold), held frames reusing the graded image 8 -> 8 over the hold, then 13 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 360x620 s 2, look memory 0.80 MiB (VIEW_B 14 B per art px)
ok   2 F3c-a shadows still draw @360: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 32 drawn frames with 14 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
ok   5 GL equals the JS reference @360 s 2: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 361x621 art px, mask ones 207854: 0 px off by more than 2, worst 0
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 10.00 ms, look CPU side p95: upload 0.70, GL draw 0.00, composite 8.70 ms over 238 graded frames, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 2.38 MiB (the driver's count)
ok   10 setup one stage per frame @360: context f2, vs f3, fs f4, link f5, check f14, alloc f15, warm f16, graded f17
ok   11 a zoom walk reallocates nothing @360: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 384x640 unchanged, look memory 2.38 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 7.10 ms, max 8.20 ms over 38 frames
ok   7 quiet, no fallback said @360: ok
SMOKE PASS
exit 0

## Shots
Kit smoke shots, under handback/step-f3c-b2/r4/shots. HUD on/off pair at both widths.
390-test.png
390-sky-glow-crop-4x.png
390-vignette-corner-crop-4x.png
390-walk-crop-4x.png
390-test-look-on.png
390-test-look-off.png
360-test.png
360-sky-glow-crop-4x.png
360-vignette-corner-crop-4x.png
360-walk-crop-4x.png
360-test-look-on.png
360-test-look-off.png
By eye, at 390: the look-on shot has the warm glow at the top left, the sky band in the top row, shafts on grass and trees, and none of that on the house; the look-off shot is the plain picture and the HUD buttons match the look-on shot. The sky-glow crop shows that glow and the shafts. The vignette crop is the dark corner. The walk crop is a unit in the first shaft band.

## tsc
tsc -p tools/tsconfig.json, the three known errors only:
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
Root tsc (npm run typecheck): exit 0, none.

## Rule 8 scan
rule-8 findings: 0
exit 0
Range: ff68774e..code head. A manual read of the new lines found no second statement, no chained header, and no one-line braced body the scanner would miss. GLSL inside the shader string is text, not TypeScript.

## Size
Counted lines 399 of 400 (385 insertions, 14 deletions). Each file is under its cap.

| File | + | - | counted | cap |
|---|---:|---:|---:|---:|
| src/runtime/canvas/canvas2d.ts | 2 | 0 | 2 | 4 |
| src/runtime/canvas/sun-gl.ts | 136 | 0 | 136 | 142 |
| src/runtime/host/raf-driver.ts | 83 | 6 | 89 | 95 |
| src/runtime/render/index.ts | 1 | 1 | 2 | 4 |
| src/runtime/render/sun.ts | 6 | 2 | 8 | 10 |
| tests/FLOOR | 1 | 1 | 2 | 4 |
| tests/runtime/canvas/canvas2d.test.ts | 1 | 1 | 2 | 4 |
| tests/runtime/render/sun-driver.test.ts | 152 | 0 | 152 | 158 |
| tools/play-stage/page.ts | 3 | 3 | 6 | 8 |

## Blobs
Each counted file matches the guide's Files table. tools/art-bake/body.ts is unchanged.

| File | blob |
|---|---|
| src/runtime/canvas/canvas2d.ts | 75645cfa04605d1c2ac7a9bcebcc7ea5156ad71d |
| src/runtime/canvas/sun-gl.ts | 33b69d288d8af359402ebae5eaa3c7eaaa23a729 |
| src/runtime/host/raf-driver.ts | f9fd1ae756faa5203bde97713c9ee1895d839a88 |
| src/runtime/render/index.ts | db7f5437a91ce4bbfd5a4ddbb5a22b7fe08c1ec8 |
| src/runtime/render/sun.ts | 1afc4f6932587b1f7a77b6ce07d0dd2cf1126e32 |
| tests/FLOOR | cdd1bbd776e8d8e26a28f35b4612e5309ebb6ce4 |
| tests/runtime/canvas/canvas2d.test.ts | 98318490ae6503705c2eac71f05668891d46b57d |
| tests/runtime/render/sun-driver.test.ts | ce63bf3787e712bde254a095c689f9c767e8d9d3 |
| tools/play-stage/page.ts | e59bd44e262bba09ff37ab5bfff8f4a37f483a99 |
| tools/art-bake/body.ts | 4977e22cad7ab3a146442c6eca93aadbef3cdef6 |

Shipped test sha256 20e05c4df47a6c53e034f6e68a9b300e5128102c846ba405e0d45b3af40c0c07, same bytes as the kit. tests/FLOOR is 1352 (base 1346 plus 6).

## Decisions
Law 12. Every default kept, including the ones copied from the guide. No bare literal on the right of ?? in src or tools. The shipped test's numeric ?? are the kit's, not a choice, and check:diff does not scan tests.

- SUN_DEFAULT false, src/runtime/host/raf-driver.ts:33. Used at :67 as o.sun ?? SUN_DEFAULT. Callers other than Test stay off.
- SUN_SKY true, raf-driver.ts:35. Passed to look.apply at :106. The U4 gate still runs with the sky off.
- HUD_BAND "ui", raf-driver.ts:37. The world list and the HUD list are split on it at :95. The HUD is drawn after the look, ungraded, at :109.
- VIEW_B 5 and CAP_B 9, raf-driver.ts:39. sun.bytes at :108 is w*h*VIEW_B plus cap.w*cap.h*CAP_B.
- NO_WARN, the empty function, raf-driver.ts:40. Used at :67 as o.env.warn ?? NO_WARN.
- AGAIN = Number.NEGATIVE_INFINITY, raf-driver.ts:40. Returned at :117 when the look is still setting up, so the next frame is asked for. A ready frame returns list.dueMs.
- sunFloorS absent means the current scale: raf-driver.ts:92, o.sunFloorS?.() ?? fit.s, then Math.min with fit.s. Read only while setup runs (look.wait). page.ts:53 passes floorS of canvas.width divided by (the CSS width || canvas.width), and match.cell. The || is the zero-CSS-width case, not a ??.
- SUN_GL, src/runtime/canvas/sun-gl.ts:4. context "webgl2". attrs alpha, antialias, depth, stencil, premultipliedAlpha and preserveDrawingBuffer all false. highpBits 23. capStep 64. linkWaitFrames 8.
- SUN_GL_FALLBACK "ungraded", sun-gl.ts:6. Said once, inside fail at :64.
- SUN_STAGES, sun-gl.ts:8, in order: context, vs, fs, link, wait, check, alloc, warm.
- PARALLEL, sun-gl.ts:9. ext "KHR_parallel_shader_compile", done 0x91b1. The wait stage at :94 uses the extension when it is present, otherwise (waited += 1) >= SUN_GL.linkWaitFrames.
- NO_BITS 0, sun-gl.ts:9. The highp check at :89 is precision ?? NO_BITS, then compared with SUN_GL.highpBits.
- WARM_PX 1, sun-gl.ts:9. The warm stage at :104 is viewport 0,0,WARM_PX,WARM_PX, one triangle, then flush.
- F64_ZERO_LN = -1075 * Math.LN2, sun-gl.ts:24. Baked into the shader at :49 and :51 so the far tail still lights Bayer cell 0. The -1075 is the body of that name.
- NO_STAND, the empty list, src/runtime/render/sun.ts:26. sunTop at :68 iterates list.stand ?? NO_STAND.
- sunTop's stand parameter defaults to a fresh Set, sun.ts:61. The driver does not use that default: it passes the one Set it keeps, raf-driver.ts:72 and :104. The function clears it at sun.ts:67 before refilling.
- NONE 0 and SAME 1, sun.ts:24. Typed-array reads (?? NONE, ?? SAME) stay as in F3c-b1. No value adds nothing; no scale keeps the pixel.
- Placeholder canvases are 1 by 1, raf-driver.ts:67 (makeCanvas(1, 1) twice). Not WARM_PX. Sheet alpha reads frame 0 at :81.
- The art view is one px past each edge: raf-driver.ts:89, artW + 1 and artH + 1, fit s 1, padX 0, padY 0.
- Setup does not run on Test's first drawn frame or a frame that used its build budget: raf-driver.ts:92, stats.draws === 0 or art.stats.capped forces on false. ready is sized to the larger of this frame and the pinch-floor view, Math.max(w, most.artW + 1) and the same for h.
- Capacity is grow-only and rounded up to capStep: sun-gl.ts:78, Math.max of the old cap and Math.ceil(n / SUN_GL.capStep) * SUN_GL.capStep, both axes. texStorage2D uses one mip level, sun-gl.ts:84. UNPACK_ALIGNMENT is 1, :98. Each graded pass draws one triangle, drawArrays from 0 count 3, and the sky uniform is 1 or 0. ready advances at most one stage, :113 (1 or 0).
- The mask buffer is reused when w*h holds, raf-driver.ts:102. Lights in the skip signature use view.lights ?? null, :94.
- Test turns the look on: page.ts:53 sun: true. The warn hook is console.warn, page.ts:36.
- Re-export only: canvas2d.ts re-exports the GL names. render/index.ts adds BAYER_N to the sun.ts export. No new default there.
- The shader bakes the sun.ts constants (Ruling 5) rather than taking them as uniforms. Half-to-even, the 1/QUANT round, and the Bayer index are that chain. Not a second choice.

Nothing else was chosen. No WebGL1 path, no mediump path, no read-back, no clock added in src, no stored field, no setting.

## Helpers & self-review
- A read-only review of the code head against the Files table: nine blobs match, body.ts is 4977e22c and not in the diff, nothing under src/core or src/sim, counted lines 399, each file under its cap, no getImageData, putImageData, readPixels or willReadFrequently in raf-driver.ts or sun-gl.ts. It listed every new ?? . The src and tools ones are names, calls or null. The bare numeric ?? are only in the shipped test, which is the kit verbatim.
- A read-only Rule 8 review: the scanner on ff68774e..code head printed rule-8 findings: 0 and exited 0. A manual read of the new lines found no miss. No new performance.now, Date.now, requestAnimationFrame or setTimeout in the added src lines. The shipped test matches the kit byte for byte (sha256 above).
- The plant runner, not committed: the 25 sets above, one after another, and a clean-tree check after each. All caught, none left dirty.
- The 25 smokes, one script at a time, on a second checkout of the code head so a plant edit could not land in a smoke build. Each restored that checkout afterwards. Counts above. No failure, so no base rerun.
- A one-off WebGL probe with the kit smoke's own launch arguments (no extra flags): WebGL2 present, fragment highp 23, no parallel-compile extension. The kit smoke then passed its GL checks on that same launch. The kit file was not edited.
- A read-only review of this hand-back before the commit: path gate printed handback paths: 0 hits; the quoted code head and tree match HEAD; Decisions names every Ruling 12 default in the r4 diff; changed-files.txt is the nine Files-list paths; no absolute path and no token in the three text files.
- I read the 390 look-on and look-off shots, the sky-glow crop, the vignette crop and the walk crop. They match the Shots note.

Self-review against Acceptance and the QA checklist:
- G1. Shipped test is the kit bytes. Plants 38/38 and every earlier set in the trial record's list caught, and each left the tree as it was.
- G2. Root typecheck exit 0. Tools tsc is only the three lines above.
- G3. No src/state edit, no new phase write. Nothing in src/core or src/sim.
- G4. The new types and the sunFloorS option are the guide's diff. No extra interface.
- G5. Do-not-touch paths are absent from the code diff: no src/core, src/sim, src/project, src/rules, tools/maker, tools/art-bake, tools/export, tools/f3c-trial, tools/f3c-b-trial, data, fixtures, docs, kit folders, package.json or package-lock.json. body.ts blob unchanged.
- G6. The code head names only the nine Files-list paths. This commit adds handback/step-f3c-b2/r4 only.
- G7. 399 counted lines, under 400. Each file under its cap. Lines were not wrapped, split or joined.
- G8. check:state and check:law exit 0. No new clock in src. No read-back in raf-driver.ts or sun-gl.ts.
- G9. Decisions names every kept default, including the guide's constants and the call-site literals a reviewer would flag.
- G10. Green 1352/0. Floor 1352. check:diff findings 0. Gate lines as above. 25 smokes and the kit smoke passed at 390 and 360, GL checks 0 px off by more than 2 at both widths at s 2 and s 1, zoom walk texStorage2D 0, setup one stage per frame. Rule 8 findings 0. No test-output log is committed. The trial page was not published.

No value was chosen beyond the guide.
