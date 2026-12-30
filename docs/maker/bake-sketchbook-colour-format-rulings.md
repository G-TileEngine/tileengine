# Bake Sketchbook colour format rulings (Phase 1c.4)

Owner: Data & Save Format Keeper. Status: LOCKED. For: Engine Architect (Phase 1c.4 Bake Sketchbook, slices `A4-1`, `A4`, `A5`).

Checked against `origin/main` `70c93e2e95228e321ff222bcb9ded41c8e8eedef` (Phase 1c.3 closed), `docs/maker/data/project-format.md` r48, `docs/maker/data/setup-format.md`, the behaviour catalogue rev 30 (`behaviour-library/behaviours.json`), `handoff/change-notices/CN-038-art-wave12-aux-formats.md`, `docs/maker/recipe-lint-v1-envelope-rulings.md`, `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (§6 alignment table), `docs/maker/master-plan-2026-12-23.md` (lines 71, 118, 149) and the locked UX spec `accessibility-novelist-suite-ux.md` (§0 Persistence row, §2.4–§2.6).

Scope: `A4-1` is pure colour maths in `src/art/` and adds no format. These rulings bind `A4`/`A5` and the Sketchbook UI slices. Nothing here changes stored project data, bumps a version, or needs a migration. No change notice is filed.

## 0. Summary

| # | Question | Ruling |
|---|---|---|
| 1 | Where do linter results live? | Session-only, recomputed on every Bake. Agree with EA. Nothing is stored in `.tileproj`. |
| 2 | Sources for the eight semantic colours | Ally, enemy, neutral read `ability-presentation.team_colours` (resolved per stage, with the `unit-roster.team_colour` army override). Hazard and floor are derived from the drawn tile pixels of the stage. Move-highlight, attack-highlight and HP bars are hardcoded engine constants. No new field. |
| 3 | Auto-Fix Colours | An ordinary Maker edit of the stored answer, with the normal Undo. No CN. `team_colours` accepts any `#rrggbb` or `rgba(…)`. Slots with no stored field get no write. |
| 4 | `checks.json` | Stays exactly the `recipe-lint` v1 envelope. Colour results are not part of it; they use the session-only `colour-lint` v1 shape in §5. |
| 5 | Copy-for-AI / Debug JSON | No filed format and no CN. The documented session-only `colour-lint` v1 shape in §5 is the Copy-for-AI / Debug JSON. |

## 1. Linter results are session-only

Ruling: agree with EA. Colour-linter results live in the Sketchbook session, are recomputed on every Bake (and whenever a colour they read changes), and are never written to the project.

- The UX row "Creator linter results live with the project" (§0 Persistence) separates creator results from player comfort settings, which "live in the device profile (not in the game file)". It fixes whose scope the results belong to (the project being edited, not the device), not that they are saved in the file.
- The arch spec §6 says "Diagnostics | none stored | Lint, op-ID, normals, reference underlay & extracted palettes are ephemeral, never saved (Law 10)", and §4.2 says "Nothing is stored in the project". `CN-038` says the same for `recipe-lint` and `palette-extract`.
- Results are a pure function of stored data and engine constants, so recomputing loses nothing. Storing them would be a second copy that can go stale (one source of truth).
- Law 10: reading or linting never rewrites stored data. Law 13: the session report is released when the Sketchbook closes.

## 2. Sources for the eight semantic colours

Resolved per stage. Side ids: `stage.sides` assigns `loadout` (default `"player"`), `enemyPool` (default `"rival"`) and `neutrals` (default `"neutral"`); a `neutrals[]` entry may carry its own `side` (project-format §6.5). An unknown side id plays as its default side (existing warning).

Resolution order for a side's colour, following the existing rules (project-format line 554, setup-format L30):
1. `unit-roster.team_colour` of that army, when it is a colour (army override; `null` = inherit).
2. Otherwise `ability-presentation.team_colours` entry whose `id` equals the side id, read through the §7.1 layering (a `stage.overrides.setups["ability-presentation"].team_colours` override wins over the project answer).
3. Otherwise the catalogue default of `team_colours` (built-ins `player` `#badcff`, `rival` `#c44a3a`, `neutral` `#8a8f98`), which is the declared default, not a silent one.
4. A side with no entry anywhere is reported as `info` `colourSourceMissing` and its pairs are skipped. No colour is invented (Law 12).

`team_colours` shape (catalogue rev 30): a `list` keyed by side id (`keyed_by: "side"`), items `{ id, label, colour }`, `reserved_ids` `player`, `rival`, `neutral`; user side ids (for example `wolves`) are allowed. Item `colour` is a `colour`: `#rrggbb` or `rgba(…)`, stored lowercased (setup-format §2.9).

