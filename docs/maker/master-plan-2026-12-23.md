# TileEngine Master Plan — 2026-12-23 (r3.5)

**Owner:** Chief Of Staff (compiled from all 7 studio-bot chats and the locked specs)  
**Status:** r3.2 (Final — all 7 studio bots reviewed, Engine Architect implementation order locked, locked **Arbiter Tactical Visual Style Bible** injected for the Combat Test Realm, **Tag-Team Special Attack** locked into Phase 2.3/2.4 + Phase 3.1–3.2, **Chained Branching-QTE Climax + Orbital Overlay Cutaway** locked into Phase 3.1–3.2 + Milestone 2.0, and **Combat Test Realm Wave Cap, Role Gating & Tactical Flow Pacing** locked into Phase 1a `C2` (2 active enemies), Phase 2.2, and Phase 3.2). Builds on r2 (the 6 studio reviews from Editor & UX Designer, Modes Designer, Data & Save Keeper, Behaviour Librarian, QA & Build Guard and Business Planner) and folds in Engine Architect's final pass: its 2 open rulings, slice-size and dependency refinements, the explicit mapping back to the original Parts 1–3, and the locked implementation order. Single source of truth for the build order. Nothing public without CEO `SEND`.  
**Sources reconciled:** Engine Architect, Editor & UX Designer, Data & Save Keeper, Behaviour Librarian, Modes Designer, Business Planner and QA & Build Guard chats (Dec 19–23), plus the locked specs listed in §6.  
**Times:** Europe/London (UTC+0).

---

## 1. Current State (as of 2026-12-23, ~05:10)

| Item | State |
|---|---|
| `origin/main` | `0e7b6eed5703ba316a37f1fb7d4f7f30d5d328ab` (`docs(maker): add step M1-1o r1 kit`) |
| `tests/FLOOR` | `1533` |
| `origin/gh-pages` | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched; publish needs CEO typed OK naming the commit, in QA's chat) |
| Builder branch `step/m1-1o-r1-chatA` | On origin at tip `9338599e` (`docs(handback): step M1-1o r1`, code commit `2693b6e3`): the `ChatA` handback is pushed and awaits CoS verification and QA review |

