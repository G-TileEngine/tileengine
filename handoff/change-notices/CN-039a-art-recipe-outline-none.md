# CN-039a: addendum to CN-039, `art-recipe` v2 `finish.outline: "none"` (format only)

Filed by: Data & Save Format Keeper, 2027-01-01 London. Asked by Engine Architect (Phase 1c.4 slice `A2-1m`; base `main` `24354d43b17dc05b8d4a49811a8ae9d8aaf1d7f4`).
Source rulings: Engine Architect `PPL-R7` and `PPL-R13` (`docs/maker/phase-1c4-slice-plan.md`, notes 44 and 53), and the people-port study. A port that keeps its own outer outline must be able to turn off the engine's outer ring at the recipe level.
Number: **CN-039a**, an addendum to `handoff/change-notices/CN-039-art-recipe-edges-holes.md`. CN-039 is otherwise unchanged.
Kind: format only, additive, optional, inside `art-recipe` `formatVersion: 2`. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, `stage` **v2**, `behaviour-setup` **v3**, and `art-recipe` stays `formatVersion: 2`. Old projects, all v1 recipes and all existing v2 recipes load unchanged and bake byte-identical pixels.
Lands with: **`A2-1m`**, the Phase 1c.4 slice that implements CN-039. This is recipe-level, so no other slice owns it. If `A2-1m` is split under the existing split rule, it lands with **`A2-1m1`** (outline/sel-out opt-outs); `A2-1m2` remains holes. On `24354d43`, neither CN-039 nor this addendum is implemented yet.

Doc: project-format **r51** (§6.10.1), staged with this CN, against **r50** on `24354d43`.

## 1. Why a CN, and why no version bump

- **A CN is needed.** The change adds a new allowed value to a stored key of `art-recipe` v2 documents. Widening a stored enum is a format change even when the value is optional.
- **No version bump.** An absent key means exactly today's behaviour. No existing value changes meaning or default. A v2 file that does not use `"none"` is valid before and after this addendum, with the same pixels. `formatVersion` stays `2`.
- **Older v2 readers reject files that use `"none"`.** A reader built before this addendum reports `recipeInvalid`, reason `bad finish`, exactly as verified on `24354d43` with both readers. This is the existing H4 "art can't be produced" outcome, never a silent misread or a rewrite. It is acceptable before release on the same terms as CN-039 §1.
- v1 files: `finish` stays a v2-only key. A `formatVersion: 1` file with any `finish`, including `"finish": { "outline": "none" }`, is rejected by its v1 path as `recipeInvalid`, reason `unknown key`, exactly as today.

## 2. Key and default

| Key | Where | Type | Absent / default | Meaning |
|---|---|---|---|---|
| `finish.outline?` | doc-level, **inside** `finish` | `"tinted"` \| `"ink"` \| `"none"` | `FINISH_DEFAULTS.outline` = `"tinted"` | `"none"`: the engine draws no outer outline ring for the whole sprite. |

```json
{ "finish": { "selout": false, "outline": "none" } }
```

- **Inside `finish`.** It is a third value of the existing key. No new key is added, beside `finish` or inside it. Per-op `outline` (CN-039) remains a separate boolean.
- **Named default (Law 12).** The default is already named: `FINISH_DEFAULTS.outline` in `src/art/recipe-finish.ts`, value `"tinted"`. `finishV2` reads `fin?.["outline"] ?? F.outline`. Keep that one constant; do not add a second default constant.
- When `finish` is present and `outline` is absent (`finish: {}` included), or when a v2 document has no `finish` but has a per-op shade mode, `finishV2` draws the tinted ring.
- When a v2 document has no `finish` and no per-op shade mode, and for every v1 recipe, `bakeRecipe` uses `colourise` (`src/art/sprite.ts`), which draws the same tinted ring from `outlineOf`. v1 cannot set `finish`.
- Explicit `"tinted"` is valid and equal to absent. Neither reader inserts the default into the stored file.
- `finish: { "outline": "none" }` with no other `finish` key is valid; the v2 finish runs with sel-out, AO and dither off, as for any `finish`.

## 3. Validation (shared grammar `src/types/art-recipe-v2-grammar.ts`, both readers)

Both readers, `readRecipeDoc` (`src/project/read/recipe.ts`) and `validateArtRecipe` (`src/art/recipe-validate.ts`), call `checkRecipeV2` for v2 documents, so they report the same reasons. Each also has its own frozen v1 path. Every rejection below has code `recipeInvalid`.

