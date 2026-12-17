# Hand-back step-f4b2a r1
Step file: docs/maker/steps/step-f4b2a.md (r1, sha256 f67ace3c8b8a710c0d4fb094441c0dd0e1ae11efd214ae1c868111113dc56c1d, 571 lines). Read from the kit commit. Not edited.
Base commit: f7ba886185f8544d8a3fed09fbcfd2870491d647 (the F4b2a kit commit on main, parent 8f99af172f221b74c7d76f656c7fb5762fb10096)     Head commit: 825d69ea48ad4b3a797ab358183cbd74d8ed7c8b     Tree: 81e96242e082f1fd9f7a09adc620d4dd9f42b90b     Branch: step/f4b2a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head and tree above are the code commit. Its parent is the kit commit. This hand-back is the branch tip and cannot store its own sha. After this commit, `git rev-parse HEAD` is the tip and `git rev-parse HEAD^` is the code head 825d69ea48ad4b3a797ab358183cbd74d8ed7c8b. `git rev-parse HEAD^^{tree}` is the code tree 81e96242e082f1fd9f7a09adc620d4dd9f42b90b.

## Changed files
A	src/core/grid/footprint.ts
M	src/core/grid/grid.ts
M	src/core/grid/index.ts
M	src/project/load/read-project.ts
A	src/project/read/placed.ts
M	src/runtime/scene/world-scene.ts
M	tests/FLOOR
A	tests/tools/f4b2a-stand-nudge.test.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack.ts
M	tools/play-stage/board.ts
M	tools/play-stage/objects.ts

Same as changed-files.txt. Diff is the kit commit to this code head. The guide and the kit were already at the base and were not edited. 12 files. No file was edited by hand.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1374
ℹ suites 0
ℹ pass 1374
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1374, floor 1374)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (188 modules, 530 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base f7ba8861)
tests/FLOOR is 1374.

## Step size
`sh scripts/step-size.sh f7ba886185f8544d8a3fed09fbcfd2870491d647` on the clean code tree: step-size: 292 changed lines (+229 -63) against f7ba8861: 150-400: normal
Not measured against 8f99af17. That parent would count the kit's docs. The 12 files are +229 −63.

## Plants
`python3 handoff/steps/tests/step-f4b2a/plants-f4b2a.py .` exited 0. The kit's own lines:
plant a N4 skip removed in Test's object loader: tests exit 1, no count -> CAUGHT
plant b nudge bound check dropped: tests exit 1, no count -> CAUGHT
plant c manifest footprint column dropped: tests exit 1, no count -> CAUGHT
restored: clean
PLANTS PASS
The kit looks for a spec-reporter fail line. `node --test` prints TAP, so each line says "no count". Each plant still exited 1, which the kit treats as CAUGHT. The tree was clean afterwards. tools/art-bake/pack-manifest.json was still blob 77991ee6c7ff1b363f27f3ccfbc76ee7208496d7. The kit was not edited.

## Smoke
B kit smoke (handoff/steps/tests/step-f3c-b2s/smoke.mjs): 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with only the three known lines: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053. None in the files this step edited.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
`git diff --stat f7ba886185f8544d8a3fed09fbcfd2870491d647 HEAD -- tools/art-bake/pack` is empty (the baked PNGs). No new dependency.

## Shipped tests (sha256, unchanged)
71682bd15d2ff000c68bc3dcc7996dfed65f72ff253969828ec569c747cdc319  tests/tools/f4b2a-stand-nudge.test.ts
Git blob f8807b4a3f3742a20ba34f3afdb20fba1b698114, the Files table blob. tests/FLOOR blob 74d3d6057fa5d388feed6762e488cc2b9371bc83, contents 1374.

