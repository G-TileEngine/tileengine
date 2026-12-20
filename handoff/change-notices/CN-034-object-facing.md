# CN-034: `objects[].facing` for placed objects (format only)

Filed by: Data & Save Format Keeper, 2026-12-20 London. Asked by Chief Of Staff (CEO Milestone 1 addendum, feature #4 object facing; base `182f17ff`, project-format r46).
Source rulings: DSK Milestone 1 plan section §5, external reviews, and the DSK Adopt / Reject / Lock rulings on them (2026-12-20).
Number: **CN-034**.
Kind: format only, additive, render only. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `body.ts` stays `4977e22c`). No version bump, no migration: `map` stays **v5**, and old maps load unchanged.

Doc: project-format **r47** (§6.4, §6.5, §7.3, §13, §16), staged with this CN and CN-033, CN-035.

## 1. `map.objects[].facing?`
- Optional `facing?: "N" | "E" | "S" | "W"`, the same uppercase enum as unit placement facing (§6.5) and the same clip mapping (`N` = `up`, `E` = `right`, `S` = `down`, `W` = `left`).
- **1-frame props** (trees, crates) omit `facing` and draw exactly as today. Absent = as drawn today.
- **Invalid:** `null` or any other value (`"s"`, `"down"`, `1`) is **H2** (`invalidValue`, detail `objects[i].facing`), matching the shipped unit facing check in `src/project/read/stage.ts` `face()`, which rejects any value other than absent, `null`, `N`, `E`, `S`, `W` as a failed read (hard `invalidValue`). Units keep `null` = no facing; objects have no such meaning for `null`, so `null` is invalid on objects.
- Stays **outside pinned `CoreMapObject`**, like `nudge`, `lightSource`, `motion` and `recipe`. `footprint`, `blocks`, `blocks_los` and `blocks_shots` **never rotate** with `facing`; the footprint cells stay `at` (bottom-left) plus `w` east and `h` north.

## 2. Directional frames: real drawn frames only, no prop mirroring
- A directional object asset names its facing frames with its existing AssetMeta `clips[]`: `down` = S, `left` = W, `right` = E, `up` = N. No new field and no new clip names.
- **Pick order (objects):** exact match for the facing → `down` → the default frame (the asset as drawn today). An object with `facing` omitted on a 4-way asset draws `down`, else the default frame.
- **No `flipX` for objects:** props are never mirrored left ↔ right to fake a facing (§7.3 step 2 is skipped for objects). **Units keep their existing behaviour**, including the mirror step and `noMirror`.
- An asset with none of these clips is 1-frame for this rule.

## 3. Recipe-backed objects
- `art-recipe` v1 has no facings or variants in Milestone 1. A recipe-backed `objects[]` entry (`recipe` instead of `assetId`) with `facing` set warns **`objectFacingUnused`** and draws its single baked picture. The value is kept.
- The RE1f frozen PNG cache key stays `(ref, canonicalParams, seed, tile)` and the content-addressed exported PNG is unchanged. Directional recipes would need their own later CN.
- An asset-backed object whose asset has no facing frames and `facing` set also warns `objectFacingUnused` and draws as today.

## 4. §6.5 text fix
- §6.5 said a placement `facing` other than N/E/S/W/null "is a warning, and it reads as no facing", and §13 listed it under Warning. Shipped `src/project/read/stage.ts` fails the read, and the loader reports hard `invalidValue` (`src/project/load/read-project.ts`). r47 corrects both to **H2** `invalidValue`. Text only; no code or behaviour change.

## 5. Validation and `src/types/core-types.ts` untouched
- Still exactly 6 hard errors H1–H6: bad `objects[].facing` joins H2 `invalidValue`; `objectFacingUnused` is a warning.
- `src/types/core-types.ts` is not changed and stays frozen at its pinned sha256 (`897d51db`).
