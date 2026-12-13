# Hand-back step-f3c-b2s r7

Step file: docs/maker/steps/step-f3c-b2s.md
Base commit: 9d88aa4e11a0e178681bcbb273e83e712fbddcd7
Head commit: 5c8e4d1f3cb0a16232aaa71e68ab0054184e6aa8
Tree: 3c5a934143b60ef86462ce3eabdb7daa9c6105aa
Branch: step/step-f3c-b2s-r7-chatA
PR: opened by Chief of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
M	src/runtime/canvas/canvas2d.ts
M	src/runtime/canvas/sun-gl.ts
M	src/runtime/host/raf-driver.ts
M	src/runtime/render/sun.ts
M	tests/FLOOR
M	tests/runtime/render/sun-driver.test.ts
M	tests/tools/stage-links.test.ts
M	tools/play-stage/index.html
M	tools/play-stage/page.ts

## Green
Code head 5c8e4d1f3cb0a16232aaa71e68ab0054184e6aa8, tree 3c5a934143b60ef86462ce3eabdb7daa9c6105aa.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1358
ℹ suites 0
ℹ pass 1358
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 185 modules, 521 dependencies cruised)
check:floor: exit 0 (pass 1358, floor 1358)
check:diff: exit 0 (findings: 0, base 1cdc3226)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2
sky band off for gate run

## Plants
Each set restored the source. The nine counted blobs matched the Files table again after the last set.
plants-f3c-b2s.py: 46/46 caught
plants-f3c-b2.py on the base: 43/43 caught
plants-f3c-b1.py on the base: 35/35 caught
F3c-b1 without M5 on this tree: 34/34 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught

## Smoke
Each of the 25 smokes ran at 390 and 360. ok counts are @390 then @360. All 25 passed on the first run, the same counts as the base. The checkpoint smoke rewrites the shared checkpoint fixture; that fixture was restored before the next smoke, so the three that read it (s6d, s8c, s9c) were not run against a missing setup. No solo rerun.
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

