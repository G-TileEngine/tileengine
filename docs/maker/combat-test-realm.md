# Combat Test Realm — Living Doc

Everything currently shipped in TileEngine's Combat Test Realm, plus a notes section for CEO ideas. Update this doc whenever a combat slice merges.

## 1. Header & Baseline

- **Baseline:** `main` `61c1e8228aaeb3b7b0544762c8b164083ed0a55e` (25 Dec 2026), `FLOOR 1589`.
- **Live:** published on `gh-pages` (`f025993b`) at `preview/play-stage/e5e3b1e6c9f6/?preset=combat-demo`.
- **Query options:** `?readonly=1` (view only: Combat buttons dimmed, D-pad and `INTERACT` hidden), `?ctr=1|2|3` (`CTR` segment count, default `3`), `?companion=0` (hide the Kestrel companion plate), `?frame=vertical|corridor` (force framing). `?preset=roam-demo` is the older `H1` roam view (4 D-pad arms `44×44`, no Combat HUD, no `INTERACT`).
- **Code:** `tools/play-stage/` (`combat-demo.ts`, `combat-hud-model.ts`, `combat-hud.ts`, `combat-queue.ts`, `stage-frame.ts`, `roam-afterglow.ts`, `roam-interact.ts`, `roam-ui.ts`, `page.ts`) and `src/runtime/scene/combat-cues.ts`. Play/Test-side only; the Maker editor is untouched.

| File | Role |
|---|---|
| `tools/play-stage/combat-demo.ts` | Demo stage, units, move beats, baked art (units, wires, alcove, crate, passages), scene build |
| `tools/play-stage/combat-hud-model.ts` | HUD state types, layout planning, bust/mini/skill icon bakes |
| `tools/play-stage/combat-hud.ts` | Combat HUD DOM: pill, portrait, orbs, dock, picker, queue ribbon, `WIRE` tray |
| `tools/play-stage/combat-queue.ts` | Queue preview, `READY` playback, auto-walk BFS, `WIRE` tile helpers |
| `tools/play-stage/stage-frame.ts` | Style B framing, D-pad directions, canvas tap → tile transform |
| `tools/play-stage/roam-afterglow.ts` | Phase flow, Free Roam HUD view, roam steps/paths, Pause state, fullscreen request |
| `tools/play-stage/roam-interact.ts` | Passages, `Interactable` contract, Loot Crate, `INTERACT` view and layout |
| `tools/play-stage/roam-ui.ts` | `AREA CLEAR` banner, Free Roam D-pad, Pause sheet, `INTERACT` pad, toast |
| `tools/play-stage/page.ts` | Wires it all together for `?preset=combat-demo` |
| `src/runtime/scene/combat-cues.ts` | Single-clock hit feedback: hitstop, shake, flashes, pops, badges, afterimages |

| Slice | What it shipped | PR |
|---|---|---|
| `C1` | Combat Presentation Bridge: `combat-cues.ts`, `5×7` pixel UI | #199 |
| `C2` | Tactical choreography + `combat-demo` preset | #200 |
| `C2b` | Visibility, world-tile UI, `shakeCam`, slash arc, hit feedback | #201 |
| `H1` | Style B full-screen stage framing | #202 |
| `H2` | Triple-A Combat HUD v2 shell | #203 |
| `H3` | Smart Target Picker + Queue → `READY` | #204 |
| `H3b` | `WIRE` directional tile layer + direct tile-tap `MOVE` | #205 |
| `H4a` | Combat → Free Roam "Afterglow" + `||` Pause/Fullscreen sheet | #206 |
| `H4b` | Passage `>>`/`<<`, generic `Interactable`, Loot Crate, `INTERACT` pad | #207 |

## 2. Stage, Framing & Camera Feel

