# QA kit review: Step M1-1b r1 (Part 1, Step M1-1b, Maker camera and Recentre pill), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: HOLD

The kit files, paste, reference diff, tree, size and every automated gate reproduce. In real headless Chrome the pan, tap-vs-drag guard, persistent stage DOM, Studio Sheet restore, Recentre and stage-switch reset all work. But live Chrome shows three camera-geometry failures against Done means:

1. **Padding offset.** `.body` has `padding: 16px 16px calc(20px + env(safe-area-inset-bottom))`, so the mounted `.grid` starts 16 px right and 16 px below the `.body.stage` border box. The camera treats the border box as the view: `applyCamera` and `stageView` use `clientWidth`/`clientHeight`, and pinch and wheel use `clientX/Y - body.getBoundingClientRect().left/top`. So the small demo map is not centred, zoom does not keep the point under the finger or pointer fixed, and the far edges of a large map cannot be brought fully into view.
2. **Map resize keeps a stale camera.** The camera key is project/stage only. After a resize on the same stage the old camera is reused without re-clamping: 6x9 to 24x24 keeps `translate3d(51px, 134px, 0) scale(1)` (scale 1 instead of about 14 tiles across, with a blank strip on the left); 24x24 zoomed and panned, then back to 6x9, leaves the small map cut off at the top-left and not centred.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | kit folder 755; step-m1-1b.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1b.md OK, paste-chatA.txt OK |
| step-m1-1b.md | sha256 `19e703b2afac545e864e8a8f30d3b82f66781a2e735b186198786c25cba81dd8`, 426 lines |
| paste-chatA.txt | sha256 `6b7f943b876e6e98053e8dea6ab05b5ea611e095b104600e0bfc6c47616ecc92`, 10 lines |
| SHA256SUMS | sha256 `ad5559735116096eeeaae502f038f6e4e518e999625e6ad273f1766f9e0fd03b` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1a2 and M1-1a r2 ChatA pastes.
- L3 go-line names M1-1b, the pure shell camera, about 13-16 tiles across, small maps centred, pan past the tap threshold, pinch and wheel, the CSS transform on the mounted .grid, Studio Sheet Back to Stage, reset on stage or project switch and Recentre, the Maker Recentre pill and the Play HUD Recentre fix, 5 tests and FLOOR 1458 to 1463.
- L4 is the standard `Environment: export TMPDIR=/tmp` line.
- L5: guide sha256 19e703b2... matches, "426 lines" matches, no placeholder; EA trial commit 9203c729, tree 6715f17f.
- L6 Base: f8399c2c, or a docs-only later main, or the M1-1b kit commit. L8 lists the 8 files of the Files table. L9 branch `step/m1-1b-r1-chatA`, hand-back under handback/step-m1-1b/r1/. L10 Checks: 1463/0, FLOOR 1463, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Box paths: box-paths PASS on the kit files. Raw grep finds only `/tmp` in the L4 environment line.

## 3. origin/main and reference diff

- At review start origin/main was `f8399c2c97450e2bdae8414dce71eb1c02fe6018`. During the review it moved to `e84a8b516de2012c0e889b97b4b9a9b6a61a9296`, a docs-only child that adds the 3 M1-1a2 QA docs. gh-pages is 081c9b94.
- Reference diff extracted from guide lines 57 to 414, sha256 1610d90d... `git apply --check` passes on f8399c2c and on e84a8b51.
- On f8399c2c the applied tree is `6715f17f36b2974e899ee6770e25539693ca9138`, as claimed. On e84a8b51 git status shows exactly the 8 files and the code diff is identical.
- All blobs match the Files table: FLOOR e9bae3d, m1-1b test d7c6f89, app.css 94a1ac6, camera d46cc04, home 66fcfb9, stage 9a448fc, studio 317ebb4, hud 5fb8812.
- `bash scripts/step-size.sh f8399c2c`: 242 changed lines (+237 -5), under the 400 cap.

