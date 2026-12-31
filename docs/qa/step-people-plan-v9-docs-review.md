# People and Walk Plan v9 Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Patch:** people-plan-docs-v2/people-plan-v9-v2.patch (v2 only)
- **Base:** fa9a53a01adc8d30968f5a30432d68354cc9808b
- **Method:** fresh anonymous clone; patch applied in the clone. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

Most gates are complete. Two fixes are needed to match the Neon v8 standard: name the FO-1 golden set, and settle the DSK dependency and Law 10 requirements for stored walk and format data. Line references are to the patched files.

## Must-fixes

### M1. The compatibility gate omits the FO-1 golden set

- **Refs:** plan lines 58–67; checklist lines 35–44.
- **Repro:**
  1. Read the sentence beginning "Done means, with the new keys or ops absent" in any of the ten new rows.
  2. It requires byte-identical v1 goldens, all 24 BG-1a bakes and demo-map bakes, and byte-identical lint and Roll 4 output for existing recipes. None of the ten rows mentions FO-1.
  3. Compare plan line 51, where FO-1 also includes the seamless assertions in `tests/art/a2-1g-seamless-tiles.test.ts` and the existing cases in `tests/fixtures/recipe-parity/cases.json`, and the Neon rows such as plan line 53, which name "the existing FO-1 golden set". The new lint and Roll 4 comparison does not require those remaining FO-1 items, or the baked bytes of every existing v2 recipe, to stay unchanged.
- **Fix:** Add the existing FO-1 golden set to the compatibility sentence of all ten rows in both files. Include the baked bytes of existing recipes in the comparison.

### M2. Walk playback has no DSK dependency, and Law 10 is not stated

- **Refs:** plan lines 66–67 and 154; checklist lines 43–44. Law 10 also concerns plan lines 59–61 and checklist lines 36–38.
- **Repro:**
  1. W-2, plan line 67, depends only on W-1 and FO-4. It says walking characters play W-1's frames and characters without a walk draw as before, but it does not say how the runtime distinguishes the two.
  2. At base, `Motion` in `src/runtime/render/motion.ts` line 5 and `docs/maker/data/project-format.md` lines 456 and 2104 support only `cycle`, `scroll` and `sway`. The People study proposes `motion.walk` or a separate bake function. If the kit saves a walk selector in a recipe, asset or placement, that is a new stored field.
  3. W-1 places its pose table in code and defers a recipe-level `poses` field (plan line 154), which is fine if W-1 stores nothing. It does not state that condition.
  4. No new row mentions Law 10. The rows show that absent new keys leave output unchanged, but they do not require a read and save to preserve existing stored data and unknown values.
- **Fix:** Add a conditional DSK dependency to W-1 and W-2: DSK confirms that the slice stores no new field or value, or a DSK CN has landed before the slice starts. State how a character is selected for walking and how that selection is stored. Add to P-2, P-3, P-4, W-1 and W-2, in both files, that reading and saving under Law 10 leaves old documents unchanged and preserves existing and unknown stored values.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v9-v2.patch | sha256 b78e1520bd8d79bf07d539a962673aa69d3e63afaa59ab9847d05d8842456d74 — matches |
| SHA256SUMS | sha256 82d7874e84559ca281d8ce07c7c8723fa77d012c21a38fa698794635ea7db7c6 — matches; patch OK |
| origin/main | fa9a53a01adc8d30968f5a30432d68354cc9808b — has not moved |
| git apply --check | passes; only the two planning docs change |

| File | Before | After |
| --- | --- | --- |
| phase-1c4-slice-plan.md | 146 lines, 30fd39b9aa8ad4ce853fee2d647b69848ccfee2eb099e60fa0f4e957af26ec65 | 171 lines, 083609ccacf87f74ee908bce227e5816aa0d50c3ffb0cc614862c023de2f256e |
| phase-1c4-checklist.md | 103 lines, 134525243ed65c8b0c789974930399e14121d2cb7e338e2fd9fa1038ba285381 | 114 lines, 8754d44dfe478ee35fc34320006a3d0c3a362730facee60055d2c5695d24dffa |

- All FO and N rows, including the FO checklist gate entries, are byte-identical.
- Other existing changes are the two status lines, renumbering of the plan order list, the checklist order sentence, and the parked entry at plan line 161.
- Both status lines say v9, 18 slices, base fa9a53a01adc8d30968f5a30432d68354cc9808b and `tests/FLOOR` 1790. `tests/FLOOR` is 1790, and SB-1b2a PR #249 `9ae98468` is on base.
- All ten rows are at the stated plan, order and checklist lines. The ten checklist entries are unticked and match their plan rows exactly, including dependencies. Checklist line 62 points correctly to notes 37–41.

## Other checks

