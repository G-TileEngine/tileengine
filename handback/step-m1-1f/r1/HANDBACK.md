# Hand-back step-m1-1f r1
Step file: docs/maker/steps/step-m1-1f.md (r1, sha256 5374bd7b5616718d4710eb8adfd4adf1323ec0530e22e0f78cd3a38276dd87d2, 368 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 7244d594a61914035c03f1ad451c4948c05d3c25 (the M1-1f kit commit, and origin/main at the cut; parent e10af3de08a7f6f4420f71e6ffd64de3e628a72b, docs only)     Head commit: c7e6e2e2f7edea29f8474e1f2c189027c6dd0c9f     Tree: 745b2ff32cb8f42c6acdc43fb92d30c268dcf9e0     Branch: step/m1-1f-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from e10af3de, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/editor` other than `src/editor/stage/resize.ts` and `src/editor/stage/retile.ts`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `tools/maker/home.ts`, `tools/maker/camera.ts`, `tools/maker/commands.ts`, `tools/maker/hit-test.ts`, `tools/maker/selection.ts`, `tools/maker/studio.ts`, `tools/maker/starter.ts`, `data/templates`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the seven blobs above).
ℹ tests 1482
ℹ suites 0
ℹ pass 1482
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1482, floor 1482)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 7244d594 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1482.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 7244d594a61914035c03f1ad451c4948c05d3c25` on the clean code tree: step-size: 221 changed lines (+216 -5) against 7244d594: 150-400: normal
Not measured against e10af3de. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 8987, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off.
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 201 modules, 568 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No `⋯` or `▶` glyph in tools/maker/*.ts. No `kind === ` in tools/maker/*.ts.

## Shipped tests (sha256)
1f24ba05006cffd6e72cb0cf3907dda108313f62493773e1be380a9e8f43dad0  tests/tools/m1-1f-resize.test.ts
Git blob de78b0ba885f392fe7272b812777a4196367118a, the Files table. The step file pins that blob, not a separate tests sha256 table. Five tests.

## Helpers & self-review
- Helper 1: a read-only review of I-DIM, plain fill, object footprints, the retile guard, the reader H5 rows, the Resize ask sentence, and the untouched gate, camera, hit-testing, starter and templates. Result: PASS on all nine points. `dimsOk` is at src/editor/stage/resize.ts:75. `plainFill` is at src/editor/stage/resize.ts:87. `sizedLayer` is at src/editor/stage/resize.ts:107. `trimObjects` is at src/editor/stage/resize.ts:115. The retile early return is at src/editor/stage/retile.ts:37. The reader rows are at src/project/load/read-project.ts:131 and src/project/load/read-project.ts:133. `say` for objects is at tools/maker/rooms.ts:46, and the ask sheet maps every drop through `say(row, true)` at tools/maker/rooms.ts:143. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the seven Files paths. The seven blobs match the Files table. Step size 221 (+216 -5). The only added `??` in src and tools is `?? NONE`, and `NONE` is a named const. tests/FLOOR is 1482. check:diff findings 0. It changed nothing.
- Self-review: Done means, I-DIM after grow and shrink, a missing tiles array becomes a full array, plain picture layers fill new cells with the most common tile, objects whose footprint leaves the map are removed and asked first, retile leaves a wrong-length terrain map unchanged, the reader reports hard terrainLength for a missing tiles array and a wrong lanes length, absent layers stays valid, Demo and Empty stay clean, Undo stays the existing Rooms toast: done. Acceptance step size 221 (+216 -5): done. Green 1482/0, floor 1482, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 8987, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 221 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, and `data/templates` were not touched. No existing Maker menu, act or workflow was removed. The action gate at tools/maker/home.ts:49 and the saveStage flushes at tools/maker/home.ts:224 were not edited. M1-1a2 dirty-cell patching, the M1-1b camera and Recentre pill, the M1-1c selection and MakerCommand Undo/Redo, the M1-1d hit test, and the M1-1e Empty starter-pack lazy copy are unchanged. A `mapEntryDropped` row with field `dims` still uses the existing wall-edge sentence, which is what the guide says for a result that still breaks I-DIM. Rooms changes still offer Undo only. The warning `layerTileInvalid` was not added. The Empty map stays 1x1.
Law 12: no new bare literal to the right of `??` in src or tools. The new right is the named const `NONE`.
Law 13: resize copies one map and its layers. The tile-count map lives for one layer fill and is dropped. Nothing retained grows with frames.
`dimsOk` is at src/editor/stage/resize.ts:75. The I-DIM check of the result is at src/editor/stage/resize.ts:69. `plainFill` is at src/editor/stage/resize.ts:87. `sizedLayer` is at src/editor/stage/resize.ts:107. `trimObjects` is at src/editor/stage/resize.ts:115. The retile guard is at src/editor/stage/retile.ts:37. The reader layer and lanes rows are at src/project/load/read-project.ts:131 and src/project/load/read-project.ts:133. The object sentence is at tools/maker/rooms.ts:46.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1g was not started. Growing the Empty template past 1x1, Redo for Rooms changes, and the `layerTileInvalid` warning stay out, as the guide says.
