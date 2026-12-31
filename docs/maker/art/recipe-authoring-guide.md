# Art recipe v2 authoring guide

For an AI or creator writing an `art-recipe` with `"formatVersion": 2`. Guide r3.1. Everything here matches `main` `ef605cce` (project-format r49). CN-040 foliage keys are marked "available after CN-040 lands". Depth: `docs/maker/data/project-format.md` §6.10–6.11, `handoff/change-notices/CN-039-art-recipe-edges-holes.md`, `docs/maker/art-recipe-v2-bake-sketchbook-arch.md`, and the rulings `docs/maker/roll4-vary-rulings.md`, `docs/maker/recipe-lint-v1-envelope-rulings.md`, `docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md`, `docs/maker/bake-sketchbook-colour-format-rulings.md`.

Workflow: write the JSON, check it against §9 (the readers refuse bad files), bake it, then run `lintRecipe` and Roll 4 (§7). Aim for lint `ok: true` with no `warn` or `fail`, and Roll 4 candidates that are kept. Plan the silhouette and colours with §8a first.

## 1. Document envelope

Skeleton showing the envelope (it validates and bakes, but it is one flat rect, so lint warns `fillRatio`, `footGap` and `contrastSpan`):

```json
{
  "kind": "art-recipe", "formatVersion": 2, "id": "guard", "version": 1, "name": "Guard",
  "size": { "w": 24, "h": 28 }, "foot": [12, 26], "shadow": "auto",
  "materials": { "skin": "skin", "cloth": "team_blue" },
  "layers": [{ "id": "body" }, { "id": "gear" }],
  "finish": { "selout": true, "ao": { "radius": 1 }, "outline": "tinted" },
  "ops": [
    { "op": "rect", "id": "torso", "layer": "body", "role": "body", "x": 8, "y": 10, "w": 8, "h": 16, "mat": "$cloth", "shade": { "kind": "flat", "step": 2 } }
  ]
}
```

| Key | Rule | Absent |
|---|---|---|
| `kind` | `"art-recipe"` | required |
| `formatVersion` | `2` (v1 files use `1` and cannot use v2 keys) | required |
| `id` | `/^[a-z0-9][a-z0-9_-]{0,47}$/`; the file is `recipes/<id>@<version>.json` and must match | required |
| `version` | integer ≥ 1 | required |
| `name` | string, 1–40 chars | required |
| `size` | `{w, h}` integers, 1..256 each | required |
| `foot` | `[int, int]`, art px from top-left | `[floor(w/2), h-1]` |
| `k` | number > 0 | `1` |
| `footprint` | `[int, int]`, each ≥ 1 (tiles) | none |
| `params` | ≤ 16 declared params (§4) | none |
| `ops` | 1..256 ops, painted in order, later ops cover earlier ones | required |
| `shadow` | CN-030 list (`["e", cx, cy, rx, ry]` or `["p", [[x, y], …]]`), or `"auto"` | none |
| `materials` | ≤ 16 slots: name `/^[a-z][a-z0-9_]{0,23}$/` → ramp name | none |
| `layers` | ≤ 16 of `{id, name?, visible?, locked?}`; `id` `/^[a-z][a-z0-9_-]{0,31}$/`, unique; `visible: false` skips every op on that layer; `locked` is editor-only | none |
| `bodyBase` | one of `arbiter-v2b@1`, `v2b-broad@1`, `v2b-agile@1`, `v2b-sidewalk@1`; adds sockets and regions, paints nothing. Sockets: `ground_pivot`, `headTop`, `head`, `eyes`, `chest`, `torso`, `hand_L`, `hand_R`, `shoulder_L`, `shoulder_R`, `back`, `belt`, `pelvis`, `feet`. Regions: `head`, `hair`, `face`, `torso`, `belt`, `arm_L`, `arm_R`, `legs`. All four bases use the same names, laid out for a fixed 24×28 canvas; they are not scaled to other canvas sizes | none |
| `sockets` | ≤ 32 of name `/^[a-z][A-Za-z0-9_]{0,31}$/` → `[int, int]` inside the canvas; a recipe socket overrides a body-base socket of the same name | none |
| `finish` | §5 | none (plain colourise with the tinted outline) |
| `tile` | `{seamless?: boolean, variants?: 1..4}`; defaults `false`, `1`. CN-040 adds `wrap?: "ops"` (§8b) | none |
| `vary` | §6 | none |

Any other top-level key is `unknown key`. Budgets (`recipeOverBudget`): size ≤ 256, ops ≤ 256, params ≤ 16, materials ≤ 16, layers ≤ 16, sockets ≤ 32, `vary.params` ≤ 16, SDF nodes per tree ≤ 16, SDF depth ≤ 4, SDF evaluations per bake ≤ 2,097,152, pixel writes per bake ≤ 262,144, file ≤ 64 KiB.

