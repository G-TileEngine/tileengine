# Hand-back step-re1e r1
Step file: docs/maker/steps/step-re1e.md (r1, sha256 30f94242a8044fbe9bce10afddcf778ab83dab5327d40e59b06d5afc74346ae2, 361 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 5df159f58bd6604e626e8b18368a3002f4a36864 (the RE1e r1 kit commit on main; parent 55b717cf84e0ed8114be42d4e8c77daaa9bde704, the RE1d r1 post-merge QA check, docs only, after e7527fb)     Head commit: 34563eee60b246c01eaa847b05adec7c027b9be3     Tree: e8a15a8cfffe8c90d6f874d9ee9d225f002fe3d8     Branch: step/re1e-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut from e7527fb, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten blobs match the Files table.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/runtime`, `tools/art-bake`, `package.json` or `package-lock.json` file changed. `data/templates/demo.tileproj` was not edited. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `TMPDIR` was set to a writable directory with free inodes before `npm ci`, green, the plants and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1436
ℹ suites 0
ℹ pass 1436
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1436, floor 1436)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 5df159f5)
tests/FLOOR is 1436.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`sh scripts/step-size.sh 5df159f58bd6604e626e8b18368a3002f4a36864` on the clean code tree: step-size: 199 changed lines (+187 -12) against 5df159f5: 150-400: normal
Not measured against e7527fb. That would also count the kit's docs and the docs-only 55b717c.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test, 4 is two tests, and 6 is three tests.
plant a resolveParams uses plain object so declared __proto__ param is lost: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b recipeArtRows ignores stageId scope and flags off-stage bad recipe as hard: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c test-launch omits recipeArtRows from testGate: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d openProject drops artRecipes from PlayDocs: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 6 failing -> CAUGHT
plant e recipe-objects hardcodes tile 32 instead of resolveRecipeTile: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
plant f board passes recipe pixels through sized() or drops them: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 6 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18983, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 1. 35 ok lines, 2 FAIL lines, SMOKE FAIL.
FAIL 11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 2, look memory 33.25 MiB
FAIL 11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 8, look memory 27.89 MiB
The same two FAIL lines, with the same resize counts, also happened on the kit commit 5df159f before this step's code. texStorage2D stayed 0 and the GL canvas size did not change. Every other check passed. The guide blobs were not changed to chase it. Not a product edit.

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
b86127462e2e78a81ad99ab7c7155c2493ba4c1134523b7c3a45344133f32058  tests/tools/re1e-runtime-recipes.test.ts
Git blob 95e339e47d35325ba5153a7508013b8a14cdebf8, the Files table. The step file pins that blob, not a separate tests sha256 table.

## Helpers & self-review
- Helper 1: a read-only review of rulings 1-3, the null-prototype resolveParams, the stage-scoped recipeArtRows wiring, the play-stage draw path, the moss-crate fixture, and the Files-table fence. Result: PASS. No product deviation. The ten blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the src and tools eslint restricted-globals list, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new bare literal to the right of `??` in src or tools. tests/FLOOR is 1436 and a newline. `tools/play-stage/recipe-objects.ts` imports no editor module and no node builtin. It changed nothing.
- Self-review: Acceptance step size 199 (+187 -12): done. Green 1436/0, floor 1436, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean and tools tsc the three known errors: done. b2s did not print 37 ok. It printed 35 ok and 2 FAIL, and the kit commit failed the same two lines. plants PLANTS PASS, all six CAUGHT, restored clean: done. Checks r1 7/7: done. The four pins: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows plus this hand-back set, done; G7 199 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 the smoke line is not met on this machine, and it is also not met on the kit commit.

## Decisions & deviations
No product deviation. The ten blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core` and `src/sim` were not touched. The demo template was not touched.
Law 12: `resolveParams` builds its map with `Object.create(null)` at src/art/recipe-bake.ts:19 and reads an own value with `Object.hasOwn` at src/art/recipe-bake.ts:25, so a declared `__proto__` param keeps its default and an explicit own value. No new numeric default. A missing recipe param or seed reads as null on the right of `??` at tools/play-stage/recipe-objects.ts:33, which law 12 allows. `recipeArtRows` takes an optional stage id at src/editor/stage/recipe-art.ts:26 and limits used refs to that stage's map at src/editor/stage/recipe-art.ts:31. `testGate` receives those rows at tools/maker/test-launch.ts:32. `PlayDocs.artRecipes` is optional at tools/play-stage/load.ts:24 and is attached only when the project has recipes, at tools/play-stage/project.ts:99.
Law 13: the play draw uses one module-level `createRecipeCache()` at tools/play-stage/recipe-objects.ts:11, keyed by ref, params, seed and `resolveRecipeTile(map, settings)` at tools/play-stage/recipe-objects.ts:18. The foot anchor is in px at tools/play-stage/recipe-objects.ts:35. When no recipe pixels were baked, `play.pixels` stays the existing sized function, at tools/play-stage/board.ts:147. Nothing retained grows with frames.
The spec-reporter shim and the browser path for the b2s smoke are how this machine runs the kit's counters. They were not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE1f can place moss-crate@1 in the demo template, bake a frozen PNG, and remove the export-deferred guard. A recipe editor stays later. Not started.
