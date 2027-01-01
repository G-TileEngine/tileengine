# Phase 1c.4 CTR annex

Companion to `docs/maker/phase-1c4-slice-plan.md` (v14b), base `aa84cb02d52a3e18bd4924ed1da931522d92ba2b`. Precedence follows plan note 87: CEO-locked rules, then CoS rulings, then EA rulings.

Every value in this annex is data. Game and combat-mode data hold all counts, costs, timings, styles and presentation settings. Every default has a name (Law 12, section 10). The maker only authors data, and the engine runs the rules. `src/core` and `src/sim` stay game-agnostic and contain none of these game numbers or character names. This annex adds no active build row, and CW-1 does not depend on it.

## 1. Enemy CTR fill — LOCKED

CEO, 1 Jan 2027, 02:35 GMT, relayed by CoS: "Yes still every 4 hits and 2 hits."

- An elite fills enemy CTR in 4 basic attacks received (`ENEMY_CTR_FILL_ELITE_DEFAULT`). A boss fills it in 2 (`ENEMY_CTR_FILL_BOSS_DEFAULT`). Each basic attack received adds `ENEMY_CTR_FILL_STEP_DEFAULT` = 1.
- When full, enemy CTR blocks the next damage instance, whether from an ult, an ability or a basic attack, per the CEO's locked 02:30 GMT words quoted in plan note 89. It then empties.
- This is deterministic combat-mode state, with no timers and no randomness. It remains separate from the enemy counter chance in plan note 86.
- Tapping an enemy opens its profile, which shows enemy CTR as the player's own profile shows player CTR.
- **Normal enemies — OPEN:** the CEO's 02:30 GMT quote in plan note 89 names only elites and bosses. Whether normal enemies have enemy CTR, and how many hits fill it, must be asked of the CEO through CoS (section 9).
- **Targeting:** counter, parry, mark and the CTR block all target through the UNIT pipe. UNIT and TILE are the only two targeting pipes, and no new pipe is added.
- Modes Designer owns the slice order for this rule, and UX owns the profile UI. Whichever later combat-mode phase takes it depends on section 9.

## 2. Design intent

CEO, 1 Jan 2027, 02:35 GMT, exact typed words: "The game doesnt really have sponge enemies. So there is a lot of other functions that can keep them alive. Same for applies; the enemies hit hard, so the glass cannon has three bars of QTR can store and its CTR is able to perry/marks the enemy (can message UX about this function)."

This is design intent, not a numeric tuning rule.

## 3. Naming — plan note 90 reverted

- **CoS decision (1 Jan 2027, 02:35 GMT):** the player's bar is named "CTR". CoS based this decision on the CEO's HUD reference `share/people-refs/ceo-combat-hud-ctr-2027-01-01.gif`. This is not a CEO ruling.
- The v13t provisional name "QTE charges" is withdrawn. The existing HUD label "CTR" stays, and the rename ruling previously requested from UX and Modes Designer for Phase 2.3 is no longer needed.
- Tell the two bars apart by owner: **player CTR** is the player's defence, and **enemy CTR** is the enemy's block bar.
- Existing player fields `ctr`, `maxCtr` and `ctr_max` in `src/rules/battle/` and the HUD continue to refer to player CTR.

## 4. Glass Cannon parry and banked Iaido

- Glass Cannon stores 3 player CTR (`GLASS_CANNON_CTR_MAX_DEFAULT`).
- A parry spends one pip (`PLAYER_CTR_PARRY_COST_DEFAULT`) and marks the attacker, under the 24 Dec 2026 `parryMarks` ruling.
- The banked Iaido payoff uses the timings from UX's spec (section 7):

| Beat | Named timing | Value | Result |
|---|---|---|---|
| Turn flip | `IAIDO_FLIP_MS_DEFAULT` | 0.5 s | Stage dims and the turn banners show. Marks remain. |
| Quick-draw | `IAIDO_QUICK_DRAW_MS_DEFAULT` | 1.0 s | The slash passes through marked enemies. No damage. |
| Sheathe | `IAIDO_SHEATHE_MS_DEFAULT` | 0.7 s | Sheathe and hilt glint. No damage. |
| Delayed damage | `IAIDO_DELAYED_DAMAGE_MS_DEFAULT` | 1.4 s | Damage and clearing the marks commit together on the delayed-damage frame. |

Glass Cannon's parry and payoff stay parked with Phase 2.3, like MO-1c and MO-1c2.

## 5. Per-character CTR input style — PARKED

CEO 1 Jan 02:35, relayed by CoS ask-gzfftf; ref `share/people-refs/ceo-dice-ctr-2027-01-01.gif`: "Some other characters have dice CTRs rather than QTR style tap the circle".

