# Step RE1b r1 post-merge check, PR #171 (QA & Build Guard)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Follows step-re1b-r1-review.md (OK TO OPEN PR & MERGE, no must-fix). The CEO typed his merge OK at 17:58 London, and Chief Of Staff then merged PR #171.
QA fetched main, the branch, the PR head and gh-pages anonymously and reran every check itself from a fresh anonymous clone, on a filesystem with free inodes and with TMPDIR set there. CoS's greens were not used, and no verify-*.sh was run. Nothing was pushed, merged, published or messaged.

## Verdict: PASS

There are no findings. The merge landed PR #171 exactly on top of a docs-only main (the QA review push), the docs commit on top is docs-only and adds no box paths, and every SHA, blob and number in CoS's claims, the rebuild record docs/rebuild/step-re1b.md and README row 76 matches the repo.

## 1. First parent b8fa5288 and the QA review push

| Check | Result |
|---|---|
| First parent | b8fa52880af06dbe07d3e65e479fb5dee9305d8f, tree ac48c9c3ae883dddcc50ed8744a5daa5eeb17a5e, parent da1dd677, 17:44:08 London, "docs(qa): Step RE1b r1 QA review; rebuild README row 76" |
| Reviewed base | da1dd677bd5fd714e59d4e4df720df46a08ef9ff (tree 9f7154f6), the r3 kit push, as reviewed |
| Between da1dd677 and b8fa5288 | only A docs/qa/step-re1b-r1-review.md (+81) and M docs/rebuild/README.md (+1, row 76). Docs-only: PASS |
| Pushed QA review | docs/qa/step-re1b-r1-review.md sha256 c05f2f78be5a5cc66ef0584e83b8b020120cae22e6494c62b6d4682d62667653 (blob de80c4b9), byte-equal to QA's share copy: PASS |

## 2. Merge b5bfc5de

| Check | Result |
|---|---|
| Merge commit | b5bfc5de7b0f4695858e5bd5ca65443cc726f588, tree 81c7140639712a7de8cf1c1f60ed1f0476373a16, commit time 18:01:56 London, "Merge PR #171: Step RE1b r1: Declarative recipe interpreter + bounded LRU cache" |
| Parents | b8fa52880af06dbe07d3e65e479fb5dee9305d8f and fef2bfc299d8f89fdbd3329dd102223f1abb400d, as reported |
| Branch | step/re1b-r1-chatA and refs/pull/171/head are both fef2bfc2 (tree 32d18d6d), so the branch was kept. Code head 70bea7c8 (tree 9431a9bf) |
| Expected tree | git merge-tree --write-tree b8fa5288 fef2bfc2 gives 81c7140639712a7de8cf1c1f60ed1f0476373a16, equal to the merge tree: PASS |
| Landed diff | git diff --raw b8fa5288 b5bfc5de is identical to git diff --raw da1dd677 fef2bfc2, blob for blob: 10 paths, the 7 code files plus the 3 hand-back files: PASS |
| Landed code blobs | src/art/index.ts c3a18d1e, recipe-bake.ts 05e4ea1b, recipe-cache.ts 1432e9d5, recipe-validate.ts 3fa74596, sprite.ts dfd5c5d4, tests/FLOOR 08507bb2, tests/art/re1b-recipe.test.ts 67775d2f: all equal the reviewed branch and the record's Files table |
| Landed hand-back blobs | handback/step-re1b/r1/HANDBACK.md be443cad, changed-files.txt 3baec24f, stat.txt 7c8626ef: equal the reviewed branch |
| Merge vs tip | git diff --name-status fef2bfc2 b5bfc5de shows only the 2 docs files from b8fa5288 (the QA review and README) |
| Code vs PR tip | the src, tools, tests, data, fixtures, handoff and handback trees at b5bfc5de and at main f60600b4 equal those at fef2bfc2 (src bf056a8a, tools 7946265a, tests cc637c06, data 5c0f48ad, fixtures e1c53e1b, handoff 3a1b5ed1, handback 2136a2e9). src, tests, tools, data and fixtures of the code head 70bea7c8 also equal EA's trial tree b96959f4 |
| Step size | landed code 390 (+389 −1), as recorded |
| tests/FLOOR | 1404 before, 1409 after |

## 3. Docs commit f60600b4 (main HEAD)

| Check | Result |
|---|---|
| Commit | f60600b499dd824c23fe0b57e2ad5bfefee918f1, tree d2c5e752b7e072e004e538b916fc2639b9eae6fa, parent b5bfc5de, 18:08:26 London, "docs(rebuild): RE1b r1 (PR #171) record, README row 76 update; Checks r1 post-merge note" |
| Main HEAD | origin/main is f60600b4, as claimed; main has not moved past it |
| Files touched | only A docs/rebuild/step-re1b.md (+100), M docs/rebuild/README.md (+1 −1, row 76) and M docs/rebuild/step-checks.md (+2 −2). Nothing outside docs/: PASS |
| box-paths on the changed files | node tools/checks/box-paths.ts on step-re1b.md, README.md and step-checks.md (plus the RE1b hand-back and QA review) prints box-paths PASS, exit 0 |
| box-paths docs count | box-paths docs: FAIL (379) at b5bfc5de and FAIL (379) at f60600b4; box-paths docs/rebuild docs/qa: FAIL (312) before and after. The hits are older docs from before the checks existed; the count did not rise, so no new leaks: PASS |
| Box paths and tokens in added lines | 0 box paths and 0 tokens in the added lines of da1dd677..f60600b4; handback-paths.py handback/step-re1b prints 0 hits |
| Authors | every commit since da1dd677 uses the G-TileEngine noreply identity; 0 mode 100755 files at main |

