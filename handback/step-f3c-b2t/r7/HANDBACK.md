# Hand-back step-f3c-b2t r7

Step file: docs/maker/steps/step-f3c-b2t.md
Base commit: 5ce08b15af5341189ec4848e1d0f4cec3e526164
Head commit: d71556754c520ac7a8bf36a0f80b86a87225cc73
Tree: 090c56e34e11cd8da7a4042d6723f4a913c0046c
Branch: step/step-f3c-b2t-r7-chatA
PR: opened by Chief of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
M	tests/FLOOR
A	tests/tools/f3c-b-trial-gate.test.ts
A	tools/f3c-b-trial/build.ts
A	tools/f3c-b-trial/gate.ts
A	tools/f3c-b-trial/trial.ts
M	tools/play-stage/page.ts

## Green
Code head d71556754c520ac7a8bf36a0f80b86a87225cc73, tree 090c56e34e11cd8da7a4042d6723f4a913c0046c.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1360
ℹ suites 0
ℹ pass 1360
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 185 modules, 521 dependencies cruised)
check:floor: exit 0 (pass 1360, floor 1360)
check:diff: exit 0 (findings: 0, base 1cdc3226)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.
node --test tests/tools/f3c-b-trial-gate.test.ts: 2 pass, 0 fail.
tsc -p tools/tsconfig.json: exit 2. The only errors are the three already on the base: tools/effect-designer/page.ts(101,28) TS18047, tools/maker/home.ts(194,221) TS7053, tools/maker/home.ts(194,266) TS7053. None in tools/f3c-b-trial or tools/play-stage.
rule-8 findings: 0

## Build
node tools/f3c-b-trial/build.ts writes trial.json naming the code head. Not published. CoS publishes after the CEO's typed OK, from this step's builder head, at gh-pages f3c-b/. This build's trial.json names the code head, not the hand-back tip.
trial build exit 0
commit d71556754c520ac7a8bf36a0f80b86a87225cc73
page: tools/play-stage (dev build)
tools/f3c-b-trial/trial.js sha256 93fec3f9a41f13860ff71228e63f25c5ce288653db700e96e8b870038e475d59
tools/f3c-b-trial/gate.js sha256 d8ee751b6d445d8083d7f83fc9f13894f55bb9feb9bb6b44e72f759e4e237925
tools/f3c-trial/table.js sha256 67ffb3fa42e1d5c1c66ce4d1282872eae4dc9fb85952829162e3f7f7049e9b85
index.html sha256 f6146e1d3ba008f157464b2c450398e3276ec1f8e8c896e28b2338fe34be0820
trial.js tag in index.html: 1

## Headless (proxy only)
This runner is software GL, not the CEO's phones. Do not retune the page from it.
Nine sets. Hard gates met on all nine: every row at least 600 frames and that row's gate PASS, the GL check 0 px off by more than 2 on the eight look-on sets (look-off prints n/a), Test open 2 PASS, the first-frame line PASS with GPU allocs before the seat 0, GL to 2D copies 0, page errors 0, context lost no. Panel 16.7 ms (60 Hz) on every set.
RACE=1 is the runner, not a query: a resize at the trial's frames 1 and 30. Both fired. The first drawn scale stayed the trial's seat.
Headless ResizeObserver reports devicePixelContentBoxSize in CSS px, so that field is hidden and the board is CSS size times devicePixelRatio (1170x1992 s 7 at 390x844 dpr 3; 1080x1860 s 6 at 360; 1116x1503 s 6 at 372x681). The table is polled on an interval, not on animation frames.

