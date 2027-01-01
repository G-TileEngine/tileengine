# People Port Plan v13u Docs Re-review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Previous review:** step-people-plan-v13t-docs-review.md (sha256 f8b47d8004d6f218884e3038f41cf54329f3ea26ac1f5716fe5b6ed2a99f532f), unchanged.
- **Patch:** people-plan-docs-v13u/people-plan-v13u.patch
- **Patch sha256:** 2197d3e851f18b9fe63f7a9ab8b0050f2db2de2a98c830101d5f29fde4825dbe
- **SHA256SUMS sha256:** 7a5984c84f19cca692d6df1876801b1452f9e220e854081a05392eee156952fa
- **Base:** 22683ea4cb07152a1a9f1d9c2d9836c57165742c (Phase 1c.4 v12b). origin/main is this commit.
- **Method:** fresh anonymous clone; v13t and v13u applied to the same base and compared. Docs-only review; no build run. This is the one rework round.

## Verdict

- **Docs: OK TO SEND**

All four must-fixes from the v13t review are fixed, and all six non-blocking items are addressed. No regressions were found.

- The patch and SHA256SUMS match the given hashes, both files listed in SHA256SUMS verify, and the patch applies cleanly.
- Plan: 399 lines, sha256 f98dafaf35bfed118203ab5f155d9160dcf718ef702b470ba2d150e8a3933105.
- Checklist: 154 lines, sha256 646f57a9f59895e9033f74598f1f51d2e224812312e55ca46b0dfc3a3e0b7ca0.
- Line numbers are unchanged from v13t. The v13t folder was not edited, and its files still verify against its own checksums.

## Difference from v13t

The plan changes on lines 3, 41, 62, 76, 78, 80, 81, 82, 84–94, 360, 368, 369 and 371. The checklist changes on lines 3, 20, 39, 53, 55, 57, 58, 59 and 61–71. Every change is one of the listed must-fixes or non-blocking items, except line 3 of each file, where only the version label changes from v13t to v13u. Every changed checklist row from W-2b through FX-1l exactly matches its plan row. A2-1m has the same two threshold changes in the plan and the checklist. FO and N rows remain byte-identical to v12b.

## Previous must-fixes

### M1 — fixed

MO-1e (plan line 78, checklist line 55) adds a fixed-seed test in the game or mode tests, with `COUNTER_RATE_TEST_SEED` = 1 and `COUNTER_RATE_TEST_ROLLS` = 10,000, using `ENEMY_COUNTER_CHANCE` = 0.30. The successful-counter rate must be within `COUNTER_RATE_TEST_TOLERANCE` = 0.02 of 0.30, so the accepted range is 0.28 to 0.32. The test also checks an elite defender and a boss defender: every attack from any player-side unit on either defender makes one roll with `ENEMY_COUNTER_CHANCE`, and the resulting counter follows that roll.

All previous tests remain, including the trigger test, the same-seed test, probability 0 and 1, changing the named chance, and the unchanged RNG sequence when the rule is absent. If MO-1e is split, Part 1 keeps the generic roll tests, and Part 2 keeps the counter-rate test and the elite and boss test along with the data mapping.

The standard deviation at 10,000 rolls is sqrt(0.30 × 0.70 / 10,000) = 0.00458. The tolerance of 0.02 is about 4.36 standard deviations. It is loose but sane: a rate such as 25% or 35% fails, while a rate of 28% or 32% may still pass. The fixed seed makes the test deterministic with the existing RNG in `src/core/rng/rng.ts`, and the row states that the result is deterministic for that seed. As a documentation check, two runs with seed 1 each gave 3,007 successes out of 10,000 (0.3007) directly, and two runs through the existing match stream each gave 3,092 (0.3092). Both are inside the range.

The rate test spells out `ENEMY_COUNTER_CHANCE` and the word "counter", but it is placed in the game or mode tests. MO-1e still requires that `src/core` and `src/sim` gain no counter term, enemy name, chance literal or timer.

### M2 — fixed

W-2b (plan line 62, checklist line 39) now reads and saves an old recipe and a recipe with the new clip fields. The reader never rewrites stored per-frame ms, offsets, impact markers and `hitStop`, and saving writes both recipes back unchanged.

MO-1d (plan line 80, checklist line 57) now reads and saves an old recipe and a recipe with staged cues. Reading the impact marker, the pre-impact and post-impact cue markers, and the clip `hitStop` leaves the clip data unchanged, and saving preserves those markers and values.

Both Law 10 tests retain the requirement that unknown or invalid stored values are preserved as stored. Both are real Law 10 tests of the data each slice handles.

### M3 — fixed

FX-1b, FX-1c, FX-1d, FX-1f, FX-1g, FX-1h, FX-1i, FX-1j, FX-1k and FX-1l now use FX-1a's wording: "Part 2 depends on Part 1, and both keep the same Done-means tests for what they ship." FX-1e says "all parts keep the same Done-means tests for what they ship." CW-1 (plan line 82, checklist line 59) uses the same wording and adds that these tests include the golden, Law 10 and Law 13 tests.

### M4 — fixed

Note 86 (plan line 368) quotes the 02:25 text exactly: "counter is a 30% chance of happening when attacked by any ally unit". Notes 86 and 89 (plan lines 368 and 371) quote the full 02:30 text exactly, including "Thr", "seperate", "recieve" and "similiar". The shorter excerpt in note 86 also keeps "Thr". Both notes still say the words were relayed by CoS.

## Previous non-blocking items

- **Note 87 (plan line 369):** now says CEO-locked rules beat CoS rulings, and CoS rulings beat EA rulings. It also keeps the rules that approved art and authored scripts beat older prose, and that the CEO's newest words beat older records.
- **MO-1a (plan line 76, checklist line 53):** no longer lists the conditional DSK CN. It depends on W-2b, W-1 and W-2, and W-2b still carries the conditional CN.
- **Note 78 (plan line 360):** lists the actual build dependencies, which match the row dependency columns. MO-1e depends on MO-1a and W-2, not on MO-1a2.
- **FX-1l (plan line 94, checklist line 71):** the duplicate streak and chevron cap is removed. The cap of 2 live sprite afterimages per unit, within `COMBAT_CUES.afterimagesTotal` = 16, remains.
- **CW-1a (plan line 81, checklist line 58):** clip playback and hit-stop advance on the one existing clock through the one shared `requestAnimationFrame` frame loop, with no per-sprite timer and no second frame loop. A Done-means test checks this.
- **A2-1m (plan line 41, checklist line 20):** splits above 350, including when the optional outline work is added. The estimate itself is still 280–360, or 320–440 with the outline work.

## Notes

- No scratch `quotes.py` from this reviewer is in the shared folder. The QA scratch script named `quotes.py` was kept in a separate working folder outside the shared folder, where it remains. It was not a deliverable.
- Note 87's heading still says "CoS rulings on v13s conflicts (v13t)". That heading records when those rulings were made and is harmless.
