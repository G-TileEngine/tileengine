# Arbiter Tactical Visual Style Bible

**Reference:** `arbiter-v2b-stun-dash-crit-combo.gif`: MC Arbiter V2-B + Ghost Kestrel vs Kurogane Ronin, 3-beat combo (Tripwire `STUNNED!` → 2-Tile Dash `BONUS! -95` → Turn-Back `CRIT! -148` KO). 35 frames, 512×476 output.
**Swatch sheet:** `arbiter-tactical-style-bible-sheet.png` (same folder).
**Locked:** 23 Dec 2026, after RaiKynn asked whether the front/font style, colours and cel-shading of this GIF were written down.

Every value below was read directly from the generator and the helper definitions it loads. Nothing is estimated. Source files (all in `spider-hybrid-preview/`):

| Role | File |
|---|---|
| Combo generator | `render_stun_dash_crit_combo.py` |
| Rainy courtyard stage, Arbiter combat sprites, blade palette | `render_arbiter_v2b_combat.py` |
| Arbiter base palette `PAL` | `render_arbiter_v2b_walk.py` |
| Kurogane Ronin palette + sprites | `render_arbiter_hit_enemy.py` |
| Ghost Kestrel palette + sprites | `render_kestrel_ghost_summon.py` |
| Tripwire beam, arcs, hazard tiles, colour constants | `render_kestrel_tripwire.py` |
| Dash afterimages, speed streak, chevrons, detonation | `render_arbiter_dash_slash.py` |
| 5×7 font origin, crit X-cut, vignette, ink flash helpers, dissolve motes | `render_arbiter_crit_ko.py` |
| Extra 5×7 glyphs + the `draw_px_text` actually used | `render_arbiter_counter_attack.py` |

**Canvas facts.** Logical stage is `128×108` px, scaled **4× with `Image.NEAREST`** to 512×432, plus a 44 px title strip on top (output 512×476). Every translucent layer (glow, shadow, beam, afterimage, rain) is drawn on its own RGBA layer at logical size and merged with `Image.alpha_composite`, then the whole stage is scaled 4× nearest. That is why every glow edge is a hard pixel step.

**GIF note.** The saved GIF is palette-quantised (about 250 colours per frame), so a colour picked from the GIF can be 1–3 values off. Use the hex values in this bible, not eyedropper samples from the GIF.

---

## 1. Pixel Font & Typography

### Two different type styles are on screen
- **Title strip (above the stage):** normal TrueType **DejaVu Sans**. Title `MC Arbiter V2-B + Ghost Kestrel  vs  Kurogane Ronin` is DejaVu Sans **Bold 16 px**, colour `#F0F4FF`. Subtitle `Tactical Combo  •  Tripwire STUNNED!  >  …` is DejaVu Sans **11 px**, colour `#929EBE`. Strip background `#0B0E16`. This strip is preview labelling, not part of the in-game look.
- **In-stage combat text (`STUNNED!`, `BONUS!`, `CRIT!`, `-95`, `-148`):** a hand-made **5×7 bitmap pixel font**. This is the style to keep.

### 5×7 bitmap font spec
- Glyph cell **5 wide × 7 tall** native pixels, **1 px strokes**.
- Advance **6 native px per character** (5 px glyph + **1 px tracking**). Text width = `(len × 6 − 1) × s`.
- Drawn at integer scale `s`: each font pixel becomes an `s × s` block. No anti-aliasing anywhere.
- Text is upper-cased before lookup.
- Glyphs are shared across renderers: crit KO defined the base set, counter attack added `O U N E 2 4 6`, ghost summon added `S M`, tripwire added `D 5`, and the combo patches any missing/blank glyph from `0 3 7 9 B D 5`.

