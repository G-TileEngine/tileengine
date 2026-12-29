# 12-Archetype "AI Blindfold" Gauntlet: Visual-Lint & Recipe Macros Spec

## 0. Header, Scope & Compatibility Ruling

| Item | Value |
|---|---|
| Owner | Data & Save Format Keeper |
| Status | **LOCKED — Gauntlet Results, Tightened `recipe-lint` v1 & AI-Proof Macros** |
| UX reconciliation | §6 maps all 14 UX checks and 8 UX macros from `ai-blindfold-fix-rules.md` to canonical ids, tiers and thresholds |
| Aligned contracts | `art-recipe-v2-data-contract.md` (locked `art-recipe` v2, sha256 `e27ebfc2…`); `art-recipe-v2-bake-sketchbook-arch.md` (Engine Architect Waves 1–2); `src/art/palette.json` (38 ramps); `src/art/bases.ts` (`crate`) |
| Verification run | **24 / 24** strict `art-recipe` v2 schema passes; **12 / 12** naive AI-blindfold fixtures caught by tightened `recipe-lint` v1; **12 / 12** macro-hardened starter recipes passing at **100 / 100** Art Health (0 errors, 0 warnings) |

### Executive Compatibility Ruling

1. **Zero breaking changes to locked `art-recipe` v2 (`e27ebfc2…`).** Every one of the 12 hard archetypes—humanoids, non-humanoid creatures, oversized bosses, 3/4 buildings, trees, masonry arches, props, and emissive VFX—bakes cleanly and passes 100/100 Art Health strictly inside the locked v2 grammar, 12-value `role` enum, 38-ramp `src/art/palette.json`, and Law 13 budgets.
2. **Law 10 & hard-error invariants preserved.** All tightened `recipe-lint` v1 checks remain derived, ephemeral diagnostics (`warn` or `fail` Roll-4 gate only). Still **zero** new project hard errors (H1–H6 unchanged), **zero** change to `src/types/core-types.ts` or `tools/art-bake/body.ts`, and **100% offline deterministic** execution.
3. **Strict separation of fixes:**
   - **(a) Solved purely by AI-Proof Macros + tightened `recipe-lint` v1 (ships in Waves 1–2 with zero schema change):**
     - Floating shadows & foot-baseline drift (`footGap` + Macro M1)
     - 1× face/eye unreadability, merged visor bars, and low-ΔL glowing eyes (`readability1x` + Macro M2)
     - Weapon/cloak/armor contrast collapse (`readability1x` + `finish.selout` + Macro M3)
     - Asymmetric handedness cloning & 1-px `arbiter-v2b@1` `foot[0]=12` vs `canvas=11.5` mirror drift (`mirrorWeaponTrap` + Macro M4)
     - Uncarved solid silhouettes on skeletons, bridges, and chests (`fillRatio` upper bound `0.92` + `carve` Macro M5)
     - Painter-order occluded trim ops (`occludedOps`)
     - Flat single-tone sprites & flat foliage tiers (`contrastSpan` ΔL >= 0.28 + Macros M6–M7)
     - Canvas-edge outline clipping (`edgeClip`) and acute-triangle diagonal-only 1-px detached tips (tapered `capsule` rule in Macro M4)
     - Emissive VFX ground-shadow leaks (`vfxGroundShadow` + Macro M8)
   - **(b) Genuinely missing `art-recipe` v2.1 non-breaking addendum candidates (only items actually hit in the gauntlet; deferred until after Wave 2):**
     1. **Optional VFX metadata hint (`category?: "character" | "creature" | "prop" | "building" | "vfx"` or additive `role: "vfx"`):** In locked v2, the closed 12-value `role` enum has no VFX role, so `recipe-lint` v1 currently relies on caller/editor context to relax `floatIslands` (for intentional embers/sparks), suppress `footGap`, and enforce `vfxGroundShadow`. Adding an optional top-level `category?` field (or additive `"vfx"` role) in v2.1 makes lint self-contained from the recipe JSON alone.
     2. **Non-humanoid `bodyBase` catalog entries (e.g., `slime-24@1`, `boss-48@1`, `building-48@1`, `prop-24@1`):** Only humanoid bases (`arbiter-v2b@1`, `v2b-broad@1`, `v2b-agile@1`, `v2b-sidewalk@1`) ship in Wave 2. Non-humanoid archetypes work today by declaring inline `sockets`, but shipping 4 non-humanoid socket templates in v2.1 eliminates manual socket boilerplate for external AIs.
     3. **Optional radial/starburst SDF primitive (`{ kind: "star", c, rOuter, rInner, points, angleDeg? }`):** Building a crisp 4-point starburst in `hit-spark` consumed 5 SDF nodes (`union` + 4 `triangle` + 1 `circle`), and an 8-point burst approaches the `SDF_MAX_NODES = 16` cap. A single `star` primitive in v2.1 cuts VFX node counts by 5×.

---

## 1. 12-Archetype Stress-Test Matrix & Friction Log

Every row below reports **real measured numbers** from the deterministic Node.js `art-recipe` v2 evaluator, `opIndex` attribution buffer, and tightened `recipe-lint` v1 engine across all 24 recipes (12 naive AI-blindfold fixtures vs 12 macro-hardened starters).

### 1.1 Measured Gauntlet Matrix (Naive → Hardened)

| Archetype | Kind | Fill Ratio | Foot Gap (px) | Value Span ΔL | Islands | Eye ΔL | Weapon Sep | Score | Naive Lint Catches (All Schema-Valid v2!) |
|---|---|---|---|---|---|---|---|---|---|
| `knight` | character | 0.641 → **0.603** | 2 → **0** | 0.429 → **0.89** | 1 → **0** | 0.429 → **0.429** | 0 → **1** | 51 → **100** | `floatIslands`, `footGap`, `readability1x(faceTooSmall,eyesMerged,weaponMerged)` |
| `hooded-mage` | character | 0.734 → **0.736** | 0 → **0** | 0.828 → **0.858** | 0 → **0** | 0.153 → **0.858** | 0 → **1** | 75 → **100** | `readability1x(eyeTooSmall,eyeContrast,weaponMerged)` |
| `dual-blade-rogue` | character | 0.426 → **0.482** | -1 → **0** | 0.89 → **0.91** | 2 → **0** | 0.581 → **0.429** | — → **1** | 64 → **100** | `edgeClip`, `floatIslands`, `mirrorWeaponTrap` |
| `slime` | creature | 1 → **0.739** | 5 → **0** | 0.053 → **0.854** | 0 → **0** | 0 → **0.322** | — → **—** | 39 → **100** | `fillRatio`, `footGap`, `contrastSpan`, `readability1x(faceTooSmall,eyeTooSmall)` |
| `skeleton` | character | 0.729 → **0.461** | 1 → **0** | 0.82 → **0.82** | 1 → **0** | 0.82 → **0.748** | — → **1** | 51 → **100** | `floatIslands`, `footGap`, `readability1x(eyesMerged)` |
| `boss-monster` | creature | 0.404 → **0.521** | 4 → **0** | 0.819 → **0.851** | 3 → **0** | 0.819 → **0.819** | — → **1** | 39 → **100** | `edgeClip`, `floatIslands`, `footGap`, `readability1x(faceTooSmall,eyeTooSmall)` |
| `tavern` | building | 0.592 → **0.719** | 3 → **0** | 0.171 → **0.86** | 1 → **0** | — → **—** | — → **—** | 52 → **100** | `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` |
| `pine-tree` | prop | 0.382 → **0.444** | 4 → **0** | 0.049 → **0.49** | 1 → **0** | — → **—** | — → **—** | 52 → **100** | `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` |
| `stone-bridge` | building | 1 → **0.744** | 0 → **0** | 0 → **0.681** | 0 → **0** | — → **—** | — → **—** | 64 → **100** | `edgeClip`, `fillRatio`, `contrastSpan` |
| `treasure-chest` | prop | 1 → **0.854** | 4 → **0** | 0 → **0.785** | 0 → **0** | — → **—** | — → **—** | 52 → **100** | `fillRatio`, `footGap`, `occludedOps`, `contrastSpan` |
| `fire-spell` | vfx | 0.485 → **0.575** | 0 → **-1** | 0 → **0.713** | 0 → **3** | — → **—** | — → **—** | 64 → **100** | `edgeClip`, `vfxGroundShadow`, `contrastSpan` |
| `hit-spark` | vfx | 0.082 → **0.278** | -11 → **-9** | 0 → **0.713** | 0 → **4** | — → **—** | — → **—** | 52 → **100** | `edgeClip`, `fillRatio`, `vfxGroundShadow`, `contrastSpan` |

