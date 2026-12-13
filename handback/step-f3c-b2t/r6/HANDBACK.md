# Hand-back step-f3c-b2t r6

Step file: docs/maker/steps/step-f3c-b2t.md
Base commit: 313780072d2ffb5e53764b8b89e306d352888fc7
Head commit: e94e16c9c0b05180f25648a2f778f0e171a724f3
Tree: 5c9b86df42359b6b91f2c626056e104a128f7630
Branch: step/step-f3c-b2t-r6-chatA
PR: opened by Chief of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
A	tools/f3c-b-trial/build.ts
A	tools/f3c-b-trial/trial.ts
M	tools/play-stage/page.ts

## Green
Code head e94e16c9c0b05180f25648a2f778f0e171a724f3, tree 5c9b86df42359b6b91f2c626056e104a128f7630.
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
tsc -p tools/tsconfig.json: exit 2. The only errors are the three already on the base: tools/effect-designer/page.ts(101,28) TS18047, tools/maker/home.ts(194,221) TS7053, tools/maker/home.ts(194,266) TS7053. None in tools/f3c-b-trial or tools/play-stage.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Size
Counted 315 of limit 327 (400 is the hard gate). build.ts +31 −0, trial.ts +282 −0, page.ts +1 −1. Diff stat: 3 files changed, 314 insertions(+), 1 deletion(-).

## Blobs
tools/f3c-b-trial/build.ts 954e9090a04c96e5656a3bc25d4169238de32140
tools/f3c-b-trial/trial.ts e27075672d2702849dab3478df78b0829e21b1a3
tools/play-stage/page.ts c341ec66bef3e62a97d80ccde64f1244fe5b2017
These match the guide Files table. page.ts changes only its existing dev-only line (page.ts:105), which gains __load. No new if (DEV).
Unchanged: tools/art-bake/body.ts 4977e22cad7ab3a146442c6eca93aadbef3cdef6. tests/FLOOR blob 4422c3ed26a1f93be30fa02e8af715916f7baceb, contents 1355.
Base counted files, unchanged, the F3c-b2s trial blobs: src/runtime/canvas/sun-gl.ts 3e655835bf286ac32badb742d7aad05a3bdcd5b6, src/runtime/host/raf-driver.ts a3f643def9a67a70499087fb9f90b4b9671ccd13, src/runtime/render/sun.ts 8f4780016fe93abd1ade6ea1b432521755715f59, tests/runtime/render/sun-driver.test.ts 2d79fd99585fb21ee59a02628e0e297e2b0d3816, tests/FLOOR as above.

## Trial build
node tools/f3c-b-trial/build.ts writes trial.json naming the code head. Not published. CoS publishes after the CEO's typed OK, from this step's builder head. This build's trial.json names the code head, not the hand-back tip.
commit e94e16c9c0b05180f25648a2f778f0e171a724f3
page: tools/play-stage (dev build)
tools/f3c-b-trial/trial.js sha256 55fb72ffabff1b746c5a5b6addc9084ccf67bfdb01766094b2315967b41e35d9
tools/f3c-trial/table.js sha256 67ffb3fa42e1d5c1c66ce4d1282872eae4dc9fb85952829162e3f7f7049e9b85
index.html sha256 378fcce7917a561600ac51620bb10e0543a9d24b6fc9aea8c78e642a61fecb35

## Headless table (proxy only)
This runner is software GL, not the CEO's phones. Do not retune the page from it. The floor pan at a large art view is the CEO's fix-later.
Hard gates met: every row at least 600 frames, GL check 0 px off by more than 2 on 6 of 6 look-on sets (look-off prints n/a), Test open 2 PASS 7 of 7, first-frame line PASS 7 of 7, page errors 0, context lost no. Panel 16.7 ms (60 Hz) on every set.
Row gate PASS 24 of 28. The four FAILs are ?cell=48 zoom and floor, and ?cell=48&kx=3 zoom and floor (large art view). First graded frame FAIL on plain (8.4 ms) and on ?cell=48&kx=3 (8.3 ms); PASS on the other five. That check is the first graded frame, not the first-frame line.
V2 plant, not committed, source restored to e27075672d2702849dab3478df78b0829e21b1a3: the seat moved to after the first drawn frame's scale is read prints FAIL. Caught 1 of 1.
first drawn frame at s 12, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) FAIL; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)

