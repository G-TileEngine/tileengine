# QA branch review: Step RE1c1 r1 hand-back (step/re1c1-r1-chatA, PR #172)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Fresh anonymous clone on a filesystem with free inodes, TMPDIR set there. No EA verify-*.sh was run. Nothing pushed, merged, edited or published.

## Verdict: OK TO MERGE

Every CoS claim reproduces on my own reruns. The code is byte-equal to the EA trial that the r3 kit review passed (OK TO SEND), and the r3 behaviours hold on the real branch. No must-fixes. The known notes stay notes.

## Refs and commits

| Item | Result |
|---|---|
| Remote refs | main `6f38deb4b68ebeb8e635394f7b4f148712051cd7` (the RE1c1 r3 kit commit); branch and PR #172 head `1f501c2da7427bd9fdbbb1733d5e4f0d7981bf95`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| Commits | 2, 0 merges, merge-base 6f38deb4; noreply author and committer. Code head `cf5be26e`, tree `07a8f5ad347ef684a50215b0d75f7ac5f5be44f3`, 21:27:02. Tip `1f501c2d`, tree `3219196fdf6d4c71b208cad17ba238dbb2bf7304`, 21:38:17 |
| Main since f60600b4 | c2d9aba4 (RE1b post-merge QA docs) and 6f38deb4 (RE1c1 r3 kit): docs and kit only, 6 files |
| Merge tree | `git merge-tree --write-tree origin/main 1f501c2d` = 3219196f, the tip tree |
| CoS note | VERIFY-NOTE.md sha256 1a7d744bc1f347778657cbf12d9475a19cab0489664412621998a7ef98ed96ed, matches. Its greens were not relied on |

## Diff and blobs

- Code diff 6f38deb4..cf5be26e touches exactly the 10 Files-table paths, all mode 100644. After blobs: src/art/index.ts `460d6106`, recipe-bake `6f972dc0`, recipe-cache `eb4f6ee6`, recipe-validate `b6019a9f`, src/project/read/index.ts `c83a2e2b`, read/recipe.ts `cdb27b8b`, tests/FLOOR `93aa9a4f`, tests/art/re1b-recipe.test.ts `83406fa4`, re1c1-cache test `a31cbf9e`, re1c1-recipe-doc test `7b0d7da2`. All match the table.
- Hand-back commit adds only `handback/step-re1c1/r1/HANDBACK.md` (`01ee53af`), `changed-files.txt` (`3f1068fb`) and `stat.txt` (`0cee9e67`).
- `git diff 6f38deb4 cf5be26e` is byte-equal to the kit's `re1c1-trial.patch` (both sha256 `426f09cca5c99d4aa2b118546df4aeba0629a55270808d86866e5ff8ebcd662f`).
- The trial patch applied on f60600b4 rebuilds tree `4797cd56ad33d66fe219c74912bcedd1659c9b69`. The subtrees src `97d6b7b3`, tools `7946265a`, tests `215ee1c0`, data `5c0f48ad` and fixtures `e1c53e1b` are equal across 4797cd56, the code head and the tip.
- tools, data, fixtures, package files, src/core and .dependency-cruiser.cjs are unchanged. No mode 100755 files. readProject is not wired to objects[].recipe (that is RE1c2).

