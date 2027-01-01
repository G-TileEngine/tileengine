# CN-042: Stage v2 `weather` preset format (two-layer rain overlay, format only)

Filed by: Data & Save Format Keeper, 2027-01-01 London. Asked by Chief Of Staff (EA ruling `NEON-R4`, Phase 1c.5 slice `N-4b`; base `main` `8d89ed07`, project-format `r51` after CN-039a).
Number: **CN-042**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-041` is `motion` diagonal `scroll.dir` and `flicker`.
Kind: format only, additive, optional, on `stage` v2 (`stages/<id>.json`). **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). **No weather rules in core or sim.** No version bump, no migration: `tile-project` stays **v6**, `stage` stays **v2**, `map` stays **v5**. Still 6 hard errors (H1–H6).

Doc: project-format **r52** (§6.5 `stage.weather`, §13), stacked on `r51` (see `cn-041-motion-scroll-flicker-v3/project-format.r52.patch`).

## 1. Why a CN, and why no version bump

- **A CN is needed.** `N-4b` stores a Maker-authored weather preset on Stage v2 documents (`stages/<id>.json`). The engine draws two prebaked scrolling overlay layers using CN-041's slanted scroll; there are no weather rules in core and no per-drop particles.
- **No version bump, no `core-types.ts` change.** `readStage` (`src/project/read/stage.ts:91-118`) reads only core simulation fields and ignores presentation keys (the same pattern used by `stage.horizon`, `stage.lighting`, `stage.audio`, and `stage.overrides`). An absent or `null` `stage.weather` draws zero rain layers and makes zero extra draw calls.
- **Older readers (Law 10).** Older stage readers ignore `stage.weather` cleanly; writers preserve unknown keys (project-format §6.5 R4).

## 2. Placement and key shape

Stored as an optional top-level key on `stages/<id>.json` (`formatVersion: 2`), beside `horizon` and `lighting` (`docs/maker/data/project-format.md` §6.5):

```ts
export type WeatherPreset = "rain";
export type WeatherIntensity = "light" | "medium" | "heavy";

export type WeatherLayer = {
  readonly assetId?: string;        // optional prebaked overlay image/tileset assetId (mutually exclusive with recipe)
  readonly recipe?: {               // optional art-recipe ref (e.g. "rain-streak-layer@1"; mutually exclusive with assetId)
    readonly ref: string;           // "<id>@<version>"
    readonly seed?: number;         // uint32 0..4294967295, default 0
    readonly params?: Readonly<Record<string, string | number | boolean>>;
  };
  readonly scroll?: {               // CN-041 slanted scroll override; absent = layer preset default
    readonly dir: readonly [number, number];
    readonly step?: number;
    readonly ms?: number;
  };
  readonly opacity?: number;        // finite 0.1..1.0; absent = layer preset default
  readonly parallax?: number;       // finite 0.5..1.5; absent = layer preset default
};

