# Step F3c-T2 phone tables (QA read against Ruling 10)

Served build: `f3c-t2/` on gh-pages `695a40a7`, build.json commit `6a836313`. The CEO pasted five plain runs (cap off) on 2026-12-09: the Red Magic three times and the S21 twice.

Verdict: **FAIL on one gate. The worst chunk rebuild on the Red Magic is 14.1 ms, and the limit is ≤ 4 ms.** The F3c-a merge stays held.

| Gate | Red Magic 9 Pro (panel 16.5 ms, 61 Hz) | S21 Ultra (panel 16.7 ms, 60 Hz) |
|---|---|---|
| Worst chunk rebuild ≤ 4 ms | **14.1, then 11.5, then 6.1 ms (runs 1–3), FAIL** | 2.8, then 3.0 ms (runs 1–2), PASS |
| C p95 ≤ 8.3 ms (still / pan / place) | 4.4 / 5.7 / 5.0, PASS | 1.7 / 2.0 / 1.7, PASS |
| C dropped ≤ 1% | 2 / 0 / 0 of 599, PASS | 2 / 0 / 0 of 599, PASS |
| C layerMB ≤ 8 MiB | 6.7, PASS | 6.9, PASS |
| No context loss | no, PASS | no, PASS |
| Every row at least 600 frames, no flag | 600–605, PASS | 600–610, PASS |

## Notes

- On the Red Magic, C place has p99 9.0 and max 15.8. That fits a slow rebuild in at least one placement. In F3c-T the Red Magic's worst rebuild was 19.9–53.0 ms, so T2 cut it, but not to 4 ms.
- Both C still rows have a single first-frame spike (max 94.8 and 112.5 ms). That matches firstDrawMs and isn't a gate.
- The Red Magic measured a 60 Hz panel this run. In F3c-T it ran at 120 Hz.
- Missing: the two `?cap=60` runs that Ruling 10 lists (four runs in total).

- Red Magic run 2 (panel 16.6 ms, 60 Hz): C p95 is 4.8 / 5.7 / 5.3, dropped is 1 / 0 / 0 of 599, layerMB is 6.7, no context loss, and every row has 600–606 frames. The chunk rebuild is 11.5 ms, so the fail repeats.
- Red Magic run 3 (panel 16.6 ms, 60 Hz): C p95 is 4.5 / 5.5 / 4.8, dropped is 1 / 0 / 0 of 599, layerMB is 6.7, no context loss, and every row has 600–606 frames. The chunk rebuild is 6.1 ms, still a fail. It falls on each run (14.1, then 11.5, then 6.1), which suggests warm-up between runs, but the best run is still over 4 ms.
- S21 run 2: C p95 is 1.7 / 2.0 / 1.7, dropped is 2 / 0 / 0 of 599, layerMB is 6.9, no context loss, and the chunk rebuild is 3.0 ms. All gates pass again.
- The `?cap=60` runs were not taken. A fail on the plain runs already decides the gate.

## Next

- The CEO decides: either change the 4 ms gate for the Red Magic, or ask EA for a faster rebuild method. The F3c-a merge stays held until then.
