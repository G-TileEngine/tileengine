# Hand-back step-re1c2 r1
Step file: docs/maker/steps/step-re1c2.md (r3, sha256 75e3cc59e1a2a3294732891b3a4244655e1c57051fdb850e37d7aafb0d8105b3, 464 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 8f3befb70ba214a7452e384ee0a82567b6e321ae (the RE1c2 r3 kit commit on main; parent 7d07fdc773bd3db01af823149b3280a1cd4ac547, the RE1c1 r1 record, docs only, after merge dab56b9 of PR #172)     Head commit: fea8ba83a01faa091f819b704ca9037a8c993650     Tree: bbb6d2c403a299e796b32cf1a31444e6205990a3     Branch: step/re1c2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was stacked on the RE1c1 r3 trial, before this kit. This branch is cut from the kit commit, which already contains merged RE1c1 r3, so the code tree includes the kit's docs and is not that trial tree. The nine blobs match the Files table. Guide r3 is a restack of r2 onto RE1c1 r3 with no RE1c2 code change. Neither the r1 nor the r2 kit was built, so the branch name stays r1.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `.dependency-cruiser.cjs`, `src/art`, `src/core`, `src/sim`, `src/runtime`, `tools/art-bake`, `data`, `fixtures`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No Editor or Test drawing of recipes.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `TMPDIR` was set to a writable directory with free inodes before `npm ci`, green, the plants and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1420
ℹ suites 0
ℹ pass 1420
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1420, floor 1420)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (200 modules, 564 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 8f3befb7)
tests/FLOOR is 1420.
Checks r1 tests 7/7, all inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`sh scripts/step-size.sh 8f3befb70ba214a7452e384ee0a82567b6e321ae` on the clean code tree: step-size: 309 changed lines (+302 -7) against 8f3befb7: 150-400: normal
Not measured against f60600b4, and not against a main that lacks RE1c1 r3.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test.
plant a mutual exclusion skips objects carrying both assetId and recipe: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b path traversal ref reported as invalidValue instead of H4 recipeInvalid: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c missing recipe ref skips H3 recipeRefMissing: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d non-integer or out-of-range seed accepted without H2 invalidValue: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant g seed below 0 (negative) accepted as uint32: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant e exportRecipeRows fails to flag recipeExportDeferred: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f gameZip fails to reject recipe objects with recipeExportDeferred: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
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
ca32debd582dbc7f6a9ce8ce49aa59c569186f772588175c7f2e18984dcecc8c  tests/project/re1c2-project-recipe.test.ts
Git blob f930c416a7785b39ce5330f0409d7b1ae9ef6145, the Files table. The step file pins that blob, not a separate tests sha256 table.

## Helpers & self-review
- Helper 1: a read-only review of rulings 1-14, the recipe folder reader, mutual exclusion, ref trust, the uint32 seed, the export guard, and the Files-table fence. Result: PASS. No product deviation. The nine blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the src and tools eslint restricted-globals list, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new `??` in src or tools. The one-line try/catch in tools/export/game.ts is not a rule 8 hit. tests/FLOOR is 1420 and a newline. It changed nothing.
- Self-review: Acceptance step size 309 (+302 -7): done. Green 1420/0, floor 1420, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean and tools tsc the three known errors: done. b2s 37 ok and SMOKE PASS: done. plants PLANTS PASS, all seven CAUGHT, restored clean: done. Checks r1 7/7: done. The four pins: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the nine Files rows plus this hand-back set, done; G7 309 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The nine blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. No Editor or Test drawing. No tile is passed to `bakeRecipe` or `getOrBake`.
Law 12: this step adds no new numeric default. It reuses `RECIPE_MIN_SEED` 0, `RECIPE_MAX_SEED` 4294967295 and `RECIPE_MAX_PROJECT` 256 from src/project/read/recipe.ts. A seed that is missing writes no row, at src/project/read/project-recipes.ts:95, so the absent seed stays the existing `RECIPE_DEFAULT_SEED` 0. A non-integer, negative, or over-max seed is H2 `invalidValue` on that same line. Both or neither `assetId` and `recipe` is H2 `invalidValue` at src/project/read/project-recipes.ts:83. An unsafe ref is H4 `recipeInvalid` at src/project/read/project-recipes.ts:103. A well-formed missing ref is H3 `recipeRefMissing` at src/project/read/project-recipes.ts:112, and the detail is the ref string. No new `??` in src or tools.
Law 13: the project cap is `RECIPE_MAX_PROJECT` at src/project/read/project-recipes.ts:69, hard only when a used ref exists, otherwise a warning. A bad recipe doc is hard only when an active map uses that ref, otherwise a warning. `exportRecipeRows` refuses any map object that carries `recipe`, at src/project/read/project-recipes.ts:140 and :149, including an unused map. `gameZip` throws before it builds, at tools/export/game.ts:23, and `KEEP_OUT` excludes the recipes folder at tools/export/game.ts:3. `buildGame` feeds those rows to `testGate` at tools/maker/export.ts:29. Nothing retained grows with frames.
The spec-reporter shim and the browser path for the b2s smoke are how this machine runs the kit's counters. They were not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE1d can bake from the stored recipes. The bake caller must pass `resolveRecipeTile(map, settings)`. Palette and built-in base-id errors, the `recipeRefMissing` detail shape, narrowing the export guard to selected stages, and invalid JSON under the recipes folder stay deferred. Not started.
