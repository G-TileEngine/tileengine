# Step W-2 r1 (Kit v3) Rework Kit Review — Play-Stage Clip Playback on the Shared Clock

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-2-v3 (guide 719 lines, sha256 b473f56d3b308f28b576a264deaac72f59af268977630bd9e1f2d89e7eaa0984)
- **Docs:** w-2-docs-v3 (wording e191ba04… unchanged, tick a213b922… with FLOOR 1852)
- **Base:** origin/main 4d841e1f5d207d3a323f83c7d7d43702f79982db (confirmed, full-history anonymous HTTPS clone)
- **Branch / Trial tree:** step/w-2-r1-chatA / 2a397c5c1fd35d97d3e1a63b9076efc6ca550876
- **Prior review:** step-w-2-r1-kit-review.md (sha256 4352bd49…, NEEDS REWORK)

## Verdict

**OK.** All four must-fixes from the v2 review (MF-1 through MF-4) and all four non-blocking notes are fixed and verified with independent repros. Every hash, gate, solo smoke, parity check and ruling passes. Ready to send to ChatA.

---

## 1. Independent Verification of Must-Fixes (MF-1 to MF-4)

| Must-Fix | Independent Repro Result on Trial Tree `2a397c5c` | Status |
| --- | --- | --- |
| **MF-1** (`draw-list.ts:91` absolute `dueMs` on `clipStartMs`) | `slash` `ms: [90, 120]`, `loop: false`, `actionStartMs: 500`, `stepMs: 16`: `dueMs` is **500** at `t = 400`, **596** at `t = 520`, **724** at `t = 600`. Checked every millisecond `t = 500..723`: `dueMs > tMs` holds for all 224 ms (zero per-frame redraws). At `t = 724`, `world-scene` transitions to `idle` | **FIXED** |
| **MF-2** (`draw-list.ts:28` mirrored packed anchor `pf.w - anchor.x`) | `walk_right` (`36×28`, `foot.x = 18`, `anchor.x = 12`, `offsets: [[-6, 0], [-5, -1]]`) with `walk_left` omitted, units `e` (`E`) and `w` (`W`) on tile `(2, 2)`: `dx / s` is **[62, 62]** at `t = 0` (`O.x = 0`) and **[63, 61]** at `t = 150` (`O.x = +1`, mirrored `-2` art px). Legacy grid sprite (`24×28`, `anchor.x = 10`, `flipX: false/true`) draws `dx: 140, dy: 140, dw: 48, dh: 56` unchanged on both `E` and `W` | **FIXED** |
| **MF-3** (`frames.ts:59–60` 1-frame non-looping clip wake) | `frameStepAt` on 1-frame non-looping `jab` (`ms: [90]`, `loop: false`) returns `nextMs: 96`; 1-frame looping clip stays `nextMs: Infinity`. With `actionStartMs: 500`: `t = 520` plays `jab` with `dueMs: 596`, and `t = 596` returns to `idle` | **FIXED** |
| **MF-4** (guide §4 & paste permanent pins) | `step-w-2.md` §4 and `paste-chatA.txt` line 9 both list the real 7 permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`. All 7/7 verified unchanged on trial tree | **FIXED** |

---

## 2. Diff of v2 -> v3 Product Changes & Full Frame-Path Audit

Every change between `w-2-v2/w-2-reference.diff` and `w-2-v3/w-2-reference.diff`:
1. `src/runtime/render/draw-list.ts:28`: `x0 = x + ax.x - (flipX ? pf.w - ax.x : ax.x) * k` — places mirrored packed frames by `pf.w - anchor.x` (also preserves mirrored anchor when scaled by `k > 1`; leaves `pf.w === 2 * ax.x` and all grid sprites unchanged).
2. `src/runtime/render/draw-list.ts:87`: `off = st.clipStartMs !== undefined ? ZERO : instanceOffset(...) - (st.lagMs ?? ZERO)` — skips unused `instanceOffset` on action clips (pixels identical).
3. `src/runtime/render/draw-list.ts:91`: computes `stepDue` with absolute `nextMs: tMs < start ? start : Number.isFinite(stepRes.nextMs) ? start + stepRes.nextMs : Infinity`.
4. `src/runtime/render/frames.ts:59–60`: 1-frame non-looping clip returns `nextMs: ends1 ? tMs + total1 - (tMs + offsetMs) : Infinity`; looping 1-frame stays `Infinity`.
5. `tools/play-stage/art.ts:47`: updated stale JSDoc on `assetOf` to document `layout: "packed"` and its rejection cases.
6. `tests/FLOOR`: `1851` -> `1852` (+1 test in `tests/runtime/w-2-clip-playback.test.ts` for MF-3, plus MF-1 `dueMs` and MF-2 exact `dx` assertions).

**Independent frame-path re-walk (wake times & mirroring):**
- **Overlays (`draw-list.ts:69–78`):** `start = o.startMs ?? 0`; `tMs < start` wakes at `start`; `tMs >= start` uses `frameAt(o.clip, tMs - start, stepMs)` and adds `start + fr.nextMs` when finite. `flipX` is always `false`. When a non-looping overlay finishes, `frameAt` holds its last frame at `nextMs: Infinity` — this matches CN-043 line 89 ("Existing `frameAt` and `clipMs` ... continue to select the frame and compute durations").
- **Tiles & backdrop (`draw-list.ts:50–67`):** absolute `tMs`, `flipX: false`. Clean.
- **Idle / move (`clipStartMs === undefined`):** `frameStepAt` returns absolute `nextMs`; 1-frame looping `idle` returns `Infinity`. Clean.
- **`reduceMotion`:** `world-scene.ts:95` emits static `frame: idleFrame`, no `clip`, no `flipX`; `dueMs` stays `Infinity`. Clean.
- **Grid sprites (`sheet.frames === undefined`):** skip the packed branch completely; grid `flipX` and timing are untouched. Clean.

**W2-R8 vs CN-043:** W2-R8 (absolute `clipStartMs + nextMs`, 1-frame non-looping end wake, mirrored packed anchor `pf.w - anchor.x` with `clipOffsetAt` still negating `offsets[j][0]`) is **100% consistent with CN-043** (lines 89, 90 and 93).

**v2 review notes addressed:** §5 now cites real A2-1k checks (`objectsWithRecipes` on `data/templates/demo.tileproj`, `data/recipes/`, demo recipes and BG-1a fixtures); counted size is consistently **364 counted lines** (365 raw from `step-size.sh` minus the 1-line fixture `tests/fixtures/w-2/walk-map.json`, over the 350 target and under the 400 hard cap); `art.ts:47` JSDoc updated; `instanceOffset` skipped on action clips; §3a item 9 explicitly bans `"fullBleed": false` on W-2t.

---

## 3. Doc-Drift Finding (Plan Line 61 & Checklist Line 40)

Exact text in both `docs/maker/phase-1c4-slice-plan.md` line 61 and `docs/maker/phase-1c4-checklist.md` line 40 (before and after the wording patch):
- *"New play-stage clip playback through `src/runtime/render/motion.ts` on the one shared clock, driven by the one shared `requestAnimationFrame` frame loop (`src/runtime/host/raf-driver.ts` line 196), with no per-sprite timers (Law 19)."*
- *"When CW-1a lands, W-2 takes the movement clip from the per-character game/mode data; if the Arbiter's combat blitz is missing, it reports that and does not substitute a walk."*

**Finding:**
- **Neither clause is inside `Done means:`.** Both appear in the introductory narrative before `Fixture:` and `Done means:`. Moreover, *"reports that"* is explicitly scoped to *"When CW-1a lands"*.
- **Every `Done means:` clause as written is met by this build** (per-frame ms & offsets, `walk_down/right/left/up` + `idle`, deterministic decoded pixels, clip+sway moved to FO-4, action end-return, `reduceMotion` holds idle frame 0, 0 per-sprite timers & 1 shared rAF, atlas cache within cap, Law 10 read/bake/save, absence guarantee for v1 goldens, FO-1, BG-1a, demo-map and all existing recipes).
- **Ruling confirmed:** Nothing in the evidence contradicts the intended ruling. This is a **non-blocking doc-drift note, not a code must-fix**. The docs-only alignment patch (updating the seam from `motion.ts` to `frames.ts`/`draw-list.ts`/`world-scene.ts` per W2-R1 and noting that reporting a missing override is deferred until DSK files a §13 code per W2-R6) **must land in the same docs push as the W-2 tick**, so the checklist never marks W-2 `[x]` against wording the build does not literally follow.

---

## 4. Hashes, Apply Order, Gates, Smokes & Evidence

| Check | Result |
| --- | --- |
| Hashes & SUMS | All 7 requested hashes match: guide 719 lines (`b473f56d…`), paste (`57fe6c2b…`), diff (`84e8bbbb…`), kit SUMS (`23c19d3a…`, 6/6 OK), wording (`e191ba04…`), tick (`a213b922…`), docs SUMS (`b2d6dcb1…`, 2/2 OK). §6 9/9 blobs and §7 embedded diff match |
| Trial tree & apply order | Trial tree `2a397c5c1fd35d97d3e1a63b9076efc6ca550876` matches. Separate index: diff -> wording (`ebe1db73…`, checklist 164 lines) -> tick (`6e38fac8…`, checklist 164 lines, `FLOOR 1852`, 0 placeholders). All 3 `git apply --check` exit 0 |
| Size & FLOOR | `step-size.sh`: 365 raw (`+326 −39`), **364 counted** under G7 (≤ 400 cap). `tests/FLOOR`: `1847` -> `1852` (+5 tests) |
| `npm run green` | exit 0; **1852 tests, 1852 pass, 0 fail**, `check:floor OK (pass 1852, floor 1852)` |
| Focused set | exit 0; **34 tests, 34 pass, 0 fail** (`w-2-clip-playback` 5, `render-core` 9, `world-scene` 14, `play-stage` 6) |
| Static checks | `tsc` (root & tools), `eslint --max-warnings 0`, `depcruise` (434/1466, in-green 226/671), `check-law`, `check-state`, `check-diff` (0 findings, Rule 8 & Law 12 clean): all exit 0 |
| `b2s` smoke (solo, port 9773) | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** Check 11: **0 resizes** at 390 and 360 |
| `f4b1` smoke (solo, port 9774) | exit 0; **14 ok, 0 fail, SMOKE PASS** |
| A2-1k parity | Base vs trial byte-identical: demo 4 objects (`0217da4b…`), 14 recipe bakes (`227b6792…`). Does not replace phone rows |
| `kit-presend` & `box-paths` | `box-paths` PASS on both v3 folders; `kit-presend --pixels` with `fullBleed: false` PASS |
| Visual probe & PNGs | Independent probe: `0 diffPx` on 6/6 units (normal & `reduceMotion`); `w2-visual-report.json`: `0 diffPx`, 6/6 boxes. Both PNGs (`1170×2532`, `1080×2400`) decoded and viewed |
| Phone rows, Law 13 & pins | Phone rows word-for-word identical to plan line 61 & master-plan lines 33–38; Law 13 single-slot scene cache; 7/7 permanent pins untouched |

---

## 5. Non-Blocking Notes

1. **Doc alignment with tick:** Align plan line 61 and checklist line 40 (W2-R1 seam and W2-R6 deferred report) in the same docs-only push as the post-merge W-2 tick.
2. **Counted size:** At 364 counted lines (over the 350 soft target, under the 400 hard cap), W-2 stays a single part as planned.

**OK.**
