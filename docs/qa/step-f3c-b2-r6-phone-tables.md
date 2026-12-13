# F3c-b2 r6 phone tables (QA)

Build: gh-pages `e8973b7d` from `c3bebecf` (PR #157 on #156 and #155), live at https://g-tileengine.github.io/tileengine/f3c-b/ (QA served check PASS).
Runs: 2026-12-13, 11:30 to 11:54 London. Runs 1 to 5 were relayed by CoS (11:30 to 11:41). Runs 6 to 8 were sent by the CEO in QA's chat (11:46 and 11:54); QA has the full table text of runs 7 and 8, and the figures for runs 1 to 6 are as relayed. The CEO confirmed that runs 7 and 8 were in the Red Magic's stock "Browser", a WebView, opened through Game Space. Chrome cannot run in Game Space on that phone, and rAF stayed at 60 Hz even in Game Space.
Gates (r6 served check): context stage reported, not gated; every other setup frame ≤ 8 ms; first graded frame ≤ 8 ms; Test open 2 shows `GL setup calls 0`; the first-frame line PASS and no frame at another zoom (no V1, no V2); zoom row, plain and ?cap=60 only: scale-step p95 ≤ 8.3 ms and within 1 ms of the other graded frames' p95, GPU allocs 0; every row p95 ≤ 8.3 ms, dropped ≤ 1%, no context loss, ≥ 600 frames, GL 0 px off (only the 48 px floor pan is covered by the CEO's "fix later").

**Verdict: FAIL.** On the Red Magic, in the stock Browser (WebView), every look-on row fails (p95 10.7 to 12.1 ms, dropped 3.8 to 10.0%), and the size setup frame (8.8 ms) and the first graded frame (12.2 ms) fail too. The per-frame copy of the drawn picture onto the board (`blit p95`) costs 8.2 to 9.2 ms with the look on, against 0.5 to 0.7 ms with it off in the same session, while the look's own CPU side stays at 1.0 to 1.6 ms and reused frames pay it too. This is the "GL straight to the board" carry now biting, and it is a real r6 failure. The Red Magic Chrome runs sat at a 60 Hz panel with a throttled floor (the ?look=off floor is 8.7 ms), so they are inconclusive and need a clean rerun. The S21 Ultra passes both plain runs, but its other sets were not run. #155, #156 and #157 stay unmerged. EA has been asked for a fix design, with a WebView set added to the phone list. Runs are paused until the fix.

## The runs

| # | Phone, set | Via | Browser | Result |
|---|---|---|---|---|
| 1 | S21 Ultra, plain #1 | CoS 11:30 | (not stated) | PASS |
| 2 | S21 Ultra, plain #2 | CoS 11:35 | (not stated) | PASS |
| 3 | Red Magic, plain #1 | CoS 11:35 | Chrome | zoom 9.5 FAIL |
| 4 | Red Magic, ?cap=60 (run A) | CoS 11:41 | Chrome | check 21.0 FAIL, first graded 8.5 FAIL, first drawn s 11 vs seat 6 FAIL |
| 5 | Red Magic, ?look=off (run B) | CoS 11:41 | Chrome | floor 8.7 FAIL (baseline) |
| 6 | Red Magic, plain | CEO 11:46 | Chrome ("Android 10; K") | size 10.1 FAIL, zoom 9.4 FAIL, floor 9.7 FAIL |
| 7 | Red Magic, plain | CEO 11:54 | stock Browser (WebView, "Android 16; NX769J … wv"), Game Space | all 4 rows FAIL, size 8.8 FAIL, first graded 12.2 FAIL |
| 8 | Red Magic, ?look=off | CEO, same session | stock Browser (WebView), Game Space | PASS, every row 1.7 to 2.2 |

Not run: S21 ?cap=60, ?cell=48, ?look=off and ?cell=48&kx=3; Red Magic ?cell=48 and ?cell=48&kx=3; the S21 ?cell=48 recording.

## Frame p95 ms (still / pan / zoom / floor); F = fail

