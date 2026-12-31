# Foliage Docs Review — Phase 1c.4 v7c docs amendment

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Docs:** foliage-docs-v3/, compared with the v6.1 docs on main, which are identical to art-refresh-docs-v2/ passed in step-art-refresh-docs-review-v2.md
- **Base:** ef605cce7db6c80c5b8efa9a440f0e07c9ed0c01
- **Method:** fresh anonymous clone; diff recomputed independently. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

One must-fix.

## Must-fix

### M1. FO-7a's alternative to phone rows is weaker than the A2-1k gate

- **Refs:** plan line 56; checklist lines 33 and 84.
- **Repro:** All three say FO-7a needs phone rows only "if this slice draws new pixels over units"; otherwise the kit shows "the demo-map bakes and frame path are unchanged." FO-7a reuses `bakeAutotile` (`src/art/autotile.ts` line 139) and adds tile sway, so it may edit `src/art` or the render path. Its fallback omits the b2s smoke (37 ok, check 11 at 0 resizes) and does not say that phone rows become required if a proof fails. FO-1 to FO-3 state the full gate (plan lines 51–53).
- **Fix:** In plan line 56 and checklist lines 33 and 84, require the full A2-1k gate whenever FO-7a edits `src/art` or the play-stage render path: demo-map bakes byte-identical, b2s smoke gives 37 ok with check 11 at 0 resizes, and the frame path is unchanged. If any proof fails, gated phone rows are required. Alternatively, restrict FO-7a to tools and state that restriction in the row.

## 1. Integrity and base

| Check | Result |
| --- | --- |
| Folder foliage-docs-v3/ | folder 755, all files 444 |
| phase-1c4-slice-plan.md | 108 lines, sha256 c7af5deaa64aad345db6b2656847dcfbe3bec5472fa047ea1aac09447497a095 — matches |
| phase-1c4-checklist.md | 88 lines, sha256 cb0fdb249347e09b3a93c2b88a632e6ba88ecd2c0bfe9bfa5deb8527c3eae6b4 — matches |
| SHA256SUMS | sha256 287089fe03b4238fef3d33067ba74fee30fe40928c88c92c6ee1a03e90180cd3 — matches; both files OK |
| origin/main | ef605cce7db6c80c5b8efa9a440f0e07c9ed0c01 — current, matches base |
| Box paths in the two docs | node tools/checks/box-paths.ts: PASS; raw search: 0 hits |

ef605cce is the commit that added the v6.1 docs, and both docs on main are byte-identical to art-refresh-docs-v2/.

**Recomputed diff:** plan +31 −6, checklist +39 −6, total +70 −12. EA's foliage-docs-v3.diff (sha256 ffbac16a751c9525c1b1886a4cabf7af95e1adf6685af551d8d8a6470b09d75b) has exactly the same added and removed lines per file, and `git apply --check` succeeds.

## 2. Docs amendment (foliage-docs-v3/)

**Order, count and AR-1c.** Phase 1c.4 remains 18 slices: plan lines 28–45 and checklist lines 7–24. Both docs say 18 in their status lines, and plan lines 7, 9 and 84 and checklist line 5 agree. FOL-R7 states that Phase 1c.4 stays at 18 slices.

Phase 1c.5 (plan lines 51–59, checklist lines 28–36) is in the same order in both: FO-1, FO-2, FO-3, FO-4, FO-5, FO-7a, FO-7b, FO-6, SB-2a. FO-5 goes decor, then trees, then optional crops, and crops do not block later slices. SB-2a now depends on FO-7b and FO-6 merged. Dependencies agree between the two docs and point to earlier slices.

The AR-1c wording fix is present in plan lines 41 and 74 and checklist lines 20, 54 and 78. It now says "full-fill redo (same 19×27 canvas as @1)", names the delivered `share/moss-crate-v2b/moss-crate@2.json`, and describes the inset version as the one "the CEO said looked downgraded". No "full-32" wording remains.

**Other changes.** The only other changes to existing lines are the version labels, the Phase 1c.5 headings and the SB-2a entries. The new ruling "Tile-filling props (CoS policy, extends ART-R4)" (plan line 77, checklist line 57) is attributed to CoS, not to the CEO. Existing visual checks and phone rows are unchanged.

**Rulings.** FOL-R1 through FOL-R7, DEC-R1 through DEC-R3, TREE-R1, TREE-R2, TALL-R1 and CROP-R1 are all labelled "EA ruling" in plan lines 78–93 and checklist lines 58–73. The new rulings are identical in both docs. None is presented as a CEO ruling. Plan lines 85 and 89 cite the CEO only as the source of the decor and tree requests, and the following EA rulings answer those requests. See note 4 for quote accuracy.