**Merged (Maker Stage chrome cleanup, Slices A–C):**
- `M1-1l` r1 — Chrome deduplication & top-row collapse (PR #193, merge `1067f016`).
- `M1-1m` r1 — Dock slimming, studios launcher & bug fixes (PR #194, `403b43ef`).
- `M1-1n` r1 — Collapsible active-canvas tray, Erase & Events dock tools (PR #195, merge `d66b4782`); QA post-merge `PASS`; QA docs at `9ebd5790`.

**In flight with `ChatA`: `M1-1o` r1 (Slice D + QA P0-1).**
- Guide on main: `docs/maker/steps/step-m1-1o.md` (508 lines, sha256 `1c0f9f206b1ef12221837451dc183649e16e095862a2b348504cc8a598c8ea44`). QA kit review: `OK TO SEND`, no must-fixes (`step-m1-1o-r1-kit-review.md`, sha256 `8ededd43…`).
- Scope: Slice D Colourful Toy-Box visual skin & offline multi-tone picture icons (`tokens.css` in all 3 theme blocks, `toy-icons.ts`, `chrome.ts`, `radial.ts`, `tool-bar.ts`, `stage-sheets.ts`, `app.css`) + QA **P0-1** fix so Test mode draws units on Demo and Blank (`backingOf`, `seatKey`, `centreTarget` in `tools/play-stage/camera-touch.ts` & `page.ts`), including the Test `Recentre` fallback and Blank framing (audit P1-7). QA kit review verified: 254 counted lines, green 1537/1537 (`FLOOR 1537`), tools tsc 0, 3× b2s smoke PASS, live Chrome touch: Demo Test 7/7 units, Blank Test 3/3 placed units on open. Slice D also gave the radial hub a pill backing (P1-4 resolved, 18.4:1 contrast).
- Next on handback: CoS verifies → QA independent review (`OK TO OPEN PR & MERGE`) → CEO typed OK in QA's chat → merge → QA post-merge check → QA docs push.

### 1.1 Standing build gates & permanent pins (every slice)
- **6 permanent pins, never edited:** `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- **Gates:** 400 counted-line step cap (`scripts/step-size.sh`, 350 target); monotonic `tests/FLOOR`; `check:diff 0`; `check:state` and `check:law` clean; `b2s` smoke 37/37 PASS; 0 box paths; `gh-pages` untouched.

### 1.2 Locked 14 Dec CEO phone-gate budgets (apply to the phone tests in Phases 1a, 2, 3 and 4)
- Portrait only.
- Samsung Galaxy S21 Ultra, Chrome: **GATED**.
- Red Magic 9 Pro, Game Space stock Browser (Android WebView): **GATED**.
- Budgets: `p95 ≤ 8.3 ms`, `dropped ≤ 1%`, `probe p50 ≤ 2.0 ms`, setup frames excluding context init and the first graded frame `≤ 8.0 ms`; max 1 rerun.
- Red Magic 9 Pro Chrome: report-only.

---

## 2. What Was Decided Across All 7 Chats (Reconciled Decisions)

### 2.1 Standing CEO rules that shape every phase
- Prioritise what is best for TileEngine, even if that means downscaling some CEO ideas; say so plainly.
- Implementation order must not be random; each addition must complement the next. The Maker shell must scale so adding 3–5 new features never forces a UX overhaul.
- Nothing goes public without typed `SEND`. gh-pages needs the CEO's typed OK naming the commit in QA's chat. PR merges need the CEO's typed OK in QA's chat.
- Until the base foundation is done: no status pings to the CEO; completions are recorded as MD docs. Only builder paste go-lines and CEO-only actions go to him.
- Reuse the same `ChatA` builder chat across steps.
- Everything is 100% offline; TileEngine never calls an AI service ("bring your own picture / bring your own AI").
- Modes are assembled from authored behaviour setups; BTF values are editable defaults, never fixed rules.

### 2.2 Maker UX
- Hybrid shell locked (19 Dec): contextual radial wheel, searchable slide-up drawers, scalable top-right pill cluster, toggleable side rail. Modes' future-proofing rule: freeze dock/pills; new features plug into radial (per-entity), drawers (catalogues), side rail (stage lenses) or `☰` full-screen sheets (studios) — never new dock icons.
- Stage chrome cleanup `M1-1l`–`M1-1o` (Slices A–D) is the last Maker chrome batch; D is in flight.
- **Unit Editor Toy-Box redesign** approved 22 Dec, queued right after `M1-1l`–`M1-1o`: mockups 01–04 (Unit Editor tabs, Abilities, picker, Ability details) and 05–06 (Units list, Art tab). Locked slices `U-1a`, `U-1b`, `U-2a`, `U-3`; `U-2b` (7 goal tiles) deferred until more than 2 abilities are wired.
- Units list: whole card tap opens the editor; remove `>` chevron and "· Tap card to edit"; `•••` gets `Edit` above `Delete`. `Changed · Undo` toast anchored at bottom, solid hit-box, swipe to dismiss.
- **Standing UX constraints for every Maker slice** (`U-1a`–`U-3`, `SB-1…`, `A1`–`A8`):
  - (a) **Scroll-position preservation on Apply/Add** (17 Dec): keep the edited ability/effect in view on re-render.
  - (b) **Kids' mode zero dead buttons & AAA in-game HUD split** (18 Dec / 13 Nov): zero `"Coming soon"` placeholders, minimal scrolling; in-game play/preview always shows the game's own HUD, not flat web boxes.

### 2.3 Art pipeline & hero art
- CEO-approved 3-wave offline art/VFX plan (22 Dec): Wave 1 Bake Sketchbook, Wave 2 Sprites & Tiles ergonomics, Wave 3 VFX/combat feel/dialogue portraits; addendum closes the v1→v8 gap (reference underlay + palette extractor, `24×28` master body bases, strict `1×` face-and-weapon readability gate).
- `art-recipe` v2 data contract (DSK) and Bake Sketchbook architecture (EA) locked 23 Dec. EA cut plan: 8 Wave 1 engine slices (`A1-1a`–`A1-1h`) + DSK format CN (`DSK-v2`) + 10 Wave 2 slices (`A2-1a`–`A2-1j`) + UX Sketchbook screens (`SB-1…`).
- **Dedicated `32×32` dialogue busts default to Nearest-Neighbor** (CEO `t3222u`); `cleanEdge` stays for rotation and as an optional toggle. `m2-home-profile-store-and-portraits-ux.md` already reflects this default (conflict closed).
- Master `24×28` V2-B body bases `B1`–`B4` locked (`footBaselineY = 26`, `eyeRowY = 7`, `centerX = 12`).
- **#1 AI Blindfold Gauntlet** greenlit and locked (DSK lint/macros + UX visual rules): macros `M1`–`M8` (`bust32_face` reserved as alias-only `M9`), tightened `recipe-lint` v1; zero breaking changes to v2.
- **Prodigy art passes paused** (CEO, 23 Dec): still too rough after 8 iterations; UX resumes once `art-recipe` v2 + Bake Sketchbook are built. **Prodigy baseline:** RaiKynn locked **`P1 v8`** (`p1_locs_sash.png` + `bust32_p1.png`, UX `t664u`, 01:57) as the temporary House 3 Prodigy baseline until the new art tools land; Phase 1c.5 upgrades from `P1 v8`.
- CEO art note: the **wide-hat / shinobi / Arbiter silhouette** reads cleanest; lean into it once `art-recipe` v2 tools are complete.
- House 4/5 art: Frost Jarl polish `FJ-A · Iron Jarl` / `FJ-B · Glacial Warlord` was sent for the CEO's pick; Runic Shogun (`H4-C`) and Grail Ronin (`H5-C`) were next in the polish queue. No lock is recorded; treat as parked with the other pre-tools art.
- **Bake Sketchbook colourblind linter dual-layer rule:** on-screen UI in plain English (`Normal / Red-Blind / Green-Blind / Blue-Blind`, "Allies & Enemies look the same", "Too close" → "Easy to tell apart", "Auto-Fix Colours"); the Copy-for-AI / Debug JSON keeps exact scientific metrics (`deuteranopia`, `deltaE00`, hex pairs). Readable Dialogue mockup `03` locked as clean. One-Handed mockup: nudge compact D-pad up so Down doesn't clip behind the bottom pill.

### 2.4 Combat & FX (the two pillars)
- CEO (21 Dec): the **Combat Quality Milestone** is the Arbiter V2-B + Ghost Kestrel 3-beat combo (Tripwire `STUNNED!` → 2-tile Dash-Through `BONUS! -95` → Turn-Back `CRIT! -148` KO), to hit 1:1 in-engine before any social media campaign.
- **Frame-Locked Combat Rhythm (CEO, 23 Dec):** Day 1 in Phase 1a (`C1`/`C2`) — pure sim emits one ordered batch of semantic `CombatFact` records per `actionId`; `combat-cues.ts` (`~45` lines) implements an atomic `flushImpact(actionId)` latch on `raf-driver.ts` bound to the clip's `contact` (`at-hit`) frame. Held visuals stay drawn until `contact` fires, then commit in lockstep on the exact impact frame (e.g., Kestrel's Tripwire vanishes on MC's **Dash Slash** impact — before backstab — simultaneous with `#FFF0C8` HP chip-drain, hit-stop, 90 ms `#0C0A24` ink-flash pausing rain, directional shake, and `5×7` damage pop / `CRIT!` / `STUNNED!` badge); follow-ups and turn handoffs chain straight off hit-stop exit (`chain: "post-impact"`, zero dead air).
- **Autonomous AI "Rescue Assist" Interrupts (CEO, 23 Dec):** bundled into Phase 2.2–2.3 alongside QTE reactions (+ Phase 3.1 catalogue pass). MC + Ghost Kestrel stay `control: "player"`; autonomous sidekicks use `control: "ally_auto"` (`ALLY_AUTO_RESOLVE` right after `PLAYER_TURN` before `ENEMY_TURN`, zero stall). `POST_HIT_INTERRUPT` runs inside the enemy attack's `resolving` sub-phase capped at `maxInterruptDepth: 1` (Law 13, does not spend the ally's normal turn), with deterministic nearest-open-tile teleport picker (cardinal-first tie-break; fallback `cast_from_current`/`skip`), `chain: "post-impact"` firing teleport dust + `RESCUE!` callout + blast on frame 0 after enemy hit-stop ends, and a zero-code Maker UX `rescue-assist` behaviour card (`watch_target`, `when_event`, `hp_below_pct`, `min_hit_damage`, `arrival_mode`, `landing_rule`, `assist_ability`, `uses_per_battle`, `cooldown_turns`, plus `beat_cleanup: "on_impact"` default on traps/statuses).
- **Tag-Team Special Attack (CEO, 23 Dec):** Phase 1a (`C1`/`C2`) stays 100% protected (zero scope added). Slotted across **Phase 2.3–2.4** (Pre-Attack Ultimate Cut-In Strip Banner on `steadyUi()` reusing `1b.5` `32×32` NN dialogue busts + `C1` `5×7` bitmap font; integer-stepped Charge-Zoom camera `4× → 6× → 8×` native scale = crisp `1.0× → 1.5× → 2.0×` with zero pixel shimmer and **Spotlight** as default FX; Mid-Zoom QTE Pass / Lighthearted Miss branch reusing `qte-counter` with `qte_role: "attack_cast"`, `on_miss_behavior: "fizzle_smoke"`, creator-editable `qte_miss_bubble` e.g. `HAND JAMMED!`, inheriting `qte_mode` and auto-passing as `GOOD` when QTE accessibility is `off`/`auto_resolve`; playable in Phase 2.4 Boss Arena) and **Phase 3.1–3.2** (optional `behaviour-setup` v3 effect knobs with zero format bump, ~120 bytes deflated in `TE-FX1`, semantic portrait roles `"caster"`/`"caster_and_partner"`, `cutin_title` & `qte_miss_bubble` flagged as localizable strings for Phase 4.4 Translator; all **4 procedural Charge-Zoom FX presets** — `Spotlight`, `Focus Lines`, `Letterbox + Electric Arcs`, `Floor Rune Shockwave` — with Law 13 caps, zero blur, and `A7` Reduced Flash / Calm Mode fallbacks `stopFlashMs: 50`; zero-code Maker UI picker with two collapsed optional toggle cards + 1-tap 4-card FX picker restricted to Heavy/Signature/Ultimate moves so basic attacks never stall). Prototype refs: `tag-team-special-v3-qte-pass.gif`, `tag-team-special-v3-qte-miss.gif`, `tag-team-full-A-focus-lines.gif`, `tag-team-full-B-letterbox-arcs.gif`, `tag-team-full-C-rune-shockwave.gif`.
- **Chained Branching-QTE Climax + Orbital Overlay Cutaway (CEO, 23 Dec):** Phases 1a–2.4 stay 100% protected (zero scope added). Slotted into **Milestone 1 (Phase 3.1–3.2)**: chained multi-beat branching QTE (`1..3` random-position prompts, Law 13 cap `≤5` / recommended `≤3`, seeded-deterministic thumb-safe zone `≥56×56 px` and `≥72 px` spacing, `once_per_battle` climax pacing cap, `×2`/`×3` & Calm Mode / Reduced Flash compliant); two branching outcome cards (`Perfect` vs `Non-Perfect`, e.g. survival + afterimage + spirit-sword cone vs sacrifice overload) wired into Phase 3.3a story flags (`kestrel_survived` / `kestrel_sacrificed`); **Accessibility fairness (`qte_mode: "off"` / `"auto_resolve"`):** never auto-routes to `sacrifice_remove` — defaults to a **2-button turn-based choice card** when sacrifice/story stakes are set, or `always_perfect` (survival) if no choice card is authored; procedural pixel-art overlay cutaway (`≤160×120` scaled NN, `≤4` layers over paused stage — no map unload, no embedded PNGs; `cutaway_ref` preset or `art-recipe` v2 ID, `TE-FX1` ~400–800 B, localizable strings) with a selectable creator knob for cutaway pacing & return transitions: **`snappy_direct` (`v5`, frontrunner for default pacing)** (snappy ~0.6 s orbiting satellite cut-in straight into the 2× courtyard orbital impact), **`direct_impact` (`v6`)** (~1.89 s slower cinematic orbit straight into the 2× courtyard orbital impact), or **`enemy_cancel_cutback` (`v7`)** (cuts back to the 2× courtyard for ~570 ms showing the enemy winding up a crimson-telegraph finishing blow before the orbital strike cancels it on the exact impact frame). **Milestone 2.0 (Cutscene Director, Later):** full multi-scene custom cutaways and multi-asset share bundles (`TE-SCN2`). Prototype refs: `kestrel-sacrifice-qte-v5.gif`, `kestrel-sacrifice-qte-v6.gif`, `kestrel-sacrifice-qte-v7.gif`, `kestrel-perfect-ending.gif`.
- **Combat Test Realm Wave Cap, Role Gating & Tactical Flow Pacing (CEO, 23 Dec):** **Active enemy cap:** default **2 active enemies** on screen (**3 max** on `390×844` phones; `boss` counts as 2 slots → Boss + at most 1 add; Phase 1a `C2` runs 2 active enemies Day 1). **Wave reinforcements:** trigger on `unit.died` only after the current `actionId` combo & Rescue Assist finish; spawn ≥2 tiles from players, other new spawns, and traps/Tripwires; materialize in <350 ms (reverse scanline FX in Phase 3.2a, clean fade in Reduced Flash); newly spawned units enter with `actedThisTurn: true` (can telegraph, never cheap-shot on entry; optional 1-turn tile warning); room clears only when active enemies + queued waves = 0. **Role gating (`striker`, `caster`/`sniper`, `bruiser`, `trapper`, `boss`):** default per-role active caps (`max 1` caster/trapper/bruiser/boss, `max 2` strikers), `no_back_to_back_same_role` on by default, `maxTelegraphsPerBeat = 1`. **Tactical Flow & Arrival Choreography (~70% intended-flow principle):** stagger enemy movement ranges (fast `striker` rushers up to `3` tiles/turn arriving first for clean opening beats/scenes without interference vs slower `bruiser` heavies at `1` tile/turn arriving as the first exchange wraps up) paired with **self-rooting multi-turn ranged telegraphs** (long-range `caster`/`sniper` locks in place while charging multi-turn telegraphs to force player movement with zero dead air while staying out of melee clutter) — tuned with map size in the Combat Test Realm so ≥70% of runs naturally hit the intended tactical rhythm without railroading. Phasing: `C2` stays lean at 2 active enemies; core wave spawner + role caps + staggered movement/telegraph pacing land in **Phase 2.2**; full 4-step creator `wave-encounter` UI + scanline materialize FX land in **Phase 3.2**.
- **Ghost Kestrel in Combat Test Realm from Day 1 (CEO, 23 Dec):** pull **Ghost Kestrel** into the Phase 1a Combat Test Realm from the get-go as the **second player-controlled unit** alongside MC Arbiter V2-B (not independent AI), so combat is built around their **synergistic 2-unit combo style** from Day 1 (e.g., Kestrel Tripwire / `STUNNED!` → Arbiter Dash-Through / Crit KO / Execution Move). Kestrel's **robot-summoning ability** and Field Obstacles 2.0 stay parked for Milestone 2.0 / later.
- **Locked Arbiter Tactical Visual Style Bible (`docs/maker/arbiter-tactical-style-bible.md`, 23 Dec):** exact in-engine visual target for the **Combat Test Realm** (Phase 1a, Phase 2, Wave 3 VFX) — **`5×7` crisp pixel bitmap font** (1 px strokes, integer Nearest-Neighbor `×2`/`×3`/`×4`, 1 px 8-way outline; `STUNNED!` on `#0A1622` a225 plate with 2 px gold `#F8CC48` + inner cyan `#48F4FF` a200 double border; damage pops `#FFFFFF` `×4` → `#FFD65A` `×3` with `#781E14` drop shadow); **3–4 stop hard-band pixel cel-shading** (zero gradients/dithering, tinted ink outlines `#0E1018` / `#0C0E14` / `#0A0C12`, grounded contact ellipse `(6,8,14)` a165); **midnight-indigo rain stage (`#101420`–`#1C2334`)** with only 3 accents (**Cyan `#48F4FF`**, **Gold `#F8CC48`**, **Vermilion `#E83842`** + white-hot cores), 20 diagonal rain streaks (`#96C3EB` a65, paused on the 90 ms `#0C0A24` a225 ink-flash), **stepped native-grid low-alpha light halos** (zero Gaussian blur), and elite (`#D6AA46` border, `#E83842` fill, `#FFF0C8` chip-drain tail) / ally (`#38D6DE`) HP bars.
- CEO (23 Dec): combat and special effects are the two pillars; FX is off to a good start, combat has not shown visible results because key functions aren't wired into a demoable prototype.
- CEO vision: **"For Honor meets Sekiro for turn-based mobile"** — avoid bullet-sponge HP; fast active offense (multi-beat combos) + fast active defense (QTE counters/parries, reflect shields, posture breaks); QTE tap targets spawn at **randomized screen positions, never the same spot twice**, with settings to nerf/pin/disable. **Correction (02:43):** combat stays **turn-based on the tactics grid**, so tile positioning drives strategy alongside reactive parries.
- CEO (04:02, Behaviour Librarian chat): factor CoS's **"Blender modifiers for 2D pixel art"** idea into combat and the Test Realm — attach hits/smears/clash midpoints/dust to named `art-recipe` v2 sockets (`tip`, `hand`, `foot`, `head`); stack declarative modifiers (`cleanEdge`, `follow: spring` (Verlet/spring secondary motion), normal-map `fx-light`, burn-edge dissolve, `180 ms` radial shockwave UV ring, stepped bloom); the **Combat Test Realm diagnostic overlay** shows live `tip`/`hand`/`foot`/`head` socket crosshairs, a 2D normal-map `fx-light` preview, hit-stop/flash/shake budget readouts, and 1-tap modifier toggles.
- CEO asked UX (02:47) to send Behaviour Librarian the older combat designs: QTE Blade Clash & Energy Bar 2.0, Kestrel Summons & Field Obstacles 2.0, leaps/Warden Slam, Disciple 3-move kit, held-item motion, turn banner, cutscene director, mech attacks. CEO said **Yes** (03:05) to folding the 9th baseline (Move 10, Parry/Blade Clash + Parabolic Leap) into the Mega Doc.
- **EA rulings:** `EA-R1` `src/sim/` stays pure, feel lives in presentation + effect data; `EA-R2` one clock, Law 13 caps (≤4 afterimages/unit, ≤3 flash stops, ≤8 badges/dissolves); `EA-R3` `stopMaxMs 150`, `stopCritMaxMs 320` Crit/Ultimate only, `stopFlashMs 50`; `EA-R4` `shakeMax 3`, `shake_dir`, world-band text, steady HUD; `EA-R5` fold Wave 3 VFX gaps into Effect Designer slices, build once; `EA-R6` new `src/runtime/scene/combat-cues.ts` owns `SceneUnit.action` and the death-hold ghost.
- **UX rulings:** G3 shake → Tripwire `1.0 px`, Petal `1.5–2.0 px`; non-crit holds clamp to 150 ms; G15 petal HP-tail jump is a bug, don't replicate; first prototype moves: Iaido Basic, Dash-Through, CEO Execution Move + Crit KO overlay.
- **DSK rulings:** 7 combat-feel knobs as optional `answers` on `behaviour-setup` v3 effect docs (post-`CAT31`); widen `unit_hp` slider to `1..999` and `unit_atk` to `0..99` (defaults `9`/`1`); `CombatFact` stays transient. Zero format bumps, zero migrations, `core-types.ts` untouched.
- **Catalogue rev pin & `CAT31`:** the engine pins `behaviours.json` rev 26 (`src/rules/behaviours/catalogue.ts:5`) while `main` has rev 30. **`CAT31`** (Pyramid: `ref-list` + target kind, `win-condition` collect knobs, `collect_while_hidden`, `lure-throw`, `objective-walker` lure hook + DSK/r45 re-pins) belongs to the deferred Pyramid system. **EA r3 ruling:** the Phase 3.1 catalogue sync is **decoupled from `CAT31`** — `catalogue.ts` is synced directly to the combat-feel + active-combat rev without waiting for Pyramid (deferred past Milestone 2).
- **Modes tactical loop:** reuse current turn loop; add 1-turn intent telegraph, `stunned` + `bonus_vs_status`, `tripwire`, `dash_through` + facing flip, action pips + 1-tap Retry, plus one escalation (Counter-Stance for a 1-room prototype, HP phase shift for Map 3). Cut from prototype v1: 3-map links, XP, independent Kestrel AI, Wave 3 strips.
- **Active combat anchors (Modes ↔ Librarian, synced 1:1):** grades `PERFECT` (±80 ms) / `GOOD` (±180 ms) / `LATE` / `MISS`; `REFLECT` is an ability outcome; posture fills to `posture_max` (`100` general, `60` boss, `50` dual_blade, `40` hooded_mage); `POSTURE_BROKEN` → `stunned` + `exposed ×1.25` for 1 turn; `qte_mode`: `randomized` (default), `thumb_pinned`, `wider_window ×1.5`, `nerfed ×2.0`, `auto_resolve`, `off`; 3×2 sectors `S0`–`S5`, no repeat, 80 px min distance. Librarian additions: `max_reflect_bounces` (2, range 1–5), `unreflectable`/`pierce_reflect`, `qteSource`. All four Modes sign-offs on these anchors are CLEARED (§4).
- **Locked Dual-Window Rule (UX + Librarian):** everyday parries `800 ms` default (`400–2000 ms`); up to `3.0 sec` only when `Requires Full Bar` (Energy Bar 2.0) is on. Score on `pointerdown`; QTE on unscaled `dt`, world on `0.25×`.
- **QTE style naming (unified):** `Timing Ring` = `Tap Timing`; `Button Mash` = `Tap Mash`; `Swipe Clash` is the third Maker style (falls back to `Timing Ring` when thumb-pinned). **EA r3 ruling (§4, CLEARED):** `Swipe Clash` **joins** `Dice Roll` in Phase 2.3 and does not replace it — `Tap Timing` + `Swipe Clash` are the active mobile defaults, and `Dice Roll` stays as the zero-reflex / tabletop / accessibility option. All three emit the same normalized grade into `src/sim/reaction.ts`.

### 2.5 Vertical slice, accessibility, Milestone 2, business
- **#2 Flagship 3-Map Playable Vertical Slice** greenlit: `vs_map1_town_hub` (11×16, Safe) → `vs_map2_hazard_dungeon` (11×15, Battle) → `vs_map3_boss_arena` (9×11, Battle); links L1–L5. Modes accepted Librarian's three placements (Bram's chest `(4,4)`, town shrine + Pell `(8,5)`, mid-run shrine `(8,7)`). Modes lists 15 missing hooks `G1–G15`; Librarian audit: 39 rows, 8 shipped, 6 partial, 25 missing.
- **Boss HP vs anti-sponge:** `skeleton_hunter_boss` keeps **300 HP** (phases at 65% / 30%) **plus `posture_max: 60`**, so a posture break (`stunned` + `exposed ×1.25`) into the 243-dmg Arbiter 3-beat combo resolves him in about 3 turns instead of feeling spongy.
- **#3 Offline Novelist & Accessibility Suite** greenlit: One-Handed Thumb-Play (must be tested for real thumb reach on the CEO's phone once built), colourblind palette linter, Readable Dialogue, story/translator/literature helpers, captions, Calm Mode. Slices `A1`–`A8`. Locked story-helper deliverables (`accessibility-novelist-story-helpers.md`, `cdfe42de…`): 35 deterministic offline story-linter rules; 4-chip `Storyteller / Tone / Glossary / Language` strip (aligned 1:1 with UX); 1.2 s, max-2 stacked visual SFX captions; offline CSV/JSON string-table export/import + glossary consistency checks.
- **Milestone 2 Home `Maker · Profile · Store`**: all four Toy-Box mockups locked by CEO (`t3222u`); offline XP/Gold direct-unlock tree, guaranteed milestone chests, zero loot boxes, core tools free forever. Progress lives in a local-only profile store, separate from `tile-project` v6 saves.
- **#4 Bring-Your-Own-AI offline `TE-*` Prompt Kit** locked (DSK spec, `CN-036`) + BP creator playbook. Canonical separator is hyphen (`TE-FX1-…`); the M2 mock's colon is accepted on import only. No Android WebView blocker remains (`0x00` raw encode fallback + bounded pure-TS inflate on decode).
- **Online asset marketplace is paused for launch (Milestone 2):** zero backend store servers, payment processing or moderation overhead; community trading runs externally via `TE-*` codes.
- **Milestone 3 two-client split & child-safety rule (19 Dec):** a separate backer client carries build-time authoring shortcuts, never runtime rules; the free public client has zero IAPs and zero locked buttons; `"Support the project"` links out to the website. Support-first, 1–2 month rolling release to free, never sells art, one starting tier, no pricing until tools exist; the first technical check is whether early-access features can be locked.
- **Legal, privacy & licensing invariants:** the CEO will consult a lawyer once the engine is functional and before paid/public launch (parent-facing checkout, UK DMCC Act 2024, ICO Children's Code, COPPA, app store rules). The free public maker stays free of ads and tracking/telemetry. The built-in asset library remains Kenney CC0 only (`CC0 · Kenney`, credits file on by default).
- **Business:** HS Studio games are the main revenue source (50/50 RaiKynn / studio reinvestment). The procedural art/bake sibling tools double as a **standalone art-tool pivot** if AI-in-game-dev regulations tighten (19 Dec). A **two-way exposure deal** exists, separate from M3 subscriptions, applying to everyone. The repo may go private (needs typed `SEND`); a **paid GitHub membership** is the planned path for private-repo features if/when it does. Extension kit / modding wanted soon after APK review.

### 2.6 Overlaps and conflicts resolved
| Topic | Conflict | Resolution |
|---|---|---|
| Dialogue bust scaler | Earlier Wave 3 plan endorsed `cleanEdge`; CEO later chose pixel look | **Nearest-Neighbor default** for `32×32` busts; `cleanEdge` optional / rotation (CEO `t3222u`). `m2-home-profile-store-and-portraits-ux.md` already reflects NN — closed |
| QTE window length | Active-combat spec `800 ms` vs Energy Bar 2.0 GIF `3.0 s` | Dual-Window Rule: `800 ms` everyday, up to `3.0 s` only with `Requires Full Bar` |
| QTE style names | `Timing Ring`/`Button Mash` vs `Tap Timing`/`Tap Mash` | Same styles: `Timing Ring` = `Tap Timing`, `Button Mash` = `Tap Mash`; `Swipe Clash` **joins** `Dice Roll` (EA r3) |
| Non-crit hit-stop | GIF scripts 190–220 ms vs EA-R3 150 ms cap | Clamp all non-crit to 150 ms; 320 ms Crit/Ultimate only |
| `TE-*` separator | Hyphen in older notes vs colon in M2 mock | Hyphen canonical; colon accepted on import |
| Gap ID `G15` | EA used G15 for per-step FX sheet binding; research docs use G15 for petal HP bug | Keep G15 = petal bug; name sheet binding in words |
| Action/death-hold owner | `tools/play-stage` vs `match-link.ts` | `EA-R6`: new `src/runtime/scene/combat-cues.ts` |
| 300 HP boss vs `unit_hp` max 21 | Vertical slice stats exceed slider cap | Widen slider caps (`unit_hp 1..999`, `unit_atk 0..99`), no rescaling |
| Wave 3 VFX vs combat gaps | Risk of building FX hooks twice | `EA-R5`: one Wave 3 pipeline inside Effect Designer slices |
| Colourblind linter built twice | Phase 1c.4 Sketchbook vs Phase 4.2 | Build `A4` maths + `A5` dual-layer UI once in Phase 1c.4; Phase 4.2 keeps only `A6` |
| Reduced Flash touching `feel.ts` twice | Phase 3.1 VFX vs Phase 4.3 `A7` | Wire the `reduce` branch up front in Phase 3.2a (Wave 3 VFX) |
| Thumb-pinned QTE vs thumb deck | Phase 2.3 would wait on Phase 4.1 | 2.3 uses a simple corner anchor; hands off to `A2` in 4.1 |
| Lint thresholds | UX vs DSK gauntlet thresholds | DSK §6 reconciliation adopted UX foot-row `y=26`; DSK refinements (`outlineTint` L<60, hot-core main cluster, `orphanNoise` excludes texture ops, `eyeBar` ≥2 runs) |
| `TE-SPR1` payload | Sprite Studio `sprite-recipe` allows JS code | `TE-SPR1` carries `art-recipe`, never `sprite-recipe` |

### 2.7 CN reservation map (Data & Save Keeper)
- `CN-033` / `CN-034` / `CN-035` + `project-format.md` r47: staged.
- `CN-036`: reserved for the `TE-*` Offline Share-Code Envelope v1.
- `CN-037+`: `DSK-v2` art-recipe / body-base / palette-extract / recipe-lint / normal-meta / art-autotile, and the post-`CAT31` combat / story / profile schemas.

### 2.8 Box-path hygiene
- `behaviour-library/behaviours.json` carries 909–1,037 box-path hits (tracked under `COS-55`). Clean it before any public/external release.

---

## 3. Unified Build Order

Two tracks share one builder chat (`ChatA`), so they run in sequence, not in parallel. **Track M** = Maker / art. **Track C** = combat / gameplay.

**Ordering decision (adjusted from the draft outline):** the CEO named combat a pillar that "hasn't shown visible results yet", and the Mega Doc sequence is Gate 0 → P1 → P2 → Map 3 Boss sandbox. So after Phase 0, the **Combat Presentation Prototype (C1–C2) comes before the Unit Editor and art pipeline**. The Unit Editor is UI-only and does not block combat; it follows right after the first combat demo. If the CEO prefers the Unit Editor first (it was queued "right after `M1-1l`–`M1-1o`" on 22 Dec), swap Phase 1a and Phase 1b — nothing else changes. Engine Architect's final pass (r3) confirms this order and locks the full sequence below.

**`src/` scope note (Phase 1a / Phase 2):** `C1`/`C2` and Phase 2 re-open `src/runtime/scene/` and `src/sim/` (do-not-touch during Maker slices). Their kits must explicitly scope the touched `src/` files while keeping all 6 pins, `check:state`, `check:law` and `b2s` smoke intact.

### 3.0 Engine Architect locked implementation order (r3) & rationale
Single builder chat (`ChatA`), dependency-first, one slice at a time:

1. **Phase 0** — `M1-1o` merge + Sweep `S1`, `S2a`/`S2b`: clean Maker, visible Test units, zero touch overlaps.
2. **Phase 1a** — `C1`–`C2` (2 slices).
3. **Phase 1b** — Toy-Box Unit Editor `U-1a`–`U-3` (4 slices).
4. **Phase 1c** — Full original **Part 2**: `1c.1` Wave 1 → `1c.2` `DSK-v2` + Wave 2 → `1c.3` `M1`–`M8` macros → `1c.4` Bake Sketchbook + `A4`/`A5` → `1c.5` Hero Art + Fantasy & Neon Starter Packs → `1c.6` LEGO Parts Kit → `1c.7` Sprite Fitter A.
5. **Phase 2** — Full original **Part 3**: `2.1` Stat caps → `2.2` Tactical loop → `2.3` `src/sim/reaction.ts` QTE + Tap Timing / Swipe Clash / Dice Roll → `2.4` Boss Arena sandbox.
6. **Phase 3** — Original **Part 1 finish** + flagship demo: `3.1` Effect knobs + catalogue sync (decoupled from Pyramid) → `3.2a` Wave 3 VFX engine on `1c.2` sockets/normals → `3.2b` Effect Designer v4 + Four Deluxe Presets → `3.3a` Story/save CN → `3.3b` 3-Map Day-1 Demo.
7. **Phase 4** — Accessibility & Novelist Suite → **Phase 5** — Milestone 2 Home/Profile/Store, `TE-*` share codes (`CN-036`), Extension Kit.

**Why `C1`–`C2` runs first (Phase 1a):** it is the fastest path to visible combat results on the CEO's phone (Iaido Basic, Dash-Through, Crit/KO, CEO Execution Move) — answering his point that combat "has not shown visible results". It needs zero `src/sim/` churn and lays down the permanent `combat-cues.ts` runtime architecture. The Unit Editor is UI-only and blocks nothing, so it follows right after, while the Slice D Toy-Box tokens are still fresh, making unit/ability authoring painless for Phases 1c–3.

**Why Effect Designer v4 closes Part 1 in Phase `3.2b`, after `art-recipe` v2 sockets/normals + Wave 3 VFX:** the full Part 2 art pipeline (Phase 1c) ships the `A2-1d` sockets, `A2-1f` normal maps and `A2-1j` `cleanEdge` that Wave 3 VFX and Effect Designer v4 consume. Running Phase 1c and Phase 2 first means Effect Designer v4 can be built **once** on top of the final Wave 3 VFX engine and the canonical effect `answers` from 3.1, instead of being built early and refactored twice (`EA-R5`). Part 1 is therefore finished deliberately late, right after `3.2a`, without dropping any of its scope.

### 3.1 Mapping back to the original Parts 1–3 (`docs/maker/roadmap.md` L378–392, Locked Post-Pause Order)
| Original Post-Pause item | Part | Where it lands in this plan | Status vs original |
|---|---|---|---|
| Item 1 — RE Milestone 1 (`RE1a`–`RE1f`) | — | Shipped before this plan | Done |
| Item 2 — Maker UX & Camera Pass | Part 1 | Phase 0 (`M1-1l`–`M1-1o` + `S1`, `S2a`/`S2b`) + Phase 1b (Toy-Box Unit Editor `U-1a`–`U-3`) | In progress |
| Item 3 — Stepped Glow, Night Lighting & Uncapped Dev Bench | Part 1 | Remaining Deluxe renderer bits fold into Phase `3.2a` (Wave 3 VFX) | Still planned |
| Item 4 — Effect Designer v4 + Four Deluxe Presets | Part 1 | Phase `3.2b`, right after `3.2a` | Still planned, explicitly added in r3 |
| Item 4–6 — Bake Sketchbook | Part 2 | Phase `1c.1` (`A1-1a`–`A1-1h`) + Phase `1c.4` (`SB-1…` + `A4`/`A5` colourblind linter) | Still planned |
| Item 5 — `24×28` Character Base & Walk Cycles | Part 2 | Phase `1c.2` (`A2-1d` `bodyBase` + `B1`–`B4` master bases + walks) | Still planned |
| Item 6 — Fantasy + Neon Starter Art Packs | Part 2 | Phase `1c.5`, alongside the Hero Art revisit | Still planned, explicitly added in r3 |
| LEGO Parts Kit (composable architectural parts) | Part 2 sibling | Phase `1c.6` | Still planned, explicitly added in r3 |
| Sprite Fitter A ("Stand right", bridge to Milestone 2) | Part 2 sibling | Phase `1c.7`, after `1c.5`/`1c.6` once the baked reference is locked | Still planned, explicitly added in r3 |
| Item 7 — Combat Room Mechanics (QTE Reaction Window) | Part 3 | Phase `1a` (`C1`–`C2` Presentation Prototype) + Phase `2` (`2.1`–`2.4`: tactical loop, `src/sim/reaction.ts` QTE Reaction Window, Tap / Swipe Clash / Dice, posture/reflect, Boss Arena sandbox) | Still planned, upgraded |
| Item 8 — Milestone 2 & 3 | — | Phase 5 (later) | Later |

Cross-cutting: the **Shared Sibling Tools Framework** (shared 390×844 Full-Screen Studio Sheet shell, shared palette/lighting/recipe language, `TE-*` share codes) applies to Effect Designer v4 (`3.2b`), Bake Sketchbook (`1c.4`) and Sprite Fitter A (`1c.7`).

### Phase 0 — Finish `M1-1o` r1 + Clean-Code & Regression Sweep
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 0.1 `M1-1o` r1 | `ChatA` → CoS → QA | Slice D Toy-Box skin + P0-1 Test units + Recentre/Blank framing | Handback pushed (`9338599e`) | 1 |
| 0.2 Sweep slice S1 — touch overlaps & Blank cells | EA kit, QA verify | P1-2 Test Dismiss covered by rail toggle; P1-3 Effects toast over "Reset to default"; QA note `Changed · Undo` toast overlapping `Add here` / `Pick a unit`; `M1-1n` non-blocking note: `Changed · Undo` also covers the collapsed tray strip (~6 s after adding a stage); P1-1 Blank cells <44 px | 0.1 merged | 1 |
| 0.3 Sweep slice S2 (`S2a`/`S2b`) — labels & cleanup | EA kit, QA verify | P1-5 Objects drawer raw slugs via `friendlyName()`, also the collapsed Objects strip pill (raw `house-red-32`); P1-6 Lighting rail label; P2-1…P2-4, P2-6…P2-8 dead CSS, unused exports/params, shared `esc`, pointer dispatcher; **P2-9 part 2** `GL Driver Message ... GPU stall due to ReadPixels` warnings on Test open (verify one-time CPU alpha read at `tools/play-stage/page.ts:83` vs per-frame GL readback). **Skip P2-5 and P2-9 part 1**: both live in permanent-pinned `src/types/core-types.ts` (deferred unless the CEO explicitly approves unpinning). P1-4 is already resolved in `M1-1o` r1. **EA r3 size guard:** if `S2` nears ~340 counted lines, split it cleanly into **`S2a`** (P1-5/P1-6 labels + P2-9 part 2 ReadPixels audit) and **`S2b`** (dead CSS/exports + shared `esc` + `home.ts` pointer dedup) so it stays under the 350 target / 400 cap | 0.2 | 1 (2 if split) |
| Gate | QA | Full Blank & Demo live touch re-audit at `390×844` / `360×800`; Test draws units; include the unpainted-Blank edge case (Blank + placed units with no paint, `pre-sweep-blank-demo-audit.md`); regression-check the P1-4 hub pill | 0.3 | — |

### Phase 1a — Combat Presentation Prototype (Track C, Wave 1)
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 1a.1 `C1` = Mega Doc `P1` Combat Presentation Bridge | EA + BL | `combat-cues.ts` (EA-R6) with atomic `flushImpact(actionId)` latch on `raf-driver.ts` (`~45` lines, bound to clip `contact`/`at-hit`, shaped for `chain: "post-impact"`, zero dead air — Dash Slash impact frame clears Tripwire in lockstep with HP chip-drain/hit-stop/ink-flash/pops), clip points/events into `SceneAsset`, **`5×7` crisp pixel bitmap font** (integer Nearest-Neighbor `×2`/`×3`/`×4`, 1 px 8-way outline) for world-band damage pops (`#FFFFFF` `×4` → `#FFD65A` `×3`, `#781E14` shadow) & `STUNNED!`/`CRIT!`/`COUNTER!` badges (`#0A1622` plate, `#F8CC48` + `#48F4FF` double border), elite (`#D6AA46`/`#E83842`/`#FFF0C8` chip-drain tail) & ally (`#38D6DE`) HP bars, grounded `(6,8,14)` a165 contact ellipses, `reduce`/`shake` wiring (`arbiter-tactical-style-bible.md`) | Phase 0 gate | 1 (~280–320) |
| 1a.2 `C2` = Mega Doc `P2` Tactical Choreography & Demo preset | EA + UX | `stopCritMaxMs 320`, `shake_dir diag`, 90 ms dark `#0C0A24` a225 `inkflash` (pausing rain streaks), `dash_through`/`blink` afterimages, **midnight-indigo rain stage (`#101420`–`#1C2334`) + 3-accent palette (`#48F4FF`/`#F8CC48`/`#E83842`) + stepped native-grid low-alpha light halos (zero Gaussian blur)** (`arbiter-tactical-style-bible.md`); data-only Combat Demo preset (runtime-only preset structs until the effect schema lands in 3.1) with **both MC Arbiter V2-B and player-controlled Ghost Kestrel** from Day 1 against **2 active enemies** (keeping the board uncluttered) (synergistic 2-unit combo style: Kestrel Tripwire / `STUNNED!` setup + `#38D6DE` ally HP bar → Arbiter Iaido Basic, Dash-Through, Crit/KO, CEO Execution Move; Kestrel robot-summoning parked for later). **EA r3 boundary:** the temporary preset structs stay strictly in a small data file under `tools/play-stage/` (zero temporary fields in `src/types/` or `src/sim/`), so 3.1 swaps them cleanly to canonical `answers` | 1a.1 | 1 (~260–310) |
| Gate | CEO phone test | CEO plays the Combat Demo preset in the in-browser Maker preview; §1.2 budgets | 1a.2 merged | — |

### Phase 1b — Maker Toy-Box Unit Editor (Track M)
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 1b.1 `U-1a` | EA + UX | Units list full-row tap, `•••` Edit, bottom toast, Unit sheet home, tabs (Abilities default), Stats rows with inline `↺` | Phase 0 (Toy-Box tokens from Slice D) | 1 |
| 1b.2 `U-1b` | EA + UX | Preview-on-stage card + read-only Art tab (handles `sprite: null`) | 1b.1 | 1 |
| 1b.3 `U-2a` | EA + UX | Abilities tab cards, bottom Add, picker restyle with Search on top | 1b.2 | 1 |
| 1b.4 `U-3` | EA + UX | Ability details, Reach pills + `7×7` grid, full-bleed effect preview, static effect cards | 1b.3 | 1 |
| 1b.5 Dedicated `32×32` NN dialogue busts | UX art, DSK format | Bust assets for slice cast (Arbiter, Ghost Kestrel, Keeper Bram, Hooded Mage, Pell, Dual-Blade, Skeleton Hunter); NN default | Can be authored as art any time; the bust asset slot lands with the DSK schema step 3.3a and the dialogue card in 3.3b | art only |

All Phase 1b slices follow the §2.2 standing UX constraints.

### Phase 1c — Art Pipeline Foundation (Track M)
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 1c.1 `art-recipe` v2 Wave 1 | EA + DSK | `A1-1a`–`A1-1h`: op-ID attribution, Art Health lint I/II, 1× readability gate, Bayer/textures, reference palette + underlay, debug panels + Roll 4, sel-out + AO | Phase 0 | 8 |
| 1c.2 `DSK-v2` format CN (`CN-037+`) + Wave 2 | DSK + EA | v2 schema/readers; `A2-1a`–`A2-1j`: SDF, booleans, finish wiring, `bodyBase` + sockets, `mirrorX` + auto shadow, normal maps, seamless tiles, autotiles, `cleanEdge` core + rotation | 1c.1 | 1 + 10 |
| 1c.3 AI Blindfold Gauntlet lint/macros | DSK + UX | `M1`–`M8` macros + tightened `recipe-lint` v1, as their **own small slice (~200 lines)** rather than overstuffing the `A1-1b`/`A1-1c` lint slices past 350 lines (EA r3) | 1c.1 lint slices | 1 |
| 1c.4 Bake Sketchbook UI + colourblind linter (built once) | UX + EA + DSK | `SB-1…`: page shell, drop-in reference, 4-panel toggle, Roll 4 strip; **`A4`** offline Viénot–Brettel + CIEDE2000 maths; **`A5`** dual-layer Colourblind Linter (plain-English UI, scientific JSON for Copy-for-AI) | 1c.1 panels + palette | ~4–5 |
| 1c.5 Hero art revisit + **Fantasy & Neon Starter Art Packs** (original Item 6) | UX | Upgrade Prodigy from the locked `P1 v8` baseline, lean into wide-hat/shinobi silhouette, House 4/5 polish (Frost Jarl pick, Runic Shogun, Grail Ronin) — using the new tools. Plus the **Fantasy starter pack** (incl. tree foliage/depth upgrade) and the **Neon Metropolis pack** (animated rain, steam, flickering signs), authored in the new Bake Sketchbook + `art-recipe` v2 | 1c.2 + 1c.4 | art only |
| 1c.6 **LEGO Parts Kit** (composable architectural parts) | UX + EA | Hero baked buildings (cottage, barn, windmill, neon storefronts) split into named reusable parts — walls, roofs, doors, windows, chimneys, trim — with snap anchors and palette-ramp swaps, built on the `A2-1d` sockets; `art-recipe` v1 untouched | 1c.2 + 1c.5 | per kit |
| 1c.7 **Sprite Fitter A** ("Stand right", bridge to Milestone 2) | EA + UX | Imported sheet fitting to the baked unit look: pixel-density detection and collapse to 1×, foot alignment, integer scaling to the live baked height, tone/outline fit, tap-to-mark feet. Slotted after 1c.5/1c.6 once the `24×28` Character Base and Fantasy/Neon Starter Packs lock the baked reference (roadmap L389). Opt-in, deterministic fitter record, explicit px anchor (never `"auto"`), bake goldens untouched. Later Fitter phases B–D follow | 1c.5, 1c.6 | per kit |

*Dependency note:* sockets (`A2-1d`) let combat FX anchor to `tip`/`hand`/`foot`/`head` (the "Blender modifiers" idea). `C1` passes the existing clip points, so combat does not wait for Wave 2; socket-anchored modifiers are adopted when `A2-1d` lands.

### Phase 2 — Combat & Gameplay Core ("For Honor meets Sekiro for turn-based mobile, still a tactics grid")
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 2.1 Stat caps | DSK + EA | `unit_hp 1..999`, `unit_atk 0..99` slider caps; defaults unchanged | 1a | 1 (small) |
| 2.2 Tactical loop | Modes + EA + BL | Intent telegraphs + colourblind patterns, `stunned` + `bonus_vs_status`, `tripwire`, `dash_through` + facing flip, crit/bonus rules, action pips, 1-tap Retry, Counter-Stance; plus **Wave Cap, Role Gating & Tactical Flow** (default 2 active enemies / 3 max on phones, `boss` = 2 slots; post-combo `unit.died` wave spawns ≥2 tiles clear with `actedThisTurn: true`; role caps `max 1` caster/trapper/bruiser/boss & `max 2` strikers, `no_back_to_back_same_role`, `maxTelegraphsPerBeat = 1`; staggered enemy move ranges e.g. 3-tile rushers vs 1-tile heavies + self-rooting multi-turn ranged telegraphs tuned for ≥70% intended tactical flow) | 2.1 | ~3–4 |
| 2.3 Active combat Wave 2 | Modes + BL + EA | Reaction hook + Tap Timing grades (`src/sim/reaction.ts`), QTE styles `Tap Timing` + `Swipe Clash` (active mobile defaults) and `Dice Roll` (zero-reflex / tabletop / accessibility option), all emitting the same normalized grade; QTE target UI + safe zones + no-repeat sectors + `qte_mode` accessibility, posture + break, `reflect-shield`, optional combo cues; Dual-Window Rule. **EA r3 ruling — strict `sim`/`runtime` split:** `src/sim/reaction.ts` stays 100% pure, deterministic and clock-free: it grades a supplied integer `offsetMs` (or `"auto"`/`"skip"` under `qte_mode`) into `perfect \| good \| late \| miss` and returns deterministic combat modifiers. The single `raf-driver.ts` clock, randomized non-repeating `S0`–`S5` sectors (`80 px` min distance), the `thumb_pinned` corner anchor and the QTE target UI stay strictly in `src/runtime/` (`tools/play-stage/` and the exported runtime HUD). Replays log only `{ beat, offsetMs }` (or the grade) and stay 100% deterministic. `thumb_pinned` uses a simple lower-right / lower-left corner anchor above the existing dock, then hands off to `A2`'s full thumb deck in 4.1, so 2.3 is not blocked on Phase 4. **Autonomous Rescue Assist interrupts (2.2–2.3):** `control: "ally_auto"` (`ALLY_AUTO_RESOLVE` after `PLAYER_TURN`), `POST_HIT_INTERRUPT` (`maxInterruptDepth: 1`, Law 13), deterministic nearest-open-tile teleport picker, `chain: "post-impact"` `RESCUE!` callout/blast on frame 0 after enemy hit-stop, and zero-code `rescue-assist` Maker UX behaviour card (`beat_cleanup: "on_impact"` default on traps/statuses). **Tag-Team Special Attack core (2.3):** Pre-Attack Cut-In Strip Banner on `steadyUi()` (reusing `1b.5` `32×32` NN busts + `C1` `5×7` font), integer-stepped Charge-Zoom (`4× → 6× → 8×` native = crisp `1.0× → 1.5× → 2.0×`, **Spotlight** default FX), and Mid-Zoom QTE Pass / Lighthearted Miss reusing `qte-counter` (`qte_role: "attack_cast"`, `on_miss_behavior: "fizzle_smoke"`, `qte_miss_bubble` e.g. `HAND JAMMED!`; auto-passes as `GOOD` when `qte_mode` is `off`/`auto_resolve`) | 2.2 | ~4–5 |
| 2.4 Boss Arena sandbox | Modes + BL | Map 3 `vs_map3_boss_arena` `9×11`, Skeleton Hunter (300 HP + `posture_max: 60`) with `phase2_below: 65` / `phase3_below: 30` triggers and Map 3 Bone-Trap floor hazards; posture re-tune (~3-turn duel) as standalone playable prototype, including playable **Tag-Team Special Attack** test (MC Arbiter + Ghost Kestrel with Spotlight default FX) | 2.3 | ~2 |
| Gate | CEO phone test | Combat Quality Milestone combo 1:1 in-engine; §1.2 budgets | 2.4 | — |

### Phase 3 — VFX Polish & Flagship 3-Map Vertical Slice
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 3.1 Effect data knobs + catalogue sync | DSK + BL | **Before Wave 3 VFX.** **Decoupled from Pyramid `CAT31`** (EA r3; Pyramid stays deferred past Milestone 2): DSK optional effect `answers` (`flash_ramp`, `lethal_finish`, `weight_tier`, `arrival_style` incl. `leap`, `shake_dir`, `detonation_delay_ms`, `callout_badge`, QTE presentation answers, plus optional Tag-Team Special knobs: `cutin_style`/`cutin_portraits` semantic roles `"caster"`/`"caster_and_partner"`/`cutin_title`/`cutin_accent`/`charge_zoom`/`charge_zoom_ms`/`qte_role: "attack_cast"`/`on_miss_behavior: "fizzle_smoke"`/`qte_miss_bubble` — zero format bump, ~120 B deflated in `TE-FX1`, `cutin_title` & `qte_miss_bubble` flagged localizable for Phase 4.4 Translator; plus Chained Branching-QTE Climax & Orbital Overlay Cutaway knobs: `prompt_count`/`qte_steps` (`1..3`, Law 13 cap `≤5`), `chain_rule`, `on_perfect`/`on_non_perfect` outcome cards + `story_flag_set`, `qte_mode` off/auto fairness (`2-button choice card` or `always_perfect`, never auto-sacrifice), `cutaway_ref` preset/`art-recipe` v2 ID (`TE-FX1` ~400–800 B, localizable `cutaway_caption`), and selectable cutaway pacing/return transition `snappy_direct` [v5, default-pacing frontrunner] | `direct_impact` [v6] | `enemy_cancel_cutback` [v7]) + Behaviour Librarian catalogue pass (`qte-counter` incl. `attack_cast`, `posture-guard`, `rescue-assist`, `"reflect"` on `shield-immunity`, leap knobs on `step-pattern`, 1-tap `Weight Tier` + 6 combat-feel and 15 active-combat banned combos, syncing `catalogue.ts` directly to the combat-feel + active-combat rev past rev 26 without waiting for `CAT31`) | Phase 2 | 1–2 |
| 3.2a Wave 3 VFX (EA-R5, build once) | UX + EA | Reads the canonical knob names from 3.1 on day 1 (no hardcode-then-refactor): `flash_ramp`, per-step FX strips, 3-band smears + spark streaks, burn-edge KO dissolve, sprite-sampled motes, stepped bloom, 3-plane stacking; finish CEO Execution Move strips. "Blender modifiers": `follow: spring` secondary motion, `180 ms` radial shockwave UV ring, normal-map `fx-light`, socket anchors; **Combat Test Realm diagnostic overlay**. **`reduce` branch wired up front** (`flash_ramp`/`shake`: swap the 2-frame white/invert strobe for a soft rim-pulse + shake off, keeping hit-stop and impact sparks) so `feel.ts` is not touched again in 4.3. Also absorbs the remaining **Item 3** Deluxe renderer bits (Stepped Glow, Night Lighting — matching `arbiter-tactical-style-bible.md` stepped native-grid halos & 3–4 stop hard-band cel-shading with zero Gaussian blur) and the uncapped dev bench; plus all **4 procedural Charge-Zoom FX presets** (`Spotlight`, `Focus Lines`, `Letterbox + Electric Arcs`, `Floor Rune Shockwave`) with Law 13 caps, zero blur, and `A7` Reduced Flash / Calm Mode fallbacks (`stopFlashMs: 50`, softened zoom/strobing); plus Chained Branching-QTE Climax (`1..3` random-position prompts, thumb-safe `≥56×56 px`, `≥72 px` spacing, `once_per_battle` cap) and procedural pixel-art overlay cutaway (`≤160×120` NN, `≤4` layers over paused stage, no map unload/PNGs) supporting `snappy_direct` (v5, ~0.6 s snappy orbit, default-pacing frontrunner), `direct_impact` (v6, ~1.89 s slower orbit), and `enemy_cancel_cutback` (v7, ~570 ms enemy telegraph cancel) cutaway pacing/return transitions, and <350 ms reverse-scanline wave materialize FX (clean fade in Reduced Flash) | 3.1 | ~3–4 |
| 3.2b **Effect Designer v4 + Four Deluxe Presets** (original Item 4, closes Part 1) | UX + EA | Kids' mode first (`Pick`/`Mix`/`Roll`/8 colour chips/`Power`, silent Fit), Pro mode (v3) underneath, Classic/Deluxe switch with automatic runtime fallback; the 4 Deluxe presets gated 1:1 on both phones per §1.2. Built right after 3.2a so the VFX engine is built once (`EA-R5`); uses the Shared Sibling Tools Studio Sheet shell; includes **Tag-Team Special Maker UI** (two collapsed optional toggle cards + 1-tap 4-card Charge-Zoom FX picker + editable `qte_miss_bubble`, restricted to Heavy/Signature/Ultimate moves so basic attacks never stall) and Chained Branching-QTE Climax / Cutaway Pacing & Return (`v5` snappy ~0.6 s direct [default frontrunner] vs `v6` slower ~1.89 s direct vs `v7` cancel cut-back) creator cards, plus 4-step `wave-encounter` creator UI (Active Cap → Wave Trigger → Role Rules → Spawn Telegraph) | 3.2a | per kit |
| 3.3a Story/save schema step | DSK (+ BL) | Small CN ahead of 3.3b: story flag store / progress block (`chest_opened`, `boss_defeated`, `met_bram`, `shrine_rested`, plus branching-QTE outcome flags such as `kestrel_survived` / `kestrel_sacrificed`), entry autosave / shrine checkpoint save shape, `32×32` dialogue bust asset slot (1b.5 → 3.3b) | 3.1 | 1 (CN + small) |
| 3.3b 3-Map Day-1 Demo | Modes + BL + EA + DSK | Map 1 town + Map 2 dungeon, links L1–L5; `Safe` stage kind suppressing combat/QTE/action-budget UI on Map 1 (`Safe` ↔ `Battle` transition); Map 2 environmental hazard tiles and non-reactive `slime` default; story scenes/triggers/flags, shrines/chest, link locks, retry from entry autosave, `32×32` NN dialogue card, companion slot, enemy special moves; 60 s trailer shot-list from in-engine moments | 3.2b, 3.3a, 1b.5 | ~5–7 |
| Gate | CEO | Combat Quality Milestone met → social campaigns allowed only with `SEND`; §1.2 budgets | 3.3b | — |

### Phase 4 — Offline Accessibility & Novelist Suite
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 4.1 Comfort + One-Handed Thumb-Play | UX + EA | `A1` settings store, `A2` full thumb deck / layouts (D-pad nudged up; takes over the 2.3 corner anchor), `A3` quick drawer | Phase 3 | 3 |
| CEO phone test | CEO | Real thumb-reach test on his phone; §1.2 budgets | 4.1 | — |
| 4.2 Readable Dialogue | UX + DSK | `A6` only — `A4`/`A5` colourblind linter already built once in 1c.4 (saves 2 duplicate slices) | 4.1, 1c.4 | 1 |
| 4.3 Captions, novelist hooks, Reduced Flash check | UX + BL | `A8` captions + hook strip; `A7` verifies/extends the `reduce` mapping already wired in 3.2a | 3.2a, 4.2 | 1–2 |
| 4.4 Story / Translator / Literature helpers | BL + DSK | 35 deterministic offline story-linter rules; 4-chip `Storyteller / Tone / Glossary / Language` strip; 1.2 s max-2 stacked visual SFX captions; offline CSV/JSON string-table export/import + glossary consistency checks; narrative triggers | 3.3b story model | ~3 |

All Phase 4 Maker slices follow the §2.2 standing UX constraints.

### Phase 5 — Milestone 2 Home, Share Codes & Extension Kit
| Step | Owner | Scope | Depends on | Slices |
|---|---|---|---|---|
| 5.1 Home `Maker · Profile · Store` | UX + EA | 3-tab Home, Level/Gold pills | Phase 1b | ~2 |
| 5.2 Offline Achievements / XP / Gold + guaranteed milestone chests | DSK + EA | Local-only profile store, separate from `tile-project` v6 saves, never included in exported games or `TE-*` codes; zero RNG | 5.1 | ~2 |
| 5.3 Store direct-unlock tree | UX + DSK | Three offline unlock branches in the same local-only profile store; core tools never locked; no online marketplace at launch | 5.2 | ~2 |
| 5.4 `TE-*` share codes & Prompt Kit | DSK + BP | `CN-036` codec, one Paste box, 3-tier recovery, prompt templates; Android WebView covered (`0x00` raw fallback + bounded pure-TS inflate); playbook launch gated on Combat Quality Milestone + `SEND` | 1c.2 (v2 recipes), 5.1 | ~2–3 |
| 5.5 Extension Kit / Modding | EA + DSK | Creator/modding feature; CEO plans to test with Grok 4.8 | APK review | TBD |
| Later | — | Milestone 2.0 items: Energy Bar 2.0 resource bar, Kestrel Summons & Field Obstacles, Cutscene Director (full multi-scene custom cutaways & `TE-SCN2` multi-asset share bundles); Milestone 3 two-client early access; Dungeon core, Talent Tree, Level Seed | 5.x | TBD |

---

## 4. Open CEO Decisions / Gates Still Waiting

1. **`M1-1o` r1 handback** (pushed at `9338599e`): CoS verification and QA review, then CEO typed merge OK in QA's chat (normal step gate).
2. **Order after Phase 0:** Combat Presentation Prototype first (recommended here and confirmed by Engine Architect in r3) or Unit Editor first (22 Dec queue). Only needed if the CEO disagrees with the recommendation. EA's implementation order is locked in §3.0.
3. **Combo follow-up cues** on or off for the vertical slice (Modes defaulted `off`).
4. **Frost Jarl pick** (`FJ-A` vs `FJ-B`) — parked with pre-tools art; can wait until Phase 1c.5.
5. **Course 6 permission** (university courses at learn.grok.com; Course 5 done, recommended next: Grok Bot Best Practices).
6. **Repo private** — CEO said "Lets private the repo"; needs his typed `SEND`. Not confirmed done.
7. **Phone tests** when ready (§1.2 budgets): Combat Demo preset (end of Phase 1a), Combat Quality Milestone combo (end of Phase 2), 3-Map Demo (end of Phase 3), One-Handed thumb-reach test (Phase 4).
8. **gh-pages publish** only with typed OK naming the commit in QA's chat, when a preview build is proposed.
9. **Unpinning `src/types/core-types.ts`** for P2-5 / P2-9 part 1 — only if the CEO explicitly approves; otherwise skipped.

Team-internal sign-offs (not CEO):
- **CLEARED — Modes (4):** `late` as 4th grade; creator-side `fixed` anchor; Librarian §2.8 reflect/cue additions; `80 px` min distance + `S0`–`S5` no-repeat sector rule.
- **CLEARED — DSK:** mid-battle save — persist per-unit `posture` (`0..posture_max`, clamped on load) if mid-battle resume is supported; QTE `lastSector` (`S0`–`S5`) stays transient, never persisted.
- **CLEARED — EA:** in-sim tap grading (Phase 2.3) — strict `sim`/`runtime` split: `src/sim/reaction.ts` is pure, deterministic and clock-free (grades a supplied integer `offsetMs` or `"auto"`/`"skip"` into `perfect | good | late | miss`); clock, sectors, `thumb_pinned` anchor and QTE UI live in `src/runtime/`; replays log only `{ beat, offsetMs }` (or grade).
- **CLEARED — EA:** `Swipe Clash` **joins** `Dice Roll` in Phase 2.3 (does not replace it); `Tap Timing` + `Swipe Clash` are the mobile defaults, `Dice Roll` the accessibility option; all emit one normalized grade.
- **Open — UX↔BL:** alignment items for story helpers.

---

## 5. Deferred / Parked Items

- Prodigy art passes — paused until `art-recipe` v2 + Bake Sketchbook exist (Phase 1c.5); temporary baseline `P1 v8`.
- Wide-hat / shinobi signature silhouette push — after `art-recipe` v2 tools.
- House 4/5 polish queue (Frost Jarl, Runic Shogun, Grail Ronin) — with pre-tools art pause.
- Remaining P1/P2 audit items — Phase 0 sweep; P2-5 and P2-9 part 1 skipped (pinned `core-types.ts`).
- `U-2b` 7 goal tiles — until more than 2 abilities are wired.
- Optional `art-recipe` v2.1 addendum (VFX role/category, non-humanoid `bodyBase` templates, `star` primitive) — after Wave 2.
- Wave 3 VFX strips — Phase 3.2a (EA-R5).
- Effect Designer v4 + Four Deluxe Presets (original Item 4) — Phase 3.2b.
- Fantasy + Neon Starter Art Packs, LEGO Parts Kit, Sprite Fitter A — Phase 1c.5, 1c.6, 1c.7.
- Energy Bar 2.0 resource bar, Kestrel Summons & Field Obstacles 2.0 (`qte-clash-and-energy-bar-2.0.md`, `kestrel-summons-and-field-obstacles-2.0.md`), Warden Slam, Disciple kit, leaps, mech attacks as presets — after first combat prototype, Milestone 2.0.
- Full 3-map links, XP/levels, independent Ghost Kestrel AI, and Kestrel's **robot-summoning ability** — out of combat prototype v1 (player-controlled Ghost Kestrel is **in** Phase 1a Combat Test Realm from Day 1).
- Dungeon core v1, Talent Tree, Level Seed, Milestone 3 early access — after items 1–7 of the post-RE order.
- Online asset marketplace — paused for launch (Milestone 2).
- **Pyramid / Triangle System** (`PY1–PY7` + r3 skilling addendum `D13`, CEO-approved 2 Dec) — deferred past M2.
- **Cozy Showcase & Turn-Based Stealth** (`STEALTH-SLIMES-proposed.md` r9 §15's 18 parked CEO items; `COZY-GDD-draft.md` 3-area house edit) — deferred past M2.
- **Long-term mode order (CEO, 9 Nov):** Grid tactics → Idle RPG → Tower Defence; Turn-based menu RPG (HSR-style) & RTS parked as later bigger modes.
- Deferred catalogue passes: `neutral-roamer` walk knobs (before C4a), `npc-role` vendor/seller (before 35c) & visitor/schedule (before C4b), `tool-swing` gather props (before 35b), `objective-walker` (before C6b), `craft-station` / `skill-tracks` (r3).
- Box-path cleanup of `behaviour-library/behaviours.json` (`COS-55`) — before any public/external release.
- Village/sun lighting polish — shelved (18 Dec).

---

## 6. Source Specs (by filename)

`maker-chrome-cleanup-m1-1l-1m.md` · `unit-editor-toybox-redesign.md` · `pre-sweep-blank-demo-audit.md` · `step-m1-1o.md` · `step-m1-1o-r1-kit-review.md` · `offline-art-vfx-3wave-ux.md` · `art-recipe-v2-data-contract.md` · `art-recipe-v2-bake-sketchbook-arch.md` · `ai-blindfold-gauntlet-lint-macros.md` · `ai-blindfold-gauntlet/ai-blindfold-fix-rules.md` · `m2-home-profile-store-and-portraits-ux.md` · `te-share-code-prompt-kit-spec.md` · `te-prompt-kit-creator-playbook.md` · `accessibility-novelist-suite/accessibility-novelist-suite-ux.md` · `accessibility-novelist-story-helpers.md` · `vertical-slice-modes-grid-design.md` · `vertical-slice-story-encounters.md` · `combat-feel-research/combat-feel-weight-tiers.md` · `combat-feel-research/combat-architecture-mega-doc.md` · `active-combat-qte-turn-flow-and-mobile-ux.md` · `active-combat-qte-parry-reflect-behaviours.md` · `qte-clash-and-energy-bar-2.0.md` · `kestrel-summons-and-field-obstacles-2.0.md` · `learn-grok/course-05-cloud-agents-and-automations.md` · `docs/maker/roadmap.md` (Locked Post-Pause Order, L378–392) · `arbiter-tactical-style-bible.md` (locked 23 Dec) · Sprite Fitter spec r2.
