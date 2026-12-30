# 3-Wave Offline AI Art, Sprite Studio & VFX UX Upgrade Plan (CEO Locked)

**Date:** 2026-12-22 (CEO approved `t3207u`, via Chief Of Staff `ask-wl4vdp`)  
**Scope:** 100% offline, recipe/code-native (zero cloud APIs). Locked in before Hero Art / Item 4–5 begins.

---

## Wave 1 — Bake Sketchbook / Pre-Art UX
1. **4-Panel Visual Debug Overlay** (1 toggle in Bake Sketchbook & dev bake loop):
   - **Panel 1 — Pure Black Silhouette:** Verifies pose readability in 0.2s before detailing.
   - **Panel 2 — Greyscale Value Check:** Verifies 3-value shadow/mid/highlight contrast on grass/night stages.
   - **Panel 3 — 1× Phone-on-Stage beside 4× Zoom:** Live phone-size stage preview right next to 4× nearest-neighbor zoom so 1× pixel mush is caught immediately.
   - **Panel 4 — Onion-Skin + Foot-Anchor Crosshair:** Overlays adjacent frames + locked `footBaselineY` / `centerX` crosshair to catch 1 px cross-frame drift or floating feet.
2. **1-Tap "Roll 4 Variants" Mutation Strip:**
   - Mutates proportions, cloak flare, stride offset, or palette ramp around the current keep (`S1 / S3 / S4`-style) so a non-drawing creator art-directs visually with one tap instead of editing raw coordinates.

## Wave 2 — Sprites & Tiles Ergonomics
1. **Semantic Part-Anchor Recipes:** Author units & props by named sockets (`head`, `hat`, `torso`, `pelvis`, `frontLeg`, `backLeg`, `shoulderOrb`, `roof`, `door`) relative to locked `footBaselineY` and `centerX` — eliminating hip-disjoint walks and floating feet by construction.
2. **Mandatory Post-Bake Auto-Light, Tinted-Outline & Contact-Shadow Cohesion Pass:** Shared post-bake pass applying hue-shifted dark outlines (never muddy `#000` unless stylized ink), top-left key light + subtle rim highlight + grounded elliptical contact shadow, and 4-step ramp clamping to the active stage's palette.
3. **Seam-Aware Ground Micro-Variation:** Deterministic `(c, r)` ground-tile noise variants, soft dithered grass/road/water edge transitions, and overhanging foliage edges so grid seams disappear.

## Wave 3 — VFX, Combat Feel & Dialogue Portrait Polish
1. **Asymmetric Anime Timing + 2-Frame Hit-Flash + Hit-Stop Micro-Shiver:**
   - Lock signature hits to **2–3 frame anticipation coil → 2-frame white/ink-invert silhouette flash → 2–4 frame hit-stop freeze (with 1 px target micro-shiver) → snappy follow-through + long decaying tail**.
2. **Tapered Pixel-Band & Smear-Frame Primitives:**
   - First-class FX primitives for **3-band tapered smear crescents** (white-hot core → vivid mid → dark ink/colored outer rim) and **velocity-stretched spark streaks** (2–4 px streaks along velocity vector instead of round dots).
3. **3-Plane FX Stacking:**
   - Coordinate **(1) Ground plane** (scorch/sigil decal + stepped `FX_LIGHT` pool illuminating nearby tiles), **(2) Mid-air core** (slash/beam/ring), and **(3) Directional integer-pixel camera kick** (plus optional 1-frame dark focus vignette on Crits and foot dust puffs on dashes/landings).
4. **Sprite-Sampled Hit Sparks & KO Dissolve:**
   - Sample the target sprite's actual pixels for hit sparks and KO motes so hitting/defeating a unit sprays *its own* palette pixels.
5. **Stepped Integer-Pixel Additive Bloom:**
   - Replace soft Gaussian blur with **2–3 crisp integer-pixel concentric halo steps** (`alpha 0.35 → 0.15`) + additive white-hot core — stays razor-sharp at 4× nearest-neighbor and runs cheap on Android WebView.
6. **Socketed Clash & Chain Hooks:**
   - VFX recipes declare `anchor: caster | target | ground | beamMidpoint` + `onImpact` chain cues so Beam Clashes, 2-petal Electric Tripwires, and persistent barrier deflections compose cleanly from data.
7. **`cleanEdge`-Scaled Speaker Portraits in Dialogue Boxes (CEO Favourite):**
   - Scale enlarged dialogue-box speaker portraits using **`cleanEdge`** (crisp, non-jaggy pixel-art upscaling) so closeups of who's talking read sharp and expressive without stair-stepped jaggy edges or blurry bilinear smear.

---

## CEO Addendum — Closing the v1→v8 Gap (2026-12-22)
1. **Offline Reference Underlay & Palette Extractor (Wave 1):** Drop any concept/reference photo into Bake Sketchbook to auto-extract its top 4–6 color ramps and render a faint `24×28` downscaled silhouette guide underneath the pixel grid.
2. **Battle-Tested `24×28` Master Body-Base Templates (Wave 2):** Ship 3–4 proven chibi-hero skeletons (anchored on Arbiter V2-B's exact head height, eye row, shoulder width, and foot baseline) as reusable starting templates so every new unit starts at v6 instead of a blank grid.
3. **Strict `1×` Face-and-Weapon Readability Gate (Wave 1 QA):** Reject any candidate whose eyes collapse into a flat dark bar or whose weapon merges into its cloak at `1×` phone scale before presenting to the creator.
