# Step SB-1c Kit Review — v3

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** sb-1c-v3, which replaces v2
- **Base:** 87aedc806d0753c733e828d4f8d5e3ec6cb26e88 (current origin/main)
- **Branch named by the paste:** step/sb-1c-r1-chatA
- **Expected trial tree:** b72a514a744fa9b2e3884279b773436f5850ded8

## Verdict

**OK TO SEND.** The v3 kit applies on current origin/main and produces the expected tree. The product diff is byte-identical to v2. The stale base in the v2 paste is fixed. Gates, pins, size, the docs tick, heap and the three viewports pass when rerun on 87aedc80. No must-fix.

## Must-fix

None.

## 1. Kit, base, tree and docs

| Check | Result |
| --- | --- |
| origin/main | 87aedc806d0753c733e828d4f8d5e3ec6cb26e88, "docs(plan): Phase 1c.4 people plan v14b, CTR annex and QA docs reviews". gh-pages is still d1ba6d57. No step/sb-1c branch is on the remote. |
| Kit SHA256SUMS | 880eecabbcbfd18a01072ebbaef0a98bb1a1eb0b118d50468c8390bf0b1172d3, 13 entries, all verify |
| paste-chatA.txt | f3fac21f602512f67cb8022b2581ea06115beb4741ec433845bf7d16e1deb13d. Line 5 names guide sha256 8fe546f1… and 742 lines. Line 6 names base 87aedc806d0753c733e828d4f8d5e3ec6cb26e88 |
| step-sb-1c.md | 8fe546f1c24a74f10760b1d0db7675530074d710ff37fdbcc71e26fd39b947fc, 742 lines. Line 5 names base 87aedc80. Line 6 names expected tree b72a514a |
| sb-1c-reference.diff | c8b75a71d0cca2f6b6641831cb1ed6d9c542d6b710ee7e77ede5658d8e3158a3. Byte-identical to the v2 reference diff (cmp). The diff embedded in the guide is byte-identical to the diff file |
| v2 paste base | v2 paste named 22683ea4. v3 paste names 87aedc80. That drift is fixed. The v2 guide itself named aa84cb02, not 22683ea4 |
| aa84cb02 → 87aedc80 | One commit, 5 files, docs only: docs/maker/phase-1c4-checklist.md, docs/maker/phase-1c4-ctr-annex.md (new), docs/maker/phase-1c4-slice-plan.md, docs/qa/step-people-plan-v14-docs-review.md, docs/qa/step-people-plan-v14b-docs-review.md. No tools, src or tests change |
| 22683ea4 → 87aedc80 | Docs only as well (checklist, slice plan, CTR annex, and docs/qa reviews). Product files are unchanged, so the heap comparison the guide attributes to 22683ea4 still applies to 87aedc80 |
| Trial tree | **b72a514a744fa9b2e3884279b773436f5850ded8**. Applying the reference diff on 87aedc80 and committing gives that tree. The applied diff is byte-identical to the reference diff |
| Files | 9 files, all mode 100644. Every base and trial blob matches the guide Files table. No symlink added. The only symlink in the tree is the pre-existing tools/maker/catalogue.json |
| Size | step-size.sh: **400 changed lines (+369 −31)** against 87aedc80, at the 400 hard cap |
| FLOOR | 1796 → 1806 |
| 7 pins | 7/7 unchanged: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Docs | SHA256SUMS 3ebcf75b38179019618cd56e76389dcca8d1e302031190a08e81ec1f5fc799fe, tick checklist-tick-sb-1c-after-merge.patch adb4fdf876daab67fa02092c927b1aef1f72eaa79779b6b0497aef849fd80f10. The tick applies on 87aedc80, and it applies on 87aedc80 after the product diff. It changes one checklist line: SB-1c is ticked with FLOOR 1806 and the PR and SHA placeholders. v2 tick differs only in the index line |
| PNGs | All 10 kit PNGs are byte-identical to v2 |
| Box paths | Kit and docs pass tools/checks/box-paths.ts, including copies of every file under a text name. A raw grep finds only the generic system temporary directory in the TMPDIR setting (guide line 120, paste lines 7 and 11). No symlinks in the kit or docs folders |

Guide changes from v2 to v3 are the base, the expected tree, the Files-table base label, the heap paragraph base, and one added sentence on line 8 saying this v3 rebases v2 onto 87aedc80 with a byte-identical product diff. Paste changes are the kit label, the guide sha, and the base.

## 2. Size ruling

