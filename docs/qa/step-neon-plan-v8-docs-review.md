# Neon Plan v8 Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Patch:** neon-plan-docs/neon-plan-v8.patch
- **Base:** 6e87daa3dc398b0f6d5898701968e1f88e563628
- **Method:** fresh anonymous clone; patch applied in the clone. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

The patch preserves all existing content, but the seven Neon rows are short summaries without the acceptance gates the earlier foliage rows carry. Line references below are to the patched files.

## Must-fixes

### M1. No testable Done means and no size for any Neon row

- **Refs:** plan lines 52, 55, 57, 58, 59, 61 and 65; checklist lines 29, 32, 34, 35, 36, 38 and 42.
- **Repro:** N-1 through N-6 each contain one or two sentences of scope. None has a Done means or a checklist gate entry, and none gives a line estimate. Plan line 9 sets the general target of ≤350 and the hard cap of 400, but that does not show that any individual Neon row fits.
- **Fix:** Add an observable Done means to each row or a gate entry for each row in the checklist, with a fixture and expected result. Give each row a line estimate at or under 400 counted lines, with the ≤350 target and a split rule.

### M2. Missing or incomplete phone gates

- **Refs:** plan lines 52, 55, 57, 58, 61, 65, 122 and 123; checklist lines 29, 32, 34, 35, 36, 38 and 42.
- **Repro:**
  - N-2 (plan 55) says only "gated phone rows or the full A2-1k gate". N-4b (plan 59) lists phone rows as a dependency, and note 35 (plan 123) gives only p95, dropped frames and the two gated devices.
  - N-3 changes scroll and adds flicker on the play stage and has no performance gate. N-5 ships signs, awnings, vending machines and puddle tiles, and N-6 adds reflections; neither has one. N-4a adds a lint profile, which in the code lives in `src/art/recipe-lint.ts`, and has none.
  - No Neon entry states portrait only, probe p50 ≤ 2.0 ms, setup frames ≤ 8.0 ms, at most 1 rerun, or Red Magic Chrome report-only. No Neon entry defines the A2-1k gate or says that phone rows become required if a proof fails.
- **Fix:** For every row that edits `src/art` or draws on the play stage, including N-2, N-3, N-4a, N-4b, N-5 and N-6, write out or explicitly reference the full locked gates from `docs/maker/master-plan-2026-12-23.md` lines 33–38. Allow the A2-1k gate only for rows that leave the frame path unchanged, with all three proofs: demo-map bakes byte-identical, b2s 37 ok with check 11 at 0 resizes, and frame path unchanged. If any proof fails, phone rows are required. N-4b changes the play-stage frame path and needs the phone rows.

### M3. Missing visual checks

- **Refs:** the same seven plan rows and checklist entries as M1; checklist line 96.
- **Repro:** No Neon row requires a visual check for glow, signs, wires, steam or rain. N-4b is authored as data by the Maker and drawn on the stage, yet every Neon row is labelled "Non-UI", so the general UI gate on checklist line 96 does not cover them.
- **Fix:** Require visual checks with decoded pixels, DOM bounding boxes and screenshots at 390×844 and 360×800 for each row that produces or draws new art, at minimum N-1, N-2, N-3, N-4b, N-5 and N-6.

### M4. Golden guarantee covers only N-1

- **Refs:** plan line 120, and the rows and checklist entries in M1.
- **Repro:** Only NEON-R1 says Fantasy ramps, all goldens and the 24 BG-1a bakes stay byte-identical. NEON-R3 says old documents read unchanged, which does not require identical bakes. N-2 through N-6 have no byte-identical golden gate.
- **Fix:** Add to each Neon row's Done means: when the new keys are absent, existing goldens stay byte-identical, including the FO-1 golden set.

### M5. DSK and format dependencies are incomplete

- **Refs:** plan lines 52, 55, 58, 120 and 121; checklist lines 29, 32 and 34.
- **Repro:** N-1's dependency cell says "data only", which describes the slice, and its checklist entry repeats "Needs: data only." Plan line 120 leaves open whether a CN is needed for the new palette entries. N-2 adds a `steppedHalo` authoring-time op without listing a DSK ruling on that stored key.
- **Fix:** Replace "data only" with the actual dependencies. Add DSK's CN decision to N-1's dependencies, and add a DSK ruling or CN for N-2 if `steppedHalo` is stored in recipes. Do the same for N-4a and N-6 if they store new keys.

### M6. Law 13 bounds are missing for glow, rain and reflections

- **Refs:** plan lines 55, 59, 65, 121, 122 and 123.
- **Repro:** NEON-R3 keeps scroll and flicker within the 64-frame cap. NEON-R2 limits runtime lights through `FX_LIGHT.onScreen=4`, but neither N-2, N-4b nor N-6 states a bound on cached halo, rain or reflection bakes.
- **Fix:** State that baked halos, rain layers and reflections reuse the existing bounded caches (for example `BAKE_BUDGET` in `src/runtime/render/world-motion.ts` line 8), and that no unbounded cache is added.

## Integrity and base

| Check | Result |
| --- | --- |
| neon-plan-v8.patch | sha256 bd8c2281f40ffe0046fb2e2298a9dfed8ec3f3b34d3190712dcb77aeffebf93c — matches |
| SHA256SUMS | sha256 bbe26000a2913398047a16110005e1be97208b5c6c29ba69348135c7a91cda81 — matches; patch OK |
| origin/main | 6e87daa3dc398b0f6d5898701968e1f88e563628 — has not moved |
| git apply --check | passes |

