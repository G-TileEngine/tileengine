# QA branch review: Step M1-1a2 r1 (Part 1, Step M1-1a2, Dirty-cell stage-grid patching and persistent stage DOM), ChatA hand-back branch

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. Nothing pushed, merged, edited or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is exactly the kit: 2 commits on the kit commit, only the 7 Files-table paths changed, all 7 blobs match the guide, and the code diff is byte-equal to the guide's reference diff. The hand-back set is the 3 expected files and its claims check out. Every gate, the leak check and the b2s smoke reproduce on the tip, the pins are unchanged, and the merge into main is clean. The live Chrome spot check on the tip shows dirty-cell patching, the identical-repaint skip, a fallback and re-arming, with the tip's Stage HTML equal to the base's after every step. The retry check asked for after the builder's chat bug found no stray refs, commits or files. No must-fixes.

## 1. Refs, lineage and commits

| Item | Result |
|---|---|
| origin/main | `3a16b2f161404137eadd255459edbd0de9b79696`, parent 20a664d9, adds only docs/maker/steps/step-m1-1a2.md |
| Guide on main | sha256 `05611c5fe9dde1747cb13bb3714eccb010575060a03e66cfc2982b252c28b89f`, 560 lines, byte-equal to the staged kit guide |
| step/m1-1a2-r1-chatA | `92a42eee47d1838e8da4baa202f5fc93b8c82836`, tree `ef6cd37a50bab3824ce5399f0dffd81924fe4620` |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged |
| PR refs | 178 PR head refs (1 to 178); none points at 92a42eee or d2fe7e0a, so no PR is open for this branch |
| Commits 3a16b2f1..tip | 2, 0 merges |
| Code head | d2fe7e0a573745e52a95e288f5a80c7c8d1df2e7, tree `1a68c891e752894bad60708f9e3c063c8dcc4cad`, parent 3a16b2f1, "feat(maker): step M1-1a2 r1 dirty-cell stage-grid patching", 12:29:07 UTC (12:29 London) |
| Tip | 92a42eee, parent d2fe7e0a, "docs(handback): step M1-1a2 r1", 12:30:06 UTC (12:30 London) |
| Author / committer | all three commits: G-TileEngine <G-TileEngine@users.noreply.github.com>, author and committer dates equal; none signed |

## 2. Retry check (builder chat bug, 4 retries)

- `git ls-remote origin`: 188 heads (main, gh-pages and 186 step branches), 178 PR head refs, no tags, no notes, no other ref kinds. The only ref whose name contains m1-1a2 is step/m1-1a2-r1-chatA at 92a42eee. No branch name suggests a retry, attempt, backup or temporary push.
- All remote heads were fetched. Of every commit not on main, only d2fe7e0a and 92a42eee mention M1-1a2. The only remote branch descended from 3a16b2f1 is step/m1-1a2-r1-chatA, with exactly those 2 commits. No abandoned retry branch or stale commit is visible on origin.
- Tip tree: 2472 files against 2467 on 3a16b2f1. The 5 new files are tools/maker/grid-patch.ts, tests/tools/m1-1a2-grid-patch.test.ts and the 3 hand-back files; the other changed paths are tests/FLOOR, the m1-1a-shell test, home.ts, stage.ts and studio.ts. No mode changes; the one symlink in tools/maker is unchanged from the base. git fsck reports no problems. No stray, partial, backup or log file.
- Retry attempts that never pushed leave nothing on origin, so this check covers what reached the remote.

## 3. Diff, files and step size

- 3a16b2f1..d2fe7e0a touches only the 7 Files-table paths: M tests/FLOOR, M tests/tools/m1-1a-shell.test.ts, A tests/tools/m1-1a2-grid-patch.test.ts, A tools/maker/grid-patch.ts, M tools/maker/home.ts, M tools/maker/stage.ts, M tools/maker/studio.ts.
- Blobs match the Files table: 2794bbe, ec22735, 8503185, be4d4ed, a7d3bbd, 8d1021a, f763eed.
- `git diff 3a16b2f1 d2fe7e0a` (492 lines) is byte-equal to the reference diff in guide lines 58 to 549; both have sha256 `eade3e174bad1e8109f77d38af707c10c71de5c97a7e782159ef526089adc456`. No delta.
- `bash scripts/step-size.sh 3a16b2f1` on the tip: 398 changed lines (+388 -10), under the 400 cap.
- d2fe7e0a..92a42eee adds only handback/step-m1-1a2/r1/HANDBACK.md, changed-files.txt and stat.txt.
- `git merge-tree --write-tree origin/main 92a42eee` gives ef6cd37a50bab3824ce5399f0dffd81924fe4620, equal to the tip tree: clean merge.