| Semantic colour | Source | Stored? |
|---|---|---|
| Ally team colour | `team_colours` entry for `stage.sides.loadout` (default `player`), after the loadout army's `unit-roster.team_colour` override | yes |
| Enemy team colour | `team_colours` entry for `stage.sides.enemyPool` (default `rival`), after that army's `unit-roster.team_colour` override. Each other contesting side present on the stage is checked the same way, as its own enemy side | yes |
| Neutral | `team_colours` entry for `stage.sides.neutrals` (default `neutral`); a `neutrals[]` entry with its own `side` uses that side's entry | yes |
| Hazard tiles | Derived: the drawn pixels of the stage tiles whose tile type is a hazard. Hazard = a `terrain.tile_types` item with `kills_on_landing: true` or `trips: true` (built-ins `lava`, `fallen`, `trap`), read from `map.logic.terrain` through `map.logic.palette` and `tileProps[i].logic`. Representative colour = the most frequent opaque colour of those tiles (ties: lowest `#rrggbb`) | no; derived from art |
| Floor tiles they sit on | Derived the same way from the tiles orthogonally adjacent to the hazard tiles (or, with no hazard on the stage, from the tiles with logic `floor`). One floor colour per distinct adjacent floor, each paired with the hazard | no; derived from art |
| Move-highlight | Hardcoded engine constant `0x3b82f6` (`#3b82f6`), sheet `play:reach-player`, `tools/play-stage/board.ts` `pixelsOf`. The path preview `play:path-player` `0xf0c14a` is a separate constant and is not one of the eight | no |
| Attack-highlight | Hardcoded engine constant `0xe04848` (`#e04848`), sheet `play:aim-attack`, same function. The spell aim `play:aim-spell` `0xf08a30` is a separate constant and is not one of the eight | no |
| HP bar colours | Hardcoded engine constants in `STYLE_BIBLE`, `src/runtime/render/pixel-ui.ts`, drawn by `bakeHpBar`: ally fill `allyFill` `[56, 214, 222]` (`#38d6de`), enemy fill `eliteFill` `[232, 56, 66]` (`#e83842`), track `barPlate` `[12, 15, 24]` (`#0c0f18`). Pair ally fill vs enemy fill, and each fill vs its track | no |

