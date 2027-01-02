# Step W-2 r1 (Kit v2) Kit Review — Play-Stage Clip Playback on the Shared Clock

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-2-v2 (guide 688 lines, sha256 822945d4d7ab80945bc610990db6a3ecf1327d2af02150e474bac1d60280275c)
- **Docs:** w-2-docs-v2 (wording e191ba04…, tick 4500663f…)
- **Base:** origin/main 4d841e1f5d207d3a323f83c7d7d43702f79982db (full-history anonymous HTTPS clone)
- **Branch / Trial tree:** step/w-2-r1-chatA / 4d1f88bdd1f6ae7928eddc45ea8e5710a0cc4238

## Verdict

**NEEDS REWORK.** Four must-fixes are required before sending to ChatA (three playback/frame-path bugs in the reference diff and one wrong permanent-pins list in guide §4). All automated gates, browser smokes, hash checks, apply-order checks, phone-row wording and W2-R7 design pass.

---

## 1. Must-Fixes (with Repro Steps)

### MF-1: `draw-list.ts` sets `dueMs` to a relative time instead of an absolute clock time when `st.clipStartMs` is set (frame-path perf bug)
- **Where:** `src/runtime/render/draw-list.ts:89–91` (and `push` line 31).
- **Bug:** `buildDrawList` calls `frameStepAt(st.clip, tMs - st.clipStartMs, stepMs, 0)` and feeds `stepRes.nextMs` straight into `dueMs` without adding `st.clipStartMs` back. Compare with overlays on line 74, which add `start + fr.nextMs`.
- **Impact:** For any action clip starting at `actionStartMs > 0`, `dueMs` is in the past (`dueMs < tMs`). `dirty.ts` / `raf-driver.ts` sees `tMs >= dueMs` on every rAF tick and forces full 60 fps redraws for the entire action clip (5–7× unnecessary redraws on mobile).
- **Repro:** On trial tree `4d1f88bd`, create a `SceneWorld` with one unit playing `slash` (`ms: [90, 120]`, `loop: false`) with `actionStartMs: 500`, `stepMs: 16`. Call `link.scene(world, { tMs: 520, stepMs: 16 })` then `buildDrawList(scene, FIT, CAM, 520, 16)`.
  - **Observed:** `dueMs = 96` (at `tMs = 520`) and `dueMs = 224` (at `tMs = 600`).
  - **Expected:** `dueMs = 596` (at `tMs = 520`) and `dueMs = 724` (at `tMs = 600`).
- **Fix:** When `st.clipStartMs !== undefined && Number.isFinite(stepRes.nextMs)`, emit `nextMs: st.clipStartMs + stepRes.nextMs` (and guard `tMs < st.clipStartMs` by waking at `st.clipStartMs`). Add `dueMs` assertions to Test 2 in `tests/runtime/w-2-clip-playback.test.ts`.

### MF-2: `draw-list.ts` shifts mirrored (`flipX: true`) wide packed frames by `pf.w - 2 * anchor.x` art px
- **Where:** `src/runtime/render/draw-list.ts:27, 91` interacting with `src/runtime/render/frames.ts:76–81` (`clipOffsetAt`) and CN-043 W1-R2a exported `offsets`.
- **Bug:** Under W1-R2a, `bakeRecipeClips` folds `(A.x - F.x)` into `offsets[j][0]`. For the W-1a/W-2 fixture (`24×28` idle, `anchor.x = 12`; `36×28` walk, `foot.x = 18`, `O.x = 0`), `offsets[0] = [-6, 0]`. When `walk_left` falls back to mirrored `walk_right` (`flipX: true`), `clipOffsetAt` negates `-6` to `+6` (per CN-043 line 93), while `draw-list.ts` still subtracts `mark.x = 12` instead of the mirrored anchor `pf.w - mark.x = 24`.
- **Impact:** A character turning West via mirrored fallback teleports **12 art px** (36 device px at `s = 3`) to the right of its tile foot on every `36×28` walk frame (the exact W-1a fixture and Arbiter V2-B dimensions).
- **Repro:** On trial tree `4d1f88bd`, bake `tests/fixtures/w-1a/synthetic-clips.json` with `walk_right` cloned from `walk_down` and `walk_left` omitted. Place unit `e` (`facing: "E"`) and unit `w` (`facing: "W"`) at the same tile `(2, 2)`, `offset: null`, `action: "move"`, `tMs: 0`, `stepMs: 16`. Call `buildDrawList`.
  - **Observed:** `e.dx / s = 62` (foot at `62 + 18 = 80`), `w.dx / s = 74` (mirrored foot at `74 + 18 = 92`), delta `+12` art px.
  - **Expected:** `e.dx === w.dx` (`62`) on frame 0 (`O.x = 0`), and `w.dx - e.dx = -2 * O.x * s` on frame 1 (`O.x = +1`, so `-2` art px).
