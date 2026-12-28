# Hand-back step-dsk-v2b r1
Step file: docs/maker/steps/step-dsk-v2b.md (sha256 b790f6abd1dda6c4af690ab06a97dfa1aa75fbafd6e19900063c2d45c10065b1, 329 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 59335182379e54c7358d832238043b2d264dc2ab (the DSK-v2b r1 kit commit, and origin/main at the cut; parent f4504db592e0af5186d89833e69ad82427855bf6, a docs-only child of the DSK-v2a merge)     Head commit: ad79df43e0f8a21904c0c08a4525b1f5d7d73585     Tree: e4753330c60c44301d7a7996bff922e8ce209c33     Branch: step/dsk-v2b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from f4504db5, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The nine working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. v2 baking, SDF raster, bake-time anchors, `finish` wiring and the `bodyBase` registry stay for A2-1a and later. Auxiliary formats get no readers in this step.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1666
ℹ suites 9
ℹ pass 1666
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1666, floor 1666)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (213 modules, 611 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 59335182 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1666. `node --test tests/recipe-parity.test.ts` passed 2 tests, 0 fail, on 65 fixtures (17 valid, 48 invalid), including the `put` `step`+`shade` rejection in both readers.

## Step size
`bash scripts/step-size.sh 59335182379e54c7358d832238043b2d264dc2ab` on the clean code tree: step-size: 141 changed lines (+135 -6) against 59335182: under 150: below the normal band
Exit 0. It matches the guide trial (`141`, `+135 -6`). It is under the 350 target and under the 400 hard cap. The "below the normal band" words are the script's label for a count under 150. The guide chose that size on purpose, because DSK-v2a was 333 and the two slices together are 474.
`bash scripts/step-size.sh f4504db592e0af5186d89833e69ad82427855bf6` prints step-size: 579 changed lines (+573 -6) against f4504db5: over 500: rejected (split the step), exit 1. The extra 438 lines are the two kit docs this step did not author (the guide 329, the kit review 109). 141 + 438 = 579. The product diff is the 141.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4338, never 0, no shot dir. The guide's Done means does not require this smoke. It was run anyway and it passed. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
depcruise: 213 modules, 611 dependencies, 0 violations. DSK-v2a was 213 modules and 609 dependencies. The two new edges are `src/art/recipe-validate.ts` and `src/project/read/recipe.ts` importing `checkRecipeV2`. The module count stays 213. The cruiser config was not edited and was not loosened. This matches the guide's trial depcruise line.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. A valid v2 document is refused by `bakeRecipe` with `formatVersion must be integer 1` until A2-1a.

## Shipped tests (sha256)
6fb96a45b3e70acbc169e3655c7ced07475084fbf32529cd9559f3fa0720042a  src/art/recipe-bake.ts
6ff01aa6bb83b2e542fd3c00ec6f4a9a1cf56c0ed795abcd68e75d1aa0e67df1  src/art/recipe-validate.ts
4e8be01d438dcc98ea115e8670d76421024ac1493b9875befa2529527614403a  src/project/read/recipe.ts
7c35a5e2d8f4ff4a6ba0f3d37a428a56339179704295750d6bf1f13b9c0f4652  src/types/art-recipe-v2-grammar.ts
00aa372a2bdf0320d2969e4c8095f6139f46ba2a70cd400ddf2c09665683c854  tests/FLOOR
e3287839e9215eaf1190d99a9bd04344d51b324534a962f95597bf72173c953b  tests/art/re1b-recipe.test.ts
4228bdc286eacffa1764bb0b461ad1bc1fec8fbe139712d59d313fc6730ec823  tests/fixtures/recipe-parity/cases.json
05e44f6e907a4c0be298d8e3289b89259a77c98cdbc7e25d60fe0923a29fed76  tests/project/re1c1-recipe-doc.test.ts
13d8ec8eb3afb6dae65f544c53ce0bcdde57e0f150913f50ffbac3f6f6999566  tests/recipe-parity.test.ts
Git blobs match the Files table: recipe-bake.ts 3dab6aa297f40e71bc412fc2e6fcfd6b0912a9a6, recipe-validate.ts c93ebd697f64823cb3b0494e3ba4b03c41f6345d, recipe.ts 42c1e7145ac3a64fb24816d071c726d4424234c8, art-recipe-v2-grammar.ts a51a3ed3a022997b886d4545bab159cbb51cbacd, tests/FLOOR a8a4f74c24c04d923e5c890063b09cc1f648d50f, re1b-recipe.test.ts 354c030f84aa9df23e17ebc633a14bc599f033e2, cases.json 65eb2077799dde398f25bec8629200f1bbefcfc7, re1c1-recipe-doc.test.ts 7c8844a61eccff176d82ad7dd34552ef686300cf, recipe-parity.test.ts 86185c82a64a783ba19ddbe87f99d4349ff90b7a.

## Helpers & self-review
- Helper 1: a read-only review of both readers, the bake guard, the put grammar fix, the 65 fixtures and the deferred slices. Result: PASS on all six points. `formatVersion === 2` is routed at src/art/recipe-validate.ts:117 and src/project/read/recipe.ts:109, with the filename check first at :110. The bake guard is at src/art/recipe-bake.ts:53. The put count is at src/types/art-recipe-v2-grammar.ts:189. The grammar still imports nothing. `node --test tests/recipe-parity.test.ts`: 2 pass, 0 fail. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All nine working blobs match the Files table. Step size against the kit is 141 (+135 -6), exit 0. Step size against f4504db5 is 579 because of the two kit docs (329 + 109 = 438). No new `??`. The one pre-existing `??` right, at grammar :144, is the call `mirrorOf(raw, i, c)`. The grammar diff is exactly the one put line. No `didYouMean`. No Rule 8 hit. The grammar has no import and no `Math.random`. The seven pins are unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, dual readers, the shared fixtures, the interim bake guard and the put step+shade fix: done. Green 1666/0, floor 1666, tools tsc 0, depcruise 0 (213 modules, 611 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 141 (+135 -6), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4338, HUD 0 px differ outside the board: done, and it was extra to the guide. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the nine Files rows plus this hand-back set, done; G7 141 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited. v1 reader reasons stay as they were. v2 failures give the same code and the same reason in both readers.
The step-size command named in the guide, run against f4504db5, counts the kit docs as well as this step. The product count against the kit commit is 141, which is the trial figure.
Law 12: no new `??`. The one existing `??` right is a function call, not a bare literal.
Law 13: the grammar caps are unchanged. The bake guard returns before the v1 op dispatch. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after DSK-v2b was started. The v2 interpreter stays for A2-1a, which is the step that removes the interim bake guard.