```
=== plain at 390x844 dpr 3 (46.6s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 3 · board 1170x1992 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.9 in a 5.1 ms frame, vs 0.0 in a 0.4 ms frame, fs 0.1 in a 0.4 ms frame, link 0.0 in a 0.5 ms frame, wait 0.0 in a 0.4 ms frame, wait 0.0 in a 0.4 ms frame, check 1.2 in a 1.9 ms frame, size 0.0 in a 2.2 ms frame, art 0.0 in a 0.6 ms frame, mask 0.0 in a 0.4 ms frame, upload 0.7 in a 1.2 ms frame, warm 0.0 in a 0.5 ms frame, back 1.7 in a 2.2 ms frame, settle 0.0 in a 0.3 ms frame; context 3.9 ms in a 5.1 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.2 ms PASS; first graded frame 8.4 ms FAIL; worst undrawn frame before it (the context's aside) 2.2 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.7 p95 5.4 max 7.2 | look p95 4.6 (upload 0.5, draw 0.0, composite 4.2; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.9 p95 5.7 max 19.0 | look p95 4.9 (upload 0.4, draw 0.0, composite 4.6; 424 graded, 176 reused) | GPU p95 n/a | over 8 ms 4 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 1 (0.2%) @60Hz 1 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
zoom 600 | frame p50 2.4 p95 3.2 max 4.2 | look p95 2.5 (upload 0.3, draw 0.1, composite 2.3; 383 graded, 217 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.1 over 33, other graded frames p95 3.4 over 21, reused frames p95 3.2 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 3.0 p95 3.7 max 6.7 | look p95 3.1 (upload 0.4, draw 0.0, composite 2.8; 424 graded, 176 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 183 | GL setup calls 0 (none) | 92 graded + 91 reused of 183 drawn | frame p95 3.2 max 10.4 (its rAF callbacks; look p95 2.9: upload 0.3, draw 0.1, composite 2.7; blit p95 0.1; the rest p95 0.4) | PASS
context lost: no

=== ?cap=60 at 390x844 dpr 3 (46.6s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 3 · board 1170x1992 s 7 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.7 in a 4.5 ms frame, vs 0.0 in a 0.4 ms frame, fs 0.0 in a 0.4 ms frame, link 0.0 in a 0.5 ms frame, wait 0.0 in a 0.5 ms frame, wait 0.0 in a 0.3 ms frame, check 1.1 in a 1.5 ms frame, size 0.0 in a 2.5 ms frame, art 0.0 in a 0.5 ms frame, mask 0.0 in a 0.4 ms frame, upload 0.3 in a 0.9 ms frame, warm 0.0 in a 0.6 ms frame, back 1.9 in a 2.4 ms frame, settle 0.0 in a 0.3 ms frame; context 3.7 ms in a 4.5 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.5 ms PASS; first graded frame 6.0 ms PASS; worst undrawn frame before it (the context's aside) 2.5 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.7 p95 4.8 max 9.0 | look p95 4.2 (upload 0.4, draw 0.0, composite 3.8; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.7 p95 5.4 max 7.8 | look p95 4.7 (upload 0.4, draw 0.1, composite 4.4; 424 graded, 176 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
zoom 601 | frame p50 2.2 p95 3.7 max 4.5 | look p95 3.2 (upload 0.3, draw 0.0, composite 3.0; 316 graded, 285 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 4.1 over 33, other graded frames p95 3.4 over 15, reused frames p95 3.7 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 2.9 p95 3.7 max 5.8 | look p95 3.1 (upload 0.4, draw 0.1, composite 2.8; 423 graded, 177 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 92 graded + 90 reused of 182 drawn | frame p95 3.4 max 13.1 (its rAF callbacks; look p95 4.1: upload 0.3, draw 0.1, composite 3.8; blit p95 0.1; the rest p95 0.5) | PASS
context lost: no

=== ?cell=48 at 390x844 dpr 3 (47.0s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 3 · board 1170x1992 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 4.0 in a 5.9 ms frame, vs 0.0 in a 0.5 ms frame, fs 0.0 in a 0.5 ms frame, link 0.1 in a 0.6 ms frame, wait 0.0 in a 0.4 ms frame, wait 0.0 in a 0.3 ms frame, check 0.4 in a 1.0 ms frame, size 0.0 in a 1.6 ms frame, art 0.0 in a 0.5 ms frame, mask 0.0 in a 0.6 ms frame, upload 0.4 in a 0.9 ms frame, warm 0.0 in a 0.7 ms frame, back 1.2 in a 2.6 ms frame, settle 0.0 in a 0.4 ms frame; context 4.0 ms in a 5.9 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.6 ms PASS; first graded frame 5.7 ms PASS; worst undrawn frame before it (the context's aside) 2.6 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.9 p95 5.9 max 82.8 | look p95 4.9 (upload 0.5, draw 0.1, composite 4.5; 408 graded, 192 reused) | GPU p95 n/a | over 8 ms 4 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.1 | cpu probe p50 0.6 | dropped 2 (0.3%) @60Hz 2 | hitches 2 | 0.8 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.6 p95 4.0 max 5.9 | look p95 3.2 (upload 0.4, draw 0.0, composite 2.9; 430 graded, 170 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.1 | cpu probe p50 0.6 | dropped 1 (0.2%) @60Hz 1 | hitches 1 | 0.8 MB | 4 ms target met | PASS
zoom 600 | frame p50 2.5 p95 9.1 max 20.0 | look p95 8.5 (upload 0.8, draw 0.1, composite 7.8; 375 graded, 212 reused) | GPU p95 n/a | over 8 ms 40 | scale steps p95 9.7 over 33, other graded frames p95 9.4 over 20, reused frames p95 9.0 | GPU allocs 2 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | FAIL
floor 600 | frame p50 13.8 p95 18.5 max 23.5 | look p95 18.5 (upload 1.5, draw 0.1, composite 17.1; 438 graded, 162 reused) | GPU p95 n/a | over 8 ms 438 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.3 | cpu probe p50 0.6 | dropped 7 (1.2%) @60Hz 7 | hitches 2 | 4.2 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 115 graded + 67 reused of 182 drawn | frame p95 6.1 max 14.0 (its rAF callbacks; look p95 6.0: upload 0.6, draw 0.1, composite 5.3; blit p95 0.2; the rest p95 0.7) | PASS
context lost: no

=== ?look=off at 390x844 dpr 3 (46.6s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 3 · board 1170x1992 s 7 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): none seen; context 0.0 ms in a 0.0 ms frame (accepted, the first Test open in a page only); worst other setup frame 0.0 ms PASS; first graded frame 0.0 ms PASS; worst undrawn frame before it (the context's aside) 0.0 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.8 p95 1.2 max 1.9 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 195 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
pan 600 | frame p50 0.7 p95 0.9 max 2.4 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 179 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 0.8 max 1.8 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 277 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.8 over 33, other graded frames p95 n/a over 0, reused frames p95 0.8 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
floor 600 | frame p50 0.7 p95 0.8 max 1.9 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 179 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
GL vs the JS reference: n/a (look off)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 180 | GL setup calls 0 (none) | 0 graded + 89 reused of 180 drawn | frame p95 0.5 max 7.3 (its rAF callbacks; look p95 n/a: upload n/a, draw n/a, composite n/a; blit p95 0.2; the rest p95 0.3) | PASS
context lost: no

=== ?cell=48&kx=3 at 1170x2160 dpr 1 (46.6s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.9 in a 4.7 ms frame, vs 0.0 in a 0.6 ms frame, fs 0.1 in a 0.5 ms frame, link 0.0 in a 0.7 ms frame, wait 0.0 in a 0.6 ms frame, wait 0.0 in a 0.3 ms frame, check 0.4 in a 0.8 ms frame, size 0.0 in a 4.8 ms frame, art 0.0 in a 0.6 ms frame, mask 0.0 in a 0.5 ms frame, upload 2.2 in a 2.8 ms frame, warm 0.1 in a 0.6 ms frame, back 4.1 in a 4.4 ms frame, settle 0.0 in a 0.4 ms frame; context 3.9 ms in a 4.7 ms frame (accepted, the first Test open in a page only); worst other setup frame 4.8 ms PASS; first graded frame 8.3 ms FAIL; worst undrawn frame before it (the context's aside) 4.8 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 6.3 p95 7.6 max 10.3 | look p95 7.0 (upload 0.6, draw 0.1, composite 6.5; 407 graded, 194 reused) | GPU p95 n/a | over 8 ms 15 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.2 | cpu probe p50 0.7 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | PASS
pan 600 | frame p50 6.3 p95 7.8 max 9.9 | look p95 7.2 (upload 0.6, draw 0.1, composite 6.7; 420 graded, 180 reused) | GPU p95 n/a | over 8 ms 23 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | PASS
zoom 601 | frame p50 4.3 p95 9.6 max 17.0 | look p95 10.1 (upload 0.7, draw 0.1, composite 9.4; 318 graded, 283 reused) | GPU p95 n/a | over 8 ms 50 | scale steps p95 11.6 over 33, other graded frames p95 17.0 over 17, reused frames p95 9.6 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | FAIL
floor 600 | frame p50 13.9 p95 16.4 max 28.2 | look p95 16.3 (upload 1.5, draw 0.1, composite 15.0; 423 graded, 177 reused) | GPU p95 n/a | over 8 ms 422 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | blit p95 0.3 | cpu probe p50 0.6 | dropped 4 (0.7%) @60Hz 4 | hitches 2 | 4.2 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 181 | GL setup calls 0 (none) | 115 graded + 66 reused of 181 drawn | frame p95 5.5 max 14.5 (its rAF callbacks; look p95 5.6: upload 0.5, draw 0.1, composite 5.2; blit p95 0.2; the rest p95 0.6) | PASS
context lost: no

=== plain at 360x800 dpr 3 (46.6s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 3 · board 1080x1860 s 6 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.4 in a 4.3 ms frame, vs 0.0 in a 0.5 ms frame, fs 0.1 in a 0.4 ms frame, link 0.0 in a 0.5 ms frame, wait 0.1 in a 0.6 ms frame, wait 0.0 in a 0.5 ms frame, check 1.0 in a 1.4 ms frame, size 0.0 in a 4.6 ms frame, art 0.0 in a 0.7 ms frame, mask 0.0 in a 0.6 ms frame, upload 0.6 in a 1.0 ms frame, warm 0.0 in a 0.6 ms frame, back 1.2 in a 1.8 ms frame, settle 0.0 in a 1.3 ms frame; context 3.4 ms in a 4.3 ms frame (accepted, the first Test open in a page only); worst other setup frame 4.6 ms PASS; first graded frame 7.4 ms PASS; worst undrawn frame before it (the context's aside) 4.6 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 6, the trial's seat s 6 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 4.0 p95 4.7 max 6.5 | look p95 3.9 (upload 0.4, draw 0.0, composite 3.7; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
pan 600 | frame p50 4.0 p95 4.6 max 6.8 | look p95 3.8 (upload 0.4, draw 0.0, composite 3.5; 427 graded, 173 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
zoom 601 | frame p50 2.0 p95 2.9 max 4.0 | look p95 2.3 (upload 0.3, draw 0.1, composite 2.1; 324 graded, 277 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 2.8 over 33, other graded frames p95 3.2 over 16, reused frames p95 2.9 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 2.7 p95 3.8 max 8.2 | look p95 3.3 (upload 0.4, draw 0.0, composite 3.0; 421 graded, 179 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 6) 182 | GL setup calls 0 (none) | 92 graded + 90 reused of 182 drawn | frame p95 3.6 max 13.4 (its rAF callbacks; look p95 3.3: upload 0.4, draw 0.1, composite 3.0; blit p95 0.2; the rest p95 0.5) | PASS
context lost: no

=== plain at 372x681 dpr 3 (46.6s) errors: 0
F3c-b2 r6 · X11; Linux x86_64 · dpr 3 · board 1116x1503 s 6 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.6 in a 4.8 ms frame, vs 0.0 in a 0.4 ms frame, fs 0.0 in a 0.7 ms frame, link 0.0 in a 0.4 ms frame, wait 0.0 in a 0.7 ms frame, wait 0.0 in a 0.4 ms frame, check 0.4 in a 0.8 ms frame, size 0.0 in a 2.3 ms frame, art 0.0 in a 0.5 ms frame, mask 0.0 in a 0.4 ms frame, upload 0.5 in a 0.8 ms frame, warm 0.0 in a 0.6 ms frame, back 1.2 in a 1.6 ms frame, settle 0.0 in a 0.6 ms frame; context 3.6 ms in a 4.8 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.3 ms PASS; first graded frame 5.3 ms PASS; worst undrawn frame before it (the context's aside) 2.3 ms; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
first drawn frame at s 6, the trial's seat s 6 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.5 p95 5.0 max 8.7 | look p95 4.3 (upload 0.4, draw 0.1, composite 3.9; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 2 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.5 p95 4.4 max 7.6 | look p95 3.8 (upload 0.4, draw 0.1, composite 3.5; 435 graded, 165 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target missed | PASS
zoom 601 | frame p50 1.8 p95 2.8 max 5.9 | look p95 2.2 (upload 0.3, draw 0.0, composite 2.0; 308 graded, 293 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.0 over 33, other graded frames p95 3.3 over 13, reused frames p95 2.8 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target met | PASS
floor 600 | frame p50 2.5 p95 3.4 max 6.5 | look p95 2.7 (upload 0.4, draw 0.0, composite 2.5; 424 graded, 176 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target met | PASS
GL vs the JS reference on this device (125x168 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 6) 182 | GL setup calls 0 (none) | 91 graded + 91 reused of 182 drawn | frame p95 4.4 max 13.0 (its rAF callbacks; look p95 4.6: upload 0.4, draw 0.0, composite 4.2; blit p95 0.2; the rest p95 0.5) | PASS
context lost: no
```

