# Step F3c-T2 phone tables (QA read against Ruling 10)

Served build: `f3c-t2/` on gh-pages `695a40a7`, build.json commit `6a836313`. The CEO pasted two plain runs (cap off) on 2026-12-09.

Verdict: **FAIL on one gate. The worst chunk rebuild on the Red Magic is 14.1 ms, and the limit is ≤ 4 ms.** The F3c-a merge stays held.

| Gate | Red Magic 9 Pro (panel 16.5 ms, 61 Hz) | S21 Ultra (panel 16.7 ms, 60 Hz) |
|---|---|---|
| Worst chunk rebuild ≤ 4 ms | **14.1 ms, FAIL** | 2.8 ms, PASS |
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

## Next

- The CEO reruns the Red Magic plain once to see whether the 14.1 ms repeats, then runs `?cap=60` on both phones.
- If the Red Magic stays over 4 ms, the gate or the rebuild method is the CEO's call, with an EA proposal.
