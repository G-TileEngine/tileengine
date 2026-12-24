# Hand-back step-c2b r1
Step file: docs/maker/steps/step-c2b.md (r1, sha256 e0f88035f242664005b36a18a83473c1173ebe1a9c487bc252e699100985f546, 619 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 634f447b68796393d53bc6aeaef1d74f06bce200 (the C2b kit commit, and origin/main at the cut; parent 0aae876e281db70b60875c5b322024d2304c70a2, docs only)     Head commit: 889cbedc4b482c19ad4e357fd6da2edf3b6c89aa     Tree: 70c26800dc57e7de767d143818d754e9060cc622     Branch: step/c2b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 0aae876e, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `src/runtime/scene/match-link.ts`, `src/types/core-types.ts`, `src/editor`, `tools/play-stage/board.ts`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/export`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the ten trial blobs above).
ℹ tests 1563
ℹ suites 3
ℹ pass 1563
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1563, floor 1563)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 634f447b is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1563.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 634f447b68796393d53bc6aeaef1d74f06bce200` on the clean code tree: step-size: 343 changed lines (+310 -33) against 634f447b: 150-400: normal
Exit 0. Under the 350 target and under the 400 hard cap. Not measured against 0aae876e. That would also count the kit's docs. The new test file ends with a newline, so the count did not jump when it was committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4195, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as C2. No new src module. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was 30ebca5412d505a36f2523ecadde26a26a877378, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
73eed5e1689aad1512566d811bee27a1613944c547d34bf323fd1f40e00696b5  tests/runtime/c2b-combat-demo-visibility.test.ts
Git blob 5544f630267fe23a158b2e4435ff8080d15afa8a, the added-file trial blob in the Files table. The modified files match the trial blobs (chunk-plan.ts c579949, feel.ts e9fe529, index.ts bae1cf9, pixel-ui.ts 20ec7d1, combat-cues.ts 28e5b52, FLOOR 24458d2, c2 test fd63f58, perf-34a f127290, combat-demo.ts fad337a). The new test file has 5 tests. The C2 choreography tests, the scene fence and the stress hash still pass. Hash C is 79fe488d507d076abc9d85e69339e6577b29973a4cce3e7a195260071f056357. Hash L is unchanged. FLOOR 1558 to 1563.

## Helpers & self-review
- Helper 1: a read-only review of the chunk order, the backdrop stage, the scale-1 lanes, the slash arc, the fitted-map shake, and the presentation clock. Result: PASS on all five points. fxGround paints with standing before above at src/runtime/render/chunk-plan.ts:37. The midnight stage is a backdrop at tools/play-stage/combat-demo.ts:94. noteMotion follows flushImpact at tools/play-stage/combat-demo.ts:79. Standing ox and oy are tile pixels at tools/play-stage/combat-demo.ts:91. Pops are scale 1 at src/runtime/render/pixel-ui.ts:55. Badges default to scale 1 with pad 3 and 2 at src/runtime/render/pixel-ui.ts:60. badgeScale is 1 at src/runtime/scene/combat-cues.ts:8. shakeCam returns the moved camera when the map fits at src/runtime/render/feel.ts:61. cueNow is at src/runtime/scene/combat-cues.ts:73. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the ten Files paths. The ten working blobs match the trial blobs. The nine modified files at the kit still have the Files table base prefixes. Step size 343 (+310 -33), exit 0, under the 350 target. The new test ends with a newline. Every added `??` in src and tools has a named const or a call on the right. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1563. The b2s sums file is unchanged. combat-cues.ts has no whole-word hp or damage, no DOM or wall-time call, and no shadowBlur. check:diff findings 0. It changed nothing.
- Self-review: Done means, the visible sprites, the scale-1 lanes, the fitted-map shake, the lunge, recoil and death-hold, the hit-stop freeze, and the slash arc: done. Hit sparks were not added. Default Demo Test and the b2s smoke stay off the preset. match-link.ts and board.ts were not edited. The maker action gate, the save flushes and the persistent stage DOM stay. A live open of preset=combat-demo at 390 by 844 and at 360 by 800, device pixel ratio 3, showed 6 demo-bar buttons, none shorter than 44 px, no horizontal overflow, no page errors, and a board that is not one flat colour, at both sizes. That check was not committed. Acceptance step size 343 (+310 -33), 150-400 normal, under the 350 target and the 400 cap: done. Green 1563/0, floor 1563, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4195, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and the remote gh-pages tip 30ebca54, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows plus this hand-back set, done; G7 343 lines, under 350, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The ten blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `src/runtime/scene/match-link.ts`, `src/types`, `src/editor`, `tools/play-stage/board.ts`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/export`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named consts or calls. The test-file `??` lines are outside Law 12.
Law 13: strikes are capped at 8. Ghosts stay at 8. Afterimages stay at 4 per unit and 16 total. The presentation clock only subtracts held time. It adds no timer. One raf clock.
The scene file uses val and amount. It does not use the fenced words hp or damage, and it has no DOM or wall-time call. No shadowBlur.
The browser path for the b2s smoke and the live phone check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after C2b was started.
