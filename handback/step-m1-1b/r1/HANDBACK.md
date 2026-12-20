# Hand-back step-m1-1b r1
Step file: docs/maker/steps/step-m1-1b.md (kit revision r2, sha256 dbb391bc81e750b484706b113b94a0a7e4d1d1e4e64aadb10240dc9acfc1bd9d, 465 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 4b59d2fd7b66e5eb80c6eb60d52bd8f695c64ec9 (the M1-1b kit commit, and origin/main at the cut; parent e84a8b516de2012c0e889b97b4b9a9b6a61a9296, docs only, after f8399c2c97450e2bdae8414dce71eb1c02fe6018)     Head commit: 692c34cd19f1e3bc15e07c8ede39a4697cf232cd     Tree: d3dd55f7663c01be2a94a0f6a1939e89f3abbcac     Branch: step/m1-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from e84a8b51, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the eight blobs above).
ℹ tests 1464
ℹ suites 0
ℹ pass 1464
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1464, floor 1464)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 4b59d2fd)
tests/FLOOR is 1464.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`bash scripts/step-size.sh 4b59d2fd7b66e5eb80c6eb60d52bd8f695c64ec9` on the clean code tree: step-size: 270 changed lines (+265 -5) against 4b59d2fd: 150-400: normal
Not measured against e84a8b51. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 8891, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off.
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
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No `⋯` or `▶` glyph in tools/maker/camera.ts.

## Shipped tests (sha256)
ee523c599a36273869f0ee93187b8510a0a4076d1b19bfda38abf75aec68ca41  tests/tools/m1-1b-camera.test.ts
Git blob c3c74d382872aaa54ef54ce2da2447e4b8af3ab9, the Files table. The step file pins that blob, not a separate tests sha256 table. Six tests, including the map resize test.

## Helpers & self-review
- Helper 1: a read-only review of defaultCamera, clamp, pan, zoom, cameraFor's cols-by-rows key, applyCamera, the pan pinch and wheel gestures, the Recentre click, the Studio Sheet cam snapshot, the pill CSS, and the Play HUD rule, against Done means. Result: PASS on all seven guide items. It also named three risks that are the reference code itself: a pointer released outside the stage body is not cleared, stage chrome above the grid is not part of the camera origin, and the pill is positioned for the 390 and 360 phone shell rather than a wider desktop frame. Those are the guide's blobs. The guide's phone checks are 390x844 and 360x800. It changed nothing.
- Helper 2: a read-only scope, Rule 8, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the eight Files paths. check:diff findings 0. The eight blobs match the Files table. Step size 270 (+265 -5). The gate line and the saveStage flushes are still present, and the cell-click guard is still present. It changed nothing.
- Self-review: Done means, shell camera, wider default, pan and pinch and wheel, CSS transform on the mounted grid, camera kept and restored, reset on stage, project, resize and Recentre, no padding on .body.stage, Maker pill and Play HUD label: done. Acceptance step size 270 (+265 -5): done. Green 1464/0, floor 1464, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 8891, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 270 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eight blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, and `tools/f3c-b-trial` were not touched. No existing Maker menu, act or workflow was removed. The action gate at tools/maker/home.ts:46 and the saveStage flushes before Test, Export and stage switch were not edited. M1-1a2 dirty-cell patching is unchanged.
Law 12: no new bare literal to the right of `??`. New rights are the named consts `NO_COLS` and `NO_KEY` in tools/maker/home.ts:1, and `undefined` in tools/maker/studio.ts:14. Scale limits are the named consts `S_MIN` 0.25 and `S_MAX` 2. The default width is `ACROSS` 14 tiles. The drag threshold is `TAP_PX` 12.
Law 13: `cam` and `owner` are one live camera, cleared by `dropCamera` at tools/maker/camera.ts:42. The gesture maps hold only the pointers of the current drag or pinch. Nothing retained grows with frames or edits.
`applyCamera` sets the transform on the mounted grid at tools/maker/home.ts:88 after the Stage paint at tools/maker/home.ts:107, and does not rebuild the DOM. `cameraFor` puts cols and rows in the key at tools/maker/camera.ts:32, so a map resize re-fits. Recentre calls `dropCamera` and `paint` at tools/maker/home.ts:542, outside the action gate. `.body.stage` padding is 0 at tools/maker/app.css:125. The Maker pill is at tools/maker/stage.ts:327. `s:recentre` is a no-op in stageClick at tools/maker/stage.ts:373. The Play HUD rule is at tools/play-stage/hud.ts:11.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1c can add the selection model and MakerCommand undo on this camera. Hit-testing and the later M1-1 slices stay out. Not started.
