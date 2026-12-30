# TileEngine Bake Sketchbook — Vision, Purpose & Playtest Direction

## 1. What the Bake Sketchbook Is For
The **Bake Sketchbook** is TileEngine's live visual workbench for creating, previewing, and remixing native pixel-art assets—buildings, props, characters, and effects—directly on the engine's own `art-recipe` renderer (`src/art/recipe-bake.ts` + `palette.json`).

Instead of guessing coordinates in the dark or building throwaway Python prototypes that have to be ported later, whatever looks good in the Bake Sketchbook **already runs on the real engine** and ports **1:1 pixel-for-pixel** straight into the live Maker and exported games.

- **100% offline:** Never calls an external AI service. You (or any creator) art-direct visually while outside AI models or humans write and tweak declarative recipe data.
- **Dev-first, creator-ready:** Starts as our internal visual art bench, designed from day one on the same clean studio-sheet shell so a kid-friendly creator version can join the Maker later without a UI rewrite.

---

## 2. The Core Experience
1. **Live Redraw Canvas:** Editing a declarative recipe updates immediately at native pixel resolution with crisp nearest-neighbour zoom (`1×`, `2×`, `4×`) and optional tile-grid and foot-anchor overlays.
2. **In-Scene Phone Preview (390×844):** Places the asset right inside a real **Fantasy** or **Neon** stage slice (with Day / Night + stepped-glow toggle) at TileEngine's wider default camera framing—so you judge every prop, building, or character *in the world*, never on an empty void.
3. **Palette Lock:** Uses the engine's approved 37-ramp palette (`palette.json` + Fantasy/Neon ramps) so every asset automatically feels like it belongs in the same game.
4. **Variant Grid (`2×2` / `3×3`):** Renders seed and parameter tweaks side-by-side so art direction stays fast and visual (*"keep #3, warm up the roof"*).
5. **AI-Readable Auto Checks + Headless CLI:** Runs deterministic checks (bounds, palette lock, silhouette, contrast, draw budget, strict declarative schema) and outputs `1x.png`, `3x.png`, `in-scene-390x844.png`, `variants.png`, and `checks.json` so outside AI tools can catch broken pixels before you ever look at them.

---

## 3. The LEGO Parts Kit (High-Quality Art for Every Model & Creator)
Drawing detailed shingles, stone courses, plank doors, and flower boxes from raw rectangles is hard—weaker AI models and younger creators both struggle when forced to invent every pixel from scratch.

The Bake Sketchbook solves this with a **Growing Parts Library** built like a LEGO kit:
- **Split hero assets into named reusable parts:**
  - **Bodies / Walls:** plaster cottage wall, stone tower, timber barn, neon storefront
  - **Roofs:** slate shingle gable, mossy terracotta roof, windmill cap, shop awning
  - **Doors & Windows:** single timber door, double barn doors, flower-box window, shuttered window, loft window
  - **Details & Trim:** stone chimney, windmill blades, hay bale, moss vines, hanging sign, AC unit
- **Snap, mix, match, and recolour:** Instead of inventing pixel math from scratch, a weaker AI (or a kid in the Maker) picks reusable parts, snaps them to named anchor slots (`roof`, `door`, `win_left`, `win_right`, `chimney`), and swaps palette ramps (`roof_red` vs `roof_slate`, `wall` vs `stone`).
- **Two-tier creative loop:** Strong frontier models (and our studio) craft *new* high-detail parts; once approved into the Parts Library, *any* lightweight model—and any player—can remix endless cottage-grade buildings that match the engine's best art on the first try.

---

## 4. 1:1 Portability & Offline Share Codes (`TE-ART1-...`)
- **Strict, unambiguous `art-recipe` format:** Outside frontier AI models get a tight 1-page recipe spec so they never invent fields and every valid recipe renders 1:1 in TileEngine.
- **Self-contained offline share codes:** Export any recipe as raw canonical JSON *or* as a compact, checksummed **`TE-ART1-...`** share code (compressed base64url + CRC-32 + deterministic SHA-256 content fingerprint + optional outer creator credit). Paste either one back into the Sketchbook or Maker from Discord, YouTube, X, or a friend's phone—100% offline, 1:1 identical.

---

## 5. How It Fits Into the Sibling Tools Framework
The Bake Sketchbook is the visual backbone of TileEngine's **sibling tools family** (alongside **Effect Designer v4**, **Sprite Fitter**, and **Art Bake**):
- **Shared visual & data language:** One palette, one scale, one Day/Night stepped-glow look, and one declarative recipe + `TE-*` share-code pattern across props (`TE-ART1-...`), sprites (`TE-SPR1-...`), and future effects (`TE-FX1-...`).
- **Shared Full-Screen Studio Sheet shell (390×844):** Self-contained layout (top bar, live preview stage, compact tactile controls) so it works on desktop and phone now, plugs cleanly into the Toy-Box Maker shell later, and can stand alone inside a future TileEngine Art Suite.
- **Clean handoffs across the family:**
  - **Bake Sketchbook** iterates and previews buildings, props, LEGO parts, 24×28 characters, and effect frames in-scene.
  - **Sprite Fitter** brings uploaded outside sprite sheets into that exact same visual world.
  - **Effect Designer v4** layers Classic and Deluxe spells, glows, and beams right on top.

---

## 6. First Visual Targets & Playtest Feel
- **1:1 Visual Match Bar:** House, moss crate, barn/windmill parts, and the four signature ability effects (Static Beam, Magic Circle + Fire Wave, Ground-Slam Shockwave, Hologram Summon)—then ready for the **24×28 Character Base** and **Fantasy + Neon** starter packs.
- **What we want to feel in playtesting:**
  - Does previewing a prop or building *inside* a 390×844 Fantasy/Neon scene immediately tell you whether it belongs?
  - Can you assemble a brand-new, cottage-grade building in seconds just by swapping LEGO parts (roof, wall, door, windows, chimney) and palette ramps?
  - Does pasting an `art-recipe` JSON or `TE-ART1-...` code from outside drop into the scene 1:1 with zero friction?
