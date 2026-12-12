# Hand-back step-f3c-b2t r5

Step file: docs/maker/steps/step-f3c-b2t.md
Base commit: 77e2b773708497203857cae55c4f54c2401847e2
Head commit: c728e84c8326dd262c3c7280ffe19e8c1877185b
Tree: a1e64814f6e1b8bd4a68921423a50220dec0e307
Branch: step/step-f3c-b2t-r5-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

This hand-back is the commit after the code head. The code head is the parent. Its counted files are F3c-b2 r5's (the nine blobs below the trial pair) plus these two trial files. tests/FLOOR stays 1352.

## Changed files
A	tools/f3c-b-trial/build.ts
A	tools/f3c-b-trial/trial.ts

## Green
Code head c728e84c8326dd262c3c7280ffe19e8c1877185b, tree a1e64814f6e1b8bd4a68921423a50220dec0e307.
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
check:diff: exit 0 (findings: 0, base 2378d799)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.
tsc -p tools/tsconfig.json: no error in tools/f3c-b-trial. The three known base errors stay (tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053). Root tsc is the typecheck above.
Rule 8 scan: rule-8 findings: 0.

## Size
31 + 253 = 284 counted lines against the step base. Limit 296. Hard gate 400. Under both. No wrap, split or join.

## Blobs
tools/f3c-b-trial/build.ts 954e9090a04c96e5656a3bc25d4169238de32140
tools/f3c-b-trial/trial.ts 767157d673929550d5bb2260be1de39ba468575a
tests/FLOOR stays 1352. Nothing else changed against the base.
The F3c-b2 r5 counted blobs are unchanged: canvas2d.ts 75645cfa04605d1c2ac7a9bcebcc7ea5156ad71d, sun-gl.ts e09c0560dbf652c1e1957a8017c29c94d425b992, raf-driver.ts 2cc49e63addbb484a701b2aa976acbcf33a81795, render/index.ts db7f5437a91ce4bbfd5a4ddbb5a22b7fe08c1ec8, sun.ts 1afc4f6932587b1f7a77b6ce07d0dd2cf1126e32, FLOOR cdd1bbd776e8d8e26a28f35b4612e5309ebb6ce4, canvas2d.test.ts 98318490ae6503705c2eac71f05668891d46b57d, sun-driver.test.ts 886fe694e1eb228c41674c32a5216edb91ee3d54, page.ts e59bd44e262bba09ff37ab5bfff8f4a37f483a99. tools/art-bake/body.ts stays 4977e22cad7ab3a146442c6eca93aadbef3cdef6.

## Trial build
node tools/f3c-b-trial/build.ts exited 0 on the clean code commit (a dirty checkout is refused before any write). trial.json names commit c728e84c8326dd262c3c7280ffe19e8c1877185b and page tools/play-stage (dev build), and lists trial.js, table.js and index.html. The built page is 145 files. index.html carries the trial script tag once, before the page module. The page was not published.

## Trial page
PROXY ONLY: headless desktop Chrome, SwiftShader GL (software GPU), not a phone. The phone row decides. Not tuned. Every row has at least 600 frames. GPU allocs are 0 on every row except the ?cell=48 zoom row, which grew by 2 and is not gated. The look-off rows and the plain rows print the same cpu probe p50 (0.6 ms).