## 4. Gates on the trial applied to f8399c2c (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1463 tests, 1463 pass, 0 fail; check:floor OK (1463, floor 1463) |
| root tsc / typecheck:tools | exit 0 / exit 0 |
| eslint | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1463/1463 pass, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b tests | 7/7, 11/11, 4/4, 5/5 |
| box-paths | PASS; added lines contain no box path |
| b2s smoke | Google Chrome, ports 19241, 19242, 19243: each 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0; check 4 HUD ungraded at 390 and 360: 0 px differ outside the board. b2s SHA256SUMS 4/4 OK |

## 5. Code audit

- **camera.ts:** pure math for `defaultCamera`, `clampCamera`, `panBy`, `zoomAt`, `recentreCamera`, `isDrag`, `cameraCss`. Law 12: named defaults (`NO_COLS`, `NO_KEY`). Law 13: one `cam` slot plus its owner key; the touch map holds only active pointers. No rAF, timer or clock added (Build Law one clock kept). But the math assumes the grid's untransformed origin is the view's top-left and the view is `clientWidth` x `clientHeight`; neither holds with the body's padding.
- **home.ts:** `applyCamera` runs after every Stage paint and only writes the grid's transform. Pointer listeners are on the document and act only when the pointer starts inside `.body.stage` on the Stage screen; the wheel listener is on `#app`, which is never replaced. One pointer pans from 12 px; the existing clean-tap guard (`CLEAN_TAP_PX` 12) drops the cell click after such a move. Two pointers pinch around the midpoint and pan with the midpoint. `s:recentre` is handled before the gate and calls `dropCamera()` and `paint()`.
- **stage.ts:** adds the Recentre pill and a no-op `s:recentre` in `stageClick`. **studio.ts:** snapshot gains optional `cam`, restored by `studioBack` on the same stage. **hud.ts:** `#recentre` is `min-width:48px;height:48px;width:max-content;padding:0 12px;white-space:nowrap`.
- **Tests** check the math in isolation and source strings; they do not model the body padding or a map resize, which is why the live failures were not caught.

## 6. Live Chrome (built Maker, headless Google Chrome, touch, demo project) at 390x844 and 360x800

| Check | 390x844 | 360x800 |
|---|---|---|
| Recentre pill | 98.7x44 px, right edge 378, label not clipped, no horizontal overflow | 98.7x44 px, right edge 348, not clipped, no overflow |
| Small demo 6x9 default | `translate3d(51px, 134px, 0) scale(1)`; grid margins left 67 / right 35, top 150 / bottom 118: **off-centre by 16 px right and 16 px down** | `translate3d(36px, 112px, 0) scale(1)`; margins left 52 / right 20, top 128 / bottom 96: **off-centre by 16 px** |
| Small map drag | stays put (centred axis) | stays put |
| 24x24 after resize, same stage | keeps `translate3d(51px, 134px, 0) scale(1)`: **not the default framing**, blank strip on the left | keeps `translate3d(36px, 112px, 0) scale(1)`: same |
| 24x24 after Recentre | `translate3d(0px, 15.71px, 0) scale(0.5804)`, 14.00 tiles across | scale 0.5357, 14.00 tiles across |
| One-finger drag past 12 px, Paint with water picked | grid pans, 0 `#app` writes, `#app` and `.grid` same nodes, no tile changed | same |
| Tap and jitter tap under 12 px while panned | cell painted floor to water, 0 writes, `#app` and `.grid` kept, camera kept | same |
| Wheel zoom in and back | scale changes and returns, 0 writes, grid kept; anchor drift about 3.0 px | about 3.0 px |
| Two-finger pinch out | scale changes, 0 writes, grid kept, no tile changed; **anchor drift 15.7 px** (s 1.18 to 2) | **drift 17.1 px** |
| Pinch anchor drift law | measured drift equals 16 x sqrt(2) x (k - 1) px for zoom factor k | same |
| Two-finger pan | moves the grid, scale kept, no tile changed | - |
| Tool change while panned | camera kept | camera kept |
| Studio Sheet (Knight) then Back to Stage | camera kept exactly (pan and zoom) | camera kept exactly |
| Stage switch (add Stage 2, back to Demo stage) | new stage gets its default; returning to the 24x24 stage gives its default framing | same |
| Recentre pill | resets to default | resets |
| 24x24 shrunk to 6x9 after zoom and pan | keeps `x -79.12, y -106.64, s 0.81`: **small map cut off at top-left, not centred** | - |
| Pan to far edges on 24x24 at s 2 | top-left edge stops at the 16 px padding; bottom-right edge ends 16 px past the body (grid right 406 vs body 390, bottom 791 vs 775), so the last 16 px stay hidden | grid right 376 vs 360, bottom 747 vs 731: same |
| Play / Test HUD #recentre | 88.9x48 px, label not clipped, inside viewport, no overflow | 88.9x48 px, not clipped, no overflow |
| Page and console errors | none | none |