## Decisions
Law 12 names, kept as named defaults (check:diff findings 0). On tools/f3c-b-trial/trial.ts:12: GATE p95Ms 8.3, droppedPct 1, mb 8; SETUP_MS target 4, backstop 8; HITCH_X 2; HZ60_MS 1000/60; UNSEEN 0; S_MIN 1; PAN_SPAN 0.5; VIEW_ART w 160, h 112; SETTLE 5; ZOOM_TOP 6; ZOOM_MS 300; PAN_MS 3000; MB 2**20; IDLE_MS 1000; REGROW_ALLOCS 2; AGAIN_MS 3000; OFF_BY 2; NS 1e6; PROBE_N 200000.
tools/f3c-b-trial/trial.ts:13 CONDS still 10000, pan 6000, zoom 10000, floor 6000.
tools/f3c-b-trial/trial.ts:18 PAST is true when the cell query or the kx query is set.
tools/f3c-b-trial/build.ts:7 TRIAL lists the trial and the shared table; TAG is the trial script element inserted before the page.
Not redefined here: DROP.panel 1.5 and DROP.hz60 25 at tools/f3c-trial/table.ts:4; FLOOR 600 and CAP_MS 30000 at tools/f3c-trial/table.ts:9.
tools/play-stage/page.ts:105 stays the one existing dev-only Object.assign. It now also passes __load. No second if (DEV).

