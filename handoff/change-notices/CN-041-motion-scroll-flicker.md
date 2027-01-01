# CN-041: `motion` diagonal `scroll.dir` and seeded stepped `flicker` (format only)

Filed by: Data & Save Format Keeper, 2027-01-01 London. Asked by Chief Of Staff (EA ruling `NEON-R3`, Phase 1c.5 slice `N-3`; base `main` `8d89ed07`, project-format `r51` after CN-039a).
Number: **CN-041**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-039` (+ `CN-039a`) is per-op `outline`/`selout`, `finish.holes`, and `finish.outline: "none"`; `CN-040` is `art-recipe` v2 foliage.
Kind: format only, additive, optional, on the existing `Motion` object (`AssetMeta.motion`, `AssetMeta.tileProps[i].motion`, `Map.objects[i].motion`). **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, `stage` **v2**, `art-recipe` **v2**. Still 6 hard errors (H1–H6).

Doc: project-format **r52** (§6.2 `motion`, §13), stacked on `r51` (`project-format.r52.patch` in this folder).

## 1. Why a CN, and why no version bump

- **A CN is needed.** `N-3` adds one optional key to `motion.scroll` (`dir`) and one optional part to `Motion` (`flicker`). Both are stored in `project.json` (`AssetMeta.motion`, `AssetMeta.tileProps[].motion`) and `maps/<id>.json` (`objects[].motion`, including recipe objects per CN-040 §6).
- **No version bump.** Every new key is optional. When `scroll.dir` and `flicker` are absent, `bakeMotion`, `motionCell`, and `motionAt` (`src/runtime/render/motion.ts:26-59`) produce byte-identical frames, timings, and notices.
- **Older readers (Law 10).** `Motion` is render-only and never fails project load: an older reader ignores unknown `flicker` and `scroll.dir` keys (or warns `motionInvalid` if `scroll.step` is omitted) without blocking or rewriting stored JSON.

## 2. Where `Motion` is stored and precedence

Unchanged from r32 / CN-040 §6 (`src/runtime/render/motion.ts:10` `pickMotion`):
1. `AssetMeta.motion` (`project.json`, `docs/maker/data/project-format.md` §6.2)
2. `AssetMeta.tileProps[tileIndex].motion` (`project.json`, §6.2)
3. `Map.objects[i].motion` (`maps/<id>.json`, §6.4; `null` = none, absent = inherit)

Precedence: `placement ?? tile ?? asset ?? null` (each level replaces the lower level whole).

## 3. Keys, types, named defaults (Law 12) and caps (Law 13)

```ts
export type ScrollMotion = {
  readonly step?: number;                    // int >= 1; required when dir is absent; defaults to SCROLL_DEFAULTS.step (1) when dir is present
  readonly axis?: "x" | "y";                 // default SCROLL_DEFAULTS.axis ("x"); invalid if dir is also set
  readonly dir?: readonly [number, number];  // [dx, dy] int pair, not [0, 0], |dx| <= img.w, |dy| <= img.h; absent = orthogonal axis scroll
  readonly ms?: number;                      // int 50..1000, default SCROLL_DEFAULTS.ms (200)
};

