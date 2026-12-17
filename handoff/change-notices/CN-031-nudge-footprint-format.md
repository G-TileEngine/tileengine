# CN-031: placed-object nudge, and footprints live (format only)

Filed by: Data & Save Format Keeper, 2026-12-16 12:2x London (r2 2026-12-17: `core-types.ts` dropped per EA ruling; QA F1–F3 fixed). Asked by the Chief Of Staff, 2026-12-16: the change notice for `objects[].nudge` and `nudgeInvalid` that F4b2 waits on (`docs/maker/steps/step-f4b2.md` L5), and the footprint doc corrections for F4b1 (QA `docs/qa/step-f4b-kit-review.md` Q2 and N3).
Source ruling: `handoff/dsk-rulings/2026-11-29-f4b-footprint-nudge.md` (N1–N3). The F4 split is confirmed (EA ruling 8, 16 Dec).
Number: **CN-031** (confirmed; in use by EA's F4b2 docs on main).
Kind: format only, additive, render only for the nudge. **No core-types change**: `CoreMapObject.footprint?` already exists, and `nudge` is render-only like `objects[].lightSource` and `objects[].motion` (N3). No version bump, no migration: `map` stays **v5**, and old maps load unchanged (absent `nudge` = 0, absent `footprint` = 1×1).

Doc: project-format **r44** (§6.4 `objects[]`, §13, §16), staged with this CN.

## 1. `objects[].nudge?` (N2; F4b2)
- `nudge?: {x: int, y: int}` on a map `objects[]` row. Integer px in the map's art pixels, added to the object's drawn position, **x right and y down** (the same axis as shadow ruling S1, 2026-11-28).
- It is added on top of the footprint's draw shift: F4b1 already moves a placed object's foot right by `(w − 1) × tileW / 2` to the bottom-centre of the footprint's bottom row. The nudge is relative to that drawn foot, not to the `at` cell's centre.
- Absent means `{x: 0, y: 0}`. `{x: 0, y: 0}` is valid and draws as absent.
- **Bounds:** `|x| ≤ tileW / 2` and `|y| ≤ tileH / 2`, both inclusive. `tileW` and `tileH` are the map's tile size: `map.tile {w, h}` when set, otherwise `settings.tileSize` for both (square), otherwise 16 (r42 `tileSizeDefault`). Non-square maps use their own width and height.
- **Visual only:** the nudge never changes `at`, the footprint, occupancy, `blocks`, hit-tests or draw order (still row-sorted by `at`). The object's contact shadow and cast shadow move with the sprite.
- The name is `nudge`, not `offset`, because the runtime already uses `offset` for unit motion.
- Placed objects only. Units, tiles and backgrounds have no nudge.

## 2. Warning `nudgeInvalid` (never blocks, value never rewritten)
- Once per object. It is raised when `nudge` is present and is not an object with integer `x` and `y` (including `null`, a missing `x` or `y`, a fraction, or a non-finite number), or when `x` or `y` is outside the bounds above.
- The object is then drawn with no nudge, as if `nudge` were absent. The stored value is kept and never rewritten or clamped (law 10, law 12).

## 3. Footprints live (N1; F4b1)
- `objects[].footprint?: {w, h}` is no longer reserved. It stays the one home for a placed object's size (r15), with integers ≥ 1. The cells are unchanged: `at` is the bottom-left cell, and `{w, h}` grows right and up, covering columns `c … c+w−1` and rows `r−h+1 … r`.
- From F4b1 the runtime uses the whole footprint for occupancy, `blocks` and hit-tests. A blocking object closes every footprint cell; a non-blocking one closes none.
- **`footprintIgnored` is retired**, and so is the "plays as 1×1 for now" warning for a non-1×1 object footprint.
- Two warnings replace it, each skipping that object (law 10), as for an object off the map today:
  - **`footprintOffMap`**: any footprint cell is off the map.
  - **`footprintOverlap`**: a blocking object whose footprint meets an earlier blocking object's footprint.
- `unit.footprint` is unchanged: units still play 1×1 only (§6.3).

## 4. Picker default: manifest `footprint` column (N1; bake-tool output, not project data)
- For pack art, the art-bake manifest row gains **`footprint: [w, h]`** in tiles, written by each recipe beside `foot`. The maker's Objects picker uses it as the default for a new placement. User-imported art defaults to 1×1.
- It is never stored in a project as a field of its own; the placement stores the chosen `objects[].footprint`. No project field.

## 5. Image-asset shadows (`obj:`, `bld:`): ruled, no change (F4b2 card item 6, F4b1 carry row 10)
- r43 stays as written: `shadow` is read on **sprite** assets only, and `shadow` on an image asset is ignored with `shadowInvalid`.
- The current art-bake pack writes the oaks and the red house as `kind: "sprite"` rows with a `shadow` (`tools/art-bake/pack.ts` L26, `pack-manifest.json`), so the demo's placed objects cast in F4b1.
- The ART2 converter rule (§7, "Props and buildings (`obj:*`, `bld:*`) become baked image assets placed through `map.objects[]`") describes locked-style converter output. Such an image asset casts nothing in v1. If a later step needs those to cast, extending `shadow` to image assets is a separate CN to DSK; it is not in r44.

## 6. `src/types/core-types.ts` untouched (EA ruling, 2026-12-17)
- `src/types/core-types.ts` is **not** changed in this landing and stays frozen at its pinned sha256 (`897d51db…`, N3). Two tests (`tests/smoke.test.ts` and `tests/project/f0c-carries.test.ts`) pin `core-types.ts` byte for byte.
- L79 (`CoreMapObject.footprint?`, still reading "reserved, v1 reads 1×1 always") will be updated only on the next real `core-types.ts` batch when the pin is intentionally refreshed. Until then, project-format r44 §6.4 and this CN are the authority.
- L142 (`CoreUnit.footprint?`, "v1 plays 1×1 only") stays as is: it is the unit field, and units still play 1×1 only.

## Not in this CN
- No per-placement `objects[].shadow?` override (still reserved, CN-030).
- No unit nudge, no sub-pixel nudge, and no nudge on tiles or backgrounds.
- The r44 backlog items not touched here (D27 links row, CN-029 budgets, petal_pink bloom sample, the D2 47·v rule, and the CN-030 strengths wording after the F3c-b port) stay for a later revision.
