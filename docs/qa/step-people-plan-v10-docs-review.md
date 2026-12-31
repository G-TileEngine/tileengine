# People Port Plan v10 Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Patch:** people-plan-docs-v10/people-plan-v10.patch
- **Base:** b9496c86fa8b4ab3f69f6caeac611b495cd32aa5
- **Method:** fresh anonymous clone; patch applied in the clone. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

Line references below are to the patched files.

## Must-fixes

### M1. N-1 presents the provisional palette stops as final

- **Refs:** plan lines 53 and 160; checklist line 30.
- **Repro:**
  1. Read N-1's Done means in both files. It requires `indigo_robe` and `teal` with the listed hex values, without calling them provisional.
  2. Plan line 160, note 43, calls them "The exact stops". It says N-1's DSK CN decision covers the ramps, but nowhere says that DSK sets the final stops.
  3. N-1 still says "The kit pins the colours from the UX Neon study."
  4. N-1's visual check still covers "the five new ramps" and "the five ramp swatches", although the row now adds seven.
- **Fix:** Mark the listed stops as provisional in both files and in note 43. State that DSK sets the final stops in N-1's CN, and that the visual check covers all seven ramps. N-1 currently depends on a CN only if DSK requires one; make sure the builder has DSK's final stops before building either way.

### M2. W-3 does not require phone rows

- **Refs:** plan lines 61, 68, 163 and 164; checklist line 45.
- **Repro:** W-2 requires locked phone rows, but W-3 uses the A2-1k gate, falling back to phone rows if a proof fails or drawn pixels change. W-3 comes after W-2 playback. Under PPL-R5 amended, a character on a P-4 painted base automatically plays walk frames while moving. W-3 therefore enables new animated playback on the play stage.
- **Fix:** Require the full locked portrait phone gates for W-3 on a test map with base-built characters walking, and state that A2-1k cannot replace them.

### M3. P-5d is unlikely to fit its size estimate or split

- **Refs:** plan line 65; checklist line 42.
- **Repro:**
  1. P-5d ports all 21 Arbiter frames as two identical shipped copies, in the one-op-per-line format with no JSON compaction. It estimates about 150–300 counted lines.
  2. The 21 Arbiter frame recipes in `share/people-study-v2/arbiter-frames/` contain 202 ops in total, of which 149 are unique. Two copies of all 202 ops would be 404 lines before the recipe wrappers, starter wiring and tests. Even 149 unique ops in two copies, plus wrappers and tests, can exceed 400.
  3. The split only separates recipe data from starter wiring. One copy of the 202 ops plus its metadata, all visual and parity tests, could itself exceed 350–400 lines.
- **Fix:** Give a realistic size for P-5d and a split that keeps every part at or under 400 counted lines, for example by delivering the Arbiter frame groups through a defined sequence, while preserving the one-starter rule and no-early-ship requirement. Keep the Done-means tests in each part.

### M4. Older rulings now describe W-1 and W-2 incorrectly

- **Refs:** plan lines 156–159, especially 156, 157 and 159
- **Repro:**
  1. Note 39, line 156, still says "W-1 bakes the walk from the base pose table, and W-2 plays those frames." In v10, W-1 bakes recipe clips and W-3 bakes the base pose-table walk.
  2. Note 42, line 159, still says a base-built character automatically gets walk frames from W-1, and that W-1 and W-2 need no DSK dependency. The new W-1 is blocked on a DSK CN.
  3. Note 40, line 157, still says painted bases come before any character ships. Note 41, line 158, says Arbiter's visor depends unconditionally on N-2.
  4. The new notes add amendments but do not mark notes 39, 41 or 42 as superseded. Only note 45 acknowledges the change to PPL-R4.
- **Fix:** Add short pointers on notes 39, 40, 41 and 42 identifying the later notes that replace or amend them, so a builder cannot apply the old W-1 and W-2 definitions.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v10.patch | sha256 5d679e007ef980700283af30d10daf75919b8a81f643e2bc5e1eccea13548335 — matches |
| SHA256SUMS | sha256 34aa45fa542d383c8c254fdd6c94bfb01f1b37eda6099f9952861999580d56a3 — matches; patch OK |
| origin/main | b9496c86fa8b4ab3f69f6caeac611b495cd32aa5 — has not moved |
| git apply --check | passes; only the two planning docs change |

| File | Before | After |
| --- | --- | --- |
| phase-1c4-slice-plan.md | 172 lines, 49bccdc08e6bd9fea3dbb537332413cd8ff16c9684d146b82ab7d8380f95bfa8 | 179 lines, 9eabe3120d2d8e0f3d4088eeaf6904fe6ccd7d4698b0c77f73fad651458a8f72 |
| phase-1c4-checklist.md | 114 lines, e0de1291a882a7c55a26c3cd096dee1be280e090b3fccc594e5c737fde34411f | 116 lines, 7bcd4d4e1fbe3a6b7398b5dc72a33cb253437fb545a038be2ddb5c0f70913efd |

- All FO rows and all N rows other than N-1 are byte-identical.
- The changed and moved rows are at the stated plan and checklist lines. All twelve corresponding checklist entries are unticked and exactly match the plan.
- Both status lines say v10, 18 slices, base b9496c86fa8b4ab3f69f6caeac611b495cd32aa5 and `tests/FLOOR` 1790, matching the repository.

## Other checks