| Input | Today (`24354d43`), both readers | After this addendum, both readers |
|---|---|---|
| v2 `finish.outline`: `"tinted"` or `"ink"`, or `outline` absent | valid | valid |
| v2 `finish.outline`: `"none"` | `bad finish` | valid |
| v2 `finish.outline`: any other value (`"None"`, `"NONE"`, `"none "`, `""`, `"off"`, `"Ink"`, `false`, `true`, `0`, `1`, `null`, `[]`, `["none"]`, `{}`) | `bad finish` | `bad finish` |
| v2 `finish` not an object (`null`, `[]`, `"none"`, `false`), or an unknown `finish` key (e.g. `noOutline`) | `bad finish` | `bad finish` |
| v2 top-level `outline` beside `finish` | `unknown key` | `unknown key` |
| v1 `finish`, with `outline` `"tinted"`, `"ink"`, `"none"`, `false` or `null` | `unknown key` | `unknown key` |
| v2 with `"none"` and a CN-039 per-op `outline` or `selout` that is not a boolean, or on `carve` or `base` | not implemented yet | unchanged from CN-039: `op[i] bad outline`, `op[i] bad selout`, `op[i] unknown key` |
| v2 with `"none"` and an invalid `finish.holes` | not implemented yet | unchanged from CN-039: `bad finish holes` |

No new rejection reason and no new message. Matching is exact and case-sensitive. Severity unchanged: **H4** in a selected stage's closure, **Warning** when unused. Still exactly six hard errors H1–H6. Prototype check: every implemented row above gave the listed result from both readers, before and after (60 reader checks each time).

## 4. Semantics

