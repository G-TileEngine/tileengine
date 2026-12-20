# QA post-merge check: Step M1-1d r1 (Unified hit-testing and tall unit/object tap-selection), PR #182

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone of origin/main, TMPDIR on the same filesystem. No EA verify script was run, and no locked doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

main is the merge of PR #182, its tree is exactly the QA-reviewed branch tip tree, gh-pages is untouched, the pins and do-not-touch trees are unchanged, and every gate and the b2s smoke reproduce on Node v24.

## 1. Git and merge integrity

| Item | Result |
|---|---|
| origin/main | `1bdc1087222a2cdcce447783b72af7787e8f16b7`, "Merge PR #182: feat(maker): Step M1-1d r1 — Unified hit-testing & tall tap-selection", 22:11 London (UTC+0) |
| Tree | `28157d158798e69edf85294e49bd2e98e3dc422b`, equal to `4fffb3d3^{tree}` |
| Parents | `7779550718a36c12bb49f46914dd2ded4bc820a4` and `4fffb3d35f9e6e3e40df5ee20c52bbe6c508c143` |
| `git diff 4fffb3d3 1bdc1087` | empty |
| Changes since 77795507 | the 5 Files-table paths plus the 3 hand-back files under handback/step-m1-1d/r1/ |
| Step size | `bash scripts/step-size.sh 77795507`: 140 changed lines (+136 -4), under the 400 cap |
| Guide | docs/maker/steps/step-m1-1d.md sha256 `7fdf5c97a6f3d85f9b6d7fa50d0bfb89ddf0abe255ab964caf20a2e888a27807`, unchanged |
| tests/FLOOR | 1473 |
| Branch | step/m1-1d-r1-chatA still at 4fffb3d3 |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched |

## 2. Gates on 1bdc1087 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1473 tests, 1473 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1473, floor 1473) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (on main it checks only uncommitted lines; the working tree stayed clean); also findings 0 against base 77795507 |
| Empty-TMPDIR npm test | 1473/1473 pass, 0 fail, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d | 7/7, 11/11, 4/4, 6/6, 6/6, 3/3 |
| b2s smoke | Google Chrome, sequential runs on ports 19381, 19382, 19383: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 at 390 and 360; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc: equal to 77795507

## Notes

- Live Chrome behaviour was checked on the same tree during the branch review (step-m1-1d-r1-review.md) at 390x844 and 360x800: Wolf head above the top edge selects 3,0, Oak crown over 4,1 selects 4,2 at default zoom, scale 2, zoomed and panned, and after Recentre, House roof over 4,5 selects 3,6, empty off-grid stage selects nothing, a unit on 4,1 beats the crown, tools, moving and painting keep the cell under the finger, keyboard Enter and Space are not re-aimed, Undo and Redo write #app 0 times, and the M1-1b camera and chips are intact. The merged tree is identical, so it was not repeated here.
- Carried notes, not blocking: tall pictures are hit by their element box including transparent padding; the M1-1b Recentre pill covers the painting Done button; the contextual radial stays for a later slice.
- gh-pages publish still needs the CEO's typed OK.

## Repro

1. Fresh anonymous clone; read origin/main, its tree and parents; diff against 4fffb3d3; read gh-pages.
2. Compare pins and do-not-touch trees with 77795507.
3. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. b2s smoke sequentially on ports 19381-19383 with the full Chrome path.
