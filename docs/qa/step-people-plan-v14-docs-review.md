# People Port Plan v14 Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Patch:** people-plan-docs-v14/people-plan-v14.patch
- **Patch sha256:** 90eb3cfc349e8b4b80e5f7b6284f35cd9ad6ad095df924e3c3ef58366bee10e4
- **SHA256SUMS sha256:** 5bb3401577cfa7119cc839e36bcb7a195bbdf74cd325b37bea9431d126558787
- **Base:** aa84cb02d52a3e18bd4924ed1da931522d92ba2b (Phase 1c.4 v13u). origin/main is this commit, and its plan and checklist match the reviewed v13u files.
- **Method:** fresh anonymous clone; patch applied with git apply. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

The package hashes match, the patch applies cleanly, and the output files match the given sizes and hashes:

- Plan: 400 lines, sha256 e012b68b30be3e1b008e33ca52b6b9c7d197e40ea5ce57906d15ed505e654531.
- Checklist: 160 lines, sha256 6bb86e283bccc2e6f0a0e7620852372eb380bad2b3dfac285a6c86c1b68cd73f.
- New annex `docs/maker/phase-1c4-ctr-annex.md`: 131 lines, sha256 f413023108e52abfe386a10993969cdd24f4f14693c3297da0d643219aea1d74.

Two must-fixes remain.

## Difference from v13u

Only the expected changes are present. In the plan, line 372 (note 90) is rewritten and line 373 (note 91, pointing to the annex) is inserted. Checklist lines 155–160 are appended: two blank lines, the heading "CTR annex" on line 156, and three entries on lines 158–160. Every other plan and checklist line is byte-identical to v13u. No build row is added or changed.

## Must-fix

### M1 — Annex section 2 does not quote the CEO's typed words

Annex line 19 presents this as CEO, 1 Jan 2027, 02:35 GMT, relayed by CoS: "The game doesn't really have sponge enemies… the enemies hit hard."

The CEO typed "The game doesnt really have sponge enemies." and continued: "So there is a lot of other functions that can keep them alive. Same for applies; the enemies hit hard, so the glass cannon has three bars of QTR can store and its CTR is able to perry/marks the enemy (can message UX about this function)."

The annex corrects "doesnt" to "doesn't" without marking it, and replaces the omitted sentences with an ellipsis. It copies the shortened wording in CoS's relay, which also appears in the UX spec. The added statement that this is design intent and not a numeric tuning rule is fine.

Fix: quote the paragraph exactly, or mark the spelling correction and any omission.

### M2 — The CTR naming revert is not attributed to CoS

Annex section 3 (lines 23–28) restores "CTR" as the name of the player's bar and cites `share/people-refs/ceo-combat-hud-ctr-2027-01-01.gif`. It does not say who decided this. Plan note 90 (line 372) has the same omission. CoS decided to keep "CTR" because the CEO's HUD reference shows CTR pips; the CEO did not type a naming rule himself. The reference image does show "CTR" on the top-left portrait plate.

Fix: label the revert in annex section 3, and preferably in plan note 90, as a CoS decision based on that HUD reference, not a CEO ruling.

## Annex checks

1. **Enemy CTR fill:** locked correctly. Line 9 quotes the start of the 02:35 answer exactly: "Yes still every 4 hits and 2 hits." Elites fill in 4 basic attacks and bosses in 2, one step per basic attack, matching the 02:30 rule that enemy CTR fills with every basic attack received. Plan note 89 still quotes the 02:30 message exactly, typos included. A normal enemy's fill count is neither defined nor marked open (note 1).
2. **Design intent:** limited to design intent, with no numeric rule derived from it. The quote itself needs M1.
3. **Naming:** the player's bar is "CTR" again, and player CTR and enemy CTR are told apart by owner. Plan note 90 tells readers to read the remaining "QTE charges" text as player CTR. The attribution needs M2.
4. **Glass Cannon:** 3 player CTR, parked with Phase 2.3. The four Iaido timings, 0.5 s, 1.0 s, 0.7 s and 1.4 s, match UX's spec and its source Glass Cannon v2 design note, so the annex does not invent them. Section 10 stores them as 500, 1000, 700 and 1400 ms. The 24 Dec Glass Cannon preset has 3 CTR, and the master plan records banked `parryMarks`. The CEO's Glass Cannon sentence is paraphrased, not quoted. The UX spec is cited, but the annex does not say whether that spec is locked or proposed (note 3).
5. **TAP/DICE:** parked with Phase 2.3 alongside MO-1c and MO-1c2. The style is per-character data, the dice use the seeded sim RNG, and core and sim see only the resolved outcome. Line 47 attributes the idea to a 02:35 CEO quote relayed by CoS: "Some other characters have dice CTRs rather than QTR style tap the circle". The same words appear in the UX spec. This quote was not among the CEO words supplied for this review, so its exactness could not be independently checked. The dice behavior also traces to the 24 Dec Kestrel dice GIF, where Kestrel can take the damage or roll. The annex names that behaviour `dice_clash` with `allow_decline`; `allow_decline` appears in the UX spec, but `dice_clash` was not found in another source.
6. **Contact frame and 360 tag:** labelled EA rulings, on the one clock. The 360 px "◆ FULL" tag and the 390 px diamond minimum match the 02:41 notes in the UX spec. This section adds no new button and no build row, and it schedules no 390 px or 360 px redesign beyond those display details. The profile opens by tapping the enemy. The annex itself gives no minimum tap size (note 5).
7. **UX spec:** `share/game-hud/glass-cannon-ctr-parry/ctr-styles-ux-spec.md` exists, has 129 lines, and its sha256 is bd96b7ca5693173c20930972b6d3e3a35cf3e9b76ba1aea6633b9c49321d8717, matching the citation. All ten mockup files exist at the stated sizes. Line 79 correctly says the 02:41 EA ruling supersedes the earlier 360 presentation in mockup B.
8. **Modes' rules:** the heading says "PROPOSED, pending the CoS batch, NOT locked". Its lines follow the UX spec's 02:41 Modes notes. The section 10 table marks the related defaults as proposed. Section 9 keeps it pending.
9. **Open items:** ranged counters remain pending with the CEO. Both missing hooks are named: a per-unit counter resource and a damage-instance hook that can cancel the instance.
10. **Named defaults:** the fill counts are `ENEMY_CTR_FILL_ELITE_DEFAULT` = 4 and `ENEMY_CTR_FILL_BOSS_DEFAULT` = 2, with `ENEMY_CTR_FILL_STEP_DEFAULT` = 1. No annex constant redefines a plan constant. The annex does not repeat `ENEMY_COUNTER_CHANCE`; it refers to plan note 86 and keeps enemy CTR separate from the 30% counter chance. The new names use an uppercase `_DEFAULT` style consistent with the plan's named defaults.

