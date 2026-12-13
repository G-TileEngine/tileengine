# Hand-back step-f3c-b2s r6

Step file: docs/maker/steps/step-f3c-b2s.md
Base commit: 9d88aa4e11a0e178681bcbb273e83e712fbddcd7
Head commit: af7909aa48445eb5b4e2c2771896f5d0fd8b401d
Tree: 169133b24f0868c6ba2ca1b09d3ea1ebe150cb13
Branch: step/step-f3c-b2s-r6-chatA
PR: opened by Chief of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
M	src/runtime/canvas/sun-gl.ts
M	src/runtime/host/raf-driver.ts
M	src/runtime/render/sun.ts
M	tests/FLOOR
M	tests/runtime/render/sun-driver.test.ts

## Green
Code head af7909aa48445eb5b4e2c2771896f5d0fd8b401d, tree 169133b24f0868c6ba2ca1b09d3ea1ebe150cb13.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1355
ℹ suites 0
ℹ pass 1355
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 185 modules, 521 dependencies cruised)
check:floor: exit 0 (pass 1355, floor 1355)
check:diff: exit 0 (findings: 0, base 1cdc3226)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Plants
Each set restored the files it edited. On this step the tree was clean afterwards. On the base the only extra name was the linked dependency directory, not a source edit. F3c-b1 without M5 is the kit script with that one tuple left out (its per-px anchor is the line Ruling 4 replaced); the kit file was not edited.
plants-f3c-b2s.py: 30/30 caught
plants-f3c-b1.py without M5: 34/34 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught
plants-f3c-b2.py on the base: 43/43 caught
plants-f3c-b1.py on the base: 35/35 caught

