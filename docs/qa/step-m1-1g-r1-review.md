# QA branch review: Step M1-1g r1 (Part 1, Step M1-1g, optional object facing end-to-end), branch step/m1-1g-r1-chatA

QA & Build Guard, 21 Dec 2026, 08:58 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked file was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch holds exactly the reviewed kit. The code head tree f96ddd2f is byte-identical to the reference diff applied on the base c94642f9, and all 13 blobs match the Files table at both the code head and the tip. The tip adds only the 3-file handback, whose changed-files and stat match git and whose claims check out. Every gate passes on the tip. In real headless Chrome at 390x844 and 360x800 (touch), the Editor facing flow, Undo/Redo, reload, the Test facing frames at cell 1,1, the Objects picker entry for an unworn directional sprite and the earlier-step checks all behave as in the kit review, and the base c94642f9 shows none of the facing behaviour. No blockers.

## 1. Refs and history

| Ref | Value |
|---|---|
| origin/main | `c94642f99af78707025a3d1d7a4d0fdc1e0be791`, parent 696faabd; adds only docs/maker/steps/step-m1-1g.md (sha256 `2c32c1b69cb93580730fde15f259cdb9de376b0136d96d5d4f35090d85d04a6e`, 575 lines, byte-equal to the reviewed kit guide) |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-1g-r1-chatA tip | `20017be15dc8663694a1de75d57c26a6c8246a92`, tree `cb1182631ff4dd97ca600136788ae90fedeedf7a`, "docs(handback): step M1-1g r1" |
| code head | `86826d77cc4fc8e86ae70150bfaac01477c13e56`, tree `f96ddd2fee5eb3f5924a99bd5491f8bae0fba08f`, parent c94642f9, "feat(maker): step M1-1g r1 optional object facing" |
| merge-base with main | c94642f9 |

- origin/main..tip is exactly two commits: 86826d77 then 20017be1.
- Code head vs main: the 13 Files-table files only (12 M, 1 A), +237 -25.
- Tip vs main: the same 13 files plus handback/step-m1-1g/r1/HANDBACK.md, changed-files.txt and stat.txt. No other path.
- Reference diff from the guide (sha256 `4a9e09f0d6015b6fc3c07d767f6145bd23cb7c4b6a951baa69d0ea573fe70df1`, 485 lines) applied on c94642f9 gives tree f96ddd2f, equal to the code head tree, so the code head is byte-identical to the reviewed kit trial.
- Blobs at 86826d77 and 20017be1, all equal to the reference tree and the Files table: objects f1452fa, read-project 376c5ff, placed 25617ca, world-scene fc86811, FLOOR 84abd85, m1-1g test 57fef07, map-pictures aac79d3, registry 2af97eb, stage 3ff7190, tool-bar 6059e2e, play-stage objects 86abb0a, placed-frozen 9254522, recipe-objects 6ea9b0b.
- `bash scripts/step-size.sh origin/main`: code head 262 changed lines (+237 -25); tip 262 changed lines (+237 -25); cap 400.

## 2. Handback handback/step-m1-1g/r1/

- Exactly 3 files.
- changed-files.txt equals `git diff --name-status c94642f9 86826d77` (13 rows).
- stat.txt equals `git diff --stat c94642f9 86826d77` (13 files, +237 -25).
- HANDBACK.md: base c94642f9, code head 86826d77 and tree f96ddd2f are correct; step file sha256 and 575 lines correct; green 1487/0, floor 1487, tools tsc 0, check:diff 0, Checks r1 7/7, step size 262 (+237 -25), b2s 37 ok SMOKE PASS with HUD 0 px differ, and the pin lines all match this review. Test sha256 ee256c50... and blob 57fef07 match. Every cited line number points at the named symbol.
- Box paths: `handback-paths.py handback/step-m1-1g` prints "handback paths: 0 hits"; box-paths PASS; raw grep 0 hits.
- Note: the builder ran its smoke on Chromium revision 1259 rather than Google Chrome, as it states. This review ran b2s on Google Chrome 157 and got the same result.

