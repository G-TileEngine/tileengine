# Phase 1c.4 closeout checklist

Status: amended draft (v5, 14 slices). Base `1b798218acfa7abae6532481d38c87c2a3636a3e` (A2-1k merged as PR #242 `e0a15bae`), `tests/FLOOR` 1765.

## Slices (14 total)

- [x] **A4-1** — Non-UI colour maths in `src/art/cvd.ts` (merged PR #239 `edd7d762`, `FLOOR` 1742).
- [x] **SB-1a** (merged PR #240 `23c4da5a`) — Sketchbook shell on `studioShell`, `STUDIO_CAPS`, initial recipe resolution + 3 empty states, read-only name + `vN`, live preview canvas, `1×/2×/4×` zoom, `Grid`, `Foot`, `Bake`. No tab bar.
- [x] **SB-1a2** (merged PR #241 `0375478d`) — Recipe picker bottom sheet (§3.3–3.6): 48 px indigo button, modal sheet, version grouping (`@10` before `@2`), `Latest`, duplicate-name id disambiguation, lazy `IntersectionObserver` thumbnails + cache, seed/params rules.
- [x] **A2-1k** (merged PR #242 `e0a15bae`, `FLOOR` 1765) — Non-UI: `vary.params` and `vary.shift` in `rollVariants` + bake-side `vary.shift` pattern-origin derivation (`docs/maker/roll4-vary-rulings.md`) + v2 starter recipe with `vary` and a `when`-gated colour param.
- [ ] **SB-1b** — Roll 4 Variants strip (`rollVariants`, `pickVariant`) showing A2-1k `vary` nudges, `Bake` + `Roll 4 Variants` thumb bar, no reference row, no tab bar.
- [ ] **SB-1r** — Reference row + local file decode (`downscaleRef`, `extractRefPalette`), before SB-1b2. Native-size decode up to 4096, bound-resize only over 4096, busy state, decode/downscale perf budget, phone rows if it edits `src/art`, notice on 0 ramps or failure, input labelled `Change`, and a ≤4096 extract pinned to pure `src/art`.
- [ ] **SB-1b1** — Debug tab with 4 creator panels (`debugPanels`, `panelSilhouette`, `panelValueCheck`, `panelStageZoom`, `panelOnionFoot`) + first tab bar (`Sketch · Debug`).
- [ ] **SB-1b2** — Palette tab (`extractRefPalette`, guide toggle, ramp highlight on Sketch, locked palette list, `Copy Ramps for AI`, `Clear Reference`).
- [ ] **SB-1c** — Debug additions: Op-ID, Marks, display-only Normals, Art Health accordion (`lintRecipe`, `1×` readability, `fixHint`), M1–M8 macros, `Copy checks.json`, `Copy Macros for AI`, `paletteLock` pill.
- [ ] **A2-1m** — Non-UI, after SB-1c and before the Phase 1c.5 art: thin strokes via existing `capsule` (no new tree kind, no `stroke` role), per-op `outline?`/`selout?` opt-outs and doc-level `finish.holes` (CN-039, project-format r49). Needs SB-1c merged and CN-039 and project-format r49 landed on main (a CoS push). About 280–360 lines; over 400, split into A2-1m1 (outline/selout opt-outs) and A2-1m2 (holes).
- [ ] **A4-2** — Non-UI: semantic-colour resolver + session `colour-lint` v1 report.
- [ ] **A5-1** — Colour tab: split preview, mode pill, team-colour cards, advice-only cards, `Copy for AI`, quiet badge on Bake.
- [ ] **A5-2** — `Auto-Fix Colours` + undo for `team_colours` pairs only.
- [ ] **A5-3** — `play-stage` reads `project.settings.team_colours` so Auto-Fix shows in Test.

## Phase 1c.5 follow-on (first code slice)

- [ ] **SB-2a** — In-scene Fantasy/Neon Day/Night 390×844 preview using shipped `CN-033` lighting presets (`day`/`night`), after Fantasy pack's first tiles (Neon added when that pack lands).

## Rulings & gates

- [x] **SB-1a split (EA ruling SB-1a-R1):** recipe picker split into SB-1a2 so both slices stay within 350 lines.
- [x] **SB-1b split (EA ruling SB-1b-R1):** Debug tab (4 creator panels) and first tab bar (`Sketch · Debug`) split into SB-1b1 (combined scope measured ~430 counted lines) so both slices stay within 350 lines.
- [x] **SB-1b reference split (EA ruling SB-1b-R6):** Reference row and local file decode split into SB-1r, before SB-1b2. The combined kit measured 400 counted lines, and the reference decode took 7–8 s for 4000×3000 to 12000×9000 pictures on desktop headless Chrome. See `step-sb-1b-r1-kit-review.md`, `step-sb-1b-r1-kit-review-v2.md`, and `step-sb-1b-r1-kit-review-v3.md`.
- [x] **Roll 4 `vary.shift` (DSK locked, `roll4-vary-rulings.md`):** pattern sample origin only, deterministic bake-side derivation from placement `seed`, no cache-key change.
- [x] **Roll 4 colour (DSK locked, `roll4-vary-rulings.md`):** resolved — no `CN-039` and no `vary.materials`; 1c.4 uses the no-CN `when`-gated `int` param route.
- [x] **Colourblind linter formats (DSK locked, `bake-sketchbook-colour-format-rulings.md`):** `team_colours` only writable slot; `colour-lint` v1 session-only; non-team pairs advice-only.
- [x] **A2-1m colour cap (EA ruling A2-1m-R3):** the 16-colour Art Health cap stays per sprite as a warning only, to be revisited per subject later with evidence.
- [x] **A2-1m thin strokes:** thin strokes use the existing `capsule` with `r > 0`, so no new primitive is needed.
- [ ] **A2-1m pelican fixture:** `pelican-bike@1` (`share/pelican-bike-test/`) before/after and DSK's keyed variant `pelican-bike-cn039@1`: `holes: "open"` clears 70 outline px and the wheels become rings; adding `outline: false` on the frame, handlebars, crank and leg brings it to 94 px, with no authored pixel changed. QA visual check of the pelican before/after.
- [ ] **A2-1m gates:** pelican lint 100/100 unchanged and no lint check changes; `npm run green`; `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0; phone rows (edits `src/art`).
- [ ] **A2-1m goldens:** With the new keys absent, keep byte-identical: the v1 `moss-crate` bake `5c8bbaec…`, CRATE_32 `99ef690d…`, CRATE_48 `97047142…`, A2-1c lifted v2 == v1, `stone-lantern@1` (including no `nolin` rim change), and all 24 BG-1a fixture bakes; hooded-mage and skeleton stay unchanged.
- [ ] Every UI slice passes `npm run green`, sequential smokes under `TEST.lock`, headless Chrome at 390×844 DPR 3 / 360×800 DPR 3 / 360×800 DPR 1, `kit-presend --ui`, and second-clone apply.
- [ ] Zero schema bumps, zero edits to the 7 permanent pins, zero dead buttons.
