# Complete Offline `art-recipe` v2 & Bake Sketchbook Architecture Spec (Waves 1–2)

- **Owner:** Engine Architect (engine and bake architecture). Data formats belong to Data & Save Keeper; Bake Sketchbook screens belong to Editor & UX Designer.
- **Baseline:** `origin/main` `403b43ef` (`403b43ef08e281a2f5cd42ab0d2a77d797af119b`, Merge PR #194, step M1-1m r1), `tests/FLOOR` **1528**.
- **Inputs folded in:** the CEO-locked 3-wave offline art & VFX UX plan (`offline-art-vfx-3wave-ux.md`, including the CEO addendum), the CEO-approved Wave 1–3 list (CoS `ask-44zlat`), the Bake Sketchbook vision note, the `24×28` V2-B master body-base anchor sheet, and the offline `cleanEdge` reference prototype and dialogue-portrait proof.
- **Status:** architecture and planning only. No code is written by this doc. Wave 3 (VFX, hit-flash, smears, springs, post-FX) is out of scope here.

---

## 0. Plain-language summary (for the CEO)

Today the engine can already turn a saved "art recipe" (a short list of drawing steps such as rectangles, ellipses and stamped pixels) into pixel art. It works, but the recipe only knows plain shapes, so AI-written art tends to come out lumpy, muddy at phone size, and uneven from frame to frame.

This plan adds two layers, both fully offline:

1. **Wave 1 — the Bake Sketchbook's eyes.** The engine remembers *which drawing step painted each pixel*. With that one record it can:
   - draw clean inner lines between parts (a sword against a cloak, a window against a wall) and soft shadow creases where parts meet;
   - run automatic "Art Health" checks and give numbers and plain warnings: clipped edges, floating stray pixels, weak contrast against grass or water, jitter between animation frames, tile seams, and a strict **1× face-and-weapon readability gate** that rejects a character whose eyes turn into a dark bar or whose weapon melts into its cloak at real phone size;
   - add tidy dithering and small surface textures (shingles, bricks, bark, leaves);
   - take any reference picture you drop in, pull out 1–6 colour ramps (fewer when the picture has fewer distinct colours), and lay a faint 24×28 silhouette guide under the grid (kept only while the Sketchbook is open);
   - show a 4-panel check view and a 1-tap **Roll 4 Variants** strip, so you art-direct by picking pictures instead of typing coordinates.
2. **Wave 2 — `art-recipe` v2, better building blocks.** Smooth shape maths (capsules, polygons, arcs, roof gables) that can be blended together or carved out; drawing by named body points (head, hands, belt, feet) instead of raw coordinates; clean left/right mirroring; an automatic ground shadow; light-direction maps for night lighting; seamless ground tiles with automatic edge tiles; and **`cleanEdge`**, the slope-aware upscaler that keeps rotated sprites and enlarged **dialogue-box speaker portraits** crisp.

Safety promises: nothing calls the internet or an AI service; the same recipe always makes the same pixels; every recipe saved today (v1) keeps drawing exactly the same pixels; the protected files (including the old unit baker `tools/art-bake/body.ts`) are never edited; memory is capped for phones. The work is cut into small build steps, each under the 400-line limit.

---

## 1. Goals and non-goals

**Goals**
- 100% offline and deterministic: seeded noise only (`check:law` seeded-rng gate), no `Math.random`, no network, no AI service calls, no timers in `src/` (one-clock gate).
- Mobile-first: Canvas2D everywhere, WebGL only as an optional later consumer of exported maps; every buffer explicitly capped (Law 13).
- `src/art/` stays mode-blind and DOM-free: pure typed-array functions in, typed arrays out.
- Every v1 recipe bakes byte-identically after every slice (golden hashes unchanged).
- Zero edits to permanent pins.

**Non-goals (this spec)**
- Wave 3 VFX and animation polish (hit-flash, smear arcs, springs, bloom, shockwave, dissolve).
- The LEGO Parts Library content, `TE-ART1-...` share codes, and the Sprite Fitter (later Bake Sketchbook / Item 4–6 work).
- Any change to project storage layout, export, or `src/types/core-types.ts`.
- Authoring the 24×28 master body-base templates themselves (content for Item 5); this spec only fixes how they plug in as `base` ids and socket sets.

---

## 2. Current codebase baseline (`403b43ef`)

### 2.1 `src/art/` inventory (runtime art module, shared interpreter)

| File | Blob | Lines | Role today |
|---|---|---|---|
| `src/art/index.ts` | `50a72591` | 7 | Public exports of the module. |
| `src/art/recipe-validate.ts` | `6ff8a94d` | 133 | `validateArtRecipe`: strict `art-recipe` v1 check (`formatVersion` must be 1). Ops: `base`, `put`, `rect`, `ellipse`, `stamp`, `place`, optional `when`. Shade kinds `flat`, `sphere`, `lightShift`, optional `noise` (`vnoise`/`fbm`). Caps `RECIPE_MAX_DIM 256`, `RECIPE_MAX_OPS 256`, `RECIPE_MAX_PARAMS 16`, `RECIPE_MAX_WRITES 262144`. Defaults `RECIPE_DEFAULT_K 1`, `RECIPE_DEFAULT_SEED 0`, `RECIPE_DEFAULT_OCTAVES 4`, `RECIPE_DEFAULT_SALT 0`. |
| `src/art/recipe-bake.ts` | `956f126e` | 141 | `bakeRecipe(doc, params, seed, tile)`: painter's order into per-pixel `mat`, `step`, `sh`, `nolin` arrays via `putPx` (counts writes against `RECIPE_MAX_WRITES`), then `colourise`. Returns `BakedRecipe { w, h, rgba, foot, k, shadow, warnings }`. |
| `src/art/recipe-cache.ts` | `eb4f6ee6` | 51 | Bounded LRU `createRecipeCache`, `RECIPE_CACHE_MAX_ENTRIES 64`, `RECIPE_CACHE_MAX_BYTES 8 MiB`, key `(ref, canonicalParams, seed, tile)`. |
| `src/art/sprite.ts` | `dfd5c5d4` | 125 | `Sprite`, `colourise`, `outlineOf` (4-connected outer outline on transparent neighbours, tinted by `outlineRgb`), rim light on top/left edges, `Canvas` drawing helpers. |
| `src/art/palette.ts` + `palette.json` | `44f2a294` | 34 | 38 named ramps (`grass`, `leaf`, `bark`, `dirt`, `water`, …), outline mix, rim. |
| `src/art/blocks.ts` | `27599df5` | 63 | `hash2`, `vnoise`, `fbm`, `sphere`, `lightShift`, `band`, `clamp`, `at`. |
| `src/art/bases.ts` | `97448058` | 47 | `BASES = { crate }`, `bakeBase`. |

Callers of `src/art/`: `src/editor/stage/recipe-art.ts`, `tools/maker/recipe-pictures.ts`, `tools/play-stage/recipe-objects.ts`, `tools/export/bake-recipes.ts` (all through `src/art/index.ts`).

### 2.2 `tools/art-bake/` inventory (offline bake scripts; not read by projects)

`bake.ts`, `blocks.ts`, `body.ts` (**permanent pin**), `ground.ts`, `pack.ts`, `pack/` (PNG pack), `pack-manifest.json`, `palette.ts`, `palette.json`, `png.ts`, `quad.ts`, `recipes/` (`barrel`, `bush`, `crate`, `fence`, `folk`, `house`, `house-top`, `lantern`, `oak`, `rock`, `units`, `wolf`), `rng.ts`, `sprite.ts`, `stamps*.ts`, `walk.ts`.

`tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, 201 lines) builds 36×48 unit cells (`CELL`) from a 3D joint rig (`joints`, `bone`) and garments, keeps a per-pixel part-id array `id` with per-part masks, and already draws inner lines where neighbouring parts belong to different groups (`line = near.some(... group !== p.group)`) plus edge shading. It is imported by `pack.ts` (`CELL`), `quad.ts` and `walk.ts`. **Lesson reused, code not touched:** Wave 1's op-ID buffer and sel-out are the same idea applied to data recipes, written fresh in `src/art/`.

### 2.3 Recipe readers (two validators, both must agree)

- `src/project/read/recipe.ts` `readRecipeDoc` — the project reader (DSK-owned layer). Refuses unknown doc keys, requires `formatVersion` integer 1 (other integers → `needsMigration: true`), checks filename match, caps file at `RECIPE_MAX_FILE_BYTES 65536`.
- `src/art/recipe-validate.ts` `validateArtRecipe` — the art module's own check (cannot import `src/project`).
- `src/project/read/project-recipes.ts` reads `recipes/`; `src/editor/stage/recipe-art.ts` calls both readers.
- Format contract: `handoff/change-notices/CN-032-art-recipe-format.md` (`art-recipe` v1, `recipes/<id>@<version>.json`, baked pixels never stored).

### 2.4 Look, light and feel hooks

- `src/runtime/render/fx-look.ts`: look tags `r<n>`/`n<n>` (rotation in 22.5° buckets; `r` upscales 3× with `scale3x` first, then nearest-samples the rotated pixels), `tn#`, `hw:`, `ol#` outline ring. Cache cap `LOOK.cacheBytes` 16 MiB.
- `src/runtime/render/fx-light.ts`: stepped `FX_LIGHT` pools (radius 0.5–6 tiles, at most 4 on screen). No normal-map input today.
- `src/runtime/render/feel.ts`: shake and squash helpers (Wave 3 territory).
- Dialogue boxes / speaker portraits: **no dialogue or portrait renderer exists** in `src/` or `tools/` at `403b43ef`. Canvas drawing uses `imageSmoothingEnabled = false` (`src/runtime/canvas/canvas2d.ts`).
- Bake Sketchbook: **no Sketchbook page exists** in the repo yet; it is planned under Items 4–6.

### 2.5 Layer rules (`.dependency-cruiser.cjs`, pin `6fa4688e`)

- `art-imports-only-types`: `src/art` may import only `src/art` and `src/types`.
- `art-no-node-or-io`: `src/art` may not import Node core, npm, or unknown modules.
- `only-runtime-editor-import-art`: inside `src/`, only `src/runtime` and `src/editor` (and `src/art`) may import `src/art`.
- `no-tools-in-src`: nothing in `src/` imports `tools/`. `tools/` may import `src/`.
- `core-imports-only-types`, `project-imports-only-types` (+ `core/notice.ts`), `nothing-imports-sim`, `no-circular`.
- `check:law`: no timers/wall clock, seeded RNG only, no network, no storage outside `src/platform`, core has no game-rule words.
- Consequence: normal maps and `cleanEdge` live in `src/art/`; `fx-look.ts` (runtime) may call `cleanEdge`; `fx-light` may consume exported normals later through runtime. Sketchbook UI lives in `tools/` and imports `src/art/index.ts`.

### 2.6 Permanent pins (never edited by any Wave 1/2 slice)

| Pin | Blob at `403b43ef` |
|---|---|
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` |
| `src/types/core-types.ts` | `04c152c4f479f918dcf02f5d9664b5a13a9b567d` |
| `.dependency-cruiser.cjs` | `6fa4688e86cd71b71224138fc0c0657755b19780` |
| `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` | `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` |
| `origin/gh-pages` | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |

Also treated as do-not-touch unless a kit says otherwise: `tools/art-bake/pack/`, `tools/art-bake/pack-manifest.json`, `data/templates/demo.tileproj/`, `fixtures/`, `src/art/palette.json`.

**Living beside `body.ts`:** Wave 1/2 never edits `body.ts` or its callers. New code is added as new files in `src/art/` (data-recipe path) and, only if a later offline tool needs the unit cells, as new sibling files in `tools/art-bake/` that *import* `body.ts` exports (`unitView`, `CELL`) — the same thin-adapter rule used for Before The Fall reuse. No copy of `body.ts` code is pasted anywhere.

### 2.7 Engine laws applied

- **Law 10 — the reader never rewrites stored data.** v1 files stay v1 on disk; v2 readers accept v1 as-is; no migration writes; derived buffers (op-ID, normals, lint) are never stored in projects.
- **Law 12 — name every default.** Every optional field gets a named constant (for example `SELOUT_DEFAULT_STEPS`), never a bare literal right of `??`. Enforced by `scripts/check-diff.ts` on added lines.
- **Law 13 — bounded memory.** Every buffer has a named ceiling derived from `RECIPE_MAX_DIM`; sessions release buffers on close.
- **Rule 8 — one statement per line** in `.ts` under `src/`, `tools/`, `scripts/`, `tests/`.
- **Maker/UI rules** for Sketchbook screens: `390×844` and `360×800`, touch targets ≥ 44 px, no horizontal overflow, colours only from `tools/maker/tokens.css`, no `⋯`/`▶` glyphs in `tools/maker/*.ts`, no nested `.sheet.studio`.
- **Step size:** ≤ 350 counted lines target, 400 hard cap (`scripts/step-size.sh`, insertions + deletions).

---

## 3. Pipeline overview

Bake order for one recipe (v1 recipes skip every stage marked *v2-opt-in* or *inspect-only*, so their pixels do not change):

```
recipe doc ─► read/validate (v1 | v2) ─► resolve params + seed
   ─► rasterise ops (v1 ops + v2 SDF/socket ops)  ── writes mat/step/sh/nolin [+ opIndex when asked]
   ─► [inspect-only] opIndex attribution buffer
   ─► dither / micro-texture shade   (v2-opt-in)
   ─► sel-out + contact AO creases    (v2-opt-in, uses opIndex)
   ─► pre-outline normal map export   (inspect/export-only, uses pre-outline shape)
   ─► outer outline + rim (existing colourise)
   ─► shadow: "auto" contact shadow   (v2-opt-in, returned as Shadow data, not pixels)
   ─► [inspect-only] Visual-Lint / Art Health report + 4 diagnostic panels
```

Key rule: **attribution and diagnostics never change pixels.** Pixel-changing passes (sel-out, AO, dither, textures) only run when a v2 recipe asks for them.

---

## 4. Wave 1 — Bake Sketchbook & attribution pipeline

### 4.1 Op-ID attribution buffer

- **Shape:** `opIndex: Int16Array(w * h)`. Value = index of the recipe op that last painted the pixel; `-1` = transparent / never painted. `Int16` is enough because `RECIPE_MAX_OPS` is 256 (and any v2 cap stays ≤ 32767). Outline pixels added by `colourise` keep `-1` and are marked by a separate outer-edge mask derived from alpha, so outline is never mistaken for an authored op.
- **Hook:** a new module `src/art/recipe-inspect.ts` exports `bakeRecipeInspect(doc, params, seed, tile): InspectResult`. It runs the same rasteriser path as `bakeRecipe` with an attribution sink. Implementation rule: `recipe-bake.ts` gains one optional internal sink parameter (default absent) threaded into `putPx`; when absent, no allocation and no extra branch cost beyond one `undefined` check per write, and the returned `rgba` is byte-identical (golden test). `bakeRecipe`'s public signature and `BakedRecipe` shape do not change, so the runtime cache is untouched.
- **Overwrite rule:** last writer wins, matching painter's order. `place` with `keep` records the op only on pixels it actually wrote.
- **Op table:** alongside `opIndex`, `ops: readonly { index, op, mat, role }[]` where `role` is the v2 optional part role (see §6) or `"none"`. For v1 recipes `role` is `"none"`; the face/weapon gate then falls back to ramp-name hints (`skin`, `hair`, `iron`, `steel`, `leather`) and reports `"roleMissing"` as info, never as a hard fail for v1.
- **Memory:** `2 · w · h` bytes → at most 128 KiB at 256×256. Inspect buffers are freed when the Sketchbook session closes and are never placed in `createRecipeCache`.
- **Runtime cost:** zero. Play, Test and Export never call `bakeRecipeInspect`.

### 4.2 Visual-Lint / Art Health diagnostics

New module `src/art/art-lint.ts`: pure functions over `{ w, h, rgba, opIndex, ops, foot }`, returning a frozen report:

```
ArtHealth = { score: 0..100, checks: readonly LintCheck[] }
LintCheck = { id, level: "pass" | "warn" | "fail", value: number, limit: number, pixels: readonly number[] /* flat indices, capped */ }
```

| Check id | Measure | Default rule (named constants) |
|---|---|---|
| `edgeClip` | opaque pixels on the outer 1-px border, excluding the bottom row at/below `foot` for grounded props | `LINT_EDGE_CLIP_MAX = 0` → warn |
| `floatIslands` | 4-connected opaque components not connected to the main mass | `LINT_ISLAND_MAX = 0` → warn; islands ≤ `LINT_ISLAND_SPECK = 2` px are listed as specks |
| `fillRatio` | opaque pixels / bounding-box area of the silhouette | warn outside `LINT_FILL_MIN = 0.35` … `LINT_FILL_MAX = 0.95` |
| `bgContrast` | CIE ΔE (CIE76 in Lab) and relative-luminance ratio between the sprite's outer-edge pixels and each project background ramp (`grass`, `dirt`, `water`, stage floor) | warn if median ΔE < `LINT_BG_DELTA_E_MIN = 18` or luminance ratio < `LINT_BG_LUMA_RATIO_MIN = 1.4` |
| `frameJitter` | across frames: opaque-mass centroid shift and `ground_pivot` (foot) shift | warn if foot shifts > `LINT_FOOT_JITTER_MAX_PX = 0`; warn if centroid jumps > `LINT_MASS_JITTER_MAX_PX = 1.5` between adjacent frames unless the frame is tagged as motion |
| `tileSeam` | for tiles: max per-channel difference between left/right and top/bottom opposite edges | fail if `> LINT_SEAM_DELTA_MAX = 0` for tiles declared seamless |
| `paletteLock` | every opaque pixel is a colour of the active palette | fail otherwise |
| `readability1x` | §4.3 | fail blocks presenting the candidate |

- `pixels` lists are capped at `LINT_MAX_MARKS = 256` indices per check so reports stay small on phones.
- `score` = 100 minus fixed named penalties per warn/fail; it is advisory, the per-check levels are the gate.
- Output is JSON-serialisable for the Sketchbook's `checks.json` (vision note §2.5). Nothing is stored in the project.

### 4.3 Strict 1× face-and-weapon readability gate

Runs at **native 1× size** (the recipe's own pixel grid, typically `24×28`), never on a zoomed copy.

Regions come from op roles: `face`/`head` ops (fallback: `skin` ramp pixels inside the head box) and `weapon`/`held` ops (fallback: `iron`/`steel`/`leather` pixels outside the torso). For `24×28` bases the head box and eye row come from the master-base anchors (`headBox [3, 1, 18, 8]`, `eyeRowY 7`, two 2-px eyes at `x 9–10` and `13–14` on B1).

Checks (all named thresholds):
1. **Eye clusters:** each eye is a connected dark cluster inside the face region. Fail `eyesMerged` if the two eyes belong to one connected dark run with no face-coloured gap pixel between them (the "flat dark bar" failure). Fail `eyeTooSmall` if an eye cluster has fewer than `READ_EYE_MIN_PX = 2` pixels.
2. **Eye contrast:** luminance difference between eye pixels and adjacent face pixels ≥ `READ_EYE_LUMA_GAP = 0.25`.
3. **Face area:** face region contiguous area ≥ `READ_FACE_MIN_PX = 12` at 24×28 (scaled by area ratio for other sizes).
4. **Weapon separation:** the weapon cluster must be separated from cloak/body by either a 1-px outline/sel-out line or a luminance gap ≥ `READ_WEAPON_LUMA_GAP = 0.18` along at least `READ_WEAPON_SEP_SHARE = 0.6` of its shared border. Fail `weaponMerged` otherwise.
5. **Weapon size:** weapon cluster contiguous area ≥ `READ_WEAPON_MIN_PX = 4`, and its width ≥ 1 px along its length (no single-pixel dashes broken into noise: at most `READ_WEAPON_BREAKS_MAX = 1` gap).
6. **Noise:** count of isolated 1-px colour speckles (a pixel whose 4 neighbours are all a different colour) inside face and weapon regions ≤ `READ_SPECKLE_MAX = 1`.

Result: `{ pass: boolean, reasons: readonly string[], marks }`. A failing candidate is not offered in Roll 4 Variants as a keeper; it is shown dimmed with its reason.

### 4.4 Internal selective outlining ("sel-out") and contact AO creases

New module `src/art/sel-out.ts`, driven by `opIndex` + `mat`.

- **Material boundary:** for each opaque pixel `p`, look at 4-connected opaque neighbours `q`. If `opIndex[q] !== opIndex[p]` and `mat[q] !== mat[p]` (or the roles differ), the boundary is internal.
- **Sel-out colour:** the pixel on the darker/lower side of the boundary (higher op index is drawn later = in front; the front part keeps its colour, the back part's touching pixel is darkened) moves down `SELOUT_DEFAULT_STEPS = 1` ramp step, hue-shifted toward the ramp's own dark end, never to pure black unless the ramp is the ink ramp.
- **Contact AO crease:** where a front part overlaps a back part, back-part pixels within `AO_DEFAULT_RADIUS = 1` px of the front part drop `AO_DEFAULT_STEPS = 1` step; the darkening fades with distance (radius 2 allowed, max `AO_MAX_RADIUS = 2`).
- **Outer boundary:** unchanged existing 4-connected tinted outline from `outlineOf` plus the existing top/left rim; v2 may add `outline: "tinted" | "ink"` later (DSK field, optional).
- Runs **before** the outer outline, only when the v2 finish block enables it. v1 output unchanged.

### 4.5 Ordered Bayer dithering and micro-texture shade modes

New module `src/art/shade-modes.ts`.

- **Bayer 4×4:** `BAYER4 = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]`. For a continuous shade `t` between ramp steps `s` and `s+1`, pick `s+1` when `frac(t) > (BAYER4[y & 3][x & 3] + 0.5) / 16`. Pure function of `(x, y)`; no randomness. (The sprite-recipe side in `src/paint/recipe/types.ts` already names `"bayer4"`; reuse the name.)
- **Micro-textures** evaluated per pixel from local `(x, y)` and a seed mixed with the op index (`hash2(x, y, seed + opIndex * TEXTURE_OP_SALT)`):
  - `shingle`: staggered rows every `SHINGLE_ROW_H = 3` px, offset half a tile on odd rows, dark 1-px lower lip.
  - `brick`: rows every `BRICK_ROW_H = 3`, vertical joints every `BRICK_W = 5`, offset half a brick on odd rows.
  - `bark`: vertical broken streaks, 1 px wide, length 2–4, sparse.
  - `leafCluster`: 2×2 clumps with one highlight pixel top-left and one shadow pixel bottom-right.
- Texture output is a step offset in `{-1, 0, +1}` clamped to the ramp, so palette lock holds.
- Seamless tiles evaluate textures on wrapped coordinates (`x mod tileW`, `y mod tileH`) so patterns continue across tile edges (§5.4).

### 4.6 Offline Reference Underlay & Palette Extractor

New module `src/art/ref-palette.ts`. Input is decoded RGBA pixels supplied by the caller (the Sketchbook decodes the dropped file locally with the browser's own image decoder; `src/art` never touches files, DOM or network).

- **Bounded downscale:** box-average to at most `REF_MAX_SIDE = 128` on the long side.
- **Extraction:** deterministic median-cut in Lab over opaque pixels down to `REF_MAX_COLOURS = 24`, then group into 1–6 hue families, fewer when the picture has fewer distinct colours (one colour gives 1 ramp, a flat two-colour image gives 2; `REF_PALETTE_DEFAULTS` has grouping target `rampsMin = 4` and maximum `rampsMax = 6`), or 0 ramps if the picture has no visible pixels or is invalid; each family becomes a 4–5 step ramp with hue shift (shadows toward cool, highlights toward warm). Each extracted ramp is also matched to its nearest project palette ramp (by mean ΔE) so the creator can lock to the palette.
- **Silhouette guide:** the reference alpha/foreground mask downscaled to `24×28` by area coverage (pixel on if coverage ≥ `REF_GUIDE_COVER = 0.5`), returned as a 1-bit mask drawn faintly under the grid.
- **Ephemeral:** lives only in the Sketchbook session object; never written to the project, never cached in the recipe cache, released on close. No network.

### 4.7 4-panel debug overlay and 1-tap Roll 4 Variants

New module `src/art/debug-panels.ts` returns raw RGBA panels; the Sketchbook UI draws them.

Creator-facing panels follow the locked UX plan exactly:
1. **Pure black silhouette** on a flat light field.
2. **Greyscale value check** (3-value shadow/mid/highlight read).
3. **1× phone-on-stage beside 4× nearest-neighbour zoom.**
4. **Onion-skin of adjacent frames + foot-anchor crosshair** at `footBaselineY` / `centerX` (recipe `foot`).

Engine diagnostic views (extra tabs behind the same toggle, from the Wave 1 plan): op-ID attribution map (stable colour per op index from a fixed hash palette), lint overlay (marks from §4.2), and the pre-outline normal/height view (Wave 2, shown once §5.3 lands).

**Roll 4 Variants:** `rollVariants(doc, params, seed, tile)` derives each slot's seed deterministically via SHA-256 of `(recipeCanonicalHash, baseSeed, slot)` fed into Mulberry32 (using a tiny pure-TS synchronous SHA-256 helper inside `src/art/` so `src/art/` stays zero-I/O and identical in Node and browsers, verified against DSK's Mulberry32 test vectors), plus bounded parameter nudges declared by the recipe (v2 `vary` block, §6; for v1 only the slot seed changes). Rules:
- Exactly `VARIANTS_COUNT = 4` candidates, baked one at a time and released, peak memory ≤ 4 × one bake.
- Each candidate runs Art Health + the 1× gate; failures are flagged.
- The saved recipe is **not mutated** until the creator picks one; picking returns the chosen `{ seed, params }` to the caller, which decides whether to save (saving is the Maker's data job).

---

## 5. Wave 2 — `art-recipe` v2 engine pipeline

### 5.1 2D SDF primitives and smooth booleans

New module `src/art/sdf.ts` (pure math) and `src/art/recipe-v2-ops.ts` (rasterising v2 ops into the existing `mat/step/sh/nolin` arrays and the optional attribution sink).

- **Primitives** (signed distance, negative inside), evaluated at pixel centres `(x + 0.5, y + 0.5)`:
  - `capsule`: segment `a→b` with radius `ra` at `a` and `rb` at `b` (rounded tapered limb).
  - `poly`: closed polygon, even-odd inside test, distance to nearest edge.
  - `arc`: circular arc band from angle `a0` to `a1`, radius `r`, thickness `t`.
  - `roofGable`: isosceles/asymmetric gable triangle with eave overhang, for roofs.
  - `circle`, `box`, `roundBox`, `triangle`: compact analytic primitives locked in DSK's v2 data contract.
- **Combinators:**
  - `smin` (polynomial smooth-min): `h = clamp(0.5 + 0.5·(b − a)/k, 0, 1)`, `smin = b·(1 − h) + a·h − k·h·(1 − h)`, `k` = blend radius (`SMIN_DEFAULT_K`, named).
  - `subtract` (SDF carve): `max(a, −b)`.
  - `intersect`: `max(a, b)`.
  - `union`: `min(a, b)` (also implied when shapes overlap).
- **Separate `carve` op:** v2 also includes a standalone `carve` op that alpha-erases already-painted pixels inside a region (clearing `mat` and resetting `opIndex` to `-1`) without changing the SDF tree.
- **Group op:** a v2 `shape` op holds a small tree of primitives and combinators (depth ≤ `SDF_MAX_DEPTH = 4`, nodes ≤ `SDF_MAX_NODES = 16`), one `mat`, one `shade`. Every pixel with distance ≤ 0 is written and stamped with that op's index.
- **Shading from distance:** the SDF distance doubles as an edge-distance field for sphere-like shading and for the normal map (§5.3).
- **Coverage:** hard pixel test at 1× (distance ≤ 0), so output stays crisp pixel art; no partial alpha.
- **Budget:** writes count toward `RECIPE_MAX_WRITES`; evaluation cost ≤ nodes × `w × h`, bounded by the existing caps.
- **Scale:** same code at `24×28` and at HD sizes up to 256.

### 5.2 Semantic anchors / named sockets, `mirrorX`, `shadow: "auto"`

New module `src/art/sockets.ts`.

- **Socket set:** named points in recipe pixels, e.g. `ground_pivot`, `head`, `hat`, `torso`, `pelvis`, `belt`, `hand_L`, `hand_R`, `shoulder_L`, `shoulder_R`, `frontLeg`, `backLeg`, `shoulderOrb`, `roof`, `door`, `win_left`, `win_right`, `chimney`. Left/right are **screen-space** on front views, matching the master-base anchor sheet. Names are a DSK-owned vocabulary (§6).
- **Anchor references:** a v2 op may give its position as a socket anchor `{ "at": "hand_R", "dx": 0, "dy": -3 }` or an object anchor `{ "of": "<part>", "anchor": "<edge/corner>", "dx": 0, "dy": 0 }` instead of raw `x`/`y`. The resolver turns anchors into absolute pixels before rasterising; unknown socket or target names fail validation.
- **Master bases (`bodyBase`):** the `24×28` master bases (B1 Standard, B2 Broad, B3 Agile, B4 Side-walk; all `footBaselineY 26`, `centerX 12`) are referenced via top-level `bodyBase: "<id>@<version>"`. `bodyBase` registers sockets and regions only — it paints zero pixels and adds no `gridSprite` +1 outline margin. v1 `base` stays strictly at `ops[0]` in `src/art/bases.ts` unchanged.
- **`mirrorX`:** **per-op only** (no doc-level `mirrorX`). Defaults its mirror axis to `foot[0]` (`centerX = 12` on a 24-wide sprite) rather than `w − 1 − x`, with **no automatic `_L`/`_R` socket swap** (asymmetric gear stays independent and handedness stays explicit). Applied after anchors resolve, before light-dependent shading so the light stays top-left in screen space (mirrored art is re-lit, not mirrored light). `stamp.flip` already exists in v1 and keeps its meaning.
- **`shadow: "auto"`:** builds one CN-030 ellipse shadow `["e", cx, cy, rx, ry]` around `ground_pivot`: width from the opaque span of the bottom `SHADOW_AUTO_FOOT_ROWS = 3` rows, height `SHADOW_AUTO_RY = 1.5`, offset `SHADOW_AUTO_DX = 0.6` away from the top-left light. Returned in `BakedRecipe.shadow` like authored shadows; no pixel change inside the sprite. An explicit `shadow` array wins over `"auto"`.

### 5.3 Pre-outline 2D normal map export

New module `src/art/normal-map.ts`.

- **Height field:** for each opaque pixel, height = combination of (a) distance to the shape edge from the SDF / a two-pass Chamfer 3-4 distance transform on the alpha mask, normalised per op region, and (b) luminance of the pre-outline colour (`NORMAL_LUMA_WEIGHT`, named). Taken **before** sel-out darkening and before the outer outline, so outlines do not create false cliffs.
- **Normals:** 3×3 Sobel on the height field → `(nx, ny, nz)`, normalised, packed to RGB `[0..255]` with `n·0.5 + 0.5`; flat = `(128, 128, 255)`; transparent pixels = `(0, 0, 0, 0)`.
- **Output:** `{ w, h, rgba }` returned to the caller (Sketchbook view, export tooling). Not stored in projects by default; whether exported games may ship normal PNGs is a later DSK/export decision.
- **Consumers:** `fx-light` / optional WebGL lighting later (Wave 3 / Item 3 lighting work). Canvas2D fallback simply ignores the map, so nothing breaks without it.

### 5.4 Seamless tile and autotile baker

New module `src/art/tile-seamless.ts` and `src/art/autotile.ts`.

- **4D torus noise:** sample `vnoise`/`fbm` on a 4D torus: `u = cos(2πx/W)`, `v = sin(2πx/W)`, `s = cos(2πy/H)`, `t = sin(2πy/H)`, implemented with a fixed polynomial/LUT approximation if needed for determinism across engines (plain `Math.cos`/`sin` is allowed in `src/art`; the paint-layer integer-only rule does not apply there). Opposite edges match exactly because the coordinates wrap.
- **Micro-variation:** `TILE_VARIANTS = 4` deterministic variants per ground material from `seed + v`, chosen per map cell by `hash2(c, r, seed) & 3`, so large fields do not repeat visibly.
- **Autotile baker:** given two material recipes (`top` e.g. grass, `base` e.g. dirt):
  - **16-mask** (edge autotile): one tile per 4-bit N/E/S/W neighbour combination.
  - **47-mask** Wang/blob: 8-neighbour mask with corners only counting when both adjacent edges are set → 47 distinct tiles.
  - Each mask tile = base material + top material clipped by a mask shape whose edge is perturbed by seamless noise and finished with Bayer dither (`AUTOTILE_DITHER_WIDTH = 2` px), so grass/road/water edges look soft and meet cleanly across tiles.
  - Output: an atlas RGBA + a mask→tile index table. Tile size from the map's tile (32 default art tile; 16 supported by scaling coordinates).
- **Seam lint:** §4.2 `tileSeam` must report delta 0 on seamless tiles and on matching autotile borders.

### 5.5 `cleanEdge` slope-aware upscaling, rotation and dialogue portraits

New module `src/art/clean-edge.ts` (pure RGBA → RGBA, no DOM).

- **Algorithm** (from the offline reference prototype): for each source pixel inspect its neighbourhood; compare premultiplied RGBA with a weighted perceptual distance (transparent counts as a colour); a corner is an edge corner when its horizontal and vertical neighbours are similar to each other but different from the pixel; classify the edge as 45° (1:1), shallow (2:1) or steep (1:2) by how far it continues; slice the stair-step along that slope with analytic coverage and ~1 output-pixel anti-aliased transition; when edges compete, the highest-contrast edge wins. Borders clamp by repeating edge pixels.
- **API:**
  - `cleanEdgeUpscale(src, scale)` with `scale` integer `2`, `3` or `4` (`CLEAN_EDGE_MAX_SCALE = 4`).
  - `cleanEdgeRotate(src, degrees, scale)`: upscale with `cleanEdgeUpscale`, rotate by inverse mapping with nearest sampling in the upscaled grid, then (optional) keep at the upscaled size. Slope-aware upscaling before rotation removes the stair-step shimmer that plain 3× Scale3x + nearest rotation leaves on diagonals.
  - `portraitPixels(src, scale, mode = "nearest")`: dialogue-box speaker portrait helper for dedicated `32×32` speaker busts (per CEO `t3222u` ruling). Defaults to **Nearest-Neighbor** (`PORTRAIT_DEFAULT_MODE = "nearest"`) to preserve pixel-art cohesiveness with the game world, with opt-in `mode: "cleanEdge"` smoothing via `cleanEdgeUpscale` at 2×–4×. Returns crisp RGBA drawn with `imageSmoothingEnabled = false`. Source portraits are capped at `PORTRAIT_MAX_SIDE = 96` px so 4× output ≤ 384×384 (≤ 576 KiB).
- **Wiring into `fx-look.ts`:** `src/runtime/render/fx-look.ts` may import `src/art`. Add a new look tag `c<n>` (cleanEdge rotation bucket) beside `r<n>`/`n<n>`; existing `r`/`n` tags keep their exact pixels (golden tests). `lookBox` treats `c<n>` like `r<n>` for sizing. Cache stays within `LOOK.cacheBytes`.
- **Dialogue hook:** no dialogue renderer exists yet; `portraitPixels` is exported from `src/art/index.ts` and is the single call the future dialogue box uses. Building the dialogue box UI is not part of Waves 1–2.
- **Bounded memory:** one output buffer per call, size `w·scale × h·scale × 4`; inputs larger than `RECIPE_MAX_DIM` are refused.

---

## 6. Data-contract interface boundary (owned by Data & Save Keeper)

**DSK alignment status (sealed):** Aligned with Data & Save Keeper's locked `art-recipe-v2-data-contract.md` (§5 alignment table). All 3 DSK rulings and additions are folded into this spec; engine slices that read v2 fields (A2-1a onward, and recipe-driven v2 finish) start once DSK lands the v2 format change notice.

Current locked v1 contract (CN-032): `kind: "art-recipe"`, `formatVersion: 1`, `id`, `version`, `name`, `size`, `foot?`, `k?`, `footprint?`, `params?`, `ops` (`base`, `put`, `rect`, `ellipse`, `stamp`, `place`, `when?`), `shadow?`.

Locked v2 boundary (aligned with DSK):

| Boundary | Locked v2 contract | Notes |
|---|---|---|
| Version tag | `formatVersion: 2` | v1 stays valid forever; reader accepts 1 and 2; any other integer → `needsMigration`. |
| v1→v2 read compatibility | v1 docs read unchanged and bake byte-identically; Law 10: never rewritten on disk. | v2 lives beside v1 cleanly; `"$custom:<id>"` disallowed in v2 (extracted palettes stay ephemeral). |
| New ops | `shape` (SDF tree: `capsule`, `poly`, `arc`, `roofGable`, `circle`, `box`, `roundBox`, `triangle`; combinators `smin`, `subtract`, `intersect`, `union`; 16 nodes, depth 4) + separate `carve` op | Strictly declarative JSON. |
| Op metadata | optional `role` (closed 12-value enum) and optional `part` name string | Drives attribution roles and the strict 1× gate. |
| Master bases & sockets | top-level `bodyBase?: "<id>@<version>"` (sockets/regions only, paints nothing, no +1 margin; `base` stays `ops[0]`); `sockets?: Record<name, [x, y]>` (cap 32); anchors `{ at, dx?, dy? }` and `{ of, anchor, dx?, dy? }` | Screen-space left/right on front views. |
| Mirror | **per-op `mirrorX?` only** (no doc-level `mirrorX`), defaulting to `foot[0]`, no `_L`/`_R` swap | Independent of v1 `stamp.flip`. |
| Shadow | `shadow?: Shadow[] \| "auto"` | Explicit array wins over `"auto"`. |
| Finish block | `finish?: { selout?: boolean, ao?: { radius }, dither?: "none" \| "bayer4", outline?: "tinted" \| "ink" }` | Defaults off so v1 look is preserved; named defaults. |
| Shade modes | `shade.texture?: "shingle" \| "brick" \| "bark" \| "leafCluster"`, `shade.dither?: "bayer4"` | Palette-locked step offsets. |
| Tiles & autotiles | `tile?: { seamless?: boolean, variants?: 1..4 }`; separate document kind `art-autotile` v1 with computed 16/47-mask tables | Separate doc kind owned by DSK. |
| Variants | `vary?` block + deterministic slot seeds via `SHA-256(recipeCanonicalHash, baseSeed, slot)` → Mulberry32 | Verified against DSK Mulberry32 test vectors. |
| Diagnostics | none stored | Lint, op-ID, normals, reference underlay & extracted palettes are ephemeral, never saved (Law 10). |
| Limits | `RECIPE_MAX_DIM 256`, `RECIPE_MAX_OPS 256`, `RECIPE_MAX_PARAMS 16`, `RECIPE_MAX_FILE_BYTES 65536`, `SDF_MAX_NODES 16`, `SDF_MAX_DEPTH 4`, `SOCKETS_MAX 32` | Bounded memory (Law 13). |
| Readers | both `src/project/read/recipe.ts` (DSK layer) and `src/art/recipe-validate.ts` must accept the same v2 grammar | One shared fixture set prevents drift. |
| Types | no `src/types/core-types.ts` change | Permanent pin untouched. |

Wave 1 engine slices A1-1a … A1-1f need **no** new stored fields and can start before the v2 CN. Slices that read `role`, `finish`, textures, SDF, sockets or tiles wait for DSK.

---

## 7. File and module boundaries + slice cut plan

All new engine modules go in `src/art/` and are exported through `src/art/index.ts` (each export line counted). Sketchbook UI, when it exists, lives under `tools/` and only imports `src/art/index.ts`. Tests go in `tests/art/`. Each slice raises `tests/FLOOR` by its added tests.

| Slice | Scope | New files | Touched files | Est. counted lines | Depends on |
|---|---|---|---|---|---|
| **A1-1a** Op-ID attribution | optional attribution sink in rasteriser, `bakeRecipeInspect`, op table | `src/art/recipe-inspect.ts`, `tests/art/a1-1a-opindex.test.ts` | `src/art/recipe-bake.ts`, `src/art/index.ts` | ~230 | — |
| **A1-1b** Art Health lint I | `edgeClip`, `floatIslands`, `fillRatio`, `paletteLock`, report shape | `src/art/art-lint.ts`, `tests/art/a1-1b-art-lint.test.ts` | `src/art/index.ts` | ~280 | A1-1a |
| **A1-1c** Art Health lint II | `bgContrast` (ΔE/Lab), `frameJitter`, `tileSeam`, score | — | `src/art/art-lint.ts`, `src/art/index.ts`, tests | ~260 | A1-1b |
| **A1-1d** 1× readability gate | eye clusters, contrast, face area, weapon separation, speckle noise; role fallback | `src/art/readability.ts`, `tests/art/a1-1d-readability.test.ts` | `src/art/art-lint.ts`, `src/art/index.ts` | ~270 | A1-1a |
| **A1-1e** Bayer + micro-textures | `BAYER4`, `shingle`, `brick`, `bark`, `leafCluster`, wrapped coords; pure functions + direct tests (recipe wiring waits for DSK v2 `finish`/texture fields) | `src/art/shade-modes.ts`, `tests/art/a1-1e-shade-modes.test.ts` | `src/art/index.ts` | ~240 | — |
| **A1-1f** Reference palette + underlay | bounded downscale, median-cut, 1–6 ramps (fewer when the picture has fewer distinct colours), palette match, 24×28 guide mask | `src/art/ref-palette.ts`, `tests/art/a1-1f-ref-palette.test.ts` | `src/art/index.ts` | ~280 | — |
| **A1-1g** Debug panels + Roll 4 | 4 UX panels + diagnostic views, `rollVariants` (pure-TS sync SHA-256 slot seeds → Mulberry32) | `src/art/debug-panels.ts`, `tests/art/a1-1g-panels-variants.test.ts` | `src/art/index.ts` | ~290 | A1-1b, A1-1d |
| **A1-1h** Sel-out + AO engine | boundary detection from `opIndex`, sel-out darkening, AO crease; pure pass + direct tests | `src/art/sel-out.ts`, `tests/art/a1-1h-sel-out.test.ts` | `src/art/index.ts` | ~260 | A1-1a |
| **DSK-v2** Format CN | `art-recipe` v2 schema, readers in `src/project/read/` | DSK-owned | DSK-owned | DSK estimate | §6 agreement |
| **A2-1a** SDF primitives | `capsule`, `poly`, `arc`, `roofGable`, `circle`, `box`, `roundBox`, `triangle`, `shape` op raster + attribution; v2 validation in `src/art` | `src/art/sdf.ts`, `src/art/recipe-v2-ops.ts`, tests | `src/art/recipe-validate.ts`, `src/art/recipe-bake.ts`, `src/art/index.ts` | ~330 | DSK-v2 |
| **A2-1b** Smooth booleans + carve | `smin`, `subtract`, `intersect`, `union` trees, standalone `carve` op, depth/node caps | — | `src/art/sdf.ts`, `src/art/recipe-v2-ops.ts`, `src/art/recipe-validate.ts`, tests | ~220 | A2-1a |
| **A2-1c** v2 finish wiring | recipe-driven sel-out, AO, dither, textures for v2 docs only | — | `src/art/recipe-bake.ts`, `src/art/recipe-v2-ops.ts`, `src/art/sel-out.ts`, `src/art/shade-modes.ts`, tests | ~260 | DSK-v2, A1-1e, A1-1h |
| **A2-1d** `bodyBase` + sockets/anchors | `bodyBase` rig registry (sockets/regions only), `{ at }` & `{ of, anchor }` resolvers | `src/art/sockets.ts`, tests | `src/art/recipe-v2-ops.ts`, `src/art/recipe-validate.ts`, `src/art/index.ts` | ~280 | A2-1a |
| **A2-1e** `mirrorX` + `shadow: "auto"` | per-op `mirrorX` around `foot[0]` (no L/R swap), re-light, auto contact shadow | — | `src/art/sockets.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-validate.ts`, tests | ~240 | A2-1d |
| **A2-1f** Normal map export | Chamfer/SDF height, luminance mix, Sobel, RGB pack | `src/art/normal-map.ts`, tests | `src/art/index.ts` | ~250 | A1-1a |
| **A2-1g** Seamless tiles | 4D torus noise, 4 micro-variants, seam lint = 0 | `src/art/tile-seamless.ts`, tests | `src/art/index.ts` | ~240 | A1-1c |
| **A2-1h** Autotile baker | 16-mask and 47-mask blob skirts, dithered edges, atlas + mask table | `src/art/autotile.ts`, tests | `src/art/index.ts` | ~320 | A2-1g, A1-1e |
| **A2-1i** `cleanEdge` core + portraits | `cleanEdgeUpscale`, `portraitPixels` (Nearest-Neighbor default for 32×32 busts, opt-in `cleanEdge`), caps | `src/art/clean-edge.ts`, tests | `src/art/index.ts` | ~300 | — |
| **A2-1j** `cleanEdge` rotation + `fx-look` | `cleanEdgeRotate`, new `c<n>` look tag, `lookBox` sizing | — | `src/art/clean-edge.ts`, `src/runtime/render/fx-look.ts`, tests | ~220 | A2-1i |
| **SB-1…** Sketchbook UI | page shell, drop-in reference, panel toggle, Roll 4 strip | UX-owned design | `tools/` | per UX | A1-1f, A1-1g; Maker order per roadmap |

Total engine slices: 8 in Wave 1 + 10 in Wave 2, plus the DSK format CN and later UX-owned Sketchbook screens.

**Strict out-of-scope guards for every slice**
- Never edit `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `handoff/steps/tests/step-f3c-b2s/`, `gh-pages`.
- Never change pixels of any v1 recipe; never write derived data into projects.
- No DOM, Node I/O, network or timers in `src/art/`.
- No game rules (HP, mana, cost) anywhere in art code.
- No Wave 3 features.
- No schema fields beyond what DSK has filed.
- If a slice trial exceeds 350 counted lines, split it before hand-back; never raise the cap.

