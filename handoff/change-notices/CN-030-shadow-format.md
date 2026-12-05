# CN-030: sprite cast shadow (format only)

Filed by: Data & Save Format Keeper, 2026-12-05 13:3x London; QA fixes 13:4x (`docs/qa/format-r43-cn030-review.md` items 1–3, against `tools/art-bake` at main `aae61dfd`). Number and acceptance: Engine Architect 13:31 (F3c Q-D1–Q-D4).
Kind: format only, additive, render only. **No core-types change** (core-types holds no AssetMeta). No version bump, no migration: the field is optional, and absent means today's behaviour (no shadow).

Doc: project-format **r43** (§6.2 field row and pack import, §13, §16).

## Field
- AssetMeta `shadow?: Shadow[] | null`, on **sprite** assets only, where `Shadow = ["e", cx, cy, rx, ry] | ["p", [[x, y], ...]]`. The list matches the bake's `readonly Shadow[]` (sprite.ts L8). The shapes are drawn as one union, for example a barrel's or crate's body ellipse plus side polygon.
- Units are asset px from the asset's **resolved anchor point** (the foot: `anchor`, its default or `"auto"`), x right and **y down** (ruling S1, 2026-11-28). Numbers may be fractional, and Render rasterises them. One list per asset serves every clip and frame.
- Absent, `null` or `[]` means no shadow. The placement never stores one; a per-placement `objects[].shadow?` override is reserved, not in this CN.

## Pack import (F3b, pf §6.2)
- A sprite row's `shadow` list is stored with every number multiplied by the row's `k` (`cx, cy, rx, ry` and each polygon `x, y`), unrounded. Manifest shapes are base px (engine.py `fy + cy·k`), and a project asset's pixels are already final size (DSK R1, 2026-11-29). A row with no `k` (unit rows) uses k = 1. `k` itself is never stored.
- No origin offset: manifest shapes are already measured from the foot, which import writes as `anchor` (px).
- Plant guard G9 (manifest-only) is replaced by the reader check below.

## Warning (never blocks, value never rewritten)
- `shadowInvalid`, once per asset. A bad entry (unknown tag, `rx`/`ry` ≤ 0, fewer than 3 polygon points, a non-finite number, wrong arity) is skipped and the other shapes are drawn. A non-array value, or `shadow` on a tileset or image asset, is ignored (no shadow). `[]` is valid.

## Not in the format
- No sun/light angle or setting and no per-pixel material id: one fixed engine look.
- Terrain and tilesets cast nothing.
- The shadow multiply (8, 12 /32), grade (2), vignette (0–6 in 3 steps) and shaft (2, 4) strengths are engine code constants, checked against r6b at the F3c-b gate.
