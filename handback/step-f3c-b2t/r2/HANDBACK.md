# Hand-back step-f3c-b2t r2

Step file: docs/maker/steps/step-f3c-b2t.md
Base commit: f4890aea87d4a742bbb408304e2cb6962b6d18a1
Head commit: 00b43fa3bd0adc51b8ec2f28e3c666a00e750c66
Tree: b562ae5785e25b960253c515c5bf2f6eea86ba08
Branch: step/step-f3c-b2t-r2-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
A	tools/f3c-b-trial/build.ts
A	tools/f3c-b-trial/trial.ts

## Green
Code head 00b43fa3bd0adc51b8ec2f28e3c666a00e750c66, tree b562ae5785e25b960253c515c5bf2f6eea86ba08.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1356
ℹ suites 0
ℹ pass 1356
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 184 modules, 519 dependencies cruised)
check:floor: exit 0 (pass 1356, floor 1356)
check:diff: exit 0 (findings: 0, base 35337adf)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests. No new test. tests/FLOOR stays 1356.

## tsc
No error in tools/f3c-b-trial.
tsc -p tools/tsconfig.json still reports only the three known base errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) TS7053; tools/maker/home.ts(194,266) TS7053.
Root typecheck (inside green): exit 0.

## Rule 8
rule-8 findings: 0 (scan of the diff from the base). Exit 0.
check:diff findings: 0.

## Size
31 + 110 = 141 counted lines. Caps 37 and 116. Limit 152. Each file is under its cap.

## Blobs
tools/f3c-b-trial/build.ts 954e9090a04c96e5656a3bc25d4169238de32140
tools/f3c-b-trial/trial.ts 928ebab070f249db98b3d7c67828ca9822f63e55
tools/art-bake/body.ts unchanged 4977e22cad7ab3a146442c6eca93aadbef3cdef6

## Trial page
The build of the code head exited 0. It wrote index.html with the trial script tag once, before the page module, plus trial.json (commit 00b43fa3bd0adc51b8ec2f28e3c666a00e750c66, page tools/play-stage (dev build)), tools/f3c-b-trial/trial.js and tools/f3c-trial/table.js. A dirty checkout is refused (build.ts calls refuse on porcelain status with untracked files ignored) before any write. The page was not published.

