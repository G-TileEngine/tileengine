# People Port Plan v13t Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Patch:** people-plan-docs-v13t/people-plan-v13t.patch
- **Patch sha256:** e4f103f6f84f567af225248b8697723a814baba1f40532f061c8e3de86fdff55
- **SHA256SUMS sha256:** 1a8c39e282c69ace8102b798aff038756a7985c7e31b1684fcb1f771fb99faf5
- **Base:** 22683ea4cb07152a1a9f1d9c2d9836c57165742c (Phase 1c.4 v12b). origin/main is this commit.
- **Method:** fresh anonymous clone; patch applied with git apply. Docs-only review; no build run. This is the first review of v13t, which replaces v13, v13r and v13s.

## Verdict

- **Docs: NEEDS REWORK**

The package hashes match, the patch applies cleanly on the base, and the patched plan is 399 lines (sha256 1598e7cbb32020df9239e554befaec4559d278c7bf88414fefa3fe2c2a16d0a5) and the checklist is 154 lines (sha256 36c2c5a7468748da92715fa6da560d89385b6b15d3fb945429d281debd8ae304). Several required checks pass, but four must-fixes remain. Line references are to the patched files.

## Must-fix

### M1 — MO-1e does not test the 30% rate, or that elites and bosses are included

MO-1e (plan line 78, checklist line 55) uses the existing seeded sim RNG (`SimWorld.rng`, `src/sim/world.ts`; `src/core/rng/rng.ts`), says sim has no timers, keeps the RNG sequence unchanged when the rule is absent, and sends only generic unit references through the UNIT pipe. It names `ENEMY_COUNTER_CHANCE` = 30% as game or mode data, never a literal in core or sim, and it has a conditional DSK CN and a Law 10 sentence for the reaction-roll data. Core and sim are not allowed to name the Ronin or the word "counter".

Its Done means does not match the locked rule's tests:

- It checks that the same seed gives the same rolls, and that probability 0 never succeeds and probability 1 always succeeds. It does not require a fixed-seed test that the named 30% chance succeeds at about 30% over a stated sample.
- It checks that every attack from any player-side unit makes one roll, including a single attack with no combo. It does not require a test that an elite or a boss defender also rolls that 30%. Note 86 locks that the 30% applies to elites and bosses. MO-1b and CW-1 only say that no elite every-4 or boss every-2 trigger fires, which stops the old triggers but does not show that elites and bosses are included in the 30% roll.

Fix: add both tests to MO-1e, and keep them if MO-1e is split. The split currently puts "deterministic tests" in Part 2, so Part 1 must still keep the tests for the roll it ships.

### M2 — W-2b and MO-1d copy the wrong Law 10 test

W-2b (plan line 62, checklist line 39) adds per-frame ms, offset tracks, impact markers and clip `hitStop` to recipe clip data. Its Law 10 sentence says: "a test reads and saves the old and new cue data and the counter trigger data". That is MO-1b's sentence. It does not name the recipe clip data that W-2b stores.

MO-1d (plan line 80, checklist line 57) implements the impact commit and authored hit-stop from those clip markers and flags. Its Law 10 sentence is the same copied cue-and-counter sentence.

Fix: make each Law 10 test read and save the data that slice actually reads or writes: old recipes and recipes with the new clip fields for W-2b, and the clip markers and `hitStop` values MO-1d reads. Keep the rule that the reader never rewrites stored data and preserves unknown or invalid values.

### M3 — Some split rules do not say the first part keeps the tests

CW-1 (plan line 82, checklist line 59) says that if it is over 350 counted lines it splits into Part 1 and Part 2, and that "Part 2 depends on Part 1 and keeps the golden, Law 10, Law 13 and other Done-means tests for what it ships." It does not say that Part 1 keeps the tests for what it ships.

FX-1b, FX-1c, FX-1d, FX-1e, FX-1f, FX-1g, FX-1h, FX-1i, FX-1j, FX-1k and FX-1l name the split parts and say the later part depends on the earlier part, but they do not say that either part keeps the Done-means tests. FX-1a does say both parts keep the same Done-means tests.

