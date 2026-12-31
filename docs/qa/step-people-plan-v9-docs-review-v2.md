# People and Walk Plan v9 Docs Re-review (v3)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Previous review:** step-people-plan-v9-docs-review.md (sha256 992b49dc97cecd65e77a8ca09fac36d85c5c5b1adb399fbf9f3a74ce5b9994e8), unchanged.
- **Patch:** people-plan-docs-v3/people-plan-v9-v3.patch
- **Base:** fa9a53a01adc8d30968f5a30432d68354cc9808b
- **Method:** fresh anonymous clone; patch applied in the clone. Docs-only review; no build run.

## Verdict

- **Docs: OK TO SEND**

M1 and M2 are fixed. No blocking issues remain.

## Integrity and preservation

- Patch sha256: 577ea8ba8419740d9a294de1e4eeef181c4bb56067691f68ac7fb7008ca3c725. SHA256SUMS sha256: b9e456edd2404329799d7141d84d0cb779fcc7fcd291c01d9ffe4bc8c5774185. Both match.
- Plan at base: 146 to 172 lines, sha256 49bccdc08e6bd9fea3dbb537332413cd8ff16c9684d146b82ab7d8380f95bfa8.
- Checklist at base: 103 to 114 lines, sha256 032f77763de2431826217fd04d22c2448a32516777c114aed4659300fe05e1f8.
- origin/main has moved to c177f7e11266190a1a8ea9ca007f623d2172bfea, "docs(qa): SB-1b2a r2 post-merge PASS and checklist tick" (22:04 London). The patch applies cleanly there too and preserves the SB-1b2a tick. The only difference from the result at base is that tick.
- Every FO and N row remains byte-identical. All ten new checklist entries, lines 35–44, are unticked and exactly match plan lines 58–67.

## Must-fix recheck

### M1: fixed

All ten rows, in both files, contain this sentence word for word, matching the Neon v8 rows:

> Done means, with the new keys or ops absent: all v1 goldens, the existing FO-1 golden set, all 24 BG-1a bakes and the demo-map bakes stay byte-identical.

The following sentence also requires every existing recipe's baked bytes, lint and Roll 4 output to stay byte-identical.

### M2: fixed

- Plan line 157 adds note 42, **Walk selection (EA ruling PPL-R5)**. W-1 and W-2 repeat it. It is not attributed to the CEO. Checklist line 62 points to all five rulings, including PPL-R5.
- No stored field picks who walks. W-1 puts its pose table in code and bakes frames automatically for characters on B1–B4. With that design, omitting a DSK dependency is acceptable.
- Law 10 is stated in P-2, P-3, P-4, W-1 and W-2 in both files: the reader never rewrites stored data, and unknown or invalid stored values are preserved as stored.
- **Automatic walking and phone gates:** at base, the only `op:"base"` in shipped data is `crate`, in `data/recipes/moss-crate@1.json` and its demo-template copy. P-4 keeps that crate base byte-identical. The P-5 characters ship earlier as separate starters, so W-2 can change their pixels if they are placed on the play stage. W-2 always requires the locked phone rows and excludes the A2-1k substitute. W-1 requires phone rows if any A2-1k proof fails or if it changes drawn play-stage pixels or the frame path. W-2 also says characters not built on a base with a pose table draw as before.
- **Idle frame 0:** the plan does not explicitly say that frame 0 equals the character's static sprite. Frame 0 is "Contact L" (plan line 66). Existing goldens are protected by the compatibility gate because existing shipped art does not use the new painted bases. An idle P-5 character could still look different after W-2 if Contact L differs from its static bake. W-2's required phone rows and visual checks cover that playback, so this is a non-blocking kit-review point.
- **Clock and pipes:** W-2 uses the one shared clock through `src/runtime/render/motion.ts` and the shared `requestAnimationFrame` loop. `src/runtime/host/raf-driver.ts` line 196 is that loop. Its test confirms no second frame loop and no per-sprite timers. W-2 adds no pipe; it does not name the UNIT pipe explicitly (see notes).

## Previous notes

| Note | Result |
| --- | --- |
| P-3 | Now only regression coverage, with no new placement feature planned; code changes only if a test finds a mismatch. `src/art/sockets.ts` has the four rigs with 14 sockets each. I rechecked all 56 at base: all matched fixed-position bakes, and an unknown socket was refused on each rig. |
| P-2 and P-4 | Both say the slice is blocked until its DSK CN lands. |
| PPL-R1..R3 | Plan lines 152–154 each say EA ruling, accepted by CoS. |
| Line 162 | Cleaned up: Roll 4 slot/material remap scheduled as P-2 in 1c.5 with its DSK CN. |
| P-4 | `src/art/bases.ts` line 43 defines `BASES` with only `crate`. P-4 extends the existing op and requires the crate base and its recipes to bake byte-identical. |
| P-5c | Part 1 keeps the test that the four skeleton variants are visibly distinct. |
| Line 156 | Cloak and banner sway reuse FO-4 recipe sway only. |
| W-2 | Names the one shared `requestAnimationFrame` loop. |
| Dependencies | All transitive dependencies from the previous review are listed. Every dependency precedes its row, and there is no cycle. SB-2a remains last. |

## Notes (non-blocking)

1. At the W-1 and W-2 kit reviews, compare idle frame 0 with the character's static bake. If they differ, decide whether idle should draw the static sprite instead. Also confirm that automatic walking is triggered by P-4's painted bases only. Existing BG-1a fixtures declare `bodyBase: "arbiter-v2b@1"` without using a painted base, and they should keep drawing as before.
2. W-2 does not name the UNIT pipe. Confirm at kit review that movement playback reads existing unit movement through the UNIT pipe and adds no pipe. Also decide which frames win when a character has an existing `motion` setting or clip, such as FO-4 cloak sway.
3. The Law 10 sentences contain mismatched or nested backticks in P-2, P-3 and P-4, and awkward wording in W-1 and W-2, in both files. For example, P-2 reads "a recipe using" followed by doubled backticks around `vary.materials`. The meaning is still clear.
4. P-3's dependency still says "a DSK check of the new field", although P-3 now adds no new field.
5. The transitive dependency cells quote sentences from the previous QA review. Shorter dependency names would be easier to maintain.
6. The line 162 entry still sits under the heading "Parked beyond 1c.4".
7. The status lines still name base fa9a53a01adc8d30968f5a30432d68354cc9808b. This is harmless because c177f7e1 changed only docs and `tests/FLOOR` remains 1790, but the expected checklist hash after applying to current main differs from the hash at base because it retains the new tick.