## Helpers & self-review
- Helper 1: a read-only review of the code commit against the 12 blobs, D1–D8 line numbers, the must-not paths, the three pins, the empty PNG diff, and the step-size line. Result: PASS. It changed nothing.
- Helper 2: a second read-only review from the committed tree only (not the working tree). It rechecked HEAD, the parent, the 12 blobs, FLOOR, the pins, numstat +229 −63, the step-size line, Law 12 on added `??` lines, the author, and that the branch has no upstream and the repo config stores no helper. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 the 12 blobs match the Files table: done. Acceptance 2 green 1374/0, floor 1374, check:law OK, check:diff 0: done. Acceptance 3 step size 292 (+229 −63) against the kit: done. Acceptance 4 tools tsc only the three known lines: done. Acceptance 5 plants PLANTS PASS, all three CAUGHT, restored clean: done. Acceptance 6 B kit smoke 37 ok and SMOKE PASS: done. Acceptance 7 body.ts, b2s sums, core-types, and an empty pack PNG diff: done. Acceptance 8 this note is the last commit, quotes the code head, the code tree, and the test counts, has this section, and the path gate on this folder is 0 hits: done. QA checklist: G1 the shipped test is the guide blob and the three plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 the new types are the guide's, done; G5 do-not-touch paths are not in the diff, done; G6 only the 12 Files rows, done; G7 292 lines, inside 150–400, done; G8 check:law and check:state OK, done; G9 every kept default named below, done; G10 each acceptance line above, done.

## Decisions & deviations
No deviation. The 12 blobs match the Files table. The EA trial tree was cut from 8f99af17. This branch is cut from the kit commit, so the code tree includes the kit docs and is not that trial tree. The blobs are the gate.
Law 12, the guide's named defaults, kept: `ONE_CELL` {w:1, h:1} at src/core/grid/footprint.ts:8, used at footprint.ts:31. `STAND_MESSAGE` at footprint.ts:9 (the three notice strings; D7's list omitted it; it is in the exact guide code). `NO_OBJECTS` [] at src/core/grid/grid.ts:11, used at grid.ts:71. `NO_NUDGE` {x:0, y:0} at src/runtime/scene/world-scene.ts:54, used at world-scene.ts:50. `TILE_SIZE_DEFAULT` 16 at src/project/read/placed.ts:6, used at placed.ts:18. `NONE` {nudge:null, bad:false} at placed.ts:7 (absent nudge; used at placed.ts:23) and `BAD` {nudge:null, bad:true} at placed.ts:8 (used at placed.ts:27 and placed.ts:29). D7's list omitted both; they are in the exact guide code. `NOWHERE` {c:-1, r:-1} at placed.ts:35, used at placed.ts:38. `ONE_TILE` [1, 1] at tools/art-bake/pack.ts:30, the default argument of spriteOf at pack.ts:93. `HOUSE_FOOTPRINT` [2, 1] at pack.ts:32, used at pack.ts:120.
A second `ONE_TILE` {w:1, h:1} already stood at src/runtime/scene/world-scene.ts:55 on the kit parent. objectShift still uses it at world-scene.ts:51. It is not a new binding and not the pack tuple.
The shipped test's own `??` lines (tests/tools/f4b2a-stand-nudge.test.ts:60–66) are the guide text: `opened.docs ?? assert.fail(opened.error ?? "no docs")`, `docs.sprites ?? {}`, and `st.ox ?? 0` / `st.oy ?? 0`. They are not product defaults. Added product `??` uses only the named constants above.
Law 13: footprintCells checks the two corners at footprint.ts:14–16 before it allocates at footprint.ts:17. standAll holds one Set at footprint.ts:25, at most one entry per map cell. The page alpha map and the cast layer bounds from F4b0 and F4b1 are unchanged. Contact shadows stay units only (D5); `contacts` is not in this diff.
footprint.ts holds the stand rule only, and placed.ts holds the nudge reader only. world-scene.ts already drew the scene; the nudge is a draw offset in that job. Not published. Chief Of Staff publishes, and only after the CEO's typed OK.

## Next step
F4b2b, the maker Objects tool, waits until this merges and UX rules the ghost. Not started.
