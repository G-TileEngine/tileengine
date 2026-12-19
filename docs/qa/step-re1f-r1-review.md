# QA branch review: Step RE1f r1 hand-back (step/re1f-r1-chatA, PR not yet opened; final step of RE Milestone 1)

QA & Build Guard, 19 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify-*.sh was run. Nothing pushed, merged, edited or published.

## Verdict: OK TO OPEN PR & MERGE

Every CoS claim reproduces on my own reruns. The branch code is byte-equal to the EA RE1f r1 trial patch that the kit review passed (OK TO SEND), and all 4 RE1f behaviours hold on the real branch tip. No must-fixes.

## Refs and commits

| Item | Result |
|---|---|
| Remote refs | main `15ec42c6f27b79a426d9ce284aa97009bae059b6` (RE1f r1 kit commit); branch `6cf5be21e31d42cdbb905e1fb23cd69aa53207f9`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (unchanged). No PR head ref points at the tip, so no RE1f PR exists yet |
| Commits | 2, 0 merges, merge-base with main 15ec42c6; noreply author and committer. Code head `933cb7b4366d17585f22036134cb4c9911bd366f`, tree `60853ed2afb3b4e60bbe937d3d247e45145e118f`, parent 15ec42c6, 06:43:50 London. Tip `6cf5be21`, tree `65165711bbbf6ab9ae5bb97e8201b291f7fe8056`, 06:58:45 London |
| Kit commit | 15ec42c6 adds docs/maker/steps/step-re1f.md (sha256 e46aca39..., 630 lines), handoff/steps/tests/step-re1f/plants-re1f.py (353ad653...) and SHA256SUMS (2d86771a...), unchanged on the tip. Between 2ed50b2e and 15ec42c6 only docs and kit files were added |
| CoS note | VERIFY-NOTE.md sha256 `3ce74c9755470ca00ef88278e3517ce1bbf0811fcf42e6b742476414b73c5440`, matches. Its greens were not relied on |
| Merge tree | `git merge-tree --write-tree origin/main 6cf5be21` = `65165711bbbf6ab9ae5bb97e8201b291f7fe8056`, the tip tree, clean |

## Diff and blobs

- Code diff 15ec42c6..933cb7b4 touches exactly the 18 Files-table paths, all mode 100644. After blobs: demo map `846cec8`, demo recipes/moss-crate@1.json `303d7a6`, test-gate `98e151e`, recipe-art `1225383`, read/index `25fe266`, project-recipes `0e475db`, tests/FLOOR `4d851a7`, project-home test `1c3dc98`, re1c2 test `887ebea`, f3b-pack `f37228d`, f4b2b `7418b1a`, re1e test `5638bfe`, re1f test `1390256`, bake-recipes `2d7dd9f`, export/game `58738cc`, maker/export `ae1140d`, play-stage/board `b39f1cc`, pack-template `98050b6`. All match the guide's Files table.
- Hand-back commit adds only `handback/step-re1f/r1/HANDBACK.md` (`fe520890`), `changed-files.txt` (`d36336a3`) and `stat.txt` (`9e5fa461`).
- The code diff, and the tip diff without handback/, are byte-equal to `re1f-trial.patch` (all sha256 `c1c7d5c83fb15006ff4cc7d934053d21de7e2088111619105b1eb23abefc20c2`, `cmp` equal). See note 1.
- The patch on 2ed50b2e rebuilds trial tree `5c14c2b6f6b1a4df92e158e86ef971533e4939b4`. Subtrees equal across the trial tree, the code head and the tip: src `ee94c9a9`, tools `f6d7d985`, tests `e0163539`, data `2d48a30f`, fixtures `e1c53e1b`.
- .dependency-cruiser.cjs, src/core, src/sim, src/runtime, tools/art-bake, fixtures and package files unchanged. No mode 100755 files.
- Step size: 327 changed lines (+266 -61) against 15ec42c6, under the 400 cap. tests/FLOOR 1441.