### 1.2 Observed Schema & Rasterization Friction Log

1. **Identifier case mismatch (high LLM error rate):** Locked v2 enforces strictly lowercase `materials` keys (`/^[a-z][a-z0-9_]{0,23}$/`) and lowercase op `id`s (`/^[a-z][a-z0-9_-]{0,31}$/`), while `sockets` allow camelCase/uppercase (`/^[a-z][A-Za-z0-9_]{0,31}$/`, e.g., `hand_R`, `headTop`). External AIs routinely write camelCase op ids (`scarfTail`, `dagger_R`) and material slots (`hoodDark`) and hit `recipeInvalid`. **Mitigation:** Prompt rules + Macros M1–M8 strictly enforce `snake_case` for all `id` and `materials` keys, reserving `_L`/`_R` uppercase suffixes exclusively for `sockets`.
2. **`tone` mutual-exclusion traps:**
   - On `shape` ops, setting `tone` or `shade` without explicitly writing `"light": "none"` fails `recipeInvalid` (`light conflicts with shade/tone`), because `shape.light` defaults to `"topLeft"`.
   - On `rect`/`ellipse` ops, setting `tone` requires `"shade": { "kind": "flat" }` with no `step` or `shade` key inside; pairing `tone` with `shade: { kind: "sphere" }` fails `recipeInvalid`.
3. **`arbiter-v2b@1` `foot[0] = 12` vs canvas center `11.5` mirror drift:** In `arbiter-v2b@1` (`24×28`), `foot` is `[12, 26]`, while `hand_L = [6, 12]`, `hand_R = [17, 12]`, `face = [9, 6, 6, 3]` (`x = 9..14`), and eyes sit at `x = 9, 10` and `13, 14`—all symmetric around `x = 11.5` (`(w - 1) / 2`), **not** `12`. Using `mirrorX: true` (default axis `"foot" = 12`) reflects `x = 17 → 7` (1 px off `hand_L = 6`) and `x = 9 → 15` (1 px off `14`). Using `mirrorX: { "axis": "canvas" }` maps `17 → 6` and `9 → 14` with 0-px drift.
4. **Acute `triangle` tips create 1-px diagonal-only islands:** On integer grids (discovered on `boss-monster` claws), sharp acute triangles can emit a tip pixel that is only 8-connected (diagonal) to the body, tripping 4-connected `floatIslands`. **Fix:** Use tapered `capsule` (`r` → `rb`, with `rb >= 1.0`) for claws, horns, and blades; reserve `triangle` for broad canopies, flame tongues, and radial spikes with base width >= 4 px.
5. **`READ_FACE_MIN_PX` area scaling on oversized bosses (`48×48`):** At `24×28`, `READ_FACE_MIN_PX = 12` px. Scaled to `48×48`, a naive `6×4` face (24 px) fails `faceTooSmall`. Hardened `48×48` bosses use a `rx: 7, ry: 5` face plate (~109 px) and `2×2` eye blocks (4 px each, 2-px gap) so faces read at 1× on phone screens.
6. **Built-in `base: "crate"` vs custom `treasure-chest`:** `src/art/bases.ts` `crate` base overrides the grid to `17×25` (tile 32) or `25×38` (tile 48) with hardcoded diagonal crate bracing. Authoring `treasure-chest` with v2 `rect` + domed `ellipse` lid + `iron` bands + `gold` clasp avoids fighting crate geometry and keeps `fillRatio = 0.854` (vs `1.000` boxy crate).
7. **Unbounded SDF `shape` ops on `48×48`+ canvases:** Omitting `bounds` evaluates every pixel of the canvas per leaf node. Adding explicit `bounds: [x, y, w, h]` cut `tavern` roof SDF evals from `2,304` to `800` (**65% reduction**) and kept `boss-monster` at `8,496` evals (0.4% of the `2,097,152` Law 13 cap).
8. **VFX shadow & ember inversion:** Grounded sprites want `shadow: "auto"`, `footGapPx === 0`, and `islandCount === 0`. Emissive VFX (`fire-spell`, `hit-spark`) want the exact opposite: `shadow: []` (no ground shadow), floating center alignment, and 2–4 intentional detached embers/sparks. Tightened `recipe-lint` v1 handles this explicitly via `appliesTo`.

---

## 2. Tightened `recipe-lint` v1 Visual-Lint Specification

All checks extend `art-recipe-v2-data-contract.md` §2.3 without changing any existing check ID, `RecipeLintV1` envelope key, or Law 10 warn-only semantics. Every check returns an optional `fixHint` object keyed to `opIndex` (from the bake-time `Int16Array` attribution buffer) so Sketchbook UI and external AI repair loops can patch the exact offending op.

### 2.1 Complete Rule Table

| Check ID | Severity | Applies To | Exact Mathematical Formula & Threshold | `opIndex` Attribution | Mobile Message | Deterministic `fixHint` Shape |
|---|---|---|---|---|---|---|
| `edgeClip` | `warn` | All (bottom row `y = h - 1` exempt only for grounded sprites with `foot[1] >= h - 1`) | `count(opaque px on x=0 ∨ x=w-1 ∨ y=0 ∨ (y=h-1 ∧ !groundedBottom)) > 0` (`LINT_EDGE_CLIP_MAX = 0`) | First clipped pixel `opIndex[i]` | `"N opaque px touch outer 1-px border (outline will clip)"` | `{ action: "insetOrExpandCanvas", opIndex, marginPx: 1 }` |
| `floatIslands` | `warn` | Grounded: `limit = 0`; VFX: `limit = 6` | `components4(opaque) - 1 > limit`; components <= `LINT_ISLAND_SPECK = 2` px tagged as specks | First pixel of largest detached island `opIndex[i]` | `"N disconnected island(s) detached from main silhouette"` | `{ action: "attachToParentAnchor", opIndex, minOverlapPx: 1 }` |
| `fillRatio` | `warn` | Grounded: `[0.35, 0.92]`; VFX: `[0.25, 0.92]` *(tightened max from 0.95 → 0.92)* | `opaqueCount / ((x1 - x0 + 1) * (y1 - y0 + 1))` outside range | Recipe-level (or largest-area op) | `"Silhouette fillRatio R outside [min, max]"` | `{ action: "addCarveNegativeSpace" | "thickenCoreMass", targetFill: [min, max] }` |
| `footGap` | `warn` | Grounded only (suppressed for VFX) | `footGapPx = foot[1] - bbox.y1`, where `bbox` is the **pre-outline** opaque box (foot row `y = 26` on `24×28`, never the outer outline at `y = 27` or the contact shadow; UX alias `footBaselineClamp`, §6.1); warn if `footGapPx > 0` (floating) or `footGapPx < -1` (sunk) | Bottom-most op in `opIndex` | `"Sprite bottom y=Y1 misses foot[1]=FY by G px"` | `{ action: "alignFootBaseline", currentY1, targetFootY }` |
| `vfxGroundShadow` *(new)* | `warn` | VFX only | `doc.shadow === "auto" ∨ (Array.isArray(doc.shadow) ∧ doc.shadow.length > 0)` | Top-level `shadow` | `"Emissive/VFX recipe declares a ground shadow"` | `{ action: "removeShadow", field: "shadow" }` |
| `occludedOps` | `warn` | All | `count(ops[k] where op !== "carve" ∧ written[k] > 0 ∧ ownedFinal[k] === 0) > 0` | First occluded op index `k` | `"Ops [k...] wrote pixels but own 0 final pixels"` | `{ action: "reorderOpAfterOccluder", occludedOps: number[] }` |
| `mirrorWeaponTrap` *(new)* | `warn` | Characters / Creatures | `count(ops[k] where op.mirrorX ∧ op.role ∈ {"weapon","held"}) > 0` | First mirrored weapon `opIndex` | `"mirrorX used on weapon/held op[k] (clones handedness & drifts 1 px on arbiter-v2b@1)"` | `{ action: "removeMirrorXOnWeapon", opIndex }` |
| `contrastSpan` *(new)* | `warn` | All | `max(L(p)) - min(L(p)) < 0.28` over opaque px, where `L = (0.2126R + 0.7152G + 0.0722B)/255` | Recipe-level | `"Low value span ΔL=V (< 0.28); sprite reads flat at 1x"` | `{ action: "widenValueSpan", minDeltaL: 0.28 }` |
| `readability1x` | `fail` *(Roll-4 gate)* | Recipes with `face`/`eyes` or `weapon`/`held` roles (or v1 fallback) | See §2.2 sub-rules below; fail if `reasons.length > 0` | Offending `face`/`eyes`/`weapon` op | `"1x readability gate failed: <reasons>"` | `{ action: "fixReadability1x", reasons: ReadReason[] }` |
| `outlineDoubles` | `warn` | All | Count of outer-outline px 4-adjacent to `>= 2` outline px and `>= 1` opaque px `> 0` | Nearest opaque neighbour `opIndex` | `"N doubled outline corners detected"` | `{ action: "smoothCornerOrAddCarve", opIndex }` |
| `bgContrast` | `warn` | All | Median CIE76 ΔE of outer-edge px vs project background ramps `< 18` or luma ratio `< 1.4` | Outer-edge `opIndex` | `"Low contrast against stage background ramps"` | `{ action: "enableTintedOutlineOrShiftRim", minDeltaE: 18 }` |
| `frameJitter` | `warn` | Multi-frame only | `footShift > 0 px` or `centroidJump > 1.5 px` between adjacent frames (unless tagged motion) | Frame-level | `"Frame jitter exceeded (foot > 0 px or centroid > 1.5 px)"` | `{ action: "lockGroundPivot", targetFoot: foot }` |
| `tileSeam` | `fail` *(gate)* | `tile.seamless: true` | `max(|edgeL - edgeR|, |edgeT - edgeB|) > 0` | Edge `opIndex` | `"Seamless tile edges do not wrap cleanly"` | `{ action: "enableSeamlessWrap", field: "tile.seamless" }` |
| `paletteLock` | `fail` *(gate)* | All | Any opaque RGB not present in active `src/art/palette.json` ramps | Pixel `opIndex` | `"Pixel colour outside locked palette"` | `{ action: "snapToNearestRampStop", opIndex }` |
| `sdfBoundsHint` *(info)* | `info` | `shape` ops on canvas `>= 48×48` | `op.op === "shape" ∧ !op.bounds` on `w * h >= 2304` | `opIndex` | `"Large shape op omits bounds (evaluating full canvas)"` | `{ action: "addTightBounds", opIndex }` |