---

## 8. Success criteria and test plan

### 8.1 Deterministic unit tests (`node --test`)
- **v1 parity:** golden SHA-256 of `rgba` for `moss-crate@1`, the crate base and a spread of v1 fixtures unchanged after every slice; `bakeRecipeInspect(...).rgba` equals `bakeRecipe(...).rgba`.
- **Op-ID coverage:** every opaque non-outline pixel has `opIndex ≥ 0`; every transparent pixel and outline pixel has `-1`; overpainted pixels carry the later op; `place` + `keep` attributes only written pixels; determinism across two runs.
- **Lint:** fixture pairs for each check (clipped vs clean edge, floating speck, low-contrast sprite on grass/water, 1-px foot drift between frames, seam vs seamless tile) give the expected level.
- **1× readability:** pass fixture = master base B1 with 2-px eyes; fail fixtures = eyes merged into a dark bar, weapon merged into cloak, single-pixel noisy weapon. Gate results identical at repeated runs.
- **Sel-out/AO:** boundary pixels between two ops of different materials darken by exactly the named steps; same-material neighbours untouched; outer outline unchanged.
- **Bayer/textures:** exact expected step grids for fixed inputs; textured seamless tiles keep seam delta 0; all outputs inside the ramp (palette lock).
- **Reference palette:** fixed synthetic image yields fixed ramps; output count within 1–6 (one colour gives 1, a flat two-colour image gives 2); downscale never exceeds 128.
- **Panels/variants:** 4 panels of expected size; `rollVariants` returns exactly 4 deterministic candidates; input recipe object deep-equal before and after.
- **SDF:** inside/outside samples for each primitive; `smin` result within `[min(a,b) − k/4, min(a,b)]`; `subtract` removes exactly the carved region; attribution equals the group op index; caps refused with `recipeOverBudget`.
- **Sockets/mirror/`bodyBase`:** `bodyBase` registers sockets/regions and paints 0 pixels; `{ at }` and `{ of, anchor }` resolution table; unknown socket refused; per-op `mirrorX` around `foot[0]` twice = identity (no `_L`/`_R` swap); light stays top-left. `shadow: "auto"` ellipse matches expected numbers for B1.
- **Normals:** flat region = `(128,128,255)`; a dome's normals point outward; transparent = alpha 0; computed before outline.
- **Seamless/autotile:** opposite-edge delta exactly 0; 16 distinct masks for 16-mask, 47 for 47-mask; neighbouring autotiles share identical border pixels.
- **cleanEdge & portraits:** 2×/3×/4× output sizes; flat areas unchanged; a 45° diagonal becomes a straight slope (fewer distinct stair corners than nearest-neighbour); rotation keeps alpha crisp; `portraitPixels` defaults to Nearest-Neighbor on 32×32 busts and matches `cleanEdgeUpscale` when `mode: "cleanEdge"` is requested; existing `r`/`n` look tags byte-identical.
- **Laws:** Law 10 — reading v1 and v2 docs leaves input objects and stored files unchanged; Law 12 — `check:diff` 0; Law 13 — buffer-size assertions against named caps; Rule 8 — `check:diff` 0; `check:law`, depcruise 0.