## Reruns on the tip 6cf5be21

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1441 tests, 1441 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1441, floor 1441) |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (base 15ec42c6), also with `node scripts/check-diff.ts 15ec42c6` |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1f plants | plants-re1f.py on the clean tip: a to f all valid TS and CAUGHT (6/6), restored clean, PLANTS PASS |
| b2s smoke | port 19035, Google Chrome: 37 ok, 0 FAIL, exit 0, SMOKE PASS; check 11 zoom walk: 2D canvas resizes 0 at 390 and at 360, with moss-crate-1 on the demo stage |
| Hand-back paths | handback-paths.py: `handback paths: 0 hits` |
| Box paths | box-paths PASS on the hand-back folder, the 21 changed and hand-back files and the CoS note folder; 0 matches for the pattern '/workspace\|/tmp/\|/home/\|file:/' in the 3 hand-back files |
| Status | clean after all runs |

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09` (blob 6fa4688e)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## The 4 RE1f behaviours on the branch (own probes)

Exports used the real play-stage build output (tools/play-stage/build.ts) with data/templates/demo.tileproj, through gameZip and through buildGame with a memory store.

1. **Frozen PNG export baking.** PASS.
   - Tile 32: moss-crate-1 exports as {"id":"moss-crate-1","at":{"c":2,"r":5},"footprint":{"w":1,"h":1},"assetId":"asset_9b136bdd2e33d976"}, with `recipe` removed. The PNG decodes (signature, CRCs, filter bytes), is 19x27, and its RGBA sha256 is 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6. project.json registers frame {w:19,h:27}, anchor {x:10,y:26,units:"px"} and the shadow. gameZip and buildGame give the same zip (171 entries).
   - Tile 48: 27x40, anchor {x:14,y:39,units:"px"}, asset_f2abf11f654e0688, the same through gameZip and buildGame.
   - Zero recipes/ entries in the zip, zero recipes/ keys in project/files.js, no `"recipe"` key left in files.js, zero src/editor entries, and no bake-recipes or PNG-encoder code in any entry. No unsafe entry names.
   - Deterministic: repeat gameZip exports are byte-identical at tile 32 and tile 48, and repeat buildGame exports are byte-identical.
   - Dedup: a second placement with the same ref shares asset_9b136bdd2e33d976; a placement with moss 0 gets a distinct asset_410b6877b47e2de6.
   - Bad inputs: a missing recipe gives gameZip "Can't build: recipeRefMissing" and buildGame refuses with "A placed object points at an art recipe that is missing". An invalid used recipe gives "Can't build: recipeInvalid", and an unsafe ref "../../project@1" gives "Can't build: recipeInvalid"; buildGame refuses both with "An art recipe this project uses is invalid". An unused invalid recipe exports OK.
2. **recipeExportDeferred and exportRecipeRows removed.** PASS. In src, tools and tests the only remaining mention is the title of tests/tools/re1f-export-recipes.test.ts:75.
3. **demo.tileproj and the artBox fix.** PASS. data/templates/demo.tileproj/recipes/moss-crate@1.json is byte-identical to data/recipes/moss-crate@1.json (cmp). moss-crate-1 is { recipe: { ref: "moss-crate@1" }, at: { c: 2, r: 5 }, footprint: { w: 1, h: 1 } }. `node tools/project/pack-template.ts` exits 0 and leaves demo.tileproj byte-identical (diff -r), git status clean. artBox: on the tip, three scene() calls on the demo return the same assets object, which holds the recipe asset. On 2ed50b2e with the tip demo copied in, the assets object differs between calls.
4. **QA RE1e note 1 touch-up.** PASS. stage_clean and map_clean are copies of the fixture stage and map, which carry formatVersion 2 and 5, and the test asserts openSaved succeeds on stage_clean. With the old fixture (no formatVersion) put back, that assertion fails with [false, false]. The RE1e and RE1f test files pass 11/11.

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, branch, step sha e46aca39 and 630 lines, the 18 files, green counts, step size 327, plants a to f, the three tools tsc lines, the four pins, the shipped test sha256 400f0b46 (blob 1390256c), and the do-not-touch list. Every line cite checks out:
- src/project/read/index.ts:13 exports readProjectRecipes only.
- src/editor/project/test-gate.ts:17 starts the recipe sentences; recipeExportDeferred is gone.
- tools/maker/export.ts:29 passes recipeArtRows(parsed.files).
- tools/project/pack-template.ts:85 reads data/recipes/moss-crate@1.json.
- tests/tools/re1e-runtime-recipes.test.ts:114 clones stage_clean; :120 asserts openSaved.
- tools/export/bake-recipes.ts:8 EMPTY_JSON, :9 cache, :23 `text[path] ?? EMPTY_JSON`, :35 and :39 recipeInvalid, :43 recipeRefMissing, :50 `res.code`, :53 asset id, :57 metadata, :60 deletes recipe.
- src/editor/stage/recipe-art.ts:67 encodePngBytes, :96 encodePngDataUrl calls it.
- tools/export/game.ts:4 KEEP_OUT with recipes/, :13 calls bakeRecipesForExport.
- tools/play-stage/board.ts:171 merges recipeArt.assets into artBox with `|| ""`, :172 `const assets = artBox`.

## Build law

- One clock / rAF: no requestAnimationFrame, timer or clock call in added lines.
- UNIT and TILE as the only pipes: the bake tile comes only from resolveRecipeTile(map, settings).
- No copied chess trees; own entry and pack unchanged; no editor code in the exported game (probe 1).
- No scope creep: only the 18 Files rows plus the hand-back set; no recipe editor UI; no outside AI.
- Law 12: check:diff findings 0; the only new `??` in src and tools is `text[path] ?? EMPTY_JSON`, a named const.
- Law 13: one module-level createRecipeCache() in bake-recipes.ts, the existing bounded cache, used at export time only; artBox is rebuilt only when null or the unit-sprite key changes.
- 400-line cap: 327.

## Notes (not blocking)

1. The CoS note says the code diff is "not byte-equal to the patch as files" because of 7- vs 8-character blob ids in the index lines. On my clone the default `git diff` writes 7-character ids, and the code diff is byte-equal to the patch (sha256 c1c7d5c8...). The difference depends on the local abbreviation setting; the content is the same either way.
2. Carried from the kit review: the exported play-stage runtime still includes the RE1e recipe-interpreter modules, as on the base; no recipes/ data or editor code ships. The guide's "file" metadata wording differs from the code's origin.fileName, which matches the existing sprites. Direct gameZip on invalid recipe JSON throws a raw JSON error, while the Maker path refuses cleanly.
3. HANDBACK says the builder used Node v22.24.0 with a spec-reporter shim and Chromium headless shell, and did not re-run npm ci. Nothing of that is committed. My reruns used Node v24, a fresh npm ci, and the plants and smoke as written.
4. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording; no PR is open.

## Repro

1. Fresh anonymous clone; fetch step/re1f-r1-chatA; git ls-remote origin main gh-pages step/re1f-r1-chatA and the pull refs; git log of the branch; sha256sum of the CoS note and the kit patch.
2. git diff 15ec42c6 933cb7b4 and compare with re1f-trial.patch; list-tree blobs of the 18 files; apply the patch on 2ed50b2e and compare subtree ids with the tip; sh scripts/step-size.sh 15ec42c6.
3. On the tip: npm ci; npm run green; node scripts/check-diff.ts 15ec42c6; node --test tests/tools/checks-box-paths.test.ts; eslint; tools and root tsc; python3 handoff/steps/tests/step-re1f/plants-re1f.py .; b2s smoke on a non-zero port; handback-paths.py; box-paths; pins; git merge-tree --write-tree origin/main 6cf5be21.
4. node tools/play-stage/build.ts <out>; export demo.tileproj through gameZip and buildGame at tile 32 and tile 48; unzip, decode the baked PNG, hash its RGBA, inspect files.js and project.json; repeat exports; bad recipe inputs.
5. rg for recipeExportDeferred and exportRecipeRows in src tools tests; cmp the demo recipe; run pack-template and diff -r; compare scene().assets identity across calls on the tip and on 2ed50b2e with the tip demo.
6. Put the old stage_clean and map_clean fixture back in tests/tools/re1e-runtime-recipes.test.ts and run it (expect failure), then restore.
