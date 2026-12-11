# QA phone tables: F3c-b2 r3 on f3c-b (dba8c1ae), CEO runs 2026-12-11 11:00–11:14 London

Verdict: **FAIL** on the phone gate (frame p95 ≤ 8.3 ms). PR #149 and #150 do not merge. A rework round is needed for the zoom-step cost.
Source: the CEO's screenshots in QA's chat, two runs per row. Panel 60 Hz on both phones. No context loss anywhere. Every row ≥ 600 frames. GL vs JS reference 0 px off by more than 2 on every look-on run (worst 0–1).

Frame p95 ms (P/F):
| Row | S21 (board 1080×1364, dpr 2.81) | Red Magic 9 Pro (board 1116×1671, dpr 3) |
|---|---|---|
| plain still / pan / zoom / floor | 3.8 / 3.6–3.7 / **10.2–10.5 F** / 3.4 | 5.9–6.3 / 5.8–7.6 / **10.4–11.5 F** / 7.0 P, **9.7 F** |
| ?cap=60 | 3.7–3.8 / 3.6 / **10.3–11.1 F** / 3.3–3.5 | 3.9 / 6.1–8.2 / **10.9–11.1 F** / **8.8–9.3 F** |
| ?cell=48 | 3.8 / 3.6–3.8 / **10.7–10.9 F** / 4.1–4.2 | 5.9–6.9 / 6.1 / **11.1–13.0 F** / 7.9 P, **10.0 F** |
| ?look=off | 3.2–3.3 / 3.0–3.1 / 2.9 / 2.8–2.9 (all P) | **8.5–8.9 F** / **8.9 F** / 7.8–8.3 P / 8.1 P, **8.5 F** |

Look CPU p95 0.7–0.9 ms (S21) and 0.8–1.6 ms (RM). Composite 0.2–0.6 ms: the small-canvas read-back risk did not happen. Look memory ≤ 2.8 MB.

## Findings
1. **Zoom steps (blocking).** Zoom fails on both phones in every look-on run. On the S21, look-off zoom is 2.9 ms against look-on 10.2–11.1, so each zoom level step costs the look about 7–8 ms. The per-frame look columns stay ≈1 ms, so the cost is in the step frames. Suspect: the art view or GL texture/framebuffer is resized or reallocated at each scale change (texImage2D at a new size, drawingBuffer resize). EA to rule.
2. **GL setup over the backstop (blocking under CoS's Q1 decision of ≤ 8 ms).** RM boot 9.3 ms (the first 11:00 run) and 8.7 ms (cell=48). The first cold open on each phone also had one in-frame compile and link of 33.9 ms (S21) and 43.8 ms (RM). Warm reopens were 0.9–3.7 ms. "parallel compile no" on both phones.
3. **RM look-off is slower than look-on (not blocking for b2; needs explaining).** RM look-off still/pan run 8.5–8.9 ms against 5.8–7.6 ms look-on. S21 look-off is 2.8–3.3 ms. The look-off picture also renders differently (no dither visible in the screenshots). The ungraded fallback path on the RM may differ in size or acceleration. EA to check what `?look=off` draws per frame.
4. The CEO observed that zoom moves in visible steps (whole-number scales, one level each 300 ms by the trial's design). This is consistent with finding 1.

Next: EA designs the fix for 1 and 2, and explains 3. CoS sets the round.