- The input style is the per-character data field `ctr_input_style`. Each character names its style in data; there is no style hard-coded for a character in core or sim.
- `TAP`: tap-circle QTE, as in Glass Cannon's parry. Character default `GLASS_CANNON_CTR_INPUT_STYLE_DEFAULT` = `TAP`.
- `DICE`: the 24 Dec 2026 `dice_clash`, with `allow_decline`. The player chooses `TAKE DMG` or `ROLL D6`. Kestrel's character default is `KESTREL_CTR_INPUT_STYLE_DEFAULT` = `DICE`, with `DICE_ALLOW_DECLINE_DEFAULT` = true.
- The dice use the seeded sim RNG, so the same seed and actions give the same result. Core and sim see only the resolved outcome of either input style.
- Both styles share the amber pip bar, the spend animation and the name "CTR".
- Both styles stay **PARKED** with Phase 2.3, alongside MO-1c and MO-1c2. Neither blocks CW-1.

## 6. Contact frame and readability — EA rulings

- The mark landing and the pip dimming both play as post-commit cues at the attacker clip's impact commit (AN-R1, plan note 80), on the one clock (Law 19).
- The DICE outcome resolves in data before contact and is shown at contact.
- At 360 px width, a full enemy CTR shows a single "◆ FULL" tag on the enemy bar. The text carries the meaning, so colour alone does not. The full count is shown on the profile opened by tapping the enemy.
- Every tap target in this annex, including the enemy profile and its close button and the TAP and DICE prompts, is at least 44×44 px (`CTR_TAP_MIN_PX_DEFAULT`), with gaps of at least 8 px between neighbouring targets (`CTR_TAP_MIN_GAP_PX_DEFAULT`).
- At 390 px width, the on-bar enemy CTR diamonds are at least `ENEMY_CTR_DIAMOND_MIN_PX_390_DEFAULT` = 5 px.

## 7. UX spec and mockups — UX proposal

- Source (**UX proposal**, not locked): `share/game-hud/glass-cannon-ctr-parry/ctr-styles-ux-spec.md`, 129 lines, sha256 `bd96b7ca5693173c20930972b6d3e3a35cf3e9b76ba1aea6633b9c49321d8717`.
- The spec shows crimson diamonds for enemy CTR (4 for elites, 2 for bosses), the gold X mark with a 1–3 stack chip, and Warrior GUARD in steel blue with no mark.
- Player CTR pips remain amber, as in the CEO's HUD reference.
- **UX proposal — input-style glyphs:** UX's glyph goes on the portrait plate and on the prompt: a circle target for TAP and a d6 face for DICE.
- **UX proposal — profile labels:** the profile label reads "CTR · TAP" or "CTR · DICE".
- Mockups A–E are in the same folder, each at 390×844 and 360×800:

| Mockup | Files | Shows |
|---|---|---|
| A | `mockup-a-parry-mark-390x844.png`, `mockup-a-parry-mark-360x800.png` | Parry success, gold X and stack chip, tap glyph |
| B | `mockup-b-marks-enemy-ctr-390x844.png`, `mockup-b-marks-enemy-ctr-360x800.png` | Elite and boss enemy CTR diamonds and marks |
| C | `mockup-c-enemy-profile-390x844.png`, `mockup-c-enemy-profile-360x800.png` | Enemy profile opened by tapping |
| D | `mockup-d-iaido-payoff-390x844.png`, `mockup-d-iaido-payoff-360x800.png` | Delayed Iaido damage with marks cleared |
| E | `mockup-e-dice-ctr-390x844.png`, `mockup-e-dice-ctr-360x800.png` | Dice choice and dice glyph |

The 02:41 EA ruling in section 6 supersedes the earlier 360 presentation in mockup B, where the boss shows its diamonds beside `BOSS | FULL`.

## 8. Modes Designer's rules — PROPOSED, pending the CoS batch, NOT locked

- A failed parry (`LATE` or `MISS`) spends the pip, the hit lands and no mark is made. `PERFECT` and `GOOD` bank a mark.
- Marks resolve oldest first.
- A full enemy CTR blocks only the first mark on that enemy, then empties.
- Iaido hits never fill enemy CTR.
- Turn start runs status ticks, then the Iaido payoff, then pips refill, then player input.
- `banks_mark` is a per-style knob. Its defaults are `TAP_BANKS_MARK_DEFAULT` = true and `DICE_BANKS_MARK_DEFAULT` = false.
- `mark_cap` ranges from `MARK_CAP_MIN` = 1 to `MARK_CAP_MAX` = 3, with the named default `MARK_CAP_DEFAULT` = 3 (Law 12).
- Marks drop when the attacker dies or leaves.
- The payoff ignores range and line of sight. An edge arrow shows off-screen targets.