### README row 76

Row 76 now reads: CEO merge OK "Ok to merge" 18 Dec 17:58 London, in QA's chat. PR #171 merge b5bfc5de (tree 81c71406, parents b8fa5288 and fef2bfc2); verify-merge PASS, floor 1409, green 1409 / 0. It names the rebuild record and says QA's post-merge check is not yet included, which is accurate until this check is recorded. The last column changed from "Not merged yet" to "PR #171, merge b5bfc5de, 1409 tests". The rest of the row (blobs-level facts, 390 (+389 −1), green, plants, b2s, QA review hashes, base, pins, gh-pages) is unchanged and matches. PASS.

### docs/rebuild/step-checks.md

Both edits replace a "not yet included" line with the Checks r1 post-merge result: docs/qa/step-checks-postmerge-check.md sha256 8c9c5135... (full hash 8c9c51353d420bef7f952c6d42dbb72591b83c02e027794264e8347a1fbf4c7d), PASS, checked at 0350fd7d (pushed as b01e5de8). The file on main has that sha256 and says "Verdict: PASS"; b01e5de8 is the commit that added it (16:05:05 London), and 0350fd7d is the Checks r1 record commit it checked. Both edits are accurate: PASS.

### docs/rebuild/step-re1b.md drift check

| Claim | Check |
|---|---|
| Outcome: merged 18 Dec 18:01 London, merge b5bfc5de, QA OK TO OPEN PR & MERGE, CEO's typed merge OK, green 1409 / 0, FLOOR 1409, one round, no rework, post-merge not yet included, gh-pages 081c9b94 | matches |
| Guide r3 sha256 bab731ac... | matches the guide on main (bab731acf8f25a50e7cb37862d458ea3ed20445ca7e5b58938bc3ae2e2c98264) |
| Checks post-merge docs b01e5de8, 16:05:05, tree f03485cc, parent 0350fd7d | matches |
| Kit and branch base da1dd677, 16:37:35, tree 9f7154f6, parent b01e5de8; r2 kit review 7bbe5a2f... OK TO SEND | matches (share copy 7bbe5a2f41e7...) |
| Code head 70bea7c8, 16:54:22, tree 9431a9bf; tip fef2bfc2, 17:03:31, tree 32d18d6d; counted 390; code equal to trial tree b96959f4 | matches |
| CoS verify note 217646d6... | matches the share copy (217646d61853...) |
| QA review c05f2f78..., QA review push b8fa5288, 17:44:08, tree ac48c9c3, parent da1dd677, docs only | matches |
| PR #171 opened 17:47 London into main at b8fa5288 | matches the API (created 17:47:38 London, base b8fa5288) |
| CEO merge OK 18 Dec 17:58 "Ok to merge" in QA's chat | recorded as the CEO's typed merge OK; the merge commit (18:01:56) and GitHub merged_at (18:04:29) are both after 17:58 |
| Merge tree, parents, merge-tree 81c71406, differs from tip tree only by the 2 docs files, pins 5/5, green 1409 / 0 | matches |
| Merge guard pins body.ts 4977e22c, b2s SHA256SUMS cb9e37b4, core-types.ts 897d51db | match |
| Tests: main before 1404, adds 5, 1409 / 0, FLOOR 1409 | matches the rerun |
| Files table: 7 blobs and + / − counts, total 390 (+389 −1); hand-back be443cad, 3baec24f, 7c8626ef | all match b5bfc5de |
| Key code: validator, interpreter with canvas-clipped loops, bounded LRU 64 entries / 8 MiB, sprite put bounds check, 5 tests incl. moss-crate and bounded work | matches the landed code |
| Notes 1–4 and the history items | consistent with QA's branch review |
| Rebuild check commands and expected output | consistent with QA's reruns |
| Attribution | the CEO is named only for the typed merge OK and for the typed OK before any page publish. No CoS, EA or builder choice is labelled as the CEO's |

