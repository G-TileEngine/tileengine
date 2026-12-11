# Hand-back step-f3c-b2t r4

Step file: docs/maker/steps/step-f3c-b2t.md
Base commit: 973f40815b59abee159939401c6c523078d9a8fa
Head commit: bf33e01cc4fcd30ce5437d1d6cb75af16d02fea8
Tree: 3da8ce412679a63115ed19f8d5c591cb1626f771
Branch: step/step-f3c-b2t-r4-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

This hand-back is the commit after the code head. The code head is the parent.

## Changed files
A	tools/f3c-b-trial/build.ts
A	tools/f3c-b-trial/trial.ts

## Green
Code head bf33e01cc4fcd30ce5437d1d6cb75af16d02fea8, tree 3da8ce412679a63115ed19f8d5c591cb1626f771.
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
tsc -p tools/tsconfig.json: no error in tools/f3c-b-trial. The three known base errors stay (tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053). Root tsc is the typecheck above.
Rule 8 scan: rule-8 findings: 0.

## Size
31 + 233 = 264 counted lines. Limit 276. Hard gate 400. Under both.

## Blobs
tools/f3c-b-trial/build.ts 954e9090a04c96e5656a3bc25d4169238de32140
tools/f3c-b-trial/trial.ts e57dc0aca30005af408ff73401fe891246bcfe91
tests/FLOOR stays 1352. Nothing else changed against the base.

## Trial build
node tools/f3c-b-trial/build.ts exited 0 on the clean code commit (a dirty checkout is refused before any write). trial.json names commit bf33e01cc4fcd30ce5437d1d6cb75af16d02fea8 and page tools/play-stage (dev build), and lists trial.js, table.js and index.html. index.html carries the trial script tag once, before the page module. The page was not published.

## Trial page
PROXY ONLY: headless desktop Chrome, software GL, not a phone. The phone row decides. The first context in a fresh browser is cold (this idle re-run's plain worst setup frame 121.9 ms FAIL, context call 120.1 ms; an earlier batch's first open was 128.5 ms), and the quoted plain rows are that re-run. Later sets in a browser that already had a context printed setup PASS. The quoted plain, ?cell=48 and ?cell=48&kx=3 tables are the idle re-run. ?cap=60, ?look=off and plain at 360 are the first batch. Not tuned. GPU allocs are 0 on every row, including the capped ones. On this proxy the look-off rows and the plain rows print the same cpu probe p50 (0.6 ms).

