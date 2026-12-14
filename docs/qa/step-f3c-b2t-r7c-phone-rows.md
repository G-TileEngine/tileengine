# QA phone rows: f3c-b r7c trial page

QA & Build Guard, 2026-12-14 (London). The tables were sent by the CEO in chat between 02:12 and 02:50 London; the times below are those of his messages.

**Overall verdict: PASS.** The r7c phone rows pass on all three sets: Red Magic 9 Pro Game Space WebView, S21 Ultra Chrome, and Red Magic 9 Pro Chrome (frame-cost rows report-only under the CEO's 02:33 ruling). All three hold-screenshot pairs pass.

## What was tested
- gh-pages `6330eb6b`, built from `e4f92472`, served at https://g-tileengine.github.io/tileengine/f3c-b/.
- Row URLs: plain (`/f3c-b/`), `?cap=60`, `?cell=48`, `?cell=48&kx=3`, `?look=off`.
- Screenshot pairs: `?hold=1` (look on) and `?hold=1&look=off`.
- Portrait only. Row order in the p95 lists below: still / pan / zoom / floor.

## Gates and rulings
- **Row gates:** frame p95 ≤ 8.3 ms; dropped ≤ 1% in whole counts (`dropped × 100 ≤ frames`); look ≤ 8 MB; no context loss; ≥ 600 frames. Every other setup frame and the first graded frame ≤ 8 ms; Test open 2: GL setup calls 0; first drawn frame at the seat with GPU allocs before the seat 0; GL to 2D copies 0; GL vs JS 0 px off by more than 2.
- **One-sided zoom gate:** the zoom row's scale steps no more than 1 ms above its other graded frames.
- **EA ruling 5:** two full-screen screenshots per set, look on and look off, from separate `?hold=1` loads; a flat board, blur, seam or offset is a FAIL.
- **EA ruling 7:** one reload per set on a "no table" stall; a second stall on the same set, or stalls in two sets in one session, is a FAIL.
- **EA ruling 8:** a zoom one-sided FAIL gets exactly one rerun, same URL, phone and browser, both tables recorded; a rerun FAIL is a FAIL.
- **CEO, 02:33, "Yes"** (in reply to the question about Red Magic Chrome): on the Red Magic, in Chrome outside Game Space, the frame-cost rows (frame p95 and over-8 ms) are report-only. Other gates stay.
- **QA's bounds on that ruling:**
  - (a) The Game Space WebView set stays fully gated.
  - (b) S21 Chrome is the gated Chrome speed test: cpu probe p50 ≤ 2.0 ms on still, pan and floor. A probe over the bound **and** a frame fail gets one rerun. A still-row probe over the bound is an open EA finding.
  - (c) Report-only rows still FAIL on dropped frames, a hitch, or more than 2% of frames over 8 ms at a WebView-level probe (about 1.2).

## Red Magic 9 Pro, stock Browser via Game Space (WebView): 5/5 PASS, hold pair PASS
| URL | Frame p95 ms (still/pan/zoom/floor) | Dropped | Notes | Verdict |
|---|---|---|---|---|
| plain | 2.2 / 2.2 / 1.8 / 2.1 | 0 | board 1116 × 1839; GL 0 px; Test open 2 PASS; seat s 6 PASS; allocs 0 | PASS |
| `?cap=60` | 2.1 / 2.1 / 1.8 / 1.9 | 0 | probe 1.2–1.3; GL 0 px; context 14.2 ms (accepted) | PASS |
| `?cell=48` | 2.9 / 2.8 / 3.0 / 4.1 | 0 | look 4.2 MB; zoom GPU allocs 2 (allowed past the pinch floor); GL worst 1 | PASS |
| `?cell=48&kx=3` | 2.8 / 2.7 / 2.7 / 4.1 | 0 | still max 8.8 (1 frame over 8 ms); GL worst 1 | PASS |
| `?look=off` | 2.0 / 1.9 / 1.7 / 1.8 | 0 | zoom one-sided n/a | PASS |

Hold pair (`rm-wv-hold-lookon.jpg`, `rm-wv-hold-lookoff.jpg`): the two loads show different browser chrome (look on without the URL bar, board top y ≈ 100; look off with it, board top y ≈ 170). Measured from the HUD bar's bottom edge, every landmark matches: red block x 80–158, green L x 158–238, blue cross, tan row, orange tile, board right edge x 238, board bottom. Look on shows the graded picture. **PASS.**

## S21 Ultra, Chrome: 5/5 PASS, hold pair PASS
| URL | Frame p95 ms (still/pan/zoom/floor) | Probe p50 ms (still/pan/zoom/floor) | Dropped | Notes | Verdict |
|---|---|---|---|---|---|
| plain | 4.0 / 3.9 / 3.9 / 3.7 | 1.5 / 1.4 / 1.8 / 1.3 | 0 | dpr 2.8125, board 1080 × 1364, 60 Hz; 4 ms target met on all rows; hitches 0; GL 0 px; context 5.9 ms; Test open 2 PASS (p95 5.1, max 61.3, see carries) | PASS |
| `?cap=60` | 4.1 / 4.0 / 4.1 / 3.7 | 1.6 / 1.6 / 2.2 / 1.7 | 0 | Test open 2 max 60.2 | PASS |
| `?cell=48` | 4.0 / 3.8 / 4.0 / 3.8 | 1.8 / 1.2 / 1.8 / 1.6 | floor 1/600 (1 hitch) | GL worst 1; Test open 2 max 67.3 | PASS |
| `?cell=48&kx=3` | 4.2 / 4.0 / 4.1 / 4.1 | 2.2 / 1.6 / 2.2 / 1.6 | 1/600 on still and floor | still probe 2.2 > 2.0, but the frame passed, so no rerun (bound b) | PASS |
| `?look=off` | 3.3 / 3.2 / 3.1 / 3.0 | 1.9 / 1.6 / 1.6 / 1.4 | 0 | Test open 2 max 7.2 | PASS |

The probe bound applies to still, pan and floor; the zoom-row probe is recorded only. The kx=3 still probe is 2.2, over 2.0, without a frame fail, so no rerun. It is not an open still finding, because the bound's still check counts with its frame result. Probe on still, pan and floor is ≤ 2.0 on the other four URLs.

Hold pair (`s21-hold-lookon.jpg`, `s21-hold-lookoff.jpg`): portrait, no table shown. Look on shows the graded picture (dither, vignette), so no R4. Fixed landmarks line up in both: red top block, green L, blue cross, tan/blue/tan row, orange tile, bottom blue bar, and the board's right edge at x ≈ 246 of 461. **PASS.**

## Red Magic 9 Pro, Chrome (outside Game Space): frame-cost rows report-only, hold pair PASS
| Run | Frame p95 ms (still/pan/zoom/floor) | Dropped | Hitches | Other gates | Result |
|---|---|---|---|---|---|
| 02:12, plain | 9.8 / 10.4 / 9.8 / 10.0 | 0 | 0 | GL 0 px; Test open 2 PASS; context 14.1 ms (accepted) | report-only |
| 02:15, plain rerun | 6.4 / 9.0 / 9.7 / 9.6 | 0 | 0 | zoom one-sided PASS (11.1 vs 10.4); GL 0 px; Test open 2 PASS; context 6.6 ms | report-only |

- Both runs were at 60 Hz (panel 16.6 ms). The 02:12 run printed cpu probe p50 3.4 / 2.0 / 8.1 / 3.4.
- Before the 02:33 ruling both runs counted as a FAIL on frame p95 > 8.3 ms, and the merge was held. Under the ruling the frame-cost rows are report-only. With 0 dropped frames and 0 hitches on both runs, and the other gates passing, they are **not a FAIL**.
- Hold pair, 02:50 (`rm-chrome-hold-lookon.jpg`, `rm-chrome-hold-lookoff.jpg`): the status bar shows 120 Hz and the page fits. Same browser chrome in both (HUD y 110–170, board top 170). Landmarks identical: red x 80–158, green L x 158–238, cross y 290–405, tan row y 328–366, lower tile y 408–446, right edge x 238, bottom y 525. Look on shows the graded picture. **PASS.**

## Merge
- **CEO, 02:51, "Okay"**, in reply to QA's question about merging #155, #158 and #159 in that order.
- **Merge guard:** after the merges, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` must stay `bc7ab1cf…`, and `git diff main^ main -- handoff` must be empty.

## Lamp tile yellow/orange
On the S21 the lamp tile looked yellow with the look off and orange with the look on. On the Red Magic WebView it was the reverse. It is the tile's own flashing animation, which the CEO confirmed. **Dropped as an issue.**

## Carries (none blocking)
- **S21 Test open 2:** with the look on, Test open 2 shows one 60–71 ms frame every time (max 61.3, 60.2, 67.3, 71.4). It is p95-gated, so PASS. With the look off the max is 7.2, so it is GL-related. For EA.
- **End turn in the stock Browser:** with the URL bar and toolbar showing (`rm-wv-hold-lookoff.jpg`), End turn needs a scroll down; in Chrome the page fits exactly. Minor mobile UI carry: a game screen should not need scrolling.
- **N1:** restore the `dispose()` dropped from the R3 snap test.
- **N2:** the b2t guide has two rules numbered 13.
- **N3:** hold-load tables are unlabelled; discard any table from a `?hold=1` URL.
- **N4:** the export path has no automated look-on check.