### Goldens, phone rows and visual checks

The planning docs use checklist gate entries rather than a field named "Done means". Each new slice has its own gate entry.

| Slice | Golden gate (checklist) | Performance gate | Visual check |
| --- | --- | --- | --- |
| FO-1 | 79, new keys absent | A2-1k gate or phone rows | checklist 79 |
| FO-2 | 80, new keys absent | A2-1k gate or phone rows | checklist 80 |
| FO-3 | 81, new keys absent; `leafCluster` byte-identical | A2-1k gate or phone rows | checklist 81 |
| FO-4 | 82, motion absent; demo map and existing maps unchanged | phone rows required, decor-dense map | checklist 82 |
| FO-5 | 83, each batch | locked phone rows if it places items on the demo map or changes play-stage pixels; FO-4 phone measurement must pass first | decor, each tree, and crops |
| FO-7a | 84, existing tilesets | incomplete; M1 | none separate from FO-7b; note 2 |
| FO-7b | 85, maps without the patch | phone rows required | unit standing in and walking into the patch |
| FO-6 | 86, as in FO-4 | phone rows if drawn play-stage pixels change | plan 58, checklist 86; note 1 |

The golden set includes v1 `moss-crate` `5c8bbaec…`, CRATE_32 `99ef690d…`, CRATE_48 `97047142…`, A2-1c lifted v2 == v1, `stone-lantern@1`, all 24 BG-1a fixture bakes, the seamless-noise assertions in `tests/art/a2-1g-seamless-tiles.test.ts`, and the existing cases in `tests/fixtures/recipe-parity/cases.json`.

FO-4, FO-5 and FO-7b write out the locked phone gate: portrait only; S21 Ultra Chrome and Red Magic 9 Pro Game Space stock-Browser WebView; p95 ≤ 8.3 ms, dropped ≤ 1%, probe p50 ≤ 2.0 ms, setup frames ≤ 8.0 ms; at most 1 rerun; Red Magic Chrome report-only. This matches `docs/maker/master-plan-2026-12-23.md` lines 33–38. FO-4 measures about 150 decor props and about 40 trees, and a batching slice must come before decor ships if p95 exceeds 8.3 ms.

### FO-7 sizes

FO-7a is about 280–380 lines, and FO-7b about 200–320, including tests. Both upper estimates are under 400, and both rows split if over 400; FO-7b splits into FO-7c. Plan line 9 keeps the target of ≤350. FO-7a's upper estimate is above that target, which the existing cap wording allows.

### DSK dependencies

| Open item | How the docs record it |
| --- | --- |
| CN-040 | FO-1 depends on CN-040 and the project-format update landing on main; FO-2 depends on CN-040; FO-3 depends on FO-2. CN-040 is not on main. |
| `objects[].motion` on recipe objects | FO-4 depends on DSK confirming it is valid today, or on CN-040 landing (plan lines 54 and 87). `tools/play-stage/recipe-objects.ts` currently does not pass motion through. |
| Tall-grass terrain id | FO-7b depends on a DSK ruling on the terrain id. TALL-R1 marks it "needs DSK ruling/CN". |
| Tile conversion | FO-7a depends on DSK confirmation of the frozen-asset conversion. The fallback to ordinary tileset art must be recorded. |

All four are dependencies, not assumptions.

### Build law

- **One clock and one rAF:** DEC-R2 (plan line 87) keeps one frame loop and one redraw check under Law 19 of `BUILD_GUIDE.md` line 49, and uses the existing due-time path. Checklist lines 82 and 85 repeat this for FO-4 and FO-7b.
- **UNIT and TILE:** decor and trees remain ordinary map objects. FO-7b exposes tall grass through one terrain id on the TILE pipe and adds no hiding, slowing or encounter rule to core.
- **Own entry/pack and scope:** no new entry point or pack is introduced. FO-7a produces an ordinary frozen tileset asset. FOL-R5 limits new macros to guide text, and fields such as farming rules stay out. No scope creep found.
- **Touch targets:** FO-6 requires controls of at least 44×44 at 390×844 and 360×800 (plan line 58, checklist lines 35 and 86).
- **Law 13:** recipe object bakes and sway reuse the existing bounded motion cache, `BAKE_BUDGET` = 32 MB, with `PLANS_MAX` = 1024 (`src/runtime/render/world-motion.ts` lines 8 and 27). FO-7a bakes a frozen asset at authoring time, and checklist line 84 requires its caches to stay within existing bounds. FO-4 and FO-7b repeat the motion budget.

