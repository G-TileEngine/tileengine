# People Port Plan v12 Docs Review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Patch:** people-plan-docs-v12/people-plan-v12.patch
- **Base:** f19f0f79c1930dc9681634960d4b484a31446019
- **Method:** fresh anonymous clone; patch applied in the clone and compared with base. Docs-only review; no build run.

## Verdict

- **Docs: NEEDS REWORK**

Line references are to the patched v12 files.

## Must-fixes

### M1. CW-1 lacks the byte-identical gate and a cache limit

- **Refs:** plan line 75; checklist line 52.
- **Repro:**
  1. CW-1 does not contain the required sentence: "Done means, with the new keys or ops absent: all v1 goldens, the existing FO-1 golden set, all 24 BG-1a bakes and the demo-map bakes stay byte-identical." All seven other new rows include it.
  2. CW-1 loads character atlases and three Kestrel effect atlases onto the stage, but mentions neither Law 13 nor any cache limit. P-5e2 and P-5e3, which create those effect atlases, also name no cache limit.
- **Fix:** Add the exact golden sentence to CW-1. State that character and effect atlases retained by CW-1, and any afterimages, stay within named bounded caches, such as W-1's atlas cache cap and the existing `COMBAT_CUES.cache` used by `src/runtime/scene/combat-cues.ts` lines 60–62, and test that bound.

### M2. The Arbiter KO and counter deviation is not flagged for the CEO

- **Refs:** note 58, plan line 195; plan lines 68–69; checklist lines 45–46.
- **Repro:** The CEO's 31 Dec 23:50 request, relayed by CoS, named the Arbiter's KO and counter. Note 58 says only that the knockout and counterattack are the Ronin's and are ported in P-6b. P-5d3a calls an Arbiter-specific `ko` an art gap, and P-5d3b says no Arbiter counter is drawn. The plan does not silently drop these clips, but nowhere marks this as a deviation from the CEO's request that the CEO must be told about.
- **Source check:** the reassignment matches the art. In `share/spider-hybrid-preview/render_arbiter_crit_ko.py` lines 353–372, the Ronin reels, kneels, falls and dissolves while the Arbiter returns to idle. In `render_arbiter_counter_attack.py` lines 334–355, the Ronin uses `RONIN_C_WINDUP` and `RONIN_C_LUNGE`, and the Arbiter reacts with `MC_RECOIL` and `MC_BRACE`.
- **Fix:** Add a clear statement to note 58 that this differs from the CEO's request: the approved art has no Arbiter KO and no Arbiter counter, both are Arbiter art gaps, and the CEO must be told. CoS should relay this to the CEO with this version.

## Known corrections, to verify in v12b

These are EA's announced corrections after UX's later ruling. They are not counted as new must-fixes.

1. P-6a (plan line 73, checklist line 50) ports the combat Ronin, CEO-approved 21 Dec, from the `build_ronin` rows `RONIN_IDLE_A`, `RONIN_IDLE_B` and `RONIN_HIT` in `share/spider-hybrid-preview/render_arbiter_hit_enemy.py`, not from `ref_house1`. Those rows exist at lines 58, 90 and 122. The current P-6a already waits for UX: both "Before P-6a starts" and its dependency list require UX confirmation.
2. The hit flash is `white_silhouette()` of `RONIN_HIT`, an engine effect, not ported art. Confirmed at `render_arbiter_hit_enemy.py` lines 47 and 153.
3. The KO is described as having no drawing and being a mote dissolve on the same sprites; P-6b drops the `ko` clip and the KO moves to FX-1d.
   - **The source differs from this description.** `render_arbiter_crit_ko.py` lines 36–133 define three separate KO drawings, `RONIN_REEL`, `RONIN_KNEEL` and `RONIN_FALLEN`, under "New KO poses derived from the locked Ronin". The timeline uses all three before the dissolve begins. Check this before dropping the `ko` clip, or record why those drawings are not used.
   - **No FX-1d row exists or is planned** in the v12 plan or checklist, and I found no FX-1d entry elsewhere in the repository or the shared markdown files. v12b needs to add or locate FX-1d and update CW-1, whose `crit-ko` and `execution` beats currently play the Ronin's `ko`.
4. The counter (`RONIN_C_WINDUP` and `RONIN_C_LUNGE` in `share/spider-hybrid-preview/counter-work/ronin_lab.py`, lines 22 and 54) has no explicit CEO approval, so P-6b becomes counter-only pending that approval. P-6 may fit in one part. P-6b also lists the Ronin as a starter, so v12b should say whether waiting for counter approval holds back that listing.

## Integrity and base

