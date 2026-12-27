# CN-037: `art-recipe` v2 (`formatVersion: 2`) (format only)

Filed by: Data & Save Format Keeper, 2026-12-27 London. Asked by Chief Of Staff (Phase 1c.2 auto-handoff after Wave 1 closed at `91d6aa40`, `FLOOR 1664`).
Source rulings: DSK `art-recipe` v2 & Bake Sketchbook Data Contract (locked, sha256 `e27ebfc2…`), Engine Architect architecture spec §6 (data-contract boundary), and the DSK rulings confirmed by the Engine Architect (`mirrorX` per op, Roll-4 hash seeds, separate `bodyBase`).
Number: **CN-037**. `CN-036` stays reserved for the `TE-*` offline share-code envelope.
Kind: format only, additive, opt-in. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, `stage` **v2**, `behaviour-setup` **v3**, and `art-recipe` stays outside `CoreDocKind`. Old projects and all v1 recipes load unchanged.

Doc: project-format **r48** (§2, §6.10, §6.11, §13, §16), staged with this CN and CN-038.

## 1. Version guard (same order as `src/project/read/recipe.ts`)

| Input `formatVersion` | v1 reader (`91d6aa40`) | v2 reader (this CN) |
|---|---|---|
| missing or non-integer | `recipeInvalid`, reason `formatVersion must be integer`, no `needsMigration` | **unchanged** |
| `1` | loads (frozen v1 path, CN-032) | loads through the **frozen v1 path**, byte-identical pixels, same warnings |
| `2` | `recipeInvalid`, reason `formatVersion must be 1`, `needsMigration: true` | loads as v2 |
| any other integer (`0`, `3`, …) | `recipeInvalid` + `needsMigration: true` | `recipeInvalid` + `needsMigration: true` |

- Severity unchanged: **H4** in a selected stage's closure, **Warning** when unused.
- v1 files are never rewritten. A v2 file is never saved back as v1, and "Save as v1" is not offered in Waves 1–2. The editor writes `formatVersion: 2` only when a v2 field or op is added (a normal, undoable edit).
- v2-only keys inside a `formatVersion: 1` file (e.g. `materials`, or `id` on an op) are an unknown key → `recipeInvalid` (`unknown key`), exactly as v1 rejects them today.
- An old engine opening a v2 file reports `needsMigration: true`, the correct H4 "art can't be produced" outcome.

## 2. Top-level v2 envelope

`DOC_KEYS_V1` = `kind, formatVersion, id, version, name, size, foot, k, footprint, params, ops, shadow`.
`DOC_KEYS_V2` = `DOC_KEYS_V1` + `materials, layers, bodyBase, sockets, finish, tile, vary`. Any other key → `recipeInvalid` (`unknown key`).

| Field | Type | Rule |
|---|---|---|
| `kind`, `id`, `version`, `name`, `size`, `foot?`, `k?`, `footprint?`, `params?` | as v1 | unchanged rules and defaults (`foot` default `[Math.floor(w/2), h-1]`, `k` default `1`) |
| `formatVersion` | `2` | §1 |
| `ops` | array | Required, the single canonical execution array (`1..256`), painter's order |
| `materials?` | `Record<string, string>` | `<= 16` slots. Slot key `/^[a-z][a-z0-9_]{0,23}$/`. Value = a `src/art/palette.json` ramp name (unknown → `recipeInvalid`, `unknown ramp "<v>"`). `"$custom:<id>"` is not valid in v2 (`unknown material`). |
| `layers?` | `{ id, name?, visible?, locked? }[]` | Metadata only (`<= 16`). `id` `/^[a-z][a-z0-9_-]{0,31}$/`, unique. `name` 1–40 chars. `visible` absent = `true`; `false` skips ops of that layer (they still count toward `ops.length`). `locked` absent = `false`, editor-only. **No `layers[].ops`**: draw order is always `ops[]` order. |
| `bodyBase?` | string | `"<id>@<version>"` of a built-in `body-base` v1 (CN-038), e.g. `"arbiter-v2b@1"`. Registers sockets/regions only and **paints nothing**. `base` stays the `ops[0]`-only built-in (`"crate"`). Unknown → `recipeInvalid` (`unknown bodyBase "<v>"`). |
| `sockets?` | `Record<string, [int, int]>` | `<= 32`. Name `/^[a-z][A-Za-z0-9_]{0,31}$/`. `x` in `0..w-1`, `y` in `0..h-1`. `_L`/`_R` are screen-space (viewer left/right). |
| `finish?` | `{ selout?, ao?: { radius? }, dither?, outline? }` | §6 |
| `tile?` | `{ seamless?: boolean, variants?: 1..4 }` | `seamless` absent = `false`; `variants` absent = `1` |
| `vary?` | `{ params?: Record<name, [min, max]>, shift?: int }` | CN-038 §6 |
| `shadow?` | `Shadow[]` \| `"auto"` | `Shadow[]` = exact CN-030 shape. `"auto"` = contact shadow from the bottom `SHADOW_AUTO_FOOT_ROWS = 3` rows, `SHADOW_AUTO_DX = 0.6`, `SHADOW_AUTO_RY = 1.5`. Any other string → `recipeInvalid` (`invalid shadow`). |

