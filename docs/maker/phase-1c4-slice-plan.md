# Phase 1c.4 slice plan — Bake Sketchbook + A4/A5 colourblind linter

Status: amended plan for Phase 1c.4 (v4, 13 slices). Base `1b798218acfa7abae6532481d38c87c2a3636a3e` (A2-1k merged as PR #242 `e0a15bae`), `tests/FLOOR` 1765.

Precedence: `docs/maker/bake-sketchbook-colour-format-rulings.md` and `docs/maker/roll4-vary-rulings.md` win on shapes and bake rules. `docs/maker/master-plan-2026-12-23.md` line 71 wins on on-screen wording. The screen design is `docs/maker/bake-sketchbook-1c4-ux-v2.md`.

## Why thirteen slices

`docs/maker/master-plan-2026-12-23.md` line 218 estimates about 4–5 slices for Phase 1c.4. This plan uses thirteen, each kept within the 350-line target:

- Splitting the recipe picker bottom sheet out of SB-1a into SB-1a2 (EA ruling SB-1a-R1) keeps both UI slices cleanly within the 350-line target instead of exceeding the 400-line cap.
- Splitting the Debug tab (four creator panels) and first tab bar (`Sketch · Debug`) out of SB-1b into SB-1b1 (EA ruling SB-1b-R1) keeps both slices cleanly within the 350-line target instead of exceeding the 400-line cap (combined scope measured ~430 counted lines).
- Phase 1c.3 added `lintRecipe` and the macro catalogue, and the Sketchbook is their first caller. That work is SB-1c.
- Shipped `rollVariants` varies only the slot seed and does not yet apply `vary.params` or `vary.shift`. Implementing CN-038 §6 and `docs/maker/roll4-vary-rulings.md` before SB-1b is A2-1k.
- The UX design proposes a Palette tab that no earlier slice filled. It is SB-1b2, split from SB-1b so the reference row and the Palette tab each stay within budget.
- Splitting the Reference row and local file decode out of SB-1b into SB-1r (EA ruling SB-1b-R6) keeps SB-1b on the Roll 4 strip only. The combined Roll 4 + reference kit measured 400 counted lines, exactly the hard cap, and its reference decode took 7–8 s for 4000×3000 to 12000×9000 pictures on desktop headless Chrome.
- DSK places semantic-colour resolution and the session `colour-lint` v1 report outside pure `src/art/`, because they read project data and play-stage constants. That is the non-UI slice A4-2.
- DSK records that play-stage paints unit tokens from the hardcoded `TEAM` table and does not read `team_colours`. Showing an Auto-Fix in Test is A5-3.

Tabs appear only once their content is built. A tab with nothing behind it would be a dead button (`docs/maker/master-plan-2026-12-23.md` lines 58–60; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 46 and 50).

## Slices

| Order | Id | Scope | Depends on |
|---|---|---|---|
| 1 | A4-1 | Non-UI colour maths in `src/art/cvd.ts`: Viénot–Brettel simulation, CIEDE2000, pair verdict, safe-swatch library. No format. (Merged PR #239 `edd7d762`.) | shipped `rgbToLab` |
| 2 | SB-1a | Page shell on `studioShell` (optional 6th arg `tail = ""` for `● Offline` chip, existing callers byte-identical). Add `bakeSketchbook` to `STUDIO_CAPS`. Initial recipe resolution per `docs/maker/bake-sketchbook-1c4-ux-v2.md` §3.2 (selected map object's exact `recipe.ref` with its `seed`/`params`, else first valid project recipe in §3.5 order, fallback toast on missing/invalid ref) and all three §3.8 empty states (priority: invalid files present, then unplaced starters, then default). Read-only recipe name and `vN` badge (not a button yet). Sticky preview canvas baked via `src/art/index.ts`, checker stage, `1× · 2× · 4×` zoom (default `4×`), `Grid` (1 px cell lines at `2×`/`4×`, 8 px grid at `1×`), `Foot`, full-width `Bake` in thumb bar. Default seed `RECIPE_DEFAULT_SEED`. No tab bar. | UX v2 §1, §3.1–3.2, §3.6–3.8, §4 |
| 3 | SB-1a2 | Recipe picker bottom sheet per `docs/maker/bake-sketchbook-1c4-ux-v2.md` §3.3–3.6. Upgrades the Sketch preview card's recipe name + version into the 48 px raised indigo recipe button (`aria-haspopup="dialog"`, `aria-expanded`, chevron) and opens the modal `Choose a recipe` bottom sheet (624 px @390 / 590 px @360, subtitle counts, 44×44 close, scrim tap, downward grab-swipe, Escape, focus return). Groups versions newest-first (`@10` before `@2`), alphabetical group sort, `Latest` pill, duplicate-name id disambiguation, `✓ Current` / `On map` tags, lazy visible-row thumbnail baking via `IntersectionObserver` + cache (up to `RECIPE_MAX_PROJECT = 256`), and seed/params switching (`RECIPE_DEFAULT_SEED` on other recipes, restoring origin seed/params when returning to origin ref). Session-only; writes nothing to the project. | SB-1a, UX v2 §3.3–3.6 |
| 4 | A2-1k | Non-UI. Implement `vary.params` and `vary.shift` in `rollVariants` and bake-side `vary.shift` derivation per `handoff/change-notices/CN-038-art-wave12-aux-formats.md` line 67, `docs/maker/data/project-format.md` line 1436, `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` lines 233 and 236, and `docs/maker/roll4-vary-rulings.md`. Per DSK's locked ruling, `vary.shift` `dx`/`dy` moves only the pattern sample origin (`vnoise`/`fbm`, `shade.texture`, `bayer4` dither), added before wrap on seamless tiles; op geometry, `foot`, sockets, outline and shadow stay put. Every bake derives `(dx, dy)` from the placement `seed` (Mulberry32 at `seed`, one discarded draw per sorted `vary.params` key, then `dx` and `dy`), so a preview and its saved `{ seed, params }` pick bake the same pixels with no cache-key change. Because recipe params act only through `when` gates and the only shipped starter recipe (`moss-crate@1`) is `formatVersion: 1` (zero shipped starters are v2), A2-1k also adds a v2 starter recipe with `vary` and a `when`-gated colour param so Roll 4 visibly changes proportions and colours. | shipped `rollVariants`, DSK Roll 4 rulings |
| 5 | SB-1b | Sketch tab Roll 4 Variants strip and `Bake` + `Roll 4 Variants` thumb bar. Roll 4 shows A2-1k's `vary` nudges (proportions via `vary.params`, pattern origin via `vary.shift`, colour via a `when`-gated param). Picking a keeper changes only the session seed and params and writes nothing to the project in 1c.4. No reference row and no tab bar (UX v2 §2). Shipped, reuse, do not rebuild: `src/art/debug-panels.ts` (A1-1g: `rollVariants`, `pickVariant`). | SB-1a2, A2-1k |
| 6 | SB-1r | Sketch tab Reference row with local file decode, before SB-1b2. Decode pictures whose long side is at most 4096 at native size; bound-resize only pictures over 4096. Show a busy state while decoding. Add a decode/downscale perf budget, measured headless and on phone rows if the slice edits `src/art`. Raise a notice on 0 ramps or failure. Label the file input `Change`. Pin a picture of 4096 px or less to the pure `src/art` extract. Session-only; writes nothing to the project. Shipped, reuse, do not rebuild: `src/art/ref-palette.ts` (A1-1f: `downscaleRef`, `extractRefPalette`). Lessons: `step-sb-1b-r1-kit-review.md`, `step-sb-1b-r1-kit-review-v2.md`, `step-sb-1b-r1-kit-review-v3.md`. | SB-1b |
| 7 | SB-1b1 | Debug tab with the four creator panels (`Silhouette`, `Grey`, `1× / 4×`, `Onion`, read-only recipe name + `vN` sticky preview, no thumb bar before SB-1c), which adds the first tab bar (`Sketch · Debug`). Recipe choice and session seed/params survive tab switches; writes nothing to the project. Shipped, reuse, do not rebuild: `src/art/debug-panels.ts` (A1-1g: `debugPanels`, `panelSilhouette`, `panelValueCheck`, `panelStageZoom`, `panelOnionFoot`). | SB-1b |
| 8 | SB-1b2 | Palette tab (`extractRefPalette`, guide toggle on Sketch, ramp highlight on Sketch, locked palette list, `Copy Ramps for AI`, `Clear Reference`). Shipped, reuse, do not rebuild: `src/art/ref-palette.ts` (A1-1f: `extractRefPalette`, `guideMask`, `downscaleRef`). | SB-1b1, SB-1r |
| 9 | SB-1c | Debug tab additions: Op-ID, Marks, display-only Normals, Art Health accordion (`lintRecipe`, `1×` readability, `fixHint`), M1–M8 Macros accordion, `Copy checks.json`, `Copy Macros for AI`, `paletteLock` pill on Palette. | SB-1b2, shipped `lintRecipe` & macros |
| 10 | A4-2 | Non-UI. Semantic-colour resolver (per DSK ruling §1) + `colour-lint` v1 session report (per DSK ruling §2). Includes `read-only` `stage` and `maker` checks; unit-tested with no UI. | A4-1 |
| 11 | A5-1 | Colour tab in Sketchbook: split preview, mode pill, team-colour cards, advice-only cards (no numeric diff), `Copy for AI`, quiet badge on Bake. | A4-2, SB-1c |
| 12 | A5-2 | `Auto-Fix Colours` + single undo step for `team_colours` pairs only (DSK ruling §3). Writes `project.json` under `project.settings.team_colours` via the existing atomic save path; never rewrites `recipes/` or `tilesets/`. | A5-1 |
| 13 | A5-3 | `play-stage` reads `project.settings.team_colours` (defaulting to the existing `TEAM` constants when absent) so an Auto-Fix shows in Test; no format change. | A5-2 |

## Phase 1c.5 follow-on (first code slice)

| Order | Id | Scope | Depends on |
|---|---|---|---|
| 1 | SB-2a | First code slice of Phase 1c.5 (EA + UX). In-scene Fantasy/Neon Day/Night preview: places the current recipe on a 390×844 stage slice using shipped lighting presets (`day` / `night`, `handoff/change-notices/CN-033-horizon-lighting-effect-tier.md`). Lands after the Fantasy pack's first tiles; Neon is added when that pack lands. | Phase 1c.4, Fantasy pack first tiles |

## Rulings folded into this plan

1. **SB-1a split (EA ruling SB-1a-R1):** the recipe picker bottom sheet is split out of SB-1a into SB-1a2 so both UI slices stay within the 350-line target. SB-1a renders the recipe name and `vN` badge as plain read-only text (SB-1a-R6) and SB-1a2 upgrades it into the 48 px raised indigo recipe button + bottom sheet.
2. **Roll 4 `vary.shift` and colour (DSK locked, `docs/maker/roll4-vary-rulings.md`):** `vary.shift` `dx`/`dy` moves only the pattern sample origin (`vnoise`/`fbm`, `shade.texture`, `bayer4` dither), added before wrap on seamless tiles, derived deterministically from placement `seed` in every bake (Mulberry32 at `seed`, one discarded draw per sorted `vary.params` key, then `dx` and `dy`). No `CN-039` and no `vary.materials`; 1c.4 keeps colour rolls on the no-CN `when`-gated `int` param + alternate `$slot` ops route, and any future per-placement one-tap ramp roll would need its own CN.
3. **Colourblind linter shapes (DSK locked, `docs/maker/bake-sketchbook-colour-format-rulings.md`):** `team_colours` under `project.settings` is the only writable colour slot; `colour-lint` v1 is session-only; hazard/highlight/HP-bar pairs are advice-only with no numeric diff.
4. **SB-1b split (EA ruling SB-1b-R1):** combining Reference row + local file decode, Roll 4 Variants strip, Debug tab (4 creator panels), and the `Sketch · Debug` tab bar measured ~430 counted lines (over the 350 target and 400 cap). Split into `SB-1b` and `SB-1b1` (Debug tab + `Sketch · Debug` tab bar, depends on `SB-1b`).
5. **No dead buttons:** tabs appear only once their content is built; SB-1a, SB-1a2, SB-1b, and SB-1r have no tab bar.
6. **SB-1b reference split (EA ruling SB-1b-R6):** the combined Roll 4 + reference kit measured 400 counted lines, exactly the hard cap, against the ≤350 target. Its reference decode took 7–8 s for 4000×3000 to 12000×9000 pictures on desktop headless Chrome, which would freeze a phone's main thread with no busy state. Split the Reference row and local file decode into `SB-1r`, placed after `SB-1b` and before `SB-1b2`. `SB-1b` keeps only the Roll 4 Variants strip and the `Bake` + `Roll 4 Variants` thumb bar, with no tab bar. See `step-sb-1b-r1-kit-review.md`, `step-sb-1b-r1-kit-review-v2.md`, and `step-sb-1b-r1-kit-review-v3.md`.

## Parked beyond 1c.4

- **In-scene Fantasy/Neon Day/Night preview:** scheduled as **SB-2a**, the first code slice of Phase 1c.5 (after Fantasy pack's first tiles; Neon added when that pack lands).
- **Per-placement one-tap ramp roll (`vary.materials`):** not in 1c.4; would need its own future CN if ever wanted.
- **2×2 / 3×3 variant grid, LEGO parts, share codes, recipe creation/import UI inside Sketchbook:** parked.

## Checkpoints

- After **SB-1a**: Bake Sketchbook opens from More → Studios, bakes the active recipe on a live nearest-neighbour canvas, supports 1×/2×/4× zoom, Grid (1 px at 2×/4×, 8 px at 1×), Foot, Bake, and all three empty states.
- After **SB-1a2**: recipe picker bottom sheet switches between all valid project recipes with lazy visible-row thumbnails, version grouping (`@10` before `@2`), and session-only seed/params rules.
- After **A2-1k**: `rollVariants` and `bakeRecipe` apply `vary.params` and pattern-origin `vary.shift`; shipped v2 starter recipe visibly changes proportions and colours across Roll 4.
- After **SB-1c**: complete Sketch + Palette + Debug loop with `lintRecipe`, `1×` readability, M1–M8 macros, and `checks.json` export.
- After **A5-3**: complete Colourblind Linter loop with Auto-Fix reflected in Test.
