# QA post-merge check: Step RE1f r1 (PR #176, final step of RE Milestone 1)

QA & Build Guard, 19 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify-*.sh was run, so CoS's verify-merge and verify-push results were not relied on. Nothing pushed or edited.

## Verdict: PASS

The merge is clean: the parents, the docs-only commits around it, the merge tree and the code all match the claims, and main reruns green with the pins unchanged. The RE1f behaviours hold on main. No must-fixes.

## Refs and ancestry

| Item | Result |
|---|---|
| Remote refs | main `a276b940f58df65e3383e1e5822a848af1d91204`; branch step/re1f-r1-chatA and PR #176 head `6cf5be21e31d42cdbb905e1fb23cd69aa53207f9` (branch kept); gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| Merge commit | `7f0aef567d7ae2bbe45f8940e8b2be952cd05871`, tree `d126dd5c9c0a5cae832b095bad84561dd900c70e`, parents `132fb5b448398acf1b80273428faba3f51f75de9` and `6cf5be21e31d42cdbb905e1fb23cd69aa53207f9`, committed 07:49:26 London; noreply author |
| 132fb5b4 | parent 15ec42c6 (the previous main, RE1f r1 kit commit), 07:31:31 London: docs(qa) Step RE1f r1 QA review; rebuild README row 81 |
| a276b940 | parent 7f0aef56, 07:54:58 London: docs(rebuild) README row 81 merged (PR #176) |
| Ancestry | the tip 6cf5be21 and the merge 7f0aef56 are ancestors of main a276b940 |
| PR #176 (public API) | state closed, merged true, merged_at 07:51:48 London (07:51:48Z), merge_commit_sha 7f0aef56, head 6cf5be21, base main, merged by G-TileEngine |

## Docs around the merge

- 15ec42c6..132fb5b4: adds `docs/qa/step-re1f-r1-review.md` (106 lines) and adds README row 81 (one line added, none removed). Nothing else. The committed review is byte-equal to the share copy, sha256 `a6af92a494c56fc90d34c1fe6cca2ce02a1f7d9c429e4a1d294068e1159a9b8b`, and the same on main.
- 7f0aef56..a276b940: only README row 81 changes (1 line edited).
- Row 81 edit on main: "Awaiting the CEO's typed merge OK in QA's chat" becomes the recorded CEO merge OK "Ok to merge" 19 Dec 07:35 London, in QA's chat (t1143u); the merge sha 7f0aef56, tree d126dd5c and parents 132fb5b4 and 6cf5be21 are added; a verify-merge PASS line (floor 1441, green 1441 / 0) is added; "PR #176, not merged yet" becomes "PR #176, merge `7f0aef56`, 1441 tests". Consistent with the git and API facts above and with the CEO's 07:35 OK.

## Merge tree and code

- `git merge-tree --write-tree 132fb5b4 6cf5be21` = `d126dd5c9c0a5cae832b095bad84561dd900c70e`, the merge tree: a clean merge with no conflict resolution.
- 132fb5b4..7f0aef56 changes exactly the 18 Files-table paths plus the 3 hand-back files, the same set as the branch.
- The tip and main a276b940 differ only in docs: docs/qa/step-re1f-r1-review.md and docs/rebuild/README.md.
- Subtrees are equal on the tip 6cf5be21, the code head 933cb7b4 (tree 60853ed2), the merge 7f0aef56 and main a276b940: src `ee94c9a9`, tools `f6d7d985`, tests `e0163539`, data `2d48a30f`, fixtures `e1c53e1b`.

## Reruns on main a276b940

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1441 tests, 1441 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1441, floor 1441); tests/FLOOR 1441 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 132fb5b4 (on main itself it only checks uncommitted lines) |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1f plants | plants-re1f.py on the clean main: a to f all valid TS and CAUGHT (6/6), restored clean, PLANTS PASS |
| b2s smoke | port 19045, Google Chrome: 37 ok, 0 FAIL, exit 0, SMOKE PASS, with moss-crate-1 on the demo stage; check 11 zoom walk 2D canvas resizes 0 at 390 and 360 |
| RE1e and RE1f tests | 11/11 on their own |
| Status | clean after all runs |

## Spot checks on main (own probes)