## 3. Gates on tip 20017be1 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1487 tests, 1487 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1487, floor 1487); tests/FLOOR 1487 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base c94642f9) |
| Empty-TMPDIR npm test | 1487 tests, 1487 pass, 0 fail; 0 entries left; no qa-35g5a flake |
| Targeted suites | checks-box-paths 7/7, stage-rooms 2/2, M1-1a 11/11, M1-1a2 4/4, M1-1b 6/6, M1-1c 6/6, M1-1d 3/3, M1-1e 4/4, M1-1f 5/5, M1-1g 5/5 (53/53 together) |
| b2s smoke | Google Chrome, ports 19651, 19652, 19653, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; HUD and page outside the board 0 px differ at 390 and 360 |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, tools/export (including bake-recipes.ts): 0 changed paths against origin/main
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## 5. Live Chrome (built Maker from tip 20017be1, headless Google Chrome, touch; base c94642f9 built and compared)

The Demo's house-1 was pointed at the knight sheet (idle down 0, up 1, right 2, left 3) in the saved map, then reloaded and continued.

| Check | 390x844 | 360x800 |
|---|---|---|
| Demo house-red-32 sheet (1-frame) | no Facing row; Blocks the way present | same |
| Demo Moss Crate recipe sheet | no Facing row; Blocks the way present | same |
| Knight object, no facing | draws frame 0 (offset -0px) | same |
| Knight object sheet | Facing: South pressed, North, East, West | same |
| Tap East / West / North | "E" frame 2 (-108px) / "W" frame 3 (-162px) / "N" frame 1 (-54px), each pressed in the sheet; #app innerHTML writes 0, replaceChildren 0, same #app and .grid; footprint 2x1 unchanged | same |
| Undo / Redo (Objects tool closed) | Undo "W" frame 3, Redo "N" frame 1, one step each; writes 0, replaceChildren 0, same nodes | same |
| Reload, Continue | "N", frame 1 | same |
| Base c94642f9, same swap | no Facing row; frame 0 throughout | same |
| Test, knight object at 1,1: omitted / S / N / E / W | down / down / up / right / left frames; diff vs omitted 0 / 1152 / 38912 / 38848 px | down / down / up / right / left; 0 / 648 / 21888 / 21852 px |
| Test, base, same facings | S, N, E, W identical to each other (0 px); base omitted identical to tip omitted outside one 8x16 px strip at the right screen edge (see note 1) | 0 px for every facing; tip omitted identical to base |
| Empty project picker with an added unworn directional sprite | qa-knight-prop offered and placed at 0,0, saved with no facing (base: not offered) | same; base not offered |
| Radial element mounted | 0 | 0 |
| Demo oak crown tap over 4,1 (M1-1d) | cell sheet "Tile 4,2" (same as base) | same |
| Test Play HUD #recentre | 88.92x48 at x 233.1, in view, hit-tested to itself (same as base) | 88.92x48 at x 207.1, same |
| Page overflow; console and page errors | none; none | none; none |

## Notes (not blocking)

1. At 390 the first base Test screenshot (facing omitted) differs from the other base shots and from the tip omitted shot in one 8x16 px strip at the right screen edge (x 770-778, y 1120-1136), away from the object at 1,1. The later base shots agree with each other and with the tip, so this is a one-off capture difference, not a facing effect.
2. The placed knight object's sheet title shows the asset id, because the title comes from the Objects picker list and the knight is worn by a unit. Same as noted in the kit review.
3. The Test facing check set the facing in the saved map directly; the Editor taps prove the sheet stores the same values.

## Repro

1. Fresh anonymous clone; git ls-remote for main, gh-pages and step/m1-1g-r1-chatA; log origin/main..tip; diff --name-status against main at code head and tip.
2. Extract the reference diff from docs/maker/steps/step-m1-1g.md on main, apply on c94642f9, compare the tree and the 13 blobs at code head and tip; bash scripts/step-size.sh origin/main at both.
3. Compare handback changed-files.txt and stat.txt with git; check HANDBACK.md claims and line cites; handback-paths.py, box-paths and raw grep.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports; pins and do-not-touch trees.
5. Build the Maker from the tip and from base c94642f9, serve both locally, and in headless Chrome with touch at 390x844 and 360x800 run the Editor facing, Undo/Redo, reload, Test 1,1 facing, Empty picker and earlier-step checks above.
