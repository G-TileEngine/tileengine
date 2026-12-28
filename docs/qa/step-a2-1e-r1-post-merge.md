# Phase 1c.2 Wave 2 Step A2-1e r1 Post-Merge Check (PR #231): mirrorX + shadow: "auto" (slice 5 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `1cf2ecdf1c1d5af71735322ae04fbb90b051ebf9` (`docs(qa): add step A2-1e r1 build review`, tree `599e006eab4834d8876692e6fe794b22e1dffd72`)
- **Merge commit on `origin/main` (`HEAD^`):** `41f04cba08637085ff2f987fa51b5f948d3c11b4` (`Merge PR #231: feat(art): Phase 1c.2 Wave 2 Step A2-1e r1 (mirrorX + shadow auto)`)
- **Parents:** `0fcef41c78cf18127c28b27faff4e6f23a93a3f6` (`origin/main` before the merge, `FLOOR 1685`) + `4aa605e8f6e2f0c505f19706433b70007bdfb08f` (reviewed branch tip)
- **Tree:** `d0165a1289311d3aabad9c44776bcfa13a57156c`
- **CEO merge OK:** `OK to merge 4aa605e8` (`t1399u`)

## 1. Git State

- `origin/main` is `1cf2ecdf1c1d5af71735322ae04fbb90b051ebf9`, with parent `41f04cba08637085ff2f987fa51b5f948d3c11b4` and tree `599e006eab4834d8876692e6fe794b22e1dffd72`. `git diff --name-status 41f04cba 1cf2ecdf` adds only `docs/qa/step-a2-1e-r1-build-review.md` (blob `7db63e3ff2f771b3ce6d9e3c4b561bf4fdffc7ce`, `87` lines), sha256 `0137f5257dd67ac4b0cbffaf008f5cd19efed7908d3aec06d5e56291f266ef81`, byte-identical to the locked build review.
- The merge `41f04cba08637085ff2f987fa51b5f948d3c11b4` has parents `0fcef41c78cf18127c28b27faff4e6f23a93a3f6` and `4aa605e8f6e2f0c505f19706433b70007bdfb08f`, and tree `d0165a1289311d3aabad9c44776bcfa13a57156c`. All match the report, and the tree equals `git merge-tree --write-tree 0fcef41c 4aa605e8` (`d0165a1289311d3aabad9c44776bcfa13a57156c`, exit 0, 0 conflicts), the same tree the branch review recorded. `git diff --stat 4aa605e8 41f04cba` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `4aa605e8` has parent (code head) `2576925867aa27b7e0e1e0eb46006e3c0e4b3cbb` (tree `50a44a98058c73ce98092d23a3276f56a03498a2`), whose parent is `0fcef41c78cf18127c28b27faff4e6f23a93a3f6`. The merge-base of `0fcef41c` and `4aa605e8` is `0fcef41c`.
- `origin/step/a2-1e-r1-chatA` and `refs/pull/231/head` are still `4aa605e8f6e2f0c505f19706433b70007bdfb08f`. The remote `refs/heads/main` agrees with the clone.
- The branch commits, the merge commit and the docs commit all carry noreply author and committer emails (`G-TileEngine <G-TileEngine@users.noreply.github.com>`).
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `0fcef41c`, the merge changes the 5 product/test files plus the 3 hand-back files (`8 files changed, 422 insertions(+), 10 deletions(-)`). `origin/main` adds only the build review on top of that (`9 files changed, 509 insertions(+), 10 deletions(-)` against `0fcef41c`). `git diff --stat 4aa605e8 1cf2ecdf` shows only `docs/qa/step-a2-1e-r1-build-review.md` (`1 file changed, 87 insertions(+)`).
- `docs/maker/steps/step-a2-1e.md` on `origin/main`: sha256 `75e7cf46a33b5729674a1011911e769330d97ea537b62bf5f34a36b40be24414`, `530` lines, the locked v2 kit guide. `docs/qa/step-a2-1e-r1-kit-review.md`: sha256 `309eac448d8022479510e754ae46863cf7b1503f9b4cef82ea2b5e867ce5bd83`, `66` lines. `docs/qa/step-a2-1e-r1-kit-review-v2.md`: sha256 `1c04fbf805fc448180a07c5c386e77a498994781dab10c9c758244ca88315239`, `62` lines.
- **Product/test blobs (same at `41f04cba`, `4aa605e8` and `1cf2ecdf`): 5/5 match** the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/recipe-bake.ts` | M | `e7f2bf9a25ffcc6730187b7a24679c43dca47663` | 226 |
| `src/art/recipe-v2-ops.ts` | M | `c2c31da4548a5097e40aad67469e5a6e742642fd` | 209 |
| `src/art/sockets.ts` | M | `0e628726385faea20edfd8dea2cb72c94005fee4` | 284 |
| `tests/art/a2-1e-mirror-shadow.test.ts` | A | `ff066a96c52408f8c0564559abaecf14a6785c00` | 157 |
| `tests/FLOOR` | M | `f245d2b6c8d0b322fd7345d3a39c0f87735d03a1` | 1 (`1692`) |

- `tests/FLOOR` reads `1692` (base `1685`).
- **Step size:** the product step is `345` changed lines (`+335 -10`) against `0fcef41c` (`git diff --stat 0fcef41c 25769258 -- src tests`: `5 files changed, 335 insertions(+), 10 deletions(-)`), the count the branch review recorded, under the `<= 350` target and the `400` cap. On `origin/main` `1cf2ecdf`, `bash scripts/step-size.sh 0fcef41c` prints `432 changed lines (+422 -10)`, because it also counts the `87`-line QA build review doc added after the merge (`345 + 87 = 432`); hand-back files are excluded by the script. The product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `0fcef41c`:** `src/core/`, `src/sim/`, `src/rules/`, `src/editor/`, `src/project/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/`, `src/art/recipe-validate.ts`, `src/art/bases.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-inspect.ts` and `src/art/index.ts` all `0` diff. Under `docs/` only `docs/qa/step-a2-1e-r1-build-review.md` is added.
- **Build law spot check:** the added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-a2-1e/r1/` holds exactly `HANDBACK.md` (`76` lines), `changed-files.txt` (`5` lines) and `stat.txt` (`6` lines). `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `0fcef41c..25769258` (`5 files changed, 335 insertions(+), 10 deletions(-)`). `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `0fcef41c..1cf2ecdf`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `1cf2ecdf`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1692` tests, `1692` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1692, floor 1692)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (217 modules, 627 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD 1cf2ecdf is the base itself (main): only uncommitted lines are checked`). Run separately against `0fcef41c78cf18127c28b27faff4e6f23a93a3f6`: `check:diff findings: 0 (base 0fcef41c)`, exit 0.
- `node --test tests/art/a2-1e-mirror-shadow.test.ts`: `7` tests, `7` pass, `0` fail.
- Targeted `node --test tests/art/a2-1e-mirror-shadow.test.ts tests/art/a2-1d-sockets.test.ts tests/recipe-parity.test.ts`: `14` tests, `14` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`17` files): `90` tests, `90` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4181`, `4182`, `4183`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7 and 390 s 1 with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The tracked working tree stayed clean after the gates, and `HEAD` stayed `1cf2ecdf`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main`

