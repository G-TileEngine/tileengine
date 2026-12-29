# AI Blindfold Gauntlet — 12-Archetype Stress Test & Visual Fix Rules

Owner: Editor & UX Designer · Status: internal studio proof, nothing public without CEO SEND.
Proof sheets: `share/ai-blindfold-gauntlet/gauntlet-12-archetypes-sheet.png` (all 12), `share/ai-blindfold-gauntlet/gauntlet-12-archetypes-sheet-a.png` (1–6), `share/ai-blindfold-gauntlet/gauntlet-12-archetypes-sheet-b.png` (7–12), `share/ai-blindfold-gauntlet/gauntlet-busts-stress-sheet.png` (32×32 busts).
Individual renders: `share/ai-blindfold-gauntlet/sprites/fail_<name>.png` and `sprites/pass_<name>.png`; busts `sprites/bust32_<name>_{fail,pass}.png`.

## 0. What was tested

Every archetype was rendered twice, procedurally and 100% offline:

- **Blindfold Fail** — a plausible "naive AI" pass with no visual lint: flat base colours, pillow shading (a top-left→bottom-right lightness ramp with no hue shift), mid-grey or same-hue outlines, flat eye bars, props fused to the body, random speckle noise, side-view elevation on top-down tiles, single-tone VFX blobs, no contact shadow.
- **Fixed Pass** — the same subject built on the locked V2-B rules: `24×28` humanoid canvas (`footBaselineY=26`, `eyeRowY=7`, `centerX=12`) on `B1` Standard / `B2` Broad / `B3` Agile, deep tinted outline (`#14121f` family, never pure `#000000`), 2-px separated eyes, ≥1 px gap or value contrast between held items and body, clustered shading, grounded contact shadow, consistent top-down 3/4 foreshortening, 3-band VFX luminance.

Measured on the rendered PNGs (relative luminance 0–255):

| Signal | Blindfold fails | Fixed passes |
|---|---|---|
| Dark edge share (outer-edge px with luminance < 40) | 0.00–0.02 on all 12 fails | 0.71–1.00 on solid sprites (VFX exempt) |
| Orphan colour-speck share, pine / tavern / bridge | 0.163 / 0.149 / 0.114 | 0.090 / 0.043 / 0.032 |
| Eye band, humanoids (dark runs across face) | one run of 8 px | two runs of 2 px split by a face gap |
| VFX max luminance, fire / hit-spark | 162 / 220 | 250 / 255 |
| VFX hot-core share (luminance ≥ 235) | 0.000 / 0.000 | 0.063 / 0.080 |
| 4-connected pieces, rogue / skeleton | 3 / 2 (floating parts) | 1 / 1 |

## 1. Failure catalogue — all 12 archetypes

