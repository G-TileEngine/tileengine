# QA post-merge check: Pause Item 3 (PR #177, step-pause3 r1)

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. CoS's verify-merge results were not relied on; every item below was checked independently. Nothing pushed, merged, edited or published.

## Verdict: PASS

The merge commit, its parents and its tree match the claims, the merge tree is exactly the QA-verified branch tip tree, main reruns green, the leak count is 0, b2s passes 37/37 in 3 of 3 runs, and the pins and do-not-touch trees are unchanged. No must-fixes.

## 1. Git state on origin/main

| Item | Result |
|---|---|
| Remote refs | main `4ca6a212071940163ad162daf6593a0d25766f7d`; branch step/pause3-r1-chatA and PR #177 head `b3f11751b963e16e71933d68b36f8257c82f6f26`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| main HEAD | 4ca6a212 is the merge itself; no docs commit has landed after it |
| Merge commit | `4ca6a212`, tree `0433ba4da467f8daf5a5fe68d1e51379f878440d`, parents `21430fb01a11efbe72216e259946328bbc3b1ecd` and `b3f11751b963e16e71933d68b36f8257c82f6f26`, committed 05:20:53 London; "Merge PR #177: Pause Item 3: one-step code tidy (step-pause3)" |
| Tree match | the merge tree 0433ba4d equals the tree of the QA-verified tip b3f11751 (0433ba4d); `git diff b3f11751 4ca6a212` is empty; `git merge-tree --write-tree 21430fb0 b3f11751` = 0433ba4d, a clean merge |
| Merge content | 21430fb0..4ca6a212 changes 20 files: the 17 Pause Item 3 Files-table paths plus the 3 hand-back files under handback/step-pause3/r1/ |
| PR #177 (public API) | state closed, merged true, merged_at 05:23:33 London (05:23:33Z), merge_commit_sha 4ca6a212, head b3f11751, base main |
| package.json | sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25` on 4ca6a212, the same on b3f11751, and cmp shows them byte-for-byte equal (adds "typecheck:tools" and runs it in green) |

## 2. Reruns on main 4ca6a212 (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0; package-lock.json unchanged |
| npm run green | exit 0; runs check:floor, typecheck, typecheck:tools, lint, deps, check:state, check:law, check:diff; 1443 tests, 1443 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1443, floor 1443); tests/FLOOR 1443 |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 21430fb0 (green's own run on main only checks uncommitted lines) |
| Empty-TMPDIR npm test | fresh empty folder: 1443/1443 pass, 0 fail, then 0 entries left |
| Checks r1 tests | 7/7 |
| b2s smoke | Google Chrome, ports 19071, 19072, 19073: each 37 ok, 0 FAIL, exit 0, SMOKE PASS; check 11 zoom walk at 390: texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; at 360: texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; the same in all 3 runs. b2s SHA256SUMS checks OK and is unchanged (cb9e37b4...) |
| Status | clean after all runs |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal the base 21430fb0.
- ui-shell/mock-effects-v3/: 0 files on main 4ca6a212 (2 on the base), so it is absent.

## Notes (not blocking)

1. The first b2s attempt passed the bare name "google-chrome" as the browser path, and the browser would not launch there. Rerunning with the full install path passed 3 of 3. This was a setup error on my side, not a repo failure.
2. Carried from the branch review: the APK demo export still builds the Test play tree, so an APK still carries the recipe interpreter.

## Repro

1. Fresh anonymous clone; fetch step/pause3-r1-chatA and refs/pull/177/head; git ls-remote origin main gh-pages step/pause3-r1-chatA refs/pull/177/head; git log of main.
2. Compare the merge tree with the tip tree; git diff b3f11751 4ca6a212; git diff --name-status 21430fb0 4ca6a212; git merge-tree --write-tree 21430fb0 b3f11751; sha256sum package.json and cmp with b3f11751:package.json; GET the public pulls/177 endpoint.
3. npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; npx eslint --max-warnings 0 .; node scripts/check-diff.ts 21430fb0; node --test tests/tools/checks-box-paths.test.ts; npm test with TMPDIR at a fresh empty folder, then count entries.
4. Run the b2s smoke three times on non-zero ports with the full Chrome path; (cd handoff/steps/tests/step-f3c-b2s && sha256sum -c SHA256SUMS).
5. Check the pins, the do-not-touch trees against 21430fb0, and git ls-tree for ui-shell/mock-effects-v3/.
