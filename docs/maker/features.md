# TileEngine Feature Inventory

Baseline: `main` `498246fb`, 24 Dec 2026 (Step H3b r1 merged, PR #205, 1581 tests).
Purpose: read weekly after reset against planned work, to avoid forgetting or duplicating existing features.

## Engine Core & Sim
- Single clock & deterministic RNG
- Bounded limits
- Grid & tile footprints
- UNIT/TILE targeting pipes
- Event bus, action log & state flows
- Turn-based session, action budget & turn fuse
- Grid pathfinding, step-pattern movement & terrain blocking
- Melee basic attack (editable reach) & line-shot ranged attack
- Data-driven sides, unit roster (`unit_hp`, `unit_atk`) & enemy bot
- Data-driven abilities, targeting & bot priority
- Wipe win/lose/draw rule & enemy-free free-roam
- Adjacent NPC talk (`talk.line`)
- Stage links (stairs/door/gate), arrival & autosave
- Cross-stage party HP, XP & level carry (`levels`, `thresholds`, `xp_move`)
- Headless sim driver, chaos runner & Before The Fall adapters

## Renderer & FX
- Canvas host, input, pan & standing-object scene renderer
- Sun, lights, tile & crate shadows
- Stepped-band sunny look in JS & GL (Bayer dither removed)
- Time-of-day lighting regimes (`day`, `morning`, `evening`, `night`) & night light pools with lite-tier fallback
- Optional object facing draws (`objects[].facing` N/E/S/W)
- FX budgets & particle pool
- Effect timeline, order, travel & lite fallback
- Play-stage touch/camera runtime, HUD, looks & live recipe draws
- Test-mode framing fix (units drawn and centred on Demo & Blank) & unpainted-Blank floor grid

## Combat Test Realm (play/Test side, `?preset=combat-demo`)
- Combat presentation bridge: combat cues (lunge, recoil, death-hold), clip points/events, 5×7 pixel UI font, HP bars & contact ellipse
- Tactical choreography: crit hit-stop, ink flash, afterimages, midnight-indigo stage & Combat Demo preset
- Combat Demo visibility: sprites above the stage, world-tile damage numbers, `shakeCam`, slash arc & hit-stop freeze
- Style B full-screen stage framing, vertical fallback (`?frame=vertical`) & Roam-only D-pad (`?preset=roam-demo`)
- Triple-A Combat HUD v2 shell: portrait plate, `W1/2 | 2X | ||` strip, HP & Aura orbs, skill deck & `steadyUi()`
- Smart Target Picker, action queue (max 4), `READY` ribbon & `cancel_and_refund`
- `WIRE` directional tile & orientation layer & direct empty-tile tap `MOVE`

## Art & Recipes
- Palette ramps, base shapes & procedural sprite/block baker
- `art-recipe` v1 interpreter, strict validator & bounded LRU cache
- Project recipe reader (`recipes/`, `objects[].recipe` mutual exclusion)
- Tile resolution chain (`map.tile` → `settings.tileSize` → `16`)
- `moss-crate@1` showcase recipe (tile 32 & zero-crop tile 48)

## Maker & Editor UI
- Maker home, project list & local store
- Mobile-first tokens & light/dark theme
- Game menu & project settings
- Stage canvas, grid, pan/zoom & sheets
- Bottom tool bar (Paint, Objects, Rules, More)
- Tile, prop & recipe object rendering with swatches
- Units list, editor & stat diagram
- Abilities & add-ability panel
- Effects list, sliders, 8 colour chips & preview
- Levels, stage links & win rules panel
- Art upload, bundled catalogue & budget/asset checks
- Play/Test stage launcher & stage-scoped `recipeArtRows` gate
- Standalone Effect Designer dev page & engine logic
- Static shell registry (`dock | rail | drawer | pill | radial | sheet`) & full-screen Studio Sheets
- Persistent stage DOM with dirty-cell grid patching
- Maker camera pan, pinch/wheel zoom, clamp & Recentre pill
- Selection model & `MakerCommand` Undo/Redo (bounded to 50)
- Unified hit-testing & tap-selection of tall units and objects
- Empty project starter pack with lazy copy on first use & CN-035 14×18 blank grid
- I-DIM resize guardrail
- Live Maker chrome: 6-slot bottom dock & top-right pills
- Collapsible right-edge side rail, Lighting lens, Project Settings & Theme
- Shared searchable bottom drawer & Map Overview
- Contextual radial wheel on Units, Objects & Tiles
- Single floating top row: stage pill & split `Undo | Redo` capsule
- Slim bottom dock `Paint · Erase · Events · More` & progressive More Studios launcher
- Collapsible active-canvas tray, Erase & Events dock tools
- Colourful Toy-Box visual skin & picture icons
- Phase 0 sweep: 44 px Blank cells, banner/toast clearance, friendly object names, lighting label, object Blocks toggle & Units slider toast

## Data, Save & Export
- `tile-project` v6 manifest & project loader
- Map v5 reader & placement/nudge/footprint/shadow validators
- Unit, Stage, Effect & Session document readers
- Behaviour Setup v3 & Preset v2 readers
- Project migrator, Law 13 budget caps & H1–H6 hard-error/drop gates
- Paint/sprite recipe field & limit validators
- Project-format r47 optional fields: lighting, `objects[].facing` & `effectTier`
- Starter, demo (`moss-crate@1` placed) & showcase templates
- Frozen PNG recipe export baker (deterministic web zip, zero `recipes/` shipped)
- Release play tree `play-game/<stamp>/` without the recipe interpreter in exported games
- Export build sheet & APK build pipeline

## Behaviour Library
- Behaviour catalogue rev 30 (65 behaviours, 570 knobs, 363 menu steps, 36 bans)
- Knob registry (L0–L4 layers, gates, notices)
- Phase 1 freeze list (7 behaviours) & 6 wired runtime behaviours
- Project catalogue slices & Maker full-catalogue bundle
- Browse by goal (D23)
- Idea entries (`npc-role`, `effect-reactions`, `tool-swing`)

## QA & Verification
- `npm run green` full gate runner & `tests/FLOOR` (1581 tests)
- TypeScript root check (`tsc --noEmit`), tools check (`typecheck:tools`) & ESLint zero-warning gate
- `depcruise` boundary check (204 modules, 0 violations)
- `check:state`, `check:law`, `check:diff` & 400-line `step-size` cap
- Doc citation checker (`doc-cites`)
- Box-path scanner (`tools/checks/box-paths.ts`, Checks r1)
- 37-check browser smoke harness (`step-f3c-b2s`, pinned)
- Per-step mutation/plant harnesses (`plants-re1*.py`)
- Editor↔Test parity, frozen-PNG export, perf & parity test suites
- Permanent pins (`body.ts`, `core-types.ts`, b2s `SHA256SUMS`, `.dependency-cruiser.cjs`, `gh-pages`)

## Not Yet Shipped (tracked for later waves)
- Stage kinds (`safe`/`battle`)
- Collect rule
- Stealth sight/noise/bushes
- Day/time cycle
- Quests
- Items/gather/alchemy
- QTE combat mechanics
- Talent tree
- Dungeon runs
