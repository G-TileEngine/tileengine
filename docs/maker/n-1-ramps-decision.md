# N-1 Decision Memo: Neon, Night and People Port Palette Ramps (38 -> 45)

Filed by: Data & Save Format Keeper, 2027-01-01 London. Asked by Chief Of Staff (EA rulings `NEON-R1`, `PPL-R6`; base `main` `8d89ed07`, project-format `r51` after CN-039a).
Applies to: Phase 1c.5 slice `N-1` (`src/art/palette.json`, `tools/art-bake/palette.json`, `src/types/art-recipe-v2-grammar.ts`, `tests/art/re1a-bake-core.test.ts`).
Status: **Structure and indices only are locked**: ramp names, step counts, index order 38–44, and the strict luma monotonicity rule. All stop hex colours for the seven new ramps are **proposed, pending UX sign-off (taste calls stay with UX/CEO per EA N1-R1)**.

## 1. Vehicle decision: project-format revision (r52), no standalone CN number required

### Why N-1 IS format-visible
1. **Closed ramp enum in both recipe readers.** `src/types/art-recipe-v2-grammar.ts:6` hardcodes `RECIPE_V2_RAMPS` (38 entries). Both `validateArtRecipe` (`src/art/recipe-validate.ts:2,115`) and `readRecipeDoc` (`src/project/read/recipe.ts:107`) check `doc.materials`, `params[k].default` (for `type: "ramp"`), and op `mat` values against `RECIPE_V2_RAMPS` (v2) or `PALETTE.ramps` (`src/art/palette.ts:19`, v1).
2. **Older readers reject new ramp names.** Any reader built before `N-1` rejects a recipe that references `neon_cyan`, `neon_magenta`, `neon_amber`, `neon_lime`, `asphalt_night`, `indigo_robe`, or `teal` with `recipeInvalid`: `unknown ramp "<name>"` (H4).
3. **Precedent in repo history.**
   - Earlier art-bake palette additions (`steel8`, `chimney`, commit `5a371ec7`, `handoff/dsk-rulings/2026-11-28-art1-palette-addendum.md`) were bake-tool-only because `art-recipe` did not exist yet; that addendum established two strict invariants still enforced today: strict increasing Rec.709 integer luma (`round(0.2126*R + 0.7152*G + 0.0722*B)`) per step, and no pure `#000000` or `#ffffff`.
   - Effect ramps (`fire`, `frost`, `holy`, `venom`) were recorded as CN-019 in `docs/maker/data/project-format.md` r37 (§6.2.5) because they added named keys to a format-visible palette table.

### Minimal correct vehicle
- **Recommended vehicle:** a **`project-format.md` revision (`r52`, §6.10.1)** documenting the 7 additive ramps (38 -> 45) alongside this N-1 decision memo and its structurally locked ramp table.
- **Ruled (EA N1-R1): no CN is needed.** Project-format r52 §6.10.1 is enough, and **CN-045 stays free**. N-1 adds no new document key, no new op kind, no new cap, no new validator message, and no `core-types.ts` change (`897d51db` stays byte-pinned; `tools/art-bake/body.ts` stays `4977e22c`).
- **No version bump, no migration:** `tile-project` stays **v6**, `map` stays **v5**, `stage` stays **v2**, `art-recipe` stays `formatVersion: 2`. Still 6 hard errors (H1–H6).

## 2. Ramp structure and indices (locked), with proposed colours (7 additive ramps, indices 38–44)

All 38 existing ramps (`grass` .. `chimney`, indices 0–37) stay **byte-identical** in key order and hex values in both `src/art/palette.json` (minified single-line JSON) and `tools/art-bake/palette.json` (2-space pretty JSON). The 7 new ramps are **appended immediately after `chimney`** in the exact order below, and appended in the same order to `RECIPE_V2_RAMPS` in `src/types/art-recipe-v2-grammar.ts:6`.

All indices are **0-based** (`Object.keys(ramps)` position). On `main` `8d89ed07`, `src/art/palette.json`, `tools/art-bake/palette.json` and `RECIPE_V2_RAMPS` each have exactly **38** ramps in the same order: index `0` is `grass`, index `36` is `steel8`, and index `37` is `chimney`. **Index 38 does not exist yet**; none of the three lists has a 39th ramp. After N-1, index `38` is `neon_cyan` and the seven new ramps occupy indices **38–44**, for **45** ramps in total (indices 0–44).

Locked columns: Index, Ramp name and Steps. Every new ramp must also satisfy strict increasing Rec.709 integer luma (`round(0.2126*R + 0.7152*G + 0.0722*B)`). The stop hex colours are **proposed, pending UX sign-off (taste calls stay with UX/CEO per EA N1-R1)**; the luma values below describe only these proposed colours and must be rechecked if the colours change.