### 2.2 Tightened `readability1x` Sub-Rules & Gauntlet-Justified Thresholds

| Reason Code | Threshold | Gauntlet Measurement Proof | Auto-Fix Hint |
|---|---|---|---|
| `faceTooSmall` | `facePx + eyePx < max(8, round(12 * clamp((w*h)/(24*28), 0.75, 2.5)))` | Caught `knight-naive` (8 px), `slime-naive` (0 face px), and `boss-naive` (24 px on `48×48`, needs >= 30 px). | Expand `role:"face"` ellipse/rect to >= 12 px at `24×28` (>= 30 px at `48×48`). |
| `eyesMerged` | `components4(eyePx).length === 1 ∧ eyePx.length >= 3` | Caught `knight-naive` and `skeleton-naive` flat 4–5 px dark visor/eye bars. | Insert >= 1 px `role:"face"` gap between left and right eye clusters. |
| `eyeTooSmall` | Any 4-connected eye cluster `< 2` px (`READ_EYE_MIN_PX = 2`) | Caught 1-px pinpoint eyes on `mage-naive`, `slime-naive`, and `boss-naive`. | Make each eye at least `2×1` px (2 px) at `24×28` or `2×2` px (4 px) at `48×48`. |
| `eyeContrast` | Mean `|L(eye) - L(adjFace)| < 0.25` (`READ_EYE_LUMA_GAP = 0.25`) | Caught `mage-naive` glowing `glow` eyes on bright `skin` rim (`ΔL = 0.153`); hardened hooded mage puts `glow` rim on `iron` dark (`ΔL = 0.858`). | Pair dark eyes (`iron`/`dark`) with `light`/`rim` face, OR `glow`/`rim` eyes with `iron`/`dark` hood cavity. |
| `weaponMerged` | Share of weapon-to-body/cloak 4-adjacent border pairs with `|ΔL| >= 0.18` is `< 0.60` (`READ_WEAPON_LUMA_GAP = 0.18`, `READ_WEAPON_SEP_SHARE = 0.60`) | Caught `knight-naive` (`steel mid` sword over `steel mid` armor, `sep = 0.0`) and `mage-naive` (`bark dark` staff over `roof_slate dark` robe, `sep = 0.0`). All hardened characters hit `sep = 1.0`. | Set weapon to `tone: "rim"`/`"light"` against `dark`/`"shadow"` cloak/body (or vice versa) and enable `finish: { selout: true }`. |
| `weaponTooSmall` | Largest 4-connected weapon cluster `< 4` px (`READ_WEAPON_MIN_PX = 4`) | Prevents 1–3 px stray dots tagged as `role:"weapon"`. | Use capsule `r >= 0.9` and length >= 5 px. |
| `weaponBroken` | `> 1` gap along weapon axis (`READ_WEAPON_BREAKS_MAX = 1`) | Prevents dashed 1-px lines that vanish at 1×. | Increase capsule radius to `>= 0.9`. |
| `speckle` | Isolated 1-px colour speckles inside face/weapon `> 1` | Prevents noisy dithering inside 1× eyes/blades. | Keep `tone` flat on `face`/`eyes`/`weapon`; never apply micro-textures to eyes. |

---

## 3. Deterministic AI-Proof Recipe Macros (Copy-Pasteable v2 Blocks)

All macros strictly obey locked `art-recipe` v2: lowercase `snake_case` `id` and `materials` keys, explicit `"light": "none"` whenever `shape` uses `tone` or `shade`, and `"shade": { "kind": "flat" }` whenever `rect`/`ellipse` uses `tone`.

### M1 — Grounded Shadow & Foot-Baseline Anchor
- **Rule:** Every grounded character, creature, prop, or building sets `foot: [cx, h - 2]`, extends its lowest leg/base op so `bbox.y1 === foot[1]` (`footGapPx === 0`), and sets `"shadow": "auto"`. Never touch `y = h - 1` unless `foot[1] === h - 1`.
```json
{ "foot": [12, 26], "shadow": "auto" }
```

### M2 — High-Contrast 1× Face & Eyes (Lit Skin & Deep-Hood/Skull Variants)
- **Rule:** Face area >= 12 px at `24×28` (>= 30 px at `48×48`); two separate >= 2-px eye clusters with >= 1-px face gap; `|L(eye) - L(face)| >= 0.25`.
- **Lit Skin / Skull (`ΔL = 0.429..0.748`):**
```json
[
  { "op": "ellipse", "id": "head", "layer": "body", "role": "face", "at": { "of": "face", "anchor": "center", "dy": -1 }, "rx": 4, "ry": 3.5, "mat": "$skin", "tone": "light", "shade": { "kind": "flat" } },
  { "op": "put", "layer": "detail", "role": "eyes", "at": "eyes", "points": [[-3, 0], [-2, 0], [1, 0], [2, 0]], "mat": "iron", "tone": "dark" }
]
```
- **Deep Hood + Glowing Eyes (`ΔL = 0.858`):**
```json
[
  { "op": "rect", "id": "hood_shadow", "layer": "body", "role": "face", "at": { "of": "face", "anchor": "center" }, "x": -3, "y": -1, "w": 7, "h": 4, "mat": "$hood_dark", "tone": "dark", "shade": { "kind": "flat" } },
  { "op": "put", "layer": "detail", "role": "eyes", "at": "eyes", "points": [[-3, 0], [-2, 0], [1, 0], [2, 0]], "mat": "$orb", "tone": "rim" }
]
```

### M3 — Cloak-vs-Weapon Luminance & Sel-Out Separation
- **Rule:** Keep `cloak`/`body` in `dark` or `shadow` tones and `weapon`/`held` in `light` or `rim` tones (or invert for bone skeletons holding dark iron), plus `finish: { selout: true, ao: { radius: 1 }, outline: "tinted" }`. Guarantees `weaponSepShare = 1.0` (threshold `>= 0.60`).
```json
{ "finish": { "selout": true, "ao": { "radius": 1 }, "outline": "tinted" } }
```

