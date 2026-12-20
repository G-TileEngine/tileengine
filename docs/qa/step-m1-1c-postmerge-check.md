# QA post-merge check: Step M1-1c r1 (Selection model and MakerCommand Undo/Redo), PR #181

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone of origin/main, TMPDIR on the same filesystem. No EA verify script was run, and no locked doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

main is the merge of PR #181, its tree is exactly the QA-reviewed branch tip tree, gh-pages is untouched, the pins and do-not-touch trees are unchanged, and every gate and the b2s smoke reproduce on Node v24.

## 1. Git and merge integrity

| Item | Result |
|---|---|
| origin/main | `d00fcccf66b9b324cdd8d813445ad514c2f0185e`, "Merge PR #181: feat(maker): Step M1-1c r1 — Selection model & MakerCommand Undo/Redo", 19:06 London (UTC+0) |
| Tree | `9f9d84fe08702b0a29adba498b4ef222df82037b`, equal to `287bc931^{tree}` |
| Parents | `62a5e9c17a05ccf9322340aa6823136a56363c2a` and `287bc93163537ce5f5f039dcca0d400f64333441` |
| `git diff 287bc931 d00fcccf` | empty |
| Changes since 62a5e9c1 | the 7 Files-table paths plus the 3 hand-back files under handback/step-m1-1c/r1/ |
| Guide | docs/maker/steps/step-m1-1c.md sha256 `9e4caa354f6d11f9de3c0c3da87c6e4823e8934529984d22a68c07fac1c172f1`, unchanged |
| tests/FLOOR | 1470 |
| Branch | step/m1-1c-r1-chatA still at 287bc931 |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched |

## 2. Gates on d00fcccf (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1470 tests, 1470 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1470, floor 1470) |
| root tsc / tools tsc | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (on main it checks only uncommitted lines; the working tree stayed clean); also findings 0 against base 62a5e9c1 |
| Empty-TMPDIR npm test | 1470/1470 pass, 0 fail, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c | 7/7, 11/11, 4/4, 6/6, 6/6 |
| b2s smoke | Google Chrome, ports 19351, 19352, 19353: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 at 390 and 360; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc: equal to 62a5e9c1

## Notes

- Live Chrome behaviour was checked on the same tree during the branch review (step-m1-1c-r1-review.md): selection highlight persists, Undo and Redo restore exact boards with 0 full #app writes, disabled Undo, Redo cleared by a new edit, reload, Studio Sheet Back restore, chip geometry and the M1-1b camera all clean. The merged tree is identical, so it was not repeated here.
- Carried notes, not blocking: the M1-1b Recentre pill covers the painting Done button; Undo or Redo after a map resize puts back the old map size (same on the base); Start new does not put the stacks back if its save fails.
- gh-pages publish still needs the CEO's typed OK.

## Repro

1. Fresh anonymous clone; read origin/main, its tree and parents; diff against 287bc931; read gh-pages.
2. Compare pins and do-not-touch trees with 62a5e9c1.
3. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. b2s smoke three times on distinct ports with the full Chrome path.
