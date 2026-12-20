# CN-035: Empty template 14×18, starter art, and the H5 `layers[].tiles` gap (format and content)

Filed by: Data & Save Format Keeper, 2026-12-20 London. Asked by Chief Of Staff (CEO-approved Milestone 1 planning phase; Empty size locked by the Editor & UX Designer at `14×18`; base `182f17ff`, project-format r46).
Source rulings: DSK Milestone 1 plan section §4, external reviews, and the DSK Adopt / Reject / Lock rulings on them (2026-12-20).
Number: **CN-035**.
Kind: template content change plus a loader check closure. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` stays **v5**, `stage` stays **v2**, and old projects load unchanged.

Doc: project-format **r47** (§2, §6.2.4, §6.4, §13), staged with this CN and CN-033, CN-034.

## 1. `data/templates/empty.tileproj` → 14×18
- Today the Empty map is 1×1 (`cols: 1, rows: 1`), `logic.terrain [0]`, no `layers`, and the project has no `assets`.
- New content: the map becomes **`cols: 14, rows: 18`** (252 cells) to fit the wider default 390 px camera, with **one empty ground layer** `{ "id": "ground", "tileset": null, "aboveUnits": false, "visible": true, "tiles": [null × 252] }`, so `layers[0].tiles.length === 252`, and `logic.terrain` of length 252 filled with `0` (palette `{ "0": "floor" }`).
- Content only: ids, versions and other documents are unchanged. Projects already created from Empty are untouched (templates are copied at creation). The template file itself is changed by the build step, not by this CN.

## 2. Starter art drawer (copy-on-first-use, P4)
- The Empty starter art drawer reads the built-in bake pack (`tools/art-bake/pack-manifest.json`, `tools/art-bake/pack/*.png`) from the app bundle. **No Kenney** art in this drawer.
- On first use the editor copies the asset into `assets/<assetId>.png` and writes its AssetMeta into `project.assets` (existing P4 rule, §6.2.4). **No stored pack-reference field** in `project.json`; the drawer list is app data.
- Export ships only assets the project actually uses (the selected stages' closure, §7.2). Unused starter art is never stored.

## 3. H5 `terrainLength`: present layer missing `tiles`
- Gap on `182f17ff`: `src/project/load/read-project.ts` reports H5 `terrainLength` for a `layers[i].tiles` that is an array with length ≠ `cols*rows`, but not for a present layer whose `tiles` is missing or not an array (Play silently skips that layer).
- **Rule (r47):** **absent `layers`** (or `layers: []`) stays valid, as on legacy and minimal maps. Any **present `layers[i]`** whose `tiles` is missing, is not an array, or has `tiles.length !== cols * rows` fails with **H5** (`terrainLength`).
- No repair and no drop; the loader never rewrites maps. Still exactly 6 hard errors H1–H6; H5 widens its reach rather than adding H7. Hard errors block Test and export (Law 17).
- Shipped templates and fixtures with no `layers` (including today's Empty) stay valid.

## 4. `src/types/core-types.ts` untouched
- `src/types/core-types.ts` is not changed and stays frozen at its pinned sha256 (`897d51db`).
