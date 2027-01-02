# Step W-2 (r1, kit v3) — Play-Stage Clip Playback on the Shared Clock

- **Phase / Tier:** Phase 1c.4, Tier 1 (`docs/maker/phase-1c4-combat-first-order.md` line 32; `docs/maker/phase-1c4-slice-plan.md` line 61)
- **Kind:** Non-UI (play-stage render/scene playback; no Maker editor UI changes)
- **Base:** `origin/main` `4d841e1f5d207d3a323f83c7d7d43702f79982db` (with `tests/FLOOR = 1847`; W-1a PR #257 `44da265a` and W-1b PR #258 `68b6ee99` + tick `2edcefaa` landed)
- **Branch:** `step/w-2-r1-chatA` (push only to this branch; never to `main`)
- **Hand-back:** `handback/step-w-2/r1/HANDBACK.md`, `handback/step-w-2/r1/changed-files.txt`, `handback/step-w-2/r1/stat.txt`
- **Reference trial tree:** `2a397c5c1fd35d97d3e1a63b9076efc6ca550876`
- **Kit revision:** v3 of r1, the one rework round after QA's kit review of v2 (same branch `step/w-2-r1-chatA`, same hand-back `handback/step-w-2/r1/`). v2 had removed the unfiled notice code `missingMoveClip` (EA ruling W2-R6) and spelled out the phone rows (proposed ruling W2-R7, companion step W-2t). v3 fixes QA's four must-fixes: MF-1 action-clip `dueMs` made absolute, MF-2 mirrored packed-frame anchor, MF-3 one-frame non-looping clip end time, MF-4 the real 7 permanent pins; and QA's notes: §5 A2-1k wording, one counted-size number, the `art.ts` JSDoc, and skipping `instanceOffset` for action clips. It also adds QA's condition that W-2t must not use `fullBleed: false`.
- **Size:** 9 files changed, `+325 -39` = **364 counted lines** under QA G7 (`git diff --numstat`, excluding `handback/`, the root lockfile and the 1-line test fixture `tests/fixtures/w-2/walk-map.json`). Over the 350 target, under the 400 hard cap, so no split.
- **New `tests/FLOOR`:** `1852` (+5 tests in `tests/runtime/w-2-clip-playback.test.ts`)

---

## 1. Goal & Scope

Wire W-1's baked packed-atlas recipe frame clips (`AssetMeta` `layout: "packed"`, `frames[]`, `clips[]` with per-frame `ms`, `offsets`, `loop`, and `hitStop`) into play-stage rendering on the one shared engine clock and one shared `requestAnimationFrame` driver (`src/runtime/host/raf-driver.ts`), driven solely by the existing UNIT pipe's move/idle/action state (no new targeting pipe, no per-sprite timers, Law 19).

### Proposed Rulings (W2-R1 through W2-R8)
- **W2-R1 (Playback seam in render/scene, zero game words):** Packed-frame rect lookup and per-step `offsets` (`clipOffsetAt`, `frameStepAt`, `DEFAULT_MOVE_CLIP = "walk_<direction>"`) live in `src/runtime/render/frames.ts` and `draw-list.ts` (zero new imports, keeping `render-core.test.ts` pure). Per-character move-clip override (`SceneUnit.moveClip`), action clip end-return (`SceneUnit.actionStartMs`), and `reduceMotion` idle-frame-0 hold live in `src/runtime/scene/world-scene.ts`. `src/art` remains mode-blind; no game/combat words enter core or sim.
- **W2-R2 (Per-character `moveClip` override, strict):** Default movement clip is `DEFAULT_MOVE_CLIP` (`"walk_<direction>"`). When a unit supplies a custom `moveClip` (e.g. Arbiter's `"blitz"` once CW-1a lands), `pickClip` looks up that exact clip name; if the asset does not have it, it **never** substitutes `walk_<direction>` (what it draws instead is W2-R6). No stored per-unit project-format field is added (note 83 / AN-R4).
- **W2-R6 (EA ruling: no new notice code):** W-2 emits no new notice code. `project-format` §13 is the registry for every warning code, including scene codes such as `clipHitStopInvalid`, and `missingMoveClip` is not filed there. If a unit's custom `moveClip` names a clip its asset does not have, the unit draws its `idle` clip at the current shared-clock step. If there is no `idle` clip, it draws the asset's base frame 0, as a clip-less sprite does today. It never substitutes `walk_<direction>` (W2-R2 stays). Reporting a missing override is deferred until DSK files a code along with the per-character move-clip data, probably with P-6 or MO-1.
- **W2-R7 (proposed: phone rows need a companion trial page, W-2t):** No page on `main` can load `tests/fixtures/w-2/walk-map.json` and show the phone probe readout. `tools/play-stage/page.ts` reads only `frame`, `ctr`, `companion`, `readonly` and `preset` from the query, and the phone trial page (`tools/f3c-b-trial/build.ts`) always opens the demo project `data/templates/demo.tileproj`; neither has a map-select query. Adding one would mean teaching the trial build to package a test-only map plus W-1's synthetic clip recipe, baking that recipe into a packed atlas on the page, and driving the units to walk, which is well beyond "a few lines" and would touch the play-stage load path. So the smaller, cleaner choice is a separate stacked trial step, **W-2t**, following the `step-f3c-b2t` pattern (plan in §3a). W-2t is not built in this kit.
- **W2-R8 (proposed, rework: absolute wake times and mirrored anchors):** A standing clip with `clipStartMs` reports its next frame change as an absolute shared-clock time, `clipStartMs + nextMs`, and wakes at `clipStartMs` when `tMs < clipStartMs`, exactly as overlays do with `startMs`. A one-frame non-looping clip reports its end (its duration rounded up to the step grid, as `clipMs` does for every clip) as its next change, so the shared loop wakes and W2-R3's end-return fires; a one-frame looping clip stays `Infinity`. A mirrored packed frame (`flipX`) is placed by its mirrored anchor `pf.w - anchor.x`, using that frame's own width; packed frames with `pf.w === 2 * anchor.x` and all grid sprites are unchanged. `clipOffsetAt` still negates `offsets[j][0]` on `flipX` (CN-043 line 93).
- **W2-R3 (Non-looping action clip end-return & scene cache invalidation):** When a non-looping action clip (`loop: false`, e.g. `slash`) reaches its end at `tMs - actionStartMs`, `standings` returns the unit to `"move"` (when `u.offset !== null`) or `"idle"` (when stationary). `createSceneLink` appends unit clip names to its scene cache key so the transition recomputes exactly once when the clip ends without breaking 0-draw idle stability.
- **W2-R4 (Packed atlas loader in `tools/play-stage/art.ts`):** `assetOf` accepts `layout: "packed"` with validated integer `frames[]` rects inside `w x h`, attaches `frames` onto `Sheet`, and passes `frames.length` to `clipsOf`. Existing `"grid"` sprites without `layout: "packed"` or `offsets` remain byte-identical.
- **W2-R5 (FO-4 decoupled; single-part delivery):** Per CoS ruling `ask-m5ucks` (`phase-1c4-slice-plan.md` line 61), W-2 depends only on `W-1` (FO-4 sway removed from W-2). Total counted diff is 364 lines (over the 350 target, under the 400 hard cap), so W-2 ships as a single part without splitting.

---

## 2. CN-043 Word-for-Word Trace (CN -> Code -> Test -> Result)

| CN-043 / Plan Clause | Code Location | Test Coverage | Result |
|---|---|---|---|
| `AssetMeta` `layout: "packed"` + `frames[]` rects | `src/runtime/render/types.ts` (`PackedFrame`, `Sheet.frames`), `tools/play-stage/art.ts` (`assetOf`), `src/runtime/render/draw-list.ts` | `w-2-clip-playback.test.ts` Test 1, 2, 4 | Pass; packed rects drawn at integer coords, invalid packed meta rejected |
| Default move clip `walk_<direction>`, idle plays `idle`, mirrored fallback unless `noMirror` | `src/runtime/render/frames.ts` (`DEFAULT_MOVE_CLIP`), `src/runtime/scene/world-scene.ts` (`pickClip`) | `w-2-clip-playback.test.ts` Test 1 | Pass; `walk_down/right/left/up`, `idle`, `walk_right`+`flipX` fallback |
| Per-frame `ms` and `offsets` (horizontal offset negated on `flipX`, invalid/absent offsets ignored as `[0, 0]`) | `src/runtime/render/frames.ts` (`frameStepAt`, `clipOffsetAt`), `src/runtime/render/draw-list.ts` | `w-2-clip-playback.test.ts` Test 1, 2 | Pass; exact `dx`/`dy` delta verified in both normal and mirrored draws |
| Action clip (`loop: false`, `hitStop: "step"`) returns to walk (moving) or idle (stationary) when ended | `src/runtime/scene/world-scene.ts` (`standings`, `clipKey`) | `w-2-clip-playback.test.ts` Test 2 and the one-frame test | Pass; `slash` -> `idle` when stationary, `slash` -> `walk_right` when moving; one-frame `jab` -> `idle` at its end |
| Action clip next-frame wake is an absolute shared-clock time (MF-1); one-frame non-looping clip schedules its end (MF-3) | `src/runtime/render/draw-list.ts` (`stepDue`), `src/runtime/render/frames.ts` (`frameStepAt`) | `w-2-clip-playback.test.ts` Test 2 and the one-frame test | Pass; `slash` `actionStartMs` 500: `dueMs` 500 at t 400, 596 at t 520, 724 at t 600, and `dueMs > tMs` for every ms from 500 to 723; `frameStepAt({frames:[1],ms:[90],loop:false},0,16,0).nextMs` = 96, looping one-frame stays `Infinity` |
| Mirrored fallback placement uses the mirrored anchor (MF-2, CN-043 line 93) | `src/runtime/render/draw-list.ts` (packed branch) | `w-2-clip-playback.test.ts` Test 1 | Pass; E and mirrored W on the same tile: `dx / s` = `[62, 62]` on frame 0, `[63, 61]` on frame 1 (stored offset x -5, authored +1), difference -2 |
| Per-character `moveClip` override (e.g. `blitz`); a missing override never substitutes walk, and no new notice code is emitted (W2-R6) | `src/runtime/scene/world-scene.ts` (`SceneUnit.moveClip`, `pickClip`) | `w-2-clip-playback.test.ts` Test 2 | Pass; missing `blitz` draws the `idle` clip at the same frame as an idle unit at the same `tMs`, never `walk_right`; with no `idle` clip the pick has no clip (base frame); notice count unchanged |
| `reduceMotion` holds `idle` clip's first frame (`dueMs = Infinity`) | `src/runtime/scene/world-scene.ts` (`standings` `reduce` branch) | `w-2-clip-playback.test.ts` Test 1 + visual probe | Pass; `frame: 0`, `clip: undefined`, `dueMs: Infinity`, 0 diffPx |
| Determinism: same units at same shared-clock `tMs` give identical draw list / decoded pixels | `src/runtime/render/draw-list.ts`, `src/runtime/scene/world-scene.ts` | `w-2-clip-playback.test.ts` Test 1 + visual probe | Pass; `deepEqual(dA, dB)` and 0 diffPx on Chromium canvas at 390x844 & 360x800 |
| Law 19: zero per-sprite timers, one shared rAF loop (`raf-driver.ts`), cache within `RECIPE_ATLAS_CACHE_MAX` (32) | `src/runtime/host/raf-driver.ts`, `src/art/recipe-cache.ts` | `w-2-clip-playback.test.ts` Test 3 | Pass; 0 `setTimeout`/`setInterval`, 1 rAF loop, cache within cap |
| Law 10 read/bake/save preserving unknown/invalid values; absence guarantee for legacy `"grid"` sprites | `src/art/index.ts`, `src/runtime/render/draw-list.ts`, `tools/play-stage/art.ts` | `w-2-clip-playback.test.ts` Test 4 | Pass; old/clips recipes preserved unchanged, legacy grid `DrawCmd` byte-identical |
| Fixture PPL-R14: references `tests/fixtures/w-1a/synthetic-clips.json` without copying frame data | `tests/fixtures/w-2/walk-map.json` (sha256 `3c1916fd0439075d348e288fc447b99d7bf6de5f0090d142e4d51c7f524cdd34`) | `w-2-clip-playback.test.ts` Test 1 | Pass; 1-line map fixture, sha pinned |

---

## 3. LOCKED Gated Phone Rows Required (CEO Phone Run)

W-2 changes drawn play-stage pixels and the play-stage frame path (`src/runtime/render/draw-list.ts`, `src/runtime/scene/world-scene.ts`, `tools/play-stage/art.ts`). Per `docs/maker/phase-1c4-slice-plan.md` line 61 and `docs/maker/master-plan-2026-12-23.md` lines 33–38, **LOCKED gated phone rows are required before merge sign-off** (the A2-1k gate cannot replace them):

- **Orientation:** Portrait only.
- **Gated devices:**
  1. **Samsung Galaxy S21 Ultra — Chrome** (**GATED**)
  2. **Red Magic 9 Pro — Game Space stock Browser (Android WebView)** (**GATED**)
  3. **Red Magic 9 Pro — Chrome** (report-only)
- **Thresholds (both gated rows):**
  - `p95 ≤ 8.3 ms`
  - `dropped ≤ 1%`
  - `probe p50 ≤ 2.0 ms`
  - Setup frames (excluding context init and the first graded frame) `≤ 8.0 ms`
  - At most **1 rerun** per device.
- **Map:** a test map with characters walking (`tests/fixtures/w-2/walk-map.json`, which uses W-1's synthetic clips fixture).

### 3a. How the CEO gets the page (proposed W2-R7: companion step W-2t)

**Checked on base `4d841e1f`:** the play page `tools/play-stage/page.ts` reads only `?frame=`, `?ctr=`, `?companion=`, `?readonly=` and `?preset=`; it has no map query and no timing readout. The phone trial page used by earlier phone-gated slices (`node tools/f3c-b-trial/build.ts <out> <head>`, published at gh-pages `f3c-b/` and `f4b/`) prints the timing table (frame p95, dropped, probe p50, setup frames), but its build always packages the demo project `data/templates/demo.tileproj`, and `trial.ts` reads only `seatlate`, `cap`, `cell`, `kx`, `look` and `hold`. So **no URL on gh-pages today loads `tests/fixtures/w-2/walk-map.json`**.

**Choice:** a separate stacked trial step, **W-2t** (not built here). A map-select query inside W-2 was rejected: it would need the trial build to package a test-only map and W-1's synthetic clip recipe, the page to bake that recipe into a packed atlas, and a driver to make the units walk. That is far more than a few lines, would push W-2 toward the 400 cap (W-2 is 364 counted lines), and would touch the play-stage load path beyond W-2's change.

**W-2t plan (required companion step, stacked on W-2's builder head):**
1. New folder `tools/w-2-trial/` with a build script modelled on `tools/f3c-b-trial/build.ts`: it builds the play page as a dev build, loads the trial timing script before the page, and packages a small project made from `tests/fixtures/w-2/walk-map.json` plus `tests/fixtures/w-1a/synthetic-clips.json` (referenced, not copied; PPL-R14). It writes `trial.json` naming the commit and file sums.
2. The page bakes the synthetic clip recipe into a packed atlas through W-1's atlas cache and draws it through W-2's packed-frame path, so the rows measure W-2's own frame path.
3. The units on the map walk between tiles in all four directions in a loop on the one shared clock, so every timed row has characters walking. No per-sprite timers (Law 19).
4. The timing table reuses the F3c-b2t readout and prints, per row: frames, frame p95, dropped (count and %), probe p50, and the setup frames (excluding context init and the first graded frame), plus the browser label (`Chrome` or `Android WebView`).
5. A served check on the built folder confirms the walking units are drawn from packed frames before publishing.
6. Nothing in `src/**` changes in W-2t. W-2t is tools and tests only.
7. **Publishing:** CoS builds the W-2t page from W-2t's builder head and publishes it at gh-pages `w-2/` **only after the CEO's typed OK**. Nobody publishes without that OK.
8. Size: target ≤350, hard cap 400 counted lines, as always.
9. **Pixel checks (QA condition):** W-2t must NOT use `"fullBleed": false` in any `kit-presend --pixels` or pixel-proof config. That setting was accepted only for this kit's padded probe screenshots. W-2t's served check and screenshots are judged full-bleed.

Until W-2t is built, reviewed and published, the phone rows cannot be run, and **the W-2 merge waits**.

### 3b. Phone-run checklist for the CEO (plain words)

Only after the W-2t page is published (which needs your typed OK):

1. **Hold the phone upright (portrait).** Keep it upright for the whole run.
2. **Samsung Galaxy S21 Ultra — open Chrome** (this row is gated). Open: `https://g-tileengine.github.io/tileengine/w-2/`
3. **Red Magic 9 Pro — open the stock Browser through Game Space** (Android WebView; this row is gated). Open the same address: `https://g-tileengine.github.io/tileengine/w-2/`
4. **Red Magic 9 Pro — Chrome** (report-only, not a gate). Open the same address.
5. Wait for the table to appear. Check the header names the browser you used. Take a screenshot of the whole table.
6. **Read these four numbers off each row:**
   - **frame p95** — must be **≤ 8.3 ms**
   - **dropped** — must be **≤ 1%**
   - **probe p50** — must be **≤ 2.0 ms**
   - **setup frames** (excluding context init and the first graded frame) — must be **≤ 8.0 ms**
7. **Rerun:** if a gated row fails, you may rerun that same page on the same phone and browser **once** (at most 1 rerun). Keep both screenshots.
8. **Paste back:** for each phone and browser, the screenshot(s) of the table, and say which phone and which browser it was. If a table never appears, screenshot the page and reload once.
9. **The merge of W-2 waits on both gated rows passing:** S21 Ultra Chrome, and Red Magic 9 Pro Game Space stock Browser. QA's OK on the code is not enough on its own. Red Magic Chrome numbers are recorded but do not gate.

## 4. Permanent Pins (Must Stay Untouched)

All 7 permanent pins remain untouched (`git diff` empty on each):
1. `tools/art-bake/body.ts`
2. `src/types/core-types.ts`
3. `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`
4. `.dependency-cruiser.cjs`
5. `package.json`
6. `package-lock.json`
7. `scripts/check-law.sh`

The builder also leaves every `docs/**` file unchanged (builders never edit docs); the checklist wording patch and tick in the docs folder are applied by Chief Of Staff, not by the builder.

---

## 5. Done Means & Gates

- `./node_modules/.bin/tsc --noEmit` exit 0
- `./node_modules/.bin/tsc -p tools/tsconfig.json --noEmit` exit 0
- `./node_modules/.bin/depcruise --config .dependency-cruiser.cjs src tools` exit 0 (0 violations)
- `node scripts/check-diff.ts` exit 0 (0 findings, Rule 8 & Law 12 clean)
- `bash scripts/check-law.sh` and `bash scripts/check-state.sh` exit 0
- `bash scripts/step-size.sh origin/main` `<= 400` (reference is 364 counted lines under G7, over the 350 target, under the 400 hard cap)
- `npm run green` exit 0 with `tests/FLOOR = 1852`
- `b2s` smoke: 37 ok, check 11 at 0 resizes
- `f4b1` smoke: 14 ok
- A2-1k gate: demo-map bakes byte-identical (the demo project's recipe objects from `objectsWithRecipes` on `data/templates/demo.tileproj`), recipe bakes, lint and Roll 4 output byte-identical over `data/recipes/`, `data/templates/demo.tileproj/recipes/` and the BG-1a fixtures, b2s 37 ok with check 11 at 0 resizes, f4b1 14 ok. These are run base vs trial and compared; the A2-1k gate cannot replace the phone rows.
- Visual evidence at `390x844` and `360x800`: decoded-pixel parity `0 diffPx` (normal + `reduceMotion`), DOM bounding boxes verified, screenshots attached
- LOCKED gated phone rows (Section 3) completed by CEO on S21 Ultra Chrome and Red Magic 9 Pro Game Space stock Browser WebView, on the W-2t trial page (§3a, §3b)

### Out of Scope
- No Maker editor UI, no Sprite Studio / Sketchbook UI changes
- No FO-4 sway (removed from W-2 by CoS ruling `ask-m5ucks`)
- No QTE, no combat rules / HP / mana / card cost in core or sim
- No Arbiter or other ported character recipes copied into fixtures (PPL-R14)
- No project-format schema changes
- No new notice code. Reporting a missing move-clip override is deferred until DSK files a code along with the per-character move-clip data, probably with P-6 or MO-1 (W2-R6)
- The phone trial page itself (companion step W-2t, §3a) is not part of W-2

---

## 6. Files Table (Base `4d841e1f` -> Trial `2a397c5c`)

| File | Base Blob SHA | Trial Blob SHA |
|---|---|---|
| `src/runtime/render/draw-list.ts` | `10b97900e9afc816c7b44bb3980772cb22e5bfec` | `8180c8919f2a3d2514fbfc9af0a8c734672aabc6` |
| `src/runtime/render/frames.ts` | `e10dced0258c528a926274780816a6e0058e1359` | `37bb698b475e4127dfa09ceaaf1cfa01ce8ea752` |
| `src/runtime/render/index.ts` | `4cfa8885f7b485d7e766864aa84157feda4f534a` | `5de2e553bfe9db2e4f5c13e7f827e4be100e4c9a` |
| `src/runtime/render/types.ts` | `797d52a46a436dcf35169d1ba490639ceddc1095` | `49ac9888b61e31f0786fe28a826001fe91bcf0d4` |
| `src/runtime/scene/world-scene.ts` | `95682de3c13c68af43e1e3bcf6ff73856bc60451` | `d688aa7a8b553c3bebc816f06a03913908e39376` |
| `tests/FLOOR` | `e1d33be0896707f159a1aff1381ff6ee6964f204` | `881d98605260cb4f56d790d9febddd7f2a09057a` |
| `tests/fixtures/w-2/walk-map.json` | `(new)` | `335f5980e1ea78665173e842d15d4ede51e9946e` |
| `tests/runtime/w-2-clip-playback.test.ts` | `(new)` | `722fd1be7bec71747a6f8975d1326d3a9b5f6b1f` |
| `tools/play-stage/art.ts` | `2164b02d864e4a05055f2f96d35ffac9224cb354` | `043c61115668d176a617aec6f463f712cd01c374` |

---

## 7. Reference Diff (Byte-Identical to `w-2-reference.diff`)

```diff
diff --git a/src/runtime/render/draw-list.ts b/src/runtime/render/draw-list.ts
index 10b9790..8180c89 100644
--- a/src/runtime/render/draw-list.ts
+++ b/src/runtime/render/draw-list.ts
@@ -1,5 +1,6 @@
+const ZERO = 0, DEFAULT_OP = "normal" as const;
 import { toDevice } from "./camera.ts";
-import { footAt, frameAt, hash32, instanceOffset } from "./frames.ts";
+import { clipOffsetAt, footAt, frameAt, frameStepAt, hash32, instanceOffset } from "./frames.ts";
 import { FX_BUDGET } from "./fx-particles.ts";
 import { lookBox, lookId, rgbOf } from "./fx-look.ts";
 import { motionAt } from "./motion.ts";
@@ -20,7 +21,20 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
   const viewX0 = Math.floor(cam.devX / fit.s), viewY0 = Math.floor(cam.devY / fit.s), viewX1 = viewX0 + fit.artW + 1, viewY1 = viewY0 + fit.artH + 1;
   const hit = (x: number, y: number, w: number, h: number): boolean => x + w > viewX0 && x < viewX1 && y + h > viewY0 && y < viewY1;
   const push = (band: DrawCmd["band"], sheet: Sheet, frameOf: () => { frame: number; nextMs: number }, x: number, y: number, op: DrawOp, flipX: boolean, pass = false, look?: string, scale?: number): void => {
-    const k = scale !== undefined && scale > 1 ? scale : 1, ax = anchorPx(sheet); let w = sheet.fw, h = sheet.fh, ox = 0, oy = 0;
+    const k = scale !== undefined && scale > 1 ? scale : 1, ax = anchorPx(sheet);
+    if (sheet.frames !== undefined && look === undefined) {
+      const fr = frameOf(), pf = sheet.frames[fr.frame];
+      if (pf === undefined) return;
+      const x0 = x + ax.x - (flipX ? pf.w - ax.x : ax.x) * k, y0 = y + ax.y - ax.y * k, dw = pf.w * k, dh = pf.h * k;
+      if (!hit(x0, y0, dw, dh)) return;
+      if (fr.nextMs < dueMs) {
+        dueMs = fr.nextMs;
+      }
+      const at = toDevice(x0, y0, cam, fit);
+      cmds.push({ band, sheet: sheet.id, op, flipX, sx: pf.x, sy: pf.y, sw: pf.w, sh: pf.h, dx: at.x, dy: at.y, dw: dw * fit.s, dh: dh * fit.s, ...(pass ? { selfLit: true } : {}) });
+      return;
+    }
+    let w = sheet.fw, h = sheet.fh, ox = 0, oy = 0;
     if (look !== undefined) { const box = lookBox(sheet.fw, sheet.fh, look); w = box.w; h = box.h; ox = box.ox; oy = box.oy; }
     const x0 = x + ax.x - (ax.x + ox) * k, y0 = y + ax.y - (ax.y + oy) * k, dw = w * k, dh = h * k; if (!hit(x0, y0, dw, dh)) return;
     const fr = frameOf(); if (fr.nextMs < dueMs) dueMs = fr.nextMs;
@@ -54,25 +68,28 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
   cells(scene.ground);
   const paint = (list: readonly Overlay[]): void => {
     for (const { o } of list.map((o, i) => ({ o, i })).sort((a, b) => BANDS.indexOf(a.o.band) - BANDS.indexOf(b.o.band) || a.i - b.i)) {
-      const start = o.startMs ?? 0;
+      const start = o.startMs ?? ZERO;
       if (tMs < start) { if (hit(o.x, o.y, o.sheet.fw, o.sheet.fh) && start < dueMs) dueMs = start; continue; }
       push(o.band, o.sheet, () => {
-        const fr = o.clip ? frameAt(o.clip, tMs - start, stepMs) : { frame: o.frame ?? 0, nextMs: Infinity };
+        const fr = o.clip ? frameAt(o.clip, tMs - start, stepMs) : { frame: o.frame ?? ZERO, nextMs: Infinity };
         return { frame: fr.frame, nextMs: o.clip !== undefined && fr.nextMs !== Infinity ? start + fr.nextMs : fr.nextMs };
       }, o.x, o.y, o.band === "glow" ? "add" : o.op ?? "normal", false, o.selfLit === true && (o.band === "fxAir" || o.band === "glow" || o.band === "flash"), o.look, o.scale);
     }
   };
   paint(scene.overlays.filter((o) => o.band === "fxGround"));
   specks("fxGround", false);
-  const order = scene.standing.map((st, i) => ({ st, i, foot: footAt(st.c, st.r, scene.tileW, scene.tileH, st.dx ?? 0, st.dy ?? 0) })).sort((a, b) => a.foot.y - b.foot.y || a.st.c - b.st.c || rank(a.st) - rank(b.st) || (a.st.z ?? 0) - (b.st.z ?? 0) || a.i - b.i);
+  const order = scene.standing.map((st, i) => ({ st, i, foot: footAt(st.c, st.r, scene.tileW, scene.tileH, st.dx ?? ZERO, st.dy ?? ZERO) })).sort((a, b) => a.foot.y - b.foot.y || a.st.c - b.st.c || rank(a.st) - rank(b.st) || (a.st.z ?? ZERO) - (b.st.z ?? ZERO) || a.i - b.i);
   const from = cmds.length;
   const stand: number[] = [];
   for (const { st, foot } of order) {
-    const mot = st.motion, sq = st.squash === true && st.sheet.fh > 2, sheet = sq ? { ...st.sheet, id: `${st.sheet.id}~sq${st.frame ?? 0}~${st.sheet.fw}x${st.sheet.fh}`, fw: st.sheet.fw + 2, fh: st.sheet.fh - 2, columns: 1 } : mot === undefined ? st.sheet : { ...st.sheet, id: `${st.sheet.id}~m0~${mot.key}`, columns: mot.n };
+    const mot = st.motion, sq = st.squash === true && st.sheet.fh > 2, sheet = sq ? { ...st.sheet, id: `${st.sheet.id}~sq${st.frame ?? ZERO}~${st.sheet.fw}x${st.sheet.fh}`, fw: st.sheet.fw + 2, fh: st.sheet.fh - 2, columns: 1 } : mot === undefined ? st.sheet : { ...st.sheet, id: `${st.sheet.id}~m0~${mot.key}`, columns: mot.n };
     const mark = anchorPx(sheet);
-    const off = instanceOffset(st.clip, stepMs, scene.mapSeed, st.key === undefined ? st.sheet.id : `${st.sheet.id}#${st.key}`, st.key === undefined ? st.c : 0, st.key === undefined ? st.r : 0) - (st.lagMs ?? 0);
+    const off = st.clipStartMs !== undefined ? ZERO : instanceOffset(st.clip, stepMs, scene.mapSeed, st.key === undefined ? st.sheet.id : `${st.sheet.id}#${st.key}`, st.key === undefined ? st.c : 0, st.key === undefined ? st.r : 0) - (st.lagMs ?? ZERO);
     const at = cmds.length;
-    push("base", sheet, () => (mot !== undefined ? motionAt(mot.parts, tMs, st.c * scene.tileW + (st.dx ?? 0), hash32(scene.mapSeed, st.sheet.id, st.c, st.r)) : st.clip ? frameAt(st.clip, tMs, stepMs, off) : { frame: st.frame ?? 0, nextMs: Infinity }), foot.x - mark.x + (st.ox ?? 0), foot.y - mark.y + (st.oy ?? 0), st.op ?? "normal", st.flipX === true, st.kind === "fxFront" && st.faceSwap !== true && st.sceneLit !== true, mot !== undefined ? undefined : st.look, st.scale);
+    const stepRes = mot === undefined && st.clip !== undefined ? frameStepAt(st.clip, st.clipStartMs !== undefined ? Math.max(0, tMs - st.clipStartMs) : tMs, stepMs, st.clipStartMs !== undefined ? 0 : off) : undefined;
+    const clipOff = stepRes !== undefined ? clipOffsetAt(st.clip, stepRes.step, st.flipX === true) : undefined;
+    const start = st.clipStartMs, stepDue = stepRes === undefined || start === undefined ? stepRes : { frame: stepRes.frame, nextMs: tMs < start ? start : Number.isFinite(stepRes.nextMs) ? start + stepRes.nextMs : Infinity };
+    push("base", sheet, () => (mot !== undefined ? motionAt(mot.parts, tMs, st.c * scene.tileW + (st.dx ?? ZERO), hash32(scene.mapSeed, st.sheet.id, st.c, st.r)) : stepDue !== undefined ? stepDue : { frame: st.frame ?? ZERO, nextMs: Infinity }), foot.x - mark.x + (st.ox ?? ZERO) + (clipOff?.[0] ?? ZERO), foot.y - mark.y + (st.oy ?? ZERO) + (clipOff?.[1] ?? ZERO), st.op ?? DEFAULT_OP, st.flipX === true, st.kind === "fxFront" && st.faceSwap !== true && st.sceneLit !== true, mot !== undefined ? undefined : st.look, st.scale);
     if (cmds.length > at && (st.kind === "object" || st.kind === "unit")) {
       stand.push(at);
     }
diff --git a/src/runtime/render/frames.ts b/src/runtime/render/frames.ts
index e10dced..37bb698 100644
--- a/src/runtime/render/frames.ts
+++ b/src/runtime/render/frames.ts
@@ -7,26 +7,26 @@ export const badMs = (ms: unknown): boolean => Array.isArray(ms) ? ms.some((v) =
 
 export function clipMs(clip: Clip, stepMs: number): number[] {
   const fps = typeof clip.fps === "number" && Number.isFinite(clip.fps) && clip.fps > 0 ? clip.fps : 8, ms = Array.isArray(clip.ms) && clip.ms.length > 0 && !badMs(clip.ms) ? clip.ms : null;
-  return clip.frames.map((_, i) => Math.max(1, px((ms === null ? 1000 / fps : ms[Math.min(i, ms.length - 1)] ?? 0) / stepMs)) * stepMs);
+  return clip.frames.map((_, i) => Math.max(1, px((ms === null ? 1000 / fps : ms[Math.min(i, ms.length - 1)] ?? ZERO) / stepMs)) * stepMs);
 }
 
 export function frameAt(clip: Clip | undefined, tMs: number, stepMs: number, offsetMs = 0): { frame: number; nextMs: number } {
   if (clip === undefined || clip.frames.length === 0) return { frame: 0, nextMs: Infinity };
   const ms = clipMs(clip, stepMs);
-  if (clip.frames.length === 1) return { frame: clip.frames[0] ?? 0, nextMs: Infinity };
+  if (clip.frames.length === 1) return { frame: clip.frames[0] ?? ZERO, nextMs: Infinity };
   const total = ms.reduce((sum, n) => sum + n, 0);
   let t = tMs + offsetMs;
   const loop = clip.loop !== false;
   if (loop) {
     t = ((t % total) + total) % total;
-  } else if (t >= total) return { frame: clip.frames[clip.frames.length - 1] ?? 0, nextMs: Infinity };
+  } else if (t >= total) return { frame: clip.frames[clip.frames.length - 1] ?? ZERO, nextMs: Infinity };
   let at = 0;
   for (let i = 0; i < ms.length; i += 1) {
-    const n = ms[i] ?? 0;
-    if (t < at + n) return { frame: clip.frames[i] ?? 0, nextMs: tMs + at + n - t };
+    const n = ms[i] ?? ZERO;
+    if (t < at + n) return { frame: clip.frames[i] ?? ZERO, nextMs: tMs + at + n - t };
     at += n;
   }
-  return { frame: clip.frames[ms.length - 1] ?? 0, nextMs: Infinity };
+  return { frame: clip.frames[ms.length - 1] ?? ZERO, nextMs: Infinity };
 }
 
 export function hash32(mapSeed: number, assetId: string, c: number, r: number): number {
@@ -49,3 +49,34 @@ export function instanceOffset(clip: Clip | undefined, stepMs: number, mapSeed:
 const isOffsetPair = (v: unknown): boolean => Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && Number.isSafeInteger(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]);
 export const badClipHitStop = (clip: Clip): boolean => Object.hasOwn(clip, "hitStop") && clip.hitStop !== undefined && clip.hitStop !== "freeze" && clip.hitStop !== "step";
 export const badClipOffsets = (clip: Clip): boolean => Object.hasOwn(clip, "offsets") && clip.offsets !== undefined && (!Array.isArray(clip.offsets) || clip.offsets.length !== clip.frames.length || !clip.offsets.every(isOffsetPair));
+export const DEFAULT_MOVE_CLIP = "walk_<direction>";
+const ZERO = 0;
+const ZERO_OFFSET: readonly [number, number] = Object.freeze([0, 0] as const);
+export function frameStepAt(clip: Clip | undefined, tMs: number, stepMs: number, offsetMs = 0): { readonly frame: number; readonly step: number; readonly nextMs: number; readonly ended: boolean } {
+  if (clip === undefined || clip.frames.length === 0) return { frame: 0, step: 0, nextMs: Infinity, ended: false };
+  const ms = clipMs(clip, stepMs);
+  if (clip.frames.length === 1) {
+    const total1 = ms[0] ?? ZERO;
+    const ends1 = clip.loop === false && tMs + offsetMs < total1;
+    return { frame: clip.frames[0] ?? ZERO, step: 0, nextMs: ends1 ? tMs + total1 - (tMs + offsetMs) : Infinity, ended: clip.loop === false && tMs + offsetMs >= total1 };
+  }
+  const total = ms.reduce((sum, n) => sum + n, 0);
+  let t = tMs + offsetMs;
+  const loop = clip.loop !== false;
+  if (loop) {
+    t = ((t % total) + total) % total;
+  } else if (t >= total) return { frame: clip.frames[clip.frames.length - 1] ?? ZERO, step: clip.frames.length - 1, nextMs: Infinity, ended: true };
+  let at = 0;
+  for (let i = 0; i < ms.length; i += 1) {
+    const n = ms[i] ?? ZERO;
+    if (t < at + n) return { frame: clip.frames[i] ?? ZERO, step: i, nextMs: tMs + at + n - t, ended: false };
+    at += n;
+  }
+  return { frame: clip.frames[ms.length - 1] ?? ZERO, step: ms.length - 1, nextMs: Infinity, ended: !loop };
+}
+export function clipOffsetAt(clip: Clip | undefined, step: number, flipX = false): readonly [number, number] {
+  if (clip === undefined || badClipOffsets(clip) || !Array.isArray(clip.offsets)) return ZERO_OFFSET;
+  const pair = clip.offsets[step] as readonly [number, number] | undefined;
+  if (pair === undefined) return ZERO_OFFSET;
+  return flipX ? [pair[0] === 0 ? 0 : -pair[0], pair[1]] : pair;
+}
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 4cfa888..5de2e55 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -1,7 +1,7 @@
-export { BANDS, type Anchor, type Backdrop, type Band, type Cam, type Clip, type DrawCmd, type DrawList, type DrawOp, type Fit, type FrameStamp, type Overlay, type RenderScene, type Renderer, type SceneDot, type Sheet, type Standing, type TileLayer, type TileMotion } from "./types.ts";
+export { BANDS, type Anchor, type Backdrop, type Band, type Cam, type Clip, type DrawCmd, type DrawList, type DrawOp, type Fit, type FrameStamp, type Overlay, type PackedFrame, type RenderScene, type Renderer, type SceneDot, type Sheet, type Standing, type TileLayer, type TileMotion } from "./types.ts";
 export { backingSize, fitView, scaleRange, snapScale } from "./fit.ts";
 export { clampCamera, easeCamera, px, snapCamera, toDevice } from "./camera.ts";
-export { badClipHitStop, badClipOffsets, badMs, clipMs, footAt, frameAt, hash32, instanceOffset } from "./frames.ts";
+export { badClipHitStop, badClipOffsets, badMs, clipMs, clipOffsetAt, DEFAULT_MOVE_CLIP, footAt, frameAt, frameStepAt, hash32, instanceOffset } from "./frames.ts";
 export { buildDrawList } from "./draw-list.ts";
 export { CHUNK, chunkId, chunkedList, isStatic } from "./chunk-plan.ts";
 export { needsDraw, present } from "./dirty.ts";
diff --git a/src/runtime/render/types.ts b/src/runtime/render/types.ts
index 797d52a..49ac988 100644
--- a/src/runtime/render/types.ts
+++ b/src/runtime/render/types.ts
@@ -4,8 +4,10 @@ import type { MotionPart } from "./motion.ts";
 export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly fps?: number; readonly ms?: readonly number[]; readonly loop?: boolean; readonly events?: unknown; readonly points?: unknown; readonly hitStop?: unknown; readonly offsets?: unknown };
 /** AssetMeta `anchor` (§6.2). Absent, or "auto" until slice 30 resolves it, means bottom-centre. */
 export type Anchor = { readonly x: number; readonly y: number; readonly units: "px" | "norm" } | "auto";
-/** A frame sheet: an asset id plus its grid. `fw`/`fh` are the frame (or tile) size in art px. */
-export type Sheet = { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number; readonly anchor?: Anchor };
+/** One packed atlas frame rect (project-format §6.2 `layout: "packed"`). */
+export type PackedFrame = { readonly name?: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+/** A frame sheet: an asset id plus its grid (or packed `frames[]`). `fw`/`fh` are the frame (or tile) size in art px. */
+export type Sheet = { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number; readonly anchor?: Anchor; readonly frames?: readonly PackedFrame[] };
 export type Fit = { readonly s: number; readonly devW: number; readonly devH: number; readonly artW: number; readonly artH: number; readonly padX: number; readonly padY: number; readonly tilesW: number; readonly tilesH: number };
 export type Cam = { readonly x: number; readonly y: number; readonly devX: number; readonly devY: number };
 /** Fixed bands, drawn in this order. `fxGround` sits on the ground; `flash` sits over the glow. "wash" holds the night wash and stage dim (slice 31). */
@@ -19,7 +21,7 @@ export type TileMotion = { readonly key: string; readonly n: number; readonly pa
 /** A tile layer. `anims` is `tileProps.anim` resolved to clips: tile index → clip. Tiles share one offsetMs. `motion` is the atlas plan per tile index. */
 export type TileLayer = { readonly sheet: Sheet; readonly tiles: readonly (number | null)[]; readonly anims?: Readonly<Record<number, Clip>>; readonly motion?: Readonly<Record<number, TileMotion>> };
 /** A unit, prop, or effect anchored on a unit. `ox`/`oy` move the drawing, never the sort. `flipX` comes from the clip fallback (slice 30, `noMirror`). */
-export type Standing = { readonly kind: "object" | "unit" | "fxBehind" | "fxFront"; readonly sheet: Sheet; readonly c: number; readonly r: number; readonly dx?: number; readonly dy?: number; readonly ox?: number; readonly oy?: number; readonly z?: number; readonly frame?: number; readonly clip?: Clip; readonly flipX?: boolean; readonly faceSwap?: boolean; readonly key?: string; readonly motion?: TileMotion; readonly squash?: boolean; readonly lagMs?: number; readonly sceneLit?: boolean; readonly look?: string; readonly scale?: number; readonly op?: DrawOp };
+export type Standing = { readonly kind: "object" | "unit" | "fxBehind" | "fxFront"; readonly sheet: Sheet; readonly c: number; readonly r: number; readonly dx?: number; readonly dy?: number; readonly ox?: number; readonly oy?: number; readonly z?: number; readonly frame?: number; readonly clip?: Clip; readonly clipStartMs?: number; readonly flipX?: boolean; readonly faceSwap?: boolean; readonly key?: string; readonly motion?: TileMotion; readonly squash?: boolean; readonly lagMs?: number; readonly sceneLit?: boolean; readonly look?: string; readonly scale?: number; readonly op?: DrawOp };
 /** Anything drawn above the world: wash, effect air, glow or UI. `x`/`y` are top-left in world art px. */
 export type Overlay = { readonly band: Exclude<Band, "base">; readonly sheet: Sheet; readonly x: number; readonly y: number; readonly frame?: number; readonly clip?: Clip; readonly startMs?: number; readonly op?: DrawOp; readonly selfLit?: boolean; readonly look?: string; readonly scale?: number };
 export type SceneDot = { readonly band: Exclude<Band, "base" | "ui">; readonly x: number; readonly y: number; readonly size: number; readonly colour: string; readonly alpha: number };
diff --git a/src/runtime/scene/world-scene.ts b/src/runtime/scene/world-scene.ts
index 95682de..d688aa7 100644
--- a/src/runtime/scene/world-scene.ts
+++ b/src/runtime/scene/world-scene.ts
@@ -1,9 +1,9 @@
 import type { Notice } from "../../core/notice.ts";
-import { SHADOW_ID, badClipHitStop, badClipOffsets, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, castChunks, type Caster, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
+import { SHADOW_ID, badClipHitStop, badClipOffsets, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, DEFAULT_MOVE_CLIP, FEEL, FX_PLAYER, frameAt, frameStart, frameStepAt, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, castChunks, type Caster, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
 
 export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
-export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string };
+export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string; readonly moveClip?: string; readonly actionStartMs?: number };
 export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number }; readonly nudge?: { readonly x: number; readonly y: number }; readonly frame?: number };
 export type SceneWorld = {
   readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number;
@@ -18,19 +18,34 @@ export type SceneLink = { scene(world: SceneWorld, at?: SceneClock): RenderScene
 const AT_REST = { dx: 0, dy: 0 };
 const NO_OBJECTS: readonly SceneObject[] = [], NO_OVERLAYS: readonly Overlay[] = [], NO_LIT: FxLit = { lights: [] }; // one shared empty set, so a clockless frame keeps the plan cache (Ruling 6)
 
-export function pickClip(asset: SceneAsset, action: string, facing: SceneUnit["facing"]): { readonly clip?: Clip; readonly frame?: number; readonly flipX: boolean } {
+export function pickClip(asset: SceneAsset, action: string, facing: SceneUnit["facing"], moveClip?: string): { readonly clip?: Clip; readonly frame?: number; readonly flipX: boolean } {
   const dir = facing === "N" ? "up" : facing === "E" ? "right" : facing === "W" ? "left" : "down", mirror = dir === "left" ? "right" : dir === "right" ? "left" : "", find = (name: string): Clip | undefined => asset.clips?.find((c) => c.name === name);
+  if (action === "move" && moveClip !== undefined && moveClip !== DEFAULT_MOVE_CLIP) {
+    const custom = find(moveClip);
+    if (custom !== undefined) return { clip: custom, flipX: dir === "left" && asset.noMirror !== true };
+    const idle = find("idle");
+    if (idle !== undefined) return { clip: idle, flipX: false };
+    return { frame: asset.clips?.[0]?.frames[0] ?? ZERO, flipX: false };
+  }
+  if (action === "move") {
+    const walk = find(`walk_${dir}`);
+    if (walk !== undefined) return { clip: walk, flipX: false };
+    if (mirror !== "" && asset.noMirror !== true) {
+      const walkFlip = find(`walk_${mirror}`);
+      if (walkFlip !== undefined) return { clip: walkFlip, flipX: true };
+    }
+  }
   for (const name of action === "die" ? ["die", "hit", "idle"] : action === "idle" ? ["idle"] : [action, "idle"]) {
-    const exact = find(`${name}-${dir}`) ?? (name === "move" ? find(dir) : undefined);
+    const exact = find(`${name}-${dir}`) ?? find(`${name}_${dir}`) ?? (name === "move" ? find(dir) : undefined);
     if (exact !== undefined) return { clip: exact, flipX: false };
-    if (mirror !== "" && asset.noMirror !== true) { const flip = find(`${name}-${mirror}`); if (flip !== undefined) return { clip: flip, flipX: true }; }
+    if (mirror !== "" && asset.noMirror !== true) { const flip = find(`${name}-${mirror}`) ?? find(`${name}_${mirror}`); if (flip !== undefined) return { clip: flip, flipX: true }; }
     for (const alt of [`${name}-down`, name, `${name}-left`, `${name}-right`, `${name}-up`]) { const hit = find(alt); if (hit !== undefined) return { clip: hit, flipX: false }; }
   }
-  return { frame: asset.clips?.[0]?.frames[0] ?? 0, flipX: false };
+  return { frame: asset.clips?.[0]?.frames[0] ?? ZERO, flipX: false };
 }
 const shown = (world: SceneWorld): SceneUnit[] => world.units.filter((u) => (u.alive || u.action === "die") && world.assets[u.sprite] !== undefined);
 const who = (id: string, sheet: string, tile?: number): string => { const base = tile === undefined ? id : `${id}#${tile}`; return sheet === id ? base : `${base} (sheet ${sheet})`; };
-const unitKey = (world: SceneWorld): string => JSON.stringify([world.cols, world.rows, world.tileW, world.tileH, world.mapSeed, shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)).map((u) => JSON.stringify([u.id, u.sprite, u.at.c, u.at.r, u.offset?.dx ?? null, u.offset?.dy ?? null, u.facing, u.action ?? null]))]);
+const unitKey = (world: SceneWorld): string => JSON.stringify([world.cols, world.rows, world.tileW, world.tileH, world.mapSeed, shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)).map((u) => JSON.stringify([u.id, u.sprite, u.at.c, u.at.r, u.offset?.dx ?? null, u.offset?.dy ?? null, u.facing, u.action ?? null, u.moveClip ?? null, u.actionStartMs ?? null]))]);
 
 function layersOf(world: SceneWorld, wm: WorldMotion, reduce: boolean): { ground: TileLayer[]; above: TileLayer[] } {
   const ground: TileLayer[] = [], above: TileLayer[] = [];
@@ -71,10 +86,27 @@ function placeObjects(list: Standing[], world: SceneWorld): Standing[] {
     return ox === 0 && oy === 0 ? st : { ...st, ...(ox === 0 ? {} : { ox }), ...(oy === 0 ? {} : { oy }) };
   });
 }
-function standings(world: SceneWorld, wm: WorldMotion, reduce: boolean): Standing[] {
+const DEFAULT_STEP_MS = 16, ZERO = 0, EMPTY = "", DEFAULT_ACT = "idle";
+function standings(world: SceneWorld, wm: WorldMotion, reduce: boolean, tMs?: number, stepMs = DEFAULT_STEP_MS): Standing[] {
   const out: Standing[] = [];
   for (const o of world.objects) { const asset = world.assets[o.assetId]; if (asset === undefined) continue; const chosen = reduce ? null : pickMotion(asset.motion, undefined, o.motion); const planned = chosen === null ? null : wm.plan(chosen, asset.styled === true ? world.style?.ramps : undefined, false /* EA 33i A/B ruling 2: objects never play a clip yet, so clips never block sway */, asset.sheet.fw, asset.sheet.fh, who(o.assetId, asset.sheet.id)); out.push({ kind: "object", sheet: asset.sheet, c: o.at.c, r: o.at.r, ...(o.z === undefined ? {} : { z: o.z }), ...(o.frame === undefined ? {} : { frame: o.frame }), ...(planned === null ? {} : { motion: planned }) }); }
-  for (const u of shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))) { const asset = world.assets[u.sprite]; if (asset === undefined) continue; const pick = pickClip(asset, u.action ?? "idle", u.facing); out.push({ kind: "unit", sheet: asset.sheet, c: u.at.c, r: u.at.r, key: u.id, ...(u.offset === null ? {} : { dx: u.offset.dx * world.tileW, dy: u.offset.dy * world.tileH }), ...(pick.clip === undefined ? {} : { clip: pick.clip }), ...(pick.frame === undefined ? {} : { frame: pick.frame }), ...(pick.flipX ? { flipX: true } : {}) }); }
+  for (const u of shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))) {
+    const asset = world.assets[u.sprite];
+    if (asset === undefined) continue;
+    if (reduce && asset.sheet.frames !== undefined && asset.clips !== undefined && asset.clips.length > 0) {
+      const idleFrame = asset.clips.find((c) => c.name === "idle")?.frames[0] ?? asset.clips[0]?.frames[0] ?? ZERO;
+      out.push({ kind: "unit", sheet: asset.sheet, c: u.at.c, r: u.at.r, key: u.id, ...(u.offset === null ? {} : { dx: u.offset.dx * world.tileW, dy: u.offset.dy * world.tileH }), frame: idleFrame });
+      continue;
+    }
+    let act = u.action ?? DEFAULT_ACT;
+    let pick = pickClip(asset, act, u.facing, u.moveClip);
+    if (act !== "idle" && act !== "move" && act !== "die" && u.actionStartMs !== undefined && tMs !== undefined && pick.clip !== undefined && pick.clip.loop === false && frameStepAt(pick.clip, Math.max(0, tMs - u.actionStartMs), stepMs).ended) {
+      act = u.offset !== null ? "move" : "idle";
+      pick = pickClip(asset, act, u.facing, u.moveClip);
+    }
+    const useStart = act !== "idle" && act !== "move" && u.actionStartMs !== undefined;
+    out.push({ kind: "unit", sheet: asset.sheet, c: u.at.c, r: u.at.r, key: u.id, ...(u.offset === null ? {} : { dx: u.offset.dx * world.tileW, dy: u.offset.dy * world.tileH }), ...(pick.clip === undefined ? {} : { clip: pick.clip }), ...(useStart ? { clipStartMs: u.actionStartMs } : {}), ...(pick.frame === undefined ? {} : { frame: pick.frame }), ...(pick.flipX ? { flipX: true } : {}) });
+  }
   return out;
 }
 type Lag = { clip: Clip; lag: number; from: number; ms: number };
