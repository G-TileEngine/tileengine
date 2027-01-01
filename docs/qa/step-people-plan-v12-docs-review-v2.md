# People Port Plan v12b Docs Re-review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Previous review:** step-people-plan-v12-docs-review.md (sha256 e42db835d65ec3efa9421aef42dfd5b9e278099cba397825ee38ffd75c0736b5), unchanged.
- **Patch:** people-plan-docs-v12b/people-plan-v12b.patch
- **Base:** f19f0f79c1930dc9681634960d4b484a31446019
- **Method:** fresh anonymous clone; v12 and v12b applied separately and compared. Docs-only review; no build run.

## Verdict

- **Docs: OK TO SEND**

M1 and M2 are fixed, and the corrections announced for v12b are in place. No blocking issues remain. Line references are to the patched v12b files.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v12b.patch | sha256 a029e4f3b00193f28741c348986802136e3cd9a5279d39aeda12a2a401784166 — matches |
| SHA256SUMS | sha256 abae631fd216b09157f17f646fd6024e828a4f76ff47a2ad94ed783aa086d089 — matches; patch OK |
| origin/main | f19f0f79c1930dc9681634960d4b484a31446019 — has not moved |
| git apply --check | passes on origin/main; only the two planning docs change |
| phase-1c4-slice-plan.md | 216 lines, 84240400c0ca53b59e92602463701373dab4d69463f3d21a826f201947a2b21d — matches |
| phase-1c4-checklist.md | 127 lines, 1ad7dd63be6f443843f6fda53c231fb1d657e322b3a1c0a31f00f2d5e53bf433 — matches |
| Previous v12 folder | untouched; patch deae768d392dd81b58f3f62eb3ea43c0cc7ec08c027c859ff3eb41b8db638b07 and SHA256SUMS 5f091da115abafbe40e63381e363910c4dc35a93306162782ad0da5e9ef583b8 unchanged |

- The changed rows are exactly P-5d2, P-5d3b, P-5e2, P-5e3, P-6a, P-6b and CW-1, plus the new P-6c, at the stated plan and checklist lines. Each unticked checklist entry exactly matches its plan row.
- All other rows are byte-identical to v12 in both files, including every FO, N and W row.

## Previous must-fixes

### M1 — fixed

- CW-1 (plan line 76, checklist line 53) now contains the exact golden sentence with the FO-1 golden set, with no exception.
- The added sentence says that, with the combat wiring present, the same goldens and bakes stay byte-identical, "except for the combat-demo play-stage pixels that the locked phone rows cover." The pixels allowed to change are limited to the combat-demo play stage, and CW-1 requires the locked phone rows there. The following sentence still requires every existing recipe's bakes, lint and Roll 4 output to stay byte-identical. The wording could be clearer; see note 1.
- CW-1 retains character and effect atlases in a combat atlas cache capped at **`COMBAT_ATLAS_CAP` = 8**, with both Ronins sharing one atlas. The six atlases needed (Arbiter, Kestrel, Ronin and three Kestrel effects) fit. CW-1 also stays within W-1's named atlas cache cap and the bounded motion cache. Existing cue and afterimage limits, `COMBAT_CUES.cache` = 64 and `COMBAT_CUES.afterimagesTotal` = 16, match `src/runtime/scene/combat-cues.ts` lines 5 and 8. A test checks the cap and that closing the realm releases the cache.
- P-5e2 and P-5e3 set **`EFFECT_ATLAS_CAP` = 64** frames per effect atlas and test the frame count. Their largest atlases have 14 and 18 frames. Retained effect atlases use W-1's named cache cap and the bounded motion cache. `MOTION_CAP` remains 64 (`src/runtime/render/motion.ts` line 9).

### M2 — fixed

- Note 58 (plan line 197) says this differs from the CEO's 23:50 ask, which named the Arbiter's KO and counter. It cites `render_arbiter_crit_ko.py` lines 353–372 and `render_arbiter_counter_attack.py` lines 334–355 under `share/spider-hybrid-preview/`. It logs both the Arbiter KO and the Arbiter counter as art gaps and says CoS relays this difference to the CEO with this version.

## Corrections

