# Phase 1c.1 Wave 1 Step A1-1h r1 Branch Review: Sel-out and AO Engine

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `054a0cc8`)

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1h-r1-chatA`
- **Tip:** `054a0cc8c2a4a0edf6263d8775a028fe51fcd0e2` (tree `ab09599decc268bcc1dcd243309a3d7847c30815`)
- **Code head:** `7945a55bfb56a7aa99f19c744e6c30640317a707` (tree `dead94a3cfec92d8be7250863e70865c0b250996`)
- **Base:** `origin/main` `b3d1df61278ef470a855e8af09b5288c65f43c64` (`docs: add step A1-1h r1 kit and QA review`, `FLOOR 1659`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review, and the remote refs agree.
- **Kit review:** `docs/qa/step-a1-1h-r1-kit-review.md`, sha256 `869e8f4190be0472b6bc9931ed2e41095d8befde4d832da244c25b19aaa6dca8`, `OK TO SEND`.
- **Slice:** the final Wave 1 slice. Internal selective outlining (sel-out) on material or role boundaries and contact AO creases, as pure pre-outline passes in `src/art/` (`applySelOut`, `applyContactAo`, `applyFinishSelOutAo`, `SEL_OUT_DEFAULTS`). Not wired into any recipe; recipe-driven v2 `finish` wiring waits for `A2-1c`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1h-r1-chatA`: tip `054a0cc8`, tip tree `ab09599d`, code head (`HEAD^`) `7945a55b` and code tree (`HEAD^^{tree}`) `dead94a3` all match the reported values. The code head's parent (`HEAD^^`) is `b3d1df61`. The branch is 2 commits on top of the base: `feat(art): step A1-1h sel-out and contact AO` and `docs(handback): step A1-1h r1`. Both commits have noreply author and committer emails.
- `origin/main` is `b3d1df61278ef470a855e8af09b5288c65f43c64`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `ab09599decc268bcc1dcd243309a3d7847c30815`, equal to the tip tree.
- No pull request exists for A1-1h. The latest pull ref is PR #223 (head `4e246253`, the A1-1g r1 branch), and no pull ref points at `054a0cc8` or `7945a55b`.
- `git diff --name-status origin/main..HEAD^` changes exactly the 4 Files-table files (`4 files changed, 258 insertions(+), 1 deletion(-)`). `git diff --name-status HEAD^..HEAD` adds only the 3 hand-back files. Against `origin/main` the tip differs only in those 7 files (`7 files changed, 338 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a1-1h.md` on `origin/main`: sha256 `0ecd930b277bea19aa8a7a0c601b39745e7e2debc7041e408100f969c8b0e79b`, `369` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1h-r1-kit-review.md` on `origin/main` is byte-identical to the locked kit review (`869e8f41...`). The kit commit `b3d1df61` adds only those two docs on top of `6d03acd7` (`2 files changed, 452 insertions(+)`).
- **Files table, 4/4 blobs match the locked kit blobs byte-for-byte (same at the code head and the tip):**

| File | Action | Blob | Lines |
|---|---|---| ---: |
| `src/art/sel-out.ts` | A | `01586bc7cba9ed7217c63c162905e8b63fff7692` | 137 |
| `src/art/index.ts` | M | `ddbd636f46c5a6bf5cf4ec394ace17b3b38a0e65` | 15 |
| `tests/FLOOR` | M | `eeda1003324b0b4f81e476a28ae6e5afd6b5673a` | 1 |
| `tests/art/a1-1h-sel-out.test.ts` | A | `cbcd69c18f55101c4d9786d811868805a14e71ce` | 119 |

- `tests/FLOOR` reads `1664` (was `1659`). `src/art/index.ts` gains one export line only (`src/art/index.ts:15`). All four files end with a newline.
- **Step size:** `step-size: 259 changed lines (+258 -1) against b3d1df61: 150-400: normal`, exit 0, under the `350` target and the `400` hard cap. Against `6d03acd7` it prints `711 changed lines (+710 -1)`, exit 1, because the kit commit adds the guide (`369`) and the kit review (`83`): `259 + 452 = 711`.
- **Permanent pins unchanged (7/7, same blob at the tip and on `origin/main`):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/debug-panels.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `docs/` all `0` diff against `origin/main`. The `art-recipe` v1 goldens under `data/` are unchanged, and the A1-1h test confirms the `moss-crate` tile `32` golden `5c8bbaec...`.
- **Build law (code read in full):** `sel-out.ts` imports only other `src/art/` modules (`blocks.ts`, `palette.ts`, `recipe-inspect.ts`, `recipe-validate.ts`). No clock, `requestAnimationFrame`, timer, `Math.random`, Node builtin or DOM. Named defaults `SEL_OUT_DEFAULTS` (Law 12); every `??` right in the module is a named const (`NO_OP`, `ZERO`, `D.roleNone`, `NO_MAT`, `D.autoStep`, `NONE`, `NO_RGB`, `OFF`, `NO_AO`). Sides are capped at `RECIPE_MAX_DIM` (`256`), and a non-positive, non-integer, oversized or short input returns an empty result (Law 13). The queue and distance grid are local to each call; no module-level mutable state. Caller buffers are copied, never written. Only `src/art/index.ts` re-exports the module; nothing is wired into recipes, save, Test or export. No `UNIT`/`TILE` use and no copied chess trees. No schema bump, no new dependency. Deferred slices (recipe-driven v2 `finish` wiring in `A2-1c`, the `M1`-`M8` macros in `1c.3`, the Sketchbook screens in `1c.4`, and the later `outline: "ink"` field) are absent from the diff.

## 2. Hand-back Audit

- `handback/step-a1-1h/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-a1-1h/r1/`: `box-paths PASS`. Raw grep for the six box-path prefixes: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py` run on `handback/step-a1-1h/r1` and on `handback/step-a1-1h`: `handback paths: 0 hits`, exit 0.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1h-r1-chatA --base b3d1df61278ef470a855e8af09b5288c65f43c64 --guide docs/maker/steps/step-a1-1h.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status b3d1df61 HEAD^`, and `stat.txt` is identical to `git diff --stat b3d1df61 HEAD^` (`4 files changed, 258 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `0ecd930b...` and `369` lines: match.
  - Base `b3d1df61`, its parent `6d03acd7`, code head `7945a55b`, code tree `dead94a3`, branch name: match. The explanation that the code tree differs from the EA trial tree `7364f306` because the branch is cut from the kit commit is correct.
  - The four blobs: match. Shipped sha256s `e0b64dfc...` (A1-1h test) and `94d56e51...` (`sel-out.ts`): match. The A1-1h test file has `5` tests. `FLOOR 1659` to `1664`: match.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`, `debug-panels.ts` blob `63c0b906...`, `ref-palette.ts` blob `fe4b850d...`, `shade-modes.ts` blob `0a91fb98...`: match.
  - Step size `259 (+258 -1)` against the kit commit: match, exit 0. Against `6d03acd7`: `711 (+710 -1)`, exit 1, with the `452`-line kit-doc explanation correct (`369 + 83`).
  - Green `1664/1664`, `FLOOR 1664`, depcruise `212` modules and `609` dependencies, targeted `44/44` with A1-1h `5/5`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3). The quoted smoke lines (GL equals the JS reference, worst `1`; zoom walk reallocates nothing; look memory `33.25 MiB` and `27.89 MiB`) match this review's smoke output. The depcruise explanation (one new module, four `src/art/` imports plus the re-export) matches the imports.
  - Code line refs that are correct: the 4-connected front test at `sel-out.ts:45`, the radius clamp at `:130`, the finish helper at `:133`, the re-export at `index.ts:15`, and `colours[next] ?? NO_RGB` at `:118`. The named `??` rights listed in Helper 2 match the code. No `node:`, `fs`, `document`, `window`, `canvas`, `fetch`, `shadowBlur`, `setTimeout`, `setInterval` or `Math.random` in `sel-out.ts`.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- **Helper 1 note on `src/art/sel-out.ts:118` (non-blocking):** reproduced on the branch. A hand-built grid whose back pixel stores step `1.5` gives sel-out and AO results `[0, 0, 0, 255]` with returned step `0.5`; stored `2.5` gives black with returned step `1.5`. Stored `4` and stored `-1` (auto shade) darken to ramp colours, not black. The line is right, and the note is non-blocking: the guide's input contract (guide line 16) is "`step` locked step or `-1` for auto shade", and recipe validation accepts a locked step only when it is an integer (`goodStep` uses `isInt`), so a bake cannot store a fractional step. The pass is also not wired into any recipe until `A2-1c`. The shipped blob is the reviewed kit blob `01586bc7`, so leaving it unchanged keeps the Files table. Flooring the stored step, or treating a non-integer stored step as auto shade, would close it when `A2-1c` wires the grids.
- **Non-blocking wording notes:**
  - HANDBACK line 22 quotes `check:diff findings: 0 (HEAD b3d1df61 is the base itself (main): only uncommitted lines are checked)`. That line describes the builder's run on the uncommitted working tree before the code commit. On the committed branch, `npm run green` prints `check:diff findings: 0 (base b3d1df61)`, and the explicit `node scripts/check-diff.ts b3d1df61...` also gives `findings: 0`. The count is right; only the quoted parenthetical is stale. Same note as the A1-1g r1 review.
  - HANDBACK line 3 calls `6d03acd7` "a docs-only child of the A1-1g merge". `6d03acd7` is the A1-1g r1 post-merge doc commit, whose parent `5035f759` is the A1-1g r1 build-review doc commit, whose parent is the merge `2527207c`. It is a docs-only descendant, two commits above the merge. The hash is right; only the word "child" is loose. Same note as the A1-1g r1 review.
  - Three Helper 1 line refs point at neighbouring lines. "Authored pixels at `src/art/sel-out.ts:29`": line 29 is `known`; `authored` is at line 30. "AO spread at `src/art/sel-out.ts:63`": line 63 starts the seed loop that marks distance `1`; the breadth-first spread loop starts at line 72. "The empty result at `src/art/sel-out.ts:26`": line 26 is the `usable` guard; the empty result is returned at line 89. The code is the reviewed blob; only these citations are off.
- CEO attributions: the only CEO mention says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`. This review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1664` tests, `1664` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1664, floor 1664)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`212` modules, `609` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0 (base b3d1df61)`.
- Explicit `node scripts/check-diff.ts b3d1df61278ef470a855e8af09b5288c65f43c64`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `64/64` pass. `node --test tests/art/a1-1h-sel-out.test.ts`: `5/5` pass. The Done-means list of eight art test files (A1-1h through A1-1a): `44/44` pass.
- `3x` b2s smoke, sequential, ports `4231`, `4232`, `4233`: each `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates, and `HEAD` stayed `054a0cc8`.

## 4. Carried Non-Blocking Notes (from the kit review)

- AO `steps: 0` still darkens: because the fade is `max(1, steps - (d - 1))`, AO steps `-1` and `0` drop `1` at both rings, the same as `1`. Only radius `0` turns AO off. The formula is the one the guide names, and `applyFinishSelOutAo` always uses the default `1` AO step. A fractional stored step can write black (section 2, outside the grid contract). A stored step above the ramp length is pulled to the lightest step; stored steps from a bake are within the ramp. Odd inputs outside the type (`null` grid, `{}`, `null` `mat`) throw `TypeError`; `null` roles and options read as absent, and a truthy non-object `ao` turns AO on at radius `1`. Op index `-2` is authored, because only `-1` is `NO_OP`; op indices from attribution are `0` or more. `SEL_OUT_DEFAULTS` is `as const` but not frozen (`Object.isFrozen` is `false`); the module never writes it. The 5 tests do not check diagonal-only contact, row wrap, the AO spread stopping at another op, clear or outline pixels under AO, the additive stacking value, AO `steps: 0`, alpha, or roles other than `"body"`/`"trim"`; the kit probes confirmed those behaviours. The guide says "6 permanent pins"; this review checked 7, adding `package-lock.json`. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `054a0cc8`.
