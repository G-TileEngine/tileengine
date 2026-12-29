# Phase 1c.2 Wave 2 Step A2-1h r1 Post-Merge Check (PR #234): Autotile Baker (slice 8 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `2bf4c735aa31975b1c3de1ef55665409648ebc34` (`docs(qa): add step A2-1h r1 build review`, tree `73a577f58c8e60fb2086f45cce4b5ec5be800ef8`)
- **Merge commit on `origin/main` (`HEAD^`):** `68c4770919bdb1e3ca5c333e73b1ecd74cf31082` (`Merge PR #234: Step A2-1h r1: autotile baker`)
- **Parents:** `96f886aa55bed65e2d76211fb07faf3bcf9d5a08` (`origin/main` before the merge, `FLOOR 1704`) + `8c7b40525635f7366452ceb6cfb3495a41aa28ff` (reviewed branch tip)
- **Tree:** `8ac0e5ce8d81c046eff0e0d7cfb52a5f339a8419`

## 1. Git State

- `origin/main` is `2bf4c735aa31975b1c3de1ef55665409648ebc34`, with the single parent `68c4770919bdb1e3ca5c333e73b1ecd74cf31082`. `git diff --name-status 68c47709 2bf4c735` adds only `docs/qa/step-a2-1h-r1-build-review.md` (blob `12d6ea9bc626ebe84a7804db31e47ad61a539199`, `85` lines), sha256 `a56b53762c2075f17f1c406a412bc8fd44fc9bcdc7435e9d872844690eba4cd1`, byte-identical to the locked build review.
- The merge `68c4770919bdb1e3ca5c333e73b1ecd74cf31082` has parents `96f886aa55bed65e2d76211fb07faf3bcf9d5a08` and `8c7b40525635f7366452ceb6cfb3495a41aa28ff`, and tree `8ac0e5ce8d81c046eff0e0d7cfb52a5f339a8419`. `git merge-tree --write-tree 96f886aa 8c7b4052` writes the same tree (exit 0, 0 conflicts). `git diff --stat 8c7b4052 68c47709` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `8c7b4052` has parent (code head) `141a93b650dbf35720bf1173b48ab04db58e1ca4` (tree `85c1bf9c4663543120e2dd45ee17c7009a6d1b39`), whose parent is `96f886aa55bed65e2d76211fb07faf3bcf9d5a08`, the merge-base.
- `origin/step/a2-1h-r1-chatA` and `refs/pull/234/head` are still `8c7b40525635f7366452ceb6cfb3495a41aa28ff`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `96f886aa`, the merge changes the 4 product/test files plus the 3 hand-back files (`7 files changed, 433 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review (`8 files changed, 518 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a2-1h.md`: sha256 `d30dfd9e35995c537c436dbf3fa69c964d836e6ca8c3b38ee0c8bb610301e548`, `511` lines. `docs/qa/step-a2-1h-r1-kit-review.md`: sha256 `5bbde67b68aaba1a6d50092dee991cea07bdb3b0a17dca448b345060d9804e21`, `140` lines. `docs/qa/step-a2-1h-r1-kit-review-v2.md`: sha256 `8c1c344cb81b7cdae1656c67cc50d7f935210138a9ec8504795aa0e91455f70d`, `98` lines. All match the branch review.
- **Product/test blobs (same at `68c47709`, `8c7b4052` and `2bf4c735`): 4/4 match** the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/autotile.ts` | A | `998591265f8380cdf5bf88072e6ac4137eac6ff7` | 194 |
| `src/art/index.ts` | M | `035b41ba903e43721d8a9be633e8c137b1458d8b` | 21 |
| `tests/art/a2-1h-autotile.test.ts` | A | `53336877b3ff796de314f62d7083618dcfede1b2` | 152 |
| `tests/FLOOR` | M | `5ceb2bca9bc8bc2cff898d1b1c994f35e6bc5a12` | 1 (`1708`) |

- `tests/FLOOR` reads `1708` (base `1704`).
- **Step size:** the product step is `349` changed lines (`+348 -1`) against `96f886aa`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh 96f886aa` prints `434 changed lines (+433 -1)`, because it also counts the `85`-line QA build review (`349 + 85 = 434`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `src` lines have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval`, `Math.random`, `Date.now` or `performance.now`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-a2-1h/r1/changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `96f886aa..141a93b6`. `node tools/checks/box-paths.ts` on the three hand-back files, the build review and the full diff `96f886aa..2bf4c735`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `2bf4c735`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1708` tests, `1708` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1708, floor 1708)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (220 modules, 643 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 2bf4c735` is main. Run separately against `96f886aa`: `check:diff findings: 0 (base 96f886aa)`, exit 0.
- `node --test tests/art/a2-1h-autotile.test.ts`: `4` tests, `4` pass, `0` fail.
- Focused `node --test tests/art/a2-1h-autotile.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts`: `12` tests, `12` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`20` files): `106` tests, `106` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4211`, `4212`, `4213`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `2bf4c735`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `2bf4c735`

Scratch Node probes: `20` checks passed, `0` failed. Border pixels were read directly from the baked atlases, and each result agrees with `autotileBorderSeam`. The autotile checks ran at tile 16 and tile 32, with the default look and with trim `bark`, overhang 4, bevel 2 and dither width 4.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- **Matching pairs:** 16-mask has `16` east + `16` south = **`32`** R1 matching pairs. 47-mask has `322` east + `322` south = **`644`**. Every pair has border delta `0` in all four tile-size and look combinations.
- **Real 47-mask grids:** five grids: `.1.` / `.11` / `.11`, an 8x8 `hash2` grid, a ring with a hole, a full 4x3 block, and a diagonal staircase. Each has 5, 70, 16, 17 and 6 adjacent terrain pairs respectively, `114` per atlas. Across the four atlases, all `456` pairs are R1 matching pairs and have border delta **`0`**.
- **Real 16-mask grids:** on the same grids, `54` of the `114` pairs per atlas are R1 matching pairs, and all `216` across the four atlases have delta `0`. The remaining `60` per atlas differ; this is allowed by EA ruling A2-1h-R2 and is not flagged.
- **Determinism:** repeated 32-pixel bakes with seed 5 are byte-identical, and a separate Node process gives the same atlases: 16-mask sha256 `b723be5ce12a5e56587ffe19cb04569a2d75cc2e251335953ff5fe087a05ea30`, 47-mask sha256 `20f0a51babe67bdc0106a3af5fabea23c67c15a15ffae2285bdb3f85089950ec`. A filed `art-autotile` document gives the same 47-mask atlas. Seed 9 gives a different atlas in both modes. The input recipes and document are unchanged.
- **Negative checks:** changing one border pixel makes `autotileBorderSeam` report delta `255` and `fail`. Unsupported masks, tile size, seed and a `null` options value are refused.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `2bf4c735aa31975b1c3de1ef55665409648ebc34`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1h-r1-chatA` `8c7b40525635f7366452ceb6cfb3495a41aa28ff`, `refs/pull/234/head` `8c7b40525635f7366452ceb6cfb3495a41aa28ff`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`434`). The product step remains `349`.
2. The branch review's carried notes still apply and none blocks: the guide's Done-means step-size base counts the kit docs; 16-mask joins outside the R1 pairs may differ under A2-1h-R2.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `96f886aa` and the branch tip `8c7b4052`, the doc push adds only the locked build review, the 4 product/test blobs are the reviewed blobs, the v1 `moss-crate` goldens hold, the 32 and 644 matching pairs and every 47-mask grid border have delta 0, autotile bakes are deterministic, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
