# Bake Sketchbook — Phase 1c.4 Screen Design v2 (Sketch · Palette · Debug · Colour)

**Status:** Standalone UX design proposal, 2026-12-30. This v2 is the spec to build from, starting with SB-1a. The earlier spec and its mockups remain unchanged for existing citations. Design only: no repo change, nothing published.
**Owner:** Editor & UX Designer. **Build owner:** Engine Architect (UI slices), Data & Save Keeper / DSK (formats).
**Baseline read:** repo `main` `70c93e2e`, read-only.
**Inputs:** `docs/maker/art-recipe-v2-bake-sketchbook-arch.md`, `docs/maker/data/project-format.md` §6.4, §6.10 and §6.11, `src/project/read/recipe.ts`, `src/project/read/project-recipes.ts`, `src/editor/stage/recipe-art.ts`, `tools/maker/recipe-pictures.ts`, `tools/maker/starter.ts`, `tools/maker/selection.ts`, `tools/maker/studio.ts`, `docs/maker/master-plan-2026-12-23.md`, `docs/maker/ai-blindfold-gauntlet-lint-macros.md`, `docs/maker/wave2-closeout-checklist.md`, the DSK colour format rulings (`share/bake-sketchbook-colour-format-rulings.md`), and the earlier colourblind linter spec (`share/accessibility-novelist-suite/`, §2 and §5).

## Mockups

All PNGs are 2× (390×844 → 780×1688, 360×800 → 720×1600), rendered from HTML/CSS that links a copy of `tools/maker/tokens.css`. Every UI colour is a `var(--toy-*)` or base token from that file. Sprite pixels, palette swatches and the stage art are asset content.

| File in `share/bake-sketchbook-1c4/v2/` | Screen |
|---|---|
| `sketch-390-v2.png` | Sketch, 390×844, with the tappable recipe button |
| `recipe-list-390-v2.png` | Recipe list bottom sheet, 390×844 |
| `recipe-list-360-v2.png` | Recipe list bottom sheet, 360×800 |
| `empty-390-v2.png` | No recipes, 390×844, as SB-1a appears |
| `palette-390-v2.png` | Palette (**SB-1b2**), 390×844, first ramp selected |
| `debug-390-v2.png` | Debug, 390×844, Op-ID view, Art Health open |
| `debug-360-v2.png` | Debug, 360×800, one-line Art Health header |
| `colour-390-v2.png` | Colour, 390×844, team-colour warning |
| `colour-360-v2.png` | Colour, 360×800 |
| `colour-advice-390-v2.png` | Colour, 390×844, team-colour warning plus a hazard advice-only card |

**Art used:** the gauntlet `bg-1a` recipe fixtures and the demo project's Moss Crate, baked read-only with the repo's own `src/art` modules. The reference picture is the CEO's House 3 reference `sheet1_locs`. The Colour stage panes are the earlier linter's stage renders. Source: `share/bake-sketchbook-1c4/src-v2/`; rebuild there with `python3 build.py && node render.mjs`.

The recipe-list mockups combine several fixture recipes into one illustrative project. The real pine fixture has only version 1; the list adds an illustrative Pine Tree Starter v2 (using a rolled pine picture) to show two versions of one id. The object is pinned to v1, which stays current. The tabbed mockups show the state after all tabs exist; SB-1a has no tab bar.

**Numbers:** Ally Green vs Enemy Red: Green-Blind **9.4**, Red-Blind **30.6**, Blue-Blind **68.3**. The main Colour mockups show Green-Blind **Too close · 9.4**. Warn when any mode is below 20, so this pair warns because of Green-Blind even while the creator views Red-Blind. The Art Health **88** is the real `lintRecipe` score of the `Rogue Naive` fixture. The advice-only card shows no numeric difference.

---

## 1. Shared shell (all tabs)

