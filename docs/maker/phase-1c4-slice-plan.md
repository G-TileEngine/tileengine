# Phase 1c.4 slice plan — Bake Sketchbook + A4/A5 colourblind linter

Status: locked plan for Phase 1c.4. Base `70c93e2e95228e321ff222bcb9ded41c8e8eedef`, `tests/FLOOR` 1734.

Precedence: `docs/maker/bake-sketchbook-colour-format-rulings.md` wins on shapes. `docs/maker/master-plan-2026-12-23.md` line 71 wins on on-screen wording. The screen design is `docs/maker/bake-sketchbook-1c4-ux-v2.md`.

## Why nine slices

`docs/maker/master-plan-2026-12-23.md` line 218 estimates about 4–5 slices for Phase 1c.4. This plan uses nine, each kept within the 350-line target:

- Phase 1c.3 added `lintRecipe` and the macro catalogue, and the Sketchbook is their first caller. That work is SB-1c.
- The UX design proposes a Palette tab that no earlier slice filled. It is SB-1b2, split from SB-1b so the reference row and the Palette tab each stay within budget.
- DSK places semantic-colour resolution and the session `colour-lint` v1 report outside pure `src/art/`, because they read project data and play-stage constants. That is the non-UI slice A4-2.
- DSK records that play-stage paints unit tokens from the hardcoded `TEAM` table and does not read `team_colours`. Showing an Auto-Fix in Test is A5-3.

Tabs appear only once their content is built. A tab with nothing behind it would be a dead button (`docs/maker/master-plan-2026-12-23.md` lines 58–60; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 46 and 50).

## Slices