400 is over the 350 preferred target and equal to the 400 hard cap. EA ruling SB-1c-R1, in the kit guide line 8, says v2 includes the UX rulings and fits in 400 counted lines without compacting statements, so it ships as one step, and that splitting would repeat the Debug shell wiring. SB-1b2b-R3 is the earlier ruling that the 400 hard cap stands. SB-1c-R1 is not written into the docs on main; it is only in the kit guide and is carried into this v3 guide. That is a docs location note, not a product defect. The counted size matches the ruling.

## 3. Gates rerun on the v3 trial

EA's carried-over gate results were not used. Fresh clone, npm ci, then:

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0, **1806 pass / 0 fail**, check:floor OK (pass 1806, floor 1806) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, no dependency violations (433 modules, 1457 dependencies) |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint | exit 0 |
| check-law | exit 0, check:law OK (src) |
| check:state | exit 0, check:state OK (src) |
| check:diff | exit 0, findings 0 (base 87aedc80) |
| focused, 8 sketchbook test files | exit 0, **49 pass / 0 fail** |
| maker build | exit 0 |
| b2s smoke | exit 0, **37 ok**, 0 FAIL. Check 11 at 390 and at 360: 2D canvas resizes 0 |
| f4b1 smoke | exit 0, **14 ok**, 0 FAIL |

## 4. Done means, UX rulings and build law

Plan row 12 and the unticked checklist row on main: Debug tab additions: Op-ID, Marks, display-only Normals, Art Health accordion (lintRecipe, 1× readability, fixHint), M1–M8 Macros accordion, Copy checks.json, Copy Macros for AI, paletteLock pill. The guide Done means has 10 items. The new test file has 10 tests, including the four UX-ruling tests (fail pill, fix line omitted when empty, Show M mapping with no link for bgContrast, fails first and the ? note).

| Item | Result |
| --- | --- |
| Second chip row Op-ID, Marks, Normals | Present, class pick, aria-pressed. Header names the chosen view (Marks · 19×27, Normals · 19×27, Op-ID · 19×27) |
| Op-ID tap | Tap on the canvas names "Step 1 · crate". Normals canvas has no tap action |
| Marks | Tapping a check switches to Marks and filters to that check; tapping again clears the filter |
| Normals | Display-only normal map. No edit control |
| Art Health | Open by default, score 76, count pill 2, 1× OK. Warnings listed outside the inner scroll; passes folded as "✓ 13 checks pass". Enter then Space left focus on sb:dbg:health |
| Fix line | Shown from suggestion. Omitted when suggestion is empty or blank |
| Macros | Closed by default. Show M5 opens it, 8 rows, M5 marked, M9 absent. Macro copy text lists M1–M8 only |
| Copies | Copy checks.json toast "Copied checks.json." with 0 Undo. Inline fallback is a read-only textarea, first line "{", label checks.json, message "Select and copy the text below." Copy Macros for AI fallback starts "M1 · Grounded shadow and foot baseline" and has no M9 |
| paletteLock pill | span, not a button, "✓ Palette lock" on the Palette recipe card with no reference loaded. Fail form is "✗ Palette lock · N" in the unit test |
| No writes | Tests compare baked recipe and project files before and after views and copies. No localStorage, sessionStorage or indexedDB in the sketchbook files |
| Scope | Only the 9 listed files. No src/, play-stage, data or pin edits |
| Clock | No new requestAnimationFrame, setInterval or setTimeout in the product diff |
| Law 12 | New defaults are named in SB_HEALTH_DEFAULTS and SB_SCALE_ONE. One unnamed empty string remains: copyLabel: "" in blankState. Not a gate failure |
| Law 13 | No new Map or cache. Reports are recomputed per render |
| Law 10 | Debug state is session-only and is cleared when the recipe changes |
| Rule 8 | check-law passed. Semicolons on added lines are type fields, not packed statements. Two edited legacy lines in sketchbook-debug.ts already declared res, cw and ch together |

## 5. Heap (Law 13)

CDP JSHeapUsedSize after three forced collections, 390×844 DPR 3. Round 0 is after a warm-up of 6 cycles. Each later round runs 6 cycles of Debug toggles, Op-ID tap, Marks, Normals, both Debug copies, Palette lock and Palette copy. Base is 87aedc80. Trial is the v3 tree.