## Smoke
Each of the 25 smokes ran at 390 and 360. ok counts are @390 then @360. All 25 exited 0 on the first pass. The checkpoint smoke ran in its own worktree, so its rewrite of the shared checkpoint fixture could not cross into a later build. No solo rerun.
s0-play-input: 7, 7
s10b-effect-data: 4, 4
s10c-effect-editor: 4, 4
s10d-builtin-effects: 4, 4
s11a-export-mvp: 3, 3
s11a2-ready-sheet: 3, 3
s11b-debug-apk: 3, 3
s11c1-budgets: 3, 3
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
Kit smoke (exit 0, 30 ok):
ok   1 look on the GPU, held frames reuse it @390: GL passes 26 in 31 drawn frames (12 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 390x664 s 2, look memory 1.31 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @390: 150 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @390: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 256 -> 448, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @390 s 2: 196x333 art px, mask ones 51545: 0 px off by more than 2, worst 0
ok   5 GL equals the JS reference @390 s 1: 391x665 art px, mask ones 243688: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 15 at the first frame (the sheets' alpha, once), 15 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 8.10 ms, look CPU side p95: upload 0.60, GL draw 0.00, composite 6.60 ms over 240 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 4.21 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @390: context f4 10.8 ms, vs f6 0.7 ms, fs f12 0.5 ms, link f14 1.0 ms, wait f16 0.6 ms, check f22 1.5 ms, size f24 2.0 ms, art f26 0.7 ms, mask f28 0.5 ms, upload f30 1.5 ms, warm f32 0.7 ms, back f38 2.7 ms, graded f42 5.0 ms; drawn setup frames f2, f8, f10, f18, f36
PROXY @390 setup (proxy only, frame ms per stage): context 10.8, vs 0.7, fs 0.5, link 1.0, wait 0.6, check 1.5, size 2.0, art 0.7, mask 0.5, upload 1.5, warm 0.7, back 2.7; first graded frame 5.0 ms (upload 0.2, GL draw 0.0, composite 2.8); worst non-context 2.7 ms
ok   11 a zoom walk reallocates nothing @390: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, 2D canvas resizes 0, look memory 4.21 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 5.80 ms, max 6.30 ms over 38 frames
ok   12 Test open 2: setup 0, every drawn frame graded @390: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 10 frames: 10 GL passes + 0 reused
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 14 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @390: s 6 down to 2 and back (9 steps, 11 drawn frames): 2D canvas resizes 0
ok   9 lost context: ungraded, said once, graded again once restored @390: passes 13 -> 13 while lost (a pan was drawn), 29 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 26 in 31 drawn frames (12 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 360x620 s 2, look memory 1.00 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @360: 150 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 32 drawn frames with 14 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
ok   14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @360: the first frame at s 1: GL passes 0; then texStorage2D 2, GL canvas width 192 -> 448, 1 graded; a second walk there: texStorage2D 0; allocations in frames that drew anew so far 0
ok   5 GL equals the JS reference @360 s 2: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 361x621 art px, mask ones 207854: 0 px off by more than 2, worst 0
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 15 at the first frame (the sheets' alpha, once), 15 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 6.30 ms, look CPU side p95: upload 0.40, GL draw 0.10, composite 4.70 ms over 239 graded frames, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 4.21 MiB (the driver's count)
ok   10 setup one stage per frame, none in a frame that draws anew @360: context f5 4.8 ms, vs f7 0.7 ms, fs f13 0.5 ms, link f15 0.6 ms, wait f17 0.5 ms, check f23 0.9 ms, size f25 1.8 ms, art f27 0.4 ms, mask f29 0.4 ms, upload f31 1.3 ms, warm f33 0.5 ms, back f39 1.5 ms, graded f43 3.5 ms; drawn setup frames f3, f9, f11, f19, f37
PROXY @360 setup (proxy only, frame ms per stage): context 4.8, vs 0.7, fs 0.5, link 0.6, wait 0.5, check 0.9, size 1.8, art 0.4, mask 0.4, upload 1.3, warm 0.5, back 1.5; first graded frame 3.5 ms (upload 0.1, GL draw 0.0, composite 1.3); worst non-context 1.8 ms
ok   11 a zoom walk reallocates nothing @360: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, 2D canvas resizes 0, look memory 4.21 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 6.30 ms, max 6.40 ms over 38 frames
ok   12 Test open 2: setup 0, every drawn frame graded @360: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 9 frames: 9 GL passes + 0 reused
ok   7 quiet, no fallback said @360: ok
ok   8 no WebGL2: Test draws ungraded and says so once @360: 15 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   13 no WebGL2: a zoom walk resizes no 2D canvas @360: s 6 down to 2 and back (9 steps, 11 drawn frames): 2D canvas resizes 0
ok   9 lost context: ungraded, said once, graded again once restored @360: passes 13 -> 13 while lost (a pan was drawn), 29 after restoreContext; said [sunny look ungraded: context lost], errors []
SMOKE PASS

## Shots
Kit smoke, both widths, HUD on/off pair included.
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

## tsc
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc -p tsconfig.json: none (exit 0). eslint --max-warnings 0: clean.

## Rule 8 scan
rule-8 findings: 0 (check:diff findings 0). The only new braceless if returns.

## Size
numstat against the base, handback excluded: 161 insertions + 64 deletions = 225 counted lines. Limit 400. Each file's numstat equals the Files table: sun-gl.ts 52 of 52 insertions and 31 of 31 deletions, raf-driver.ts 40 and 8, sun.ts 4 and 1, FLOOR 1 and 1, sun-driver.test.ts 64 and 23.

## Blobs
src/runtime/canvas/sun-gl.ts 3e655835bf286ac32badb742d7aad05a3bdcd5b6
src/runtime/host/raf-driver.ts a3f643def9a67a70499087fb9f90b4b9671ccd13
src/runtime/render/sun.ts 8f4780016fe93abd1ade6ea1b432521755715f59
tests/FLOOR 4422c3ed26a1f93be30fa02e8af715916f7baceb
tests/runtime/render/sun-driver.test.ts 2d79fd99585fb21ee59a02628e0e297e2b0d3816
Each matches the Files table. tools/art-bake/body.ts stays 4977e22cad7ab3a146442c6eca93aadbef3cdef6.

## Shipped tests (sha256, unchanged)
39f638759371ff20da5739362d3d26389f2e42598dfeca58d9695f4c025323f3  tests/runtime/render/sun-driver.test.ts
Byte-identical to the kit copy. Kit SHA256SUMS checked clean.

## Decisions
No deviation from the guide's diff. The branch base is F3c-b2 r6's pushed head. Counted files before the edit matched that head, and after the edit every blob matches the Files table. No new dependency, no stored field, no setting, no clock, no read-back. Counted lines 225 (under 400). One look per host canvas maker. The art canvas and the mask buffer only grow, in a frame that draws nothing or by skipping one draw. A drawn frame does not allocate. A view past the capacity is remembered and the look regrows once from size, straight to growPx of that view's shape.
SUN_GL.growPx 2 ** 18 · src/runtime/canvas/sun-gl.ts:5 · Ruling 7
SUN_STAGES context, vs, fs, link, wait, check, size, art, mask, upload, warm, back, settle · src/runtime/canvas/sun-gl.ts:10 · Ruling 7
REGROW_AT SUN_STAGES.indexOf("size") · src/runtime/canvas/sun-gl.ts:11 · Ruling 7
WARM_PX 1 · src/runtime/canvas/sun-gl.ts:11 · Ruling 7
NO_CAP 0 · src/runtime/host/raf-driver.ts:42 · Ruling 7
SUN_GL.context "webgl2" · src/runtime/canvas/sun-gl.ts:5 · F3c-b2, still stands
SUN_GL.attrs alpha, antialias, depth, stencil, premultipliedAlpha, preserveDrawingBuffer all false · src/runtime/canvas/sun-gl.ts:5 · F3c-b2, still stands
SUN_GL.highpBits 23 · src/runtime/canvas/sun-gl.ts:5 · F3c-b2, still stands
SUN_GL.capStep 64 · src/runtime/canvas/sun-gl.ts:5 · F3c-b2, still stands
SUN_GL.linkWaitFrames 30 · src/runtime/canvas/sun-gl.ts:5 · F3c-b2, still stands
SUN_GL_FALLBACK "ungraded" · src/runtime/canvas/sun-gl.ts:7 · F3c-b2, still stands
PARALLEL ext KHR_parallel_shader_compile, done 0x91b1 · src/runtime/canvas/sun-gl.ts:11 · F3c-b2, still stands
NO_BITS 0 · src/runtime/canvas/sun-gl.ts:11 · F3c-b2, still stands
F64_ZERO_LN -1075 * Math.LN2 · src/runtime/canvas/sun-gl.ts:27 · F3c-b2, still stands
SUN_DEFAULT false · src/runtime/host/raf-driver.ts:33 · F3c-b2, still stands
SUN_SKY true · src/runtime/host/raf-driver.ts:35 · F3c-b2, still stands
HUD_BAND "ui" · src/runtime/host/raf-driver.ts:37 · F3c-b2, still stands
VIEW_B 1, ART_B 4, CAP_B 9 · src/runtime/host/raf-driver.ts:39 · F3c-b2, still stands
sunFloorS absent = the current scale (o.sunFloorS?.() ?? fit.s) · src/runtime/host/raf-driver.ts:126 · F3c-b2, still stands
NO_WARN empty function · src/runtime/host/raf-driver.ts:40 · F3c-b2, still stands
NO_STAND empty readonly list · src/runtime/render/sun.ts:26 · F3c-b2, still stands
sunTop stand parameter defaults to a fresh Set; the driver always passes the one reused set · src/runtime/render/sun.ts:61 · F3c-b2, still stands

## Helpers & self-review
- Review agent: read-only check of Rulings 1-8 against sun-gl.ts, raf-driver.ts and sun.ts, plus git hash-object of the five counted files, the diff scope, body.ts, and all 30 anchors. Result: blobs match the Files table; the diff is only those five files; 161 insertions and 64 deletions; anchors each once, none nested in another in the same file; no getImageData, putImageData, readPixels or willReadFrequently in raf-driver.ts or sun-gl.ts; no Math.random, Date or performance in the three src files; src/core and src/sim untouched; no WebGL1 or mediump shader path; texStorage2D is the type plus one call inside make, invoked from the art stage and the mask stage; precision is highp only; Rule 8 clean and check:diff findings 0. Six readings left as the trial text, not changes: the r5 link and wait pair still polls the link fence rather than gate and fenced (the r6 stages from size through settle do use both); the setup upload is the view, not the padded canvas; the 1 px composite sits at the capacity's far corner and the board blit copies only the view; wait is also false when the look is dead; a later regrow of a different shape can keep a stale axis, while one regrow of one shape stays inside the bound; the drawn-frame mask fallback is in the diff and does not allocate once grow has run.
- Self-review: Acceptance blobs match done; 225 counted lines, each file at the Files-table numstat, under 400 done; nothing outside the Files list done; green 1355/0 done; both U4 lines done; plants as the guide lists, trees clean after each done; 25 smokes first pass at the base's counts done; kit smoke 30 ok, SMOKE PASS, GL 0 px off by more than 2 at 390 and 360, s 2 and s 1, checks 13 and 14 present done; tools tsc is the three base errors only and root tsc is none done; Rule 8 findings 0 done; no src/core or src/sim edit, no clock, no read-back done; body.ts blob unchanged done. QA checklist: G1 shipped test verbatim and plants caught done; G2 typecheck exit 0 done; G3 no new phase write done; G4 no new quoted interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 225 lines, at the trial's counts done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.

## Next step
None in this chat. F3c-b2 and F3c-b2s merge together, and only after the CEO's phone rows. This chat does not publish the trial page.