- **Host:** the existing `studioShell` full-screen Studio Sheet (`tools/maker/studio.ts`): back button, title **Bake Sketchbook**, body. Reached from the Studios list under `More`, never as a new dock icon.
- **Top bar 56 px:** back button 44×44, title, `● Offline` chip (status, not a button).
- **Segmented tabs 56 px** (44 px segments): `Sketch · Palette · Debug · Colour`, in that order.
- **Sticky preview:** the preview card is the first block under the tabs on Sketch, Debug and Colour. On Palette the reference card is first. The first card never scrolls away.
- **Bottom thumb bar 72 px** (52 px buttons): the tab's one or two main actions, in thumb reach.
- **Touch:** every control ≥ 44×44 px, ≥ 6 px gaps (8 px where space allows).
- **Scrolling:** none on any tab at 390×844 or 360×800 in the default state. Only the recipe list scrolls inside its bottom sheet, and an opened long list (Locked palette, all checks, macros, extra colour warnings) scrolls inside its own container, never the page.
- **Accordions:** one open at a time per tab. Opening one closes the other.
- **Scroll preserved:** picking a variant, applying Auto-Fix Colours, changing the reference, or switching a view re-draws in place and keeps the open accordion and scroll position. The edited item stays in view.
- **One home per action:** see §7.
- **Skin:** Colourful Toy-Box, calm editor look, light and dark themes through the same tokens. The Colour compare stage shows the game stage art.
- **No dead buttons:** a tab or control whose content is not built yet is not drawn.

## 2. When each tab appears

Tabs only appear once their content is built. With one tab there is no tab bar at all.

| Slice | Adds | Tabs drawn after the slice |
|---|---|---|
| **SB-1a** | Page shell on `studioShell`, **initial recipe choice, tappable recipe button, recipe list and empty state (§3)**, live recipe redraw, 1×/2×/4× zoom, grid + foot overlay | No tab bar (Sketch only) |
| **SB-1b** | Drop-in reference, 4-panel toggle, Roll 4 strip | `Sketch · Debug` |
| **SB-1b2** | **Palette tab (§5)** | `Sketch · Palette · Debug` |
| **SB-1c** | Op-ID, Art Health, 1× readability, `lintRecipe` checks with `fixHint`, M1–M8 macros, `checks.json`, display-only Normals, `paletteLock` pill | `Sketch · Palette · Debug` |
| **A5-1** | Colour tab: split preview, mode pill, team-colour cards, advice-only cards, Copy for AI, quiet badge on Bake | `Sketch · Palette · Debug · Colour` |
| **A5-2** | Auto-Fix Colours + undo, team-colour pairs only | same four tabs |

## 3. Recipe picking — SB-1a

### 3.1 Source data

- Projects keep art recipes in `recipes/<id>@<version>.json`, up to 256. List every valid recipe in the open project's own `recipes/`, placed or unplaced. Include both `art-recipe` format v1 and v2, as loaded by the shared reader (`readRecipeDoc`) and accepted by `validateArtRecipe`.
- Do not list `sprite-recipes/`, built-in base recipes, or starter-pack recipes that the creator has not yet placed. A starter recipe becomes a project recipe only when placing it copies it into the project (`starterPlace`).
- Invalid unused recipes are skipped, as the existing readers skip them. Their existing warnings remain in the project report.
- A map object's `recipe.ref` is exactly `<id>@<version>`. The displayed badge is the recipe's **`version`** (an integer ≥ 1), never `formatVersion`. For example, a recipe whose id ends in `-v2` can still be version 1.

### 3.2 Which recipe opens first

The Sketchbook always opens on Sketch.

1. Read the selection on the current stage when the Sketchbook opens. Use the object identified by `sess.sel` if its kind is `object`; otherwise, if the active tool is Objects, use the object index `sess.obj`. If that object on the current map has `recipe.ref`, show that exact ref.
2. If no object is selected or the selected object uses an `assetId` picture, show the **first row of the recipe list** (§3.4). No message is needed.
3. If the selected object's ref is missing or invalid, show the first row and a short non-blocking toast: **This object's recipe can't be shown. Showing <first recipe name>.** Do not switch a missing version to another version of the same id automatically.
4. If the project has no valid recipes, show the empty state (§3.8).

