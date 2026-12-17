# Step F5 r1 post-merge check, PR #166 (QA & Build Guard)

QA & Build Guard, 17 Dec 2026, London (UTC+0). Follows step-f5-pr166-review.md (PASS, OK TO MERGE, pending the CEO's typed merge OK).
QA fetched main, the PR head and gh-pages anonymously and reran every check itself from a fresh clone at main's tip, on a filesystem with free inodes. CoS's greens were not used, and EA's verify scripts were not run.

## Verdict: PASS

There are no findings. The merge landed PR #166 exactly, the docs commit on top is docs-only, and every SHA and number in CoS's record and README row 71 matches the repo.

## 1. Merge commit, tree and hand-back

| Check | Result |
|---|---|
| main tip | 79e55caad3a529e36d63b0b7b39104f963e17cae, tree df117023ad26581b1d8b0b88a98e59aa833b32c6, parent f1e533c6, "docs(rebuild): F5 r1 (PR #166) record, QA review, README row 71", 21:06:14 London |
| Merge commit | f1e533c6a0782e25cc427baab1531e0715752fe1, tree f47391d1b87df09bf9ee87228d792435b6b1088d, commit time 20:59:41 London, as CoS reported |
| Parents | f017c80b (F5 kit commit, main before the merge) and 135b06c2 (PR #166 tip), as reported |
| Expected tree | git merge-tree --write-tree f017c80b 135b06c2 gives f47391d1, equal to the merge tree and to the PR tip's tree |
| PR tip | refs/pull/166/head and branch step/f5-r1-chatA are both 135b06c2 (tree f47391d1), so the branch was kept. Code head a1f09ee2 (tree d10f709a), parent f017c80b |
| Landed diff | git diff --raw f017c80b f1e533c6 is identical to git diff --raw f017c80b 135b06c2: 21 paths, the 18 Files-table files plus the 3 hand-back files. git diff f1e533c6 135b06c2 is empty |
| Hand-back | handback/step-f5/r1: HANDBACK.md 4f5f1316, changed-files.txt c0d7e8c3, stat.txt 90b93e42. handback-paths.py prints "handback paths: 0 hits" |
| PR #166 | closed, merged true, merged 21:02:13 London (GitHub merged_at 2026-12-17T21:02:13Z; closed 21:02:14 London), merge commit f1e533c6. GitHub's merged_at is about 2.5 minutes after the merge commit's time, as with PR #165 |
| tests/FLOOR | 1378 before, 1383 after; 5 tests in tests/tools/f5-abilities-effects.test.ts |
| Code vs PR tip | the src, tools, tests and handoff trees at 79e55caa equal those at 135b06c2 (src d651a160, tools bb5f6d6e, tests be50c81a, handoff d02178f8). git diff 135b06c2 79e55caa touches only the 3 docs files |

## 2. Docs commit 79e55caa

| Check | Result |
|---|---|
| Files touched | only A docs/qa/step-f5-pr166-review.md, A docs/rebuild/step-f5.md, M docs/rebuild/README.md (row 71 added). Nothing outside docs/: PASS |
| docs/qa/step-f5-pr166-review.md | blob 9752dbd6, sha256 e4e3ac2a49e2a077a87da4ac2e2ae6c649b2f24139bdae5809aa62f24ea08fa8, 106 lines, byte-equal to QA's own doc: PASS |
| docs/rebuild/step-f5.md | blob 888b7732, sha256 b8a78230..., 110 lines: PASS |
| docs/rebuild/README.md | blob a43b8515, 116 lines: PASS |
| Box paths and tokens | none in the added lines of f1e533c6..79e55caa. The only path-like text is the QA review's quoted search patterns: PASS |

## 3. Pins, kit and PNG drift at 79e55caa

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| F5 kit SHA256SUMS | handoff/steps/tests/step-f5: tap-path.mjs OK, plants-f5.py OK; share root SHA256SUMS still d5a66606... |
| PNG drift | git diff --name-only f017c80b 79e55caa -- '*.png' is empty; tools/art-bake unchanged: PASS |

## 4. Reruns at 79e55caa

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1383 tests, 1383 pass, 0 fail; check:floor OK (pass 1383, floor 1383): PASS |
| check:state | OK (src): PASS |
| check:law | OK (src): PASS |
| check:diff | findings 0. On main, HEAD is the base, so only uncommitted lines are checked |
| check:diff f1e533c6 | findings 0 |
| check:diff f017c80b | findings 0 |
| eslint --max-warnings 0 | exit 0: PASS |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; maker/home.ts 199 twice) |
| Tap-path smoke | 24 ok, 0 FAIL, SMOKE PASS, exit 0. Reduced motion: row 2 drawn 2, rafPer600ms 0; row 4 drawn 12 (see note 2); row 5 new still, then stopped: PASS |
| Plants (kit script, as written) | a-h each "valid TS yes" and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0: PASS |
| Step size | 343 (+321 -22) against f017c80b at the merge f1e533c6: PASS |
| Tree after runs | clean |

## 5. Doc/code drift: docs/rebuild/step-f5.md and README row 71

| Claim | Check |
|---|---|
| Merge f1e533c6, 20:59:41, tree f47391d1, parents f017c80b and 135b06c2, branch kept | matches (section 1) |
| 841030ac, 17:19:26, tree 0cc1721d, parent e7c3f3a7, docs only | matches |
| Kit commit f017c80b, 18:55:43, tree 66d7cece, parent 841030ac; guide 32606375...; QA kit review b5484a6e... OK TO SEND | matches the commit and QA's own kit review |
| Code head a1f09ee2, 19:01:39, tree d10f709a; tip 135b06c2, 19:28:54, tree f47391d1 | matches |
| Code trees vs EA trial tree 616f5499: differ only by docs and kit files added after e7c3f3a7 | matches QA's PR review |
| Counted 343 (+321 -22), 18 files | matches git diff --numstat f017c80b f1e533c6 for src, tools and tests |
| Files table: all 18 landed blobs and + / - counts | all 18 match f1e533c6 |
| Hand-back blobs 4f5f1316, c0d7e8c3, 90b93e42 | match |
| Green 1383 / 0, FLOOR 1383, main before 1378, adds 5 | matches the rerun and tests/FLOOR |
| Tap-path 24 ok; plants 8 CAUGHT; b2s 37 ok | matches the reruns |
| Pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db | match |
| QA review e4e3ac2a..., PASS, OK TO MERGE, no must-fixes | matches QA's doc |
| Key code (compact cards, mini diagram, preview with the engine clock and shared driver, stopPreview in home.ts, fx.ts export only, swatches, Used by, Use it on…, eyebrow pin 3 -> 6) | matches the code on main and the guide |
| History: kit push stopped by no free inodes; builder's plants reporter shim | matches the hand-back and QA's PR review |
| Carry C-F5-1 (demo effect seed, owner EA) deferred | matches the guide's Carry section |
| Notes 1 and 2 | match QA's PR review notes |
| README row 71 | every SHA (f017c80b, 841030ac, a1f09ee2, d10f709a, 135b06c2, f47391d1, f1e533c6, b5484a6e, e4e3ac2a, 4977e22c, cb9e37b4, 897d51db) and number (343, 400, 1383, 1378 + 5, 24 ok, 8 CAUGHT, 37 ok) matches; content matches the record; "No page published" matches gh-pages |
| CEO attribution | the record (Outcome, and the "CEO merge OK" row) and row 71 say the CEO's typed merge OK, "Okay to merge", 17 Dec 20:55 London, in QA's chat. QA confirmed this first-hand in QA's chat: "Okay to merge" at 20:55 London on 17 Dec 2026, the only PR open for merge OK. No other CEO ruling is named, so no misattribution was found |

## 6. gh-pages

| Item | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged; no page was published for this step: PASS |

## 7. Notes (not findings)

1. sh scripts/step-size.sh f017c80b at main's tip 79e55caa prints 560 changed lines (+538 -22). That is the step's 343 lines plus the 217 doc lines added by 79e55caa (QA review 106, rebuild record 110, README row 1); the hand-back's 111 lines are not counted. The step size of F5 stays 343 (+321 -22), as measured on the merge f1e533c6.
2. The kit review's note still stands: reduced-motion row 4 prints drawn 12, not 2, because it counts from before "New effect". Behaviour is right (rafPer600ms 0).

## Repro
1. git fetch origin main gh-pages '+refs/pull/166/head:refs/remotes/origin/pr166'; git ls-remote origin main gh-pages 'refs/heads/step/f5-r1-chatA'; git log --format='%H %t %p %cI %s' -5 origin/main.
2. git merge-tree --write-tree f017c80b 135b06c2; compare raw diffs of f017c80b 135b06c2 and f017c80b f1e533c6; git diff --stat f1e533c6 135b06c2; git diff --name-status f1e533c6 79e55caa; git ls-tree 79e55caa for the docs; sha256 of the QA review against QA's share copy; grep added lines for box paths and tokens.
3. Fresh worktree at 79e55caa: npm ci && npm run green; npx eslint --max-warnings 0 .; node scripts/check-diff.ts f1e533c6; node scripts/check-diff.ts f017c80b; npx tsc -p tools/tsconfig.json --noEmit; node handoff/steps/tests/step-f5/tap-path.mjs .; python3 handoff/steps/tests/step-f5/plants-f5.py .; b2s smoke.
4. git rev-parse HEAD:tools/art-bake/body.ts; sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS src/types/core-types.ts; (cd handoff/steps/tests/step-f5 && sha256sum -c SHA256SUMS); git diff --name-only f017c80b HEAD -- '*.png'; compare the src, tools, tests and handoff trees of 135b06c2 and 79e55caa; sh scripts/step-size.sh f017c80b at f1e533c6.
5. Read PR #166 from the GitHub API (pulls/166); compare every SHA and number in docs/rebuild/step-f5.md and README row 71 with git.