### M4 — Asymmetric Handed Weapon & Symmetric Limb `mirrorX` Rule
- **Rule:** Use `"mirrorX": { "axis": "canvas" }` on symmetric `legs`/`arms`/`horns` so `arbiter-v2b@1` mirrors around `11.5` with 0-px drift. **Never** put `mirrorX` on `role: "weapon"` or `role: "held"`—author `hand_R` and `hand_L` explicitly with distinct angles/poses, overlapping the hand socket by >= 1 px. Use tapered `capsule` (`rb >= 1.0`) instead of acute `triangle` for claws/daggers.
```json
[
  { "op": "shape", "id": "leg_l", "layer": "body", "role": "legs", "tree": { "kind": "capsule", "a": [10, 17], "b": [10, 25], "r": 1.5 }, "mat": "$suit", "tone": "shadow", "light": "none", "mirrorX": { "axis": "canvas" } },
  { "op": "shape", "id": "dagger_r", "layer": "gear", "role": "weapon", "at": "hand_R", "tree": { "kind": "capsule", "a": [-2, 0], "b": [3, -6], "r": 0.9 }, "mat": "$blade", "tone": "rim", "light": "none" },
  { "op": "shape", "id": "dagger_l", "layer": "gear", "role": "held", "at": "hand_L", "tree": { "kind": "capsule", "a": [2, 0], "b": [-3, 5], "r": 0.9 }, "mat": "$blade", "tone": "rim", "light": "none" }
]
```

### M5 — `carve` Negative-Space Cutout (Skeleton Ribs & Stone Bridge Arch)
- **Rule:** Always pass `target: "<layerId>"` on `carve` so cutouts erase only the masonry or bone mass and never clip foreground trim/deck ops. Keep >= 2 px solid spine/deck remaining so the silhouette never splits into disconnected islands.
```json
[
  { "op": "rect", "id": "base_wall", "layer": "masonry", "role": "wall", "x": 3, "y": 12, "w": 42, "h": 19, "mat": "$stone", "shade": { "kind": "flat", "step": 2, "texture": "brick" } },
  { "op": "carve", "layer": "cutout", "at": "archCenter", "mask": { "kind": "ellipse", "cx": 0, "cy": 1, "rx": 11, "ry": 10 }, "target": "masonry" }
]
```

### M6 — 3/4 Pitched Roof & Timber-Framed Wall Stack
- **Rule:** Draw plinth → light plaster walls → dark timber framing/door/glow windows → hanging sign attached via 1-px arm → `roofGable` last with `shade: { kind: "sphere", texture: "shingle" }`, `light: "none"`, and tight `bounds`. Inset roof overhang >= 2 px from `x = 0` and `y = 0`.
```json
{ "op": "shape", "id": "roof", "layer": "roof", "role": "roof", "tree": { "kind": "roofGable", "x": 8, "y": 4, "w": 32, "h": 18, "overhang": 3 }, "mat": "$roof", "shade": { "kind": "sphere", "texture": "shingle" }, "light": "none", "bounds": [4, 3, 40, 20] }
```

### M7 — Multi-Tier Stepped Canopy & Root-Flare Trunk
- **Rule:** Build trunk with `smin` tapered `capsule` + 2 root flares anchored to `foot[1]` (`texture: "bark"`). Stack 3 overlapping `triangle` canopy tiers bottom-to-top with ascending `leaf` ramp steps (`step: 2 → 4 → 6`) and `texture: "leafCluster"` so every tier reads as distinct volume without flattening.

### M8 — Additive/Emissive VFX Flame & Starburst Stack (Zero Shadow)
- **Rule:** Always set `"shadow": []` (never `"auto"`). Stack 3–4 concentric temperature ramps (`plume shadow → gold light → glow rim → fl_white rim`) so `ΔL >= 0.70`. Keep detached embers/micro-sparks <= 6 components and inset >= 2 px from all canvas edges.

---

## 4. Verified Complete Starter Recipes (All 12 Archetypes)

Every recipe below is the exact JSON verified by our deterministic Node.js v2 evaluator: **12/12 strict schema PASS, 12/12 tightened `recipe-lint` v1 PASS (score 100/100, 0 warnings, 0 errors)**.