The existing `recipeDocsOf` sorts by ref text, which puts `@10` before `@2`. Use its validation approach, but apply the Sketchbook order below in the Sketchbook itself. Selecting a recipe in the Sketchbook does not need to change the Objects picker's order.

### 3.3 Recipe button on the preview card

- The recipe name at the top of the Sketch preview card becomes a raised indigo button: **48 px tall**, filling the space to the left of the size and zoom text, with a 2 px outline, lip shadow, the name, a version badge and a down chevron. Example: **Pine Tree Starter   v1   ⌄**.
- Use `--toy-indigo-a`, `--toy-indigo-b`, `--toy-indigo-ink`, `--toy-line`, `--toy-rim` and `--toy-lip`. Pressed state moves the button down like other Toy-Box buttons.
- Names are 1–40 characters. A long name ends in an ellipsis; the version badge and chevron never shrink. The full name is in the accessible label.
- Make it a real `<button>` with `aria-haspopup="dialog"` and `aria-expanded`, labelled `Choose recipe, current Pine Tree Starter, version 1`. While open, the chevron points up.
- Keep the same button when the project has only one recipe, so the version and the recipe's place stay consistent.
- This button exists **only on Sketch**. Palette and Debug show the current name and version as plain, non-tappable text. Colour checks the current stage's semantic colours.

### 3.4 Recipe list bottom sheet

- Tapping the recipe button opens a modal bottom sheet titled **Choose a recipe**, over a scrim. Height 624 px at 390×844 and 590 px at 360×800, including the bottom safe-area padding. The top part of the preview stays visible behind the scrim.
- Fixed header: grab handle, title, subtitle **8 recipes · 9 versions in this project** (or **1 recipe in this project**, **4 recipes in this project** when no recipe has several versions), and a 44×44 close button.
- Only the list body scrolls (`overflow-y: auto; overscroll-behavior: contain`). Lock scrolling and interaction on the page behind it. The header stays fixed.
- Each row is one button, at least **64 px** tall, with 9 px between rows:
  - left: 48×48 thumbnail, nearest-neighbour, fitted without distortion;
  - middle: the recipe's `name` and, underneath, its size (for example `32×40 px`). If different ids share the same display name, put that row's id after the size so the creator can tell them apart;
  - right: version badge `v1`, `v2`, etc.
- The current row has the selected fill (`--toy-on`), a gold outline (`--toy-gold`) and the text **✓ Current**. If it is the exact recipe of the object the Sketchbook opened from, the text reads **✓ Current · On map**. If the creator has switched away, the object's original row shows **On map** as plain text, and the newly chosen row shows **✓ Current**. Never use colour alone to mark the current recipe.
- Thumbnails are baked lazily for visible rows and cached. Each uses the seed and params that choosing that row would use (§3.6). If a thumbnail cannot be drawn, keep the row and show a plain placeholder tile; choosing it shows the existing preview error in the main preview.
- Open the sheet with the current row fully visible inside the list; if it is already within the first screen, start at the top.
- Tapping a different row closes the sheet and redraws Sketch immediately. Tapping the current row closes the sheet and changes nothing, including any Roll 4 preview.
- The close button, a tap on the scrim, a downward swipe on the handle, Escape, and Android Back close only the sheet and keep the current recipe. Return focus to the recipe button.
- No search field in SB-1a. If later phone tests with large projects show that scrolling is slow, search can be added inside this same sheet.

### 3.5 Several versions of the same id

- Every stored version is its own row. Versions of one id stay together, **newest numeric version first** (v10, v2, v1).
- Order the id groups alphabetically, case-insensitively, by the name of each group's newest valid version. Break ties by recipe id. Each row shows that version's own name, even if the name changed between versions.
- When an id has more than one version, mark its highest valid version with a small **Latest** pill. Do not add an upgrade button.
- Opening from a map object always shows the version that object pins. Published versions are immutable, and choosing another version in the Sketchbook never repins the object.

