# Hand-back step-f3c-b2t r3

Step file: docs/maker/steps/step-f3c-b2t.md
Base commit: 38eb445a79c4d21c5e7e86ef061ca3618ca6875e
Head commit: ad962661a9ee0101603ed6414806b7822f8b186a
Tree: b7724d474f3e7348811bae83b0bf8ad01f693164
Branch: step/step-f3c-b2t-r3-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
A	tools/f3c-b-trial/build.ts
A	tools/f3c-b-trial/trial.ts

## Green
Code head ad962661a9ee0101603ed6414806b7822f8b186a, tree b7724d474f3e7348811bae83b0bf8ad01f693164.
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
tsc -p tools/tsconfig.json: no error in tools/f3c-b-trial. The three known base errors stay (tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053). Root tsc is the typecheck above.
Rule 8 scan: rule-8 findings: 0.

## Size
31 + 194 = 225 counted lines. Limit 237. Hard gate 400. Under both.

## Blobs
tools/f3c-b-trial/build.ts 954e9090a04c96e5656a3bc25d4169238de32140
tools/f3c-b-trial/trial.ts c4362550515dafb51b106cef86285f5a41ea3c67
tests/FLOOR stays 1353. Nothing else changed against the base.

## Trial build
node tools/f3c-b-trial/build.ts exited 0 on the clean code commit (a dirty checkout is refused before any write). trial.json names commit ad962661a9ee0101603ed6414806b7822f8b186a and page tools/play-stage (dev build), and lists trial.js, table.js and index.html. index.html carries the trial script tag once, before the page module. The page was not published.

## Trial page
PROXY ONLY: headless desktop Chrome, software GL, not a phone. The phone row decides. Every GL check below is 0 px off by more than 2 (the look-off set prints n/a). A cold first open, before the plain table below, printed still FAIL (dropped 91, 15.2%, boot 11.8 ms) with pan, zoom and floor PASS and the GL check 0. The plain, ?cell=48 and ?cell=48&kx=3 tables below are the idle re-run. The four ?cell=48&kx=3 rows are under 600 frames (FAIL CAPPED) on this software GL; the same set also capped on the first batch. Not tuned.

