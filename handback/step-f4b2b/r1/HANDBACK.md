# Hand-back step-f4b2b r1
Step file: docs/maker/steps/step-f4b2b.md (r2, sha256 7d86933839367c2926bba401c11a45b6d2794482756679ba80041851eaeb434d, 670 lines). Read from the kit commit. Not edited. The scope card, the roadmap and the kit were not edited.
Base commit: 8f9de5ba326d689af92fb749712fdf4bef8d9af7 (the F4b2b kit r2 commit on main; parent d2b5287d63d29c47bec271025dc681e14f22bf5a, whose parent is e4572e210aadd51d257504ac0e87283114fb05fe)     Head commit: 90ec0d022ae5500af20be498447e6a812cbc1483     Tree: 332fbc440e4d43dba02b7fc9d7c40b7216a7fc73     Branch: step/f4b2b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The nine blobs match the Files table.

## Changed files
A	src/editor/stage/objects.ts
M	tests/FLOOR
A	tests/tools/f4b2b-objects-tool.test.ts
M	tools/maker/app.css
M	tools/maker/home.ts
M	tools/maker/map-pictures.ts
A	tools/maker/pack-footprints.ts
M	tools/maker/stage.ts
M	tools/maker/tool-bar.ts

Same as changed-files.txt. Diff is the kit commit to this code head. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1378
ℹ suites 0
ℹ pass 1378
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1378, floor 1378)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (189 modules, 533 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 8f9de5ba)
tests/FLOOR is 1378.

## Step size
`sh scripts/step-size.sh 8f9de5ba326d689af92fb749712fdf4bef8d9af7` on the clean code tree: step-size: 397 changed lines (+380 -17) against 8f9de5ba: 150-400: normal
Not measured against e4572e21. That would count the kit's docs.

## Tap-path smoke
handoff/steps/tests/step-f4b2b/tap-path.mjs, no shot dir. 26 ok lines, 0 FAIL, exit 0, SMOKE PASS. Both widths, including row 10c (the slow slide): the ghost stayed, and Move left the object where it was.

## Plants
`python3 handoff/steps/tests/step-f4b2b/plants-f4b2b.py .` on the clean code commit. Exit 0.
plant a Move's fit check skipped: unit exit 1, 0 failing -> CAUGHT
plant b nudge clamp skipped: unit exit 1, 0 failing -> CAUGHT
plant c Cancel leaves the ghost: unit exit 1, 0 failing -> CAUGHT
plant d Place writes a blocking object: unit exit 1, 0 failing -> CAUGHT
plant e clean-tap guard removed: smoke exit 1, 4 failing -> CAUGHT
plant f Place here button dropped: smoke exit 1, 14 failing -> CAUGHT
plant g long-press release skips the clean-tap check: smoke exit 1, 2 failing -> CAUGHT
restored: clean
PLANTS PASS
The kit counts a line that starts with the spec-reporter fail mark or with FAIL. Plants a to d run `node --test`, which prints TAP, so the count is 0 while the exit is 1, which the kit treats as CAUGHT. Plants e to g run the tap-path smoke, which prints FAIL lines. The tree was clean afterwards. The four edited blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, no shot dir. 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with only the three known lines: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053. The home.ts lines are above this step's edit.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
No new dependency.

## Shipped tests (sha256, unchanged)
422df5c7bb69a670ccce84270f517034a9fa7db49b24990e77388b8e45652f99  tests/tools/f4b2b-objects-tool.test.ts
Git blob 461659a1d8b7dad39b8038b7a5e6866c5a2e4d59, the Files table.

## Helpers & self-review
- Helper 1: a read-only review of the code commit. It checked the nine blobs, that tests/FLOOR is 1378, the numstat, the pins, every added `??`, the Option A call sites, the author, and that local git config has no user name and no credential helper. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 the nine blobs and only those files: done. Acceptance 2 green 1378/0, floor 1378, check:law OK, check:diff 0: done. Acceptance 3 step size 397 (+380 −17): done. Acceptance 4 tools tsc the three known lines: done. Acceptance 5 tap-path 26 ok and SMOKE PASS: done. Acceptance 6 plants PLANTS PASS, all seven CAUGHT, restored clean: done. Acceptance 7 B kit smoke 37 ok and SMOKE PASS: done. Acceptance 8 the three pins: done. Acceptance 9 this note, and the path gate on this folder: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the nine Files rows, done; G7 397 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No deviation. The nine blobs match the Files table.
Law 12, the guide's named defaults, kept: `PLACE_BLOCKS` false at tools/maker/stage.ts:113 (used at :140, :425 and :427). `NUDGE` one art px per arrow at stage.ts:115 (used at :438). `CANT` "Can't stand here" at stage.ts:116 (used at :173 and :432). `SIZE_UNKNOWN` "" at stage.ts:118 (used at :209). `NO_NAME` "" at stage.ts:120 (used as `sess.art ?? NO_NAME` at :139). `CLEAN_TAP_PX` 12 at tools/maker/home.ts:373 (used at :385). A board click is ignored while `board.dirty` at home.ts:390. The long-press release at home.ts:396 uses `|| ""` and also requires `!board.dirty` (r2, QA F1); the old `?? ""` is gone from that changed line. `NO_NUDGE` {x: 0, y: 0} at src/editor/stage/objects.ts:10 (used as `nudge ?? NO_NUDGE` at :18 and :54). `PACK_FOOTPRINT` at tools/maker/pack-footprints.ts:2 (oaks [1, 1], red house [2, 1], used at :6). `ART_FOOTPRINT` {w: 1, h: 1} at pack-footprints.ts:4 (used at :7). `ONE_CELL` is F4b2a's named 1×1, used at stage.ts:139, :221 and :431. The other added `??` in product code have a named value or null on the right. The shipped test's own `?? "none"` and `?? "{}"` are the guide's test text, not product defaults.
Law 13: `objectFits` holds one set of occupied cells, at most one per map cell. The ghost's cell set is clipped to the map. The page's pointer set is the pointers of the current gesture, not one per frame. Nothing retained grows with frames or edits.
D1 through D6 are the guide's, not new choices. Not published. Chief Of Staff publishes, and only after the CEO's typed OK.

## Next step
F5. Not started.