### 8.2 Mobile performance and memory budgets
- Op-ID buffer ≤ 128 KiB; lint marks ≤ 256 per check; reference image ≤ 128×128; variants = 4 sequential bakes; normals = one extra RGBA buffer ≤ 256 KiB; `cleanEdge` output ≤ 4× input side; portraits ≤ 96 px source.
- Inspect bake of a 24×28 character under ~5 ms and of a 256×256 recipe under ~60 ms on a mid-range Android WebView (measured, not assumed; recorded in hand-back).
- Runtime play path unchanged: no inspect allocations, cache limits unchanged (64 entries / 8 MiB).
- WebGL is optional; Canvas2D path always works.

### 8.3 Live headless Chrome checks (Sketchbook UI slices only)
- `390×844` and `360×800`, DPR 3, touch: panel toggle and Roll 4 buttons ≥ 44×44 px, 0 horizontal overflow, colours only from `tokens.css`, reference drop-in works from a local file, 0 console/page errors.
- Engine-only slices: run `npm run green`, targeted tests, and the `b2s` smoke (37 checks) to prove no runtime regression.

### 8.4 Done means (for the whole Waves 1–2 programme)
- All slices merged with v1 golden hashes unchanged and pins unchanged.
- Sketchbook can show op-ID attribution, Art Health numbers, the 1× readability verdict, the 4 UX panels, reference ramps + guide, and Roll 4 Variants.
- v2 recipes can use SDF shapes with smooth blend and carve, sockets, `mirrorX`, `shadow: "auto"`, sel-out/AO/dither/textures, export pre-outline normals, bake seamless tiles and 16/47 autotiles, and render `cleanEdge` rotations and portraits.

