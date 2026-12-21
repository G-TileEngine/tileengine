# Hand-back step-m1-1e r1
Step file: docs/maker/steps/step-m1-1e.md (r1, sha256 c87864e71923ce943dd1311167f0e68f16200cdd2912db6d3f0759e7855da77d, 517 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 0d6d859abc75b3e49e61b01f5f258f6c05b30133 (the M1-1e kit commit, and origin/main at the cut; parent 8545e15dbf9f485ded2547fd7652a30429f822b5, docs only, after 1bdc1087222a2cdcce447783b72af7787e8f16b7)     Head commit: 0830c5a1c94fd851bd801a9875738beb5acba330     Tree: 894b01a57e99b29782f1434cd2f48c5721db6218     Branch: step/m1-1e-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 8545e15d, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/editor`, `data/templates`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `tools/maker/app.css`, `tools/maker/camera.ts`, `tools/maker/commands.ts`, `tools/maker/hit-test.ts`, `tools/maker/selection.ts`, `tools/maker/studio.ts`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the seven blobs above).
ℹ tests 1477
ℹ suites 0
ℹ pass 1477
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1477, floor 1477)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 0d6d859a)
tests/FLOOR is 1477.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`bash scripts/step-size.sh 0d6d859abc75b3e49e61b01f5f258f6c05b30133` on the clean code tree: step-size: 274 changed lines (+256 -18) against 0d6d859a: 150-400: normal
Not measured against 8545e15d. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 8977, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off.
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
02166b152518a52c6a6488ffbf65c96f216a08301d3e7972ee316334558c6bab  tests/tools/m1-1e-starter.test.ts
Git blob c42ecffc6f1bc3656e2177dca0b1192d0a4f2c73, the Files table. The step file pins that blob, not a separate tests sha256 table. Four tests.

## Helpers & self-review
- Helper 1: a read-only review of starter detection, lazy copy, picture bytes, the Objects picker, and the untouched camera, hit-testing, Undo and templates. It did not return before the gates finished, so it is not counted as a pass or a fail. The self-review below covers that checklist. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the seven Files paths. check:diff findings 0. The seven blobs match the Files table. Step size 274 (+256 -18). home.ts still has the action gate, the saveStage flushes, and `setStarter(demo, pics.demo)`. stage.ts calls `starterSave` twice. It changed nothing.
- Helper 3: a short second read of the same six behaviour points, started after Helper 1 did not return. It did not return, so it is not counted as a pass or a fail. The self-review stands. It changed nothing.
- Self-review: Done means, lean Empty create, starter art offered, first use copies only that item, one save commit, reload self-contained, Undo and Redo through the existing history, Demo unchanged: done. Acceptance step size 274 (+256 -18): done. Green 1477/0, floor 1477, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 8977, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 274 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/editor`, and `data/templates` were not touched. No existing Maker menu, act or workflow was removed. The action gate at tools/maker/home.ts:49 and the saveStage flushes were not edited. M1-1a2 dirty-cell patching, the M1-1b camera and Recentre pill, the M1-1c selection and MakerCommand Undo/Redo, and the M1-1d hit test are unchanged. The Empty map stays 1x1. No starter units were added.
Law 12: no new bare literal to the right of `??`. New rights are the named consts `NO_TILESET`, `NO_URL`, `NO_TEXT`, and the existing `ONE_CELL`.
Law 13: the starter pack is one copy of the demo template, set once. Blob URLs are one per starter picture and are kept across reloads. Nothing retained grows with frames or edits.
`setStarter` is at tools/maker/home.ts:448. `starterEmpty` is at tools/maker/starter.ts:28. `starterGround` is at tools/maker/starter.ts:96. `starterPlace` is at tools/maker/starter.ts:106 and is called from tools/maker/stage.ts:580. `starterBytes` is at tools/maker/starter.ts:82. `starterSave` is at tools/maker/stage.ts:114, called from tools/maker/stage.ts:126 and tools/maker/stage.ts:135. `painted` is at tools/maker/stage.ts:208. Drawing falls back through `starterMetaIn` at tools/maker/map-pictures.ts:49 and `starterRecipeDoc` at tools/maker/recipe-pictures.ts:34.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1f and M1-1g were not started. Growing the Empty template past 1x1 and adding starter units stay out, as the guide says.