=== plain at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 120.1 in a 121.9 ms frame, vs 0.0 in a 2.8 ms frame, fs 0.0 in a 0.7 ms frame, link 0.0 in a 0.7 ms frame, check 3.6 in a 4.3 ms frame, alloc 0.0 in a 4.1 ms frame, warm 0.1 in a 2.6 ms frame; worst setup frame 121.9 ms FAIL; 0.0 ms at boot before any frame; parallel compile no; GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.9 p95 2.8 max 5.4 | look p95 2.0 (upload 0.3, draw 0.1, composite 1.6; 404 graded, 191 reused) | GPU p95 3.8 | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
pan 600 | frame p50 0.9 p95 2.8 max 5.0 | look p95 2.1 (upload 0.3, draw 0.0, composite 1.8; 401 graded, 183 reused) | GPU p95 3.9 | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 1.2 max 4.6 | look p95 1.1 (upload 0.2, draw 0.1, composite 0.9; 301 graded, 287 reused) | GPU p95 1.1 | over 8 ms 0 | scale steps p95 4.1 over 33, other frames p95 1.1 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.7 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
floor 600 | frame p50 0.8 p95 2.1 max 6.8 | look p95 1.2 (upload 0.2, draw 0.0, composite 0.9; 418 graded, 171 reused) | GPU p95 1.7 | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.0 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
=== ?cap=60 at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 4.1 in a 6.3 ms frame, vs 0.0 in a 0.8 ms frame, fs 0.1 in a 1.0 ms frame, link 0.0 in a 1.0 ms frame, check 2.3 in a 3.0 ms frame, alloc 0.0 in a 4.6 ms frame, warm 0.1 in a 0.6 ms frame; worst setup frame 6.3 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.9 p95 2.7 max 4.5 | look p95 1.9 (upload 0.2, draw 0.0, composite 1.5; 399 graded, 191 reused) | GPU p95 3.4 | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.7 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
pan 600 | frame p50 0.9 p95 2.3 max 5.5 | look p95 1.6 (upload 0.2, draw 0.0, composite 1.3; 393 graded, 187 reused) | GPU p95 3.1 | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
zoom 600 | frame p50 0.6 p95 1.4 max 4.7 | look p95 0.9 (upload 0.2, draw 0.0, composite 0.8; 296 graded, 284 reused) | GPU p95 1.1 | over 8 ms 0 | scale steps p95 2.0 over 33, other frames p95 1.2 | GPU allocs 0 | blit p95 0.5 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
floor 600 | frame p50 0.8 p95 1.8 max 5.1 | look p95 1.4 (upload 0.2, draw 0.0, composite 1.0; 405 graded, 185 reused) | GPU p95 1.6 | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.0 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
=== ?cell=48 at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 4.0 in a 5.6 ms frame, vs 0.0 in a 0.9 ms frame, fs 0.0 in a 1.1 ms frame, link 0.1 in a 1.3 ms frame, check 1.2 in a 3.9 ms frame, alloc 0.0 in a 5.8 ms frame, warm 0.7 in a 1.4 ms frame; worst setup frame 5.8 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 1; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 1.0 p95 3.0 max 7.2 | look p95 2.0 (upload 0.3, draw 0.0, composite 1.6; 408 graded, 190 reused) | GPU p95 4.2 | over 8 ms 0 | GPU allocs 0 | blit p95 1.6 | cpu probe p50 0.6 | dropped 2 (0.3%) @60Hz 2 | hitches 1 | 3.0 MB | 4 ms target met | PASS
pan 600 | frame p50 0.9 p95 3.0 max 5.5 | look p95 2.2 (upload 0.4, draw 0.0, composite 1.9; 415 graded, 177 reused) | GPU p95 3.8 | over 8 ms 0 | GPU allocs 0 | blit p95 0.4 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.0 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.7 p95 2.2 max 8.7 | look p95 1.1 (upload 0.2, draw 0.0, composite 0.2; 301 graded, 286 reused) | GPU p95 10.3 | over 8 ms 2 | scale steps p95 4.2 over 33, other frames p95 2.1 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.9 MB | 4 ms target met | PASS
floor 600 | frame p50 1.5 p95 4.4 max 13.8 | look p95 2.4 (upload 0.3, draw 0.0, composite 1.9; 528 graded, 68 reused) | GPU p95 11.2 | over 8 ms 2 | GPU allocs 0 | blit p95 1.4 | cpu probe p50 0.6 | dropped 382 (63.8%) @60Hz 382 | hitches 145 | 3.9 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
=== ?look=off at 390x844 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): none seen; worst setup frame 0.0 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.5 p95 0.7 max 3.7 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 191 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
pan 600 | frame p50 0.5 p95 0.7 max 4.1 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 190 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.4 p95 0.6 max 3.3 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 280 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 2.9 over 33, other frames p95 0.6 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
floor 600 | frame p50 0.5 p95 0.6 max 4.1 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 170 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.1 MB | 4 ms target met | PASS
GL vs the JS reference: n/a (look off)
context lost: no
errors: 0
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 r4 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 3.3 in a 4.8 ms frame, vs 0.0 in a 2.0 ms frame, fs 0.0 in a 1.0 ms frame, link 0.0 in a 0.9 ms frame, check 0.8 in a 1.7 ms frame, alloc 0.0 in a 1.9 ms frame, warm 0.0 in a 0.8 ms frame; worst setup frame 4.8 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 434 | frame p50 1.2 p95 3.4 max 13.5 | look p95 1.9 (upload 0.3, draw 0.1, composite 1.3; 418 graded, 16 reused) | GPU p95 4.1 | over 8 ms 2 | GPU allocs 0 | blit p95 0.7 | cpu probe p50 0.6 | dropped 389 (89.8%) @60Hz 389 | hitches 389 | 2.9 MB | 4 ms target met | FAIL CAPPED
pan 434 | frame p50 1.1 p95 3.7 max 14.4 | look p95 2.2 (upload 0.3, draw 0.1, composite 2.0; 432 graded, 0 reused) | GPU p95 3.6 | over 8 ms 2 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.6 | dropped 403 (93.1%) @60Hz 403 | hitches 403 | 2.9 MB | 4 ms target met | FAIL CAPPED
zoom 436 | frame p50 1.1 p95 2.8 max 13.2 | look p95 1.5 (upload 0.3, draw 0.1, composite 0.8; 425 graded, 10 reused) | GPU p95 6.3 | over 8 ms 2 | scale steps p95 3.4 over 89, other frames p95 2.4 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 400 (92.0%) @60Hz 400 | hitches 398 | 3.9 MB | 4 ms target met | FAIL CAPPED
floor 358 | frame p50 1.8 p95 6.3 max 14.4 | look p95 4.3 (upload 0.4, draw 0.1, composite 3.0; 358 graded, 0 reused) | GPU p95 12.0 | over 8 ms 6 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 342 (95.8%) @60Hz 342 | hitches 330 | 3.9 MB | 4 ms target missed | FAIL CAPPED
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
context lost: no
errors: 0
=== plain at 360x800 dpr 3
F3c-b2 r4 · X11; Linux x86_64 · dpr 3 · board 360x620 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame (CoS for the CEO: a one-time setup is accepted, no frame over the 8 ms backstop): context 5.6 in a 7.0 ms frame, vs 0.0 in a 0.8 ms frame, fs 0.0 in a 0.7 ms frame, link 0.0 in a 0.6 ms frame, check 1.3 in a 2.1 ms frame, alloc 0.0 in a 6.6 ms frame, warm 0.0 in a 0.7 ms frame; worst setup frame 7.0 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.9 p95 1.8 max 4.8 | look p95 1.2 (upload 0.2, draw 0.0, composite 1.0; 394 graded, 191 reused) | GPU p95 2.9 | over 8 ms 0 | GPU allocs 0 | blit p95 0.4 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 2.1 max 5.0 | look p95 1.2 (upload 0.2, draw 0.0, composite 0.9; 396 graded, 183 reused) | GPU p95 2.8 | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 1.0 max 4.1 | look p95 0.8 (upload 0.2, draw 0.0, composite 0.7; 293 graded, 284 reused) | GPU p95 1.2 | over 8 ms 0 | scale steps p95 2.2 over 33, other frames p95 0.9 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 0.7 p95 1.6 max 3.7 | look p95 1.1 (upload 0.2, draw 0.0, composite 0.8; 412 graded, 168 reused) | GPU p95 1.4 | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.6 MB | 4 ms target met | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
rows with at least 600 frames: 20 of 24 (the four ?cell=48&kx=3 rows are capped under 600). The ?cell=48 floor row has 600 frames and FAIL on drops (63.8%), frame p95 4.4, GPU allocs 0.
GL vs the JS reference lines with 0 px off by more than 2: 5 of 5 (worst channel delta 0, except ?cell=48&kx=3 worst 1, which is not more than 2). The look=off set prints n/a.

