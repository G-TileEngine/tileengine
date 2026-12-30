# Offline "Novelist & Accessibility" Differentiator Suite — Locked UX Spec

**Status:** UX locked for review (Chief Of Staff ask #3, CEO greenlit) · 2026-12-23
**Owner:** Editor & UX Designer · **Story/literature/translator side:** Behaviour Librarian
**Promise:** Three accessibility pillars plus a clean plug-in strip for the novelist helpers — **100% offline**, zero cloud APIs, zero network calls, all maths done on the device.

Mockups (390×844 @2× → 780×1688, Colourful Toy-Box skin):
- Overview: share/accessibility-novelist-suite/00-suite-overview-3up.png
- Pillar 1: share/accessibility-novelist-suite/01-one-handed-thumb-play.png
- Pillar 2: share/accessibility-novelist-suite/02-colorblind-palette-linter.png
- Pillar 3: share/accessibility-novelist-suite/03-readable-dialogue-accessibility.png

---

## 0. Shared rules (apply to all three pillars)

| Rule | Value |
|---|---|
| Reference phone | 390×844 (design canvas) |
| Small phone | 360×800 — same layout, see per-pillar reflow notes |
| Touch targets | Every tappable control ≥ 44×44 px (CSS px), ≥ 8 px gap between neighbours |
| Scrolling | None on any suite screen at 390×844 or 360×800 |
| Skin | Maker surfaces: Colourful Toy-Box (warm cream, bold rounded cards, white rims, chunky bottom shadow). In-game surfaces: the game's own AAA HUD (portrait plate, pip bars, dark-gold dialogue box) — never flat web boxes |
| Sprites | Locked 24×28 V2-B units and 32×32 Nearest-Neighbor dialogue busts, drawn with image-rendering: pixelated; busts shown at 4× (128×128) |
| Persistence | Player comfort settings live in the device profile (not in the game file), so they follow the player across every game. Creator linter results live with the project |
| Offline | Simulation, contrast maths, fonts, captions and story helpers are bundled. No downloads at runtime |
| Re-render | Changing any setting updates the live preview in place and never resets scroll or selection |
| Screen readers | Every control has a label; toggles announce On/Off; linter cards read the verdict and the ΔE number |

**Kids' mode safe defaults** (the biggest audience is kids and young adults):
- Thumb mode: **Two-Hand** (classic) until the player picks Left or Right; the choice is offered once, as two big hand pictures, on first launch.
- Font: **Clear Sans** (bundled Atkinson Hyperlegible). Dyslexia-Wide is one tap away and never forced.
- Text reveal: **Normal**, with a tap to finish the line instantly.
- Reduced Flash: **Off** by default, but the first time a hit-flash plays, the A11y drawer shows a one-time "Make flashes softer?" chip.
- SFX Captions: **On** in Kids' mode (helps early readers), Off otherwise.
- The colour linter runs automatically on Bake; it warns, it never blocks saving or playing.

---

## 1. Pillar 1 — One-Handed Thumb-Play Mode (in-game play)

**Goal:** finish a whole turn — move, pick an action, confirm, advance dialogue — with one thumb, without stretching across the screen.

### 1.1 Layout (Right-hand, 390×844)
- **Top 0–448 px: battle stage.** 6×7 grid of 64 px tiles, real V2-B units at 4×, subtle blue reachable-move tiles with corner brackets, red-tinted attack-target tiles, team rings under feet, tiny HP pip above each unit.
- **AAA HUD on the stage:** top-left portrait plate (32×32 bust at ~1.7×, name, HP bar, MP bar, action pips). Top-centre-right "YOUR TURN" banner. Top-right **A11y chip** (46×46 circle) opens the quick drawer.
- **Bottom 448–844 px: control deck**, dark plum with a gold top rule, holding:
  - Mode tag "ONE-HAND · RIGHT" and a one-line hint.
  - **D-pad** (cross of five 46×46 keys: ↑ ← ● → ↓). The centre key re-centres the cursor on the active unit. The direction that leads to a reachable tile glows blue.
  - **ACT / ADVANCE** big round button, 124×124, bottom-right, the thumb's resting spot. Context label under ACT: ADVANCE during dialogue, CONFIRM when a target is picked.
  - **Battle action fan:** three 48 px-tall pills — Strike, Skill, Wait — fanned along the arc above ACT.
  - **Quick-access bar** (bottom, 56 px): A11y chip + segmented pill **Left · Right · Two-Hand**. Switching is instant and mirrors the layout; no reload.
- **Thumb-reach guide:** two faint dotted arcs centred on the bottom corner (outer ≈ 300 px, inner ≈ 180 px). Shown only in the settings preview and the first time a one-hand mode is turned on; never during normal play.

### 1.2 Reach rules
- Pivot = bottom corner of the chosen hand (right: (390, 844)).
- **Comfort zone** ≤ 300 px from the pivot; **stretch zone** 300–380 px; beyond that is out of reach.
- Every play control's centre must sit inside the comfort zone. Measured on the mockup (pivot bottom-right): ACT ≈ 113 px, D-pad centre ≈ 220 px, Strike ≈ 225 px, Skill ≈ 212 px, Wait ≈ 251 px, mode pill ≤ 300 px. The A11y chips are secondary and may sit in the stretch zone.
- **Left** mode mirrors every x coordinate: x' = 390 − x − width.
- **Two-Hand** restores the classic layout (D-pad bottom-left, actions bottom-right).

### 1.3 Input behaviour
- Tap-to-move on the grid always works in every mode.
- D-pad moves a grid cursor; ACT selects the unit under the cursor, then confirms the move/target.
- Long-press ACT (450 ms) = Cancel / back out of targeting.
- During dialogue, ACT = advance / finish reveal; the fan hides.
- Controls never cover the active unit: if the active unit would sit under the deck, the camera nudges the stage up.

### 1.4 A11y quick drawer
One tap on either A11y chip slides up a compact sheet with the Pillar 3 comfort controls (font, reveal, Reduced Flash, SFX Captions) plus the thumb-mode pill. Closing returns to the exact same turn state.

### 1.5 360×800
Stage becomes 6×6 of 60 px tiles (360 px tall). ACT shrinks to 112 px, D-pad keys stay 46 px, fan pills stay 48 px tall. Comfort radius scales to 280 px.

---

## 2. Pillar 2 — Offline Colourblind-Safe Palette Linter (Bake Sketchbook / Art Studio)

**Goal:** a creator who can't code sees, before baking, where team or hazard colours merge for colourblind players, and fixes it with one tap.

### 2.1 Where it lives
Bake Sketchbook → segmented tabs **Sketch · Palette · Debug · Colour**. The Colour tab holds the linter. It also runs quietly on every Bake and adds a small badge ("1 colour warning") to the Bake result.

### 2.2 Compare Stage Preview
- Split stage: **Original** (left) vs simulated view (right), real V2-B units at 3×, team rings, hazard tiles.
- Segmented pill **Normal · Protan · Deutan · Tritan** (44 px tall). Normal shows Original on both sides; the others simulate the right pane.
- Optional: press-and-hold the right pane to flip it to Original (quick blink compare).

### 2.3 Offline maths
1. Convert sRGB → linear RGB.
2. Linear RGB → LMS (Hunt–Pointer–Estévez, D65).
3. Project onto the dichromat plane (Viénot, Brettel & Mollon 1999) for protanopia, deuteranopia, tritanopia.
4. LMS → linear RGB → sRGB, clamped.
5. Compare colour pairs with **CIEDE2000 (ΔE00)** in CIELAB.

All steps are plain matrix maths on pixel buffers; runs in < 5 ms for a phone-size preview.

### 2.4 What gets checked
Pairs are taken from the project's declared semantic colours: ally team colour, enemy team colour, neutral, hazard tiles, floor tiles they sit on, move-highlight, attack-highlight, HP bar colours.

| Verdict | Rule |
|---|---|
| ✓ Pass | ΔE00 ≥ 20 in Normal and all 3 simulations |
| ⚠ Warn | ΔE00 < 20 in any simulation (mockup: Ally Green vs Enemy Red = **ΔE00 7.1 under Deuteranopia**) |
| Shape-cue relief | If the pair also differs by a shape/pattern cue (ring shape, stripes, icon), the card says so and the warning drops one level, but never to silent |

Measured examples used in the mockup:
- Ally Green #3EAA4E vs Enemy Red #CC343A → Normal 70.6 · Protan 22.3 · **Deutan 7.1** · Tritan 53.0 → warn.
- Safe Cyan-Blue #1F6FD6 vs Amber #F09618 → 57.8 · 70.4 · 75.5 · 52.6 → pass.
- Hazard Orange #E27626 vs Stone floor → 25.5 · 21.6 · 24.1 · 22.9 → pass (lowest 21.5/21.6 Protan).
- Hazard Orange vs Grass → Protan 5.9 → would warn; fix = move hazard to a stone pad or add the striped pattern + darker rim.

### 2.5 Linter cards
- **Warning card** (amber): title names the pair and the mode, one plain-language line, then a **Now vs Safe** swatch compare (swatches shown *as that mode sees them*, with ΔE00). Big **Fix with Safe Swatch** button (46 px).
- **Pass badge** (green): "Hazard vs Stone Floor passes all 3 modes", lowest ΔE and mode, thumbnail.
- Fix applies only to the semantic team/hazard colour slots (rings, banners, pips), never repaints the sprite art itself. Undo chip appears for 6 s.

### 2.6 Safe Swatch library (verified in all 3 modes)
| Pair (ally vs enemy) | Normal | Protan | Deutan | Tritan |
|---|---|---|---|---|
| Cyan-Blue #1F6FD6 vs Amber #F09618 | 57.8 | 70.4 | 75.5 | 52.6 |
| Violet #6A3FD1 vs Gold #F2C230 | 76.6 | 82.2 | 81.8 | 49.3 |
| Ink Navy #1D2B53 vs Ivory #F4EFE2 | 74.7 | 75.3 | 76.9 | 73.0 |

Shape cues travel with colour: allies = ◆ diamond ring + shield pip; enemies = notched ring + blade pip, so teams read even in greyscale.

### 2.7 360×800
Split panes shrink proportionally (≈ 152 px wide). Cards keep full width; the Fix button stays 46 px.

---

## 3. Pillar 3 — Dyslexia-Friendly & Readable Dialogue Controls

### 3.1 Live dialogue preview (top)
- In-game scene with the **dark-gold RPG dialogue box** (obsidian fill, gold rim, diamond corner studs), gold nameplate top-left.
- **Speaker bust:** locked 32×32 Nearest-Neighbor bust, 4× → 128×128 inside a 136×136 gold frame. Crisp pixels, no smoothing.
- **Body text:** cream #FBF1D6 on obsidian ≈ **17:1 contrast**. Dyslexia-Wide = Atkinson Hyperlegible with letter-spacing 0.035em, word-spacing 0.08em, line-height 1.5–1.6.
- **SFX Caption pill** anchored to the top-right edge of the dialogue box: "[⚡ CLASH · SHARP STEEL]". In battle HUD the same pill docks top-centre under the turn banner.
- Footer shows current preset ("DYSLEXIA-WIDE · 1.5× · INSTANT") and the advance arrow.
- Every change in the sheet updates this preview immediately.

### 3.2 Readable Dialogue & Comfort sheet (bottom, no scroll)
| Control | Type | Options |
|---|---|---|
| Font style | segmented pill | Pixel · Clear Sans · **Dyslexia-Wide** |
| Line spacing | − / + stepper | 1.2× / 1.5× / 1.8× |
| Text size | − / + stepper | S · M · L (16 / 18 / 21 px body) |
| Text reveal | segmented pill | Normal · Fast · Instant |
| Reduced Flash | toggle | On/Off (see 3.3) |
| SFX Captions | toggle | On/Off (see 3.4) |

Fonts are bundled: Pixelify Sans (Pixel), Atkinson Hyperlegible (Clear Sans and Dyslexia-Wide with wider spacing). No font downloads.

If L text + 1.8× spacing would overflow the box, the box grows upward to a max of 3 extra lines, then paginates with the advance arrow; text never shrinks below the chosen size.

### 3.3 Reduced Flash / Hit-Flash → Wave 3 VFX mapping
Wave 3 locks hits to: 2–3 frame anticipation → **2-frame white/ink-invert silhouette flash** → 2–4 frame hit-stop with 1 px micro-shiver → follow-through, plus directional camera kick and optional 1-frame dark crit vignette.

When Reduced Flash is On:
| Wave 3 element | Reduced-Flash behaviour |
|---|---|
| 2-frame white/invert hit-flash | Replaced by a **soft rim-pulse**: 2 px rim in the hit colour, alpha 0 → 0.6 → 0 over 6 frames, no inversion, no full-white fill |
| Hit-stop + micro-shiver | Kept (timing carries the impact), shiver reduced to 0 px if screen-shake is also off |
| Camera kick | Off |
| Crit dark vignette | Off |
| Stepped additive bloom | Halo alpha capped at 0.2 |
| 3-plane ground FX_LIGHT pool | Kept, brightness capped at 70% |
| Screen flashes > 3 per second | Never allowed regardless of setting (hard safety cap) |

Impact readability is preserved by hit-stop, sprite-sampled sparks and the damage number.

### 3.4 Visual SFX Captions
- Short bracketed labels with an icon: [⚡ CLASH], [🔥 WHOOSH], [🛡 BLOCK], [✦ HEAL], [☠ KO].
- Shown for 1.2 s, max 2 stacked, never covering the speaker bust or body text.
- Creators can rename captions per sound in the sound slot (plain text field); defaults are auto-assigned from the sound's category.

### 3.5 Novelist & Translator hook strip
A dashed-lavender strip at the bottom of the sheet: **Storyteller · Tone · Glossary · Language**. It is the plug-in point for Behaviour Librarian's offline helpers:
- **Storyteller:** scene beats / read-aloud order hints for writers.
- **Tone:** voice and mood tags per dialogue line.
- **Glossary:** names and invented terms with pronunciation/meaning notes.
- **Language:** offline language switcher for project text.

Contract: each hook opens its own sheet owned by the story side; the comfort settings (font, spacing, size, reveal) apply to whatever text those helpers show. Accessibility never depends on the story helpers being installed; if absent, the strip is hidden.

### 3.6 360×800
Preview box keeps the 128×128 bust; body text column narrows by 30 px (≈ 3–4 fewer characters per line). Sheet rows keep 44 px controls; row label column narrows from 92 to 80 px.

---

## 4. Implementation slices (each ≤ 350 target / 400 hard cap lines)

| Slice | Scope | Depends on |
|---|---|---|
| A1 · Comfort settings store | Device-level settings object, defaults, Kids' mode defaults, migration | — |
| A2 · Thumb-play layouts | Right/Left/Two-Hand layouts, reach mirroring, ACT context labels, long-press cancel | A1 |
| A3 · A11y quick drawer | In-game drawer chip + sheet hosting comfort controls | A1, A2 |
| A4 · CVD simulation + ΔE | Linear RGB/LMS matrices, 3 simulations, CIEDE2000, unit tests against known values | — |
| A5 · Colour linter UI | Colour tab, split preview, mode pill, warning/pass cards, Safe Swatch fix + undo | A4 |
| A6 · Readable dialogue | Font switch, spacing/size steppers, reveal speeds, box growth/pagination | A1 |
| A7 · Reduced Flash mapping | Wave 3 hit-flash → rim-pulse, shake/vignette/bloom caps, flash-rate safety cap | A1, Wave 3 VFX |
| A8 · SFX captions + novelist hooks | Caption pills + creator caption names; hook strip + story-side sheet contract | A6 |

---

## 5. Done-when (visual)
- All three screens render at 390×844 and 360×800 with no overlap, no clipped text, no scrolling.
- Every control ≥ 44×44 px.
- Dialogue bust is the locked 32×32 asset at integer 4× with pixelated scaling.
- Linter numbers on screen match the offline CIEDE2000 computation.
- Play/preview shows the game's own HUD, not editor chrome.