| Check | Result |
| --- | --- |
| people-plan-v12.patch | sha256 deae768d392dd81b58f3f62eb3ea43c0cc7ec08c027c859ff3eb41b8db638b07 — matches |
| SHA256SUMS | sha256 5f091da115abafbe40e63381e363910c4dc35a93306162782ad0da5e9ef583b8 — matches; patch OK |
| origin/main | f19f0f79c1930dc9681634960d4b484a31446019 — has not moved; this base already includes the SB-1b2b post-merge PASS and checklist tick |
| git apply --check | passes; only the two planning docs change |
| phase-1c4-slice-plan.md | 213 lines, b36867959459c4a005e8b1969b5c1044bcbc6705485041f1c7cb7f3fd16669a5 — matches |
| phase-1c4-checklist.md | 126 lines, 9cd7cda2ab1ab55240d1f3a40761256f590168da3df40acccc997331491706c0 — matches |

- All FO, N and W rows are byte-identical to base in both files, as is the checklist's set of FO gate lines.
- Of the existing P rows, only P-5d1a, P-5d1b and P-5d2 changed, in both files. These are the intended changes that move the Arbiter starter listing to P-5d3b.
- Both status lines say v12, base f19f0f79 and `tests/FLOOR` 1796, matching the repository.

## Other changes from the request and rulings

- **Arbiter in two parts:** reasonable. P-5d3a reuses the existing wind-up, slash peak, follow-through and idle frames and adds only two mirrored turn-back frames, which match `render_arbiter_dash_slash.py` lines 205–209. P-5d3b adds the two hit frames, recoil and brace.
- **Starter listing:** reasonable to move it to P-5d3b, because published versions are immutable. All three earlier Arbiter rows leave the recipe unlisted.
- **Effect gaps:** note 59 lists effects without an existing cue and says not to invent cues. The cited cue functions exist in `src/runtime/render/pixel-ui.ts`, and the 320 ms crit value is in `src/runtime/render/feel.ts` line 4.
- **Rulings:** notes 58–62, plan lines 195–199, label PPL-R15 through PPL-R19 as EA rulings. None claims CoS acceptance. Note 58 correctly labels the CEO's 23:50 request as relayed by CoS.

## Row checks

All eight new rows are at the stated plan lines 68–75 and checklist lines 45–52, and each unticked checklist entry exactly matches its plan row.

- **Fixtures and Done means:** every new row has a fixture and testable Done means. The seven port rows use the delivered recipe itself and recorded bake hashes; CW-1 uses the delivered recipes and a synthetic two-clip recipe. No fixture copies Arbiter frame data, consistent with PPL-R10.
- **Splits:** every new row has a split above 350 lines. The first part of each port split keeps the parity test and the other Done-means tests for what it ships. CW-1 says above 350 it splits into CW-1a, which tests the generic UNIT-pipe action and hit-stop, and CW-1b, which adds the recipes and effects.
- **Visual and golden checks:** all eight rows have visual checks at 390×844 and 360×800 with decoded pixels, DOM boxes and screenshots. Only CW-1 lacks the golden sentence (M1).
- **Phone gates:** CW-1 requires the full locked portrait phone rows on the Combat Test Realm and says A2-1k cannot replace them; any split part that changes play-stage pixels also needs phone rows. P-5e2 and P-5e3 only add recipe data, and their render-layer playback lands in CW-1. Like the other data-only ports, they use A2-1k with a required fallback to locked phone rows if a proof fails or they change drawn play-stage pixels or the frame path. This is acceptable because the stage rendering is covered by CW-1.
- **Law 10:** all eight rows have a test that reads, bakes and saves old and new recipes without rewriting stored data and while preserving unknown or invalid values.
- **Law 13:** missing for CW-1 and the effect atlases (M1). The Arbiter rows keep the atlas within `MOTION_CAP` = 64.
- **DSK:** each port has the conditional CN-039 addendum dependency for outline `"none"`. P-5e2 and P-5e3 also depend on a DSK CN and an implementing slice if W-1's clip format cannot store and play separate effect recipes or preserve partial alpha. See note 1.
- **Clock and pipes:** CW-1 and note 62 use the one clock and the existing hit-stop handling, with no second timer. CW-1 depends on W-2, which uses the shared `requestAnimationFrame` loop. It adds a generic "play clip <name>" on the existing UNIT pipe in `src/core/targeting`, where `types.ts` lines 3–4 define the UNIT pipe. Effects and the tripwire line are presentation at cue positions given by demo data; the existing demo data still sets and clears the trap. No new pipe is proposed.
- **Provenance:** all seven ports require the kit to record source paths and hashes. All 17 distinct cited source files with pinned hashes match. CW-1 reuses those delivered recipes.
- **Copied code:** I found no copied chess tree. The ports state that only derived recipe data is added, not the preview generator code.
- **Kestrel canvas:** `size` is an existing recipe field, and P-5e1 declares Kestrel's 28×26 canvas without a humanoid `bodyBase`.