```
=== plain (46.7s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 1.0 max 1.7 | look p95 0.4 (upload 0.4, draw 0.1; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 1.9 | look p95 0.4 (upload 0.4, draw 0.1; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 0.8 max 4.5 | look p95 0.3 (upload 0.3, draw 0.1; 316 graded, 284 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.9 over 33, other graded frames p95 0.8 over 38, reused frames p95 0.8, scale steps no more than 1 ms above other graded PASS | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/601 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 0.8 p95 0.9 max 1.1 | look p95 0.3 (upload 0.3, draw 0.1; 420 graded, 180 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 183 | GL setup calls 0 (none) | 92 graded + 91 reused of 183 drawn | frame p95 0.6 max 6.9 (its rAF callbacks; look p95 0.3: upload 0.3, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== ?cap=60 (46.6s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 1.1 max 2.1 | look p95 0.4 (upload 0.4, draw 0.1; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 1.2 | look p95 0.4 (upload 0.4, draw 0.1; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 0.8 max 1.5 | look p95 0.3 (upload 0.3, draw 0.1; 320 graded, 281 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.9 over 33, other graded frames p95 0.8 over 28, reused frames p95 0.8, scale steps no more than 1 ms above other graded PASS | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/601 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 0.8 p95 1.1 max 14.1 | look p95 0.4 (upload 0.4, draw 0.1; 424 graded, 176 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 91 graded + 91 reused of 182 drawn | frame p95 0.6 max 8.2 (its rAF callbacks; look p95 0.3: upload 0.3, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== ?cell=48 (46.9s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 1.0 max 1.5 | look p95 0.4 (upload 0.4, draw 0.1; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 1.9 | look p95 0.4 (upload 0.4, draw 0.1; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 600 | frame p50 0.7 p95 1.1 max 2.7 | look p95 0.6 (upload 0.6, draw 0.1; 315 graded, 277 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 1.5 over 33, other graded frames p95 1.2 over 30, reused frames p95 1.1, scale steps no more than 1 ms above other graded PASS | GPU allocs 2 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 0.4 | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target met | PASS
floor 600 | frame p50 1.8 p95 2.0 max 12.7 | look p95 1.4 (upload 1.4, draw 0.1; 416 graded, 184 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 1/600 0.2% @60Hz 1 | hitches 0 | 4.2 MB | 4 ms target met | PASS
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 116 graded + 66 reused of 182 drawn | frame p95 0.7 max 12.2 (its rAF callbacks; look p95 0.4: upload 0.4, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== ?look=off (46.6s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 2 (0 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.6 p95 0.8 max 1.5 | look p95 n/a (upload n/a, draw n/a; 0 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 0.3 | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.6 p95 0.7 max 1.1 | look p95 n/a (upload n/a, draw n/a; 0 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 0.2 | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.5 p95 0.6 max 1.6 | look p95 n/a (upload n/a, draw n/a; 0 graded, 277 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.7 over 33, other graded frames p95 n/a over 0, reused frames p95 0.6, scale steps no more than 1 ms above other graded n/a (no graded frames: look off) | GPU allocs 0 | present p95 0.2 | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/601 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 0.5 p95 0.7 max 1.3 | look p95 n/a (upload n/a, draw n/a; 0 graded, 178 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 0.3 | GL to 2D copies 0 | cpu probe p50 0.5 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference: n/a (look off)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 181 | GL setup calls 0 (none) | 0 graded + 90 reused of 181 drawn | frame p95 0.4 max 6.4 (its rAF callbacks; look p95 n/a: upload n/a, draw n/a; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== ?cell=48&kx=3 (46.8s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 1.0 max 2.0 | look p95 0.4 (upload 0.4, draw 0.1; 410 graded, 190 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 2.7 | look p95 0.4 (upload 0.4, draw 0.1; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 600 | frame p50 0.6 p95 1.1 max 2.8 | look p95 0.7 (upload 0.6, draw 0.1; 312 graded, 281 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 1.5 over 33, other graded frames p95 1.9 over 30, reused frames p95 1.1, scale steps no more than 1 ms above other graded PASS | GPU allocs 2 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 0.3 | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target met | PASS
floor 600 | frame p50 1.7 p95 2.0 max 3.0 | look p95 1.4 (upload 1.4, draw 0.1; 416 graded, 184 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target met | PASS
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 92 graded + 90 reused of 182 drawn | frame p95 0.7 max 8.4 (its rAF callbacks; look p95 0.4: upload 0.4, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== plain at 360 (46.6s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1080x1860 s 6 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 6, the trial's seat s 6 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 1.1 max 2.4 | look p95 0.4 (upload 0.4, draw 0.1; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.9 p95 1.0 max 1.8 | look p95 0.4 (upload 0.4, draw 0.1; 430 graded, 170 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 0.8 max 5.9 | look p95 0.3 (upload 0.3, draw 0.1; 323 graded, 277 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 1.0 over 33, other graded frames p95 0.9 over 40, reused frames p95 0.8, scale steps no more than 1 ms above other graded PASS | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.5 | dropped 0/601 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 0.8 p95 0.9 max 1.2 | look p95 0.4 (upload 0.3, draw 0.1; 419 graded, 181 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 1.2 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 6) 182 | GL setup calls 0 (none) | 92 graded + 90 reused of 182 drawn | frame p95 0.7 max 6.3 (its rAF callbacks; look p95 0.4: upload 0.3, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== plain at 372x681 (46.6s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1116x1503 s 6 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 6, the trial's seat s 6 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.8 p95 1.0 max 1.5 | look p95 0.4 (upload 0.4, draw 0.1; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 1.6 | look p95 0.4 (upload 0.4, draw 0.1; 434 graded, 166 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.5 p95 0.8 max 1.3 | look p95 0.3 (upload 0.3, draw 0.1; 299 graded, 300 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.9 over 33, other graded frames p95 0.8 over 30, reused frames p95 0.8, scale steps no more than 1 ms above other graded PASS | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/601 0.0% @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target met | PASS
floor 600 | frame p50 0.7 p95 0.9 max 1.1 | look p95 0.3 (upload 0.3, draw 0.1; 422 graded, 178 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 1.3 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.7 MB | 4 ms target met | PASS
GL vs the JS reference on this device (125x168 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 6) 183 | GL setup calls 0 (none) | 92 graded + 91 reused of 183 drawn | frame p95 0.6 max 6.0 (its rAF callbacks; look p95 0.3: upload 0.3, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== RACE=1 ?cap=60 (46.7s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)
zoom walks s 18 down to 9 and back (Test's pinch range for 16 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 9; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.9 p95 1.1 max 1.8 | look p95 0.4 (upload 0.4, draw 0.1; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 1.8 | look p95 0.4 (upload 0.4, draw 0.1; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.6 p95 0.9 max 1.8 | look p95 0.3 (upload 0.3, draw 0.1; 319 graded, 282 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 1.0 over 33, other graded frames p95 1.0 over 36, reused frames p95 0.8, scale steps no more than 1 ms above other graded PASS | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/601 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 0.8 p95 0.9 max 2.7 | look p95 0.4 (upload 0.4, draw 0.1; 422 graded, 178 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 92 graded + 90 reused of 182 drawn | frame p95 0.7 max 10.6 (its rAF callbacks; look p95 0.3: upload 0.3, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
=== ?seatlate=3&cell=48&kx=3 (46.8s) errors: 0
F3c-b2 r7 · X11; Linux x86_64 · Chrome · dpr 3 · board 1170x1992 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1% (whole counts: dropped x 100 <= frames), look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage); the seat held back 3 frames (?seatlate)
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.8 p95 1.0 max 4.0 | look p95 0.4 (upload 0.4, draw 0.1; 406 graded, 194 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 0.8 p95 1.0 max 2.1 | look p95 0.4 (upload 0.4, draw 0.1; 426 graded, 174 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 600 | frame p50 0.6 p95 1.1 max 2.7 | look p95 0.6 (upload 0.6, draw 0.1; 305 graded, 288 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 1.4 over 33, other graded frames p95 2.0 over 35, reused frames p95 1.0, scale steps no more than 1 ms above other graded PASS | GPU allocs 2 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 0.3 | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target met | PASS
floor 600 | frame p50 1.8 p95 2.0 max 6.2 | look p95 1.4 (upload 1.4, draw 0.1; 418 graded, 182 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most 2, once, in frames that draw nothing new) | present p95 n/a | GL to 2D copies 0 | cpu probe p50 0.6 | dropped 0/600 0.0% @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target met | PASS
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s 7) 182 | GL setup calls 0 (none) | 92 graded + 90 reused of 182 drawn | frame p95 0.8 max 6.8 (its rAF callbacks; look p95 0.4: upload 0.4, draw 0.1; present p95 n/a; the rest p95 0.4) | PASS
context lost: no
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
```

