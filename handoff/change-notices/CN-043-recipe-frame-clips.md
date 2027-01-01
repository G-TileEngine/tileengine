# CN-043: `art-recipe` v2 recipe-level named frame clips and single-atlas bake (format only)

Filed by: Data & Save Format Keeper, 2027-01-01 London. Asked by Chief Of Staff (EA rulings `PPL-R8`, `PPL-R10`, `PPL-R12`, `AN-R1`, `AN-R2`, `AN-R3`, `W1-R1`, `W1-R2`, Phase 1c.5 slice `W-1` and `W-2b`; base `main` `8d89ed07`, project-format `r51` after CN-039a).
Number: **CN-043**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-041` is `motion` scroll/flicker; `CN-042` is stage `weather`.
Kind: format only, additive, optional, on `art-recipe` `formatVersion: 2`, with two derived optional keys on exported `AssetMeta` clips. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, `stage` **v2**, `art-recipe` stays `formatVersion: 2`. Still 6 hard errors (H1–H6).

Doc: project-format **r52** (§6.10.1 `clips`, §6.2 derived `AssetMeta` clip keys, §13), stacked on `r51` (see `cn-041-motion-scroll-flicker-v3/project-format.r52.patch`).

## 1. Why a CN, and why no version bump

- **A CN is needed.** Hand-made characters (such as Arbiter V2-B, previously 21 separate per-frame recipes totalling 258 KB) need recipe-level named frame clips (`idle`, `walk_down`, `walk_right`, `walk_left`, `walk_up`, plus named action clips such as `slash`) baked into one atlas per character within `MOTION_CAP = 64`.
- **Single source of truth for clip timing & offsets (`AN-R2`, `AN-R3`).** `W-1` bakes the atlas and preserves clip timing; `W-2b` wires per-frame `ms`, per-frame `offset`, and `hitStop` playback. Declaring the full `clips` schema once in CN-043 prevents a second CN for `W-2b`.
- **No version bump.** `clips` is optional on `art-recipe` v2. When `clips` is absent, every existing v1 and v2 recipe loads and bakes byte-identically. Existing assets without clip `hitStop` and `offsets` remain byte-identical (§3).
- **Older v2 readers.** A v2 reader built before CN-043 rejects a recipe with `clips` as `recipeInvalid`: `unknown key` (H4), acceptable before release (same as CN-039 and CN-040). In a `formatVersion: 1` file, `clips` stays `unknown key`.

## 2. Keys, types and named defaults (Law 12)

Added as an optional top-level key `clips?: Record<string, RecipeClip>` on `art-recipe` v2 (`src/types/art-recipe-v2-grammar.ts:10` `DOC_KEYS`):

```ts
export type ClipHitStop = "freeze" | "step";

export type RecipeClipFrame = {
  readonly ops?: readonly ArtRecipeOp[];                                 // 1..RECIPE_MAX_OPS ops; absent = bake doc.ops
  readonly params?: Readonly<Record<string, string | number | boolean>>; // optional param overrides over resolved doc.params
  readonly ms?: number;                                                  // optional per-frame duration int >= 1 (AN-R3); overrides clip.ms/fps
  readonly offset?: readonly [number, number];                           // optional [dx, dy] int art-px render offset (AN-R3), default CLIP_OFFSET_DEFAULT
  readonly foot?: readonly [number, number];                             // optional per-frame foot override [x, y]
};

