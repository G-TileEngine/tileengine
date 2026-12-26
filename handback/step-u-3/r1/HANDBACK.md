# Hand-back step-u-3 r1
Step file: docs/maker/steps/step-u-3.md (sha256 87f5b1bbf1231544f8c657a29c61265f45c43b6166b59dbd320cbed4a37aa1b0, 553 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: d3a5030848f15f4fb1f48c46899d0e1e66577172 (the U-3 r1 kit commit, and origin/main at the cut; parent 5cf614a247f62117937aa24e6940090877c321be, a docs-only child of the U-2a merge)     Head commit: 7973a59f02eeb3d0d2b7084e0529a6cae22faef4     Tree: 0f9885761308c1417d7057bf630cec828a9ebbcc     Branch: step/u-3-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 5cf614a, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. The 7 goal tiles stay deferred to U-2b. Phase 1c and Wave 1 art tools were not started.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the seven trial blobs above).
ℹ tests 1620
ℹ suites 9
ℹ pass 1620
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1620, floor 1620)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD d3a50308 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1620.
`node --test tests/editor/u3-ability-details.test.ts tests/editor/u2a-abilities-picker.test.ts tests/editor/u1b-unit-art-preview.test.ts tests/editor/u1a-unit-sheet.test.ts tests/editor/ability-panel.test.ts tests/editor/effects-10c.test.ts tests/editor/effects-10d.test.ts tests/tools/f1-look-kit.test.ts`: tests 33, pass 33, fail 0. The U-3 file is 4 of those. The same 33 also passed inside that green run.

## Step size
`bash scripts/step-size.sh d3a5030848f15f4fb1f48c46899d0e1e66577172` on the clean code tree: step-size: 351 changed lines (+323 -28) against d3a50308: 150-400: normal
Exit 0. This is the guide's trial size. It is 1 over the 350 target and under the 400 hard cap. The guide's Decisions line keeps this 351. The script's own band is 150-400 normal, so it exits 0.
`bash scripts/step-size.sh 5cf614a247f62117937aa24e6940090877c321be` prints step-size: 998 changed lines (+970 -28) against 5cf614a2: over 500: rejected (split the step), exit 1. The extra 647 lines are the two kit docs this step did not author (the guide 553, the kit review 94). 351 + 647 = 998, and +323 + 647 = +970. The product diff is the 351. All seven files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4297, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A live headless check of a fresh Demo project, at 360x800 and 390x844, both DPR 3, opened Archer's Basic Attack and Line Shot. Each was one non-nested `ability-detail` sheet. The preview canvas was `pixelated`. Basic Attack labelled `Default effect`. Line Shot labelled `Archer spark`. Both had 12 static effect cards and a Built-in heading, and no Coming soon. The reach grid was 49 cells with the caster at index 24, class `me`. Reach pills measured 74x48 and 82x48. Tapping `1 tile` set that pill, dropped the lit cells from 12 to 4, and showed `Changed · Undo`. Undo restored 3 tiles and 12 lit cells. Back returned to the Unit sheet with Abilities selected. Hittable buttons were at least 44x44, overlap 0, horizontal overflow 0, and console and page errors were 0. That run was not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as U-2a. The changed files live under tools/maker and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
7abe0454f6e3960849d47a658baa929f76b3d38adcc3d15eef7267e74e78f3c6  tests/editor/u3-ability-details.test.ts
774f10150fecb9d2ad8880fbbd3a1358309b7e4dbd7f64e6189baf599ae63f75  tools/maker/ability-panel.ts
d0c1e3889a0c7de1441f2c1ee0922e62a65f2880b4ce61c925086db8301b2726  tools/maker/unit-diagram.ts
Git blobs match the Files table: tests/FLOOR c7720795b1cfdeefc037a04d7be0e6654264d983, the U-3 test 41fd40a80ec1fe2beeed1243c296cd77b03b4258, ability-panel.ts 0d5d32b1fec412f5ef756015e7bf2635c039a0fd, app.css 9a6a1abd744592e30ff863b44239babe24d8e42b, studio.ts 1b3d485b27bc223519dc9618a46fac73f1d339b7, unit-diagram.ts 73a5a09cfb6eeddc13388a61fef573f1c439666d, units.ts 867edafc65f3728e269a6be7e7807fd062e94bb8. The new file has 4 tests. FLOOR 1616 to 1620.

