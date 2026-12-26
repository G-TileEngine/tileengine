# Hand-back step-u-1a r1
Step file: docs/maker/steps/step-u-1a.md (sha256 990137f5209dfad97662b9db7fc2361ea7eab99632d5d8c07065ad26b1a1b6d1, 578 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 0b7f15a7d19f3cf817c967b77f4df2641bee7d3e (the U-1a r1 kit commit, and origin/main at the cut; parent 42ec10763c51d5d2c81cdeed61d4363075c0a3ec, a docs-only child of the H4c merge)     Head commit: 0cf14c2cb28f87adbfd183fbb1286185a9bbb844     Tree: 557ac146717be5b2f89e62f339796a5e89d957f9     Branch: step/u-1a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 42ec107, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Art tab, Preview-on-stage, Abilities cards, the picker search, Ability details and the 7x7 grid stay deferred.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the six trial blobs above).
ℹ tests 1609
ℹ suites 9
ℹ pass 1609
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1609, floor 1609)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 0b7f15a7 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1609.
`node --test tests/editor/u1a-unit-sheet.test.ts`: tests 4, pass 4, fail 0. The same 4 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 0b7f15a7d19f3cf817c967b77f4df2641bee7d3e` on the clean code tree: step-size: 341 changed lines (+304 -37) against 0b7f15a7: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 42ec10763c51d5d2c81cdeed61d4363075c0a3ec` prints step-size: 1004 changed lines (+967 -37) against 42ec1076: over 500: rejected (split the step), exit 1. The extra 663 lines are the two kit docs this step did not author (the guide 578, the kit review 85). 341 + 663 = 1004. The product diff is the 341. All six files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4279, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A live headless check of a fresh Demo project, at 360x800 and 390x844, both DPR 3, opened the Units list, the unit menu (Edit above Delete), the Unit sheet on Abilities and on Stats, and the Changed Undo toast after a stat edit. On each screen the hittable on-screen buttons were at least 44x44, overlap 0, horizontal overflow 0, exactly one `section.sheet.studio` and it was not nested, and console and page errors were 0. That run was not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as H4c. The changed files live under tools/maker and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
25e340bfd5b5f983655c9913e6fe050a7b4851f33b7abac0d9a8e067eadf6284  tests/editor/u1a-unit-sheet.test.ts
fb9a3e4776fa521cd199f9718dd041c0bd10b5d494f29469fbb6de938cab8e8a  tools/maker/units.ts
Git blobs match the Files table: tests/FLOOR bc53f50fc41001b15824b185907439c81465770d, the test 11822d6828884290c5e27beff5ea877766a8ce33, app.css d7af626ec66a826075dbb996e2bf6a3d8983616b, home.ts 699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b, studio.ts 598139b390291790c5679eceab524a818b2c9fa9, units.ts b5285ab34af47bac607d62ec17b92fb033a9408a. The new file has 4 tests. FLOOR 1605 to 1609.

## Helpers & self-review
- Helper 1: a read-only review of the Units list, the toast, the Unit sheet and the scroll helpers. Result: PASS. The whole-card tap is at tools/maker/units.ts:127. The menu puts Edit above Delete at tools/maker/units.ts:143. The toast swipe threshold is at tools/maker/studio.ts:59. The scroll helpers are at tools/maker/studio.ts:61. The action gate is at tools/maker/home.ts:54, patchStage is at tools/maker/home.ts:94, saveStage is at tools/maker/home.ts:303, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The six working blobs match the Files table exactly. The kit blobs of the five existing files are still the diff index prefixes. Step size against the kit is 341 (+304 -37), exit 0. Step size against 42ec107 is 1004 because of the kit docs. Every new `??` has `null` or a named binding on the right. No new `kind ===`. No ellipsis or play-triangle added under tools/maker. The new CSS uses tokens only. tests/FLOOR is 1609. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval` in the diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, whole-card tap, Edit above Delete, the bottom toast, Abilities and Stats, inline reset through MakerCommand, and scroll preservation: done. 4/4 unit tests pass. Acceptance step size 341 (+304 -37), 150-400 normal, under the 350 target and the 400 cap: done. Green 1609/0, floor 1609, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4279, HUD 0 px differ outside the board: done. Live 360x800 and 390x844 at DPR 3: hittable buttons at least 44x44, overlap 0, overflow 0, one non-nested studio, 0 errors: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 341 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The six blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. No raw colour outside tokens.css. No literal ellipsis or play-triangle. No new `kind ===`.
The step-size command named in the guide, run against 42ec107, counts the kit docs as well as this step. The product count against the kit commit is the trial's 341. That is why the hand-back quotes both lines.
Law 12: new `??` rights are `null` or named bindings.
Law 13: no timer and no extra retained copy. Scroll snapshots are one key per open studio.
The browser path for the b2s smoke and the live Maker check is how this machine runs Chromium. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after U-1a was started. Art tab and Preview-on-stage stay for U-1b. Abilities cards and picker search stay for U-2a. Ability details and the 7x7 grid stay for U-3.
