# Hand-back step-re1c1 r1
Step file: docs/maker/steps/step-re1c1.md (r3, sha256 1db46f5affaebae6d93155acf45d5213f58cfb0d67b6c0784b947d360fc463c5, 635 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 6f38deb4b68ebeb8e635394f7b4f148712051cd7 (the RE1c1 r3 kit commit on main; parent c2d9aba42b25890b7343b861a3a1bf36e380a415, the RE1b r1 post-merge QA check, docs only)     Head commit: cf5be26ed4f3be9fabc0da49f25ec7f463fa61bf     Tree: 07a8f5ad347ef684a50215b0d75f7ac5f5be44f3     Branch: step/re1c1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten blobs match the Files table. Guide r3 applies the 18 Dec rulings and the prototype-name must-fix. Neither the r1 nor the r2 kit was built, so the branch name stays r1.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/editor`, `src/runtime`, `tools`, `data`, `fixtures`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. `readProject` was not wired to `objects[].recipe`.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `TMPDIR` was set to a writable directory with free inodes before `npm ci`, green, the plants and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1415
ℹ suites 0
ℹ pass 1415
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1415, floor 1415)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (199 modules, 561 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 6f38deb4)
tests/FLOOR is 1415.
Checks r1 tests 7/7, all inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`sh scripts/step-size.sh 6f38deb4b68ebeb8e635394f7b4f148712051cd7` on the clean code tree: step-size: 398 changed lines (+361 -37) against 6f38deb4: 150-400: normal
Not measured against f60600b4. That would also count the kit's docs and the docs-only c2d9aba4.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test.
plant a cache hit returns stored object directly without cloning: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b validateArtRecipe allows unknown top-level keys: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c validateArtRecipe allows undeclared when.param: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d readRecipeDoc ignores 64 KiB file size cap: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant e recipePathOf allows path traversal: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f resolveRecipeTile ignores settings.tileSize: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant g base op ignores the caller's tile: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant h art validator looks up op and shade kinds on the inherited prototype: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant i readRecipeDoc looks up op and shade kinds on the inherited prototype: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant j bakeRecipe accepts a missing, 0, negative or non-integer tile: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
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
83e848158b4219e98b6be89050c053aba25232d558b4b1dbac49c230437e4a16  tests/art/re1c1-cache.test.ts
3d9904ecc4565739563c70087602a3cba0b44c4100654ac155f0f39ee8e2d80a  tests/project/re1c1-recipe-doc.test.ts
ea8f8107d3a4d27f7ffc1d51020b21cce2be69ea8677e002f3ba6912b6ba2193  tests/art/re1b-recipe.test.ts
Git blobs a31cbf9e21f553170c74ed1dd9b96706375899cf, 7b0d7da20a408bdd73db4d0b0fa3c1150cfc8bb1 and 83406fa40287b9b2d252118968578f536ea5980e, the Files table. The step file pins those blobs, not a separate tests sha256 table.

## Helpers & self-review
- Helper 1: a read-only review of rulings 1-16, the clone on miss and hit, the required tile, the invalidValue gate, Object.hasOwn on the key tables, the reader boundary, and the Files-table fence. Result: PASS. No product deviation. The ten blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the src eslint restricted-globals list, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new `??` in src. tests/FLOOR is 1415 and a newline. The `?? 0` sites are in the cache test, which law 12 does not scan. It changed nothing.
- Self-review: Acceptance step size 398 (+361 -37): done. Green 1415/0, floor 1415, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean and tools tsc the three known errors: done. b2s 37 ok and SMOKE PASS: done. plants PLANTS PASS, all ten CAUGHT, restored clean: done. Checks r1 7/7: done. The four pins: done. QA checklist: G1 the shipped tests are the guide blobs and the plants caught them, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows plus this hand-back set, done; G7 398 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The ten blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. No project-level `objects[].recipe` wiring. Reader legend checks for missing place-row characters and unused prototype-named legend keys stay out, as ruling 13 allows. `RECIPE_FALLBACK_TILE` was not added. `RECIPE_DEFAULT_TILE` was removed.
Law 12, the guide's named defaults, kept: `RECIPE_MAX_FILE_BYTES` 65536 at src/project/read/recipe.ts:11. `RECIPE_MAX_PROJECT` 256 at src/project/read/recipe.ts:12. `RECIPE_DEFAULT_SEED` 0 at src/project/read/recipe.ts:13 and still `RECIPE_DEFAULT_SEED` 0 at src/art/recipe-validate.ts:13. `RECIPE_MIN_SEED` 0 at src/project/read/recipe.ts:15. `RECIPE_MAX_SEED` 4294967295 at src/project/read/recipe.ts:16. `resolveRecipeTile` ends at the existing `TILE_SIZE_DEFAULT` 16 (src/project/read/placed.ts:6) at src/project/read/recipe.ts:66. An undefined seed reads as `RECIPE_DEFAULT_SEED` at src/art/recipe-bake.ts:49 and src/art/recipe-cache.ts:22. A missing, 0, negative or non-integer tile returns `invalidValue` before any bake or cache lookup at src/art/recipe-bake.ts:46 and src/art/recipe-cache.ts:21. No new `??` in src.
Law 13: the cache stays a `Map` capped at 64 entries and 8 MiB of RGBA. A hit and a miss both return `cloneBaked` (src/art/recipe-cache.ts:8, :30, :41), so mutating a returned bake cannot change the stored entry. The stored bake is the original. A bake larger than the byte cap is not stored. The reader measures re-serialised JSON against the 64 KiB cap at src/project/read/recipe.ts:139. Nothing retained grows with frames.
The spec-reporter shim and the browser path for the b2s smoke are how this machine runs the kit's counters. They were not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE1c2 can wire `objects[].recipe` into `readProject`, enforce the uint32 seed on that field, and add the `recipeExportDeferred` guard. The cache still trusts `ref`. Unknown unused prototype-named legend keys stay deferred. Not started.