W-2b, MO-1a, MO-1a2, MO-1e, MO-1b, MO-1d and CW-1a say both parts keep the applicable Done-means tests.

Fix: state that the first part, and each later part, keeps the Done-means tests for what it ships.

### M4 — The 02:30 CEO quote is corrected without marking the typo fixes

Note 86 (plan line 368) and note 89 (plan line 371) quote the 02:30 message as: "The elites and bosses also have a counter chance. However they also have a separate QTR/CTR mechanic that has nothing to do with the counter. The enemies CTR bar fills with every basic attack they receive (can click their character to see profile similar to how you can view your own every turn). When the CTR is ready, they block the next damage; ults, abilities, basic attacks."

The typed words begin "Thr elites" and use "seperate", "recieve" and "similiar". Those four corrections are not marked. The 02:25 quote, "counter is a 30% chance of happening when attacked by any ally unit", matches exactly, and both notes say the words were relayed by CoS.

Fix: quote the typed words, or mark each typo fix.

## Checks that pass

- FO and N rows are byte-identical to v12b in the plan. The changed existing rows are W-1, W-2, P-5a, P-5b, P-5c, P-5d1a, P-5d1b, P-5d2, P-5d3a, P-5d3b, P-5e1, P-5e2, P-6a, P-6b, P-6c, CW-1 and W-3, plus the checklist "People port rulings" entry. P-5e3 is removed. Each changed checklist entry matches its plan row.
- Note 63 records the counter approval at 01:51 GMT, relayed by CoS, with the words "Yes all the visuals on screen are a clean baseline". P-6c is no longer pending, and the Ronin starter listing follows P-6c.
- PPL-R18 as amended (note 73) keeps `counter` as a generic off-turn melee reaction with a motion track and no input window. Nothing in core or sim is allowed to name the Ronin.
- Leave and land frames match the motion table and MO-1a: dash-slash 3 to 9, +48 px; combo 2 to 8, +48 px; Ronin walk 12 to 15, −22 px. The dash and combo leave frames are −2 px wind-ups, and forward movement starts at frames 6 and 5. The dash script places the wind-up at `COL_X[1] - 2` and the travel origins at 30, 44 and 58, then lands at `COL_X[3]`.
- Camera stays shake only. Note 77 and MO-1b use the fixed alternating diagonal, ported 1:1, and keep shaking through hit-stop because every ported camera shake cue is `"step"`. Directional shake is parked. Note 85 says there is no zoom or pan decision, and ports add no squash. `feel.ts` has `squashMs: 60`.
- Crit impact is set, so MO-1d and CW-1 stay testable. `render_arbiter_crit_ko.py` frame 6 is the flash with hp 100; frame 7 is hit-stop with hp 0; the drain starts at frame 10. The combo script has the same order at frames 19, 20 and 23. MO-1d's Done means checks crit frames 6, 7 and 10.
- Clip `hitStop` is `"freeze"` or `"step"`, with `DEFAULT_CLIP_HIT_STOP` = `"freeze"`. Cue `hitStop` uses `DEFAULT_CUE_HIT_STOP` = `"freeze"`. The clip table and the cue table list the values.
- W-2b sits at plan line 62 and checklist line 39, between W-2 and P-5a. It is a data format change, with a conditional DSK CN and Law 10, except that the Law 10 sentence is the copied one in M2.
- AN-R4 is labelled accepted by CoS on 1 Jan 2027. The blitz stays provisional on dash-slash frames 6–9, and the dedicated blitz is a logged art gap. Walk is not allowed to replace the blitz. The digest quote "makes him feel powerful, like a shinobi blitzing through the stage — a feature worth keeping" matches. The dash-slash quote "The MC dash slash* rather than backstab since that happens afterwards" matches.
- The idle is the sheathed idle. Left and right walks use S3 Sleek Trench. P-5d3a names the dash poses, and those poses match the dash script: wind-up WINDUP, travel SLASH_PEAK, land FOLLOW, sheath pause FOLLOW then IDLE_A, detonation IDLE_A then IDLE_B.
- FX-1l adds a sprite-shaped `bakeAfterimage` preset, caps 2 live sprite afterimages per unit within `COMBAT_CUES.afterimagesTotal` = 16, and requires the locked phone rows. It also repeats FX-1b's "Cap: 1 live streak and 6 chevron draws", which does not belong to this cue. That extra cap is not blocking, because the afterimage cap is named.
- FX-1e alpha is 240 for a basic hit and 255 for crit, dash and counter. The gold crackle is FX-1i `tripwire_crackle`. FX-1d is the KO dissolve and rising motes. P-5e3 is folded away; FX-1k draws the tether. No active dependency on P-5e3 remains.
- CW-1a is plan line 81 and checklist line 58, size 170–240. CW-1 is plan line 82 and checklist line 59, size 250–335. Both require the locked phone rows. Both contain the golden sentence with the FO-1 golden set. The following sentence says the goldens stay byte-identical "without exception", and separately that only the combat-demo play-stage pixels covered by the locked phone rows may change. That pixel allowance is narrow.
- Every new motion, FX and wiring row that draws play-stage pixels requires the locked phone rows. MO-1e requires them only if it changes drawn play-stage pixels, which is acceptable for the sim roll.
- New-row size estimates are at or under 350, including MO-1b 255–340, MO-1d 250–340, W-2b 250–340 and CW-1 250–335. A2-1m is still 280–360, unchanged from v12b, and is not part of this patch.
- The Phase 1c.5 order has no dependency that points forward, and no active row depends on MO-1c or MO-1c2. Those two stay parked for Phase 2.3 under note 79, owned by Modes Designer. The cited master plan, combat-test-realm doc and Behaviour Librarian file exist in the repo or under share.
- Note 89 parks the enemy CTR block as a later combat-mode dependency, with no build row. It names the two missing generic hooks: a per-unit counter resource, and a damage-instance hook that can cancel the instance. CW-1 does not depend on it. No MO, CW or FX Done means builds the CTR block. The fill counts, and whether 4 and 2 are those thresholds, are marked open and waiting on the CEO. The old every-4 and every-2 numbers are not treated as locked counter triggers.
- Ranged counters are marked pending with the CEO. MO-1b plays the mapped `counter` for enemy NPCs that use a melee weapon, and does not assume that ranged enemies counter.
- Note 90 renames the player's charges to "QTE charges" and marks that name provisional. CTR means only the enemy block bar.
- Note 86 labels the 02:25 lock as CEO, relayed by CoS. Note 89 does the same for 02:30.