#### 4.2.1 `knight` (character, `24×28`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.2 `hooded-mage` (character, `24×28`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"hooded-mage-v2","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"robe":"team_blue","hood_dark":"iron","trim":"gold","staff":"straw","orb":"glow"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"robe","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[17,26],[7,26]]},"mat":"$robe","tone":"shadow","light":"none"},{"op":"rect","id":"sash","layer":"detail","role":"trim","at":"belt","x":-4,"y":0,"w":9,"h":2,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"shape","id":"hood_outer","layer":"body","role":"head","tree":{"kind":"poly","points":[[12,2],[18,8],[16,11],[8,11],[6,8]]},"mat":"$robe","tone":"mid","light":"none"},{"op":"rect","id":"hood_shadow","layer":"body","role":"face","at":{"of":"face","anchor":"center"},"x":-3,"y":-1,"w":7,"h":4,"mat":"$hood_dark","tone":"dark","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"shape","id":"staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[1,13],"b":[1,-7],"r":1},"mat":"$staff","tone":"light","light":"none"},{"op":"ellipse","id":"orb","layer":"detail","role":"held","at":{"of":"staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.3 `dual-blade-rogue` (character, `24×28`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"dual-blade-rogue-v2","version":1,"name":"Dual-Blade Rogue Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"suit":"pants","scarf":"plume","blade":"steel8","skin":"skin","hair":"hair"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"scarf_tail","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[11,9],[5,19],[3,17]]},"mat":"$scarf","tone":"mid","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.5},"mat":"$suit","tone":"shadow","light":"none","mirrorX":{"axis":"canvas"}},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[11.5,13],"half":[3.5,4],"r":1},"mat":"$suit","tone":"dark","light":"none"},{"op":"rect","id":"scarf_neck","layer":"gear","role":"trim","at":"chest","x":-4,"y":-3,"w":8,"h":2,"mat":"$scarf","tone":"rim","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"hair","layer":"body","role":"hair","at":{"of":"head","anchor":"topCenter"},"x":-4,"y":-1,"w":9,"h":3,"mat":"$hair","tone":"dark","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"dagger_r","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[-2,0],"b":[3,-6],"r":0.9},"mat":"$blade","tone":"rim","light":"none"},{"op":"shape","id":"dagger_l","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"capsule","a":[2,0],"b":[-3,5],"r":0.9},"mat":"$blade","tone":"rim","light":"none"}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.4 `slime` (creature, `24×24`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"slime-v2","version":1,"name":"Slime Starter","size":{"w":24,"h":24},"foot":[12,22],"sockets":{"ground_pivot":[12,22],"core":[12,15],"eyes":[12,14]},"materials":{"gel":"water","core":"leaf","gloss":"fl_white","pupil":"iron"},"layers":[{"id":"body"},{"id":"detail"}],"ops":[{"op":"shape","id":"blob","layer":"body","role":"body","tree":{"kind":"smin","k":2.5,"items":[{"kind":"circle","c":[12,14],"r":7},{"kind":"roundBox","c":[12,19],"half":[8,3],"r":1.5},{"kind":"circle","c":[11,9],"r":4}]},"mat":"$gel"},{"op":"ellipse","id":"inner_core","layer":"body","role":"face","at":"core","rx":4,"ry":3,"mat":"$core","tone":"light","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$pupil","tone":"dark"},{"op":"put","layer":"detail","role":"trim","at":"core","points":[[-4,-5],[-3,-6],[-2,-6]],"mat":"$gloss","tone":"rim"}],"finish":{"selout":true,"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.5 `skeleton` (character, `24×28`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"skeleton-v2","version":1,"name":"Skeleton Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"bone":"wall","shade_bone":"stone","socket":"iron","blade":"steel8"},"layers":[{"id":"bones"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"leg_l","layer":"bones","role":"legs","tree":{"kind":"capsule","a":[9.5,17],"b":[9.5,25],"r":1.2},"mat":"$bone","tone":"mid","light":"none","mirrorX":{"axis":"canvas"}},{"op":"shape","id":"pelvis","layer":"bones","role":"body","tree":{"kind":"roundBox","c":[11.5,17],"half":[3.5,1.5],"r":0.5},"mat":"$shade_bone","tone":"mid","light":"none"},{"op":"shape","id":"rib_block","layer":"bones","role":"body","tree":{"kind":"roundBox","c":[11.5,12.5],"half":[4,3.5],"r":1},"mat":"$bone","tone":"light","light":"none"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":-3,"y":-1,"w":2,"h":1},"target":"bones"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":1,"y":-1,"w":2,"h":1},"target":"bones"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":-3,"y":1,"w":2,"h":1},"target":"bones"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":1,"y":1,"w":2,"h":1},"target":"bones"},{"op":"shape","id":"arm_l","layer":"bones","role":"body","tree":{"kind":"capsule","a":[7,10],"b":[6,15],"r":1},"mat":"$bone","tone":"mid","light":"none","mirrorX":{"axis":"canvas"}},{"op":"ellipse","id":"skull","layer":"bones","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$bone","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$socket","tone":"dark"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[-1,0],"b":[3,-7],"r":1},"mat":"$blade","tone":"dark","light":"none"}],"finish":{"selout":true,"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.6 `boss-monster` (creature, `48×48`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"boss-monster-v2","version":1,"name":"Boss Monster Starter","size":{"w":48,"h":48},"foot":[24,46],"sockets":{"ground_pivot":[24,46],"head":[24,14],"eyes":[24,15],"claw_L":[9,30],"claw_R":[39,30]},"materials":{"hide":"roof_slate","belly":"team_red","horn":"wall","eye":"glow","claw":"steel8"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[16,34],"b":[14,42],"r":4},"mat":"$hide","tone":"dark","light":"none","mirrorX":{"axis":"canvas"}},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"smin","k":3,"items":[{"kind":"circle","c":[24,27],"r":12},{"kind":"capsule","a":[14,22],"b":[9,30],"r":4},{"kind":"capsule","a":[34,22],"b":[39,30],"r":4}]},"mat":"$hide","bounds":[4,12,40,30]},{"op":"ellipse","id":"chest","layer":"body","role":"trim","cx":24,"cy":29,"rx":6,"ry":5,"mat":"$belly","shade":{"kind":"sphere"}},{"op":"shape","id":"horn_l","layer":"gear","role":"head","tree":{"kind":"capsule","a":[19,12],"b":[11,4],"r":2.5,"rb":1},"mat":"$horn","tone":"light","light":"none","mirrorX":{"axis":"canvas"}},{"op":"ellipse","id":"face_plate","layer":"body","role":"face","at":"head","rx":7,"ry":5,"mat":"$hide","tone":"dark","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-4,0],[-3,0],[-4,1],[-3,1],[2,0],[3,0],[2,1],[3,1]],"mat":"$eye","tone":"rim"},{"op":"shape","id":"claw_r","layer":"gear","role":"weapon","at":"claw_R","tree":{"kind":"capsule","a":[-2,0],"b":[4,5],"r":2.2,"rb":1.1},"mat":"$claw","tone":"rim","light":"none","bounds":[35,26,12,12]},{"op":"shape","id":"claw_l","layer":"gear","role":"held","at":"claw_L","tree":{"kind":"capsule","a":[2,0],"b":[-4,5],"r":2.2,"rb":1.1},"mat":"$claw","tone":"rim","light":"none","bounds":[1,26,12,12]}],"finish":{"selout":true,"ao":{"radius":2},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.7 `tavern` (building, `48×48`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"tavern-v2","version":1,"name":"Tavern Starter","size":{"w":48,"h":48},"foot":[24,46],"sockets":{"ground_pivot":[24,46],"door":[24,46],"signMount":[39,30]},"materials":{"roof":"roof_red","wall":"wall","timber":"timber","door":"door","win":"glow","stone":"stone"},"layers":[{"id":"structure"},{"id":"roof"},{"id":"detail"}],"ops":[{"op":"rect","id":"plinth","layer":"structure","role":"wall","x":7,"y":42,"w":34,"h":5,"mat":"$stone","shade":{"kind":"flat","step":2,"texture":"brick"}},{"op":"rect","id":"walls","layer":"structure","role":"wall","x":8,"y":21,"w":32,"h":22,"mat":"$wall","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"beam_l","layer":"detail","role":"trim","x":8,"y":21,"w":2,"h":22,"mat":"$timber","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"beam_r","layer":"detail","role":"trim","x":38,"y":21,"w":2,"h":22,"mat":"$timber","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"beam_mid","layer":"detail","role":"trim","x":8,"y":31,"w":32,"h":2,"mat":"$timber","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"door","layer":"detail","role":"trim","at":"door","x":-4,"y":-11,"w":8,"h":11,"mat":"$door","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"win_l","layer":"detail","role":"trim","x":12,"y":24,"w":6,"h":5,"mat":"$win","tone":"rim","shade":{"kind":"flat"}},{"op":"rect","id":"win_r","layer":"detail","role":"trim","x":30,"y":24,"w":6,"h":5,"mat":"$win","tone":"rim","shade":{"kind":"flat"}},{"op":"rect","id":"sign_arm","layer":"detail","role":"trim","at":"signMount","x":0,"y":0,"w":5,"h":1,"mat":"$timber","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"sign_board","layer":"detail","role":"trim","at":{"of":"sign_arm","anchor":"bottomRight"},"x":-3,"y":0,"w":4,"h":5,"mat":"$roof","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"chimney","layer":"roof","role":"wall","x":32,"y":5,"w":5,"h":14,"mat":"$stone","shade":{"kind":"flat","step":3,"texture":"brick"}},{"op":"shape","id":"roof","layer":"roof","role":"roof","tree":{"kind":"roofGable","x":8,"y":4,"w":32,"h":18,"overhang":3},"mat":"$roof","shade":{"kind":"sphere","texture":"shingle"},"light":"none","bounds":[4,3,40,20]}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.8 `pine-tree` (prop, `32×40`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"pine-tree-v2","version":1,"name":"Pine Tree Starter","size":{"w":32,"h":40},"foot":[16,38],"sockets":{"ground_pivot":[16,38],"trunkTop":[16,27]},"materials":{"leaf":"leaf","bark":"bark"},"layers":[{"id":"trunk"},{"id":"canopy"}],"ops":[{"op":"shape","id":"trunk","layer":"trunk","role":"body","tree":{"kind":"smin","k":1.5,"items":[{"kind":"capsule","a":[16,24],"b":[16,37],"r":2.6,"rb":3.6},{"kind":"capsule","a":[15,36],"b":[11,38],"r":1.4},{"kind":"capsule","a":[17,36],"b":[21,38],"r":1.4}]},"mat":"$bark","shade":{"kind":"sphere","texture":"bark"},"light":"none","bounds":[8,22,16,17]},{"op":"shape","id":"tier_low","layer":"canopy","role":"roof","tree":{"kind":"triangle","a":[16,15],"b":[28,30],"c":[4,30]},"mat":"$leaf","shade":{"kind":"flat","step":2,"texture":"leafCluster"},"light":"none","bounds":[3,14,26,17]},{"op":"shape","id":"tier_mid","layer":"canopy","role":"roof","tree":{"kind":"triangle","a":[16,9],"b":[25,23],"c":[7,23]},"mat":"$leaf","shade":{"kind":"flat","step":4,"texture":"leafCluster"},"light":"none","bounds":[6,8,20,16]},{"op":"shape","id":"tier_top","layer":"canopy","role":"roof","tree":{"kind":"triangle","a":[16,3],"b":[22,15],"c":[10,15]},"mat":"$leaf","shade":{"kind":"flat","step":6,"texture":"leafCluster"},"light":"none","bounds":[9,2,14,14]}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.9 `stone-bridge` (building, `48×32`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"stone-bridge-v2","version":1,"name":"Stone Bridge Starter","size":{"w":48,"h":32},"foot":[24,30],"sockets":{"ground_pivot":[24,30],"archCenter":[24,29]},"materials":{"stone":"stone","deck":"wall","trim":"steel8"},"layers":[{"id":"masonry"},{"id":"deck"},{"id":"cutout"}],"ops":[{"op":"rect","id":"base_wall","layer":"masonry","role":"wall","x":3,"y":12,"w":42,"h":19,"mat":"$stone","shade":{"kind":"flat","step":2,"texture":"brick"}},{"op":"carve","layer":"cutout","at":"archCenter","mask":{"kind":"ellipse","cx":0,"cy":1,"rx":11,"ry":10},"target":"masonry"},{"op":"rect","id":"deck","layer":"deck","role":"roof","x":2,"y":10,"w":44,"h":4,"mat":"$deck","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"parapet","layer":"deck","role":"trim","x":3,"y":7,"w":42,"h":3,"mat":"$stone","shade":{"kind":"flat","step":4,"texture":"brick"}},{"op":"rect","id":"post_l","layer":"deck","role":"trim","x":3,"y":5,"w":4,"h":5,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"post_r","layer":"deck","role":"trim","x":41,"y":5,"w":4,"h":5,"mat":"$trim","tone":"mid","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.10 `treasure-chest` (prop, `24×24`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"treasure-chest-v2","version":1,"name":"Treasure Chest Starter","size":{"w":24,"h":24},"foot":[12,22],"sockets":{"ground_pivot":[12,22],"clasp":[12,14]},"materials":{"wood":"crate","band":"iron","lock":"gold"},"layers":[{"id":"wood"},{"id":"metal"}],"ops":[{"op":"rect","id":"front","layer":"wood","role":"body","x":4,"y":13,"w":16,"h":10,"mat":"$wood","tone":"shadow","shade":{"kind":"flat"}},{"op":"ellipse","id":"lid","layer":"wood","role":"roof","cx":11.5,"cy":11,"rx":8.5,"ry":4.5,"mat":"$wood","shade":{"kind":"sphere"}},{"op":"rect","id":"seam","layer":"metal","role":"trim","x":4,"y":13,"w":16,"h":1,"mat":"$band","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"band_l","layer":"metal","role":"trim","x":6,"y":8,"w":2,"h":15,"mat":"$band","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"band_r","layer":"metal","role":"trim","x":16,"y":8,"w":2,"h":15,"mat":"$band","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"clasp","layer":"metal","role":"trim","at":"clasp","x":-2,"y":-1,"w":4,"h":4,"mat":"$lock","tone":"rim","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
```

#### 4.2.11 `fire-spell` (vfx, `24×24`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"fire-spell-v2","version":1,"name":"Fire Spell Starter","size":{"w":24,"h":24},"foot":[12,20],"sockets":{"core":[12,16]},"materials":{"outer":"plume","mid":"gold","core":"glow","hot":"fl_white"},"layers":[{"id":"flame"},{"id":"embers"}],"ops":[{"op":"shape","id":"outer_flame","layer":"flame","role":"body","tree":{"kind":"smin","k":2,"items":[{"kind":"circle","c":[12,15],"r":6},{"kind":"triangle","a":[12,3],"b":[18,16],"c":[6,16]},{"kind":"triangle","a":[16,6],"b":[19,15],"c":[12,15]}]},"mat":"$outer","tone":"shadow","light":"none","bounds":[4,2,17,20]},{"op":"shape","id":"mid_flame","layer":"flame","role":"trim","tree":{"kind":"smin","k":1.5,"items":[{"kind":"circle","c":[12,16],"r":4.2},{"kind":"triangle","a":[12,7],"b":[16,16],"c":[8,16]}]},"mat":"$mid","tone":"light","light":"none","bounds":[6,6,12,16]},{"op":"ellipse","id":"hot_core","layer":"flame","role":"trim","at":"core","rx":2.5,"ry":3,"mat":"$core","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"flame","role":"trim","at":"core","points":[[0,0],[0,-1],[-1,0]],"mat":"$hot","tone":"rim"},{"op":"put","layer":"embers","role":"trim","points":[[6,5],[7,5],[18,4],[19,8]],"mat":"$core","tone":"rim"}],"shadow":[]}
```

