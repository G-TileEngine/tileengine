# Hand-back step-c2 r1
Step file: docs/maker/steps/step-c2.md (r1, sha256 91e7023817d61f3a0181924d278a5ddeae317fa5319f94cac7c64e7aaf1a7e51, 581 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: f6206197a9cc0c00823f754a32c9ef823abd4b62 (the C2 kit commit, and origin/main at the cut; parent 6419438a8765bc319f4f0fffd6c35413a9d36afd, docs only)     Head commit: 94150bf2b394bc088a4a05b356a4dbed6b56bb5e     Tree: 490089ca87dd1be411ea7eb83a5aa75a53cdb145     Branch: step/c2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 6419438a, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight working blobs match the reference diff's new index hashes. The Files table lists the base blob for a modified file and the trial blob for an added file, which is the guide's own wording. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `src/types/core-types.ts`, `src/editor`, `tools/play-stage/board.ts`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/export`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the eight blobs above).
ℹ tests 1558
ℹ suites 2
ℹ pass 1558
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1558, floor 1558)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD f6206197 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1558.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh f6206197a9cc0c00823f754a32c9ef823abd4b62` on the clean code tree: step-size: 346 changed lines (+326 -20) against f6206197: 150-400: normal
Exit 0. Under the 400 cap. Not measured against 6419438a. That would also count the kit's docs. Both new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4193, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as C1. The new preset lives under tools/play-stage, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
0a1eed7f63c3a62c57bcc769b63fa2f5938d95d3107c523e5d001570563d9b90  tests/runtime/c2-tactical-choreography.test.ts
957f96a3764fc4d0eb8500bf7a7114870299a05ba22b5441e3b2bd205d1b8697  tools/play-stage/combat-demo.ts
Git blobs 5bf18641e023226fdbf8c8a7ee8162e1644a3ed5 and 39232ddd0384a10a92adab7180381978098c4079, the added-file trial blobs in the Files table. The modified files match the reference diff's new index hashes (feel.ts 619231c, index.ts 899441c, pixel-ui.ts 22ce6f3, combat-cues.ts 487e507, FLOOR 9cb032d, page.ts de95584). The new test file has 5 tests. The C1 cue tests and the scene fence still pass. FLOOR 1553 to 1558.

## Helpers & self-review
- Helper 1: a read-only review of the crit hit-stop, the diagonal shake, the midnight bakes, the ink flash and afterimage caps, the stage clamp, and the Combat Demo wiring. Result: PASS on all five points. stopCritMaxMs and inkFlashMs are at src/runtime/render/feel.ts:4. The diag branch is at src/runtime/render/feel.ts:54. The bakes are at src/runtime/render/pixel-ui.ts:109, src/runtime/render/pixel-ui.ts:114, src/runtime/render/pixel-ui.ts:120 and src/runtime/render/pixel-ui.ts:128, re-exported at src/runtime/render/index.ts:24. spawnAfterimages is at src/runtime/scene/combat-cues.ts:94. The stage clamp and the scale-1 badge id are at src/runtime/scene/combat-cues.ts:173. The default path passes the real map and rain false at tools/play-stage/page.ts:109. The preset starts only for preset=combat-demo at tools/play-stage/page.ts:232. The six buttons are at least 44 px at tools/play-stage/page.ts:225. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the eight Files paths. The eight working blobs match the reference diff. The six modified files at the kit still have the Files table base prefixes. Step size 346 (+326 -20), exit 0, 150-400 normal. Both new files end with a newline. Every added `??` in src and tools has a named const or a call on the right. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1558. The b2s sums file is unchanged. combat-cues.ts has no whole-word hp or damage and no DOM or wall-time call. check:diff findings 0. It changed nothing.
- Self-review: Done means, the 320 ms crit cap, the 90 ms ink flash, the diag shake, the midnight stage, the afterimage caps, the stage clamp, the scale-1 EXECUTION badge, and the data-only Combat Demo: done. Default Demo Test and the b2s smoke stay off the preset. match-link.ts and board.ts were not edited. The maker action gate, the save flushes and the persistent stage DOM stay. Acceptance step size 346 (+326 -20), 150-400 normal, under the 400 cap: done. Green 1558/0, floor 1558, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4193, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 346 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eight blobs match the reference diff. The Files table's modified-file blobs are the blobs at the kit, as the guide says. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `src/types`, `src/editor`, `tools/play-stage/board.ts`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/export`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named consts or calls. The one test-file `??` is outside Law 12.
Law 13: afterimages are capped at 4 per unit and 16 total. Impacts, pops and death-hold ghosts stay at 8. The pixel cache stays at 64. The demo clock is the one raf driver. No extra timer.
The scene file uses val and amount. It does not use the fenced words hp or damage, and it has no DOM or wall-time call.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after C2 was started.