## Reruns on the tip

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1415 tests, 1415 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1415, floor 1415); tests/FLOOR 1415 |
| depcruise | 0 violations (199 modules, 561 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base 6f38deb4) |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| Plants | plants-re1c1.py on the clean tip, as written: a to j all valid TS and CAUGHT (10/10), restored clean, PLANTS PASS; tree clean after |
| b2s smoke | port 18991, 37 ok, 0 FAIL, exit 0, SMOKE PASS (google-chrome) |
| Step size | 398 changed lines (+361 -37) against 6f38deb4, under the 400 cap |
| Hand-back paths | handback-paths.py: `handback paths: 0 hits` |
| Box paths | box-paths PASS on the hand-back folder and each of the 10 changed files; 0 matches for the pattern '/workspace\|/tmp/\|/home/' in the changed and hand-back files and in added diff lines |
| Status | clean after all runs |

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09` (blob 6fa4688e)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- Repo guide docs/maker/steps/step-re1c1.md sha256 `1db46f5a...`, 635 lines, identical to the kit guide; kit plants SHA256SUMS OK

## r3 behaviour spot-checks on the branch

- **Prototype names.** 13 inherited names (constructor, __proto__, toString, valueOf, hasOwnProperty, isPrototypeOf, propertyIsEnumerable, toLocaleString, __defineGetter__, __defineSetter__, __lookupGetter__, __lookupSetter__, prototype), each as an op and as shade.kind on a rect added to the moss-crate sample. All 104 calls (validateArtRecipe, bakeRecipe, getOrBake, readRecipeDoc) return recipeInvalid, none throws, and the cache stays at 0 entries. The same 13 names as base id, legend mat, put mat and ramp default are recipeInvalid on the art side, with no throw. readRecipeDoc accepts an unknown base id by design; art owns that check.
- **Bad tile.** undefined, 0, -1, 1.5, NaN, Infinity, -Infinity, "32", "abc", null, true, 10n, {} and [] return invalidValue from bakeRecipe and getOrBake, also when the doc itself is invalid (so the tile check runs first), and cache stats do not change. 2^53 and 32 are accepted.
- **Moss crate.** bakeRecipe and getOrBake at tile 32 with moss 2 give `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`.
- **Cache copies.** After mutating the miss result and then the hit result, the next hit still hashes to 5c8bbaec...; miss and hit return distinct buffers.
- **RE1b stall fix.** The bounded-work test passes in 81 ms.
- **Unused prototype-named legend keys.** An unused __proto__, constructor, toString or "zz" legend key is accepted by the validator, the reader and the bake, with no throw and no pollution. Recorded as the RE1d deferral in guide item 13.

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, branch, step sha and line count, the 10 files, green counts, step size, plants a to j, b2s 37 ok, the three tools tsc lines, the four pins, and the three shipped test sha256s (83e84815..., 3d9904ec..., ea8f8107...). The line cites check out: tile gate at recipe-bake.ts:46 and recipe-cache.ts:21, seed default at recipe-bake.ts:49 and recipe-cache.ts:22, cloneBaked at recipe-cache.ts:8, :30, :41, the 64 KiB check at read/recipe.ts:139, the named constants at read/recipe.ts:11-16, TILE_SIZE_DEFAULT at placed.ts:6. No drift found.

## Build law

- One clock / rAF: no requestAnimationFrame, timer or clock call in the changed src files.
- UNIT and TILE as the only pipes: the tile comes from the caller and is validated; resolveRecipeTile follows map.tile, settings.tileSize, TILE_SIZE_DEFAULT. No new size pipe.
- No copied chess trees; no scope creep beyond the 10 Files rows.
- Law 12: check:diff findings 0; defaults are named. The baseTile 48/32 literals are the known note below.
- Law 13: the cache stays a bounded Map (64 entries, 8 MiB), and copies go out on hit and miss.
- 400-line cap: 398.

## Notes (not blocking)

1. baseTile = tile === 48 ? 48 : 32: bare 48/32 literals are a minor Law 12 naming issue carried unchanged from merged RE1b; at tile 48 on the 19x27 canvas the 48 art is cropped and the foot falls outside. Both for RE1d.
2. Unused prototype-named legend keys are accepted (RE1d deferral, guide item 13).
3. Plant j lets only 0 and -1 through its relaxed check; it is still CAUGHT.
4. The step is 398 of 400 lines.
5. HANDBACK says the builder ran Node v22.24.0 and used a reporter shim and a Chromium headless shell. I reran on Node v24.22.3 with the plants as written and google-chrome; results agree.
6. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.

## Repro

1. Fresh anonymous clone; fetch step/re1c1-r1-chatA. Check the commit graph, the diff paths and blobs against the Files table, the hand-back files, and cmp the code diff with re1c1-trial.patch. Rebuild the trial tree from f60600b4 and compare the src, tools, tests, data and fixtures subtrees.
2. On the tip: npm ci; npm run green; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; python3 handoff/steps/tests/step-re1c1/plants-re1c1.py .; b2s smoke on a non-zero port; sh scripts/step-size.sh 6f38deb4; python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1c1; pins.
3. Prototype names: put each of the 13 names as an op, or as shade.kind on a rect, in the moss-crate sample and call validateArtRecipe, bakeRecipe(doc, undefined, 0, 32), getOrBake and readRecipeDoc; expect recipeInvalid, no throw, cache entries 0.
4. Tile: call bakeRecipe and getOrBake with undefined, 0, -1, 1.5, NaN, Infinity, "32", null and 10n; expect invalidValue and unchanged cache stats.
5. Moss crate at tile 32 with moss 2: expect 5c8bbaec...; mutate the returned rgba on miss and hit and re-read.