---

## 9. Amendments

Lines 1–412 above are the locked spec, unchanged, so every line number cited by the Wave 2 step guides still holds. Where an amendment below differs from an earlier line, the amendment applies. Each ruling was accepted by QA & Build Guard in that step's kit review.

### 9.1 A2-1h-R2: autotile border identity (amends line 395)

- Line 395 says neighbouring autotiles share identical border pixels. A 16-mask tile knows only its four cardinal neighbours, so two adjacent cells can describe their shared edge differently. In 16-mask, the only way to make every real join identical is to give every connected edge one fixed profile, with constant corner pixels. That puts a visible flare or a row of notches through every field.
- The 16-mask coverage field stays as built in A2-1h, and the acceptance is narrowed:
  - 47-mask: every neighbour pair that can occur in a real grid has identical borders. This is the seam-clean option.
  - 16-mask: borders are identical wherever the two tiles' cross-side bits describe the shared edge the same way. Where they differ, the join may differ, because the four bits can't encode that shape.
- The 16-mask pairs where identity is guaranteed (from A2-1h-R1):
  - East pair: the left tile's E = 1 and the right tile's W = 1, and the two tiles agree on N and on S.
  - South pair: the upper tile's S = 1 and the lower tile's N = 1, and the two tiles agree on E and on W.