## Helpers & self-review
A read-only helper reviewed rulings 1 to 14 against the three files and reported PASS: the blobs match the Files table, nothing outside those files, no new if (DEV), no Math.random, performance.now only in the trial, check:diff findings 0. The one-line seat helper, the comma expressions and the braceless returns are the guide's own lines, not a size dodge.
Self-review of the restored source: the seat assignment is before the frame callback, and the first drawn scale is read after that callback. The three blobs match the Files table again after the plant was thrown away.
Runner: headless ResizeObserver reports devicePixelContentBoxSize in CSS px, so the runner hides that field and the board is CSS size times devicePixelRatio (1170x1992 s 7 at 390x844 dpr 3; 1080x1860 s 6 at 360; 1116x1503 s 6 at 372x681; 1170x1980 s 7 at 1170x2160 dpr 1). A first wait that polled on animation frames shared the trial's wrapped requestAnimationFrame and printed a 0 ms panel, so every positive gap counted as dropped. The rerun polls on an interval. The panel is 16.7 ms and the table above is that rerun.
V2: moving the seat to just after the callback, but before the first-frame scale was read, still printed PASS at s 7, because the read then saw the seated scale. Moving the seat to after that read printed the FAIL line above (page scale 12, trial seat 7), the same shape as the kit's caught line. The plant was not committed.
Not published. No pull request opened.