- **Palette format:** two teal stops are valid. `checkPalette` in `tools/art-bake/palette.ts` lines 40–65 accepts 1 to 9 unique colours, strictly increasing in luminance, and rejects pure black and white. The existing palette already has one-stop ramps. Indigo luminance runs 39, 50, 52, 55, 68, and teal runs 73, 96, so both pass. All seven listed colours appear in the UX study's colour map for the Mage and Rogue. The count changing from 38 to 45 is correct. Two stops only limit Rogue roll variations to two teal shades; DSK can add shades in the final ramp.
- **Row standard:** P-1 through P-5d and W-1 through W-3 each have a fixture, Done means, a size at or under 400, and a split whose first part keeps its tests, subject to M3. Each includes the exact golden sentence with the FO-1 golden set, the Law 10 test, and visual checks with decoded pixels, DOM boxes and screenshots at 390×844 and 360×800. Except for W-3, the phone gates are appropriate. W-2 requires locked phone rows, uses the UNIT pipe and the shared `requestAnimationFrame` loop, chooses the clip first and applies sway on top.
- **Caches:** W-1 has a named atlas cache cap within `BAKE_BUDGET` and `PLANS_MAX`; W-2 stays within that cap. P-4 and W-3 retain their named base and frame cache caps.
- **DSK:** W-1, P-2 and P-4 are blocked until their DSK CNs land. P-3 lists a DSK check of the existing `at` field.
- **Order:** the 30-step order matches checklist line 60 and note 48. Every dependency precedes its row, and there is no cycle. P-5a–d no longer depend on P-3 or P-4. P-3 then P-4 then W-3 follow P-5. SB-2a remains last.
- **Rulings:** notes 43–48, plan lines 160–165, are all labelled EA rulings accepted by CoS. The added text has no CEO quote. It paraphrases a CEO rule to port approved art and never redraw it; the CEO's message at 22:12 London complained that the earlier study had restarted from scratch instead of using the existing approved visual material. The no-redraw wording is the studio's instruction recorded afterwards.
- **Source and provenance:** "the source" is the project's own native sprite art. The Mage, Rogue and Skeleton come from `share/ai-blindfold-gauntlet/sprites/pass_hooded_mage.png`, `pass_dual_blade_rogue.png` and `pass_skeleton.png`. The gauntlet document describes these as internal studio renders made procedurally and offline. Arbiter comes from `share/spider-hybrid-preview/v2b-locked-presets/arbiter-v2b-s3-spritesheet.png` and `arbiter-v2b-combat-strip.png`, part of the studio's generated Arbiter preview, which the Arbiter style bible identifies as generated art. UX converted those pixels into TileEngine v2 stamp recipes (`share/people-study-v2/`). I found no copied chess tree, external code or third-party asset in this port path. The kit pins source image and recipe hashes.
- **Code names:** the cited files `src/art/sprite.ts` line 37 (`outlineOf`), `src/art/bases.ts` line 43, `src/runtime/host/raf-driver.ts` line 196, and the socket, bake and motion files match base.

## Previous v9 notes

| Item | Result |
| --- | --- |
| Law 10 backticks | Fixed; no nested or doubled backticks remain in the changed rows. |
| P-3 dependency | Fixed; it names the existing `at` field on `stamp` ops. |
| Direct dependencies | Fixed; no dependency quotes the previous review. |
| `vary.materials` in Parked | Fixed; removed. |
| Status base lines | Fixed in both files. |
| Walking only where clips or a pose table exist | Fixed in W-1, W-2 and W-3; recipes declaring only `bodyBase` draw as before. The old note 39 remains as described in M4. |
| W-3 idle frame 0 | Fixed; W-3 requires idle frame 0 to be byte-identical to the character's static sprite. |

## Notes (non-blocking)

1. **Recipe-level outline:** PPL-R7 says a recipe-level outline `"none"` lands with A2-1m. At base, CN-039 and A2-1m (plan line 41) define only per-op outline booleans and `finish.outline` values `"tinted"` and `"ink"`. A CN-039 addendum is therefore likely. Add that work to A2-1m or make clear where it lands, including its effect on A2-1m's 280–360 line estimate.
2. **Parity acceptance:** P-5a–d require parity "within the drift CoS accepts". Alpha differences have a numeric baseline of 0–4 pixels, but colour differences are decided later by CoS. Recording the accepted colour threshold before building would make the gate repeatable.
3. **Provenance record:** name the source paths and record their studio origin in the P-5 kits, and state that only recipe data derived from those images is added, not the preview generator code.
4. **Split tests:** P-5a–d split descriptions list lint, readability, Roll 4, colours and compatibility tests for Part 1, but not the source parity test. Part 1 should keep that test too.
5. **Static ports:** P-5a–c may ship a static sprite if the approved art has no animation. W-2 says an idle unit plays `idle` and a moving unit plays `walk_<direction>`; static recipes without clips should continue to draw the static sprite. The rows cover this generally through the rule for characters without clips.
6. **Existing asset clips:** the project format already has asset `clips[]`, which take priority over `motion`. W-1's DSK CN should distinguish the new recipe frame clips and say which wins if both exist.
7. N-1 retains its earlier fallback wording, which mentions failed A2-1k proofs and the frame path but not, in a separate clause, changed drawn play-stage pixels. This revision keeps that earlier text.

## Summary

- **Docs: NEEDS REWORK.** Mark N-1's stops as provisional and include both new ramps in its visual check, require phone rows for W-3, give P-5d a workable size and split, and mark the superseded older rulings.