## 9. Open items and dependencies

- Whether ranged enemies counter is pending with the CEO (plan notes 86 and 87). Melee counters proceed.
- The engine still needs both generic hooks: a per-unit counter resource, and a damage-instance hook that can cancel the instance (plan note 89).
- **OPEN — normal enemies' CTR fill:** the CEO's 02:30 GMT quote names only elites and bosses. Ask the CEO through CoS whether normal enemies have enemy CTR and, if so, how many hits fill it.
- Section 8 is pending the CoS batch.

## 10. Named data defaults

All of these live in game or combat-mode data. DSK decides the stored field names if any are saved in player projects.

| Named default | Value | Meaning |
|---|---|---|
| `ENEMY_CTR_FILL_ELITE_DEFAULT` | 4 | Basic attacks needed to fill an elite's enemy CTR (LOCKED) |
| `ENEMY_CTR_FILL_BOSS_DEFAULT` | 2 | Basic attacks needed to fill a boss's enemy CTR (LOCKED) |
| `ENEMY_CTR_FILL_STEP_DEFAULT` | 1 | Fill per basic attack received (LOCKED) |
| `ENEMY_CTR_EMPTY_DEFAULT` | 0 | Enemy CTR after a block |
| `CTR_LABEL_DEFAULT` | CTR | Shared display name for player CTR and enemy CTR |
| `GLASS_CANNON_CTR_MAX_DEFAULT` | 3 | Player CTR stored by Glass Cannon |
| `PLAYER_CTR_PARRY_COST_DEFAULT` | 1 | Player CTR spent by a parry |
| `IAIDO_FLIP_MS_DEFAULT` | 500 | Turn flip timing, ms |
| `IAIDO_QUICK_DRAW_MS_DEFAULT` | 1000 | Quick-draw timing, ms |
| `IAIDO_SHEATHE_MS_DEFAULT` | 700 | Sheathe timing, ms |
| `IAIDO_DELAYED_DAMAGE_MS_DEFAULT` | 1400 | Delayed-damage timing, ms |
| `IAIDO_PRE_DAMAGE_DEFAULT` | 0 | Damage during flip, quick-draw and sheathe |
| `GLASS_CANNON_CTR_INPUT_STYLE_DEFAULT` | `TAP` | Glass Cannon input style (PARKED) |
| `KESTREL_CTR_INPUT_STYLE_DEFAULT` | `DICE` | Kestrel input style (PARKED) |
| `DICE_ALLOW_DECLINE_DEFAULT` | true | DICE offers `TAKE DMG` (PARKED) |
| `PLAYER_CTR_AMBER_DEFAULT` | `ctr_palette.player_amber` | Player CTR pip amber, from the CEO's HUD reference |
| `MARK_GOLD_DEFAULT` | `ctr_palette.mark_gold` | Gold X mark colour, from UX's spec |
| `MARK_GOLD_HIGHLIGHT_DEFAULT` | `ctr_palette.mark_gold_highlight` | Gold X mark highlight, from UX's spec |
| `CTR_TAP_MIN_PX_DEFAULT` | 44×44 | Minimum tap target width and height, px |
| `CTR_TAP_MIN_GAP_PX_DEFAULT` | 8 | Minimum gap between neighbouring tap targets, px |
| `ENEMY_CTR_FULL_LABEL_360_DEFAULT` | ◆ FULL | Full enemy CTR tag at 360 px |
| `ENEMY_CTR_DIAMOND_MIN_PX_390_DEFAULT` | 5 | Minimum on-bar diamond size at 390 px |
| `TAP_BANKS_MARK_DEFAULT` | true | TAP `banks_mark` (PROPOSED) |
| `DICE_BANKS_MARK_DEFAULT` | false | DICE `banks_mark` (PROPOSED) |
| `MARK_CAP_MIN` | 1 | Minimum `mark_cap` (PROPOSED) |
| `MARK_CAP_MAX` | 3 | Maximum `mark_cap` (PROPOSED) |
| `MARK_CAP_DEFAULT` | 3 | Default `mark_cap` (PROPOSED) |

The `tools/maker/tokens.css` editor tokens do not contain the approved CTR colours, so these colours use named palette defaults. DSK adds any missing named palette entries to `src/art/palette.json` (plan notes 65 and 70), keeping the colours shown in the CEO's HUD reference.

If a saved project or recipe stores any of these new fields, DSK owns the storage decision before the corresponding phase builds it. Law 10: the reader never rewrites stored data and preserves unknown or invalid values as stored.