### 3.6 Seed, params and tile

| What is shown | Seed | Params |
|---|---|---|
| The exact ref of the object the Sketchbook opened from | That object's `recipe.seed`; **0** if absent | That object's `recipe.params`, with the recipe's defaults for the rest |
| Any other recipe chosen from the list, **including another version of the same id** | **0** (`RECIPE_DEFAULT_SEED`) | That recipe's default params |
| The first recipe shown because no recipe object was selected | **0** | That recipe's default params |
| Returning to the original object's exact ref during the same session | Restore that object's seed (or 0) | Restore that object's params |

- Do not carry one object's seed or params over to a different recipe or version: another version may declare different params.
- All previews use the current map's resolved tile size: `map.tile`, else `settings.tileSize`, else 16 (`resolveRecipeTile`).
- Choosing a different ref clears the previous recipe's Roll 4 strip, selected variant, selected debug operation and lint results, and recomputes what the current view needs. Keep zoom, Grid and Foot. Keep the dropped reference picture and the guide toggle, because the reference belongs to the whole Sketchbook session. Roll 4 for the new recipe derives its variant seeds from the new recipe and its base seed above.
- Ignore a late redraw from the previously chosen recipe so it cannot replace the new one.

### 3.7 Persistence

- The chosen ref, seed and params persist across **Sketch · Palette · Debug · Colour** for as long as the Sketchbook stays open. Debug views, Art Health, Palette lock and copied checks use that same choice.
- Nothing is written to the project, the map object or device storage, and choosing a recipe adds no undo step.
- Closing the Sketchbook discards the choice. Reopening from More resolves it again from the current stage selection using §3.2. Both back actions restore the stage's selection, tool, camera and undo state through `studioBack`.

### 3.8 Empty state

One plain centered card. Hide the tabs, recipe button, preview controls and Bake.

- **Title:** **No recipes in this game yet**
- **Default text:** **This project doesn't have any art recipes. Open a project that includes recipes to see its art here.**
- **When the open project offers unplaced starter recipes** (an Empty project with `starterEmpty` and starter recipes available): **This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.**
- **When `recipes/` contains files but none are valid:** same card with the same title and **This project's art recipes can't be shown. Open a project with working recipes to see its art here.**
- **Only action:** one full-width **Back to Stage** button in the thumb bar. It calls the same existing back action as the header (`studioBack`) and restores the stage as it was. The creator can then place a starter object and reopen the Sketchbook.
- Do not offer Create recipe, Import recipe or Add starter: the maker has no existing Sketchbook action for these, and opening the Sketchbook must not copy starter recipes into the project.

## 4. Sketch tab

**Holds:** the live recipe picture and the art-direction loop.

| Part | Slice | Detail |
|---|---|---|
| Recipe button | SB-1a | §3.3. |
| Preview canvas | SB-1a | Recipe redrawn by the real baker, nearest-neighbour, on the dark stage with a faint checker. Sticky. |
| Zoom `1× · 2× · 4×` | SB-1a | Segmented, 44 px. Mockup shows 4× on a 32×40 pine. |
| `Grid` and `Foot` toggles | SB-1a | Pixel grid; foot baseline + centre line (`footBaselineY` / `centerX`). |
| Reference row | SB-1b | Thumbnail, name, "6 ramps · in Palette", and **`Change`**. This is the only `Change` button. Before SB-1b no reference row is drawn; Before SB-1b2 the text reads only "6 ramps". The 24×28 guide is drawn faintly (35 %) under the grid; its on/off switch lives on Palette. |
| Ramp highlight | SB-1b2 | When the creator returns from Palette with a ramp selected, outline the pixels of that ramp's nearest locked ramp on the current sprite. No ramp is changed. |
| Roll 4 Variants strip | SB-1b | Four candidates from `rollVariants`. Each card ≥ 44 px, numbered 1–4, ✓ keeper or ✕ dimmed with its reason on tap. Failing candidates are dimmed, never hidden. Tap a keeper to preview it; the saved recipe is not changed by previewing (arch §4.7). |
| Thumb bar | SB-1a / SB-1b | **`Bake`** lives only here. It bakes the current recipe with the current seed and params. SB-1a: full-width `Bake`. From SB-1b: `Bake` and `Roll 4 Variants`. From A5-1, Bake gains the quiet colour badge. |

