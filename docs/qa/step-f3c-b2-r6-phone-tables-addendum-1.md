# F3c-b2 r6 phone tables, addendum 1 (QA)

Adds runs 9 and 10 to `step-f3c-b2-r6-phone-tables.md` (sha256 `110c94ef…1dd9`, on main). Build: gh-pages `e8973b7d` from `c3bebecf`, live at https://g-tileengine.github.io/tileengine/f3c-b/. Gates as in the r6 served check and the main doc.
Runs 9 and 10: the CEO, 2026-12-13 12:10 London, S21 Ultra in Chrome (UA "Android 10; K"), from the full table text. Both: dpr 2.8125, board 1080×1364, s 6, `?cap=60`, look on, panel 16.7 ms, zoom s 17 down to 8 and back, floor pan at s 8.

**Verdict stays FAIL.** The S21 `?cap=60` rows themselves pass, but run 9 starts at s 9 against seat s 6 (V2), both runs have a `size` setup frame over 8 ms, and run 10's zoom steps are 1.4 ms above the other graded frames. With the main doc, that makes four open items for EA.

## The two runs

| Item | Run 9: S21 ?cap=60 #1 | Run 10: S21 ?cap=60 #2 |
|---|---|---|
| Context (reported) | 6.9 in a 7.5 ms frame | 31.6 in a 32.4 ms frame |
| Worst other setup frame | **9.0 F** (size 0.0 in a 9.0 ms frame) | **8.5 F** (size 0.1 in an 8.5 ms frame) |
| First graded frame | 5.8 PASS | 4.5 PASS |
| First drawn frame | **s 9 vs seat s 6, FAIL (V2)** | s 6 = seat s 6, PASS |
| still p95 | 4.1 (max 8.4, dropped 0) PASS | 4.1 PASS |
| pan p95 | 3.9 (dropped 0.5%) PASS | 3.8 PASS |
| zoom p95 | 3.9 (max 11.2) PASS | 3.9 PASS |
| floor p95 | 4.0 PASS | 3.8 PASS |
| Zoom: steps / other graded / reused p95 | 3.5 / 4.2 / 3.9 (steps 0.7 below) PASS | **5.4 / 4.0** / 3.7 (steps 1.4 above) **FAIL** |
| GPU allocs | 0 on every row | 0 on every row |
| blit p95 / cpu probe p50 | 0.2 / 1.1–1.2 | 0.2 / 1.2–1.3 |
| Look memory | 3.9 MB | 0.7 MB |
| GL vs the JS reference | 0 px off, worst 0 | 0 px off, worst 0 |
| Test open 2 | setup 0, p95 6.7, max 71.4, PASS | setup 0, p95 6.5, max 67.0, PASS |
| Context lost | no | no |

All rows have 600 frames. Dropped stays at or under 0.5% on every row.

## Updated findings (the main doc's findings 1 to 8 stand unless changed here)

- **F1 (main doc finding 1), unchanged and still the deciding failure:** Red Magic WebView, the copy of the graded picture onto the board costs 8.2 to 9.2 ms with the look on, against 0.5 to 0.7 ms with it off. On the S21 the same blit is 0.2 ms.
- **F2, V2 repeats on `?cap=60` (replaces main doc finding 5, "watch item"):** the first drawn frame is at the page's own fitted scale in run 4 (Red Magic `?cap=60`, s 11 against seat 6) and in run 9 (S21 `?cap=60`, s 9 against seat 6). The plain runs (1, 3, 6, 7, 8) and run 10 start at the seat. So V2 shows in one of the two `?cap=60` runs on the S21 and in the one Red Magic `?cap=60` run, and in no plain run so far. That fits a race between the trial seating the camera and the page's first drawn frame, which the cap changes the timing of, rather than a fixed fault. It is a real seat race and no longer a watch item. The s 9 on the S21 is the same fitted scale as r5's V2.
- **F3, the `size` setup frame goes over 8 ms in 4 runs:** 9.0 (run 9) and 8.5 (run 10) on the S21, 10.1 (run 6) and 8.8 (run 7) on the Red Magic. In each the `size` stage itself reports 0.0 to 0.1 ms of CPU work, so the time in that frame is something else landing in it (GPU work finishing, or a wait), not the stage's own call. Run 4's 21.0 ms was the `check` stage, a separate case. The S21 plain runs pass this item (4.4, 7.5).
- **F4, zoom gap on the S21:** run 10 scale steps p95 5.4 against other graded 4.0, 1.4 ms above, so it fails the zoom gate even read one-sided ("no more than 1 ms above"). Run 9 passes (3.5 against 4.2, steps below). The S21 plain runs passed (gaps at or under 0.4 ms). The main doc's finding 6 (run 4, steps 3.7 ms below other graded) is the other direction and stays as written.
- **Memory reading, not a gate:** run 9 prints 3.9 MB of look memory and run 10 prints 0.7 MB, on the same phone and set. Both are under 8 MB. Not explained; worth a look when EA reads the tables.

## For EA (all sent alongside F1)
1. F1: the WebView blit.
2. F2: V2 on `?cap=60`, a seat race on both phones.
3. F3: the `size` setup frame over 8 ms with about 0 ms of stage work.
4. F4: the S21 `?cap=60` zoom steps 1.4 ms above the other graded frames.

## Next
Runs paused until the fix. #155, #156 and #157 stay unmerged. Still not run: S21 `?cell=48`, `?look=off`, `?cell=48&kx=3` and the `?cell=48` recording; Red Magic `?cell=48` and `?cell=48&kx=3`; a clean Red Magic Chrome rerun.
