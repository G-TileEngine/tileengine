# Step F6 r1 post-merge check, PR #167 (QA & Build Guard)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Follows step-f6-r1-review.md (PASS, OK TO OPEN PR & MERGE pending CEO typed merge OK).
QA fetched main, the PR head and gh-pages anonymously and reran every check itself from a fresh clone at main's tip, on a filesystem with free inodes. CoS's greens were not used, and EA's verify scripts were not run.

## Verdict: PASS

There are no findings. The merge landed PR #167 exactly, the docs commit on top is docs-only, and every SHA, blob and number in CoS's record and README row 72 matches the repo.

## 1. Merge commit, tree and hand-back

| Check | Result |
|---|---|
| main tip | 53c0c8fe59a0b4108f87f444c8077ba7114c6ca6, tree bb1cc91cbd434d34001d4f2854c201d771a0a83f, parent 6b2f4c21, "Step F6 r1 QA review and rebuild docs", 00:43:50 London |
| Merge commit | 6b2f4c2199b8664b3059f2f856d0c826f02f873f, tree e331bfd049f9847588a3ae9b826d073799fd4965, commit time 00:37:17 London on 18 Dec, as CoS reported |
| Parents | 42f2f3da (F6 kit commit, main before the merge) and 787cfc52 (PR #167 tip), as reported |
| Expected tree | git merge-tree --write-tree 42f2f3da 787cfc52 gives e331bfd0, equal to the merge tree and to the PR tip's tree |
| PR tip | refs/pull/167/head and branch step/f6-r1-chatA are both 787cfc52 (tree e331bfd0), so the branch was kept. Code head a53192a6 (tree cebbd1e3), parent 42f2f3da |
| Landed diff | git diff --raw 42f2f3da 6b2f4c21 is identical to git diff --raw 42f2f3da 787cfc52: 15 paths, the 12 Files-table files plus the 3 hand-back files. git diff 6b2f4c21 787cfc52 is empty |
| Hand-back | handback/step-f6/r1: HANDBACK.md b671a25e, changed-files.txt d698b393, stat.txt 02be15af. handback-paths.py prints "handback paths: 0 hits" |
| PR #167 | closed, merged true, merged 00:39:40 London (GitHub merged_at 2026-12-18T00:39:40Z; closed at the same second), merge commit 6b2f4c21, head step/f6-r1-chatA at 787cfc52, base main at 42f2f3da. GitHub's merged_at is about 2.4 minutes after the merge commit's time, as with PRs #165 and #166. No PR is open now |
| tests/FLOOR | 1383 before, 1385 after; 2 tests in tests/tools/f6-tap-path.test.ts |
| Code vs PR tip | the data, fixtures, tests, src, tools and handoff trees at 53c0c8fe equal those at 787cfc52 (data 5c0f48ad, fixtures e1c53e1b, tests 1b02ffa0, src d651a160, tools bb5f6d6e, handoff 98cfd8b0). git diff 787cfc52 53c0c8fe touches only the 3 docs files |

## 2. Docs commit 53c0c8fe

| Check | Result |
|---|---|
| Files touched | only A docs/qa/step-f6-r1-review.md (+95), A docs/rebuild/step-f6.md (+105), M docs/rebuild/README.md (+1, row 72 added). Nothing outside docs/: PASS |
| docs/qa/step-f6-r1-review.md | blob 6d2e93cb, sha256 4ade925ea4e74e31771f40d8cb237c00f2aea5560eb882b2bc81f4355c88c2e3, 95 lines, byte-equal to QA's own doc: PASS |
| docs/rebuild/step-f6.md | blob edf9de50, sha256 8b420f61..., 105 lines: PASS |
| docs/rebuild/README.md | blob b3ba51e6, 117 lines: PASS |
| Box paths and tokens | none in the added lines of 6b2f4c21..53c0c8fe. The only hits for the word scan are sentences that say "box paths and tokens: 0 hits" or similar: PASS |

## 3. Pins, kit and PNG drift at 53c0c8fe

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| F6 kit SHA256SUMS | handoff/steps/tests/step-f6: tap-path.mjs OK, plants-f6.py OK |
| PNG drift | git diff --name-only 42f2f3da 53c0c8fe -- '*.png' is empty: PASS |
| package.json / package-lock.json | unchanged since 42f2f3da |

## 4. Reruns at 53c0c8fe (Node v24.22.3)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1385 tests, 1385 pass, 0 fail; check:floor OK (pass 1385, floor 1385): PASS |
| check:state | OK (src): PASS |
| check:law | OK (src): PASS |
| check:diff | findings 0. On main, HEAD is the base, so only uncommitted lines are checked |
| check:diff 6b2f4c21 | findings 0 |
| check:diff 42f2f3da | findings 0 |
| eslint --max-warnings 0 | exit 0: PASS |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| Tap-path smoke | 42 ok, 0 FAIL, SMOKE PASS, exit 0. Row 3 "taps 2/2" and row 14 "toast count=0" at 390 and at 360: PASS |
| Plants (kit script, as written, no shim on PATH, clean tree) | a-e each "valid TS yes" and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0: PASS |
| Step size | 124 (+105 -19) against 42f2f3da at the merge 6b2f4c21: PASS |
| Tree after runs | clean |

## 5. Doc/code drift: docs/rebuild/step-f6.md and README row 72

| Claim | Check |
|---|---|
| Merge 6b2f4c21, 00:37:17, tree e331bfd0, parents 42f2f3da and 787cfc52, branch kept | matches (section 1) |
| F5 post-merge docs 8358e3e8, 21:27:44, tree f1bbb74b, parent 79e55caa, docs only | matches |
| Kit commit 42f2f3da, 23:28:42, tree 5354798e, parent 8358e3e8; guide 1c6c8fd6...; QA kit review 668f4b1e... OK TO SEND | matches the commit and QA's own kit review |
| Code head a53192a6, 23:35:39, tree cebbd1e3; tip 787cfc52, 23:53:50, tree e331bfd0 | matches |
| Data, fixtures, tests, src and tools trees of the code head equal EA's trial tree fff2e7cf | matches QA's branch review |
| Counted 124 (+105 -19), 12 files, no src or tools change | matches git diff --numstat 42f2f3da 6b2f4c21 and step-size at the merge |
| Files table: all 12 landed blobs and + / - counts | all 12 match 6b2f4c21 |
| Hand-back blobs b671a25e, d698b393, 02be15af | match |
| Green 1385 / 0, FLOOR 1385, main before 1383, adds 2 | matches the rerun and tests/FLOOR |
| Tap-path 42 ok; plants F6 5 CAUGHT; b2s 37 ok | matches the reruns |
| Pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db | match |
| QA review 4ade925e..., PASS, OK TO OPEN PR & MERGE pending CEO typed merge OK, no must-fix | matches QA's doc |
| No phone rows for this step; no page published; gh-pages 081c9b94 | matches the guide's Acceptance list and gh-pages |
| Key code: byte-equal one-line "Archer spark" with one 0.25 s stamp in both demo folders; Line Shot setups byte-equal and pointing at it; ten tests in six files follow the seed; wired.test.ts checks the Effect knob through playDocsOf and does not add "effect" to WIRED; f6-tap-path.test.ts has 2 tests; row 3 gated at 2 taps | matches the code on main and the guide |
| History: builder's reporter shim not committed; QA's unshimmed run caught all five | matches the hand-back and QA's branch review |
| Carry 21 and the F2b My games toast stay with EA; C-F5-1 closed (row 72) | matches the guide's Carry section and the landed seed |
| Notes 1-3 | match QA's branch review notes (the two kit wording notes, the shim, and the hand-back's template PR header) |
| "QA post-merge: Not yet included in this record" | accurate at the time the record was written; this check is that post-merge |
| README row 72 | every SHA (42f2f3da, 8358e3e8, a53192a6, cebbd1e3, 787cfc52, e331bfd0, 6b2f4c21, 668f4b1e, 4ade925e, 4977e22c, cb9e37b4, 897d51db, 081c9b94) and number (124, +105 -19, 1385, 1383 + 2, 42 ok, 5 CAUGHT, 37 ok) matches; content matches the record; "No page published" matches gh-pages |
| CEO attribution | the record (Outcome, and the "CEO merge OK" row) and row 72 say the CEO's typed merge OK, "Okay to merge", 18 Dec 00:33 London, in QA's chat. QA confirmed this first-hand in QA's chat: "Okay to merge" at 00:33 London on 18 Dec 2026, the only PR open for merge OK. The record credits the first-hand transcript check to Chief Of Staff, not to QA, which does not change the attribution. No other CEO ruling is named; the rulings named are EA's and Data & Save Keeper's approval, so no misattribution was found |

