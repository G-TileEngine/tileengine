# Step F4b1 r3 post-merge check, PR #163 (QA & Build Guard)

QA & Build Guard, 17 Dec 2026, London (UTC+0). Follows `step-f4b1-r3-phone-rows.md` (PASS on both gated phones).
QA fetched main and gh-pages anonymously and reran every check itself from a fresh clone. CoS's greens were not used.

## Verdict: PASS

There are no findings. The merge landed PR #163 exactly, with no stray drift.
**QA F1 is closed.** The setup warm frame that failed on both phones on the r2 page (S21 31.7 ms, Red Magic WebView 8.9 ms) passed on both gated phones on the r3 f4b/ page: S21 7.6 and 5.1 ms, Red Magic WebView 4.4 ms. Every other setup frame and the first graded frame were also <= 8 ms.

## 1. Merge commit, tree and hand-backs

| Check | Result |
|---|---|
| main tip | ec571f8474f6fc9d1513252125859fdf5c22d0c7, "Merge PR #163: Step F4b1 r3 ...", commit time 04:38:34 London |
| Tree | daaf736a170e761f4f192d5e73ab665c603cc0e1, as CoS reported |
| Parents | a3e247c8 (main, docs(qa): F4b1 r3 phone rows) and b8869892 (PR #163 tip) |
| Phone-rows doc in a3e247c8 | blob ff18e6cf, as CoS reported |
| Merge base of the parents | 67dc8c8e |
| Expected tree | git merge-tree --write-tree a3e247c8 b8869892 gives daaf736a, equal to the merge tree |
| Landed diff | git diff a3e247c8 ec571f84 has the same raw diff (modes, blobs, paths) as the PR diff 67dc8c8e b8869892: 45 paths, 23 code/data/test files plus the r1, r2 and r3 hand-backs. No stray drift |
| Merge vs PR tip | b8869892..ec571f84 adds only 6 docs under docs/qa/: step-f4b0-postmerge-check, and the r3 cos-handback-verify, live-check, paste-check, phone-rows and pr163-review |
| Hand-backs | handback/step-f4b1/r1 (6 files), r2 (8 files) and r3 (8 files) are on main with the same blobs as the PR tip. handback-paths.py prints "handback paths: 0 hits" |
| tests/FLOOR | 1368 |

## 2. Pins and docs

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6 |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f |
| Changed blobs vs PR tip | identical (see landed diff above) |
| docs/qa/step-f4b1-r3-pr163-review.md | sha256 0fb481f2..., same as QA's own doc |
| docs/qa/step-f4b1-r3-live-check.md | sha256 588f7586..., same as QA's own doc |
| docs/qa/step-f4b1-r3-phone-rows.md | sha256 4e8cdb9c..., blob ff18e6cf, same as QA's own doc |
| docs/qa/step-f4b1-r3-paste-check.md | sha256 8c9f27d0..., same as QA's own doc |

## 3. Reruns at ec571f84

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1368 tests, 1368 pass, 0 fail; check:floor OK (floor 1368); check:state OK; check:law OK |
| check:diff | findings 0. On main, HEAD is the base, so only uncommitted lines are checked |
| check:diff a3e247c8 | findings 0 (base a3e247c8) |
| check:law | OK |
| eslint --max-warnings 0 | exit 0 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; maker/home.ts 194 twice) |
| B smoke (step-f3c-b2s) | 37 ok, SMOKE PASS, exit 0 |
| Build from main | tools/f3c-b-trial/build.ts exit 0; trial.json commit ec571f84, project data/templates/demo.tileproj. Against live gh-pages f4b/ (081c9b94), only the commit field in build.json and trial.json differs |
| served.mjs, 2 runs | SERVED SMOKE PASS both; 390: 3 of 3 known, 10 cast chunk draws; 360: 3 of 3, 17 |
| readback SLOW=200, 2 runs | READBACK SMOKE PASS; 0 in frames, 9 outside; warm 2.9 / 2.7 ms, first graded 3.1 / 2.7 ms (headless) |
| readback SLOW=0, 2 runs | READBACK SMOKE PASS; 0 in frames, 9 outside; warm 1.1 / 0.8 ms, first graded 1.8 / 1.6 ms (headless) |
| Full headless trial 390x844 dpr 3 | context 3.4 ms in a 4.3 ms frame (accepted); warm 2.0 ms; worst other setup frame 2.0 ms PASS; first graded frame 3.3 ms PASS; still, pan, zoom, floor PASS; GL vs JS 0 px off by more than 2; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |
| Full headless trial 360x800 dpr 3 | context 5.9 ms in a 6.5 ms frame (accepted); warm 2.5 ms; worst other setup frame 2.5 ms PASS; first graded frame 2.4 ms PASS; all four rows PASS; GL vs JS 0 px off by more than 2; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |
| Tree after runs | clean |

## 4. PRs and gh-pages

| Item | Result |
|---|---|
| PR #163 | closed, merged true, merged 04:41:19 London, merge commit ec571f84, head b8869892 |
| PR #161 | closed, merged false (superseded) |
| PR #160 | closed, merged false (superseded) |
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged since the r3 publish |

## 5. Note (not a finding)
- `sh scripts/step-size.sh 67dc8c8e` on main prints 857 changed lines. That is the step's 395 lines plus 462 lines of docs/qa files that main gained after 67dc8c8e. The step size of F4b1 stays 395 (+367 -28), as measured on the PR tip.

## Repro
1. git fetch origin main gh-pages; git rev-parse origin/main; git log -1 --format='%H %t %p' origin/main; git rev-parse origin/gh-pages.
2. git merge-tree --write-tree a3e247c8 b8869892; compare raw diffs of 67dc8c8e b8869892 and a3e247c8 ec571f84; git diff --name-status b8869892 ec571f84; compare handback/step-f4b1 blobs with b8869892.
3. git rev-parse ec571f84:tools/art-bake/body.ts; sha256sum of handoff/steps/tests/step-f3c-b2s/SHA256SUMS; sha256sum of the four docs/qa files against QA's share copies.
4. At ec571f84: npm ci && npm run green; npm run check:diff; node scripts/check-diff.ts a3e247c8; npm run check:law; npx tsc -p tools/tsconfig.json --noEmit; node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>.
5. node tools/f3c-b-trial/build.ts <folder> ec571f84; with PLAYWRIGHT_CORE and CHROME set, run served.mjs and readback.mjs (SLOW=200 and SLOW=0) on that folder; full trial at 390x844 and 360x800, dpr 3.
6. Read the PR states from the GitHub API: pulls/160, pulls/161, pulls/163.