**Palette ramps** (name: steps). A `step` is 0 .. steps−1.

`grass:8 leaf:9 bark:5 dirt:6 bank:5 water:7 roof_red:7 roof_slate:7 roof_wood:7 wall:6 timber:5 glass:5 door:5 stone:6 crate:6 barrel:6 fence:6 iron:4 glow:3 steel:7 leather:4 plume:4 team_blue:5 team_red:5 gold:4 shirt_green:5 shirt_red:5 pants:4 skin:5 hair:4 straw:5 fl_pink:1 fl_purple:1 fl_white:1 petal_pink:3 petal_purple:3 steel8:8 chimney:8`

A `mat` is a ramp name or `"$" + slot`. **Trap:** for a `"$slot"` material the reader checks `step` as if the ramp had 9 steps, so a step past the real ramp passes both readers. On a `put` step or a `place` legend step, the bake then throws, for example `art: ramp "iron" has no step 5`. A flat `shade` step or a `stamp` digit past the real ramp is instead silently clamped to the ramp's last step. Keep every step, and every stamp digit, below the step count of the ramp the slot points to.

**Art Health 16-colour cap:** more than 16 distinct colours in one baked sprite (outline included) is a `paletteCount` warning from Art Health II (`lintArtHealthII`). It is per sprite and a warning only, never a bake failure. `lintRecipe` does not run this check, so lint can still report `ok: true` above 16 colours. Check `metrics.uniqueColors` in the lint report or run Art Health II. A `"tinted"` outline colours the ring per material, while `"outline": "ink"` uses one colour and saves colours: the pelican has 20 colours with `"tinted"` and 16 with `"ink"`.

## 2. Ops

Every op may carry `when`, `layer`, `role`, `part`. Every op except `base` may carry `id`, `at`, and (except `carve`) `mirrorX`. `put`, `rect`, `ellipse` and `shape` may carry `tone`.

| Op | Keys | Notes |
|---|---|---|
| `base` | `op, id, when, layer, role, part` | only at `ops[0]`; `id` is `"crate"` |
| `put` | `points: [[int, int], …], mat, step?, shade? (0..1), tone?` | at most one of `step`, `shade`, `tone`; none = step 0 |
| `rect` | `x, y, w, h (int; w, h ≥ 1), mat, shade, tone?` | covers `[x, x+w) × [y, y+h)` |
| `ellipse` | `cx, cy, rx, ry (numbers; rx, ry > 0), mat, shade, tone?` | |
| `stamp` | `x, y (int), mat, rows: string[], flip?, shift? (int)` | digits `0`–`8` are steps, `.` or space is transparent; `flip` mirrors the rows; `shift` adds to each step (clamped) |
| `place` | `x, y (int), rows, legend: {char: {mat, step}}, keep?: string[]` | one-character legend keys; `keep` paints only over listed materials |
| `shape` | `mat, tree, bounds? [x, y, w, h], shade?, light?: "none"\|"topLeft", tone?` | one SDF tree (§3) |
| `carve` | `mask: {kind: "rect", x, y, w, h} \| {kind: "ellipse", cx, cy, rx, ry} \| {kind: "shape", tree}, target? (layer id)` | erases pixels; with `target`, only pixels owned by ops on that layer |
| `clump` | `x, y (numbers), rx, ry (numbers, 0 < rx, ry ≤ 256), seed? (uint32, default 0), mat` | CN-040, available after CN-040 lands (§8b). Seeded leaf bundle, 3 tones, lit top-left |

With `at`, the position keys (`x`, `y`, `cx`, `cy`, `points`, tree coordinates) become offsets from the anchor and may be left out (then 0).

**Shade** (`rect`, `ellipse`, `shape`): `{kind: "flat", step}` or `{kind: "flat", shade: 0..1}` (exactly one of the two), `{kind: "sphere", cx?, cy?, r? > 0}`, `{kind: "lightShift", base: int, delta: int}`. Any shade may add `noise: {kind: "vnoise"\|"fbm", scale > 0, amp, octaves?: 1..8, salt?: int}` or `texture` (`shingle`, `brick`, `bark`, `leafCluster`), not both, and `dither: "bayer4"`.

**Tone** `dark | shadow | mid | light | rim` picks ramp positions 0, 0.25, 0.5, 0.75, 1. On `rect`/`ellipse`, `tone` needs `"shade": {"kind": "flat"}` with no `step`/`shade`. On `shape`, `shade` or `tone` needs `"light": "none"`; a `shape` with neither uses top-left SDF lighting (`light` default `"topLeft"`).