## 3. Common v2 op keys and anchors

- `when?` unchanged. `id?` `/^[a-z][a-z0-9_-]{0,31}$/`, unique (duplicate → `duplicate op id "<id>"`), not on `base`. `layer?` must name a `layers[].id` (`op[i] unknown layer "<id>"`). `part?` optional name `/^[a-z][a-z0-9_-]{0,31}$/`; `part` as an op → `op[i] part is not an op`.
- `role?`: closed 12-value enum `"face" | "head" | "eyes" | "weapon" | "held" | "cloak" | "body" | "hair" | "legs" | "roof" | "wall" | "trim"`. Absent = `"none"` in the op table.
- `at?`: object form `{ "of": "canvas" | string, "anchor"?: AnchorName, "dx"?: int, "dy"?: int }`, or socket string form `"at": "hand_R"` with sibling `dx?`/`dy?`. Sibling `dx`/`dy` with the object form → `dx/dy must be inside at`. `anchor` absent = `"center"`; anchors `topLeft, topCenter, topRight, centerLeft, center, centerRight, bottomLeft, bottomCenter, bottomRight, foot`; halves use `Math.floor`. `dx`, `dy` integers `-256..256`, absent `0`.
- Target order: `"canvas"` → an **earlier** op `id` → recipe `sockets` → `bodyBase` socket → `bodyBase` region. A target equal to the id of the same or a later op → `anchorForwardRef`, even if another name matches. No target → `unknown anchor target "<name>"`.
- Position fields become offsets from the resolved point when `at` is present (`rect`/`stamp`/`place` `x`,`y`; `ellipse` `cx`,`cy`; `put` points; `shape`/`carve` coordinates); otherwise they stay absolute and required as in v1.

## 4. `tone`, `mirrorX`, new ops

