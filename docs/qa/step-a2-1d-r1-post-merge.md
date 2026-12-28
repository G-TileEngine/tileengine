# Phase 1c.2 Wave 2 Step A2-1d r1 Post-Merge Check (PR #230): bodyBase + Sockets/Anchors (slice 4 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `92e17ebd97682b0f840eda648a1a1fe742ed3963` (`docs(qa): add step A2-1d r1 build review`, tree `0800a9e0a3a6dcf2525d29189722a6a69fb39cc1`)
- **Merge commit on `origin/main` (`HEAD^`):** `864a1db810d576923a249bec3ddc53b9b9cfea56` (`Merge pull request #230 from G-TileEngine/step/a2-1d-r1-chatA`)
- **Parents:** `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9` (`origin/main` before the merge, `FLOOR 1680`) + `56ca0aaea711877588ed2145f77be981a4a2eb4c` (reviewed branch tip)
- **Tree:** `95daca87ae31c3043f6c5e4074204c56f0dcccb4`
- **CEO merge OK:** `OK to merge 56ca0aae` (`t1394u`, 2026-12-28 16:29 GMT)

## 1. Git State

- `origin/main` is `92e17ebd97682b0f840eda648a1a1fe742ed3963`, with parent `864a1db810d576923a249bec3ddc53b9b9cfea56` and tree `0800a9e0a3a6dcf2525d29189722a6a69fb39cc1`. `git diff --name-status 864a1db8 92e17ebd` adds only `docs/qa/step-a2-1d-r1-build-review.md` (blob `b0d800bc9e4027def5b2aa295e3e251225339270`, `92` lines), sha256 `26567ede2a66eba97c0409b1cbe2825b941e0c8a3f81528c420d2fc7dacdba16`, byte-identical to the locked build review.
- The merge `864a1db810d576923a249bec3ddc53b9b9cfea56` has parents `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9` and `56ca0aaea711877588ed2145f77be981a4a2eb4c`, and tree `95daca87ae31c3043f6c5e4074204c56f0dcccb4`. All match the report, and the tree equals `git merge-tree --write-tree 7c0c99af 56ca0aae` (`95daca87ae31c3043f6c5e4074204c56f0dcccb4`, exit 0, 0 conflicts), the same tree the branch review recorded. `git diff --stat 56ca0aae 864a1db8` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `56ca0aae` has parent (code head) `15232834fcfc7c3fe86bf5dacd05dbc4b777b280` (tree `34504cb4cc38e3dc496c47dd797b97c91586a30c`), whose parent is `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9`. The merge-base of `7c0c99af` and `56ca0aae` is `7c0c99af`.
- `origin/step/a2-1d-r1-chatA` and `refs/pull/230/head` are still `56ca0aaea711877588ed2145f77be981a4a2eb4c`. The remote `refs/heads/main` agrees with the clone.
- The branch commits and the docs commit carry noreply author and committer emails. The merge commit `864a1db8` was made through GitHub's merge button: its committer is `GitHub <noreply@github.com>` and its author is the merging account's own email rather than a noreply address (see note 1).
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `7c0c99af`, the merge changes the 8 product/test files plus the 3 hand-back files (`11 files changed, 404 insertions(+), 7 deletions(-)`). `origin/main` adds only the build review on top of that (`12 files changed, 496 insertions(+), 7 deletions(-)` against `7c0c99af`).
- `docs/maker/steps/step-a2-1d.md` on `origin/main`: sha256 `f4d077edbb4ecf225baca2ea4e8ca17c9a4aaa7cb09196269929c0af6e01c70c`, `494` lines, the locked kit guide. `docs/qa/step-a2-1d-r1-kit-review.md`: sha256 `f906543ce2055379afed4eb915f0dd2327fb8330dc203b78910c16dfb6631d49`, `79` lines.
- **Product/test blobs (same at `864a1db8`, `56ca0aae` and `92e17ebd`): 8/8 match** the approved kit and build reviews.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/sockets.ts` | A | `f6bf86b9f0b3566a49bd699d81879355ac5a4a0c` | 195 |
| `src/art/recipe-bake.ts` | M | `ec95258e65aaeacf9fc41ecf368c0204a260eb03` | 192 |
| `src/art/recipe-v2-ops.ts` | M | `9bcde6903e505f6d8b28e0c43bb9bdfae3a979de` | 164 |
| `src/art/index.ts` | M | `22715726805b4d85d425db3519da95095eddf5ff` | 18 |
| `tests/art/a2-1d-sockets.test.ts` | A | `3cd3bd34c50012ae37b33d1f37eba1e401e42aaa` | 83 |
| `tests/art/a2-1b-bool-carve.test.ts` | M | `0f6789dc4b5dc81213e49b92071627d0fe0dc48d` | 92 |
| `tests/recipe-parity.test.ts` | M | `e5fadfe5496ae8c0210492dd46f4510444743be5` | 49 |
| `tests/FLOOR` | M | `e41cd7af590171037af34321d044d3e5954ed300` | 1 (`1685`) |

- `tests/FLOOR` reads `1685`.
- **Step size:** the product step is `314` changed lines (`+307 -7`) against `7c0c99af` (`git diff --stat 7c0c99af 15232834 -- src tests`: `8 files changed, 307 insertions(+), 7 deletions(-)`), the count the branch review recorded, under the `<= 350` target and the `400` cap. On `origin/main` `92e17ebd`, `bash scripts/step-size.sh 7c0c99af` prints `406 changed lines (+399 -7)`, because it also counts the `92`-line QA build review doc added after the merge (`314 + 92 = 406`); the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `7c0c99af`:** `src/core/`, `src/sim/`, `src/rules/`, `src/editor/`, `src/project/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/`, `src/art/recipe-validate.ts`, `src/art/bases.ts` and `src/art/recipe-inspect.ts` all `0` diff. Under `docs/` only `docs/qa/step-a2-1d-r1-build-review.md` is added.
- **Build law spot check:** the added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`.
- **Hand-back:** `handback/step-a2-1d/r1/` holds exactly `HANDBACK.md` (`80` lines), `changed-files.txt` (`8` lines) and `stat.txt` (`9` lines). `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `7c0c99af..15232834` (`8 files changed, 307 insertions(+), 7 deletions(-)`). `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `7c0c99af..92e17ebd`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `92e17ebd`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1685` tests, `1685` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1685, floor 1685)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (217 modules, 627 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD 92e17ebd is the base itself (main): only uncommitted lines are checked`). Run separately against `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9`: `check:diff findings: 0 (base 7c0c99af)`, exit 0.
- `node --test tests/art/a2-1d-sockets.test.ts`: `5` tests, `5` pass, `0` fail. `node --test tests/art/a2-1d-sockets.test.ts tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1c-finish.test.ts tests/recipe-parity.test.ts`: `18` tests, `18` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`16` files): `83` tests, `83` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `8951`, `8952`, `8953`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7 and 390 s 1 with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `92e17ebd`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main`

Scratch Node probes ran against `origin/main` `92e17ebd`: `106` named checks plus `1760` anchor, `240` canvas-anchor and `205` placement comparisons, all `PASS`. Expected points were computed independently from the anchor rules in the guide (target order, floor halves, canvas `foot`), and placements were compared with the same op at absolute coordinates. Marker positions were read from inspect `opIndex` ownership of a 1x1 rect.

### v1 goldens and v2 lift

- `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens.
- v2-lifted `moss-crate` (`formatVersion: 2`) with `finish` absent, `{}`, `{selout: false}`, `{dither: "none"}` or `{outline: "tinted"}` is byte-identical to v1 at tiles 32 and 48, through `bakeRecipe` and `bakeRecipeInspect`.

