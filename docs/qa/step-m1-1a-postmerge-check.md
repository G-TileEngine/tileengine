# QA post-merge check: Step M1-1a r2 (PR #178)

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. CoS's verify-merge results were not relied on; every item below was checked independently. Nothing pushed, merged, edited or published.

## Verdict: PASS

The merge commit, its parents and its tree match the claims, the merge tree is exactly the QA-verified branch tip tree, main reruns green, the leak count is 0, b2s passes 37/37 in 3 of 3 runs, and the pins and do-not-touch trees are unchanged. No must-fixes.

## 1. Git state on origin/main

| Item | Result |
|---|---|
| Remote refs | main `7a9c4f9e612082aa053b58bd9f0ab4ef071154b0`; branch step/m1-1a-r2-chatA and PR #178 head `55dbe5dca48d31e342ec024d05925d8c97efe0b1`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| main HEAD | 7a9c4f9e is the merge itself; no docs commit has landed after it |
| Merge commit | `7a9c4f9e`, tree `8ec45ee903cf24afc4f288548b7af97963787876`, parents `2a699e52128f8e3fd7d3d2cc9a3626207b4342a3` and `55dbe5dca48d31e342ec024d05925d8c97efe0b1`, committed 08:28:05 London; "Merge PR #178: Step M1-1a: Maker UX shell foundations and stability-first responsiveness" |
| Tree match | the merge tree 8ec45ee9 equals the tree of the QA-verified tip 55dbe5dc; `git diff 55dbe5dc 7a9c4f9e` is empty; `git merge-tree --write-tree 2a699e52 55dbe5dc` = 8ec45ee9, a clean merge |
| Merge content | 2a699e52..7a9c4f9e changes 14 files: the 11 M1-1a Files-table paths plus the 3 hand-back files under handback/step-m1-1a/r2/ |
| PR #178 (public API) | state closed, merged true, merged_at 08:30:48 London (08:30:48Z), merge_commit_sha 7a9c4f9e, head 55dbe5dc, base main |

## 2. Reruns on main 7a9c4f9e (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0; package-lock.json unchanged |
| npm run green | exit 0; 1454 tests, 1454 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1454, floor 1454); tests/FLOOR 1454 |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 2a699e52 (green's own run on main only checks uncommitted lines) |
| Empty-TMPDIR npm test | fresh empty folder: 1454/1454 pass, 0 fail, then 0 entries left |
| Checks r1 tests | 7/7 |
| M1-1a tests | 11/11 |
| b2s smoke | Google Chrome, ports 19151, 19152, 19153: each 37 ok, 0 FAIL, exit 0, SMOKE PASS; check 11 at 390: texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; at 360: texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; the same in all 3 runs. b2s SHA256SUMS checks OK and is unchanged (cb9e37b4...) |
| Status | clean after all runs |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal the base 2a699e52.

## 4. QA review docs

- step-m1-1a-r1-kit-review.md sha256 `d5d9e6e6e33fab0026cec229e7fa5e4e246fd763ba61793ccb8cee6192067466` (444)
- step-m1-1a-r2-kit-review.md sha256 `dd96cb592aef82f0d05b56d9077a89a619234b523d5d26b48bd81cc6e8a2ce48` (444)
- step-m1-1a-r2-review.md sha256 `288587f380c655eb9be3abf541cd57abb2ce54250cbbb13c2979627a79464cfd` (444)

## Notes (not blocking)

1. Because main 7a9c4f9e has the same tree as the tip 55dbe5dc, the branch review's live Chrome check (identical repaints skip the rewrite, stage scroll kept) applies unchanged to main.
2. Carried from the r2 reviews: any future code that writes #app outside mountHtml must call forgetMount().

## Repro

1. Fresh anonymous clone; fetch step/m1-1a-r2-chatA and refs/pull/178/head; git ls-remote origin main gh-pages step/m1-1a-r2-chatA refs/pull/178/head; git log of main.
2. Compare the merge tree with the tip tree; git diff 55dbe5dc 7a9c4f9e; git diff --name-status 2a699e52 7a9c4f9e; git merge-tree --write-tree 2a699e52 55dbe5dc; GET the public pulls/178 endpoint.
3. npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; npx eslint --max-warnings 0 .; node scripts/check-diff.ts 2a699e52; Checks r1 tests; M1-1a tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. Run the b2s smoke three times on non-zero ports with the full Chrome path; (cd handoff/steps/tests/step-f3c-b2s && sha256sum -c SHA256SUMS).
5. Check the pins and the do-not-touch trees against 2a699e52; sha256sum the QA review docs.