**Roles:** `face, head, eyes, weapon, held, cloak, body, hair, legs, roof, wall, trim`. Set them: `lintRecipe` and the finish passes read them, but Roll 4 ignores them (§7). `part` is a free label `/^[a-z][a-z0-9_-]{0,31}$/`.

## 3. SDF shapes (`shape.tree`, `carve` mask `shape`)

Coordinates are pixel-space numbers; a pixel is painted when its centre is inside.

| Kind | Keys | Rule |
|---|---|---|
| `circle` | `c, r` | `r > 0` |
| `box` | `c, half: [hx, hy]` | half sizes > 0 |
| `roundBox` | `c, half, r` | `r ≥ 0` |
| `capsule` | `a, b, r, rb?` | segment `a`→`b`, radius `r` at `a`, `rb` at `b` (default `r`); both > 0 |
| `poly` | `points` | 3..32 points; for mirrored halves, see the seam rule in §4 |
| `triangle` | `a, b, c` | |
| `arc` | `c, r, thickness, a0, a1` | band; angles in degrees, clockwise from +x (y down); round caps |
| `roofGable` | `x, y, w, h, overhang?, peak?` | `overhang ≥ 0` (default 0), `peak` 0..1 (default 0.5) |
| `union`, `intersect`, `smin` | `items` (2..8), `smin` also `k > 0` | |
| `subtract` | `a, b` | `a` minus `b` |

Depth ≤ 4 and ≤ 16 nodes per tree. `bounds` `[x, y, w, h]` (ints, `w, h ≥ 1`) limits evaluation; on canvases of 48×48 or more, a `shape` without `bounds` gets the info hint `sdfBoundsHint`.

## 4. Anchors, mirror, params

- `id` on an op: unique, `/^[a-z][a-z0-9_-]{0,31}$/`. Right after an op runs, the baker records the box of pixels it wrote (or erased, for `carve`). Later ops anchor to that recorded box.
- `at`: `"name"` with sibling `dx?`, `dy?`, or `{of, anchor?, dx?, dy?}`. Offsets are integers −256..256. `anchor` is one of `topLeft, topCenter, topRight, centerLeft, center, centerRight, bottomLeft, bottomCenter, bottomRight, foot` (default `center`).
- Target order: `"canvas"` → an earlier op `id` → recipe socket → body-base socket → body-base region. A socket is a point, so `anchor` does not move it. The op's own id or a later id is `anchorForwardRef`, even if a socket has that name. If the referenced earlier op left no such pixels (it is on a hidden layer, its `when` is false, it is entirely off-canvas, or it otherwise wrote or erased nothing), the bake fails with `anchorEmpty "<id>"`. The same applies to a `mirrorX` axis that names that op. An earlier op that later ops fully cover or carve away still keeps its box and can be used as an anchor or mirror axis.
- `mirrorX`: `true` or `{axis: "foot"}` mirrors over `foot[0]`; `{axis: "canvas"}` over `(w−1)/2`; `{axis: "<earlier op id>"}` over that op's box centre. `x' = 2A − x`. `false` means no mirror. Not with `stamp` `flip: true`.
- **Mirror seam.** Mirroring copies existing pixels and does not fill gaps. Column `x` is painted by a `shape` only if the shape covers the pixel centre `x + 0.5`. For axis `A`, a left half must paint column `floor(A)` on every row where the halves should join. So make its inner edge reach at least `A + 0.5` when `A` is a whole number, or at least `A` when `A` is a half (such as 10.5). With whole-number coordinates, end a left half at **`floor(A) + 1`** or beyond; start a half drawn on the right at **`ceil(A)`** (its inner edge may be anywhere at or left of that value).
  - Odd canvas width, canvas axis: `w=23`, `A=11`. A left `poly` ending at `x=11` leaves column 11 empty in the centre; end it at `x=12` (minimum `11.5`).
  - Even canvas width, canvas axis: `w=22`, `A=10.5`, between columns 10 and 11. A left `poly` ending at `x=10` leaves a 2 px gap; end it at `x=11` (minimum `10.5`).
  - The same rule applies to the `foot` axis (always a whole number) and to an earlier op's axis. If the op has `at`, measure the absolute position; also make sure `bounds` includes these columns.
- `params`: `{type: "int", default, min?, max?}`, `{type: "bool", default}`, `{type: "ramp", default: ramp name}`. `when: {param, gte?, lte?, eq?}` skips the op unless every listed test passes. On `0518b190`, no op uses a `ramp` param as its material; `when` can only test its value. Change colours with `when`-gated `int` params (§6).
- **One param per `when`.** Each op has one `when` object naming one param. You can combine `gte`, `lte` and `eq` for that same param, but an array of conditions or a condition on two params is rejected with `op[i] bad when`. To make a lamp depend on both `height` and `tint`, use one of these:
  - **Combined param.** Declare one `int` param with a value for each combination (for example 3 heights × 2 tints = values 0..5), and gate the lamp and its frame on that param. List it in `vary.params` to roll it. This replaces two independent rolls with one choice.
  - **Paint and cover.** Paint the lamp over the whole area it can occupy, gated by `tint`, then cover the unwanted parts with frame ops gated by `height`. Later frame ops can darken the lamp through sel-out and AO (§5).
  - **Paint and recolour.** Draw the frame first. For each `height`, paint the lamp window in a marker material used nowhere else in that area (for example `fl_white`). Then, for each `tint`, add a `place` gated by `tint` that covers every possible window position, with `keep` set to the marker material. It recolours only the marker pixels, and the lamp is drawn last. Recolour every marker pixel so none remains.

## 5. Finish passes

`finish: {selout?, ao?: {radius?: 1|2}, dither?: "none"|"bayer4", outline?: "tinted"|"ink"}`. Order: ops → sel-out → AO → dither → outer outline.

- **Outline:** every transparent pixel that 4-touches an authored pixel becomes outline, drawn inside the grid. `"tinted"` (default) darkens the neighbouring material; `"ink"` uses `#2a1630`. The ring also fills enclosed holes (§10).
- **Sel-out** (`selout: true`, default off): a pixel of an earlier op that 4-touches a later op of a different material or role drops 1 ramp step. The order in `ops` decides which side darkens. Draw the frame and surrounding parts first, then draw focal glows, such as lit windows, last, so they keep their colour. The earlier frame pixels that touch the glow then darken instead.
- **AO** (`ao`, default off): back-part pixels within `radius` (default 1) of a later, different part darken by 1 step. This follows the same draw order, and its darkening adds to sel-out.
- **Dither:** per-op `shade.dither: "bayer4"` dithers that op; `finish.dither: "bayer4"` dithers the whole sprite.

