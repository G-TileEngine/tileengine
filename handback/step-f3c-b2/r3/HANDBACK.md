# Hand-back step-f3c-b2 r3

Step file: docs/maker/steps/step-f3c-b2.md
Base commit: bee8d1d0909ed7d9ab73c9a1c3800997fc12d6b6
Head commit: 2e16118bacddc6243b13bd014891d50f527b2897
Tree: 906a0f75b09ee913932bcc0038d20db1707df4b7
Branch: step/step-f3c-b2-r3-chatA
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
Code head 2e16118bacddc6243b13bd014891d50f527b2897, tree 906a0f75b09ee913932bcc0038d20db1707df4b7.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1353
ℹ suites 0
ℹ pass 1353
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 185 modules, 521 dependencies cruised)
check:floor: exit 0 (pass 1353, floor 1353)
check:diff: exit 0 (findings: 0, base bee8d1d0)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Plants
Each set left the nine counted files as they were.
plants-f3c-b2.py: 25/25 caught
plants-f3c-b1.py: 35/35 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught
plants-f3b.py: 32/32 caught
plants-g1.py: 38/38 caught
plants-f4a.py: 26/26 caught
plants-art2b4-walks.py: 30/30 (r1, cited; re-run, caught)
plants-art2b3.py: 35/35 (r1, cited; re-run, caught)
plants-art2-terrain-look.py: 27/27 (r1, cited; re-run, caught)
plants-art1e.py: 40/40 (r1, cited; re-run, caught)
plants-f3a.py: 24/24 caught
plants-f2b.py: 25/25 caught
plants-art1d3.py: 32/32 (r1, cited; re-run, caught)
plants-art1d2.py: 30/30 (r1, cited; re-run, caught)
plants-art1d1.py: 31/31 (r1, cited; re-run, caught)
plants-art1c1.py: 34/34 (r1, cited; re-run, caught)
plants-art1b2.py: 18/18 (r1, cited; re-run, caught)
plants-art1b1.py: 38/38 (r1, cited; re-run, caught)
plants-f2a2b.py: 27/27 caught
plants-f2a2a.py: 16/16 caught
plants-f2a1.py: 12/12 caught
plants-f0c.py: 13/13 caught

