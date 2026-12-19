# QA post-merge check: Step RE1c2 r1 (PR #173)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Fresh anonymous clone on a filesystem with free inodes, TMPDIR set there. No EA verify-*.sh was run, so CoS's verify-merge PASS was not relied on. Nothing pushed or edited.

## Verdict: PASS

The merge is clean: the parents, the docs-only commits around it, the merge tree and the code all match the claims, and main reruns green with the pins unchanged. No must-fixes.

## Refs and ancestry

| Item | Result |
|---|---|
| Remote refs | main `c6a2a482580dbc2a40c9c00f5777eab88a2d4aec`; branch step/re1c2-r1-chatA and PR #173 head `4bd9498eb012de346ba0353453961640f1e06eaa`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| Merge commit | `091fe9f31d500381f902772540a888802d73668e`, tree `2001b45340c92395080f5e98ea819fc202809d1b`, parents `2f6d38fc9790dbfe877ce6524f60a532a099d602` and `4bd9498eb012de346ba0353453961640f1e06eaa`, committed 23:40:17 London |
| 2f6d38fc | parent 8e37d405 (the previous main, RE1c1 post-merge docs), 23:36:00 London: docs(qa) RE1c2 r1 review and README row 78 |
| c6a2a482 | parent 091fe9f3, 23:45:33 London: docs(rebuild) README row 78 merged |
| Ancestry | 8e37d405, 2f6d38fc, the tip 4bd9498e and 091fe9f3 are all ancestors of main |
| PR #173 (public API) | state closed, merged true, merged_at 23:42:35 London, merge_commit_sha 091fe9f3, head 4bd9498e, base main 8e37d405 |

## Docs around the merge

- 8e37d405..2f6d38fc: adds `docs/qa/step-re1c2-r1-review.md` (95 lines, mode 100644) and adds README row 78 (one line added, none removed). Nothing else. The committed review is byte-equal to the share copy, sha256 `3d293678001312d5418a2392178fa5cc24ee46464e7f5fc2dd52319b66607a52`, and the same on main.
- 091fe9f3..c6a2a482: only README row 78 changes (1 line edited). Row 78 is identical at 2f6d38fc and 091fe9f3.
- Row 78 edit on main: "Awaiting the CEO's typed merge OK" becomes the recorded CEO merge OK "Ok to merge" 18 Dec 23:39 London; the merge sha, tree and parents are added; the verify-merge PASS line is added; "PR #173, not merged yet" becomes "PR #173, merge `091fe9f3`". Consistent with the git and API facts above.

## Merge tree and code

- `git merge-tree --write-tree 2f6d38fc 4bd9498e` = `2001b45340c92395080f5e98ea819fc202809d1b`, the merge tree: a clean merge with no conflict resolution.
- The tip and main c6a2a482 differ only in docs: docs/qa/step-re1c1-postmerge-check.md, docs/qa/step-re1c2-r1-review.md, docs/rebuild/README.md and docs/rebuild/step-re1c1.md.
- Subtrees are equal on the code head tree bbb6d2c4, the tip, the merge and main c6a2a482: src `280dc8a6`, tools `a8221977`, tests `1887353c`, data `5c0f48ad`, fixtures `e1c53e1b`; handoff `55325453` too. handback differs only because the code head predates the hand-back commit.

## Reruns on main c6a2a482

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1420 tests, 1420 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1420, floor 1420); tests/FLOOR 1420 |
| depcruise | 0 violations (200 modules, 564 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 2f6d38fc (on main itself it only checks uncommitted lines) |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1c2 plants | plants-re1c2.py: 7 CAUGHT, restored clean, PLANTS PASS |
| RE1c1 plants | plants-re1c1.py: 10 CAUGHT, restored clean, PLANTS PASS |
| b2s smoke | port 19001, 37 ok, 0 FAIL, exit 0, SMOKE PASS |
| Moss crate | bakeRecipe at tile 32 with moss 2: `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` |
| Status | clean after all runs |

## Reader spot checks on main (demo fixture, readProject)

- **Seed (uint32).** 0 and 4294967295 load with no seed row. -1, 4294967296, 1.5, NaN, "5", 1e21, null and true give hard invalidValue on .../recipe/seed.
- **Refs.** moss-crate@1 loads. ../moss-crate@1, a/b@1, ..\\x@1, /moss-crate@1, ~/x@1 and C:/x@1 give hard recipeInvalid (H4). constructor@1, prototype@1 and moss-crate@2 give hard recipeRefMissing (H3). __proto__@1, Moss-Crate@1, moss-crate@0, "" and a numeric ref give hard invalidValue.
- **Prototype names.** 13 inherited names (constructor, __proto__, toString, valueOf, hasOwnProperty, isPrototypeOf, propertyIsEnumerable, toLocaleString, __defineGetter__, __defineSetter__, __lookupGetter__, __lookupSetter__, prototype) as an op and as shade.kind in a recipe file: hard recipeInvalid when used, warning recipeInvalid when unused. As an extra key in objects[].recipe: hard invalidValue "bad recipe object". As a params key: warning recipeParamInvalid.
- No throw in any case, and Object.prototype gained no keys.
- Both assetId and recipe, or neither, give hard invalidValue. exportRecipeRows reports hard recipeExportDeferred for a recipe object.

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. The RE1c2 and RE1c1 RE1d notes from the branch review stay notes.
2. A params key "__proto__" gives no recipeParamInvalid row, unlike the other prototype names. Reading from the code, project-recipes.ts:124 looks up the declared param with decls[k], a plain lookup, so "__proto__" finds Object.prototype, which is an object, and the value 1 then passes the int check. The param is never used before RE1d bakes, there is no throw and no pollution. Suggest RE1d use Object.hasOwn there.
3. On main, check:diff with no base only looks at uncommitted lines; the 0 above is from running it against 2f6d38fc.

## Repro

1. Fresh anonymous clone; fetch refs/pull/173/head. Check remote refs, the merge parents and times, and ancestry with git merge-base --is-ancestor.
2. git diff 8e37d405 2f6d38fc and git diff 091fe9f3 c6a2a482; sha256sum the committed review doc. git merge-tree --write-tree 2f6d38fc 4bd9498e. Compare the src, tools, tests, data and fixtures subtrees of bbb6d2c4, 4bd9498e, 091fe9f3 and c6a2a482.
3. On c6a2a482: npm ci; npm run green; node scripts/check-diff.ts 2f6d38fc; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; python3 handoff/steps/tests/step-re1c2/plants-re1c2.py .; python3 handoff/steps/tests/step-re1c1/plants-re1c1.py .; b2s smoke on a non-zero port; pins.
4. Moss crate at tile 32 with moss 2: expect 5c8bbaec...
5. Clone the demo fixture, add recipes/moss-crate@1.json and an objects[] row with recipe { ref, seed }, and call readProject for the seed, ref and prototype-name cases above.
6. PR state: GET the public pulls/173 endpoint; expect merged true, merged_at 23:42:35 London, merge_commit_sha 091fe9f3.