## Size

Both ART-R5 copies count; every port row says its estimate includes both copies. There is no v12 port study with converted Kestrel or Ronin recipes in the shared files, so I counted colour layers in the native source drawings as an upper indication. The earlier Arbiter port used one stamp per palette ramp, about ten ops for a combat frame, and 149 unique ops across 21 frames.

| Row | Source | Estimate | Assessment |
| --- | --- | --- | --- |
| P-5d3a | Two new mirrored idle frames; other frames reused | 110–180 | Credible; stamp ops support `flip`, which can share the idle data. |
| P-5d3b | Two frames, 14 and 17 source colours, plus starter listing | 110–190 | Credible; up to 62 line entries for doubled data, plus wiring and tests. |
| P-5e1 | 13 Kestrel body frames, assembled from reusable parts | 250–330 | Plausible if body parts are shared; the split separates tripwire and starter wiring. |
| P-5e2 | 17 effect frames in two recipes | 260–340 | Tight. Two recipe wrappers and many separate alpha levels add lines; the petals/X-beam split helps. |
| P-5e3 | 18 tripwire frames | 220–310 | Tight. Each frame has several colour and alpha bands; likely to need its split into two groups of nine frames. |
| P-6a | Three frames, at most 35 colour layers | 200–290 | Comfortable; the doubled layers are at most 70 lines. |
| P-6b | As written, five frames, at most 62 colour layers | 160–240 | About 124 doubled lines at most before starter wiring and tests; possibly above the estimate but within the cap. Changes in v12b. |
| CW-1 | Core action, hit-stop, three character swaps, beat map, new beat and effect rendering | 280–350 | At the target limit and likely to use its split; see note 3. |

## Order and combat demo

- The order has 40 steps, plan lines 95–134, and matches checklist line 70 and note 48. The new rows run after P-5d2 and before P-3: P-5d3a → P-5d3b → P-5e1 → P-5e2 → P-5e3 → P-6a → P-6b → CW-1. Every dependency precedes its row, and there is no cycle.
- At base, `tools/play-stage/combat-demo.ts` defines `bakeBox` at line 31, `arbiterPic` at line 36, `kestrelPic` at line 41 and `roninPic` at line 45. Lines 129–131 register both Ronins and the tripwire placeholder.
- Lines 8 and 19–23 define exactly the five beats `tripwire`, `iaido`, `dash-through`, `crit-ko` and `execution`, with the actors and targets that CW-1 maps.

## Notes (non-blocking)

1. **Partial alpha:** current stamp data has no alpha field (`src/types/art-recipe-v2-grammar.ts` line 12; `tools/art-bake/sprite.ts` lines 142–162), while the X-beam and tripwire sources use several partial alpha values. Have DSK explicitly check partial alpha and separate effect recipes before P-5e2 starts, and name the implementing slice if W-1 cannot do it. Effect recipes should also always avoid an added outer ring; the rows leave the method conditional.
2. **CW-1 and DSK:** CW-1 adds a beat-to-clip map and effect cue positions in demo data. Confirm in the CW-1 kit that this map is not stored in player projects; if it is, add a DSK dependency.
3. **CW-1 split:** CW-1b still swaps all three characters and adds the beat map and effect playback. If CW-1b is itself too large, the kit should split it further. Note 62 also says CW-1 splits "if it is over the cap", whereas the row uses 350 lines.
4. **CW-1 clock test:** CW-1 says clips advance on the one clock, but its Done means does not explicitly test that no second animation frame loop is added. Add that check at kit review.
5. **P-5d2 leftovers:** P-5d2 (plan line 67) no longer lists the Arbiter as a starter, but its size text still says it includes starter wiring, and its split still puts starter wiring in Part 2. Its Done means also says the unlisted recipe is "visible in the Sketchbook". Clean these up so P-5d2 and P-5d3b do not both claim the wiring.
6. Kestrel is listed as a starter in P-5e1 before its separate effect recipes land in P-5e2 and P-5e3. This does not change the published body recipe, but the realm uses all three only from CW-1.
7. Rulings PPL-R15–R19 should record CoS acceptance before the kits are sent.

## Summary

- **Docs: NEEDS REWORK.** Add CW-1's golden sentence and cache limits, and flag the missing Arbiter KO and counter as a deviation the CEO must be told about. Verify the announced P-6 corrections in v12b, including the missing FX-1d.