@@ -196,7 +228,7 @@ export function createSceneLink(source?: FrameSource): SceneLink {
     notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id) ?? stamps.get(id)?.pixels ?? casts.get(id), get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
     scene(world, clock) {
       rampNow = world.style?.ramps;
-      const reduce = clock?.reduce === true, finite = clock !== undefined && Number.isFinite(clock.tMs), raw = placeObjects(standings(world, wm, reduce), world), base = finite && clock !== undefined ? applyFeel(lags, raw, world, clock) : raw;
+      const reduce = clock?.reduce === true, finite = clock !== undefined && Number.isFinite(clock.tMs), raw = placeObjects(standings(world, wm, reduce, finite && clock !== undefined ? clock.tMs : undefined, clock?.stepMs ?? DEFAULT_STEP_MS), world), base = finite && clock !== undefined ? applyFeel(lags, raw, world, clock) : raw;
       let fxStanding: Standing[] = [], fxOverlays: Overlay[] = [], fxDots: SceneDot[] = [];
       if (finite && clock !== undefined) {
         const grid = { tileW: world.tileW, tileH: world.tileH, stepMs: clock.stepMs, mapSeed: world.mapSeed, ...(clock.lite === undefined ? {} : { lite: clock.lite }), ...(reduce ? { reduce: true } : {}), ...(clock.reduceFlashes === true ? { flashes: true } : {}), ...(clock.shake === undefined ? {} : { shake: clock.shake }), ...(world.style?.ramps === undefined ? {} : { ramps: world.style.ramps }) };
@@ -210,8 +242,8 @@ export function createSceneLink(source?: FrameSource): SceneLink {
         for (const row of out.notes) push(row); last = clock.tMs;
       } else { fired = []; views = {}; shakeNow = { x: 0, y: 0 }; litNow = NO_LIT; due = Infinity; }
       const effects = world.effects, revN = typeof world.rev === "number" && Number.isFinite(world.rev) ? world.rev : undefined; if (revN !== undefined && revN !== seenRev) fxRev += 1; seenRev = revN; if (!(effects === fxList || (fxList !== undefined && effects !== undefined && effects.length === fxList.length && effects.every((e, i) => e === fxList?.[i])))) fxRev += 1; fxList = effects;
-      const fxKey = finite && clock !== undefined && (effects?.length ?? 0) > 0 ? `${poseMs(clock.tMs, clock.lite === true)}:${clock.stepMs}:${clock.lite === true}:${clock.reduceFlashes === true}:${fxRev}` : "";
-      const ukHit = unitMemo !== undefined && revN !== undefined && unitMemo.rev === revN && unitMemo.units === world.units && unitMemo.assets === world.assets && unitMemo.cols === world.cols && unitMemo.rows === world.rows && unitMemo.tileW === world.tileW && unitMemo.tileH === world.tileH && unitMemo.seed === world.mapSeed, uk = ukHit && unitMemo !== undefined ? unitMemo.key : unitKey(world); if (revN === undefined) unitMemo = undefined; else unitMemo = { rev: revN, units: world.units, assets: world.assets, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, key: uk }; const key = uk + fxKey + (reduce ? ":r" : ""), objects = world.objects.length === 0 ? NO_OBJECTS : world.objects, overlays = world.overlays.length === 0 ? NO_OVERLAYS : world.overlays, wake = Number.isFinite(due) ? due : undefined, cached = prev, stale = cached !== undefined && cached.scene.dueMs !== undefined && finite && cached.scene.dueMs <= (clock?.tMs ?? Infinity);
+      const fxKey = finite && clock !== undefined && (effects?.length ?? ZERO) > 0 ? `${poseMs(clock.tMs, clock.lite === true)}:${clock.stepMs}:${clock.lite === true}:${clock.reduceFlashes === true}:${fxRev}` : "";
+      const ukHit = unitMemo !== undefined && revN !== undefined && unitMemo.rev === revN && unitMemo.units === world.units && unitMemo.assets === world.assets && unitMemo.cols === world.cols && unitMemo.rows === world.rows && unitMemo.tileW === world.tileW && unitMemo.tileH === world.tileH && unitMemo.seed === world.mapSeed, uk = ukHit && unitMemo !== undefined ? unitMemo.key : unitKey(world); if (revN === undefined) unitMemo = undefined; else unitMemo = { rev: revN, units: world.units, assets: world.assets, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, key: uk }; const clipKey = raw.map((s) => (s.kind === "unit" ? s.clip?.name ?? EMPTY : "")).join(","), key = uk + fxKey + (reduce ? ":r" : "") + ":" + clipKey, objects = world.objects.length === 0 ? NO_OBJECTS : world.objects, overlays = world.overlays.length === 0 ? NO_OVERLAYS : world.overlays, wake = Number.isFinite(due) ? due : undefined, cached = prev, stale = cached !== undefined && cached.scene.dueMs !== undefined && finite && cached.scene.dueMs <= (clock?.tMs ?? Infinity);
       if (cached !== undefined && !stale && cached.scene.dueMs === wake && cached.assets === world.assets && cached.layers === world.layers && cached.objects === objects && cached.overlays === overlays && cached.key === key && cached.style === world.style && cached.water === world.waterTiles && cached.reduce === reduce) { take(); return see(cached.scene, world.seeThroughCanopy); }
       const reuse = cached !== undefined && cached.assets === world.assets && cached.layers === world.layers && cached.style === world.style && cached.reduce === reduce; if (!reuse) for (const [id, asset] of Object.entries(world.assets)) note(id, asset, asset.tileProps !== undefined || world.layers.some((l) => l.tileset === id));
       const built = reuse && cached !== undefined ? { ground: cached.scene.ground, above: cached.scene.above } : layersOf(world, wm, reduce);
diff --git a/tests/FLOOR b/tests/FLOOR
index e1d33be..881d986 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1847
+1852
diff --git a/tests/fixtures/w-2/walk-map.json b/tests/fixtures/w-2/walk-map.json
new file mode 100644
index 0000000..335f598
--- /dev/null
+++ b/tests/fixtures/w-2/walk-map.json
@@ -0,0 +1 @@
+{"kind":"map","formatVersion":5,"id":"w2_walk_test","name":"W-2 Walk Test","cols":6,"rows":4,"tile":{"w":32,"h":32},"recipeFixture":"tests/fixtures/w-1a/synthetic-clips.json","units":[{"id":"walker","unitId":"synth_walker","at":{"c":2,"r":2},"facing":"S"},{"id":"striker","unitId":"synth_walker","at":{"c":4,"r":2},"facing":"E"}]}
diff --git a/tests/runtime/w-2-clip-playback.test.ts b/tests/runtime/w-2-clip-playback.test.ts
new file mode 100644
index 0000000..722fd1b
--- /dev/null
+++ b/tests/runtime/w-2-clip-playback.test.ts
@@ -0,0 +1,189 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { bakeRecipe, createRecipeAtlasCache, RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES, type BakedAtlas } from "../../src/art/index.ts";
+import { createClock } from "../../src/core/clock/index.ts";
+import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
+import { buildDrawList, DEFAULT_MOVE_CLIP, fitView, frameStepAt } from "../../src/runtime/render/index.ts";
+import { createSceneLink, pickClip, type SceneAsset, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
+import { assetOf } from "../../tools/play-stage/art.ts";
+
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const ZERO = 0, TILE = 32, STEP_MS = 16, NO_CLIPS: readonly [] = [];
+const WALK_MAP_SHA = "3c1916fd0439075d348e288fc447b99d7bf6de5f0090d142e4d51c7f524cdd34";
+const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
+const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
+type Doc = Record<string, unknown>;
+
+function buildSyntheticClipsDoc(extraClips?: Readonly<Record<string, unknown>>): Doc {
+  const doc = JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc;
+  const clips = doc["clips"] as Record<string, Doc>, wd = clips["walk_down"] as Doc;
+  clips["walk_right"] = structuredClone(wd);
+  clips["walk_left"] = structuredClone(wd);
+  clips["walk_up"] = structuredClone(wd);
+  return extraClips === undefined ? doc : { ...doc, clips: { ...clips, ...extraClips } };
+}
+
+function bakeAsset(id: string, doc: Doc): { asset: SceneAsset; cache: ReturnType<typeof createRecipeAtlasCache>; atlas: BakedAtlas } {
+  const cache = createRecipeAtlasCache(), baked = cache.getOrBake(id + "@1", doc, undefined, ZERO, TILE);
+  assert.equal(baked.ok, true);
+  const atlas = (baked as { ok: true; atlas: BakedAtlas }).atlas;
+  const meta = { kind: "sprite", layout: "packed", anchor: { x: atlas.anchor[0], y: atlas.anchor[1], units: "px" }, frames: atlas.frames, clips: atlas.clips };
+  const asset = assetOf(meta, id, atlas.w, atlas.h, { w: TILE, h: TILE, from: "map" });
+  assert.notEqual(asset, null);
+  return { asset: asset as SceneAsset, cache, atlas };
+}
+
+const FIT = fitView(390, 844, 2, TILE, TILE), CAM = { x: ZERO, y: ZERO, devX: ZERO, devY: ZERO };
+
+test("W-2 walk_down/right/left/up, idle, mirrored offset negation, reduceMotion and determinism", () => {
+  assert.equal(sha(text("tests/fixtures/w-2/walk-map.json")), WALK_MAP_SHA);
+  assert.equal(DEFAULT_MOVE_CLIP, "walk_<direction>");
+  const { asset } = bakeAsset("walker", buildSyntheticClipsDoc());
+  assert.equal(pickClip(asset, "idle", "S").clip?.name, "idle");
+  assert.deepEqual(["S", "E", "W", "N"].map((f) => pickClip(asset, "move", f as "S" | "E" | "W" | "N").clip?.name), ["walk_down", "walk_right", "walk_left", "walk_up"]);
+  const noLeft: SceneAsset = { ...asset, clips: (asset.clips ?? NO_CLIPS).filter((c) => c.name !== "walk_left") };
+  const mir = pickClip(noLeft, "move", "W");
+  assert.deepEqual([mir.clip?.name, mir.flipX], ["walk_right", true]);
+  const world: SceneWorld = {
+    cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { walker: noLeft }, layers: [], objects: [], overlays: [],
+    units: [
+      { id: "u1", sprite: "walker", at: { c: 2, r: 2 }, offset: { dx: 0.25, dy: 0 }, facing: "E", alive: true, action: "move" },
+      { id: "u2", sprite: "walker", at: { c: 2, r: 2 }, offset: { dx: 0.25, dy: 0 }, facing: "W", alive: true, action: "move" },
+    ],
+  };
+  const link = createSceneLink();
+  const sA = link.scene(world, { tMs: 200, stepMs: STEP_MS }), sB = link.scene(world, { tMs: 200, stepMs: STEP_MS });
+  const dA = buildDrawList(sA, FIT, CAM, 200, STEP_MS), dB = buildDrawList(sB, FIT, CAM, 200, STEP_MS);
+  assert.deepEqual(dA, dB);
+  assert.equal(dA.cmds.length, 2);
+  assert.deepEqual(dA.cmds.map((c) => c.flipX), [false, true]);
+  assert.equal(dA.cmds[1]?.flipX, true);
+  const still: SceneWorld = { ...world, units: [{ id: "e", sprite: "walker", at: { c: 2, r: 2 }, offset: null, facing: "E", alive: true, action: "move" }, { id: "w", sprite: "walker", at: { c: 2, r: 2 }, offset: null, facing: "W", alive: true, action: "move" }] };
+  const mLink = createSceneLink(), dxAt = (tMs: number): readonly (number | undefined)[] => buildDrawList(mLink.scene(still, { tMs, stepMs: STEP_MS }), FIT, CAM, tMs, STEP_MS).cmds.map((c) => c.dx / FIT.s);
+  assert.deepEqual([dxAt(ZERO), dxAt(150)], [[62, 62], [63, 61]]);
+  assert.equal((dxAt(150)[1] ?? ZERO) - (dxAt(150)[0] ?? ZERO), -2);
+  const redScene = link.scene(world, { tMs: 200, stepMs: STEP_MS, reduce: true });
+  const redDraw = buildDrawList(redScene, FIT, CAM, 200, STEP_MS);
+  assert.deepEqual(redScene.standing.map((st) => [st.frame, st.clip]), [[0, undefined], [0, undefined]]);
+  assert.equal(redDraw.dueMs, Infinity);
+});
+
+test("W-2 action clip timing, offsets, return to walk/idle on end, and per-character moveClip override", () => {
+  const wd = (JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc)["clips"] as Record<string, Doc>;
+  const walkFrames = wd["walk_down"]?.["frames"] as Doc[];
+  const doc = buildSyntheticClipsDoc({
+    slash: { size: { w: 36, h: 28 }, foot: [18, 26], loop: false, hitStop: "step", frames: [{ ms: 90, offset: [-1, 0], ops: walkFrames[0]?.["ops"] }, { ms: 120, offset: [3, -1], ops: walkFrames[1]?.["ops"] }] },
+  });
+  const { asset } = bakeAsset("striker", doc);
+  const baseWorld: SceneWorld = {
+    cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { striker: asset }, layers: [], objects: [], overlays: [],
+    units: [{ id: "u1", sprite: "striker", at: { c: 2, r: 2 }, offset: null, facing: "S", alive: true, action: "slash", actionStartMs: 100 }],
+  };
+  const link = createSceneLink();
+  const s0 = link.scene(baseWorld, { tMs: 120, stepMs: STEP_MS }), s1 = link.scene(baseWorld, { tMs: 200, stepMs: STEP_MS }), sDoneIdle = link.scene(baseWorld, { tMs: 360, stepMs: STEP_MS });
+  const d0 = buildDrawList(s0, FIT, CAM, 120, STEP_MS), d1 = buildDrawList(s1, FIT, CAM, 200, STEP_MS);
+  assert.deepEqual([s0.standing[0]?.clip?.name, s1.standing[0]?.clip?.name, sDoneIdle.standing[0]?.clip?.name], ["slash", "slash", "idle"]);
+  assert.equal((d1.cmds[0]?.dx ?? ZERO) - (d0.cmds[0]?.dx ?? ZERO), 4 * FIT.s);
+  const dueWorld: SceneWorld = { ...baseWorld, units: [{ id: "u1", sprite: "striker", at: { c: 2, r: 2 }, offset: null, facing: "S", alive: true, action: "slash", actionStartMs: 500 }] };
+  const dueLink = createSceneLink(), dueAt = (tMs: number): number => buildDrawList(dueLink.scene(dueWorld, { tMs, stepMs: STEP_MS }), FIT, CAM, tMs, STEP_MS).dueMs;
+  assert.deepEqual([dueAt(400), dueAt(520), dueAt(600)], [500, 596, 724]);
+  const during = Array.from({ length: 224 }, (_, i) => 500 + i), dues = during.map(dueAt);
+  assert.equal(dues.every((d, i) => (d ?? ZERO) > (during[i] ?? ZERO) && d <= 724), true);
+  assert.equal(dueLink.scene(dueWorld, { tMs: 724, stepMs: STEP_MS }).standing[0]?.clip?.name, "idle");
+  const movingWorld: SceneWorld = { ...baseWorld, units: [{ id: "u1", sprite: "striker", at: { c: 2, r: 2 }, offset: { dx: 0.5, dy: 0 }, facing: "E", alive: true, action: "slash", actionStartMs: 100 }] };
+  assert.equal(link.scene(movingWorld, { tMs: 360, stepMs: STEP_MS }).standing[0]?.clip?.name, "walk_right");
+  const blitzWorld: SceneWorld = { ...baseWorld, units: [{ id: "arbiter", sprite: "striker", at: { c: 2, r: 2 }, offset: { dx: 0.5, dy: 0 }, facing: "E", alive: true, action: "move", moveClip: "blitz" }] };
+  const noticesBefore = link.notices.length, blitzScene = link.scene(blitzWorld, { tMs: 400, stepMs: STEP_MS }), idleScene = link.scene({ ...blitzWorld, units: [{ id: "arbiter", sprite: "striker", at: { c: 2, r: 2 }, offset: null, facing: "E", alive: true, action: "idle" }] }, { tMs: 400, stepMs: STEP_MS });
+  assert.deepEqual([blitzScene.standing[0]?.clip?.name, blitzScene.standing[0]?.frame], ["idle", idleScene.standing[0]?.frame]);
+  assert.notEqual(blitzScene.standing[0]?.clip?.name, "walk_right");
+  assert.equal(pickClip({ ...asset, clips: (asset.clips ?? NO_CLIPS).filter((c) => c.name !== "idle") }, "move", "E", "blitz").clip, undefined);
+  assert.equal(link.notices.length, noticesBefore);
+});
+
+test("W-2 Law 19 zero per-sprite timers, one shared rAF loop and cache within RECIPE_ATLAS_CACHE_MAX", () => {
+  const origTimeout = globalThis.setTimeout, origInterval = globalThis.setInterval;
+  let timers = ZERO, rafScheduled = ZERO, rafPending: ((ts: number) => void) | null = null;
+  globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
+    timers += 1;
+    return origTimeout(...args);
+  }) as typeof setTimeout;
+  globalThis.setInterval = ((...args: Parameters<typeof setInterval>) => {
+    timers += 1;
+    return origInterval(...args);
+  }) as typeof setInterval;
+  try {
+    const { asset, cache } = bakeAsset("walker", buildSyntheticClipsDoc());
+    const link = createSceneLink(), clock = createClock({ stepMs: STEP_MS });
+    const world: SceneWorld = { cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { walker: asset }, layers: [], objects: [], overlays: [], units: [{ id: "u1", sprite: "walker", at: { c: 2, r: 2 }, offset: { dx: 0.25, dy: 0 }, facing: "S", alive: true, action: "move" }] };
+    const noopCtx = {
+      imageSmoothingEnabled: false, fillStyle: "", globalAlpha: 1,
+      setTransform: () => undefined, fillRect: () => undefined, clearRect: () => undefined,
+      drawImage: () => undefined, save: () => undefined, restore: () => undefined, translate: () => undefined, scale: () => undefined, beginPath: () => undefined, rect: () => undefined, clip: () => undefined,
+    };
+    const makeCanvas = (): HostCanvas => ({ width: ZERO, height: ZERO, clientWidth: 390, clientHeight: 844, getContext: () => noopCtx as never });
+    const env: HostEnv = {
+      requestAnimationFrame: (cb) => {
+        rafScheduled += 1;
+        rafPending = cb;
+        return rafScheduled;
+      },
+      cancelAnimationFrame: () => {
+        rafPending = null;
+      },
+      devicePixelRatio: 2,
+      document: { visibilityState: "visible", addEventListener: () => undefined, removeEventListener: () => undefined, createElement: () => makeCanvas() },
+    };
+    const driver = createDriver({
+      env, canvas: makeCanvas(), clock, load: async () => ({}),
+      view: () => ({ scene: link.scene(world, { tMs: clock.now(), stepMs: STEP_MS }), x: ZERO, y: ZERO, s: 2 }),
+    });
+    driver.start();
+    for (let t = ZERO; t <= 480; t += 160) {
+      const cb = rafPending as ((ts: number) => void) | null;
+      rafPending = null;
+      cb?.(t);
+    }
+    driver.dispose();
+    assert.equal(timers, ZERO);
+    assert.equal(rafScheduled >= 1 && rafScheduled <= 6, true);
+    assert.equal(cache.stats().entries <= RECIPE_ATLAS_CACHE_MAX && cache.stats().bytes <= RECIPE_ATLAS_CACHE_MAX_BYTES, true);
+  } finally {
+    globalThis.setTimeout = origTimeout;
+    globalThis.setInterval = origInterval;
+  }
+});
+
+test("W-2 one-frame non-looping action clip schedules its end and returns to idle (MF-3)", () => {
+  const wd = (JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc)["clips"] as Record<string, Doc>;
+  const walkFrames = wd["walk_down"]?.["frames"] as Doc[];
+  assert.deepEqual(frameStepAt({ name: "jab", frames: [1], ms: [90], loop: false }, ZERO, STEP_MS, ZERO), { frame: 1, step: 0, nextMs: 96, ended: false });
+  assert.deepEqual([frameStepAt({ name: "jab", frames: [1], ms: [90], loop: false }, 96, STEP_MS, ZERO).ended, frameStepAt({ name: "idle", frames: [0], ms: [90] }, ZERO, STEP_MS, ZERO).nextMs], [true, Infinity]);
+  const { asset } = bakeAsset("jabber", buildSyntheticClipsDoc({ jab: { size: { w: 36, h: 28 }, foot: [18, 26], loop: false, frames: [{ ms: 90, ops: walkFrames[0]?.["ops"] }] } }));
+  const world: SceneWorld = { cols: 6, rows: 4, tileW: TILE, tileH: TILE, mapSeed: ZERO, assets: { jabber: asset }, layers: [], objects: [], overlays: [], units: [{ id: "u1", sprite: "jabber", at: { c: 2, r: 2 }, offset: null, facing: "S", alive: true, action: "jab", actionStartMs: 500 }] };
+  const link = createSceneLink(), at = (tMs: number): readonly [string | undefined, number] => [link.scene(world, { tMs, stepMs: STEP_MS }).standing[0]?.clip?.name, buildDrawList(link.scene(world, { tMs, stepMs: STEP_MS }), FIT, CAM, tMs, STEP_MS).dueMs];
+  assert.deepEqual([at(520), at(596)], [["jab", 596], ["idle", Infinity]]);
+});
+
+test("W-2 Law 10 read/bake/save and absence guarantee for legacy grid sprites", () => {
+  const oldRaw = text("data/recipes/moss-crate@1.json"), clipRaw = text("tests/fixtures/w-1a/synthetic-clips.json");
+  const oldDoc = JSON.parse(oldRaw) as Doc, clipDoc = JSON.parse(clipRaw) as Doc;
+  assert.equal(bakeRecipe(oldDoc, undefined, ZERO, TILE).ok, true);
+  assert.equal(createRecipeAtlasCache().getOrBake("c@1", clipDoc, undefined, ZERO, TILE).ok, true);
+  const mutated = JSON.parse(clipRaw) as Doc;
+  ((mutated["clips"] as Doc)["idle"] as Doc)["hitStop"] = "bogus";
+  ((mutated["clips"] as Doc)["idle"] as Doc)["extraUnknown"] = 7;
+  const savedMut = JSON.stringify(mutated);
+  assert.equal(createRecipeAtlasCache().getOrBake("m@1", mutated, undefined, ZERO, TILE).ok, false);
+  assert.equal(JSON.stringify(mutated), savedMut);
+  const gridAsset = assetOf({ kind: "sprite", frame: { w: 16, h: 16 }, clips: [{ name: "idle", frames: [0, 1], fps: 8 }] }, "legacy", 32, 16, { w: 16, h: 16, from: "map" });
+  assert.notEqual(gridAsset, null);
+  const link = createSceneLink();
+  const world: SceneWorld = { cols: 4, rows: 4, tileW: 16, tileH: 16, mapSeed: ZERO, assets: { legacy: gridAsset as SceneAsset }, layers: [], objects: [], overlays: [], units: [{ id: "g1", sprite: "legacy", at: { c: 1, r: 1 }, offset: null, facing: "S", alive: true }] };
+  const dl = buildDrawList(link.scene(world, { tMs: ZERO, stepMs: STEP_MS }), FIT, CAM, ZERO, STEP_MS);
+  assert.equal(dl.cmds.length, 1);
+  assert.deepEqual([dl.cmds[0]?.sx, dl.cmds[0]?.sy, dl.cmds[0]?.sw, dl.cmds[0]?.sh], [ZERO, ZERO, 16, 16]);
+});
diff --git a/tools/play-stage/art.ts b/tools/play-stage/art.ts
index 2164b02..043c611 100644
--- a/tools/play-stage/art.ts
+++ b/tools/play-stage/art.ts
@@ -1,7 +1,7 @@
 const NO_TILESET = "";
 import { objectAssets } from "./objects.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
-import type { Anchor, Clip } from "../../src/runtime/render/types.ts";
+import type { Anchor, Clip, PackedFrame } from "../../src/runtime/render/types.ts";
 import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
 import { readShadow } from "../../src/project/read/shadow.ts";
 import { TILE } from "./load.ts";
@@ -21,7 +21,7 @@ export function cellOf(manifest: unknown, map: unknown): Cell {
 }
 /** Map layers whose tileset is a picture; tiles must cover the grid. */
 export function layersOf(map: unknown): SceneLayer[] {
-  const doc = isObj(map) ? map : {}, n = (side(doc["cols"]) ?? 0) * (side(doc["rows"]) ?? 0);
+  const doc = isObj(map) ? map : {}, n = (side(doc["cols"]) ?? ZERO) * (side(doc["rows"]) ?? ZERO);
   return list(doc["layers"]).flatMap((l) => isObj(l) && typeof l["tileset"] === "string" && Array.isArray(l["tiles"]) && l["tiles"].length === n && l["tiles"].every((t) => t === null || index(t)) ? [{ tileset: l["tileset"], aboveUnits: l["aboveUnits"] === true, visible: l["visible"] !== false, tiles: l["tiles"] as (number | null)[] }] : []);
 }
 /** Tileset pictures the map's layers name and sprite pictures the units name, each once, sorted. */
@@ -43,16 +43,31 @@ function clipsOf(meta: Obj, frames: number): Clip[] {
     return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}), ...(points !== undefined ? { points } : {}), ...(events !== undefined ? { events } : {}), ...(hasHitStop ? { hitStop: c["hitStop"] } : {}), ...(hasOffsets ? { offsets: c["offsets"] } : {}) }];
   });
 }