export type RecipeClip = {
  readonly size?: { readonly w: number; readonly h: number };            // optional per-clip canvas 1..256; absent = doc.size (supports 24x28 idle + 36x28 walk/slash per PPL-R12)
  readonly foot?: readonly [number, number];                             // optional per-clip foot; absent = doc.foot / [floor(w/2), h-1]
  readonly fps?: number;                                                 // finite > 0; default RECIPE_CLIP_DEFAULTS.fps (8); ignored if ms present
  readonly ms?: number | readonly number[];                              // uniform int >= 1 or per-frame int[] >= 1 (matches §6.2 AssetMeta clips)
  readonly loop?: boolean;                                               // default RECIPE_CLIP_DEFAULTS.loop (true)
  readonly hitStop?: ClipHitStop;                                        // AN-R2: default DEFAULT_CLIP_HIT_STOP ("freeze")
  readonly frames: readonly RecipeClipFrame[];                           // non-empty array
};
```

### Named default constants (Law 12)
- `DEFAULT_CLIP_HIT_STOP = "freeze"` is the existing default named in `docs/maker/phase-1c4-slice-plan.md:363` (note 81, EA ruling **AN-R2**) and `docs/maker/phase-1c4-checklist.md:39` and `:57`, on `main` `8d89ed07`. It exists only in those docs at that commit; `src/types/art-recipe-v2-grammar.ts:1` now defines that same single constant, which the recipe and exported playback both use. There is no second hit-stop default.
- `CLIP_OFFSET_DEFAULT = [0, 0]` (`src/types/art-recipe-v2-grammar.ts:2`): named zero offset, in whole art px, for recipe frames and exported clips.
- `RECIPE_CLIP_DEFAULTS = { fps: 8, loop: true, hitStop: DEFAULT_CLIP_HIT_STOP, offset: CLIP_OFFSET_DEFAULT } as const`
- Well-known clip names: `idle`, `walk_down`, `walk_right`, `walk_left`, `walk_up`, plus any custom action name matching `CLIP_NAME_RE = /^[a-z][a-z0-9_]{0,31}$/` (e.g. `slash`, `windup`, `blitz`, `cast`).

### How frames are authored (no `when` bloat)
- **Hand-made 1:1 ports:** put shared `materials`, `layers`, `finish`, `vary` at doc level; put each frame's `ops` inside `clips[name].frames[j].ops` (with optional per-clip `size`, e.g. `24x28` for `idle` and `36x28` for `walk_down`/`slash` per `PPL-R12`). Top-level `ops` remains required (non-empty) so single-frame preview/thumbnail callers always have a valid default frame (e.g. frame 0 of `idle`).
- **Parametric recipes:** omit `frame.ops` and supply `frame.params` (or `{}` to reuse doc `ops` directly), so frames vary pose parameters without duplicating ops.
- **Frame deduplication:** during atlas bake, each baked frame is keyed by canonical RGBA + `(w, h, foot)` hash so repeated playback steps (e.g. Passing frame reused in F1 and F3) share one baked atlas slot automatically.

## 3. Atlas layout, runtime & export reuse, and bounded caps (Law 13)

### Bounded caps (Law 13)
- `RECIPE_MAX_CLIPS = 16` — maximum named clips per recipe.
- `RECIPE_MAX_CLIP_FRAMES = 64` — maximum total frame entries across all clips in one recipe (matches `MOTION_CAP = 64`, `src/runtime/render/motion.ts:9` on `main` `8d89ed07`).
- File caps (EA ruling **W1-R1**): `RECIPE_MAX_FILE_BYTES = 65536` (64 KiB; existing name in `src/project/read/recipe.ts:12`) and `RECIPE_MAX_CLIP_BYTES = 262144` (256 KiB). Only a v2 recipe with `clips` present gets the larger cap; every other recipe keeps 64 KiB (§3.1).
- `MAX_DIM = 256` and `MAX_OPS = 256` (`src/types/art-recipe-v2-grammar.ts:5` on `main` `8d89ed07`) — existing limits reused for each clip canvas side and each frame's `ops`; `MAX_OPS` equals `RECIPE_MAX_OPS = 256` (`src/art/recipe-validate.ts:13`).
- `RECIPE_ATLAS_MAX_SIDE = 1024` — maximum packed atlas width/height in art px (at most `1024x1024`).
- `RECIPE_ATLAS_CACHE_MAX = 32` — LRU cap on cached baked character atlases in `src/art/`; any retained runtime atlas also stays inside `BAKE_BUDGET = 32 * 1024 * 1024` (32 MiB of cached pixel data) and `PLANS_MAX = 1024` (1024 cached motion plans), both in `src/runtime/render/world-motion.ts:8` on `main` `8d89ed07`.

### 3.1 File-size enforcement before reading and parsing (EA ruling W1-R1, Law 13)

**Current code (`main` `8d89ed07`).** Both recipe readers receive already-parsed objects and measure the UTF-8 bytes of the compact `JSON.stringify(doc)`:
- v2: `checkRecipeV2`, `src/types/art-recipe-v2-grammar.ts:332`, uses the private `MAX_BYTES = 65536` (line 5). Both `validateArtRecipe` and `readRecipeDoc` call it.
- v1: `readRecipeDoc`, `src/project/read/recipe.ts:145`, uses the exported `RECIPE_MAX_FILE_BYTES = 65536` (line 12). `validateArtRecipe` does not check the size of a v1 object (`src/art/recipe-validate.ts:115-138`).
- Both failures are `recipeOverBudget`: `file exceeds 64 KiB`.
- No stored-file check runs before reading or parsing today: `readTree` (`tools/maker/store.ts:19-21`) reads the whole file through `tools/effect-designer/store.ts:13`; `parseProject` (`tools/maker/project-files.ts:8`) and export (`tools/export/bake-recipes.ts:45`) call `JSON.parse` directly.

**Named constants.** Reuse `RECIPE_MAX_FILE_BYTES` and add `RECIPE_MAX_CLIP_BYTES`. Define both once in `src/types/art-recipe-v2-grammar.ts`, the shared leaf module that both art and project readers can import, and re-export both from `src/project/read/recipe.ts`. The private `MAX_BYTES` is replaced by `RECIPE_MAX_FILE_BYTES`; there is no third constant.

**Rule.** Whether `clips` is present is unknown until the file is parsed, so the first check uses the larger cap as the absolute hard limit:
1. **Before reading.** The storage, import, preview and export loaders read the file or Blob size from metadata. If it is greater than `RECIPE_MAX_CLIP_BYTES`, refuse that recipe without reading its contents: `recipeOverBudget`, `file exceeds 256 KiB`. For a stream, stop after `RECIPE_MAX_CLIP_BYTES + 1` bytes and return the same refusal. Check the actual bytes again when reading, in case the file grew after the metadata check.
2. **Before parsing.** Any input already in memory is checked by its UTF-8 byte length before `JSON.parse`. Above `RECIPE_MAX_CLIP_BYTES`, return the same `recipeOverBudget` / `file exceeds 256 KiB` without parsing.
3. **Parse.** Only input of at most 262,144 bytes reaches `JSON.parse`.
4. **After parsing.** `clips` is present only when the root is an object, `formatVersion` is `2`, and the root has an own top-level `clips` key. A nested `clips` key does not count. Such a document uses `RECIPE_MAX_CLIP_BYTES`; every other document, including all v1 recipes and a v2 recipe without `clips`, uses `RECIPE_MAX_FILE_BYTES`. This post-parse check measures UTF-8 bytes of compact `JSON.stringify(doc)`, as both readers do today, so whitespace in an existing formatted file does not newly invalidate it; its raw size is still bounded by step 1 or 2.
5. A document exactly equal to its applicable cap passes. A clip-less document over 64 KiB returns `recipeOverBudget`, `file exceeds 64 KiB`; any input over 256 KiB returns `recipeOverBudget`, `file exceeds 256 KiB`. Both readers and every loader use these same codes and strings.

These are the existing `recipeOverBudget` outcomes (H4 in a selected stage's closure, a warning for an unused recipe). No new hard error is added. The stored file is kept unchanged (Law 10). W-1 must apply steps 1–3 to Maker loading and import, Sketchbook and export.

### Atlas layout & runtime/export reuse
- One character recipe bakes into **one shelf-packed RGBA atlas** (`w <= 1024`, `h <= 1024`, 0 padding, row-major shelf pack sorted by frame height descending, deterministic tie-break by first appearance order).
- **One existing atlas format, with two optional clip keys:** the baked atlas emits an `AssetMeta` with `kind: "sprite"` and `layout: "packed"`, as defined in `docs/maker/data/project-format.md` §6.2:
  - `frames[]: { name, x, y, w, h }` (unchanged; one entry per unique deduplicated frame);
  - `clips[]: {name, frames: int[], fps?: number, ms?: int[], loop?: bool, hitStop?: "freeze" | "step", offsets?: [int, int][]}`.
- **Why extend §6.2:** Export never ships `recipes/` (§7.2, §6.10), so dropping `hitStop` and the offsets from the exported metadata would lose the authored AN-R2 and AN-R3 animation data in the exported game. This adds only two optional keys to the existing clip, rather than a second clip format or an exported recipe sidecar.
- EA ruling **W1-R2**, option (a), approves the optional `AssetMeta` `clips[].hitStop` and `clips[].offsets` keys inside CN-043 and §6.2; there is no separate CN. **Derived, not authored.** The recipe is the only source. Export writes `AssetMeta` `clips[].hitStop` and `clips[].offsets` from the recipe. Editors never author these two `AssetMeta` fields; to change them, an editor changes the recipe and exports again.
- **Timing:** `fps` and `ms` are emitted without giving both on one clip. If neither the clip nor any of its frames sets `ms`, emit `fps` (`clip.fps ?? RECIPE_CLIP_DEFAULTS.fps`) and omit `ms`. Otherwise emit an `ms[]` with one whole number ≥ 1 per clip step: `frame.ms` wins; then a numeric `clip.ms`, or `clip.ms[min(j, clip.ms.length - 1)]` for an array; otherwise `Math.max(1, Math.round(1000 / fps))`. `loop` is emitted as `clip.loop ?? RECIPE_CLIP_DEFAULTS.loop`. Existing `frameAt` and `clipMs` in `src/runtime/render/frames.ts` continue to select the frame and compute durations; they do not read the two new keys.
- **Foot and offsets on export:** The emitted asset sets the existing `anchor` to the recipe's foot `A = doc.foot ?? [Math.floor(doc.size.w / 2), doc.size.h - 1]`, in `px`. For each clip step `j`, the clip's foot is `C = clip.foot ?? doc.foot ?? [Math.floor(w / 2), h - 1]` and the frame's foot is `F = frame.foot ?? C`, on that frame's own canvas. With `O = frame.offset ?? CLIP_OFFSET_DEFAULT`, each axis of the emitted `offsets[j]` follows EA ruling **W1-R2a**: **exported offset = authored offset + (asset anchor − frame foot)**, that is, `O + (A - F)`. The renderer subtracts the anchor (`src/runtime/render/draw-list.ts:75`), which determines the sign. Recipe playback draws at `placement - F + O`; exported playback draws at `placement - A + offsets[j]`, so the two positions are equal. Note: the expanded form `O + (A - C) + (C - F)` is equivalent because the clip-foot terms cancel out. Thus per-frame feet use the same offset and need no separate exported key. If every resolved offset of a clip is `CLIP_OFFSET_DEFAULT`, omit `offsets`; otherwise emit all steps. Emit `hitStop` only when the recipe clip sets it, copying its value.
- **Asset `hitStop`:** `hitStop?: "freeze" | "step"`, optional. Absent = `DEFAULT_CLIP_HIT_STOP` = `"freeze"`: the clip stops during hit-stop and resumes afterwards. `"step"`: the clip keeps playing its authored frames through hit-stop, only for the acting unit and the target of that hit (AN-R2). Any other present value, including `null`, warns **`clipHitStopInvalid`** once per clip (`clip "<name>" bad hitStop`). The stored value stays unchanged on disk (Law 10), and playback of that clip uses `DEFAULT_CLIP_HIT_STOP`.
- **Asset `offsets`:** `offsets?: [int, int][]`, optional. Absent = `CLIP_OFFSET_DEFAULT = [0, 0]` for every step. When present, exactly one pair of safe integers per entry of the clip's `frames[]`, 0-based into that clip (not the atlas), even when frames are deduplicated. Values are whole art px, x right and y down, added to the drawn position after the existing `anchor`. A non-array, a wrong length, a bad entry or `null` warns **`clipOffsetsInvalid`** once per clip (`clip "<name>" bad offsets`). If the length differs from the clip's number of `frames`, shorter or longer, the whole array is invalid: never pad it and never trim it (unlike `ms` and `points`). The stored value stays unchanged on disk (Law 10), and playback of that clip uses `CLIP_OFFSET_DEFAULT` for every step.
- **Playback:** W-2b and MO-1d read these two keys using the selected clip step `j`, in Preview, runtime and the exported player. They move the drawing only, never the unit's logical position. Stored values are never rewritten on a warning (Law 10). On a tileset clip both keys are kept and ignored silently, as with `events` and `points`. A mirrored fallback clip (§7.3 step 2) uses its source clip's `hitStop` and `offsets`; the horizontal offset is negated at runtime only. **Absence:** when `hitStop` and `offsets` are both absent, the AssetMeta clip loads, saves, exports and plays byte-identically to r51; readers, savers and exporters do not insert defaults into existing clips. No version bump, no migration, no `core-types.ts` change.
- **Export (§7.2):** Export freezes the baked character atlas to a single content-addressed PNG in `assets/`, emits its `AssetMeta` (`layout: "packed"`, `anchor`, `frames[]`, `clips[]`, including the derived `hitStop` and `offsets` when needed), strips `recipes/`, and rewrites references to `assetId`.
- **Walk & sway interaction (`PPL-R5` amended, `AN-R4`):** which clip a move plays is game/mode data (default `DEFAULT_MOVE_CLIP = "walk_<direction>"`); when a unit also has sway (`FO-4`), the clip frame is selected first and sway applies on top.

### 3.2 What survives export

Every field the CN-043 recipe clip grammar accepts is listed here. `size.w` and `size.h` are parts of `size`.

| Recipe clip field | Survives export? | Exported result |
|---|---|---|
| Clip key, the name in `clips` | Yes | `AssetMeta` `clips[].name` |
| `clips[name].size` (`w`, `h`) | Yes, resolved | Canvas of each baked frame; stored as `frames[].w` and `frames[].h` and in the atlas image |
| `clips[name].foot` | Yes, resolved, as its visual effect | Folded into `AssetMeta` `anchor` and `clips[].offsets`; no separate exported clip foot |
| `clips[name].fps` | Yes, as timing | Emitted as `clips[].fps` when no duration uses `ms`; when the clip or any frame sets `ms`, `ms` takes priority and any remaining frame durations derived from `fps` are written into `clips[].ms[]` |
| `clips[name].ms` | Yes, resolved | Expanded into one entry per step of `clips[].ms[]`; a frame's own `ms` overrides it |
| `clips[name].loop` | Yes, resolved | `clips[].loop`, including the default when absent |
| `clips[name].hitStop` | Yes | Copied to `clips[].hitStop`; when absent, omitted, and playback uses `DEFAULT_CLIP_HIT_STOP` |
| `clips[name].frames` | Yes | `clips[].frames[]`, in the same playback order, pointing into the atlas; repeated identical frames share an atlas entry but keep separate steps |
| `clips[name].frames[].ops` | Yes, as baked pixels | Rendered into the atlas PNG; the editable operations themselves stay only in the author's recipe |
| `clips[name].frames[].params` | Yes, as baked pixels | Applied when baking the frame into the atlas PNG; the parameters themselves stay only in the author's recipe |
| `clips[name].frames[].ms` | Yes | That step's entry in `clips[].ms[]` |
| `clips[name].frames[].offset` | Yes, resolved | Combined with the foot correction in that step's `clips[].offsets` |
| `clips[name].frames[].foot` | Yes, resolved, as its visual effect | Folded into that step's `clips[].offsets`; all-zero offsets are omitted and read as `CLIP_OFFSET_DEFAULT` |
| AN-R1 impact/commit markers (planned) | **Not yet** | Not in `AssetMeta` on `8d89ed07`; lands with **W-2b** for MO-1d |
| AN-R1 pre-impact and post-impact cue markers (planned) | **Not yet** | Not in `AssetMeta` on `8d89ed07`; lands with **W-2b** for MO-1d |
| Other W-2b data (planned): offset-track leave and land markers, named variants | **Not yet** | Lands with **W-2b** (`docs/maker/phase-1c4-checklist.md:39`); W-2b carries any such data needed by exported playback into `AssetMeta` before publishing a recipe that uses it |

If `fps` is present together with `ms`, `fps` remains ignored for every step that takes its duration from `ms`, as during recipe playback. The recipe itself stays in the author's project unchanged.

**AN-R1 markers land with W-2b.** On `main` `8d89ed07`, AN-R1 (`docs/maker/phase-1c4-slice-plan.md:362`, note 80) defines explicit impact/commit frame markers, one per hit, and pre-impact and post-impact cue markers around each commit frame. W-2b and MO-1d use them. They are not in `AssetMeta` on that commit, and CN-043 does not add them to the recipe grammar. The existing `clips[].events` (`contact`, `release`, `step`, `end` or a custom name) do not replace explicit impact markers. W-2b must add these markers to the recipe clips and carry them into the exported `AssetMeta`, because Export strips `recipes/`; MO-1d implements the commit. This CN defines no field names for them. Until W-2b lands, both recipe readers refuse such keys under the existing unknown-key rule instead of accepting and losing them.

## 4. Validator reasons (both `validateArtRecipe` and `readRecipeDoc`)

Shared via `src/types/art-recipe-v2-grammar.ts` (house style, parity tested in `tests/fixtures/recipe-parity/cases.json`):

| Failure | Code | Exact reason string |
|---|---|---|
| `clips` not a plain object | `recipeInvalid` | `clips must be object` |
| `Object.keys(clips).length > 16` | `recipeOverBudget` | `clips exceeds 16` |
| Clip name fails `CLIP_NAME_RE` | `recipeInvalid` | `bad clip name "<name>"` |
| Unknown key or bad `foot`/`fps`/`ms`/`loop` on clip | `recipeInvalid` | `clip "<name>" bad clip` |
| Bad `clip.size` (`w`/`h` not int >= 1) | `recipeInvalid` | `clip "<name>" bad size` |
| `clip.size.w > 256` or `h > 256` | `recipeOverBudget` | `clip "<name>" size exceeds 256` |
| `clip.hitStop` not `"freeze"` or `"step"` | `recipeInvalid` | `clip "<name>" bad hitStop` |
| `clip.frames` missing or empty array | `recipeInvalid` | `clip "<name>" frames must be non-empty array` |
| Sum of `frames.length` across all clips > 64 | `recipeOverBudget` | `clip frames exceeds 64` |
| Bad frame object, unknown key, bad `ops`/`params`/`foot` | `recipeInvalid` | `clip "<name>" frame[j] bad frame` |
| `frame.ms` not int >= 1 | `recipeInvalid` | `clip "<name>" frame[j] bad ms` |
| `frame.offset` not `[int, int]` | `recipeInvalid` | `clip "<name>" frame[j] bad offset` |
| `frame.ops.length > 256` | `recipeOverBudget` | `clip "<name>" frame[j] too many ops` |
| Raw input > `RECIPE_MAX_CLIP_BYTES`, checked before reading or parsing | `recipeOverBudget` | `file exceeds 256 KiB` |
| Parsed recipe > `RECIPE_MAX_CLIP_BYTES` (with `clips`) | `recipeOverBudget` | `file exceeds 256 KiB` |
| Parsed recipe > `RECIPE_MAX_FILE_BYTES` (no `clips`, or v1) | `recipeOverBudget` | `file exceeds 64 KiB` |

Inner `frame.ops[i]` errors reuse the exact existing op validator messages (`op[i] ...`).

All codes and reasons in this table are registered in project-format §13 by r52, together with the two AssetMeta warnings in §3: `clipHitStopInvalid` and `clipOffsetsInvalid`.

## 5. Absence guarantee & prototype proof
- **Prototyped** on a scratch clone of `main` `8d89ed07` in `src/types/art-recipe-v2-grammar.ts`:
  - All 31 shipped and fixture art-recipes (`data/recipes/`, `data/templates/demo.tileproj/recipes/`, `tests/fixtures/bg-1a/`) baked and rolled 4 variants with **0 byte differences**.
  - Positive & negative parity verified across both `validateArtRecipe` and `readRecipeDoc` on the `PPL-R12` 2-clip synthetic fixture (`idle` 24x28 + `walk_down` two 36x28 frames, `hitStop`, `ms`, `offset`, >64 frames cap).
  - File-cap prototype adds the shared pre-parse check and `parseRecipeFile`. Tests cover exact 64 KiB and 256 KiB documents, one byte over each cap, a v1 file over 64 KiB, and oversized strings, bytes and multibyte text rejected before `JSON.parse`. Connecting the Maker storage loaders and export to this check remains part of W-1.
  - Export prototype (`tools/export/recipe-clips.ts`, `tools/export/clip-export.ts`) and four tests in `tests/art/dsk15-clips-v3.test.ts`: per-frame and per-clip feet give the same pixel positions in exported and recipe playback; old `AssetMeta` files read byte-identically; invalid values warn, use defaults and remain unchanged on disk; the play-stage reader preserves the new keys only when present.
  - Full shelf-packing atlas baker and runtime playback belong to slices `W-1`, `W-2`, and `W-2b`.

## 6. EA rulings
- **W1-R1, ruled:** the file cap is `RECIPE_MAX_CLIP_BYTES` (256 KiB) only when `clips` is present and `RECIPE_MAX_FILE_BYTES` (64 KiB) otherwise, enforced as in §3.1.
- **W1-R2, ruled, option (a):** `AssetMeta` `clips[].hitStop` and `clips[].offsets` are approved inside this CN and r52 §6.2, with no separate CN. The conditions are in §2, §3, §3.2 and §5. **W1-R2a** confirms the export formula in §3: exported offset = authored offset + (asset anchor − frame foot).

Verification: the combined prototype, portable harness and exact commands are in `cn-041-motion-scroll-flicker-v3/` (`prototype.patch`, `verify-bakes.mts`, `verification.md`).
