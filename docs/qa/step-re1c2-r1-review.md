# QA branch review: Step RE1c2 r1 hand-back (step/re1c2-r1-chatA, PR #173)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Fresh anonymous clone on a filesystem with free inodes, TMPDIR set there. No EA verify-*.sh was run. Nothing pushed, merged, edited or published.

## Verdict: OK TO MERGE

Every CoS claim reproduces on my own reruns. The code diff is byte-equal to the EA RE1c2 r3 trial patch that the restack check passed, and the RE1c2 reader behaviours hold on the real branch. No must-fixes. The CoS nit on HANDBACK wording is confirmed and is a note only.

## Refs and commits

| Item | Result |
|---|---|
| Remote refs | main `8e37d405d33351c3a98c437c22c42098f7145697` (docs-only RE1c1 post-merge check, on the kit commit 8f3befb7); branch and PR #173 head `4bd9498eb012de346ba0353453961640f1e06eaa`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| PR #173 (public API) | open, not merged, head 4bd9498e, base main 8e37d405 |
| Commits | 2, 0 merges, merge-base with main 8f3befb7; noreply author. Code head `fea8ba83`, tree `bbb6d2c403a299e796b32cf1a31444e6205990a3`, parent 8f3befb7, 22:49:29. Tip `4bd9498e`, tree `c879a849dc30ba9d4d1fc104c9dfde70b5dc9e4e`, 22:59:05 |
| CoS note | VERIFY-NOTE.md sha256 7a29d481fdd1f3a22125844640f8a586d13216cbc947eaceb3a3482f1b38a7d2, matches. Its greens were not relied on |
| Merge tree | `git merge-tree --write-tree 8e37d405 4bd9498e` = `e22a2259931e366f0b52b9106e4beda94aed297a`, clean; differs from the tip tree only by the 3 docs files 8e37d405 added (docs/qa/step-re1c1-postmerge-check.md, docs/rebuild/step-re1c1.md, docs/rebuild/README.md) |

## Diff and blobs

- Code diff 8f3befb7..fea8ba83 touches exactly the 9 Files-table paths, all mode 100644. After blobs: src/editor/project/test-gate.ts `17ed44d9`, read-project `71ea0f17`, load/types `2301d81c`, read/index `d278a6f0`, project-recipes `73135b07`, tests/FLOOR `aa10053b`, re1c2-project-recipe test `f930c416`, tools/export/game `ee588d69`, tools/maker/export `df6b6ac8`. All match the table.
- Hand-back commit adds only `handback/step-re1c2/r1/HANDBACK.md` (`98099a17`), `changed-files.txt` (`7f2f25fe`) and `stat.txt` (`26e02a57`).
- The code diff, and the tip diff without handback/, are byte-equal to `re1c2-trial.patch` (all sha256 `fa788991e83580949ae267acf0ba6da1778e23cde1839099f0ddaac3ffc27d05`).
- Trial tree rebuilt: RE1c1 r3 patch on f60600b4, then the RE1c2 patch, gives `56e1e143de021f6f6ca0ca4046a3f3d1ccb3eefb`. Subtrees equal across the trial tree, the code head and the tip: src `280dc8a6`, tools `a8221977`, tests `1887353c`, data `5c0f48ad`, fixtures `e1c53e1b`.
- src/art, src/core, .dependency-cruiser.cjs, data, fixtures and package files unchanged. No mode 100755 files. Repo guide identical to the kit guide (sha256 `75e3cc59...`); kit plants SHA256SUMS OK.

