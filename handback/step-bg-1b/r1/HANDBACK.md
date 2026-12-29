# Hand-back step-bg-1b r1
Step file: docs/maker/steps/step-bg-1b.md (sha256 812acb75047a8384d827077ea791c6b005d920b85cc14d460017ca4b2ef303cd, 617 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 5671cbf44b3af34445b59b2ce947709d634f446d (the BG-1b r1 kit commit, and origin/main at the cut; parent cf4b007b2c1fd8b03307dfa9010611592a56938b, a docs-only child of the BG-1a merge)     Head commit: 43ff180be34cc3adf2e263724e12098d5840bb28     Tree: 824e1c651f92fc14042c3f651349e765cc9d68dd     Branch: step/bg-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from cf4b007b, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/project/`, `docs/maker/data/` and `handoff/change-notices/` were not edited. The guide, the four Gauntlet specs and the kit review were already at the base and were not edited. No schema or version change. No new doc kind. No new dependency. The v2.1 addendum was not implemented.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1734
ℹ suites 9
ℹ pass 1734
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1734, floor 1734)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (223 modules, 655 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 5671cbf4 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1734. `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/bg-1b-recipe-lint.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts` passed 19 tests, 0 fail. The v1 moss-crate golden and the base `r`/`n` look goldens are unchanged. The four spec hashes on the kit are unchanged: lint macros 0d27cce1bd2a9923e0052b0851fc4e2a6de9bce9599c638e6bdc65f87e70995c (341 lines), fix rules 6be15958797d97c28cef41cfe22b70ea17c7da9e701981414160900ba63cf3e8 (149 lines), amendment v2 e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894 (198 lines), envelope rulings 833655bdeca2595e37b9617719639244f020aca74aa85a82034c6bb9d332ad39 (37 lines).

## Step size
`bash scripts/step-size.sh 5671cbf44b3af34445b59b2ce947709d634f446d` on the clean code tree: step-size: 348 changed lines (+334 -14) against 5671cbf4: 150-400: normal
Exit 0. It matches the guide trial (`348`, `+334 -14`). It is under the 350 target and under the 400 hard cap. This is the command the guide names.
`bash scripts/step-size.sh cf4b007b2c1fd8b03307dfa9010611592a56938b` prints step-size: 1024 changed lines (+1010 -14) against cf4b007b: over 500: rejected (split the step), exit 1. The extra 676 lines are the two kit docs this step did not author (the guide 617 and the kit review 59). 348 + 676 = 1024. The product diff is the 348.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4377, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 223 modules, 655 dependencies, 0 violations. BG-1a was 222 modules and 651 dependencies. This slice adds `src/art/recipe-macros.ts` and four edges: `recipe-lint.ts` now imports `palette.ts`, `ref-palette.ts` and `tile-seamless.ts`, and `index.ts` re-exports the catalog. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. The lint returns a report and writes nothing into a project.

## Shipped tests (sha256)
01c9b2b50d2e89587d4eb352e195632cc2cfa27eade65ad0f38d06a05bc2f35c  src/art/recipe-lint.ts
7908d2cf9394d9969099443e21471272f5842e696c020e660f246267ae472f9b  src/art/recipe-macros.ts
cb56056d07d016a17a86a1cf00314e260498f9f6e2e6caec522b174f0971fc84  src/art/index.ts
cc19fd6cd00f40c423fd82abe05f19ac12477876a6bd435c8809ff038e9f6a0a  tests/art/bg-1b-recipe-lint.test.ts
6a54ee6049c4916f13babcad46bba680d164c433217b46a8b475864ce86e33ca  tests/art/bg-1a-recipe-lint.test.ts
5a47ce4b864b023bc5ce3d7c2e6f9c74c4b26620723f608a53c55c207dccaf8a  tests/FLOOR
Git blobs match the Files table: recipe-lint.ts da04e3b6e482ddf23c4d49d8f6aaf2c58428f982, recipe-macros.ts a1c0301f5fa37adaf8e31e22defa36b3910f526f, index.ts ab42d7d7e57662beadd731b7abb0f272cbba565d, bg-1b-recipe-lint.test.ts 26e216f8c7666d35c7160d9e027a4325370e78be, bg-1a-recipe-lint.test.ts f286008c415092f32026be8cad39c92cb42ead74, tests/FLOOR 463dcf162c7f2a5478b2eaed003ec3b00f903cff.

## Helpers & self-review
- Helper 1: a read-only review of the four checks, `fixHint`, and the macro catalog. Result: PASS. Options are validated before the bake at src/art/recipe-lint.ts:196. Unknown kind, a bad background, and a bad frame throw `RangeError`. `bgContrast` uses the outer edge only when backgrounds are supplied, takes the nearest ΔE and the nearest WCAG ratio per pixel, then the median, and warns below 18 or 1.4. `frameJitter` fills both metrics whenever more than one frame is supplied, including tagged motion, and tagged motion does not warn. `tileSeam` uses the A2-1g bake and fails a not-ok bake, a missing tile, or a `RangeError`, and rethrows anything else. `paletteLockPixels` is the shared helper. `fixHint` is present on every non-pass level, including info, and absent on pass. `footGap` uses limit -1 on the sunk side. The catalog is frozen. M9 is alias-only. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All six working blobs match the Files table. Step size against the kit is 348 (+334 -14), exit 0. Step size against cf4b007b is 1024 because of the two kit docs (617 + 59 = 676). Every new `??` uses a named const, a defaults property, or a call (`ZERO`, `NO_REASONS`, `NO_OP`, `NO_BACKGROUNDS`, `NO_FRAMES`, `D.tile`, `CLEAR`, `nearestOwnerMap`). No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `recipe-macros.ts` has no imports. New imports stay inside `src/art/`. No `Math.random`, `Math.atan2` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. The four specs and the kit review were not edited. The v2.1 addendum is not implemented. It changed nothing.
- Self-review: Done means, the four remaining checks, `fixHint`, and the read-only macro catalog: done. Green 1734/0, floor 1734, tools tsc 0, depcruise 0 (223 modules, 655 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 348 (+334 -14), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4377, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 348 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide, the four Gauntlet specs and the kit review were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `src/runtime/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes and the base `r`/`n` look goldens were not edited.
The step-size command named in the guide is the kit command, and it is 348. The same command against cf4b007b counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts, a defaults property, or a call. `check:diff` findings are 0.
Law 13: backgrounds and frames are capped at 8. A bad option throws before the bake. `nearestOwnerMap` runs at most once. Input recipes and caller buffers used as sources are not written back. No timer.
`Math.floor`, `Math.max`, `Math.min` and `Math.hypot` are the guide's own median, contrast and jitter formulas. They are not a deviation. `check:law` is OK.
EA ruling BG-1b-R1 is the reason `paletteLock` makes no format change and the failing test paints a copied buffer. That is the guide's own ruling, not a deviation. The v2.1 addendum stays out.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after BG-1b was started.
