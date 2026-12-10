# QA: F3c-b2 phone tables (trial page f3c-b/ at 4ddebe3c)

**Verdict: FAIL on both phones. F3c-b2 (PR #147) does not merge.** Every row on every table fails the frame gate by about 15 to 25 times. EA reads the split and cuts the follow-up (step-f3c-b2 § Phone-run checklist: "If any row fails, F3c-b2 does not merge").

The CEO ran these on 2026-12-10 and sent screenshots in QA's chat. The served page was checked as identical to `4ddebe3c` (served check 6fc0860b).

## Tables (ms; p95 unless named)
| Phone · run | still: frames, frame p95, look p95 | pan | zoom | floor | worst slice | MB |
|---|---|---|---|---|---|---|
| S21 (inferred: same device line as the cap=60 run), plain, 21:15, dpr 2.8125, board 1080×1364, s 17→8 | 255, 164.2, 161.0 | 305, 137.4, 133.7 | 304, 142.9, 137.5 | 261, 157.0, 153.3 (dropped 1.9%) | 8.0 (still) | ≤ 1.4 |
| S21, `?cap=60`, 21:23, same board | 275, 151.3, 147.2 (dropped 1.8%) | 245, 159.7, 153.7 (1.2%) | 295, 153.9, 150.5 | 236, 159.6, 155.7 | 5.4 (zoom) | ≤ 1.4 |
| S21, plain repeat, 21:29, same board | 202, 173.0, 170.7 | 225, 167.1, 163.7 | 278, 159.2, 155.9 | 230, 162.8, 158.0 | 4.3 (still, zoom) | ≤ 1.4 |
| Red Magic, plain, 21:28, dpr 3, board 1116×1503, s 18→9 | 173, 222.1, 215.7 | 179, 218.2, 213.2 | 251, 193.3, 188.6 | 197, 196.2, 190.3 | 5.0 (zoom) | ≤ 1.4 |

Every row is marked FAIL CAPPED and has fewer than 600 frames. No context loss on any run. The S21 plain run was repeated (21:29). The S21 `?cell=48` run and the Red Magic `?cap=60` and `?cell=48` runs were skipped at QA's request, since they cannot pass when plain runs this slowly.

## Reading
1. **The look pass is the whole cost.** Look p95 is within about 3 to 6 ms of frame p95 on every row. Test without the look is not the problem.
2. **About 30 to 50 times the desktop proxy.** QA's headless desktop pan row was look p95 4.4 ms (b2t review 55bc04bc). The desktop proxy does not predict phones for this pass, so future look steps need a phone row before a kit is called done.
3. **The Red Magic is slower than the S21** (look about 190 to 216 ms against 134 to 171 ms on the S21) at a slightly larger board, although the CEO expects it to be the faster phone. That points at a per-pixel path that is slow on mobile Chrome regardless of CPU, such as the art canvas read-back and write-back, rather than raw compute. This is a hypothesis for EA, not a QA finding.
4. **Build slices (CEO Q2: the target is 4 ms per slice, and 8 ms is a backstop).** S21 8.0, 5.4 and 4.3 ms, Red Magic 5.0 ms. All are over the target on both phones, and the S21 plain run is at the backstop. Both phones fail, so this is not the "S21 passes, Red Magic fails" case.
5. **The floor row (CEO Q3)** fails too. Under his answer a floor-only miss would not hold the merge, but here every row fails, so Q3 does not apply.
6. **Trial-page flaw (non-blocking, for the next trial page):** the panel is the median gap of the still row, and here that is 116 to 199 ms. So "dropped" (a gap over 1.5 × panel) reads about 0% even at about 6 fps. The `@60Hz` column is the honest drop count, and it shows nearly every frame dropped.

## CEO eye checks
- Rotate and pinch: "Doesn't feel bad."
- Look and HUD: not answerable on the squares test map (the CEO's own tests use the Grok Build workbench assets). They are not judged here and carry to the next phone run.
