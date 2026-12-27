# Phase 1c.2 Step DSK-v2b r1 Kit Review: art-recipe v2 Readers and Shared Parity Fixtures (slice 2 of 2)

**Verdict: `OK TO SEND`**. The locked kit, trial tree, blobs, size, 7/7 pins, gates, parity fixtures, mandatory `put` `step`+`shade` fix, reader-parity probes and interim v2 bake guard all pass. Non-blocking notes are in section 5.

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/dsk-v2b-r1-chatA`
- **Base:** `origin/main` `f4504db592e0af5186d89833e69ad82427855bf6` (`FLOOR 1664`), confirmed live at the start and the end of the review. No remote `step/dsk-v2b*` branch.

## 1. Locked Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-dsk-v2b.md: OK`. `SHA256SUMS` sha256 `5a21b440739b166ff7d38a916969dd9197c03e40b8abc4a2aea0d79ae786bc3f`.
- `step-dsk-v2b.md`: `329` lines, sha256 `b790f6abd1dda6c4af690ab06a97dfa1aa75fbafd6e19900063c2d45c10065b1`.
- `paste-chatA.txt`: `10` lines, sha256 `d61332b4f2b5b5c871b1f34f9d8e9f1d725327d4fb29b289c53ca72cb40fc5ce`. Line 5 quotes `329` lines and sha256 `b790f6ab...`, matching the guide.
- Branch name stays consistent: guide lines 4 and 79 and paste lines 6 and 7 say `step/dsk-v2b-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, exit 0, reprints both kit hashes.
- Box paths: `node tools/checks/box-paths.ts` gives `box-paths PASS` on the guide, the paste and `SHA256SUMS`. The raw grep finds only the standard builder temp-dir assignment (guide lines 7 and 76, paste line 10). No real box path.
- CEO attributions: none.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`245` lines) passes `git apply --check` and applies cleanly on `f4504db5`.
- **Trial tree:** `285e87cdeb2c1aaa15a4437851d69b8382f29e58` (exact match).
- **Step size:** `step-size: 141 changed lines (+135 -6)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 9, matching the Files table.

| Path | Blob | Lines |
| --- | --- | ---: |
| `src/art/recipe-bake.ts` | `3dab6aa297f40e71bc412fc2e6fcfd6b0912a9a6` | 154 |
| `src/art/recipe-validate.ts` | `c93ebd697f64823cb3b0494e3ba4b03c41f6345d` | 138 |
| `src/project/read/recipe.ts` | `42c1e7145ac3a64fb24816d071c726d4424234c8` | 147 |
| `src/types/art-recipe-v2-grammar.ts` | `a51a3ed3a022997b886d4545bab159cbb51cbacd` | 333 |
| `tests/FLOOR` | `a8a4f74c24c04d923e5c890063b09cc1f648d50f` | 1 (`1666`) |
| `tests/art/re1b-recipe.test.ts` | `354c030f84aa9df23e17ebc633a14bc599f033e2` | 96 |
| `tests/fixtures/recipe-parity/cases.json` | `65eb2077799dde398f25bec8629200f1bbefcfc7` | 67 |
| `tests/project/re1c1-recipe-doc.test.ts` | `7c8844a61eccff176d82ad7dd34552ef686300cf` | 66 |
| `tests/recipe-parity.test.ts` | `86185c82a64a783ba19ddbe87f99d4349ff90b7a` | 48 |