- **Fix:** In `draw-list.ts` packed branch, when `flipX` is true, use the mirrored anchor `pf.w - ax.x` (i.e. add `2 * ax.x - pf.w` to `x0`) while keeping `clipOffsetAt` literally negating `offsets[j][0]` per CN-043 line 93. Legacy centered grid sprites (`pf.w === 2 * ax.x`) are unchanged. Add an exact `dx` assertion to Test 1 in `tests/runtime/w-2-clip-playback.test.ts`.

### MF-3: `frames.ts` returns `nextMs: Infinity` for a 1-frame non-looping clip before it ends
- **Where:** `src/runtime/render/frames.ts:57–60` (`frameStepAt`).
- **Bug:** When `clip.frames.length === 1`, `frameStepAt` hardcodes `nextMs: Infinity` even when `clip.loop === false` and `tMs + offsetMs < total1`.
- **Impact:** A 1-frame non-looping action clip never schedules a wake on the shared rAF loop and stays stuck until an unrelated redraw happens.
- **Repro:** Call `frameStepAt({ name: "jab", frames: [1], ms: [90], loop: false }, 0, 16, 0)`.
  - **Observed:** `{ frame: 1, step: 0, nextMs: Infinity, ended: false }`.
  - **Expected:** `{ frame: 1, step: 0, nextMs: 96, ended: false }`.
- **Fix:** Return `nextMs: clip.loop === false && tMs + offsetMs < total1 ? tMs + total1 - (tMs + offsetMs) : Infinity` and add a unit assertion in `w-2-clip-playback.test.ts`.

