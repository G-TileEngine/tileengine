# Phase 1c.4 checklist

Maps locked 1c.4 items to a slice or a parked note.

"DSK rulings" means `docs/maker/bake-sketchbook-colour-format-rulings.md`.

| Item | Source | Where |
|---|---|---|
| Page shell | `docs/maker/master-plan-2026-12-23.md` line 218; `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` line 366; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 35 | SB-1a |
| Add `bakeSketchbook` to `STUDIO_CAPS` | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 35 | SB-1a |
| Live redraw, 1×/2×/4×, Grid, Foot | `docs/maker/grok-build-sketchbook.md` line 14; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 151–153 | SB-1a |
| Bake refreshes built checks | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 157; DSK rulings line 13 | SB-1a |
| Recipe picker, list, empty state | `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 61–142 | SB-1a |
| Picker thumbnails baked lazily for visible rows only | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 100; `RECIPE_MAX_PROJECT = 256` | SB-1a |
| Default seed `RECIPE_DEFAULT_SEED` | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 118 | SB-1a |
| Drop-in reference | `docs/maker/master-plan-2026-12-23.md` line 218; `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` lines 212–219; `docs/maker/offline-art-vfx-3wave-ux.md` line 41 | SB-1b |
| 4-panel toggle | `docs/maker/master-plan-2026-12-23.md` line 218; `docs/maker/offline-art-vfx-3wave-ux.md` lines 9–13; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 188 | SB-1b |
| Roll 4 strip | `docs/maker/master-plan-2026-12-23.md` line 218; `docs/maker/offline-art-vfx-3wave-ux.md` lines 14–15; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 156 | SB-1b, shipped `rollVariants` only |
| Roll 4 mutation beyond seed | `docs/maker/offline-art-vfx-3wave-ux.md` line 15; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 159 | Parked |
| Picking a keeper writes nothing | `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` line 236 | SB-1b session only |
| Palette tab | `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 163–179 | SB-1b2 |
| Copy Ramps for AI, CN-038 palette-extract v1 | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 177 | SB-1b2 |
| `Change` only on Sketch reference row | `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 154 and 172 | SB-1b and SB-1b2 |
| Sketchbook diagnostic views | `docs/maker/wave2-closeout-checklist.md` line 139 | SB-1b and SB-1c |
| Op-ID, Marks | `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 189–190; `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` line 411 | SB-1c |
| Normals display | `docs/maker/wave2-closeout-checklist.md` line 63; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 191 | SB-1c, display only |
| Normal PNG export | `docs/maker/wave2-closeout-checklist.md` line 63; DSK rulings line 121 | Parked |
| Art Health, 1× readability | `docs/maker/offline-art-vfx-3wave-ux.md` line 43; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 192–193 | SB-1c |
| First caller of `lintRecipe` and macros | Phase 1c.3 shipped both with no caller; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 194 | SB-1c |
| Copy checks.json, recipe-lint v1 with fixHint | DSK rulings lines 16 and 69–73; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 195 | SB-1c, copy only |
| Copy Macros for AI | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 285 | SB-1c |
| Palette-lock pill | `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 174 | SB-1c |
| Tile tools | `docs/maker/wave2-closeout-checklist.md` line 80 | Parked |
| A4 maths | `docs/maker/master-plan-2026-12-23.md` line 218; `docs/maker/accessibility-novelist-suite-ux.md` lines 89–94 and 198 | A4-1 |
| Pair verdict shape | DSK rulings lines 100–113 | A4-1 |
| Shape cue recorded, level unchanged | DSK rulings line 113; `docs/maker/accessibility-novelist-suite-ux.md` line 105 | A4-1 records it; A5-1 uses it for card text |
| Safe swatch library | `docs/maker/accessibility-novelist-suite-ux.md` lines 118–123 | A4-1 |
| Semantic colour sources | DSK rulings lines 28–56 | A4-2 |
| Pair list: ally vs each enemy, ally vs neutral, enemy vs neutral, hazard vs each floor, moveHighlight vs attackHighlight, hpAlly vs hpEnemy, hpAlly vs hpTrack, hpEnemy vs hpTrack | `docs/maker/accessibility-novelist-suite-ux.md` line 99; DSK rulings lines 40–49; `docs/maker/phase-1c4-slice-plan.md` lines 32–41 | A4-2 |
| colour-lint v1 report, 64-pair cap | DSK rulings lines 75–115 | A4-2 |
| Session-only results | DSK rulings lines 13 and 19–26; `docs/maker/accessibility-novelist-suite-ux.md` line 25 | A4-2 and A5-1 |
| Colour tab, split preview, mode pill, cards | `docs/maker/accessibility-novelist-suite-ux.md` lines 81–87 and 113–115; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 207–211 | A5-1 |
| Quiet badge on Bake | `docs/maker/accessibility-novelist-suite-ux.md` line 82; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 213 | A5-1 |
| Copy for AI | `docs/maker/master-plan-2026-12-23.md` line 71; DSK rulings line 17; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 212 | A5-1 |
| On-screen plain English | `docs/maker/master-plan-2026-12-23.md` line 71; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 296 | A5-1, ruling A4-1-R1 |
| Bake only on Sketch | `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 157, 212 and 295 | A5-1 |
| Auto-Fix Colours and undo | `docs/maker/master-plan-2026-12-23.md` line 71; DSK rulings lines 58–67; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 214–215 and 295 | A5-2 |
| Hazard and other slots with no stored colour | DSK rulings line 65; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 219–237 | A5-1 advice-only card; A5-2 writes nothing there |
| Play-stage tokens read team_colours | DSK rulings line 54 | A5-3 |
| Built once; Phase 4.2 keeps A6 | `docs/maker/master-plan-2026-12-23.md` lines 118 and 249 | A4-1, A4-2, A5 |
| Shared studio sheet shell | `docs/maker/master-plan-2026-12-23.md` line 173; `docs/maker/grok-build-sketchbook.md` line 45 | SB-1a |
| Standing UX constraints | `docs/maker/master-plan-2026-12-23.md` lines 58–60; `docs/maker/accessibility-novelist-suite-ux.md` lines 15–28 | Every UI slice |
| Toy-Box look from `--toy-*` | `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` line 113; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 273 | UI slices |
| Tabs only when content exists | `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 46–59 and 293 | Every UI slice |
| Done-when visual | `docs/maker/accessibility-novelist-suite-ux.md` lines 206–211; `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 290–297 | UI slices |
| TE-ART1 | `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` line 39; `docs/maker/grok-build-sketchbook.md` lines 36–38; DSK rulings line 121 | Parked to Phase 5.4 / CN-036 |
| LEGO Parts Kit | `docs/maker/grok-build-sketchbook.md` lines 22–32 | Parked to 1c.6 |
| Sprite Fitter | `docs/maker/master-plan-2026-12-23.md` line 221 | Parked to 1c.7 |
| Headless CLI contact sheets | `docs/maker/grok-build-sketchbook.md` line 18; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 288 | Parked |
| 3×3 variant grid | `docs/maker/grok-build-sketchbook.md` line 17; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 288 | Parked |
| In-scene Fantasy/Neon preview | `docs/maker/grok-build-sketchbook.md` line 15; `docs/maker/art/asset-production-workflow.md` line 51; `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 288 | Parked to 1c.5 |
| A1–A3, A6–A8 | `docs/maker/accessibility-novelist-suite-ux.md` lines 195–202 | Out of 1c.4 |
| `c<n>` | `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` line 454 | No 1c.4 slice opts in |
| Format change / CN | DSK rulings line 7 | None |
