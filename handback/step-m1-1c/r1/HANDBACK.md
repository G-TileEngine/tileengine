# Hand-back step-m1-1c r1
Step file: docs/maker/steps/step-m1-1c.md (r1, sha256 9e4caa354f6d11f9de3c0c3da87c6e4823e8934529984d22a68c07fac1c172f1, 571 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 62a5e9c17a05ccf9322340aa6823136a56363c2a (the M1-1c kit commit, and origin/main at the cut; parent 31f009f40313904442becfe3336c041aa3c4ceeb, docs only, after b72ced14dae415d896ee758266f2f49d461d48c0)     Head commit: 9f23a21bbb9b383bc7e11166fb50435d1a1dfdaa     Tree: f2e08e798f0b9e81ee014311bf10ffc109717ceb     Branch: step/m1-1c-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from b72ced14, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/editor/stage/undo.ts`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `tools/maker/home.ts`, `tools/maker/camera.ts`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the seven blobs above).
ℹ tests 1470
ℹ suites 0
ℹ pass 1470
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1470, floor 1470)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 62a5e9c1)
tests/FLOOR is 1470.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`bash scripts/step-size.sh 62a5e9c17a05ccf9322340aa6823136a56363c2a` on the clean code tree: step-size: 344 changed lines (+306 -38) against 62a5e9c1: 150-400: normal
Not measured against 31f009f4. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 8893, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off.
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
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No `⋯` or `▶` glyph in tools/maker/*.ts. No `kind ===` in tools/maker/*.ts.

## Shipped tests (sha256)
64bdd248a1a40dc9992029704d0e72f7efcbfcac519032bca8f04fc88540ae08  tests/tools/m1-1c-selection-undo.test.ts
Git blob 48ed383959f011760cd66455717b5e750612b1d2, the Files table. The step file pins that blob, not a separate tests sha256 table. Six tests.

## Helpers & self-review
- Helper 1: a read-only review of the selection model, MakerCommand stacks, chip markup, Studio redo snapshot, and the untouched camera, patch, gate and save flushes, against Done means. Result: PASS on selection, chips, Studio, untouched neighbours and the file list. It marked the undo pipe FAIL on three points that are the guide's reference code: Start new does not roll the stacks back when the save fails (commitMap and commitStage do), Redo writes the docs captured at Undo (which can include a doc the edit did not change), and pickSel takes the first covering object while the object sheet still uses last-in-list. Unified hit-testing is M1-1d and is out of scope. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the seven Files paths. check:diff findings 0. The seven blobs match the Files table. Step size 344 (+306 -38). home.ts is byte-identical to the base and still has the action gate and the saveStage flushes. It changed nothing.
- Self-review: Done means, one selection, labelled MakerCommand, Undo and Redo bounded to 50, Redo chip, Studio redo, empty on stage or project switch: done. Acceptance step size 344 (+306 -38): done. Green 1470/0, floor 1470, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 8893, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 344 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/editor/stage/undo.ts`, `tools/f3c-trial`, and `tools/f3c-b-trial` were not touched. No existing Maker menu, act or workflow was removed. The action gate and the saveStage flushes in tools/maker/home.ts were not edited. M1-1a2 dirty-cell patching and the M1-1b camera and Recentre pill are unchanged.
Law 12: no new bare literal to the right of `??`. New rights are `null` in tools/maker/commands.ts:36 and `undefined` in tools/maker/studio.ts:14. The stack cap is the named const `MAX_UNDO` 50.
Law 13: Undo and Redo are each trimmed to `MAX_UNDO` in tools/maker/commands.ts. `dropUndo` clears both stacks at tools/maker/stage.ts:45. `bindStage` starts a fresh session when the stage or project changes at tools/maker/stage.ts:42.
A tap stores `pickSel` at tools/maker/stage.ts:233. `liveSel` at tools/maker/stage.ts:246 drops an off-map selection and falls a missing unit or object back to the tile, and the highlight stays `.cell.on`. Undo and Redo share `restoreSnap` at tools/maker/stage.ts:369, entered from tools/maker/stage.ts:451. A failed map or stage save puts both stacks back. The Redo chip is at tools/maker/app.css:128 and tools/maker/stage.ts:358. Studio stores and restores `redo` at tools/maker/studio.ts:14 and tools/maker/studio.ts:29.
The three points Helper 1 named are the guide's blobs. They were not changed. Overlapping-object hit-testing stays in M1-1d. The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1d can add unified hit-testing and object tap-selection with no tool open, on this selection and these stacks. The later M1-1 slices stay out. Not started.
