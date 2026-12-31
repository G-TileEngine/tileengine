# Hand-back step-a2-1n r1
Step file: docs/maker/steps/step-a2-1n.md (sha256 a897adbef25d640800a2c47bc9b179a13bdb0181c9cee263ef111d6e463fa115, 329 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 643bde8220272c449898c2c6d323d19dc38bf2a9 (the A2-1n r1 kit commit, and origin/main at the cut; parent f9f947cc628a813fd67b827b2f156feacc046e13 is the docs-only SB-1r post-merge note, whose parent is the stated base 3ae8c68a3b9703f0e60dc90e2ea4e9881927419d)     Head commit: a4ef66d4be18251348aa81465021dc2013d69b16     Tree: 1f3abff1e1a2b6313194dbd8edbff63acd615ace     Branch: step/a2-1n-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `0171c5a2e7e579b25cadcaf38b627a30cb72b392`, cut from 3ae8c68a, before the post-merge note and this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `tools/`, `src/runtime/`, play-stage frame or render module, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. `docs/maker/art/recipe-authoring-guide.md` was not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. Goldens, fixtures and data files were not edited. `gateReadability1x` and Art Health were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the four trial blobs above).
tests 1781
pass 1781
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1781, floor 1781)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 643bde82 is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (430 modules, 1443 dependencies; no dependency violations, no circular import). The guide's 430 module count matches. The extra dependency is `debug-panels.ts` importing `recipeReadGate`.
tests/FLOOR is 1781.
`node --test tests/art/a2-1n-roll4-gate.test.ts tests/art/bg-1a-recipe-lint.test.ts tests/art/bg-1b-recipe-lint.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1k-roll4-vary.test.ts`: tests 28, pass 28, fail 0. The A2-1n file is 6 of those. The same 28 also sit inside that green run.

## Step size
`bash scripts/step-size.sh 643bde8220272c449898c2c6d323d19dc38bf2a9` on the clean code tree: step-size: 140 changed lines (+134 -6) against 643bde82: under 150: below the normal band
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). It is the guide's trial size (140, +134 -6). Under the 350 target and inside the 400 hard cap. The script's exit 1 starts only above 500, so "below the normal band" is the label for a step under 150, not a failure. The source change is 19 lines. The 119 test lines pin the keeper table the plan row asks for.
`bash scripts/step-size.sh 3ae8c68a3b9703f0e60dc90e2ea4e9881927419d` prints step-size: 764 changed lines (+758 -6) against 3ae8c68a: over 500: rejected (split the step), exit 1. The extra lines are the SB-1r post-merge note and this kit's docs, which this step did not author. 140 product + 131 post-merge + 493 kit = 764. The product diff is the 140.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9571, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9572, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.

## A2-1k gate
Phone rows are not required. All three proofs hold.
Demo-map bakes: `objectsWithRecipes` on `data/templates/demo.tileproj` gives 4 objects and 1 recipe asset `recipe:["moss-crate@1",null,null,32]` 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. The same call against the kit tree, and a direct `bakeRecipe` of the 26 recipes (24 BG-1a fixtures plus `moss-crate@1` and `stone-lantern@1`) at tiles 32 and 48 with seeds 0, 1 and 7, is 156 lines and 0 mismatches. `moss-crate@1` tile 32 seed 0 is 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile 48 seed 0 is 27x40 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.
Bake goldens and fixtures: no file under `tests/tools/golden`, `tests/fixtures` or `data` changed. The 156 bakes match the kit tree byte for byte.
Frame path: the diff touches only `src/art/debug-panels.ts`, `src/art/recipe-lint.ts`, `tests/FLOOR` and the new test. `git diff` of `src/runtime` and `tools/play-stage` is empty. No play-stage frame or render module was edited.

## Roll 4 timing
Headless Node, 24 BG-1a fixtures, one `rollVariants` each at tile 32, median of 20 rounds after 5 warm-up rounds, measured on the kit tree and then on this tree. After is at or under before times 1.1 on every run.

| Run | Before (ms) | After (ms) | Ratio |
| --- | ---: | ---: | ---: |
| 1 | 258.65 | 237.95 | 0.920 |
| 2 | 263.02 | 232.23 | 0.883 |
| 3 | 257.97 | 228.86 | 0.887 |

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f, blob 879c838a48e8a6273c7ca34d8096c1d44dbdd0fe.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f, blob 04c152c4f479f918dcf02f5d9664b5a13a9b567d.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change.

## Shipped tests (sha256)
11d14d7a91059c130228b00a5ba17894ccb21a6c7312f739f2e6e211f054f1b0  tests/art/a2-1n-roll4-gate.test.ts
a9cfa73be78b03ce8e642777dc936c312c997993f400b3641c86d978df3ddece  tests/FLOOR
Git blobs match the Files table: debug-panels.ts d280bad40939a42f96c5fe301e287b1997e75815, recipe-lint.ts c68303b445edf2dd59b4c803cd4d2e6b5df5ce66, tests/FLOOR 68194d9781a41bea2f1ca6a4c979af56da947975, a2-1n-roll4-gate.test.ts 3b9668c0c066754a81c6c380bedadbd94ff35351.

## Helpers & self-review
- Helper 1: a read-only review of ART-R1, the shared helper, the Roll 4 call, no copied role rule, no re-export, the unchanged push line, Rule 8, Law 12, P2, the pins, and the do-not-touch list, plus `node scripts/check-diff.ts`. Result: PASS on all 14 checks. `recipeReadGate` is the one moved rule. `lintRecipe` and `rollVariants` both use it. The skip value is `GATE_SKIPPED`. check:diff findings 0. It changed nothing.
- Self-review: Done means, Roll 4 gates readability exactly as lint does, bake bytes unchanged: done. 6/6 A2-1n tests pass, and 28/28 with BG-1a, BG-1b, A1-1g and A2-1k. Acceptance step size 140 (+134 -6), inside the 400 hard cap: done. Green 1781/0, floor 1781, tools tsc 0, depcruise src tools 0 (430 modules, 1443 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9571, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9572, 14 ok: done. Demo-map bake and the 156 recipe bakes byte-identical, no frame or render module edited: done. Roll 4 timing ratios 0.920, 0.883 and 0.887, all at or under 1.1: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 140 product lines, under the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The four files are the Files table and nothing else. No schema or version change. No CN. The authoring guide was not edited (A2-1n-R2). `stone-lantern@2`, `stone-lantern-kasuga@1` and `moss-crate@2` were not pinned (A2-1n-R1).
The step-size command named in the guide, run against the kit commit, is the trial's 140. The same command against 3ae8c68a also counts the post-merge note and the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new lines add no such `??`. The test's `??` rights are the named `NONE`. Named defaults are `NO_GATE_REASONS` and `GATE_SKIPPED`. `check:diff` findings are 0.
The role rule is not copied. Roll 4 calls `recipeReadGate` once and either passes `{ roles }` or uses `GATE_SKIPPED`. The candidate push line is unchanged. Inputs are not mutated.
The timing numbers are higher than the trial's 157 ms because this machine is slower. The budget is after at or under before times 1.1, and every run is under that. After is faster than before on this machine.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1n was started.
