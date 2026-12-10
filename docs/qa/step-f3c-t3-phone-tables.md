# QA phone tables: step F3c-T3 (gh-pages f3c-t3/, build a3dc95e9)

Status: complete. 10 runs: Red Magic 4 plain and 2 with `?cap=60`, S21 2 plain and 2 with `?cap=60`.

Verdict: **FAIL** (Ruling 10). The worst chunkRebuildMs is over 4 ms on both phones: Red Magic 5.2 ms cold, S21 6.1 ms warm.

## Red Magic (Android 10, dpr 3, 1116×2214, 60 Hz panel), cap off, 4 runs (CEO, 2026-12-10)
| Run | C chunkRebuildMs | cold | worst warm | worst C p95 | dropped (worst row) | layerMB | context |
|---|---|---|---|---|---|---|---|
| 1 | 2.0 | 1.8 | 2.0 | 5.7 | 1 of 599 | 6.7 | no loss |
| 2 | **5.2** | **5.2** | 3.2 | 6.3 | 2 of 599 | 6.7 | no loss |
| 3 | 1.2 | 1.2 | 0.7 | 1.4 | 1 of 599 | 6.7 | no loss |
| 4 | 1.2 | 1.1 | 1.2 | 4.9 | 1 of 599 | 6.7 | no loss |

- Every row has at least 600 frames, and no row has a flag. heapMB is 9.5 for both C and variant 0.
- Ruling 10, worst chunkRebuildMs ≤ 4 ms with cold included: **FAIL on run 2** (5.2 ms, on the first placement). Runs 1, 3 and 4 pass.
- All the other Ruling 10 gates pass on all four runs: C p95 ≤ 8.3 ms, dropped ≤ 1%, layerMB ≤ 8 MiB, no context loss.
- Compared with T2 (14.1, 11.5 and 6.1 ms), the worst rebuild is down by roughly 3 to 12 times.
- Observation, not a gate: each C still row has one frame of 84 to 97 ms. That is 1 dropped gap, inside the 1% limit.

## Red Magic, `?cap=60`, 2 runs (CEO, 2026-12-10)
| Run | C chunkRebuildMs | cold | worst warm | worst C p95 | dropped (worst row) | layerMB | context |
|---|---|---|---|---|---|---|---|
| 1 | 2.8 | 2.8 | 2.8 | 5.2 | 1 of 599 | 6.7 | no loss |
| 2 | 2.6 | 1.3 | 2.6 | 5.1 | 1 of 599 | 6.7 | no loss |

- Both runs pass every Ruling 10 gate. Every row has at least 600 frames, and no row has a flag.
- The capped runs report a viewport of 1116×2046, against 1116×2214 for the plain runs (browser chrome).
- The same one long C still frame shows here, at 82 to 83 ms.

## S21 (dpr 2.8125, 1080×1873, s 4, 60 Hz panel), cap off, 2 runs (CEO, 2026-12-10)
| Run | C chunkRebuildMs | cold | worst warm | worst C p95 | dropped (worst row) | layerMB | context |
|---|---|---|---|---|---|---|---|
| 1 | 1.1 | 1.1 | 0.8 | 1.8 | 1 of 599 | 6.8 | no loss |
| 2 | 1.1 | 1.1 | 1.0 | 1.8 | 1 of 599 | 6.8 | no loss |

- Both runs pass every Ruling 10 gate. Every row has at least 600 frames, and no row has a flag.
- The one long C still frame shows here at 59 ms.

## S21, `?cap=60`, 2 runs (CEO, 2026-12-10)
| Run | C chunkRebuildMs | cold | worst warm | worst C p95 | dropped (worst row) | layerMB | context |
|---|---|---|---|---|---|---|---|
| 1 | **6.1** | 1.0 | **6.1** | 1.8 | 1 of 599 | 6.8 | no loss |
| 2 | 0.8 | 0.8 | 0.7 | 1.8 | 1 of 599 | 6.8 | no loss |

- Run 1 fails Ruling 10 on a warm placement. Run 2 passes. Every row has at least 600 frames, and no row has a flag.

## Verdict
- **FAIL.** 2 of the 10 runs go over 4 ms, one on each phone:
  - Red Magic plain run 2, 5.2 ms, on the first placement.
  - S21 capped run 1, 6.1 ms, on a later placement.
- The other 8 runs came in at 2.8 ms or less.
- Every other Ruling 10 gate passes on all 10 runs: C p95 at most 6.3 ms, dropped at most 2 of 599, layerMB 6.7 to 6.8, no context loss, and at least 600 frames in every row.
- Pattern: the two slow runs are one-offs. Median-level rebuilds are 1 to 3 ms, the slow runs fall on different phones at different points (one cold, one warm), and each phone's repeat run is clean. The numbers can't tell a hitch in the rebuild path apart from a pause outside the rebuild, such as GC or the scheduler.
- Against T2 (Red Magic worst 14.1, 11.5 and 6.1 ms), this is a large improvement, but it is still not under the limit.
- F3c-a (PR #143) stays held.
- Whether to accept or do a T4 is the CEO's decision, with input from Engine Architect. QA does not design the fix.

## Addendum, 2026-12-10 03:23 London: CEO accepts T3
EA and CoS recommended accepting T3 and proposed new Ruling 10 wording: "Worst chunk rebuild ≤ 4 ms on each phone, judged over repeated runs. A single over-limit run passes only if that phone's repeat run is clean. No rebuild may ever exceed 8 ms (half a frame)." The CEO replied in the QA chat: "Accept T3 under that wording and merge F3c-a".

QA re-reads the tables under the new wording, and the gate passes:
- Red Magic: one over-limit run, plain run 2 at 5.2 ms. Its repeat runs (plain 3 and 4, and both capped runs) are clean.
- S21: one over-limit run, capped run 1 at 6.1 ms. Its repeat (capped run 2) is clean, at 0.8 ms.
- No rebuild on either phone exceeded 8 ms.

F3c-a (PR #143) is released from hold. It still needs its FLOOR re-summed to 1339, a green rerun, and a fresh QA OK TO MERGE.
