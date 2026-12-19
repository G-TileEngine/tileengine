# CN-032: data art recipes (`art-recipe` v1) and `objects[].recipe` (format only)

Filed by: Data & Save Format Keeper, 2026-12-18 London. Asked by the Engine Architect (RE Milestone 1 design pass, CoS-approved 6-step cut `RE1a`–`RE1f`, base `cb17d73f`).
Source rulings: DSK 2026-11-29 R3 notes (`docs/maker/ux/maker-overhaul-plan.md` §(h)) and DSK 2026-12-18 6-point RE Milestone 1 ruling.
Number: **CN-032**.
Kind: format only, additive, render only for `objects[].recipe`. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`, and `art-recipe` stays outside `CoreDocKind`). No version bump, no migration: `map` stays **v5**, and old maps load unchanged.

Doc: project-format **r45** (§2, §6.4, §6.10, §7.2, §13, §16), staged with this CN.

**Text sync r46 (2026-12-19, project-format r46):** wording only, matched to shipped RE Milestone 1 on `main` (`4beb5196`, RE1f `7f0aef56`): RE1c `seed` uint32 and bake tile chain (DSK 2026-12-18), RE1f frozen PNG export with `recipeExportDeferred` removed, and the QA r45 notes (`src/art/` vs `tools/art-bake/recipes/`, built-in base ids, shipped codes for filename mismatch, invalid JSON, misplaced/duplicate `base`, missing/non-integer `formatVersion`). No rule changes otherwise.

## 1. Document kind `art-recipe` v1 (`recipes/<id>@<version>.json`)
- Stored at **`recipes/<id>@<version>.json`** inside `<name>.tileproj/` (e.g. `recipes/moss-crate@1.json`), kept separate from `sprite-recipes/` (Sprite Studio).
- A file in `recipes/` whose `kind !== "art-recipe"` or whose filename does not match `<id>@<version>.json` is skipped with `unknownFile`.
- **r46 (shipped):** a matching filename whose document `id` or `version` differs from the filename's `<id>@<version>` fails with `recipeInvalid` (reason `filename mismatch`): **H4** when that ref is used on a selected stage's map, warning when unused. A `recipes/*.json` file that is not valid JSON stops the project from opening (`unreadable`, "Can't open: <path> …", `tools/maker/project-files.ts`); JSON that is not an object is refused the same way ("is not a JSON object").
- **Envelope:**
  - `kind`: `"art-recipe"`
  - `formatVersion`: `1` (any other integer fails with `needsMigration: true`; **r46 shipped:** missing or non-integer fails with `recipeInvalid`, reason `formatVersion must be integer`, no `needsMigration`; H4 in closure, warning when unused)
  - `id`: `/^[a-z0-9][a-z0-9_-]{0,47}$/`
  - `version`: integer `>= 1` (immutable once published; projects pin `"<id>@<version>"`)
  - `name`: string (1–40 chars)
  - `size`: `{ w: int, h: int }` (`1..256` each)
  - `foot?`: `[int, int]` (default `[Math.floor(w / 2), h - 1]`)
  - `k?`: finite number `> 0` (default `1`)
  - `footprint?`: `[int, int]` (`>= 1` each; picker default only, same as CN-031 §4; placement `objects[].footprint` wins)
  - `params?`: `Record<string, { type: "ramp" | "int" | "bool", default: string | number | boolean, min?: number, max?: number }>` (max 16 keys)
  - `ops`: non-empty array (`1..256` entries) of strictly declarative JSON ops (no JS callbacks, code strings, or expressions)
  - `shadow?`: optional `Shadow[]` in exact CN-030 shape (`["e", cx, cy, rx, ry]` | `["p", [[x, y], ...]]`, asset px from `foot`, y-down; same `shadowInvalid` warning)

## 2. Locked M1 `ops[]` vocabulary
- **`base`** *(optional, allowed only at `ops[0]`)*: `{ "op": "base", "id": string }` — renders a named built-in base recipe from `src/art/` onto the grid before later ops layer on top (M1 built-in base id: `"crate"`). **r46:** `src/art/` is the shipped runtime art module (shared interpreter, bases, cache, validator); `tools/art-bake/recipes/` holds the offline bake scripts and is not read by projects. `base.id` is a bare key of `BASES` in `src/art/bases.ts` (today `"crate"`), not an `<id>@<version>` ref. A `base` after `ops[0]` (including a duplicate `base`) fails with `recipeInvalid` (reason `base only at ops[0]` / `base only allowed at ops[0]`); an unknown `base.id` fails with `recipeInvalid` (reason `unknown base "<id>"`); H4 in closure, warning when unused.
- **`put`**: `{ "op": "put", "points": [[x, y], ...], "mat": "<ramp>", "step"?: int, "shade"?: 0..1 }`.
- **`rect`**: `{ "op": "rect", "x": int, "y": int, "w": int, "h": int, "mat": "<ramp>", "shade": ShadeSpec }`.
- **`ellipse`**: `{ "op": "ellipse", "cx": number, "cy": number, "rx": number, "ry": number, "mat": "<ramp>", "shade": ShadeSpec }`.
- **`stamp`**: `{ "op": "stamp", "x": int, "y": int, "mat": "<ramp>", "rows": string[], "flip"?: boolean, "shift"?: int }` — digit grid (`0`–`8` ramp steps, `.` or space transparent).
- **`place`**: `{ "op": "place", "x": int, "y": int, "rows": string[], "legend": Record<string, { "mat": "<ramp>", "step": int }>, "keep"?: "<ramp>"[] }` — multi-material legend grid; `keep` restricts writes to cells whose current material is listed.
- **Optional `when` guard on any op:** `"when"?: { "param": string, "gte"?: number, "lte"?: number, "eq"?: string | number | boolean }`.
- **`ShadeSpec`** *(for `rect` / `ellipse`)*:
  - `{ "kind": "flat", "step": int }` or `{ "kind": "flat", "shade": number }` (`0..1`)
  - `{ "kind": "sphere", "cx"?: number, "cy"?: number, "r"?: number }`
  - `{ "kind": "lightShift", "base": int, "delta": int }`
  - Optional `"noise"?: { "kind": "vnoise" | "fbm", "scale": number, "amp": number, "octaves"?: int, "salt"?: int }` driven by placement `seed` (default `0`).

## 3. `map.objects[].recipe` (mutually exclusive with `assetId`)
- Each `map.objects[]` entry carries **exactly one** of `assetId` or `recipe: { ref: "<id>@<version>", params?: Record<string, string | number | boolean>, seed?: uint32 }`.
- Both present or neither present, a malformed `ref` (`/^[a-z0-9][a-z0-9_-]{0,47}@[1-9][0-9]*$/`), or a bad `seed` is **H2** (`invalidValue`). **r46 (RE1c ruling, DSK 2026-12-18):** `recipe.seed` is **uint32** `0..4294967295`; absent reads as `0`; anything else (negative, non-integer, `> 4294967295`, wrong type) is **H2** (`invalidValue`).
- Unknown key or out-of-range value in `recipe.params` warns **`recipeParamInvalid`** and uses the recipe's declared default (stored value kept, Law 10).
- Stays outside pinned `CoreMapObject`: the core grid only sees `at`, `footprint`, `blocks`, `blocks_los`, and `blocks_shots`.

## 4. Validation, budgets & cache key (still 6 hard errors H1–H6)
- **Missing recipe ref** (`objects[].recipe.ref` not found in `recipes/`; **r46:** built-ins are bases named by `base.id`, not refs): **H3** (`recipeRefMissing`, detail `{ ref, objectId, mapId }`) — closes open conflict 4.
- **Unreadable doc, newer `formatVersion`, unknown op, or style-rule violation** (unknown palette ramp, out-of-range step, illegal dimensions): **H4** (`recipeInvalid`, detail `{ ref, reason }`) when in a selected stage's closure; **Warning** when unused. User/AI recipe import rejects style violations at import time (open conflict 5).
- **Budgets (hard caps on read/run, Law 13):** `size.w, size.h <= 256` (max 65,536 px), `ops.length <= 256`, `params` keys `<= 16`, pixel writes per bake `<= 262,144`, file size `<= 64 KiB`, project recipes `<= 256`. Exceeding any cap refuses that recipe with **`recipeOverBudget`** (**H4** in closure, **Warning** when unused).
- **Derived cache:** Baked pixels are **never stored** in the project. Editor and Test bake on demand into a bounded LRU cache (e.g. `<= 64` entries / `<= 8 MiB`) keyed by `(ref, canonicalParams, seed, tile)`, where `canonicalParams` is sorted declared keys with defaults folded in, `seed` defaults to `0` (Law 12), and `tile` is the map's resolved tile size (**r46:** `map.tile`, `min(w, h)` when not square -> `settings.tileSize` -> `16`, r42 D1).

## 5. Export frozen output & demo parity
- `recipes/` is **never exported**; built games ship frozen output only.
- ~~In `RE1a`–`RE1e`, Export refuses any selected stage containing `objects[].recipe` with **H4** (`recipeExportDeferred`).~~ **r46:** historical; `RE1f` shipped and `recipeExportDeferred` is removed.
- Since `RE1f` (`7f0aef56`, shipped), Export freezes each referenced `(ref, canonicalParams, seed, tile)` into a content-addressed PNG in the exported bundle's `assets/`, strips `recipes/` from the export closure, and rewrites the exported map's `objects[]` entry to `assetId` (leaving the source project untouched). **r46 shipped detail:** `tools/export/bake-recipes.ts` writes each baked PNG as `<assetId>.png` with `assetId` = `asset_` + first 16 hex of SHA-256 of the PNG bytes, adds its asset entry to the exported `project.json`, and removes `recipe` from the rewritten entry; `recipes/` stays out through `tools/export/game.ts` `KEEP_OUT`.
- `RE1e` may add `recipes/moss-crate@1.json` and one non-overlapping placement to `data/templates/demo.tileproj` and `fixtures/demo.tileproj` in byte-identical parity (avoiding spawns, units, and blocking footprints; keep export tests green if any run on `demo.tileproj` before `RE1f`).

## 6. `src/types/core-types.ts` untouched
- `src/types/core-types.ts` is not changed and stays frozen at its pinned sha256 (`897d51db`).
