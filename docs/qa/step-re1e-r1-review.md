# QA branch review: Step RE1e r1 hand-back (step/re1e-r1-chatA, PR not yet opened)

QA & Build Guard, 19 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify-*.sh was run. Nothing pushed, merged, edited or published.

## Verdict: OK TO OPEN PR & MERGE

Every CoS claim reproduces on my own reruns. The branch code is byte-equal to the EA RE1e r1 trial patch that the kit review passed (OK TO SEND), and all 5 scope items behave as specified on the real branch tip. The b2s smoke passes 37/37 on the tip and on the base here, so ChatA's check 11 failure does not reproduce and is not a regression from this step. No must-fixes.

## Refs and commits

| Item | Result |
|---|---|
| Remote refs | main `5df159f58bd6604e626e8b18368a3002f4a36864` (RE1e r1 kit commit); branch `754a794a74acb7425c36da81dbcb20e6f22f00f7`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (unchanged). Highest PR ref is #174, so no RE1e PR exists yet |
| Commits | 2, 0 merges, merge-base with main 5df159f5; noreply author. Code head `34563eee60b246c01eaa847b05adec7c027b9be3`, tree `e8a15a8cfffe8c90d6f874d9ee9d225f002fe3d8`, parent 5df159f5, 03:22:11. Tip `754a794a`, tree `929e5d5b26aca80d3c7455efdbd8ca1a3a858f7c`, 04:13:45 |
| Kit commit | 5df159f5 adds docs/maker/steps/step-re1e.md (sha256 30f94242...), handoff/steps/tests/step-re1e/plants-re1e.py (18549c13...) and SHA256SUMS (67072e11...), on top of the docs-only 55b717cf |
| CoS note | VERIFY-NOTE.md sha256 `f2843c878066e22c4c500864896d5b75f5394b4bf31f6ad47c5bf5c687d92057`, matches. Its greens were not relied on |
| Merge tree | `git merge-tree --write-tree origin/main 754a794a` = `929e5d5b26aca80d3c7455efdbd8ca1a3a858f7c`, the tip tree, clean |

## Diff and blobs

