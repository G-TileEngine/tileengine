# Phase 1c.1 Wave 1 Step A1-1f r1 Branch Review: Reference Palette and Underlay

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `12a7913e`)

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1f-r1-chatA`
- **Tip:** `12a7913e2baaa4199b007b7c9d0cdd1d954e7835` (tree `b9f9d09584207fbe12afb687e71a1dfc5258410e`)
- **Code head:** `1658729e7eed2e623892c687185ff75a68e2f4c3` (tree `f2185c273e32c8c4324c20d41e8d8ffdeb0b6b1f`)
- **Base:** `origin/main` `201ca23d2ed0b5b9564ef11bd2b81b5536794821` (`docs(maker,qa): add step A1-1f r1 kit and QA kit review`, `FLOOR 1651`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review, and the remote refs agree.
- **Kit review:** `docs/qa/step-a1-1f-r1-kit-review.md`, sha256 `dd435385c4b4d65512ad2d2465ff4edbe44cf5ced5005c4cab83e452aca3e201`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1f-r1-chatA`: tip `12a7913e`, tip tree `b9f9d095`, code head (`HEAD^`) `1658729e` and code tree (`HEAD^^{tree}`) `f2185c27` all match the reported values. The code head's parent (`HEAD^^`) is `201ca23d`. The branch is 2 commits on top of the base: `feat(art): step A1-1f reference palette and underlay` and `docs(handback): step A1-1f r1`. Both commits have noreply author and committer emails.
- `origin/main` is `201ca23d2ed0b5b9564ef11bd2b81b5536794821`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `b9f9d09584207fbe12afb687e71a1dfc5258410e`, equal to the tip tree.
- `git diff --name-status origin/main..HEAD^` changes exactly the 4 Files-table files (`4 files changed, 335 insertions(+), 1 deletion(-)`). `git diff --name-status HEAD^..HEAD` adds only the 3 hand-back files. Against `origin/main` the tip differs only in those 7 files (`7 files changed, 415 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a1-1f.md` on `origin/main`: sha256 `b2078e54f8b16dec716c50feefdde3b70a177e9f15caf1e291a17008a7f5710c`, `452` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1f-r1-kit-review.md` on `origin/main` is byte-identical to the locked kit review (`dd435385...`, mode `444`, unchanged). The kit commit `201ca23d` adds only those two docs on top of `fc1504cd`.
- **Files table, 4/4 blobs match the locked kit blobs byte-for-byte (same at the code head and the tip):**

| File | Action | Blob | Lines |
|---|---|---| ---: |
| `src/art/ref-palette.ts` | A | `fe4b850d35a5c72cd3312513476047473ce65b29` | 237 |
| `src/art/index.ts` | M | `b54125717913aed074d0d18eb5d580d39baa4ed0` | 13 |
| `tests/FLOOR` | M | `9d354c70e3d7fd4c4c2005ecd340df8e255e3c4f` | 1 |
| `tests/art/a1-1f-ref-palette.test.ts` | A | `674fc0e99a9fa266a80a8bc3bccba360abfc0152` | 96 |

- `tests/FLOOR` reads `1655` (was `1651`). `src/art/index.ts` gains one export line only (`src/art/index.ts:13`). All four files end with a newline.
- **Step size:** `step-size: 336 changed lines (+335 -1) against 201ca23d: 150-400: normal`, exit 0, under the `350` target and the `400` hard cap. Against `fc1504cd` it prints `865 changed lines (+864 -1)`, exit 1, because the kit commit adds the guide (`452`) and the kit review (`77`): `336 + 529 = 865`.
- **Permanent pins unchanged (7/7, same blob at the tip and on `origin/main`):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/shade-modes.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `docs/` all `0` diff against `origin/main`. The `art-recipe` v1 goldens under `data/` are unchanged, and the A1-1f test confirms the `moss-crate` tile `32` golden `5c8bbaec...`.
- **Build law (code read in full):** `ref-palette.ts` imports only `PALETTE` and `rgb` from `./palette.ts`. No clock, `requestAnimationFrame`, timer, `Math.random`, Node builtin or DOM. Named defaults `REF_PALETTE_DEFAULTS` (Law 12); every `??` right in the module is the named const `ZERO` or `NO_SAMPLES`. Sources are capped at `4096` per side and the downscale at `128` (Law 13). No module-level mutable state. Only `src/art/index.ts` re-exports the module; nothing is wired into recipes, save, Test or export. No `UNIT`/`TILE` use and no copied chess trees. No schema bump, no new dependency. Deferred slices (`A1-1g`, `A1-1h`, the Sketchbook screens, `1c.3`) are absent from the diff.

## 2. Hand-back Audit

- `handback/step-a1-1f/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-a1-1f/r1/*`: `box-paths PASS`. Raw grep for the six box-path prefixes: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py` run on `handback/step-a1-1f/r1` and on `handback/step-a1-1f`: `handback paths: 0 hits`, exit 0.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1f-r1-chatA --base 201ca23d2ed0b5b9564ef11bd2b81b5536794821 --guide docs/maker/steps/step-a1-1f.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status 201ca23d HEAD^`, and `stat.txt` is identical to `git diff --stat 201ca23d HEAD^` (`4 files changed, 335 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `b2078e54...` and `452` lines: match.
  - Base `201ca23d`, its parent `fc1504cd`, code head `1658729e`, code tree `f2185c27`, branch name: match. The explanation that the code tree differs from the EA trial tree `ef44e336` because the branch is cut from the kit commit is correct.
  - The four blobs: match. Shipped sha256s `91e6b723...` (A1-1f test) and `ef4a098a...` (`ref-palette.ts`): match. The A1-1f test file has `4` tests. `FLOOR 1651` to `1655`: match.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`, `art-health.ts` blob `6deebaab...`, `art-health-2.ts` blob `8c5257da...`, `readability.ts` blob `7418b1ef...`, `shade-modes.ts` blob `0a91fb98...`: match.
  - Step size `336 (+335 -1)` against the kit commit: match, exit 0. Against `fc1504cd`: `865 (+864 -1)`, exit 1, with the `529`-line kit-doc explanation correct (`452 + 77`).
  - Green `1655/1655`, `FLOOR 1655`, depcruise `210` modules and `595` dependencies, targeted `35/35` with A1-1f `4/4`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3). The quoted smoke lines (GL equals the JS reference, worst `1`; zoom walk reallocates nothing; look memory `33.25 MiB` and `27.89 MiB`) match this review's smoke output.
  - Code line refs: import at `ref-palette.ts:1`, types at `:2`, defaults at `:8`, `sha256Hex` at `:19`, `downscaleRef` at `:59`, `medianCutLab` at `:102`, hue merge at `:132`, `guideMask` at `:199`, invalid-source return at `:228`, re-export at `index.ts:13`: all correct. The named `??` rights listed in Helper 2 (`ZERO`, `NO_SAMPLES` in the module; `NO_HUE`, `ZERO`, `NO_STOP` in the test) match the code. No `node:`, `fs`, `document`, `window`, `fetch`, `shadowBlur`, `setTimeout` or `setInterval` in `ref-palette.ts`.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- **Non-blocking wording notes:**
  - HANDBACK line 22 quotes `check:diff findings: 0 (HEAD 201ca23d is the base itself (main): only uncommitted lines are checked)`. That line describes the builder's run on the uncommitted working tree before the code commit. On the committed branch, `npm run green` prints `check:diff findings: 0 (base 201ca23d)`, and the explicit `node scripts/check-diff.ts 201ca23d...` also gives `findings: 0`. The count is right; only the quoted parenthetical is stale. Same note as the A1-1e r1 review.
  - HANDBACK line 3 calls `fc1504cd` "a docs-only child of the A1-1e merge". `fc1504cd` is the A1-1e r1 post-merge doc commit, whose parent `116b4aa2` is the A1-1e r1 build-review doc commit, whose parent is the merge `32debef4`. It is a docs-only descendant, two commits above the merge. The hash is right; only the word "child" is loose.
- CEO attributions: the only CEO mention says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`. This review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1655` tests, `1655` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1655, floor 1655)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`210` modules, `595` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0 (base 201ca23d)`.
- Explicit `node scripts/check-diff.ts 201ca23d2ed0b5b9564ef11bd2b81b5536794821`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `55/55` pass. `node --test tests/art/a1-1f-ref-palette.test.ts`: `4/4` pass. The Done-means list of six art test files (A1-1f through A1-1a): `35/35` pass.
- `3x` b2s smoke, sequential, ports `8971`, `8972`, `8973`: each `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates, and `HEAD` stayed `12a7913e`.

## 4. Carried Non-Blocking Notes (from the kit review)

- Sparse foreground on a large reference can round its downscaled alpha to `0` and lose its palette; this follows the written mean-alpha rule. Large sources (`4096x4096`) take a few seconds on this box, mostly the pure-JS SHA-256, so the Sketchbook screen that calls the extractor should not block a frame. Odd inputs outside the type (`null`, missing `rgba`, `NaN` channels) throw or return `NaN`, unreachable from valid decoded pixels. Single-stop project ramps (`fl_pink`, `fl_purple`, `fl_white`) can win `nearest`, which is informational. A gray gradient can give `6` neutral ramps, within `4`-`6`. `REF_PALETTE_DEFAULTS` is `as const` but not frozen. Test 4 does not assert the invalid-source note or the empty-hash `source`, and test 3 does not assert the one-colour note; the kit probes confirmed both. The guide says "6 permanent pins"; this review checked 7, adding `package-lock.json`. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `12a7913e`.