| # | Archetype | Blindfold Failure Mode | Root Cause | Fixed Rule |
|---|---|---|---|---|
| 1 | Knight (`24×28`, B2) | Sword and shield are the same grey as the armour and touch it, so they melt into the body; visor is one flat dark bar; pillow shading; no shadow. | Held items share the body's material and hue; no separation line; eyes drawn as a slot, not two eyes. | Blade is near-white steel with a 1-px gap from the arm; shield is blue with a gold rim; visor has 2 cyan eye glints split by a nose ridge; tinted ink outline; contact shadow. |
| 2 | Hooded Mage (`24×28`, B1) | Hood, face and robe are one purple mass; staff is the same purple and fused to the sleeve; flat eye bar. | No value break between hood, face and cloth; staff not given its own material. | Face is a dark recess under a darker hood rim, with 2 glowing cyan eyes; wooden staff + cyan orb held 1 px clear of the sleeve; gold trim stripe gives the robe a centre. |
| 3 | Dual-Blade Rogue (`24×28`, B3) | Both blades are the same grey as the arms and touch them, reading as long sleeves; blades break into floating pieces; flat eye bar; janky limbs. | Thin weapons drawn in body colour with no gap; diagonal strokes leave disconnected pixels. | Bright steel blades angled outward with a gap from the arms and gold guards; pale 2-px eyes over a dark mask; red scarf tail; every blade pixel connected along its length. |
| 4 | Slime (`24×24`) | Round pillow-shaded ball, gradient only; flat 1-px eye line; floats with no shadow. | Sphere shading stands in for form; creature has no base or weight. | Squashed droplet silhouette, clustered specular highlight top-left, darker gel base; 2 separated eyes + small smile; contact shadow. |
| 5 | Skeleton (`24×28`, B1) | Solid bone-white blob, no ribs or sockets; eyes one dark bar; rusty sword same value as bone and fused to it; grey outline. | Interior detail omitted; weapon not separated. | Dark rib gaps + spine, black sockets with red pin glow, teeth gaps; rusty sword held away from the ribs; dark tinted outline. |
| 6 | Boss Monster (`36×40`) | Pillow-shaded egg blob; stubby horns float off the head; flat eye bar; no limbs, so no "boss" read at 1×. | Silhouette built from one oval; appendages not joined to the mass. | Horns rooted into the skull, broad shoulders with clawed arms, yellow slit eyes with dark sockets, fanged maw, belt buckle, contact shadow. |
| 7 | Tavern (`48×40`, top-down 3/4) | Flat front elevation with a triangle roof and no depth; random speckle noise over roof and walls; windows and door muddy. | Side-view house icon; noise used instead of clustered texture. | Trapezoid roof plane with ridge cap and shingle rows in clusters; wall band below the eaves; timber frame; warm lit windows; chimney; contact shadow. |
| 8 | Pine Tree (`24×32`, top-down 3/4) | Smooth cone with random light/dark speckles; no tiers; no light side; muddy foliage. | Noise stands in for needles; no tier structure. | 3 stacked tiers, each lit on the left and dark on the right, with a dark underside and jagged tips; trunk; contact shadow; zero noise. |
| 9 | Stone Bridge (`32×24`, top-down 3/4) | Side elevation: flat deck strip, posts hanging below, water band — wrong perspective for a top-down map. | Draws the object as seen from the side. | Deck seen from above with planks and rails; water passing under; stone piers and banks; matches the map's 3/4 view. |
| 10 | Treasure Chest (`20×20`) | Pillow-shaded rounded box; weak lid/body seam; lock tiny; no bands, no highlight; floats. | Shading gradient instead of planes; hardware omitted. | Domed lid + body split by a dark seam; iron bands; gold lock plate; lit left / shaded right; contact shadow. |
| 11 | Fire Spell (`24×24`, peak frame) | Flat orange cone, uniform fill with a soft gradient; no hot core; no dark outer rim; unreadable as fire at 1×. | One hue, one value band. | 3-band luminance: white-hot core → yellow → orange mid → dark red outer rim; licking tips and side flames. |
| 12 | Hit-Spark (`24×24`, peak frame) | Soft orange circle blob; no spikes, no core, no direction; reads as a ball, not an impact. | Round shape, one tone. | Starburst spikes; white core → yellow → orange → dark red rim; longer velocity spikes show impact direction. |

### 32×32 Nearest-Neighbor dialogue busts

| Bust | Blindfold Failure Mode | Root Cause | Fixed Rule |
|---|---|---|---|
| Knight visor | Round helmet ball; visor one flat black bar; pillow shading; grey outline; no plume or pauldrons. | Head drawn as a circle; visor slot replaces eyes. | Plume breaks the silhouette; visor slit with 2 separated cyan eye glints + nose ridge; breath holes; lit pauldrons; tinted ink outline. |
| Hooded mage | Hood and face merge into one purple mass; flat dark eye bar; no shadow under the hood. | No value break between hood and face. | Pointed hood; dark face recess framed by the hood rim; 2 glowing eyes, each 2×2 with a white catchlight; gold clasp; lit left fold. |
| Boss monster | Egg-shaped head; stubby horns detached from the skull; flat eye bar; mouth a dark slit. | Appendages floating; features reduced to bars. | Bone horns rooted into the skull with a highlight; brow ridge; yellow slit eyes in dark sockets; fanged maw; shoulder mass. |

