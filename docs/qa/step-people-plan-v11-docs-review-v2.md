# People Port Plan v11b Docs Re-review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Previous review:** step-people-plan-v11-docs-review.md (sha256 5d5bd9ce96de07fd8c467177cd55d351b3c51cd2147604eb05d37cad46318ed5), unchanged.
- **Patch:** people-plan-docs-v11b/people-plan-v11b.patch
- **Base:** a557a5fb9ba55710c4b32fad9b3794341f0a97c6
- **Method:** fresh anonymous clone; v11 and v11b applied separately and compared. Docs-only review; no build run.

## Verdict

- **Docs: OK TO SEND**

M1 is fixed, and no blocking issues remain. Line references are to the patched v11b files.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v11b.patch | sha256 415360ebb490f03d1a63033731105fde95c2848bd7c316b9e711c52128414899 — matches |
| SHA256SUMS | sha256 506701c0c49e261b86cbcf420d46ea4403f88f4498274d82c509c561882a05b1 — matches; patch OK |
| origin/main | a557a5fb9ba55710c4b32fad9b3794341f0a97c6 — has not moved |
| git apply --check | passes; only the two planning docs change |
| phase-1c4-slice-plan.md | 192 lines, e881ab7d591ce4eb06a1aa7b2ffb1150a25e3c46dba6c00b33a26932e12ab7eb — matches |
| phase-1c4-checklist.md | 118 lines, 1856c72789780ced10f663b9b905e89e8d272c9953d7204fbbeb5958d66fce29 — matches |
| Previous v11 folder | untouched; patch 8402f1f266f1a602984bf0769c1704f6d02a17cf185429de02a88d85b92f9735 and SHA256SUMS dafef40d3c7cbfd2a596db48919267cf3704a2802039e0f59f8bc510cdb7ccb0 unchanged |

## Must-fix recheck

### M1. W-2 — fixed

- W-2, plan line 61 and its identical checklist entry at line 38, now uses W-1's synthetic two-clip fixture, `idle` and `walk_down`, on FO-4's decor-dense perf map. The tests derive the other walk directions, `slash` and FO-4 sway cases from the same synthetic frames without storing another copy. Its visual check now compares against the synthetic fixture's separately baked frames. Existing Done-means tests still cover all four directions, walk with sway, `slash` with sway, return to idle and reduced motion.
- No row or note still asks for an Arbiter copy in code or a test fixture. Searching both files for Arbiter fixtures and copies found only the delivered recipe and recorded hashes, statements forbidding copies, and references to the existing socket-rig name.
- Note 57, plan line 178, records this as **"W-2 test fixture (EA ruling PPL-R14)"**. Checklist line 66 includes PPL-R14 and notes 43–57.
- **Size:** W-2's estimate dropped from 200–350 to 180–300 counted lines, including tests and the synthetic fixture. This is credible. The removed Arbiter data alone is 202 ops, or 149 unique ops, and the three remaining synthetic frames are already delivered by W-1, which W-2 depends on. The line count still has to cover playback, tests and the test map, but 180–300 gives reasonable room. Above 350, W-2 still splits into walk and idle playback first, then action clips and sway, with the first part keeping its Done-means tests.
- **Arbiter playback:** P-5d1a, P-5d1b and P-5d2 (plan lines 65–67, checklist lines 42–44) add W-2 playback of that part's clips from the delivered recipe itself to their visual check. This is review evidence using the existing recipe and W-2 playback, so it requires no new frame data, fixture or committed test. Their estimates remain 250–330, 200–320 and 100–170, including both recipe copies, with the same fallback splits.
- **Phone rows:** the three Arbiter gates are unchanged. They use A2-1k only if its proofs pass, and require the locked phone rows if a proof fails or the slice changes drawn play-stage pixels or the play-stage frame path. W-2 and W-3 still require the locked phone rows, and A2-1k cannot replace them.

## Notes taken

- **P-5c:** plan line 64, checklist line 41 and note 54 (plan line 175) say the kit copies UX's current `skeleton@2`, including the arm fix, and sets `version` to 1. Done means requires both shipped copies to have version 1. The kit pins `share/people-study-v2/recipes/skeleton@2.json` with sha256 `744a2a7dfa21d7999e3add8187e56bfe13aaf6453376f82f95c2d6f9acddca33`, which matches the current study file. No `skeleton@1` is shipped on main.
- **A2-1m:** plan line 41, checklist line 20 and note 53 (plan line 174) add 40–80 lines, giving about 320–440. The split rule exists: above 400, A2-1m1 takes the outline/selout opt-outs plus recipe-level outline `"none"` and its tests, and A2-1m2 takes holes. Putting the new outline feature in the first part lets characters that need it use A2-1m1. The split keeps the new outline tests in the first part, but does not explicitly assign every other test; see note 1.
- **PPL-R6:** N-1 (plan line 53, checklist line 30) and note 43 (plan line 164) now say the stops or colours are confirmed by the CEO (via CoS). Note 56 (plan line 177) adds "as relayed by CoS". The stops remain provisional until DSK's CN.

## Regressions and standard

- All eight FO rows in each file and the checklist's eight FO gate lines are byte-identical to v11.
- The only changed rows are A2-1m, N-1, W-2, P-5c, P-5d1a, P-5d1b and P-5d2, in both files. Other edits are notes 43, 53, 54 and 56, the new note 57 and the checklist's ruling index. Every other row is byte-identical to v11.
- The changed People and Walk rows match their unticked checklist entries exactly. They retain the exact golden sentence including the FO-1 golden set, the Law 10 preservation tests, their dependencies and their visual checks at 390×844 and 360×800.
- The 32-step order is unchanged. Every dependency precedes its row, and there is no cycle.

## Notes (non-blocking)

1. **A2-1m split tests:** A2-1m explicitly puts the new recipe-level outline tests in A2-1m1, but does not say that A2-1m1 keeps the other tests for thin strokes, per-op outlines, reader validation, goldens and phone rows for what it ships. The pelican fixture combines holes and outline opt-outs. Assign these in the A2-1m kit, and include thin strokes explicitly in one of the two parts.
2. **Arbiter playback evidence:** keep the added playback check as review evidence. If an Arbiter kit adds a committed playback test, count that test in the step size; P-5d1a and P-5d1b already have estimates reaching 330 and 320.
3. **P-5c wording:** P-5c says the kit copies UX's `skeleton@2`, while the same row also requires P-2 `vary.materials` recolours. Copying should be understood as the starting point, with those planned conversions still applied.
4. PPL-R14 is labelled as an EA ruling but does not yet say that CoS accepted it. Both status lines still say v11; the base and floor are correct.
5. Earlier minor notes remain: treat the armed `pass_skeleton.png` only as background evidence for P-5c, optionally point note 41 to note 55, confirm the Arbiter visor and flash colours in DSK's CN, and decide priority between existing asset clips and new recipe clips in W-1's DSK CN.

## Summary

- **Docs: OK TO SEND.** W-2 now uses synthetic data only, and no regression was found.
