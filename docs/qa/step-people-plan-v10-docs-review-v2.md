# People Port Plan v10b Docs Re-review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Previous review:** step-people-plan-v10-docs-review.md (sha256 2333fcaf5eb19e0f0d55d08dd08107170dc656b14439075f7eb44c1073fb817f), unchanged.
- **Patch:** people-plan-docs-v10b/people-plan-v10b.patch
- **Base:** b9496c86fa8b4ab3f69f6caeac611b495cd32aa5
- **Method:** fresh anonymous clone; patch applied in the clone. Docs-only review; no build run.

## Verdict

- **Docs: OK TO SEND**

M1–M4 are resolved. P-5d1's combined estimate is too low, but its pre-written directional split keeps the work within the cap; use that split from the start. Line references below are to the patched v10b files.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v10b.patch | sha256 5a57915485c423d43db383b03dab58824820d5826f59f13025286e89a8f13a41 — matches |
| SHA256SUMS | sha256 35b50709666c0d8a6afafe5ee7475ab8eebbba2c12b616dad5617a0e436f0699 — matches; patch OK |
| origin/main | b9496c86fa8b4ab3f69f6caeac611b495cd32aa5 — has not moved |
| Patch contents | applies cleanly; only the two planning docs change |
| Previous v10 folder | untouched; patch 5d679e007ef980700283af30d10daf75919b8a81f643e2bc5e1eccea13548335 and SHA256SUMS 34aa45fa542d383c8c254fdd6c94bfb01f1b37eda6099f9952861999580d56a3 unchanged |

| File | v10 | v10b |
| --- | --- | --- |
| phase-1c4-slice-plan.md | 179 lines, 9eabe3120d2d8e0f3d4088eeaf6904fe6ccd7d4698b0c77f73fad651458a8f72 | 182 lines, 860b0f49c7c28cba444d1e3df4e88ac177b6c0ac268808e2c32f84717be5c133 |
| phase-1c4-checklist.md | 116 lines, 7bcd4d4e1fbe3a6b7398b5dc72a33cb253437fb545a038be2ddb5c0f70913efd | 117 lines, 84e89076d81325f94d81f2afb61c6ccd8893c0a1f02cc5caf430f23b2c640d3f |

- All eight FO rows and all nine N rows other than N-1 are byte-identical to v10 in both files. The checklist's FO gate lines are also unchanged.
- Changes are limited to N-1, P-5a–c, the P-5d split, P-4's list of characters, W-3, the order lists and notes 39–45, 48 and 49. Nothing else regressed.
- All thirteen checklist entries for N-1 and the People and Walk rows at plan lines 58–69 are unticked and exactly match the plan. The two new Arbiter rows are at plan lines 65–66 and checklist lines 42–43.
- Both documents retain base b9496c86 and `tests/FLOOR` 1790, matching the repository.

## Must-fix recheck

### M1. N-1 — fixed

- Plan line 53 and checklist line 30 call the listed `indigo_robe` and `teal` stops provisional until DSK CN. Done means requires the stops to exactly match the final values in DSK's CN. The dependency column requires DSK's final stops to be recorded before the kit starts.
- The visual check, decoded-pixel comparison and DOM bounding boxes all cover all seven ramps.
- The palette note is now plan line 162 (note 43; plan line 160 in v10) because one line was inserted earlier. It also marks the stops as provisional and says DSK sets the final stops. Plan line 160 is now note 41.

### M2. W-3 — fixed

- Plan line 69 and checklist line 46 require the full locked portrait phone rows on a test map with base-built characters walking. They state that the A2-1k gate cannot replace them. The A2-1k gate and its fallback are removed.

### M3. P-5d split — resolved by the directional split

- Note 49, plan line 168, is headed **"Arbiter data and split (EA ruling PPL-R10)"**. The frames live once as recipe clip data, shipped in ART-R5's two identical copies, `data/recipes/arbiter-v2b@1.json` and `data/templates/demo.tileproj/recipes/arbiter-v2b@1.json`. No second copy goes in code or tests, and the parity test loads the recipe and compares a bake hash with a recorded hash. Both Arbiter rows repeat this rule.
- P-5d1 adds the two idle frames and 16 walk frames in four directional clips as an unlisted recipe. P-5d2 adds the three slash frames and the optional halo, keeps all earlier frame data and lists the completed `@1` recipe as a starter. This preserves the one-starter and no-early-ship rules.
- **Both ART-R5 copies count.** `scripts/step-size.sh` counts insertions and deletions in every tracked file except `handback/` and `package-lock.json`, and counts every line of untracked text files. It has no exclusion for data JSON. AR-1b, commit 6db8a7a, shows this: 136 added lines in each of the two Kasuga recipe copies. P-5d1 correctly acknowledges that data JSON counts.

| Part | Source ops | Both copies, unshared | Unique ops | Both copies, shared | Plan estimate |
| --- | ---: | ---: | ---: | ---: | ---: |
| P-5d1: idle + four walks (18 frames) | 172 | 344 | 119 | 238 | 280–340 |
| P-5d1a: idle + `walk_down` | 60 | 120 | 45 | 90 | 120–180 |
| P-5d1b: `walk_right` | 40 | 80 | 26 | 52 | 80–130 |
| P-5d1c: `walk_left` | 40 | 80 | 26 | 52 | 80–130 |
| P-5d1d: `walk_up` | 32 | 64 | 22 | 44 | 80–130 |
| P-5d2: slash + optional halo + starter listing | 30 | 60 | 30 | 60 | 100–180 |

