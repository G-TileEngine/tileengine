# Combat-first order annex v2 — review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Round:** v2 only. v1 is superseded.
- **Base:** `origin/main` `ce805073c896c53ffd4cf99e96474598ba4faca0`. Fresh anonymous clone, checked out at that commit. `origin/main` had not moved when checked again after the review.
- **Method:** package checks, patch apply, line comparison of the plan and checklist, and a cell-by-cell comparison of the annex dependency cells with the plan Depends-on cells on main. Docs and sequencing only.

## Verdict

- **Docs: OK TO SEND**

Order A keeps every stated dependency and changes sequencing only. Order B is marked PROPOSED and needs CoS rulings, including for the B1 Done-means move. Coverage, the enemy CTR gap, and the authority wording hold. No must-fix.

## Package

| File | Lines | sha256 | Mode |
|---|---:|---|---|
| combat-first-order-v2.patch | 280 | 94068cd9ffc495d2ece133e0bbe4d2381cea712b6f431a89237f99131933c8d2 | 444 |
| docs/maker/phase-1c4-combat-first-order.md | 248 | 6382b17dc47d882eb0c83632ec2fc46899918534d831f01a65cf00afc021192a | 444 |
| docs/maker/phase-1c4-slice-plan.md | 400 | 14e6299aa031c8f32801a56c6018163ae411f38a70870e576ded5f264f652047 | 444 |
| docs/maker/phase-1c4-checklist.md | 163 | 35c7cdf5e2a9d8d77995b4048e512a111297b7dd2de8aa88f6c889b384a176f1 | 444 |

SHA256SUMS is mode 444, sha256 `49b436b5e41178937afbc3ae14d0842bca240062bb0c6afdd819e392037cd840`, and `sha256sum -c` is OK. No box paths in the folder.

The patch applies on `ce805073`. Applied files match the delivered hashes.

- Plan: still 400 lines. Only line 330, note 48, changed, in place.
- Checklist: 161 lines on main, 163 after the patch. One pointer line is added, plus one blank line after it. No other checklist line changed.
- New annex: 248 lines.

## Authority

Annex line 3: requested by CoS. CoS relayed the CEO's typed words confirming that the combat path goes first as "Lets do that". Precedence is CEO-locked, then CoS, then EA.

Note 48 says the annex was requested by CoS after the CEO confirmed that the combat path goes first, and that CoS relayed the CEO's typed words as "Lets do that".

This matches the authority given for this review: the CEO typed "Lets do that" on 1 Jan 2027 at 20:39 GMT, answering CoS's proposal to put the combat path first. The direction comes from CoS. The annex does not present the new order as CEO-locked.

## Order A

32 Tier-1 steps, CW-1 at step 31, FX-1a at step 32. Tier 2 has 31 steps. Together that is 63.

Each Order A Depends-on cell was compared with the plan row on main.

- Step dependencies match. The outline gate is abbreviated as †, and line 7 defines † as the conditional CN-039 outline gate written in the port rows. That is the same gate, not a dropped dependency.
- A2-1m is annotated "(A2-1m2 in flight)" where the plan says A2-1m. Same dependency.
- FO-1's cell says "Phase 1c.4 done". The annex keeps that phrase and names the remaining Phase 1c.4 work in parentheses: A2-1m in flight, and AR-1c, A4-2, A5-1, A5-2 and A5-3.
- No dependency is missing, and none is rewritten.

Order check: no Order A step is placed before a step it depends on. W-2 is step 13 and FO-4 is step 10, so W-2 still follows FO-4. FO-1 is step 6, after AR-1c, A4-2, A5-1, A5-2 and A5-3, so the "Phase 1c.4 done" gate is kept.

The position changes listed in the annex match the previous checklist order of the 63 unmerged steps. N-2 moves 10 to 33. P-5a, P-5b and P-5c move 16–18 to 34–36. The combat steps each move earlier by the amounts listed. No other step moves later.

CW-1's Depends-on cell names no FX step. The CW-1 row says CW-1 does not depend on FX-1d, FX-1k or FX-1l. Leaving FX-1b through FX-1l in Tier 2 does not break CW-1.

## Order B

Marked **PROPOSED; needs a CoS ruling** (line 97). Nothing in Order B is applied to the plan rows. Until CoS adopts it, Order A applies. Note 48 and the checklist pointer say the same.

23 Tier-1 steps, CW-1 at step 22, FX-1a at step 23. Tier 2 has 40 steps. The same 63 IDs are listed.