## 2. Do This / Never This — for AI recipe authors

### 2.1 Humanoids (`24×28`, bases B1–B4)

| Do this | Never this |
|---|---|
| Start from the locked base (`B1` Standard, `B2` Broad, `B3` Agile, `B4` Side-Walk); keep feet on `footBaselineY=26`, centre on `centerX=12`. | Invent a new body proportion or let the feet float above or sink past the baseline. |
| Put eyes on `eyeRowY=7`: 2 px per eye, a face-coloured gap of ≥1 px between them, optional brow/shadow row above. | Draw one flat dark bar or visor slot across the face. |
| Give every held item its own material and value: ≥1 px gap or outline line, or a luminance gap of ≥0.18 from cloak/body along most of the shared border. | Draw a weapon, staff or shield in the same colour as the arm, cloak or robe it touches. |
| Use a deep tinted outline (dark hue of the sprite, e.g. `#14121f`, `#1a1622`), not pure black everywhere, and not mid-grey. | Use `#000000` on every edge, or a washed-out grey outline that dissolves into the fill. |
| Shade in clusters with a lit side (top-left) and a shadow side; add 1–2 accent colours (trim, buckle, plume). | Pillow-shade with a smooth lightness ramp, or leave flat single-colour fills. |
| Add a grounded contact shadow under the feet. | Leave the sprite floating on the stage. |
| Keep thin parts (blades, staffs, scarf tails) connected along their length. | Leave floating or broken pixel pieces detached from the body. |

### 2.2 Creatures & Bosses

| Do this | Never this |
|---|---|
| Build the silhouette from the creature's signature shapes: slime droplet with a flat base, skeleton ribs, boss horns + shoulders + claws. | Default to a circle, egg or blob with pillow shading. |
| Join horns, wings, tails and claws to the body mass with shared outline pixels. | Leave appendages floating 1+ px away from the body. |
| Give creatures readable eyes: two separated dark or glowing shapes, with catchlights where they glow. | Draw one horizontal eye line. |
| Use interior negative shapes (rib gaps, sockets, mouth) in a dark tint to describe anatomy. | Leave the interior a solid fill. |
| Bosses: make the silhouette wider at the shoulders than the head, with a clear head/torso/limb split. | Make a boss a scaled-up round body with no limbs. |
| Ground every creature with a contact shadow. | Let creatures hover with no shadow. |

### 2.3 Top-Down 3/4 Props & Architecture

| Do this | Never this |
|---|---|
| Show the top plane and the front face: roof as a trapezoid seen from above, wall band below the eaves. | Draw a flat front elevation (triangle roof on a box) for a top-down map. |
| Cluster texture: shingle rows, plank lines, stone blocks, pine tiers with lit left / dark underside. | Scatter random light/dark speckles as "texture". |
| Keep one light direction (top-left) across roof, walls and props. | Mix light directions or use a centred gradient. |
| Bridges: deck from above, rails, water passing under, visible piers/banks. | Draw a side-view arch bridge on a top-down tile. |
| Small props (chest): separate lid and body with a dark seam, add hardware (bands, lock) at ≥2 px. | Make a rounded pillow box with a 1-px lock dot. |
| Use a dark tinted outline and a contact shadow. | Use mid-tone outlines or no grounding. |

### 2.4 VFX (fire spell, hit-spark)

| Do this | Never this |
|---|---|
| Use 3 luminance bands: pure/near-white hot core (luminance ≥ 235), saturated mid (yellow/orange), dark-tinted outer rim (dark red/purple). | Use one flat orange or yellow tone with a soft gradient. |
| Make the hot core a compact cluster of ≥4 px at the centre/base of the effect. | Leave the brightest pixel below ~230 luminance. |
| Shape the silhouette for the effect: licking flame tips and side flames; starburst spikes for impact. | Use a cone, circle or blob. |
| Add velocity/direction spikes or streaks so the motion reads. | Leave the effect directionless. |
| Keep VFX edges coloured (rim), no black outline. | Outline VFX in black or grey. |

