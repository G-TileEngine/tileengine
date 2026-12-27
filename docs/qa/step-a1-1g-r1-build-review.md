# Phase 1c.1 Wave 1 Step A1-1g r1 Branch Review: Debug Panels and Roll 4

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `4e246253`)

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1g-r1-chatA`
- **Tip:** `4e246253f2e81cfb0106cde20f797d134136c4b3` (tree `ec467bbcedea5e674c82b3f99698f7347cdcad26`)
- **Code head:** `de2ba45aca2afbe0a0e08566395991ee84fa6b11` (tree `eca3b4870562da0e782ceefdef252fdba4c716c4`)
- **Base:** `origin/main` `6c4a83fdcaca53dae04cbf1078020b52f70ccc1e` (`docs(maker,qa): add step A1-1g r1 kit and QA kit review`, `FLOOR 1655`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review, and the remote refs agree.
- **Kit review:** `docs/qa/step-a1-1g-r1-kit-review.md`, sha256 `f5ecf69c217137b07c000f34e1357ace6bd0ab66c77f793a92c4c63aa6b1510b`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1g-r1-chatA`: tip `4e246253`, tip tree `ec467bbc`, code head (`HEAD^`) `de2ba45a` and code tree (`HEAD^^{tree}`) `eca3b487` all match the reported values. The code head's parent (`HEAD^^`) is `6c4a83fd`. The branch is 2 commits on top of the base: `feat(art): step A1-1g debug panels and Roll 4` and `docs(handback): step A1-1g r1`. Both commits have noreply author and committer emails.
- `origin/main` is `6c4a83fdcaca53dae04cbf1078020b52f70ccc1e`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `ec467bbcedea5e674c82b3f99698f7347cdcad26`, equal to the tip tree.
- No pull request exists for A1-1g. The latest pull ref is PR #222 (head `12a7913e`, the A1-1f r1 branch), and no pull ref points at `4e246253` or `de2ba45a`.
- `git diff --name-status origin/main..HEAD^` changes exactly the 4 Files-table files (`4 files changed, 311 insertions(+), 1 deletion(-)`). `git diff --name-status HEAD^..HEAD` adds only the 3 hand-back files. Against `origin/main` the tip differs only in those 7 files (`7 files changed, 391 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a1-1g.md` on `origin/main`: sha256 `cbf03b5044f012b26e2208f360459a1b44bcb3d1cdfc5f6f923be15430f1bd46`, `425` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1g-r1-kit-review.md` on `origin/main` is byte-identical to the locked kit review (`f5ecf69c...`). The kit commit `6c4a83fd` adds only those two docs on top of `38de1035`.
- **Files table, 4/4 blobs match the locked kit blobs byte-for-byte (same at the code head and the tip):**

| File | Action | Blob | Lines |
|---|---|---| ---: |
| `src/art/debug-panels.ts` | A | `63c0b9066fdefad59622b32044d516cd76e0b822` | 185 |
| `src/art/index.ts` | M | `ae305e611034d30fed87e52853b5e31ac969dd76` | 14 |
| `tests/FLOOR` | M | `df05bdc04b0e017b717e28adf589a1b233fa559c` | 1 |
| `tests/art/a1-1g-panels-variants.test.ts` | A | `d1bbe8cf7c64aaf95e1fd24bb4573178a84287da` | 124 |

- `tests/FLOOR` reads `1659` (was `1655`). `src/art/index.ts` gains one export line only (`src/art/index.ts:14`). All four files end with a newline.
- **Step size:** `step-size: 312 changed lines (+311 -1) against 6c4a83fd: 150-400: normal`, exit 0, under the `350` target and the `400` hard cap. Against `38de1035` it prints `823 changed lines (+822 -1)`, exit 1, because the kit commit adds the guide (`425`) and the kit review (`86`): `312 + 511 = 823`.
- **Permanent pins unchanged (7/7, same blob at the tip and on `origin/main`):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `docs/` all `0` diff against `origin/main`. The `art-recipe` v1 goldens under `data/` are unchanged, and the A1-1g test confirms the `moss-crate` tile `32` golden `5c8bbaec...`.
- **Build law (code read in full):** `debug-panels.ts` imports only other `src/art/` modules (`art-health-2.ts`, `art-health.ts`, `palette.ts`, `readability.ts`, `recipe-inspect.ts`, `recipe-validate.ts`, `recipe-bake.ts`, `ref-palette.ts`). No clock, `requestAnimationFrame`, timer, `Math.random`, Node builtin or DOM. Named defaults `DEBUG_PANEL_DEFAULTS` (Law 12); every `??` right in the module is a named const (`NO_HEX`, `ZERO`, `NO_OP`, `NO_PARAMS`). Sides are capped at `RECIPE_MAX_DIM` (`256`), and a non-positive, non-integer, oversized or short input returns an empty panel (Law 13). No module-level mutable state. Only `src/art/index.ts` re-exports the module; nothing is wired into recipes, save, Test or export. No `UNIT`/`TILE` use and no copied chess trees. No schema bump, no new dependency. Deferred slices (sel-out plus AO in `A1-1h`, the `M1`-`M8` macros in `1c.3`, the Sketchbook screens, the v2 `vary` nudges and the normal/height view) are absent from the diff.

## 2. Hand-back Audit

- `handback/step-a1-1g/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-a1-1g/r1/`: `box-paths PASS`. Raw grep for the six box-path prefixes: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py` run on `handback/step-a1-1g/r1` and on `handback/step-a1-1g`: `handback paths: 0 hits`, exit 0.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1g-r1-chatA --base 6c4a83fdcaca53dae04cbf1078020b52f70ccc1e --guide docs/maker/steps/step-a1-1g.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status 6c4a83fd HEAD^`, and `stat.txt` is identical to `git diff --stat 6c4a83fd HEAD^` (`4 files changed, 311 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `cbf03b50...` and `425` lines: match.
  - Base `6c4a83fd`, its parent `38de1035`, code head `de2ba45a`, code tree `eca3b487`, branch name: match. The explanation that the code tree differs from the EA trial tree `b39defd6` because the branch is cut from the kit commit is correct.
  - The four blobs: match. Shipped sha256s `8427da2d...` (A1-1g test) and `d90f138d...` (`debug-panels.ts`): match. The A1-1g test file has `4` tests. `FLOOR 1655` to `1659`: match.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`, `art-health.ts` blob `6deebaab...`, `art-health-2.ts` blob `8c5257da...`, `readability.ts` blob `7418b1ef...`, `shade-modes.ts` blob `0a91fb98...`, `ref-palette.ts` blob `fe4b850d...`: match.
  - Step size `312 (+311 -1)` against the kit commit: match, exit 0. Against `38de1035`: `823 (+822 -1)`, exit 1, with the `511`-line kit-doc explanation correct (`425 + 86`).
  - Green `1659/1659`, `FLOOR 1659`, depcruise `211` modules and `604` dependencies, targeted `39/39` with A1-1g `4/4`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3). The quoted smoke lines (GL equals the JS reference, worst `1`; zoom walk reallocates nothing; look memory `33.25 MiB` and `27.89 MiB`) match this review's smoke output. The depcruise explanation (one new module, eight `src/art/` imports plus the re-export) matches the imports.
  - Code line refs that are correct: import at `debug-panels.ts:1`, silhouette at `:39`, value check at `:52`, lint overlay at `:131`, `rollVariants` at `:167`, re-export at `index.ts:14`. The named `??` rights listed in Helper 2 (`NO_HEX`, `ZERO`, `NO_OP`, `NO_PARAMS` in the module; `ZERO`, `NO_SEED` in the test) match the code. No `node:`, `fs`, `document`, `window`, `canvas`, `fetch`, `shadowBlur`, `setTimeout`, `setInterval` or `Math.random` in `debug-panels.ts`.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- **Non-blocking wording notes:**
  - HANDBACK line 21 quotes `check:diff findings: 0 (HEAD 6c4a83fd is the base itself (main): only uncommitted lines are checked)`. That line describes the builder's run on the uncommitted working tree before the code commit. On the committed branch, `npm run green` prints `check:diff findings: 0 (base 6c4a83fd)`, and the explicit `node scripts/check-diff.ts 6c4a83fd...` also gives `findings: 0`. The count is right; only the quoted parenthetical is stale. Same note as the A1-1f r1 review.
  - HANDBACK line 3 calls `38de1035` "a docs-only child of the A1-1f merge". `38de1035` is the A1-1f r1 post-merge doc commit, whose parent `eb4f965d` is the A1-1f r1 build-review doc commit, whose parent is the merge `504daa70`. It is a docs-only descendant, two commits above the merge. The hash is right; only the word "child" is loose. Same note as the A1-1f r1 review.
  - Four Helper 1 line refs point at the wrong lines. "The defaults are at `src/art/debug-panels.ts:9`": line 9 is `export type PanelPixels`; `DEBUG_PANEL_DEFAULTS` starts at line 18. "The stage zoom is at `src/art/debug-panels.ts:65`": line 65 is `function blit`; `panelStageZoom` is at line 74. "The onion panel is at `src/art/debug-panels.ts:82`": line 82 is `function ghost`; `panelOnionFoot` is at line 92. "The op-id view is at `src/art/debug-panels.ts:113`": line 113 is `opColour`; `panelOpId` is at line 119. "The empty-panel bound is at `src/art/debug-panels.ts:27`" is the `usable` guard, which is the bound check; `empty` itself is line 28. The code is the reviewed blob; only these citations are off.
- CEO attributions: the only CEO mention says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`. This review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1659` tests, `1659` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1659, floor 1659)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`211` modules, `604` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0 (base 6c4a83fd)`.
- Explicit `node scripts/check-diff.ts 6c4a83fdcaca53dae04cbf1078020b52f70ccc1e`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `59/59` pass. `node --test tests/art/a1-1g-panels-variants.test.ts`: `4/4` pass. The Done-means list of seven art test files (A1-1g through A1-1a): `39/39` pass.
- `3x` b2s smoke, sequential, ports `4201`, `4202`, `4203`: each `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates, and `HEAD` stayed `4e246253`.

## 4. Carried Non-Blocking Notes (from the kit review)

- Sparse arrays are not valid JSON: `canonicalJson([1, , 2])` returns `[1,,2]`, unreachable from `JSON.parse`. Non-finite numbers and a missing value become `null`, which RFC 8785 rejects, but recipe documents are JSON and an invalid document is rejected by `rollVariants`. `variantSeed` does not coerce its base seed on a direct call; `rollVariants` applies `>>> 0` first. Semi-transparent pixels are drawn opaque on the stage panel; baked recipe pixels are opaque or clear. Where the previous and next frames both ghost the same clear pixel, the next frame wins, and a fractional foot is truncated toward zero; feet from a bake are integers. Odd inputs outside the type (`null` pixels, `null` marks, an undefined foot) throw `TypeError`, and `pickVariant(roll, "1")` treats the string as an array index. Some neighbouring op colours are close (smallest RGB distance `7.35`); the guide asks for a stable colour, not a minimum contrast. `DEBUG_PANEL_DEFAULTS` is `as const` but not frozen. The 4 tests do not check a noise recipe for distinct variant pixels, the exact luma cuts `85` and `170`, ghost overlap, or `pickVariant` for `-1` and non-integers; the kit probes confirmed those behaviours, and the guide states that the moss-crate variants are identical. The guide says "6 permanent pins"; this review checked 7, adding `package-lock.json`. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `4e246253`.
