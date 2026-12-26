# Hand-back step-u-1b r1
Step file: docs/maker/steps/step-u-1b.md (sha256 90c26f58aa729d95653898675f897f2295cde4f3a7d45e12af45592707e03f9a, 356 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 066e1be3445101d30f439dc651b12491a8adcb47 (the U-1b r1 kit commit, and origin/main at the cut; parent 0976690f8cf490986fe2a7764d2bfc9b3363ce39, a docs-only child of the U-1a merge)     Head commit: d3c6ef17743e211861e34c134e014629e68cf789     Tree: 95663cc747b7c6ace2a6214338e965f2587317fa     Branch: step/u-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 0976690, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The five working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 5 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Abilities cards, the picker search, Ability details and the 7x7 grid stay deferred.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the five trial blobs above).
ℹ tests 1612
ℹ suites 9
ℹ pass 1612
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1612, floor 1612)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 066e1be3 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1612.
`node --test tests/editor/u1b-unit-art-preview.test.ts tests/editor/u1a-unit-sheet.test.ts`: tests 7, pass 7, fail 0. The U-1b file is 3 of those. The same 7 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 066e1be3445101d30f439dc651b12491a8adcb47` on the clean code tree: step-size: 211 changed lines (+202 -9) against 066e1be3: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 0976690f8cf490986fe2a7764d2bfc9b3363ce39` prints step-size: 655 changed lines (+646 -9) against 0976690f: over 500: rejected (split the step), exit 1. The extra 444 lines are the two kit docs this step did not author (the guide 356, the kit review 88). 211 + 444 = 655. The product diff is the 211. All five files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4287, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A live headless check of a fresh Demo project, at 360x800 and 390x844, both DPR 3, opened Knight (linked sprite) and Crate (`sprite` null). The Preview-on-stage card was visible with Abilities selected. The three tabs measured 93x48 at 360 and 103x48 at 390. Hittable on-screen buttons were at least 44x44, overlap 0, horizontal overflow 0, exactly one `section.sheet.studio` and it was not nested, and console and page errors were 0. The Art panel had 0 buttons. Crate's Art tab showed the default-token line and no null word. No broken image. That run was not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as U-1a. The changed files live under tools/maker and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
e2476e4016eae2bdc76e5c1e0737729d6acfbfea2414209ea7acadc319bda4d9  tests/editor/u1b-unit-art-preview.test.ts
32f6769fb4e4bddb122aef4c96826b45625c910d7cdd94c8ea75f26ebfb207b5  tools/maker/units.ts
Git blobs match the Files table: tests/FLOOR 9e8e0f451d44d01535e304511decfecffc543136, the U-1a test f2196dfded7d73c32f318055afa9128b12d067dd, the U-1b test ff0eeb494712b41b3432215c2ff686f3d3c2319b, app.css 99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe, units.ts 12a2b9112db6a5600483cc2c5ad74e008555575d. The new file has 3 tests. FLOOR 1609 to 1612.

## Helpers & self-review
- Helper 1: a read-only review of the Preview-on-stage card, the Art tab, and the kept U-1a behaviour. Result: PASS. The card sits between the header and the tabs at tools/maker/units.ts:233. `NO_SPRITE` and `FLOOR_TYPE` are at tools/maker/units.ts:127 and tools/maker/units.ts:128. The Art tab is at tools/maker/units.ts:230, and the tab switch is at tools/maker/units.ts:282, before the read-only guard at tools/maker/units.ts:292. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:303, patchStage is at tools/maker/grid-patch.ts:105, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The five working blobs match the Files table exactly. The kit blobs of the four existing files are still the diff index prefixes. Step size against the kit is 211 (+202 -9), exit 0. Step size against 0976690 is 655 because of the kit docs. No new `??`. No new `kind ===`. No ellipsis or play-triangle added under tools/maker. The new CSS uses tokens only. tests/FLOOR is 1612. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the Preview-on-stage card, the read-only Art tab, and the null-sprite fallback: done. 3/3 U-1b tests pass, and 7/7 with the updated U-1a file. Acceptance step size 211 (+202 -9), 150-400 normal, under the 350 target and the 400 cap: done. Green 1612/0, floor 1612, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4287, HUD 0 px differ outside the board: done. Live 360x800 and 390x844 at DPR 3 for Knight and Crate: tabs at least 44x44, overlap 0, overflow 0, Art has 0 buttons, one non-nested studio, 0 errors: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the five Files rows plus this hand-back set, done; G7 211 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The five blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. No raw colour outside tokens.css. The swatch uses `background-color: transparent`, which is the guide's own keyword, not a hex or an rgb value. No literal ellipsis or play-triangle. No new `kind ===`.
The step-size command named in the guide, run against 0976690, counts the kit docs as well as this step. The product count against the kit commit is the trial's 211. That is why the hand-back quotes both lines.
Law 12: this step adds no `??`.
Law 13: no timer and no extra retained copy. The preview reuses `chipPicture` and `artPicture`.
The browser path for the b2s smoke and the live Maker check is how this machine runs Chromium. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after U-1b was started. Abilities cards and picker search stay for U-2a. Ability details and the 7x7 grid stay for U-3.