| Run | still | pan | zoom | floor |
|---|---|---|---|---|
| 1 S21 plain #1 | 3.6 | 3.5 | 3.6 | 3.7 |
| 2 S21 plain #2 | 3.6 | 3.6 | 3.4 | 3.3 |
| 3 Red Magic plain #1, Chrome | 3.9 | 4.5 | **9.5 F** | 6.7 |
| 4 Red Magic ?cap=60, Chrome | 5.0 | 5.4 | 6.5 | 7.9 |
| 5 Red Magic ?look=off, Chrome | 8.3 | 8.1 | 7.7 | **8.7 F** |
| 6 Red Magic plain, Chrome | 6.7 | 6.0 | **9.4 F** | **9.7 F** |
| 7 Red Magic plain, WebView | **11.6 F** | **11.1 F** | **10.7 F** | **12.1 F** |
| 8 Red Magic ?look=off, WebView | 2.2 | 2.0 | 1.7 | 1.9 |

Run 7 also drops frames: 4.8%, 4.0%, 3.8% and 10.0% (gate 1%), with 237, 236, 155 and 246 frames over 8 ms, and 3, 5, 5 and 2 hitches. Run 8 drops 0.
For comparison, r5: Red Magic plain zoom 10.3 and 8.6, pan 8.7 and 5.2; S21 plain 3.8 to 4.3.

## Zoom scale-step p95 vs other graded frames (ms)

| Run | steps | other graded | reused | Reading |
|---|---|---|---|---|
| 1 S21 plain #1 | 3.9 | 4.0 | | PASS |
| 2 S21 plain #2 | 3.4 | 3.8 | | PASS |
| 3 Red Magic plain #1 | **10.6** | 10.6 | 9.2 | steps over 8.3, FAIL (gap 0.0) |
| 4 Red Magic ?cap=60 | 6.5 | 10.2 | | steps under 8.3, but 3.7 ms **below** other graded: misses the "within 1 ms" wording (see finding 5) |
| 6 Red Magic plain | **10.1** | 10.7 | 8.1 | steps over 8.3, FAIL (gap 0.6) |
| 7 Red Magic plain, WebView | **12.2** | 10.7 | 10.6 | steps over 8.3, FAIL (gap 1.5) |

Run 5 and run 8 are look-off, not gated. In r5 the Red Magic plain steps were 11.9 vs 9.6 and 10.4 vs 8.6.

## GL setup, first graded frame and first drawn frame (ms)

| Run | Context (reported) | Worst other setup frame | First graded frame | First drawn frame |
|---|---|---|---|---|
| 1 S21 plain #1 | 19.8 | 4.4 | 7.5 | at the seat, PASS |
| 2 S21 plain #2 | 17.9 | 7.5 (size, closest to the gate) | 7.3 | (not relayed) |
| 3 Red Magic plain #1 | (not relayed) | 7.2 (size) | 4.9 | seat PASS |
| 4 Red Magic ?cap=60 | (not relayed) | **21.0 F** (check) | **8.5 F** | **s 11 vs seat 6, FAIL** |
| 6 Red Magic plain | (not relayed) | **10.1 F** (size) | 5.5 | seat PASS |
| 7 Red Magic plain, WebView | 27.2 in a 29.2 frame | **8.8 F** (size 0.1 in an 8.8 frame) | **12.2 F** | s 6 = seat 6, PASS |
| 5, 8 ?look=off | n/a | none | n/a | PASS (run 8) |

## Blit, CPU probe, Test open 2, GL check