## Smoke
Each of the 25 smokes run solo. ok counts are @390 then @360. All 25 passed in full. No product flake, so there is no rate table beyond the one restore below.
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
s6d, s8c and s9c first exited during the build, before any check, because an earlier smoke had rewritten the checkpoint project in an older hand-back folder. That folder was restored and not committed. One solo rerun on this tree and one on the base each passed at the same counts (s6d 7 and 7, s8c 4 and 4, s9c 3 and 3).
Kit smoke (SMOKE PASS, exit 0):
ok   1 look on the GPU, held frames reuse it @390: GL passes 30 in 30 drawn frames (16 before a 1 s hold), held frames reusing the graded image 0 -> 0 over the hold, then 4 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 390x664 s 2, look memory 0.87 MiB (VIEW_B 14 B per art px)
ok   2 F3c-a shadows still draw @390: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
ok   5 GL equals the JS reference @390 s 2: 196x333 art px, mask ones 51545: 0 px off by more than 2, worst 0
ok   5 GL equals the JS reference @390 s 1: 391x665 art px, mask ones 243688: 0 px off by more than 2, worst 1
ok   6 no read-back while Test runs @390: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @390 (headless desktop, SwiftShader GL, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 5.20 ms, look CPU side p95: upload 0.40, GL draw 0.00, composite 3.70 ms over 239 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 0.87 MiB (the driver's count)
ok   7 quiet, no fallback said @390: ok
ok   8 no WebGL2: Test draws ungraded and says so once @390: 15 drawn frames, 0 GL passes, said [sunny look ungraded: no WebGL2], errors []
ok   9 lost context: ungraded, said once, graded again once restored @390: passes 15 -> 15 while lost (a pan was drawn), 36 after restoreContext; said [sunny look ungraded: context lost], errors []
ok   1 look on the GPU, held frames reuse it @360: GL passes 29 in 29 drawn frames (15 before a 1 s hold), held frames reusing the graded image 0 -> 0 over the hold, then 3 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 360x620 s 2, look memory 0.75 MiB (VIEW_B 14 B per art px)
ok   2 F3c-a shadows still draw @360: 156 multiply draws on the art view
ok   3 a walk is graded frame by frame @360: placement: unit walked 0,8 -> 0,7 over 31 drawn frames with 13 GL passes, through the first shaft band (crop taken mid-walk)
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
ok   5 GL equals the JS reference @360 s 2: 181x311 art px, mask ones 43963: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 361x621 art px, mask ones 207854: 0 px off by more than 2, worst 0
ok   6 no read-back while Test runs @360: getImageData + putImageData + readPixels: 19 at the first frame (the sheets' alpha, once), 19 after the hold, +0 over the 4 s pan (the smoke's own checked passes are not counted)
PROXY @360 (headless desktop, SwiftShader GL, proxy only, panning): 245 frames in 4 s, frame (rAF callback) p95 5.70 ms, look CPU side p95: upload 0.30, GL draw 0.10, composite 3.90 ms over 241 graded frames, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 0.75 MiB (the driver's count)
ok   7 quiet, no fallback said @360: ok
SMOKE PASS
exit 0

## Shots
Kit smoke shots, both widths. The HUD on/off pair is test-look-on and test-look-off.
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
Root tsc (npm run typecheck): exit 0, no errors.
tsc -p tools/tsconfig.json: only the three known base errors.
tools/effect-designer/page.ts(101,28): error TS18047
tools/maker/home.ts(194,221): error TS7053
tools/maker/home.ts(194,266): error TS7053
No error in the files this step adds.

## Rule 8
rule-8 findings: 0 (scan of the diff from the base). check:diff findings: 0.

## Size
Counted lines 395 (382 added, 13 removed). Limit 400. Caps: canvas2d.ts 2 of 4, sun-gl.ts 135 of 141, raf-driver.ts 93 of 99, index.ts 2 of 4, sun.ts 8 of 10, FLOOR 2 of 4, canvas2d.test.ts 2 of 4, sun-driver.test.ts 147 of 153, page.ts 4 of 6.

## Blobs
src/runtime/canvas/canvas2d.ts b81d1c1ffd5784ca0733541d827710a4bbee3c3d
src/runtime/canvas/sun-gl.ts e331bd93490ab8643512e468fedadaa7483709e6
src/runtime/host/raf-driver.ts d803f915864bd949c3bd3dbf8bec4e0107c2ca95
src/runtime/render/index.ts db7f5437a91ce4bbfd5a4ddbb5a22b7fe08c1ec8
src/runtime/render/sun.ts 1afc4f6932587b1f7a77b6ce07d0dd2cf1126e32
tests/FLOOR 1b1818ca0ace574eabf0c8d45113bc1abf10207e
tests/runtime/canvas/canvas2d.test.ts 98318490ae6503705c2eac71f05668891d46b57d
tests/runtime/render/sun-driver.test.ts 0eccd3c79a08546b1e6324be34db8fe7c3060a69
tools/play-stage/page.ts f1b0dd3296d9ffaeaf3551da882099793375f3ee
tools/art-bake/body.ts unchanged, 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
The trial page was not published.

## Decisions
No deviation from the guide's diff. No new dependency, no stored field, no setting, no switch, no clock in src, no read-back, no WebGL1 or mediump path. tests/FLOOR 1353 = the base's 1346 + 7. The shipped test is the kit file, verbatim. Its own ?? literals stay; Law 12 does not scan tests. The merge waits on the CEO's phone rows and his answers to the three Open CEO questions.
SUN_DEFAULT false · src/runtime/host/raf-driver.ts:31 · Ruling 1 and 12
SUN_SKY true · src/runtime/host/raf-driver.ts:33 · Ruling 12
HUD_BAND "ui" · src/runtime/host/raf-driver.ts:35 · Ruling 4 and 12
VIEW_B 14 · src/runtime/host/raf-driver.ts:37 · Ruling 7 and 12
NO_WARN no-op · src/runtime/host/raf-driver.ts:38 · Ruling 6 and 12
AGAIN negative infinity · src/runtime/host/raf-driver.ts:38 · Ruling 6 and 12
sun option falls back to SUN_DEFAULT · src/runtime/host/raf-driver.ts:65 · Ruling 1
a missing 2d context is null · src/runtime/host/raf-driver.ts:65 · Ruling 3
warn falls back to NO_WARN · src/runtime/host/raf-driver.ts:65 · Ruling 6
art canvas and GL canvas start at 1 by 1 px · src/runtime/host/raf-driver.ts:65 · Ruling 3
wake bumps stats.rev by 1 · src/runtime/host/raf-driver.ts:65 · Ruling 6
the drawn backend is the art canvas when sun is on, else the board · src/runtime/host/raf-driver.ts:66
mask buffer starts empty (length 0) and is replaced only when the view size changes · src/runtime/host/raf-driver.ts:71 and :103 · Ruling 7
sheet alpha is frame 0 of the loaded image, kept for at most imagesMax ids, and the map is cleared when it is full · src/runtime/host/raf-driver.ts:76 and :79 · Ruling 3
art view is one px larger each way, drawn at s 1 with pad 0 · src/runtime/host/raf-driver.ts:87 · Ruling 3
skip signature joins view, look state, pan, loaded-image count, lights (missing lights written as null) and the draw-list cmds · src/runtime/host/raf-driver.ts:92 · Ruling 8
GL canvas is drawn back 1:1 at origin 0,0 · src/runtime/host/raf-driver.ts:109 · Ruling 3
the board blit uses the fit's pad and the sub-pixel pan; source origin 0,0 · src/runtime/host/raf-driver.ts:118 · Ruling 3
SUN_GL context "webgl2", attrs alpha, antialias, depth, stencil, premultipliedAlpha and preserveDrawingBuffer all false, highpBits 23 · src/runtime/canvas/sun-gl.ts:4 · Ruling 5 and 12
SUN_GL_FALLBACK "ungraded" · src/runtime/canvas/sun-gl.ts:6 · Ruling 6 and 12
PARALLEL extension KHR_parallel_shader_compile, done 0x91b1; NO_BITS 0 · src/runtime/canvas/sun-gl.ts:8 · Ruling 6 and 12
F64_ZERO_LN is -1075 times the natural log of 2 · src/runtime/canvas/sun-gl.ts:22 · Ruling 5 and 12
highp missing uses NO_BITS · src/runtime/canvas/sun-gl.ts:77 · Ruling 6
unpack alignment is 1 · src/runtime/canvas/sun-gl.ts:101
viewport origin is 0,0 when the canvas is resized · src/runtime/canvas/sun-gl.ts:122
art texture is mip 0 on unit 0; the mask is unit 1, mip 0, border 0 · src/runtime/canvas/sun-gl.ts:125 and :126 and :127 · Ruling 3 and 7
sky uniform is 1 when on, else 0 · src/runtime/canvas/sun-gl.ts:129 · Ruling 12
one full-screen triangle, drawArrays from 0 for 3 vertices · src/runtime/canvas/sun-gl.ts:130 · Ruling 3
shader source is GLSL ES 3.00 with precision highp float and highp int; the chain constants are baked from sun.ts when the module loads · src/runtime/canvas/sun-gl.ts:23 · Ruling 5
NO_STAND empty list · src/runtime/render/sun.ts:26 · Ruling 9 and 12
sunTop's stand argument defaults to a fresh Set when the caller passes none · src/runtime/render/sun.ts:61 · Ruling 9
the passed set is cleared before it is refilled · src/runtime/render/sun.ts:67 · Ruling 9
a missing stand list is NO_STAND · src/runtime/render/sun.ts:68 · Ruling 9
sun true in Test and exported games · tools/play-stage/page.ts:53 · Ruling 1
page passes console.warn as HostEnv.warn · tools/play-stage/page.ts:36 · Ruling 6
canvas2d.ts re-exports the GPU pass (one line plus its comment) · src/runtime/canvas/canvas2d.ts · Ruling 10
the law-test allow-list adds runtime/canvas/sun-gl.ts and nothing else · tests/runtime/canvas/canvas2d.test.ts · Ruling 10

## Helpers & self-review
- Review agent: read-only check of the nine blobs, the file list, body.ts, no read-back in raf-driver.ts or sun-gl.ts, every ?? in src and tools, Ruling 12 names, Rule 8, and the 395-line count. All passed. Every ?? in src and tools is SUN_DEFAULT, null, NO_WARN, the art backend, a cached hit, null lights, NO_BITS or NO_STAND. It listed the extra numeric literals named above. No source change.
- Rule 8 scan of the committed diff from the base: findings 0, exit 0.
- Green runner: npm ci then npm run green. Exit 0, 1353 pass, 0 fail. Gate lines as above.
- Tools tsc: the three known base errors only.
- Plant runner: the sets listed above, stopping if a set left the tree different from the nine counted files. Each printed its caught line and restored.
- Smoke runner: the 25 smokes, each solo, then the three that the rewritten checkpoint had blocked, once more on this tree and once on the base. Kit smoke last, shots saved under this hand-back. Shot and project files the smokes wrote under older hand-back folders were restored or removed and are not in the commit.
- Review agent (hand-back): read-only check of this folder before the hand-back commit. Sections, shas, blobs, path gate 0 hits, the 12 shots including the HUD on/off pair, Decisions, and the 395-line count all passed. No source change.
- Self-review: Acceptance blobs and 395 lines done; green 1353/0 done; U4 lines done; tools tsc is the three base errors and root tsc is none done; plants as the guide lists done; 25 smokes and the kit smoke, including both GL checks at each width (0 px off by more than 2 at s 2 and s 1) done; nothing in src/core or src/sim done; no clock, getImageData, putImageData, readPixels or willReadFrequently in raf-driver.ts or sun-gl.ts done; body.ts blob unchanged done; page not published done. QA checklist: G1 the shipped test is the kit file verbatim and plants caught done; G2 typecheck exit 0 done; G3 no new phase write done; G4 no interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 395 lines, each file under its cap done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.

## Next step
The phone rows and the three Open CEO questions are CoS's to raise. This step does not publish the trial page.