Mockup note: Roll 4 slots 1–3 are real `rollVariants` output for the hardened pine (all keepers). Slot 4 shows the naive pine fixture, dimmed, to show how a non-keeper looks. On recipes with no noise or `vary` block the four rolls can look identical, because for those recipes only the slot seed changes.

**Not on Sketch in 1c.4:** in-scene Fantasy/Neon Day/Night preview (see §10, answer 3), 2×2/3×3 variant grid, LEGO parts, share codes (parked).

## 5. Palette tab — SB-1b2

**Palette = the reference palette extractor + palette lock.** Grounding:
- CEO addendum (3-wave plan): drop any reference picture into the Sketchbook to auto-extract its top 4–6 colour ramps and render a faint 24×28 silhouette guide.
- Arch §4.6: `extractRefPalette` returns 4–6 ramps, each matched to its nearest project palette ramp, plus the guide mask; kept only while the Sketchbook is open.
- `paletteLock` check: every opaque pixel is a colour of the active palette.
- Vision note §2.3: Palette Lock to the approved palette.

**Contents:**
1. Reference card: dropped picture, the 24×28 guide, and **`Guide on Sketch`**. There is no `Change` on Palette. `Guide on Sketch` fills the column previously shared with the second `Change`, and shows **On** or **Off**. It is a toggle and stays on Palette when tapped.
2. **"From reference · 6 ramps":** each extracted ramp → its nearest locked ramp by name. Each row is a 44 px button. Tapping a row selects that row **in place** on Palette, with `--toy-on` fill and a gold outline. It does not switch tabs. Tapping another row moves the selection; tapping the selected row again clears it. The matching pixels are highlighted on the Sketch preview when the creator returns to Sketch. Changing or clearing the reference clears the ramp selection.
3. `✓ Palette lock` pill from the current recipe's `paletteLock` result (SB-1c).
4. A read-only card naming the current recipe and version, with the text **Selected ramp: highlights on Sketch** while a ramp is selected. At 360×800, shorten the reference picture area to keep the current recipe and every 44 px target visible.
5. `Locked palette` accordion (closed by default): the 38 ramps of `src/art/palette.json`, ramps used by this recipe marked ●. Display only.
6. Thumb bar: `Clear Reference` and `Copy Ramps for AI` (the extracted ramps + nearest matches as text for an outside AI).

If SB-1b draws a reference row before SB-1b2 exists, the faint guide is off by default until Palette provides the toggle.

## 6. Debug tab and Colour tab

### 6.1 Debug tab

| Part | Slice | Detail |
|---|---|---|
| Preview | SB-1b | Shows the chosen view for the current recipe. Header is read-only name + version, on one line; a long name ends in an ellipsis. Sticky. |
| 4 creator panels: `Silhouette`, `Grey`, `1× / 4×`, `Onion` | SB-1b | Pure black silhouette; greyscale value check; 1× phone-on-stage beside 4× zoom; onion-skin + foot crosshair. |
| `Op-ID` | SB-1c | One stable colour per drawing step. Tap a colour to name the step. |
| `Marks` | SB-1c | Lint overlay: the pixels behind warnings and fails. |
| `Normals` | SB-1c | Display-only pre-outline normal map (§10, answer 4). |
| `Art Health` accordion (open by default) | SB-1c | Score badge, warning/fail count, `1× read OK` / `1× read failed` pill. Each failing check: plain title, the lint mobile message, the `fixHint` as a plain fix line, and `Show M4`-style link to the matching macro. Passing checks fold into `✓ 14 checks pass`. |
| `1×` readability | SB-1c | Part of Art Health; a fail also dims that candidate in Roll 4. |
| `Macros M1–M8` accordion | SB-1c | §10, answer 5. |
| Thumb bar | SB-1c | `Copy checks.json` and `Copy Macros for AI`. Before SB-1c, Debug has no thumb bar unless a built action exists. |