## 6. Roll 4 `vary` (implemented, step A2-1k)

`vary: {params?: {name: [min, max]}, shift?: 0..4}`.

- `vary.params`: each name must be a declared `int` param; `[min, max]` are integers with `min ≤ max` inside the param's range. A Roll 4 slot draws each listed param (sorted by name) from its slot seed.
- `vary.shift`: `dx`, `dy` in `[-shift, shift]` move only the sample origin of noise (`vnoise`, `fbm`), `shade.texture` and Bayer dither. Geometry, silhouette, `foot`, sockets, outline, sel-out and AO do not move. The offset is derived from the placement seed on every bake (Mulberry32 at `seed`, one discarded draw per `vary.params` key, then `dx`, `dy`). `stamp.shift` is a different key.
- Colour nudges use `when`-gated `int` params: declare e.g. `"tint": {"type": "int", "default": 0, "min": 0, "max": 2}`, write alternate ops with `"when": {"param": "tint", "eq": 1}` etc. using other slots, and list `tint` in `vary.params` (as `stone-lantern@1` does). There is no `vary.materials`.

## 7. Lint (`recipe-lint` v1) and the 1× gate

Report: `{kind: "recipe-lint", formatVersion: 1, ok, recipeRef, score, metrics, checks}`. Levels `pass | info | warn | fail`; `ok` is false on any `warn` or `fail`. Lint options include `kind` (`character` default, `creature`, `prop`, `building`, `vfx`), `backgrounds`, `frames`. Boxes, fill, foot gap and spans count authored pixels only (not the outline).

| Check | Level | Trips when |
|---|---|---|
| `edgeClip` | warn | authored pixel on `x=0`, `x=w−1`, `y=0`, or `y=h−1` (bottom row exempt when not vfx and `foot[1] ≥ h−1`) |
| `floatIslands` | warn | 4-connected authored components − 1 > 0 (vfx: > 6) |
| `fillRatio` | warn | authored pixels / bbox area outside 0.35..0.92 (vfx 0.25..0.92) |
| `footGap` | warn | not vfx, and `foot[1] − bbox.y1` > 0 or < −1 |
| `vfxGroundShadow` | warn | vfx with `shadow: "auto"` or a non-empty shadow |
| `occludedOps` | warn | an op (not `carve`) wrote pixels but owns none at the end |
| `mirrorWeaponTrap` | warn | character/creature: `mirrorX` on a `weapon` or `held` op |
| `contrastSpan` | warn | max − min luma (0..1) over authored pixels < 0.28 |
| `readability1x` | fail | 1× gate reasons (below) |
| `outlineDoubles` | warn | an outline pixel with no authored 4-neighbour |
| `bgContrast` | warn | only with `backgrounds`: median ΔE < 18 or luma ratio < 1.4 |
| `frameJitter` | warn | only with frames: foot jump > 0 or centroid jump > 1.5 px |
| `tileSeam` | fail | `tile.seamless: true` and the wrap is not continuous |
| `paletteLock` | fail | an opaque pixel outside the palette ramps and outline colours |
| `sdfBoundsHint` | info | canvas ≥ 48×48 and a `shape` without `bounds` |