| Round | Base 87aedc80 MiB | v3 trial MiB | Base nodes / listeners / canvases | Trial nodes / listeners / canvases |
| --- | --- | --- | --- | --- |
| 0 | 6.373 | 7.153 | 554 / 45 / 1 | 695 / 45 / 1 |
| 1 | 6.436 | 7.273 | 554 / 45 / 1 | 695 / 45 / 1 |
| 2 | 6.471 | 7.357 | 554 / 45 / 1 | 695 / 45 / 1 |
| 3 | 6.529 | 7.385 | 554 / 45 / 1 | 695 / 45 / 1 |
| 4 | 6.564 | 7.467 | 554 / 45 / 1 | 695 / 45 / 1 |
| 5 | 6.583 | 7.626 | 554 / 45 / 1 | 695 / 45 / 1 |
| 6 | 6.612 | 7.647 | 554 / 45 / 1 | 695 / 45 / 1 |
| 7 | 6.639 | 7.705 | 554 / 45 / 1 | 695 / 45 / 1 |
| 8 | 6.643 | 7.711 | 554 / 45 / 1 | 695 / 45 / 1 |
| 9 | 6.645 | 7.711 | 554 / 45 / 1 | 695 / 45 / 1 |
| 10 | 6.658 | 7.728 | 554 / 45 / 1 | 695 / 45 / 1 |
| closed | 6.635 | 7.632 | 504 / 45 / 0 | 643 / 45 / 0 |

Base grows 6.373 → 6.658 MiB. Trial grows 7.153 → 7.728 MiB, and the last rounds flatten (7.705, 7.711, 7.711, 7.728). The trial baseline is about 0.78 MiB above the base at round 0. That matches the extra Debug UI: DOM nodes are 695 on the trial and 554 on the base, and both counts stay constant for all 10 rounds. Listeners stay 45 and canvases stay 1 on both. After close, canvases drop to 0 and nodes drop. EA reported nodes 627 and listeners 46; this run's absolute DOM counts differ, but the constant-across-rounds result is the same. The higher baseline is explained by the added Debug content, not by a growing cache. No heap fix is needed.

## 6. UI at three viewports

Headless Chrome on the built Maker. Moss Crate, Debug tab.

| Viewport | Overflow | Targets under 44×44 | Idle rAF / intervals | Op-ID note | First Art Health check after Op-ID tap | Bar |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 0 | 0 | 0 / 0 | "Step 1 · crate", ? hidden (display none), as the 375 px rule intends | Fill ratio, y 572–644, fully visible | 179×52 + 179×52 |
| 360×800 DPR 3 | 0 | 0 | 0 / 0 | one line, ? is 44×44, aria-expanded false then true, focus stays on sb:dbg:note | Fill ratio, y 598–686, fully visible | 164×52 + 164×52 |
| 360×800 DPR 1 | 0 | 0 | 0 / 0 | same as 360 DPR 3 | Fill ratio, y 598–686, fully visible | 164×52 + 164×52 |

Debug tab gaps are 8 px at all three viewports. Smallest chips at 360 are 70.9×44. No disabled buttons. 0 page errors. One primary button on the Debug sheet.

At 360 the default Debug view has a 4 px layout gap between the Foot gap row (bottom 734) and the copy buttons (top 738). The Debug body clips at y 720, so that row is cut by the scroll edge and the visible gap from the clip edge to the copy button is larger than 8 px. This is scrolled content under the thumb bar, not two fully visible adjacent targets. Not a must-fix.

Screenshots decoded as pixels: 390 and 360 DPR 3 Art Health, Op-ID and Macros shots are identical to the kit PNGs (0 differing pixels). The Palette shots differ only because a "Copied macros for AI." toast from the previous copy was still on screen in the kit PNG; the pill itself matches, a display-only "✓ Palette lock" span. Viewed screenshots show the second chip row, Art Health warnings with Fix lines, the Op-ID note and ?, Normals as a display-only map, and M5 marked inside the macros list.

## 7. Notes, not blocking

- SB-1c-R1 is in the kit guide, not in the repository docs.
- copyLabel: "" is an unnamed empty string in blankState.
- The 4 px layout distance at 360 is under the scroll clip, as described above.

## Repro

1. Clone the repo, check out 87aedc80, apply sb-1c-reference.diff, and compare the tree to b72a514a744fa9b2e3884279b773436f5850ded8.
2. cmp the v3 reference diff with the v2 reference diff.
3. bash scripts/step-size.sh 87aedc80.
4. npm ci, npm run green, npx depcruise --config .dependency-cruiser.cjs src tools, both tsc commands, npm run lint, bash scripts/check-law.sh, the focused 8 test files, then the b2s and f4b1 smokes.
5. git apply --check the docs tick on 87aedc80, and again after the product diff.
6. node tools/checks/box-paths.ts on the kit and docs files, and a raw grep for box paths.
7. Build the Maker, open Debug on Moss Crate at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1, and measure targets, gaps, overflow, idle animation frames, the Op-ID note and the ? button.