Headless, mobile, touch. Plain, ?cap=60 and ?cell=48 at 390 by 844, dpr 3. ?cell=48&kx=3 at 1170 by 2160, dpr 1. Errors 0 on every set. Still, pan and zoom: 12 of 12 PASS. Floor rows are printed as the machine printed them and were not tuned: plain PASS, ?cap=60 PASS, the two ?cell=48 sets FAIL the 8.3 ms frame gate (this machine 13.4 / 12.8 and 14.0 / 13.6; EA's desktop was 18.1 / 17.0 and 15.6 / 15.3). Same Open CEO question, not a page change.

```text
=== plain at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 3; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 4.2 p95 4.7 max 12.0 | look p95 4.2 (404 graded, 191 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 7 slices, worst slice 4.0 ms | 1.1 MB | PASS
pan 600 | frame p50 4.1 p95 5.0 max 10.4 | look p95 4.6 (428 graded, 172 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 600 | frame p50 1.2 p95 2.5 max 38.3 | look p95 2.1 (317 graded, 280 reused) | dropped 2 (0.3%) @60Hz 2 | hitches 2 | fit builds 4 in 7 slices, worst slice 4.0 ms | 1.2 MB | PASS
floor 600 | frame p50 2.4 p95 2.8 max 7.8 | look p95 2.3 (430 graded, 170 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.2 MB | PASS
context lost: no
errors: 0
=== ?cap=60 at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 3; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 4.2 p95 4.6 max 9.0 | look p95 4.0 (405 graded, 190 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 7 slices, worst slice 4.6 ms | 1.1 MB | PASS
pan 600 | frame p50 4.1 p95 4.9 max 31.9 | look p95 4.3 (425 graded, 175 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.1 p95 2.4 max 4.6 | look p95 2.0 (316 graded, 281 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 4 in 8 slices, worst slice 4.0 ms | 1.2 MB | PASS
floor 600 | frame p50 2.4 p95 2.7 max 4.4 | look p95 2.2 (429 graded, 171 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.2 MB | PASS
context lost: no
errors: 0
=== ?cell=48 at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 1; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 4.2 p95 4.5 max 8.1 | look p95 4.0 (405 graded, 190 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 7 slices, worst slice 4.1 ms | 1.1 MB | PASS
pan 600 | frame p50 4.1 p95 4.9 max 10.5 | look p95 4.2 (426 graded, 174 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.3 p95 4.8 max 18.4 | look p95 12.0 (307 graded, 266 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 5 in 33 slices, worst slice 4.1 ms | 5.2 MB | PASS
floor 600 | frame p50 12.5 p95 13.4 max 17.9 | look p95 12.8 (414 graded, 186 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 5.2 MB | FAIL
context lost: no
errors: 0
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 3; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 600 | frame p50 3.4 p95 5.6 max 17.6 | look p95 5.3 (406 graded, 189 reused) | dropped 2 (0.3%) @60Hz 2 | hitches 1 | fit builds 1 in 6 slices, worst slice 4.1 ms | 0.9 MB | PASS
pan 600 | frame p50 3.3 p95 5.1 max 16.2 | look p95 4.4 (421 graded, 179 reused) | dropped 1 (0.2%) @60Hz 1 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 0.9 MB | PASS
zoom 601 | frame p50 1.6 p95 5.4 max 15.2 | look p95 7.1 (349 graded, 192 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 19 in 79 slices, worst slice 5.2 ms | 7.9 MB | PASS
floor 600 | frame p50 12.4 p95 14.0 max 19.7 | look p95 13.6 (426 graded, 174 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 7.2 MB | FAIL
context lost: no
errors: 0
```

## Decisions
No deviation. The two files are the guide's blobs. No new dependency. Nothing published. Counted lines 141 of 152.
GATE { p95Ms: 8.3, droppedPct: 1, mb: 8 } · tools/f3c-b-trial/trial.ts:5 · CEO Ruling 10
HITCH_X 2 · tools/f3c-b-trial/trial.ts:5
HZ60_MS 1000/60 · tools/f3c-b-trial/trial.ts:5
UNSEEN 0 · tools/f3c-b-trial/trial.ts:5 · right-hand side of every ?? that is not S_MIN or head
S_MIN 1 · tools/f3c-b-trial/trial.ts:5 · kx width fallback, and the zoom-walk modulus floor
PAN_SPAN 0.5 · tools/f3c-b-trial/trial.ts:5
VIEW_ART { w: 160, h: 112 } · tools/f3c-b-trial/trial.ts:5
SETTLE 5 · tools/f3c-b-trial/trial.ts:5
ZOOM_TOP 6 · tools/f3c-b-trial/trial.ts:5
ZOOM_MS 300 · tools/f3c-b-trial/trial.ts:5
PAN_MS 3000 · tools/f3c-b-trial/trial.ts:5
MB 2^20 · tools/f3c-b-trial/trial.ts:5
CONDS still 10000, pan 6000, zoom 10000, floor 6000 · tools/f3c-b-trial/trial.ts:6 · each row still runs to at least 600 frames
LOOK_PUTS 3 · tools/f3c-b-trial/trial.ts:14 · not exported, as the guide writes it
CELL Number of the cell query, 0 when absent · tools/f3c-b-trial/trial.ts:9 · not exported; 0 keeps the project's cell
KX Number of the kx query, 0 when absent · tools/f3c-b-trial/trial.ts:9 · not exported; 0 measures kx from the board
TRIAL the two sources stripped into the page · tools/f3c-b-trial/build.ts:7
TAG the trial module script · tools/f3c-b-trial/build.ts:7
build() root defaults to ROOT from the play-stage build · tools/f3c-b-trial/build.ts:8
toJs rewrite is an empty function · tools/f3c-b-trial/build.ts:12
trial.json indent 2 · tools/f3c-b-trial/build.ts:19
commit is asked ?? head (HEAD when the CLI omits it) · tools/f3c-b-trial/build.ts:30 · named head, not a bare literal
cap slack is 1 ms under HZ60_MS · tools/f3c-b-trial/trial.ts:27
the first recorded gap is 0 (no previous timestamp) and the panel median drops it · tools/f3c-b-trial/trial.ts:32 and tools/f3c-b-trial/trial.ts:49
ends() ready is true once a row has started · tools/f3c-b-trial/trial.ts:61
FLOOR 600, CAP_MS 30000 and DROP { panel: 1.5, hz60: 25 } come from tools/f3c-trial/table.ts and are not redefined
zoom walk is one trip down and back: the modulus and the mirror use 2 times (hi - lo) · tools/f3c-b-trial/trial.ts:70 and tools/f3c-b-trial/trial.ts:73
settle poll is 200 ms · tools/f3c-b-trial/trial.ts:91
play zoom is at least 1, the same floor as S_MIN, written as a literal; the camera starts at x 0, y 0, follow null · tools/f3c-b-trial/trial.ts:98
No bare literal on the right of ??. Every ?? is UNSEEN, S_MIN, or head.

## Shipped tests
None. This step adds no test file. tests/FLOOR is unchanged at 1356.

## Helpers & self-review
- Review agent (scope, blobs, Law 12): read-only check of the code commit. Two new files only; blobs match the Files table; tests/FLOOR identical to the base; tools/art-bake/body.ts unchanged; 20 ?? sites, all UNSEEN, S_MIN or head; refuse() runs before any write; no publish and no push in the two files. It flagged four guide literals to name (play-zoom 1, the 1 ms cap slack, the 200 ms settle poll, the round-trip factor 2). No source edit.
- Review agent (Rule 8 and Acceptance): re-ran the Rule 8 scan, findings 0, and read both files against the scanner. Counted diff 31 and 110, under the caps and the 152 limit. No path outside the two files. No new test.
- Rule 8 script: handoff/steps/tests/step-f3a-pictures/rule8-scan.py on the base. Printed rule-8 findings: 0. Exit 0.
- Green: npm ci exit 0, then npm run green exit 0 (1356 pass, 0 fail), which includes typecheck, lint, deps, check:floor, check:state, check:law and check:diff.
- Tools tsc: tsc -p tools/tsconfig.json. No line names tools/f3c-b-trial. The three known base errors stay.
- Headless runner (one-off, not a committed file): Chromium headless, mobile and touch, opened the build of the code head for the four sets above and printed each table. Errors 0. The page was not published.
- Review agent (hand-back): read-only check of this folder before the hand-back commit. Sections, shas, Decisions file:lines, path gate 0 hits, 12 still/pan/zoom PASS, and changed-files plus stat match the code diff. No source change.
- Self-review: Acceptance blobs done; nothing else changed done; green 1356/0 done; check:diff findings 0 done; eslint clean done; no tsc error in tools/f3c-b-trial done; Rule 8 findings 0 done; 141 counted lines under the caps done; the four headless tables done, with 12 still/pan/zoom PASS and the floor rows untuned done; page not published done. Must NOT: no edit outside the two files done; no src, tests, play-stage, f3c-trial, data, fixtures, docs, kit, package.json or lockfile change done; no bare ?? literal done; no test-output log done. QA checklist: G1 no shipped test and FLOOR unchanged done; G2 typecheck exit 0 done; G3 check:state OK done; G4 no interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the two files done; G7 141 lines, each file under its cap done; G8 check:law and check:state OK done; G9 every kept default named done; G10 each acceptance line above done.
