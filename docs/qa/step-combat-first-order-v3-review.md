# Combat-first order annex v3 — delta review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Round:** delta review of v3 against the v2 review, step-combat-first-order-v2-review.md (sha256 7930b18fbbff9cee265db4bb17fa0410f26f1aed53d4da45a38004a860d0a18f).
- **Base:** `origin/main` `ce805073c896c53ffd4cf99e96474598ba4faca0`. Fresh anonymous clone, checked out at that commit.
- **Method:** package checks, patch apply, v2-to-v3 comparison, and dependency checks against the plan as edited by v3 plus the annex.

## Verdict

- **Docs: OK TO SEND**

The CoS rulings are applied. The moved tests are quoted word for word in FO-4, and W-2 keeps a pointer. MO-1f is defined in the annex and sits before CW-1. No must-fix. Two stale checklist step rows and the unchanged W-1 Depends-on cell are recorded below. Neither makes a builder take a wrong order if the annex precedence sentence is followed.

## Package

| File | Lines | sha256 | Mode |
|---|---:|---|---|
| combat-first-order-v3.patch | 258 | a30970bb9922afc73afb7b97a0d28aa42b64736fcf18a21591d03efcc804032a | 444 |
| docs/maker/phase-1c4-combat-first-order.md | 212 | 3ea0d4143174d3ab773ed6250fcb3177b2bed35ee2f0106634f6878964942be4 | 444 |
| docs/maker/phase-1c4-slice-plan.md | 400 | 30e9eea9278b88207ef752b107ad38ef7655015daeaf9250a460f75b15d8caca | 444 |
| docs/maker/phase-1c4-checklist.md | 163 | c994bef1e7e9f48505f9d90836ed27f7ea3d35334ea10c09dfa078a1cdd8119a | 444 |

SHA256SUMS is mode 444, sha256 `73417eab88bc00c294458696b20c61ec438078024511daeecf8a75f53f1237f9`, and `sha256sum -c` is OK. No box paths. The patch applies on `ce805073`, and the applied files match the delivered hashes.

## Rulings

EA cites the adoption as CoS ruling **ask-m5ucks**. That citation is recorded as written, in the annex, note 48 and the checklist pointer.

1. Order B is adopted. B1 is applied as a test relocation in the plan. B2 and B3 are recorded as adopted ordering changes.
2. MO-1f is approved as a new step for the enemy CTR fill and block, defined in the annex, before CW-1. Ranged counters and normal-enemy CTR stay open CEO questions.

## v2 to v3 changes

- **Checklist line 92:** the pointer now says CoS adopted Order B (ask-m5ucks), including MO-1f before CW-1 and the combined clip+sway tests moved from W-2 to FO-4. The FO-4 and W-2 checklist step rows are unchanged from base.
- **Plan line 57, FO-4:** adds the moved tests, the combined fixture, and the walk-with-sway evidence. Depends-on becomes `FO-3, W-2` plus the existing DSK gate. The size note becomes "About 200–350 lines before the moved tests".
- **Plan line 61, W-2:** fixture becomes a standalone test-only map on W-1's synthetic fixtures, without the FO-4 decor-dense map and without adding FO-4 sway. The combined tests are replaced by the pointer "the combined clip+sway tests moved to FO-4 (CoS ruling, ask-m5ucks)". The walk-with-sway evidence phrase is removed. The split note's Part 2 changes from "action clips and sway on top" to "action clips". Depends-on becomes `W-1`.
- **Plan line 330, note 48:** now says CoS adopted Order B, combat fast path (ask-m5ucks), including MO-1f defined in the annex, and that W-1 no longer waits for P-2 and FO-1's Phase 1c.4 gate applies to scenery only.
- **Annex:** rewritten from 248 lines to 212. Order A is marked a superseded alternative and not to be built. Order B is marked ADOPTED. The proposed-change section becomes adopted changes. The Order B tables become the adopted Tier 1 and Tier 2. MO-1f is inserted after MO-1e. A MO-1f section is added. Coverage assigns the enemy CTR block to MO-1f. The unmerged count becomes 64.

These changes follow the two rulings. No unexplained scope change was found in the plan edits.

## Plan in-place edits

The plan stays at 400 lines. Only lines 57, 61 and 330 differ from main.

The moved test sentence is identical in base W-2, v2 W-2 and v3 FO-4:

"a test with walk plus sway, and one with `slash` plus sway, show that the clip frame is chosen first and sway applies on top"

FO-4 quotes it in quotation marks. The combined fixture text from base W-2 is present in FO-4, under the label "Combined fixture (PPL-R14)". FO-4 also says it provides the decoded-pixel comparison of a walk with sway. FO-4 now depends on W-2.

W-2's pointer is present. Its remaining Done means still covers timing, walk and idle playback, decoded-pixel equality, return to walk or idle, `reduceMotion`, the one shared frame loop, memory, Law 10, goldens, and the LOCKED gated phone rows. The standalone fixture still uses W-1's synthetic 2-clip recipe and still builds the other walk directions and `slash`, without FO-4 sway. No test is lost: the two combined tests and the walk-with-sway evidence are in FO-4.

## Tier 1

The Tier 1 table has 24 rows:

N-1, P-2, W-1, W-2, W-2b, P-5d1a, P-5d1b, P-5d2, P-5d3a, P-5d3b, P-5e1, P-5e2, P-6a, P-6b, P-6c, MO-1a, MO-1a2, MO-1e, MO-1f, MO-1b, MO-1d, CW-1a, CW-1, FX-1a.

