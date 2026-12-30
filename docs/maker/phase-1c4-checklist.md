# Phase 1c.4 closeout checklist

Status: amended draft (v2, 11 slices). Base `8b544a884bb6a06797737ee673c0a79a6cdc999c` (A4-1 merged as PR #239 `edd7d762`), `tests/FLOOR` 1742.

## Slices (11 total)

- [x] **A4-1** — Non-UI colour maths in `src/art/cvd.ts` (merged PR #239 `edd7d762`, `FLOOR` 1742).
- [ ] **SB-1a** — Sketchbook shell on `studioShell`, `STUDIO_CAPS`, initial recipe resolution + 3 empty states, read-only name + `vN`, live preview canvas, `1×/2×/4×` zoom, `Grid`, `Foot`, `Bake`. No tab bar.
- [ ] **SB-1a2** — Recipe picker bottom sheet (§3.3–3.6): 48 px indigo button, modal sheet, version grouping (`@10` before `@2`), `Latest`, duplicate-name id disambiguation, lazy `IntersectionObserver` thumbnails + cache, seed/params rules.
- [ ] **A2-1k** — Non-UI: `vary.params` and `vary.shift` in `rollVariants` + bake-side `vary.shift` pattern-origin derivation (`docs/maker/roll4-vary-rulings.md`) + v2 starter recipe with `vary` and a `when`-gated colour param.
- [ ] **SB-1b** — Reference row + local file decode, Roll 4 strip showing A2-1k `vary` nudges, Debug tab with 4 creator panels.
- [ ] **SB-1b2** — Palette tab (`extractRefPalette`, guide toggle, ramp highlight on Sketch, locked palette list, `Copy Ramps for AI`, `Clear Reference`).
- [ ] **SB-1c** — Debug additions: Op-ID, Marks, display-only Normals, Art Health accordion (`lintRecipe`, `1×` readability, `fixHint`), M1–M8 macros, `Copy checks.json`, `Copy Macros for AI`, `paletteLock` pill.
- [ ] **A4-2** — Non-UI: semantic-colour resolver + session `colour-lint` v1 report.
- [ ] **A5-1** — Colour tab: split preview, mode pill, team-colour cards, advice-only cards, `Copy for AI`, quiet badge on Bake.
- [ ] **A5-2** — `Auto-Fix Colours` + undo for `team_colours` pairs only.
- [ ] **A5-3** — `play-stage` reads `project.settings.team_colours` so Auto-Fix shows in Test.

## Phase 1c.5 follow-on (first code slice)

- [ ] **SB-2a** — In-scene Fantasy/Neon Day/Night 390×844 preview using shipped `CN-033` lighting presets (`day`/`night`), after Fantasy pack's first tiles (Neon added when that pack lands).

## Rulings & gates

- [x] **SB-1a split (EA ruling SB-1a-R1):** recipe picker split into SB-1a2 so both slices stay within 350 lines.
- [x] **Roll 4 `vary.shift` (DSK locked, `roll4-vary-rulings.md`):** pattern sample origin only, deterministic bake-side derivation from placement `seed`, no cache-key change.
- [x] **Roll 4 colour (DSK locked, `roll4-vary-rulings.md`):** resolved — no `CN-039` and no `vary.materials`; 1c.4 uses the no-CN `when`-gated `int` param route.
- [x] **Colourblind linter formats (DSK locked, `bake-sketchbook-colour-format-rulings.md`):** `team_colours` only writable slot; `colour-lint` v1 session-only; non-team pairs advice-only.
- [ ] Every UI slice passes `npm run green`, sequential smokes under `TEST.lock`, headless Chrome at 390×844 DPR 3 / 360×800 DPR 3 / 360×800 DPR 1, `kit-presend --ui`, and second-clone apply.
- [ ] Zero schema bumps, zero edits to the 7 permanent pins, zero dead buttons.
