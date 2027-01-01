# Phase 1c.4 combat-first step order

Base: `ce805073c896c53ffd4cf99e96474598ba4faca0` (origin/main). Requested by CoS (ask-hs24fb, ask-eih65z). CoS adopted Order B and the new MO-1f step (ask-m5ucks). CoS relayed the CEO's typed words confirming that the combat path goes first as "Lets do that". Precedence: CEO-locked, then CoS, then EA.

**Order B, combat fast path, is ADOPTED** by CoS (ask-m5ucks). This annex supersedes the build orders in `docs/maker/phase-1c4-slice-plan.md` (plan note 48, the numbered Phase 1c.5 list and the earlier Phase 1c.4 order) and `docs/maker/phase-1c4-checklist.md`. Where older wording in the checklist, plan notes or the CTR annex disagrees, this annex and the amended plan rows apply. The goal is the shortest path to the playable `docs/maker/combat-test-realm.md`.

Dependencies are taken from each plan row's Depends-on cell. † marks the repeated conditional CN-039 outline gate: if a port uses recipe-level outline `"none"`, it needs DSK's CN-039 addendum and its implementing slice (plan note 53). A2-1m1 already merged recipe-level outline `"none"` support. Where a row names no other plan step, the table says "no stated dependency".

**Superseded alternative — Order A, sequencing only:** Order A kept every original dependency, with 32 steps in Tier 1 and CW-1 at step 31. It is not to be built.

## Done or in flight — not reordered