The 21 frames total 202 ops, 149 unique. Unique counts are within each row and ignore op ids.

- **P-5d1 at 280–340 is not credible.** Unshared ops alone take 344 lines. With full sharing, the ops take 238 lines. The Arbiter study recipe has about 61 lines outside its ops in normal JSON formatting, or about 122 for two copies. That is already about 360 lines before clip definitions, recorded hashes and tests. Unshared, the same data would be about 466 lines.
- **The directional split is workable.** The row names P-5d1a through P-5d1d, chains each part to the one before, and keeps the parity test and other tests in every part. Later directions should fit their 80–130 estimates when shared, and remain well under 400 even unshared, because the recipe wrapper already exists. P-5d1a carries the wrapper: 90–120 op lines plus about 122 wrapper lines, plus clip definitions and tests, is likely above its 120–180 estimate, probably around 250–320, but still within 400.
- **P-5d2 is credible**, possibly at the top of 100–180 or slightly above once the slash clip, three pairs of recorded hashes, starter wiring, tests and any halo are added. Its own split separates action clips from the halo and starter wiring, and both parts keep the parity test.
- No part is expected to remain above 400 if P-5d1 uses the directional split. Measure with `scripts/step-size.sh` at each kit.

### Order and dependencies

- The order now has 31 steps and matches between plan lines 86–116 and checklist line 61; note 48 (line 167) matches its People and Walk section. The sequence is P-5a → P-5b → P-5c → P-5d1 → P-5d2 → P-3 → P-4 → W-3. SB-2a remains last.
- P-5d2 depends on P-5d1. P-5d1 no longer depends on N-2. N-2 is step 5, before both Arbiter parts.
- P-5d2 uses N-2's baked `steppedHalo` only if the approved Arbiter art uses a glow halo, after UX answers. If UX confirms no halo, P-5d2 completes without N-2. Its dependency list marks N-2 as conditional and pending UX.
- Every dependency precedes its row, and there is no cycle.

### M4. Older notes — fixed

- Notes 39–42, plan lines 158–161, each end with a bracketed marker identifying the superseded statement and pointing to notes 43–48 and the specific later note. The remaining statements in those notes still apply.

## Non-blocking items taken

- **Outline addendum:** yes, it needs a conditional DSK dependency. See note 1 below.
- **Colour drift:** P-5a–c, P-5d1, P-5d2 and note 43 now require the port to match the approved sprite within the new ramp steps, identifying this as a CoS ruling of 31 Dec. The kits still report alpha and colour differences.
- **Provenance:** each character row requires its kit to record the source file paths and hashes as the studio's own art, and to add only derived recipe data, not the preview generator.
- **Splits:** P-5a–c keep the source parity test in Part 1 and run it again in Part 2. Both Arbiter rows and all their further splits keep the parity test.
- **N-1 phone fallback:** N-1 now requires phone rows if the slice changes drawn play-stage pixels or the play-stage frame path, as well as when an A2-1k proof fails.

The changed character rows and W-3 retain fixtures, Done means, the exact golden sentence, Law 10 tests, and visual checks at 390×844 and 360×800.

## Notes (non-blocking)

1. **Recipe-level outline needs a DSK dependency and an implementing slice.** Note 44, plan line 163, now says recipe-level outline `"none"` needs a CN-039 addendum, which A2-1m does not cover. It still also says the port reuses CN-039 if that is recipe-level and DSK confirms which applies. CN-039 defines only per-op `outline` booleans and `finish.outline` values `"tinted"` and `"ink"`; adding a stored value is a format change under Law 10. P-5a–c, P-5d1 and P-5d2 still refer to outline `"none"` "from A2-1m" and depend only on "A2-1m (outline none)". No slice is assigned to implement the addendum. Before the first character kit, name that slice and its size, and add a conditional dependency: if the port keeps its own outer outline, it waits for DSK's CN-039 addendum and that implementation. Otherwise the character can use the UX study's approach of letting the engine draw the outline. The UX study lists outline `"none"` as optional, which keeps this from blocking the plan.
2. **Use the directional split immediately.** P-5d1 says it "may" split by direction. Given the counts above, write the Arbiter kits as P-5d1a–d from the start and correct P-5d1a's estimate to include the doubled recipe wrapper.
3. **W-1 test fixture.** W-1, plan line 60, still names the 21 Arbiter frame recipes combined into one test-only recipe as its fixture. PPL-R10 says no second copy goes in code or tests. The W-1 kit should keep its stored test data small, or otherwise confirm it follows PPL-R10, without duplicating the full Arbiter frames.
4. **Recorded hashes.** A recorded bake hash only proves that later bakes do not change. The initial hashes should be recorded after the decoded-pixel comparison with the approved source, which both Arbiter rows already require.
5. PPL-R10 is labelled as an EA ruling but, unlike PPL-R6–R9, does not say that CoS accepted it. Confirm CoS acceptance before sending the Arbiter kits.
6. P-5d1 does not list the recipe as a starter, but its visual check still asks for DOM boxes for the Arbiter's Maker picker entry. Check that entry in P-5d2 if it cannot exist earlier.
7. Both status lines still say v10, 18 slices. The base and floor are correct.
8. Previous notes remain for later kits: confirm that static ports without clips draw the static sprite, and have W-1's DSK CN decide priority between existing asset clips and new recipe clips.

## Summary

- **Docs: OK TO SEND.** The four required fixes are in place. Settle the outline addendum's DSK dependency before the character kits, and start P-5d1 with its directional split.
