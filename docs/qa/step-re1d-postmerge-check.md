# QA post-merge check: Step RE1d r1 (PR #174)

QA & Build Guard, 19 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify-*.sh was run, so CoS's verify-merge and verify-push results were not relied on. Nothing pushed or edited.

## Verdict: PASS

The merge is clean: the parents, the docs-only commits around it, the merge tree and the code all match the claims, and main reruns green with the pins unchanged. The RE1d behaviours and the editor recipe draws hold on main. No must-fixes.

## Refs and ancestry

| Item | Result |
|---|---|
| Remote refs | main `e7527fb051810da72ab45753f96fdb70e1d823c7`; branch step/re1d-r1-chatA and PR #174 head `084f37c6f44cacd05c9f18650e917e8841e7be5b` (branch kept); gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| Merge commit | `2cca5ae62a8445ef2b70c32fb1eebd59b4860e38`, tree `24bd70e50d161d79ff6dd9f5e8861c1ef2f8b3ca`, parents `381e27e1dea4dafdbd1ce1f19ad38adb14fa5e08` and `084f37c6f44cacd05c9f18650e917e8841e7be5b`, committed 02:17:27 London |
| 381e27e1 | parent bfe009a9 (the previous main, RE1d r1 kit commit), 02:12:49 London: docs(qa) Step RE1d r1 QA review; rebuild README row 79 |
| e7527fb0 | parent 2cca5ae6, 02:22:53 London: docs(rebuild) README row 79 merged (PR #174) |
| Ancestry | bfe009a9, 381e27e1, the tip 084f37c6 and 2cca5ae6 are all ancestors of main |
| PR #174 (public API) | state closed, merged true, merged_at 02:19:38 London, merge_commit_sha 2cca5ae6, head 084f37c6 (step/re1d-r1-chatA), base main bfe009a9 |

## Docs around the merge

- bfe009a9..381e27e1: adds `docs/qa/step-re1d-r1-review.md` (100 lines, mode 100644, blob fa48c1a5) and adds README row 79 (one line added, none removed). Nothing else. The committed review is byte-equal to the share copy, sha256 `c9267764245526862b9c4aa3fa3d983f20b6c7b8b97455d9931230a94ea79939`, and the same on main.
- 2cca5ae6..e7527fb0: only README row 79 changes (1 line edited). Row 79 is identical at 381e27e1 and 2cca5ae6.
- Row 79 edit on main: "Awaiting the CEO's typed merge OK in QA's chat" becomes the recorded CEO merge OK "Ok to merge" 19 Dec 02:16 London, in QA's chat (t1135u); the merge sha, tree and parents are added; the verify-merge PASS line is added; "PR #174, not merged yet" becomes "PR #174, merge `2cca5ae6`, 1430 tests". Consistent with the git and API facts above.

## Merge tree and code

- `git merge-tree --write-tree 381e27e1 084f37c6` = `24bd70e50d161d79ff6dd9f5e8861c1ef2f8b3ca`, the merge tree: a clean merge with no conflict resolution.
- The tip and main e7527fb0 differ only in docs: docs/qa/step-re1d-r1-review.md and docs/rebuild/README.md (2 files, 101 insertions).
- Subtrees are equal on the code head tree 107651df, the tip 084f37c6, the merge 2cca5ae6 and main e7527fb0: src `28375375`, tools `0ba3f3dd`, tests `17e43ae4`, data `5c0f48ad`, fixtures `e1c53e1b`; handoff `ffe6cb7f` too. handback differs only because the code head predates the hand-back commit; docs differs by the review doc and row 79.

## Reruns on main e7527fb0

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1430 tests, 1430 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1430, floor 1430); tests/FLOOR 1430 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 381e27e1 (on main itself it only checks uncommitted lines) |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1d plants | plants-re1d.py on the clean main: a to h all CAUGHT (8/8), restored clean, PLANTS PASS |
| b2s smoke | port 19013, 37 ok, 0 FAIL, exit 0, SMOKE PASS |
| RE1d tests | the 10 new RE1d tests pass 10/10 on their own |
| Status | clean after all runs |

## Behaviour spot checks on main (own probes)