- **Done (merged):** A4-1, SB-1a, SB-1a2, A2-1k, SB-1b, SB-1r, A2-1n, AR-1a, AR-1b, SB-1b1, SB-1b2a, SB-1b2b, SB-1c, P-1, A2-1m1. Recent merges: SB-1c (PR #251), P-1 (PR #252) and A2-1m1 (PR #253).
- **In flight:** A2-1m2, the remaining half of A2-1m (`finish.holes`), is with the builder. Steps that depend on A2-1m wait for it.

## Adopted changes

- **B1. W-2 and FO-4 (CoS ruling, 1 Jan 2027, ask-m5ucks):** the two combined tests moved word for word from W-2 to FO-4's Done means in the plan, together with their combined fixture and the visual evidence for a walk with sway. W-2 now depends on W-1 and tests clip playback alone on a test-only map with W-1's synthetic fixtures; it keeps its LOCKED gated phone rows. FO-4 now also depends on W-2. The clip frame is still chosen first and sway applies on top. Net test coverage is unchanged. FO-4's kit respects its existing split rule if the added tests push it over 400 lines.
- **B2. FO-1 gate (adopted ordering change):** FO-1's "Phase 1c.4 done" is an ordering gate; its row gives no technical reason for it. Under the adopted order it applies to scenery only, and FO-1 still waits for all of Phase 1c.4 in Tier 2. FO-1 still needs CN-040 and the project-format document revision, FO-2 still needs FO-1 and A2-1m, and A2-1m still lands before Phase 1c.5 art (plan line 17).
- **B3. Other dependencies (adopted ordering changes):** AR-1c, A4-2 and A5-1–A5-3 reached combat only through FO-1's gate and now follow combat in Tier 2, keeping their own order. W-1 no longer waits for P-2: that dependency was ordering only, and this annex overrides P-2 in W-1's Depends-on cell. Kept as real dependencies: P-2 before the Arbiter ports, which use `vary.materials`; N-1 before the Arbiter and Kestrel ports, which use its palette ramps; and the rest of the clip, port and motion chain.
- **FO-1 goldens:** steps that land before FO-1 compare against every golden that exists at that time. FO-1 reruns the affected earlier compatibility checks against the new FO-1 goldens. No existing baseline is skipped.

## Tier 1 — adopted Order B combat path

24 steps: 22 before CW-1, then CW-1 at step 23, then FX-1a. The 22 steps before CW-1 are N-1 and P-2 (2 character-data steps), W-1, W-2 and W-2b (3 clip steps), 10 character-port steps, 6 motion steps including MO-1f, and CW-1a. CW-1 lands 8 steps earlier than under the superseded Order A. Counts exclude the in-flight A2-1m2; if MO-1f splits, both of its parts come before CW-1, which adds one build step.

| # | Step | Scope | Depends on | Why this tier |
|---|---|---|---|---|
| 1 | N-1 | Neon and night palette ramps, including character port colours | no stated dependency on another plan step; gate: satisfied — UX sign-off for all seven ramps and EA N1-R2 are on main (project-format r53, `docs/maker/n-1-ramps-decision.md` §2); no CN needed (EA N1-R1) | Arbiter and Kestrel use N-1 palette ramps (B3) |
| 2 | P-2 | Roll 4 vary.materials slot and material remap | no stated dependency on another plan step; gate: a DSK CN (number pending, "CN-TBD (DSK)") | Arbiter recolours use P-2 vary.materials (B3) |
| 3 | W-1 | Recipe frame clips and atlas bake | a DSK CN (CN-TBD), blocked until it lands; otherwise no stated dependency under Order B (P-2 removed, B3) | Clip data and atlases for ports and motion; can start after its DSK gate |
| 4 | W-2 | Play-stage clip playback on the shared clock | W-1 (FO-4 removed, B1) | Clip playback for W-2b and motion |
| 5 | W-2b | Per-frame timing, offsets and impact data for recipe clips | W-1, W-2, a DSK CN (CN-TBD, DSK) and whichever slice implements it (conditional: unless DSK confirms that W-1's landed recipe clip format stores per-frame ms, named offset tracks, impact markers with their pre-impact and post-impact cue markers and `hitStop`; note 82) | MO-1a and the character ports depend on it |
| 6 | P-5d1a | Arbiter V2-B sheathed idle and walk_down | W-2b, P-1 (done), P-2, W-1, W-2, N-1 (with the PPL-R6 ramps); outline gate † | Arbiter port; needed by P-5d1b |
| 7 | P-5d1b | Arbiter V2-B walk_right, walk_left and walk_up | W-2b, P-5d1a, P-1 (done), P-2, W-1, W-2, N-1 (with the PPL-R6 ramps); outline gate † | Arbiter port; needed by P-5d2 |
| 8 | P-5d2 | Arbiter V2-B action clips | W-2b, P-5d1b, P-1 (done), P-2, W-1, W-2, N-1 (with the PPL-R6 ramps); outline gate † | Arbiter actions; needed by P-5d3a and P-5d3b |
| 9 | P-5d3a | Arbiter V2-B dash_slash and crit_xcut | W-2b, P-5d2; outline gate † | Combat port, motion or realm wiring |
| 10 | P-5d3b | Arbiter V2-B hit with stagger | W-2b, P-5d3a, P-5d2; outline gate † | Combat port, motion or realm wiring |
| 11 | P-5e1 | Kestrel body | W-2b, W-2, N-1; outline gate † | Combat port, motion or realm wiring |
| 12 | P-5e2 | Kestrel petals and X-beam | W-2b, P-5e1, W-2, N-1, DSK's check of effect-recipe clips and partial alpha before P-5e2 starts, DSK's CN for effect-recipe clips and partial alpha and whichever slice implements it (conditional: only if W-1's existing clip format cannot store and play them as required); outline gate † | Combat port, motion or realm wiring |
| 13 | P-6a | Kurogane Ronin idle and hit | W-2b, W-2; outline gate † | Combat port, motion or realm wiring |
| 14 | P-6b | Kurogane Ronin KO | W-2b, P-6a, W-2; outline gate † | Combat port, motion or realm wiring |
| 15 | P-6c | Ronin approved counter and Ronin starter listing | W-2b, P-6b, W-2; outline gate † | Combat port, motion or realm wiring |
| 16 | MO-1a | Motion tracks and render offset | W-2b, W-1, W-2 | Combat port, motion or realm wiring |
| 17 | MO-1a2 | Measured combat motion tracks | MO-1a, P-5d3a, P-5d3b, P-5e1, P-6a, P-6b, P-6c, DSK decision on adding tracks to published recipe versions (note 76) | Combat port, motion or realm wiring |
| 18 | MO-1e | Generic seeded reaction roll | MO-1a, W-2, a DSK CN (CN-TBD, DSK) and whichever slice implements it (conditional: only if the generic reaction-roll probability or eligibility rule is stored in player projects and no existing field can store it) | Combat port, motion or realm wiring |
| 19 | MO-1f | Enemy CTR fill and block, generic engine hooks, enemy profile and on-bar display | After MO-1e by CoS ruling ask-m5ucks; DSK storage decision if saved in player projects | New step defined in this annex; the realm's two enemies are elites |
| 20 | MO-1b | Camera shake and enemy-counter hook | MO-1e, MO-1a, W-2, a DSK CN (CN-TBD, DSK) and whichever slice implements it (conditional: only if camera shake parameters or enemy-counter triggers are stored in player projects and no existing field can store them) and a conditional DSK CN for the per-cue `hitStop` field and fixed diagonal shake data (note 88), only if these are stored in player projects and no existing field can store them | Combat port, motion or realm wiring |
| 21 | MO-1d | Impact-frame commit and authored hit-stop | MO-1e, MO-1a, MO-1a2, MO-1b, W-2b | Combat port, motion or realm wiring |
| 22 | CW-1a | Generic UNIT-pipe clip playback and data-selected movement clips | W-1, W-2, W-2b, MO-1d | Combat port, motion or realm wiring |
| 23 | CW-1 | Wire the ported characters into the Combat Test Realm | MO-1e, MO-1d, CW-1a, P-5d3a, P-5d3b, P-5e1, P-5e2, P-6a, P-6b, P-6c, W-1, W-2, MO-1a, MO-1a2, MO-1b | First playable point with the ported combat characters |
| 24 | FX-1a | Crit X-cut and delayed cut | CW-1; DSK colours (note 70) | Draws the crit X-cut and delayed dash cut, which existing cues do not fully draw (notes 59, 80, 87) |

## Tier 2 — scenery, remaining effects and tools

40 steps.

| # | Step | Scope | Depends on | Why this tier |
|---|---|---|---|---|
| 25 | AR-1c | Add moss-crate@2 as a starter, using UX's full-fill redo | A2-1m (A2-1m2 in flight) merged; UX's redo delivered | Art starter or colour tool deferred after combat; FO-1 still waits for it |
| 26 | A4-2 | Semantic-colour resolver and colour-lint v1 session report | A4-1 (done) | Art starter or colour tool deferred after combat; FO-1 still waits for it |
| 27 | A5-1 | Colour tab in Sketchbook | A4-2, SB-1c (done) | Art starter or colour tool deferred after combat; FO-1 still waits for it |
| 28 | A5-2 | Auto-Fix Colours and a single undo step for team colours | A5-1 | Art starter or colour tool deferred after combat; FO-1 still waits for it |
| 29 | A5-3 | Play stage reads project team colours to show Auto-Fix in Test | A5-2 | Art starter or colour tool deferred after combat; FO-1 still waits for it |
| 30 | FO-1 | Tile lint kind and additive ops-wrap key | Phase 1c.4 done (A2-1m in flight; AR-1c, A4-2, A5-1–A5-3); CN-040 plus the project-format document revision for the additive keys landed on main, with no schema bump | Starts the scenery chain; keeps its Phase 1c.4 gate |
| 31 | FO-2 | Seeded clump op | FO-1, A2-1m (A2-1m2 in flight) merged, CN-040 landed | Scenery; combat no longer waits for foliage |
| 32 | FO-3 | Cluster-based leaf texture | FO-2 | Scenery; combat no longer waits for foliage |
| 33 | FO-4 | Recipe sway for recipe objects | FO-3, W-2; DSK confirms `objects[].motion` on a recipe object is valid today, or CN-040 landed | Scenery; also carries the combined clip+sway tests moved from W-2 |
| 34 | N-2 | Stepped halo authoring-time op | N-1, A2-1m (A2-1m2 in flight), a DSK check of the new op's recipe fields | Scenery, separate character work or art tool; no combat-path step depends on it |
| 35 | P-5a | Hooded mage starter | W-2b, P-1 (done), P-2, W-1, W-2, N-1 (with the PPL-R6 ramps); outline gate † | Separate character starter; no stated dependency from the combat path |
| 36 | P-5b | Dual-blade rogue starter | W-2b, P-1 (done), P-2, W-1, W-2, N-1 (with the PPL-R6 ramps); outline gate † | Separate character starter; no stated dependency from the combat path |
| 37 | P-5c | Unarmed skeleton starter | W-2b, P-1 (done), P-2, W-1, W-2, N-1 (with the PPL-R6 ramps); outline gate † | Realm roster is Arbiter, Kestrel and two Ronins; no stated dependency from the combat path |
| 38 | FX-1b | Dash speed streak and dash-path chevrons | FX-1a, CW-1, P-5d3a; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 39 | FX-1c | Impact and detonation sparks | FX-1b, CW-1, P-6c; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 40 | FX-1d | KO dissolve and rising motes | FX-1c, CW-1, P-6b; DSK colours (note 70) | CW-1 holds the fallen pose until this lands and does not depend on it |
| 41 | FX-1e | Hit-flash | FX-1d, CW-1; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 42 | FX-1f | Glints and reset blink | FX-1e, CW-1; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 43 | FX-1g | Tile telegraphs and charge vignette | FX-1f, CW-1; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 44 | FX-1h | Kestrel target lock and petal trails | FX-1g, CW-1, P-5e1, P-5e2; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 45 | FX-1i | Tripwire lightning, crackle and stun orbit sparks | FX-1h, CW-1, P-5e2; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 46 | FX-1j | Counter crescent and counter callout | FX-1i, CW-1, P-6c; DSK colours (note 70), MO-1a2 | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 47 | FX-1k | Tripwire tether | FX-1j, FX-1i, CW-1, P-5e2; DSK colours (note 70) | Additional visual cue; CW-1 is playable with existing cues and placeholders |
| 48 | FX-1l | Sprite-shaped afterimages for dash and combat blitz | FX-1b, CW-1, P-5d3a; DSK colours (note 70) | CW-1 already plays the existing bakeAfterimage cue |
| 49 | P-3 | Socket-anchored stamps regression coverage | no stated dependency on another plan step; gate: a DSK check of the existing `at` field on `stamp` ops | Scenery, separate character work or art tool; no combat-path step depends on it |
| 50 | P-4 | Painted body bases for Maker-built characters | P-3, a DSK CN ("CN-TBD (DSK)") | Scenery, separate character work or art tool; no combat-path step depends on it |
| 51 | W-3 | Baked walk animation for characters on painted bases | P-3, P-4, W-2 | Scenery, separate character work or art tool; no combat-path step depends on it |
| 52 | N-3 | Slanted scroll and seeded stepped flicker | FO-4, a DSK CN | Scenery, separate character work or art tool; no combat-path step depends on it |
| 53 | N-4a | Weather overlay lint profile | no stated dependency on another plan step; gate: DSK confirms the overlay profile needs no stored key, or a DSK ruling or CN for that key landed | Scenery, separate character work or art tool; no combat-path step depends on it |
| 54 | N-4b | Two-layer stage rain overlay | N-3, N-4a, A2-1m (A2-1m2 in flight), FO-1, a DSK CN, and phone rows on a dense Neon map | Scenery, separate character work or art tool; no combat-path step depends on it |
| 55 | FO-5 | Decor and tree starter sets, in batches FO-5a, FO-5b, … | FO-4; UX's decor recipes delivered; for tree batches, FO-2 and FO-3 and UX's species recipes delivered | Scenery, separate character work or art tool; no combat-path step depends on it |
| 56 | N-5a | Neon open sign starter | N-2, FO-1; optional FO-2 (only if the recipe uses `clump`) and optional FO-4 (only if the item sways) | Scenery, separate character work or art tool; no combat-path step depends on it |
| 57 | N-5b | Ramen awning starter | N-2, FO-1; optional FO-2 (only if the recipe uses `clump`) and optional FO-4 (only if the item sways) | Scenery, separate character work or art tool; no combat-path step depends on it |
| 58 | N-5c | Neon vending machine starter | N-2, FO-1; optional FO-2 (only if the recipe uses `clump`) and optional FO-4 (only if the item sways) | Scenery, separate character work or art tool; no combat-path step depends on it |
| 59 | N-5d | Wet-road puddle starter | N-2, FO-1; optional FO-2 (only if the recipe uses `clump`) and optional FO-4 (only if the item sways) | Scenery, separate character work or art tool; no combat-path step depends on it |
| 60 | FO-7a | Tall-grass patch, recipe-to-tile-layer path | FO-1 (tile kind and wrap); FO-4 (sway, if the blades sway); DSK confirmation of the frozen-asset conversion | Scenery, separate character work or art tool; no combat-path step depends on it |
| 61 | FO-7b | Walkable tall-grass patch painted as terrain | FO-7a (or the recorded tileset-art fallback); FO-1; FO-4 (the blades sway); DSK ruling on the terrain id | Scenery, separate character work or art tool; no combat-path step depends on it |
| 62 | FO-6 | Maker decor scatter brush | FO-5a; UX's brush spec | Scenery, separate character work or art tool; no combat-path step depends on it |
| 63 | N-6 | Optional reflection smear for puddles | N-4b, N-5d, FO-1; a DSK ruling or CN if `reflectSmear` stores a new recipe key | Scenery, separate character work or art tool; no combat-path step depends on it |
| 64 | SB-2a | In-scene Fantasy/Neon Day/Night preview | Phase 1c.4 (all original steps), Fantasy pack first tiles, FO-7b merged, FO-6 merged | In-scene preview tool after foliage and decor |

## Tier 3 — parked

| Step | Scope | Depends on | Why this tier |
|---|---|---|---|
| MO-1c | Player QTE defence plumbing (MO-R3) | MO-1b, W-2; Modes Designer's ruling on note 79 when Phase 2.3 opens; conditional DSK CN | PARKED with Phase 2.3 |
| MO-1c2 | Player QTE defence tap target | MO-1c; Modes Designer's ruling on note 79 when Phase 2.3 opens | PARKED with Phase 2.3 |
| TAP and DICE CTR input styles | Per-character tap-circle QTE and dice clash (CTR annex section 5) | Parked with MO-1c and MO-1c2; no other stated dependency | PARKED with Phase 2.3 |
| Other parked features (no step ID) | Directional camera shake; variant grid, LEGO parts, share codes and recipe creation/import UI inside Sketchbook | no stated dependency | Remain parked |

## MO-1f — enemy CTR fill and block

CoS adopted this new step (ask-m5ucks). It is defined here and has no row in the plan. It comes directly after MO-1e and before CW-1, so the realm's two elite enemies, Ronin Vanguard and Ronin Blade, have the locked block from the first playable point. Modes Designer owns the rules; Engine Architect owns the engine hooks; UX owns the profile and display design.

**CEO-locked rules, word for word**

- `docs/maker/phase-1c4-checklist.md` line 161 (line 159 at the base): "**Enemy CTR fill (LOCKED):** follow `docs/maker/phase-1c4-ctr-annex.md` section 1 in the later combat-mode phase that Modes Designer assigns. Depends on: the generic per-unit counter resource and the damage-instance cancellation hook. Does not block CW-1."
- `docs/maker/phase-1c4-ctr-annex.md` section 1, line 11: "An elite fills enemy CTR in 4 basic attacks received (`ENEMY_CTR_FILL_ELITE_DEFAULT`). A boss fills it in 2 (`ENEMY_CTR_FILL_BOSS_DEFAULT`). Each basic attack received adds `ENEMY_CTR_FILL_STEP_DEFAULT` = 1."
- `docs/maker/phase-1c4-ctr-annex.md` section 1, line 12: "When full, enemy CTR blocks the next damage instance, whether from an ult, an ability or a basic attack, per the CEO's locked 02:30 GMT words quoted in plan note 89. It then empties."
- `docs/maker/phase-1c4-ctr-annex.md` section 1, line 13: "This is deterministic combat-mode state, with no timers and no randomness. It remains separate from the enemy counter chance in plan note 86."
- `docs/maker/phase-1c4-ctr-annex.md` section 1, line 14: "Tapping an enemy opens its profile, which shows enemy CTR as the player's own profile shows player CTR."
- The same checklist item and CTR annex place this rule in a later combat-mode phase. CoS's ruling ask-m5ucks assigns it to MO-1f before CW-1.

**Scope**

- **Engine hooks:** add a generic per-unit counter resource and a generic damage-instance hook that can cancel the instance (plan note 89). `src/core` and `src/sim` get only these generic hooks. The fill rule and the block rule are game or combat-mode data; no game rule, enemy tier or CTR number goes into core or sim. The maker authors data, and the engine runs the rules.
- **Combat-mode rules:** the fill and block rules above, as deterministic state with no timers and no randomness, targeted through the UNIT pipe. The 30% counter in MO-1e and MO-1b remains separate. Units with no enemy CTR data behave as before; this does not decide whether normal enemies have enemy CTR.
- **PROPOSED (Modes Designer; `docs/maker/phase-1c4-ctr-annex.md` section 8; still not locked on this base):** "Iaido hits never fill enemy CTR." and "A full enemy CTR blocks only the first mark on that enemy, then empties." These are not locked acceptance criteria. Build the hook so that game data can later supply these rules, and enable them only after they are locked.
- **UI part:** tapping an enemy opens its profile, which shows enemy CTR; the on-bar enemy CTR display follows UX's spec `share/game-hud/glass-cannon-ctr-parry/ctr-styles-ux-spec.md` (sha256 `bd96b7ca5693173c20930972b6d3e3a35cf3e9b76ba1aea6633b9c49321d8717`): crimson diamonds, 4 for elites and 2 for bosses, and a single "◆ FULL" at 360 px width (CTR annex sections 6 and 7). Tap targets are at least 44×44 px with at least 8 px gaps.
- **Storage:** DSK decides any new stored field before the step starts building it if the field is saved in player projects.

**Size and split**

Estimated 420–580 counted lines, including tests, which is over 350, so MO-1f splits into two parts. MO-1f2 depends on MO-1f1, and CW-1 comes after both. Their order is MO-1f1 directly after MO-1e; MO-1f2 follows MO-1f1.

- **MO-1f1 (sim and hooks), about 220–300 lines:** the two generic hooks and the data-driven fill and block rules.
- **MO-1f2 (UI), about 200–280 lines:** the tap-to-open enemy profile and the on-bar enemy CTR display. Because it changes drawn play-stage pixels, it requires the LOCKED gated phone rows (`docs/maker/master-plan-2026-12-23.md` lines 33–38).

**Done means**

- Fill counts: an elite's enemy CTR is full after 4 basic attacks received and not after 3; a boss's is full after 2 and not after 1. Each unit keeps its own count.
- Block: separate tests show that a full enemy CTR cancels the damage from an ult, from an ability and from a basic attack, leaving HP unchanged. A unit whose enemy CTR is not full takes the damage.
- Emptying: after each block the enemy CTR is 0, and the following damage instance lands unless the bar has filled again.
- Basic attacks only: receiving an ult or a non-basic ability does not add to enemy CTR.
- Counter independence: with the same seed and actions, MO-1e's seeded 30% counter rolls and RNG sequence are unchanged whether or not enemy CTR data is present.
- Law 10: a test reads and saves old stored data and stored data using the new fields; the reader never rewrites stored data, and unknown or invalid values are preserved as stored. If DSK stores no new field, the kit records that and a test shows old data is unchanged.
- Law 12: the defaults use the names in CTR annex section 10, including `ENEMY_CTR_FILL_ELITE_DEFAULT` = 4, `ENEMY_CTR_FILL_BOSS_DEFAULT` = 2, `ENEMY_CTR_FILL_STEP_DEFAULT` = 1 and `ENEMY_CTR_EMPTY_DEFAULT` = 0. A test changes the data values and shows that behaviour follows them; a search finds no enemy CTR rule or number in `src/core` or `src/sim`.
- UI: tapping an enemy opens its profile with the correct enemy CTR, and closing it returns to the stage. Visual checks at 390×844 and 360×800 show crimson diamonds and, at 360 px, a single "◆ FULL" when full.
- Optional tests for the two Modes proposals run only as checks of the PROPOSED behaviour and do not lock those rules.

## Coverage of locked items and rulings

| Locked item or ruling | Carried by |
|---|---|
| 30% counter on any ally attack, including elites and bosses (LOCKED, CEO 1 Jan 02:25 and 02:30) | MO-1e, MO-1b, P-6c, CW-1 |
| Crit impact at frame 7; frame 6 pre-impact; frame 10 HP drain (n80, n87) | W-2b, P-5d3a, MO-1d, CW-1, FX-1a |
| Clip and per-cue hitStop, with named freeze defaults (n81, n88) | W-2b, MO-1b, MO-1d, CW-1, FX-1a–FX-1l |
| AN-R1 impact commit; AN-R2 hold and hit-stop; AN-R3 per-frame timing and offsets | W-2b, MO-1a, MO-1a2, MO-1d, CW-1 |
| AN-R4 movement clips; AN-R5 pose labels; AN-R6 camera and no squash | P-5d1a, P-5d3a, other character ports, MO-1b, CW-1a, CW-1, FX-1l |
| FX-R1 new cues; FX-R2 named data; FX-R3 one clock; FX-R4 bounded memory; FX-R5 phone rows; FX-R6 flash limits | CW-1, FX-1a–FX-1l |
| MO-R1 motion tracks; MO-R2 camera shake; MO-R3 player defence and enemy counters | W-2b, MO-1a, MO-1a2, MO-1e, MO-1b, CW-1; MO-1c, MO-1c2 (parked) |
| PPL-R1–PPL-R4 painted bases, unarmed characters, walk cycles and shipping order | P-1, P-2, P-4, W-1, W-2, W-3, P-5c |
| PPL-R5–PPL-R8 walk selection, palettes, outlines and two walk paths | N-1, A2-1m1, W-1, W-2, W-3, character ports, CW-1a |
| PPL-R9 people and walk order (superseded here for sequencing only) | This annex |
| PPL-R10–PPL-R15 Arbiter data, split, fixtures, outline dependency and action clips | W-1, W-2, A2-1m1, P-5d1a–P-5d3b |
| PPL-R16–PPL-R19 stage effects, Kestrel, Ronin and combat wiring | P-5e1, P-5e2, P-6a–P-6c, CW-1a, CW-1, FX-1a–FX-1l |
| A2M-R1 no relaxed lint or Art Health checks (`docs/maker/steps/step-a2-1m1.md`, `step-a2-1m2.md`) | A2-1m1, A2-1m2, P-1 |
| CEO-approved A2-1m recipe gaps before Phase 1c.5 art; separate stone lantern starters (plan lines 17–18) | A2-1m1, A2-1m2, AR-1a, AR-1b |
| LOCKED gated phone rows, wherever a step requires them | Every such step, including W-2, CW-1 and FX-1a–FX-1l |
| CEO-approved sheathed idle, dash before backstab, native pixels and locked colours | P-5d1a–P-5d3b and other character ports |
| CEO-confirmed port colours (n56), approved Ronin (n61), unarmed skeleton (n54), approved counter visuals (n63) | N-1, P-5c, P-6a–P-6c, FX-1c, FX-1e–FX-1g, FX-1j |
| CTR annex §1 and plan n89: LOCKED enemy CTR block; elite 4 and boss 2 basic attacks; enemy profile | MO-1f (MO-1f1, MO-1f2) |
| CTR annex §2: CEO design intent, enemies hit hard | Later combat-mode phase; no separate step |
| CTR annex §3 and plan n90: CoS decision to keep the player bar name CTR | Existing HUD; MO-1c, MO-1c2 (parked) |
| CTR annex §4: Glass Cannon parry, marks and banked Iaido | MO-1c, MO-1c2 (parked Phase 2.3); no separate Iaido step assigned |
| CTR annex §5: TAP and DICE input styles | MO-1c, MO-1c2 and both input styles (parked Phase 2.3) |
| CTR annex §6 and §7: contact-frame rulings, tap sizes and UX proposals | MO-1f2 for enemy CTR; remaining items in a later combat-mode phase and parked Phase 2.3 |
| CTR annex §8–§10: proposed Modes rules, open items and named data defaults | MO-1f carries the enemy CTR defaults; its two Modes rules remain PROPOSED; other items in a later combat-mode phase and parked Phase 2.3 |
| Plan notes 1–5 | n1 SB-1a split → SB-1a, SB-1a2; n2 Roll 4 `vary.shift` and colour (DSK locked, `docs/maker/roll4-vary-rulings.md`) → A2-1k; n3 Colourblind linter shapes (DSK locked, `docs/maker/bake-sketchbook-colour-format-rulings.md`) → A4-2, A5-1–A5-3; n4 SB-1b split → SB-1b, SB-1b1; n5 No dead buttons → SB-1a, SB-1a2, SB-1b, SB-1r |
| Plan notes 6–10 | n6 SB-1b reference split → SB-1r; n7 A2-1m colour cap → A2-1m1, A2-1m2; n8 A2-1m thin strokes → A2-1m1, A2-1m2; n9 Roll 4 readability gate → A2-1n; n10 stone-lantern@1 → AR-1a |
| Plan notes 11–15 | n11 moss-crate@1 → AR-1c; n12 fillRatio → AR-1c, A2-1n; n13 Starter size → AR-1a–AR-1c and other starters; n14 Roll 4 gate performance → A2-1n; n15 Tile-filling props (CoS policy, extends ART-R4) → A2-1n, FO-1 |
| Plan notes 16–20 | n16 Tile lint kind → FO-1; n17 Ops wrap → FO-1; n18 Clump op → FO-2; n19 Leaf texture → FO-3; n20 Foliage macros (FOL-R5) → DSK guide text only; no build step |
| Plan notes 21–25 | n21 Small interior holes → A2-1m2; n22 Foliage slotting → FO-1–FO-3, SB-2a; n23 Decor reason (CEO ask, 31 Dec 2026, 00:57 London) → FO-4, FO-5; n24 Decor placement → FO-4, FO-6; n25 Sway → FO-4 |
| Plan notes 26–30 | n26 Decor starter set → FO-5; n27 Trees and tall grass reason (CEO ask, 31 Dec 2026, 01:01 London) → FO-5, FO-7a, FO-7b; n28 Tree species → FO-5; n29 Dense forests → FO-5; n30 Tall grass → FO-7a, FO-7b |
| Plan notes 31–35 | n31 Crops → FO-5; n32 Neon and night palette → N-1; n33 Neon sign glow → N-2; n34 Neon motion → N-3; n35 Neon rain → N-4a, N-4b |
| Plan notes 36–40 | n36 Neon reuse and modes → A2-1m, FO-1, FO-2, FO-4, FO-6, SB-2a; n37 Painted bases → P-4; n38 Unarmed characters → P-1, P-5c; n39 Walk cycles → W-1, W-2, W-3; n40 Character shipping order → P-2, P-4, P-5 ports |
| Plan notes 41–45 | n41 Character reuse → P-5d ports, N-1, FO-4; n42 Walk selection → W-1, W-2, CW-1a; n43 Port palette ramps → N-1, P-5 ports; n44 Port outline → A2-1m1, P-5 and P-6 ports; n45 Painted bases amended → P-4, P-5 ports |
| Plan notes 46–50 | n46 Two walk paths → W-1, W-2, W-3; n47 Walk selection amended → W-1, W-2, W-3, CW-1a; n48 People and Walk order → This annex (order only); n49 Arbiter data and split → P-5d1a–P-5d2; n50 Arbiter ruling acceptance (PPL-R10) → P-5d1a–P-5d2 |
| Plan notes 51–55 | n51 Arbiter directional split → P-5d1a–P-5d2; n52 W-1 test fixture → W-1; n53 Outline dependency → A2-1m1, P-5 and P-6 ports; n54 Unarmed skeleton (CEO decision via CoS, 31 Dec 2026, 22:40) → P-5c, P-1; n55 Arbiter visor (UX visor check, 31 Dec 2026) → N-1, P-5d2 |
| Plan notes 56–60 | n56 Port colours confirmed (PPL-R6) → N-1; n57 W-2 test fixture → W-2; n58 Arbiter remaining action clips → P-5d3a, P-5d3b; n59 Stage effects stay presentation → CW-1, MO-1d, FX-1a–FX-1l; n60 Kestrel port → P-5e1, P-5e2 |
| Plan notes 61–65 | n61 House I Kurogane Ronin port → P-6a–P-6c; n62 Combat realm wiring → CW-1a, CW-1; n63 FX-1 plan and counter approval (EA note) → P-6c, FX-1a–FX-1l; n64 New presentation cues → FX-1a–FX-1l; n65 Cue parameters are named data → FX-1a–FX-1l |
| Plan notes 66–70 | n66 Cue triggers and the one clock → CW-1, FX-1a–FX-1l; n67 Bounded cue memory → FX-1a–FX-1l; n68 Phone rows for every FX part → FX-1a–FX-1l; n69 Flash limits → FX-1a–FX-1l; n70 Effect colours missing from the palette (DSK) → N-1, FX-1a–FX-1l; DSK colour additions |
| Plan notes 71–75 | n71 Resolved FX items (UX and EA rulings) → FX-1d, FX-1e, FX-1i–FX-1k; n72 Ronin source and KO (UX ruling, recorded for FX-1) → P-6a–P-6c, FX-1d; n73 Generic counter action → P-6c, MO-1b; n74 P-5e3 folded away (EA ruling) → FX-1i, FX-1k (P-5e3 removed earlier); n75 Motion measurements (EA note) → MO-1a, MO-1a2 |
| Plan notes 76–80 | n76 Motion tracks → W-2b, MO-1a, MO-1a2; n77 Camera shake → MO-1b; n78 Player QTE defense and enemy counters → MO-1e, MO-1b, P-6c, CW-1; MO-1c, MO-1c2 (parked); n79 QTE ruling needed (parked) → MO-1c, MO-1c2 (parked); n80 Impact-frame commit → W-2b, character ports, MO-1d, CW-1 |
| Plan notes 81–85 | n81 Authored hold and hit-stop → W-2b, character ports, MO-1d, CW-1; n82 Per-frame timing and offsets → W-2b, character ports, MO-1a, MO-1a2; n83 Movement clips → P-5d3a, CW-1a, CW-1, FX-1l; n84 Pose labels → P-5d1a–P-5d3b and other character ports; n85 Camera and squash → MO-1b, character ports |
| Plan notes 86–90 | n86 LOCKED counter (CEO, 1 Jan 2027, 02:25 GMT, relayed by CoS) → MO-1e, MO-1b, P-6c, CW-1; n87 CoS rulings on v13s conflicts (v13t) → MO-1b, MO-1d, CW-1, FX-1a; n88 Per-cue hit-stop (EA ruling, CoS 1 Jan 2027) → MO-1b, MO-1d, FX-1a–FX-1l; n89 LOCKED enemy CTR block (CEO, 1 Jan 2027, 02:30 GMT, relayed by CoS) → MO-1f (MO-1f1, MO-1f2); n90 CTR naming (v14 revert; CoS decision, 1 Jan 2027, 02:35 GMT) → Existing HUD; MO-1c, MO-1c2 (parked) |
| Plan note 91 | n91 CTR annex → See CTR annex rows |

## Coverage gaps and open questions

- **FOL-R5 (plan note 20):** guide text only; DSK owns it, and it has no build step.
- **Open CEO questions:** (1) whether ranged enemies counter (plan notes 86 and 87; melee counters proceed); (2) whether normal enemies have enemy CTR and, if so, how many hits fill it (CTR annex sections 1 and 9). Nothing in this annex assumes either answer. Both go to the CEO through CoS.
- The CTR annex items unrelated to the enemy CTR block remain in a later combat-mode phase or parked Phase 2.3.
- FO-6 depends on FO-5a, one batch of FO-5; the FO-5 step as a whole is placed before FO-6. P-5e3 was removed earlier (plan note 74) and is not a remaining step.

## All unmerged step IDs

64 unmerged steps: the 63 remaining plan steps plus MO-1f. Separately, A2-1m (A2-1m2 in flight) and the two parked MO steps remain.

- **Tier 1 (24):** N-1, P-2, W-1, W-2, W-2b, P-5d1a, P-5d1b, P-5d2, P-5d3a, P-5d3b, P-5e1, P-5e2, P-6a, P-6b, P-6c, MO-1a, MO-1a2, MO-1e, MO-1f, MO-1b, MO-1d, CW-1a, CW-1, FX-1a.
- **Tier 2 (40):** AR-1c, A4-2, A5-1, A5-2, A5-3, FO-1, FO-2, FO-3, FO-4, N-2, P-5a, P-5b, P-5c, FX-1b, FX-1c, FX-1d, FX-1e, FX-1f, FX-1g, FX-1h, FX-1i, FX-1j, FX-1k, FX-1l, P-3, P-4, W-3, N-3, N-4a, N-4b, FO-5, N-5a, N-5b, N-5c, N-5d, FO-7a, FO-7b, FO-6, N-6, SB-2a.
- **Tier 3:** MO-1c, MO-1c2; TAP and DICE CTR input styles.
- **In flight:** A2-1m (A2-1m2).
