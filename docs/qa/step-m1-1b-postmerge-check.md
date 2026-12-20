# QA post-merge check: Step M1-1b r1 (Maker camera and Recentre pill), PR #180

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone of origin/main, TMPDIR on the same filesystem. No EA verify script was run, and no locked doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

main is the merge of PR #180, its tree is exactly the QA-reviewed branch tip tree, gh-pages is untouched, the pins and do-not-touch trees are unchanged, and every gate and the b2s smoke reproduce on Node v24.

## 1. Git and merge integrity

| Item | Result |
|---|---|
| origin/main | `b72ced14dae415d896ee758266f2f49d461d48c0`, "Merge PR #180: Step M1-1b: Maker camera pan, zoom, clamp and Recentre pill", 16:51 London |
| Tree | `15d1f5557825c0659efefd73b1f7193fb1d845c2`, equal to `2e4e9399^{tree}` |
| Parents | `4b59d2fd7b66e5eb80c6eb60d52bd8f695c64ec9` and `2e4e9399bdbc622619d1277f10dbc82b71eb2dc1` |
| `git diff 2e4e9399 b72ced14` | empty |
| Changes since 4b59d2fd | the 8 Files-table paths plus the 3 hand-back files under handback/step-m1-1b/r1/ |
| tests/FLOOR | 1464 |
| Branch | step/m1-1b-r1-chatA still at 2e4e9399 |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched |

## 2. Gates on b72ced14 (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1464 tests, 1464 pass, 0 fail, 0 cancelled, 0 skipped; check:floor OK (1464, floor 1464) |
| root tsc / tools tsc | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (on main it checks only uncommitted lines; the working tree stayed clean) |
| Empty-TMPDIR npm test | 1464/1464 pass, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b | 7/7, 11/11, 4/4, 6/6 |
| b2s smoke | Google Chrome, ports 19301, 19302, 19303: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0; check 4 at 390 and 360: HUD and page outside the board 0 px differ. b2s SHA256SUMS 4/4 OK |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc: equal to 4b59d2fd

## Notes

- Live Chrome behaviour was checked on the same tree during the branch review (step-m1-1b-r1-review.md): B1 and B2 fixed, persistent stage DOM kept, Studio Sheet restore, Recentre and HUD pill clean. The merged tree is identical, so it was not repeated here.
- gh-pages publish still needs the CEO's typed OK.

## Repro

1. Fresh anonymous clone; fetch all heads; read origin/main, its tree and parents; diff against 2e4e9399; read gh-pages.
2. Compare pins and do-not-touch trees with 4b59d2fd.
3. npm ci; npm run green; root and tools tsc; eslint; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. b2s smoke three times on distinct ports with the full Chrome path.
