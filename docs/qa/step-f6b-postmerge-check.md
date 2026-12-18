# Step F6b r1 post-merge check, PR #168 (QA & Build Guard)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Follows step-f6b-r1-review.md (PASS, OK TO OPEN PR & MERGE).
QA fetched main, the PR head and gh-pages anonymously and reran every check itself from a fresh clone at cb17d73f, on a filesystem with free inodes. CoS's greens were not used, and EA's verify scripts were not run.

## Verdict: PASS

There are no findings. The merge landed PR #168 exactly, the docs commit on top is docs-only, and every SHA, blob and number in CoS's record and README row 73 matches the repo.

## 1. Merge commit, tree and hand-back

| Check | Result |
|---|---|
| Docs commit | cb17d73f55c748e49525cdec0f7d17f71b49ec91, tree bc60d42e8af80b3c5a6541c9628e49f1d8a57340, parent d7ab66b3, "Step F6b r1 QA review and rebuild docs", 04:35:09 London |
| Merge commit | d7ab66b3cd619813efb31e24c8d7ff63b2a9fd71, tree ffd987688608f6dc067aa576828c74a562258979, commit time 04:28:45 London on 18 Dec |
| Parents | e3388381 (F6b kit commit, main before the merge) and 11ce3921 (PR #168 tip), as reported |
| Expected tree | git merge-tree --write-tree e3388381 11ce3921 gives ffd98768, equal to the merge tree and to the reviewed tip's tree |
| PR tip | refs/pull/168/head and branch step/f6b-r1-chatA are both 11ce3921 (tree ffd98768), so the branch was kept. Code head 325f005f (tree 3ae5f5c1), parent e3388381 |
| Landed diff | git diff --raw e3388381 d7ab66b3 is identical to git diff --raw e3388381 11ce3921: 13 paths, the 10 Files-table files plus the 3 hand-back files. git diff d7ab66b3 11ce3921 is empty |
| Hand-back | handback/step-f6b/r1: HANDBACK.md d50a3ee0, changed-files.txt e4b11d8a, stat.txt 9214e286. handback-paths.py prints "handback paths: 0 hits" |
| PR #168 | closed, merged true, merged 04:31:08 London (GitHub merged_at 2026-12-18T04:31:08Z; closed at the same second), merge commit d7ab66b3, head step/f6b-r1-chatA at 11ce3921, base main at e3388381. GitHub's merged_at is about 2.4 minutes after the merge commit's time, as with earlier PRs. No PR is open now |
| tests/FLOOR | 1385 before, 1391 after; 6 tests in tests/tools/f6b-colour-chips.test.ts |
| Code vs PR tip | the data, fixtures, tests, src, tools and handoff trees at cb17d73f equal those at 11ce3921 (data 5c0f48ad, fixtures e1c53e1b, tests e9b56ac6, src e361c573, tools 478952b9, handoff 3a5809df). git diff 11ce3921 cb17d73f touches only the 3 docs files |
| Later main | during this check main moved to 67c35f4b (04:54:51 London, "Docs: CN-032 art-recipe v1 and project-format r45 (QA verified)"), parent cb17d73f. It changes only docs/maker/data/project-format.md, docs/qa/cn-032-r45-qa-review.md and handoff/change-notices/CN-032-art-recipe-format.md, so it is docs-only, and src, tools, tests, data and fixtures are unchanged |

## 2. Docs commit cb17d73f

| Check | Result |
|---|---|
| Files touched | only A docs/qa/step-f6b-r1-review.md (+104), A docs/rebuild/step-f6b.md (+101), M docs/rebuild/README.md (+1, row 73 added). Nothing outside docs/: PASS |
| docs/qa/step-f6b-r1-review.md | blob 18e009f8, sha256 89cf6c47fc2bad3bc858a10511892426adf5ed4d92cdd0d112f2a182943bc234, 104 lines, byte-equal to QA's own doc: PASS |
| docs/rebuild/step-f6b.md | blob 9faeda16, sha256 d03334b3..., 101 lines: PASS |
| docs/rebuild/README.md | blob e292ae20, was b3ba51e6: PASS |
| Push list | the f6b-merge push list names the same 3 files with the same sha256 values (89cf6c47..., d03334b3..., a4bd2210...): PASS |
| Box paths and tokens | none in the added lines of d7ab66b3..cb17d73f. The only hit is the QA review's quoted search patterns: PASS |

## 3. Pins, kit and PNG drift at cb17d73f

| Check | Result |
|---|---|
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| C-F5-1 Archer spark seed | data/ and fixtures/ unchanged since e3388381: PASS |
| F6b kit SHA256SUMS | handoff/steps/tests/step-f6b: smoke-f6b.mjs OK, plants-f6b.py OK |
| PNG drift | git diff --name-only e3388381 cb17d73f -- '*.png' is empty: PASS |

## 4. Reruns at cb17d73f (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1391 tests, 1391 pass, 0 fail; check:floor OK (pass 1391, floor 1391): PASS |
| check:state | OK (src): PASS |
| check:law | OK (src): PASS |
| check:diff | findings 0. On main, HEAD is the base, so only uncommitted lines are checked |
| check:diff d7ab66b3 | findings 0 |
| check:diff e3388381 | findings 0 |
| eslint --max-warnings 0 | exit 0: PASS |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| smoke-f6b.mjs, unmodified | 27 ok, SMOKE PASS, exit 0. Check 1 "cut": 0 at 390, 360 and 390 reduced motion: PASS |
| Plants (kit script, as written, no shim, clean tree) | a-f each "valid TS yes" and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| F6 tap-path smoke | 42 ok, SMOKE PASS, exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0: PASS |
| Step size | 159 (+142 -17) against e3388381 at the merge d7ab66b3: PASS |
| Tree after runs | clean |

## 5. Doc/code drift: docs/rebuild/step-f6b.md and README row 73

| Claim | Check |
|---|---|
| Merge d7ab66b3, 04:28:45, tree ffd98768, parents e3388381 and 11ce3921, branch kept | matches (section 1) |
| F6 post-merge docs 0a360faf, 01:00:27, tree 0cc0d3bb, parent 53c0c8fe, docs only | matches |
| Kit commit e3388381, 02:54:05, tree a2e786d5, parent 0a360faf; guide d0027b9e...; QA kit review 2406b2dc... OK TO SEND | matches the commit and QA's own kit review |
| Code head 325f005f, 03:00:11, tree 3ae5f5c1; tip 11ce3921, 03:31:09, tree ffd98768 | matches |
| Data, fixtures, tests, src and tools trees of the code head equal EA's trial tree 7e495f76 | matches QA's branch review |
| Counted 159 (+142 -17), 10 files | matches git diff --numstat e3388381 d7ab66b3 and step-size at the merge |
| Files table: all 10 landed blobs and + / - counts | all 10 match d7ab66b3 |
| Hand-back blobs d50a3ee0, e4b11d8a, 9214e286 | match |
| Green 1391 / 0, FLOOR 1391, main before 1385, adds 6 | matches the rerun and tests/FLOOR |
| F6b smoke 27 ok; plants F6b 6 CAUGHT; tap-path 42 ok; b2s 37 ok | matches the reruns |
| Pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db | match |
| QA review 89cf6c47..., PASS, OK TO OPEN PR & MERGE, no must-fix | matches QA's doc |
| No phone rows; no page published; gh-pages 081c9b94 | matches the guide's Acceptance list and gh-pages |
| Key code: middleStop and tn# on stamps only, after the turn and before hw: and ol#; CHIP_RAMPS shared by Test and the preview; preview frame source and link.pixels(id); 8 chips in two rows of 4; 6 new tests; RotSprite pin r4\|tn#a04080\|ol#402040 | matches the code on main and the guide |
| History: builder's first 360 smoke run cut 1 on Venom, counted run with Segoe UI resolved to Liberation Sans, nothing committed; reporter shim not committed | matches the hand-back and QA's branch review |
| Notes 1-3 | match QA's branch review notes (Venom font note, template PR header, kit review notes) |
| "QA post-merge: Not yet included in this record" | accurate when the record was written; this check is that post-merge |
| README row 73 | every SHA (e3388381, 0a360faf, 325f005f, 3ae5f5c1, 11ce3921, ffd98768, d7ab66b3, 2406b2dc, 89cf6c47, 4977e22c, cb9e37b4, 897d51db, 081c9b94) and number (159, +142 -17, 400, 1391, 1385 + 6, 27 ok, 6 CAUGHT, 42 ok, 37 ok) matches; content matches the record |
| Attribution | UX Option 1 is credited to the Editor & UX Designer; rulings 5 and 6 are EA's guide rulings. The CEO is named only for the typed merge OK ("Ok to merge", 18 Dec 04:25 London, in QA's chat) and for the typed OK before any phone page. No CoS, EA, UX or builder choice is labelled as the CEO's |

