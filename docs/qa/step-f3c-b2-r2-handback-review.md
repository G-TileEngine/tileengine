# QA review: step-f3c-b2 builder hand-back (PR #147)

**Verdict: OK TO MERGE on code, held on its gates.** No must-fix. This is the hand-back's one review, and no rework round was used. Per the guide, the merge still waits on the phone tables and on the CEO's answers to the open questions in the F3c-b2 and F3c-b2t guides. This review does not lift those holds.

## What was reviewed
- PR #147, branch `step/step-f3c-b2-r2-chatA`, tip `f4890aea87d4a742bbb408304e2cb6962b6d18a1` (tree `2250463e`), code head `ffd6b9ac` (tree `5512914f`), base `35337adf` (main after the F3c-b2/b2t kit push). Two commits, both authored noreply. The hand-back commit touches only `handback/step-f3c-b2/r2/**`.
- Done means: the sunny look reaches Test and exported games, with the HUD drawn ungraded, packed look tables within `LOOK_BYTES_MAX`, builds sliced by `FIT_BUILD_SLICE_MS`, the unchanged-frame skip and the reused mask Set. The guide's phone gates are judged on the phone tables, not here.

## QA's own runs
| Check | Result |
|---|---|
| Code vs EA trial | QA applied the kit's trial patch (`f3c-b2-trial.patch`) with `git am` on `35337adf`. The result has no diff against the code head `ffd6b9ac`, and none against the tip outside `handback/**`. That patch is the code QA passed in the F3c-b2 r2 kit review (fb3eede1). |
| Size | 399 counted lines of 400: raf-driver.ts +113 −6, sun.ts +66 −18, sun-driver.test.ts +188, index.ts, page.ts, FLOOR |
| Kit `SHA256SUMS -c` | OK. `sun-driver.test.ts` is byte-identical to the kit. |
| `npm run green` | tests 1356, pass 1356, fail 0, exit 0, FLOOR 1356 |
| U4 gate | `U4 gate: 0 px off by more than 2, worst 2` |
| Plants | F3c-b2 20/20, F3c-b1 35/35, F3c-T3 21/21; tree clean after |
| 25 smokes (390 and 360) | 25/25 SMOKE PASS |
| F3c-b2 kit smoke | 12 ok, SMOKE PASS. HUD 0 px differ on vs off at both widths. No rebuild on placement. Worst build slice 4.2 ms at 390 and 4.0 ms at 360, both under 8 ms. Desktop proxy look pass p95 4.1 ms and 3.6 ms, dropped 0. |
| F3c-a kit smoke | SMOKE FAIL (0 multiply draws on the main board), as Ruling 14 expects; the b2 kit smoke's check 2 replaces it (150 multiply draws on the art view). Recorded only. |
| Hand-back paths | `handback paths: 0 hits` |

## Build law
One clock: the driver still runs off the single rAF, and `HostEnv.now` is a work timer only. UNIT and TILE stay the only pipes. There are no copied trees and nothing outside the Files list, with no edits in `src/core` or `src/sim`. The proxy figures are headless desktop only; phone cost is judged on the phone tables.

## Non-blocking notes
1. The F3c-b2 r2 kit review's notes still apply unchanged (slice overshoot, the guide's own "Ruling 10" naming, desktop fit memory). The slice overshoot showed again here: 4.2 ms against the 4 ms target, well under 8 ms.

## Sequencing (CoS plan: b2t branches from this tip; f3c-b/ publishes from the reviewed b2t tip)
QA sees no blocker, with four conditions:
- b2t's counted lines and blobs are measured against `f4890aea`, not main. b2t's PR must not merge before b2's.
- b2 merges as a merge commit (as `merge-pr.sh` does), so b2t's history stays a clean descendant.
- If phone tables force a change to b2, b2t must be rebased onto the changed tip and re-reviewed, and any earlier phone run is void.
- The f3c-b/ publish names the exact reviewed b2t commit in the CEO's typed OK, and the phone rows are then judged against that commit.
