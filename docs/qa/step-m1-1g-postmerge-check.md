# QA post-merge check: Step M1-1g r1 (Part 1, Step M1-1g, optional object facing end-to-end), PR #185

QA & Build Guard, 21 Dec 2026, London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no existing locked doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

origin/main 5c90f816 is the merge of PR #185. Its tree cb118263 is identical to the reviewed branch tip 20017be1, and git diff between them is empty. The merge brings exactly the 13 Files-table files plus the 3 handback files, at 262 counted lines (+237 -25). Every gate passes on main, all pins and do-not-touch trees are unchanged, and the live Maker from main behaves as in the branch review at 390x844 and 360x800. gh-pages is untouched.

## 1. Refs and merge integrity

| Item | Result |
|---|---|
| origin/main | `5c90f81618618fbc91501ba3528d5e42eb2d6e16`, "Merge PR #185: feat(maker): step M1-1g r1 optional object facing" |
| Tree | `cb1182631ff4dd97ca600136788ae90fedeedf7a`, equal to tip 20017be1 |
| Parents | `c94642f99af78707025a3d1d7a4d0fdc1e0be791` and `20017be15dc8663694a1de75d57c26a6c8246a92` |
| git diff 20017be1 5c90f816 | empty (0 lines) |
| git diff --name-status c94642f9 5c90f816 | exactly 16 paths: the 13 Files-table files (12 M, 1 A) and handback/step-m1-1g/r1/HANDBACK.md, changed-files.txt, stat.txt |
| bash scripts/step-size.sh c94642f9 | 262 changed lines (+237 -25), under the 400 cap |
| docs/maker/steps/step-m1-1g.md | sha256 `2c32c1b69cb93580730fde15f259cdb9de376b0136d96d5d4f35090d85d04a6e`, 575 lines, unchanged from c94642f9 |
| tests/FLOOR | 1487 |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-1g-r1-chatA | still `20017be15dc8663694a1de75d57c26a6c8246a92` |

Blobs on main match the Files table: objects f1452fa, read-project 376c5ff, placed 25617ca, world-scene fc86811, FLOOR 84abd85, m1-1g test 57fef07, map-pictures aac79d3, registry 2af97eb, stage 3ff7190, tool-bar 6059e2e, play-stage objects 86abb0a, placed-frozen 9254522, recipe-objects 6ea9b0b.

## 2. Gates on origin/main 5c90f816 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1487 tests, 1487 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1487, floor 1487) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0; also `node scripts/check-diff.ts c94642f9`: findings 0 |
| Empty-TMPDIR npm test | 1487 tests, 1487 pass, 0 fail; 0 entries left; no qa-35g5a flake |
| Targeted suites | checks-box-paths 7/7, stage-rooms 2/2, M1-1a 11/11, M1-1a2 4/4, M1-1b 6/6, M1-1c 6/6, M1-1d 3/3, M1-1e 4/4, M1-1f 5/5, M1-1g 5/5 (53/53 together) |
| b2s smoke | Google Chrome, ports 19751, 19752, 19753, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; HUD and page outside the board 0 px differ at 390 and 360 |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, tools/export (including bake-recipes.ts): 0 changed paths against c94642f9

## 4. Live Chrome (built Maker from main 5c90f816, headless Google Chrome, touch)

The Demo's house-1 was pointed at the knight sheet (idle down 0, up 1, right 2, left 3) in the saved map, then reloaded and continued.

| Check | 390x844 | 360x800 |
|---|---|---|
| Demo house-red-32 sheet (1-frame) | no Facing row; Blocks the way present | same |
| Demo Moss Crate recipe sheet | no Facing row; Blocks the way present | same |
| Knight object, no facing | draws frame 0 (offset -0px) | same |
| Knight object sheet | Facing: South pressed, North, East, West | same |
| Tap East / West / North | "E" frame 2 (-108px) / "W" frame 3 (-162px) / "N" frame 1 (-54px); #app innerHTML writes 0, replaceChildren 0, same #app and .grid; footprint 2x1 unchanged | same |
| Undo / Redo (Objects tool closed) | Undo "W" frame 3, Redo "N" frame 1; writes 0, replaceChildren 0, same nodes | same |
| Reload, Continue | "N", frame 1 | same |
| Test, knight object at 1,1: omitted / S / N / E / W | down / down / up / right / left frames; diff vs omitted 0 / 1152 / 38912 / 38848 px, the same counts as the branch review | down / down / up / right / left; 0 / 648 / 21888 / 21852 px, the same as the branch review |
| Radial element mounted | 0 | 0 |
| Demo oak crown tap over 4,1 (M1-1d) | cell sheet "Tile 4,2" | same |
| Test Play HUD #recentre | 88.92x48 at x 233.1, in view, hit-tested to itself | 88.92x48 at x 207.1, same |
| Page overflow; console and page errors | none; none | none; none |

## Repro

1. Fresh anonymous clone; git ls-remote for main, gh-pages and step/m1-1g-r1-chatA; check the merge commit, tree and parents; git diff 20017be1 5c90f816; git diff --name-status c94642f9 5c90f816; bash scripts/step-size.sh c94642f9; guide sha256; tests/FLOOR; blobs.
2. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff and check-diff against c94642f9; targeted suites; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports; pins and do-not-touch trees.
3. Build the Maker from main, serve it locally, and in headless Chrome with touch at 390x844 and 360x800 run the Editor facing, Undo/Redo, reload, Test 1,1 facing and earlier-step checks above.