**Debug header at 360 px:** the Art Health header is always **one line** (`flex-wrap: nowrap`, `white-space: nowrap`). Show the combined warning and fail count as a small number pill (**1**), with accessible label "1 warning", and show readability as **`1× OK`**. If readability fails, show **`1× fail`** in the fail colours, with accessible label "1× readability failed". Hide the count pill when the count is zero. At 360 the score badge is 32 px and the accordion header itself remains at least 44 px tall. Keep the compact header whenever the full header would not fit.

Mockup: `Rogue Naive` fixture, Op-ID view, Art Health 88, one warning (`mirrorWeaponTrap`, "Weapon is mirrored") with its fix hint pointing to M4.

### 6.2 Colour tab

Built on the earlier linter mockup, with the master-plan line 71 wording and the DSK colour format rulings.

| Part | Slice | Detail |
|---|---|---|
| Compare Stage Preview | A5-1 | Split: `ORIGINAL` left, simulated view right. Press and hold the right pane to flip to Original. Team colours are drawn from the same resolved source the linter reads. |
| Mode pill | A5-1 | `Normal · Red-Blind · Green-Blind · Blue-Blind`. Scientific names never appear on screen. |
| Team-colour warning card | A5-1 | "Ally Green vs Enemy Red: **Allies & Enemies look the same**", Now vs Safe swatches as that mode sees them, "**Too close · 9.4**" → "**Easy to tell apart**". The Safe box names the suggested pair: **Safe · Cyan-Blue + Amber**. |
| Advice-only warning card | A5-1 | For hazard, floor, highlight and HP-bar warnings. See §6.3. |
| Pass card | A5-1 | "Hazard vs Stone Floor is easy to tell apart", lists the modes passed, shape-cue note. |
| **`Copy for AI`** | A5-1 | **The only control in the Colour thumb bar, full width.** Copies the scientific colour-lint v1 JSON (`deuteranopia`, `deltaE00`, hex pairs), including advice-only warnings. No Bake button on Colour. |
| Quiet badge on Bake | A5-1 | Bake result on Sketch shows a small colour-warning badge that opens Colour. It warns, never blocks. |
| **`Auto-Fix Colours`** | A5-2 | Button on a team-colour warning card. Its text is exactly **`Auto-Fix Colours`**, with no colour names appended. Writes only the stored team colour the warning resolved from (army override, else stage override, else project answer). Never changes sprite art, tiles or palette ramps. |
| Undo | A5-2 | Bottom `Changed · colours fixed · Undo` toast above the thumb bar, swipe to dismiss (same pattern as `Changed · Undo`). |

Only pairs where **both colours are team colours** (ally, enemy, other contesting sides, neutral) can show `Auto-Fix Colours`, and only from A5-2. Before A5-2 the team card shows the safe swatches without a button. A warning appears if any vision mode is below 20.

### 6.3 Advice-only card

DSK ruled that hazard has no stored colour slot. Hazard and floor colours come from drawn tiles; move-highlight, attack-highlight and HP bars are engine constants. These warnings use this card.