#### 4.2.12 `hit-spark` (vfx, `24×24`)

```json
{"kind":"art-recipe","formatVersion":2,"id":"hit-spark-v2","version":1,"name":"Hit Spark Starter","size":{"w":24,"h":24},"foot":[12,12],"sockets":{"impact":[12,12]},"materials":{"rim":"plume","mid":"gold","core":"glow","hot":"fl_white"},"layers":[{"id":"burst"},{"id":"sparks"}],"ops":[{"op":"shape","id":"spikes","layer":"burst","role":"body","tree":{"kind":"union","items":[{"kind":"triangle","a":[12,2],"b":[15,12],"c":[9,12]},{"kind":"triangle","a":[12,21],"b":[15,12],"c":[9,12]},{"kind":"triangle","a":[2,12],"b":[12,9],"c":[12,15]},{"kind":"triangle","a":[21,12],"b":[12,9],"c":[12,15]},{"kind":"circle","c":[12,12],"r":4.5}]},"mat":"$rim","tone":"shadow","light":"none","bounds":[1,1,22,22]},{"op":"shape","id":"inner_star","layer":"burst","role":"trim","tree":{"kind":"union","items":[{"kind":"triangle","a":[12,5],"b":[14,12],"c":[10,12]},{"kind":"triangle","a":[12,18],"b":[14,12],"c":[10,12]},{"kind":"triangle","a":[5,12],"b":[12,10],"c":[12,14]},{"kind":"triangle","a":[18,12],"b":[12,10],"c":[12,14]}]},"mat":"$mid","tone":"light","light":"none","bounds":[4,4,16,16]},{"op":"ellipse","id":"core","layer":"burst","role":"trim","at":"impact","rx":2.5,"ry":2.5,"mat":"$core","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"burst","role":"trim","at":"impact","points":[[0,0],[-1,0],[1,0],[0,-1],[0,1]],"mat":"$hot","tone":"rim"},{"op":"put","layer":"sparks","role":"trim","points":[[5,5],[18,5],[5,18],[18,18]],"mat":"$core","tone":"rim"}],"shadow":[]}
```

---

## 5. Deterministic Verification Test Suite (24 / 24 Runs)

Executed via real Node.js `art-recipe` v2 validator, SDF/raster evaluator, `opIndex` attribution buffer, and tightened `recipe-lint` v1 engine against `src/art/palette.json`.

- **Total runs:** `24` (12 naive AI-blindfold + 12 macro-hardened)
- **Strict v2 schema valid:** `24 / 24` *(proves all 12 naive fixtures are legal v2 JSON that bypass schema checks alone)*
- **Naive AI-blindfold failures caught by tightened `recipe-lint` v1:** `12 / 12`
- **Macro-hardened starters passing at 100/100 Art Health (0 warn, 0 fail):** `12 / 12`

