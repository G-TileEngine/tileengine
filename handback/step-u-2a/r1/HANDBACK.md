# Hand-back step-u-2a r1
Step file: docs/maker/steps/step-u-2a.md (sha256 3f187cb4b0d0c1459c1eb917a96909a2563f6d11bb7cebebf258ecd2a95ae924, 604 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 068d4e6f48f24ebee1caf9e2db59054dee858e65 (the U-2a r1 v2 kit commit, and origin/main at the cut; parent 95d03c66e443390d3a77f998c93deb6a572a9102, a docs-only child of the U-1b merge)     Head commit: 60798e0423f724468b850760142a6bdfa3906c98     Tree: 58fc8b1c0a209675e339aedd4d7384644d324da5     Branch: step/u-2a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 95d03c66, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. The 7 goal tiles stay deferred to U-2b. Ability details, Reach pills, the 7x7 grid, the full-bleed effect preview and the static effect cards stay deferred to U-3.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the eight trial blobs above).
ℹ tests 1616
ℹ suites 9
ℹ pass 1616
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1616, floor 1616)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 068d4e6f is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1616.
`node --test tests/editor/u2a-abilities-picker.test.ts tests/editor/u1b-unit-art-preview.test.ts tests/editor/u1a-unit-sheet.test.ts tests/tools/f5-abilities-effects.test.ts tests/tools/f2b-my-games.test.ts`: tests 20, pass 20, fail 0. The U-2a file is 4 of those. The same 20 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 068d4e6f48f24ebee1caf9e2db59054dee858e65` on the clean code tree: step-size: 326 changed lines (+288 -38) against 068d4e6f: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 95d03c66e443390d3a77f998c93deb6a572a9102` prints step-size: 1130 changed lines (+1092 -38) against 95d03c66: over 500: rejected (split the step), exit 1. The extra 804 lines are the three kit docs this step did not author (the guide 604, the kit review 109, the v2 kit review 91). 326 + 804 = 1130, and +288 + 804 = +1092. The product diff is the 326. All eight files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4291, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A live headless check of a fresh Demo project, at 360x800 and 390x844, both DPR 3. Archer opened on Abilities with 2 cards, Remove at 47x44, the Add foot, one `section.sheet.studio`, overlap 0, overflow 0, and no button under 44. Query `zzzzzz` left both picker cards at `display: none` with no bounding box and showed only the empty line. Query `LiNe` showed only Line Shot and hid the other card; the empty line was `display: none`. The picker was one non-nested `ability-picker` sheet and the search box was 48 px tall. Knight showed `No abilities yet. Add one below.` Adding Line Shot returned to Abilities, marked the new card, and showed `Changed · Undo`. Undo cleared the card and the toast. The Art tab still opened. Console and page errors were 0 at both sizes. That run was not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as U-1b. The changed files live under tools/maker and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
f691c51f96fe744ec53c6bb47212efd0d8d638606323f82fc6bb2341975807c3  tests/editor/u2a-abilities-picker.test.ts
d54ad4f4da87a379b68f49febcb5a57ccaaa92dbc5a92bdf45b11e60774d5f87  tools/maker/units.ts
844ed4c8258430ec3890b41d1ea3e839c387d3d5d7073f9c29652735464cfeb7  tools/maker/ability-panel.ts
Git blobs match the Files table: tests/FLOOR eff9e161f00715d3eca588184ebb26b2d5dcc19a, the U-2a test 6e9ab1b45efbbbf1dc2cd5c280b3468c54c698e6, ability-panel.ts 0e42135fc42a10bcad97a7d9c8a4c64dccf495af, add-ability.ts 971881da625712f3e8d78e66b1355435011b2b7c, app.css 6e7ef95b45d1d26038b23587d5d641f15b39d6e3, home.ts 9a3fb9afeb46d91ccaaff39a95f0e4462681be8d, studio.ts 1ca7ecc83d31cb6735e886ff95c7d160a6526d42, units.ts 7773e6738d70ab3d31417eaa24337975646dcdc1. The new file has 4 tests. FLOOR 1612 to 1616.

## Helpers & self-review
- Helper 1: a read-only review of the Abilities cards, the bottom Add button, the picker, the v2 hidden rule, and the kept U-1a and U-1b behaviour. Result: the product points PASS. Abilities stays the default at tools/maker/units.ts:25. The card cap is MAX_CARD_TAGS at tools/maker/ability-panel.ts:15. The empty line is at tools/maker/ability-panel.ts:88. Add sits in div.ability-foot at tools/maker/ability-panel.ts:91. The picker returns from unitPage at tools/maker/units.ts:220. Search is at tools/maker/add-ability.ts:50. The v2 rule is at tools/maker/app.css:278 and the test asserts it at tests/editor/u2a-abilities-picker.test.ts:63. MAX_SCROLL_KEYS is at tools/maker/studio.ts:59. g:add returns Changed · Undo at tools/maker/add-ability.ts:91. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:307, patchStage is at tools/maker/home.ts:94, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It flagged three pre-existing prose ellipses (tools/maker/home.ts:166, tools/maker/effects.ts:55, tools/maker/build-sheet.ts:5). None of those lines were added by this diff. home.ts:166 is inside the guide blob. They were left as the guide left them. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The eight working blobs match the Files table exactly. The kit blobs of the seven existing files are still the diff index prefixes. Step size against the kit is 326 (+288 -38), exit 0. Step size against 95d03c66 is 1130 because of the kit docs. New `??` rights are NO_KEY, null, and TOP_SCROLL. No new `kind ===`. No ellipsis or play-triangle on an added line. No raw colour in the CSS diff. The hidden rule is present. tests/FLOOR is 1616. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the Abilities cards, the bottom Add button, the single-sheet picker with Search on top, and the v2 `display: none` rule: done. 4/4 U-2a tests pass, and 20/20 with the U-1a, U-1b, F2b and F5 files. Acceptance step size 326 (+288 -38), 150-400 normal, under the 350 target and the 400 cap: done. Green 1616/0, floor 1616, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4291, HUD 0 px differ outside the board: done. Live 360x800 and 390x844 at DPR 3: hidden cards have no box, the empty line shows and hides, add and Undo work, Art still opens, buttons at least 44x44, overlap 0, overflow 0, one non-nested studio, 0 errors: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 326 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eight blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. No raw colour outside tokens.css. No new literal ellipsis or play-triangle. The three prose ellipses already on the base were not rewritten, because rewriting home.ts:166 would change the guide blob. No new `kind ===`.
The step-size command named in the guide, run against 95d03c66, counts the kit docs as well as this step. The product count against the kit commit is the trial's 326. That is why the hand-back quotes both lines.
Law 12: the new `??` rights are the named consts NO_KEY and TOP_SCROLL, and null.
Law 13: scroll memory is capped at MAX_SCROLL_KEYS = 8. No timer and no extra retained copy.
The browser path for the b2s smoke and the live Maker check is how this machine runs Chromium. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after U-2a was started. The 7 goal tiles stay for U-2b. Ability details, Reach pills, the 7x7 grid, the full-bleed effect preview and the static effect cards stay for U-3.