## Decisions
No deviation. The two files are the guide's blobs. Nothing published. No new dependency. tests/FLOOR stays 1352.
GATE { p95Ms: 8.3, droppedPct: 1, mb: 8 } · tools/f3c-b-trial/trial.ts:10 · Ruling 8
SETUP_MS { target: 4, backstop: 8 } · tools/f3c-b-trial/trial.ts:10 · Ruling 4 (the worst setup frame is PASS at the backstop; the 4 ms target is printed per row, not gated)
HITCH_X 2 · tools/f3c-b-trial/trial.ts:10 · Ruling 2
HZ60_MS 1000/60 · tools/f3c-b-trial/trial.ts:10 · Ruling 2
UNSEEN 0 · tools/f3c-b-trial/trial.ts:10 · Law 12
S_MIN 1 · tools/f3c-b-trial/trial.ts:10 · Law 12
PAN_SPAN 0.5 · tools/f3c-b-trial/trial.ts:10 · Ruling 5
VIEW_ART { w: 160, h: 112 } · tools/f3c-b-trial/trial.ts:10 · Ruling 5
SETTLE 5 · tools/f3c-b-trial/trial.ts:10 · Ruling 5
ZOOM_TOP 6 · tools/f3c-b-trial/trial.ts:10 · Ruling 5
ZOOM_MS 300 · tools/f3c-b-trial/trial.ts:10 · Ruling 5
PAN_MS 3000 · tools/f3c-b-trial/trial.ts:10 · Ruling 5
MB 2^20 · tools/f3c-b-trial/trial.ts:10 · Ruling 8
IDLE_MS 1000 · tools/f3c-b-trial/trial.ts:10 · Ruling 2 (the idle panel, the pre-row floor wait, and the one-frame check wait)
OFF_BY 2 · tools/f3c-b-trial/trial.ts:10 · Ruling 7
NS 1e6 · tools/f3c-b-trial/trial.ts:10 · Ruling 3 (GPU nanoseconds to milliseconds)
PROBE_N 200000 · tools/f3c-b-trial/trial.ts:10 · Ruling 5a (the fixed CPU clock probe)
CONDS still 10000, pan 6000, zoom 10000, floor 6000 · tools/f3c-b-trial/trial.ts:11 · Ruling 5
CELL Number of ?cell, 0 when absent (the project's cell) · tools/f3c-b-trial/trial.ts:16 · Ruling 5
KX Number of ?kx, 0 when absent (kx is then measured) · tools/f3c-b-trial/trial.ts:16 · Ruling 5
CAP is ?cap=60; OFF is ?look=off · tools/f3c-b-trial/trial.ts:16 · Rulings 5 and 6
a 1x1 draw (vp === 1) is the warm stage, not a graded frame · tools/f3c-b-trial/trial.ts:64 · Ruling 4
the timer extension missing is null (gl.gpu ?? null) · tools/f3c-b-trial/trial.ts:69 · Ruling 3
cap slack is 1 ms under HZ60_MS · tools/f3c-b-trial/trial.ts:113 · Ruling 5
the first recorded gap is 0 when there is no previous timestamp · tools/f3c-b-trial/trial.ts:118 · Ruling 2
the panel median uses the gaps after that first sample · tools/f3c-b-trial/trial.ts:216 · Ruling 2
the drop count uses the gaps after that first sample · tools/f3c-b-trial/trial.ts:151 · Ruling 2
a row passes only when GPU allocs during the row are 0 · tools/f3c-b-trial/trial.ts:152 · Ruling 8
ends() ready is true once a row has started · tools/f3c-b-trial/trial.ts:162 · Ruling 5
FLOOR 600, CAP_MS 30000 and DROP { panel: 1.5, hz60: 25 } are F3c-T's table.ts, not redefined here · Ruling 5 and Ruling 2
the zoom walk is a round trip: modulus and mirror use 2 times (hi - lo), and the modulus floor is S_MIN when the span is 0 · tools/f3c-b-trial/trial.ts:167 and tools/f3c-b-trial/trial.ts:170 · Ruling 5
before the rows, the camera is set to the walked pinch floor, touched, held for IDLE_MS, then restored, so ?cell and ?kx do not grow capacity during the zoom row · tools/f3c-b-trial/trial.ts:222 · Ruling 5a
the settle poll is 200 ms · tools/f3c-b-trial/trial.ts:204 · Ruling 5
play zoom is at least 1 (Math.max(1, ...)), the same floor as S_MIN, written as a literal; the camera starts at x 0, y 0, follow null · tools/f3c-b-trial/trial.ts:210 · Ruling 5
the GL check compares channels 0, 1 and 2 (not alpha) and flips the GL row (readPixels origin) · tools/f3c-b-trial/trial.ts:193 · Ruling 7
the table overlay is the guide's fixed pre (padding 8, 11px monospace, z-index 9) · tools/f3c-b-trial/trial.ts:229
TRIAL and TAG · tools/f3c-b-trial/build.ts:7 · Ruling 1
build() root defaults to ROOT · tools/f3c-b-trial/build.ts:8
play() is called with dev true · tools/f3c-b-trial/build.ts:9 · Ruling 1
toJs is called with an empty rewrite · tools/f3c-b-trial/build.ts:12
trial.json uses a null replacer and indent 2 · tools/f3c-b-trial/build.ts:19
refuse runs before any write · tools/f3c-b-trial/build.ts:25
the CLI commit is asked ?? head (HEAD when omitted) · tools/f3c-b-trial/build.ts:30 · Law 12
Every ?? in the two files is UNSEEN, S_MIN, head, or null. No bare literal default.

## Helpers & self-review
- Review agent (scope, blobs, Law 12): read-only check of the code commit. Only the two adds, blobs match, FLOOR 1352 unchanged, every ?? is UNSEEN, S_MIN, head or null, refuse runs before any write, no publish. Named the extra guide literals (play-zoom 1, cap slack 1 ms, settle 200 ms, zoom round-trip factor 2, the 1x1 warm draw, channels 0 1 2, ends ready true, imported DROP FLOOR CAP_MS). No source change.
- Review agent (Rule 8 and size): rule-8 findings 0, counted 31 and 233, total 264 under 276, nothing else in the diff. Comma bindings the scanner accepts are not failures. No source change.
- Rule 8 scan script, from the base: rule-8 findings 0, exit 0.
- npm ci then npm run green: exit 0, pass 1352 fail 0, and the gate lines above.
- tools tsc: no line in tools/f3c-b-trial; the three known base errors only.
- One-off headless runner (not a committed file): software-GL Chrome, mobile and touch, the six sets in Acceptance, then an idle re-run of plain, ?cell=48 and ?cell=48&kx=3. Tables above. The page was not edited.
- Review agent (hand-back): read-only check of this folder before the hand-back commit. Sections, shas, blobs, path gate 0 hits, and the capped-row wording match. The panel median cite is trial.ts:216 and the drop-count cite is trial.ts:151. No source change.
- Self-review: Acceptance blobs and nothing else changed done; FLOOR 1352 done; green 1352/0 done; check:diff 0 done; Rule 8 0 done; eslint clean done; no tsc error in tools/f3c-b-trial done; the build writes trial.json with the code commit done; headless tables printed done; GL check 0 px off by more than 2 on the five look-on sets (kx=3 worst 1 is not more than 2), n/a with the look off, done; every row at least 600 frames done for 20 of 24, and the four ?cell=48&kx=3 rows print FAIL CAPPED under 600 on this software GL (not tuned, the blobs stay the guide's). The ?cell=48 floor row has 600 frames and FAIL on drops. The plain header's setup FAIL is the cold first context, not a row. Must NOT: no edit outside the two files done; no src, tests, play-stage, f3c-trial, docs, kit, package.json or lockfile done; no dependency done; page not published done. QA checklist: G1 no shipped test and FLOOR unchanged done; G2 typecheck exit 0 done; G3 check:state OK done; G4 no interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 264 lines, under the 276 limit done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done, with the 600-frame shortfall reported and not tuned.
