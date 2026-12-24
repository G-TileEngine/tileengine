# Hand-back step-h4a r1
Step file: docs/maker/steps/step-h4a.md (r1, sha256 23ff1fa0264563f4c18f15feeea742111722fdf8863639a460767c7fe96d821b, 538 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 69edbbb25b7b57fed5609a9096ab373fd5aed2f0 (the H4a kit commit, and origin/main at the cut; parent f90b08bc67205e4fdc4e6a9a8e1049fbae9e646f, a docs-only child of the H3b merge)     Head commit: a8b850d64f2a6043eedd1b91a05050ef37e29656     Tree: d9f1888d87b968c454cd5433d028c1cbbc51e1ee     Branch: step/h4a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from f90b08bc, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the seven trial blobs above).
ℹ tests 1585
ℹ suites 8
ℹ pass 1585
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1585, floor 1585)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 69edbbb2 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1585.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 69edbbb25b7b57fed5609a9096ab373fd5aed2f0` on the clean code tree: step-size: 320 changed lines (+304 -16) against 69edbbb2: 150-400: normal
Exit 0. On the guide's 320 target, under the 350 max target and under the 400 hard cap. Not measured against f90b08bc. That would also count the kit's docs. The new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4235, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as H3b. The changed files live under tools/play-stage, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was 07eff41d73a2a161953abb200985a528392bbe6f, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
7910a19670e6ac3c5a7b78bee22b2bc73b6e2b45673cdc89bb8aa7aa7e855a8f  tests/runtime/h4a-roam-pause.test.ts
Git blob b53e24544a9fbbbd796dd5d75050fb98acf7e1c0, the added-file trial blob in the Files table. The modified files match the trial blobs (FLOOR 5882485, combat-demo.ts ef1480f, combat-hud.ts 51cea9a, page.ts d2466ac). The new modules match too (roam-afterglow.ts e30e6df, roam-ui.ts f96c182). The new test file has 4 tests. The H1, H3 and H3b tests still pass. FLOOR 1581 to 1585.

## Helpers & self-review
- Helper 1: a read-only review of the afterglow, the pause sheet, and the Free Roam wiring. Result: PASS. `advancePhase` is at tools/play-stage/roam-afterglow.ts:9. `roamHudView` is at tools/play-stage/roam-afterglow.ts:14. `roamStep` is at tools/play-stage/roam-afterglow.ts:18. `requestStageFullscreen` is at tools/play-stage/roam-afterglow.ts:48. `createRoamUi` is at tools/play-stage/roam-ui.ts:7. `||` opens the sheet and pauses the clock at tools/play-stage/page.ts:284. `END` still starts wave 2 at tools/play-stage/page.ts:340 and does not reset once the final wave is cleared. The phase beat uses `clock.now()` inside the existing driver view at tools/play-stage/page.ts:229 and tools/play-stage/page.ts:351. Roam canvas taps use `clientToStageTile` at tools/play-stage/page.ts:431. `?preset=roam-demo` still returns through the H1 d-pad at tools/play-stage/page.ts:236. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the seven Files paths. The seven working blobs match the trial blobs. The four modified files at the kit still have the Files table base prefixes. Step size 320 (+304 -16), exit 0, on the 320 target. The new files end with a newline. Every added `??` in tools has a named binding or a local on the right. No new `kind ===` in the diff. No ellipsis or play-triangle added under tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1585. The b2s sums file is unchanged. No `shadowBlur`, Gaussian blur, `setTimeout` or `setInterval` in the changed play files or the new test. combat-cues.ts is not in the diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, AREA CLEAR, the Free Roam HUD, the 46 px D-pad, tap-to-move, and the Pause sheet: done. Passage, Interactable, the loot crate and the INTERACT pad were not added. The QTE row is the non-interactive coming-in-Q4 slot. The maker stays on r62. Default Demo Test and the b2s smoke stay off the preset. A live open with no backing-store override, at 360 by 800 device pixel ratio 3 and 390 by 844 device pixel ratio 3, started on `W1/2` with the D-pad hidden, 0 buttons under 44 by 44, 0 overlap and 0 overflow. `||` opened PAUSED with ENTER FULLSCREEN, AUTO-FULLSCREEN ON FIRST TAP: OFF, the QTE slot and RESUME. The three sheet buttons were 48 px tall, 0 overlap and 0 overflow. A rejecting `requestFullscreen()` showed `Fullscreen unavailable in this browser` with 0 page errors. Escape restored the Combat HUD. The HUD box did not move during an IAIDO playback. Real taps cleared wave 1, END showed `W2/2`, and the last hit of wave 2 showed AREA CLEAR then ROAM. The beat from the first seen banner to ROAM was about 760 ms on a 40 ms poll that started after the killing tap, against the 800 ms clock. Free Roam showed HP and ULT with no CTR, the speed control hidden, the deck and orbs at opacity 0, and four 46 by 46 D-pad arms. One east step changed about 49000 stage pixels against an idle delta of about 500. After walking to the west edge, one more west tap changed about 500 pixels, the same as idle. An empty-tile tap also moved the actor. `||` in Free Roam opened and RESUME closed the sheet. `1: IAIDO [A]` then `2: WIRE [TILE]` still queued with Aura 40 and a delta of -20. `readonly=1` locked the deck and left the D-pad hidden. `?preset=roam-demo` showed four 44 px d-pad buttons and no combat HUD. `?frame=vertical` still booted `W1/2` with the D-pad hidden. `readPixels` was 0. That check was not committed. Acceptance step size 320 (+304 -16), 150-400 normal, on the 320 target and under the 400 cap: done. Green 1585/0, floor 1585, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4235, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and the remote gh-pages tip 07eff41d, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 320 lines, on the 320 target, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named bindings or a local.
Law 13: one clock. The AREA CLEAR beat and the Free Roam glide use `clock.now()` inside the existing driver view. No extra timer.
The browser path for the b2s smoke and the live phone check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after H4a was started.
