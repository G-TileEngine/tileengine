# step-re1d: editor recipe draws, Objects picker & carried RE1b/RE1c fixes (RE Milestone 1, RE1d)

The rebuild record for RE1d (`step-re1d`), merged as PR #174. RE1d lets the maker's Objects picker list valid project `recipes/<id>@<version>.json` entries with nearest-neighbour PNG swatches, and placing a recipe writes `objects[].recipe = { ref }` without `assetId` and draws it on the editor grid through `resolveRecipeTile(map, settings)`. New `src/editor/stage/recipe-art.ts` adds pure `recipeArtRows`: H4 `recipeInvalid` when a recipe with a bad palette or base id is used on any map, a warning when unused. New `tools/maker/recipe-pictures.ts` bakes recipe pictures and encodes PNG data URLs in pure JS, with a bounded 64-entry URL cache. `src/editor/stage/objects.ts` adds the recipe chips, and `tools/maker/stage.ts` places and draws recipe objects. RE1d also lands the carried RE1b/RE1c fixes: named `RECIPE_BASE_TILE_32` and `RECIPE_BASE_TILE_48` in `src/art/recipe-bake.ts`, exported from `src/art/index.ts`, with the canvas expanded to the base art (the tile-48 crop and foot fix); unused prototype-named legend keys rejected in `src/art/recipe-validate.ts` and `src/project/read/recipe.ts`; and in `src/project/read/project-recipes.ts`, `recipe: null` reported as "bad recipe object", declared params looked up with `Object.hasOwn`, and `recipeRefMissing` given the structured detail `{ ref, objectId, mapId }`. Runtime/Test canvas recipe drawing and the moss-crate showcase fixture are left to RE1e. `.dependency-cruiser.cjs`, `src/core/` and `src/sim/` are untouched.