## Checklist and other checks

- Checklist line 158 marks the enemy CTR fill **LOCKED** for a later combat-mode phase, dependent on the two missing hooks, and says it does not block CW-1.
- Checklist line 159 marks the player CTR input styles **PARKED, Phase 2.3**, with MO-1c and MO-1c2, and says they do not block CW-1.
- Checklist line 160 marks Modes' rules **PROPOSED**, pending the CoS batch, and not locked. It keeps ranged counters pending with the CEO.
- None of these checklist entries creates a build row.
- Rulings are otherwise labelled correctly: CEO words relayed by CoS, EA rulings in section 6, and Modes' proposals in section 8.
- Enemy CTR is deterministic combat-mode state, with no timers and no randomness. DSK decides stored field names if any are saved in player projects, before the corresponding phase builds it. Law 10 says reading never rewrites stored data. The annex does not mention the UNIT pipe (note 2).
- Location and naming: the annex sits beside the plan in `docs/maker/` and uses the lowercase `phase-1c4-` prefix. There is no earlier annex in the repository to compare with, and this location does not conflict with an existing convention. Existing addenda are mostly QA reviews in `docs/qa/`.
- The annex contains no literal box paths. The HUD reference and the dice reference are cited under `share/people-refs/`, and both files exist.

## Notes, not blocking

1. **Normal enemies:** section 1 and section 9 say nothing about whether a normal enemy has an enemy CTR bar or how many hits fill it. The CEO's 02:30 words name elites and bosses. Adding an open item would stop a later builder from guessing.
2. **UNIT pipe and Law 10:** before the later phase builds this, state that CTR state reaches presentation through the existing UNIT pipe, with no new pipe. The Law 10 sentence should also say that unknown or invalid stored values are preserved as stored. Plan note 89 already describes the two generic hooks, and no build row is scheduled now.
3. **UX spec status:** the UX spec describes itself as scratch mockups and labels several of its own details as UX proposals. The annex presents the portrait glyphs, profile labels and prompt styles in section 5 without saying that those glyphs are UX proposals. The whole section is parked.
4. **Mark clearing:** section 4 says delayed damage and clearing the marks commit together. Proposed section 8 says a full enemy CTR blocks only the first mark on that enemy. The UX spec proposes clearing only the marks that were cashed. This can be settled with the CoS batch.
5. **Tap targets:** add the existing 44×44 CSS px minimum when the later UI is scheduled. The UX spec says the enemy profile's close button is 48 px at 390 and about 44 px at 360, and that the parry and dice choices use the existing large pads. Schedule the locked phone rows and visual checks for these UI changes when building them.
6. **Colours:** section 10 stores three raw hex colours, `#FFB84A`, `#D6AA46` and `#F8CC48`. They match the UX spec. Plan note 65 says colours come from palette ramps and a missing colour is a DSK addition, not a raw hex.
7. **Older plan wording:** unchanged plan note 89 and the later combat-mode entry still say the CTR fill counts wait on the CEO. Note 91 and the annex answer that question.
8. **Checklist line 159:** it groups all of annex sections 3–7, including the naming rule and the enemy CTR display in section 6, under the parked Phase 2.3 input styles. This adds no build work.
9. **Modes details left out:** the UX spec also records a Modes rule for `qte_mode: off`, that `GOOD` still takes 30% damage, and that a parry at the mark cap succeeds without adding a mark. The annex neither adopts nor rejects them.

## Required fixes before send

1. Annex line 19: restore the CEO's exact 02:35 words, or mark the correction and the omission.
2. Annex section 3: label the revert to "CTR" as a CoS decision based on the HUD reference.