=== plain at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 4.0 ms at boot before any frame; in frames: context none in a frame, compile and link worst 3.3 ms over 1 frames (parallel compile no); GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 1.0 p95 2.5 max 4.8 | look p95 1.6 (upload 0.3, draw 0.1, composite 1.4; 406 graded, 193 reused) | GPU p95 4.0 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 0.9 p95 2.4 max 4.5 | look p95 1.7 (upload 0.2, draw 0.0, composite 1.6; 404 graded, 185 reused) | GPU p95 3.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 0.6 p95 2.1 max 5.3 | look p95 1.3 (upload 0.2, draw 0.0, composite 0.7; 301 graded, 279 reused) | GPU p95 1.1 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
floor 600 | frame p50 0.7 p95 1.8 max 4.8 | look p95 1.2 (upload 0.2, draw 0.0, composite 0.9; 411 graded, 183 reused) | GPU p95 1.2 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.4 MB | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
=== ?cap=60 at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 3.3 ms at boot before any frame; in frames: context none in a frame, compile and link worst 0.4 ms over 1 frames (parallel compile no); GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 1.0 p95 2.9 max 7.7 | look p95 1.9 (upload 0.3, draw 0.0, composite 1.7; 399 graded, 193 reused) | GPU p95 4.1 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 0.9 p95 2.5 max 5.5 | look p95 2.0 (upload 0.2, draw 0.1, composite 1.6; 403 graded, 184 reused) | GPU p95 4.0 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 0.6 p95 2.1 max 5.3 | look p95 0.8 (upload 0.2, draw 0.0, composite 0.6; 304 graded, 288 reused) | GPU p95 1.1 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
floor 600 | frame p50 0.8 p95 1.5 max 4.7 | look p95 0.8 (upload 0.2, draw 0.0, composite 0.6; 418 graded, 174 reused) | GPU p95 1.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.4 MB | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
=== ?cell=48 at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 3.5 ms at boot before any frame; in frames: context none in a frame, compile and link worst 0.6 ms over 1 frames (parallel compile no); GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 1; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 1.0 p95 2.8 max 5.2 | look p95 2.1 (upload 0.3, draw 0.0, composite 1.7; 393 graded, 193 reused) | GPU p95 3.7 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 0.9 p95 2.7 max 4.1 | look p95 1.9 (upload 0.3, draw 0.1, composite 1.5; 398 graded, 185 reused) | GPU p95 3.6 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 0.6 p95 2.5 max 5.6 | look p95 1.2 (upload 0.2, draw 0.0, composite 0.9; 300 graded, 285 reused) | GPU p95 10.1 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.5 MB | PASS
floor 600 | frame p50 1.5 p95 4.3 max 10.8 | look p95 2.8 (upload 0.3, draw 0.0, composite 2.3; 511 graded, 85 reused) | GPU p95 11.3 | dropped 347 (57.9%) @60Hz 347 | hitches 132 | 3.5 MB | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
=== ?look=off at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 0.0 ms at boot before any frame; in frames: context none in a frame, compile and link worst none in a frame over 0 frames (parallel compile no); GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.5 p95 0.7 max 2.5 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 193 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 0.5 p95 0.6 max 4.0 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 179 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 0.4 p95 0.6 max 2.1 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 283 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
floor 600 | frame p50 0.5 p95 0.6 max 2.2 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 183 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.4 MB | PASS
GL vs the JS reference: n/a (look off)
context lost: no
errors: 0
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 r3 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 3.5 ms at boot before any frame; in frames: context none in a frame, compile and link worst 0.6 ms over 1 frames (parallel compile no); GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 447 | frame p50 1.1 p95 3.4 max 13.7 | look p95 1.8 (upload 0.3, draw 0.1, composite 1.0; 441 graded, 6 reused) | GPU p95 3.5 | dropped 424 (95.1%) @60Hz 424 | hitches 423 | 0.6 MB | FAIL CAPPED
pan 448 | frame p50 1.1 p95 2.4 max 13.4 | look p95 1.2 (upload 0.3, draw 0.1, composite 1.0; 444 graded, 0 reused) | GPU p95 3.5 | dropped 435 (97.3%) @60Hz 435 | hitches 435 | 0.6 MB | FAIL CAPPED
zoom 454 | frame p50 1.0 p95 163.4 max 278.8 | look p95 2.3 (upload 0.3, draw 0.1, composite 1.9; 402 graded, 48 reused) | GPU p95 7.0 | dropped 323 (71.3%) @60Hz 323 | hitches 291 | 3.5 MB | FAIL CAPPED
floor 363 | frame p50 1.8 p95 5.5 max 121.3 | look p95 3.1 (upload 0.4, draw 0.1, composite 2.7; 361 graded, 0 reused) | GPU p95 11.3 | dropped 350 (96.7%) @60Hz 350 | hitches 340 | 3.5 MB | FAIL CAPPED
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
context lost: no
errors: 0
=== plain at 360x800 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 360x620 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 3.5 ms at boot before any frame; in frames: context none in a frame, compile and link worst 0.6 ms over 1 frames (parallel compile no); GPU timer EXT_disjoint_timer_query_webgl2
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 2.2 max 4.3 | look p95 1.5 (upload 0.2, draw 0.1, composite 1.2; 398 graded, 193 reused) | GPU p95 2.7 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | PASS
pan 600 | frame p50 0.8 p95 2.3 max 4.8 | look p95 1.9 (upload 0.2, draw 0.0, composite 1.5; 400 graded, 185 reused) | GPU p95 2.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | PASS
zoom 601 | frame p50 0.6 p95 1.8 max 5.5 | look p95 0.9 (upload 0.2, draw 0.0, composite 0.7; 300 graded, 287 reused) | GPU p95 1.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | PASS
floor 600 | frame p50 0.7 p95 1.6 max 4.2 | look p95 0.9 (upload 0.2, draw 0.0, composite 0.6; 413 graded, 173 reused) | GPU p95 1.1 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0
rows with at least 600 frames: 20 of 24 (the four ?cell=48&kx=3 rows are capped under 600)
GL vs the JS reference lines with 0 px off by more than 2: 5 of 5 (the look=off set prints n/a)