## Reruns on the tip

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1420 tests, 1420 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1420, floor 1420); tests/FLOOR 1420 |
| depcruise | 0 violations (200 modules, 564 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 8f3befb7 and against 8e37d405 |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1c2 plants | plants-re1c2.py on the clean tip: a, b, c, d, g, e, f all CAUGHT (7/7), restored clean, PLANTS PASS |
| RE1c1 plants | plants-re1c1.py: a to j all CAUGHT (10/10), restored clean, PLANTS PASS |
| b2s smoke | port 18999, 37 ok, 0 FAIL, exit 0, SMOKE PASS |
| Step size | 309 changed lines (+302 -7) against 8f3befb7 |
| Hand-back paths | handback-paths.py: `handback paths: 0 hits` |
| Box paths | box-paths PASS on the hand-back folder and each of the 9 changed files; 0 matches for the pattern '/workspace\|/tmp/\|/home/' in the changed and hand-back files and in added diff lines |
| Status | clean after all runs |

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09` (blob 6fa4688e)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Behaviour checks on the branch (demo fixture, readProject)

- **Seed (uint32).** 0 and 4294967295 load with no seed row. -1, 4294967296, 1.5, NaN, "5", 1e21, null and true give hard invalidValue on .../recipe/seed.
- **Refs.** moss-crate@1 loads. ../moss-crate@1, a/b@1, ..\\x@1, /moss-crate@1, ~/x@1 and C:/x@1 give hard recipeInvalid (H4) on .../recipe/ref. constructor@1, prototype@1 and moss-crate@2 (well-formed, missing) give hard recipeRefMissing (H3). __proto__@1, Moss-Crate@1, moss-crate@0, "" and a numeric ref give hard invalidValue. The reader imports isUnsafeRef and recipePathOf from RE1c1's recipe.ts (project-recipes.ts:2, :103, :107).
- **Prototype names in recipe files.** 13 inherited names (constructor, __proto__, toString, valueOf, hasOwnProperty, isPrototypeOf, propertyIsEnumerable, toLocaleString, __defineGetter__, __defineSetter__, __lookupGetter__, __lookupSetter__, prototype) as an op and as shade.kind: hard recipeInvalid when the recipe is used, warning recipeInvalid when unused, no throw.
- **Prototype names elsewhere.** As an extra key in objects[].recipe, or as the recipe value itself: hard invalidValue "bad recipe object". As a params key: warning recipeParamInvalid. A recipe file named recipes/<name>@1.json loads for constructor and prototype; the camel-case names (toString, valueOf, ...) are unknownFile warnings because recipe ids are lowercase only, and a ref to one is hard invalidValue. No throw, and Object.prototype gained no keys.
- **Other.** Both assetId and recipe, or neither, give hard invalidValue. exportRecipeRows reports hard recipeExportDeferred for a recipe object; gameZip throws "Can't build: recipeExportDeferred" for a recipe object, string or null, and recipes/ is not shipped.
- **Unused prototype-named legend keys** in a used recipe: accepted, no throw (known RE1d deferral).
- **Moss crate** at tile 32 with moss 2: `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`.

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, step sha and line count, the 9 files, green counts, step size, plants, b2s 37 ok, the three tools tsc lines, the four pins and the shipped test sha256 ca32debd.... The line cites check out: seed at project-recipes.ts:95, mutual exclusion :83, unsafe ref :103, missing ref :112, project cap :69, export rows :140 and :149, gameZip guard tools/export/game.ts:23, KEEP_OUT :3, buildGame tools/maker/export.ts:29.

**CoS nit, confirmed, note only.** The Base line says the kit commit's parent 7d07fdc7 is "the RE1c1 r1 record". 7d07fdc7 is "docs(rebuild): README row 77 merged (PR #172)", which edits one README line. The RE1c1 r1 rebuild record is 8e37d405, which adds docs/rebuild/step-re1c1.md. The sha itself is correct and the commit is docs only, so nothing about the build depends on the label. Severity: cosmetic wording in the hand-back doc; no code, test or gate impact.

## Build law

- One clock / rAF: no requestAnimationFrame, timer or clock call in the changed src and tools files.
- UNIT and TILE as the only pipes: RE1c2 passes no tile and adds no size pipe; the bake caller must pass resolveRecipeTile(map, settings) in RE1d (guide item 9).
- No copied chess trees; no scope creep beyond the 9 Files rows; no Editor or Test drawing of recipes.
- Law 12: check:diff findings 0; seed bounds and the project cap reuse the named RE1c1 constants; no new numeric default.
- Law 13: nothing retained grows with frames; the recipes folder is kept out of exports.
- 400-line cap: 309.

## Notes (not blocking)

1. HANDBACK calls 7d07fdc7 "the RE1c1 r1 record"; it is the row 77 merged commit (CoS nit, cosmetic).
2. Step size against current main 8e37d405 prints 496, because the docs-only post-merge commit is counted. The step base is the kit commit 8f3befb7, where it is 309.
3. The six RE1c2 RE1d items stay notes: runtime vs editor renders recipes (guide item 8), the tile chain caller (item 9), palette and base-id rows (item 10), recipeRefMissing detail (item 11), export guard scope (item 12), invalid JSON under recipes/ (item 13).
4. The RE1c1 RE1d notes stay notes: baseTile 48/32 naming and the tile-48 crop and foot; unused prototype-named legend keys.
5. An object with assetId and "recipe": null reports "both assetId and recipe"; the refusal is right, only the wording is loose.
6. HANDBACK says the builder ran Node v22.24.0 with a reporter shim and Chromium headless shell. I reran on Node v24 with the plants as written and google-chrome; results agree.
7. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.

## Repro

1. Fresh anonymous clone; fetch refs/pull/173/head. Check the commit graph, diff paths and blobs against the Files table, the hand-back files, and cmp the code diff with re1c2-trial.patch. Rebuild 56e1e143 from f60600b4 with the RE1c1 r3 and RE1c2 patches and compare subtrees. git merge-tree --write-tree origin/main <tip>.
2. On the tip: npm ci; npm run green; node scripts/check-diff.ts 8f3befb7; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; python3 handoff/steps/tests/step-re1c2/plants-re1c2.py .; python3 handoff/steps/tests/step-re1c1/plants-re1c1.py .; b2s smoke on a non-zero port; sh scripts/step-size.sh 8f3befb7; python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1c2; pins.
3. Clone the demo fixture, add recipes/moss-crate@1.json and an objects[] row with recipe { ref, seed }, and call readProject for the seed, ref and prototype-name cases above.
4. git show --stat 7d07fdc7 and git show --stat 8e37d405 for the HANDBACK label.
