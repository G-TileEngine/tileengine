# Phase 1c.1 Wave 1 Step A1-1e r1 Branch Review: Bayer Dithering and Micro-Textures

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `274807a7`)

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1e-r1-chatA`
- **Tip:** `274807a7ff28950c3206760ee2edc3997a6e756d` (tree `8b6e208e5698ac5d7d938ffbf02e21ffde1918f9`)
- **Code head:** `a84cebe7d7a6b83ebc1f2ccb0be7c7c7d119f87b` (tree `e6f39a75dce7a63d0aa965ad4e8fd160bb0f0aed`)
- **Base:** `origin/main` `0017a0f589251da03f76256a663d2e8e883f6689` (`docs(maker,qa): add step A1-1e r1 kit and QA kit review`, `FLOOR 1645`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review, and the remote refs agree.
- **Kit review:** `docs/qa/step-a1-1e-r1-kit-review.md`, sha256 `a014e9b51ff700ae4db650e6bb0e99e5f5538859a3efbfbea7c84d99d0ac0629`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1e-r1-chatA`: tip `274807a7`, tip tree `8b6e208e`, code head (`HEAD^`) `a84cebe7` and code tree (`HEAD^^{tree}`) `e6f39a75` all match the reported values. The code head's parent (`HEAD^^`) is `0017a0f5`. The branch is 2 commits on top of the base: `feat(art): step A1-1e Bayer dither and textures` and `docs(handback): step A1-1e r1`. Both commits have noreply author and committer emails.
- `origin/main` is `0017a0f589251da03f76256a663d2e8e883f6689`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `8b6e208e5698ac5d7d938ffbf02e21ffde1918f9`, equal to the tip tree.
- `git diff --name-status origin/main..HEAD^` changes exactly the 4 Files-table files (`4 files changed, 335 insertions(+), 1 deletion(-)`). `git diff --name-status HEAD^..HEAD` adds only the 3 hand-back files. Against `origin/main` the tip differs only in those 7 files (`7 files changed, 415 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a1-1e.md` on `origin/main`: sha256 `c86388e614912e5ea7b6397db06fcdc38adbaf6268bc1c3d83f6d3b97368b7bd`, `450` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1e-r1-kit-review.md` on `origin/main` is byte-identical to the locked kit review (`a014e9b5...`, mode `444`, unchanged). The kit commit `0017a0f5` adds only those two docs on top of `b30b3090`.
- **Files table, 4/4 blobs match the locked kit blobs byte-for-byte (same at the code head and the tip):**

| File | Action | Blob | Lines |
|---|---|---| ---: |
| `src/art/shade-modes.ts` | A | `0a91fb980fd9293b5035ffd389d0e47c55436e32` | 123 |
| `src/art/index.ts` | M | `7519baf499fcac154fac121af77f8b39f7e213e0` | 12 |
| `tests/FLOOR` | M | `49e657f9703eedf4735d25ca7983a5464809fb23` | 1 |
| `tests/art/a1-1e-shade-modes.test.ts` | A | `fe10b2bd2f2b9bc811fb6f9b77113c2043964ca4` | 210 |

- `tests/FLOOR` reads `1651` (was `1645`). `src/art/index.ts` gains one export line only (`src/art/index.ts:12`). All four files end with a newline.
- **Step size:** `step-size: 336 changed lines (+335 -1) against 0017a0f5: 150-400: normal`, exit 0, under the `350` target and the `400` hard cap. Against `b30b3090` it prints `864 changed lines (+863 -1)`, exit 1, because the kit commit adds the guide (`450`) and the kit review (`78`): `336 + 528 = 864`.
- **Permanent pins unchanged (7/7, same blob at the tip and on `origin/main`):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff against `origin/main`. The `art-recipe` v1 goldens under `data/` are unchanged, and the A1-1e test confirms the `moss-crate` tile `32` golden `5c8bbaec...`.
- **Build law (code read in full):** `shade-modes.ts` imports only `clamp` and `hash2` from `./blocks.ts` and the `Rgb` type from `./palette.ts`. No clock, `requestAnimationFrame`, timer, `Math.random`, Node builtin or DOM. Named defaults `SHADE_MODE_DEFAULTS` (Law 12); every new `??` right is a named const or a callback parameter. Passes are bounded by `maxPixels` and clipped rects (Law 13). No module-level mutable state. Nothing is wired into recipes, save, Test or export. No `UNIT`/`TILE` use and no copied chess trees. No schema bump, no new dependency. Deferred slices (`A1-1f`, `A1-1g`, `A1-1h`, `A2-1c`, `1c.3`) are absent from the diff.

## 2. Hand-back Audit

- `handback/step-a1-1e/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-a1-1e/r1/*`: `box-paths PASS`. Raw grep for the six box-path prefixes: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py` (usage: `handback-paths.py handback/<step>/r1 [more folders]`), run on `handback/step-a1-1e/r1` and on `handback/step-a1-1e`: `handback paths: 0 hits`, exit 0.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1e-r1-chatA --base 0017a0f589251da03f76256a663d2e8e883f6689 --guide docs/maker/steps/step-a1-1e.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status 0017a0f5 HEAD^`, and `stat.txt` is identical to `git diff --stat 0017a0f5 HEAD^` (`4 files changed, 335 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `c86388e6...` and `450` lines: match.
  - Base `0017a0f5`, its parent `b30b3090` (a docs-only child of the A1-1d merge), code head `a84cebe7`, code tree `e6f39a75`, branch name: match. The explanation that the code tree differs from the EA trial tree `418b79ad` because the branch is cut from the kit commit is correct.
  - The four blobs: match. Shipped sha256s `d71ea73d...` (A1-1e test) and `44b2576c...` (`shade-modes.ts`): match. The A1-1e test file has `6` tests. `FLOOR 1645` to `1651`: match.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`, `art-health.ts` blob `6deebaab...`, `art-health-2.ts` blob `8c5257da...`, `readability.ts` blob `7418b1ef...`: match.
  - Step size `336 (+335 -1)` against the kit commit: match, exit 0. Against `b30b3090`: `864 (+863 -1)`, exit 1, with the `528`-line kit-doc explanation correct.
  - Green `1651/1651`, `FLOOR 1651`, depcruise `209` modules and `593` dependencies, targeted `31/31` with A1-1e `6/6`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3). The quoted smoke lines (GL equals the JS reference, worst `1`; zoom walk reallocates nothing; HUD ungraded `0` px outside the board) match this review's smoke output.
  - Code line refs: imports at `shade-modes.ts:1`, types at `:5`, `BAYER4` at `:13`, defaults at `:15`, `bayerStep` at `:36`, bark at `:47`, leaf at `:61`, `textureOffset` at `:69`, bounds return at `:79`, `applyBayerDither` at `:118`, re-export at `index.ts:12`: all correct. The named `??` rights listed in Helper 2 match the code. No `node:`, `fs`, `document`, `window`, `fetch`, `shadowBlur`, `setTimeout` or `setInterval` in `shade-modes.ts`.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- **Non-blocking wording note:** HANDBACK line 22 quotes `check:diff findings: 0 (HEAD 0017a0f5 is the base itself (main): only uncommitted lines are checked)`. That line describes the builder's run on the uncommitted working tree before the code commit. On the committed branch, `npm run green` prints `check:diff findings: 0 (base 0017a0f5)`, and the explicit `node scripts/check-diff.ts 0017a0f5...` also gives `findings: 0`. The count is right; only the quoted parenthetical is stale.
- CEO attributions: the only CEO mention says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`. This review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1651` tests, `1651` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1651, floor 1651)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`209` modules, `593` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0 (base 0017a0f5)`.
- Explicit `node scripts/check-diff.ts 0017a0f589251da03f76256a663d2e8e883f6689`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `51/51` pass. `node --test tests/art/a1-1e-shade-modes.test.ts`: `6/6` pass. The Done-means list of five art test files (A1-1e through A1-1a): `31/31` pass.
- `3x` b2s smoke, sequential, ports `8981`, `8982`, `8983`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates, and `HEAD` stayed `274807a7`.

## 4. Carried Non-Blocking Notes (from the kit review)

- Unknown texture kinds fall through to the leaf pattern; nothing reads a stored `shade.texture` yet (recipe wiring is `A2-1c`). `BAYER4` and `SHADE_MODE_DEFAULTS` are typed readonly but not frozen. Odd numeric inputs (`NaN` steps, fractional rect starts, a `null` shade map) behave as recorded in the kit review. Test 6 wording is loose for bark across a wrap seam. Duplicate ramp colours resolve to the first entry. Passes are in place and not idempotent. The guide says "6 permanent pins"; this review checked 7, adding `package-lock.json`. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `274807a7`.