- **Stage:** `8×6` grid of `32×32` native tiles, midnight-indigo rain stage (`#101420`), diagonal rain in 8 frames.
- **Style B full-bleed framing (`stage-frame.ts`):** integer Nearest-Neighbor scale, camera-driven horizontal corridor bleed, cached temple eaves above and roof foreground below, so there is no dead void. Vertical fallback when height/width ≥ `2.35` or the art is narrower than 5 tiles. Shake bleed `4` px.
- **Single-clock combat cues (`combat-cues.ts`):** every beat runs on the one engine clock.
  - **Hitstop:** per move `64`–`320` ms (crits up to `320` ms); the cue clock holds during the stop.
  - **Directional shake:** along the hit, or diagonal on crits; off under reduced motion.
  - **Ink flash:** `90` ms dark flash on crits, which replaces the rain while it lasts.
  - **Damage callouts:** rising `-N` pops (`650` ms) and HP chip-drain (`150` ms delay, `360` ms drain).
  - **Plated badges:** `STUNNED!`, `BONUS!`, `CRIT!`, `EXECUTION!`, `WIRE SET!` (`750` ms).
  - **Motion:** lunge `4` px / recoil `3` px over `140` ms, slash-arc overlay (`160` ms), death-hold ghosts (`420` ms), contact shadows, ally/elite HP bars.
  - **Afterimage blitz trails:** up to `4` afterimages per unit (`200` ms) along a dash or `MOVE` path.

## 3. Roster & Wave Structure

A full run flows: **Combat `W1/2`** → `END` → **Combat `W2/2`** → last foe falls → **`AREA CLEAR`** → **Free Roam** → `>>` → **Shrine Alcove** → `INTERACT · OPEN CRATE` → `<<` back.

| Unit | Side | Role | HP | Start tile |
|---|---|---|---|---|
| Arbiter V2-B | player | MC (`control: "player"`) | `120` | `(1, 3)` |
| Ghost Kestrel | player | ally (`control: "player"`) | `90` | `(2, 4)` |
| Ronin Vanguard (`A`) | foe | elite (`control: "ai"`) | `240` | `(4, 3)` |
| Ronin Blade (`B`) | foe | elite (`control: "ai"`) | `210` | `(5, 2)` |

- **Move beats:** `IAIDO` `45`, `DASH` (Dash-Through) `95` + `BONUS!`, `ULT` on Ronin Vanguard `148` + `CRIT!`, `ULT` on Ronin Blade `210` + `EXECUTION!`.
- **Waves:** start `W1/2`. When wave 1 foes are all down, `END` resets the room and starts `W2/2`. When the last wave-2 foe falls and `READY` playback has finished, the stage moves to the Afterglow (section 5).
- **Turn flow today:** only Arbiter acts. Foes do not take turns or counter-attack yet, and there is no enemy AI in the demo.
- **Ghost Kestrel** is present as a player-faction ally (sprite, bust, companion plate). `WIRE` (her Tripwire) sits on the shared dock, but it is placed by Arbiter's queue. Kestrel's own playable turn, tap-to-switch/inspect, and her `BLAST` / `SHIELD` / `ORBIT` skills are **deferred to Phase 2** (CEO, 25 Dec 2026).

## 4. Combat HUD & Queue System (`H2`–`H3b`)

