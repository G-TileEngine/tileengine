# Hand-back step-s1 r1
Step file: docs/maker/steps/step-s1.md (r1, sha256 73ca0388b85b3904d3356da8ab4c5268c779b5d24ae3c0682213a3a0e20fb27a, 247 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: d679f052407552424f1a87534acaae0d2d040f69 (the S1 kit commit, and origin/main at the cut; parent 64ec8d91c30f5471af0250423c390c587624e571, docs only, the guide)     Head commit: 3f2b11912dc126357c8dee42ffa4cf4a3505c245     Tree: 654024d8569f57734f46c4ba2e24dbbba316b487     Branch: step/s1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 64ec8d91, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/art`, `src/runtime`, `src/editor`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The only `tools/play-stage` file changed is `looks.ts`. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the six blobs above).
ℹ tests 1541
ℹ suites 0
ℹ pass 1541
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1541, floor 1541)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 572 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD d679f052 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1541.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh d679f052407552424f1a87534acaae0d2d040f69` on the clean code tree: step-size: 110 changed lines (+99 -11) against d679f052: under 150: below the normal band
Exit 0. The count is 110, under the 400 cap. The script's verdict is below the normal band because this sweep is a small step. That is not a rejection (rejection starts over 500). Not measured against 64ec8d91. That would also count the kit's docs. The new test ends with a newline, so the count did not jump when it was committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4187, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
cdeecca6c203bf8897cdc8bed498590a258d0db494b5cc96c5220b3be4dab6a8  tests/tools/s1-sweep-touch-blank.test.ts
Git blob a5cd6366d090b4e720312ea9a1f75341c942d9bd, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 4 tests. The camera default-framing assertions were updated and still pass. FLOOR 1537 to 1541.

## Helpers & self-review
- Helper 1: a read-only review of the 44 px cells, the unpainted ground grid, the banner clearance, the toast rules, and the kept gates. Result: PASS on all five points. MIN_CELL is at tools/maker/camera.ts:4. The wide floor is at tools/maker/camera.ts:8. The ground border is at tools/play-stage/looks.ts:72. The banner right margin is at tools/maker/app.css:216 and the first-child top margin stays at tools/maker/app.css:84. The toast rules are at tools/maker/app.css:55 and tools/maker/app.css:217 through tools/maker/app.css:219. The action gate is at tools/maker/home.ts:55, saveStage is at tools/maker/home.ts:280, and patchStage stays at tools/maker/home.ts:95. Play stays aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the six Files paths. The six blobs match the Files table. Step size 110 (+99 -11), exit 0, under the 400 cap. The new test ends with a newline. Zero added `??` in src or tools. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal under tools/maker outside tokens.css. The 0x364863 literal is only in tools/play-stage/looks.ts, which is the guide's own reference. tests/FLOOR is 1541. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, 44 px Blank cells, the 48 px centred Demo, the unpainted floor grid, the banner clearance, and the three toast clearances: done. The persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 110 (+99 -11), exit 0, under the 400 cap: done. Green 1541/0, floor 1541, tools tsc 0, depcruise 0 (202 modules, 572 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4187, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 110 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The six blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/art`, `src/runtime`, `src/editor`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. Sweep S2 was not started. No schema or version change.
Law 12: no new `??` in tools. The one test-file `??` is outside Law 12.
Law 13: the ground border writes into the one existing strip buffer. defaultCamera returns one camera. Nothing retained grows with frames.
The step is 110 lines, below the normal band and under the 400 cap. That is the guide's own small sweep, not a split and not a reason to add work.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Sweep S2 was not started.
