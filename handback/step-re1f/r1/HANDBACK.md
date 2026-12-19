# Hand-back step-re1f r1
Step file: docs/maker/steps/step-re1f.md (r1, sha256 e46aca39b1db1664a40a3bbb38d3a64975b06484edaed7894cd20e83205e20ca, 630 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 15ec42c6f27b79a426d9ce284aa97009bae059b6 (the RE1f r1 kit commit, and origin/main at the cut; parent c1335a548d0727a2e45cb45f8f71daaaaa24a71b, the RE1e r1 post-merge QA check, docs only, after 2ed50b2ea75615dd913ecd1e570ed9dc0b8facd2)     Head commit: 933cb7b4366d17585f22036134cb4c9911bd366f     Tree: 60853ed2afb3b4e60bbe937d3d247e45145e118f     Branch: step/re1f-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut from 2ed50b2, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eighteen blobs match the Files table.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 18 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/runtime`, `tools/art-bake`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests, the plants and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1441
ℹ suites 0
ℹ pass 1441
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1441, floor 1441)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 15ec42c6)
tests/FLOOR is 1441.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`sh scripts/step-size.sh 15ec42c6f27b79a426d9ce284aa97009bae059b6` on the clean code tree: step-size: 327 changed lines (+266 -61) against 15ec42c6: 150-400: normal
Not measured against 2ed50b2. That would also count the kit's docs and the docs-only c1335a5.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test and 4 is two tests.
plant a bake-recipes keeps recipe field on exported map object instead of deleting it: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b bake-recipes hardcodes tile 32 instead of resolveRecipeTile: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c bake-recipes omits frozen PNG from exported assets: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
plant d game.ts allows recipes/ to ship in KEEP_OUT: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
plant e maker/export.ts omits recipeArtRows from testGate: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f bake-recipes reports wrong error code instead of recipeRefMissing: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18983, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS.
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
Checks 16 and 17 report page errors 0. Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. This step did not edit those files, so the lines did not move. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). No literal `art-bake` substring under src/. `.dependency-cruiser.cjs` was not edited.

## Shipped tests (sha256)
400f0b469785837f26046ecd59a868e16edbfe36f0d1f708361269e6f2323d91  tests/tools/re1f-export-recipes.test.ts
Git blob 1390256c0f5982a60fb6253f2a78dd18b4ca3e24, the Files table. The step file pins that blob, not a separate tests sha256 table. The five modified test blobs also match the Files table.

## Helpers & self-review
- Helper 1: a read-only review of the frozen-PNG bake, the removal of exportRecipeRows and recipeExportDeferred, the demo moss-crate placement, the artBox identity fix, QA note 1, and the Files-table fence. Result: PASS. No product deviation. The eighteen blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the src eslint restricted-globals list, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new bare literal to the right of `??` in src or tools. tests/FLOOR is 1441 and a newline. `tools/export/bake-recipes.ts` imports no node builtin. It changed nothing.
- Self-review: Acceptance step size 327 (+266 -61): done. Green 1441/0, floor 1441, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean and tools tsc the three known errors: done. b2s 37 ok, SMOKE PASS, port 18983: done. plants PLANTS PASS, all six CAUGHT, restored clean: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eighteen Files rows plus this hand-back set, done; G7 327 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eighteen blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core` and `src/sim` were not touched.
Law 12: the only new `??` is `text[path] ?? EMPTY_JSON` at tools/export/bake-recipes.ts:23. `EMPTY_JSON` is the named const `"{}"` at tools/export/bake-recipes.ts:8. The scene key at tools/play-stage/board.ts:171 uses `|| ""`, not `?? ""`.
Law 13: export baking uses one module-level `createRecipeCache()` at tools/export/bake-recipes.ts:9, the existing cache bounded at 64 entries and 8 MiB. `scene()` rebuilds `artBox` only when it is null or the unit-sprite key changes, and merges `recipeArt.assets` into that same object, at tools/play-stage/board.ts:171. The next line keeps that object (`const assets = artBox` at tools/play-stage/board.ts:172), so SceneLink identity holds across frames. Nothing retained grows with frames.
`encodePngBytes` is exported at src/editor/stage/recipe-art.ts:67 and `encodePngDataUrl` calls it at src/editor/stage/recipe-art.ts:96. `bakeRecipesForExport` is called at tools/export/game.ts:13. `KEEP_OUT` still lists `recipes/` at tools/export/game.ts:4. A missing used recipe throws `Can't build: recipeRefMissing` at tools/export/bake-recipes.ts:43. A bad ref throws `Can't build: recipeInvalid` at tools/export/bake-recipes.ts:35 and tools/export/bake-recipes.ts:39. A failed bake throws `Can't build: ${res.code}` at tools/export/bake-recipes.ts:50, so `recipeInvalid` and `recipeOverBudget` pass through. The frozen id is `asset_` plus the first 16 hex chars of the PNG's SHA-256, written as `${assetId}.png`, at tools/export/bake-recipes.ts:53. The anchor is `{ x: foot[0], y: foot[1], units: "px" }` and shadow is added only when `b.shadow.length > 0`, at tools/export/bake-recipes.ts:57. `recipe` is deleted at tools/export/bake-recipes.ts:60.
`exportRecipeRows` and the `recipeExportDeferred` sentence are gone. `src/project/read/index.ts:13` exports `readProjectRecipes` only. `src/editor/project/test-gate.ts:17` still has the three recipe sentences and not `recipeExportDeferred`. `testGate` receives `recipeArtRows(parsed.files)` at tools/maker/export.ts:29. `packTemplate` copies `recipes/moss-crate@1.json` when that source file exists and appends `moss-crate-1` at `{ c: 2, r: 5 }` with footprint `{ w: 1, h: 1 }`, at tools/project/pack-template.ts:85. QA note 1 clones `stage_clean` and `map_clean` from the valid docs at tests/tools/re1e-runtime-recipes.test.ts:114 and asserts `openSaved` succeeds at tests/tools/re1e-runtime-recipes.test.ts:120.
The spec-reporter shim and the browser path for the b2s smoke are how this machine runs the kit's counters. They were not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
A recipe editor and multi-recipe showcases stay post-M1. Not started.
