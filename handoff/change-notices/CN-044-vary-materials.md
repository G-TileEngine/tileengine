# CN-044: `art-recipe` v2 `vary.materials` for Roll 4 slot remapping (format only)

Filed by: Data & Save Format Keeper, 2027-01-01 London. Asked by Chief Of Staff (EA ruling `PPL-R4`, Phase 1c.5 slice `P-2`; base `main` `8d89ed07`, project-format `r51` after CN-039a).
Number: **CN-044**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-041` is `motion` scroll/flicker; `CN-042` is stage `weather`; `CN-043` is recipe `clips`.
Kind: format only, additive, optional, inside `art-recipe` `formatVersion: 2`. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, `stage` **v2**, `art-recipe` stays `formatVersion: 2`. Still 6 hard errors (H1–H6).

**Explicit supersession:** this CN **supersedes** `docs/maker/roll4-vary-rulings.md` §2 ("Colour nudge: No `vary.materials`"). Per EA ruling `PPL-R4` (accepted by CoS), character recipes such as `hooded-mage@1` otherwise grow ~65% larger by duplicating body stamps behind `when`-gated `int` params. `roll4-vary-rulings.md` §1 (`vary.shift`) remains unchanged and in full force.

Doc: project-format **r52** (§6.10.1 `vary.materials`, §13), stacked on `r51` (see `cn-041-motion-scroll-flicker-v3/project-format.r52.patch`).

## 1. Why a CN, and how it resolves the earlier §2 objection

- **A CN is needed.** `vary.materials` adds an optional key inside `vary` on `art-recipe` v2 (`src/types/art-recipe-v2-grammar.ts:300-302`). Older v2 readers reject files using it with `recipeInvalid`: `bad vary` (H4), acceptable before release.
- **Per-placement without mutating the recipe.** The original objection in `roll4-vary-rulings.md` §2 was that picking a ramp would rewrite `doc.materials` and affect every placement. CN-044 avoids that completely: **`doc.materials` is never mutated.** Exactly like `vary.shift`, the slot-to-ramp remap is a **pure, deterministic function of `(doc, seed)`** computed at bake time (`deriveVaryMaterials(doc, seed)`). Picking a Roll 4 variant still saves only `{ seed, params }` on the placement; every bake with that `seed` reproduces the exact same ramp choices.

## 2. Key shape, named defaults (Law 12) and caps (Law 13)

Inside top-level `vary` on `art-recipe` v2:

```json
"vary": {
  "params": { "height": [0, 2] },
  "materials": {
    "robe": ["indigo_robe", "team_red", "shirt_green", "roof_slate"],
    "trim": ["gold", "steel", "straw"]
  },
  "shift": 1
}
```

- **Type:** `vary.materials?: Readonly<Record<string, readonly string[]>>`.
- **Absent or `{}`:** no material remapping; every `$slot` resolves directly to `doc.materials[slot]`. `NO_VARY_MATERIALS = {}` is the named default only for a document with no `materials` (Law 12).
- **Slot constraint:** every key `slot` MUST be declared in top-level `doc.materials`.
- **Choice constraint:** every value MUST be a non-empty array of valid palette ramp names present in `RECIPE_V2_RAMPS` (`src/types/art-recipe-v2-grammar.ts:6`). Duplicate ramp names in one list are permitted (allows weighted probabilities without a separate weight field).
- **Bounded caps (Law 13):**
  - Max slots in `vary.materials`: `MAX_SLOTS = 16` (`src/types/art-recipe-v2-grammar.ts:5` on `main` `8d89ed07`; bounded by `doc.materials`).
  - Max ramp choices per slot: `VARY_MAX_MATERIAL_CHOICES = 16`.

## 3. Seeding and PRNG draw order (100% compatible with `vary.params` and `vary.shift`)

At `seed === 0`, `deriveVaryMaterials(doc, seed)` returns `doc.materials` unchanged and draws nothing (EA ruling **P2-R1**). For every nonzero seed it is computed by `deriveVaryMaterials(doc, seed)` in `src/art/recipe-vary.ts`, using the exact same Mulberry32 stream and `varyDraw(u, min, max)` formula (`src/art/recipe-vary.ts:10-21`) as `rollVaryParams` and `deriveVaryShift`:

1. Start `mulberry32(seed)` (in Roll 4, `seed = variantSeed(canonicalHash, baseSeed, slot)`).
2. Advance once per `vary.params` key in lexicographically sorted order (`Object.keys(vary.params).sort()`), identical to `rollVaryParams` (`src/art/recipe-vary.ts:47-50`).
3. If `vary.shift` is an integer `> 0`, advance twice (`dx`, then `dy`), identical to `deriveVaryShift` (`src/art/recipe-vary.ts:59-61`).
4. **New:** for each key `slot` in `Object.keys(vary.materials).sort()`, draw once: `idx = varyDraw(next(), 0, choices.length - 1)`, and bind `$slot -> choices[idx]` for this bake only. The function returns a copy of `doc.materials` with those slots replaced.

### Resolution & step safety
- During bake (`src/art/recipe-v2-ops.ts:137` `resolveV2Mats` and `v2Material`), `$slot` resolves to `varyMats[slot] ?? doc.materials[slot]`.
- If a remapped ramp has fewer steps than the authored step index (e.g. swapping a 5-step ramp to 2-step `teal`), existing bake clamping (`Math.min(step, ramp.length - 1)`) applies cleanly with no crash and stays palette-locked.
- **Zero disruption to existing streams:** when `vary.materials` is absent, steps 1–3 draw the exact same sequence; even when `vary.materials` is added to a recipe that already has `vary.params` and `vary.shift`, `params` and `shift` draws are unaffected because `materials` draws last.
- **Seed 0 means the authored doc (EA ruling P2-R1).** This is one rule for preview, Sketchbook, Roll 4, runtime and export. An omitted bake seed is already normalized to `0` (`src/art/recipe-bake.ts:58`). Preview calls `deriveVaryMaterials` through the same `bakeRecipe` path that derives `vary.shift` (`src/art/recipe-bake.ts:88`); `bakeRecipeInspect` and `bakeRecipeSeamlessTile` also call `bakeRecipe`. At seed `0`, and whenever `vary.materials` is absent or empty, `deriveVaryMaterials` returns `doc.materials` itself, unchanged. There is no separate preview branch. `vary.shift` keeps its existing behaviour at seed 0.

## 4. Validator reasons (both `validateArtRecipe` and `readRecipeDoc`)

Shared via `src/types/art-recipe-v2-grammar.ts` (parity tested in `tests/fixtures/recipe-parity/cases.json`):

| Failure | Code | Exact reason string |
|---|---|---|
| `vary` has unknown key or `vary.materials` is not a plain object | `recipeInvalid` | `bad vary` |
| `Object.keys(vary.materials).length > 16` | `recipeOverBudget` | `vary materials exceeds 16` |
| `slot` not declared in `doc.materials`, value not non-empty array, or any choice not in `RECIPE_V2_RAMPS` | `recipeInvalid` | `bad vary material "<slot>"` |
| `choices.length > 16` | `recipeOverBudget` | `vary material "<slot>" exceeds 16` |

In a `formatVersion: 1` file, `vary` stays `unknown key`.

All codes and reasons in this table are registered in project-format §13 by r52.

## 5. Absence guarantee & prototype proof
- **Prototyped** on a scratch clone of `main` `8d89ed07` in `src/types/art-recipe-v2-grammar.ts`, `src/art/recipe-vary.ts` and `src/art/recipe-bake.ts`:
  - All 31 shipped and fixture art-recipes (`data/recipes/`, `data/templates/demo.tileproj/recipes/`, `tests/fixtures/bg-1a/`) baked and rolled 4 variants with **0 byte differences**.
  - Verified `rollVaryParams` and `deriveVaryShift` return identical outputs with or without `vary.materials` present.
  - Positive & negative parity verified across both `validateArtRecipe` and `readRecipeDoc` (`bad vary material "cloak"`, `bad vary material "robe"`, `vary material "robe" exceeds 16`).
  - `deriveVaryMaterials` is wired into `bakeRecipe`. A prototype test proves that seed `0` and an omitted seed return the authored materials and bake byte-identical pixels to the same authored doc without `vary.materials`, in both `bakeRecipe` and `bakeRecipeInspect`; a nonzero seed bakes the swapped ramp, and the stored doc is unchanged.
  - Measuring the `hooded-mage@1` size reduction and porting the prototype into the product belong to slice `P-2`.

## 6. EA ruling
- **P2-R1, ruled:** seed `0` means the authored doc, as one rule. Preview uses the same path as `deriveVaryShift`, and `deriveVaryMaterials` returns `doc.materials` unchanged at seed `0` (§3).

Verification: the combined prototype, portable harness and exact commands are in `cn-041-motion-scroll-flicker-v3/` (`prototype.patch`, `verify-bakes.mts`, `verification.md`).