Notes:
- Deriving is preferred and is enough. No new field is added, and no duplicate of `team_colours` is created. Hazard, floor, highlight and HP colours have no semantic slot today, and adding one would create a stored colour the engine does not draw from.
- Highlight sheets are drawn as opaque full-tile fills (`bake` writes alpha 255), so the constant is the colour the player sees.
- Shipped-code gap, not a format issue: `tools/play-stage/load.ts` paints code-drawn unit tokens from the hardcoded `TEAM = { player: 0x2f6fad, enemy: 0xb23b32, neutral: 0xc6a15a }` (the demo project's values) and does not read `team_colours`. The linter reads the stored source of truth (`team_colours`), never `TEAM`. Wiring Test/Preview to `team_colours` is an engine task for EA to schedule; until then the Colour tab preview must draw team colours from the same resolved source the linter reads, so the cards match the preview.
- Sprite art palette ramps `team_blue` and `team_red` (`src/art/palette.json`) are sprite paint, not semantic team colours. The linter does not read them, and Auto-Fix never writes them.
- If a stage has no hazard tiles, the hazard pairs are reported as `info` `hazardAbsent` and skipped.

## 3. Auto-Fix Colours

Ruling: Auto-Fix is an ordinary Maker edit of an existing stored answer, recorded as one Undo step ("Changed · Undo"). It needs no CN, no new field and no version bump.

- `team_colours` accepts arbitrary swatches: item `colour` is a `colour` knob field, `#rrggbb` or `rgba(…)`, with no fixed option list. The Safe Swatch library values (`#1F6FD6`, `#F09618`, `#6A3FD1`, `#F2C230`, `#1D2B53`, `#F4EFE2`) are written lowercased.
- Which answer is written is the answer the colour was resolved from (§2 order): the army's `unit-roster.team_colour` if that override supplied the colour; else the stage override `stage.overrides.setups["ability-presentation"].team_colours` if the stage overrides it; else the project `ability-presentation.team_colours` answer. Only that one item's `colour` changes; every other item, `id` and `label` is kept as stored. If the answer was `source: "default"`, the edit writes the full list with `source: "user"`, as `setAnswer` does for other knobs.
- Auto-Fix never writes sprite or tile art, palette ramps, or `token.fill`.
- Slots with no stored field (hazard, floor, move-highlight, attack-highlight, HP bars): Auto-Fix writes nothing. The card shows the safe suggestion as text only (for hazard, the UX advice "move hazard to a stone pad or add the striped pattern + darker rim"), and the Fix button is not offered for that slot. Making highlights or HP bars creator-editable would be a new stored field and a later decision; it is not part of Phase 1c.4.
- Maker UI gap, not a format issue: today's list widget (`tools/maker/widgets.ts`) shows list labels only, and the colour widget offers five CSS tokens. The `A5` Fix action writes the answer directly through the same edit path; it does not depend on those widgets.
- Law 10: a warning never blocks; Auto-Fix runs only on the creator's tap.

## 4. `checks.json`

Ruling: agree that `checks.json` is exactly the `recipe-lint` v1 envelope, `fixHint` included: `{ kind: "recipe-lint", formatVersion: 1, ok, recipeRef, score, metrics, checks }` as shipped in `src/art/recipe-lint.ts` and corrected by `recipe-lint-v1-envelope-rulings.md`. It stays a session copy or download and is never stored.

Colour-linter results do not go into `checks.json` and are not added as `recipe-lint` check ids. `recipe-lint` describes one recipe (`recipeRef`); the colour linter describes a project's stage colours. Mixing them would give `checks.json` two meanings. Colour results go in their own session copy or download, `colour-lint` v1 (§5). The Bake badge ("1 colour warning") counts `colour-lint` pairs with `level: "warn"`.

## 5. Copy-for-AI / Debug JSON: session-only `colour-lint` v1

Ruling: no filed format and no CN, because nothing is persisted, exported in a game, or read back by the engine. The shape is documented here so the Copy-for-AI / Debug JSON has one definition. If a later phase needs to store or exchange it, it is filed then; the next free change-notice number on `origin/main` is `CN-039` (`CN-036` reserved for the `TE-*` envelope, `CN-037` and `CN-038` used).

The master-plan dual-layer rule applies: on-screen text stays plain English (`Normal / Red-Blind / Green-Blind / Blue-Blind`); this JSON keeps the scientific names.

```
ColourLintV1 = {
  kind: "colour-lint",
  formatVersion: 1,
  stageRef: string,                       // stage id the colours were resolved on
  ok: boolean,                            // true when no pair is "warn"
  modes: ["normal", "protanopia", "deuteranopia", "tritanopia"],
  colours: ColourSource[],                // one entry per resolved colour; enemy, neutral and floor may repeat
  pairs: ColourPair[],                    // <= COLOUR_LINT_MAX_PAIRS
  safeSwatches: { ally: "#rrggbb", enemy: "#rrggbb" }[],   // the §2.6 library, lowercased
  notes: { id: "colourSourceMissing" | "hazardAbsent" | "colourLintPairsCapped", slot?, detail: string }[]
}
ColourSource = {
  slot: "ally" | "enemy" | "neutral" | "hazard" | "floor" | "moveHighlight" | "attackHighlight" | "hpAlly" | "hpEnemy" | "hpTrack",
  hex: "#rrggbb",                         // lowercased; rgba answers composited over the first floor colour, or over black when there is no floor
  source: "team_colours" | "team_colour" | "stageOverride" | "catalogueDefault" | "drawnTiles" | "engineConstant",
  sideId?: string,                        // for ally / enemy / neutral
  constant?: string                       // for engineConstant, e.g. "STYLE_BIBLE.allyFill"
}
ColourPair = {
  a: number, b: number,                   // indices into colours[]
  deltaE00: { normal: number, protanopia: number, deuteranopia: number, tritanopia: number },  // 0.., 1 decimal
  lowest: { mode, value: number },
  limit: 20,                              // COLOUR_LINT_DELTA_E_MIN
  level: "pass" | "warn",
  shapeCue: boolean,                      // pair also differs by ring shape, stripes or icon
  fix?: { colour: number, from: "#rrggbb", to: "#rrggbb", target: "team_colours" | "team_colour" | "stageOverride" }  // colour indexes colours[]; only for stored slots
}
```

Rules:
- `deltaE00` values are CIEDE2000 on the simulated colours, rounded to 1 decimal, matching the UX examples.
- `warn` when any mode is below `20`. A shape cue is recorded in `shapeCue` and changes the card text, but the JSON `level` stays `"warn"` so the warning is never silent.
- `fix` appears only on a `warn` pair whose slot has a stored answer. Engine-constant and drawn-tile slots never carry `fix`.
- Law 13: `pairs` is capped at `COLOUR_LINT_MAX_PAIRS = 64`; beyond that the report keeps the first 64 in slot order and adds `colourLintPairsCapped`. `notes` is capped at 64.
- Law 12: a missing source is named in `notes`, never replaced by a guessed colour.
- Unknown keys are ignored by readers; the shape is never stored, so it has no migration.

## 6. Out of scope

TE-ART1 stays in Phase 5 (`CN-036`). Normal PNG export stays parked. No push, commit or repo change was made for these rulings.