- **Look:** same warning colours as the team card (`--toy-events-a/b/ink`, gold border), but shorter. Top line: two 24×24 swatches in the order named, the pair title, and a **Too close** pill. Below: one paragraph starting **What to try:**, wrapping naturally to two or three lines.
- **No action:** the card is plain text. No `Auto-Fix Colours`, no disabled fix button, no lock icon, and the card itself is not tappable. The preview pane above can still be used to compare vision modes.
- **Swatches:** show the pair as the mode with the worst difference sees it when the current mode is Normal; otherwise as the selected mode sees it. Every swatch has a thin outline.
- **Mixed pairs:** if one side is a team colour and the other is hazard, floor, highlight or HP bar, use the advice-only card.
- **Order:** team-colour warnings first, then advice-only warnings, then passed checks. If more cards exist than fit, collapse passed checks into one line and scroll only inside the Colour checks card. The compare preview and thumb bar stay fixed.
- After any Bake or stage colour change, recheck. If the pair now passes, replace the advice card with the normal pass result. Warnings never block Bake or play.

| Pair | Card title | Advice text |
|---|---|---|
| Hazard vs floor | **Hazard vs Grass** (use the floor's plain name; **Hazard vs Floor** if unknown) | **What to try:** Move the hazard to a stone pad, or add a striped pattern and a darker rim. |
| Move-highlight or attack-highlight vs another colour | **Move Highlight vs Floor** / **Attack Highlight vs Floor** | **What to try:** Use a floor with a more different shade under this area, or give that floor a pattern so the highlight still stands out. |
| HP bar vs another HP colour | **Ally HP Bar vs Enemy HP Bar** / **Ally HP Bar vs HP Track** | **What to try:** Place ally and enemy units where their side is clear from other clues, such as team rings or different unit shapes. HP bar colours are fixed by the engine. |
| Team colour vs a colour without a stored slot | Name both colours | **What to try:** Move or repaint the tiles around this team, or use different unit shapes, so the two stay easy to tell apart. |

The HP wording and the other non-hazard sentences above are proposed UX copy; the hazard sentence follows the DSK ruling.

## 7. One home per action

| Action | Only home |
|---|---|
| Choose recipe | Recipe button on the Sketch preview card → recipe bottom sheet |
| Bake | Sketch thumb bar only |
| Roll 4 Variants | Sketch thumb bar |
| Drop / change reference | `Change` on the Sketch reference row only |
| Guide on/off | Palette `Guide on Sketch` |
| Select ramp highlight | Palette ramp rows |
| Copy checks.json | Debug thumb bar |
| Copy macros | Debug thumb bar (`Copy Macros for AI`); a single macro's `Copy` inside the open Macros accordion |
| Copy colour JSON | Colour thumb bar (`Copy for AI`), full width |
| Auto-Fix Colours | Team-colour warning card on Colour only |
| Undo colour fix | Toast |

## 8. Pixel budget (measured from the v2 mockups, CSS px)

Shared: top bar 0–56, tabs 56–112, content from 120, thumb bar 72 px at the bottom (390: 772–844; 360: 728–800).

| Screen | 390×844 | 360×800 |
|---|---|---|
| Sketch | preview card 120–442 (stage 240) · tools 450–506 · reference 514–578 · Roll 4 586–750 | preview 120–428 (stage 226) · tools 436–492 · reference 500–564 · Roll 4 572–724 |
| Recipe list | sheet 220–844 | sheet 210–800 |
| Empty state | no tabs; card 56–760 | no separate render; same centered card, shrinks to fit |
| Palette (SB-1b2) | reference card 120–575 · current recipe 583–655 · Locked palette 663–715 | no separate v2 render; shorten the reference picture area (§5) |
| Debug | preview 120–368 · panel rows 376–472 · Art Health 480–708 · Macros 716–768 | preview 120–318 · panels 326–422 · Art Health 428–620 · Macros 626–678 |
| Colour | compare 120–398 · checks 406–757 | compare 120–354 · checks 360–685 |
| Colour with advice card | compare 120–362 · checks 370–737 | same card; shorten the preview panes and scroll extra cards inside the checks card |

In SB-1a there is no tab bar, reference row or Roll 4 strip; give the freed space to the preview rather than leaving empty controls.

## 9. Tokens

The existing `--toy-*` tokens are enough; no new token is needed. Mapping: page `--toy-top`/`--toy-bottom`; cards and buttons `--toy-face`; outlines `--toy-line` and lip `--toy-lip`; rims `--toy-rim`; selected `--toy-on` + `--toy-gold`; pass `--toy-ok-a/b/ink`; warning `--toy-events-a/b/ink`; fail `--toy-erase-a/b/ink`; copy actions and recipe button `--toy-indigo-a/b/ink`; Roll/macros `--toy-more-a/b/ink`; reference/drop `--toy-paint-a/b/ink`; preview stage `--stage-bg`; shadow `--toy-shadow`; sheet scrim `--scrim`; sheet shadow `--sheet-shadow`. Keep the rule that raw colours live only in `tokens.css`.

## 10. Answers to Engine Architect

For skin and tokens, see §9.

**3. In-scene Fantasy/Neon Day/Night preview.** Park it to 1c.5, with one flag. The master plan's 1c.4 row does **not** list it: it names page shell, drop-in reference, 4-panel toggle, Roll 4 strip, A4 and A5. So parking it does not contradict the master plan. The flag: two older docs do list it as part of the Bake Sketchbook itself — `art/asset-production-workflow.md` §4 ("390×844 Fantasy/Neon Day/Night in-scene preview") and the vision note §2.2 — and the master plan maps Item 4 to 1c.1 + 1c.4. Those scenes also need the Fantasy and Neon packs, which are 1c.5. Suggest CoS records "in-scene Day/Night preview → 1c.5" so the older wording is not read as a 1c.4 requirement. Meanwhile Debug panel 3 (`1× / 4×`) already shows the sprite at phone size on a stage.

**4. Normal-map view in Debug.** Yes, include it as a display-only view in SB-1c. Checklist line 63 parked "Sketchbook and export-tool display of normals" only because "Sketchbook UI comes later"; 1c.4 is that UI, and `bakeRecipeNormalMap` has shipped (A2-1f). It is one more chip (`Normals`) in the Debug view rows, draws the returned RGBA, stores nothing, and exports nothing. Shipping normal PNGs in exported games stays parked for the DSK/export decision.

**5. Macros M1–M8 and checks.json.** Both live on **Debug**, because the CEO works only on a phone and tablet and needs them where the problems are shown.
- **checks.json:** `Copy checks.json` in the Debug thumb bar (SB-1c). Copy is the primary action: on a phone the creator pastes it straight into an outside AI chat. No download button in 1c.4; a download can be added later if a phone test shows copy is not enough.
- **M1–M8 macros:** a `Macros M1–M8` accordion under Art Health on Debug. Each macro row shows id, name and rule, with a 44 px `Copy` for that block. `Copy Macros for AI` in the Debug thumb bar copies all eight. A warning's `Show M4` opens this accordion on that macro. M9 (`bust32_face`) is alias-only and is not shown. Opening a macro never inserts code into the recipe.

## 11. Parked, not drawn
TE-ART1 share codes, LEGO Parts Kit, tile-authoring tools, headless CLI contact sheets, 3×3 variant grid, in-scene Fantasy/Neon Day/Night preview (1c.5).

## 12. Done-when (visual)
- Each built tab, the recipe list and the empty state render at 390×844 and 360×800 with no overlap, no clipped text (except long recipe names, which end in an ellipsis), and no page scroll.
- Every control ≥ 44×44 px; colours only from `tokens.css`.
- Tabs appear only when their content exists.
- SB-1a opens the selected object's exact recipe and version, otherwise the first listed recipe; switching recipes changes only the Sketchbook session; the choice survives tab switches.
- `Change` and `Bake` appear only on Sketch. Colour's thumb bar is `Copy for AI` alone. The fix button reads exactly `Auto-Fix Colours` and appears only on team-colour pairs. The Debug Art Health header stays on one line at 360.
- On-screen colour words exactly: Normal / Red-Blind / Green-Blind / Blue-Blind, "Allies & Enemies look the same", "Too close" → "Easy to tell apart", "Auto-Fix Colours".
- Any colour-difference number on screen matches the offline computation.