**Outcome.** RE1d r1 merged as PR #174 on 19 Dec 2026 at 02:17 London (GitHub records the merge at 02:19:38 London), merge `2cca5ae6`, after QA's review **OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1430 pass / 0 fail, `tests/FLOOR` **1430**. One builder round, no rework. QA's post-merge check **PASS**, no must-fixes, checked at `e7527fb0`: `docs/qa/step-re1d-postmerge-check.md` sha256 `5bf92eba3db490d161c65038317590301964066a424273cbc863feac4790a5f7`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1d.md` (EA kit r1, 2026-12-19, sha256 `585e1d5d658508d791049404378c45852408ed58bbeadfbbfb2f3ede5abdffb6`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| RE1c2 r1 post-merge docs | `a80378228228474f28f008785c684ca61d9b18e8` (19 Dec 00:03:51), tree `cd3a259a73dfc502a58a92d17c047493268cb85a`, parent `c6a2a482`: QA's RE1c2 r1 post-merge check and rebuild record, docs only |
| RE1d r1 kit-push and branch base | `bfe009a97a5b55e13d64a387429479d542ce9c34` (19 Dec 00:45:22), tree `9dfca9118e0ab24140219053bfca058b2ae0d880`, parent `a8037822`: the RE1d guide r1 and `handoff/steps/tests/step-re1d/` (`plants-re1d.py`, `SHA256SUMS`). QA's kit review sha256 `8cfd4e96d0f85d8ca8ea1f79a22d4da15e60e899a66e8d8b3fa2edc2c35dc43e` marked it **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS at floor 1420 |
| RE1d r1 branch | `step/re1d-r1-chatA` from `bfe009a9`. Code head `86532c91ca756e447183869afded1f30cc94c0bf` (19 Dec 00:59:47, tree `107651dfc3a504a8ffa611d5822f8f8596dcafad`); tip `084f37c6f44cacd05c9f18650e917e8841e7be5b` (19 Dec 01:14:38, tree `c0ff36e4d08e8fecd9a349170588140ae93904d6`) with the hand-back. Counted 385 (+359 −26). The code diff is byte-equal to EA's RE1d r1 trial patch (sha256 `74dd2a07ca5359a9a0aab1192576e17f5bf74c569a0e45923b78b5f5dfe3f5e1`), and the `src`, `tools`, `tests`, `data` and `fixtures` trees of the code head equal those of EA's trial tree `8d680a86`; the whole trees differ only by the 6 docs and kit files added between `c6a2a482` and `bfe009a9` |
| Chief Of Staff verify | PASS before PR #174: remote tip and tree match, merge-base `bfe009a9`, ancestry (2 commits, no merges), code diff only the 12 Files-table paths and every after blob equal to the table, hand-back commit adds only `handback/step-re1d/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1430 / 0 and `tests/FLOOR` 1430, check:floor, check:law and check:state OK, `check:diff` findings 0 against `bfe009a9`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 385 (+359 −26), plants **PLANTS PASS** with 8/8 CAUGHT (a–h) and restored clean, b2s smoke 37/37 ok **SMOKE PASS**, the four pins unchanged, handback paths 0 hits, 0 box paths and no tokens in the diff, merge-tree of main `bfe009a9` and the tip `c0ff36e4`. Note: CoS verification note (sha256 `b1739a5b…`) |
| PR #174 | Opened by Chief Of Staff from `step/re1d-r1-chatA` into main (`bfe009a9`) at 02:12:37 London, not merged then |
| QA review, RE1d r1 | `docs/qa/step-re1d-r1-review.md` sha256 `c9267764245526862b9c4aa3fa3d983f20b6c7b8b97455d9931230a94ea79939`, **OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set; the branch code is byte-equal to the r1 trial patch, and all 7 carried items plus the editor recipe draws and Objects picker behave as specified on the tip |
| QA review docs push | `381e27e1dea4dafdbd1ce1f19ad38adb14fa5e08` (19 Dec 02:12:49), tree `98317ed156f015a6ec5506cdc920d9cd1d228265`, parent `bfe009a9`: the QA review and rebuild README row 79, docs only. `verify-push` **PASS** at main's floor 1420 |
| CEO merge OK | 19 Dec 02:16, "Ok to merge", typed by the CEO in QA's chat (message t1135u), checked first-hand before this merge |
| Merge #174 (RE1d r1) | `2cca5ae62a8445ef2b70c32fb1eebd59b4860e38` (19 Dec 02:17:27; GitHub records the merge at 02:19:38 London), tree `24bd70e50d161d79ff6dd9f5e8861c1ef2f8b3ca`. Parents `381e27e1dea4dafdbd1ce1f19ad38adb14fa5e08` and `084f37c6f44cacd05c9f18650e917e8841e7be5b`. `merge-pr.sh` with `--expect-tree 24bd70e5…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `c0ff36e4` only by the 2 docs files on main); branch kept. `verify-merge` floor 1430: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, pins 5/5 unchanged, green 1430 / 0, smoke 0 failed |
| Row 79 merged | `e7527fb051810da72ab45753f96fdb70e1d823c7` (19 Dec 02:22:53), tree `5a2fd0881b1fd2caca9d9f32703e15c3cd1c8028`, parent `2cca5ae6`: rebuild README row 79 set to merged, docs only. `verify-push` **PASS** at floor 1430 |
| QA post-merge | `docs/qa/step-re1d-postmerge-check.md` sha256 `5bf92eba3db490d161c65038317590301964066a424273cbc863feac4790a5f7`, **PASS**, no must-fixes, checked at `e7527fb0`; pushed with this record |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; `.dependency-cruiser.cjs` blob `6fa4688e86cd71b71224138fc0c0657755b19780` |
| Tests | Main before RE1d: 1420. RE1d adds 10: **1430 pass / 0 fail**, `tests/FLOOR` **1430** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `2cca5ae6` (blob) |
|---|---|---|
| `src/art/index.ts` | +1 −1 | `50a72591d9f8d2ab87ac36db00a771bf27ef95a5` |
| `src/art/recipe-bake.ts` | +8 −4 | `99674d773cdb06e09cf4633d28c61f1bd206782b` |
| `src/art/recipe-validate.ts` | +1 −1 | `6ff8a94ddb9225a810f4c2784a8d14ae4ecce59d` |
| `src/editor/stage/objects.ts` | +25 −5 | `c9370dc321df200c754c88f61cec4eb56a7deefe` |
| `src/editor/stage/recipe-art.ts` (new) | +93 −0 | `fda103fb230ce0a162dc3fc12b20bc40f6266d13` |
| `src/project/read/project-recipes.ts` | +6 −5 | `f832a4e683614a64ea71807abf5aab19af065c9d` |
| `src/project/read/recipe.ts` | +2 −2 | `33344730a982f24d2414c88736b54db937589c8c` |
| `tests/FLOOR` (1430) | +1 −1 | `4efaa29df49f1796327ee451602ab07e16f84953` |
| `tests/art/re1d-recipe-fixes.test.ts` (new) | +64 −0 | `0d5d3d22a26cf7d7c20dc4bd020810ebc10aae63` |
| `tests/tools/re1d-editor-recipes.test.ts` (new) | +79 −0 | `f383a3f95b51e4ba04e809ffd2cdc2722dd9e546` |
| `tools/maker/recipe-pictures.ts` (new) | +60 −0 | `cf22df76777eb96734ca91815b1b24a661c82ebd` |
| `tools/maker/stage.ts` | +19 −7 | `1d7edbbcd3022beaf8727442bfe5f5f60ed84591` |
| **Total** | **385 (+359 −26)** | |