export type FlickerState = "on" | "dim" | "off";
export type FlickerMotion = {
  readonly beats?: number;                   // int 4..16, default FLICKER_DEFAULTS.beats (16); ignored if pattern is present
  readonly ms?: number;                      // int 50..1000, default FLICKER_DEFAULTS.ms (80)
  readonly dim?: number;                     // finite number 0.1..0.9, default FLICKER_DEFAULTS.dim (0.45)
  readonly off?: number;                     // finite number 0..0.3, default FLICKER_DEFAULTS.off (0.15)
  readonly seed?: number;                    // uint32 int 0..4294967295, default FLICKER_DEFAULTS.seed (0)
  readonly pattern?: readonly FlickerState[];// optional explicit beat sequence, length 2..16, must contain at least one "on"
};
```

### Named default constants (Law 12)
- `SCROLL_DEFAULTS = { axis: "x", step: 1, dirX: [1, 0], dirY: [0, 1], ms: 200, msMin: 50, msMax: 1000 } as const`
- `FLICKER_DEFAULTS = { beats: 16, beatsMin: 4, beatsMax: 16, ms: 80, msMin: 50, msMax: 1000, dim: 0.45, dimMin: 0.1, dimMax: 0.9, off: 0.15, offMin: 0, offMax: 0.3, seed: 0, patternMin: 2, patternMax: 16 } as const`

### Bounded caps (Law 13)
- **Total atlas frame cap:** `MOTION_CAP = 64` (`src/runtime/render/motion.ts:9` on `main` `8d89ed07`). The product `nC * nS * nW * nF <= MOTION_CAP` must hold; if exceeded, `bakeMotion` returns `{ frames: [img], parts: [], notices: ["motionTooLarge"] }` (plus `"motionInvalid"` if another part was invalid).
- **World motion cache:** baked atlases continue to share `BAKE_BUDGET = 32 * 1024 * 1024` (32 MiB of cached pixel data) and `PLANS_MAX = 1024` (1024 cached motion plans), both in `src/runtime/render/world-motion.ts:8` on `main` `8d89ed07`. No second cache is added.

## 4. Exact semantics

### 4.1 Diagonal `scroll.dir`
1. **Absent `dir`:** exact existing behaviour (`src/runtime/render/motion.ts:30-33`, `src/runtime/render/bakes.ts:24-38`): `axis` defaults to `"x"`, `step` must be an integer `1..size` dividing `size` (`img.w` or `img.h`), `nS = size / step`, frame `f` shifts `(x - f*step, y)` or `(x, y - f*step)` modulo `(w, h)`.
2. **Present `dir: [dx, dy]`:**
   - `axis` MUST be absent (if both `dir` and `axis` are set, emit `motionInvalid` and skip the `scroll` part).
   - `dx` and `dy` must be integers, not both `0`, with `|dx| <= img.w` and `|dy| <= img.h`.
   - `step` defaults to `SCROLL_DEFAULTS.step` (`1`); when present, must be an integer `>= 1`.
   - Let `sx = ((dx * step) % w + w) % w` and `sy = ((dy * step) % h + h) % h`.
   - Axis periods: `nx = sx === 0 ? 1 : w / gcd(w, sx)`, `ny = sy === 0 ? 1 : h / gcd(h, sy)`.
   - Total scroll frames: `nS = lcm(nx, ny)`. If `nS > MOTION_CAP` (or product `> MOTION_CAP`), emit `motionTooLarge`.
   - Frame `f` (`0 <= f < nS`) samples source pixel `((x - f * dx * step) mod w, (y - f * dy * step) mod h)` with non-negative modulo. Frame `0` is always `img`.
   - Note: `dir: [1, 0]` with `step` dividing `w` produces the exact same `nS = w / step` frames as `axis: "x"`.

### 4.2 Seeded stepped `flicker` on the shared clock
1. **At most 3 baked poses (`nF <= 3`):**
   - Pose `0` = `"on"` (original `img`, untouched).
   - Pose `1` = `"dim"` (for each pixel with `alpha > 0`, `R/G/B = Math.round(ch * dim)`, alpha preserved).
   - Pose `2` = `"off"` (for each pixel with `alpha > 0`, `R/G/B = Math.round(ch * off)`, alpha preserved so the silhouette remains readable at 1x; default `off` = `FLICKER_DEFAULTS.off` = `0.15`, EA ruling **N3-R1**).
   - Only states actually present in the resolved beat sequence are baked (pose `0` is always `"on"`; `nF` is 2 or 3). This keeps flicker at `<= 3` frames inside `MOTION_CAP = 64`, so `flicker + sway` is at most `3 * 4 = 12` frames.
2. **Beat sequence (deterministic per seed):**
   - If `pattern` is provided, validate length `2..16`, every entry in `"on" | "dim" | "off"`, and at least one `"on"`; use it directly.
   - Otherwise, seed Mulberry32 (`src/art/recipe-vary.ts:10`) with `seed >>> 0` (`FLICKER_DEFAULTS.seed = 0`). Beat `0` is always `"on"`. For each beat `i = 1..beats-1`, draw `u = next() / 4294967296`: `u < 0.10` -> `"off"`, `u < 0.25` -> `"dim"`, else `"on"`. If all beats happen to be `"on"`, set beat `beats - 1` to `"dim"` so a seeded flicker always visibly flickers.
3. **Shared clock & `reduceMotion` (Law 19, zero per-sprite timers):**
   - `MotionPart` gains `kind: "flicker"` with `beats: readonly (0 | 1 | 2)[]` (indices into the baked flicker poses; `0` is `"on"`), `n: number` (2 or 3), and `ms: number`.
   - At shared-clock time `tMs`, `loop = beats.length * ms`, instance phase `off = hash % loop` (`src/runtime/render/motion.ts:57`), `beatIdx = ((Math.floor((tMs + off) / ms) % beats.length) + beats.length) % beats.length`, and `pose = beats[beatIdx]`.
   - **`reduceMotion`:** `motionCell(parts, tMs, true)` returns `0` (`src/runtime/render/motion.ts:48`). Because pose `0` of every part (including `flicker`) is `"on"` (original `img`), `reduceMotion` unconditionally locks flicker to steady `"on"` (EA ruling **N3-R1**).

## 5. Validation (Law 10, no new hard errors)

All checks are warn-only and reuse the existing notice codes in `src/runtime/render/motion.ts:8`:
- `motionInvalid`: bad `scroll.dir` (not 2 ints, `[0, 0]`, out of image bounds, or combined with `scroll.axis`), bad `scroll.step` / `scroll.ms`, bad `flicker.beats` / `ms` / `dim` / `off` / `seed` / `pattern`, or `motion` set on an animated cell (`ctx.animated === true`). Invalid part is skipped; stored JSON is never rewritten.
- `motionTooLarge`: `nC * nS * nW * nF > MOTION_CAP` (64). Returns `{ frames: [img], parts: [], notices: [..., "motionTooLarge"] }`.

Project-format §13 keeps the existing r32 `motionInvalid` and `motionTooLarge` row and adds the r52 (CN-041) row for these cases. No separate motion code is added.

## 6. Absence guarantee & verification
- With `scroll.dir` and `flicker` absent, every existing `Motion` document bakes byte-identical frames and produces identical `motionCell` / `motionAt` outputs.
- **Prototyped / verified:** existing `tests/runtime/render/motion.test.ts` (4/4 passing on `main` `8d89ed07`) checked against the exact `bakeMotion`/`bakes.ts` signatures; full pixel-level implementation of `scroll.dir` and `flicker` belongs to slice `N-3`.

## 7. EA ruling
- **Ruled.** EA ruling **N3-R1**: in `"off"`, RGB is scaled by `FLICKER_DEFAULTS.off = 0.15` and alpha is kept; this named default stays. `reduceMotion` holds flicker `"on"`.

Verification: the combined prototype, portable harness and exact commands are in `cn-041-motion-scroll-flicker-v3/` (`prototype.patch`, `verify-bakes.mts`, `verification.md`).