- Every blob and line count matches the Files table. Each changed file ends with a newline.
- The grammar diff is exactly the one `put` line: the conflict test now counts `tone`, `step` and `shade` and rejects any two. The module still imports nothing.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` blob `04c152c4` / sha256 `897d51db...`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` blob `879c838a` (`sha256sum -c` 4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`.
- No golden path and no `data/recipes` file changed.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npm run green`: exit 0. `tests 1666`, `pass 1666`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1666, floor 1666)`.
- `typecheck` and `typecheck:tools`: exit 0. `eslint --max-warnings 0`: exit 0.
- `depcruise`: `no dependency violations found (213 modules, 611 dependencies cruised)`. `src/project/` and `src/art/` still do not import each other; both import only `src/types/art-recipe-v2-grammar.ts`.
- `check:state OK (src)`, `check:law OK (src)`.
- `check:diff`: `findings: 0` inside green and explicitly against `f4504db592e0af5186d89833e69ad82427855bf6`.
- Direct `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts tests/recipe-parity.test.ts`: `131` tests, `131` pass, `0` fail.
- `node --test tests/recipe-parity.test.ts`: `2` tests, `2` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `4291`, `4292`, `4293`: each `37 ok / 0 fail`, `SMOKE PASS`, exit 0.

## 4. Reader Parity, Put Fix, Bake Guard, Done Means

A scratch probe imported both readers, `bakeRecipe`, the cache, inspect and `rollVariants`. The fixture set and the adversarial matrix agreed between `readRecipeDoc` and `validateArtRecipe` on accept/reject and on `code`.

**Fixtures.** `cases.json` has `65` cases: `17` valid and `48` invalid (`11` v1, `37` v2). `16` valid cases are v2. The three added cases are present:
- `v2 put step with shade`: the `put` has `step` and `shade` and no `tone`; both readers return `recipeInvalid` `tone conflicts with step/shade`.
- `v2 moss-crate place valid`: accepted by both.
- `v2 socket param name is not a socket`: both return `unknown anchor target "ghost"`.

**Mandatory put fix.** On a minimal v2 `put`, both readers agree:
- `step` only, `shade` only, `tone` only, and none of the three: accepted.
- `step`+`shade` with no `tone`: `recipeInvalid` `tone conflicts with step/shade`.
- `tone`+`step`, `tone`+`shade`, and all three: the same rejection.
- `bakeRecipe` on the invalid `put` fixture returns that same validation failure and does not throw.

**Format versions.** `moss-crate@1` at `formatVersion` `1` and `2` is accepted by both. `0`, `3` and `-1` are rejected by both with `recipeInvalid` and `needsMigration: true` (art now sets `needsMigration`, matching the project reader and CN-037 §7). `"2"`, `2.5`, `null` and missing are rejected by both with `recipeInvalid` and no `needsMigration`. The shipped v1 reason texts still differ (`formatVersion must be 1` vs `formatVersion must be integer 1`; `formatVersion must be integer` vs `formatVersion must be integer 1`), as the guide allows. Codes agree.

**Other probes, both readers agree.**
- `moss-crate@1` lifted to v2, including its `place` op: accepted. A standalone `place` is accepted. A bad legend material and a `place` with an extra `mat` are rejected.
- Unknown top-level key on v2: `unknown key`. A v2-only key on v1: `unknown key`.
- `__proto__` top-level key on v2: `unknown key`, and no prototype pollution. A materials slot named `constructor` with ramp `leaf` is accepted by both, because it matches the lowercase slot rule.
- Param `socket:ghost` with `at: "ghost"` and no declared socket: `unknown anchor target "ghost"`. Declared `sockets.ghost` with that param present: accepted.
- `mirrorX` canvas-axis fixture accepted; `mirrorX` with `flip` rejected `mirrorX conflicts with flip`.
- SDF depth 5 fixture: `recipeOverBudget` `sdf depth exceeded 4`. Subtract chains at depth 4 accepted; depth 5 and depth 5000 rejected with no stack overflow.
- Slot `hairM` rejected; `hair_m` accepted. Unknown ramp rejected.
- Forward anchor and self anchor: `anchorForwardRef`. Unknown anchor rejected.
- Oversized v2 JSON (`141337` bytes): both reject `recipeOverBudget` `file exceeds 64 KiB`.
- `null`, array, string and number documents: both reject `kind must be art-recipe`.
- v2 filename mismatch, including a v2 document that also has an unknown key: `readRecipeDoc` returns `filename mismatch` before the grammar check. `validateArtRecipe` has no filename arguments and accepts the matching valid v2 document.
- Law 10: deep-frozen inputs, including the `put` conflict and v2 `moss-crate`, are unchanged after both readers and `bakeRecipe`, and nothing throws.

**Interim v2 bake guard.** Every valid v2 fixture (`16`) and v2 `moss-crate` are refused by `bakeRecipe` with `ok: false`, `code: recipeInvalid`, reason `formatVersion must be integer 1`, with no throw, at tile 32 and tile 48. The same clean refusal comes from `createRecipeCache().getOrBake`, `bakeRecipeInspect` and `rollVariants`. v1 `moss-crate` still bakes, and its RGBA bytes are identical to the base bake at tile 32 and tile 48. SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`.

**Done means.**
- Step size `141` (`+135 -6`): pass.
- Both `tsc` commands exit 0: pass.
- `npm run green` `1666/1666`, `FLOOR 1666`, `check:diff` 0, eslint 0, depcruise `213/611/0`, `check:state OK`, `check:law OK`: pass.
- Parity test 2/2, 65 fixtures, including the `put` `step`+`shade` rejection in both readers: pass.
- v1 golden hash unchanged; 7/7 pins unchanged: pass.
- Branch `step/dsk-v2b-r1-chatA`: consistent.

Guide line counts and the stated trial metrics match the trial. CN-037 §3 and project-format r48 §6.10.1 require at most one of `step`, `shade`, `tone` on `put`, which the new check enforces.

## 5. Non-blocking Notes

1. `tests/recipe-parity.test.ts` asserts `CASES.length >= 60` and valid v2 count `>= 12`, not exactly `65` and `16`. The file does contain 65 cases, and the probe checked that count.
2. The bake loop asserts `ok: false` and the reason `formatVersion must be integer 1`, but not `code: recipeInvalid`. The probe confirmed the code on bake, cache, inspect and `rollVariants`.
3. A v1 document over 64 KiB is still rejected by `readRecipeDoc` and accepted by `validateArtRecipe`. The same split is on base `f4504db5`, so it is not introduced here. v2 over 64 KiB is rejected by both.
4. The Objects picker (`recipeDocsOf`) now lists a valid v2 `moss-crate`, because both readers accept it. Its swatch stays empty because the cache bake returns the guard failure and the picture helper returns an empty string. No throw.
5. `cases.json` is a JSON array of 67 lines: `[`, 65 object lines, `]`. Each case is one line.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, blobs, size, 7/7 pins, gates, targeted tests, 3/3 smokes, the mandatory `put` fix, reader parity and the interim v2 bake guard pass. Five non-blocking notes.