## 6. gh-pages

| Item | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, unchanged; no page was published for this step: PASS |

## 7. Notes (not findings)

1. sh scripts/step-size.sh e3388381 at cb17d73f prints 365 changed lines (+348 -17). That is the step's 159 lines plus the 206 doc lines added by cb17d73f (QA review 104, rebuild record 101, README row 1); the hand-back is not counted. The step size of F6b stays 159 (+142 -17), as measured on the merge d7ab66b3.
2. The 360 px Venom chip note still stands: tight only with very wide sans fonts such as DejaVu Sans, readable, and not a bug on Android with Roboto.
3. Any phone page is a separate publish and needs the CEO's typed OK.

## Repro
1. git fetch origin main gh-pages '+refs/pull/168/head:refs/remotes/origin/pr168'; git ls-remote origin main gh-pages 'refs/heads/step/f6b-r1-chatA'; git log --format='%H %t %p %cI %s' -5 origin/main.
2. git merge-tree --write-tree e3388381 11ce3921; compare raw diffs of e3388381 11ce3921 and e3388381 d7ab66b3; git diff --stat d7ab66b3 11ce3921; git diff --name-status d7ab66b3 cb17d73f; git ls-tree cb17d73f for the docs; sha256 of the QA review against QA's share copy; compare with the f6b-merge push list; grep added lines for box paths and tokens.
3. Fresh worktree at cb17d73f: npm ci, npm run green, npx eslint --max-warnings 0 ., node scripts/check-diff.ts d7ab66b3, node scripts/check-diff.ts e3388381, npx tsc -p tools/tsconfig.json --noEmit, smoke-f6b.mjs, plants-f6b.py on the clean committed tree, F6 tap-path.mjs, the b2s smoke.
4. git rev-parse HEAD:tools/art-bake/body.ts; sha256sum of b2s SHA256SUMS and src/types/core-types.ts; (cd handoff/steps/tests/step-f6b && sha256sum -c SHA256SUMS); git diff --name-only e3388381 HEAD -- '*.png' data fixtures; compare the data, fixtures, tests, src, tools and handoff trees of 11ce3921 and cb17d73f; sh scripts/step-size.sh e3388381 at d7ab66b3.
5. Read PR #168 from the GitHub API (pulls/168); compare every SHA, blob and number in docs/rebuild/step-f6b.md and README row 73 with git.