### Rigs and bodyBase

- Each of the 4 rigs registers 14 sockets and 8 regions. B1 `arbiter-v2b@1` sockets equal the CN-038 table. B4 `v2b-sidewalk@1` has `eyes` `[13, 7]` and `arm_R` `[13, 12, 15, 14]`; B2, B3 and B4 match the derived values recorded in the kit review.
- With the only drawing op gated off, all 4 rigs bake fully transparent at tiles 32 and 48. Adding `bodyBase` leaves a plain v2 bake byte-identical, and inspect lists one row per op and none for `bodyBase`.

### Anchor resolution

- All 10 anchor names on every socket and region of all 4 rigs, in string and object form: `1760` checks, `0` mismatches. A string `at` on a region uses `center`. Names that are both socket and region (`head`, `torso`, `belt`) resolve to the socket point for every anchor name, in both forms.
- Canvas anchors: all 10 names on `24x28`, `16x16`, `31x9`, `9x31`, `1x1` and `256x256`, with default and three explicit `foot` values: `240` checks, `0` mismatches. With a v1 `base` at `ops[0]`, the baked grid is `24x28` and the canvas `bottomRight` anchor lands on `[23, 27]`.
- Recipe sockets: a recipe socket overrides a body-base socket and a body-base region of the same name, adds `sword_tip`, and works without `bodyBase`. Without `bodyBase`, `hand_R` and `face` are `unknown anchor target`. An earlier op id beats a socket of the same name. An unknown `bodyBase` is refused.
- Every op kind with `at`: `rect` (plain, and offset origin with sphere shade), `ellipse` (default and fractional centre), `stamp`, `place`, `put`, `shape` with `circle`, `box`, `roundBox`, `capsule`, `poly`, `triangle`, `arc`, `roofGable`, `union`, `intersect`, `smin`, `subtract` with `bounds`, and sphere shade, plus `carve` with rect, ellipse and shape masks, each under 4 placements (socket string, string with sibling `dx`/`dy`, region object with offsets, canvas object with offsets) at tiles 32 and 48: `184` comparisons, `0` differ, and every case painted or carved something. Negative sibling offsets match the absolute placement, and a point far outside the canvas clips to nothing.
- On `48x56`, `16x16`, `32x20` and `24x28`, at tiles 32 and 48, for B1 and B4, `hand_R` stays at its `24x28` template pixel.
- Chaining and written boxes: an A to B to C chain equals the absolute placement. An op covered by a later full-canvas rect keeps its own written box. A carve's cleared pixels form its box (`topLeft` and `bottomRight` checked), and a later op anchors to it. A partly off-canvas op uses its post-clip box.
- Empty, hidden, forward: the reader-valid fixture `v2 hidden layer valid` fails the bake with `anchorEmpty "head"`, and bakes once layer `body` is visible. The other `15` reader-valid v2 parity fixtures bake. A fully off-canvas op, a `put` with only off-canvas points, a carve that clears nothing, and a hidden-layer earlier id each give `anchorEmpty`. A later id, the op's own id, and a later id named `canvas` give `anchorForwardRef`. A layer id is not a target.
- Prototype names: `constructor`, `toString`, `hasOwnProperty`, `valueOf` and `__proto__` as `at` targets are refused with `unknown anchor target "<name>"` by `bakeRecipe`, `validateArtRecipe` and `readRecipeDoc`. A socket literally named `constructor` resolves to its own point. `sockets` with `__proto__` is `bad socket "__proto__"`. `bodyBase: "constructor"` is `unknown bodyBase`.
- Finish and inspect parity: `bodyBase` + socket `at` + chained `at` + `carve` + `finish` all on (`selout`, `ao` radius 1, `dither: "bayer4"`, `outline: "ink"`) gives `bakeRecipeInspect` rgba byte-identical to `bakeRecipe` at tiles 32 and 48, with `40` ink pixels `#2a1630`. Every ink and transparent pixel has `opIndex -1` (`0` bad). Without finish, the anchored hand owns its `4` pixels and the chained `put` owns its `1`.
- Deferred fields: `mirrorX: true` on a rect placed by `at: "hand_L"` paints only its unmirrored pixels at `hand_L`; `mirrorX: { axis: "canvas" }` bakes; `shadow: "auto"` returns an empty shadow list.
- The input document is unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- The scratch probe scripts were deleted with the temporary clone.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `92e17ebd97682b0f840eda648a1a1fe742ed3963`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1d-r1-chatA` `56ca0aaea711877588ed2145f77be981a4a2eb4c`, `refs/pull/230/head` `56ca0aaea711877588ed2145f77be981a4a2eb4c`. All unchanged.

## 5. Non-Blocking Notes

1. The merge commit `864a1db8` records the merging GitHub account's own email as its author, as the PR #229 merge `5823607a` did. The committer is `GitHub <noreply@github.com>`, and the tree, parents and content are exactly the reviewed ones. This is commit metadata only and does not affect the verdict.
2. The branch review's carried notes still apply and none blocks: a hidden or `when`-skipped op whose `at` names an unknown or later target is refused by `validateArtRecipe` before the bake, consistent with the guide; B2, B3 and B4 coordinates are derived, not filed; the pre-existing `hairM` slot mismatch in the DSK v2 example remains. Interim items stay deferred as the guide says (`mirrorX` and `shadow: "auto"` to A2-1e, seamless wrapped textures to the tile slices).

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `7c0c99af` and the branch tip `56ca0aae`, the doc push adds only the locked build review, the 8 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens and the v2-lifted parity hold on `origin/main`, the 4 `bodyBase` rigs register 14 sockets and 8 regions and paint 0 pixels, sampled anchor resolution (string and object form, canvas anchors, recipe socket overrides, op id precedence, chaining, carve written box, `anchorEmpty`, `anchorForwardRef`, prototype names, finish and inspect parity, non-mutation) matches the guide, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
