# Hand-back step-m1-1d r1
Step file: docs/maker/steps/step-m1-1d.md (r1, sha256 7fdf5c97a6f3d85f9b6d7fa50d0bfb89ddf0abe255ab964caf20a2e888a27807, 283 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 7779550718a36c12bb49f46914dd2ded4bc820a4 (the M1-1d kit commit, and origin/main at the cut; parent 3303a40b8169f481ae2e3421c72b4d1c413c538a, docs only, after d00fcccf66b9b324cdd8d813445ad514c2f0185e)     Head commit: c728b20f659be326fe1c174602fb125acc8cc0d6     Tree: a4d966891cf26c1f8769a0d8d75db7d595666c76     Branch: step/m1-1d-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 3303a40b, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The five blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 5 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/editor`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `tools/maker/app.css`, `tools/maker/camera.ts`, `tools/maker/commands.ts`, `tools/maker/selection.ts`, `tools/maker/studio.ts`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the five blobs above).
ℹ tests 1473
ℹ suites 0
ℹ pass 1473
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1473, floor 1473)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 77795507)
tests/FLOOR is 1473.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`bash scripts/step-size.sh 7779550718a36c12bb49f46914dd2ded4bc820a4` on the clean code tree: step-size: 140 changed lines (+136 -4) against 77795507: under 150: below the normal band
The guide says this slice is small by design and the cap is 400. Exit 0. Not measured against 3303a40b. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 8961, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off.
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
782d39b092ae7ddcbde0dd921457d0a0464e881d2c3119d59b4a78ba6412cb3a  tests/tools/m1-1d-hit-test.test.ts
Git blob a358d655ed225e40fe06c76c304a606508273dec, the Files table. The step file pins that blob, not a separate tests sha256 table. Three tests.

## Helpers & self-review
- Helper 1: a read-only review of cellAt, resolveHit, stageIdle, stageTapCell and aimTap on the click and long-press paths, against Done means. Result: PASS on all six items. Kind checks use includes. Keyboard clicks and dirty drags are not re-aimed. A clean tap on the stage body is re-aimed only when a tall picture owns it. The camera, Recentre, selection, Undo and Redo, the action gate and the save flushes were not rewritten. No radial menu. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the five Files paths. check:diff findings 0. The five blobs match the Files table. Step size 140 (+136 -4), exit 0, under the 400 cap and below the 150 band as the guide says. home.ts still has the action gate and the saveStage flushes. It changed nothing.
- Self-review: Done means, one shared hit test, tall pictures past the map edge, tools and painting unchanged: done. Acceptance step size 140 (+136 -4), under 400: done. Green 1473/0, floor 1473, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 8961, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the five Files rows plus this hand-back set, done; G7 140 lines, under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The five blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, and `src/editor` were not touched. No existing Maker menu, act or workflow was removed. The action gate at tools/maker/home.ts:48 and the saveStage flushes were not edited. M1-1a2 dirty-cell patching, the M1-1b camera and Recentre pill, and the M1-1c selection and MakerCommand Undo/Redo are unchanged. No Stage CSS was edited. The contextual radial was not added.
Law 12: no new bare literal to the right of `??`. New rights are the named consts `NO_ACT` and `NO_COLS` in tools/maker/home.ts. Kind checks use `includes`, not `kind ===`.
Law 13: the hit test builds one sprite list from the pictures already on the page and keeps nothing after the tap.
`cellAt` is at tools/maker/hit-test.ts:9. `resolveHit` is at tools/maker/hit-test.ts:21. `stageIdle` is at tools/maker/stage.ts:56. `stageTapCell` is at tools/maker/stage.ts:65. `aimTap` is at tools/maker/home.ts:544. The click path calls it at tools/maker/home.ts:576, the long-press path at tools/maker/home.ts:581, and a tap on the stage body at tools/maker/home.ts:568.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
The contextual radial (Move / Delete / Edit at the tap point) stays for a later slice, as the guide says. M1-1e, M1-1f and M1-1g were not started.