Glyphs used by the combo (as loaded at render time):
```
0 01110  1 00100  2 01110  3 11110  4 00010  5 11111  6 00110  7 11111  8 01110  9 01110
  10001    01100    10001    00001    00110    10000    01000    00001    10001    10001
  10011    00100    00001    00001    01010    11110    10000    00010    10001    10001
  10101    00100    00010    01110    10010    00001    11110    00100    01110    01111
  11001    00100    00100    00001    11111    00001    10001    01000    10001    00001
  10001    00100    01000    00001    00010    10001    10001    01000    10001    00001
  01110    01110    11111    11110    00010    01110    01110    01000    01110    01110

B 11110  C 01110  D 11110  E 11111  I 11111  K 10001  N 10001  O 01110  R 11110  S 01111  T 11111  U 10001  ! 00100  - 00000
  10001    10001    10001    10000    00100    10010    11001    10001    10001    10000    00100    10001    00100    00000
  10001    10000    10001    10000    00100    10100    11001    10001    10001    10000    00100    10001    00100    00000
  11110    10000    10001    11110    00100    11000    10101    10001    11110    01110    00100    10001    00100    11111
  10001    10000    10001    10000    00100    10100    10011    10001    10100    00001    00100    10001    00100    00000
  10001    10001    10001    10000    00100    10010    10011    10001    10010    00001    00100    10001    00000    00000
  11110    01110    11110    11111    11111    10001    10001    01110    10001    11110    00100    01110    00100    00000
```

### Outline and drop shadow (`draw_px_text`)
- **Outline:** for every lit font pixel, a block from `(px − s, py − s)` to `(px + 2s − 1, py + 2s − 1)` is filled first, which gives a **1 native-pixel outline on all 8 sides**. Default outline `(10, 11, 20)` `#0A0B14`.
- **Drop shadow (optional):** the same block shifted **+1 native px right and +1 down**, drawn before the outline.
- Then the fill colour is drawn on top.

### Callout styling in this GIF
| Element | Scale | Fill | Outline | Shadow | Notes |
|---|---|---|---|---|---|
| `STUNNED!` badge, first frame | ×3 | `#FFEC6E` (ELEC_Y) | `#143246` (20, 50, 70) | `#080910` (8, 9, 16) | pops in large |
| `STUNNED!` badge, after | ×2 | same | same | same | settles smaller |
| `BONUS!` tag | ×2 | `#FFEC6E`, blinks to `#FFF8C8` on odd frames when small | `#463208` (70, 50, 8) | none | stacked above the number |
| `CRIT!` tag | ×2 | `#FFE26E`, blinks to `#FFF4BE` on odd frames when small | `#5A280A` (90, 40, 10) | none | stacked above the number |
| `-95` / `-148`, big (first frames, offset > −6) | ×4 | `#FFFFFF` | default `#0A0B14` | `#781E14` (120, 30, 20) | white on impact |
| `-95` / `-148`, small (rising away) | ×3 | `#FFD65A` (255, 214, 90) | default `#0A0B14` | `#781E14` | turns gold as it floats up |

So damage numbers go **white → gold**, not white → red. The red appears only as the dark-red drop shadow `#781E14`.

### `STUNNED!` badge plate
- Outer plate: rounded rectangle, radius 4, fill `(10, 22, 34, 225)` `#0A1622` at 88 % opacity, **gold border `#F8CC48`, width 2**.
- Inner line: rounded rectangle, radius 2, inset 3 px, **cyan `#48F4FF` at alpha 200**. This is the cyan/gold double border.
- Padding: 8 px horizontal and 6 px vertical around the text (outer), 5 / 3 px (inner).
- Placement: right of the Ronin, level with his chest.
- `BONUS!` / `CRIT!` + number are **not** plated; they float as outlined pixel text in the open upper-right.

---

## 2. Shading: Hard-Band Pixel Cel-Shading

What gives the crisp anime-tactics look:

1. **Flat colour bands, no gradients.** Every sprite pixel is one palette entry placed by hand in a character grid. There are no blended or partial pixels: every sprite pixel is fully opaque or fully transparent.
2. **3–4 tones per material plus an outline.** Examples from the grids:
   - Arbiter kasa hat: outline `k`, mid `S`, light `s` (3 tones).
   - Arbiter trench coat: outline `k`, shade `T`, mid `t` (sometimes light `S`).
   - Arbiter trousers/boots: `d`, deep `D`, knee highlight `s`.
   - Ronin armour: outline `k`, shade `d`/`D`, mid `M`, highlight `m`.
3. **Light from above.** The lightest tone sits on upward-facing planes: the top of the kasa crown (`ssssssss` band on rows 3–4), the top edges of Kestrel's petals (ivory `w` tips), Ronin's helmet top (`m` highlights). Lower and inner planes drop to the shade tones (`T`, `D`). No soft pillow shading, no dithering.
4. **Tinted dark ink outlines, never black or grey.** Arbiter `#0E1018`, Ronin `#0C0E14`, Kestrel `#0A0C12`: all near-black blue-violets that sit in the same family as the midnight stage.
5. **Crisp accent pixels carry the character:** Arbiter cyan visor `#48F4FF` (with a white `#FFFFFF` glint pixel on wind-up/slash), ivory lapels `#ECEEF4`, vermilion obi `#E83842`, gold rivets `#F8CC48`.
6. **Grounded contact shadow.** Each unit gets a flat dark ellipse under its feet, `(6, 8, 14, 165)` `#06080E` at 65 % opacity, drawn on the floor layer. Arbiter and Ronin: ellipse y 65–71 on the stage. Kestrel: a smaller ellipse y 65–70 at alpha `150 − bob×14`, plus a cyan hover glow ellipse `#48F4FF` alpha 70 at y 66–70.
   - **Baseline fact:** in this GIF the combat sprites' lowest outline row is **row 25** of the 28-row canvas (Arbiter and Ronin), and they are pasted at stage y = 40, so the sole outline lands on stage y = 65, exactly where the shadow ellipse starts. The `footBaselineY = 26` anchor in the V2-B base contract belongs to the 4-direction walk base (`DOWN_IDLE` sole outline on row 26). Both are grounded; they just use different rows.
7. **Hit silhouettes are flat tints:** white `#FFFFFF`, cyan `(165, 250, 255)` `#A5FAFF`, gold `(255, 226, 140)` `#FFE28C`.

---

## 3. Exact Colour Palettes

### 3.1 Stage & rain atmosphere (neo-feudal rainy courtyard, 128×108)
| Part | Hex | RGB / alpha |
|---|---|---|
| Stage background / tile grout | `#101420` | (16, 20, 32) |
| Back wall | `#161A28` | (22, 26, 40) |
| Wall base line | `#0C0E16` | (12, 14, 22) |
| Shoji window fill | `#1C2436` | (28, 36, 54) |
| Shoji window outline | `#0E121C` | (14, 18, 28) |
| Shoji lattice bars | `#101622` | (16, 22, 34) |
| Gate fill | `#121622` | (18, 22, 34) |
| Gate outline | `#242C42` | (36, 44, 66) |
| Gate banner vermilion | `#C42A34` | (196, 42, 52) |
| Gate banner gold top line | `#F8CC48` | (248, 204, 72) |
| Gate cyan emblem outlines + centre gold dot | `#48F4FF`, `#F8CC48` | |
| Floor tile A (checker, (row+col) even) | `#181E2E` | (24, 30, 46) |
| Floor tile B (checker, odd) | `#1C2334` | (28, 35, 52) |
| Tile outline (grout) | `#101420` | (16, 20, 32) |
| Tile top-edge wet highlight | `#263046` | (38, 48, 70) |
| Wet puddle inset on middle row cols 1–3 | fill `#20283C`, outline `#2C3852` | (32, 40, 60), (44, 56, 82) |
| Front curb | `#121622` | (18, 22, 34) |
| Curb dashes | `#303C56` | (48, 60, 86) |
| Rain streak | `#96C3EB` @ alpha 65 | (150, 195, 235, 65) |

