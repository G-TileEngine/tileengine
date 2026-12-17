# Hand-back step-f4b1 r1
Step file: docs/maker/steps/step-f4b1.md (r1, sha256 b48ff740e737ef155b588488371a1d22dc37d69aa1abd4db016f1314c63226bf, 778 lines)
Base commit: 54a263c3592ad382d97a52d1f06ee3ee14edeb02     Head commit: 1690501594d628d2f461932c93ca4ce97c58423a     Tree: 8688a3a0c999984da47a9edc89c35dcf9648883d     Branch: step/step-f4b1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The branch is cut from the kit commit b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69, which is current main and whose parent is the base above. The head above is the code commit. This hand-back commit is the tip; a commit cannot store its own sha. Check: `git rev-parse HEAD^` is the code head above, and `git rev-parse HEAD^^{tree}` is the tree above.

## Changed files
Product commit versus the kit parent (21 files). The kit commit already on main is not in this list.
M	data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
M	fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json
M	src/core/grid/grid.ts
A	src/runtime/render/cast.ts
M	src/runtime/render/index.ts
M	src/runtime/scene/world-scene.ts
M	tests/FLOOR
M	tests/core/grid.test.ts
M	tests/project/map.test.ts
A	tests/runtime/render/f4b-cast.test.ts
M	tests/runtime/render/sun-driver.test.ts
M	tests/sim/bot.test.ts
M	tests/sim/exploit-levels.test.ts
M	tests/sim/levels.test.ts
M	tests/sim/player.test.ts
M	tests/sim/script.test.ts
M	tests/sim/world.test.ts
A	tests/tools/f4b1-objects.test.ts
M	tools/play-stage/art.ts
M	tools/play-stage/board.ts
A	tools/play-stage/objects.ts

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1366
ℹ suites 0
ℹ pass 1366
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1366, floor 1366). tests/FLOOR is 1366.
typecheck: exit 0    lint: exit 0 (eslint --max-warnings 0, clean)    deps: exit 0    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK)
check:diff findings: 0 (scanned against the parent b9e1b4b0)
tools tsc (`tsc -p tools/tsconfig.json`) exited 2 with only the three known lines: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053. None in the files this step added.
Rule 8 scan of the product diff: 0 findings.
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6, unchanged. No new dependency.

## Plants
handoff/steps/tests/step-f4b1/plants-f4b1.py printed 24/24 caught and exited 0. It was run again on the finished tree after the smokes. Every file it touched was restored. The tree was clean after it.

## Smoke
F4b1 kit smoke (handoff/steps/tests/step-f4b1/smoke.mjs, port 8874), exit 0, 7 checks at 390 and 7 at 360, SMOKE PASS:
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 10 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #1
ok   5 the cast layer darkens the board, never lightens it @390: 10 of 10 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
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

