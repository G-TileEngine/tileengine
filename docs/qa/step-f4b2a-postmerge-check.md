# Step F4b2a post-merge check, PR #164 (QA & Build Guard)

QA & Build Guard, 17 Dec 2026, London (UTC+0). Follows step-f4b2a-pr164-review.md (PASS, OK TO MERGE, pending the CEO's typed merge OK).
QA fetched main, the PR head and gh-pages anonymously and reran every check itself from a fresh clone at main's tip. CoS's greens were not used.

## Verdict: PASS

There are no findings. The merge landed PR #164 exactly, the docs commit on top is docs-only, and every SHA and number in CoS's record and README row 69 matches the repo.

## 1. Merge commit, tree and hand-back

| Check | Result |
|---|---|
| main tip | e4572e210aadd51d257504ac0e87283114fb05fe (tree 243bf3d8), parent d6b472f9, "docs(rebuild): F4b2a record + README row 69; QA PR #164 review", 12:56:53 London |
| Merge commit | d6b472f9a7d2731bb07a5af71fe905b3be068874, tree de5ed1e5387548e9a0558b41db83de610af72644, commit time 12:48:59 London, as CoS reported |
| Parents | f7ba8861 (kit commit, main before the merge) and aa889524 (PR #164 tip), as reported |
| Expected tree | git merge-tree --write-tree f7ba8861 aa889524 gives de5ed1e5, equal to the merge tree and to the PR tip's tree |
| PR tip | origin/pr164 and branch step/f4b2a-r1-chatA are both aa889524 (tree de5ed1e5). Code head 825d69ea (tree 81e96242), parent f7ba8861. 2 commits, no merges |
| Landed diff | git diff --raw f7ba8861 d6b472f9 is identical to git diff --raw f7ba8861 aa889524: 15 paths, the 12 Files-table files plus the 3 hand-back files. git diff d6b472f9 aa889524 is empty |
| Hand-back | handback/step-f4b2a/r1: HANDBACK.md 63a1c059, changed-files.txt a24f85be, stat.txt 766e2d1d. handback-paths.py prints "handback paths: 0 hits" |
| PR #164 | closed, merged true, merged 12:51:37 London, merge commit d6b472f9, head aa889524 |
| tests/FLOOR | 1368 before, 1374 after (+6 tests in tests/tools/f4b2a-stand-nudge.test.ts) |

## 2. Docs commit e4572e21

| Check | Result |
|---|---|
| Files touched | only A docs/qa/step-f4b2a-pr164-review.md, A docs/rebuild/step-f4b2a.md, M docs/rebuild/README.md. Nothing outside docs/ and README: PASS |
| docs/qa/step-f4b2a-pr164-review.md | sha256 ee7ea02a594180a5fedc137bf4cd1b021f53bfa2b4bb5f555f6512e0500cba0b, blob e9afe219, byte-equal to QA's own doc: PASS |
| docs/rebuild/step-f4b2a.md | blob 87967e13, sha256 5d9cf16b..., 101 lines: PASS |
| docs/rebuild/README.md | sha256 d3d2db60..., one added line, row 69 |
| Staged copies | the three sha256 values match the push-sha256 list for the staged docs |
| Box paths and tokens | none in the added lines of d6b472f9..e4572e21: PASS |

## 3. Pins and PNG drift at e4572e21

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| PNG drift | git diff --name-only f7ba8861 e4572e21 -- '*.png' is empty; the baked PNGs under tools/art-bake are unchanged: PASS |

## 4. Reruns at e4572e21

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1374 tests, 1374 pass, 0 fail; check:floor OK (pass 1374, floor 1374): PASS |
| check:state | OK (src): PASS |
| check:law | OK (src): PASS |
| check:diff | findings 0. On main, HEAD is the base, so only uncommitted lines are checked |
| check:diff d6b472f9 | findings 0 |
| check:diff f7ba8861 | findings 0 |
| typecheck, lint (eslint --max-warnings 0), deps | pass inside green (exit 0) |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; maker/home.ts 194 twice) |
| Plants (kit script) | a CAUGHT (fail 1), b CAUGHT (fail 3), c CAUGHT (fail 1); restored: clean; PLANTS PASS; exit 0 |
| B smoke (step-f3c-b2s) | 37 ok, 0 not ok, SMOKE PASS, exit 0: PASS |
| Tree after runs | clean |

## 5. Doc/code drift: docs/rebuild/step-f4b2a.md and README row 69

| Claim | Check |
|---|---|
| Merge d6b472f9, tree de5ed1e5, parents f7ba8861 and aa889524, 12:48:59 | matches (section 1) |
| Format change 8f99af17, 05:09:44 | matches (commit time 05:09:44 London) |
| Kit commit f7ba8861, 05:53:16, tree fd909e0e, parent 8f99af17 | matches |
| Guide sha256 f67ace3c..., QA kit review 457d05ba... | both match the files on main |
| Code head 825d69ea 11:08:17 tree 81e96242; tip aa889524 11:24:23 tree de5ed1e5 | matches |
| Code tree vs trial tree c67251ba: differs only by the kit commit's 5 docs/kit files | consistent with QA's PR review; the kit commit touches exactly those 5 files |
| Counted 292 (+229 -63), 12 files | matches git diff --numstat f7ba8861 d6b472f9 |
| Files table: all 12 blobs and + / - counts | all 12 match d6b472f9 |
| Hand-back blobs 63a1c059, a24f85be, 766e2d1d | match |
| Green 1374 / 0, FLOOR 1374, main before 1368, adds 6 (1368 + 6) | matches the rerun and tests/FLOOR |
| Plants 3 CAUGHT (fail 1, 3, 1); b2s smoke 37 ok | matches the rerun |
| Pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db; baked PNGs unchanged | match |
| QA review ee7ea02a..., PASS, OK TO MERGE, no must-fixes | matches QA's doc |
| Key code (standAll in grid.ts and objects.ts, nudge reader, objectShift for picture and cast shadow, footprint [1,1], [1,1], [2,1] on the three object rows) | matches the code on main |
| Open kit nits 1-4 | the same four non-blocking nits as QA's reviews, all still open |
| README row 69 | every SHA (f7ba8861, 8f99af17, 825d69ea, 81e96242, aa889524, de5ed1e5, d6b472f9, ee7ea02a, 4977e22c, cb9e37b4, 897d51db) and number (292, 400, 1374, 1368 + 6, 37 ok) matches; content matches the record |
| CEO attribution | the record (Outcome, and the "CEO merge OK" row) and row 69 say the CEO's typed merge OK, "OK merge #164 in QA's chat", 17 Dec 12:45 London. QA did not see that message itself in this check and does not confirm it. No other CEO ruling is named, so no misattribution was found |

## 6. gh-pages

| Item | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged; no page was published for this step: PASS |

## 7. Note (not a finding)
- sh scripts/step-size.sh f7ba8861 at main's tip prints 477 changed lines (+414 -63). That is the step's 292 lines plus 185 doc lines added by e4572e21 (QA review 83, rebuild record 101, README row 1). The step size of F4b2a stays 292 (+229 -63).

## Repro
1. git fetch origin main gh-pages '+refs/pull/164/head:refs/remotes/origin/pr164'; git ls-remote origin main gh-pages; git log --format='%H %t %p %cI %s' -5 origin/main.
2. git merge-tree --write-tree f7ba8861 aa889524; compare raw diffs of f7ba8861 aa889524 and f7ba8861 d6b472f9; git diff --stat d6b472f9 aa889524; git diff --name-status d6b472f9 e4572e21; git ls-tree e4572e21 docs/qa/step-f4b2a-pr164-review.md docs/rebuild/step-f4b2a.md; sha256sum the three docs; grep added lines for box paths and tokens.
3. Fresh worktree at e4572e21: npm ci && npm run green; node scripts/check-diff.ts d6b472f9; node scripts/check-diff.ts f7ba8861; npx tsc -p tools/tsconfig.json --noEmit; python3 handoff/steps/tests/step-f4b2a/plants-f4b2a.py .
4. git rev-parse HEAD:tools/art-bake/body.ts; sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS src/types/core-types.ts; git diff --name-only f7ba8861 HEAD -- '*.png'.
5. With PLAYWRIGHT_CORE and CHROME set: node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>; git status --short.
6. Read PR #164 from the GitHub API (pulls/164); compare every SHA and number in docs/rebuild/step-f4b2a.md and README row 69 with git.