| Order | Id | Scope | Depends on |
|---|---|---|---|
| 1 | A4-1 | Non-UI colour maths in `src/art/cvd.ts`: Viénot–Brettel simulation, CIEDE2000, pair verdict, safe-swatch library. No format. | shipped `rgbToLab` |
| 2 | SB-1a | Page shell on `studioShell`. Add `bakeSketchbook` to `STUDIO_CAPS`. Sketch preview, 1×/2×/4× zoom, Grid, Foot, Bake. Bake re-bakes the current recipe and refreshes whatever checks are built. Recipe picker per `docs/maker/bake-sketchbook-1c4-ux-v2.md` §3: the selected map object's exact recipe and version, else the first listed recipe; tapping the recipe button opens the recipe list; empty state when there is none. Picker thumbnails are baked lazily for visible rows only, because a project may hold up to `RECIPE_MAX_PROJECT = 256` recipes. Default seed is `RECIPE_DEFAULT_SEED`. No tab bar, because Sketch is the only tab. | UX v2 §3 |
| 3 | SB-1b | Reference row and local file decode, Roll 4 strip, Debug tab with the four creator panels. Roll 4 shows shipped `rollVariants` output. Picking a keeper changes only the session seed and params and writes nothing to the project in 1c.4. Shipped `rollVariants` varies only the seed, so recipes without noise look alike. New mutation logic is parked. | SB-1a |
| 4 | SB-1b2 | Palette tab: extracted ramps, nearest locked ramp, `Guide on Sketch`, locked palette accordion. `Copy Ramps for AI` copies the CN-038 `palette-extract` v1 shape. `Change` stays only on the Sketch reference row (`docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 154 and 172). | SB-1b |
| 5 | SB-1c | Debug gains Op-ID, Marks, Normals (display only), Art Health accordion, 1× readability, `lintRecipe`, macros, `Copy checks.json`, `Copy Macros for AI`, and the palette-lock pill. `checks.json` is exactly the recipe-lint v1 envelope, `fixHint` included. Copy only, no download. | SB-1b, BG-1b |
| 6 | A4-2 | Non-UI. Resolve the semantic colours per DSK §2 and build the session `colour-lint` v1 report per DSK §5, capped at 64 pairs. Lives under `tools/`, because it reads project data and play-stage constants. | A4-1, DSK rulings |
| 7 | A5-1 | Colour tab UI, `Copy for AI`, quiet badge on Bake. Preview is a native-pixel stage crop no larger than 256×256. | A4-2, SB-1a |
| 8 | A5-2 | `Auto-Fix Colours` and undo toast, one Maker Undo step, stored team slots only. Text advice elsewhere. | A5-1, DSK §3 |
| 9 | A5-3 | Wire play-stage unit tokens to the resolved `team_colours` instead of the hardcoded `TEAM`, so an Auto-Fix shows in Test. Pixel checks apply. | A5-2 |

### A4-2 pair list

- ally vs each enemy
- ally vs neutral
- enemy vs neutral
- hazard vs each floor
- moveHighlight vs attackHighlight
- hpAlly vs hpEnemy
- hpAlly vs hpTrack
- hpEnemy vs hpTrack

### SB-1c check-to-macro links

| Check | Macro |
|---|---|
| `footGap` | M1 |
| `readability1x` eye reasons `eyesMerged`, `eyeTooSmall`, `eyeContrast`, `faceTooSmall` | M2 |
| `readability1x` weapon reasons `weaponMerged`, `weaponTooSmall`, `weaponBroken` | M3 |
| `readability1x` reason `speckle` | no link |
| `contrastSpan`, `bgContrast` | M3 |
| `mirrorWeaponTrap` | M4 |
| `fillRatio` | M5 |
| `vfxGroundShadow` | M8 |
| every other check | no link |

## Rulings

- **A4-1-R1.** Master-plan line 71 sets all on-screen wording: `Normal / Red-Blind / Green-Blind / Blue-Blind`, "Allies & Enemies look the same", "Too close" becomes "Easy to tell apart", "Auto-Fix Colours". Scientific names stay in Copy-for-AI / Debug JSON only.
- **A4-1-R2.** Use published Viénot, Brettel & Mollon 1999 on linear RGB. The accessibility spec names Hunt–Pointer–Estévez. The RGB-to-LMS matrix used is that transform carried through CIE XYZ, which is the matrix Viénot 1999 publishes.
- **A4-1-R3.** Pass only if the 1-decimal ΔE00 is at least 20 in Normal and all three simulations; otherwise warn. `shapeCue` is recorded and never changes `level`. A5-1 uses it for card text. Named threshold `COLOUR_LINT_DELTA_E_MIN = 20`. There is no `notice` level.
- **Skin.** Existing `--toy-*` tokens in `tools/maker/tokens.css`. No new token. `docs/maker/bake-sketchbook-1c4-ux-v2.md` §9.
- **DSK rulings.** Linter results are session-only. Semantic colours come from `team_colours`, drawn hazard and floor pixels, and engine constants. Auto-Fix is an ordinary Maker edit of a stored team answer, one Undo step, no CN. `checks.json` stays the recipe-lint v1 envelope. Copy-for-AI colour JSON is the session-only `colour-lint` v1 shape. No change notice is filed.
- **Numbers.** `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 29 shows Green-Blind 9.4 for Ally Green vs Enemy Red, matching the computed 9.4. On-screen numbers must match the offline computation.
- **Demo team colours.** In `data/templates/demo.tileproj/`, stored `player` `#2f6fad`, `neutral` `#c6a15a`, and `wolves` `#b23b32` equal `TEAM` player `0x2f6fad`, neutral `0xc6a15a`, and enemy `0xb23b32`. The stage `enemyPool` is `wolves`. The unused `rival` entry is `#c44a3a`, which is not `TEAM.enemy`. So the demo's resolved sides match `TEAM`, but the stored `rival` entry does not.

## Parked

- Wave2 closeout line 63: Normals display is in SB-1c, display only. Normal PNG export stays parked.
- Wave2 closeout line 80: tile-authoring tools stay parked.
- Wave2 closeout line 139: diagnostic views are in SB-1b and SB-1c.
- TE-ART1 stays parked to Phase 5.4 / CN-036.
- LEGO Parts Kit stays in 1c.6. Sprite Fitter stays in 1c.7.
- A1–A3 and A6–A8 stay out of 1c.4.
- Headless CLI contact sheets and the 3×3 variant grid stay parked.
- In-scene Fantasy/Neon Day/Night preview is parked to 1c.5. `docs/maker/art/asset-production-workflow.md` §4 and the vision note §2.2 still describe that preview as part of the Bake Sketchbook. Those lines are not a 1c.4 requirement.
- New Roll 4 mutation logic is parked.
- No slice opts into `c<n>`.
- No CN.

## UI rules

UI slices follow `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` §8.3 and use `kit-presend --ui`. UI code under `tools/maker/` imports only `src/art/index.ts` from `src/art/`.

## Specs

Repo copies intended for `docs/maker/`:

- `docs/maker/offline-art-vfx-3wave-ux.md`
- `docs/maker/accessibility-novelist-suite-ux.md`
- `docs/maker/grok-build-sketchbook.md`
- `docs/maker/bake-sketchbook-colour-format-rulings.md`
- `docs/maker/bake-sketchbook-1c4-ux-v2.md`

The `share/` mockup paths inside those specs are not repo files. Only §0, §2, the A4/A5 rows, and §5 of the accessibility spec apply to 1c.4. Its §0 Persistence row means the results belong to the project being edited, not that they are saved in the file (DSK §1).