## Helpers & self-review
- Helper 1: a read-only review of the Ability Details sheet, the full-bleed preview, the Reach pills and 7x7 grid, the static effect cards, and the kept U-1a, U-1b and U-2a behaviour. Result: PASS. `abilityIsOpen` and `abilitySheet` are at tools/maker/ability-panel.ts:131 and tools/maker/ability-panel.ts:145. `unitPage` returns the sheet at tools/maker/units.ts:223. The scroll key reads `data-ability` before `data-tab` at tools/maker/studio.ts:71. The hero reuses `previewBox` at tools/maker/ability-panel.ts:110. The empty banner is at tools/maker/ability-panel.ts:102. Reach pills are at tools/maker/ability-panel.ts:84. The caster mark is at tools/maker/unit-diagram.ts:53. Effect cards are `button.pick[data-fx-card]` at tools/maker/ability-panel.ts:98. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:307, and patchStage is at tools/maker/grid-patch.ts:105. Play still carries aria-label Test at tools/maker/chrome.ts:44. The U-2a hidden rule is still at tools/maker/app.css:278. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The seven working blobs match the Files table exactly. The kit blobs of the six existing files are still the diff index prefixes. Step size against the kit is 351 (+323 -28), exit 0. Step size against 5cf614a is 998 because of the kit docs. New `??` rights are named consts (`REACH_MIN`, `REACH_RANGE_MAX`, `REACH_CROSS_MAX`, `DEFAULT_FX_LABEL`, `DEFAULT_REACH_MODE`, `EMPTY_KEY`, `NO_ATTR`) or a name expression. No new `kind ===`. No ellipsis or play-triangle on an added line. No raw colour in the CSS diff. tests/FLOOR is 1620. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the single Ability Details sheet, the full-bleed preview, the Reach pills and 7x7 grid, and the static effect cards: done. 4/4 U-3 tests pass, and 33/33 with the named U-1, U-2, ability-panel, effects and F1 files. Acceptance step size 351 (+323 -28), 150-400 normal, 1 over the 350 target and under the 400 cap, matching the guide's own trial: done. Green 1620/0, floor 1620, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4297, HUD 0 px differ outside the board: done. Live 360x800 and 390x844 at DPR 3 for Basic Attack and Line Shot: one non-nested studio, pixelated preview, 49 cells with the caster at index 24, pills at least 44x44, Undo restores the grid, Back returns to Abilities, overlap 0, overflow 0, 0 errors: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 351 product lines, under the 400 cap and the guide's kept trial, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. No raw colour outside tokens.css. No new literal ellipsis or play-triangle. The three prose ellipses already on the base (`tools/maker/home.ts:166`, `tools/maker/effects.ts:55`, `tools/maker/build-sheet.ts:5`) were not rewritten. No new `kind ===`.
The step-size command named in the guide, run against 5cf614a, counts the kit docs as well as this step. The product count against the kit commit is the trial's 351. That is why the hand-back quotes both lines. 351 is the size the guide's Decisions line keeps. It was not trimmed, because trimming it would change a guide blob.
Law 12: the new `??` rights are named consts, or a saved-name then built-in-name expression. The test file's one `??` uses `EMPTY_UNIT`.
Law 13: the preview reuses `previewBox`, `previewValues` and `mountPreview`. No second renderer and no timer.
The browser path for the b2s smoke and the live Maker check is how this machine runs Chromium. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after U-3 was started. The 7 goal tiles stay for U-2b. This is the last Phase 1b Maker slice in the guide.