- **Blit p95 (the copy of the drawn picture onto the board):** run 6 (Red Magic Chrome, look on) 0.2. Run 7 (Red Magic WebView, look on) **8.3, 8.3, 8.2, 9.2**, and 10.5 on Test open 2. Run 8 (Red Magic WebView, look off) 0.7, 0.6, 0.5, 0.6, and 0.6 on open 2. Run 5 (Red Magic Chrome, look off) 1.0 to 1.3.
- **CPU probe p50:** run 3 2.1 to 3.5; run 5 3.4 to 4.0; run 6 2.0 to 3.4; run 7 1.2 to 1.6; run 8 1.3 to 1.5. The WebView's probe is not slower than Chrome's, so a slower CPU clock does not explain run 7.
- **Look p95 (CPU side) in run 7:** 1.0 to 1.4 (upload 0.8 to 1.2, GL draw 0.1, composite 0.2 to 0.3).
- **Test open 2:** `GL setup calls 0` on every run where it was relayed (runs 1, 2, 6, 7, 8). Frame p95: S21 6.0 and 3.9 (max 54.6 and 48.9); Red Magic Chrome 6.2, 6.1, 6.0 (max 30.9 and 38.1); Red Magic WebView look on 11.9 (blit 10.5), look off 1.5 (max 10.4). The S21 maxima are single long frames in an otherwise passing open; not gated.
- **GL vs the JS reference:** 0 px off (worst 0 or 1) wherever relayed (runs 1, 3, 4, 6, 7). PASS.
- **GPU allocs:** 0 on runs 1, 2, 3, 6 and 7, and 0 in frames that drew anew. PASS.
- **Panel:** runs 3 and 6 print 16.6 ms (60 Hz) although the Red Magic's status bar showed 120 Hz; run 7 prints 16.6 ms in Game Space too. Run 4 was capped at 60 Hz by `?cap=60`.

## Gate results

| # | Item | Result |
|---|---|---|
| 1 | Context stage reported | Reported: S21 19.8 and 17.9; Red Magic WebView 27.2. CoS choice A, not a CEO ruling. |
| 2 | Other setup frames ≤ 8 ms | **FAIL**: Red Magic ?cap=60 check 21.0; Red Magic plain Chrome size 10.1; Red Magic WebView size 8.8. PASS on the S21 (4.4, 7.5) and Red Magic plain #1 (7.2). |
| 3 | First graded frame ≤ 8 ms | **FAIL**: Red Magic ?cap=60 8.5; Red Magic WebView 12.2. S21 7.5 and 7.3 PASS. |
| 4 | Test open 2 `GL setup calls 0` | PASS wherever relayed. |
| 5 | First-frame line, no V2 | **FAIL once**: run 4 first drawn at s 11 against seat 6. PASS in runs 1, 3, 6, 7, 8. Watch item. |
| 6 | Zoom steps, plain and ?cap=60 | **FAIL** on the Red Magic: plain steps 10.6, 10.1, 12.2 (over 8.3); ?cap=60 steps 3.7 ms below other graded. S21 PASS (gaps ≤ 0.4 ms). |
| 7 | Row p95 ≤ 8.3, dropped, GL | **FAIL** on the Red Magic: Chrome plain zoom 9.5 and 9.4, floor 9.7; WebView all four rows 10.7 to 12.1 with 3.8 to 10.0% dropped. S21 PASS, both plain runs. Red Magic Chrome ?look=off floor 8.7 FAIL (baseline, not the look). |

## Findings

1. **Red Magic WebView: the board copy costs 8 to 10 ms with the look on (the deciding failure).** In run 7 the `blit p95` is 8.2 to 9.2 ms on every row and 10.5 ms on open 2, against 0.5 to 0.7 ms in run 8 with the look off, in the same WebView session. The look's own CPU side is 1.0 to 1.6 ms and the composite onto the art view is 0.2 to 0.3 ms, so the frame p95 of 10.7 to 12.1 ms is mostly the blit. Reused frames pay it too (reused p95 10.6 on the zoom row), so it is not the grading work. In Chrome on the same phone the look-on blit is 0.2 ms (run 6), so this is specific to the WebView.
   - **What the blit is (code, c3bebecf).** `raf-driver.ts` draws the art canvas onto the board with `main.drawImage(artC, …)` (L110). The trial counts as `blit` a `drawImage` on the board's 2D context whose source is an `OffscreenCanvas` (`trial.ts` L107). With the look on, `artC` is the OffscreenCanvas that the GL look grades (`raf-driver.ts` L69); with the look off, the page draws through its plain path. So the cost appears when the board copies a graded OffscreenCanvas, and the WebView seems to pay far more for that copy than Chrome does. This is read from the served code and the two tables; QA did not run the page on a phone.
   - **Carry.** This is the carry "GL straight to the board": draw the graded picture to the board directly instead of copying it through the art canvas. It was not needed while Chrome's blit was 0.2 ms; on the WebView it decides the rows. It is a real r6 failure, not phone noise: every row fails, with 3.8 to 10% dropped, and the look-off run in the same session passes.