## 6. gh-pages

| Item | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged; no page was published for this step: PASS |

## 7. Notes (not findings)

1. sh scripts/step-size.sh 42f2f3da at main's tip 53c0c8fe prints 325 changed lines (+306 -19). That is the step's 124 lines plus the 201 doc lines added by 53c0c8fe (QA review 95, rebuild record 105, README row 1); the hand-back's 94 lines are not counted. The step size of F6 stays 124 (+105 -19), as measured on the merge 6b2f4c21.
2. The two kit wording notes still stand: EA ruling 2 says the smoke records row 3's listed 1 (only the guide does), and guide L362 says row 4 is "at most 3" while the smoke gates it at 2.
3. Any page for the CEO's phone walkthrough is a separate publish and needs the CEO's typed OK.

## Repro
1. git fetch origin main gh-pages '+refs/pull/167/head:refs/remotes/origin/pr167'; git ls-remote origin main gh-pages 'refs/heads/step/f6-r1-chatA'; git log --format='%H %t %p %cI %s' -5 origin/main.
2. git merge-tree --write-tree 42f2f3da 787cfc52; compare raw diffs of 42f2f3da 787cfc52 and 42f2f3da 6b2f4c21; git diff --stat 6b2f4c21 787cfc52; git diff --name-status 6b2f4c21 53c0c8fe; git ls-tree 53c0c8fe for the docs; sha256 of the QA review against QA's share copy; grep added lines for box paths and tokens.
3. Fresh worktree at 53c0c8fe: npm ci && npm run green; npx eslint --max-warnings 0 .; node scripts/check-diff.ts 6b2f4c21; node scripts/check-diff.ts 42f2f3da; npx tsc -p tools/tsconfig.json --noEmit; node handoff/steps/tests/step-f6/tap-path.mjs .; python3 handoff/steps/tests/step-f6/plants-f6.py .; b2s smoke.
4. git rev-parse HEAD:tools/art-bake/body.ts; sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS src/types/core-types.ts; (cd handoff/steps/tests/step-f6 && sha256sum -c SHA256SUMS); git diff --name-only 42f2f3da HEAD -- '*.png'; compare the data, fixtures, tests, src, tools and handoff trees of 787cfc52 and 53c0c8fe; sh scripts/step-size.sh 42f2f3da at 6b2f4c21.
5. Read PR #167 from the GitHub API (pulls/167); compare every SHA, blob and number in docs/rebuild/step-f6.md and README row 72 with git.