Plants, not committed, source restored to blob 602d4ca7a452577d39d8b958b1e8ea6d269ac36a. Caught 2 of 2.
The hold removed, run with ?seatlate=3:
first drawn frame at s 12, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) FAIL; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 4 (2 textures, 2 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage); the seat held back 3 frames (?seatlate)
The pin removed, run with RACE=1 ?cap=60:
first drawn frame at s 12, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) FAIL; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 8 (4 textures, 4 pane sizes); GPU allocs in frames that drew anew so far 0 (r6: 0; a frame reusing the last image may run a stage)

?hold=1 (proxy only), 390x844 dpr 3: hold: table before the tap: no (PASS). After the tap the table printed, page errors 0, and:
first drawn frame at s 7, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) PASS; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS
GL to 2D copies over the whole trial 0 (r7: the GL pane is shown as it is, never copied onto a 2D canvas) PASS
The B kit smoke's check 17 was not run.

## Size
Counted 376 of limit 400. Diff stat: 6 files changed, 374 insertions(+), 2 deletions(-).
1	1	tests/FLOOR
11	0	tests/tools/f3c-b-trial-gate.test.ts
31	0	tools/f3c-b-trial/build.ts
8	0	tools/f3c-b-trial/gate.ts
322	0	tools/f3c-b-trial/trial.ts
1	1	tools/play-stage/page.ts

