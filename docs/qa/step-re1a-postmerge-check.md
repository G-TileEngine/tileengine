# Step RE1a r1 post-merge check, PR #169 (QA & Build Guard)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Follows step-re1a-r1-review.md (PASS, OK TO OPEN PR & MERGE).
QA fetched main, the PR head and gh-pages anonymously and reran every check itself from a fresh clone at 6a548c6b, on a filesystem with free inodes. CoS's greens were not used, and EA's verify scripts were not run. Nothing was pushed, merged or published.

## Verdict: PASS

There are no findings. The merge landed PR #169 exactly on top of a docs-only main, the docs commit on top is docs-only, and every SHA, blob and number in CoS's record and README row 74 matches the repo.

## 1. Merge commit, tree and hand-back

| Check | Result |
|---|---|
| Merge commit | 1d1c0893fe478f3a13bd9cfce2c3ca9d22f0393f, tree 05a097d97fea75c25d50f1c84f7c61e3be064e68, commit time 12:43:22 London on 18 Dec |
| Parents | 59851e9043a826c58dc3a0fc9307a6898e818866 and 2babf0e8319063018a66ac6ab86080141a916e6b, as reported |
| Branch | step/re1a-r1-chatA and refs/pull/169/head are both 2babf0e8 (tree e629b4e9), so the branch was kept. Code head 72391493 (tree a0e00700) |
| First parent is not the reviewed base | 59851e90 (12:31:14 London, "docs(qa): Step RE1a r1 QA review; rebuild README row 74") sits on 4efb0e7f, the reviewed base. It adds docs/qa/step-re1a-r1-review.md and adds README row 74 (+1 line). Docs-only: yes |
| QA r1 review on main | docs/qa/step-re1a-r1-review.md sha256 866d65b02fe4ca0a31ce199cb5005fe2d89f3063f2c3afca8a2892e13a6e36b4, byte-equal to QA's share copy |
| Expected tree | git merge-tree --write-tree 59851e90 2babf0e8 gives 05a097d9, equal to the merge tree |
| Landed diff | git diff 59851e90 1d1c0893 is byte-equal to git diff 4efb0e7f 2babf0e8: 11 paths, the 10 Files-table files plus handback/step-re1a/r1/HANDBACK.md. git diff 2babf0e8 1d1c0893 shows only the 2 docs files from 59851e90 |
| Landed blobs | dep-cruiser 6fa4688e, art-style 81a587ee, bases 97448058, blocks 27599df5, index 389674ea, palette.json de27468e, palette.ts 44f2a294, sprite 8f268bff, FLOOR 1a7d37ee, test 0455112c, HANDBACK 2d03631f: all equal the guide's Files table and the reviewed branch |
| PR #169 | closed, merged true, merged 12:45:53 London (GitHub merged_at 2026-12-18T12:45:53Z; closed at the same second), merge commit 1d1c0893, head step/re1a-r1-chatA at 2babf0e8, base main at 59851e90, opened 12:37:58 London. GitHub's merged_at is about 2.5 minutes after the merge commit's time, as with earlier PRs. 0 PRs are open now |
| Code vs PR tip | the src, tools, tests, data, fixtures and handoff trees at 1d1c0893 and at main 6a548c6b equal those at 2babf0e8 (src df263c76, tools 478952b9, tests e865c786, data 5c0f48ad, fixtures e1c53e1b, handoff 35cc7aac). Only the docs tree differs |
| tests/FLOOR | 1391 before, 1397 after |

## 2. Docs commit 6a548c6b (main tip)

| Check | Result |
|---|---|
| Commit | 6a548c6bd86d0ef7e55c96279ab663ea04fb37f0, tree 88558563c4d41e977ffe638510c223edfb65bc3e, parent 1d1c0893, 12:50:13 London, "docs(rebuild): RE1a r1 (PR #169) record, README row 74 update" |
| Files touched | only A docs/rebuild/step-re1a.md (+104) and M docs/rebuild/README.md (+1 −1, row 74). Nothing outside docs/: PASS |
| Later main | main has not moved past 6a548c6b |
| Box paths and tokens | none in the added lines of 1d1c0893..6a548c6b or of README row 74 at 59851e90: PASS |
| Authors | all commits since 4efb0e7f use the G-TileEngine noreply identity; 0 mode 100755 files, same as 4efb0e7f |

## 3. Pins, dep-cruiser blob and PNG drift at 6a548c6b

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| .dependency-cruiser.cjs | merged blob 6fa4688e86cd71b71224138fc0c0657755b19780, sha256 fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09. This is the "after" blob in the step-re1a.md Files table (before: 64d740b4, sha256 6c714e09...). RE1a changed this file on purpose to add the three src/art layer rules, so CoS's old default pin 6c714e09 is an expected stale pin, not a regression. The new pin should be 6fa4688e / fe8dcf6c |
| Kit | handoff/steps/tests/step-re1a SHA256SUMS: plants-re1a.py OK; guide 9496bcfd..., QA kit review 855d3a19... unchanged |
| Scope, PNG | tools/, data/, fixtures/, package.json and package-lock.json unchanged since 4efb0e7f; 0 PNG changes; the literal art-bake appears in 0 files under src/ |