The HUD Recentre measured 88.9 px wide, not the 78 px in the guide; it does not clip and is within bounds, so this is only a note.

## 7. Blockers and repro

**B1. Camera view ignores the stage body padding.** Repro at 390x844 (same at 360x800):
1. New project, Demo, create. Read `.grid` rect: left 67, right 355 in a 390 px body, margins 67 and 35. Expected equal margins.
2. Resize the map to 24x24, tap Recentre, zoom in with the wheel so the map is larger than the view, then pinch out around a midpoint. The map point under the midpoint moves by about 16 x sqrt(2) x (k - 1) px.
3. Pan to the bottom-right end. The grid's right and bottom edges stop 16 px outside the body, so the outer edge of the map cannot be seen.
Cause: view size is `clientWidth`/`clientHeight` and pointer positions are relative to the border box, while the grid is laid out inside 16 px (top) and 16 px (left) padding, with 20 px bottom padding.

**B2. Map resize keeps a stale, unclamped camera.** Repro at 390x844:
1. New project, Demo (6x9). Camera `translate3d(51px, 134px, 0) scale(1)`.
2. Game menu, Stages & maps, map menu, Resize, 24 x 24, Apply, close. Camera is still `translate3d(51px, 134px, 0) scale(1)`. Expected the default large-map framing (about 14 tiles across) or at least a clamped camera.
3. Tap Recentre, zoom in and pan, then resize back to 6 x 9. The small map stays at the old pan and zoom, cut off at the top-left. Expected a centred small map.
Cause: `cameraFor` returns the stored camera whenever the project/stage key is unchanged, and never re-clamps it for a new map size or view size.

## 8. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal f8399c2c.

## Notes (not blocking)

1. Play HUD Recentre is 88.9x48 px, not the guide's 78x48; no clipping.
2. A viewport size change (for example rotation to landscape) also keeps the old camera until the next gesture re-clamps it; same root cause as B2.
3. After a pinch, the remaining finger does not pan until it is lifted. Minor.
4. The "Changed / Undo" toast overlaps the Recentre pill's area while shown, but the pill stays on top and tappable.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; check paste L1, L2, L4, L5 and branch; box-paths and raw grep on the kit.
2. Fresh anonymous clone; read origin/main.
3. Extract guide lines 57 to 414; git apply --check and apply on f8399c2c; write the tree; compare blobs with the Files table; bash scripts/step-size.sh f8399c2c; repeat apply on e84a8b51.
4. npm ci; npm run green; Checks r1, M1-1a, M1-1a2 and M1-1b tests; npm test with TMPDIR at a fresh empty folder, then count entries.
5. b2s smoke three times on ports 19241-19243 with the full Chrome path; pins and do-not-touch trees.
6. Build the Maker site with tools/maker/build.ts, serve on 19251, and in headless Chrome with touch at 390x844 and 360x800 run the checks in section 6, using CDP touch events for drag and pinch and reading the grid's computed transform and bounding rects.