## 4. Reruns at main HEAD f60600b4 (Node v24.22.3)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1409 tests, 1409 pass, 0 fail, 0 skipped; check:floor OK (pass 1409, floor 1409); depcruise "no dependency violations found (198 modules, 557 dependencies cruised)"; check:state OK; check:law OK; check:diff findings 0 |
| check:diff against da1dd677 and b5bfc5de | findings 0; findings 0 |
| npx eslint --max-warnings 0 . | exit 0, clean |
| npx tsc -p tools/tsconfig.json --noEmit | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| plants-re1b.py on the clean committed tree | exit 0; plants a–g each "valid TS yes" and CAUGHT (a, b by the validator test; c, d by the interpreter test; e, f by the cache test; g, which removes the clipping, by the bounded-work test after its child is killed at 5 s, 5008 ms); restored: clean; PLANTS PASS |
| b2s smoke (port 18997) | exit 0; 37 ok, 0 FAIL; SMOKE PASS |
| Stall repros (19x27 canvas) | ellipse rx=ry 20000: 3.9 ms; rx=ry 1e9: 2.2 ms; rect x −99999995, w 1e8: 1.3 ms; ellipse r2000: 6.6 ms. All give the same RGBA hashes as the branch review (e8f2217c... for the ellipses, c2c96ec3... for the rect). The test's own huge-case child exits 0 in 116 ms wall |
| Output vs r3 trial | all 38 probe cases (huge, off-canvas, NaN/Inf, partial overlaps, edges, odd and 1x1 and 256x256 canvases, noise, lightShift, budget) give byte-identical hashes and opaque-pixel counts to EA's r3 trial tree: no DIFF |
| Moss crate at tile 32 | sha256 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6: PASS |
| tools/art-bake/body.ts | blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6: PASS |
| handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f: PASS |
| src/types/core-types.ts | sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f: PASS |
| .dependency-cruiser.cjs | blob 6fa4688e, sha256 fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09: PASS |
| Kit sums | handoff/steps/tests/step-re1b SHA256SUMS: plants-re1b.py OK |
| Scope, PNG | tools/, data/, fixtures/, package.json and package-lock.json unchanged since da1dd677; 0 PNG changes |
| git status before plants and after every run | clean |

## 5. PR #171 (public GitHub API)

| Item | Result |
|---|---|
| PR #171 | "Step RE1b r1: Declarative recipe interpreter + bounded LRU cache"; closed, merged true; merged_at 2026-12-18T18:04:29Z (18:04:29 London); merge commit b5bfc5de7b0f4695858e5bd5ca65443cc726f588; head step/re1b-r1-chatA at fef2bfc299d8f89fdbd3329dd102223f1abb400d; base main at b8fa52880af06dbe07d3e65e479fb5dee9305d8f; opened 17:47:38 London |
| Open PRs | 0 |
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b before and after the reruns; no page was published: PASS |

## Notes (not findings)

1. sh scripts/step-size.sh da1dd677 prints 472 at the merge b5bfc5de and 648 at f60600b4. These whole-tree counts add the docs commits (QA review 81 lines, README row 76, the rebuild record 100 lines, the step-checks edits). The step size of RE1b stays 390 (+389 −1), counted over the 7 code files.
2. The record gives the merge time as 18:01 London, the merge commit's time; GitHub records the merge at 18:04:29 London. Both are correct for what they measure, as with earlier PRs.
3. The branch review's non-blocking notes still stand (HANDBACK quoting the code head, template PR wording, the builder's throwaway shim and Chromium path, the stored cache object being read-only, the RE1c reader items).
4. Any page publish needs the CEO's typed OK.

## Repro
1. Fresh anonymous clone on a filesystem with free inodes, TMPDIR set there. git ls-remote origin main gh-pages 'refs/heads/step/re1b-r1-chatA' 'refs/pull/171/head'; git log --format='%H %T %P %cI %s' -4 origin/main; read PR #171 and open PRs from the GitHub API.
2. git diff --name-status da1dd677 b8fa5288; compare the sha256 of docs/qa/step-re1b-r1-review.md at b8fa5288 with QA's share copy (c05f2f78...).
3. git merge-tree --write-tree b8fa5288 fef2bfc2; compare git diff --raw b8fa5288 b5bfc5de with git diff --raw da1dd677 fef2bfc2; git diff --name-status fef2bfc2 b5bfc5de; compare the src, tools, tests, data, fixtures, handoff and handback trees of b5bfc5de, f60600b4 and fef2bfc2.
4. git diff --name-status b5bfc5de f60600b4 and read the docs diff. In checkouts at b5bfc5de and f60600b4 run node tools/checks/box-paths.ts docs and node tools/checks/box-paths.ts docs/rebuild docs/qa and compare the FAIL counts; run box-paths on the three changed docs.
5. Fresh checkout at f60600b4: npm ci, npm run green, node scripts/check-diff.ts da1dd677, npx eslint --max-warnings 0 ., npx tsc -p tools/tsconfig.json --noEmit, python3 handoff/steps/tests/step-re1b/plants-re1b.py . on the clean tree, PLAYWRIGHT_CORE=... CHROME=... node handoff/steps/tests/step-f3c-b2s/smoke.mjs . 18997, pins, kit sums, git status. Time the stall repros (ellipse r20000 and 1e9, rect w 1e8) and hash the moss-crate bake at tile 32 with throwaway scripts kept outside the tracked tree; compare the 38 probe hashes with the r3 trial tree.
6. Compare every SHA, blob and number in docs/rebuild/step-re1b.md, README row 76 and the step-checks.md edits with git.
