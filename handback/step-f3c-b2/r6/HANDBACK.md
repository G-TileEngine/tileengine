# Hand-back step-f3c-b2 r6

Step file: docs/maker/steps/step-f3c-b2.md
Base commit: 1cdc322612af51734ecb7016917090d35a6ff273
Head commit: 98782ce441d19872fad82c0de8acb0ecccfad3fa
Tree: 60d0910bf83f2d72c0f30d9f5b0e62613dca7266
Branch: step/step-f3c-b2-r6-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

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
Code head 98782ce441d19872fad82c0de8acb0ecccfad3fa, tree 60d0910bf83f2d72c0f30d9f5b0e62613dca7266.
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
check:diff: exit 0 (findings: 0, base 1cdc3226)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Plants
Each set left the tree clean (the only extra name was the linked dependency directory, not a source edit).
plants-f3c-b2.py: 43/43 caught
plants-f3c-b1.py: 35/35 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught
plants-f3b.py: 32/32 caught
plants-g1.py: 38/38 caught
plants-f4a.py: 26/26 caught
plants-f3a.py: 24/24 caught
plants-f2b.py: 25/25 caught
plants-f2a2b.py: 27/27 caught
plants-f2a2a.py: 16/16 caught
plants-f2a1.py: 12/12 caught
plants-f0c.py: 13/13 caught