Kit smoke, exit 0, 37 ok, SMOKE PASS. One earlier process was stopped at the host memory limit during check 5 at 390, after the s 7 line and before the s 1 line: Playwright was wrapping every sample of the full frame in its own object. The passing run below is the kit smoke unchanged, with a host hook that turns a long array of byte values into a typed array before that crossing. The kit file was not edited. Check 5 is still the smoke's own compare.
ok   1 look on the GPU, held frames reuse it @390: GL passes 26 in 37 drawn frames (12 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 1170x1992 s 7, look memory 1.53 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @390: 129 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 38 drawn frames with 13 GL passes, through the first shaft band (crop taken after the walk)
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @390: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 256 -> 1216, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 36761: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2317476: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 3.70 ms, look CPU side p95: upload 2.70, GL draw 0.00, present (the board's 2D work) 0.00 ms over 142 drawn frames, GL to 2D copies 0, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 168x285, look memory 33.25 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @390: context f18 5.3 ms, vs f20 0.5 ms, fs f22 0.4 ms, link f24 0.6 ms, wait f26 0.5 ms, check f34 2.0 ms, art f38 0.5 ms, mask f40 0.4 ms, upload f42 1.1 ms, warm f46 3.3 ms, show f52 0.5 ms, graded f56 3.1 ms; drawn setup frames f2, f4, f6, f8, f10, f12, f14, f28, f32, f44, f50
PROXY @390 setup (proxy only, frame ms per stage): context 5.3, vs 0.5, fs 0.4, link 0.6, wait 0.5, check 2.0, art 0.5, mask 0.4, upload 1.1, warm 3.3, show 0.5; first graded frame 3.1 ms (upload 1.1, GL draw 0.0, present 0.0); worst non-context 3.3 ms
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 3.50 ms, max 3.90 ms over 110 frames
ok   12 Test open 2: setup 0, every drawn frame graded @390: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 18 frames: 18 GL passes + 0 reused
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 16 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @390: s 18 down to 5 and back (27 steps, 33 drawn frames): 2D canvas resizes 0
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2328300 px differ, shot 1170x2532
ok   9 lost context: the board whole and plain, said once, graded again once restored @390: passes 12 -> 12 while lost (a pan was drawn), board alpha 255, pane hidden; 30 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 25 in 35 drawn frames (12 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 1080x1860 s 6, look memory 1.31 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @360: 192 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 36 drawn frames with 13 GL passes, through the first shaft band (crop taken after the walk)
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @360: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 256 -> 1088, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1995414: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 3.80 ms, look CPU side p95: upload 2.40, GL draw 0.00, present (the board's 2D work) 0.00 ms over 238 drawn frames, GL to 2D copies 0, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 27.89 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @360: context f7 5.8 ms, vs f19 0.7 ms, fs f21 0.4 ms, link f23 0.5 ms, wait f25 0.5 ms, check f29 0.9 ms, art f35 0.5 ms, mask f39 0.8 ms, upload f41 1.5 ms, warm f43 3.3 ms, show f49 0.6 ms, graded f53 2.7 ms; drawn setup frames f3, f5, f9, f11, f13, f15, f17, f31, f37, f47
PROXY @360 setup (proxy only, frame ms per stage): context 5.8, vs 0.7, fs 0.4, link 0.5, wait 0.5, check 0.9, art 0.5, mask 0.8, upload 1.5, warm 3.3, show 0.6; first graded frame 2.7 ms (upload 1.0, GL draw 0.0, present 0.1); worst non-context 3.3 ms
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 2.40 ms, max 3.30 ms over 110 frames
ok   12 Test open 2: setup 0, every drawn frame graded @360: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 18 frames: 18 GL passes + 0 reused
ok   7 quiet, no fallback said @360: ok
ok   8 no WebGL2: Test draws ungraded and says so once @360: 16 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @360: s 18 down to 5 and back (27 steps, 32 drawn frames): 2D canvas resizes 0
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 2008800 px differ, shot 1080x2400
ok   9 lost context: the board whole and plain, said once, graded again once restored @360: passes 13 -> 13 while lost (a pan was drawn), board alpha 255, pane hidden; 30 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @390 dpr 3: s 7; +0: 2328300 px, 0 off (worst 0), translate 0.000,-1139.001 dev px; +0.25: 2328300 px, 0 off (worst 0), translate -2.000,-1139.001 dev px; +0.5: 2328300 px, 0 off (worst 0), translate -4.000,-1139.001 dev px; +0.75: 2328300 px, 0 off (worst 0), translate -5.000,-1139.001 dev px; +0.5: 2328300 px, 0 off (worst 0), translate -4.000,-1139.001 dev px; +1.5: 2328300 px, 0 off (worst 0), translate -4.000,-1139.001 dev px; +1.25: 2328300 px, 0 off (worst 0), translate -2.000,-1139.001 dev px; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: true; GL to 2D copies 0
ok   15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @360 dpr 3: s 6; +0: 2008800 px, 0 off (worst 0), translate 0.000,-438.000 dev px; +0.25: 2008800 px, 0 off (worst 0), translate -2.000,-438.000 dev px; +0.5: 2008800 px, 0 off (worst 0), translate -3.000,-438.000 dev px; +0.75: 2008800 px, 0 off (worst 0), translate -5.000,-438.000 dev px; +0.5: 2008800 px, 0 off (worst 0), translate -3.000,-438.000 dev px; +1.5: 2008800 px, 0 off (worst 0), translate -3.000,-438.000 dev px; +1.25: 2008800 px, 0 off (worst 0), translate -2.000,-438.000 dev px; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: true; GL to 2D copies 0
ok   15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @384 dpr 2.8125: s 6; +0: 2043360 px, 0 off (worst 0), translate 0.000,-1175.001 dev px; +0.25: 2043360 px, 0 off (worst 0), translate -2.000,-1175.001 dev px; +0.5: 2043360 px, 0 off (worst 0), translate -3.000,-1175.001 dev px; +0.75: 2043360 px, 0 off (worst 0), translate -5.000,-1175.001 dev px; +1.5: 2043360 px, 0 off (worst 0), translate -3.000,-1175.001 dev px; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: true; GL to 2D copies 0
ok   16 after Back to maker nothing from Test covers the maker; Test opens again with the same pane @390: after Back: clip display none, board gone true, HUD gone true, 0 of 5 sampled px of the old board box are Test's clear colour, pane kept true, GL contexts 1; Test again: clip block, pane visible, same pane before the board true, clip in the board's box true, GL contexts 1, copies 0, page errors 0
ok   16 after Back to maker nothing from Test covers the maker; Test opens again with the same pane @360: after Back: clip display none, board gone true, HUD gone true, 0 of 5 sampled px of the old board box are Test's clear colour, pane kept true, GL contexts 1; Test again: clip block, pane visible, same pane before the board true, clip in the board's box true, GL contexts 1, copies 0, page errors 0
ok   17 on the play-stage page (standalone play) the look-on screen is the GL graded picture and differs from look off @390 dpr 3: +0: 2324664 px, 0 off (worst 0), translate 3.000,-1068.000 dev px; 1788 colours on screen (look off 24); 2324664 of 2330640 board px differ from the look-off screen; luma correlation with look off 0.934; page errors 0
ok   17 on the play-stage page (standalone play) the look-on screen is the GL graded picture and differs from look off @384 dpr 2.8125: +0: 2042547 px, 0 off (worst 0), translate 1.000,-912.999 dev px; 1797 colours on screen (look off 24); 2042547 of 2044440 board px differ from the look-off screen; luma correlation with look off 0.931; page errors 0
SMOKE PASS

## tsc
tsc -p tools/tsconfig.json: exit 2, only the three known lines.
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
Root tsc is the typecheck inside green: exit 0.

## Rule 8 scan
rule-8 findings: 0 against merge-base 1cdc3226.
rule-8 findings: 0 against the base 9d88aa4e.
check:diff findings: 0.

## Size
numstat against the base, handback excluded: 308 insertions, 92 deletions, 400 counted lines. Cap 400.

## Blobs
src/runtime/canvas/canvas2d.ts 4299284e377058eb15fc8c918ce924e04ac458a2
src/runtime/canvas/sun-gl.ts 0dfddc8ca8ff8e9daf98ce3455cce7908213b3b5
src/runtime/host/raf-driver.ts 2072ec16070d10171932b2a37ff3263bbbdc9887
src/runtime/render/sun.ts 8f4780016fe93abd1ade6ea1b432521755715f59
tests/FLOOR 7776e09b80fce84eb262118324f2200122106b83
tests/runtime/render/sun-driver.test.ts 35298c892bebfea0d3bc7a494a01f3ee4b10b48b
tests/tools/stage-links.test.ts 1816d591df0f3eba819d1ba761f1f22d8a05c85a
tools/play-stage/index.html 58de0c513b880c7b12398106870ec6f8caf0ad67
tools/play-stage/page.ts 2d6c95fd3a6d31ac3f4d2fc556f5ab8a748aca2d
Each matches the Files table. tests/FLOOR is 1358. tools/art-bake/body.ts stays 4977e22cad7ab3a146442c6eca93aadbef3cdef6.

## Shipped tests (sha256, unchanged)
7479ecf389f000d31176f71a5a49177b15b6a49448430e4e6c1bb4cac56026ac  tests/runtime/render/sun-driver.test.ts
Byte-identical to the kit copy. Kit SHA256SUMS checked clean. The kit folder is not part of this commit.

## Decisions
No deviation from the guide's diff. Nothing outside the nine files. No new dependency, no stored field, no setting, no clock, no read-back, no drawImage of a GL canvas. Counted lines 400 of 400. F3c-b2 r6's trial tree 7b64ad5f is not in this clone, so that equality was not byte-compared; the base is the named commit, and the guide diff's index blobs matched, so the patch applied clean.
clearColor(0, 0, 0, 0) at src/runtime/canvas/sun-gl.ts:129 is the guide's clear, not a named default. The snap uses devicePixelRatio, or k when it is missing, as the guide states.
SUN_GL context webgl2; attrs alpha true, antialias false, depth false, stencil false, premultipliedAlpha true, preserveDrawingBuffer false; highpBits 23; capStep 64; linkWaitFrames 30; growPx 2**18 · src/runtime/canvas/sun-gl.ts:6
SUN_GL_FALLBACK "ungraded" · src/runtime/canvas/sun-gl.ts:8
SUN_STAGES context, vs, fs, link, wait, check, size, art, mask, upload, warm, show, settle · src/runtime/canvas/sun-gl.ts:12
PARALLEL ext KHR_parallel_shader_compile, done 0x91b1; NO_BITS 0; REGROW_AT index of size · src/runtime/canvas/sun-gl.ts:13
F64_ZERO_LN -1075*Math.LN2 · src/runtime/canvas/sun-gl.ts:28
SUN_DEFAULT false · src/runtime/host/raf-driver.ts:37
SUN_SKY true · src/runtime/host/raf-driver.ts:39
HUD_BAND "ui" · src/runtime/host/raf-driver.ts:41
VIEW_B 1, ART_B 4, CAP_B 9 · src/runtime/host/raf-driver.ts:43
NO_WARN empty function · src/runtime/host/raf-driver.ts:44
SEE_THROUGH "rgba(0, 0, 0, 0)", PLAIN "plain" · src/runtime/host/raf-driver.ts:46
NO_CAP 0 · src/runtime/host/raf-driver.ts:48
LITE frames 60, onMs 25, offMs 18, holdMs 10000, holdMaxMs 300000, gapMs 1000 · src/runtime/host/raf-driver.ts:49
GLOW, VIGNETTE, WASH, SHAFT, SKY, BAYER, BAYER_N 16, QUANT 2**16, NONE 0, SAME 1, NO_STAND empty, SHAFT_BIT 1, SKY_BIT 2 · src/runtime/render/sun.ts:6, 8, 9, 11, 13, 14, 15, 17, 24, 26, 35, 36 (unchanged)
CLEAR "#0d1220" · tools/play-stage/page.ts:28
Added ?? on src lines take null or a named value (SUN_DEFAULT, NO_WARN, NO_CAP) or fit.s. No bare literal.

## Helpers & self-review
- Review agent (read-only): nine-file commit, Files-table blobs, rulings, Law 12 names, and forbidden calls. PASS on the nine files, every blob, body.ts unchanged, numstat +308 -92, no Math.random or Date or performance.now, no getImageData or readPixels or texImage2D, preserveDrawingBuffer false, and the Law 12 names at the lines in Decisions. One stricter reading of Ruling 2, not a change: a reused frame after the look is shown does not call apply and does not redraw the board; while setup is unfinished the guide's own diff still runs ready and, until the first graded frame, still draws the plain picture. That text is the guide's. check:diff already allows `?? fit.s` (not a bare literal).
- Self-review: Acceptance blobs match done; 400 counted lines done; nothing outside the Files list done; green 1358/0 done; both U4 lines done; plants as listed, source restored done; 25 smokes match the base counts done; kit smoke 37 ok, both widths, checks 15, 16 and 17, GL 0 px off by more than 2, GL to 2D copies 0, proxy lines quoted done; tools tsc is the three known lines and root tsc is none done; Rule 8 findings 0 done; no src/core or src/sim edit, no clock, no read-back, no drawImage of a GL canvas done; body.ts blob unchanged done. QA checklist: G1 shipped test verbatim and plants caught done; G2 typecheck exit 0 done; G3 no new phase write done; G4 no new quoted interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 400 lines done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.

## Next step
None. F3c-b2 and F3c-b2s merge together, and only after the CEO's phone rows. This chat does not publish the trial page.
