# Hand-back step-a2-1d r1
Step file: docs/maker/steps/step-a2-1d.md (sha256 f4d077edbb4ecf225baca2ea4e8ca17c9a4aaa7cb09196269929c0af6e01c70c, 494 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 7c0c99af76da19fb14e5d3042ae3d427b3a7fed9 (the A2-1d r1 kit commit, and origin/main at the cut; parent 11003131328efe0af94008737f14f88c947deb4a, a docs-only child of the A2-1c merge)     Head commit: 15232834fcfc7c3fe86bf5dacd05dbc4b777b280     Tree: 34504cb4cc38e3dc496c47dd797b97c91586a30c     Branch: step/a2-1d-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 11003131, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/recipe-validate.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts`, `src/art/bases.ts` and `src/art/recipe-inspect.ts` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. `mirrorX` and a real `shadow: "auto"` stay for A2-1e.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1685
ℹ suites 9
ℹ pass 1685
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1685, floor 1685)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (217 modules, 627 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 7c0c99af is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1685. `node --test tests/art/a2-1d-sockets.test.ts tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1c-finish.test.ts tests/recipe-parity.test.ts` passed 18 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh 7c0c99af76da19fb14e5d3042ae3d427b3a7fed9` on the clean code tree: step-size: 314 changed lines (+307 -7) against 7c0c99af: 150-400: normal
Exit 0. It matches the guide trial (`314`, `+307 -7`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 11003131328efe0af94008737f14f88c947deb4a` prints step-size: 887 changed lines (+880 -7) against 11003131: over 500: rejected (split the step), exit 1. The extra 573 lines are the two kit docs this step did not author (the guide 494, the kit review 79). 314 + 573 = 887. The product diff is the 314.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4360, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 217 modules, 627 dependencies, 0 violations. A2-1c was 216 modules and 623 dependencies. This slice adds `src/art/sockets.ts` and its `src/art/` and `src/types/` imports. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. v2 ops that carry `at` now paint at the resolved point. `bodyBase` registers sockets and regions and paints 0 pixels. `shadow: "auto"` still returns an empty shadow list until A2-1e.

## Shipped tests (sha256)
83cbba256d214016f7bf0274715e44061689066b18f20d747a3e75273b91e5c1  src/art/sockets.ts
0c6b3a708907190aef700e31c52702978ba656aefd1a283916685aade04a7019  src/art/recipe-bake.ts
aa11e782c5e0d7565ca13992f0bc8be5624765b1590ba4748b29cf4b1506d1a5  src/art/recipe-v2-ops.ts
68ede025a6c3eff967d9754a2d744de3a073e39ef7dd82fe7015823fabf5cd68  src/art/index.ts
4b277b04edd5a3bbdf9a95b5502293f3e74487bd14cca2eb96b56e53513d135f  tests/art/a2-1d-sockets.test.ts
6277ba1b57c97436e5e3fb3e8fcf8e833c29b8078459e372c3888c08969e75a5  tests/art/a2-1b-bool-carve.test.ts
db7e28f0f03930f35d07d37ebe0ab9e795dd2bb24434950b097bfd766f248d7a  tests/recipe-parity.test.ts
503cae96893c71dafb3b2676f532b4e338615b1970c1fa2a6289d690565815a9  tests/FLOOR
Git blobs match the Files table: sockets.ts f6bf86b9f0b3566a49bd699d81879355ac5a4a0c, recipe-bake.ts ec95258e65aaeacf9fc41ecf368c0204a260eb03, recipe-v2-ops.ts 9bcde6903e505f6d8b28e0c43bb9bdfae3a979de, index.ts 22715726805b4d85d425db3519da95095eddf5ff, a2-1d-sockets.test.ts 3cd3bd34c50012ae37b33d1f37eba1e401e42aaa, a2-1b-bool-carve.test.ts 0f6789dc4b5dc81213e49b92071627d0fe0dc48d, recipe-parity.test.ts e5fadfe5496ae8c0210492dd46f4510444743be5, tests/FLOOR e41cd7af590171037af34321d044d3e5954ed300.

## Helpers & self-review
- Helper 1: a read-only review of the anchor book, the `at` resolver, the bake wiring and the deferred slices. Result: PASS on all five points. `registerAnchors` paints nothing at src/art/sockets.ts:36. The four rigs are at sockets.ts:16-33. Recipe sockets overwrite body-base sockets at sockets.ts:40-48. `resolveAt` handles the string form and the object form at sockets.ts:76-80. Same or later id is `anchorForwardRef` at sockets.ts:82. Empty earlier op is `anchorEmpty` at sockets.ts:89. No target is `unknown anchor target` at sockets.ts:103. `placeAt` returns a copy at sockets.ts:144-180. The book is registered once at recipe-bake.ts:86. `at` is resolved before raster at recipe-bake.ts:93-97. The named box is recorded at recipe-bake.ts:184-187. The `at` skip is gone at recipe-v2-ops.ts:128-134. `shadow: "auto"` is still `NO_SHADOW` at recipe-bake.ts:66. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All eight working blobs match the Files table. Step size against the kit is 314 (+307 -7), exit 0. Step size against 11003131 is 887 because of the two kit docs (494 + 79 = 573). The only new `??` uses the named const `CLEAR`. No Rule 8 hit. `sockets.ts` imports only `src/types/` and a type from `src/art/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, `bodyBase` plus sockets and anchors, with `at` painting at the resolved point: done. Green 1685/0, floor 1685, tools tsc 0, depcruise 0 (217 modules, 627 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 314 (+307 -7), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4360, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 314 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The brief scope line named the new module, the bake wiring, the new test and `tests/FLOOR`. The guide's Files table also updates `tests/art/a2-1b-bool-carve.test.ts` and `tests/recipe-parity.test.ts`, because a `carve` with `at` now paints and the hidden-layer fixture now fails the bake with `anchorEmpty "head"`. Those two updates are the guide's own reference and were applied. Leaving them out would have failed the existing tests.
The step-size command named in the guide, run against 11003131, counts the kit docs as well as this step. The product count against the kit commit is 314, which is the trial figure.
Law 12: the only new `??` uses the named const `CLEAR`.
Law 13: the caps stay the named constants (`RECIPE_MAX_DIM` 256, `SDF_LIMITS.maxEvals` 2097152, `RECIPE_MAX_WRITES`). The anchor book is one map for one bake. `placeAt` returns a copy. Input documents are not mutated. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1d was started. `mirrorX` and `shadow: "auto"` stay for A2-1e.