- **Top-right pill:** `W1/2 | 2X | ||`. `2X` toggles `1X`/`2X` speed; `||` opens the Pause sheet.
- **Top-left portrait plate:** Arbiter bust, amber `CTR` segment track (`1/2/3` segments), `ULT` bar, and the Kestrel companion mini + HP bar.
- **Bottom-left orbs:** ruby `HP` and cyan `AURA`, with a projected Aura delta (e.g. `-20`) while queueing.
- **Start values:** Aura `60`/100, `ULT` `75`/100.
- **Skill dock:** `IAIDO` (cost `0`, range `1`, +15 `ULT`), `DASH` (cost `15`, range `1`, +20 `ULT`), `WIRE` (cost `20`, tile target, range `2`), `ULT` (cost `0`, range `2`, spends all `ULT`). Plus `END` (`72×44`), which becomes `READY` while the queue has items.
- **`END` with an empty queue:** clears the queue state, adds `+25` Aura (max `100`), refills `CTR`, and advances wave 1 → 2 if wave 1 is cleared.
- **Smart Target Picker:** tapping `IAIDO`, `DASH` or `ULT` opens a tray of foe cards (`A`, `B`, name, HP bar + `N/M HP`, optional `!HAZ`) with `< BACK`. Picking a card queues `SKILL [A]`.
- **Queue ribbon:** up to `4` steps, shown as `1: IAIDO [A] > 2: WIRE [TILE]`. Tap a chip to remove it; `CLEAR` empties the queue.
- **`READY` playback:** steps play one at a time, `420` ms apart, on the engine clock.
- **`cancel_and_refund`:** a step that is no longer valid at playback (actor KO, target KO, unreachable, blocked tile) is cancelled and its Aura cost refunded, never burned.
- **Hazard-aware auto-walk:** BFS pathing routes around blocked units and prefers safe tiles (hazard step cost `16` vs `1`). The demo currently passes no hazard tiles, so `!HAZ` never shows yet.
- **`WIRE` tile & orientation layer (`H3b`):** `< BACK`, orientation buttons `— | / \`, and `SET WIRE > QUEUE`. Legal tiles exclude alive units, earlier queued `WIRE` tiles and the actor's **projected** position. The default anchor sits between the projected actor and the nearest foe (after `1: IAIDO [A]` it is `(2,3)`). Tapping a highlighted tile moves the anchor; the preview shows a gold frame and a 3-tile cyan beam. Placing shows `WIRE SET!`.
- **Direct tile-tap `MOVE` (`H3b`):** tapping an empty reachable tile queues `MOVE [c,r]` (cost `0`). Arbiter blitzes there with afterimages.
- **Stage previews:** queued and picker paths draw cyan step markers, and queued/pickable foes get cyan corner target boxes.
- **Input locks:** while `READY` playback runs, skills, chips and `END`/`READY` are disabled. Tile taps are ignored during playback, while a skill picker is open, or when the queue is full (`4`).

## 5. Combat → Free Roam "Afterglow" & Pause (`H4a`)

- **Clear beat:** wave-2 clear → `AREA CLEAR` banner for `800` ms → Free Roam.
- **HUD swap:** the skill dock, orbs, `END`/`READY` and trays slide out. The portrait keeps calm `HP` + `ULT` bars (no `CTR`, no companion), and the pill reads `ROAM | ||`.
- **D-pad:** bottom-left 4-way D-pad, arms `46×46` CSS px, Free Roam only, slides in (no slide under reduced motion). Steps glide at `150` ms per tile; row `0` and occupied or solid tiles are blocked.
- **Tap-to-move:** in Free Roam a canvas tap walks Arbiter along a path to that empty tile. In Combat a tile tap queues `MOVE` instead.
- **`||` Pause/Settings sheet (`PAUSED`):** pauses the clock and hides the HUD, D-pad and `INTERACT`.
  - `ENTER FULLSCREEN` / `EXIT FULLSCREEN`.
  - `AUTO-FULLSCREEN ON FIRST TAP: ON/OFF` (default OFF): when ON, the next stage tap requests fullscreen once.
  - Graceful fallback: if fullscreen is unavailable or refused, the sheet shows `Fullscreen unavailable in this browser`.
  - Slot: `QTE Choice Bar — Coming in Q4`.
  - `RESUME`, `Escape`, or tapping outside the sheet closes it.

## 6. Area Transition, Generic `Interactable` & Loot Crate (`H4b`)

- **Passages (Free Roam only):** `>>` on the right edge `(7, 3)` of the cleared Combat room leads to the rain-slicked shrine alcove (wet floor, red torii, cyan shrine light), spawning at `(1, 3)`. `<<` on the left edge `(0, 3)` returns to the Combat room at `(6, 3)`. Works with the D-pad or tap-to-move. In the alcove only Arbiter is drawn.
- **Generic `Interactable` contract (`roam-interact.ts`):** data fields `id`, `role`, `area`, `at`, `tag`, `actionLabel`, `reward`, `solid`, `consumed`, `openedAtMs`. Nothing is crate-only, so it can be reused for Kestrel's future robot environment/hazard interactions.
- **Loot Crate:** obsidian-gold-cyan futuristic crate on `(5, 3)`, solid (blocks movement), with a `[!] LOOT CRATE` holo tag and cyan floor glow.
- **`INTERACT` pad:** bottom-right, `176×64` CSS px, Free Roam only.
  - Dimmed and disabled when out of range or diagonal.
  - Lit `INTERACT · OPEN CRATE` when 1 tile orthogonally adjacent.
  - Tap: `420` ms open flash, lid opens, tag clears, glow dims, toast `+1 AURA CELL · CRATE OPENED` for `1800` ms, pad returns to dimmed. A re-tap does nothing.
  - The opened state is kept across any number of `<<` / `>>` round-trips.
  - The reward is presentation only: it does not change Aura or inventory yet.

## 7. Not Yet Wired (Parked for Phase 2 / Later)

These are known gaps, not bugs in the shipped slices.

- **Kestrel:** her own playable turn, `BLAST` / `SHIELD` / `ORBIT`, and off-turn tap to switch/inspect (CEO: wait for Phase 2).
- **Enemy turns:** foes do not act or counter-attack yet.
- **Phase 2.3 QTEs (`Q1`–`Q4`):** wall-clock QTEs, `1/2/3` `CTR` presets, 30% enemy counter-attack, Warrior `GUARD!`, Iaido multi-target sweep + SFX, Beam-Shield d6 Dice QTE + Choice Bar toggle (the Pause sheet slot already reads `Coming in Q4`).
- **Crate reward:** applying `+1 AURA CELL` to Aura or inventory.
- **Maker wiring:** custom units and maps from the Maker into `tools/play-stage/`.

## CEO Notes & Future Ideas

- **Keeper — Arbiter Shinobi Afterimage-Blitz Movement (25 Dec 2026):** Using afterimage trails instead of a walk cycle makes Arbiter feel fast and powerful like a shinobi blitzing across the stage; preserve this feel in future animation passes rather than replacing it with a plain walk cycle.
- **Combat Test Realm Chaos Test (25 Dec 2026):** External seeded chaos/fuzz test (zero game-code injection) to hunt for edge-case crashes, softlocks, Aura/ULT loopholes, illegal `WIRE` overlaps, and crate double-loot exploits.
- **Queue System Expansion (open):** _Placeholder for upcoming CEO queue ideas and post-test tweaks._
- **Gameplay-Loop & Progression Test — Compressed 15-Stage Vertical Slice First (27 Dec 2026):** Test whether the combat + progression loop stays fun over repeated runs by compressing the full progression arc into a **15-stage vertical slice** first (3 minibosses, 3 bosses), then expanding to 45–60 main stages (each mixing 1–2 combat sub-stages and 1–3 free-roam sub-stages, or combat-only / roam-only) once the feel is proven.
  - **Progression & upgrades:** Stages grant XP and gold/gems. Two talent currencies: **Class points** (3 classes unlocked across the run, 5 passive upgrades each — e.g. Warrior shields, Glass Cannon lifesteal on crit, Duelist lower mana cost + faster ULT charge) and **Team points** (6 upgrades total: 4 expanding combat tile movement range up to full-map blitz, and 2 expanding actions per turn from `2` up to `4`).
  - **Roster & loadout:** Start solo as MC (Warrior), buy Kestrel at the first random roam Shop NPC, then pick a 2-hero squad + class at the Loadout screen every 5 stages. Four heroes: **MC** (3 switchable classes), **Kestrel** (Water Bot shield pulse — see 28 Dec note below — + tripwire stun + single-target nuke ULT; beginner-friendly early/mid carry with Warrior MC), **MC's best friend** (flashy AoE mage), and **MC's nanobot friend** (controls nanobots; can nullify enemy `CTR` for several turns as a boss-killer burst window).
  - **Reusable Phase 2 engine pieces:** Shop NPC interactable, Team + Class talent/passive upgrades (including move range and actions-per-turn modifiers), 2-hero Loadout & class-swap screen, and a `CTR`-suppress status effect. Co-op stays out of this solo loop test.
- **Phase 2 Enemy Turn Budget & Tiered `CTR` (27 Dec 2026):**
  - **Kit & action cap:** Each enemy has `1` basic attack, `1` skill on a `2`-turn cooldown, and counter-attack support, with a data-driven per-tier action budget (normal early mobs `1` action/turn; elites and bosses up to `2` actions/turn).
  - **Tiered `CTR`:** Elites and bosses only — **elites every `4` hits**, **bosses every `2` hits** (paired with the nanobot friend's `CTR`-suppress window for boss bursts).
- **Ability Effects Live Outside the Character Sprite (28 Dec 2026):** Keep character animation and ability effects separate so abilities are never trapped inside a sprite-sheet frame (an effect painted inside a fixed frame cell gets visibly clipped when it touches the edge).
  - **Body sheet = pose only:** the character's sheet holds the windup/brace/release pose. Effects that stay on the body (sword glint, eye glow, core light) may stay on the sheet.
  - **Anchor point:** each body frame marks a launch point (e.g. chestplate, hand, muzzle) so the engine knows where the effect starts on every frame and facing.
  - **Anything that leaves the body is its own world-space layer, drawn in code:** beams, projectiles, shockwaves, summons, trails and ground cracks. They are sized by the arena, walls and targets, not the frame, so they can bend, chain, bounce or fill the stage. UX's rocket preview already works this way.
  - **Overlay layer:** sparks, heat shimmer, floor light flashes and screen shake sit above everything and can spill across the whole map.
  - **Grid stays the rule:** hit tiles are computed on the grid (e.g. a 180° half-circle cone), and the visual matches that shape.
  - **Example:** a cyborg fires a wide 180° beam from its chestplate. The sheet only shows the brace and the chest opening; the engine draws a flickering half-circle fan from the chest anchor (white-hot core fading to colour) out to the walls.
  - **Why:** AI only has to draw a small, consistent pose; the engine makes the spectacle, in line with the code-generated art direction.
- **Kestrel Water Bot — Positional Shield Pulse (28 Dec 2026):** Replaces Kestrel's point-and-click shield skill in the Phase 2 15-stage loop kit. Brings forward one robot from the parked Kestrel Summons 2.0 design (`kestrel-summons-and-field-obstacles-2.0.md`); the other summons stay parked.
  - **Spawn:** Kestrel summons the stationary Water Bot at a random tile, but random within rules: never in a far corner, never adjacent to an enemy, always on a reachable path. A lucky spawn near the party should feel like a "go berserk this fight" moment; an unlucky one must never ruin the fight.
  - **Pulse:** at the start of each of Kestrel's turns the bot sends out a pulse; every ally inside the pulse radius gains the shield. The shield lasts until the next pulse, so allies have to come back to the bot each round instead of grabbing it once.
  - **Enemies can hit the bot:** foes can target and knock it out, which gives enemy AI a reason to push into the zone. The bot is a fragile support type, so enemy ranged units are especially strong against it.
  - **Why (movement stays relevant):** even when end-game Team points let units cross the whole stage in one turn, movement is not just a one-time gap-closer before spamming abilities. With enemy counter-attacks, tiered `CTR`, and enemy skills, enemies still hurt (Sekiro-like), so turns become choices such as basic attack > ability > basic attack > move back into the pulse, or repositioning immediately to avoid a counter, which pulls the enemy forward into Kestrel's tripwire.
  - **Rendering:** the pulse and bot effects follow the "Ability Effects Live Outside the Character Sprite" rule above (world-space, code-drawn pulse ring; grid decides who is inside the radius).
  - **Summon picker UI (UX v1, CEO OK 29 Dec 2026):** tapping SUMMON opens five arched hangar bays above the deck; Water Bot is the only lit bay (other four are sealed, padlocked capsules with dim silhouettes, reserved for future bots; tapping one just rattles it). SUMMON > QUEUE adds it to the READY queue like WIRE (BACK closes without changes; Aura is held until the queue plays). On play, a scan picks a legal random tile (empty, reachable, not a far corner, not adjacent to an enemy incl. diagonals) and Kestrel's deploy beam draws the bot there with its own small HP bar; if no tile is legal the summon cancels and refunds the Aura.
  - **Locked values (CEO 29 Dec 2026):** first pulse on Kestrel's next turn (not on spawn), shown by a dashed pulse preview and a "SHIELD PULSE: NEXT TURN" banner; starting cost `10` Aura; starting pulse area `3x3` (both tuning values).
  - **Kestrel deck (CEO 29 Dec 2026):** Basic attack (her petal attack styles) → SUMMON → TRIPWIRE → ULTIMATE. The old point-and-click SHIELD skill is removed.
- _(Add new notes below.)_
