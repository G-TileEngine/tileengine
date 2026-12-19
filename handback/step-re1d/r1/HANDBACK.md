# Hand-back step-re1d r1
Step file: docs/maker/steps/step-re1d.md (r1, sha256 585e1d5d658508d791049404378c45852408ed58bbeadfbbfb2f3ede5abdffb6, 618 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: bfe009a97a5b55e13d64a387429479d542ce9c34 (the RE1d r1 kit commit on main; parent a80378228228474f28f008785c684ca61d9b18e8, the RE1c2 r1 post-merge QA check, docs only, after c6a2a482)     Head commit: 86532c91ca756e447183869afded1f30cc94c0bf     Tree: 107651dfc3a504a8ffa611d5822f8f8596dcafad     Branch: step/re1d-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut from c6a2a482, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The twelve blobs match the Files table.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 12 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/runtime`, `tools/art-bake`, `data`, `fixtures`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No recipe-editing UI. Runtime and Test canvas draws stay out.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `TMPDIR` was set to a writable directory with free inodes before `npm ci`, green, the plants and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1430
ℹ suites 0
ℹ pass 1430
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1430, floor 1430)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base bfe009a9)
tests/FLOOR is 1430.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`sh scripts/step-size.sh bfe009a97a5b55e13d64a387429479d542ce9c34` on the clean code tree: step-size: 385 changed lines (+359 -26) against bfe009a9: 150-400: normal
Not measured against c6a2a482. That would also count the kit's docs and the docs-only a803782.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test, 4 is two tests, and 6 is three tests.
plant a tile-48 base art crops instead of expanding canvas and foot bounds: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b unused prototype-named legend keys bypass validateArtRecipe: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c recipe: null counts as hasRecipe and reports both assetId and recipe: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d params key __proto__ skips recipeParamInvalid by dropping Object.hasOwn: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant e recipeArtRows downgrades used invalid recipe from hard to warning: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f Objects picker omits recipe chips: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 6 failing -> CAUGHT
plant g recipe-pictures hardcodes tile 32 instead of resolveRecipeTile: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant h addRecipeObject writes assetId instead of recipe ref: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18983, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. This step did not edit those files, so the lines did not move. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
No new dependency. No page published. gh-pages was not published. No literal `art-bake` substring under src/. `.dependency-cruiser.cjs` was not edited.

## Shipped tests (sha256)
f7149e9f12a5b10dcb54b4b1f8530a38ddcb50022bddaa0c4402ab361b04a301  tests/art/re1d-recipe-fixes.test.ts
32aecb511fe7267576c5ee3ee840290360a625a811d96a952d594580497b584b  tests/tools/re1d-editor-recipes.test.ts
Git blobs 0d5d3d22a26cf7d7c20dc4bd020810ebc10aae63 and f383a3f95b51e4ba04e809ffd2cdc2722dd9e546, the Files table. The step file pins those blobs, not a separate tests sha256 table.

## Helpers & self-review
- Helper 1: a read-only review of rulings 1-8, the named base-tile constants, the tile-48 canvas, the legend-key check, the null recipe wording, the structured missing-ref detail, the editor draws, and the Files-table fence. Result: PASS. No product deviation. The twelve blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the src and tools eslint restricted-globals list, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new bare literal to the right of `??` in src or tools. tests/FLOOR is 1430 and a newline. `src/editor/stage/recipe-art.ts` imports no node builtin. It changed nothing.
- Self-review: Acceptance step size 385 (+359 -26): done. Green 1430/0, floor 1430, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean and tools tsc the three known errors: done. b2s 37 ok and SMOKE PASS: done. plants PLANTS PASS, all eight CAUGHT, restored clean: done. Checks r1 7/7: done. The four pins: done. QA checklist: G1 the shipped tests are the guide blobs and the plants caught them, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the twelve Files rows plus this hand-back set, done; G7 385 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The twelve blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core` and `src/sim` were not touched. No recipe-editing control was added.
Law 12, the guide's named defaults, kept: `RECIPE_BASE_TILE_32` 32 and `RECIPE_BASE_TILE_48` 48 at src/art/recipe-bake.ts:10, exported from src/art/index.ts:6, and chosen at src/art/recipe-bake.ts:51. The canvas grows to the base sprite at src/art/recipe-bake.ts:54, still capped by `RECIPE_MAX_DIM`. `RECIPE_CHIP_PREFIX` is `recipe:` at src/editor/stage/recipe-art.ts:9. The PNG encoder names `ZERO_BYTE`, `BLOCK_MAX` and `ADLER_MOD` in that same file. The picture cache names `CELL_CSS` 48, `SWATCH` 28 and `URL_CACHE_MAX` 64 at tools/maker/recipe-pictures.ts:10-12. A missing recipe param or seed reads as null on the right of `??`, which law 12 allows. A null `recipe` is H2 `invalidValue` with detail `bad recipe object` at src/project/read/project-recipes.ts:85, never the both-asset wording. Prototype-named param keys use `Object.hasOwn` at src/project/read/project-recipes.ts:125. `recipeRefMissing` detail is the JSON object `{ ref, objectId, mapId }` at src/project/read/project-recipes.ts:113.
Law 13: the bake cache stays the existing 64-entry, 8 MiB cache. The PNG URL cache drops the oldest entry at 64, at tools/maker/recipe-pictures.ts:12 and :20. `recipeArtRows` is hard only when a map uses the bad recipe, otherwise a warning, at src/editor/stage/recipe-art.ts:43. Draws stay in the editor. Nothing retained grows with frames.
The spec-reporter shim and the browser path for the b2s smoke are how this machine runs the kit's counters. They were not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE1e can draw recipes on the runtime and Test canvases, add the moss-crate showcase fixture, and decide whether `recipeArtRows` blocks Test. Export baking and a recipe editor stay later. Not started.
