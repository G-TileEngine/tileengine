# QA post-merge check: Step M1-1f r1 (I-DIM resize guardrail), PR #184

QA & Build Guard, 21 Dec 2026, London (UTC+0). Fresh anonymous clone of origin/main, TMPDIR on the same filesystem. No EA verify script was run, and no locked doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

main is the merge of PR #184, its tree is exactly the QA-reviewed branch tip tree, gh-pages is untouched, the pins and do-not-touch trees are unchanged, every gate and the b2s smoke reproduce on Node v24, and the live Chrome checks on the built Maker from main match the branch review at both phone sizes.

## 1. Git and merge integrity

| Item | Result |
|---|---|
| origin/main | `a697b63907021a9a43dac8d44176ca6c1a0a2506`, "Merge PR #184: Step M1-1f (r1): I-DIM resize guardrail", 04:32 London (UTC+0) |
| Tree | `810840de70e4c1ab74a07bd1b729832a76d35e03`, equal to `9496825a^{tree}` |
| Parents | `7244d594a61914035c03f1ad451c4948c05d3c25` and `9496825ad20c815986cf9eadcbf9f89dfce18247` |
| `git diff 9496825a a697b639` | empty |
| Changes since 7244d594 | exactly the 7 Files-table paths (M resize.ts, retile.ts, read-project.ts, tests/FLOOR, stage-rooms.test.ts, rooms.ts; A m1-1f-resize.test.ts) plus the 3 hand-back files under handback/step-m1-1f/r1/ (10 files, +296 -5) |
| Step size | `bash scripts/step-size.sh 7244d594`: 221 changed lines (+216 -5), under the 400 cap |
| Guide | docs/maker/steps/step-m1-1f.md sha256 `5374bd7b5616718d4710eb8adfd4adf1323ec0530e22e0f78cd3a38276dd87d2`, unchanged |
| tests/FLOOR | 1482 |
| Branch | step/m1-1f-r1-chatA still at 9496825a |
| Hand-back paths | handback-paths.py: `handback paths: 0 hits` |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched |

## 2. Gates on a697b639 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1482 tests, 1482 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1482, floor 1482) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (on main it checks only uncommitted lines; the working tree stayed clean); also findings 0 against base 7244d594 |
| Empty-TMPDIR npm test | 1482 tests, 1482 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo, then 0 entries left; no qa-35g5a flake, no rerun needed |
| Checks r1 / stage-rooms / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d / M1-1e / M1-1f | 7/7, 2/2, 11/11, 4/4, 6/6, 6/6, 3/3, 4/4, 5/5 |
| b2s smoke | Google Chrome, sequential runs on ports 19461, 19462, 19463: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 (all 4 resize lines per run); HUD and page outside the board 0 of 631800 px differ at 390 and 0 of 583200 px at 360. b2s SHA256SUMS 4/4 OK |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c` 4/4 OK
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`
- scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, data/templates 2381ad5c: equal to 7244d594; package-lock.json unchanged. src/editor changed (c8131e5c to 403f6fb0) only through resize.ts and retile.ts, which are in the Files table.

## 4. Live Chrome (built Maker from a697b639, headless Google Chrome, touch)

| Check | 390x844 | 360x800 |
|---|---|---|
| Demo start 6x9 | 54/54 pictured; margins 51/51, 134/134; padding 0px | 54/54; margins 36/36, 112/112; padding 0px |
| Demo 6x9 to 12x12 | no ask; 144/144 pictured, scale 0.580; saved terrain 144, ground 144, 0 nulls, 4 objects | no ask; 144/144, scale 0.536; same saved map |
| Reload, Continue | 144/144, same scale | same |
| Demo back to 6x9 | no ask; 54/54 pictured; margins back to 51/51, 134/134; 4 objects kept | 54/54; 36/36, 112/112 |
| Demo 6x9 to 4x5 ask | 8 lines: team start 0,8; team start 1,8; NPC 4,4; NPC 5,4; 4 x "An object outside the new size will be removed" | same |
| Demo 4x5 after Resize anyway | 20/20 pictured; saved objects [] | same |
| Empty new project files | no assets/, no recipes/ | same |
| Empty Floor painted, 1x1 to 4x4 | no ask; 16/16 pictured; terrain 16, ground 16, 0 nulls | same |
| Place house-red-32 at 0,3 | object at 0,3; adds assets/asset_4e35d3f410735c07.png (1173 B) | same |
| Empty 4x4 to 1x1 | asks "An object outside the new size will be removed"; after Resize anyway 1x1, 1/1 pictured, 0 objects | same |
| Demo oak crown tap over 4,1 (M1-1d) | cell sheet "Tile 4,2" | same |
| Demo Play HUD #recentre | 88.92x48, visible, in view, not clipped | same |
| Page overflow; console and page errors | none; none | none; none |

## Notes

- Carried notes, not blocking: a failed I-DIM check on a resize result would be worded as a wall-edge line, as the guide says; when the "Changed · Undo" Rooms toast expires the maker redraws #app once, the same as before this step.
- gh-pages publish still needs the CEO's typed OK.

## Repro

1. Fresh anonymous clone; read origin/main, its tree and parents; diff against 9496825a; list changes since 7244d594; read gh-pages.
2. Compare pins and do-not-touch trees with 7244d594.
3. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries.
4. b2s smoke sequentially on ports 19461 to 19463 with the full Chrome path.
5. Build the Maker from a697b639, serve it locally, and in headless Chrome with touch at 390x844 and 360x800 run the Demo and Empty resize checks above through Game menu, Stages & maps, the map menu and Resize, counting pictured cells and reading the saved map from OPFS.