**Rain rule:** 20 streaks, each a diagonal line from `(x, y)` to `(x − 1, y + 4)` (1 px left over 4 px down). Position `x = (k·29 + frame·6) mod 128`, `y = (k·19 + frame·13) mod 108`. Rain is drawn **after** the VFX layer and is **hidden on the 90 ms ink-flash frame**.

### 3.2 Lanterns & stepped light halos
| Part | Hex | RGB / alpha |
|---|---|---|
| Lantern body vermilion | `#E84038` | (232, 64, 56) |
| Lantern outline | `#70181C` | (112, 24, 28) |
| Lantern core amber | `#FFC260` | (255, 194, 96) |
| Lantern caps | `#24202A` | (36, 32, 42) |
| Lantern outer halo (vermilion) | `#E8483A` @ 38 | (232, 72, 58, 38), ellipse box (lx−14, 14)–(lx+14, 40) |
| Lantern inner halo (amber) | `#FFBE60` @ 42 | (255, 190, 96, 42), ellipse box (lx−7, 10)–(lx+7, 26) |
| Gate cyan glow | `#48F4FF` @ 34 | ellipse (46, 16)–(82, 44) |
| Floor puddle reflection, cyan (left) | `#48F4FF` @ 22 | ellipse (14, 68)–(46, 84) |
| Floor puddle reflection, red (right) | `#E8443C` @ 20 | (232, 68, 60, 20), ellipse (78, 70)–(110, 86) |

Lanterns sit at lx = 32 and 94.

**Stepped, not blurred.** These are hard-edged filled ellipses at very low alpha, rasterised on the 128×108 logical grid and then scaled 4× nearest. The result is 2–3 flat tone bands with stair-stepped edges. Sampled result colours on the baked stage: lantern halo bands `#3A2935`, `#3C3531`, `#413D3D`, `#35212B`; gate cyan glow `#1E3B4A`, `#223F4F`; cyan puddle `#203546`, `#1C3040`; red puddle `#2C2635`, `#28212F`. A Gaussian blur would smear those steps into a soft haze and break the pixel grid.

Other stepped glow bands used in combat:
- **Electric tripwire beam:** outer halo band width 5, `#48F4FF` alpha 90 / 70 / 45 by strength 3 / 2 / 1; 1 px ink edges `#080910` alpha 170 at ±2 px; core band width 3 `#48F4FF` alpha 220 / 180 / 120; centre line width 1 white `#FFFFFF` (strength ≥ 2) or `#AAFCFF` alpha 240; gold crackle branches `#F8CC48` alpha 235 with `#FFEC6E` alpha 200 tips.
- **Lightning arcs around the Ronin:** width 3 `#48F4FF` alpha 120, core width 1 white or gold.
- **Bonus / crit floor glow:** `#48F4FF` alpha 80 (bonus), and crit ellipse `#48F4FF` alpha 70 plus inner `#FFD65A` alpha 60.
- **Summon-style pillar (Kestrel summon helper, same family):** nested bands `#48F4FF` 45 → `#48F4FF` 95 → `#AAFCFF` 170 → white 245.

### 3.3 Cast ramps

**MC Arbiter V2-B** (`PAL` + combat blade colours)
| Key | Hex | Use |
|---|---|---|
| `k` | `#0E1018` | tinted outline |
| `s` | `#4E5A72` | slate highlight |
| `S` | `#30384C` | slate mid |
| `t` | `#384054` | trench mid |
| `T` | `#262C3C` | trench shade |
| `d` | `#1C2130` | dark trousers / boots |
| `D` | `#141824` | deep inner shade |
| `w` | `#ECEEF4` | ivory lapel / trim |
| `W` | `#B8C0D0` | shaded ivory |
| `r` | `#E83842` | vermilion obi / scarf |
| `R` | `#9E1C26` | dark vermilion |
| `c` | `#48F4FF` | cyan visor |
| `g` | `#F8CC48` | gold rivets / obi clasp / hilt |
| `h` | `#D2AE92` | skin |
| `b` | `#C4D4E8` | blade steel bright |
| `B` | `#7686A0` | blade steel mid |
| `e` | `#76FCFF` | cyan mono-edge bright |
| `E` | `#24B2D2` | cyan mono-edge deep |
| `f` | `#FFFFFF` | white flash / visor glint |

