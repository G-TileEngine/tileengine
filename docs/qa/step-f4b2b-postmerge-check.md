# Step F4b2b r1 post-merge check, PR #165 (QA & Build Guard)

QA & Build Guard, 17 Dec 2026, London (UTC+0). Follows step-f4b2b-pr165-review.md (PASS, OK TO MERGE, pending the CEO's typed merge OK).
QA fetched main, the PR head and gh-pages anonymously and reran every check itself from a fresh clone at main's tip. CoS's greens were not used, and EA's verify scripts were not run.

## Verdict: PASS

There are no findings. The merge landed PR #165 exactly, the docs commit on top is docs-only, and every SHA and number in CoS's record and README row 70 matches the repo.

## 1. Merge commit, tree and hand-back

| Check | Result |
|---|---|
| main tip | e7c3f3a7325448a574382e764d7b3371515dc6a6, parent ff48c3c2, "docs(rebuild): F4b2b record + README row 70; QA PR #165 review", 17:00:34 London |
| Merge commit | ff48c3c2270de369f04d07eb763938f775fded3d, tree 3792ff68a1e2c83fe5fbc9bf1848e29cac37c047, commit time 16:53:00 London, as CoS reported |
| Parents | 8f9de5ba (kit r2 commit, main before the merge) and 04b95715 (PR #165 tip), as reported |
| Expected tree | git merge-tree --write-tree 8f9de5ba 04b95715 gives 3792ff68, equal to the merge tree and to the PR tip's tree |
| PR tip | origin/pr165 and branch step/f4b2b-r1-chatA are both 04b95715 (tree 3792ff68). Code head 90ec0d02 (tree 332fbc44), parent 8f9de5ba |
| Landed diff | git diff --raw 8f9de5ba ff48c3c2 is identical to git diff --raw 8f9de5ba 04b95715: 12 paths, the 9 Files-table files plus the 3 hand-back files. git diff ff48c3c2 04b95715 is empty |
| Hand-back | handback/step-f4b2b/r1: HANDBACK.md aa3152f1, changed-files.txt 5ed6a50f, stat.txt 4ffbac09. handback-paths.py prints "handback paths: 0 hits" |
| PR #165 | closed, merged true, merged 16:56:02 London (GitHub merged_at 2026-12-17T16:56:02Z), merge commit ff48c3c2, head 04b95715 |
| tests/FLOOR | 1374 before, 1378 after; 4 tests in tests/tools/f4b2b-objects-tool.test.ts |
| Code vs PR tip | git diff --name-only 04b95715 e7c3f3a7 -- src tools tests handoff is empty: main's code is byte-equal to the PR tip |

## 2. Docs commit e7c3f3a7

| Check | Result |
|---|---|
| Files touched | only A docs/qa/step-f4b2b-pr165-review.md, A docs/rebuild/step-f4b2b.md, M docs/rebuild/README.md. Nothing outside docs/ and README: PASS |
| docs/qa/step-f4b2b-pr165-review.md | sha256 ba5be3bfd3e8c855737e7f3307831b59bcc17c0c0a81f14067101f1b48aa75d8, blob 12eee645, byte-equal to QA's own doc: PASS |
| docs/rebuild/step-f4b2b.md | blob 55a0bd4b, sha256 3ef5a770..., 98 lines: PASS |
| Box paths and tokens | none in the added lines of ff48c3c2..e7c3f3a7: PASS |

## 3. Pins, kit and PNG drift at e7c3f3a7

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| Kit SHA256SUMS | handoff/steps/tests/step-f4b2b: tap-path.mjs OK, plants-f4b2b.py OK |
| PNG drift | git diff --name-only 8f9de5ba e7c3f3a7 -- '*.png' is empty; tools/art-bake/pack unchanged: PASS |

## 4. Reruns at e7c3f3a7

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1378 tests, 1378 pass, 0 fail; check:floor OK (pass 1378, floor 1378): PASS |
| check:state | OK (src): PASS |
| check:law | OK (src): PASS |
| check:diff | findings 0. On main, HEAD is the base, so only uncommitted lines are checked |
| check:diff ff48c3c2 | findings 0 |
| check:diff 8f9de5ba | findings 0 |
| eslint --max-warnings 0 | exit 0: PASS |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; maker/home.ts 194 twice) |
| Tap-path smoke | 26 ok, 0 FAIL, SMOKE PASS, exit 0: PASS |
| Plants (kit script) | a-d CAUGHT (1 failing each); e CAUGHT (4 failing); f CAUGHT (14 failing); g CAUGHT (2 failing); restored: clean; PLANTS PASS; exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0: PASS |
| F1 probe on main tip | at 390x844 and 360x800: a slow 14 px out-and-back slide over 900 ms shows no ghost, moves no shown ghost, and moves no object in Move mode; a slow slide ending on the next cell and a pinch followed by a hold do nothing; a still 800 ms long press still acts (shows the ghost, moves it, moves the object in Move mode); 0 page errors: PASS |
| Tree after runs | clean |

## 5. Doc/code drift: docs/rebuild/step-f4b2b.md and README row 70

| Claim | Check |
|---|---|
| Merge ff48c3c2, tree 3792ff68, parents 8f9de5ba and 04b95715, 16:53:00 | matches (section 1) |
| d2b5287d, 13:11:56, parent e4572e21, docs only | matches |
| Kit commit 8f9de5ba, 15:22:50, parent d2b5287d; QA kit review ba18d704, r2 recheck c7ed3ae6 OK TO SEND | matches the commit and QA's own docs |
| Code head 90ec0d02 15:31:53 tree 332fbc44; tip 04b95715 15:46:37 tree 3792ff68 | matches |
| Code tree vs trial tree 38b057fa: differs only by docs and kit files added after e4572e21 | consistent with QA's PR review |
| Counted 397 (+380 -17), 9 files | matches git diff --numstat 8f9de5ba ff48c3c2 |
| Files table: all 9 blobs and + / - counts | all 9 match ff48c3c2 |
| Hand-back blobs aa3152f1, 5ed6a50f, 4ffbac09 | match |
| Green 1378 / 0, FLOOR 1378, main before 1374, adds 4 | matches the rerun and tests/FLOOR |
| Tap-path 26 ok; plants 7 CAUGHT; b2s 37 ok | matches the reruns |
| Pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db | match |
| QA review ba5be3bf..., PASS, OK TO MERGE, no must-fixes | matches QA's doc |
| Key code (objects.ts objectFits with standAll, objectTap, ghostBar, clean-tap guard and long-press fix in home.ts, pack-footprints.ts, F4a carries) | matches the code on main and the r2 guide |
| History of kit F1 and the r2 fix | matches QA's kit review and r2 recheck |
| Open nit: scope card r4 label "post-merge review" | matches QA's notes; F4b2a nits 3 and 4 recorded as deferred, owner EA, per scope card r4 |
| README row 70 | every SHA (8f9de5ba, d2b5287d, 90ec0d02, 332fbc44, 04b95715, 3792ff68, ff48c3c2, ba5be3bf, c7ed3ae6, 4977e22c, cb9e37b4, 897d51db) and number (397, 400, 1378, 1374 + 4, 26 ok, 7 CAUGHT, 37 ok) matches; content matches the record; "No page published" matches gh-pages |
| CEO attribution | the record (Outcome, and the "CEO merge OK" row) and row 70 say the CEO's typed merge OK, "OK merge #165", 17 Dec 16:48 London, in QA's chat. QA confirmed this first-hand in QA's chat: "OK merge #165" at 16:48 London on 17 Dec 2026. No other CEO ruling is named, so no misattribution was found |

## 6. gh-pages

| Item | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged; no page was published for this step: PASS |

## 7. Note (not a finding)
- sh scripts/step-size.sh 8f9de5ba at main's tip prints 603 changed lines (+586 -17). That is the step's 397 lines plus 206 doc lines added by e7c3f3a7 (QA review 107, rebuild record 98, README row 1). The step size of F4b2b stays 397 (+380 -17), as measured on the merge.

## Repro
1. git fetch origin main gh-pages '+refs/pull/165/head:refs/remotes/origin/pr165'; git ls-remote origin main gh-pages; git log --format='%H %t %p %cI %s' -5 origin/main.
2. git merge-tree --write-tree 8f9de5ba 04b95715; compare raw diffs of 8f9de5ba 04b95715 and 8f9de5ba ff48c3c2; git diff --stat ff48c3c2 04b95715; git diff --name-status ff48c3c2 e7c3f3a7; git ls-tree e7c3f3a7 for the docs; sha256 of the QA review against QA's share copy; grep added lines for box paths and tokens.
3. Fresh worktree at e7c3f3a7: npm ci && npm run green; npx eslint --max-warnings 0 .; node scripts/check-diff.ts ff48c3c2; node scripts/check-diff.ts 8f9de5ba; npx tsc -p tools/tsconfig.json --noEmit; node handoff/steps/tests/step-f4b2b/tap-path.mjs .; python3 handoff/steps/tests/step-f4b2b/plants-f4b2b.py .; b2s smoke.
4. git rev-parse HEAD:tools/art-bake/body.ts; sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS src/types/core-types.ts; (cd handoff/steps/tests/step-f4b2b && sha256sum -c SHA256SUMS); git diff --name-only 8f9de5ba HEAD -- '*.png'; git diff --name-only 04b95715 e7c3f3a7 -- src tools tests handoff.
5. F1 probe on the built maker with touch at 390x844 and 360x800, using CDP touch events.
6. Read PR #165 from the GitHub API (pulls/165); compare every SHA and number in docs/rebuild/step-f4b2b.md and README row 70 with git.