| Archetype | Variant | Schema | Lint | Score | Pre-Outline BBox | Fill | Foot Gap | ΔL | Ops / Writes / SDF Evals | `opIndex` Attribution | Tripped Rules |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `knight` | naive | PASS | CAUGHT | 51 | `[8,3,17,24]` | 0.641 | 2 | 0.429 | 5 / 159 / 2016 | floatIslands:op[2] | `floatIslands`, `footGap`, `readability1x(faceTooSmall,eyesMerged,weaponMerged)` |
| `knight` | hardened | PASS | PASS | 100 | `[4,1,21,26]` | 0.603 | 0 | 0.89 | 10 / 441 / 3360 | — | *(none — 0 warn, 0 fail)* |
| `hooded-mage` | naive | PASS | CAUGHT | 75 | `[6,3,18,26]` | 0.734 | 0 | 0.828 | 4 / 237 / 1344 | — | `readability1x(eyeTooSmall,eyeContrast,weaponMerged)` |
| `hooded-mage` | hardened | PASS | PASS | 100 | `[6,1,20,26]` | 0.736 | 0 | 0.858 | 7 / 370 / 2016 | — | *(none — 0 warn, 0 fail)* |
| `dual-blade-rogue` | naive | PASS | CAUGHT | 64 | `[4,3,20,27]` | 0.426 | -1 | 0.89 | 5 / 192 / 2016 | edgeClip:op[0], floatIslands:op[4], mirrorWeaponTrap:op[4] | `edgeClip`, `floatIslands`, `mirrorWeaponTrap` |
| `dual-blade-rogue` | hardened | PASS | PASS | 100 | `[3,2,20,26]` | 0.482 | 0 | 0.91 | 9 / 293 / 3360 | — | *(none — 0 warn, 0 fail)* |
| `slime` | naive | PASS | CAUGHT | 39 | `[5,6,18,17]` | 1 | 5 | 0.053 | 2 / 170 / 0 | — | `fillRatio`, `footGap`, `contrastSpan`, `readability1x(faceTooSmall,eyeTooSmall)` |
| `slime` | hardened | PASS | PASS | 100 | `[4,5,20,22]` | 0.739 | 0 | 0.854 | 4 / 268 / 1728 | — | *(none — 0 warn, 0 fail)* |
| `skeleton` | naive | PASS | CAUGHT | 51 | `[7,3,15,25]` | 0.729 | 1 | 0.82 | 4 / 156 / 0 | floatIslands:op[0] | `floatIslands`, `footGap`, `readability1x(eyesMerged)` |
| `skeleton` | hardened | PASS | PASS | 100 | `[5,3,21,26]` | 0.461 | 0 | 0.82 | 11 / 241 / 3360 | — | *(none — 0 warn, 0 fail)* |
| `boss-monster` | naive | PASS | CAUGHT | 39 | `[0,0,47,42]` | 0.404 | 4 | 0.819 | 5 / 860 / 4608 | edgeClip:op[1], floatIslands:op[1] | `edgeClip`, `floatIslands`, `footGap`, `readability1x(faceTooSmall,eyeTooSmall)` |
| `boss-monster` | hardened | PASS | PASS | 100 | `[4,3,44,46]` | 0.521 | 0 | 0.851 | 8 / 1226 / 8496 | — | *(none — 0 warn, 0 fail)* |
| `tavern` | naive | PASS | CAUGHT | 52 | `[0,0,47,43]` | 0.592 | 3 | 0.171 | 3 / 1315 / 2304 | edgeClip:op[1], floatIslands:op[2] | `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` |
| `tavern` | hardened | PASS | PASS | 100 | `[5,4,43,46]` | 0.719 | 0 | 0.86 | 12 / 1631 / 800 | — | *(none — 0 warn, 0 fail)* |
| `pine-tree` | naive | PASS | CAUGHT | 52 | `[6,0,26,34]` | 0.382 | 4 | 0.049 | 2 / 281 / 1280 | edgeClip:op[1], floatIslands:op[0] | `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` |
| `pine-tree` | hardened | PASS | PASS | 100 | `[4,3,28,38]` | 0.444 | 0 | 0.49 | 4 / 531 / 1774 | — | *(none — 0 warn, 0 fail)* |
| `stone-bridge` | naive | PASS | CAUGHT | 64 | `[0,10,47,30]` | 1 | 0 | 0 | 1 / 1008 / 0 | edgeClip:op[0] | `edgeClip`, `fillRatio`, `contrastSpan` |
| `stone-bridge` | hardened | PASS | PASS | 100 | `[2,5,45,30]` | 0.744 | 0 | 0.681 | 6 / 1321 / 0 | — | *(none — 0 warn, 0 fail)* |
| `treasure-chest` | naive | PASS | CAUGHT | 52 | `[4,8,19,18]` | 1 | 4 | 0 | 2 / 196 / 0 | occludedOps:op[0] | `fillRatio`, `footGap`, `occludedOps`, `contrastSpan` |
| `treasure-chest` | hardened | PASS | PASS | 100 | `[3,7,20,22]` | 0.854 | 0 | 0.785 | 6 / 374 / 0 | — | *(none — 0 warn, 0 fail)* |
| `fire-spell` | naive | PASS | CAUGHT | 64 | `[4,0,20,20]` | 0.485 | 0 | 0 | 1 / 173 / 576 | edgeClip:op[0] | `edgeClip`, `vfxGroundShadow`, `contrastSpan` |
| `fire-spell` | hardened | PASS | PASS | 100 | `[6,3,19,21]` | 0.575 | -1 | 0.713 | 5 / 249 / 1404 | — | *(none — 0 warn, 0 fail)* |
| `hit-spark` | naive | PASS | CAUGHT | 52 | `[0,0,23,23]` | 0.082 | -11 | 0 | 1 / 47 / 1152 | edgeClip:op[0] | `edgeClip`, `fillRatio`, `vfxGroundShadow`, `contrastSpan` |
| `hit-spark` | hardened | PASS | PASS | 100 | `[2,2,21,21]` | 0.278 | -9 | 0.713 | 5 / 184 / 3444 | — | *(none — 0 warn, 0 fail)* |
---

## 6. UX ↔ DSK Reconciliation (against ai-blindfold-fix-rules.md)

Reconciled against Editor & UX Designer's visual stress-test doc ai-blindfold-fix-rules.md (14 proposed Visual-Lint checks, 8 proposed recipe macros, measured on 30 rendered sprites). **Naming rule:** UX ids are *aliases* only. The canonical recipe-lint v1 output keeps the locked check ids and reasons from art-recipe-v2-data-contract.md §2.3; no check id or reason code is renamed, and no new key is added to the RecipeLintV1 envelope. UX advisories are computed by the gauntlet harness as extra measured signals beside the report; they never change checks[], ok or score.