**1× gate** (`readability1x`): in `lintRecipe`, on v2 it runs only if some op has role `face`, `eyes`, `weapon` or `held`. Face region = pixels of roles `face`, `head`, `eyes`; eyes = role `eyes`; weapon = roles `weapon`, `held`.

**Weapon fallback.** Once the gate runs, if no op has the `weapon` or `held` role, the gate still runs the weapon checks on authored pixels whose final colour is one of the `iron`, `steel` or `leather` colours, when those pixels lie in the outer quarter on the left or right of the silhouette (outline included) and outside the head areas. The head areas are the top 35% of the silhouette and the box `[3, 1, 18, 8]` scaled from 24×28 to the canvas. For example, a small iron thruster on the side of a drone can fail `weaponTooSmall`. If the sprite has no weapon, paint side parts with another ramp whose colours differ (such as `steel8` instead of `iron`) or move those parts toward the middle. Another role, such as `trim` or `legs`, does not exempt them, and `roof_wood` step 0 has the same colour as `leather` step 0. If the sprite has a real weapon, give it `weapon` or `held`; then `lintRecipe` checks only pixels with those roles.

**Roll 4 runs the 1× gate differently.** `rollVariants` runs `gateReadability1x` on all four candidates without passing any op roles. It does not skip props, and it always uses the colour fallbacks: `iron`, `steel` and `leather` colours on the sides count as a weapon, and `skin` colours in the head areas count as a face. If either the gate or Art Health fails, the candidate gets `keeper: false` and is dimmed; the recipe can still be saved. A crate with two `roof_wood` step 0 pixels on its side scored 100 in `lintRecipe`, but Roll 4 rejected it as `weaponTooSmall`. Roles marked `weapon` or `held` also do not change what Roll 4 checks. To avoid this, keep `iron`, `steel` and `leather` colours, and any shared colours such as `roof_wood` step 0, off the sides of the sprite, or make those coloured parts large and distinct enough to pass the weapon checks. Keep `skin` colours out of the head areas of an untagged prop unless it should pass the face checks. Then check all four Roll 4 candidates for `keeper: true`, because clean lint alone does not guarantee it.

- `faceTooSmall`: largest face component + eye pixels < `max(8, round(12 × clamp(w·h/672, 0.75, 2.5)))` (12 at 24×28).
- `eyesMerged`: one eye cluster, ≥ 3 eye pixels, and eye-box width ≥ 4.
- `eyeTooSmall`: no eyes, or an eye cluster under 2 px.
- `eyeContrast`: mean luma gap between eye pixels and adjacent face/head pixels (not other eye pixels) < 0.25. With no adjacent face pixel, the gap to all neighbours is used (0 if none).
- `weaponTooSmall`: largest weapon cluster < 4 px. `weaponBroken`: more than 1 gap along the weapon's long axis.
- `weaponMerged`: fewer than 60% of the weapon's border contacts are outline or differ by ≥ 0.18 luma.
- `speckle`: more than 1 opaque non-outline pixel in the face box or weapon whose colour differs from all 8 neighbours.

**Colourblind checks** (`colour-lint` v1): on `0518b190` only the colour maths is shipped (`src/art/cvd.ts`, `cvdPairVerdict`: a pair warns when its lowest CIEDE2000 distance across normal, protanopia, deuteranopia and tritanopia is below 20). It checks stage colours (team colours, hazards, highlights, HP bars), not recipe files, and `lintRecipe` does not run it. For a recipe: separate parts by value (light vs dark steps) and shape, not by hue alone, and keep ally/enemy markings readable in greyscale.

## 8. Macros (M1–M8)

