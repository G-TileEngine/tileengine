# People Port Plan v11 Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Patch:** people-plan-docs-v11/people-plan-v11.patch
- **Base:** a557a5fb9ba55710c4b32fad9b3794341f0a97c6
- **Method:** fresh anonymous clone; patch applied in the clone and compared with v10b at base. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

One must-fix remains: W-2 still uses a copy of the Arbiter as a test fixture. Line references are to the patched v11 files.

## Must-fix

### M1. W-2 still copies the Arbiter into a test fixture

- **Refs:** plan line 61 and checklist line 38; compare notes 49 and 52, plan lines 170 and 173.
- **Repro:**
  1. Read W-2's fixture. It is "a test-only map with copies of the UX 1:1 port study's Arbiter and other ported character recipes, packed as W-1 clip recipes", including a character playing \`slash\`. Its visual check compares against the approved Arbiter frames.
  2. W-2 comes before P-5d1a, P-5d1b and P-5d2, so the shipped Arbiter recipe does not exist yet.
  3. PPL-R10, now accepted by CoS, says the 21 Arbiter frames live once as recipe data and "no second copy goes in code or tests". PPL-R12 changed only W-1.
  4. The Arbiter's 21 frames have 202 ops, 149 unique. Adding that copy to W-2 would also put W-2's 200–350 line estimate, and the 400-line cap, at risk.
- **Fix:** In both files, change W-2 to use W-1's synthetic fixture or a small synthetic extension of it that covers all four walk directions, \`slash\` and sway, and update the visual reference accordingly. Do the playback check against the real Arbiter later, in the Arbiter ports, using their delivered recipe.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v11.patch | sha256 8402f1f266f1a602984bf0769c1704f6d02a17cf185429de02a88d85b92f9735 — matches |
| SHA256SUMS | sha256 dafef40d3c7cbfd2a596db48919267cf3704a2802039e0f59f8bc510cdb7ccb0 — matches; patch OK |
| origin/main | a557a5fb9ba55710c4b32fad9b3794341f0a97c6 — has not moved; no SB-1b2b kit docs push yet |
| git apply --check | passes; only the two planning docs change |
| phase-1c4-slice-plan.md | 191 lines, 1261e469afe5c69d750a2d912aa7f732a10844d9f7244871cadfb3a8ce7ecd28 — matches |
| phase-1c4-checklist.md | 118 lines, 264e867425557822d35a12cf30a2029037001c76ceaa773d4f6c6c6b59bb57de — matches |