- **Constants and moss crate.** `RECIPE_BASE_TILE_32` 32, `RECIPE_BASE_TILE_48` 48. Tile 32: 19x27, foot [10,26], sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile 48: 27x40, foot [14,39], inside the canvas. Tiles 16 and 64 give the tile-32 result. PASS.
- **Unused prototype-named legend keys.** All 12 own names of Object.prototype plus "zz", written as own keys through JSON.parse (so "__proto__" is included): rejected by both validateArtRecipe and readRecipeDoc, 13 of 13. Single-character keys "7" and "m" still pass. PASS.
- **`recipe: null`.** With or without assetId: hard invalidValue "bad recipe object". PASS.
- **`"__proto__"` params key.** Warning recipeParamInvalid "unknown param" for "__proto__", "toString" and "constructor", same as an ordinary unknown key. PASS.
- **recipeRefMissing detail.** `{"ref":"moss-crate@1","objectId":"obj_miss","mapId":"map_01JDAM00000000000000000001"}`; objectId "" when the object has no string id. PASS.
- **recipeArtRows.** Bad palette on a used recipe: hard recipeInvalid. Unknown base on an unused recipe, and the same bad recipe unused: warning. Valid recipe: no rows. PASS.
- **Editor smoke (stageScreen / stageClick, demo template plus recipes), tile 32 and tile 48.** Picker lists three asset chips and `recipe:moss-crate@1` with a valid PNG swatch (19x27 at tile 32, 27x40 at tile 48); bad recipes are not listed; no inputs. Placing writes `{"recipe":{"ref":"moss-crate@1"},"at":{"c":1,"r":1},"footprint":{"w":1,"h":1},"blocks":false}` with no assetId. Cell PNG valid, 19x27 at tile 32 and 27x40 at tile 48. Placed sheet (s:close, s:tool:objects, s:cell:1,1) shows "Moss Crate", Blocks, Nudge, Move and Delete; Blocks, nudge right and move give blocks true, nudge {x:1,y:0}, at {c:2,r:1}; Delete and Undo restore the count. PASS.

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. The six kit-review notes stay notes: older RE1c1 plant g and RE1c2 plant a print NOT APPLIED; the legend rule also rejects unused multi-character keys such as "zz"; pre-existing from RE1b, a declared param named "__proto__" is ignored at bake; the canvas also expands at tile 32 when the declared size is below the base art; recipeRefMissing objectId is "" without a string id; recipeArtRows counts a recipe as used if any map references it.
2. On main, check:diff with no base only looks at uncommitted lines; the 0 above is from running it against 381e27e1.
3. The placed sheet opens with s:close, s:tool:objects, s:cell:1,1 after placing, because the Objects tool is still active right after s:put. The shipped editor test uses s:tool:objects twice there, which reaches the same sheet.

## Repro

1. Fresh anonymous clone; fetch refs/pull/174/head. Check remote refs, the merge parents and times, and ancestry with git merge-base --is-ancestor.
2. git diff bfe009a9 381e27e1 and git diff 2cca5ae6 e7527fb0; sha256sum the committed review doc and cmp it with the share copy. git merge-tree --write-tree 381e27e1 084f37c6. Compare the src, tools, tests, data and fixtures subtrees of 107651df, 084f37c6, 2cca5ae6 and e7527fb0.
3. On e7527fb0: npm ci; npm run green; node scripts/check-diff.ts 381e27e1; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; python3 handoff/steps/tests/step-re1d/plants-re1d.py .; b2s smoke on a non-zero port; pins.
4. Bake the moss-crate sample at tiles 16, 32, 48 and 64; add each prototype name and "zz" as an own unused legend key through JSON.parse and call validateArtRecipe and readRecipeDoc.
5. On the demo fixture, add recipe rows with recipe null, a missing ref, and params keys named "__proto__" or other prototype names; call readProject. Call recipeArtRows with a bad palette or base id, used and unused.
6. Drive the maker stage: s:tool:objects, s:art:recipe:moss-crate@1, s:cell:1,1, s:put; inspect the picker chips, the written row and the cell PNG at map tile 32 and 48; then s:close, s:tool:objects, s:cell:1,1 for the placed sheet.
7. PR state: GET the public pulls/174 endpoint; expect merged true, merged_at 02:19:38 London, merge_commit_sha 2cca5ae6.
