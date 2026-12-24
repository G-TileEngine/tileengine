# Hand-back step-h1 r1
Step file: docs/maker/steps/step-h1.md (r1, sha256 336b23fc0dd691a60e8a615e45a5341150afbf500f3f983b457a7614c071e6b7, 632 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 34d5c949afaa3faa78af288b8859a42b031bbda4 (the H1 kit commit, and origin/main at the cut; parent f77df1607db229b1fa98626d81c0aa2dd6f2e09d, a docs-only child of db6d264cc0a5f034aaf478ef8a8e294609d875bb)     Head commit: 30fc0c5e99e156cdebc1e0091f03950c087556eb     Tree: 21e2d07639596a4d87d2a1d4c7dc0f8190fc192b     Branch: step/h1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from db6d264c, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `tools/maker`, `src/editor`, `tools/export`, `src/types/core-types.ts`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the ten trial blobs above).
ℹ tests 1568
ℹ suites 4
ℹ pass 1568
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1568, floor 1568)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 34d5c949 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1568.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 34d5c949afaa3faa78af288b8859a42b031bbda4` on the clean code tree: step-size: 347 changed lines (+317 -30) against 34d5c949: 150-400: normal
Exit 0. Under the 350 target and under the 400 hard cap. Not measured against db6d264. That would also count the kit's docs. The three new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4199, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as C2b. The new files live under tools/play-stage, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was bc290c3696fd398fc2a419eccf85c80a9e70e62c, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
0605f7de3224763c4cba5bc659bcc37ea0848fa4bb034fd1fceb2f838c8d41a0  tests/runtime/h1-stage-framing.test.ts
9e96fd069f36cec04104e6168fe22ce5226f8cc2c09252b2575f78421f652987  tools/play-stage/dpad.ts
95b0518f16d859df0bec03d5254681a0914964cab74d914c40f8fa22c36bd0eb  tools/play-stage/stage-frame.ts
Git blobs 1b1a061c7304e22177595f7feaeb7c81a9b25fdc, 690fdd4b9540ba4fcb7bee52d97dc5629e4d05d5 and 16dab6f04b73b0a1b66250235255eb1afbd4ccc1, the added-file trial blobs in the Files table. The modified files match the trial blobs (index.ts 6aec50f, pixel-ui.ts 600b1ec, FLOOR 1c631e1, c2 test 8f15baa, c2b test ed60919, combat-demo.ts 0880b12, page.ts 68ea628). The new test file has 5 tests. The C2 and C2b tests and the scene fence still pass. FLOOR 1563 to 1568.

## Helpers & self-review
- Helper 1: a read-only review of the frame math, the 32 px tiles, the eaves and roof, and the roam-only D-pad. Result: the D-pad and the untouched-scope points PASS. planStageFrame is at tools/play-stage/stage-frame.ts:6, minArtW 176 at tools/play-stage/stage-frame.ts:2, and the camera clamp at tools/play-stage/stage-frame.ts:13. The idle units and the execution dash are at tools/play-stage/combat-demo.ts:9 and tools/play-stage/combat-demo.ts:20. The D-pad mounts only in roam mode at tools/play-stage/page.ts:227 and only when the match is not a contest at tools/play-stage/page.ts:155. Combat omits it at tools/play-stage/page.ts:259. Two notes are the guide's own reference, not a rewrite: an explicit corridor preference stays corridor even on an ultra-tall view (tools/play-stage/stage-frame.ts:10), and the post-beat focus is taken before the impact clears the target (tools/play-stage/combat-demo.ts:87). The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the ten Files paths. The ten working blobs match the trial blobs. The seven modified files at the kit still have the Files table base prefixes. Step size 347 (+317 -30), exit 0, under the 350 target. The three new files end with a newline. Every added `??` in src and tools has a named expression or a call on the right. No new `kind ===` and no `⋯` or `▶` in tools/maker. The East glyph is only in tools/play-stage/stage-frame.ts, which is the guide's own d-pad list. No new colour literal under tools/maker. tests/FLOOR is 1568. The b2s sums file is unchanged. combat-cues.ts has no whole-word hp or damage, no DOM or wall-time call, and the changed files have no shadowBlur. check:diff findings 0. It changed nothing.
- Self-review: Done means, 32 px tiles, integer scale, corridor bleed, cached eaves and roof, the vertical fallback, and the roam-only D-pad: done. H2 and H3 were not pulled in. The maker stays on r62. Default Demo Test and the b2s smoke stay off the preset. A live open with no backing-store override, at 360 by 800 device pixel ratio 3, 360 by 800 device pixel ratio 1, and 390 by 844 device pixel ratio 3, showed a board whose backing store equals its CSS size. Combat had 6 demo-bar buttons at 44 px, no roam d-pad, no overflow and no page errors. Roam showed four 44 px d-pad buttons, and an East tap changed the picture, including at 360 by 800. The vertical frame query showed no d-pad, the same six buttons, no overflow and no page errors. That check was not committed. Acceptance step size 347 (+317 -30), 150-400 normal, under the 350 target and the 400 cap: done. Green 1568/0, floor 1568, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4199, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and the remote gh-pages tip bc290c36, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows plus this hand-back set, done; G7 347 lines, under 350, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The ten blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are a named expression and calls.
Law 13: the eaves and roof cache is capped at 4. One raf clock. No extra timer.
The two notes in the helper review are the reference diff itself. They were not rewritten, because a rewrite would change the trial blobs.
The browser path for the b2s smoke and the live phone check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after H1 was started.