- **M1** Grounded: `foot: [cx, h − 2]`, lowest authored row on `foot[1]`, `"shadow": "auto"`.
- **M2** Face: face ≥ 12 px at 24×28; two separate eye clusters of ≥ 2 px with a 1 px face gap; eye/face luma gap ≥ 0.25 (dark `iron` eyes on a light face, or bright eyes in a dark hood).
- **M3** Weapon separation: dark cloak/body, light weapon (or the reverse), `finish: {selout: true, ao: {radius: 1}, outline: "tinted"}`.
- **M4** Hands: `mirrorX: {axis: "canvas"}` only for symmetric legs, arms, horns. Never `mirrorX` on `weapon`/`held`; draw each hand, overlapping its hand socket by ≥ 1 px.
- **M5** Carve: give `carve` a `target` layer; leave ≥ 2 px of solid mass.
- **M6** Roof: `roofGable` last, `shade: {kind: "sphere", texture: "shingle"}`, `light: "none"`, tight `bounds`, overhang ≥ 2 px inside the edges.
- **M7** Tree: tapered trunk capsule with two root flares on the foot row; three overlapping canopy tiers, steps 2 → 4 → 6, `texture: "leafCluster"`.
- **M8** VFX: `"shadow": []`; three or four concentric ramps; ≤ 6 detached sparks, inset ≥ 2 px.

## 8a. Art direction before lint

Lint-clean does not mean good-looking. Look at the baked sprite at 1× and at an enlarged size before you finish.

- **Silhouette first.** Block in the large masses with shapes at least 3 px thick before adding detail. The silhouette alone should show what the subject is.
- **Margin.** Keep authored pixels at least 1 px inside the left, right and top edges. For a grounded sprite, set `foot[1] = h − 2` and put the lowest row there. Keep the head and anything above it off row 0.
- **Value grouping.** Start each large mass with one value step. Separate touching parts by at least 2 ramp steps or by material. Use the darkest steps for recesses and the lightest for the focal point, such as a face, blade or lamp.
- **One light.** Light comes from the top-left (`LIGHT` in `src/art/blocks.ts`). Make top and left faces lighter and bottom and right faces darker. Use this one direction for the whole sprite.
- **Thin details.** Make blades, limbs and frame pieces at least 3 px thick. Anything thinner tends to read as a dark band at 1× because of its outline. Avoid open holes and spokes until A2-1m (§11).
- **Colour budget.** Use 4–5 ramps at most in one baked sprite. Use `outline: "ink"` when the sprite is near 16 colours, and check `metrics.uniqueColors` after baking.


## 8b. Foliage and ground tiles

**CN-040 keys — available after CN-040 lands. Do not use them yet.** On `ef605cce` both readers reject them: `tile.wrap` → `bad tile`, a `clump` → `op[i] unknown op "clump"`, `shade.texture: "leafBunches"` → `op[i] bad texture`.

- `"tile": {"wrap": "ops"}` makes op pixels and `carve` masks that cross a canvas edge continue on the opposite edge, so a ground tile can repeat without a cut tuft. It does not change `tile.seamless`, which still makes the torus-noise tile.
- `clump` draws one seeded leaf bundle: `x`, `y` centre, `rx`, `ry`, optional `seed`, `mat`. Different `seed` values, or different placement seeds, change the bundle. It takes `id`, `at`, `mirrorX`, `layer`, `role` and `when` like `ellipse`. A `mirrorX` copy keeps the mirrored shape, but its tones are recomputed with top-left lighting, so it is not lit as a mirror image.
- `shade.texture: "leafBunches"` shades a canopy in rounded bunches, each mostly one lighter or darker tone, lit from the top-left. `leafCluster` stays as it is; keep it for the existing pine and canopy recipes.

These techniques use ops that already work on `ef605cce`. `scatterAlong` and `edgeBreak` are technique names only: they are not stored ops or macros (the shipped macros are M1–M9).

- **Clumps along edges and paths (`scatterAlong`).** Repeat `stamp`, `put` or `ellipse` ops along the edge or path, changing position and step so the spacing is uneven. After CN-040, use `clump` for each bundle, and `tile.wrap: "ops"` when a bundle should cross the tile edge.
- **Notch and tip (`edgeBreak`).** Cut a small notch with `carve` (give it a `target` layer), then put a 1–2 px tip beside the notch with `put` or `stamp`, one step lighter on the lit side.
- **Low-contrast ground scatter.** Scatter a few pixels or small stamps in steps next to the ground step, so the ground stays quiet. Keep the scatter off the focal point.
- **Multi-material pixel art.** A `place` legend value is `{mat, step}`, so one `place` can paint several materials:

```json
{"op": "place", "x": 2, "y": 2, "rows": ["ggll", "glll", ".gl."], "legend": {"g": {"mat": "grass", "step": 2}, "l": {"mat": "leaf", "step": 4}}}
```