- Terms are those of CN-039 §4.1. **Authored pixel**: a pixel whose material is not null after all ops ran. **Outline ring**: the generated pixels in `outlineOf` (`src/art/sprite.ts`), one 4-connected pixel around authored pixels.
- **`"none"` removes the whole generated ring.** After dither, `finishV2` skips the outer-outline pass. Every non-authored pixel is transparent, RGBA `[0, 0, 0, 0]`, around the outside and inside enclosed holes.
- **Authored pixels are unchanged.** Compared with the same document whose `finish` has `outline` absent, `"tinted"` or `"ink"`, every authored pixel keeps its RGBA. This includes the top/left rim of auto-shaded pixels. Do not implement `"none"` through the sprite `nolin` flag (CN-039 §4.2).
- **Authored dark pixels stay.** A dark outline that the author painted with ops (for example a ported character's own outline) is an authored pixel and is kept, even when its colour equals the ink or a tinted outline colour.
- The value applies to the whole sprite, including `mirrorX` copies and pixels from a `base` op.
- The finish order is unchanged: ops → sel-out → AO → dither → outer outline.

### 4.1 Interactions

- **CN-039 per-op `outline?`:** with `finish.outline: "none"`, the recipe-level value wins. Per-op `outline: true`, `outline: false` and absent per-op `outline` all produce the same pixels: no generated ring. This includes CN-040 `clump`. The per-op value is still validated and stored as written. No lint message is added. Changing `finish.outline` back to `"tinted"` or `"ink"` makes the stored per-op values apply again.
- **`finish.selout`, `finish.ao` and per-op `selout?`:** unchanged. Sel-out and contact AO run before the outer outline and only darken authored pixels; per-op `selout: false` still exempts its pixels from both. `finish.dither` and per-op shade modes are unchanged too. For a verbatim port, also leave sel-out, AO and dither off.
- **`finish.holes`:** with `"none"`, absent, `"fill"` and `"open"` all leave every non-authored pixel transparent, so all three produce the same pixels. `finish.holes` is still validated. Authored pixels still bound holes.
- **Tiles:** applies to `bakeRecipe`, including the `baked` result of `bakeRecipeSeamlessTile`. Under CN-040 `tile.wrap: "ops"`, `"none"` also draws no ring across tile edges; sel-out, AO and the auto-shade rim still wrap. The separate seamless tile image is torus noise with no outline ring, so it is unchanged; `tile.seamless` keeps its meaning.
- **Foot, shadow and other metadata:** `foot`, `k`, canvas size, `shadow` (authored or `"auto"`) and sockets are unchanged. Auto shadow is computed from the authored material grid (`src/art/recipe-bake.ts`), and shadows are separate data, not part of the RGBA. The sway default for recipe objects still uses the baked `foot[1]`. `bakeRecipeNormalMap` already drops the finish and the outer-outline pixels, so its result is unchanged.
- `bakeRecipeInspect` returns the same pixels as `bakeRecipe`. Removed ring pixels have owner `-1`, like any transparent pixel.

## 5. Lint and Art Health interaction

No lint or Art Health rule, threshold, severity or message changes. The existing checks run on the resulting pixels, and Roll 4 keeps the same readability-gate rule as lint.

- **`paletteCount` and `uniqueColors`:** both count the distinct colours of all opaque pixels in the final image, generated outline included. With `"none"`, only authored pixels are counted. A colour used only by the removed ring is no longer counted; a colour that authored pixels also use is still counted once. The Art Health limit (default 16) is unchanged.
- **`outlineDoubles`:** always **0** with `"none"`, because it counts only opaque generated pixels (opaque with no owner). An authored double outline is not a generated pixel, as today.
- **`edgeClip` (recipe lint):** unchanged value. It counts authored pixels on the canvas border. Its warning still reads `outline will clip`; with `"none"` there is no outline to clip, but the authored art is still at the border. **Art Health `edgeClip`** (opt-in) counts every opaque border pixel, so it can drop when a removed ring was on the border.
- **`floatIslands`, `fillRatio`, `footGap`, `contrastSpan`:** unchanged, because they use authored pixels.
- **`paletteLock`:** no change to the rule. Authored pixels are still checked against ramp colours.
- **1× gate (`readability1x`), lint and Roll 4:** the gate runs in exactly the same cases; `"none"` does not skip it or exempt a recipe. Face, eye and weapon pixels are still the non-outline pixels of the silhouette. The silhouette box covers all opaque pixels, so it can shrink by one pixel on each side, which can move the fallback head and side boxes. The `speckle` test ignores generated outline neighbours: an authored pixel now next to transparency is not helped by the removed ring. Weapon separation also considers only opaque neighbours. The result can therefore change. Authors fix the art or keep an outline.
- **`bgContrast`:** measures the opaque pixels next to a transparent pixel, so with `"none"` it measures the authored boundary and can warn more often.
- **`frameJitter`:** the foot part is unchanged; the centroid is over all opaque pixels and is recomputed without the ring.
- **`tileSeam`:** unchanged because it reads the separate seamless tile image. **`vfxGroundShadow`:** unchanged because it reads the stored `shadow`.
- **Art Health `outlineTint`:** the boundary becomes the authored pixels next to transparency. If more than the existing share (default 0.4) of them are bright (luma ≥ 60), it still warns `Silhouette outline is too bright.` This warning is advisory.
- **Art Health `footRow`** (opt-in): uses the lowest opaque row, which can move up when the ring below the sprite is removed. **`emptySprite`** and **`orphanNoise`**: unchanged values, since an empty authored sprite never had a ring and orphans are authored pixels. Opaque-pixel, coverage, coverage-bounds, luma and hot-core metrics and checks are recomputed from the remaining pixels.

## 6. Evidence (throwaway prototype on `24354d43`, never committed)

- Pelican `pelican-bike@1` (36×32, original `finish.outline: "ink"`): **205** outline pixels removed, **0** of 334 authored pixels changed. The wheels become open rings because their enclosed holes are also free of generated outline. Foot `[18, 27]` and the auto shadow are unchanged.
- Pelican colours: **20** with absent or `"tinted"` outline, **16** with `"ink"`, **15** with `"none"`. The tinted pelican's `paletteCount` warning is gone with `"none"`.
- Pelican lint: score 100 with `"ink"` or `"tinted"`, 75 with `"none"`, because the 1× gate fails with `speckle` (2 speckles, maximum 1). Face and weapon checks themselves still pass. Art Health adds the advisory `outlineTint` warning. `outlineDoubles` stays 0.
- The five people-study recipes checked lose only their generated ring; their main lint scores do not change.
- **Absence guarantee:** absent, `"tinted"` and `"ink"` keep every golden byte-identical. The CN-040 set of **128/128** recorded golden and parity results is byte-identical to `24354d43`: moss-crate v1 at 32/48 (2), A2-1c lifts (10), stone-lantern (1), BG-1a (24), CRATE_32/48 (2), a2-1g seamless and non-seamless bakes (24), and parity cases (65). A further **84/84** bakes, 28 v2 recipes each baked with absent, `"tinted"` and `"ink"`, are byte-identical including foot, shadow and warnings.
- Full `npm test` on the prototype tree: **1806/1806 pass, 0 fail**. `tsc --noEmit` passes. The prototype is not a deliverable.

## 7. Laws and pins

- **Law 10:** readers never rewrite a stored recipe. A bad value is rejected with the reasons in §3, never dropped or coerced. Defaults are never written back.
- **Law 12:** the default is the existing named `FINISH_DEFAULTS.outline` (`"tinted"`).
- **Law 13:** no new caps; skipping the ring is bounded by the existing canvas limits.
- `src/types/core-types.ts` stays frozen at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`.
- Parity: the `A2-1m` slice (or `A2-1m1`) adds cases for the §3 rows to `tests/fixtures/recipe-parity/cases.json`, run against both readers, plus bake tests for `"none"` with per-op `outline` true and false, sel-out, AO and both `finish.holes` values.