### 2.5 32×32 Nearest-Neighbor Dialogue Busts

| Do this | Never this |
|---|---|
| Scale only by integer Nearest-Neighbor (1×, 3×, 6×); keep every pixel square. | Use bilinear/smooth scaling or half-pixel offsets. |
| Frame the face: helmet rim, hood rim, brow ridge, in a darker value than the surrounding cloth/metal. | Let headwear and face share one value. |
| Draw two separated eyes (2×2 each on busts), with catchlights for glowing eyes; split visor slits with a nose ridge. | Draw one flat eye/visor bar. |
| Break the head silhouette with signature features: plume, hood point, horns rooted into the skull. | Use a plain round head. |
| Show shoulders/collar at the bottom with lit and shaded sides; tinted ink outline. | End in a flat grey shoulder block. |

## 3. Proposed Visual-Lint Rules & Recipe Macros for DSK

These are proposals to add beside the existing `recipe-lint` v1 checks (`readability1x`, `footGap`, `floatIslands`, `outlineDoubles`, …). Like those, they should warn or gate Roll-4 keepers, never block save (Law 10). Thresholds come from the measured renders above and should be tuned on more samples.

| Proposed id | Applies to | Deterministic check | Proposed limit | Seen in gauntlet |
|---|---|---|---|---|
| `eyeBar` (extends `eyesMerged`) | humanoids, creatures with faces, busts | In the eye band (`eyeRowY` ±1, or face box on busts), find dark runs (luminance < 70). Fail if the longest dark run ≥ 5 px and no face-coloured gap splits it into two runs. | longest single dark run ≤ 4 px; ≥ 2 runs with ≥ 1 px gap | All 4 humanoid fails show one run of 8; passes show two runs of 2. Slime fail: one run of 10. |
| `heldItemSeparation` (extends `weaponMerged`) | roles `weapon`/`held` | Along the shared border between the held-item mask and body/cloak mask, share of border px that have an outline/gap px between them OR a luminance gap ≥ 0.18. | ≥ 0.60 (existing `READ_WEAPON_SEP_SHARE`) | Knight, mage, rogue, skeleton fails: held item same tone and touching. |
| `silhouetteNegativeSpace` | humanoids with held items, bosses | Build the pure-black silhouette; count background "notches" (transparent px inside the silhouette bbox that touch the outside and sit between two silhouette masses, e.g. arm vs weapon). | ≥ 1 notch or ≥ 1 px gap between held item and body | Fail silhouettes are solid lumps; pass silhouettes show blade/staff separated. |
| `outlineTint` | solid sprites (not VFX) | Share of outer-edge px that are pure black (`max(R,G,B) ≤ 8`) and share that are dark (luminance < 40). | pure-black share ≤ 0.10; dark share ≥ 0.60 | Fails: dark edge share 0.00–0.02. Passes: 0.71–1.00. |
| `footBaselineClamp` (extends `footGap`) | grounded sprites | Lowest solid (alpha ≥ 128) row vs `footBaselineY` (26 on `24×28`), ignoring the contact shadow (alpha < 255). | `footGapPx` 0 (warn if > 0 or < -1) | Pass outlines reach y=27 because the outline sits under the y=26 foot row; lint must measure the foot row, not the outline/shadow. |
| `orphanNoise` (extends `speckle`) | all solid sprites, esp. foliage/roofs | Opaque px whose colour matches none of its 4-neighbours, divided by opaque px. | warn > 0.10; fail-gate > 0.14 | Pine 0.163, tavern 0.149, bridge 0.114, rogue 0.157 fails vs ≤ 0.09 passes. Note: intentional jagged tips (pass pine 0.090) raise the count, so treat as warn. |
| `floatingParts` (existing `floatIslands`) | all solid sprites | 4-connected opaque components not touching the main mass. | 0 | Rogue fail 3 pieces, skeleton fail 2. |
| `vfxHotCore` | role `vfx` | Max luminance ≥ 235 AND hot-core share (luminance ≥ 235) between 0.03 and 0.20 AND core is one compact cluster near the effect centre. | see left | Fire fail max 162, spark fail max 220, hot share 0; passes max 250/255, hot share 0.063/0.080. |
| `vfxThreeBand` | role `vfx` | Luminance histogram must have ≥ 3 populated bands: dark rim (< 90), mid (120–234), hot (≥ 235); dark band share ≥ 0.15. | see left | Spark fail dark share 0.045; passes 0.248 / 0.331. |
| `vfxSpikeShape` | hit-spark | Silhouette convexity: opaque area / convex hull area ≤ 0.70 (spiky), and ≥ 5 outline direction changes. | see left | Spark fail is a convex blob; pass is a starburst. |
| `topDown34Ratio` | buildings/props tagged `topdown34` | Roof/top-plane rows ÷ front-face rows; the top plane must be a trapezoid/parallelogram whose top edge is narrower than its bottom edge, and a front-face band must exist below it. Fail if the roof is a triangle with its apex centred and no top plane. | top-plane rows ≥ 0.4 × front-face rows | Tavern fail: triangle roof, front elevation. |
| `foliageTiers` | trees | Count horizontal dark underside rows inside the foliage silhouette (rows where ≥ 60% of foliage px are the darkest foliage tone). | ≥ 2 tier undersides for pines | Pine fail: smooth cone; pass: 3 tiers. |
| `contactShadow` | grounded sprites/props | A translucent dark ellipse exists under the baseline, wider than the feet span. | present | All fails lack a shadow. |
| `pillowShade` | all solid sprites | Detect a smooth monotonic lightness ramp with near-constant hue across the mass (hue variance low, lightness gradient aligned to one diagonal). | warn when hue shift across ramp < 5° and ramp spans > 30% lightness | Every blindfold fail uses this ramp. |

