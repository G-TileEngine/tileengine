# TileEngine Milestone 1.5 — Two-Tier Asset Production Workflow (1,000+ Assets)

## 1. Core Strategy: Craft Once, Multiply Everywhere
Hand-authoring 1,000+ assets one by one burns tokens and drifts in style. Instead, Milestone 1.5 splits production into **~30–50 high-craft Tier 1 Hero Anchors** (~5% of asset count, 90% of visual identity) and **~950+ Tier 2 Scaled Assets** produced through reusable LEGO parts, palette/biome swaps, guided batch recipes, and automated pre-filtering.

Every asset is authored directly on TileEngine's real declarative recipe renderer (`src/art/recipe-bake.ts` + `palette.json`) — zero throwaway prototypes and zero Python-to-TypeScript rewrite tax.

---

## 2. Tier 1 — Heroes, Biomes & New Archetypes (~30–50 Key Pieces)
**Goal:** Lock silhouette, proportion, door/character scale, lighting angle, and mood for each biome and building archetype.

**5-Step Hero Loop:**
1. **CEO Brief (1–2 lines):** Theme, role, and mood (e.g., *"cozy fantasy apothecary with glowing window bottles"*).
2. **Grok Imagine Prompt:** Editor & UX Designer writes a tight prompt targeting a clear top-down 2.5D three-quarter silhouette and strong shapes (avoiding noisy micro-detail).
3. **CEO Pick:** CEO picks the closest image strictly as a **silhouette, proportion, and mood reference** — never pixel-traced or copied.
4. **Live Engine Translation (Bake Sketchbook):** Author the asset as `art-recipe` v1 JSON in **Bake Sketchbook** using the locked 37-ramp palette (`palette.json` + theme ramps), explicit `foot` anchor, and `shadow`. Judge it **in-scene at 390×844** (Day + Night/stepped-glow) beside the **24×28 Character Base** and existing village heroes.
5. **Extract LEGO Parts & Lock Style Bible:** Immediately split the approved hero into named reusable parts (wall, roof, door, window, chimney, awning, trim) with snap anchors (`roof`, `door`, `win_left`, `win_right`, `chimney`) and add them to the Growing Parts Library.

**Token Guardrail:** Cap Tier 1 at **30–50 heroes** and **<=2 revision rounds** per hero using Bake Sketchbook's `2×2` / `3×3` Variant Grid.

---

## 3. Tier 2 — Scaled Production (~950+ Props, Variants, Recolors & Biome Swaps)
**Goal:** Produce rich, cohesive packs rapidly using guided creative freedom anchored to locked Tier 1 hero sheets.

### Four Multiplication Lanes (Ordered Lowest → Highest Token Cost)
1. **Lane A — Palette & Biome Swaps (~300–400 assets, near-zero tokens):**
   - Deterministic ramp swaps (`roof_slate` / `roof_red` / `roof_wood`, `wall` / `stone`, Fantasy → Autumn / Snow / Haunted / Neon trim) and parameterized variants (`params` in `art-recipe` v1).
2. **Lane B — LEGO Composable Parts Kit (~250–350 assets, very low tokens):**
   - Lightweight/cheaper models (or batch generators) assemble new cottages, barns, shops, towers, and shrines by picking pre-baked Tier 1 parts, snapping them to named anchors, and swapping palette ramps. Zero raw pixel math — guarantees hero-grade quality even from weaker models.
3. **Lane C — Guided Batch Props (~200–250 assets, moderate tokens):**
   - One batch brief anchored to a locked Tier 1 hero sheet (e.g., *"25 tavern props matching the cottage hero sheet"*). Outside frontier models receive the **1-Page Frontier AI Spec** (`docs/maker/data/art-recipe-ai-spec.md`) so every output validates 1:1 on first paste with zero invented fields.
4. **Lane D — Modular Characters & External/AI Sheet Imports (~100+ assets, post-Item 6):**
   - Native cast built on the locked **24×28 Character Base** (head, hair, outfit, and gear swaps sharing baked walk cycles).
   - External or AI-generated sprite sheets run through **Sprite Fitter A** (one-tap *Fit to the village*, steady feet, whole-factor pixel density, optional village palette harmony) against the locked baked reference.