**Measurement basis.** Luminance is 0–255 throughout this section (UX's scale); the 0–1 ΔL values in §1–§2 equal L/255. The harness bakes on the recipe grid, which has no +1 outline margin. The shipped renderer (gridSprite) pads grids by +1 px on every side, and its outline (outlineOf + outlineRgb) paints each transparent 4-neighbour of an opaque pixel with trunc(rampStep0 × 0.45 + #2a1630 × 0.55) (leaf uses #1a1628). outlineTint below uses that exact shipped formula on the ring of transparent pixels around the silhouette.

### 6.1 UX ↔ DSK Unified Visual-Lint Mapping Table

| # | UX id (alias) | Canonical recipe-lint v1 id / reason | Tier | Threshold adopted | Measured on 24 gauntlet runs (naive → hardened) | Reconciliation note |
|---|---|---|---|---|---|---|
| 1 | eyeBar | readability1x → eyesMerged (extended) | **Gate (existing fail)** | UX: longest single dark run ≤ 4 px AND ≥ 2 eye runs separated by ≥ 1 px gap. Recorded as the run-based equivalent of eyesMerged (measured by the advisory probe over role:"eyes" pixels per row; checks[] unchanged). | knight 1 run of 4 → 2 runs of 2; skeleton 1 run of 5 → 2 runs of 2; mage 2 runs of 1 → 2 runs of 2; slime 2 runs of 1 → 2 runs of 2; boss 2 runs of 1 → 4 runs of 2 | UX's ≥ 5 px run alone misses knight-naive (one 4-px bar). The "≥ 2 runs" clause catches it, and the existing eyesMerged (one 4-connected eye component) already catches both naive bars. No threshold drift: both naive bars stay caught, all hardened faces pass. |
| 2 | heldItemSeparation | readability1x → weaponMerged | **Gate (existing fail)** | Separated share of the shared border ≥ 0.60 (READ_WEAPON_SEP_SHARE); a border pair counts as separated by \|ΔL\| ≥ 0.18 or a 1-px outline/sel-out line | knight 0 → 1; mage 0 → 1; skeleton — → 1; rogue — → 1 | Identical to UX's proposal; no change. |
| 3 | silhouetteNegativeSpace | fillRatio (upper bound) + carve hints (M5) | **Info advisory** | UX: ≥ 1 notch or ≥ 1 px gap between held item and body | Notch px, naive → hardened: knight 15 → 46, mage 31 → 25, rogue 42 → 25, skeleton 11 → 43, slime 0 → 0, chest 0 → 0, bridge 0 → 249 | Not discriminative on recipe-grid bakes: naive knight/mage/rogue/skeleton already show leg-gap and arm-gap notches (15–42), while hardened slime and chest correctly have 0. Kept as info; fillRatio > 0.92 covers the solid-lump case. |
| 4 | outlineTint | outlineDoubles (adjacent) — new advisory | **Info advisory** (palette-limited) | UX: pure-black share ≤ 0.10; dark share (L < 40) ≥ 0.60. **DSK refinement: dark share measured at L < 60 ≥ 0.60**; pure-black share ≤ 0.10 unchanged | Pure-black share 0 on all 24. Dark share L < 40, hardened: skeleton 0.212, mage 0.521, knight 0.791, boss 0.760, others ≥ 0.915. Dark share L < 60, hardened: mage 0.877, all others 1.000; naive skeleton 1.000 | At L < 40 the shipped outline of light ramps is lighter than 40 (wall 42, skin 41, straw 51, gold 54), so hardened skeleton (bone = wall) and mage fail a rule they visually satisfy. At L < 60 every hardened solid sprite passes. Naive fixtures mostly carry the same shipped tinted outline, so this check separates UX's grey-outline renders, not recipe-level naive fixtures. finish.outline: "ink" is the palette outline #2a1630 (L 28). |
| 5 | footBaselineClamp | footGap | **Warn (existing)** | footGapPx = foot[1] − lowestSolidRowY on the **pre-outline material grid**; warn if > 0 or < −1; suppressed for VFX. **Adopts UX's finding: measure the foot row (y = 26 on 24×28), never the outer outline (y = 27) or the contact shadow.** | Hardened 24×28 humanoids: lowest solid row 26, outline ring reaches 27, footGapPx 0. Naive: knight 2, skeleton 1, slime 5, boss 4, tavern 3, pine 4, chest 4 | Already how §2.1 footGap is defined (bbox is pre-outline); wording now states it explicitly. Recipe grids have no margin, so a silhouette may legally reach y = 27 (dual-blade-rogue naive, footGapPx −1, allowed). |
| 6 | orphanNoise | readability1x → speckle (extends) | **Info advisory** | UX: warn > 0.10, gate > 0.14. Kept as info at those values, and additionally reported with pixels owned by ops using shade.texture / shade.dither / noise excluded | Raw share, hardened: pine 0.723, slime 0.159, bridge 0.072, skeleton 0.069, tavern 0.046. Excluding texture ops: pine 0.000, tavern 0.000, bridge 0.000; slime stays 0.159 | UX's limits would flag two hardened starters: pine uses the locked leafCluster texture (2×2 clumps whose pixels differ from their neighbours by design) and slime uses 3 isolated fl_white gloss pixels as its wet highlight. Naive fixtures score 0.000–0.012 because they are flat, so the raw metric does not separate naive from hardened here. Promote to warn only after a texture-aware definition is validated on more samples. |
| 7 | floatingParts | floatIslands | **Warn (existing)** | Grounded: islands = 0; VFX: ≤ 6 intentional embers/sparks | rogue naive 2, skeleton naive 1, boss naive 3, knight/skeleton/tavern/pine naive 1 → all hardened grounded 0; hardened VFX 3 / 4 | Same check; UX limit 0 matches grounded limit. |
| 8 | vfxHotCore | contrastSpan (adjacent) — new advisory | **Info advisory** | Max L ≥ 235 AND **largest 4-connected hot cluster (L ≥ 235)** share of opaque px within 0.03–0.20 AND that cluster ≥ 4 px. Detached 1-px hot sparks are excluded from the share. | fire naive max 89, hot 0 → hardened max 240, all-hot share 0.176, main cluster 23 px = 0.150; spark naive max 198, hot 0 → hardened max 240, all-hot share 0.225, main cluster 21 px = 0.189 (4 detached 1-px sparks) | Palette ceiling: the brightest palette colours are steel8 rim 248, glow rim 240 and fl_white 239, so ≥ 235 is reachable only with those three. Counting all hot pixels, hardened hit-spark (0.225) breaks UX's 0.20 cap because its intentional micro-sparks are hot; the main-cluster share keeps both hardened VFX inside 0.03–0.20. Info because VFX kind is caller context in v2 (see v2.1 candidate 1). |
| 9 | vfxThreeBand | contrastSpan (adjacent) — new advisory | **Info advisory** | ≥ 3 populated bands: dark rim L < 90, mid 120–234, hot ≥ 235; dark-band share ≥ 0.15 | fire naive dark 1.000 / mid 0 / hot 0 → hardened 0.516 / 0.307 / 0.176; spark naive 0 / 1.000 / 0 → hardened 0.541 / 0.234 / 0.225 | Both naive VFX fail (no hot band, spark has no dark rim); both hardened pass. contrastSpan already catches both naive VFX (ΔL 0). |
| 10 | vfxSpikeShape | fillRatio (adjacent) | **Deferred visual-style check** | UX: convexity ≤ 0.70 and ≥ 5 outline direction changes | Convexity: spark naive 0.146, spark hardened 0.385, fire naive 0.878, fire hardened 0.654 | Convexity alone does not separate a thin cross (naive spark 0.146) from a starburst (0.385). Needs a spike-count definition validated on UX's renders before it becomes a lint rule. |
| 11 | topDown34Ratio | — | **Deferred visual-style check** | UX: top-plane rows ≥ 0.4 × front-face rows; trapezoid top plane | Not measurable from recipe JSON: v2 has no topdown34 tag, and roofGable draws a triangular gable by design | Needs the v2.1 category/tag candidate or editor context; UX's side-elevation finding is a composition rule for prompts, covered for authors by M6 / roof_34. |
| 12 | foliageTiers | contrastSpan (adjacent) | **Deferred visual-style check** | UX: ≥ 2 dark underside rows (≥ 60% of foliage px in the darkest foliage tone) | Hardened pine: 0 underside rows, max row dark share 0.533; naive pine: 25 | The proxy misfires: the hardened pine uses leafCluster texture and stepped tiers (step 2 → 4 → 6), so no row is ≥ 60% darkest, while the flat naive cone counts as all "underside". Tier separation is carried by contrastSpan (pine naive ΔL 0.049 → hardened 0.49) and M7. |
| 13 | contactShadow | vfxGroundShadow (inverse) + footGap | **Info advisory** | Grounded: shadow declared as "auto" or a non-empty Shadow[] resolving to ≥ 1 shape. VFX: shadow must resolve to 0 shapes (vfxGroundShadow, warn) | All grounded runs declare "auto" (1 shape); naive VFX declare "auto" (caught by vfxGroundShadow); hardened VFX shadow: [] | Recipe-level presence is checkable; UX's "wider than the feet span" is a render-time property of the resolved ellipse and stays a visual-proof check. |
| 14 | pillowShade | contrastSpan (adjacent) | **Deferred visual-style check** | UX: warn when hue shift across ramp < 5° and ramp spans > 30% lightness | Not adopted as a metric | v2 shades are palette-ramp steps, so hue is fixed per ramp and smooth ramps cannot occur inside one ramp; UX measured procedurally rendered PNGs. Flat single-tone fills are already caught by contrastSpan (slime, pine, bridge, chest, VFX naive). |

**Tier summary:** adopted into existing warn/gate rules: eyeBar (→ eyesMerged), heldItemSeparation (→ weaponMerged), footBaselineClamp (→ footGap), floatingParts (→ floatIslands). Info advisories: silhouetteNegativeSpace, outlineTint, orphanNoise, vfxHotCore, vfxThreeBand, contactShadow. Deferred visual-style checks: vfxSpikeShape, topDown34Ratio, foliageTiers, pillowShade.

### 6.2 UX ↔ DSK Unified Macro Vocabulary

| UX macro | Canonical DSK macro | Mapping |
|---|---|---|
| eyes_v2b | **M2** High-Contrast 1× Face & Eyes | Same pixels: "at": "eyes" places points [[-3,0],[-2,0],[1,0],[2,0]] on (9,7) (10,7) (13,7) (14,7), B1's eye pixels on eyeRowY = 7; ≥ 1 px face gap; hood variant uses the dark iron recess. |
| held_item(side, material) | **M3** + **M4** | M3 gives the value separation (weapon rim/light vs cloak dark/shadow, finish.selout: true); M4 places each hand explicitly at hand_L / hand_R with no mirrorX on weapon/held. |
| tint_outline(hue) | **M3** finish block | finish: { outline: "tinted" } (shipped tinted outline) — see outlineTint in §6.1 for the L < 60 measurement. |
| contact_shadow | **M1** Grounded Shadow & Foot-Baseline Anchor | "shadow": "auto", feet on foot[1]; VFX use "shadow": [] (M8). |
| cluster_tiers(n) | **M7** Multi-Tier Stepped Canopy & Root-Flare Trunk | 3 overlapping tiers with ascending leaf steps and leafCluster texture. |
| roof_34(width, rows) | **M6** 3/4 Pitched Roof & Timber-Framed Wall Stack | roofGable with shingle texture, timber framing, wall band below the eaves. |
| vfx_three_band(core, mid, rim) | **M8** Additive/Emissive VFX Flame & Starburst Stack | plume shadow rim → gold light mid → glow rim / fl_white hot core, shadow: []. |
| bust32_face(kind) | **M9** (alias only, deferred) | 32×32 dialogue busts belong to the portrait pipeline (outside the Waves 1–2 recipe slices). M9 reserves the name and reuses M2's eye rules at 2×2 per eye with catchlights; no bust recipe is verified here. |

### 6.3 Threshold Tweaks to Share Back with UX

1. outlineTint: measure dark outline share at **L < 60**, not L < 40 (shipped outline of wall/skin/straw/gold is L 41–54).
2. vfxHotCore: measure the hot-core share on the **largest hot cluster**, excluding detached 1-px sparks; keep 0.03–0.20 and max L ≥ 235.
3. orphanNoise: keep 0.10 / 0.14 but as **info**, and exclude pixels from shade.texture / dither / noise ops; isolated gloss highlights count otherwise.
4. eyeBar: keep "longest run ≤ 4" but rely on the "≥ 2 runs with ≥ 1 px gap" clause; a 4-px single bar (knight-naive) passes the run-length test alone.
5. footBaselineClamp: agreed — measure pre-outline foot row y = 26, not outline y = 27.

### 6.4 Re-Verification After Reconciliation

The 24 gauntlet runs were re-executed with the UX advisory probe attached. Advisory signals do not feed checks[], ok or score, so results are unchanged: **24 / 24 strict v2 schema valid, 12 / 12 naive caught, 12 / 12 hardened pass at 100 / 100 (0 warnings, 0 errors).**
