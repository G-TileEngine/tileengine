# Hand-back step-f4b1 r2
Step file: docs/maker/steps/step-f4b1.md (r2, sha256 a776f217fdc8e2791aefb0751c2272593b64176bd93aa9cd117ac458b8705c67, 879 lines). Read from main. Not committed.
Base commit: 361023456c138c306810a47cd025f00e7d5438b9 (the r1 tip)     Head commit: b25ec2de1a8aafa6e817f178bf2bb6e8d5bbf9d0     Tree: f197ec90de06b11db2be4b6ae24e0b2b2195830b     Branch: step/step-f4b1-r2-chatA     PR: opened by Chief of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the r1 tip. Its tree is the EA trial tree. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^{tree}` on the code commit is the tree above.

## Changed files
M	tests/FLOOR
A	tests/tools/f4b1-trial-page.test.ts
M	tools/f3c-b-trial/build.ts

Same as changed-files.txt. Diff is the r1 tip to this code head. Every r1 file is unchanged. The guide and the r2 kit were not committed.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1367
ℹ suites 0
ℹ pass 1367
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1367, floor 1367)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (186 modules, 526 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK)
check:diff findings: 0 (base b9e1b4b0)
tests/FLOOR is 1367.

## Step size
`sh scripts/step-size.sh b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69` on the clean code tree: step-size: 395 changed lines (+367 -28) against b9e1b4b0: 150-400: normal
The r2 commit itself is 3 files, +33 −4 (37). FLOOR's r1 and r2 edits are one changed line against the kit commit, so the whole step is 395, not 397. Not measured against 54a263c3.

## Plants
handoff/steps/tests/step-f4b1/plants-f4b1.py: 24/24 caught, exit 0. The tree was clean after it.
The r2 kit, copied outside the working tree and checked with its SHA256SUMS: plants-f4b1-r2.py 8876 printed 3/3 caught, tracked files changed after the plants: 0, exit 0. R1, R2 and R3 each failed the new test and the served smoke.

## Smoke
F4b1 kit smoke, exit 0, SMOKE PASS. Seven checks at 390 and at 360.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 12 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #1
ok   5 the cast layer darkens the board, never lightens it @390: 12 of 12 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #1
ok   5 the cast layer darkens the board, never lightens it @360: 11 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok
SMOKE PASS

B kit smoke (handoff/steps/tests/step-f3c-b2s/smoke.mjs, the kit's check-5 fix, SHA256SUMS prefix cb9e37b4): 37 ok, 0 fail, exit 0, SMOKE PASS, at 390 and at 360. The GPU look set up, graded and reused frames. GL was 0 px off by more than 2. GL to 2D copies 0.

Served smoke, built by tools/f3c-b-trial/build.ts from this head. trial.json names project data/templates/demo.tileproj. Exit 0, SERVED SMOKE PASS. Lines 3 and 4:
ok   3 object assets known to the scene @390: 3 of 3
ok   4 cast chunk draws @390: 11
ok   3 object assets known to the scene @360: 3 of 3
ok   4 cast chunk draws @360: 18

The 25 smokes ran solo, one at a time, at 390 and at 360, each on the first run. The ok count is the combined total. s0 and s3 print TOUCH SMOKE PASS. The others print SMOKE PASS. No rerun.
s0-play-input 14, s10b-effect-data 8, s10c-effect-editor 8, s10d-builtin-effects 8, s11a-export-mvp 6, s11a2-ready-sheet 6, s11b-debug-apk 6, s11c1-budgets 6, s3-test 18, s4a-stage-paint 16, s4b-stage-place 16, s4c-stages-maps 18, s5a-units 16, s5b-abilities 16, s5c-add-ability 16, s6a-win-rules 18, s6b-levels 16, s6c-checkpoint 18, s6d-baseline 14, s7-stage-links 20, s8-autosave-links 16, s8c-baseline-walk 8, s9-art-backgrounds 12, s9b-art-upload 14, s9c-link-markers 6.
Screenshots those smokes wrote into older handback folders were restored and are not in this commit. s6c left no tracked fixture dirty.

## Shots
Made again at this head, in this folder:
- 390-test.png: Test of the fresh demo at 390×844 (1170×2532 device px).
- 360-test.png: the same at 360×800 (1080×2400 device px).
- crop-cols2-5-rows4-7-x4.png: columns 2 through 5 and rows 4 through 7 of the 390 Test shot, nearest-neighbour at 4×. The oak at column 5 stands beside the red house. Its shadow is on the ground at the house's base and does not darken the walls. A unit stands beside that cast shadow.
- 390-served.png and 360-served.png: the built trial page with ?hold=1, at 390×844 and 360×800. Both oaks, the house and the ground-band cast shadows are on the page.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0.
tools tsc (`tsc -p tools/tsconfig.json`) exited 2 with only the three known lines: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053. None in the files this step added.
Rule 8 scan against b9e1b4b0: findings 0.
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6. No new dependency.

## Helpers & self-review
- Helper 1: a read-only review of the code commit against the r2 rows and rulings R2, R3, R7 and R8. It checked the three blobs, the numstat, DEMO, the imported PROJECT and FILES, that the template is only read, that src and the do-not-touch trees are unchanged, body.ts, the B kit checksum prefix, and the step-size line. It also built a page and confirmed the exported-game route opens the demo project with the three object pictures. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 green 1367/0, floor 1367, check:diff 0, eslint clean, tools tsc the three known lines: done. Acceptance 2 plants r1 24/24: done. Acceptance 3 F4b1 kit smoke SMOKE PASS at 390 and 360: done. Acceptance 4 B kit smoke 37 ok SMOKE PASS, and the 25 smokes at the guide's counts: done. Acceptance 5 grid occupancy only, body.ts blob unchanged, no new dependency: done. Acceptance 6 Test shots at 390 and 360 and the 4× crop, made again: done. Acceptance 7 served smoke SERVED SMOKE PASS, lines 3 and 4 at both widths, both served shots: done. Acceptance 8 r2 plants 3/3 and tracked files 0: done. Acceptance 9 step size 395 (+367 −28): done. QA checklist: G1 the new test is the guide text and both plant sets caught, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the three r2 rows, done; G7 395 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No deviation. The three blobs match the r2 table. r1 stays as it is.
Law 12, this round: `DEMO` is `data/templates/demo.tileproj` at tools/f3c-b-trial/build.ts:10. `PROJECT` (`project/`) and `FILES` (`project/files.js`) are imported from tools/play-stage/game.ts at build.ts:7. They are not new defaults. No added line in tools/ has a bare literal on the right of `??`.
Law 12, r1, kept and not re-chosen: `CAST32` 8, `CAST_ID` `cast:`, `PAD` 1, `NO_ALPHA` 0, `NO_POINT` [0, 0] in src/runtime/render/cast.ts; `ONE` {w:1, h:1} in src/core/grid/grid.ts; `ONE_TILE` {w:1, h:1} in src/runtime/scene/world-scene.ts; `ONE` 1 in tools/play-stage/objects.ts; `NO_TILESET` "" in tools/play-stage/art.ts.
Law 13: the build writes one files module and the template's pictures, a fixed set per run. Nothing is retained at run time. The cast layer is still one raster per chunk a shadow reaches, replaced whole when the objects array or the assets change.
Q1 left as the guide states it: ground-band cast is accepted, the card is not reworded, and an oak shadow meets the house base and does not darken the walls. Q2 left as the guide states it: F4b1 does not wait on DSK's format correction. No docs edit. CN-031 is DSK's, not this commit.
The page uses openProject, so it has no demo canopy or braziers, the same as Test (r2 ruling R4). That is the guide, not a deviation. Not published. CoS publishes after the CEO's typed OK, and the served check must pass on the folder that is published.

## Next step
step-f4b2 (maker Objects placement and the nudge) waits on DSK's change notice. Not started.
