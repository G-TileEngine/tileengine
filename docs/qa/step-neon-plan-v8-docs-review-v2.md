# Neon Plan v8 Docs Re-review (v2)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Previous review:** step-neon-plan-v8-docs-review.md (sha256 dfb4fcc831365ac64374601acc4b1d04764fce52ef7d69fce4a75e5f890d8739), unchanged.
- **Patch:** neon-plan-docs-v2/neon-plan-v8-v2.patch
- **Base:** 6e87daa3dc398b0f6d5898701968e1f88e563628
- **Method:** fresh anonymous clone; patch applied in the clone. Docs-only review; no build run.

## Verdict

- **Docs: OK TO SEND**

M1–M6 are fixed. No blocking issues remain.

## Integrity and preservation

- Patch sha256: 7e716e9f9e6a6f40cdbd2bccd7df75eb013c38d4c226698f0317fd2699b68b70. SHA256SUMS sha256: ca8586515f0290b12c9659921483e15209feda384a7c359927425c90e83b7418. Both match, and the checksum verifies the patch.
- origin/main is still 6e87daa3dc398b0f6d5898701968e1f88e563628. `git apply --check` passes. Only the two planning docs change.
- Plan: 108 to 145 lines, sha256 1dabc553c2e384934f0bbbe4bb3e129635671406e21ab1a8918c3abbd2bee22c.
- Checklist: 88 to 102 lines, sha256 09add30df4b6f2811e0f0311c70eb221540b638a6b8d0a643203466ae7b31d39.
- Every FO row is byte-identical. Across both files, the only replaced lines are the two status lines at line 3. Both now say v8, 18 slices, the correct base and `tests/FLOOR` 1787, matching `tests/FLOOR`.
- Ten Neon rows are at plan lines 52, 55, 57, 58, 59, 61–64 and 68. The ten matching checklist entries, lines 29, 32, 34–36, 38–41 and 45, are unticked and have identical scope, gates and dependencies.
- ART-R5 (plan line 107, checklist line 69) says: "One data slice per recipe (AR-1a, AR-1b, AR-1c), and no JSON compaction." It is an EA ruling, because each starter recipe ships in two copies. Splitting N-5 into N-5a sign, N-5b awning, N-5c vending machine and N-5d puddle tile follows it.

## Must-fix recheck

| Item | Result |
| --- | --- |
| M1 | Fixed. All ten rows name a fixture, give an observable Done means and state a size under 400 counted lines, with a split rule. All five UX study recipes used as fixtures exist. |
| M2 | Fixed. N-1, N-2, N-4a, N-5a–d and N-6 state all three A2-1k proofs: demo-map bakes byte-identical, b2s 37 ok with check 11 at 0 resizes, and frame path unchanged. If any proof fails or the frame path changes, the full locked portrait phone gates apply. N-3 requires phone rows on a dense Neon map. N-4b requires them on the dense Neon test map, and note 35 at plan line 129 agrees. Neither allows the A2-1k substitute. |
| M3 | Fixed. All ten rows require decoded-pixel comparisons, DOM bounding boxes and screenshots at 390×844 and 360×800. |
| M4 | Fixed. All ten rows require v1 goldens, the FO-1 golden set, all 24 BG-1a bakes and demo-map bakes to stay byte-identical when the new keys or ops are absent. |
| M5 | Fixed. N-1 depends on DSK's CN decision and on the CN landing if required. N-2 depends on a DSK check of its recipe fields. N-4a and N-6 have the conditional DSK dependencies. N-6 also depends on N-4b, N-5d and FO-1. N-3 and N-4b still depend on a DSK CN. |
| M6 | Fixed. N-2 and plan line 127 say `steppedHalo` is computed at bake time with no runtime cache, and any bake-time memo has a named cap. N-4b rain and N-6 reflections reuse the existing motion cache, `BAKE_BUDGET` and `PLANS_MAX`, which exist at `src/runtime/render/world-motion.ts` line 8. N-3 stays within `MOTION_CAP` = 64 (`src/runtime/render/motion.ts` line 9). |

**Use of A2-1k:** No row that introduces new pixels into shipped play-stage maps wrongly relies on A2-1k. N-2 and N-6 add opt-in authoring-time ops that bake static sprites without changing existing recipes. N-5a–d add separate starters and explicitly require phone rows if the slice places the recipe on the demo map or otherwise changes drawn play-stage pixels. The two slices that change the animated play-stage frame path, N-3 flicker and scroll and N-4b rain, always require phone rows.

**Clock:** N-3 and NEON-R3 require the shared clock and no per-sprite timers (Law 19). N-4b rain reuses N-3's slanted scroll, and its Done means requires the same pixels for the same preset and shared-clock time. No new timer is introduced.

## Other checks

- **Order:** the 19-step order list at plan lines 73–91 matches checklist line 48. Every listed row dependency exists and precedes the row that needs it. There is no cycle, and SB-2a is last.
- **SB-2a:** plan lines 69, 91 and 130 and checklist line 48 agree that SB-2a depends on no Neon slice and comes last only by order.
- **Palettes:** N-1 and note 32 name `src/art/palette.json` and `tools/art-bake/palette.json`. The existing test `tests/art/re1a-bake-core.test.ts` lines 12–13 compares the `src/art` palette with the tools copy, and line 14 asserts 38 ramps. Both files currently parse to the same content, so changing that assertion to 43 is correct.
- **Checklist pointer:** checklist line 50 points to NEON-R1, NEON-R2, NEON-R3 and NEON-R4 in plan notes 32–35. Those are plan lines 126–129.
- **Attribution:** NEON-R1 to NEON-R4 remain labelled as EA rulings. The added text contains no CEO quote.

## Notes (non-blocking)

1. N-1, N-2, N-4a and N-6 require fallback phone rows when an A2-1k proof fails or the frame path changes, but they do not repeat the explicit sentence in N-5a–d about changing drawn play-stage pixels. Their stated scope adds no art to a shipped map. At kit review, require phone rows for any of them if its kit places new art on a shipped map.
2. The split rules for N-1, N-2, N-4a and N-6 move "remaining tests and checks" into a second slice, and split only above 400. The first part of any split should still carry the tests needed to prove its own Done means.
3. N-4b mentions an additional named cap for its two rain layer textures, and N-6 mentions a named reflection cap, without giving the constant names or values. Both also reuse the existing bounded motion cache. The kits should record those additional names and values.
4. N-6's fixture uses N-5a's sign, but its dependency list names N-4b, N-5d and FO-1. N-5a already comes before N-6.