B kit smoke (handoff/steps/tests/step-f3c-b2s/smoke.mjs, this kit's check-5 fix, port 8873), exit 0, 37 ok, SMOKE PASS at 390 and 360. With the oaks and the house in Test, the GPU look set up, graded and reused frames. GL reference: 0 px off by more than 2. GL to 2D copies 0. The kit file was not edited.

The 25 smokes ran solo, one at a time, each at 390 and at 360, each on the first run (no rerun). The ok count is the combined total. s0 and s3 print TOUCH SMOKE PASS; the rest print SMOKE PASS.
s0-play-input 14, TOUCH SMOKE PASS.
s10b-effect-data 8, SMOKE PASS.
s10c-effect-editor 8, SMOKE PASS.
s10d-builtin-effects 8, SMOKE PASS.
s11a-export-mvp 6, SMOKE PASS.
s11a2-ready-sheet 6, SMOKE PASS.
s11b-debug-apk 6, SMOKE PASS.
s11c1-budgets 6, SMOKE PASS.
s3-test 18, TOUCH SMOKE PASS.
s4a-stage-paint 16, SMOKE PASS.
s4b-stage-place 16, SMOKE PASS.
s4c-stages-maps 18, SMOKE PASS.
s5a-units 16, SMOKE PASS.
s5b-abilities 16, SMOKE PASS.
s5c-add-ability 16, SMOKE PASS.
s6a-win-rules 18, SMOKE PASS.
s6b-levels 16, SMOKE PASS.
s6c-checkpoint 18, SMOKE PASS.
s6d-baseline 14, SMOKE PASS.
s7-stage-links 20, SMOKE PASS.
s8-autosave-links 16, SMOKE PASS.
s8c-baseline-walk 8, SMOKE PASS.
s9-art-backgrounds 12, SMOKE PASS.
s9b-art-upload 14, SMOKE PASS.
s9c-link-markers 6, SMOKE PASS.
s6c wrote to its temp dir and left no tracked fixture dirty. Screenshots those smokes wrote into older handback folders were restored and are not in this commit.

## Shots
In this folder, from the F4b1 kit smoke's shot dir:
- 390-test.png: Test of a fresh demo at 390 by 844 (1170 by 2532 device px).
- 360-test.png: the same at 360 by 800 (1080 by 2400 device px).
- crop-cols2-5-rows4-7-x4.png: columns 2 through 5 and rows 4 through 7 of the 390 shot, nearest-neighbour at 4 times (3072 by 3072). The oak at column 5 stands beside the red house. Its stored shadow meets the house on the ground and does not darken the walls. A unit stands beside that cast shadow.

## Decisions & deviations
No deviation from the guide. Every blob matches the Files table. Nothing outside that table was edited.
Q1 was left as the guide states it. The cast stays on the ground band, so an oak shadow meets the house base and does not darken the walls. The card was not reworded.
Q2 was left as the guide states it. F4b1 does not wait on DSK's format correction. docs/maker/data/project-format.md still says footprintIgnored at the row the guide names. No docs edit.
Law 12 names kept, each the guide's value: CAST32 is 8, CAST_ID is "cast:", PAD is 1, NO_ALPHA is 0, NO_POINT is [0, 0] (src/runtime/render/cast.ts:10, :11, :13, :14, :15; the defaults at :22, :23 and :46). Grid ONE is {w:1, h:1} (src/core/grid/grid.ts:68, used at :75). ONE_TILE is {w:1, h:1} (src/runtime/scene/world-scene.ts:50, used at :49). objects.ts ONE is 1 (tools/play-stage/objects.ts:4, used at :19); a missing or invalid footprint is omitted, which is the 1 by 1 default. NO_TILESET is the empty string (tools/play-stage/art.ts:1, used at :29).
Law 13: the cast layer holds one raster per chunk a shadow reaches (this map is one chunk) and replaces that set when the objects array or the assets change (src/runtime/scene/world-scene.ts:135). Test keeps one objects array per dressing array (tools/play-stage/board.ts:104), not a new array per frame. Nothing grows per frame.
Size: the product commit versus the kit parent is 21 files, +335 −25, 360 counted lines of 400. The step base through that parent is the kit commit already on main (10 files, +985 −8, docs and handoff only) and is not this step's edits. Map stays v5. No nudge. Not published.

## Helpers & self-review
- Helper 1: a read-only review of the code commit against the guide (the 21 blobs, rulings 1-11 with file and line, Law 12 names, no bare literal to the right of a default on added src or tools lines, Q1 and Q2 with no code, body.ts blob). It reported PASS and changed no file. It found no defect that is not the guide text.
- Self-review: Acceptance 1 green 1366/0, floor 1366, check:diff 0, eslint clean, tools tsc only the three known lines: done. Acceptance 2 plants 24/24 and the tree restored: done. Acceptance 3 F4b1 kit smoke SMOKE PASS, 7 checks at 390 and at 360: done. Acceptance 4 B kit smoke SMOKE PASS, 37 ok, both widths, and the 25 smokes at the guide's ok counts: done. Acceptance 5 grid change is occupancy only, body.ts blob unchanged, no new dependency: done. Acceptance 6 the 390 shot, the 360 shot and the 4x crop are in this folder: done. QA checklist: G1 shipped tests are the guide blobs and the plants caught: done. G2 root typecheck exit 0: done. G3 no new phase write: done. G4 no interface beyond the guide: done. G5 do-not-touch paths untouched: done. G6 only the Files list: done. G7 360 counted lines, under 400: done. G8 check:law and check:state OK: done. G9 every kept default named: done. G10 each acceptance line above: done.

## Next step
step-f4b2 is the maker Objects placement and the nudge. It waits on DSK's format correction. Not started. The phone page is not published; CoS publishes after the CEO's typed OK.
