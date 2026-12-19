# QA post-merge check: Step RE1e r1 (PR #175)

QA & Build Guard, 19 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify-*.sh was run, so CoS's verify-merge and verify-push results were not relied on. Nothing pushed or edited.

## Verdict: PASS

The merge is clean: the parents, the docs-only commits around it, the merge tree and the code all match the claims, and main reruns green with the pins unchanged. The RE1e behaviours hold on main. No must-fixes.

## Refs and ancestry

| Item | Result |
|---|---|
| Remote refs | main `2ed50b2ea75615dd913ecd1e570ed9dc0b8facd2`; branch step/re1e-r1-chatA and PR #175 head `754a794a74acb7425c36da81dbcb20e6f22f00f7` (branch kept); gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |
| Merge commit | `af32120079225c6d1dc550e4a656070a067a375c`, tree `cd69bc909713d7194e96fd3e1a4c7c661971e6db`, parents `b865cca7c1f46c35f9fd1b94629d5d3df3b22139` and `754a794a74acb7425c36da81dbcb20e6f22f00f7`, committed 05:16:39 London |
| b865cca7 | parent 5df159f5 (the previous main, RE1e r1 kit commit), 05:03:25 London: docs(qa) Step RE1e r1 QA review; rebuild README row 80 |
| 2ed50b2e | parent af321200, 05:22:13 London: docs(rebuild) README row 80 merged (PR #175) |
| Ancestry | 5df159f5, b865cca7, the tip 754a794a and af321200 are all ancestors of main |
| PR #175 (public API) | state closed, merged true, merged_at 05:18:51 London, merge_commit_sha af321200, head 754a794a (step/re1e-r1-chatA), base main 5df159f5 |

## Docs around the merge

- 5df159f5..b865cca7: adds `docs/qa/step-re1e-r1-review.md` (94 lines, mode 100644, blob 8f7dc315) and adds README row 80 (one line added, none removed). Nothing else. The committed review is byte-equal to the share copy, sha256 `14c76b68a568f28e6ca61338120b4862fe3ee787ab9df06564ffdec6dfe527ee`, and the same on main.
- af321200..2ed50b2e: only README row 80 changes (1 line edited). Row 80 is identical at b865cca7 and af321200.
- Row 80 edit on main: "Awaiting the CEO's typed merge OK in QA's chat" becomes the recorded CEO merge OK "Ok to merge" 19 Dec 05:11 London, in QA's chat (t1139u); the merge sha, tree and parents are added; the verify-merge PASS line is added; "PR #175, not merged yet" becomes "PR #175, merge `af321200`, 1436 tests". Consistent with the git and API facts above.

## Merge tree and code

- `git merge-tree --write-tree b865cca7 754a794a` = `cd69bc909713d7194e96fd3e1a4c7c661971e6db`, the merge tree: a clean merge with no conflict resolution.
- The tip and main 2ed50b2e differ only in docs: docs/qa/step-re1e-r1-review.md and docs/rebuild/README.md (2 files, 95 insertions).
- Subtrees are equal on the code head tree e8a15a8c, the tip 754a794a, the merge af321200 and main 2ed50b2e: src `08fa09c0`, tools `ffd14522`, tests `23b1c496`, data `5be0af42`, fixtures `e1c53e1b`; handoff `c5679c6b` too.

## Reruns on main 2ed50b2e

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1436 tests, 1436 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1436, floor 1436); tests/FLOOR 1436 |
| depcruise | 0 violations (201 modules, 568 dependencies); tools/play-stage alone 0 (177 modules, 524 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against b865cca7 (on main itself it only checks uncommitted lines) |
| eslint --max-warnings 0 | exit 0 |
| Checks r1 tests | 7/7 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts:101 TS18047; maker/home.ts:199 TS7053 twice); root tsc exit 0 |
| RE1e plants | plants-re1e.py on the clean main: a to f all CAUGHT (6/6), restored clean, PLANTS PASS |
| b2s smoke | port 19023, 37 ok, 0 FAIL, exit 0, SMOKE PASS; check 11 zoom walk 2D canvas resizes 0 at 390 and 360 |
| RE1e tests | the 6 new RE1e tests pass 6/6 on their own |
| Status | clean after all runs |

