# Step F4b0 post-merge check, PR #162 (QA & Build Guard)

Merge commit 67dc8c8e on main. QA verified only and changed, pushed, merged and published nothing. All checks were rerun by QA from a fresh clone; CoS's greens were not used.

## Verdict: PASS

There are no findings that block anything. Main holds exactly the reviewed F4b0 code plus the reviewed docs.

## 1. Main tip, parents, tree

| Check | Result |
|---|---|
| origin/main tip | 67dc8c8e4e95d98dbe040c858470aa824a0d3f82, "Merge PR #162: Step F4b0 r1: sheet alpha at load (fixes F1 on #161)" |
| Tree | 6188309984159c1f431bc51af5c3b77154abadae, as CoS reported |
| Parents | 26e81238 (first) and 7de20462 (second, the PR tip), as reported |
| 26e81238 | docs commit on 61d81262: adds docs/qa/step-f4b0-pr162-review.md and docs/qa/step-f4b0-cos-handback-verify.md only |
| PR #162 | MERGED, merge commit 67dc8c8e, head 7de20462 |

CoS reported that the CEO's merge OK was "OK merge #162, phones on r3". QA has not seen that message and does not state it as a fact here.

## 2. Tree content

| Check | Result |
|---|---|
| 26e81238 + the full PR diff (61d81262 -> 7de20462) | tree 61883099, identical to the merge |
| 26e81238 + the code-only PR diff (handback/ excluded) | tree 584f3b67; differs from the merge only by handback/step-f4b0/r1/ (HANDBACK.md, changed-files.txt, stat.txt) |
| Merge vs 26e81238 outside handback/ | exactly the 4 Files-table paths |
| Merge vs PR tip 7de20462 | only the 2 docs files from 26e81238; no stray drift |
| Hand-back files on main | yes, all 3 under handback/step-f4b0/r1/, byte-identical to the PR tip |
| Is that normal? | yes: the last six step merges on main (PR #159, #158, #155, #146, #143, #145) each brought their handback/step-.../rN files onto main |

## 3. Blobs and pins on main

| File | main 67dc8c8e | cf23b8d1 |
|---|---|---|
| src/runtime/host/raf-driver.ts | 0a008e18 | 0a008e18 |
| tools/play-stage/page.ts | 2b0972aa | 2b0972aa |
| tests/runtime/render/sun-driver.test.ts | 0ea5bb79 | 0ea5bb79 |
| tests/FLOOR | 5a57e1b8 (1361) | 5a57e1b8 |

- tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6, unchanged.
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f, unchanged.

## 4. Review docs on main

- docs/qa/step-f4b0-pr162-review.md sha256 0b3dce96c6d29529..., byte-identical to QA's doc.
- docs/qa/step-f4b0-kit-review.md sha256 ba0f5b2e98293dda..., byte-identical to QA's doc.

## 5. Reruns at 67dc8c8e (fresh clone)

| Check | QA result |
|---|---|
| npm ci | exit 0 |
| green | 1361 tests, 1361 pass, 0 fail; check:floor OK 1361; check:state OK; check:law OK; eslint clean; exit 0 |
| check:diff | in green: findings 0, but on main it compares only uncommitted lines. QA also ran it against 26e81238 and 61d81262: findings 0 both times |
| tools tsc | exit 2 with only the 3 known lines: effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053 |
| Step size | 46 changed lines (+34 -12) against 26e81238 |
| B kit smoke | 37 ok, SMOKE PASS, exit 0 |
| readback.mjs (built page, bundled fixture) | SLOW=200 and SLOW=0: 0 in frames, 0 outside, checks 1-3 ok, NOT EXERCISED, exit 3, as guide D8 expects |
| Headless trial, 390 | 6/6 rows PASS, 0 errors; warm 1.5 ms frame; worst other setup frame 2.0 ms; first graded 2.2 ms |
| Headless trial, 360 | 6/6 rows PASS, 0 errors; warm 1.6 ms frame; worst other setup frame 1.8 ms; first graded 2.0 ms |
| Tree after runs | clean |

Headless numbers are a proxy, not phone figures.

## 6. PR #161

PR #161 is open, head step/step-f4b1-r2-chatA at faea7c6cdde67ea9c403a92633799368157da667 (4 commits), last updated 16 Dec 22:23 (London, UTC+0), before this merge. It is waiting for the r3 rebase onto main with F4b0.

gh-pages is unchanged by the merge: its last commit is 893d257 (f4b/ from faea7c6c), and f3c-b/ is still the e4f92472 build.

## F1 phone gate

As CoS reported, the F1 phone gate moves to the F4b1 r3 publish on gh-pages f4b/. F4b0 on main has no pictures on its trial page, so readback is NOT EXERCISED and phones cannot show the fix there. On r3's f4b/ page, readback must PASS at SLOW=200 and SLOW=0, and the CEO's phone rerun (S21 Chrome, Red Magic WebView) must show every setup frame other than context, and the first graded frame, at most 8 ms.

## Next steps

1. Builder rebases F4b1 r2 (faea7c6c) to r3 on main 67dc8c8e: FLOOR 1368, 395 lines against F4b0. QA reviews.
2. served.mjs and readback at SLOW=200 and 0 on the exact folder to publish.
3. gh-pages publish to f4b/ only after the CEO's typed OK.
4. Served check on the live page, then the CEO's phone rerun for the F1 gate, then the CEO's merge OK for F4b1.

## Repro (QA)

- Fetch main and the PR refs. Check git log for the tip, tree and parents.
- Apply the diff 61d81262 -> 7de20462 to 26e81238, with and without handback/, and compare trees with 67dc8c8e. Compare the 4 blobs and the pins. Hash the two review docs.
- At 67dc8c8e: npm ci, npm run green, check:diff with base 26e81238, tools tsc, the B kit smoke, readback.mjs at SLOW=200 and 0 (expect exit 3), and the full headless trial at 390 and 360 on a page built with tools/f3c-b-trial/build.ts.
- Check PR #161's state and head.
