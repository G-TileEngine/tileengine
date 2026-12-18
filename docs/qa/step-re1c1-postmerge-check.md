# QA post-merge check: Step RE1c1 r1 (PR #172)

QA & Build Guard, 18 Dec 2026, London (UTC+0). Fresh anonymous clone on a filesystem with free inodes, TMPDIR set there. No EA verify-*.sh was run, so CoS's verify-merge PASS was not relied on. Nothing pushed or edited.

## Verdict: PASS

The merge is clean: the parents, the docs-only commits around it, the merge tree and the code all match the claims, and main reruns green with the pins unchanged. No must-fixes.

## Refs and ancestry

| Item | Result |
|---|---|
| Remote refs | main `7d07fdc773bd3db01af823149b3280a1cd4ac547` at check time (later 8f3befb7, see note 3); branch step/re1c1-r1-chatA and PR #172 head `1f501c2da7427bd9fdbbb1733d5e4f0d7981bf95`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| Merge commit | `dab56b91681ebd611aedb5e2f122d7c93c602769`, tree `1de5ab2465cb03e9853d2fec66638d0d014f1450`, parents `b0d74c94794c0d1584295cd812f07d502f9e026f` and `1f501c2da7427bd9fdbbb1733d5e4f0d7981bf95`, committed 22:27:45 London |
| b0d74c94 | parent 6f38deb4 (the RE1c1 r3 kit commit), 22:24:02 London: docs(qa) review and README row 77 |
| 7d07fdc7 | parent dab56b91, 22:32:49 London: docs(rebuild) README row 77 merged |
| Ancestry | 6f38deb4, b0d74c94, the tip 1f501c2d and dab56b91 are all ancestors of main |
| PR #172 (public API) | state closed, merged true, merged_at 22:29:55 London, merge_commit_sha dab56b91, head 1f501c2d, base main |

## Docs around the merge

- 6f38deb4..b0d74c94: adds `docs/qa/step-re1c1-r1-review.md` (91 lines, mode 100644) and adds README row 77. Nothing else. The committed review is byte-equal to the share copy, sha256 `bf578d93572ba006d0de3f2a23e903d8f3c5b8b63e6fd55e149c4826c1e4445f`.
- dab56b91..7d07fdc7: only README row 77 changes (1 line edited). Row 77 is identical at b0d74c94 and dab56b91.
- Row 77 edit on main: "Awaiting the CEO's typed merge OK" becomes the recorded CEO merge OK "Okay to merge" 18 Dec 22:24 London; the merge sha, tree and parents are added; the verify-merge PASS line is added; "PR #172, not merged yet" becomes "PR #172, merge `dab56b91`". Consistent with the git and API facts above.

## Merge tree and code

- `git merge-tree --write-tree b0d74c94 1f501c2d` = `1de5ab2465cb03e9853d2fec66638d0d014f1450`, the merge tree: a clean merge with no conflict resolution.
- 1f501c2d..7d07fdc7 differs only in docs/qa/step-re1c1-r1-review.md and docs/rebuild/README.md.
- Subtrees are equal on the code head tree 07a8f5ad, the tip, the merge and main 7d07fdc7: src `97d6b7b3`, tools `7946265a`, tests `215ee1c0`, data `5c0f48ad`, fixtures `e1c53e1b`; handoff `217c78b8` too. handback differs only because the code head predates the hand-back commit.

## Reruns on main 7d07fdc7

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1415 tests, 1415 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1415, floor 1415); tests/FLOOR 1415 |
| depcruise | 0 violations (199 modules, 561 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against b0d74c94 (on main itself it only checks uncommitted lines) |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| b2s smoke | port 18993, 37 ok, 0 FAIL, exit 0, SMOKE PASS |
| Plants (extra) | plants-re1c1.py: 10 CAUGHT, restored clean, PLANTS PASS |
| Moss crate | bakeRecipe and getOrBake at tile 32 with moss 2: `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` |
| Status | clean after all runs |

## Spot checks on main

- **Prototype names.** 13 inherited names (constructor, __proto__, toString, valueOf, hasOwnProperty, isPrototypeOf, propertyIsEnumerable, toLocaleString, __defineGetter__, __defineSetter__, __lookupGetter__, __lookupSetter__, prototype), each as an op and as shade.kind, on validateArtRecipe, bakeRecipe, getOrBake and readRecipeDoc: 104 calls, all recipeInvalid, no throw, cache at 0 entries.
- **Bad tile.** undefined, 0, -1, 1.5, NaN, Infinity, "32", null, true and 10n return invalidValue from bakeRecipe and getOrBake, also with an invalid doc, and cache stats do not change. Tile 32 is accepted.
- No prototype pollution afterwards.

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. Known from the branch review, for RE1d: baseTile 48/32 bare literals (minor Law 12 naming) and the tile-48 crop and foot caveat; unused prototype-named legend keys accepted (guide item 13).
2. On main, check:diff with no base only looks at uncommitted lines; the 0 above is from running it against b0d74c94.
3. After the check, main moved to `8f3befb70ba214a7452e384ee0a82567b6e321ae` (22:36:54 London, "docs(maker): Step RE1c2 r3 kit"). It adds only docs/maker/steps/step-re1c2.md and handoff/steps/tests/step-re1c2/ (SHA256SUMS, plants-re1c2.py). The src, tools, tests, data and fixtures subtrees are unchanged from 7d07fdc7, and gh-pages is still 081c9b94. This does not change the verdict.

## Repro
3. After the check, main moved to `8f3befb70ba214a7452e384ee0a82567b6e321ae` (22:36:54 London, "docs(maker): Step RE1c2 r3 kit"). It adds only docs/maker/steps/step-re1c2.md and handoff/steps/tests/step-re1c2/ (SHA256SUMS, plants-re1c2.py). The src, tools, tests, data and fixtures subtrees are unchanged from 7d07fdc7, and gh-pages is still 081c9b94. This does not change the verdict.

1. Fresh anonymous clone; fetch refs/pull/172/head. Check remote refs, the merge parents and times, and ancestry with git merge-base --is-ancestor.
2. git diff 6f38deb4 b0d74c94 and git diff dab56b91 7d07fdc7; sha256sum the committed review doc. git merge-tree --write-tree b0d74c94 1f501c2d. Compare the src, tools, tests, data and fixtures subtrees of 07a8f5ad, 1f501c2d, dab56b91 and 7d07fdc7.
3. On 7d07fdc7: npm ci; npm run green; node scripts/check-diff.ts b0d74c94; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; b2s smoke on a non-zero port; python3 handoff/steps/tests/step-re1c1/plants-re1c1.py .; pins.
4. Moss crate at tile 32 with moss 2: expect 5c8bbaec...
5. Prototype names: put each of the 13 names as an op, or as shade.kind on a rect, in the moss-crate sample and call the four entry points; expect recipeInvalid. Tile: call bakeRecipe and getOrBake with undefined, 0, -1, 1.5, NaN, Infinity, "32", null and 10n; expect invalidValue.
6. PR state: GET the public pulls/172 endpoint; expect merged true, merged_at 22:29:55 London, merge_commit_sha dab56b91.