## Decisions
No deviation. The two files are the guide's blobs. Nothing published. No new dependency. tests/FLOOR stays 1353.
GATE { p95Ms: 8.3, droppedPct: 1, mb: 8 } · tools/f3c-b-trial/trial.ts:8 · Ruling 8
SETUP_MS { target: 4, backstop: 8 } · tools/f3c-b-trial/trial.ts:8 · Ruling 4 (read, not gated)
HITCH_X 2 · tools/f3c-b-trial/trial.ts:8 · Ruling 2
HZ60_MS 1000/60 · tools/f3c-b-trial/trial.ts:8 · Ruling 2
UNSEEN 0 · tools/f3c-b-trial/trial.ts:8 · Law 12
S_MIN 1 · tools/f3c-b-trial/trial.ts:8 · Law 12
PAN_SPAN 0.5 · tools/f3c-b-trial/trial.ts:8 · Ruling 5
VIEW_ART { w: 160, h: 112 } · tools/f3c-b-trial/trial.ts:8 · Ruling 5
SETTLE 5 · tools/f3c-b-trial/trial.ts:8 · Ruling 5
ZOOM_TOP 6 · tools/f3c-b-trial/trial.ts:8 · Ruling 5
ZOOM_MS 300 · tools/f3c-b-trial/trial.ts:8 · Ruling 5
PAN_MS 3000 · tools/f3c-b-trial/trial.ts:8 · Ruling 5
MB 2^20 · tools/f3c-b-trial/trial.ts:8 · Ruling 8
IDLE_MS 1000 · tools/f3c-b-trial/trial.ts:8 · Ruling 2 (the idle panel, and the one-frame check wait)
OFF_BY 2 · tools/f3c-b-trial/trial.ts:8 · Ruling 7
NS 1e6 · tools/f3c-b-trial/trial.ts:8 · Ruling 3 (GPU nanoseconds to milliseconds)
CONDS still 10000, pan 6000, zoom 10000, floor 6000 · tools/f3c-b-trial/trial.ts:9 · Ruling 5
CELL Number of ?cell, 0 when absent (the project's cell) · tools/f3c-b-trial/trial.ts:14 · Ruling 5
KX Number of ?kx, 0 when absent (kx is then measured) · tools/f3c-b-trial/trial.ts:14 · Ruling 5
CAP is ?cap=60; OFF is ?look=off · tools/f3c-b-trial/trial.ts:14 · Rulings 5 and 6
the timer extension missing is null (gl.gpu ?? null) · tools/f3c-b-trial/trial.ts:47 · Ruling 3
cap slack is 1 ms under HZ60_MS · tools/f3c-b-trial/trial.ts:83 · Ruling 5
the first recorded gap is 0 when there is no previous timestamp · tools/f3c-b-trial/trial.ts:88 · Ruling 2
the panel median and the drop count both use the gaps after that first sample · tools/f3c-b-trial/trial.ts:182 and tools/f3c-b-trial/trial.ts:119 · Ruling 2
ends() ready is true once a row has started · tools/f3c-b-trial/trial.ts:129 · Ruling 5
FLOOR 600, CAP_MS 30000 and DROP { panel: 1.5, hz60: 25 } are F3c-T's table.ts, not redefined here · Ruling 5 and Ruling 2
the zoom walk is a round trip: modulus and mirror use 2 times (hi - lo), and the modulus floor is S_MIN when the span is 0 · tools/f3c-b-trial/trial.ts:134 and tools/f3c-b-trial/trial.ts:137 · Ruling 5
the settle poll is 200 ms · tools/f3c-b-trial/trial.ts:170 · Ruling 5
play zoom is at least 1 (Math.max(1, ...)), the same floor as S_MIN, written as a literal; the camera starts at x 0, y 0, follow null · tools/f3c-b-trial/trial.ts:176 · Ruling 5
the GL check compares channels 0, 1 and 2 (not alpha) and flips the GL row (readPixels origin) · tools/f3c-b-trial/trial.ts:159 · Ruling 7
the table overlay is the guide's fixed pre (padding 8, 11px monospace, z-index 9) · tools/f3c-b-trial/trial.ts:190
TRIAL and TAG · tools/f3c-b-trial/build.ts:7 · Ruling 1
build() root defaults to ROOT · tools/f3c-b-trial/build.ts:8
play() is called with dev true · tools/f3c-b-trial/build.ts:9 · Ruling 1
toJs is called with an empty rewrite · tools/f3c-b-trial/build.ts:12
trial.json uses a null replacer and indent 2 · tools/f3c-b-trial/build.ts:19
the CLI commit is asked ?? head (HEAD when omitted) · tools/f3c-b-trial/build.ts:30 · Law 12
Every ?? in the two files is UNSEEN, S_MIN, head, or null. No bare literal default.

## Helpers & self-review
- Review agent (scope, blobs, Law 12): read-only check of the code commit. Only the two adds, blobs match, FLOOR 1353 unchanged, body.ts unchanged, every ?? is UNSEEN, S_MIN, head or null, refuse runs before any write, no publish. Named the extra guide literals (play-zoom 1, cap slack 1 ms, settle 200 ms, zoom round-trip factor 2). No source change.
- Review agent (Rule 8 and size): rule-8 findings 0, manual scan none, counted 31 and 194, total 225 under 237, nothing else in the diff. No source change.
- Rule 8 scan script, from the base: rule-8 findings 0, exit 0.
- npm ci then npm run green: exit 0, pass 1353 fail 0, and the gate lines above.
- tools tsc: no line in tools/f3c-b-trial; the three known base errors only.
- One-off headless runner (not a committed file): software-GL Chrome, mobile and touch, the six sets in Acceptance, then an idle re-run of plain, ?cell=48 and ?cell=48&kx=3. Tables above. The page was not edited.
- Review agent (hand-back): read-only check of this folder before the hand-back commit. Sections, shas, blobs, path gate 0 hits, and the four capped rows match. One Decisions cite was wrong (the panel median is trial.ts:182, not trial.ts:119); that line is corrected here. No source change.
- Self-review: Acceptance blobs and nothing else changed done; FLOOR 1353 done; green 1353/0 done; check:diff 0 done; Rule 8 0 done; eslint clean done; no tsc error in tools/f3c-b-trial done; the build writes trial.json with the code commit done; headless tables printed done; GL check 0 px off by more than 2 on the five look-on sets, n/a with the look off, done; every row at least 600 frames done for 20 of 24, and the four ?cell=48&kx=3 rows print FAIL CAPPED under 600 on this software GL (not tuned, the blobs stay the guide's). Must NOT: no edit outside the two files done; no src, tests, play-stage, f3c-trial, docs, kit, package.json or lockfile done; no dependency done; page not published done. QA checklist: G1 no shipped test and FLOOR unchanged done; G2 typecheck exit 0 done; G3 check:state OK done; G4 no interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 225 lines, under the 237 limit done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.