### Proposed recipe macros (author-side helpers)

| Macro | What it does |
|---|---|
| `eyes_v2b` | Places 2-px eyes on `eyeRowY=7` at the base's `eyePixels`, adds an optional brow/shadow pixel above, refuses a single merged bar. |
| `held_item(side, material)` | Places a weapon/staff/shield on the arm socket with a 1-px gap or outline separator and checks value contrast against the touching body material. |
| `tint_outline(hue)` | Applies a deep tinted outline derived from the sprite's darkest material; blocks pure `#000000` except where explicitly requested. |
| `contact_shadow` | Adds the `shadow: "auto"` ellipse under the baseline. |
| `cluster_tiers(n)` | Builds pine/foliage tiers with lit left, dark right and dark underside rows; no random scatter. |
| `roof_34(width, rows)` | Builds a trapezoid roof plane + ridge + shingle rows in clusters, then a wall band below. |
| `vfx_three_band(core, mid, rim)` | Builds a VFX from white-hot core, saturated mid and dark-tinted rim, plus tips/spikes. |
| `bust32_face(kind)` | Lays out a `32×32` bust face recess, 2×2 eyes with catchlights, and signature silhouette features (plume, hood point, horns). |

## 4. Top failure modes uncovered

1. **Flat eye bar** — every blindfold humanoid, creature face and bust replaced two eyes with one dark bar.
2. **Held items merging into body/cloak** — same material and value, touching, no gap (knight, mage, rogue, skeleton).
3. **Pillow shading + mid-tone outlines** — smooth lightness ramps and grey/same-hue edges instead of clustered shading and deep tinted outlines.
4. **Blob silhouettes** — slime, boss and busts default to circles/eggs; appendages float off the mass.
5. **Noise as texture** — pine, tavern and bridge fails scatter random speckles instead of clustered shingles, tiers and planks.
6. **Wrong perspective** — tavern and bridge fails drawn as flat side elevations on top-down 3/4 maps.
7. **Unreadable VFX** — fire and hit-spark fails are single-tone orange blobs with no hot core, rim or direction.
8. **No grounding** — every fail lacks a contact shadow.
