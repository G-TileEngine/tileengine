# Step A2-1e r1 v2 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1e r1` (`mirrorX` + `shadow: "auto"`, 5th of 10 Wave 2 slices), rework kit v2
- **Date:** 2026-12-28 (UTC)
- **Reviewer:** QA & Build Guard (independent re-review; no EA verify scripts run)
- **Verdict:** **OK TO SEND**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1e-v2/` | `755` | — | — | OK |
| `a2-1e-v2/step-a2-1e.md` | `444` | 530 | `75e7cf46a33b5729674a1011911e769330d97ea537b62bf5f34a36b40be24414` | OK |
| `step-a2-1e-v2.md` (mirror) | `444` | 530 | `75e7cf46a33b5729674a1011911e769330d97ea537b62bf5f34a36b40be24414` | byte-identical |
| `a2-1e-v2/paste-chatA.txt` | `444` | 10 | `285db5be68ee60a17118c8f9361875d7f7253acb65eae396933f937b941780e3` | OK |
| `a2-1e-v2/SHA256SUMS` | `444` | 2 | `e5b8043842490bc251aaedcedf043214f2a63d16d67fb6b64f6905ee1ab74592` | `sha256sum -c` 2/2 OK |

- `paste-chatA.txt` names branch `step/a2-1e-r1-chatA`, base `0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8`, guide 530 lines and sha256 `75e7cf46…`, `FLOOR 1692`, and the three rework fixes.
- `kit-presend PASS`. `box-paths PASS`. Raw path grep hits only the standard temp-dir environment lines.
- Original kit `a2-1e/` (guide sha256 `3a6ca431…`, paste `00c9d7dd…`, sums `abc39737…`), mirror `step-a2-1e.md`, and `step-a2-1e-r1-kit-review.md` (66 lines, sha256 `309eac44…`) are unchanged, mode `444`.
- `origin/main` `0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8` (tree `bf951080a6860d16de91bb0f7032d4158580f3f9`, `FLOOR 1685`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.

## 2. Applied Trial Tree and Gates

- Applied tree: `b1648ef090c85e6a80e03a527f2bc1b4c2a0fb50`
- `step-size`: `345` counted lines (`+335 -10`), under the `350` target and `400` hard cap
- Root and tools `tsc`: exit 0
- `npm run green`: `1692 pass / 0 fail`, `FLOOR 1692`, `eslint 0`, `depcruise` 217 modules / 627 deps / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`
- Targeted `a2-1e-mirror-shadow.test.ts` + `a2-1d-sockets.test.ts` + `recipe-parity.test.ts`: `14/14`
- Full `tests/art/*.test.ts`: `90/90`
- `3x` sequential b2s smokes, ports `8971`, `8972`, `8973`: each `37 ok / 0 fail`, `SMOKE PASS`
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK. `src/art/recipe-validate.ts` unchanged.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/recipe-bake.ts` | M | 226 | YES | `e7f2bf9a25ffcc6730187b7a24679c43dca47663` |
| `src/art/recipe-v2-ops.ts` | M | 209 | YES | `c2c31da4548a5097e40aad67469e5a6e742642fd` |
| `src/art/sockets.ts` | M | 284 | YES | `0e628726385faea20edfd8dea2cb72c94005fee4` |
| `tests/art/a2-1e-mirror-shadow.test.ts` | A | 157 | YES | `ff066a96c52408f8c0564559abaecf14a6785c00` |
| `tests/FLOOR` | M | 1 | YES | `f245d2b6c8d0b322fd7345d3a39c0f87735d03a1` |

## 3. The Three Must-Fix Items

1. **`$slot` material on `rect`/`ellipse` with `sphere` or `lightShift` + `mirrorX`.** Fixed. `mirrorShade` now resolves `v2Material(op["mat"], doc)` for `rect` and `ellipse`. Ellipse and rect with `mat: "$armor"` (`armor: "bark"`) plus `sphere` or `lightShift` bake without throwing, and the rgba is byte-identical to the same op with `mat: "bark"`. `lightShift` keeps the source upper-left luminance on the mirrored upper-left (`276` vs lower-right `158` on both sides). Sphere copies stay brighter on the upper-left of both sides. Flat, `put` step, tone and `light: "none"` still copy the source shade.
2. **In-place clobber when an op spans the axis.** Fixed. `mirrorOwned` snapshots `mat`, `step`, `sh`, `nolin` and layer before writing copies. Stamp `["01234"]` at `x 10..14` around `foot[0] 12` now matches `["43210"]`. Place `["A...B"]` (`A` bark, `B` dirt) now has `x=10` dirt and `x=14` bark. The same stamp reversal holds on odd canvas width 23 and even canvas width 24. A spanning rect with explicit sphere `cx` matches the re-lit mirrored sphere except the axis column, which is not copied. A gear-layer copy is erased by a later `carve` targeting `gear`, and survives a carve targeting `body`. Outline around a mirrored `put` matches two separate puts (0 byte diffs), so `nolin` is preserved.
3. **`shape` with `light: "none"` and explicit sphere `cx`.** Fixed. The shape branch now mirrors explicit `cx` the same way as `rect`/`ellipse`. Mirrored circle `c: [6, 10]` occupies the same pixels as circle `c: [19, 10]`, and with sphere `cx: 20` the destination differs by 0 of 52 pixels. The earlier manual circle at `c: [18, 10]` is one pixel left of the mirrored occupancy, so that comparison is not the right oracle. Ellipse with explicit sphere `cx` matches the aligned manual ellipse with 0 byte diffs. `shape` with `lightShift` and an explicit `cx` is rejected by the grammar (`bad shade`), so it is not applicable. Default shape sphere and SDF top-left lighting stay brighter on the upper-left of the mirrored side, and the source side equals the unmirrored bake.

## 4. Regression Probes

- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.
- Missing `foot` on width 24 maps column 3 to 21. Custom `foot [10, 25]` maps column 4 to 16.
- Later overwrite is not copied by an earlier op's mirror; a later mirrored op copies only pixels it still owns.
- Chaining: a later `at` and a later `mirrorX` axis on a mirrored op see the expanded written box.
- Self/forward axis: `anchorForwardRef`. Unknown and prototype names (`__proto__`, `constructor`, `toString`): `unknown anchor target`. Hidden or `when`-skipped axis op: `anchorEmpty`. A hidden op that itself has `mirrorX` is skipped and does not fail. Document-level `mirrorX`, `carve` + `mirrorX`, and `stamp.flip` + `mirrorX` are rejected.
- `RECIPE_MAX_WRITES` overflow via mirror copies: `recipeOverBudget` `pixel writes exceeded 262144`. `SDF_MAX_EVALS` overflow via mirror copies: `recipeOverBudget` `sdf evaluations exceeded 2097152`, while the same shapes without `mirrorX` succeed.
- `shadow: "auto"` B1: `["e", 0.1, -1, 6, 1.5]` within `1e-9`, unchanged with ink outline, sprite pixels unchanged. Explicit shadow wins. `ground_pivot [10, 25]` gives `cx 2.1`, `cy 0`. Empty and all-carved bakes give `[]`. Mirrored pixels are included in the auto shadow.
- Input document unchanged. `bakeRecipeInspect` rgba and shadow match `bakeRecipe`.
- Build law: no `requestAnimationFrame`, timer, `Math.random` or clock in the added lines. 100 mirrored SDF + sphere + finish + auto-shadow bakes took `102.3 ms`.

## 5. Done Means

Size `345`, both `tsc` exit 0, `npm run green` `1692/1692` with `FLOOR 1692`, targeted tests pass, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged, protected paths untouched. The three kit-review must-fix items are closed.