- **Layers.** Declare every layer in `layers` before an op names it. An op whose `layer`, or a `carve` whose `target`, is not declared is `op[i] unknown layer "…"`. `visible: false` skips that layer's ops.
- **Holes.** CN-039 `finish.holes: "open"` opens every enclosed hole, of any size: an enclosed hole is any non-authored area that cannot reach the canvas border through non-authored pixels (CN-039 §4.4). A 3×3 limit described only today's filled ring, not a limit of `"open"`. Available after A2-1m, like the other CN-039 keys (§11).
- **Tile-filling props.** A prop that fills its tile, such as a ground tile, may ship with the `fillRatio` warning accepted, case by case. Other warnings still need a fix or a recorded reason.

## 9. Messages authors hit

Both readers (`readRecipeDoc`, `validateArtRecipe`) share one grammar and give the same reasons.

`recipeInvalid`: `unknown key` (top level) · `op[i] unknown key` · `invalid header` · `invalid size` · `invalid metrics` · `invalid shadow` · `ops must be non-empty array` · `params must be object` · `param "<k>" must be object` · `param "<k>" unknown type` · `param "<k>" bad int|bad bool|bad ramp` · `param "<k>" int range` · `materials must be object` · `bad material slot "<k>"` · `unknown ramp "<m>"` · `unknown material "$x"` · `op[i] bad material` · `layers must be array` · `bad layer` · `duplicate layer id "<id>"` · `op[i] unknown layer "<id>"` · `sockets must be object` · `bad socket "<k>"` · `unknown bodyBase "<b>"` · `bad finish` · `bad tile` · `bad vary` · `bad vary param "<k>"` · `op[i] invalid` · `op[i] unknown op "<op>"` · `op[i] part is not an op` · `base only allowed at ops[0]` · `unknown base "<id>"` · `op[i] bad id` · `duplicate op id "<id>"` · `op[i] bad part` · `op[i] bad when` · `op[i] unknown role "<r>"` · `op[i] unknown tone "<t>"` · `tone conflicts with step/shade` · `light conflicts with shade/tone` · `op[i] bad put` · `op[i] bad put value` · `op[i] bad rect|ellipse|stamp|place` · `op[i] bad stamp pixel` · `op[i] bad place keep` · `op[i] bad legend "<c>"` · `op[i] unknown legend "<c>"` · `shade must be object` · `bad shade` · `flat needs step or shade` · `flat step out of range` · `flat shade out of range` · `bad sphere shade` · `bad noise` · `op[i] bad texture` · `op[i] bad dither` · `texture conflicts with noise` · `op[i] bad sdf node` · `op[i] unknown sdf kind "<k>"` · `op[i] bad circle|box|roundBox|capsule|poly|triangle|arc|roofGable` · `op[i] bad union|intersect|smin items` · `op[i] bad smin k` · `op[i] bad bounds` · `op[i] bad light` · `op[i] bad carve mask` · `op[i] bad at` · `dx/dy must be inside at` · `op[i] unknown anchor "<a>"` · `unknown anchor target "<n>"` · `anchorForwardRef` · `op[i] bad mirrorX` · `mirrorX conflicts with flip` · `kind must be art-recipe`. The project reader also reports `filename mismatch`.

`recipeOverBudget`: `size exceeds 256` · `too many ops` · `too many params` · `materials exceeds 16` · `layers exceeds 16` · `sockets exceeds 32` · `vary params exceeds 16` · `sdf nodes exceeded 16` · `sdf depth exceeded 4` · `file exceeds 64 KiB`; at bake: `pixel writes exceeded 262144` · `sdf evaluations exceeded 2097152`.

Bake-only `recipeInvalid`: `anchorEmpty "<id>"`.

## 10. Common mistakes

- **Solid-disc wheels.** `subtract` makes a real hole, but the outline ring paints every transparent pixel next to the art, holes included. The pelican's wheel holes became solid dark discs (70 enclosed outline pixels).
- **Double outline bands.** A thin capsule (radius about 0.7–0.9) gets an outline on both sides, so the frame, handlebars and legs read as dark bands.
- **Foot baseline.** Lowest authored row above `foot[1]` warns `footGap`; authored pixels on the bottom row warn `edgeClip`, except on non-vfx recipes when `foot[1] ≥ h−1`. Bottom-row pixels on the left or right edge still warn, and vfx warns on the bottom row regardless of `foot`. Use `foot[1] = h − 2` and end the art there.
- **Edge clip.** Keep authored pixels at least 1 px inside the left, right and top edges so the outline fits.
- **Eyes.** Eyes too close in value to the face fail `eyeContrast`; a single wide dark bar fails `eyesMerged`; 1 px eyes fail `eyeTooSmall`.
- **Weapon separation.** A weapon in the same value as the body behind it fails `weaponMerged`.
- **Self-referencing `at`.** An op whose `at` names its own `id` is `anchorForwardRef`; give the op a different id from the socket.
- **Hidden ops.** An op fully covered by later ops warns `occludedOps`.