=== plain at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 4.7 in a 5.2 ms frame, vs 0.0 in a 0.5 ms frame, fs 0.0 in a 0.5 ms frame, link 0.1 in a 0.7 ms frame, wait 0.0 in a 0.5 ms frame, wait 0.0 in a 0.2 ms frame, check 1.2 in a 1.6 ms frame, alloc 0.0 in a 1.9 ms frame, warm 0.1 in a 0.7 ms frame, settle 0.0 in a 0.5 ms frame, settle 0.0 in a 0.2 ms frame; context 4.7 ms in a 5.2 ms frame (accepted, the first Test open in a page only); worst other setup frame 1.9 ms PASS; first graded frame 5.4 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 4.7 p95 5.1 max 9.5 | look p95 4.2 (upload 0.5, draw 0.1, composite 3.8; 407 graded, 194 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target missed | PASS
pan 600 | frame p50 4.5 p95 5.1 max 15.0 | look p95 4.1 (upload 0.5, draw 0.0, composite 3.8; 428 graded, 172 reused) | GPU p95 n/a | over 8 ms 3 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target missed | PASS
zoom 600 | frame p50 2.1 p95 3.2 max 4.7 | look p95 2.7 (upload 0.3, draw 0.0, composite 2.4; 321 graded, 279 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.3 over 33, other frames p95 3.1 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.7 | dropped 2 (0.3%) @60Hz 2 | hitches 0 | 1.3 MB | 4 ms target met | PASS
floor 600 | frame p50 3.0 p95 4.3 max 9.7 | look p95 3.5 (upload 0.4, draw 0.1, composite 3.2; 430 graded, 170 reused) | GPU p95 n/a | over 8 ms 4 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target missed | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 183 | GL setup calls 0 (none) | 183 graded + 0 reused of 183 drawn | frame p95 2.7 max 6.8 (its rAF callbacks) | PASS
context lost: no
errors: 0
=== ?cap=60 at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.8 in a 4.4 ms frame, vs 0.0 in a 0.6 ms frame, fs 0.0 in a 0.8 ms frame, link 0.0 in a 1.2 ms frame, wait 0.0 in a 0.7 ms frame, wait 0.0 in a 0.3 ms frame, check 0.4 in a 1.5 ms frame, alloc 0.0 in a 2.4 ms frame, warm 0.0 in a 0.7 ms frame, settle 0.0 in a 0.4 ms frame; context 3.8 ms in a 4.4 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.4 ms PASS; first graded frame 3.5 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 4.8 p95 7.0 max 16.1 | look p95 6.1 (upload 0.5, draw 0.1, composite 5.7; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 6 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target missed | PASS
pan 600 | frame p50 4.5 p95 6.6 max 7.8 | look p95 5.8 (upload 0.4, draw 0.1, composite 5.5; 429 graded, 171 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target missed | PASS
zoom 601 | frame p50 2.1 p95 3.8 max 9.4 | look p95 3.5 (upload 0.3, draw 0.1, composite 3.2; 314 graded, 287 reused) | GPU p95 n/a | over 8 ms 1 | scale steps p95 3.9 over 33, other frames p95 3.7 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.7 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
floor 600 | frame p50 3.0 p95 4.2 max 6.1 | look p95 3.5 (upload 0.4, draw 0.0, composite 3.2; 430 graded, 170 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target missed | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 183 | GL setup calls 0 (none) | 183 graded + 0 reused of 183 drawn | frame p95 2.7 max 8.7 (its rAF callbacks) | PASS
context lost: no
errors: 0
=== ?cell=48 at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.6 in a 4.3 ms frame, vs 0.0 in a 0.7 ms frame, fs 0.0 in a 0.4 ms frame, link 0.0 in a 0.4 ms frame, wait 0.0 in a 0.6 ms frame, wait 0.0 in a 0.3 ms frame, check 0.7 in a 1.1 ms frame, alloc 0.0 in a 2.2 ms frame, warm 0.1 in a 0.6 ms frame, settle 0.0 in a 0.3 ms frame; context 3.6 ms in a 4.3 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.2 ms PASS; first graded frame 3.3 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 1; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 4.7 p95 5.9 max 9.7 | look p95 5.9 (upload 0.5, draw 0.0, composite 5.5; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 3 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target missed | PASS
pan 600 | frame p50 4.6 p95 7.0 max 11.9 | look p95 6.1 (upload 0.5, draw 0.1, composite 5.8; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 4 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target missed | PASS
zoom 601 | frame p50 2.6 p95 8.1 max 28.5 | look p95 12.8 (upload 1.2, draw 0.1, composite 11.4; 317 graded, 284 reused) | GPU p95 n/a | over 8 ms 32 | scale steps p95 21.3 over 33, other frames p95 8.1 | GPU allocs 2 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | PASS
floor 600 | frame p50 13.9 p95 19.4 max 24.0 | look p95 18.7 (upload 1.8, draw 0.1, composite 17.5; 417 graded, 183 reused) | GPU p95 n/a | over 8 ms 416 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 3 (0.5%) @60Hz 3 | hitches 2 | 4.2 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 180 | GL setup calls 0 (none) | 180 graded + 0 reused of 180 drawn | frame p95 18.1 max 26.4 (its rAF callbacks) | PASS
context lost: no
errors: 0
=== ?look=off at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): none seen; context 0.0 ms in a 0.0 ms frame (accepted, the first Test open in a page only); worst other setup frame 0.0 ms PASS; first graded frame 0.0 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.7 p95 0.9 max 2.0 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
pan 600 | frame p50 0.7 p95 0.9 max 1.6 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 185 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 1 (0.2%) @60Hz 1 | hitches 0 | 0.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 0.8 max 1.1 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 211 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.9 over 33, other frames p95 0.8 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
floor 600 | frame p50 0.6 p95 0.8 max 1.3 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 183 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.1 MB | 4 ms target met | PASS
GL vs the JS reference: n/a (look off)
Test open 2 (a second driver in this page, as the maker's next Test makes) 181 | GL setup calls 0 (none) | 0 graded + 0 reused of 181 drawn | frame p95 0.3 max 2.0 (its rAF callbacks) | PASS
context lost: no
errors: 0
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 r5 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.4 in a 4.1 ms frame, vs 0.0 in a 0.6 ms frame, fs 0.0 in a 0.4 ms frame, link 0.0 in a 0.4 ms frame, wait 0.0 in a 0.4 ms frame, wait 0.0 in a 0.4 ms frame, check 1.9 in a 2.5 ms frame, alloc 0.0 in a 2.2 ms frame, warm 0.0 in a 0.5 ms frame, settle 0.0 in a 2.2 ms frame; context 3.4 ms in a 4.1 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.5 ms PASS; first graded frame 8.2 ms FAIL; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 6.3 p95 7.7 max 9.9 | look p95 6.7 (upload 0.6, draw 0.1, composite 6.2; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 18 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.0 MB | 4 ms target missed | PASS
pan 600 | frame p50 6.2 p95 7.7 max 15.6 | look p95 7.1 (upload 0.5, draw 0.1, composite 6.6; 428 graded, 172 reused) | GPU p95 n/a | over 8 ms 24 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.0 MB | 4 ms target missed | PASS
zoom 601 | frame p50 4.0 p95 9.9 max 17.1 | look p95 10.2 (upload 0.7, draw 0.1, composite 9.6; 315 graded, 286 reused) | GPU p95 n/a | over 8 ms 53 | scale steps p95 10.6 over 33, other frames p95 9.8 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | FAIL
floor 600 | frame p50 14.0 p95 20.6 max 26.1 | look p95 19.6 (upload 1.4, draw 0.1, composite 18.3; 444 graded, 156 reused) | GPU p95 n/a | over 8 ms 443 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.6 | dropped 18 (3.0%) @60Hz 18 | hitches 5 | 4.2 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 179 | GL setup calls 0 (none) | 179 graded + 0 reused of 179 drawn | frame p95 17.2 max 28.8 (its rAF callbacks) | PASS
context lost: no
errors: 0
=== plain at 360x800 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 360x620 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 4.1 in a 4.6 ms frame, vs 0.0 in a 0.5 ms frame, fs 0.0 in a 0.5 ms frame, link 0.0 in a 0.5 ms frame, wait 0.1 in a 0.5 ms frame, wait 0.0 in a 0.2 ms frame, check 0.6 in a 1.1 ms frame, alloc 0.0 in a 2.0 ms frame, warm 0.0 in a 0.4 ms frame, settle 0.1 in a 0.5 ms frame; context 4.1 ms in a 4.6 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.0 ms PASS; first graded frame 3.0 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 4.0 p95 4.7 max 8.6 | look p95 4.0 (upload 0.4, draw 0.1, composite 3.7; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
pan 600 | frame p50 4.0 p95 6.0 max 8.6 | look p95 5.0 (upload 0.5, draw 0.1, composite 4.6; 422 graded, 178 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
zoom 600 | frame p50 1.8 p95 3.1 max 6.2 | look p95 2.7 (upload 0.3, draw 0.1, composite 2.5; 318 graded, 282 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.8 over 33, other frames p95 3.1 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 1 (0.2%) @60Hz 1 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 2.7 p95 4.1 max 6.1 | look p95 3.4 (upload 0.4, draw 0.1, composite 3.1; 431 graded, 169 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target missed | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 180 | GL setup calls 0 (none) | 180 graded + 0 reused of 180 drawn | frame p95 3.2 max 12.4 (its rAF callbacks) | PASS
context lost: no
errors: 0
rows PASS 21 of 24. Every row has at least 600 frames. The three FAILs are on the walked sets, software GL, not tuned: ?cell=48 floor (frame p95 19.4), ?cell=48&kx=3 zoom (frame p95 9.9) and ?cell=48&kx=3 floor (frame p95 20.6, dropped 3.0%). GPU allocs 2 on the ?cell=48 zoom row only, and that row is not gated.
GL vs the JS reference lines with 0 px off by more than 2: 5 of 5 (worst channel delta 0, except ?cell=48&kx=3 worst 1, which is not more than 2). The look=off set prints n/a.
Test open 2 PASS: 6 of 6 (the look=off set has no graded frame, and the row still PASSes).
worst other setup frame PASS: 6 of 6. first graded frame PASS: 5 of 6 (the ?cell=48&kx=3 first graded frame is 8.2 ms FAIL). No context loss. Page errors: 0.

## Decisions
No deviation. The two files are the guide's blobs. Nothing published. No new dependency. tests/FLOOR stays 1352. No pre-row floor frame.
GATE { p95Ms: 8.3, droppedPct: 1, mb: 8 } · tools/f3c-b-trial/trial.ts:11 · Ruling 8
SETUP_MS { target: 4, backstop: 8 } · tools/f3c-b-trial/trial.ts:11 · Ruling 4 (worst other setup frame and the first graded frame are PASS at the backstop; the context frame is reported, not gated; the 4 ms target is printed per row, not gated)
HITCH_X 2 · tools/f3c-b-trial/trial.ts:11 · Ruling 2
HZ60_MS 1000/60 · tools/f3c-b-trial/trial.ts:11 · Ruling 2
UNSEEN 0 · tools/f3c-b-trial/trial.ts:11 · Law 12
S_MIN 1 · tools/f3c-b-trial/trial.ts:11 · Law 12
PAN_SPAN 0.5 · tools/f3c-b-trial/trial.ts:11 · Ruling 5
VIEW_ART { w: 160, h: 112 } · tools/f3c-b-trial/trial.ts:11 · Ruling 5
SETTLE 5 · tools/f3c-b-trial/trial.ts:11 · Ruling 5
ZOOM_TOP 6 · tools/f3c-b-trial/trial.ts:11 · Ruling 5
ZOOM_MS 300 · tools/f3c-b-trial/trial.ts:11 · Ruling 5
PAN_MS 3000 · tools/f3c-b-trial/trial.ts:11 · Ruling 5
MB 2^20 · tools/f3c-b-trial/trial.ts:11 · Ruling 8
IDLE_MS 1000 · tools/f3c-b-trial/trial.ts:11 · Ruling 2 (the idle panel and the one-frame check wait)
AGAIN_MS 3000 · tools/f3c-b-trial/trial.ts:11 · Ruling 5b
OFF_BY 2 · tools/f3c-b-trial/trial.ts:11 · Ruling 7
NS 1e6 · tools/f3c-b-trial/trial.ts:11 · Ruling 3 (GPU nanoseconds to milliseconds)
PROBE_N 200000 · tools/f3c-b-trial/trial.ts:11 · Ruling 5a (the fixed CPU clock probe)
CONDS still 10000, pan 6000, zoom 10000, floor 6000 · tools/f3c-b-trial/trial.ts:12 · Ruling 5
PAST is ?cell or ?kx set · tools/f3c-b-trial/trial.ts:17 · Ruling 5a (GPU allocs printed, not gated)
CELL Number of ?cell, 0 when absent (the project's cell) · tools/f3c-b-trial/trial.ts:17 · Ruling 5
KX Number of ?kx, 0 when absent (kx is then measured) · tools/f3c-b-trial/trial.ts:17 · Ruling 5
CAP is ?cap=60; OFF is ?look=off · tools/f3c-b-trial/trial.ts:17 · Rulings 5 and 6
getSyncParameter before a warm stage is wait, and after warm is settle · tools/f3c-b-trial/trial.ts:53 · Ruling 4
a 1x1 draw (vp === 1) is the warm stage, not a graded frame · tools/f3c-b-trial/trial.ts:67 · Ruling 4
the timer extension missing is null (gl.gpu ?? null) · tools/f3c-b-trial/trial.ts:72 · Ruling 3
cap slack is 1 ms under HZ60_MS · tools/f3c-b-trial/trial.ts:116 · Ruling 5
the first recorded gap is 0 when there is no previous timestamp · tools/f3c-b-trial/trial.ts:121 · Ruling 2
the panel median uses the gaps after that first sample · tools/f3c-b-trial/trial.ts:241 · Ruling 2
the drop count uses the gaps after that first sample · tools/f3c-b-trial/trial.ts:155 · Ruling 2
a row passes when GPU allocs during the row are 0, or PAST · tools/f3c-b-trial/trial.ts:156 · Ruling 8
ends() ready is true once a row has started · tools/f3c-b-trial/trial.ts:166 · Ruling 5
FLOOR 600, CAP_MS 30000 and DROP { panel: 1.5, hz60: 25 } are F3c-T's table.ts, not redefined here · Ruling 5 and Ruling 2
the zoom walk is a round trip: modulus and mirror use 2 times (hi - lo), and the modulus floor is S_MIN when the span is 0 · tools/f3c-b-trial/trial.ts:171 · Ruling 5
no floor frame is drawn before the rows · Ruling 5a (the r4 pre-row touch is gone)
the settle poll is 200 ms · tools/f3c-b-trial/trial.ts:229 · Ruling 5
play zoom is at least 1 (Math.max(1, ...)), the same floor as S_MIN, written as a literal; the camera starts at x 0, y 0, follow null · tools/f3c-b-trial/trial.ts:235 · Ruling 5
the GL check compares channels 0, 1 and 2 (not alpha) and flips the GL row (readPixels origin) · tools/f3c-b-trial/trial.ts:197 · Ruling 7
Test open 2 passes when setup calls and allocs did not grow, and (look off, or every drawn frame is graded or reused and at least one was graded) · tools/f3c-b-trial/trial.ts:216 · Ruling 5b
the second driver is off screen (left -200vw) at the board's backing px per CSS px · tools/f3c-b-trial/trial.ts:205 · Ruling 5b
the table overlay is the guide's fixed pre (padding 8, 11px monospace, z-index 9) · tools/f3c-b-trial/trial.ts:249
TRIAL and TAG · tools/f3c-b-trial/build.ts:7 · Ruling 1
build() root defaults to ROOT · tools/f3c-b-trial/build.ts:8
play() is called with dev true · tools/f3c-b-trial/build.ts:9 · Ruling 1
toJs is called with an empty rewrite · tools/f3c-b-trial/build.ts:12
trial.json uses a null replacer and indent 2 · tools/f3c-b-trial/build.ts:19
refuse runs before any write · tools/f3c-b-trial/build.ts:25
the CLI commit is asked ?? head (HEAD when omitted) · tools/f3c-b-trial/build.ts:30 · Law 12
Every ?? in the two files is UNSEEN, S_MIN, head, or null. No bare literal default.

## Helpers & self-review
- Review agent (scope, blobs, Law 12): read-only check of the code commit against the guide's diff and Rulings 1-10. Blobs match, 31 and 253 lines, only the two adds, FLOOR 1352 unchanged, every ?? is UNSEEN, S_MIN, head or null, the pre-row floor frame is absent, fence stages and Test open 2 are present, PAST skips the alloc gate. No source change.
- Cross-check agent (GL stages and the build): read-only. Stage tags match sun-gl.ts (context, vs then fs, link, wait then settle on getSyncParameter, check, alloc, warm on the 1x1 draw). Test open 2 disposes the page driver and makes a second driver with sun on. build calls play with dev true and refuse runs before any write. No mismatch. No source change.
- npm ci then npm run green: exit 0, pass 1352 fail 0, and the gate lines above.
- Rule 8 scan script, from the step base: rule-8 findings 0, exit 0.
- tools tsc: no line in tools/f3c-b-trial; the three known base errors only.
- One-off headless runner (not a committed file): six sets, software-GL Chrome. A first pass polled the page on the animation clock, which shared frames with Test and printed a 0 ms panel; that pass is not the table above. The quoted table is the rerun, which waits without touching that clock. The page was not edited.
- Self-review: Acceptance blobs and nothing else changed done; FLOOR 1352 done; green 1352/0 done; check:diff 0 done; Rule 8 0 done; eslint clean done; no tsc error in tools/f3c-b-trial done; the build writes trial.json with the code commit done; headless tables printed done; every row at least 600 frames done (24 of 24); GL check 0 px off by more than 2 on the five look-on sets (kx worst 1 is not more than 2), n/a with the look off, done; Test open 2 PASS on all six sets done; no page error done. The three row FAILs and the one first-graded FAIL are this software GPU, reported, not tuned. Must NOT: no edit outside the two files done; no src, tests, play-stage, f3c-trial, docs, kit, package.json or lockfile done; no dependency done; page not published done. QA checklist: G1 no shipped test and FLOOR unchanged done; G2 typecheck exit 0 done; G3 check:state OK done; G4 no interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 284 lines, under the 296 limit done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.

## Next step
None. The merge waits on the CEO's phone rows. This chat does not publish the page.
