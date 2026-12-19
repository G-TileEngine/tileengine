# QA branch review: Step RE1d r1 hand-back (step/re1d-r1-chatA, PR not yet opened)

QA & Build Guard, 19 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify-*.sh was run. Nothing pushed, merged, edited or published.

## Verdict: OK TO OPEN PR & MERGE

Every CoS claim reproduces on my own reruns. The branch code is byte-equal to the EA RE1d r1 trial patch that the kit review passed (OK TO SEND), and all 7 carried items plus the editor recipe draws and Objects picker behave as specified on the real branch tip. No must-fixes. The known kit-review notes stay notes.

## Refs and commits

| Item | Result |
|---|---|
| Remote refs | main `bfe009a97a5b55e13d64a387429479d542ce9c34` (RE1d r1 kit commit); branch `084f37c6f44cacd05c9f18650e917e8841e7be5b`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (unchanged). Highest PR ref is #173, so no RE1d PR exists yet |
| Commits | 2, 0 merges, merge-base with main bfe009a9; noreply author. Code head `86532c91ca756e447183869afded1f30cc94c0bf`, tree `107651dfc3a504a8ffa611d5822f8f8596dcafad`, parent bfe009a9, 00:59:47. Tip `084f37c6`, tree `c0ff36e4d08e8fecd9a349170588140ae93904d6`, 01:14:38 |
| Main since c6a2a482 | a8037822 (RE1c2 post-merge QA check, docs) and bfe009a9 (RE1d r1 kit); docs and kit only |
| CoS note | VERIFY-NOTE.md sha256 `b1739a5b1a7d87f024f3c172f6e47ff175604d4e9a6b49c8d04afdde568fd28b`, matches. Its greens were not relied on |
| Merge tree | `git merge-tree --write-tree origin/main 084f37c6` = `c0ff36e4d08e8fecd9a349170588140ae93904d6`, the tip tree, clean |

## Diff and blobs

- Code diff bfe009a9..86532c91 touches exactly the 12 Files-table paths, all mode 100644. After blobs: src/art/index `50a72591`, recipe-bake `99674d77`, recipe-validate `6ff8a94d`, src/editor/stage/objects `c9370dc3`, recipe-art `fda103fb`, read/project-recipes `f832a4e6`, read/recipe `33344730`, tests/FLOOR `4efaa29d`, re1d-recipe-fixes test `0d5d3d22`, re1d-editor-recipes test `f383a3f9`, tools/maker/recipe-pictures `cf22df76`, stage `1d7edbbc`. All match the Files table.
- Hand-back commit adds only `handback/step-re1d/r1/HANDBACK.md` (`51aa0221`), `changed-files.txt` (`fb81af9c`) and `stat.txt` (`491264cf`).
- The code diff, and the tip diff without handback/, are byte-equal to `re1d-trial.patch` (all sha256 `74dd2a07ca5359a9a0aab1192576e17f5bf74c569a0e45923b78b5f5dfe3f5e1`).
- The patch on c6a2a482 rebuilds trial tree `8d680a869bf2138a34e1abe2ba455a87cc78ba75`. Subtrees equal across the trial tree, the code head and the tip: src `28375375`, tools `0ba3f3dd`, tests `17e43ae4`, data `5c0f48ad`, fixtures `e1c53e1b`.
- src/core, src/sim, src/runtime, tools/play-stage, tools/art-bake, data, fixtures, package files and .dependency-cruiser.cjs unchanged. No mode 100755 files. Repo guide docs/maker/steps/step-re1d.md sha256 `585e1d5d...`, 618 lines; kit plants SHA256SUMS OK.