- Code diff 5df159f5..34563eee touches exactly the 10 Files-table paths, all mode 100644. After blobs: data/recipes/moss-crate@1.json `303d7a6`, src/art/recipe-bake.ts `956f126`, src/editor/stage/recipe-art.ts `2f53b36`, tests/FLOOR `ede42cd`, re1e-runtime-recipes test `95e339e`, tools/maker/test-launch.ts `4df4ccd`, tools/play-stage/board.ts `2303f7c`, load.ts `2f4037b`, project.ts `8395cb4`, recipe-objects.ts `ac43190`. All match the Files table.
- Hand-back commit adds only `handback/step-re1e/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- The code diff, and the tip diff without handback/, are byte-equal to `re1e-trial.patch` (all sha256 `56db348c9eb7829f17d57768ffed2cba71b09aef1014218b0a5c07ddcaa0f093`).
- The patch on e7527fb0 rebuilds trial tree `423660e64e45327a1ed3d9d5c8c755208e1783fe`. Subtrees equal across the trial tree, the code head and the tip: src `08fa09c0`, tools `ffd14522`, tests `23b1c496`, data `5be0af42`, fixtures `e1c53e1b`. handoff differs only because the kit was added on main.
- src/core, src/sim, src/runtime, tools/art-bake, data/templates, export tools, package files and .dependency-cruiser.cjs unchanged. No mode 100755 files.

## Reruns on the tip

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1436 tests, 1436 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1436, floor 1436); tests/FLOOR 1436 |
| depcruise | 0 violations (201 modules, 568 dependencies); tools/play-stage alone 0 (177 modules, 524 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (base 5df159f5), also with `node scripts/check-diff.ts 5df159f5` |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1e plants | plants-re1e.py on the clean tip: a to f all CAUGHT (6/6), restored clean, PLANTS PASS |
| b2s smoke, tip | ports 19017 and 19018, 37 ok, 0 FAIL, exit 0, SMOKE PASS each; check 11 zoom walk: 2D canvas resizes 0 at 390 and at 360 |
| b2s smoke, base 5df159f5 | port 19019 and port 19021, 37 ok, 0 FAIL, exit 0, SMOKE PASS; check 11 resizes 0 at 390 and 360 |
| Step size | 199 changed lines (+187 -12) against 5df159f5, on the code head and the tip |
| Hand-back paths | handback-paths.py: `handback paths: 0 hits` |
| Box paths | box-paths PASS on the hand-back folder and the 10 changed files; 0 matches for the pattern '/workspace\|/tmp/\|/home/\|file:/' in the changed and hand-back files and in added diff lines |
| Shipped test | sha256 `b8612746...` as HANDBACK says; blob 95e339e4 |
| Status | clean after all runs |

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## The 5 scope items on the branch (own probes)

1. **Test / runtime recipe draws.** Tile from `resolveRecipeTile(map, settings)` (recipe-objects.ts:18); one module-level `createRecipeCache()` (:11); `objectsWithRecipes` runs once per createPlay (board.ts:97). At tile 32 the recipe objects draw 19x27 with anchor {x:10,y:26} and the crate shadow, pixels hash 5c8bbaec...; at tile 48, 27x40 with anchor {x:14,y:39}. A second placement with params moss 0 gets its own asset id and different pixels. Repeated scene() and pixels() calls return the same pixels object and objects array, so redraws do not rebake. With no recipes, docs carry no artRecipes and the scene objects equal objectsOf. recipe-objects.ts imports nothing from src/editor. Bad input never throws: a missing ref, recipe null, refs "__proto__" or "constructor", and a bad seed make openProject refuse with the reader's report line; a recipe file that fails validation loads and its object is not drawn; bad params (moss 99, unknown key, bad ramp) and a params key "__proto__" draw. PASS.
2. **Editor<->Test parity.** At tile 32 and tile 48 the editor cell PNG (recipeObjectPicture) is byte-identical to encodePngDataUrl of the runtime pixels (2886 and 5926 chars). SceneLink lists both placed recipe objects as standing draws with the same size and anchor. PASS.
3. **Showcase fixture.** data/recipes/moss-crate@1.json passes readRecipeDoc and validateArtRecipe. Tile 32: 19x27, foot [10,26], k 1.3, crate shadow, sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile 48: 27x40, foot [14,39], inside. PASS.
4. **Stage-scoped recipeArtRows in testGate.** On the demo fixture with two valid stages, through openSaved: a bad recipe used on the selected stage is hard and blocks Test with "An art recipe this project uses is invalid"; used only on the other stage, it is a warning for the selected stage and Test starts, and blocks when that other stage is selected; unused, it is a warning and Test starts; a good recipe gives no rows. With no stageId or an unknown one ("nope"), the check covers all maps, so a bad recipe used anywhere is hard. Prototype-named stageIds "__proto__" and "constructor" fall back to all maps in recipeArtRows; the launch then fails with "play: stage", as on earlier steps. PASS.
5. **resolveParams fix.** Declared params named "__proto__", "constructor", "toString", "valueOf", "hasOwnProperty" and "prototype", as int, bool and ramp: the default is honoured with 0 warnings, an explicit override is honoured with 0 warnings, a bad value falls back to the default with 1 warning, and default and override bakes differ. resolved has a null prototype. On base 5df159f5 the declared "__proto__" param was absent from resolved. Object.prototype unchanged. PASS.

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, branch, step sha and 361 lines, the 10 files, green counts, step size 199, plants a to f, the three tools tsc lines, the four pins, the shipped test sha256, and the do-not-touch list. Every line cite checks out: recipe-bake.ts:19 and :25; recipe-art.ts:26 and :31; test-launch.ts:32; load.ts:24; project.ts:99; recipe-objects.ts:11, :18, :33 and :35; board.ts:147.

**b2s check 11 note.** HANDBACK says, word for word: "Exit 1. 35 ok lines, 2 FAIL lines, SMOKE FAIL." followed by "FAIL 11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 2, look memory 33.25 MiB" and the same for @360 with "2D canvas resizes 8". It adds that the same two FAIL lines, with the same counts, happened on the kit commit 5df159f5, that it used Chromium revision 1259 (headless shell), and "Not a product edit." The self-review says "b2s did not print 37 ok. It printed 35 ok and 2 FAIL, and the kit commit failed the same two lines." and G10 says the smoke line "is not met on this machine, and it is also not met on the kit commit." The wording is honest and claims no SMOKE PASS. On this box, with google-chrome, the smoke passes 37/37 on the tip (twice) and on the base 5df159f5, with check 11 at 0 2D canvas resizes at 390 and 360. So the failure is tied to ChatA's browser build or environment, not to RE1e's code. Note only.

## Build law

- One clock / rAF: no requestAnimationFrame, timer or clock call in added lines.
- UNIT and TILE as the only pipes: the bake tile comes only from resolveRecipeTile(map, settings).
- No copied chess trees; own entry and pack unchanged.
- No scope creep and no RE1f leakage: only the 10 Files rows plus the hand-back set; the recipeExportDeferred export guard is kept; demo.tileproj untouched; no export baking; no recipe editor UI.
- Law 12: check:diff findings 0; the `??` right sides in added src and tools lines are null or fallbackPx.
- Law 13: only the existing bounded recipe cache; nothing grows with frames.
- 400-line cap: 199.

## Notes (not blocking)

1. ChatA's b2s check 11 failure (2D canvas resizes during the zoom walk, on its Chromium headless shell) does not reproduce here on the base or the tip. If it matters, it is a follow-up on ChatA's environment, outside this step.
2. Known kit-review notes stay notes: the shipped gate test's off-stage fixture lacks formatVersion, so it checks recipeArtRows only; RE1c1 plant g and RE1c2 plant a print NOT APPLIED; an unknown or empty stageId widens recipeArtRows to all maps; stageId "__proto__" fails with "play: stage" (pre-existing); data/recipes/moss-crate@1.json is placed in demo.tileproj only in RE1f; a recipe object whose recipe file fails validation is silently not drawn in Test.
3. HANDBACK says the builder ran Node v22.24.0 with a spec-reporter shim. I reran on Node v24 with the plants as written; results agree.
4. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording; no PR is open yet.

## Repro

1. Fresh anonymous clone; git ls-remote origin main refs/heads/step/re1e-r1-chatA gh-pages. Check the commit graph, diff paths and blobs against the Files table, the hand-back files, and cmp the code diff with re1e-trial.patch. Apply the patch on e7527fb0 and compare subtrees with 423660e6. `git merge-tree --write-tree origin/main 754a794a`.
2. On the tip: npm ci; npm run green; node scripts/check-diff.ts 5df159f5; npx depcruise tools/play-stage --config .dependency-cruiser.cjs; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; python3 handoff/steps/tests/step-re1e/plants-re1e.py .; b2s smoke on a non-zero port, also on a worktree at 5df159f5; sh scripts/step-size.sh 5df159f5; python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1e; node tools/checks/box-paths.ts; pins.
3. Open the demo fixture (tests/tools/demo-fixture.ts) with recipes/moss-crate@1.json and recipe objects through openProject and createPlay; inspect scene objects, assets and pixels at tile 32 and 48, repeat scene(), and compare with the editor recipeObjectPicture PNG. Try missing, invalid, null and prototype-named refs and bad params.
4. Bake data/recipes/moss-crate@1.json at tiles 32 and 48.
5. Build two valid stages in the demo fixture, put a bad-palette recipe on one stage only, and call openSaved for each stageId, none, unknown and prototype names.
6. Declare a param named "__proto__" or another prototype name (int, bool, ramp) and call resolveParams and bakeRecipe with no value, an override and a bad value; compare with base 5df159f5.