## Notes, not blocking

- Note 87 states precedence as: approved art and authored scripts beat earlier prose plans, and the CEO's newest typed words beat older records. It does not state that a CEO-locked rule beats a CoS ruling, which beats an EA ruling. No row was found that lets a CoS or EA ruling override a CEO lock, so this is a missing statement rather than a reversed order.
- Note 76 says the conditional DSK CN for the offset track moves to W-2b. MO-1a still lists that conditional CN. W-2b already carries it, so this is leftover dependency text.
- Note 78 says MO-1a, then MO-1a2, then MO-1e. MO-1e depends on MO-1a and W-2, not on MO-1a2. The listed order still places MO-1a2 before MO-1e, and there is no cycle.
- CW-1a connects clip playback and hit-stop, but it does not name the one clock or the one `requestAnimationFrame` loop. CW-1 does, and it depends on CW-1a.

## Required fixes before send

1. MO-1e: add a fixed-seed test of the 30% rate, and a test that elite and boss defenders are included in that roll.
2. W-2b and MO-1d: replace the copied Law 10 sentence with a test of the clip data each slice reads or writes.
3. CW-1 and FX-1b through FX-1l, except FX-1a: say that the first split part keeps the Done-means tests for what it ships.
4. Notes 86 and 89: mark the typo fixes in the 02:30 quote, or restore the typed words.
