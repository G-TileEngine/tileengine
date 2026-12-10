# QA review: step-f3c-b2t builder hand-back (PR #148)

**Verdict: OK TO SEND to the phone run. `4ddebe3cdcd39bf04959f2db0dbab9929f3e271b` is the commit to put to the CEO for the f3c-b/ publish OK.** No must-fix, and no rework round was used. This is a trial page, so it never merges ahead of F3c-b2 (PR #147), and the F3c-b2 merge stays held on the phone tables and the CEO's answers.

## What was reviewed
- PR #148 (base `step/step-f3c-b2-r2-chatA`), branch `step/step-f3c-b2t-r2-chatA`, tip `4ddebe3c` (tree `8a6b75b3`), code head `00b43fa3` (tree `b562ae57`), base `f4890aea` (the reviewed F3c-b2 tip, QA doc 5c2d4850). Both commits are authored noreply. The hand-back commit touches only `handback/step-f3c-b2t/r2/**`.
- Done means: the phone trial page walks Test's whole pinch range, adds a pan row held at the pinch floor and the `?cell=48` and `?kx=3` options, and prints the driver's look memory and worst build slice.

## QA's own runs
| Check | Result |
|---|---|
| Code vs EA trial | QA applied the kit's `f3c-b2t-trial.patch` with `git am` on `f4890aea`. The result has no diff against `00b43fa3`. Blobs: build.ts `954e9090`, trial.ts `928ebab0`. |
| Size and scope | 141 lines (build.ts +31, trial.ts +110) of 152. Only `tools/f3c-b-trial/**` changed, with no src, test or other tools edits. |
| `npm run green` | tests 1356, pass 1356, fail 0, exit 0. U4 worst 2. |
| eslint on `tools/f3c-b-trial/` | clean |
| Hand-back paths | `handback paths: 0 hits` (the F3c-b2 kit's gate, run on `handback/step-f3c-b2t`) |
| Trial build | `node tools/f3c-b-trial/build.ts` on the clean tip: 144 files, 670,785 B. `build.json` names commit `4ddebe3c`. Both figures match the hand-back. |
| 25 smokes | Not rerun. No file any smoke builds or loads changed since QA's 25/25 on `f4890aea`. |

### Trial rows (QA's headless desktop, proxy only; phones decide)
| Set | still | pan | zoom | floor |
|---|---|---|---|---|
| plain, 390×844 dpr 3 | PASS, p95 5.8 | PASS, 5.0 | PASS, 2.4 (worst slice 4.0) | PASS, 2.8 |
| `?cap=60` | PASS, 6.1 | PASS, 5.9 | PASS, 2.5 | PASS, 3.2 |
| `?cell=48` | PASS, 5.5 | PASS, 5.5 | PASS, 5.2 (look p95 10.6, 5.2 MB, worst slice 4.2) | **FAIL**, frame p95 17.0, p50 10.9, look p95 16.9 |
| `?cell=48&kx=3`, 1170×2160 dpr 1 | PASS, 4.9 | PASS, 4.2 | PASS, 6.3 (7.9 MB, worst slice 4.4) | **FAIL**, frame p95 14.3, p50 10.6, dropped 0.2% |

The 12 still, pan and zoom rows pass, as the builder reports. Both `?cell=48` floor rows fail on QA's box as well, at 17.0 and 14.3 ms against the builder's 13.4 and 14.0 ms. This is the finding the guide's Open CEO question is about. The page reports it honestly, and nothing is tuned to pass. Every row stays under 8 MiB (the largest is 7.9 MB) and every build slice is at most 4.4 ms, under 8 ms.

## Non-blocking notes
1. Desktop headless numbers are proxies. The floor row is the one to watch on both phones. If the phones fail it too, the CEO's answer decides whether F3c-b2 merges now with a fix later, or waits for the fix.
2. The b2t r2 kit review notes (the "every frame" p95 wording, and slices near 4 ms) still apply.

## Publish conditions (for the CEO's OK)
- Publish f3c-b/ only from `4ddebe3c`, built on a clean tree. Check the served `build.json` names that commit.
- The publish needs the CEO's own typed OK in chat, naming `4ddebe3c`. An agent's relay is not approval.
- The phone rows are judged against `4ddebe3c`. Any later change to F3c-b2 or F3c-b2t means a new review, a new publish OK and new phone rows.
- QA runs the served check after the publish.
