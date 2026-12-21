# QA post-merge check: Step M1-1e r1 (Empty project starter-pack and recipe access, lazy copy), PR #183

QA & Build Guard, 21 Dec 2026, London (UTC+0). Fresh anonymous clone of origin/main, TMPDIR on the same filesystem. No EA verify script was run, and no locked doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

main is the merge of PR #183, its tree is exactly the QA-reviewed branch tip tree, gh-pages is untouched, the pins and do-not-touch trees are unchanged, and every gate and the b2s smoke reproduce on Node v24.

## 1. Git and merge integrity

| Item | Result |
|---|---|
| origin/main | `57889989576a050b4ecee2adb160ead8fa1041a1`, "Merge PR #183: Step M1-1e (r1): Empty project starter-pack & recipe access", 01:14 London (UTC+0) |
| Tree | `8d579bb52fb7e76470587567bd31efebe4d70591`, equal to `a939dd7b^{tree}` |
| Parents | `0d6d859abc75b3e49e61b01f5f258f6c05b30133` and `a939dd7bfa8984a0ed4ac733c94cc2418a165166` |
| `git diff a939dd7b 57889989` | empty |
| Changes since 0d6d859a | the 7 Files-table paths plus the 3 hand-back files under handback/step-m1-1e/r1/ (10 files, +337 -18 including hand-back and tests/FLOOR) |
| Step size | `bash scripts/step-size.sh 0d6d859a`: 274 changed lines (+256 -18), under the 400 cap |
| Guide | docs/maker/steps/step-m1-1e.md sha256 `c87864e71923ce943dd1311167f0e68f16200cdd2912db6d3f0759e7855da77d`, unchanged |
| tests/FLOOR | 1477 |
| Branch | step/m1-1e-r1-chatA still at a939dd7b |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched |

## 2. Gates on 57889989 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1477 tests, 1477 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1477, floor 1477) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (on main it checks only uncommitted lines; the working tree stayed clean); also findings 0 against base 0d6d859a |
| Empty-TMPDIR npm test | first run 1477/1477 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo, then 0 entries left; no qa-35g5a flake, no rerun needed |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d / M1-1e | 7/7, 11/11, 4/4, 6/6, 6/6, 3/3, 4/4 |
| b2s smoke | Google Chrome, sequential runs on ports 19411, 19412, 19413: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 (all 4 resize lines per run); HUD and page outside the board 0 of 631800 px differ at 390 and 0 of 583200 px at 360. b2s SHA256SUMS 4/4 OK |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c` 4/4 OK
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, src/editor c8131e5c, data/templates 2381ad5c: equal to 0d6d859a; package-lock.json unchanged

## Notes

- Live Chrome behaviour was checked on the same tree during the branch review (step-m1-1e-r1-review.md) at phone widths: Empty creation stays lean, a Floor paint copies the tileset PNG (66398 B), oak copies only its own 585 B and draws 150x207, Moss Crate copies only its own 929 B and draws 57x81, Undo and Redo write #app 0 times and keep the same nodes, Continue after reload is identical, house-red-32 is refused on 1x1 and places after a 4x4 resize copying 1173 B, and Demo matches base for the M1-1b camera, M1-1d taps and the Play HUD. The merged tree is identical, so it was not repeated here.
- Carried notes, not blocking: after a paint/oak Redo the stage file is rewritten compact (307 to 291 bytes); chipPicture has a redundant Object.hasOwn; Undo keeps copied but unused files, which the guide allows; house-red-32 cannot fit a 1x1 stage.
- The intermittent qa-35g5a failure under empty TMPDIR seen in the kit and branch reviews did not occur in this post-merge run.
- gh-pages publish still needs the CEO's typed OK.

## Repro

1. Fresh anonymous clone; read origin/main, its tree and parents; diff against a939dd7b; read gh-pages.
2. Compare pins and do-not-touch trees with 0d6d859a.
3. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. b2s smoke sequentially on ports 19411-19413 with the full Chrome path.
