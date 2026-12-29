# Step A2-1g r1 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1g r1` (Seamless tiles, 7th of 10 Wave 2 slices)
- **Kit:** v2 only, `a2-1g-v2/`. The superseded `a2-1g/` was not reviewed.
- **Date:** 2026-12-29 (Europe/London)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run; kit not edited)
- **Verdict:** **OK TO SEND**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1g-v2/` | `755` | — | — | OK |
| `a2-1g-v2/step-a2-1g.md` | `444` | 459 | `3bb97a24ca053eee5d80717f772a805cac1c02848c8f7d699ac3f91cc44b56b5` | OK |
| `step-a2-1g-v2.md` (mirror) | `444` | 459 | `3bb97a24ca053eee5d80717f772a805cac1c02848c8f7d699ac3f91cc44b56b5` | byte-identical |
| `a2-1g-v2/paste-chatA.txt` | `444` | 10 | `c6ae66cc06b7df7e2519fccc8b5c08034da08c78c69c62a7a1c810c897ee4ec0` | OK |
| `a2-1g-v2/SHA256SUMS` | `444` | 2 | `6c48e5046c7ab57abbcc0e71fffc3b3037636fdc7d028a94ebc0adc57883a8d3` | `sha256sum -c` 2/2 OK |

- `kit-presend PASS`. `box-paths PASS`. Raw path grep hits only the standard temp-dir environment lines.
- `paste-chatA.txt` names branch `step/a2-1g-r1-chatA`, base `38851652068abfa56c4a393b0dca7899677a6922`, guide 459 lines and the matching sha256, `FLOOR 1704`, and excludes the autotile baker, 16/47 masks and `art-autotile` (A2-1h). Paste matches the guide.
- `origin/main` `38851652068abfa56c4a393b0dca7899677a6922` (tree `c144b39d3ad082c8fa85af0ea466f29f1eec92f6`, `FLOOR 1698`), `docs(qa): add step A2-1f r1 post-merge check`. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- After the trial, `origin/main` moved to `bdf3cf650dc5034ec3e88661396387901135e885`, one docs-only commit (`docs(maker): CTR note - Kestrel summon picker UI and deck lock`, 3 lines in `docs/maker/combat-test-realm.md`). The kit base `38851652` is still an ancestor. Not a kit defect.

## 2. Applied Trial Tree and Gates

- Fresh anonymous clone. Applied tree: `4727c35039a569838effd03eac4a7a58d5f363de`. Matches the claimed trial tree.
- `step-size`: `344` changed lines (`+343 -1`) against `38851652`.
- `npm ci`: exit 0. Root and tools `tsc`: exit 0.
- `npm run green`: `1704 pass / 0 fail`, `check:floor OK (pass 1704, floor 1704)`, `eslint 0`, `depcruise` 219 modules / 636 dependencies / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- Targeted `a2-1g-seamless-tiles.test.ts`: `6/6`. Full `tests/art/*.test.ts`: `102/102`.
- 3 sequential b2s smokes, ports `8994`, `8995`, `8996`: each `37 ok / 0 not ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK.
- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. The recipe entry returns those same bytes.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/index.ts` | M | 20 | YES | `1b8ffa0113dde44b09e7a2c861bd6676d13f817f` |
| `src/art/tile-seamless.ts` | A | 166 | YES | `f81682ef8837f34e2367ad4699b3f46edee387c8` |
| `tests/FLOOR` | M | 1 | YES | `a1efcad9e9f4e78abde101e54e0ade55295aa08f` |
| `tests/art/a2-1g-seamless-tiles.test.ts` | A | 175 | YES | `d49119b31af38f813c3fdc8650fd72ee198a3c3a` |

## 3. Rulings on the Four EA Points

None of these is a CEO ruling. Each was checked against the architecture, the DSK contract and the applied code.

### 3.1 EA ruling A2-1g-R1: wrap continuity. Accept.

- Architecture section 4.2 (line 165) says `tileSeam` is the "max per-channel difference between left/right and top/bottom opposite edges", fail if `> LINT_SEAM_DELTA_MAX = 0` for tiles declared seamless. That phrase alone can be read as literal column 0 against column W-1.
- The surrounding text defines seamless by wrapping, not by copying the last column onto the first. Section 4.5 (line 210): seamless tiles evaluate textures on wrapped coordinates so patterns continue across tile edges. Section 5.4 (line 287): "Opposite edges match exactly because the coordinates wrap." DSK data contract section 1.12: `seamless: true` "evaluates noise/textures on wrapped coordinates so opposite edges match (EA section 5.4)". Acceptance line 395 asks for opposite-edge delta exactly 0 on seamless tiles, and separately says neighbouring autotiles share identical border pixels. That neighbour-border sentence is the autotile case.
- Live 2x2 tiling, grass, seed 7: wrap comparison of stored column 0 / row 0 against `sample(W, y)` / `sample(x, H)` failed on 0 rows or columns for 16x16, 24x16, 32x32, 16x24, 1x1 and 3x5, and for all 4 variants. `tileSeam` delta 0, level pass. The next tile's first column equals the sample one step past the right edge on every row (continuation failures 0). The same holds down the vertical join.
- Literal opposite-edge delta (column 0 against column W-1) on those valid seamless bakes was 50, 68, 68, 102, 0 (1x1) and 28. A literal lint would fail valid seamless tiles. Rows where the last column already equals the next tile's first column were only 4/16, 4/16, 14/32, 7/24, 2/5, so literal equality is not the join condition. Requiring column 0 to equal column W-1 would repeat an edge column at the join.
- A deliberately broken sampler (`sample(x+1, y)`) reports delta 68, fail when declared seamless, pass when not declared.
- Deferring literal neighbour-border equality to A2-1h matches the guide's out-of-scope line and acceptance line 395's autotile border sentence. The ruling does not conflict with the wrap definition, and it is not scope drift. The section 4.2 wording is ambiguous on its own; the wrap sentences settle it.

### 3.2 `tileVariant` recovers the uint32. Accept.

- `src/art/blocks.ts` `hash2` returns `((m ^ (m >>> 16)) >>> 0) / 4294967296`, a fraction in `[0, 1)`.
- Over 1024 cells, `hash2(...) & 3` was `0` for `1024 of 1024`. Architecture section 5.4 writes `hash2(c, r, seed) & 3`, which cannot select a variant if applied to that return value.
- DSK data contract section 1.12 writes "per-cell variant = `hash2(c, r, seed) mod variants`". The picker does `Math.round(hash2(...) * 4294967296) >>> 0`, then `% count`. For 4 variants that is `& 3` on the recovered uint32.
- Live counts over a field: `[247, 262, 260, 255]`. Recipe entry with `variants: 4` saw all of `0, 1, 2, 3`, including negative cells. Absent `variants` gives variant 0. Count 1 always gives 0.

### 3.3 No schema change. Accept.

- CN-037 line 39 and `docs/maker/data/project-format.md` r48 section 6.10.1 line 1435 file `tile?: { seamless?: boolean, variants?: 1..4 }`, seamless absent false, variants absent 1. DSK data contract section 1.12 says the same.
- Grammar `src/types/art-recipe-v2-grammar.ts` line 10 includes `tile`; lines 298-299 validate the object, boolean `seamless`, and integer `variants` 1..4.
- The diff does not touch the grammar, `recipe-validate.ts`, or any schema file. Invalid values `variants: 9`, `variants: 0`, `seamless: "yes"`, unknown key, `tile: 3` and `tile: null` are refused as `bad tile` by both the validator and the recipe entry. A v1 document with a `tile` key is `unknown key`.

### 3.4 Scale, first ramp material, untouched `recipe-bake.ts`, byte-identical non-seamless path. Accept.

- `TILE_NOISE_SCALE = 6` is a named constant. The spec names no scale. Documented EA choice.
- `recipe-bake.ts` is not in the diff.
- Non-seamless byte identity, compared as `bakeRecipeSeamlessTile(...).baked.baked.rgba` against `bakeRecipe(...).baked.rgba` (the entry wraps the plain `BakeResult`): plain v2 identical; `seamless: false` identical; v1 `moss-crate@1` identical at tile 32 and tile 48. An invalid recipe returns the same failure object as `bakeRecipe`.
- Seamless recipe tile equals direct `bakeSeamlessTile` with the first ramp material. A recipe whose only op uses `$ground` and whose `materials.ground` is `dirt` uses `dirt`.
- `bakeRecipeInspect` rgba equals `bakeRecipe` rgba on a seamless document. The input document is unchanged.

## 4. Live Probes

- Torus repeats exactly every W and H, including negative and fractional samples: 0 mismatches.
- Determinism: two bakes with the same seed and variant match. `tileSeam` and `sample` leave the rgba buffer unchanged.
- All pixels opaque. Palette banding uses the material ramp.
- Bad sizes 0 and 257, variant 4, unknown material, scale 0, non-integer cell, count 5, and a short rgba buffer each throw `RangeError`.
- Recipe tile size follows the baked recipe size (16x16 here), not the tile argument 32 or 48.

## 5. Build Law

- Added source lines have no `requestAnimationFrame`, timer, `Math.random`, `Date.now`, `Map` or cache.
- No canvas draw, so UNIT/TILE pipes are not involved.
- Constants are named. Dimensions are bounded by `RECIPE_MAX_DIM` 256.
- Scope is the new module, one export line, the new test and `FLOOR`. No autotile, no schema edit, no `recipe-bake.ts` edit.

## 6. Docs vs Code

- Guide, paste, files table blobs and done-means counts match the applied tree and the gates above.
- The guide's DSK 1.12 citation of `hash2(c, r, seed) mod variants` is present in the data contract section 1.12.
- Non-blocking: `firstMat` takes the first op `mat` that is itself a palette ramp. If the first op uses a `$slot` and a later op uses a literal ramp, the later literal wins over the slot's material. Probe: first op `$ground` with `materials.ground = stone`, later op `dirt`, tile matched `dirt`, not `stone`. This follows the guide's wording ("first op mat that is a palette ramp, else the first materials slot value"). It does not resolve slot names on ops. Not a must-fix.

## 7. Must-Fix

None.

## 8. Done Means

Size `344`, both `tsc` exit 0, `npm run green` `1704/1704` with `FLOOR 1704`, targeted tests pass, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged, protected paths untouched.