All 12 blobs equal the guide's Files table. Hand-back: `handback/step-re1d/r1/HANDBACK.md` (`51aa0221`), `changed-files.txt` (`fb81af9c`) and `stat.txt` (`491264cf`).

## (c) Key code and git commands

- **Base tile and canvas.** `src/art/recipe-bake.ts` names `RECIPE_BASE_TILE_32` 32 and `RECIPE_BASE_TILE_48` 48 and computes the active base sprite up front, so the canvas grows to the base art, capped by `RECIPE_MAX_DIM`. The moss crate at tile 32 stays 19x27 with sha256 `5c8bbaec…`; at tile 48 it is 27x40 with the foot `[14, 39]` inside the canvas.
- **Legend keys.** Both validators reject legend keys that are not one character or are own names of `Object.prototype`.
- **Reader fixes.** `src/project/read/project-recipes.ts` treats `recipe: null` as H2 `invalidValue` "bad recipe object", looks up declared params with `Object.hasOwn(decls, k)`, and gives `recipeRefMissing` the JSON detail `{ ref, objectId, mapId }`.
- **Editor recipe art.** New `src/editor/stage/recipe-art.ts` holds `recipeArtRows` and `RECIPE_CHIP_PREFIX` `recipe:`. New `tools/maker/recipe-pictures.ts` bakes recipe pictures at `resolveRecipeTile(map, settings)` and caches up to 64 PNG data URLs. `src/editor/stage/objects.ts` lists recipe chips, and `tools/maker/stage.ts` places `objects[].recipe = { ref }` and draws placed recipes on the editor grid.
- **Tests.** `tests/art/re1d-recipe-fixes.test.ts` (+6) and `tests/tools/re1d-editor-recipes.test.ts` (+4) add 10 tests.
- Full diff: `git diff bfe009a9 2cca5ae6 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. RE1d rewrote lines that two older kit plants patch, so `plants-re1c1.py` plant g and `plants-re1c2.py` plant a print `NOT APPLIED`. This is expected for the carried fixes, and the RE1d plants cover those behaviours.
2. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1d r1 or in the post-merge check.

## (e) Do it right first time

- Set `TMPDIR` to a writable folder with free inodes before `npm ci`, green, plants, smoke and the verify scripts.
- When a step rewrites code that an older kit's plants patch, expect those plants to print NOT APPLIED and rely on the current step's plants.
- When docs land on main between the branch and the merge, work out the expected merge tree with `git merge-tree` of current main and the tip.

## Notes (not blocking), from QA

1. Older RE1c1 plant g and RE1c2 plant a print NOT APPLIED, because RE1d rewrote the lines they patch.
2. The legend rule also rejects unused multi-character keys such as "zz".
3. Pre-existing from RE1b: a declared param named `"__proto__"` is ignored at bake.
4. The canvas also expands at tile 32 when the declared size is below the base art (10x10 gives 19x27).
5. `recipeRefMissing` `objectId` is "" when the object has no string id.
6. `recipeArtRows` counts a recipe as used if any map references it.
7. HANDBACK.md records that the builder ran Node v22.24.0 with a spec-reporter shim and Chromium headless shell. Neither is committed. QA reran on Node v24 with the plants as written, and the results agree.
8. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.

## Carried to RE1e

1. `resolveParams`: a declared param named `"__proto__"` is ignored at bake (pre-existing from RE1b). Use a null-prototype object or a `Map` for declared params.
2. Test draws: draw recipe objects on the runtime and Test canvases, as the editor does.
3. Parity smoke: an Editor/Test visual parity smoke for recipe draws.
4. Moss fixture: the moss-crate showcase fixture in `data/templates/demo.tileproj`.
5. `recipeArtRows` Test-gate wiring: decide whether `recipeArtRows` blocks Test before it runs.

## (f) Rebuild check

From a worktree at `2cca5ae6`, with `TMPDIR` set:

```
npm ci && npm run green
# 1430 pass / 0 fail
# check:floor OK (pass 1430, floor 1430)
sh scripts/step-size.sh bfe009a9
# step-size: 385 changed lines (+359 -26) against bfe009a9
python3 handoff/steps/tests/step-re1d/plants-re1d.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The b2s smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` prints 37 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `2cca5ae6`.

## Next

RE1e, the next step of RE Milestone 1, including the RE1e carried items listed above.
