# F3c-b2 r5 phone tables (QA)

Build: gh-pages 504d8f67 from 15d6ab9c (PR #154 on #153), live at https://g-tileengine.github.io/tileengine/f3c-b/
Runs: the CEO, 2026-12-12, about 17:14–17:23 London, Red Magic 9 Pro and Samsung S21 Ultra, from screenshots read by QA, plus one screen recording (S21, ?cell=48). Two runs per set, except S21 ?cell=48 (one run).
Gates (r5 served check): context stage reported, not gated; every other setup stage frame ≤ 8 ms; first graded frame ≤ 8 ms; Test open 2 shows `GL setup calls 0`; no V1 blip; zoom row, plain and ?cap=60 only: scale-step p95 ≤ 8.3 ms and within 1 ms of other-frames p95, GPU allocs 0; every row p95 ≤ 8.3 ms, dropped ≤ 1%, no context loss, ≥ 600 frames, GL 0 px off (only the 48 px floor pan is covered by the CEO's "fix later").
Maker-Test recording: no maker build with r5 code is published, so that item is dropped for r5. It is a carry for the first published maker build with the GPU look, not missing and not failed. Test open 2 covers the second open, and the trial-page recording covers V1.

**Verdict: FAIL.** Setup stage frames over 8 ms on 4 of 11 look-on opens, first graded frame over 8 ms on 3 of 5 S21 look-on opens, and the Red Magic misses the zoom-step gate on all 4 plain and ?cap=60 runs and misses row p95 on 5 of 6 look-on runs. Test open 2 shows 0 setup calls everywhere, V1 is gone, the 48 px floor pan now passes on both phones, and the S21 passes every row. New: a start blip (V2) in the S21 ?cell=48 recording, where the board shows at the page's own seated scale (s 9) until the trial sets its zoom (s 6).

## Frame p95 ms (still / pan / zoom / floor); F = fail

| Set | Red Magic run 1 | Red Magic run 2 | S21 run 1 | S21 run 2 |
|---|---|---|---|---|
| plain | 4.9 / **8.7 F** / **10.3 F** / 7.7 | 4.0 / 5.2 / **8.6 F** / 7.4 | 4.1 / 4.0 / 3.8 / 3.9 | 4.3 / 4.1 / 3.9 / 3.8 |
| ?cap=60 | 3.8 / **9.2 F** / 7.9 / 6.7 | 5.1 / 5.0 / 6.3 / **9.2 F** | 4.5 / 4.0 / 4.0 / 4.0 | 4.2 / 4.2 / 4.0 / 3.9 |
| ?cell=48 | 4.1 / 6.8 / **9.0 F** / 6.8 | 4.1 / 5.9 / 6.2 / 5.0 | 4.1 / 4.0 / 4.3 / 4.9 | (one run) |
| ?look=off | 7.9 / 7.5 / 7.2 / **8.4 F** | 5.6 / **8.8 F** / 8.0 / 7.6 | 3.5 / 3.4 / 3.1 / 3.1 | 3.4 / 3.2 / 3.3 / 3.2 |

r4 for comparison: Red Magic plain floor 8.9–9.6 and first-run pan 9.3 failed; Red Magic ?look=off failed every row (8.4–8.7). In r5 the Red Magic ?look=off rows are mostly under 8.3, with two misses (floor 8.4, pan 8.8).

## Zoom scale-step p95 vs other frames (ms)

| Set | Red Magic run 1 | Red Magic run 2 | S21 run 1 | S21 run 2 |
|---|---|---|---|---|
| plain | **11.9 vs 9.6 F** | **10.4 vs 8.6 F** | 3.6 vs 3.8 | 4.0 vs 3.9 |
| ?cap=60 | **11.4 vs 7.9 F** | **7.6 vs 6.2 F** (gap 1.4) | 4.8 vs 3.9 | 4.2 vs 4.0 |
| ?cell=48 (not gated; GPU allocs 6) | **29.7 vs 8.8** | **16.0 vs 5.8** | **17.3 vs 4.2** | (one run) |
| ?look=off (not gated) | 10.0 vs 7.0 | 9.5 vs 7.6 | 3.5 vs 3.0 | 4.0 vs 3.2 |

r4 Red Magic look-on: 7.8–11.7 vs 6.7–7.5. r4 Red Magic ?look=off: 9.1 vs 8.3.

## GL setup and first graded frame (ms)

| Open | Context (reported) | Worst other setup stage frame | First graded frame |
|---|---|---|---|
| Red Magic plain 1 | 11.0 | **8.7 F** (alloc 0.1 in an 8.7 frame) | 2.7 |
| Red Magic plain 2 | 53.8 | 6.0 | 6.6 |
| Red Magic ?cap=60 1 | 5.9 | 7.8 (alloc 0.0 in a 7.8 frame) | 7.8 |
| Red Magic ?cap=60 2 | 6.1 | 3.1 | 7.8 |
| Red Magic ?cell=48 1 | 30.1 | 5.1 | 6.4 |
| Red Magic ?cell=48 2 | 8.9 | **9.9 F** (alloc 0.0 in a 9.9 frame) | 7.9 |
| S21 plain 1 | 62.2 | 8.0 (alloc 0.0 in an 8.0 frame) | **10.0 F** |
| S21 plain 2 | 53.3 | 7.9 (alloc) | **13.0 F** |
| S21 ?cap=60 1 | 33.0 | **9.2 F** (alloc 0.0 in a 9.2 frame; check 5.0 in 6.3) | 7.1 |
| S21 ?cap=60 2 | 26.3 | 4.2 | **8.6 F** |
| S21 ?cell=48 | 39.7 | **10.1 F** (stage cut off in the screenshot) | 5.4 |
| ?look=off, all 4 runs | n/a | none (no setup) | n/a |

Parallel compile: no on both phones.

## Test open 2, GL check, context loss

- **Open 2 `GL setup calls 0`:** yes on every run, look-on and look-off. PASS.
- **Open 2 frame p95:** Red Magic look-on 4.6–4.7, except ?cell=48 9.5 (max 12.6) and 9.8 (max 12.0). S21 3.4–4.7. Look-off: Red Magic 2.5 and 2.8, S21 2.8 and 3.4. Not a gated column, but the Red Magic ?cell=48 second open runs frames over 8 ms with no setup.
- **GL vs the JS reference:** 0 px off on the Red Magic; S21 worst 1 (?cell=48). PASS.
- **Context lost:** no, everywhere. **Dropped and frame counts:** no failure was read from the screenshots.

## Gate results

| # | Item | Result |
|---|---|---|
| 1 | Context stage reported | Reported: 5.9–53.8 ms on the Red Magic, 26.3–62.2 ms on the S21. Accepted by CoS's choice A, not a CEO ruling; goes to the CEO with these tables. |
| 2 | Other setup stage frames ≤ 8 ms | **FAIL**: 4 of 11 look-on opens (Red Magic plain 1 8.7, ?cell=48 2 9.9; S21 ?cap=60 1 9.2, ?cell=48 10.1). In each readable case the stage is alloc at about 0.0 ms CPU in a long frame. |
| 3 | First graded frame ≤ 8 ms | **FAIL**: S21 plain 1 10.0, plain 2 13.0, ?cap=60 2 8.6. Red Magic 2.7–7.9, all pass. |
| 4 | Test open 2 `GL setup calls 0` | PASS on every run. |
| 5 | No V1 blip | PASS: V1 is absent in the S21 ?cell=48 recording. But a new blip, V2, shows instead (finding 6). |
| 6 | Zoom steps, plain and ?cap=60 | **FAIL** on the Red Magic, all 4 runs (steps 7.6–11.9; gaps over other frames 1.4–3.5 ms). PASS on the S21 (gaps ≤ 0.9 ms). |
| 7 | Row p95 ≤ 8.3, dropped, context loss, frames, GL | **FAIL** on the Red Magic: plain pan 8.7 and zoom 10.3, plain zoom 8.6, ?cap=60 pan 9.2, ?cap=60 floor 9.2, ?cell=48 zoom 9.0; ?look=off floor 8.4 and pan 8.8. PASS on the S21, every row. The 48 px floor pan (?cell=48 floor) passes on both phones: 6.8 and 5.0 on the Red Magic, 4.9 on the S21. |
| – | Maker-Test recording | Carry for the first published maker build with the GPU look. |

## Findings

1. **Setup frames with almost no CPU work (gate 2 and 3).** The alloc stage reports about 0.0–0.1 ms of CPU work inside frames of 7.8–9.9 ms, and the S21's first graded frames reach 10.0 and 13.0 ms. The alloc stage (sun-gl.ts L80–89) grows the capacity, resizes the GL canvas and creates two textures with texStorage2D. The stage timer only sees the CPU call, so the extra time is most likely the GPU finishing the allocation or the first draws into the new textures, or the frame waiting on that work. These are real misses of the 8 ms backstop on both phones, spread across sets and runs, not one phone.
2. **S21 first graded frame.** It fails both plain runs (10.0, 13.0) and ?cap=60 run 2 (8.6), while the S21 rows themselves are 3.1–4.9 ms. It is the first draw after setup, so it fits the same GPU catch-up. The Red Magic passes this item.
3. **Red Magic zoom-step gap is not the GPU look or N1.** r4 put the Red Magic zoom-step cost (about 1.5× other frames) down to N1, the art canvas resizing on each zoom step. r5 keeps the art canvas at the GL capacity (raf-driver.ts L93, `Math.max(w, look.cap.w)`), yet the gap stays 1.4–3.5 ms on plain and ?cap=60. With ?look=off the gap is still there: 10.0 vs 7.0 and 9.5 vs 7.6 (+3.0 and +1.9 ms). With the look off, WebGL2 is denied, no capacity is made, and the art canvas follows the view (canvas2d.ts L107–108 resizes the canvas to the frame). So the residual is in the 2D/CPU zoom path (each step redraws the art at 1x and scales it to a new size) or in how this phone's clocks react to a scale change. The S21 shows almost no gap in any set (≤ 0.9 ms look-on, ≤ 0.8 ms look-off).
4. **?cell=48 capacity growth.** On both phones the ?cell=48 zoom row reports GPU allocs 6, and the scale-step p95 jumps to 29.7 and 16.0 on the Red Magic and 17.3 on the S21. The zoom walk at 48 px cells reaches views bigger than the capacity made at setup for the pinch floor, so the capacity grows during the row (sun-gl.ts L80–89). This row is not gated for the zoom-step item, but the spikes are large.
5. **Red Magic ?cell=48 second open.** Open 2 runs at p95 9.5 and 9.8 ms (max 12.0–12.6) with 0 setup calls, against 4.6–4.7 on the other Red Magic sets and 4.3 on the S21 ?cell=48. The second driver draws the same big 48 px view, so it may pay the same capacity growth or a heavier composite. Cause not confirmed.
6. **Start blip V2 (new), S21 ?cell=48 recording.** V1 (the floor-scale frame) is gone. Instead, from the board's first frame at 0.739 s to 1.856 s (about 1.13 s), the board is drawn at s 9: the orange tiles are 144 px against 96 px after, and art pixels are 9 px against 6 px. The map is anchored top-left, its right and bottom are off the board, and the pond's left rim is cut. The look turns on at 1.447 s while the board is still at s 9, so the plain and the graded picture both show it. At 1.872 s the board snaps once to s 6 (576 px wide, 1235 px bottom) and stays. During V2 the "YOUR TURN" banner is centred and hides Recentre; at the snap the banner is gone and Recentre shows.
   - **Likely cause (code, 15d6ab9c).** The play page seats its camera at its own fitted scale: `seatCam` (camera-touch.ts L13) sets `cam.s = max(box.s, floorS)`, and `box.s` is the largest integer scale that fits the whole map (`fit`, board.ts L70–74). For the S21 board (1080×1364) and the 6×9 map of 16 px cells, that is floor(min(1080/96, 1364/144)) = 9. The trial's `ready()` (trial.ts L223–235) waits until the board backing has held for SETTLE checks 200 ms apart, then hides the banner and sets the kit-smoke zoom, the largest s that still shows 160×112 art px: floor(min(1080/160, 1364/112)) = 6. So the page's seated view shows until `ready()` fires, and the snap and the banner hiding happen together. 9/6 = 1.5 matches the measured ratio.
   - **Why it shows in r5.** In r4 the look's setup drew inside frames, and the r4 recording shows the board at s 6 from its first board frame, with V1 later. In r5 setup runs one stage per frame that draws nothing (raf-driver.ts L138–139), and the board is up during that time and during the settle wait. The trial's ready code and camera set are the same as r4, and page.ts seating did not change in r5, so V2 is the page's normal seated view being visible for longer, not a wrong scale being computed. This is inferred from the code and the two recordings; QA did not run the page.
   - **Scope.** Only the S21 ?cell=48 recording exists. The seated and smoke scales do not depend on ?cell, so V2 is likely on every trial URL. On the Red Magic board (1116×1671) the same sums give seated s 11 against smoke s 6. The maker's own Test does not run the trial's `ready()`, so it would keep the seated scale; that is for the maker-Test carry to check.
7. **48 px floor pan fixed.** The r4 covered miss now passes on both phones (?cell=48 floor 6.8, 5.0, 4.9).
8. **Red Magic random row spikes.** Red Magic rows have 15–47 frames over 8 ms, against 0–8 on the S21, and the misses move between rows from run to run (pan, zoom, floor). With ?look=off the counts are 20–47 per row and two rows still miss (floor 8.4, pan 8.8). So the spikes are not caused by the GPU look. They fit the phone's own scheduling or clocks, or a cost shared by the 2D path. The S21 look-off rows are 3.1–3.5 ms.

## For EA

Fix or explain:
1. Setup frames over 8 ms with about 0 ms CPU in the alloc stage (Red Magic 8.7, 9.9; S21 9.2, 10.1), and the S21 first graded frame (10.0, 13.0, 8.6). Look at GPU work after allocation and on the first graded draw.
2. Red Magic zoom-step gap, now shown not to be the GPU look or N1 (it stays with ?look=off). Look at the 2D/CPU zoom path: the 1x art redraw and the scaled composite at each new scale.
3. ?cell=48 zoom steps of 16–30 ms with GPU allocs 6: the capacity grows during the zoom walk. Size the capacity for the largest view the 48 px walk reaches, or grow it before the rows.
4. Red Magic ?cell=48 Test open 2 at p95 9.5–9.8 ms with 0 setup calls.
5. V2: the trial shows the page's seated scale (s 9 on the S21) until `ready()`. Set the trial's zoom before the first draw, or seat the page at the trial zoom, so the start view does not change.

Likely phone noise:
- Red Magic random row spikes (15–47 frames over 8 ms per row, also with ?look=off, moving between rows). Worth confirming on the Red Magic with a steady clock, but no code cause is shown.
- The context stage (5.9–62.2 ms), reported under CoS's choice A.

Next: EA takes the list above. CoS routes the context-stage numbers to the CEO with these tables, and carries the maker-Test recording to the first published maker build with the GPU look.
