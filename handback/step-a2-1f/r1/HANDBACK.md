# Hand-back step-a2-1f r1
Step file: docs/maker/steps/step-a2-1f.md (sha256 183f3c74336661d4bd9f5ddb87da4d0016b44157f35ac876b21b6b6ce24a9716, 376 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 52ac091a5381e9408a41a821dc132e66165ef3e5 (the A2-1f r1 kit commit, and origin/main at the cut; parent a832211bfe6b1d151be15ff0dff1ae81007cc165, a docs-only child of the A2-1e merge)     Head commit: bde065c669800f524568645a7c65e618dbdface8     Tree: a44e13fcf2d4901ebe79311920efb22a13ae7913     Branch: step/a2-1f-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from a832211b, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-validate.ts`, `src/art/sel-out.ts` and `src/project/` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No Sketchbook view, no PNG export, and no lighting change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1698
ℹ suites 9
ℹ pass 1698
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1698, floor 1698)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (218 modules, 631 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 52ac091a is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1698. `node --test tests/art/a2-1f-normal-map.test.ts tests/art/a2-1e-mirror-shadow.test.ts tests/recipe-parity.test.ts` passed 15 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh 52ac091a5381e9408a41a821dc132e66165ef3e5` on the clean code tree: step-size: 276 changed lines (+275 -1) against 52ac091a: 150-400: normal
Exit 0. It matches the guide trial (`276`, `+275 -1`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh a832211bfe6b1d151be15ff0dff1ae81007cc165` prints step-size: 728 changed lines (+727 -1) against a832211b: over 500: rejected (split the step), exit 1. The extra 452 lines are the two kit docs this step did not author (the guide 376 and the kit review 76). 276 + 452 = 728. The product diff is the 276.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4371, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 218 modules, 631 dependencies, 0 violations. A2-1e was 217 modules and 627 dependencies. This slice adds `src/art/normal-map.ts` and its re-export, so the count grows by one module and the new edges. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. `bakeRecipeNormalMap` returns a derived pre-outline normal map and writes nothing into a project.

## Shipped tests (sha256)
c9143846ee9964a3f02cb0daa8a60e0d65844eb1ed8d3320d33d544ead6151da  src/art/normal-map.ts
ecc6d2372f2b912cd4783d08dd48fe94e44fbc5a832d17905aa194def88c7ae2  src/art/index.ts
50035e6fa2a00cdc49d40e5c502aecc4bed12ca0fa885c8865870d007e05cc30  tests/art/a2-1f-normal-map.test.ts
f7fb0b34e1742dd9dcfa3b55e171f47b3a71c8e9f1abb20d5230596d686d0321  tests/FLOOR
Git blobs match the Files table: normal-map.ts 7290bfd8bc8bc5ffd061ebde08fa1f9b300e5fae, index.ts 3f4df3318b93dafcffc479d3ab52d88e0c68d8b9, a2-1f-normal-map.test.ts ce540d603c7a62ecb2b1c16e9703567fb497454a, tests/FLOOR 4e43fed58372fd7e9db11476f0c56bf30f751c06.

## Helpers & self-review
- Helper 1: a read-only review of the Chamfer height, the per-op span, the luminance mix, the Sobel pack and the recipe helper. Result: PASS on all seven points. Input and `RangeError` bounds are at src/art/normal-map.ts:12, :15 and :64-74. Inside is alpha not 0 and owner >= 0 at :77-78. Chamfer constants are at :6-7. The two-pass distance is at :21-59. The span is `min(region max, NORMAL_BEVEL_PX * 3)` at :93. Rec. 709 weights are at :8. Default `lumaWeight` is at :75 and the mix is at :94-95. Sobel and the pack are at :10 and :107-111. The shallow copy deletes v2 `finish` only at :118-123. `bakeRecipeInspect` is called at :125 and `opIndex` is the owner at :129. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All four working blobs match the Files table. Step size against the kit is 276 (+275 -1), exit 0. Step size against a832211b is 728 because of the two kit docs (376 + 76 = 452). Every new `??` uses a named const (`ZERO`, `NORMAL_LUMA_WEIGHT`, `CLEAR`, `OPAQUE`, `NO_OWNER`). No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `src/art/normal-map.ts` imports only `src/art/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. `Math.round` is used in the pack, which the guide specifies. The seven pins are unchanged. check:diff findings 0. No Sketchbook view, no PNG export, and no lighting change. It changed nothing.
- Self-review: Done means, a derived pre-outline tangent-space normal map: done. Green 1698/0, floor 1698, tools tsc 0, depcruise 0 (218 modules, 631 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 276 (+275 -1), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4371, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 276 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The step-size command named in the guide, run against a832211b, counts the kit docs as well as this step. The product count against the kit commit is 276, which is the trial figure.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts only (`ZERO`, `NORMAL_LUMA_WEIGHT`, `CLEAR`, `OPAQUE`, `NO_OWNER`). `lumaWeight: 0` is kept, because `??` does not replace it. `check:diff` findings are 0.
Law 13: the side cap stays `RECIPE_MAX_DIM` 256. A size outside `1..256`, or a buffer whose length is not `w * h * 4` (or `w * h` for the owner), throws `RangeError`. The Chamfer and Sobel buffers are one pass each over `w * h`. Input documents and input buffers are not mutated. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1f was started.