### Drift against ef605cce

| Name | Code at ef605cce | Result |
| --- | --- | --- |
| `motion.sway` | `src/runtime/render/motion.ts` line 5; line 43 builds 4 poses; `docs/maker/data/project-format.md` lines 455 and 1037 | exists |
| `leafCluster` | `src/art/recipe-finish.ts` line 12; `src/types/art-recipe-v2-grammar.ts` line 16; pins in `tests/art/a1-1e-shade-modes.test.ts` and `tests/art/a2-1c-finish.test.ts` | exists |
| `aboveUnits` | `src/runtime/scene/world-scene.ts` lines 5 and 43 | exists |
| `fillRatio` | `src/art/recipe-lint.ts` line 350 | exists |
| `tile` lint kind | `RecipeLintKind`, `src/art/recipe-lint.ts` line 16, has no `tile` | marked new (FOL-R1) |
| ops-wrap key, `clump`, new leaf texture | not present | marked new; DSK names the wrap key and texture |
| `bakeAutotile`, `tileProps[].logic`, `MakerCommand` | `src/art/autotile.ts` line 139; `src/editor/stage/retile.ts` lines 8–10; `tools/maker/commands.ts` line 2 | exist |
| Terrain loading | `tools/play-stage/project.ts` lines 90 and 116 load default terrain; `src/core/grid/grid.ts` line 45 warns `unknownTerrain` | matches |
| 1024 object cap | `src/project/read/limits.ts` line 6 | matches (default limit) |
| recipe→tile-layer path | `docs/maker/data/project-format.md` line 1458: maps do not reference `art-autotile` | correctly described as missing |

UX's grass fixture lints at 64 as `prop`, with `edgeClip`, `fillRatio` and `contrastSpan` warnings, as FO-1 says. Every repository file and shared fixture referenced by the new rows exists. The merged ticks A4-1 through SB-1b (PR #239–#243) match main.

## Notes (non-blocking)

1. **Visual evidence.** FO-6 (plan line 58, checklist line 86), FO-4 (checklist line 82) and FO-7b (plan line 57, checklist line 85) require visual checks at 390×844 and 360×800, but none names the evidence. Each kit should require decoded pixels, DOM bounding boxes and screenshots, especially for the FO-6 brush.
2. **FO-7a visual check.** FO-7a has no visual check of its own; the tall-grass visual check is in FO-7b after it. Adding a decoded-pixel check of the converted tileset to checklist line 84 would catch transparency errors earlier.
3. **FO-6 performance fallback.** Plan line 58 and checklist line 86 say that if the brush does not change drawn play-stage pixels, the kit shows only that demo-map bakes are byte-identical. If the FO-6 kit edits `src/art`, it should use the full A2-1k gate. The FO-1 to FO-3 alternative "or phone rows" should also use the locked phone values.
4. **CEO quotes.** The meaning is preserved, but two quotes were edited:
   - Plan line 85 and checklist line 65 quote "not only plants but also swaying/waving grass, mushrooms, rocks etc, like these references, so that all the attention isn't just on the floor". The CEO wrote: "The tree is better. And UX is correct about the grass; not only plants but also swaying/waving grass, mushrooms, rocks etc etc like these references so that all the attention isnt just on the floor".
   - Plan line 89 and checklist line 69 quote "Variety of trees too; some pine, sakura, oak, etc." The CEO wrote: "Varity of trees too; some pine, sakura, oak, etc etc".
   Restore the exact text or paraphrase without quotation marks.
5. **FO-7b plan row.** Plan line 57 does not itself state the golden requirement. Checklist line 85 does, and is the closing gate; repeating it in the plan row would make the two consistent.
6. **Scatter size.** FO-6 does not state a maximum number of objects per brush stroke. The kit should bound each stroke by the existing map object limit.
7. **Wording.** FO-1 depends on "CN-040 plus the project-format bump", while checklist line 88 requires zero schema bumps. Clarify in the FO-1 kit that this means a project-format document revision for additive keys. Plan lines 41 and 74 and checklist lines 20 and 54 have doubled parentheses. Both status lines still name base 1b798218 and FLOOR 1765; current main is ef605cce with FLOOR 1769.

## Summary

- **Docs: NEEDS REWORK.** Give FO-7a the full A2-1k gate or require phone rows. The 18-slice count, AR-1c wording, golden gates, locked phone rows, DSK dependencies, FO-7 sizes and EA attributions otherwise check out.