| File | Before | After |
| --- | --- | --- |
| phase-1c4-slice-plan.md | 108 lines, 447769cd4c34c7dc0a3421e18225e8d7cde2595c14381831c40cc833aef03061 | 139 lines, a4e941790433eab9c318d873a0c159607ca83f7ad4df42b5ad1c61b01b56523a |
| phase-1c4-checklist.md | 88 lines, 1ae90fda10c4d1ef8ee1c7a83df72e28fb64fc3b15e8a6322711a70d86f89c91 | 97 lines, b8600a198f444d842efed30a16428a2fdca2baf8e49cc92cb183c97960f61f72 |

All four result and base values match the expected ones. The patch changes no other file.

## Content checks

- **Existing content:** the only removed lines are the two status lines, each replaced by its updated version. Every FO row, every other existing row and every existing note keeps its text and number.
- **Version and count:** line 3 of both files says v8, 18 slices, base 6e87daa3dc398b0f6d5898701968e1f88e563628 and `tests/FLOOR` 1787. `tests/FLOOR` at base is 1787. The named SB-1b1 merge, PR #248 `7f8f882b`, is on base. Phase 1c.4 still has 18 rows in each file.
- **Added content:** seven Neon rows (N-1, N-2, N-3, N-4a, N-4b, N-5, and optional N-6) and seven matching unticked checklist entries. The order list is plan lines 70–85, with a matching single-paragraph list at checklist line 45. Notes 32–36 are plan lines 120–124. Note 36 includes the reuse sentence, the Modes Designer note and the UX study source.
- **Order:** all named row dependencies exist: A2-1m, FO-1, FO-4, N-1, N-2, N-3 and N-4a. Every dependency comes before the row that needs it, so there is no cycle. The plan table, both order lists and the checklist entries are in the same order. SB-2a is last in the order lists. N-4b lists phone rows under dependencies; that is a gate rather than a prerequisite slice, but it does not break the order.
- **Format dependencies:** N-3 and N-4b list "a DSK CN". The remaining gaps are in M5.
- **Attribution:** NEON-R1 to NEON-R4 are each labelled "EA ruling", and they match the rulings Engine Architect gave. The added text contains no CEO quote and attributes no Neon decision to the CEO.
- **Clock:** NEON-R3 says flicker is seeded and stepped, uses the one shared clock under Law 19, has no per-sprite timers, and locks to on under `reduceMotion`. The baked halo adds no timer.
- **Scope:** reusing FO-1, FO-2, FO-4, FO-6 and A2-1m avoids duplicate slices. The extension of FO-6 to scatter Neon litter, cones and puddles is small.

## Drift against base

| Name | Base | Result |
| --- | --- | --- |
| `palette.json` | `src/art/palette.json`; also `tools/art-bake/palette.json` | exists; see note 2 |
| `neon_cyan`, `neon_magenta`, `neon_amber`, `neon_lime`, `asphalt_night` | absent | described as additive entries |
| `FX_LIGHT.onScreen=4` | `src/runtime/render/fx-light.ts` line 3 | exists |
| `motion.ts` scroll | `src/runtime/render/motion.ts` line 5: `scroll` has `step` and `axis` "x" or "y"; no `[dx,dy]` or flicker yet | scroll exists; additions are implicitly new |
| 64-frame cap | `MOTION_CAP = 64`, `src/runtime/render/motion.ts` line 9 | exists |
| `reduceMotion` | `tools/play-stage/page.ts` line 44 | exists |
| `steppedHalo`, `reflectSmear`, weather overlay profile | absent; lint kinds are in `src/art/recipe-lint.ts` line 16 | introduced as new capabilities, without always using the word "new" |
| `vfx` | `src/art/recipe-lint.ts` line 16 | exists |

The source cited in note 36 exists as `share/neon-study/`, and its gaps match the reuse described there.

## Notes (non-blocking)

1. The plan table keeps the column heading "Depends on" (plan line 49); there is no separate column named "Needs". The checklist uses "Needs:" and has the same dependencies. N-4a and N-6 have no checklist "Needs" text, consistent with their dashes.
2. N-1 should name which `palette.json` it changes, `src/art/palette.json` or `tools/art-bake/palette.json`, or both.
3. N-6 has no dependencies. Engine Architect's original ruling placed `reflectSmear` after the rain work, once a real puddle tile exists. Its position in the order list satisfies this; adding N-4b and N-5 as dependencies would make it explicit.
4. N-5 and the reused steam, sign sway and wire sway effects would be clearer with explicit optional dependencies on FO-2 and FO-4 for the items that use those features. Both FO slices already precede N-5 in the order list.
5. The checklist does not repeat NEON-R1 to NEON-R4 as ruling entries. This is acceptable because its Neon entries cite those rulings.
6. SB-2a remains last in the order list but does not depend on the Neon rows. Its existing text only says Neon is added when that pack lands, so this is consistent unless SB-2a is expected to wait for Neon.

## Summary

- **Docs: NEEDS REWORK.** Integrity, preserved content, ordering and attribution pass. Before sending, give each Neon row a testable Done means and a size, add the full phone, visual and golden gates, complete the DSK dependencies, and state the cache bounds.
