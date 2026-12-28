# Hand-back step-a2-1c r1
Step file: docs/maker/steps/step-a2-1c.md (sha256 a9dc684739347bc6b1a25b01a159da8e2d11a7df4505d4101f6511f4de34b6a9, 451 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: c4eeb29265191dea3b3e152255248af404370223 (the A2-1c r1 kit commit, and origin/main at the cut; parent f31f4cddb155064ccde94fbcfa9dd4b97239d4c0, a docs-only child of the A2-1b merge)     Head commit: 993d771a409623a8ea15564c9735f18ea366553e     Tree: 8087474a49f7ad2097a645ac7a14b123be73b894     Branch: step/a2-1c-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from f31f4cdd, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/recipe-validate.ts`, `src/art/sprite.ts`, `src/art/shade-modes.ts`, `src/art/recipe-inspect.ts`, `src/art/index.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts` and `src/art/palette.json` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. `bodyBase`, sockets and `at` anchors stay for A2-1d. `mirrorX` and a real `shadow: "auto"` stay for A2-1e.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1680
ℹ suites 9
ℹ pass 1680
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1680, floor 1680)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (216 modules, 623 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD c4eeb292 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1680. `node --test tests/art/a2-1c-finish.test.ts tests/art/a1-1h-sel-out.test.ts tests/art/a1-1e-shade-modes.test.ts tests/recipe-parity.test.ts` passed 20 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh c4eeb29265191dea3b3e152255248af404370223` on the clean code tree: step-size: 267 changed lines (+259 -8) against c4eeb292: 150-400: normal
Exit 0. It matches the guide trial (`267`, `+259 -8`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh f31f4cddb155064ccde94fbcfa9dd4b97239d4c0` prints step-size: 791 changed lines (+783 -8) against f31f4cdd: over 500: rejected (split the step), exit 1. The extra 524 lines are the two kit docs this step did not author (the guide 451, the kit review 73). 267 + 524 = 791. The product diff is the 267.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4350, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 216 modules, 623 dependencies, 0 violations. A2-1b was 215 modules and 618 dependencies. This slice adds `src/art/recipe-finish.ts` and its `src/art/` imports. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. v2 docs with a finish block or a known shade mode now run sel-out, AO, dither, textures and the ink outline. `shadow: "auto"` still returns an empty shadow list until A2-1e.

## Shipped tests (sha256)
02a5227af27fb26811253fc9741b05399361666a07dd3683df6fcbd4911f6c3f  src/art/recipe-finish.ts
7909fd3ced802e646ed6de6277e51fa52e15e2413c3e7454f7d027132a05f98a  src/art/recipe-bake.ts
76b5b81af0cec18da0e82bf69ff6fc4996109e0311728d0986656cf443a93527  src/art/recipe-v2-ops.ts
68a1bd3be43f3065a5fbf426800bc24d8c14ad0f1d9dc628ad947356b5b9669c  src/art/sel-out.ts
aa76b96ed91e7b01b2c2451f651944df6bd100c86f905bc4dbe40b737b3846d4  tests/art/a2-1c-finish.test.ts
8c2f658217d89dc9cb86010844d573971203032bd76a641a203f539e36a36cf4  tests/FLOOR
Git blobs match the Files table: recipe-finish.ts 52e106005486ce7f023b5d610de3a6b7c0330f81, recipe-bake.ts 9392eec9337314be7d35f647e47fd102ba37ed62, recipe-v2-ops.ts 132912a96f344b232b7218755df23f485cf04fc6, sel-out.ts d9bccb9c8af4ec411ebba7da657d2cb4168cc429, a2-1c-finish.test.ts 3ad27ff81c12c31c0a2060533df2c898542e4e14, tests/FLOOR b3892d90113f76ed33c803a311f8954c9826fa37.

## Helpers & self-review
- Helper 1: a read-only review of the owner grid, the finish order, the local `NO_OP` and the deferred slices. Result: PASS on all six points. The v2 owner is an `Int16Array` filled with `-1` at src/art/recipe-bake.ts:66, and `putPx` stores `curOp` at :79. `finishV2` runs only when `v2FinishWanted` is true, at recipe-bake.ts:172. Shape writes store the op at recipe-v2-ops.ts:73. Carve resets the owner at recipe-v2-ops.ts:119. `at` still skips at recipe-v2-ops.ts:132. `shadow: "auto"` is still `NO_SHADOW` at recipe-bake.ts:65. Dither then texture is at recipe-finish.ts:39-48. Ink uses `PALETTE.outline.colour` at recipe-finish.ts:81-89. `sel-out.ts` keeps `const NO_OP = -1` at sel-out.ts:5 and no longer imports it. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All six working blobs match the Files table. Step size against the kit is 267 (+259 -8), exit 0. Step size against f31f4cdd is 791 because of the two kit docs (451 + 73 = 524). Every new `??` uses a named const. No Rule 8 hit. The touched modules import only `src/art/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, recipe-driven sel-out, AO, dither, textures and the ink outline for v2 docs only: done. Green 1680/0, floor 1680, tools tsc 0, depcruise 0 (216 modules, 623 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 267 (+259 -8), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4350, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 267 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The step-size command named in the guide, run against f31f4cdd, counts the kit docs as well as this step. The product count against the kit commit is 267, which is the trial figure.
Law 12: every new `??` uses a named const (`FINISH_DEFAULTS`, `NO_OP`, `NO_RGB`, `CLEAR`).
Law 13: the caps stay the named constants (`RECIPE_MAX_DIM` 256, AO radius 1 or 2, `SDF_LIMITS.maxEvals` 2097152, `RECIPE_MAX_WRITES`). The owner grid is one `Int16Array` of length `w * h` on v2 only. Finish passes count no recipe writes. Input documents are not mutated. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1c was started. `bodyBase`, sockets and `at` anchors stay for A2-1d.