**Ghost Kestrel** (palette `K`)
| Key | Hex | Use |
|---|---|---|
| `k` | `#0A0C12` | outline |
| `O` | `#282E3E` | gunmetal / obsidian shell mid |
| `L` | `#465066` | shell light |
| `l` | `#68748E` | shell highlight |
| `w` | `#ECEEF4` | ivory petal tips / corner pips |
| `c` | `#48F4FF` | cyan optic core |
| `e` | `#AAFCFF` | white-cyan optic highlight |
| `g` | `#F8CC48` | gold inner trim |
| `r` | `#E83842` | vermilion spirit tag |
| defined, not used on these sprites | `o #181B26`, `W #B8C0D0`, `v #8C96AA`, `E #1E96BE`, `G #B08428`, `R #9E1C26` | reserved ramp stops |

**Kurogane Ronin (House I)** (`RPAL`)
| Key | Hex | Use |
|---|---|---|
| `k` | `#0C0E14` | outline |
| `m` | `#4C5262` | gunmetal highlight |
| `M` | `#2E3240` | gunmetal armour mid |
| `d` | `#1A1C26` | dark under-suit |
| `D` | `#12141C` | deep shade |
| `a` | `#FF762C` | amber-orange visor |
| `A` | `#D23824` | crimson visor edge / House I trim |
| `b` | `#DAAE48` | brass kabuto crest & pauldrons |
| `B` | `#926C2A` | dark brass |
| `r` | `#B22430` | crimson sash |
| `R` | `#74141E` | dark crimson |
| `s` | `#BCCADE` | blade steel |
| `h` | `#C4A086` | skin (defined, not visible in these poses) |

### 3.4 VFX & combat readability
| Effect | Values |
|---|---|
| Core constants | CYAN `#48F4FF`, CYAN_HI `#AAFCFF`, GOLD `#F8CC48`, ELEC_Y `#FFEC6E`, AMBER `#FFB840`, INK `#080910`, WHITE `#FFFFFF` |
| Crit gold / vermilion sparks | gold `#FFD65A`, vermilion `#FF543C` |
| Dash afterimage ghosts | Arbiter silhouette tinted `#48F4FF`, alpha per ghost 45–130 |
| Dash speed streak | outer lines `#2CC8F0` alpha 120×strength, main `#76FCFF` 235, secondary `#48F4FF` 200, white-hot core `#FFFFFF` 255 |
| Dash path chevrons | `#76FCFF` alpha 215, pulse `#D2FEFF` |
| Delayed iaido cut (bonus) | edges `#2CC8F0` 150, `#76FCFF` 245, `#48F4FF` 235, centre white; fade phase `#D2FCFF` 220; end stars white + gold |
| Detonation sparks | gold `#F8CC48`, white, cyan `#48F4FF`, `#76FCFF`, ember `#FFA048` |
| Crit X-cut | main diagonal white core + `#76FCFF` edge; cross cut white core + gold `#FFD65A` edge; 1 px ink rim `#0A081E` on the flash frame; fade phase adds gold `#FFE28C` + vermilion `#FF543C` |
| Crit sparks | gold `#FFD65A`, cyan `#48F4FF`, vermilion `#FF543C`, white; alpha 255 → 235 → 190 → 120 |
| Stun orbit sparks | `#FFEC6E` / `#AAFCFF` pixels with white tips alpha 200; gold `#F8CC48` 240 ticks |
| Sheath click / charge glint | gold `#FFDE6E`, `#FFE282`, `#FFEC96`, `#F8CC48` stars with white cores and cyan `#48F4FF` / `#76FCFF` flecks |
| KO dissolve motes | `#76FCFF`, `#48F4FF`, `#FFAA46`, `#FFD65A`, `#FF603C`; alpha `255 − step·38 − rand(0..30)` |
| **Ink flash** (90 ms crit frame) | full-stage overlay `(12, 10, 36, 225)` `#0C0A24` at 88 % |
| **Charge vignette** | `(4, 5, 12)` `#04050C`, strength 120 then 175; clear window around (60, 56), radii 30 / 26, falloff from r 0.55 to 1.45 |
| Ally tile outline | `#48F4FF` alpha 70–110 |
| Dash start / destination tiles | fill `#48F4FF` 34–62, outline `#48F4FF` 220 or `#BEFCFF` 255 on pulse, inner `#76FCFF` |
| Target (Ronin) tile | fill `#E83842` 52–78, outline `#E83842` 220 / `#FF6064` 255 pulse / `#FF6E6E` 240 |
| Hazard tripwire tiles | fill `#48F4FF` at 48 × pulse, outline `#48F4FF` at 200 × pulse, gold corner brackets `#F8CC48` at 220 × pulse, arm 4 px; pulse 0.45 / 0.75 / 1.0 |
| Hazard crackle | 7 points, gold `#F8CC48` (40 %) or `#AAFCFF` alpha 220, with `#48F4FF` 140 below |