export type StageWeather = {
  readonly preset: WeatherPreset;                       // required when weather is an object ("rain")
  readonly intensity?: WeatherIntensity;                // default WEATHER_DEFAULTS.intensity ("medium")
  readonly layers?: readonly [WeatherLayer, WeatherLayer]; // optional exact 2-layer override [far, near]; absent = preset defaults
};
```

- **Absent or `null`:** no weather overlay, 0 rain draw calls, 0 cache entries.
- **Minimal Maker form:** `"weather": { "preset": "rain" }` is complete and valid; both layers use `WEATHER_DEFAULTS`.
- **Single source of truth per layer:** each `WeatherLayer` may set `assetId`, `recipe`, or neither (preset default texture), never both.

## 3. Named defaults (Law 12) and bounded caps (Law 13)

### Named default constants (Law 12)
```ts
export const WEATHER_DEFAULTS = {
  intensity: "medium",
  intensityScale: { light: 0.7, medium: 1.0, heavy: 1.2 },
  reduceOpacityScale: 0.5,
  far:  { dir: [1, 2], step: 2, ms: 100, opacity: 0.50, parallax: 0.85 },
  near: { dir: [1, 2], step: 4, ms: 80,  opacity: 0.85, parallax: 1.15 },
} as const;
```
- Effective layer opacity = `Math.min(1, layerOpacity * WEATHER_DEFAULTS.intensityScale[intensity])`.
- **Export closure (§7.2):** if a layer names an `assetId`, that asset enters the stage's export closure; if it names a `recipe`, Export freezes it to a content-addressed PNG and rewrites the exported stage layer to `assetId` (same rule as `map.objects[].recipe`, r46).

### Bounded caps (Law 13)
- `WEATHER_MAX_LAYERS = 2` — the engine always draws **exactly 2** prebaked layers (far, then near) in 2 tiled draw calls when `weather` is active. Zero per-drop particles.
- `WEATHER_MAX_LAYER_SIDE = 64` — each prebaked layer tile texture is at most `64x64` art px (and its slanted scroll frame count stays `<= MOTION_CAP` = 64 (`src/runtime/render/motion.ts:9` on `main` `8d89ed07`)).
- **Shared motion cache:** prebaked weather layer atlases share the existing bounded world-motion cache (`BAKE_BUDGET = 32 * 1024 * 1024` (32 MiB of cached pixel data) and `PLANS_MAX = 1024` (1024 cached motion plans), both in `src/runtime/render/world-motion.ts:8` on `main` `8d89ed07`). No new unbounded cache is permitted.

## 4. Shared clock and `reduceMotion`

- Both layers advance on the single shared clock `tMs` via CN-041's `motionCell` / `motionAt` (Law 19, no per-drop or per-layer timers). Same preset + same `tMs` always produces identical decoded pixels.
- **`reduceMotion`:** when `reduceMotion` is true, both layers lock to scroll frame `0` (`motionCell(..., true) === 0`) with opacity scaled by `WEATHER_DEFAULTS.reduceOpacityScale` (`0.5`), preserving the rainy atmosphere with zero motion or flicker.

## 5. Validation (Law 10, warn-only, no new hard errors)

Read by a pure presentation reader (never `src/core/` or `src/sim/`):
- `weatherInvalid`: raised (warn-only, once per stage) if `weather` is neither `undefined`, `null`, nor a plain object; if `preset` is not `"rain"`; if `intensity` is not `"light" | "medium" | "heavy"`; if `layers` is present and not a 2-element array; if any layer sets both `assetId` and `recipe`; if `opacity` is outside `[0.1, 1.0]` or `parallax` outside `[0.5, 1.5]`; if `scroll` fails CN-041 validation; or if a layer texture exceeds `WEATHER_MAX_LAYER_SIDE` (64).
- **Other malformed weather fields:** `weatherInvalid` also warns for unknown keys (the unknown key is ignored); a layer that is not a plain object; a malformed `assetId` (not a non-empty string) or `recipe` (not a plain object with a string `ref` of the form `<id>@<version>`, or with a `seed` that is not a uint32, or with `params` that is not a plain object of string, number or boolean values); a `scroll` that omits its required `dir`; and non-numeric or non-finite `opacity` or `parallax`.
- **Missing references:** a well-formed weather `assetId` or `recipe.ref` that does not exist also warns `weatherInvalid`; that layer uses its preset default texture. This remains warn-only because weather is presentation-only.
- **Fallback on warning:** a bad whole `weather` or missing or unknown `preset` reads as `null` (no rain); a bad `layers` value makes both layers use `WEATHER_DEFAULTS`; a bad optional field (`intensity`, layer `opacity`/`parallax`/`scroll`) falls back to `WEATHER_DEFAULTS`. A layer that is malformed, sets both `assetId` and `recipe`, has a malformed source, or has a missing source or a texture over `WEATHER_MAX_LAYER_SIDE` uses that layer's preset default texture. Stored JSON is never rewritten.
- `weatherInvalid` is registered in project-format §13 by r52. Weather validation uses this one warning code for all of the warnings above.

## 6. Absence guarantee & prototype proof
- **Prototyped:** verified on a scratch clone of `main` `8d89ed07` that `readStage` (`src/project/read/stage.ts:91-118`) accepts a Stage v2 document carrying `weather: { preset: "rain", intensity: "medium" }` with zero changes to `readStage` or `src/types/core-types.ts`.
- When `stage.weather` is absent or `null`, no rain is drawn and no extra draw calls are made. Full two-layer rendering and overlay-lint integration belong to slice `N-4b`.

Verification: the combined prototype, portable harness and exact commands are in `cn-041-motion-scroll-flicker-v3/` (`prototype.patch`, `verify-bakes.mts`, `verification.md`).