Exports used the real play-stage build output with data/templates/demo.tileproj.

- **Export baking, tile 32.** PASS. gameZip and buildGame both give the same zip (171 entries). moss-crate-1 exports as {"id":"moss-crate-1","at":{"c":2,"r":5},"footprint":{"w":1,"h":1},"assetId":"asset_9b136bdd2e33d976"}, with `recipe` removed. The PNG decodes, is 19x27, and its RGBA sha256 is 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6. project.json registers frame {w:19,h:27} and anchor {x:10,y:26,units:"px"}. Zero recipes/ entries, zero recipes/ keys and no `"recipe"` key in project/files.js, zero src/editor entries.
- **Export baking, tile 48.** PASS. 27x40, anchor {x:14,y:39,units:"px"}, asset_f2abf11f654e0688, the same through gameZip and buildGame, with zero recipes/ and zero src/editor entries.
- **Determinism.** Repeat gameZip and repeat buildGame exports are byte-identical.
- **Bad inputs.** A missing recipe gives gameZip "Can't build: recipeRefMissing", and buildGame refuses with "A placed object points at an art recipe that is missing". An invalid used recipe gives "Can't build: recipeInvalid", and buildGame refuses with "An art recipe this project uses is invalid".
- **Removed names.** PASS. In src, tools and tests the only remaining mention of recipeExportDeferred is the title of tests/tools/re1f-export-recipes.test.ts:75; exportRecipeRows is gone.
- **demo.tileproj.** PASS. data/templates/demo.tileproj/recipes/moss-crate@1.json is byte-identical to data/recipes/moss-crate@1.json. moss-crate-1 is { recipe: { ref: "moss-crate@1" }, at: { c: 2, r: 5 }, footprint: { w: 1, h: 1 } }. `node tools/project/pack-template.ts` exits 0 and leaves demo.tileproj byte-identical.
- **artBox identity.** PASS. On main, three scene() calls on the demo return the same assets object, which holds the recipe asset. On 2ed50b2e with the main demo copied in, the assets object differs between calls.
- **RE1e note 1.** PASS. stage_clean and map_clean are copies of the fixture stage and map, which carry formatVersion 2 and 5, and the test asserts openSaved succeeds on stage_clean.

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. box-paths on the committed docs/qa/step-re1f-r1-review.md reports one hit at line 43. That line quotes the search pattern itself, which the review doc rules allow; it is not a leaked path.
2. Carried from the RE1f reviews: the exported play-stage runtime still includes the RE1e recipe-interpreter modules, as before RE1f; no recipes/ data or editor code ships. The guide's "file" metadata wording differs from the code's origin.fileName. Direct gameZip on invalid recipe JSON throws a raw JSON error, while the Maker path refuses cleanly.
3. On main, check:diff with no base only looks at uncommitted lines; the 0 above is from running it against 132fb5b4.
4. The rebuild record for RE1f follows after this check, as row 81 says.

## Repro

1. Fresh anonymous clone; fetch step/re1f-r1-chatA and refs/pull/176/head. Check remote refs, the merge parents and times, and ancestry with git merge-base --is-ancestor.
2. git diff 15ec42c6 132fb5b4 and git diff 7f0aef56 a276b940; sha256sum the committed review doc and cmp it with the share copy. git merge-tree --write-tree 132fb5b4 6cf5be21. Compare the src, tools, tests, data and fixtures subtrees of 6cf5be21, 933cb7b4, 7f0aef56 and a276b940.
3. On a276b940: npm ci; npm run green; node scripts/check-diff.ts 132fb5b4; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; python3 handoff/steps/tests/step-re1f/plants-re1f.py .; b2s smoke on a non-zero port; pins.
4. node tools/play-stage/build.ts <out>; export demo.tileproj through gameZip and buildGame at tile 32 and tile 48; unzip, decode the baked PNG, hash its RGBA, inspect files.js and project.json; repeat exports; bad recipe inputs.
5. rg for recipeExportDeferred and exportRecipeRows in src tools tests; cmp the demo recipe; run pack-template and diff -r; compare scene().assets identity across calls on main and on 2ed50b2e with the main demo.
6. PR state: GET the public pulls/176 endpoint; expect merged true, merged_at 07:51:48 London, merge_commit_sha 7f0aef56.
