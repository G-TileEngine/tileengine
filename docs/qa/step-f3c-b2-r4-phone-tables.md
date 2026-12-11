# F3c-b2 r4 phone tables (QA)

Build: gh-pages 8e56ff14 from f4c15bab (PR #152 on #151), live at https://g-tileengine.github.io/tileengine/f3c-b/
Runs: the CEO, 2026-12-11, 21:27–21:50 London, Samsung S21 (dpr 2.8125, 60 Hz) and Red Magic (dpr 3, 61 Hz), from screenshots in QA's chat, plus one screen recording (S21, ?cell=48).
Gates: frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB, no context loss, ≥ 600 frames, GPU allocs 0; setup: no frame over 8 ms (CoS Q1 backstop).

**Verdict: FAIL on setup only.** The zoom fix works. Every play row passes on the S21. On the Red Magic, every play row passes on ?cap=60 and ?cell=48, but the plain runs fail floor (and pan on the first run). GPU context creation is one frame of 10–65 ms on every open on both phones. It cannot be split, so this needs a CEO ruling (routed via CoS) or a design change by EA.

## Frame p95 ms (still / pan / zoom / floor); F = fail

| Row | S21 | Red Magic |
|---|---|---|
| plain, run 1 | 4.3 / 4.1 / 4.0 / 4.1 | 6.5 / **9.3 F** / 7.5 / **9.6 F** |
| plain, reload | 3.8 / 3.8 / 3.4 / 3.5 | 4.3 / 7.2 / 6.8 / **8.9 F** |
| ?cap=60 | 5.2 / 4.9 / 4.7 / 4.7 | 4.6 / 4.5 / 6.8 / 4.1 |
| ?cell=48 | 5.0 / 5.0 / 4.7 / 5.4 | 4.7 / 4.5 / 7.7 / 5.7 |
| ?look=off | 3.5 / 3.4 / 3.1 / 3.2 | **8.5 F / 8.7 F / 8.4 F / 8.7 F** |

r3 for comparison: zoom failed on every look-on row on both phones (10.2–13.0 ms).

## Zoom scale-step p95 vs other frames (ms)

| Row | S21 | Red Magic |
|---|---|---|
| plain, run 1 | 4.3 vs 3.9 | 11.2 vs 7.5 |
| plain, reload | 3.7 vs 3.4 | 11.7 vs 6.7 |
| ?cap=60 | 5.8 vs 4.6 | 7.8 vs 6.8 |
| ?cell=48 | 5.2 vs 4.6 | 10.7 vs 7.4 |
| ?look=off | 3.8 vs 3.1 | 9.1 vs 8.3 |

## GL setup: worst frame (ms), with the stage that caused it

| Open | S21 | Red Magic |
|---|---|---|
| plain, run 1 | 54.6 (check 51.9); context 41.4 in 44.5 | 53.9 (context 52.0); check 37.9 in 39.5 |
| ?cap=60 | 34.7 (context 30.9) | 11.4 (context 10.2) |
| ?cell=48 | 47.7 (context 45.6) | 14.6 (context 13.4) |
| plain, reload | 64.8 (context 62.6) | 24.0 (context 22.2) |

Boot before any frame: 0.0 ms on every open. Parallel compile: no on both phones. The check stage fell to 1.7–7.3 ms after the first open (the phones cache the shaders). Alloc sometimes lands in a 9–14.5 ms frame although the stage itself is about 0 ms.

## Other columns
- **Passing on every look-on run:** GL vs the JS reference 0 px off by more than 2 (worst 0–1), no context loss, GPU allocs 0, look memory ≤ 2.9 MB, dropped ≤ 0.5%.
- **Look and composite:** look p95 0.7–2.2 ms. Composite 0.2–1.1 ms on the phones, so the headless rise (N4) did not show.
- **Blit and cpu probe:** blit p95 is 0.2–0.6 ms with the look on.
  - CPU probe p50 is 0.9–1.6 on the S21 and 2.0–3.9 on the Red Magic.
  - Red Magic with the look off: blit rises to 1.0–1.3 ms and the probe to 3.4–5.2 ms. Every row has 40–44 frames over 8 ms against a 3.3–3.6 ms median.

## Findings
1. **Setup context stage (blocking under Q1).** Creating the GPU context is a single frame of 30.9–62.6 ms on the S21 and 10.2–52.0 ms on the Red Magic, on every open, not just the first. EA said this stage can't be split. It needs a CEO ruling on accepting a one-time hitch when Test opens, or a design that does it outside Test, e.g. at boot or behind a loading frame.
2. **Red Magic look-off result explained (closes r3 item 3).** The look-off rows do strictly less work, yet the blit and cpu probe both rise. That fits the phone clocking down while its GPU idles, not a code cause. The look-on rows are the fair test on this phone.
3. **Red Magic plain floor (8.9–9.6) and first-run pan (9.3).** The same phone passes floor at 4.1 and 5.7 on ?cap=60 and ?cell=48, and frame p50 is 2.7–3.4 everywhere. So the misses are spikes (25–41 frames over 8 ms per row), most likely the same clock-down. EA to say whether anything is worth doing.
4. **Red Magic zoom steps still cost about 1.5× other frames** (7.8–11.7 vs 6.7–7.5). That fits N1: the 2D art canvas still resizes on each step. The S21 shows almost none of this.
5. **Visual blip at Test start (V1).** In the CEO's S21 ?cell=48 recording, about 0.5–1.5 s in, the board shows at the floor (most zoomed-out) scale for about a second, then returns before the still row settles. It is likely the setup alloc or warm drawing at the pinch-floor size. QA checked this frame by frame.
   - Everything else in the recording is clean. Zoom steps snap cleanly (the 300 ms steps are by design), and there is no flicker, blank frame or flash of the plain picture.

Next: EA designs the fix for 1, 4 and 5 and says whether 3 needs anything. CoS routes the finding 1 ruling to the CEO and sets the round. #151 and #152 stay unmerged.