### 3.5 HUD / HP bars
| Bar | Values |
|---|---|
| Bar plate (both) | rounded rect radius 3, fill `(12, 15, 24, 225)` `#0C0F18` |
| Ronin elite bar outline | gold `(214, 170, 70)` `#D6AA46` |
| Ronin HP fill | `#E83842`, top highlight line `#FF8288` |
| Chip-drain tail | cream `(255, 240, 200)` `#FFF0C8`, shown where tail > hp |
| Elite notches | 3 lines `(12, 15, 24, 170)` at quarters; bar 84×10 |
| Kestrel ally bar | outline `(48, 120, 140)` `#30788C`, fill `#38D6DE`, top line `#AAFCFF`; 52×8 |

---

## 4. "Keep This Look" Rules for Creators & AI Authors

1. **Midnight base, three neon accents.** Build stages from dark indigo/slate (`#101420`–`#1C2334`) and use only cyan `#48F4FF`, gold `#F8CC48` and vermilion `#E83842` (plus white) as bright accents.
2. **Hard-band cel-shading only.** 3–4 flat tones per material, lightest on top-facing planes. No gradients, no pillow shading, no dithering, no anti-aliasing.
3. **Tinted ink outlines.** Outline every sprite with its own near-black blue (`#0E1018`, `#0C0E14`, `#0A0C12`), never pure black or grey.
4. **Integer nearest-neighbour scaling.** Author at logical pixel size and scale 2×/3×/4× with nearest-neighbour. Never smooth-scale pixel art or pixel text.
5. **Stepped light, not blur.** Make glows from 2–3 hard-edged bands or low-alpha filled ellipses on the logical grid. No Gaussian blur or soft bloom.
6. **In-game combat text is the 5×7 pixel font** with a 1 px outline (and optional 1 px down-right shadow). `STUNNED!` sits on a `#0A1622` plate with gold outer + cyan inner border. Damage numbers are white on impact, gold as they rise, with a dark-red shadow.
7. **Ground every unit** with a flat dark contact ellipse `(6, 8, 14)` at ~65 % opacity directly under the sole outline.
8. **Readable hits:** flat white/cyan/gold hit silhouettes, white-hot cores inside cyan or gold edges, a 90 ms dark ink flash `#0C0A24` on crits, and HP bars with a cream chip-drain tail so damage is visible.