- Creators who need seam-clean edges on every layout should use 47-mask.
- Recorded in `docs/maker/steps/step-a2-1h.md`.

### 9.2 A2-1j: `keepUpscaled` limits (amends lines 303, 307 and 400)

- By default, `cleanEdgeRotate(src, degrees, scale)` returns a centred square at art resolution with side `ceil(hypot(w, h))`, the same box the `r<n>` look tag uses.
- With `options.keepUpscaled = true`, the output side is `ceil(hypot(w, h)) * scale`.
- **Cap:** `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE = 1024` (`CLEAN_EDGE_MAX_DIM * CLEAN_EDGE_MAX_SCALE`). A `keepUpscaled` request whose output side would exceed 1024 px throws `RangeError` before allocating. The largest allowed output is 1024×1024×4 bytes (4 MiB), the same as the largest `cleanEdgeUpscale` output. For example, 181×181 at 4× is accepted and 182×182 at 4× is refused. The default output is not subject to this cap.
- **Exception to the 4× bound:** line 400 limits `cleanEdge` output to 4× the input side. A `keepUpscaled` output within the cap can exceed 4× its own input side, because rotation needs the diagonal: about 5.7× for large square images at 4×, and at most 8× for a 1×1 source at 4× (8×8, 256 bytes). This is the one exception. `cleanEdgeUpscale` keeps the 4× bound.
- The cap is absolute because a per-input 4× limit would refuse every 4× `keepUpscaled` request and many 3× ones.
- The `fx-look.ts` `c<n>` path never uses `keepUpscaled`.
- Recorded in `docs/maker/steps/step-a2-1j.md`.