## 11. Worked example: pelican on a bike

`pelican-bike@1` (v2, 36×32, `foot [18, 27]`) validates and bakes on `0518b190`, and `lintRecipe` reports `ok: true`, score 100. Its wheels are `subtract` rings, and it rolls colour through `when`-gated params.

The ops paint the bike first, then the pelican and its details. The leg is a `union` of three thin `capsule`s, from the saddle down to the crank. For each `plumage` value, `smin` trees blend the body (two circles, a tail `triangle` and a neck `capsule`), the wing (two tapered capsules) and the head (a circle and a crest `triangle`, role `head`). The body uses `lightShift` shading and the flat wing is one step below the body's `base`. Under each `beak` value, the pouch is an `smin` of a circle and a capsule in `roof_red`, and the gold bill is a tapered capsule painted over it. The eye is a 2 px `put` of dark `iron` with `"role": "eyes"`, `"points": [[20, 5], [20, 6]]`. The default mirrored wheel is below.

```json
{ "op": "shape", "id": "tire_m", "layer": "wheels", "role": "trim", "mat": "$tire", "light": "none",
  "shade": { "kind": "flat", "step": 1 }, "mirrorX": { "axis": "canvas" }, "when": { "param": "wheels", "eq": 1 },
  "tree": { "kind": "subtract", "a": { "kind": "circle", "c": [8.5, 23.3], "r": 5 }, "b": { "kind": "circle", "c": [8.5, 23.3], "r": 3.3 } } }
```

```json
"vary": { "params": { "beak": [0, 2], "wheels": [0, 2], "bike": [0, 2], "plumage": [0, 1] }, "shift": 1 },
"finish": { "selout": true, "ao": { "radius": 1 }, "dither": "none", "outline": "ink" }
```

Its faults are the two in §10: filled wheel holes and dark bands on the thin frame capsules.

**Reference files in `data/recipes/`.** `stone-lantern@1` (v2, 20×28) is a reusable build: a `roundBox` base with `brick` texture, a `rect` post, a lamp `rect` with `sphere` shading, a `roofGable` cap with `shingle` texture, and two moss `put` ops. Its `when` conditions swap the post and cap by `height` and the lamp material by `tint`, and choose how much moss to paint; `vary` rolls all three params. Copy its construction. `moss-crate@1` is v1 (`"formatVersion": 1`): it still loads, but it is not a model for a v2 recipe.

**CN-039 keys — available after A2-1m. Do not use them yet.** They are in the format (r49) but not implemented: on `0518b190` both readers reject them. The variant `pelican-bike-cn039@1` adds `"holes": "open"` to `finish` and is rejected with `recipeInvalid` `bad finish`; a per-op `"outline": false` is rejected with `op[i] unknown key`.

```json
"finish": { "selout": true, "ao": { "radius": 1 }, "dither": "none", "outline": "ink", "holes": "open" }
```

```json
{"op": "shape", "id": "frame_r", "layer": "frame", "role": "trim", "mat": "$bike_red", "light": "none", "shade": {"kind": "flat", "step": 3}, "when": {"param": "bike", "eq": 0}, "outline": false,
  "tree": {"kind": "union", "items": [{"kind": "capsule", "a": [8.5, 23.3], "b": [17.5, 23.8], "r": 0.85}, {"kind": "capsule", "a": [8.5, 23.3], "b": [14.5, 17.5], "r": 0.8}, {"kind": "capsule", "a": [17.5, 23.8], "b": [14.2, 16], "r": 0.85}, {"kind": "capsule", "a": [14.5, 17.5], "b": [23.2, 16.5], "r": 0.85}, {"kind": "capsule", "a": [17.5, 23.8], "b": [23.2, 17], "r": 0.85}, {"kind": "capsule", "a": [23.2, 16.5], "b": [26.5, 23.3], "r": 0.85}]} }
```

Once A2-1m lands: `outline?: boolean` and `selout?: boolean` (default `true`) on `put`, `rect`, `ellipse`, `stamp`, `place`, `shape` only; `outline: false` stops that op's pixels seeding the outline ring; `selout: false` stops sel-out/AO darkening them. `finish.holes?: "fill" | "open"` (default `"fill"`); `"open"` leaves enclosed holes transparent. On the pelican, both together clear 94 outline pixels: the wheels become rings and the thin parts lose their bands.
