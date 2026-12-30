# CN-039: `art-recipe` v2 per-op `outline` / `selout` and `finish.holes` (format only)

Filed by: Data & Save Format Keeper, 2026-12-30 London. Asked by Engine Architect (Phase 1c.4 slice `A2-1m`, CEO-approved 2026-12-30 21:56 "lets include the fixes"; base `1b798218`, verified on `main` `d11e0a5f`).
Source rulings: Engine Architect `A2-1m` proposal (per-op outline/sel-out exemption, doc-level hole opening, no new SDF kind, no `stroke` role), the UX pelican-on-bike bake (`pelican-bike@1`, v2, 36×32), and the BG-1a amendment v2 lint definitions (`outlineDoubles` A9, `edgeClip`/`floatIslands` A4/A10, `paletteLock`).
Number: **CN-039**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-037` is `art-recipe` v2; `CN-038` is the Wave 1–2 auxiliary art formats.
Kind: format only, additive, optional, inside `art-recipe` `formatVersion: 2`. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, `stage` **v2**, `behaviour-setup` **v3**, and `art-recipe` stays `formatVersion: 2`. Old projects, all v1 recipes and all existing v2 recipes load unchanged and bake byte-identical pixels.

Doc: project-format **r49** (§6.10.1), staged with this CN.

## 1. Why a CN, and why no version bump

- **A CN is needed.** The change adds new stored keys to `art-recipe` v2 documents: two per-op keys and one `finish` key. New stored keys are a format change even when they are optional.
- **No version bump.** Every key is optional, and an absent key means exactly today's behaviour. No existing key changes meaning, type or default. A v2 file that does not use the new keys is valid before and after this CN, with the same pixels. `formatVersion` stays `2`.
- **Older v2 readers reject files that use the new keys.** A reader built before this CN does not know the keys, so it reports `recipeInvalid`: `op[i] unknown key` for a per-op key, `bad finish` for `finish.holes`. Verified on `d11e0a5f`: the CN-039 pelican variant is rejected by both readers with `bad finish`, and a variant with only `outline: false` on `ops[4]` is rejected with `op[4] unknown key`. This is acceptable before release: `art-recipe` v2 is unreleased, recipes are pinned by `<id>@<version>` inside one project, and the rejection is the existing H4 "art can't be produced" outcome, never a silent misread or a rewrite. It would not be acceptable after release; from release on, any further key needs the normal CN review, and a change of meaning would need `formatVersion: 3`.
- v1 files: the new keys in a `formatVersion: 1` file stay unknown keys → `recipeInvalid` (`op[i] unknown key` on an op, `unknown key` at the top level), exactly as today.

## 2. Keys, ops, defaults

| Key | Where | Type | Absent / default | Meaning |
|---|---|---|---|---|
| `outline?` | per op, on `put`, `rect`, `ellipse`, `stamp`, `place`, `shape` | boolean | `true` | `false`: pixels this op owns at outline time do not seed the outer outline ring. |
| `selout?` | per op, on the same six ops | boolean | `true` | `false`: pixels this op owns are not darkened by the `finish.selout` pass or the `finish.ao` pass. |
| `finish.holes?` | doc-level, inside `finish` | `"fill"` \| `"open"` | `"fill"` | `"open"`: the outline ring is not drawn inside enclosed holes (§4). |

- **Flat keys, not a nested `edges: { outline, selout }`.** Two flat booleans match the existing flat per-op style (`tone`, `role`, `part`) and add no container object. A nested `edges` is an unknown key.
- **Which ops.** All six painting ops of a v2 document, not only `shape`. `rect`, `ellipse`, `put`, `stamp` and `place` paint pixels that seed the ring in the same way (every recipe write sets the outline seed today), so leaving them out would make the same visual fix impossible for a thin `rect` or `stamp`. `shape` is the op the pelican uses.
- **Not on `carve`.** `carve` removes pixels and owns none afterwards, so a per-pixel flag on it has nothing to attach to. Enclosed areas a carve leaves behind are handled by `finish.holes`. `outline` or `selout` on `carve` → `op[i] unknown key`.
- **Not on `base`.** `base` is the `ops[0]`-only built-in sprite, which carries its own `nolin` data. `outline` or `selout` on `base` → `op[i] unknown key`.
- **Names do not collide.** Per-op `outline` (boolean) and `finish.outline` (`"tinted"` \| `"ink"`) are different keys in different objects. Per-op `selout` (boolean, default `true`) and `finish.selout` (boolean, default `false`) likewise: `finish.selout` turns the pass on for the sprite; per-op `selout: false` exempts one op's pixels from it.
- Explicit `true` (per-op) and explicit `"fill"` are valid and equal to absent.
- No new SDF tree kind, no `stroke` role, no document-level per-part list. One source of truth: the flag lives on the op that paints the pixels.

## 3. Validation (shared grammar `src/types/art-recipe-v2-grammar.ts`, both readers)

Both readers, `readRecipeDoc` (`src/project/read/recipe.ts`) and `validateArtRecipe` (`src/art/recipe-validate.ts`), call `checkRecipeV2`, so they report the same reasons. Order per op: op kind, then unknown keys, then the new type checks, then the existing checks.

| Input | Result |
|---|---|
| `outline` or `selout` present and not a boolean (`"no"`, `0`, `1`, `null`, `[]`), on a painting op | `recipeInvalid`, reason `op[i] bad outline` / `op[i] bad selout` |
| `outline` or `selout` on `carve` or `base` | `recipeInvalid`, reason `op[i] unknown key` |
| nested `edges` on any op | `recipeInvalid`, reason `op[i] unknown key` |
| `finish.holes` present and not `"fill"` or `"open"` (`"Open"`, `"closed"`, `true`, `1`, `null`) | `recipeInvalid`, reason `bad finish holes` |
| `finish` not an object, or any other unknown `finish` key (e.g. `hole`) | `recipeInvalid`, reason `bad finish` (unchanged) |
| `finish.holes` with no other `finish` key | valid; `finish` present means the v2 finish runs, with sel-out, AO and dither off and the tinted outline, as for any `finish` |

Severity unchanged: **H4** in a selected stage's closure, **Warning** when unused. Still exactly six hard errors H1–H6. Prototype check on `d11e0a5f`: every row above gave the listed reason from both readers.

## 4. Semantics

### 4.1 Terms

- **Authored pixel** at outline time: a pixel whose material is not null after all ops ran, i.e. `opIndex >= 0`. A carve resets the pixels it clears to never-painted (`opIndex = -1`).
- **Owner** of an authored pixel: the op that last painted it (`opIndex`).
- **Outline ring**: the shipped pass in `outlineOf` (`src/art/sprite.ts`): a non-authored pixel becomes an outline pixel when at least one 4-neighbour is an authored pixel that seeds the ring. The ring is one pass over the finished material grid; generated outline pixels never seed more outline.

### 4.2 Per-op `outline: false`

- An authored pixel does not seed the ring when its owner carries `outline: false`. All other authored pixels seed as today.
- A non-authored pixel next to both an exempt pixel and a seeding pixel still becomes outline, seeded by the seeding neighbour (and takes that neighbour's tint when `finish.outline` is `"tinted"`).
- **Own colour unchanged.** `outline: false` changes only whether the pixel seeds the ring. It does not change the pixel's own colour, including the top/left rim that auto-shaded pixels get. **Implementation note:** do not reuse the sprite `nolin` flag for this. `nolin` also suppresses that rim (`sprite.ts` `pixelRgb`, `recipe-finish.ts` `shadeAt`), and finish dither reads the rim. Measured: routing `outline: false` through `nolin` changed 3 authored pixels of `stone-lantern@1` (post, `flat` step with noise, dithered). Keep a separate per-pixel seed mask, derived from the owner op.
- **`mirrorX` copies** carry the source op's flags, because a copy keeps the source op as its owner. Verified: a thin capsule with `mirrorX` and `outline: false` lost the outline on both the source and the mirrored copy (44 outline pixels → 0).
- **`layer` hidden or `when` false:** the op does not run and owns nothing, so its flags have no effect. Verified: 0 pixels changed.
- **Later ops overpaint:** the flag is read from the final owner. If a later op with default `outline` repaints a pixel, that pixel seeds the ring again. Verified: a 6×6 rect with `outline: false` has 0 outline pixels alone; after a later default rect repaints it, it has the same 24 outline pixels as the later rect alone.
- **Carve after:** a carved pixel is no longer authored, so no flag applies to it.
- **`finish.outline` `"tinted"` or `"ink"`:** both use the same ring, so both honour `outline: false` and `finish.holes` the same way. Only the ring colour differs. Verified on a thin capsule: 22 outline pixels by default, 0 with `outline: false`, for both `ink` and `tinted`.
- The v2 finish order is unchanged: ops → sel-out → AO → dither → outer outline. A v2 document with no `finish` and no per-op shade mode still bakes through `colourise`, which uses the same `outlineOf` ring, so the flags apply there too.

### 4.3 Per-op `selout: false`

- A pixel whose final owner carries `selout: false` is never darkened by sel-out and never darkened by contact AO, including AO at distance 2.
- It **still counts as a neighbour**: as a front part it still causes sel-out or AO darkening on adjacent back-part pixels, and it still counts as authored for AO distance. The exemption is about receiving darkening, not about being a boundary.
- It has no effect when neither `finish.selout: true` nor `finish.ao` is set, and no effect on the outline ring.
- `mirrorX` copies, hidden layers, `when` and later overpaint follow §4.2 (final owner decides).
- Verified on a back `stone` rect beside a front `bark` rect: with `selout: false` on the back rect, the back pixels keep their colour under sel-out, AO, and both; with `selout: false` on the front rect, the back pixels are darkened exactly as by default.

### 4.4 `finish.holes: "open"`

- Build the set of **exterior** non-authored pixels: start from every non-authored pixel on the canvas border (`x = 0`, `x = w − 1`, `y = 0`, `y = h − 1`) and flood 4-connected through non-authored pixels.
- Every non-authored pixel not reached is an **enclosed hole**. With `"open"`, enclosed-hole pixels never become outline pixels; they stay transparent.
- With `"fill"` or absent, today's behaviour: enclosed holes get the ring like any other non-authored pixel.
- Authored pixels are never changed by `holes`.
- **Exempt pixels still enclose.** A pixel whose owner has `outline: false` is still authored, so it still bounds a hole. `outline: false` and `holes: "open"` are independent: the first stops a part from seeding outline beside itself, the second opens enclosed holes.
- **Seamless tiles:** connectivity does not wrap. `bakeRecipe` draws the ring without wrap, and the seamless tile image (`bakeRecipeSeamlessTile`) is generated torus noise with no outline ring, so `finish.holes` does not affect it. A transparent area that touches the tile edge is exterior.
- Cost is one flood fill over the grid, bounded by `size.w × size.h ≤ 256 × 256` (Law 13).

## 5. Lint interaction (BG-1a amendment v2)

- `outlineDoubles` (A9: generated outline pixels with no authored 4-neighbour): no change. Both new features only remove outline pixels, never add a second ring. Note for implementers: an outline pixel can remain next to an `outline: false` part when a seeding neighbour also touches it; it still has an authored 4-neighbour, so it is not counted.
- `edgeClip` and `floatIslands` (authored pixels only, `opIndex >= 0`): no change, because none of the keys changes which pixels are authored.
- `paletteLock`: no change. Cleared outline pixels become transparent; remaining pixels keep palette colours. `selout: false` only keeps a pixel at its undarkened ramp step.
- Measured on the pelican: every check passes before and after; `outlineDoubles` stays 0. The `selout: false` variant drops `uniqueColors` from 16 to 14.

## 6. Evidence (throwaway prototype on `d11e0a5f`, never committed)

- Baseline pelican bake equals the UX 1x PNG byte for byte. Pelican: 334 authored pixels, 205 outline pixels.
- `finish.holes: "open"` alone: **70** outline pixels cleared, 0 authored pixels changed. The wheels become rings. 75 non-authored pixels are enclosed; 70 of them were outline, 5 were already transparent. This matches the Engine Architect's prototype count of 70.
- `outline: false` on the thin parts only (`frame_r`, `frame_b`, `frame_g`, `handlebars`, `crank`, `pelican_leg`): **46** outline pixels cleared, 0 authored pixels changed.
- Both together (the staged variant `pelican-bike-cn039@1`): **94** outline pixels cleared, 0 authored pixels changed. Both wheels are rings, and the frame, handlebars and legs lose their double dark bands. The outer outline of the pelican and wheels stays.
- Both plus `selout: false` on the same thin parts: the same 94 outline pixels cleared, plus 17 authored pixels no longer darkened by sel-out/AO.
- Keys absent: **27/27** bakes byte-identical to `d11e0a5f`: `pelican-bike@1`, `moss-crate@1` (v1), `stone-lantern@1` (v2) and all 24 BG-1a fixtures (12 hardened, 12 naive).
- `finish.holes: "open"` added to hardened `hooded-mage` and hardened `skeleton`, which each have 8 enclosed pixels: 8 outline pixels cleared in each, 0 authored pixels changed. With the key absent they stay byte-identical.
- `npm run green` on the prototype tree: 1765/1765 pass, `FLOOR 1765` (the prototype is not a deliverable).

## 7. Laws and pins

- **Law 10:** readers never rewrite a stored recipe. A bad value is rejected with the reasons in §3, never dropped or coerced.
- **Law 12:** defaults are named: per-op `outline` and `selout` default `true`, `finish.holes` default `"fill"`.
- **Law 13:** no new caps; the hole test is one bounded flood fill; the flags are one lookup per pixel.
- `src/types/core-types.ts` stays frozen at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`.
- Parity: the `A2-1m` slice adds cases for the §3 rows to `tests/fixtures/recipe-parity/cases.json`, run against both readers.