| Index (0-based) | Ramp name | Steps | Proposed hex stops (dark -> light) | Rec.709 integer luma of proposed stops | Source |
|---:|---|---:|---|---|---|
| 38 | `neon_cyan` | 5 | `#0b2238`, `#125070`, `#1ea8c8`, `#48f4ff`, `#e8fdff` | 31 < 69 < 141 < 208 < 249 | `#48f4ff` Arbiter V2-B visor (`share/people-study-v2/colour-map.md`, `arbiter-visor-check.md`); `#e8fdff` Mage orb near-white core (`colour-map.md`); dark halo & mid stops per `share/neon-study/gaps.md` #1 & `technique.md` §1 |
| 39 | `neon_magenta` | 5 | `#2c0a2a`, `#661258`, `#b81e8c`, `#ff2ec4`, `#ffd6f4` | 20 < 41 < 71 < 101 < 225 | `#ff2ec4` hot magenta tube (`share/neon-study/friction.md` §1); 2 dark halo stops + mid + near-white core per `technique.md` §1 |
| 40 | `neon_amber` | 5 | `#2e1406`, `#6a2e0c`, `#b85c14`, `#ff9e24`, `#fff0c4` | 25 < 56 < 106 < 170 < 240 | 2 dark halo stops + mid + electric amber tube + near-white core per `share/neon-study/gaps.md` #1 & `technique.md` §1 |
| 41 | `neon_lime` | 5 | `#0e2810`, `#1e5a1e`, `#46a828`, `#88f438`, `#e8ffc4` | 33 < 73 < 138 < 207 < 246 | 2 dark halo stops + mid + electric lime tube + near-white core per `share/neon-study/gaps.md` #1 & `technique.md` §1 |
| 42 | `asphalt_night` | 6 | `#12141e`, `#1c2030`, `#282e42`, `#384058`, `#4c5670`, `#687490` | 20 < 32 < 46 < 64 < 86 < 115 | Cool low-contrast night asphalt/puddle/facade base per `share/neon-study/technique.md` §2 |
| 43 | `indigo_robe` | 5 | `#2a2158`, `#372a6c`, `#3a2c70`, `#3d2f7a`, `#4a3a8f` | 39 < 50 < 52 < 55 < 68 | From people-study-v2 `colour-map.md` (Hooded Mage robe) |
| 44 | `teal` | 2 | `#33504a`, `#44685f` | 73 < 96 | From people-study-v2 `colour-map.md` (Dual-Blade Rogue tunic) |

### Invariants checked
- **Strict Rec.709 dark-to-light luma:** all 45 ramps (38 existing + 7 new) pass `luma[i] > luma[i-1]` with 0 failures (`handoff/dsk-rulings/2026-11-28-art1-palette-addendum.md` §A1).
- **No pure black or pure white:** none of the 33 new hex stops is `#000000` or `#ffffff`.
- **Step count bounds:** all 7 ramps have 2–6 steps (within `art-recipe` v2 stamp digit range `0..8`, max 9 steps).
- **`outlineBy` and `bias`:** unchanged; new ramps use the default tinted outline mix (`PALETTE.outline`) when `finish.outline` is `"tinted"`.
- **Test update required in N-1:** `tests/art/re1a-bake-core.test.ts`, `tests/tools/art1a-bake.test.ts`, `tests/tools/art1b1-shade-core.test.ts` and `tests/tools/sb-1b2b-palette-part-b.test.ts` ramp-count assertions update from `38` to `45`, and both `src/art/palette.json` and `tools/art-bake/palette.json` must parse to deep-equal objects while keeping each file's existing formatting.

## 3. Absence guarantee & prototype proof
- When a recipe does not name any of the 7 new ramps, every existing golden bakes **byte-identically**.
- **Prototyped** on a scratch clone of `main` `8d89ed07`: all 7 ramps added to both `palette.json` files and `RECIPE_V2_RAMPS`. All 31 shipped and fixture art-recipes (`data/recipes/`, `data/templates/demo.tileproj/recipes/`, `tests/fixtures/bg-1a/`) baked and rolled 4 variants with **0 byte differences**; both `palette.json` files and `RECIPE_V2_RAMPS` verified to have 45 ramps, with `chimney` at index 37 and the new ramps at indices 38–44; all 7 new ramps accepted by both `validateArtRecipe` and `readRecipeDoc`.

## 4. EA ruling and UX sign-off
- **N1-R1, ruled:** no CN; r52 §6.10.1 records N-1, and CN-045 stays free. EA confirmed the structure only.
- The hue and saturation of the neon ramps await UX sign-off. The stop hex colours of all seven ramps remain proposed, pending UX sign-off (taste calls stay with UX/CEO per EA N1-R1).

Verification: the combined prototype, portable harness and exact commands are in `cn-041-motion-scroll-flicker-v3/` (`prototype.patch`, `verify-bakes.mts`, `verification.md`). The prototype's N-1 colours use the proposed values.