2. **The Red Magic Chrome runs are inconclusive.** Runs 3, 4 and 6 print a 16.6 ms panel (60 Hz) although the status bar showed 120 Hz, and the ?look=off baseline (run 5) has rows of 7.7 to 8.7 ms with the floor failing at 8.7. A baseline that slow means the phone's floor was throttled or busy, so the look-on misses in Chrome (plain zoom 9.5 and 9.4, floor 9.7) cannot be charged to the look. They need a clean rerun with the phone cool, on mains or battery as before, and the refresh setting checked, with ?look=off run in the same session.
3. **Setup frames over 8 ms remain on the Red Magic.** Run 4 reports `check` at 21.0 ms, run 6 `size` at 10.1 ms, run 7 `size` at 8.8 ms with 0.1 ms of CPU in that frame. As in r5, the stage timer sees the CPU call only, so the long frame is most likely the GPU finishing the work. The S21 passes (4.4 and 7.5). Run 4 and run 6 are Chrome under the throttled floor of finding 2; run 7 is not, so the WebView size frame is a real miss.
4. **First graded frame.** S21 7.5 and 7.3 PASS, against 10.0 and 13.0 in r5: the r6 split helps there. Red Magic: 4.9 and 5.5 in Chrome PASS, 8.5 in ?cap=60 FAIL, 12.2 in the WebView FAIL. The WebView figure fits finding 1, since the first graded frame also copies the picture to the board.
5. **Run 4, first drawn at s 11 against seat s 6.** The page's own fitted scale on the Red Magic board is s 11, the same value as r5's V2 (r5 tables, finding 6). The header shows no resize, so this is not explained by the window-resize reseat of the #157 review. It appeared once, and not in runs 6 to 8, where the first drawn frame is at the seat. Watch item: rerun ?cap=60 on a clean Red Magic and record the start.
6. **Run 4 zoom wording.** Scale steps p95 6.5 is under 8.3, but 3.7 ms below the other graded frames (10.2). The gate says "within 1 ms of its other graded frames", which is two-sided, so as relayed it misses. A step cheaper than the other frames is not the zoom-step spike the gate was written for, and the other graded frames being slower fits the throttled floor of finding 2. QA reads it as inconclusive with the rest of the Chrome runs, and flags the wording for CoS: it should be "no more than 1 ms above", if that is what was meant.
7. **Red Magic zoom steps over 8.3 ms** (10.6, 10.1, 12.2) repeat r5's 10.4 to 11.9, but are close to the other graded frames (gaps 0.0, 0.6, 1.5). In the WebView the blit is paid on every frame, so the whole zoom row is slow; in Chrome the throttled floor applies. The Red Magic zoom-step item stays open until a clean rerun.
8. **S21 Ultra.** Both plain runs pass every item, with rows 3.3 to 3.7 ms and open 2 at 0 setup calls. The other S21 sets (?cap=60, ?cell=48, ?look=off, ?cell=48&kx=3) and the ?cell=48 recording were not run, so the S21 is not fully graded.

## For EA

1. Red Magic WebView (stock Browser, Game Space): the blit of the graded OffscreenCanvas onto the board costs 8.2 to 9.2 ms per frame, against 0.5 to 0.7 ms with the look off and 0.2 ms in Chrome. Design the "GL straight to the board" carry, or another way to put the graded picture on the board without that copy, and measure it in the WebView.
2. Setup frames over 8 ms on the Red Magic (`size` 10.1 and 8.8, `check` 21.0), and the WebView first graded frame (12.2).
3. Red Magic zoom-step p95 of 10.1 to 12.2, after a clean Chrome rerun.

## Next

- EA: fix design, with a WebView set added to the phone list.
- Runs paused until the fix. Then: clean Red Magic Chrome rerun (plain, ?cap=60, ?look=off), the Red Magic WebView again, and the S21's remaining sets and ?cell=48 recording.
- #155, #156 and #157 stay unmerged.