Scratch Node probes ran against `origin/main` `1cf2ecdf`. The required checks passed. A few first-pass comparisons failed only because the probe oracle was wrong (sampled corners that are not mirror pairs, and a silhouette bottom that included the outline); those were rechecked with the correct oracle and passed.

### v1 goldens

- `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens.

### `$slot` material + `sphere` / `lightShift` + `mirrorX`

- `$armor` (`armor: "bark"`) on `ellipse` with `sphere`, `ellipse` with `sphere` and explicit `cx`, `ellipse` with `lightShift`, `rect` with `sphere`, `rect` with `lightShift`, and `rect` with `sphere` and explicit `cx`, each with `mirrorX`, bakes without error and is byte-identical to the same op with `mat: "bark"`.
- Default `sphere` and `lightShift` keep the source lighting pattern on the mirrored side: aligning the two painted boxes, `ellipse` sphere, `ellipse` lightShift, `rect` sphere and `rect` lightShift each have `0` luminance differences, and the upper-left of each side is brighter than its lower-right.
- Explicit sphere `cx` is re-lit rather than copied, so the mirrored pattern is not identical to the source, which is the stated rule. `ellipse` `cx 6` with sphere `cx 5` plus `mirrorX` equals the manual pair ellipse `cx 19` with sphere `cx 20` (`0` byte diffs). `rect` `x 3` `w 6` with sphere `cx 4` plus `mirrorX` equals the manual pair rect `x 16` with sphere `cx 21` (`0` byte diffs).

### Op spanning the mirror axis

- `stamp` `"01234"` at `x 10` across the foot axis equals `"43210"` on width 24, and the same stamp centred on the axis on width 23 with foot 11 equals its reverse. `place` `"A...B"` across the axis equals `"B...A"`. A spanning `rect` with `sphere` leaves its source side unchanged (`0` channel diffs). No right-half clobber.

### `shape`, `light: "none"`, explicit sphere `cx`

- Circle `c [6, 10]` with `light: "none"`, sphere `cx 5` and `mirrorX` equals the same circle plus circle `c [19, 10]` with sphere `cx 20`, `0` byte diffs. The same bake differs from the manual pair that leaves the copy's `cx` at `5`, so the explicit `cx` is mirrored.

### `shadow: "auto"`

- B1 body pixels give `["e", 0.1, -1, 6, 1.5]` within `1e-9`, unchanged with `ink` outline and at tile 48. Five repeated bakes give the same RGBA sha256 `4ab1251a7fae3ed3774177209f8264e9cbc55924b59bd8649604764b8e159092` and the same shadow. The silhouette has `300` pixels with non-zero alpha. The sprite pixels match the same recipe with `shadow` absent. An explicit shadow wins. Recipe `ground_pivot [10, 25]` gives `cx 2.1`, `cy 0`.
- A flat rect `x 8` `y 10` `w 8` `h 12` with `shadow: "auto"` returns `["e", 0.1, -5, 5, 1.5]`, which matches the pre-outline body (lowest body row `21`, foot `[12, 26]`, so `cy -5`). The outline extends one row lower and does not change the shadow. Three repeated bakes agree (RGBA sha256 `dd1d4091b335c931264502a6a329c1811f7f28ea18e9c47f9312ed6ef8d3d4ed`), and the silhouette has `136` pixels with non-zero alpha. An empty bake gives `[]`.
- `bakeRecipeInspect` rgba and shadow match `bakeRecipe`. The input document is unchanged after the bake.
- The scratch probe scripts were deleted with the temporary clone.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `1cf2ecdf1c1d5af71735322ae04fbb90b051ebf9`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1e-r1-chatA` `4aa605e8f6e2f0c505f19706433b70007bdfb08f`, `refs/pull/231/head` `4aa605e8f6e2f0c505f19706433b70007bdfb08f`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`432`). The product step remains `345`.
2. The branch review's carried notes still apply and none blocks: the guide's Done-means step-size base `0047943d` counts the kit docs; an explicit sphere `cx` on the axis is re-lit with the mirrored `cx`; the pre-existing `hairM` slot mismatch in the DSK v2 example remains.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `0fcef41c` and the branch tip `4aa605e8`, the doc push adds only the locked build review, the 5 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens hold on `origin/main`, `$slot` materials with `sphere`/`lightShift` mirror without error, an op spanning the axis is not clobbered, explicit sphere `cx` with `light: "none"` is mirrored, `shadow: "auto"` casts the expected ellipse under the silhouette and is deterministic, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
