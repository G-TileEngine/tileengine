# CN-038: Wave 1–2 auxiliary art formats (`body-base`, `palette-extract`, `recipe-lint`, `normal-meta`, `art-autotile`) and Roll-4 slot seeds (format only)

Filed by: Data & Save Format Keeper, 2026-12-27 London. Asked by Chief Of Staff (Phase 1c.2 auto-handoff, base `91d6aa40`).
Source rulings: DSK `art-recipe` v2 & Bake Sketchbook Data Contract §2–§3 (locked, sha256 `e27ebfc2…`), Engine Architect architecture spec §4–§6, and the DSK 12-Archetype "AI Blindfold" Gauntlet lint spec §2 and §6 (locked, sha256 `0d27cce1…`).
Number: **CN-038**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-037` is `art-recipe` v2.
Kind: format only, derived or editor-side data. **No `core-types.ts` change** (`897d51db`; `body.ts` `4977e22c`). No version bump, no migration. None of these documents is stored in `.tileproj` unless explicitly committed as recipe data, none is exported, and none adds a hard error. Still exactly six hard errors H1–H6.

Doc: project-format **r48** (§6.11), staged with this CN and CN-037.

## 1. `body-base` v1 (built-in app data)

```ts
type BodyBaseV1 = {
  kind: "body-base"; formatVersion: 1;
  id: string; version: number; name: string;
  size: { w: 24; h: 28 };
  foot: [12, 26];
  facing: "S" | "N" | "E" | "W";
  leftRight: "screen";
  regions: Record<string, [number, number, number, number]>; // [x, y, w, h]
  sockets: Record<string, [number, number]>;
  rows: string[];                                            // 28 strings x 24 chars, zone letters, guide only
  ratios: { headHeight: number; eyeRowY: number; shoulderY: number; hipY: number };
};
```
- Built-in ids: `arbiter-v2b@1` (B1 Standard Idle, `S`), `v2b-broad@1` (B2), `v2b-agile@1` (B3), `v2b-sidewalk@1` (B4, `E`). `N`/`W` templates are not shipped in Waves 1–2; no mirroring fakes them.
- `arbiter-v2b@1`: regions `head [3,1,18,8]`, `hair [4,2,16,3]`, `face [9,6,6,3]`, `torso [8,9,8,6]`, `belt [9,15,6,4]`, `arm_L [5,10,4,6]`, `arm_R [15,10,4,6]`, `legs [7,17,10,9]`. Sockets `ground_pivot [12,26]`, `headTop [12,1]`, `head [12,4]`, `eyes [12,7]`, `chest [12,12]`, `torso [12,12]`, `hand_L [6,12]`, `hand_R [17,12]`, `shoulder_L [6,9]`, `shoulder_R [17,9]`, `back [12,11]`, `belt [12,16]`, `pelvis [12,17]`, `feet [12,26]`. Ratios `headHeight 8`, `eyeRowY 7`, `shoulderY 9`, `hipY 17`. B1 eye pixels `(9,7) (10,7) (13,7) (14,7)`.
- Zone letters: `k` outline, `h` hair/hat, `f` face, `e` eyes, `t` torso, `b` belt, `l` left arm, `r` right arm, `g` leg/boot, `d` back leg, `.` empty. Rows are never painted by `bodyBase`.
- Coordinates are template pixels with no `gridSprite` +1 outline margin. Region anchors use the CN-037 box table on `[x, y, x+w-1, y+h-1]`; a socket resolves every anchor name to its own point; a socket name wins over a region of the same name (`torso`, `belt`). A recipe socket overrides a body-base socket of the same name.
- Referenced only by `art-recipe.bodyBase` (CN-037). Not a project file.

## 2. `palette-extract` v1 (ephemeral)

- `{ kind: "palette-extract", formatVersion: 1, source: { w, h, hash }, method: "median-cut-lab", sampleStep, ramps: [{ id, stops, nearest: { ramp, deltaE }, confidence }], underlay: { w: 24, h: 28, alpha, mask } }`.
- `source.w`, `source.h` each `1..4096`; `hash` = sha256 of decoded RGBA bytes. `sampleStep` integer `>= 1`; long side first box-averaged to `<= REF_MAX_SIDE = 128`.
- `ramps`: 4..6 entries (`REF_RAMPS_MIN = 4`, `REF_RAMPS_MAX = 6`), ids `"r0".."r5"`, ordered by confidence desc, ties by id. `stops`: 4..5 lowercase `"#rrggbb"`, dark → light by Lab L. Median-cut down to `REF_MAX_COLOURS = 24`.
- `underlay.mask`: 28 strings × 24 chars of `"0"`/`"1"` (guide pixel when coverage `>= REF_GUIDE_COVER = 0.5`); `alpha` default `0.35`.
- Fewer than 4 distinct colours → as many ramps as colours, plus info `paletteExtractFewColors`. Fully transparent pixels ignored. Input is a user-supplied local image only.
- Lives only in the Sketchbook session. Custom ramps are not stored in projects, so `"$custom:<id>"` is not valid in v2.

## 3. `recipe-lint` v1 (derived report)

- Envelope: `{ kind: "recipe-lint", formatVersion: 1, ok, recipeRef, formatVersion (of the recipe, 1 | 2), score, metrics, checks }`. Findings are warnings, infos, or Roll-4 gate results only; they never block save, Test or export (Law 10).
- Check ids: `edgeClip`, `floatIslands`, `fillRatio`, `bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`, `readability1x`, `footGap`, `outlineDoubles`, `occludedOps`, plus gauntlet additions `vfxGroundShadow` (warn, VFX only), `mirrorWeaponTrap` (warn, `mirrorX` on a `weapon`/`held` op), `contrastSpan` (warn, ΔL `< 0.28`) and `sdfBoundsHint` (info, `shape` without `bounds` on `w*h >= 2304`).
- Levels: `pass | warn | fail`; `"fail"` is a gate result only, never a project hard error. Each check carries `value`, `limit`, optional `opId`/`opIndex`, `message`, `suggestion`, `pixels` (`<= LINT_MAX_MARKS = 256`).
- Thresholds: `LINT_EDGE_CLIP_MAX = 0`; `LINT_ISLAND_MAX = 0` grounded, `6` VFX, specks `<= LINT_ISLAND_SPECK = 2` px; `fillRatio` grounded `0.35..0.92`, VFX `0.25..0.92` (upper bound tightened from `0.95`); `bgContrast` ΔE `< 18` or luma ratio `< 1.4`; `frameJitter` foot shift `> 0` or centroid jump `> 1.5` px; `tileSeam` edge delta `> 0`; `footGap` `> 0` or `< -1`, measured on the pre-outline material grid (foot row `y = 26` on `24×28`), suppressed for VFX.
- `readability1x` reasons: `eyesMerged`, `eyeTooSmall` (`< 2` px), `eyeContrast` (`< 0.25`), `faceTooSmall` (`< 12` px at `24×28`, area-scaled), `weaponMerged` (separated share `< 0.60`, gap `0.18`), `weaponTooSmall` (`< 4` px), `weaponBroken` (`> 1` gap), `speckle` (`> 1`), `roleMissing` (info, v1 fallback).
- Gauntlet reconciliation (§6): UX ids are aliases only. No check id, reason or envelope key is renamed. Adopted: `eyeBar` → `eyesMerged`, `heldItemSeparation` → `weaponMerged`, `footBaselineClamp` → `footGap`, `floatingParts` → `floatIslands`. Info advisories beside the report: `silhouetteNegativeSpace`, `outlineTint` (dark share at `L < 60` `>= 0.60`, pure black `<= 0.10`), `orphanNoise`, `vfxHotCore`, `vfxThreeBand`, `contactShadow`. Deferred: `vfxSpikeShape`, `topDown34Ratio`, `foliageTiers`, `pillowShade`. Each check may carry a `fixHint` keyed to `opIndex`.
- **Op-ID attribution buffer:** `opIndex: Int16Array(w × h)`, row-major, `-1` = transparent / never painted / outer outline; `>= 0` = index in `ops[]` of the op that last wrote the pixel. `carve` resets to `-1`; `mirrorX` copies carry the source op's index; `base` pixels carry `0`. Op table `{ index, op, mat, role }`, `role` `"none"` when absent or v1. Scratch only: never stored, exported, or part of the cache key.

## 4. `normal-meta` v1

`{ kind: "normal-meta", formatVersion: 1, w, h, encoding: "tangent-rgb8", yAxis: "down", preOutline: true, preSelout: true, sunDir: [-0.549, -0.619, 0.559], sourceHash }`. Buffer `Uint8ClampedArray(w × h × 4)`, `c = Math.round((n × 0.5 + 0.5) × 255)`; flat `(128, 128, 255)`, transparent `(0, 0, 0, 0)`. Taken before sel-out and before the outer outline. Derived/cached only.

## 5. `art-autotile` v1 (separate document kind)

`{ kind: "art-autotile", formatVersion: 1, id, name, masks: 16 | 47, tile: 16 | 32, atlas: { cols, rows }, top, base, trim?, bevel, overhang, ditherWidth, seed }`.
- `top`/`base` are `art-recipe` refs `"<id>@<version>"`; unknown ref → `recipeInvalid` with the recipe-ref severity rules. `trim?` palette ramp. `bevel` `0..2`; `overhang` `0..4`; `ditherWidth` `0..4`, absent `AUTOTILE_DITHER_WIDTH = 2`; `seed` uint32.
- 16-mask: `N=1, E=2, S=4, W=8`; atlas `4×4`. 47-mask: `N=1, NE=2, E=4, SE=8, S=16, SW=32, W=64, NW=128`; a diagonal bit counts only if both adjacent cardinal bits are set; atlas `8×6` (slot 47 unused). Tile index = position of the canonical mask in the ascending list `0 1 4 5 7 16 17 20 21 23 28 29 31 64 65 68 69 71 80 81 84 85 87 92 93 95 112 113 116 117 119 124 125 127 193 197 199 209 213 215 221 223 241 245 247 253 255`. Slot = index, row-major.
- Autotiles are not a field inside `art-recipe` and are not referenced by maps in Waves 1–2. Same document + seed → byte-identical atlas.

## 6. Roll-4 deterministic slot seeds

- `recipeCanonicalHash` = SHA-256 of the JCS form of the stored recipe (CN-037 §7).
- Slot `s ∈ {0, 1, 2, 3}`: `variantSeed[s] = uint32be(first 4 bytes of SHA-256(UTF-8(recipeCanonicalHash + ":" + baseSeed + ":" + s)))`, `baseSeed` = placement `recipe.seed` (absent `0`). Mulberry32 from that seed.
- Vector (`moss-crate@1`, `baseSeed 0`): slot 0 `579304887` → `2229262207, 2041592542, 3898099608`; slot 1 `2103023141` → `1581644207, 1688439312, 456122127`; slot 2 `4000331814` → `4056875948, 1937851906, 699854619`; slot 3 `154446453` → `3961266686, 1536702202, 3759094224`.
- `vary.params` keys must be declared `int` params; `[min, max]` integers within the param's own range; `shift` `0..4`, absent `0`. Per slot, keys in sorted order draw `min + floor(u / 2^32 × (max − min + 1))`; then if `shift > 0`, `dx` then `dy` in `[−shift, shift]`. `VARIANTS_COUNT = 4`.
- A variant is a derived copy in editor memory; the saved recipe changes only when the creator picks one (explicit edit).
- v2 cache key = `(ref, canonicalParams, seed, tile, formatVersion)`, plus `variantSeed` when a variant is previewed; v1 key unchanged.

## 7. `src/types/core-types.ts` untouched
- `src/types/core-types.ts` stays frozen at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`.