- **P-6a:** ports directly from `RONIN_IDLE_A`, `RONIN_IDLE_B` and `RONIN_HIT` in `render_arbiter_hit_enemy.py` lines 58, 90 and 122, and excludes `ref_house1_kurogane_ronin.png`. The white and cyan hit flashes are `white_silhouette()` of `RONIN_HIT`, recorded as an engine effect and not ported. This matches source lines 47 and 153–154.
- **P-6b:** ports `RONIN_REEL`, `RONIN_KNEEL` and `RONIN_FALLEN` (lines 39, 71 and 103 of `render_arbiter_crit_ko.py`). The five timeline entries at lines 354–364 are reel 110 ms, reel 110 ms, reel 120 ms, kneel 140 ms and fallen 150 ms, as the plan states. The first reel frame is stored once. Note 61's explanation that UX confirmed these drawings matches the source sequence, and the CEO's copy of the GIF is byte-identical to the source GIF.
- **FX-1d:** note 63 (plan line 202) places the dissolve in a separate FX-1 plan patch that has not been added to this plan. FX-1d is absent from the numbered order and from CW-1's dependencies. Checklist line 71 also describes it only as a future separate patch. CW-1 holds on `RONIN_FALLEN` until the demo resets and does not depend on FX-1d.
- **P-6c:** contains only the counter and says not to start before the CEO's explicit approval; approval is also in its dependency list. If declined, P-6c is dropped. The Ronin starter is listed once, only after the decision: in P-6c if approved, or in or after P-6b if declined. CW-1 does not wait for P-6c and can use the unlisted Ronin recipe in the Combat Test Realm.
- All 17 distinct source files with pinned hashes in the reviewed rows match their files.

## Sizes and splits

Estimates include both ART-R5 copies.

| Row | Estimate | Assessment |
| --- | --- | --- |
| P-6a | 190–270 | Credible, on the generous side: at most 70 doubled lines of frame data, plus a new recipe wrapper and tests. |
| P-6b | 140–200, or 180–260 with starter listing | Credible: at most 70 doubled lines, added to the existing recipe. |
| P-6c | 150–230 | Credible: at most 54 doubled lines, plus starter listing and tests. |
| CW-1 | 300–370 | Credible for the additional hold, cache and tests. The upper end is above 350, so a split is likely; it remains under the 400-line cap. |

Each Ronin split keeps the parity test, provenance and other Done-means tests for what each part ships. P-5d2's corrected split no longer adds starter wiring. CW-1a keeps its own Done-means tests, and any further CW-1b split keeps the golden, Law 10, Law 13 and other tests for what it ships.

## Non-blocking items taken

- P-5e2 and P-5e3 now list an unconditional DSK check of separate effect recipes and partial alpha before P-5e2 starts. If a format change is needed, DSK names the implementing slice, which must land first.
- The CW-1 kit confirms that the beat-to-clip map and effect cue positions are not stored in player projects; otherwise it adds a DSK dependency before building.
- CW-1 adds a test counting zero per-sprite timers and confirming one shared `requestAnimationFrame` loop.
- Amended PPL-R18 (note 61) and PPL-R19 (note 62) are not marked as accepted. Each says CoS acceptance is recorded before its kits are sent.

## Order and standard

- The order has 41 steps. P-6c is step 24, marked as only if approved, and CW-1 is step 25. The plan, checklist line 71 and note 48 (plan line 187) agree. Every dependency precedes its row, and there is no cycle.
- All changed rows retain fixtures, the exact golden sentence, Law 10 tests, visual checks at 390×844 and 360×800, and their phone gates. CW-1 still requires locked phone rows. No fixture adds a copy of Arbiter frame data.

## Notes (non-blocking)

1. **CW-1 exception wording:** the added sentence attaches "except for the combat-demo play-stage pixels…" to the list of v1 goldens, FO-1, BG-1a and demo-map bakes. The preceding standard sentence is unconditional, and I found no combat-demo reference in `tests/tools/golden/demo-parity.json`. For clarity, the CW-1 kit should treat all four protected sets as byte-identical without exception and state separately that only combat-demo play-stage pixels may change.
2. **Constants:** `COMBAT_ATLAS_CAP` and `EFFECT_ATLAS_CAP` are new proposed constants; the kits should name the files where they are defined.
3. **Late decline:** if the CEO declines the counter after an unlisted P-6b ships, P-6b Part 2 lists the starter later. This is a workable fallback for P-6b.
4. Record CoS acceptance of amended PPL-R18 and PPL-R19 before sending their kits, and make sure CoS relays the Arbiter art gaps to the CEO.

## Summary

- **Docs: OK TO SEND.** Both required fixes and the announced corrections are present, with no regressions.