## Reruns on the tip

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1430 tests, 1430 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1430, floor 1430); tests/FLOOR 1430 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (base bfe009a9), also with `node scripts/check-diff.ts bfe009a9` |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1d plants | plants-re1d.py on the clean tip: a to h all CAUGHT (8/8), restored clean, PLANTS PASS |
| b2s smoke | port 19011, 37 ok, 0 FAIL, exit 0, SMOKE PASS |
| Step size | 385 changed lines (+359 -26) against bfe009a9, on the code head and the tip |
| Hand-back paths | handback-paths.py: `handback paths: 0 hits` |
| Box paths | box-paths PASS on the hand-back folder and the 12 changed files; 0 matches for the pattern '/workspace\|/tmp/\|/home/\|file:/' in the changed and hand-back files and in added diff lines |
| Shipped tests | sha256 `f7149e9f...` and `32aecb51...` as HANDBACK says; the 10 new RE1d tests pass 10/10 on their own |
| Status | clean after all runs |

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09` (blob 6fa4688e)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## The 7 carried items on the branch (own probes)

1. **Constants.** `RECIPE_BASE_TILE_32` 32 and `RECIPE_BASE_TILE_48` 48 at src/art/recipe-bake.ts:10, exported at src/art/index.ts:6, chosen at recipe-bake.ts:51. PASS.
2. **Tile 48 and tile 32.** Moss crate at tile 32: 19x27, foot [10,26], sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. At tile 48: 27x40, foot [14,39], inside the canvas. Tiles 16 and 64 give the tile-32 result. PASS.
3. **Unused prototype-named legend keys.** All 12 own names of Object.prototype, plus "zz", rejected by both validateArtRecipe and readRecipeDoc when present as an own key, including "__proto__" written through JSON.parse. Single-character keys ("7", "m", ".") still pass. PASS.
4. **`recipe: null`.** With or without assetId: hard invalidValue "bad recipe object"; no "both assetId and recipe" row. PASS.
5. **`"__proto__"` params key.** Warning recipeParamInvalid "unknown param" for "__proto__", "toString" and "constructor", same as an ordinary unknown key. Lookup is `Object.hasOwn(decls, k)` at project-recipes.ts:125. PASS.
6. **recipeRefMissing detail.** `{"ref":"moss-crate@1","objectId":"obj_miss","mapId":"map_01JDAM00000000000000000001"}` at project-recipes.ts:113; objectId "" when the object has no string id. PASS.
7. **recipeArtRows.** Bad palette on a used recipe: hard recipeInvalid. Unknown base on an unused recipe, and the same bad recipe unused: warning. Valid recipe: no rows. Not called from any gate (src and tools have no other caller). PASS.

## Editor recipe draws and Objects picker (stageScreen / stageClick, demo template plus recipes)

- Picker after s:tool:objects: three asset chips and `recipe:moss-crate@1` ("Moss Crate"). The bad-palette, bad-base and prototype-legend recipes are not listed. The moss chip carries an `<i class="sw">` PNG swatch that decodes as a valid PNG, 19x27 at tile 32 and 27x40 at tile 48. No input, textarea or select.
- Placing (s:art:recipe:moss-crate@1, s:cell:1,1, s:put) writes `{"recipe":{"ref":"moss-crate@1"},"at":{"c":1,"r":1},"footprint":{"w":1,"h":1},"blocks":false}` with no assetId. Undo restores the object count.
- Cell PNG at s:cell:1,1: valid PNG, 19x27 at tile 32 (drawn 28.5x40.5 CSS px) and 27x40 at tile 48 (drawn 27x40 CSS px), foot-aligned.
- Placed sheet (s:close, s:tool:objects, s:cell:1,1) shows "Moss Crate", Blocks, Nudge, Move and Delete, no inputs. Blocks, nudge right and move give blocks true, nudge {x:1,y:0}, at {c:2,r:1}; Delete restores the count.
- Sending the excluded chip id `s:art:recipe:bad-pal@1` and placing adds nothing.

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, branch, step sha and 618 lines, the 12 files, green counts, step size 385, plants a to h, b2s 37 ok, the three tools tsc lines, the four pins, the shipped test sha256 values, and the do-not-touch list. Every line cite checks out against the code: constants recipe-bake.ts:10, index.ts:6, :51, canvas :54; RECIPE_CHIP_PREFIX recipe-art.ts:9; recipeArtRows severity :43; CELL_CSS, SWATCH, URL_CACHE_MAX recipe-pictures.ts:10-12 and eviction :20; null recipe project-recipes.ts:85; Object.hasOwn :125; recipeRefMissing :113. No drift between the hand-back and the code found.

## Build law

- One clock / rAF: no requestAnimationFrame, timer or clock call in the added src and tools lines.
- UNIT and TILE as the only pipes: the tile reaches the bake only through resolveRecipeTile(map, settings) in recipe-pictures.ts; the base tile is a typed `Tile` constant.
- No copied chess trees; own entry and pack unchanged (no HTML, CSS or package change).
- No scope creep and no RE1e leakage: only the 12 Files rows plus the hand-back set; src/runtime and tools/play-stage unchanged; recipeArtRows is not wired into Test or any gate; no recipe-editing UI.
- Mobile touch: recipe chips and cells reuse the existing `data-act` buttons; no mouse-only or hover path added; swatch 28 px, cell 48 CSS px.
- Law 12: check:diff findings 0; every `??` right side in added lines is a named value or null.
- Law 13: bake cache unchanged; PNG URL cache capped at 64 with oldest-first eviction; nothing grows with frames.
- 400-line cap: 385. No node builtin import under src.

## Notes (not blocking)

1. Known kit-review notes, unchanged: older RE1c1 plant g and RE1c2 plant a print NOT APPLIED; the legend rule also rejects unused multi-character keys such as "zz"; pre-existing from RE1b, a declared param named "__proto__" is ignored at bake; the canvas also expands at tile 32 when the declared size is below the base art (10x10 gives 19x27); recipeRefMissing objectId is "" without a string id; recipeArtRows counts a recipe as used if any map references it.
2. HANDBACK says the builder ran Node v22.24.0 with a spec-reporter shim and Chromium headless shell. I reran on Node v24 with the plants as written and google-chrome; results agree.
3. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording; no PR is open yet.

## Repro

1. Fresh anonymous clone; git ls-remote origin main refs/heads/step/re1d-r1-chatA gh-pages. Check the commit graph, diff paths and blobs against the Files table, the hand-back files, and cmp the code diff with re1d-trial.patch. Apply the patch on c6a2a482 and compare subtrees with 8d680a86. `git merge-tree --write-tree origin/main 084f37c6`.
2. On the tip: npm ci; npm run green; node scripts/check-diff.ts bfe009a9; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; python3 handoff/steps/tests/step-re1d/plants-re1d.py .; b2s smoke on a non-zero port; sh scripts/step-size.sh bfe009a9; python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1d; node tools/checks/box-paths.ts; pins.
3. Bake the moss-crate sample at tiles 16, 32, 48 and 64; add each prototype name and "zz" as an own unused legend key (write "__proto__" through JSON.parse) and call validateArtRecipe and readRecipeDoc.
4. On the demo fixture, add recipe rows with recipe null, a missing ref, and params keys named "__proto__" or other prototype names; call readProject. Call recipeArtRows with a bad palette or base id, used and unused.
5. Drive the maker stage: s:tool:objects, s:art:recipe:moss-crate@1, s:cell:1,1, s:put; inspect the picker chips, the written row and the cell PNG at map tile 32 and 48; then s:close, s:tool:objects, s:cell:1,1 for the placed sheet, and Blocks, Nudge, Move, Delete and Undo.