- All eight FO rows in both files, and the checklist's eight FO gate lines, are byte-identical to v10b.
- Of the ten N rows, only N-1 changed, in both files (plan line 53, checklist line 30). It is the intended change: the listed \`indigo_robe\` and \`teal\` stops are now described as confirmed by the CEO and still provisional until DSK's CN. The other nine N rows are byte-identical.
- Notes 50–56 are at plan lines 171–177. Both status lines say v11, base a557a5fb and \`tests/FLOOR\` 1790, matching the repository.

## Contents

- **PPL-R10:** note 49 is labelled "EA ruling PPL-R10, accepted by CoS on 31 Dec", and note 50 repeats the acceptance. Note 49 marks its older split and halo text as superseded by notes 51 and 55.
- **PPL-R11:** P-5d1a (plan 65), P-5d1b (plan 66) and P-5d2 (plan 67) have the stated contents and estimates. Each keeps the parity test, including in its further splits, and later parts keep earlier frame data and recorded hashes.
- **PPL-R12:** W-1 (plan 60) now uses a small synthetic recipe with two clips, \`idle\` and \`walk_down\`, plus a recipe without clips. W-2 is the remaining Arbiter fixture copy (M1). P-3 mentions \`arbiter-v2b@1\` only as the name of an existing socket rig and copies no frame data.
- **PPL-R13:** P-5a, P-5b, P-5c and all three Arbiter rows depend conditionally on DSK's CN-039 addendum and whichever slice implements it, only if the port uses outline \`"none"\`. By default that slice is A2-1m if DSK files the value as recipe-level; otherwise DSK names the slice. A2-1m (plan 41, checklist 20) records this addition, and note 44 (plan 165) now agrees with the rows.
- **Skeleton:** P-5c (plan 64) is an unarmed port and depends on P-1. It requires every op to declare a role and checks that the base bake, clips and Roll 4 variants are unarmed. P-5c and note 54 attribute this to "CEO decision via CoS, 31 Dec 2026, 22:40". See the versioning note below.
- **Visor:** \`share/people-study-v2/arbiter-visor-check.md\` is present and says the approved sprites have no glow halo, the visor is flat opaque #48f4ff, N-1 \`neon_cyan\` is enough, N-2 is not needed, and glow effects are separate presentation effects. The three Arbiter rows and note 55 match it. No row depends on N-2 for the Arbiter. The remaining Arbiter mentions of N-2 or the halo are in notes 41 and 49, which are marked superseded.
- **PPL-R6:** N-1, note 43 (plan 164) and note 56 record the CEO's confirmation. The stops remain provisional until DSK's CN, and N-1 still checks them against that CN.

## Arbiter size

\`scripts/step-size.sh\` counts data JSON, so both ART-R5 copies count.

| Part | Source ops | Both copies, unshared | Unique ops | Both copies, shared | Plan estimate |
| --- | ---: | ---: | ---: | ---: | ---: |
| P-5d1a: idle + \`walk_down\` | 60 | 120 | 45 | 90 | 250–330 |
| P-5d1b: \`walk_right\`, \`walk_left\`, \`walk_up\` | 112 | 224 | 74 | 148 | 200–320 |
| P-5d2: slash and starter listing | 30 | 60 | 30 | 60 | 100–170 |
| Total | 202 | 404 | 149 | 298 | |

- **P-5d1a:** credible. The Arbiter study recipe has about 61 wrapper lines, about 122 for two copies. With shared ops that is about 212 lines, plus clip definitions, recorded hashes and tests. Unshared, it starts around 242 lines and could reach the 350-line split point. Its split puts \`idle\` (40 lines in both copies, plus the wrapper) before \`walk_down\` (50–80 lines).
- **P-5d1b:** credible. The wrapper already exists. Even with all 112 ops unshared, 224 lines leaves room for clip definitions and tests below 400. Its split puts \`walk_right\` and \`walk_left\` (104–160 lines) before \`walk_up\` (44–64 lines).
- **P-5d2:** somewhat tight at the top end once starter wiring and tests are added to the 60 op lines, but well below 400. Its split separates the action clips from the starter wiring.
- No written estimate can guarantee a future diff, but each part and each fallback split fits the counts, and every part keeps the 400-line hard cap and its parity test.

## Rows, order and checklist

| Row | Plan line | Checklist line |
| --- | ---: | ---: |
| P-5c | 64 | 41 |
| P-5d1a | 65 | 42 |
| P-5d1b | 66 | 43 |
| P-5d2 | 67 | 44 |
| P-3 | 68 | 45 |
| P-4 | 69 | 46 |
| W-3 | 70 | 47 |

- All thirteen People and Walk rows, plan lines 58–70, and all ten N rows have unticked checklist entries that exactly match the plan.
- These People and Walk rows each have a fixture, Done means, a size at or under 400 and a split rule, subject to M1. Each contains the exact golden sentence: "Done means, with the new keys or ops absent: all v1 goldens, the existing FO-1 golden set, all 24 BG-1a bakes and the demo-map bakes stay byte-identical." Each has a Law 10 test preserving stored data and unknown or invalid values, and visual checks at 390×844 and 360×800.
- **Phone gates:** W-2 (plan 61, checklist 38) and W-3 (plan 70, checklist 47) require the full locked portrait phone rows and say A2-1k cannot replace them. The other People and Walk rows use A2-1k only with a fallback to phone rows if a proof fails or the slice changes drawn play-stage pixels or the play-stage frame path.
- **Law 13:** W-1 has a named atlas cache cap within \`BAKE_BUDGET\` and \`PLANS_MAX\`, and W-2 stays within it. P-4 and W-3 retain their named cache caps.
- **DSK:** P-2, W-1 and P-4 are blocked until their DSK CNs land. P-3 lists a DSK check. N-1 needs DSK's final stops before building. The outline addendum dependency is conditional as described above.
- **Order:** the 32-step order at plan lines 87–118 matches checklist line 62 and note 48. P-5d1a → P-5d1b → P-5d2 → P-3 → P-4 → W-3 is correct. Every dependency precedes its row, there is no cycle, and SB-2a is last.

## Notes (non-blocking)

1. **Skeleton version id.** No \`skeleton@1\` recipe is shipped or committed on main. The only shipped recipes are \`moss-crate@1\`, \`stone-lantern-kasuga@1\`, \`stone-lantern@1\` and \`stone-lantern@2\`. The existing BG-1a fixtures use a different id, \`skeleton-v2@1\`. The armed \`skeleton@1\` and unarmed \`skeleton@2\` exist only in the UX scratch study. Because published versions are immutable and frozen ids are never reused (\`docs/maker/data/project-format.md\` lines 568 and 1401), P-5c may ship the unarmed skeleton as the first published \`skeleton@1\`, consistent with no early ship. The row and note 54 state the mapping explicitly, so the meaning does not change silently. The builder must change the copied recipe's \`version\` from 2 to 1. The study's \`skeleton@2\` was overwritten in place on 31 Dec for the CEO's arm fix, so the P-5c kit should pin the hash of the current \`skeleton@2\`; P-5c's provenance sentence currently lists only \`pass_skeleton.png\`. Recheck that \`skeleton@1\` is still unused before the kit starts. Once published, any later change to its appearance needs a new version, and stored projects keep their pinned version under Law 10.
2. **Skeleton visual evidence.** P-5c still includes \`pass_skeleton.png\`, which shows the sword, in its decoded-pixel comparison. The acceptance criterion correctly names the unarmed sprite. Treat the original image only as background evidence.
3. **A2-1m size.** A2-1m may now also implement recipe-level outline \`"none"\`, but still estimates about 280–360 lines, and its split names only outline/selout opt-outs and holes. Recheck A2-1m's size when its kit is written, and record where the outline tests go in that split.
4. **Colour confirmation attribution.** N-1, note 43 and note 56 say the CEO confirmed the colours, without saying this was relayed by CoS. Add "via CoS" for consistency with the skeleton decision.
5. **Old note 41.** Plan line 162 still mentions Arbiter and N-2. Its superseded marker points to notes 43–48; pointing it to note 55 as well would make the current ruling easier to find.
6. **Visor and flash colours.** The visor check says N-1 \`neon_cyan\` is enough provided the ramp includes #48f4ff or a close match. The plan additionally says the white flash pixels are covered by N-1. DSK should confirm those colours in N-1's CN; pure white is not a valid palette colour.
7. W-1's DSK CN should still decide priority between existing asset clips and new recipe clips.

## Summary

- **Docs: NEEDS REWORK.** Replace W-2's Arbiter fixture with synthetic data so that the Arbiter frames exist only in their shipped recipe copies.
