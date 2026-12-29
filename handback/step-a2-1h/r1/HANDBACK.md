# Hand-back step-a2-1h r1
Step file: docs/maker/steps/step-a2-1h.md (sha256 d30dfd9e35995c537c436dbf3fa69c964d836e6ca8c3b38ee0c8bb610301e548, 511 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 96f886aa55bed65e2d76211fb07faf3bcf9d5a08 (the A2-1h r1 kit commit, and origin/main at the cut; parent 189fcc6e1f73204421c2a5fc4792c7f8563cf587, a docs-only child of the A2-1g merge)     Head commit: 141a93b650dbf35720bf1173b48ab04db58e1ca4     Tree: 85c1bf9c4663543120e2dd45ee17c7009a6d1b39     Branch: step/a2-1h-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 189fcc6e, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/tile-seamless.ts`, `src/project/`, `docs/maker/data/` and `handoff/change-notices/` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new doc kind. No new dependency. No `cleanEdge`. No map placement and no Sketchbook view.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1708
ℹ suites 9
ℹ pass 1708
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1708, floor 1708)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (220 modules, 643 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 96f886aa is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1708. `node --test tests/art/a2-1h-autotile.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts` passed 12 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh 96f886aa55bed65e2d76211fb07faf3bcf9d5a08` on the clean code tree: step-size: 349 changed lines (+348 -1) against 96f886aa: 150-400: normal
Exit 0. It matches the guide trial (`349`, `+348 -1`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 189fcc6e1f73204421c2a5fc4792c7f8563cf587` prints step-size: 1098 changed lines (+1097 -1) against 189fcc6e: over 500: rejected (split the step), exit 1. The extra 749 lines are the three kit docs this step did not author (the guide 511, the kit review 140, and the kit review v2 98). 349 + 749 = 1098. The product diff is the 349.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4373, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 220 modules, 643 dependencies, 0 violations. A2-1g was 219 modules and 636 dependencies. This slice adds `src/art/autotile.ts` and its re-export, so the count grows by one module and the new edges. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. Atlas data is returned to the caller and never written into a project.

## Shipped tests (sha256)
34aae51683f30a0c2bfb30da0e79f3128b94d909cc31ffe68cc5ef92a34f30ef  src/art/autotile.ts
7d90501cfa6c06f3707a2aa51113d22c81e820a2df600462107c8ab250a891b1  src/art/index.ts
477c5daa12af23ba1878e654b8170e981d14f32270531c84e5c79c9ecd259225  tests/art/a2-1h-autotile.test.ts
5a6533c5720dc305a07d0c497ebcb11a71ff25868717734b4b1708b1195a5766  tests/FLOOR
Git blobs match the Files table: autotile.ts 998591265f8380cdf5bf88072e6ac4137eac6ff7, index.ts 035b41ba903e43721d8a9be633e8c137b1458d8b, a2-1h-autotile.test.ts 53336877b3ff796de314f62d7083618dcfede1b2, tests/FLOOR 5ceb2bca9bc8bc2cff898d1b1c994f35e6bc5a12.

## Helpers & self-review
- Helper 1: a read-only review of the two bake calls, the 16 and 47 mask tables, the one coverage field, and the literal border seam. Result: PASS on all six points. The non-object guard is at src/art/autotile.ts:139-143. The document checks are at :145-169. The shared range check is at :78-94. Both calls bake with `bakeRecipe` at :104-111. Defaults are at :9 and :143. The 16-mask bits and the index-equals-mask path are at :11 and :113-114. `BLOB47_MASKS` and `canonicalBlobMask` are at :13 and :23-38. The coverage field is at :41-72 and :124. The lattice of period `tile - 1` is at :40 and :115-122. The bevel quarter circle is `Math.hypot` at :63. The inner-corner quarter circle is `Math.hypot` at :69, which is the guide's own radius-equals-skirt cut. `autotileBorderSeam` is at :183-193. `tileSeam` was not edited. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All four working blobs match the Files table. Step size against the kit is 349 (+348 -1), exit 0. Step size against 189fcc6e is 1098 because of the three kit docs (511 + 140 + 98 = 749). Every new `??` uses a named const (`ZERO` or `D.tile`, `D.ditherWidth`, `D.bevel`, `D.overhang`, `D.seed`). No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `src/art/autotile.ts` imports only `src/art/`. No `Math.random`, `Math.atan2` or `setTimeout`. `Math.hypot` is the guide's bevel and inner-corner formula. The seven pins are unchanged. check:diff findings 0. No `cleanEdge`, no new doc kind, and no schema change. It changed nothing.
- Self-review: Done means, a 16-mask and 47-mask autotile baker with a literal neighbour-border check: done. Green 1708/0, floor 1708, tools tsc 0, depcruise 0 (220 modules, 643 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 349 (+348 -1), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4373, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 349 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited. `src/art/tile-seamless.ts` was not edited.
The step-size command named in the guide, run against 189fcc6e, counts the kit docs as well as this step. The product count against the kit commit is 349, which is the trial figure.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts only (`ZERO` and the `AUTOTILE_DEFAULTS` fields). `check:diff` findings are 0.
Law 13: the side cap stays `RECIPE_MAX_DIM` 256. The largest atlas is 256 by 192. Tile is only 16 or 32. A bad mask, a bad tile, a dither width outside `0..4`, a bevel outside `0..2`, an overhang outside `0..4`, a bad seed, or an unknown trim returns `recipeInvalid`. The bake is one pass over the atlas. Input documents and input buffers are not mutated. No timer.
`Math.hypot` is the guide's own bevel and inner-corner distance. It is not a deviation. `check:law` is OK.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1h was started.