- `tone?` `"dark" | "shadow" | "mid" | "light" | "rim"` on `put`, `rect`, `ellipse`, `shape`. On `put`, at most one of `step`, `shade`, `tone`. On `rect`/`ellipse`, `tone` needs `"shade": { "kind": "flat" }` with no `step`/`shade` inside. Conflict → `tone conflicts with step/shade`. Step = `roundEven(t × (N − 1))` with `t` = 0, 0.25, 0.5, 0.75, 1.
- `mirrorX?` `boolean | { "axis": "foot" | "canvas" | "<opId>" }`, **per op only** (no document-level mirror). `true` = axis `"foot"`, `A = foot[0]`; `"canvas"` → `A = (w − 1) / 2`; op id → centre x of that earlier op's box. Column `x` maps to `x' = 2A − x`. **No `_L`/`_R` socket swap.** Shading is evaluated at the destination pixel, so the top-left sun is kept. `stamp.flip: true` with `mirrorX` → `mirrorX conflicts with flip`. Not on `base` or `carve`. CN-034 (no prop mirroring) untouched.
- `shape`: `{ op: "shape", mat, tree, bounds?, shade?, light?, tone? }`. SDF node kinds: `circle`, `box`, `roundBox`, `capsule`, `poly` (3..32 points), `triangle`, `arc`, `roofGable`, `union`, `intersect`, `subtract`, `smin`. `union`/`intersect`/`smin` take 2..8 items. `light` absent = `"topLeft"`; `shade` or `tone` with `light: "topLeft"` → `light conflicts with shade/tone`. Unknown kind → `recipeInvalid`.
- `carve`: `{ op: "carve", mask: { kind: "rect", … } | { kind: "ellipse", … } | { kind: "shape", tree }, target?: "<layerId>" }`. Separate op; sets masked pixels transparent. May not carry `mat`, `tone`, `shade` or `mirrorX`.
- v1 ops `base`, `put`, `rect`, `ellipse`, `stamp`, `place` keep their v1 keys and may add the common v2 keys. v2 `shade` may add `texture?` `"shingle" | "brick" | "bark" | "leafCluster"` and `dither?` `"bayer4"`; `texture` with `noise` → `texture conflicts with noise`.

## 5. Caps (Law 13)

All CN-032 caps stay: `size.w, size.h <= 256`, `ops.length <= 256`, `params` keys `<= 16`, pixel writes `<= 262,144`, file `<= 65,536` bytes, project recipes `<= 256`. New v2 caps, all `recipeOverBudget`: `materials` `<= 16`, `layers` `<= 16`, `sockets` `<= 32`, `vary.params` `<= 16`, SDF nodes per `shape` `<= 16` (`sdf nodes exceeded 16`), SDF depth `<= 4` (`sdf depth exceeded 4`), SDF evaluations per bake `<= 2,097,152` (`sdf evaluations exceeded 2097152`, bake time).

## 6. `finish`

`selout?` bool (absent `false`); `ao?` `{ radius?: 1 | 2 }` (radius absent = `1`); `dither?` `"none" | "bayer4"` (absent `"none"`); `outline?` `"tinted" | "ink"` (absent `"tinted"`). All absent = off, so the v1 look is kept. Order: ops → sel-out → AO → dither → outer outline. Unknown keys or values → `recipeInvalid`.

## 7. Canonical hash, readers, errors

- Canonical form = RFC 8785 (JCS), UTF-8, SHA-256 lowercase hex. Vector: `data/recipes/moss-crate@1.json` → `48148adc285cee0a9b20347f9a6a3949f52088f88ac79d672ad30b6d4913ab0b`.
- **Two readers, one grammar.** `src/project/read/recipe.ts` (`readRecipeDoc`) and `src/art/recipe-validate.ts` (`validateArtRecipe`) accept and reject the same v2 grammar, keys, caps and reasons, proven by one shared fixture set (`tests/fixtures/recipe-parity/cases.json`) run against both. The `DSK-v2` slices put the v2 grammar in one shared module, `src/types/art-recipe-v2-grammar.ts`, which both readers call. The shipped v1 reason differences stay as they are (e.g. `formatVersion must be 1` vs `formatVersion must be integer 1`; `base only at ops[0]` vs `base only allowed at ops[0]`). Under v2 both report `needsMigration: true` for integers other than 1 and 2.
- Still exactly six hard errors **H1–H6**. v2 document errors are H4 `recipeInvalid`; v2 cap errors are H4 `recipeOverBudget` (H4 in closure, Warning unused). `recipeParamInvalid`, `shadowInvalid`, `unknownFile`, H2 `invalidValue`, H3 `recipeRefMissing` unchanged. `didYouMean` is an optional hint and changes no code or severity.
- `anchorEmpty` and the SDF evaluation cap are bake-time checks (they need pixels), reported with the same codes when the v2 interpreter ships (`A2-1a`+).

## 8. `src/types/core-types.ts` untouched
- `src/types/core-types.ts` is not changed and stays frozen at its pinned sha256 (`897d51db`). `tools/art-bake/body.ts` stays `4977e22c`.
