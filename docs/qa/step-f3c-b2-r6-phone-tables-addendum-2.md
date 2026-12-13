# F3c-b2 r6 phone tables, addendum 2 (QA)

Adds the CEO's remaining S21 Ultra runs (11 to 16) to `step-f3c-b2-r6-phone-tables.md` (sha256 `110c94ef…1dd9`) and addendum 1 (`468ee177…a378`). Build: gh-pages `e8973b7d` from `c3bebecf`, live at https://g-tileengine.github.io/tileengine/f3c-b/. Gates as in the r6 served check and the main doc.
All six runs: the CEO, 2026-12-13, 12:14 to 12:22 London, S21 Ultra in Chrome (UA "Android 10; K"), dpr 2.8125, board 1080×1364, s 6, panel about 16.7 ms. QA has the full table text of runs 15 and 16; runs 11 to 14 are as relayed.

**Verdict stays FAIL.** The S21 set is now complete. On the S21 the frame-cost rows pass, apart from run 12's dropped-frame gaps; the S21 failures are F2 (V2 seat race), F3 (`size` setup frame), F4 (zoom gap) and F5 (first graded frame, by a hair). On the Red Magic, F1 (WebView blit) still stands. #155, #156 and #157 stay unmerged. Everything has been sent to EA.

## The six runs

| Run | Set | Context (reported) | Worst other setup frame | First graded frame | First drawn frame | Rows p95: still / pan / zoom / floor | Result |
|---|---|---|---|---|---|---|---|
| 11 | ?cell=48 #1 (12:14) | 16.1 | **9.2 F** (size) | 7.8 PASS | seat PASS | 4.6 / 4.4 / 3.9 / 3.8; dropped 0 to 0.3% | rows PASS |
| 12 | ?cell=48 #2 | 28.4 | **8.5 F** (size) | 5.7 PASS | seat PASS | 4.0 / (pan) / 3.8 / 3.9; dropped still **1.5% F**, pan 0.8%, zoom **1.2% F**, floor 1.0% printed FAIL | still and zoom **FAIL** on dropped |
| 13 | ?look=off #1 (12:17) | n/a | none | n/a | seat PASS | 3.0 to 3.8; dropped ≤ 0.2% | PASS |
| 14 | ?look=off #2 | n/a | none | n/a | seat PASS | 3.1 to 3.9 (still max 18.5) | PASS |
| 15 | ?cell=48&kx=3 #1 (12:22) | 5.6 | 3.6 PASS (size) | **8.1 F** | seat PASS | 4.4 / 4.3 / 4.0 / 4.3; dropped 0.8 / 0.5 / 0.2 / 0.3% | rows PASS |
| 16 | ?cell=48&kx=3 #2 | 6.2 | **9.1 F** (size) | 7.1 PASS | **s 9 vs seat s 6, FAIL (V2)** | 4.2 / 4.5 / 4.3 / 4.5; dropped 0.3 / 0.8 / 0.0 / 0.5% | rows PASS |

Zoom rows:
- Run 11: steps 3.8, other graded 3.8, GPU allocs 2.
- Run 12: steps **5.9** against other graded 4.0 (1.9 above), allocs 2.
- Run 15: steps 4.5, other graded 4.5, allocs 2.
- Run 16: steps 4.7, other graded 5.7, allocs 0.
- The zoom-step gate is read on plain and `?cap=60` only, so these are recorded, not gated.

Other columns:
- **Look memory:** 0.7 MB on the still and pan rows, then 3.9 MB from the zoom row on (runs 11 and 15). Run 16 shows 3.9 MB from the still row on.
- **GL vs the JS reference:** 0 px off (worst 0 or 1) in every run.
- **Test open 2:** setup 0 wherever relayed. Frame p95: run 11 6.3 (max 72.9), run 12 6.0 (max 82.7), run 13 3.2 (max 8.3), run 14 3.0, run 15 7.2 (max 71.8), run 16 6.5 (max 73.7). The maxima are single long frames in otherwise passing opens; not gated.
- **Context lost:** no.

