# Hand-back step-s2 r1
Step file: docs/maker/steps/step-s2.md (r1, sha256 14dec2d7cd00b42d2d20d75a010a7ae2c56f815ce9699c28ddf83bee81be9acd, 982 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: a2782fea84bc63413cafefb6ab45f92a96190c0b (the S2 kit commit, and origin/main at the cut; parent 312c35ccbe00a0a1a5a71e03488620924467ae41, docs only; that parent sits on 7c8a9d87dd651e60b0976f8e647be5eb6f9420c9, also docs only)     Head commit: 44255c1c9fae20bcb5ce0e891a49ba67a4db5a75     Tree: 8f5931525fdc39a9dc03f7f20810e01dbc9fcd0d     Branch: step/s2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 7c8a9d87, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The thirty-two blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 32 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/art`, `src/runtime`, `src/types/core-types.ts`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The only `src` files changed are `src/editor/rules/levels.ts`, `src/rules/session/links.ts` and `src/rules/turns/bot-ability-priority.ts`. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the thirty-two blobs above).
ℹ tests 1549
ℹ suites 0
ℹ pass 1549
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1549, floor 1549)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 572 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD a2782fea is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1549.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh a2782fea84bc63413cafefb6ab45f92a96190c0b` on the clean code tree: step-size: 355 changed lines (+256 -99) against a2782fea: 150-400: normal
Exit 0. Under the 400 cap. Not measured against 7c8a9d87. That would also count the kit's docs. Both new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4189, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 202 modules, 572 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
0946187226892303c9b91d639a6c6c517f2c619581908c97868dd2aa41dc147d  tests/tools/s2-sweep-labels-cleanup.test.ts
67c6da25e4a9a73d86b12d370952c98914f2675563bf70bf657de5e85a44654d  tools/maker/html.ts
Git blobs 6a8b4567a839d94089d785c0d26e10427322bf2a and 72baaf2a05ef871639faee05f9c225f8f39dc4b1, the Files table. The step file pins those blobs, not a separate tests sha256 table. The new test file has 8 tests. The four updated assertions still pass. FLOOR 1541 to 1549.

## Helpers & self-review
- Helper 1: a read-only review of the friendly names, the lighting label, the Blocks split, the slider toast, the CSS polish, the unused-export cleanup, the shared esc, the pointer loop, and the kept gates. Result: PASS on all seven points. friendlyName is applied at tools/maker/stage.ts:207. The lighting label is at tools/maker/rail.ts:57 and the heading is at tools/maker/rail.ts:65. blockBusyAt is at tools/maker/stage.ts:214. The radial refusal closes the wheel at tools/maker/stage.ts:673. Demo house-1 blocks at data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json:178 and fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json:145. syncToast is at tools/maker/home.ts:134 and the slider path calls it at tools/maker/home.ts:384. POINTER_EVENTS is at tools/maker/home.ts:745. esc is at tools/maker/html.ts:4. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. S1 MIN_CELL stays at tools/maker/camera.ts:4 and the banner margin stays at tools/maker/app.css:216. Play stays aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the thirty-two Files paths. The thirty-two blobs match the Files table. Step size 355 (+256 -99), exit 0, 150-400 normal. Both new files end with a newline. The three added `??` in tools use the named consts NO_NAME and ONE_CELL. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal under tools/maker outside tokens.css. tests/FLOOR is 1549. The b2s sums file is unchanged. The src edits are only the three unused-export files. check:diff findings 0. It changed nothing.
- Self-review: Done means, friendly object names, the live lighting label, Blocks on a wall, the Demo house block, the plain-English refusal, the slider toast, the stage-row gap, the Play triangle nudge, the dead CSS, the unused exports, the shared esc, and the one pointer loop: done. The persistent stage DOM, MakerCommand Undo/Redo, the action gate, the save flushes and the S1 fixes stay. Acceptance step size 355 (+256 -99), 150-400 normal, under the 400 cap: done. Green 1549/0, floor 1549, tools tsc 0, depcruise 0 (202 modules, 572 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4189, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the thirty-two Files rows plus this hand-back set, done; G7 355 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The thirty-two blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/art`, `src/runtime`, `src/types/core-types.ts`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. P2-5 and P2-9 part 1 stay in the pinned core-types file and were not started. No schema or version change.
Law 12: no new bare literal to the right of `??` in tools. The added rights are NO_NAME and ONE_CELL. The test-file `??` is outside Law 12.
Law 13: friendlyName and esc allocate one string per label. syncToast replaces one toast node. The pointer loop registers a fixed four events. Nothing retained grows with frames.
P2-9 part 2 needed no GL or page edit. The one-time CPU alpha read stays.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after S2 was started.