## 4. Reruns at 6a548c6b (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1397 tests, 1397 pass, 0 fail; check:floor OK (pass 1397, floor 1397); depcruise "no dependency violations found (195 modules, 544 dependencies cruised)" |
| check:state / check:law | OK (src) / OK (src) |
| check:diff | findings 0 (on main only uncommitted lines are checked); node scripts/check-diff.ts 4efb0e7f findings 0; node scripts/check-diff.ts 1d1c0893 findings 0 |
| tests/FLOOR | 1397 |
| npx eslint --max-warnings 0 . | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| plants-re1a.py (as written, no shim, clean tree) | exit 0; a–f each "valid TS yes" and CAUGHT on behaviour (a, b by the dep rules; c–f by test assertions); restored: clean; PLANTS PASS |
| b2s smoke (port 18983) | exit 0; 37 ok; SMOKE PASS |
| Step size | 366 (+364 −2) for the 10 code files (git diff --numstat 59851e90 1d1c0893 excluding the hand-back); see note 1 for the whole-tree count |
| git status after every run | clean |

## 5. Doc/code drift: docs/rebuild/step-re1a.md and README row 74

| Claim | Check |
|---|---|
| Merge 1d1c0893, 12:43:22, tree 05a097d9, parents 59851e90 and 2babf0e8, branch kept | matches (section 1) |
| Kit commit 4efb0e7f, 05:35:16, tree 40361e35, parent edf485a8; guide 9496bcfd...; QA kit review 855d3a19... OK TO SEND | matches |
| Code head 72391493, 11:18:17, tree a0e00700; tip 2babf0e8, 11:28:02, tree e629b4e9 | matches |
| QA review docs push 59851e90, 12:31:14, tree cb09a7bb, parent 4efb0e7f, docs only; QA review 866d65b0... PASS | matches |
| PR #169 opened from the branch into main at 59851e90 | matches the API base sha |
| CEO merge OK "Ok to merge", 18 Dec 12:39 London, in QA's chat | recorded as the CEO's typed merge OK; the merge commit (12:43:22) and GitHub merged_at (12:45:53) are both after 12:39 |
| Merge tree differs from the tip tree only by the 2 docs files on main | matches |
| verify-merge's one FAIL is the default .dependency-cruiser.cjs pin | consistent: the merged blob is the guide's after blob (section 3) |
| Files table: all 10 landed blobs and + / − counts; total 366 (+364 −2) | all match 1d1c0893 |
| Hand-back blob 2d03631f, the only file the guide asks the final commit to add | matches |
| Green 1397 / 0, FLOOR 1397, main before 1391, adds 6; plants 6 CAUGHT; b2s 37 ok | matches the reruns |
| Pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db | match |
| Key code: palette, noise and ShadeSpec, sprite ops, crate base and BASES, three dep rules, art-style §5 wording, 6 tests | matches the code on main |
| History: reporter shim and Chromium path not committed; hand-back only HANDBACK.md | matches QA's branch review |
| Notes 1–4 | match QA's branch review notes |
| "QA post-merge: Not yet included in this record" | accurate when the record was written; this check is that post-merge |
| README row 74 | every SHA and number matches; "Not merged yet" from 59851e90 is replaced by the merge line, CEO merge OK, pins and no publish |
| Attribution | the CEO is named only for the typed merge OK and for the typed OK before any phone page. No CoS, EA, UX, DSK or builder choice is labelled as the CEO's |

## 6. gh-pages

| Item | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged before and after the reruns; no page was published for this step: PASS |

## 7. Notes (not findings)

1. sh scripts/step-size.sh 4efb0e7f prints 459 at the merge 1d1c0893 and 563 at 6a548c6b. These counts add the docs commits: the QA r1 review (92 lines), README row 74 (1 line, later changed) and the rebuild record (104 lines), plus the art-style line already in the step. The step size of RE1a stays 366 (+364 −2).
2. The record gives the merge time as 12:43 London, the merge commit's time; GitHub records the merge at 12:45:53 London. Both are correct for what they measure.
3. The branch review's non-blocking notes still stand (hand-back files, put() bounds, temp folder in the dep-check test, runtime/editor may import src/art/, §(j) wording vs the plan's proposal).
4. Any phone page is a separate publish and needs the CEO's typed OK.

## Repro
1. Fresh anonymous clone on a filesystem with free inodes. git ls-remote origin main gh-pages 'refs/heads/step/re1a-r1-chatA' 'refs/pull/169/head'; git log --format='%H %T %P %cI %s' -5 origin/main; read PR #169 and open PRs from the GitHub API.
2. git diff --name-status 4efb0e7f 59851e90; sha256 of docs/qa/step-re1a-r1-review.md against QA's share copy; git merge-tree --write-tree 59851e90 2babf0e8; compare git diff 59851e90 1d1c0893 with git diff 4efb0e7f 2babf0e8; compare the src, tools, tests, data, fixtures and handoff trees of 1d1c0893, 6a548c6b and 2babf0e8; git diff --name-status 1d1c0893 6a548c6b; grep added lines for box paths and tokens.
3. git rev-parse and sha256 of .dependency-cruiser.cjs at 4efb0e7f and at main; compare with the step-re1a.md Files table.
4. Fresh checkout at 6a548c6b: npm ci, npm run green, node scripts/check-diff.ts 4efb0e7f, node scripts/check-diff.ts 1d1c0893, npx eslint --max-warnings 0 ., npx tsc -p tools/tsconfig.json --noEmit, plants-re1a.py on the clean committed tree, the b2s smoke on port 18983, pins, kit sums, PNG and scope diff, git status; sh scripts/step-size.sh 4efb0e7f at 1d1c0893 and 6a548c6b.
5. Compare every SHA, blob and number in docs/rebuild/step-re1a.md and README row 74 with git.