## Blobs
tests/FLOOR f9ec74edf1803ba32d14509adf47867a9d278f48
tests/tools/f3c-b-trial-gate.test.ts 386d849cb83edb14b3eb42fbaadd755bca3a1a52
tools/f3c-b-trial/build.ts 97ed0079d706252313144b9413e01f16be31d5e9
tools/f3c-b-trial/gate.ts f382b1856b03c60d947d7e71bc68719ab75a0c4c
tools/f3c-b-trial/trial.ts 602d4ca7a452577d39d8b958b1e8ea6d269ac36a
tools/play-stage/page.ts 0c8a51cd91b8561088ba6f4c0e5a366e842af4b4
These match the guide Files table. page.ts changes only its existing dev-only line (page.ts:119), which gains __load. No new if (DEV). tests/FLOOR is 1360.

## Decisions
No deviation. Law 12 names, kept as named defaults (check:diff findings 0).
tools/f3c-b-trial/gate.ts:2 DROP_PCT 1. gate.ts:4 STEP_MS 1. gate.ts:5 TENTHS 10. gate.ts:6 dropOk is dropped times 100 <= frames times DROP_PCT. gate.ts:7 dropText prints the count and the share. gate.ts:8 stepOk is one-sided on printed tenths, at most STEP_MS.
tools/f3c-b-trial/trial.ts:15 GATE p95Ms 8.3, droppedPct DROP_PCT, mb 8; SETUP_MS target 4, backstop 8; HITCH_X 2; HZ60_MS 1000/60; UNSEEN 0; S_MIN 1; PAN_SPAN 0.5; VIEW_ART w 160, h 112; SETTLE 5; ZOOM_TOP 6; ZOOM_MS 300; PAN_MS 3000; MB 2**20; IDLE_MS 1000; REGROW_ALLOCS 2; AGAIN_MS 3000; OFF_BY 2; NS 1e6; PROBE_N 200000.
tools/f3c-b-trial/trial.ts:16 CONDS still 10000, pan 6000, zoom 10000, floor 6000.
tools/f3c-b-trial/trial.ts:21 SEAT_LATE is Number of the seatlate query, or 0. PAST is true when the cell query or the kx query is set.
tools/f3c-b-trial/trial.ts:243 HOLD_KEY hold, HOLD_ON 1. ?hold=1 is off unless the query says so.
tools/f3c-b-trial/build.ts:7 TRIAL lists the trial, the gate and the shared table; TAG is the trial script element inserted before the page.
Not redefined here: DROP.panel 1.5 and DROP.hz60 25 at tools/f3c-trial/table.ts:4; FLOOR 600 and CAP_MS 30000 at tools/f3c-trial/table.ts:9. SUN_STAGES is imported from src/runtime/canvas/sun-gl.ts.
tools/play-stage/page.ts:119 stays the one existing dev-only Object.assign. It now also passes __load. No second if (DEV). No dependency. 376 counted lines, under the 400 cap. Not published.

## Helpers & self-review
- Helper: a read-only review of rulings 1 to 15 and the ?hold=1 ruling, the six blobs, and every Law 12 name. It reported PASS. The blobs match the Files table, the diff is only those six files, 374 insertions and 2 deletions. It noted three spots that are the guide's own text and were kept: the regrow allowance applies on every row when PAST, preSeat is not resampled on the seating tick, and held counts every pre-seat frame. No defect that was not the guide's text.
- Self-review: Acceptance blobs done; nothing outside the six files; npm ci and npm run green exit 0 at 1360 pass, 0 fail; check:diff findings 0; lint exit 0; no tsc error in tools/f3c-b-trial or tools/play-stage; the gate test 2 pass; the page builds and trial.json names the code head; nine headless sets meet the hard gates (proxy only); both V2 plants print FAIL and the source was restored; ?hold=1 prints no table before the tap. Not published. No pull request opened.
- The F3c-b2s trial tree 77ff62f7 was not in this clone, so a full byte compare to it was not done. The guide's diff indexes for the two edited files matched this base before the edit (page.ts 2d6c95f, tests/FLOOR 7776e09). The step is cut from base 5ce08b15.
- QA checklist: changed files, stat, green summary, decisions and this helpers section are in the hand-back. The shipped gate test is the guide's blob. No full test log, by this step's hand-back rule.