## Smoke
Each of the 25 smokes run at 390 and 360. ok counts are @390 then @360. Twenty-two passed in the first pass, in two worktrees so a checkpoint rewrite could not cross them. Three that ran after the checkpoint smoke in the same worktree failed before drawing, because that smoke replaces the shared checkpoint fixture and the next build could not open the setup file it had removed. Solo rerun, once on a clean step tree and once on the base:
s6d step 1 of 1 pass (7, 7), s6d base 1 of 1 pass (7, 7); s8c step 1 of 1 pass (4, 4), s8c base 1 of 1 pass (4, 4); s9c step 1 of 1 pass (3, 3), s9c base 1 of 1 pass (3, 3).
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
Kit smoke (exit 0):
ok   1 look on the GPU, held frames reuse it @390: GL passes 27 in 34 drawn frames (13 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 390x664 s 2, look memory 1.28 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @390: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 12 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
ok   5 GL equals the JS reference @390 s 2: 196x333 art px, mask ones 51545: 0 px off by more than 2, worst 0
ok   5 GL equals the JS reference @390 s 1: 391x665 art px, mask ones 243688: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 6.40 ms, look CPU side p95: upload 0.40, GL draw 0.00, composite 4.80 ms over 240 graded frames, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 3.97 MiB (the driver's count)
ok   10 setup one stage per frame, none in a drawn frame @390: context f6 30.3 ms, vs f10 1.3 ms, fs f16 1.1 ms, link f18 3.7 ms, wait f20 0.3 ms, check f26 1.4 ms, alloc f28 1.7 ms, warm f30 0.5 ms, settle f32 0.3 ms, graded f38 8.7 ms; drawn setup frames f1, f2, f4, f8, f12, f14, f24
PROXY @390 setup (proxy only, frame ms per stage): context 30.3, vs 1.3, fs 1.1, link 3.7, wait 0.3, check 1.4, alloc 1.7, warm 0.5, settle 0.3; first graded frame 8.7 ms (upload 0.4, GL draw 0.0, composite 4.3); worst non-context 3.7 ms
ok   11 a zoom walk reallocates nothing @390: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 448x704 unchanged, 2D canvas resizes 0, look memory 3.97 MiB
PROXY @390 zoom walk (proxy only): frame (rAF callback) p95 5.80 ms, max 5.90 ms over 38 frames
ok   12 Test open 2: setup 0, every drawn frame graded @390: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 9 frames: 9 GL passes + 0 reused
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 16 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   9 lost context: ungraded, said once, graded again once restored @390: passes 13 -> 13 while lost (a pan was drawn), 30 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 27 in 32 drawn frames (13 before a 1 s wait); with the play clock held, 5 of 5 forced redraws reused it and 0 graded (all 5 must reuse it; reused/graded after each: 1/0 2/0 3/0 4/0 5/0), clock moved 0 ms; board 360x620 s 2, look memory 0.82 MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)
ok   2 F3c-a shadows still draw @360: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
ok   5 GL equals the JS reference @360 s 2: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 361x621 art px, mask ones 207854: 0 px off by more than 2, worst 0
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 7.30 ms, look CPU side p95: upload 0.50, GL draw 0.10, composite 5.70 ms over 240 graded frames, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 3.10 MiB (the driver's count)
ok   10 setup one stage per frame, none in a drawn frame @360: context f4 4.4 ms, vs f10 0.9 ms, fs f12 0.4 ms, link f16 0.9 ms, wait f18 0.5 ms, check f22 0.7 ms, alloc f24 1.7 ms, warm f26 0.5 ms, settle f28 0.3 ms, graded f32 4.5 ms; drawn setup frames f1, f2, f6, f8, f14
PROXY @360 setup (proxy only, frame ms per stage): context 4.4, vs 0.9, fs 0.4, link 0.9, wait 0.5, check 0.7, alloc 1.7, warm 0.5, settle 0.3; first graded frame 4.5 ms (upload 0.2, GL draw 0.0, composite 1.7); worst non-context 1.7 ms
ok   11 a zoom walk reallocates nothing @360: s 6 down to 2 and back (9 steps): texStorage2D 0, GL canvas 384x640 unchanged, 2D canvas resizes 0, look memory 3.10 MiB
PROXY @360 zoom walk (proxy only): frame (rAF callback) p95 5.70 ms, max 5.90 ms over 38 frames
ok   12 Test open 2: setup 0, every drawn frame graded @360: contexts 1 -> 1, shaders 2 -> 2, links 1 -> 1, texStorage2D 4 -> 4; open 2 drew 9 frames: 9 GL passes + 0 reused
ok   7 quiet, no fallback said @360: ok
ok   8 no WebGL2: Test draws ungraded and says so once @360: 15 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   9 lost context: ungraded, said once, graded again once restored @360: passes 13 -> 13 while lost (a pan was drawn), 30 after restoreContext; said [sunny look ungraded: context lost], errors []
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
rule-8 findings: 0 (check:diff findings 0; an added-line read found none).

## Size
numstat against the base, handback excluded: 382 insertions + 14 deletions = 396 counted lines. Limit 400. Normal band is 150-400. No file over its cap: canvas2d.ts 2 of 4, sun-gl.ts 140 of 146, raf-driver.ts 78 of 84, index.ts 2 of 4, sun.ts 8 of 10, FLOOR 2 of 4, canvas2d.test.ts 2 of 4, sun-driver.test.ts 156 of 162, page.ts 6 of 8.

## Blobs
src/runtime/canvas/canvas2d.ts 75645cfa04605d1c2ac7a9bcebcc7ea5156ad71d
src/runtime/canvas/sun-gl.ts e09c0560dbf652c1e1957a8017c29c94d425b992
src/runtime/host/raf-driver.ts 2cc49e63addbb484a701b2aa976acbcf33a81795
src/runtime/render/index.ts db7f5437a91ce4bbfd5a4ddbb5a22b7fe08c1ec8
src/runtime/render/sun.ts 1afc4f6932587b1f7a77b6ce07d0dd2cf1126e32
tests/FLOOR cdd1bbd776e8d8e26a28f35b4612e5309ebb6ce4
tests/runtime/canvas/canvas2d.test.ts 98318490ae6503705c2eac71f05668891d46b57d
tests/runtime/render/sun-driver.test.ts 886fe694e1eb228c41674c32a5216edb91ee3d54
tools/play-stage/page.ts e59bd44e262bba09ff37ab5bfff8f4a37f483a99
Each matches the Files table. tools/art-bake/body.ts stays 4977e22cad7ab3a146442c6eca93aadbef3cdef6.

## Shipped tests (sha256, unchanged)
3ae91679725fd70b400781be5a07562ca63f682b894f5fb58c4c9484bec0308f  tests/runtime/render/sun-driver.test.ts
Byte-identical to the kit copy. Kit SHA256SUMS checked clean.

## Decisions
No deviation from the guide's diff. The branch base is CoS's kit-push commit, not bfa775e9: the go-line named it, and the counted files' blobs before the edit matched the Files table, so no counted file had moved. No new dependency, no stored field, no setting, no clock, no read-back. Counted lines 396 (under 400). One look per host canvas maker (a module WeakMap, dropped with the maker); the mask is one buffer while the view size holds; the GL canvas and two textures are made once at the pinch-floor capacity and only grow.
SUN_DEFAULT false · src/runtime/host/raf-driver.ts:33 · Ruling 12
SUN_SKY true · src/runtime/host/raf-driver.ts:35 · Ruling 12
HUD_BAND "ui" · src/runtime/host/raf-driver.ts:37 · Ruling 12
VIEW_B 1, ART_B 4, CAP_B 9 · src/runtime/host/raf-driver.ts:39 · Ruling 12
sunFloorS absent = the current scale (o.sunFloorS?.() ?? fit.s) · src/runtime/host/raf-driver.ts:139 · Ruling 12
NO_WARN empty function · src/runtime/host/raf-driver.ts:40 · Ruling 12
SUN_GL.context "webgl2" · src/runtime/canvas/sun-gl.ts:4 · Ruling 12
SUN_GL.attrs alpha, antialias, depth, stencil, premultipliedAlpha, preserveDrawingBuffer all false · src/runtime/canvas/sun-gl.ts:4 · Ruling 12
SUN_GL.highpBits 23 · src/runtime/canvas/sun-gl.ts:4 · Ruling 12
SUN_GL.capStep 64 · src/runtime/canvas/sun-gl.ts:4 · Ruling 12
SUN_GL.linkWaitFrames 30 · src/runtime/canvas/sun-gl.ts:4 · Ruling 12
SUN_STAGES context, vs, fs, link, wait, check, alloc, warm, settle · src/runtime/canvas/sun-gl.ts:8 · Ruling 12
WARM_PX 1 · src/runtime/canvas/sun-gl.ts:9 · Ruling 12
SUN_GL_FALLBACK "ungraded" · src/runtime/canvas/sun-gl.ts:6 · Ruling 12
PARALLEL ext KHR_parallel_shader_compile, done 0x91b1 · src/runtime/canvas/sun-gl.ts:9 · Ruling 12
NO_BITS 0 · src/runtime/canvas/sun-gl.ts:9 · Ruling 12
F64_ZERO_LN -1075 * Math.LN2 · src/runtime/canvas/sun-gl.ts:22 · Ruling 12
NO_STAND empty readonly list · src/runtime/render/sun.ts:26 · Ruling 12
sunTop stand parameter defaults to a fresh Set; the driver always passes the one reused set · src/runtime/render/sun.ts:61 · Ruling 9
Page turns the look on (sun true) and passes floorS of backing px over CSS width; that is the caller, not the default · tools/play-stage/page.ts:53 · Ruling 16
warn on the play page is console.warn · tools/play-stage/page.ts:36 · Ruling 6

## Helpers & self-review
- Review agent: read-only check of Rulings 1-22 against sun-gl.ts, raf-driver.ts, sun.ts, the canvas re-export, the index export and page.ts, plus git hash-object of the nine counted files, the diff scope, body.ts, and all 43 anchors. Result: blobs match the Files table; the diff is only those nine files; anchors each once (four pairs share one string, still one hit); no getImageData, putImageData, readPixels or willReadFrequently in raf-driver.ts or sun-gl.ts; src/core and src/sim untouched; no WebGL1 or mediump shader path; no bare literal on the right of a new ?? besides null, which the gate allows; Rule 8 eyeball of added lines clean, and check:diff findings 0. Two strict readings that stay the trial text: the fallback is said once per shared look (said lives on the look), and createDriver builds the 1x1 art canvas while getContext stays in the context stage.
- Self-review: Acceptance blobs match done; 396 counted lines, every file under its cap done; nothing outside the Files list done; green 1352/0 done; both U4 lines done; plants as listed, tree clean after each done; 25 smokes and the kit smoke done (GL 0 px off by more than 2 at 390 and 360, s 2 and s 1; checks 8 and 9 at both widths); tools tsc is the three base errors only and root tsc is none done; Rule 8 findings 0 done; no src/core or src/sim edit, no clock, no read-back done; body.ts blob unchanged done. QA checklist: G1 shipped test verbatim and plants caught done; G2 typecheck exit 0 done; G3 no new phase write done; G4 no new quoted interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 396 lines, each file under its cap done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.

## Next step
None. F3c-b2 and F3c-b2s merge together, and only after the CEO's phone rows. This chat does not publish the trial page.