## Spot checks on main (own probes)

- **Showcase fixture.** data/recipes/moss-crate@1.json passes readRecipeDoc and validateArtRecipe. Tile 32: 19x27, foot [10,26], k 1.3, sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile 48: 27x40, foot [14,39], inside. PASS.
- **Runtime draws and Editor<->Test parity.** A placed moss-crate recipe object in Test draws 19x27 with anchor {x:10,y:26} at tile 32 and 27x40 with anchor {x:14,y:39} at tile 48. The editor cell PNG (recipeObjectPicture) is byte-identical to encodePngDataUrl of the runtime pixels at both tiles. SceneLink draws it as a standing object. A repeated pixels() call returns the same object (no rebake). A bad param (moss 99) draws without throwing. PASS.
- **Stage-scoped recipeArtRows in testGate.** On the demo fixture with two valid stages, through openSaved: a bad recipe used on the selected stage is hard and blocks Test with "An art recipe this project uses is invalid"; used only on the other stage, it is a warning and Test starts; unused, it is a warning and Test starts; a good recipe gives no rows and Test starts. With no stageId or an unknown stageId ("nope"), the check covers all maps. PASS.
- **resolveParams.** Declared params named "__proto__", "constructor" and "toString" (int): the default 2 is honoured with 0 warnings, the override 3 is honoured with 0 warnings, default and override bakes differ, and resolved has a null prototype. Object.prototype unchanged. PASS.

## Pins

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs sha256 `fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. ChatA's b2s check 11 failure on its own machine (reported in its hand-back) does not reproduce on main here: check 11 passes with 0 2D canvas resizes. Row 80 records this the same way.
2. The known kit-review and branch-review notes stay notes: the shipped gate test's off-stage fixture lacks formatVersion; RE1c1 plant g and RE1c2 plant a print NOT APPLIED; an unknown or empty stageId widens recipeArtRows to all maps; stageId "__proto__" fails with "play: stage" (pre-existing); data/recipes/moss-crate@1.json is placed in demo.tileproj only in RE1f; a recipe object whose recipe file fails validation is silently not drawn in Test.
3. On main, check:diff with no base only looks at uncommitted lines; the 0 above is from running it against b865cca7.

## Repro

1. Fresh anonymous clone; fetch refs/pull/175/head. Check remote refs, the merge parents and times, and ancestry with git merge-base --is-ancestor.
2. git diff 5df159f5 b865cca7 and git diff af321200 2ed50b2e; sha256sum the committed review doc and cmp it with the share copy. git merge-tree --write-tree b865cca7 754a794a. Compare the src, tools, tests, data and fixtures subtrees of e8a15a8c, 754a794a, af321200 and 2ed50b2e.
3. On 2ed50b2e: npm ci; npm run green; node scripts/check-diff.ts b865cca7; npx depcruise tools/play-stage --config .dependency-cruiser.cjs; node --test tests/tools/checks-box-paths.test.ts; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; python3 handoff/steps/tests/step-re1e/plants-re1e.py .; b2s smoke on a non-zero port; pins.
4. Bake data/recipes/moss-crate@1.json at tiles 32 and 48.
5. Open the demo fixture (tests/tools/demo-fixture.ts) with recipes/moss-crate@1.json and a recipe object through openProject and createPlay at tile 32 and 48; compare with the editor recipeObjectPicture PNG.
6. Build two valid stages in the demo fixture, put a bad-palette recipe on one stage only, and call openSaved for each stageId, none and unknown.
7. Declare a param named "__proto__" and call resolveParams and bakeRecipe with no value and with an override.
8. PR state: GET the public pulls/175 endpoint; expect merged true, merged_at 05:18:51 London, merge_commit_sha af321200.
