# Hand-back step-bg-1a r1
Step file: docs/maker/steps/step-bg-1a.md (sha256 b58bc160b7229acf3bbb0c60b7bddd590ea1fb9e8df768644647036fabc4844d, 694 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1 (the BG-1a r1 kit commit, and origin/main at the cut; parent 097533ef9e826dafec30e16aed300875fea4dc58, a docs-only child of the A2-1j merge)     Head commit: 2244c5cb6841316e907945fbdffa916b82863ec9     Tree: 01ed47d4843789702592e49a0b6d83b07e1fbbb2     Branch: step/bg-1a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 097533ef, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The 29 working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 29 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/project/`, `docs/maker/data/` and `handoff/change-notices/` were not edited. `src/art/debug-panels.ts` was not edited. The guide, the four Gauntlet specs and the kit review were already at the base and were not edited. No schema or version change. No new doc kind. No new dependency. No `bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`, `fixHint`, or macros M1-M8 / alias M9.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1729
ℹ suites 9
ℹ pass 1729
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1729, floor 1729)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (222 modules, 651 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 68b1e899 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1729. `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts` passed 24 tests, 0 fail. The v1 moss-crate golden and the base `r`/`n` look goldens are unchanged. The amendment spec sha256 is e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894 (198 lines). The envelope rulings sha256 is 833655bdeca2595e37b9617719639244f020aca74aa85a82034c6bb9d332ad39 (37 lines). Both were already in the kit.

## Step size
`bash scripts/step-size.sh 68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1` on the clean code tree: step-size: 350 changed lines (+345 -5) against 68b1e899: 150-400: normal
Exit 0. It matches the guide trial (`350`, `+345 -5`). It is at the 350 target and under the 400 hard cap. This is the command the guide names.
`bash scripts/step-size.sh 097533ef9e826dafec30e16aed300875fea4dc58` prints step-size: 1835 changed lines (+1830 -5) against 097533ef: over 500: rejected (split the step), exit 1. The extra 1485 lines are the six kit docs this step did not author (fix rules 149, amendment 198, lint macros 341, envelope rulings 37, the guide 694, and the kit review 66). 350 + 1485 = 1835. The product diff is the 350.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4376, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 222 modules, 651 dependencies, 0 violations. A2-1j was 221 modules and 645 dependencies. This slice adds `src/art/recipe-lint.ts`, its five `src/art` imports, and the `index.ts` re-export, so the count grows by one module and six edges. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. The lint returns a report and writes nothing into a project.

## Shipped tests (sha256)
bde901f597902ec217d85c6928100ce163ea731dbc4731b724871c213dd0b8ba  src/art/recipe-lint.ts
5ec298b666576d5fc47ba23f635b4b88ac94cdf3855ce6a53023b87d8fb77379  src/art/readability.ts
e7018acf89ff94fe891a6dc47e3b92866bbf4deab7c6719d6f004f765b44099e  src/art/index.ts
74771e1b7daedd5ce9ddf0fbf8ef1510564c5b7682f51a4ed854bafbdad2f375  tests/art/bg-1a-recipe-lint.test.ts
1e946f5ff0a01a249e36a832795f5296a67a058294f22afafd587089f47fa5bf  tests/FLOOR
Git blobs match the Files table: recipe-lint.ts e602257acfaa5658780070a6b276e6d0fe651886, readability.ts 3e352fd27fdfc53dfc30c563406d1588dcde782c, index.ts 203c82e27711c4c5218f53e68e6f5c76d1fde731, bg-1a-recipe-lint.test.ts e7f69715d18bcc15b10d8cee6a9b6b42310447d1, tests/FLOOR 32bb421c624168cd17d29596a84b7a5f4a6bd8c7. The 24 fixture blobs match the Files table as well.

## Helpers & self-review
- Helper 1: a read-only review of the envelope, the 11 checks, and the readability fold. Result: PASS. Speckle is 8-neighbour only at src/art/readability.ts:17 and :196, with `speckleMax` 1. `eyeContrast` uses a non-eye face neighbour, else the shipped mean including 0, at :132-146. `eyeBarMinWidth` stays 4. The envelope is at src/art/recipe-lint.ts:182-192. `formatVersion` is always 1. Score is `max(0, 100 - 25 * fail - 12 * warn)`. Info does not fail `ok` and does not lower the score. Only `sdfBoundsHint` is info. Jitter metrics are null. The default kind is `"character"`. VFX relaxes islands to 6, fill to 0.25, suppresses `footGap`, and enables `vfxGroundShadow`. `mirrorWeaponTrap` is character or creature only. A v1 recipe is linted with role `"none"`. On v2, `readability1x` runs only for face, eyes, weapon or held. Passing checks do not carry `pixels` or `opIndex`. `pixels` is capped at 256. There is no `fixHint` field and no BG-1b check. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All 29 working blobs match the Files table. Step size against the kit is 350 (+345 -5), exit 0. Step size against 097533ef is 1835 because of the six kit docs (1485). Every new `??` uses a named const, a defaults property, or a call (`ZERO`, `NO_OP`, `DEFAULT_KIND`, `READ_UNCHECKED`, `READ_PASS`, `NO_REASONS`, `NO_ROLE`, `NO_MARKS`, `D.tile`, `owner(...)`). No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `recipe-lint.ts` imports only `src/art/`. `debug-panels.ts` is unchanged. No `Math.random`, `Math.atan2` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. The only `fixHint` hit is the test asserting the field is absent. It changed nothing.
- Self-review: Done means, the recipe-lint v1 envelope and the 11 BG-1a checks, with the amended speckle and eyeContrast rules: done. Green 1729/0, floor 1729, tools tsc 0, depcruise 0 (222 modules, 651 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 350 (+345 -5), at the 350 target and under 400: done. b2s 37 ok, SMOKE PASS, port 4376, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the 29 Files rows plus this hand-back set, done; G7 350 product lines, at the 350 target and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide, the four Gauntlet specs and the kit review were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `src/runtime/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. `src/art/debug-panels.ts` was not touched. No schema or version change. The art-recipe v1 golden hashes and the base `r`/`n` look goldens were not edited.
The step-size command named in the guide is the kit command, and it is 350. The same command against 097533ef counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts, a defaults property, or a call. `check:diff` findings are 0.
Law 13: `pixels` is capped at 256. Passing checks do not attach `pixels` or `opIndex`. Input recipes are not mutated. No timer.
`Math.floor`, `Math.max`, `Math.min` and `Math.abs` are the guide's own bbox, island, score and contrast formulas. They are not a deviation. `check:law` is OK.
BG-1b stays out: `bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`, `fixHint`, macros M1-M8, and alias M9. The test asserts `fixHint` is not a field.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after BG-1a was started.