CW-1 is step 23. FX-1a is step 24. Each a/b pair is counted as separate steps: P-5d1a and P-5d1b, P-5d3a and P-5d3b, P-5e1 and P-5e2, P-6a, P-6b and P-6c, MO-1a and MO-1a2, CW-1a and CW-1. MO-1f is counted as one Tier 1 step. The annex says that if MO-1f splits, both parts come before CW-1, which adds one build step. Counting the split parts separately would make 25 builds before FX-1a and put CW-1 at step 24. The stated 24 counts MO-1f once.

Dependency edges in the adopted order match the edited plan, with these annex readings:

- W-2 depends on W-1 only. FO-4 depends on FO-3 and W-2.
- W-1's plan cell still lists P-2. The annex says B3 removes that ordering dependency. P-2 is still step 2 and W-1 is step 3, so the order satisfies both readings.
- FO-1 keeps "Phase 1c.4 done" and stays in Tier 2 after AR-1c, A4-2 and A5-1–A5-3.
- MO-1f is placed after MO-1e by ask-m5ucks. It does not depend on MO-1b. The CTR annex hooks are a generic per-unit counter resource and a damage-instance cancellation hook, separate from MO-1b's 30% counter hook. MO-1b still depends on MO-1e and follows MO-1f. The order does not put MO-1f before something it needs.

The adopted Tier 1 plus Tier 2 order is a valid topological order for those dependencies.

Coverage: the checklist still has 64 unchecked step rows, including in-flight A2-1m, so 63 remaining plan steps. With MO-1f, the annex lists 64. Tier 1 has 24 and Tier 2 has 40. No remaining plan step is dropped. MO-1c and MO-1c2 stay parked.

## MO-1f

The quoted CEO-locked sentences match CTR annex section 1, lines 11–14, word for word, apart from the leading list marker. The checklist sentence matches the base checklist line 159, now line 161, apart from the leading checkbox marker. The rules are: elite fill 4 and boss fill 2; when full, the next damage instance is blocked, whether ult, ability or basic attack, then the bar empties; the state is deterministic, with no timers and no randomness, and separate from the counter in note 86; tapping an enemy opens its profile.

Size: 420–580 counted lines, split into MO-1f1 at about 220–300 and MO-1f2 at about 200–280. Both parts are under the 400 cap, and both estimates stay at or under 350 except that MO-1f1 may reach 300, which is under 350. Both parts come before CW-1.

Done means is one list for MO-1f, covering fill counts, block of ult, ability and basic attack, emptying, basic attacks only, counter independence, Law 10, Law 12, and the UI profile and display. It is not split into a separate Done means line for MO-1f1 and one for MO-1f2. The UI bullet is clearly the MO-1f2 work, and the fill and block bullets are the MO-1f1 work. This is a labelling gap, not a missing acceptance check.

Sim rules: deterministic state, no timers, UNIT pipe, Law 10 if stored, and DSK decides a new stored field. Tap targets are at least 44×44 px with at least 8 px gaps. The Modes rules "Iaido hits never fill enemy CTR" and "A full enemy CTR blocks only the first mark on that enemy, then empties" remain PROPOSED. Ranged counters and normal-enemy CTR remain OPEN.

The coverage table assigns the enemy CTR block, CTR annex section 1 and plan note 89, to MO-1f (MO-1f1, MO-1f2).

## Known W-1 mismatch

The plan's W-1 Depends-on cell still says "a DSK CN (CN-TBD), blocked until it lands; P-2". The annex records B3: W-1 no longer waits for P-2, and the annex overrides P-2 in that cell. Note 48 also says W-1 no longer waits for P-2.

Tier 1 still puts P-2 immediately before W-1. A builder who waits for P-2, or who follows the annex and starts W-1 after its DSK gate, still builds P-2 before W-1. The mismatch does not produce a wrong order.

**Recommendation:** leave the W-1 cell, and keep the annex note. Editing the cell is unnecessary while the order satisfies both readings, and the annex already says it overrides that cell.

## Checklist step rows

Checklist line 39, W-2, is unchanged from base. It still contains the two combined sway tests, the FO-4 decor-dense fixture, the walk-with-sway evidence, and "Depends on: W-1, FO-4". Checklist line 35, FO-4, is unchanged and does not receive the moved tests or a W-2 dependency.

The checklist pointer says the tests moved, and annex line 5 says that where older checklist wording disagrees, this annex and the amended plan rows apply. The plan rows are the amended source. This is stale checklist wording, not a wrong adopted order. It is not a must-fix, because the precedence sentence and the pointer name the change. Updating those two checklist rows would remove the contradiction for a builder who reads only the step row.

The checklist enemy CTR item still says the later combat-mode phase, and that it does not block CW-1. The annex says ask-m5ucks assigns that rule to MO-1f before CW-1, and line 121 records the older placement. Same precedence applies.

## Issues

- No must-fix.
- Checklist W-2 and FO-4 step rows still describe the pre-B1 tests and dependencies. Overridden by the annex precedence sentence and the checklist pointer.
- W-1 Depends-on still lists P-2. Harmless, because P-2 remains before W-1. Leave the cell and keep the annex note.
- MO-1f Done means is one list, not labelled separately for MO-1f1 and MO-1f2. The checks themselves are present.
