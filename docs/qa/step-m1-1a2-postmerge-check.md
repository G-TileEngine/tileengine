# QA post-merge check: Step M1-1a2 r1 (PR #179)

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. CoS's verify-merge results were not relied on; every item below was checked independently. Nothing pushed, merged, edited or published.

## Verdict: PASS

The merge commit, its parents and its tree match the claims, the merge tree is exactly the QA-verified branch tip tree, main reruns green, the leak count is 0, b2s passes 37/37 in 3 of 3 runs, and the pins and do-not-touch trees are unchanged. No must-fixes.

## 1. Git state on origin/main

| Item | Result |
|---|---|
| Remote refs | main `f8399c2c97450e2bdae8414dce71eb1c02fe6018`; branch step/m1-1a2-r1-chatA `92a42eee47d1838e8da4baa202f5fc93b8c82836`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| main HEAD | f8399c2c is the merge itself; no docs commit has landed after it |
| Merge commit | f8399c2c, tree `ef6cd37a50bab3824ce5399f0dffd81924fe4620`, parents `3a16b2f161404137eadd255459edbd0de9b79696` and `92a42eee47d1838e8da4baa202f5fc93b8c82836`, committed 13:37:49 London; "Merge PR #179: Step M1-1a2: Dirty-cell stage-grid patching and persistent stage DOM" |
| Tree match | the merge tree ef6cd37a equals the tree of the QA-verified tip 92a42eee; `git diff 92a42eee f8399c2c` is empty |
| Merge content | 3a16b2f1..f8399c2c changes 10 files (470 insertions, 10 deletions): the 7 M1-1a2 Files-table paths (tests/FLOOR, tests/tools/m1-1a-shell.test.ts, tests/tools/m1-1a2-grid-patch.test.ts, tools/maker/grid-patch.ts, tools/maker/home.ts, tools/maker/stage.ts, tools/maker/studio.ts) plus the 3 hand-back files under handback/step-m1-1a2/r1/ |
| Blobs | the 7 Files-table blobs on main match the guide: 2794bbe, ec22735, 8503185, be4d4ed, a7d3bbd, 8d1021a, f763eed |
| Step size | `bash scripts/step-size.sh 3a16b2f1` on main: 398 changed lines (+388 -10), under the 400 cap |
| Guide | docs/maker/steps/step-m1-1a2.md unchanged from 3a16b2f1 |
| PR #179 (public API) | state closed, merged true, merged_at 13:40:32 London (13:40:32Z), merge_commit_sha f8399c2c, head step/m1-1a2-r1-chatA at 92a42eee, base main |

## 2. Reruns on main f8399c2c (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0; package-lock.json unchanged |
| npm run green | exit 0; 1458 tests, 1458 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1458, floor 1458); tests/FLOOR 1458 |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | no dependency violations found (201 modules, 568 dependencies cruised) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 3a16b2f1 (green's own run on main only checks uncommitted lines) |
| Empty-TMPDIR npm test | fresh empty folder: 1458/1458 pass, 0 fail, exit 0, then 0 entries left |
| Checks r1 tests | 7/7 |
| M1-1a tests | 11/11 |
| M1-1a2 tests | 4/4 |
| b2s smoke | Google Chrome (full resolved path), ports 19231, 19232, 19233: each 37 ok, 0 FAIL, exit 0, SMOKE PASS; check 11 at 390: texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; at 360: texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; the same in all 3 runs. b2s SHA256SUMS 4/4 OK and unchanged (cb9e37b4...) |
| Status | clean after all runs |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal 7a9c4f9e.

## 4. QA review docs

- step-m1-1a2-r1-kit-review.md sha256 `3b9789d39725939262ad7c453f6119be2eaedcf77025b0512172da7474c77ddf` (444, OK TO SEND)
- step-m1-1a2-r1-review.md sha256 `6e462e2edfdfa342ec479ceecda571e95a31154f9e4ca05d12634feadb9dc89a` (444, OK TO OPEN PR & MERGE)

## Notes (not blocking)

1. Because main f8399c2c has the same tree as the tip 92a42eee, the branch review's live Chrome spot check (dirty-cell patching with 0 #app writes, identical repaint skips, fallback and re-arm, parity with the base) applies unchanged to main.
2. Carried from the branch review: the step is 398 of 400 counted lines; opening or closing a sheet that changes the number of top-level regions mounts in full, as the guide's Known limits allow.

## Repro

1. Fresh anonymous clone; git ls-remote origin; read the merge commit, parents and tree; git diff 92a42eee origin/main; git diff --name-status 3a16b2f1 origin/main; bash scripts/step-size.sh 3a16b2f1; read PR #179 from the public API.
2. npm ci; npm run green; node scripts/check-diff.ts 3a16b2f1; tools tsc; root tsc; eslint; Checks r1, M1-1a and M1-1a2 tests; npm test with TMPDIR at a fresh empty folder, then count entries.
3. b2s smoke three times on non-zero ports with the full Chrome path; b2s SHA256SUMS; pins and do-not-touch trees.