## Updated findings (earlier findings stand unless changed here)

- **F1, unchanged:** Red Magic WebView, the blit of the graded picture onto the board costs 8.2 to 9.2 ms with the look on, against 0.5 to 0.7 ms with it off.
- **F2, V2 is an intermittent seat race, not specific to `?cap=60`:** it hit 3 times in about 16 runs: Red Magic `?cap=60` at s 11 (run 4), S21 `?cap=60` at s 9 (run 9), S21 `?cell=48&kx=3` at s 9 (run 16). Run 16 is not capped, so the cap is not the cause.
  - **Side effect seen in run 16:** the first drawn frame was off the seat, and the look memory is 3.9 MB from the still row on, where runs 11 and 15 show 0.7 MB until the zoom row. Run 16's zoom row then shows 0 GPU allocations, where runs 11, 12 and 15 show 2. So the off-seat first frame grows the look's capacity early, and the zoom row does not need to grow it later.
  - **Counter gap:** the header's "GPU allocs in frames that drew anew so far" reads 0 in run 16, so it does not show the allocations that the off-seat start caused. This is read from the printed memory and alloc columns; QA did not run the page.
- **F3, the `size` setup frame over 8 ms in 7 runs:** 9.0, 8.5 (S21 `?cap=60`), 10.1, 8.8 (Red Magic), 9.2, 8.5 (S21 `?cell=48`), 9.1 (S21 `?cell=48&kx=3` #2). The stage itself reports about 0.0 to 0.1 ms of CPU work each time, so the time is something else landing in that frame. Run 15 passes it (3.6).
- **F4, zoom gap above the other graded frames:** 1.4 ms in run 10 (S21 `?cap=60`) and 1.9 ms in run 12 (S21 `?cell=48`; recorded, not gated there).
- **F5, first graded frame over 8 ms by a hair:** run 15, 8.1 ms. Other S21 look-on first graded frames: 7.5, 7.3, 5.8, 4.5, 7.8, 5.7, 7.1.
- **F6, dropped share printed FAIL at exactly 1.0%:** in run 12 the floor row printed FAIL with 6 of 600 dropped (1.0%), while the header says dropped ≤ 1%. QA's reading of the code (c3bebecf): the row passes when the share `pct` is at most `GATE.droppedPct` (1) (`trial.ts` L180), and `pct` is the dropped count over the gaps counted. If that count is 599 rather than 600, 6 drops is 1.0017%, over 1, and prints as 1.0%. That would explain it, but it is not confirmed, because QA does not have run 12's table text. Sent to EA as drift.
- **Run 12 dropped-frame gaps:** still 1.5% and zoom 1.2% are real misses of the 1% gate, with row p95 of 4.0 and 3.8 ms. Run 11 on the same set dropped 0 to 0.3%. So the misses are in one of the two runs, with cheap frames; the cause is not shown.

## Positives on the S21
- **r5 item 4 (`?cell=48` zoom spikes) is fixed on the S21:** zoom p95 3.8 to 4.3 ms, with at most 2 GPU allocations. In r5 the S21 `?cell=48` zoom steps were 17.3 ms against 4.2, with 6 allocations.
- The S21 `?look=off` baseline is clean: rows 3.0 to 3.9 ms, dropped ≤ 0.2%.
- GL vs the JS reference is 0 px off everywhere.
- Test open 2 never ran a setup call.

## For EA
1. F1: the WebView blit.
2. F2: the intermittent V2 seat race, and the counter that misses the off-seat start's allocations.
3. F3: the `size` setup frame over 8 ms with about 0 ms of stage work.
4. F4: zoom steps above the other graded frames (1.4 and 1.9 ms).
5. F5: the first graded frame at 8.1 ms.
6. F6: the dropped share printed FAIL at 1.0%.

## Next
Runs paused until the fix. Still open on the Red Magic: a clean Chrome rerun, the WebView again, and `?cell=48` and `?cell=48&kx=3`. The S21 `?cell=48` recording is not among these runs. #155, #156 and #157 stay unmerged.