- **Done means and size:** all ten rows have a fixture, an observable Done means, an estimate under 400 counted lines, and a split rule above 350. Part 1 keeps the tests for the Done means it covers. The study recipes use pretty-printed JSON; the shipped one-op-per-line format makes the 150–300 estimate plausible because the four characters currently have 14–29 ops and will be reduced further by the painted bases. P-5a–d follow ART-R5 with one recipe per slice in two copies.
- **Phone gates:** P-1 through P-5d and W-1 state the full A2-1k proofs and require the full locked portrait phone gates if any proof fails or if the slice changes drawn play-stage pixels or the play-stage frame path. P-5a–d add separate starters and change no other starter. Therefore, replacing shipped unit art would trigger phone rows. W-2 requires phone rows and says A2-1k cannot replace them. This addresses the Neon v2 note 1.
- **Clock and pipes:** W-2 uses the existing `src/runtime/render/motion.ts` on the one shared clock, with no per-sprite timers. Its test counts zero per-sprite timers and confirms no second frame loop; `reduceMotion` holds frame 0. The patch introduces no new pipe and copies no chess tree.
- **Visual checks:** all ten rows require decoded pixels, DOM bounding boxes and screenshots at 390×844 and 360×800.
- **DSK:** P-2 and P-4 list DSK CNs as "CN-TBD (DSK)" in their dependency cells. P-3 lists a DSK check of the new field, which covers stamps' `at`.
- **Law 13:** P-4 requires a named cap for any base cache, with the name and value recorded by the kit. W-1 does the same for baked frames and keeps retained frames within `BAKE_BUDGET` and `PLANS_MAX` (`src/runtime/render/world-motion.ts` line 8) and `MOTION_CAP` = 64 (`src/runtime/render/motion.ts` line 9). Both rows test exceeding the cap. W-2 stays within W-1's cap. This addresses Neon v2 note 3.
- **Order:** no conflict. N-1 is step 2 (plan line 85) and N-2 is step 5 (plan line 88). P-1 through W-2 are steps 7–16 (lines 90–99), and P-5d is step 14 (line 97). Only N-3 onwards comes after the P group. Every dependency exists and precedes its row; the 29-step list matches checklist line 59, there is no cycle, and SB-2a remains last.
- **Rulings:** notes 37–40, plan lines 152–155, each label PPL-R1 to PPL-R4 as an EA ruling. They match Engine Architect's rulings, and Chief Of Staff accepted all four. No ruling is attributed to the CEO. The added text contains no CEO quote. The Arbiter style bible exists at `docs/maker/arbiter-tactical-style-bible.md` and records 23 Dec 2026.
- **Scope:** the ten slices follow the People study. Cloak and banner sway reuse FO-4 and N-3, and recipe-level `poses` is deferred. No scope creep found.
- **Code names:** all cited existing modules and test files exist at base: `src/art/readability.ts`, `src/art/recipe-vary.ts`, `src/art/recipe-bake.ts`, `src/art/sockets.ts`, `src/art/index.ts`, `src/runtime/render/motion.ts`, `src/runtime/render/world-motion.ts` and `tests/art/a2-1n-roll4-gate.test.ts`. `weaponMerged`, `gateReadability1x` and `resolveAt` exist. The four rig names and all named sockets exist in `src/art/sockets.ts`. The five study recipes exist. `vary.materials`, the painted bases and the walk are described as new, or are clear additions.

## Notes (non-blocking)

1. **P-3 already appears to work for ordinary stamps.** At base, `src/art/recipe-bake.ts` lines 96–101 resolve `at`, and `placeAt` in `src/art/sockets.ts` lines 144–146 handles stamps. Baking the study's `body-base-b1@1` with an added stamp at `head` gave the same pixels as placing that stamp at `x:12, y:4`; an unknown socket was refused. Converting P-3 mainly into a regression-test slice, after checking the other three rigs, would reduce duplicate work. Its DSK check is still appropriate.
2. **Pending CNs:** P-2 and P-4 correctly list the pending CNs as dependencies. Add "blocked until the CN lands" to make the condition explicit, as Neon N-1 does.
3. **CoS acceptance label:** only note 40 (PPL-R4) mentions CoS acceptance. Add "accepted by CoS" to notes 37–39 as well. This does not misattribute any ruling.
4. **Parked entry:** plan line 161 now says `vary.materials` is scheduled as P-2, but it remains under "Parked beyond 1c.4" and still ends "would need its own future CN if ever wanted." The old title describes a per-placement one-tap ramp roll, while P-2 describes a Roll 4 remap. Clarify whether those are the same feature.
5. **P-1 compatibility:** existing recipes such as several BG-1a fixtures declare roles without `weapon`, so P-1 applies its exemption to them with no new key. None of those four fixtures currently reports `weaponMerged` in lint. The comparison test will catch any change. `src/art/readability.ts` line 18 treats both `weapon` and `held` as weapon roles; P-1 mentions only `weapon`, which does not change held items that already bypass the fallback.
6. **Implicit dependencies:** P-5d uses A2-1m/CN-039 but does not list A2-1m; it follows transitively because FO-1 waits for Phase 1c.4. W-1's fixture uses P-5d's Arbiter, and W-2's fixture uses all four characters, but those rows do not list the character slices; the characters come earlier. P-5a–d rely on P-4 for the transitive P-3 dependency.
7. **Existing base op:** `op:"base"` already exists for `crate` (`src/art/bases.ts` line 43). State in P-4 that it extends that op and keeps the crate base unchanged.
8. **P-5c split:** the list of Part 1 tests does not name the skeleton's distinct-variants test. Add it so that test is retained in the first part.
9. Note 41 says cloak and banner sway reuse N-3, which adds scroll and flicker rather than sway. FO-4 is the sway slice; listing N-3 suggests the flicker or scroll features and could be clarified.
10. W-2 refers to the shared clock and no second frame loop, rather than naming `requestAnimationFrame`. At kit review, confirm playback uses the existing loop in `src/runtime/host/raf-driver.ts`, through the UNIT pipe for units or the TILE pipe otherwise.

## Summary

- **Docs: NEEDS REWORK.** Fix M1 and M2 before sending. Integrity, preservation, phone and visual gates, caches, ordering and attribution otherwise pass.