### 9.3 A2-1g-R1: seamless tile seam (clarifies line 395)

- For a tile declared `seamless`, "opposite-edge delta exactly 0" means wrap continuity, not literal equality of column 0 and column W-1, which would double a column at every join.
- `tileSeam` evaluates the seamless tile one sample past each edge (column W and row H, on the same torus) and reports the max per-channel difference between column W and column 0, and between row H and row 0. It fails above `LINT_SEAM_DELTA_MAX = 0`.
- Literal border equality across neighbouring tiles is the autotile check in 9.1.
- Recorded in `docs/maker/steps/step-a2-1g.md`.

### 9.4 A2-1j-R1: how `fx-look.ts` reaches `cleanEdge` (clarifies lines 91 and 305)

- `src/art/clean-edge.ts` has no imports. Its local `CLEAN_EDGE_MAX_DIM = 256` is asserted equal to `RECIPE_MAX_DIM`.
- `src/runtime/render/fx-look.ts` imports only `../../art/clean-edge.ts`, not `src/art/index.ts`.
- `tests/runtime/render/render-core.test.ts` allows that one import from `fx-look.ts` only. `tests/tools/pause3-release-export.test.ts` exempts exactly `src/art/clean-edge.js`, so `c<n>` looks the same in Test and in the exported game. Every other `src/art/` file stays out of exported games.
- `c<n>` is opt-in through `turnTag(deg, lite, true)`. Inputs that `cleanEdgeRotate` refuses fall back to the `scale3x` rotation path. A later slice that opts a live caller into `c<n>` needs the S21 Ultra Chrome and Red Magic 9 Pro Game Space WebView phone-gate rows.
- Recorded in `docs/maker/steps/step-a2-1j.md`.
