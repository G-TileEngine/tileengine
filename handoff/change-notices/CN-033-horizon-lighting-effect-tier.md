# CN-033: stage horizon, lighting presets and `effectTier` (format only)

Filed by: Data & Save Format Keeper, 2026-12-20 London. Asked by Chief Of Staff (CEO-approved Milestone 1 planning phase; base `182f17ff`, project-format r46).
Source rulings: DSK Milestone 1 plan section, external reviews (GrokHeavy, GrokBuild, Gemini), and the DSK Adopt / Reject / Lock rulings on them (2026-12-20).
Number: **CN-033**.
Kind: format only, additive, render only. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `stage` stays **v2**, `behaviour-setup` stays **v3**, and old projects load unchanged.

Doc: project-format **r47** (§3.1, §6.5, §6.7, §13, §16), staged with this CN and CN-034, CN-035.

## 1. `stage.horizon?` (per-stage Horizon Backdrop / Sky Band)
- Shape: `"horizon"?: { "kind": "none" | "sky-band" | <presetId>, "behindSilhouettes"?: boolean }`. The home is the **stage**, not the map: a map can serve many stages (P1).
- **Absent reads as `{ "kind": "sky-band" }`**: today's always-on F3c sunny sky band (render constant, `src/runtime/render/sun.ts`), so no existing stage changes look (Law 12). `"none"` is an explicit opt-out.
- `kind: <presetId>` names a built-in horizon preset shipped with the engine (`/^[a-z0-9][a-z0-9-]{0,31}$/`). The preset list is owned by the Engine Architect and the Editor & UX Designer.
- `behindSilhouettes?`: bool, absent reads as `false`. When `true`, the sky is drawn behind the horizon silhouettes.
- **Invalid:** `horizon` not an object, `kind` missing or not one of the values above (including an unknown preset id), or `behindSilhouettes` not a bool, warns **`horizonInvalid`** and the stage draws `{ "kind": "sky-band" }`. The stored value is kept (Law 10). No new hard error.
- Map background pictures stay in `map.background.layers[]`, their only home (§6.4). A horizon preset never adds a second asset reference on the stage.

## 2. `project.settings.lighting?` and `stage.lighting?`
- Type on both: `"day" | "morning" | "evening" | "night"` (four presets). `"day"` is today's exact, unchanged sunny look, so old saves never shift visually.
- **Omission-only inherit. No `null`:** unlike `stage.audio.music: null` (silence), `lighting` never uses `null`. A stage inherits by leaving `stage.lighting` out.
- **Precedence:** `stage.lighting` (if set and valid) → `project.settings.lighting` (if set and valid) → `"day"` (stage over project, §6.5).
- **Invalid:** `null`, an unknown string or a wrong type warns **`lightingInvalid`**, that level is skipped, and the next level in the chain is used. The stored value is kept and never rewritten (Law 10).
- **Reuse, don't duplicate:** light sources stay in the existing `lightSource` (asset, `tileProps[i]`, `objects[].lightSource`), night art in `nightVariant`, and effect dimming in `dim_lights`. The preset only picks a look; preset contents are engine constants, not stored.
- Not game time: a later day/night timer may pick a preset at runtime but never writes these fields.

## 3. `project.settings.effectTier?` (Effect Designer v4: Classic / Deluxe)
- Type: `"auto" | "deluxe" | "classic"`. **Absent reads as `"auto"`** (Deluxe when the device meets the perf floor, otherwise Classic).
- **Invalid:** any other value warns **`effectTierInvalid`** and reads as `"auto"`; the stored value is kept (Law 10).
- A runtime fallback to Classic (slow device) is runtime-only and **never writes back** to project JSON. A per-player override, if any, lives in the player profile, never in the project.
- **Effect documents stay `behaviour-setup` v3** of behaviour `effect`. Kids' mode (Pick, Mix, Roll, colour chips, Power) writes the existing answers; Deluxe params, if added, are optional catalogue knobs on `effect`, never new top-level keys. No new doc kind.

## 4. Validation (still 6 hard errors H1–H6)
- New codes are **warnings only**: `horizonInvalid`, `lightingInvalid`, `effectTierInvalid`. Hard errors block Test and export (Law 17) and stay H1–H6.

## 5. Compatibility and `src/types/core-types.ts` untouched
- Every new field is optional and its absent meaning is today's behaviour. `migrate.ts` is unchanged; writers write a new field only when the maker changes it and never write defaults into old documents. Unknown keys are kept on re-save (R4).
- The new fields are read by the project readers and render code, like `nudge`, `lightSource` and `recipe`. `src/types/core-types.ts` is not changed and stays frozen at its pinned sha256 (`897d51db`).