## 4. Hand-back files

- changed-files.txt equals `git diff --name-status 3a16b2f1 d2fe7e0a`; stat.txt equals `git diff --stat 3a16b2f1 d2fe7e0a` (7 files, +388 -10).
- HANDBACK.md: step sha256 05611c5f and 560 lines correct; base 3a16b2f1, head d2fe7e0a, tree 1a68c891 correct; green 1458/0, FLOOR 1458, tools tsc 0, depcruise 0 of 201 modules, check:diff 0 against 3a16b2f1, step size 398, Checks r1 7/7, b2s 37 ok SMOKE PASS with check 11 at 0 2D resizes, pins and gh-pages all match what QA measured.
- Test sha256 values b8871b1b (m1-1a2 test) and 5a433917 (m1-1a-shell test) match the tip files.
- Every cited line number is right: home.ts 44 action gate, 82 dropStage, 85 forgetMount, 87 Can't open write, 63 noteHtml, 204 dropStage before Test; grid-patch.ts 52 dropStage, 67 authored-string compare, 133 keptStage; studio.ts 39 skip, 45 forgetMount, 49 noteHtml; stage.ts 228 the four maps.
- No retry residue and no mismatched SHA or count. The builder ran on Node v22.24.0; QA re-ran everything on Node v24 with the same results. The builder's smoke used Chromium headless shell because google-chrome was not on its PATH; QA used Google Chrome.
- Box paths: box-paths PASS on the 3 files, raw grep 0 hits, handback-paths.py "handback paths: 0 hits".

## 5. Gates on tip 92a42eee (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1458 tests, 1458 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1458, floor 1458) |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | no dependency violations found (201 modules, 568 dependencies cruised) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (base 3a16b2f1) |
| Empty-TMPDIR npm test | 1458/1458 pass, exit 0, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 tests | 7/7 / 11/11 / 4/4 |
| b2s smoke | Google Chrome (full resolved path), ports 19211, 19212, 19213: each 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0. b2s SHA256SUMS 4/4 OK |

## 6. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; package-lock.json unchanged
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc: trees equal 7a9c4f9e
- gh-pages 081c9b94

## 7. Live Chrome spot check on the tip (against base 3a16b2f1, 390x500 touch, demo project)

The Maker site was built on the tip and on the base and served on two local ports; both ran the same actions. On the tip the `#app` innerHTML setter was wrapped to count writes, and `#app`, `.grid` and every cell button were tagged. After each step the tip's `#app` HTML was compared with the base's, blob URLs normalised.

| Step | Tip result | Parity with base |
|---|---|---|
| Open Paint tool, pick water, scroll to 100 | tool open: 1 write, full mount; pick water: 0 writes, grid kept | equal |
| Paint 4,1 | 0 writes, `#app` and `.grid` kept, only 4,1 replaced, now t-water and selected, scroll 100 kept | equal |
| Paint 4,2 | 0 writes, grid kept, only 4,2 and the previous selection 4,1 replaced, scroll 100 kept | equal |
| Identical repaint | 0 writes, 0 cell replacements, scroll 100 kept | equal |
| Open and close the game menu (fallback) | 1 write each, full mount, scroll 100 kept | equal |
| Pick water again, paint 5,3 (re-arm) | 0 writes, grid kept, only 5,3 and the previous selection 4,2 replaced, 5,3 now t-water, scroll 100 kept | equal |
| Identical repaint | 0 writes, 0 cell replacements | equal |
| Page and console errors | none | none |

## Notes (not blocking)

1. Step size is 398 of 400 counted lines.
2. Opening or closing the game menu or the Paint tool changes the number of top-level regions, so that paint mounts in full, as the guide's Known limits allow.
3. After the game menu closed, water had to be picked again before a cell tap painted; the same happened on the base, so it is not caused by this step.

## Repro

1. Fresh anonymous clone; git ls-remote origin; fetch the branch; read the commits, trees, parents and author metadata.
2. Compare the guide on 3a16b2f1 with the staged kit guide; list changed paths and blobs for 3a16b2f1..d2fe7e0a; extract the reference diff and compare it byte for byte with the branch diff; bash scripts/step-size.sh 3a16b2f1; list d2fe7e0a..92a42eee; compare the hand-back files with git output; git merge-tree --write-tree origin/main 92a42eee; compare tip and base trees for stray files.
3. npm ci; npm run green; tools tsc; root tsc; eslint; Checks r1, M1-1a and M1-1a2 tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. b2s smoke three times on non-zero ports with the full Chrome path; b2s SHA256SUMS; pins and do-not-touch trees.
5. Build the Maker site on the tip and the base, serve both, and run the steps in section 7 in headless Chrome.
