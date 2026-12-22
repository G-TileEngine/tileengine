# Hand-back step-m1-1k r1
Step file: docs/maker/steps/step-m1-1k.md (r1, sha256 d383b4bf37bf9264582732e270603cf33e5b0f765ad3b1557129e1517b7d51b7, 549 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 62ff7f80be702307c967881ee4c951deed31b217 (the M1-1k kit commit, and origin/main at the cut; parent 0caa1277dbdad96cd9e2558d4c36abf32db2cc52, docs only, the guide plus the QA kit review)     Head commit: 415b87ec369909d46f1a7fdec8554199ca5d8c5b     Tree: 305ace378b0c23729269880c1823652d7ab55847     Branch: step/m1-1k-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 0caa1277, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the six blobs above).
ℹ tests 1514
ℹ suites 0
ℹ pass 1514
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1514, floor 1514)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 571 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 62ff7f80 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1514.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 62ff7f80be702307c967881ee4c951deed31b217` on the clean code tree: step-size: 347 changed lines (+338 -9) against 62ff7f80: 150-400: normal
Exit 0. The count is the guide's 347, under the 350 target and the 400 cap. Not measured against 0caa1277. That also counts the kit's docs and goes over 500. The new test file has no trailing newline, so `wc -l` undercounts it by 1 while it is untracked. Git counts the last line. The committed count is 347.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18961, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. The smoke never taps a stage cell.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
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
depcruise: 202 modules, 571 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
6b093a27f28ee0386b7e5da3310834f4b8499f562a9fc108df5fa47923a64889  tests/tools/m1-1k-radial.test.ts
Git blob c971bb5ef0b591e632fefed03a469432e34e8254, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 5 tests. FLOOR 1509 to 1514.

## Helpers & self-review
- Helper 1: a read-only review of the radial cap, the three wheels, facing, object Move, the hold swallow, the gate and the save flushes. Result: PASS on all six points. The action lists are at tools/maker/radial.ts:16. radialPages is at tools/maker/radial.ts:22. clampRing is at tools/maker/radial.ts:27. radialHtml is at tools/maker/radial.ts:33. The wedge is 58 px at tools/maker/radial.ts:14 and tools/maker/app.css:179. A plain tap becomes s:rad:open through the action gate at tools/maker/home.ts:55. stageRadialTap is at tools/maker/stage.ts:72. Facing writes through setFacing at tools/maker/stage.ts:599. The hold's following click is swallowed at tools/maker/home.ts:646. The wheel lives in the radial-layer at tools/maker/stage.ts:445, which is display contents at tools/maker/app.css:176. saveStage is at tools/maker/home.ts:280. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the six Files paths. The six blobs match the Files table. Step size 347 (+338 -9), exit 0, 150-400 normal. Added `??` in tools use named consts, the character being escaped, or null. No new `kind ===` and no `⋯` or `▶` in tools/maker. tests/FLOOR is 1514. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the Unit, Object and Tile wheels, the 6x2 cap, clampRing, Turn / Facing as one undoable edit, object Move onto the next tile, the hold swallow, and the permanent radial-layer: done. Direct s:cell: still opens the cell sheet. Read-only and Paint open no wheel. Every earlier action, the persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 347 (+338 -9), 150-400 normal, under the 350 target and the 400 cap: done. Green 1514/0, floor 1514, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18961, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 347 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The six blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. No new stored field. Facing still writes only N, E, S and W through the existing setFacing. No Ability or QTE wedges, no link radial, no Horizon picker and no effectTier editor.
Law 12: no new bare literal to the right of `??` in tools. The rights are `NO_KEY`, `ring`, `NO_ACT`, the character being escaped, `NO_PAGE`, `SOUTH`, `null` and `ONE_CELL`.
Law 13: the wheel is one string per draw. The hold swallow is one boolean. Nothing retained grows with frames.
The open guard is at tools/maker/stage.ts:571. The catch layer is at tools/maker/radial.ts:39. The hold note is at tools/maker/home.ts:684.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Ability and QTE wedges, the link radial, the Horizon backdrop and effectTier were not started.