- **B1.** W-2's Depends-on cell is `W-1, FO-4`. W-2's fixture uses the decor-dense map from FO-4, and its Done means includes a test with walk plus sway and one with `slash` plus sway (note 57). B1 moves those two combined tests, the combined fixture, and the visual evidence for a walk with sway into FO-4's Done means, and makes FO-4 also depend on W-2. That moves Done means from one step to another, so it is a step-scope change. It conflicts with CoS's instruction that no step scopes change, and it needs an explicit CoS ruling. The annex marks B1 "EA proposal, needs CoS ruling" and does not apply it. The two combined tests are both named, so the move keeps that coverage together. W-2 keeps walk, idle, action-clip playback, return to walk or idle, `reduceMotion`, the shared clock, memory, and its LOCKED gated phone rows. Nothing in that list is dropped. FO-4 is estimated at about 200–350 lines, and the annex says its kit must respect the split rule if the added tests push it over 400.
- **B2.** FO-1's Depends-on cell is "Phase 1c.4 done; CN-040 plus the project-format document revision for the additive keys landed on main, with no schema bump". The cell gives no reason for the Phase 1c.4 gate. Note 22 places the foliage group at the opening of Phase 1c.5, and plan line 17 says A2-1m lands before Phase 1c.5 starts making art. Neither sentence is a reason written on the FO-1 gate itself. The annex cites both, and says that under B, FO-1 keeps the full Phase 1c.4 gate and moves to Tier 2. The claim that the cell gives no reason holds.
- **B3.** W-1's Depends-on cell includes P-2, but W-1's scope and fixture are synthetic clip data and do not use `vary.materials`. Calling W-1 → P-2 ordering only is consistent with that row. P-5d1a, P-5d1b and P-5d2 say they use P-2 `vary.materials` for recolours, and notes 40 and 45 keep P-2 before any character ships. Those ports also depend on P-2. N-1 is a real dependency of the Arbiter ports and of Kestrel P-5e1 and P-5e2: the Arbiter uses N-1 `neon_cyan`, and P-5e1 says it uses N-1 `neon_cyan`. Order B keeps P-2 and N-1 in Tier 1, before those ports.

## Coverage

The checklist has 64 unchecked step rows. One of them is A2-1m, which is in flight as A2-1m2. That leaves 63 unmerged steps to reorder.

Order A lists 32 + 31 = 63, and the ID list matches those 63 checklist steps. Order B lists the same 63. No ID is dropped or added. MO-1c and MO-1c2 stay parked in Tier 3, outside the 63. MO-1f is a proposal and is not added as a row.

The locked-item table maps notes 1–91 and the CTR annex sections to steps, to this annex for order only, to parked steps, or to the unassigned enemy CTR block. FOL-R5 (note 20) is mapped to DSK guide text only, with no build step. No locked item is left without a mapping, except the enemy CTR block, which is flagged as unassigned.

## Enemy CTR gap

Plan note 89 and the later-combat-mode section say the plan adds no build row for the enemy CTR block, and CW-1 does not depend on it. The checklist records the locked enemy CTR fill as belonging to a later combat-mode phase that Modes Designer assigns. MO-1b is the triggered enemy-counter hook for the 30% counter, which note 89 separates from the enemy CTR block. Nothing in the plan already covers the block.

The annex flags the CEO-locked enemy CTR block, elite fill 4 and boss fill 2, as an unassigned locked item needing a CoS ruling. It recommends provisional MO-1f, enemy CTR fill and block, carrying the per-unit counter resource and the damage-cancel hook, as an EA proposal. It adds no plan row.

`docs/maker/combat-test-realm.md` lists Ronin Vanguard and Ronin Blade as elites. The realm has no boss. The claim holds.

FOL-R5 stays guide text only. The two open CEO questions stay open: whether ranged enemies counter, and whether normal enemies have enemy CTR and how many hits fill it.

## Scope and rulings

Order A changes note 48 and adds a checklist pointer. It does not change any step row, dependency, or Done means. Order B and MO-1f are marked as proposals that need a CoS ruling. The annex creates no step.

Rulings in the coverage table keep their stated owners: CEO-locked items are marked locked, CoS decisions are marked CoS, and EA proposals are marked proposals. The enemy CTR counts match CTR annex section 1. PPL-R9 is superseded for sequencing only. No contradiction with the CTR annex or the People plan was found.

## Issues

- No must-fix.
- B1 is a step-scope change because Done means moves from W-2 to FO-4. It is already marked as an EA proposal that needs a CoS ruling, and it is not applied. CoS still has to rule before Order B can be used.
- The checklist adds the pointer line and one blank line. The blank line changes no content.
