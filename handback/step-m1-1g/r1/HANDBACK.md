# Hand-back step-m1-1g r1
Step file: docs/maker/steps/step-m1-1g.md (r1, sha256 2c32c1b69cb93580730fde15f259cdb9de376b0136d96d5d4f35090d85d04a6e, 575 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: c94642f99af78707025a3d1d7a4d0fdc1e0be791 (the M1-1g kit commit, and origin/main at the cut; parent 696faabd1360f77d1ebff547882c8aafc003c52e, docs only)     Head commit: 86826d77cc4fc8e86ae70150bfaac01477c13e56     Tree: f96ddd2fee5eb3f5924a99bd5491f8bae0fba08f     Branch: step/m1-1g-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 696faabd, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The thirteen blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 13 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `tools/export/bake-recipes.ts`, `tools/maker/home.ts`, `tools/maker/camera.ts`, `tools/maker/commands.ts`, `tools/maker/hit-test.ts`, `tools/maker/selection.ts`, `tools/maker/studio.ts`, `tools/maker/starter.ts`, `src/editor/stage/resize.ts`, `data/templates`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the thirteen blobs above).
ℹ tests 1487
ℹ suites 0
ℹ pass 1487
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1487, floor 1487)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD c94642f9 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1487.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh c94642f99af78707025a3d1d7a4d0fdc1e0be791` on the clean code tree: step-size: 262 changed lines (+237 -25) against c94642f9: 150-400: normal
Not measured against 696faabd. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 8988, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off.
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
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No `⋯` or `▶` glyph in tools/maker/*.ts. The diff adds no new `kind === ` substring. The Objects picker line already compared sprite kind and still does.

## Shipped tests (sha256)
ee256c50f1c04cf5c7d223bce7ce23568f848bf774ac731dee719b75a52d0826  tests/tools/m1-1g-facing.test.ts
Git blob 57fef0724f7dbaeae5a37564a37a8d33828a1a3b, the Files table. The step file pins that blob, not a separate tests sha256 table. Five tests.

## Helpers & self-review
- Helper 1: a read-only review of facing read, frame pick, the reader rows, setFacing, the Editor sheet and draw, the registry row, and the scene and play frame. Result: PASS on all nine points. `readObjectFacing` is at src/project/read/placed.ts:45. `objectFrame` is at src/project/read/placed.ts:60. `objectDrawnFacing` is at src/project/read/placed.ts:66. The reader rows are at src/project/load/read-project.ts:103 and src/project/load/read-project.ts:104. `setFacing` is at src/editor/stage/objects.ts:67. The Facing row is at tools/maker/stage.ts:200. `s:obj-face` is at tools/maker/stage.ts:593. The registry row is at tools/maker/registry.ts:20. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the thirteen Files paths. The thirteen blobs match the Files table. Step size 262 (+237 -25). Added `??` rights in src and tools are `SOUTH`, `FIRST_FRAME`, `SOUTH_FACE`, `NO_NUDGE`, or a call, not a bare literal. tests/FLOOR is 1487. check:diff findings 0. It changed nothing.
- Self-review: Done means, optional N/E/S/W facing, absent means none, null or any other value is hard invalidValue, facing on a recipe or a non-directional asset warns objectFacingUnused, one resolver picks exact clip then down then the default frame, omitted facing on a directional asset draws down, never mirrored or rotated, the Editor draws that frame, the sheet shows Facing only on a directional asset, each tap is one undoable edit, Test and export carry the frame, export keeps facing and recipe bakes, footprint and blocks stay put: done. Acceptance step size 262 (+237 -25): done. Green 1487/0, floor 1487, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 8988, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the thirteen Files rows plus this hand-back set, done; G7 262 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The thirteen blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, and `data/templates` were not touched. `tools/export/bake-recipes.ts` was not edited. No existing Maker menu, act or workflow was removed. The action gate at tools/maker/home.ts:49 and the saveStage flushes at tools/maker/home.ts:224 were not edited. M1-1a2 dirty-cell patching, the M1-1b camera and Recentre pill, the M1-1c selection and MakerCommand Undo/Redo, the M1-1d hit test, the M1-1e Empty starter-pack lazy copy, and the M1-1f I-DIM resize guardrail are unchanged. The radial wheel is declared and not mounted. Recipe objects keep one picture. Objects are not mirrored.
Law 12: no new bare literal to the right of `??` in src or tools. New rights are the named consts `SOUTH`, `SOUTH_FACE`, and `FIRST_FRAME`. The existing `NO_NUDGE` stays.
Law 13: one facing value on the object row. Clip lookup walks that asset's clips once per draw. Nothing retained grows with frames.
`readObjectFacing` is at src/project/read/placed.ts:45. `objectDirectional` is at src/project/read/placed.ts:58. `objectFrame` is at src/project/read/placed.ts:60. `objectDrawnFacing` is at src/project/read/placed.ts:66. The hard row is at src/project/load/read-project.ts:103. The warning is at src/project/load/read-project.ts:104. `setFacing` is at src/editor/stage/objects.ts:67. The editor draw is at tools/maker/map-pictures.ts:75. `faceRow` is at tools/maker/stage.ts:200. The tap is at tools/maker/stage.ts:593. `SceneObject.frame` is at src/runtime/scene/world-scene.ts:7 and is copied at src/runtime/scene/world-scene.ts:75. Play sets the frame at tools/play-stage/objects.ts:17 and tools/play-stage/recipe-objects.ts:25. The frozen export path passes the manifest at tools/play-stage/placed-frozen.ts:10.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Later slices were not started. Recipe facing variants, mirroring, and mounting the radial wheel stay out, as the guide says.