### Fast Review Loop — Auto-Filter + Contact Sheets
- **Zero-token automated pre-gate:** Bake Sketchbook's **Headless Render CLI** runs every batch recipe through deterministic `checks.json` (bounds, palette lock, silhouette fill, contrast, op/draw budget, strict schema). Broken recipes are auto-rejected or auto-retried before CEO ever sees them.
- **Batch contact sheets (20–25 assets per sheet):** Passing assets render onto one 3× contact sheet plus a 390×844 in-scene strip. CEO reviews in one fast pass:
  - **Keep** → promotes straight into the asset library & exports a `TE-*` share code.
  - **Tweak** → one-line note (*"#7 warmer roof, #14 taller door"*), fixed in the next mini-batch.
  - **Drop** → discarded immediately with zero sunk-cost polish.

---

## 4. How Upcoming Tools Connect
| Tool | Role in Milestone 1.5 Workflow |
|---|---|
| **Grok Imagine** | Tier 1 visual exploration only (silhouette, proportion, mood reference — no pixel tracing). |
| **Bake Sketchbook (Item 4)** | Live `art-recipe` redraw, 390×844 Fantasy/Neon Day/Night in-scene preview, `2×2`/`3×3` Variant Grid, deterministic `checks.json` gate, and Headless CLI contact-sheet generator. |
| **LEGO Parts Kit (Item 4 / `art-recipe` v2)** | Reusable walls, roofs, doors, windows, chimneys, and trim with snap anchors + ramp swaps so cheaper models and kids assemble hero-grade buildings. |
| **1-Page Frontier AI Spec + `TE-*` Share Codes (`CN-036`)** | Lets any frontier model output strict 1:1 recipes; packs approved assets into portable, checksummed offline codes (`TE-ART1-...`, `TE-SPR1-...`, `TE-FX1-...`) for Maker import and the M2 Recipe Store. |
| **24×28 Character Base (Item 5)** | Locked human scale anchor for every door/prop check plus modular character & walk-cycle variants. |
| **Sprite Fitter A (Post-Item 6)** | Fits external/AI-generated sprite sheets to the locked 24×28 baked cast (ground line, pixel density, whole-factor scale, shadow). |

---

## 5. Token Cost vs. Effectiveness Guardrails
- **Match model tier to task:** Frontier models craft Tier 1 heroes and new LEGO parts; fast/cheaper models + deterministic ramp/parameter matrices handle Tier 2 assemblies and swaps.
- **Automated gate before human eyes:** `checks.json` eliminates malformed JSON, off-palette colours, and clipped bounds before contact-sheet generation.
- **Batch review only for Tier 2:** ~30–50 individual Tier 1 hero sign-offs + ~40 contact sheets (~25 assets each) instead of 1,000 individual chats.
- **1:1 portable output:** Every approved asset ships as canonical recipe JSON + `TE-*` offline share code — directly usable in the Maker, exports, and the future Recipe Store.

---

## 6. Phased Execution (Aligned to Roadmap)
1. **Item 4 (Bake Sketchbook + `CN-036`):** Stand up Sketchbook, Headless CLI, `checks.json`, 1-Page Frontier AI Spec, and `TE-ART1-...` codes. Produce first **10–15 Tier 1 Fantasy & Neon heroes** and extract the starter **LEGO Parts Kit**.
2. **Items 5–6 (24×28 Base + Starter Packs):** Lock character scale & walk cycles; run first **6–10 Tier 2 contact-sheet batches** (~150–250 Fantasy + Neon props, buildings, and character variants).
3. **Post-Item 6 (Sprite Fitter A → M1.5 Scale-Up):** Open Lane D for external/AI sprite sheets; scale Tier 2 contact-sheet batches across remaining biomes (Dungeon, Tavern, Forest, Snow, Sci-Fi/Neon) to reach **1,000+ cohesive assets**.