-/** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing, a packed layout or a frame bigger than the picture. */
+/** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing or a frame bigger than the picture. A packed layout (W-2) reads its `frames[]` rects, and is null for a tileset, no frames, or a frame rect outside the picture. */
+const ZERO = 0;
 export function assetOf(meta: unknown, id: string, w: number, h: number, cell: Cell): SceneAsset | null {
   if (!isObj(meta)) return null;
   const tiled = meta["kind"] === "tileset", box = isObj(meta[tiled ? "tile" : "frame"]) ? (meta[tiled ? "tile" : "frame"] as Obj) : {}, grid = isObj(meta["grid"]) ? meta["grid"] : {};
-  const fw = side(box["w"]) ?? (tiled ? cell.w : w), fh = side(box["h"]) ?? (tiled ? fw : h), columns = side(grid["columns"]) ?? Math.floor(w / fw), rows = Math.floor(h / fh);
-  if ((grid["margin"] ?? 0) !== 0 || (grid["spacing"] ?? 0) !== 0 || meta["layout"] === "packed" || fw > w || fh > h || columns * fw > w) return null;
-  const clips = clipsOf(meta, columns * rows), props = Object.fromEntries(Object.entries(tiled && isObj(meta["tileProps"]) ? meta["tileProps"] : {}).flatMap(([k, p]) => (/^\d+$/.test(k) && isObj(p) && typeof p["anim"] === "string" ? [[k, { anim: p["anim"] }]] : []))), anchor = isObj(meta["anchor"]) ? meta["anchor"] : {}, units = anchor["units"];
+  let packedFrames: PackedFrame[] | undefined;
+  if (meta["layout"] === "packed") {
+    if (tiled || !Array.isArray(meta["frames"]) || meta["frames"].length === 0) return null;
+    const parsed: PackedFrame[] = [];
+    for (const f of meta["frames"]) {
+      if (!isObj(f) || !index(f["x"]) || !index(f["y"])) return null;
+      const pw = side(f["w"]), ph = side(f["h"]);
+      if (pw === undefined || ph === undefined || f["x"] + pw > w || f["y"] + ph > h) return null;
+      parsed.push({ ...(typeof f["name"] === "string" ? { name: f["name"] } : {}), x: f["x"], y: f["y"], w: pw, h: ph });
+    }
+    packedFrames = parsed;
+  }
+  const fw = packedFrames !== undefined ? (packedFrames[0]?.w ?? w) : (side(box["w"]) ?? (tiled ? cell.w : w));
+  const fh = packedFrames !== undefined ? (packedFrames[0]?.h ?? h) : (side(box["h"]) ?? (tiled ? fw : h));
+  const columns = packedFrames !== undefined ? packedFrames.length : (side(grid["columns"]) ?? Math.floor(w / fw)), rows = packedFrames !== undefined ? 1 : Math.floor(h / fh);
+  if (packedFrames === undefined && ((grid["margin"] ?? ZERO) !== 0 || (grid["spacing"] ?? ZERO) !== 0 || fw > w || fh > h || columns * fw > w)) return null;
+  const clips = clipsOf(meta, packedFrames !== undefined ? packedFrames.length : columns * rows), props = Object.fromEntries(Object.entries(tiled && isObj(meta["tileProps"]) ? meta["tileProps"] : {}).flatMap(([k, p]) => (/^\d+$/.test(k) && isObj(p) && typeof p["anim"] === "string" ? [[k, { anim: p["anim"] }]] : []))), anchor = isObj(meta["anchor"]) ? meta["anchor"] : {}, units = anchor["units"];
   const at: { readonly anchor: Anchor } | Record<string, never> = !tiled && typeof anchor["x"] === "number" && typeof anchor["y"] === "number" && (units === "px" || units === "norm") ? { anchor: { x: anchor["x"], y: anchor["y"], units } } : {};
   const shadow = readShadow(meta).shapes;
-  return { sheet: { id, columns, fw, fh, ...at }, ...(shadow.length > 0 ? { shadow } : {}), ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
+  return { sheet: { id, columns, fw, fh, ...at, ...(packedFrames === undefined ? {} : { frames: packedFrames }) }, ...(shadow.length > 0 ? { shadow } : {}), ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
 }
 /** Today's TILE-px placeholder art, nearest-neighbour to the cell (frame by frame, as frames are TILE wide). Same pixels at TILE. */
 export function sized(get: (id: string) => Pixels | undefined, cell: Cell): (id: string) => Pixels | undefined {
```
