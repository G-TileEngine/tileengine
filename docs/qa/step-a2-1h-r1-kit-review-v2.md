# Step A2-1h r1 — QA Kit Review v2 (rework)

- **Step:** Phase 1c.2 Wave 2 Step `A2-1h r1` (Autotile baker, 8th of 10 Wave 2 slices)
- **Kit:** v4 only, `a2-1h-v4/`. Earlier kits were not re-reviewed.
- **Prior review:** `step-a2-1h-r1-kit-review.md` (NEEDS REWORK, M1). Not edited.
- **Date:** 2026-12-29 (Europe/London)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run; kit not edited)
- **Verdict:** **OK TO SEND**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1h-v4/` | `755` | — | — | OK |
| `a2-1h-v4/step-a2-1h.md` | `444` | 511 | `d30dfd9e35995c537c436dbf3fa69c964d836e6ca8c3b38ee0c8bb610301e548` | OK |
| `step-a2-1h-v4.md` (mirror) | `444` | 511 | `d30dfd9e35995c537c436dbf3fa69c964d836e6ca8c3b38ee0c8bb610301e548` | byte-identical |
| `a2-1h-v4/paste-chatA.txt` | `444` | 10 | `3a3c5077bb862e338dbf995304f67c437af2310956b7ce929d8eebc2b8a129ec` | OK |
| `a2-1h-v4/SHA256SUMS` | `444` | 2 | `3136414e7d64d286c03dad57694c680cde4eb94b27c193311464541b74ee26bb` | `sha256sum -c` 2/2 OK |

- Raw path grep hits only the standard temp-dir environment lines.
- Paste names branch `step/a2-1h-r1-chatA`, base `189fcc6e1f73204421c2a5fc4792c7f8563cf587`, guide 511 lines and the matching sha256, `FLOOR 1708`, and cites EA rulings A2-1h-R1 and A2-1h-R2 plus the real terrain grid tests. Paste matches the guide.
- `origin/main` `189fcc6e1f73204421c2a5fc4792c7f8563cf587`. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.

## 2. Applied Trial Tree and Gates

- Fresh anonymous clone. Applied tree: `c64457ca5eddfe77242c20ca453a5b54bae75d76`. Matches the claimed trial tree.
- `step-size`: `349` changed lines (`+348 -1`) against `189fcc6e`.
- `npm ci`: exit 0. Root and tools `tsc`: exit 0.
- `npm run green`: `1708 pass / 0 fail`, `check:floor OK (pass 1708, floor 1708)`, `eslint 0`, `depcruise` 220 modules / 643 dependencies / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `tests/art/a2-1h-autotile.test.ts`: `4/4`. Full `tests/art/*.test.ts`: `106/106`.
- 3 sequential b2s smokes, ports `9021`, `9022`, `9023`: each `37 ok / 0 not ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK.
- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/autotile.ts` | A | 194 | YES | `998591265f8380cdf5bf88072e6ac4137eac6ff7` |
| `src/art/index.ts` | M | 21 | YES | `035b41ba903e43721d8a9be633e8c137b1458d8b` |
| `tests/art/a2-1h-autotile.test.ts` | A | 152 | YES | `53336877b3ff796de314f62d7083618dcfede1b2` |
| `tests/FLOOR` | M | 1 | YES | `5ceb2bca9bc8bc2cff898d1b1c994f35e6bc5a12` |

## 3. v3 against v4

- `src/art/autotile.ts`, `src/art/index.ts` and `tests/FLOOR` are byte-identical to v3. Same blobs as the v3 files table.
- Only the test changed, from 143 lines to 152.
- Compaction kept the earlier checks: BLOB47 list, canonical diagonal, atlas layout, 16 and 47 distinct tiles, tables, island, bevel bound, full masks equal the sampled top recipe, corridor border, 32 and 644 matching pairs, determinism, seed change, document bake and unchanged document, the same 9 refusals, and the v1 golden.
- The full-mask sample rewrite `(x % (tile - 1)) % baked.w` is the same lattice as `x === tile - 1 ? 0 : x`, because the recipe is baked at the autotile tile size.
- Dropped: the v3 `looseDiff` assertion that some 47-mask pairs which connect but fail the three-bit agreement have a nonzero border delta. The new pin that 16-mask masks 7 and 12 have east delta > 0 still shows the border check can fail. Non-blocking.

## 4. Ruling on EA ruling A2-1h-R2

Accept. This is an EA ruling, not a CEO ruling.

### 4.1 Premise

A 16-mask tile is painted from its own four cardinal bits only. On a real east join both cells are top terrain, so the left tile has E set and the right tile has W set. The left tile's N and S bits describe the cells above and below the left cell. The right tile's N and S bits describe the cells above and below the right cell. Those cross-side bits are independent.

Live check, tile 32, dither 0: the 8 masks with E set produce 4 distinct east-edge profiles, grouped as `2,10`; `3,11`; `6,14`; `7,15`. The west bit does not change the east edge. The north and south bits do. The same dependence appears on the neighbour's west edge, from that neighbour's own north and south bits.

So two real neighbours can present different profiles on the shared edge. For every such join to be identical, each connected edge must use one profile that does not depend on the cross-side bits. The corner pixel sits on two edges. If an open perpendicular edge stays base through its corners, a connected edge that is top through its ends puts top onto that open border (a flare). If the connected edge keeps base at its ends so the open border stays base, a join where both tiles are connected on the cross sides also gets those base ends (a notch). The fixed-profile premise holds, and the corner conflict is the reason a single profile marks the field.

No CEO ruling was found that requires more for 16-mask. DSK contract section 2.5 and CN-038 section 5 define the 16-mask bits, atlas and recipe refs. They do not add an identical-border rule. Architecture line 395 says "neighbouring autotiles share identical border pixels" without a 16-mask exception. Section 5.4 says edges "meet cleanly across tiles", and the seam lint says delta 0 "on matching autotile borders".

### 4.2 How the kit records it

- The guide titles the section "EA ruling A2-1h-R2" and says it narrows spec line 395 for 16-mask. It does not call it a CEO ruling.
- Creator guidance is explicit: "Creators who need seam-clean edges on every layout should use 47-mask."
- The 47-mask guarantee is stated: every neighbour pair that can occur in a real grid has identical borders.
- The architecture file itself is not edited, and line 395 still reads unconditionally. The step guide, which is the builder brief, records the EA narrowing beside that line. That is an owned amendment in the step, not silent drift. A later architecture edit could copy R2 into line 395. Non-blocking.

## 5. New Real-Grid Test

- Grids are built from neighbour bits. 16-mask uses the four cardinal neighbours. 47-mask uses the eight neighbour bits, then `canonicalBlobMask`. Cells outside the grid are not terrain.
- Repro grid `.1.` / `.11` / `.11` gives 16-mask masks `7` and `12` on the east pair, as pinned.
- Independent recount, every tile size and look:
  - Repro: 5 adjacent terrain pairs. 47-mask: 5 in the R1 set, all delta 0. 16-mask: 3 in the R1 set, all delta 0; the other 2 differ.
  - 8x8 from `hash2(x, y, 5) < 0.75`: 70 adjacent terrain pairs. 47-mask: 70 in the R1 set, all delta 0. 16-mask: 26 in the R1 set, all delta 0; the other 44 differ.
  - Combined: 47-mask 75/75 R1 pairs delta 0. 16-mask 29 of 75 R1 pairs delta 0.
- Masks 7 and 12 east delta is greater than 0: `51` at tile 32 default, `46` at tile 16 default, and up to `108` with trim. Pinning delta > 0 records the documented 16-mask limitation. It is a reasonable pin, not a claim that the join is clean.

## 6. Build Law

- Added source lines are the same as v3. No animation-frame loop, timer, `Math.random`, clock, `Map` or cache.
- No canvas draw, so UNIT/TILE pipes are not involved.
- Scope remains the new module, one export line, the test and `FLOOR`.

## 7. Must-Fix

None. M1 is closed by the recorded EA ruling A2-1h-R2, whose premise holds, plus the real-grid test.

## 8. Non-Blocking Notes

- Architecture line 395 is still unconditional. The narrowing lives in the step guide as EA ruling A2-1h-R2.
- The v3 `looseDiff` non-vacuity check for 47-mask was removed. The 7/12 pin still shows that a border delta can be nonzero.

## 9. Done Means

Size `349`, both `tsc` exit 0, `npm run green` `1708/1708` with `FLOOR 1708`, art tests pass, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged.
