# Hand-back step-h3b r1
Step file: docs/maker/steps/step-h3b.md (r1 v2, sha256 5c1c5265035526f5275aa2327b7ed700cc11a7f74f2f04acb1b05d35b55fa9ec, 666 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 283995eeba97dfbeb5918b4ab3e6bdde866d1103 (the H3b kit commit, and origin/main at the cut; parent 06762c29fd345c1ddece4d31fe02bcd61c1e83a7, a docs-only child of the H3 merge)     Head commit: 65f3cb357a72a8bf35ce19481ebb28c80d959489     Tree: aac993439426d3f7bdb8e4fb51a334884ce44487     Branch: step/h3b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 06762c29, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the eight trial blobs above).
ℹ tests 1581
ℹ suites 7
ℹ pass 1581
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1581, floor 1581)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 283995ee is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1581.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 283995eeba97dfbeb5918b4ab3e6bdde866d1103` on the clean code tree: step-size: 348 changed lines (+306 -42) against 283995ee: 150-400: normal
Exit 0. Under the 350 target and under the 400 hard cap. Not measured against 06762c29. That would also count the kit's docs. The new test file ends with a newline, so the count did not jump when it was committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4231, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as H3. The changed files live under tools/play-stage, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was 07eff41d73a2a161953abb200985a528392bbe6f, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
b5d58d48c4cd785bd5da928c45a68e9f663bdb3701c4f96d506fa0a286734f62  tests/runtime/h3b-wire-tile-layer.test.ts
Git blob ffeb37c111ae4e52a4d9e28e38d5fe57eece13a0, the added-file trial blob in the Files table. The modified files match the trial blobs (FLOOR 6ad20cc, combat-demo.ts c52864e, combat-hud-model.ts 5714c19, combat-hud.ts 0ca7876, combat-queue.ts 1143c75, page.ts 10ecdcc, stage-frame.ts 1105d57). The new test file has 5 tests. The H1, H2 and H3 tests still pass. FLOOR 1576 to 1581.

## Helpers & self-review
- Helper 1: a read-only review of the tile transform, the wire helpers, the tray, and the canvas tap. Result: PASS. `clientToStageTile` is at tools/play-stage/stage-frame.ts:46. `legalWireTiles`, `pickDefaultWireTile` and `wireBeamTiles` are at tools/play-stage/combat-queue.ts:18, tools/play-stage/combat-queue.ts:22 and tools/play-stage/combat-queue.ts:28. The projected actor tile is excluded at tools/play-stage/page.ts:300. `planWireTrayLayout` is at tools/play-stage/combat-hud-model.ts:57. WIRE opens the layer at tools/play-stage/page.ts:295 instead of firing. `placeWire` is at tools/play-stage/combat-demo.ts:180 and `moveUnit` is at tools/play-stage/combat-demo.ts:190. The canvas tap is at tools/play-stage/page.ts:372. READY still ticks from `clock.now()` inside the existing driver view. Roam still returns after the d-pad. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the eight Files paths. The eight working blobs match the trial blobs. The seven modified files at the kit still have the Files table base prefixes. Step size 348 (+306 -42), exit 0, under the 350 target. The new test ends with a newline. Every added `??` in tools has a named binding, a call, `null`, or `undefined` on the right. No new `kind ===` in the diff. No ellipsis or play-triangle added under tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1581. The b2s sums file is unchanged. No `shadowBlur`, Gaussian blur, `setTimeout` or `setInterval` in the changed play files or the new test. combat-cues.ts is not in the diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, the wire tray above the queue, the default tile off the projected actor, SET WIRE, the refund path, the canvas tile tap, and MOVE: done. The dice QTE was not pulled in. The maker stays on r62. Default Demo Test and the b2s smoke stay off the preset. A live open with no backing-store override, at 360 by 800 device pixel ratio 3, 360 by 800 device pixel ratio 1, and 390 by 844 device pixel ratio 3, showed a board whose backing store equals its CSS size. After `1: IAIDO [A]`, WIRE opened a tray above the queue with 15 visible buttons, all at or above 44 by 44 CSS px, 0 overlap and 0 overflow. The Aura orb was 40 with a delta of -20. An orientation chip changed the stage preview. SET WIRE on the default tile added `2: WIRE [TILE]` and left Aura at 40 with -20. READY left the HUD box unmoved, and after both steps Aura was still 40, not 60. A direct empty-tile tap queued `1: MOVE [1,1]` and READY cleared it, with 0 page errors. `readonly=1` disabled the deck and did not open the tray. Roam showed four 44 px d-pad buttons and no combat HUD. That check was not committed. Acceptance step size 348 (+306 -42), 150-400 normal, under the 350 target and the 400 cap: done. Green 1581/0, floor 1581, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4231, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and the remote gh-pages tip 07eff41d, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 348 lines, under 350, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eight blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named bindings, calls, `null`, or `undefined`.
Law 13: the queue stays capped at 4 and the walk search stays capped at 128 visits. One clock. No extra timer.
The browser path for the b2s smoke and the live phone check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after H3b was started.