### MF-4: Guide §4 lists the wrong 7 permanent pins (including a nonexistent path)
- **Where:** `step-w-2.md` lines 100–110.
- **Bug:** §4 lists four `docs/maker/*` plan files, the nonexistent `docs/maker/project-format.md` (real path is `docs/maker/data/project-format.md`), `scripts/check-diff.ts`, and `.dependency-cruiser.cjs`. Only `.dependency-cruiser.cjs` is one of TileEngine's 7 permanent pins.
- **Repro:** Inspect `step-w-2.md` lines 100–110 and run `ls docs/maker/project-format.md` on base `4d841e1f` (ENOENT).
- **Fix:** Replace §4 with the actual 7 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`, `package-lock.json`), re-lock `SHA256SUMS`, and update the guide hash/line count in `paste-chatA.txt`.

---

## 2. Kit Integrity, Apply Order, Size & Pins

| Check | Result |
| --- | --- |
| origin/main | `4d841e1f5d207d3a323f83c7d7d43702f79982db` (confirmed, full history) |
| gh-pages | `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` |
| Kit & Docs SHA256SUMS | 6/6 kit files OK (SUMS `50706abc…`); 2/2 docs patches OK (SUMS `410e88c1…`); all 7 requested hashes match |
| Guide §6 blobs & §7 diff | 9/9 base and trial blob SHAs match; §7 embedded diff is byte-identical to `w-2-reference.diff` (51,547 bytes) |
| Trial tree | `4d1f88bdd1f6ae7928eddc45ea8e5710a0cc4238` — exact match |
| Apply order | Separate index: diff -> wording patch (`4149497a…`, checklist stays **164 lines**) -> tick (`277f38db…`, checklist stays **164 lines**, closes W-2 with `FLOOR 1851`, 0 placeholders). All 3 `git apply --check` exit 0 |
| Size & G7 | `step-size.sh`: **340** changed lines (`+302 −38`). Excluding the 1-line test fixture `tests/fixtures/w-2/walk-map.json` (G7), counted size is **339** (under 350 target and 400 cap) |
| `tests/FLOOR` | `1847` -> `1851` (+4 tests in `tests/runtime/w-2-clip-playback.test.ts`) |
| 7 permanent pins | **7/7 unchanged** on trial tree (`body.ts` 4977e22c, `core-types.ts` 04c152c4, `b2s/SHA256SUMS` 879c838a, `.dependency-cruiser.cjs` 6fa4688e, `package.json` 6c78dd73, `check-law.sh` 31fad1cf, `package-lock.json` 85b42f99) |
| Symlinks & whitespace | Only pre-existing `tools/maker/catalogue.json`; `git diff --check` clean (0 issues) |
| `box-paths.ts` & `kit-presend` | `box-paths` PASS on both v2 folders; `kit-presend` PASS without `--pixels` and PASS with `fullBleed: false` (see §7) |

---

## 3. CN-043 Playback Table (Line -> Code -> Test -> Match/Mismatch)

| CN-043 line(s) | Code location | Test coverage | Status |
| --- | --- | --- | --- |
| 41–43, 95: `DEFAULT_MOVE_CLIP = "walk_<direction>"`, named defaults (Law 12) | `src/runtime/render/frames.ts:52` (`DEFAULT_MOVE_CLIP`), `ZERO`, `ZERO_OFFSET`; `draw-list.ts:1`; `world-scene.ts:89` | `w-2-clip-playback.test.ts` Test 1 asserts `DEFAULT_MOVE_CLIP` and `walk_down/right/left/up`; `check-diff` 0 findings | **Match** |
| 61: Atlas cache bounded by `RECIPE_ATLAS_CACHE_MAX = 32` and `BAKE_BUDGET = 32 MiB` (Law 13) | `src/art/recipe-cache.ts` (unchanged, reused); `world-scene.ts` holds single `prev` + `unitMemo` | `w-2-clip-playback.test.ts` Test 3 asserts cache entries ≤ 32 and bytes ≤ 32 MiB | **Match** |
| 84–86: `AssetMeta` `kind: "sprite"`, `layout: "packed"`, `frames[]: { name?, x, y, w, h }`, `clips[]` | `src/runtime/render/types.ts:8–10` (`PackedFrame`, `Sheet.frames`); `tools/play-stage/art.ts:52–70` (`assetOf`); `draw-list.ts:25–35` | `w-2-clip-playback.test.ts` Tests 1, 2, 4; our probe verified 6/6 packed draws at 0 diffPx | **Match** |
| 89: Timing (`ms[]` per-step durations, `fps` fallback, `loop` default true) | `src/runtime/render/frames.ts:55–75` (`frameStepAt` reusing `clipMs`); `draw-list.ts:89` | `w-2-clip-playback.test.ts` Tests 1, 2 | **Mismatch (MF-1, MF-3):** `dueMs` misses `+ st.clipStartMs`, and 1-frame non-looping clip returns `nextMs: Infinity` |
| 90: Foot & offsets sign (`placement - A + offsets[j]` equals `placement - F + O`) | `src/runtime/render/draw-list.ts:91` (`foot.x - mark.x + clipOff[0]`, `foot.y - mark.y + clipOff[1]`) | `w-2-clip-playback.test.ts` Test 2 checks `+4 * s` delta between `slash` frames 0 and 1; our probe checked 0 diffPx | **Match (unflipped)**; see MF-2 for `flipX` |
| 91: `hitStop` absent = `"freeze"`; invalid warns `clipHitStopInvalid` once; stored value unchanged (Law 10) | W-1b `badClipHitStop` / `world-scene.ts` `note()` preserved untouched | `w-2-clip-playback.test.ts` Test 4 checks invalid `hitStop: "bogus"` leaves doc unchanged | **Match** |
| 92: `offsets` absent = `[0, 0]`; invalid/wrong length falls back whole to `[0, 0]`; warns `clipOffsetsInvalid` once; stored unchanged | `src/runtime/render/frames.ts:76–81` (`clipOffsetAt` checks `badClipOffsets`, returns `ZERO_OFFSET`) | `w-2-clip-playback.test.ts` Tests 1, 2; W-1b tests preserved | **Match** |
| 93 (part 1): Playback reads `offsets` by clip step `j`; moves drawing only, never logical position; tileset ignores silently | `src/runtime/render/draw-list.ts:89–91` (offsets added after `footAt` sort); `tools/play-stage/art.ts:53` rejects packed tilesets | `w-2-clip-playback.test.ts` Tests 1, 2 | **Match** |
| 93 (part 2): Mirrored fallback clip uses source `hitStop`/`offsets`; horizontal offset negated at runtime only | `src/runtime/render/frames.ts:80` negates `pair[0]` on `flipX`; `draw-list.ts:27,91` subtracts unmirrored `mark.x` | `w-2-clip-playback.test.ts` Test 1 only checks `dx` unequal, not exact position | **Mismatch (MF-2):** `36×28` mirrored frame shifts `+12` art px right |
| 93 (part 3): Absence — without `layout: "packed"` or `offsets`, grid sprites stay byte-identical | `tools/play-stage/art.ts:61–69`; `draw-list.ts:25` skips packed branch when `sheet.frames === undefined` | `w-2-clip-playback.test.ts` Test 4 + existing `render-core`/`art` tests + A2-1k parity | **Match** |
| 95: Walk & sway interaction (FO-4 decoupled to FO-4 per CoS `ask-m5ucks`) | No FO-4 sway code pulled into W-2; `draw-list.ts:89` gates `stepRes` on `mot === undefined` | `w-2-wording-checklist-no-fo4.patch` aligns checklist line 40 with plan line 61 | **Match** |

---

## 4. Frame-Path Performance, Law 13 & Build Law

- **Zero per-sprite timers, one shared rAF:** Diff grep for `setTimeout`, `setInterval`, `requestAnimationFrame`, `performance.now`, `Date.now`, `Math.random`, storage, network and `chess` found **0 hits** in `src/` and `tools/` (only the timer-counting spy inside `tests/runtime/w-2-clip-playback.test.ts`). Across all of `src/`, `requestAnimationFrame` appears only in `src/runtime/host/raf-driver.ts`. UNIT and TILE remain the only pipes; no chess trees.
- **`tools/play-stage/art.ts`:** Load-time only (`assetOf`). Zero per-frame cost.
- **`src/runtime/scene/world-scene.ts` (`clipKey`, W2-R3):**
  - `clipKey = raw.map(...).join(",")` allocates one short array and two short strings per `link.scene()` call.
  - **Cache reuse verified:** Probe ran 20 idle frames -> **20/20** returned the identical `RenderScene` reference (`===`). Across an action clip's end (`tMs 500..800`), the scene rebuilt **exactly once** when `slash` ended and returned to `idle`.
  - **Law 13 bound verified:** `createSceneLink` keeps only a single `prev` entry and a single `unitMemo` entry; `clipKey` is never stored in an unbounded Map or array.
- **`src/runtime/render/draw-list.ts` & `frames.ts`:**
  - `clipOffsetAt` allocates a 2-element array on `flipX: true` and runs `badClipOffsets` (scanning `offsets`) per animated unit per drawn frame; `draw-list.ts:87` still calls `instanceOffset` even when `st.clipStartMs !== undefined` discards `off`. Both are small O(units) costs (< 0.05 ms for typical unit counts).
  - **Phone budget risk (`p95 ≤ 8.3 ms`, `dropped ≤ 1%`, `probe p50 ≤ 2.0 ms`, `setup ≤ 8.0 ms`):**
    - **With MF-1 unfixed: HIGH risk** during action clips (60 fps forced redraws instead of ~8–12 fps clip-step redraws).
    - **Once MF-1 is fixed: LOW risk.** No per-frame atlas baking or setup-frame work is added; idle and held frames keep 0-draw reuse. Real phone measurements on W-2t remain mandatory before merge.

---

## 5. Phone Rows, W2-R7 & EA Rulings

- **Phone rows (guide §3 & `paste-chatA.txt` vs plan line 61 & master-plan lines 33–38):** **Exact word-for-word match, zero relaxations.** Portrait only; S21 Ultra Chrome **GATED**; Red Magic 9 Pro Game Space stock Browser (Android WebView) **GATED**; budgets `p95 ≤ 8.3 ms`, `dropped ≤ 1%`, `probe p50 ≤ 2.0 ms`, setup frames excluding context init and the first graded frame `≤ 8.0 ms`, max 1 rerun; Red Magic 9 Pro Chrome report-only; on a test map with characters walking; A2-1k cannot replace them; merge conditional on both gated rows.
- **W2-R7 (companion trial page W-2t, §3a & §3b):**
  - Follows the `step-f3c-b2t` pattern (`tools/w-2-trial/`), explicitly forbids any `src/**` changes, and states publishing to `gh-pages w-2/` happens **only after the CEO's typed OK**.
  - **Merge order is coherent and buildable with no circularity:** W-2 builds and gets QA code review on `step/w-2-r1-chatA` (merge held) -> W-2t stacks on W-2's builder head (not `main`) -> CEO typed OK -> CoS publishes `gh-pages w-2/` from W-2t's builder head -> CEO runs phone rows -> both gated rows pass -> W-2 merges.
  - **§3b CEO checklist:** Plain words, numbered 1–9, clear URL, exact 4 thresholds, 1-rerun rule and screenshot paste-back instructions. Usable by a non-coder on a phone.
- **EA rulings W2-R1..W2-R6:**
  - W2-R1, W2-R2, W2-R4, W2-R5 (`ask-m5ucks`): clean and verified.
  - W2-R3: sound design, needs MF-1 and MF-3 fixes.
  - W2-R6: **0 dangling `missingMoveClip` references** in code, tests, paste or patches (only mentioned in guide's v2 revision note and W2-R6 explanation). Drawing `idle` (or base frame 0 if no `idle` clip) without substituting `walk_<direction>` does not contradict CN-043 and keeps `project-format` §13 clean.

---

## 6. Ruling on `fullBleed: false` for `kit-presend --pixels`

**Ruling: ACCEPTABLE for W-2's kit probe, with a strict W-2t condition.**

- **What `fullBleed` checks:** `tools/checks/pixel-proof.ts:110–111` checks `leftGutterPx === 0`, `rightGutterPx === 0` (rows 30%–70%) and `bottomBgRows === 0` against `#101420`. The rule comes from `docs/maker/style-spec.md:61`, `step-h1.md` (v3 gutter fix), `step-m1-1a.md` and `step-checks-r2b.md:17` for full-screen stages.
- **Why opt-out is valid here:** W-2 is a Non-UI render/scene slice. Its kit screenshots (`w2-stage-390x844.png`, `w2-stage-360x800.png`) are a padded two-canvas decoded-pixel comparison card (normal + `reduceMotion`), not the live full-screen play stage. `pixel-proof.ts` explicitly provides `fullBleed?: boolean` for non-full-bleed evidence. With default `fullBleed`, `kit-presend --pixels` fails only on `L=36 R=36` and `bottomBgRows=798/852`; with `fullBleed: false`, it passes cleanly.
- **Condition:** Full-bleed edge-to-edge framing (0 side gutters, 0 bottom background rows at `360×800` and `390×844`) **must** be verified on the live **W-2t** trial page before publishing and on the phones during the CEO run. `fullBleed: false` must not be used on W-2t or any full-screen UI/stage slice.

---

## 7. Rerun Gates, Smokes, Parity & Visual Evidence

| Gate / Check | Result |
| --- | --- |
| `npm ci` | exit 0 |
| `npm run green` | exit 0; **1851 tests, 1851 pass, 0 fail**, `check:floor OK (pass 1851, floor 1851)` |
| Focused tests (4 files) | exit 0; **18 tests, 18 pass, 0 fail** |
| `tsc` (root & tools) | both exit 0 |
| `eslint --max-warnings 0` | exit 0 |
| `depcruise` | exit 0; 434 modules, 1466 dependencies, 0 violations (in-green: 226 / 671) |
| `check-law`, `check-state`, `check-diff` | all exit 0; 0 findings (Rule 8 & Law 12 clean) |
| `b2s` smoke (solo, port 9771) | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** Check 11: **0 resizes** at 390 and 360. Check 17: 0 px off at 390 and 384 |
| `f4b1` smoke (solo, port 9772) | exit 0; **14 ok, 0 fail, SMOKE PASS** |
| A2-1k demo & existing recipes | Base vs trial byte-identical: demo 4 objects, digest `0217da4b…`; 14 recipe bakes (32 & 48), digest `227b6792…` (does not replace phone rows) |
| Visual probe & PNGs | `w2-visual-report.json` reports `0 diffPx` on 6/6 units (normal & `reduceMotion`) at `390×844` and `360×800`, 6/6 unit boxes. Independent probe confirmed `0 diffPx` on 6/6 commands (normal & `reduceMotion`). Decoded and viewed both PNGs (`1170×2532`, `1080×2400`): crisp 6-unit top canvas and 6 idle-frame-0 bottom canvas |
| Tap targets (≥44 px) | N/A — W-2 is Non-UI and adds no interactive controls |

---

## 8. Non-Blocking Notes

1. **Guide §5 nonexistent dump script paths:** §5 names `a2-1m1/dump.ts`, `n-1/dump.ts`, `a2-1m1/demo.ts`, which are not in the repo. Update §5 during the rework to reference the real demo-map / recipe parity checks.
2. **Counted size wording:** Guide line 11 says `340 counted lines` while lines 26 and 120 say `339 lines` (340 raw from `step-size.sh`, 339 after excluding the 1-line fixture). Align during rework.
3. **Stale JSDoc in `tools/play-stage/art.ts:47`:** Still says `Null: margin, spacing, a packed layout or a frame bigger than the picture.` even though `layout: "packed"` is now supported.
4. **Minor perf cleanup (optional):** In `draw-list.ts:87`, skip `instanceOffset` when `st.clipStartMs !== undefined` since `off` is unused.

**NEEDS REWORK.**
