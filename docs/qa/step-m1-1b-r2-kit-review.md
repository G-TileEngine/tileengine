# QA kit review: Step M1-1b r2 kit (Part 1, Step M1-1b, Maker camera and Recentre pill), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and the staged kits were not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

Both r1 blockers are fixed in real headless Chrome at 390x844 and 360x800. The stage body has no padding, so the small demo map is centred exactly, wheel and pinch keep the point under the pointer or midpoint fixed (0 px drift), and a pan to the far edge stops flush with the stage body. A map resize now re-fits the camera: 6x9 to 24x24 gives the 14-tile framing, and a panned and zoomed 24x24 shrunk to 6x9 gives the centred small map. The kit, paste, reference diff, tree, size and every gate reproduce, and the M1-1a2 persistent stage DOM, Studio Sheet restore and Recentre still work.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | r2 kit folder 755; step-m1-1b.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1b.md OK, paste-chatA.txt OK |
| step-m1-1b.md | sha256 `dbb391bc81e750b484706b113b94a0a7e4d1d1e4e64aadb10240dc9acfc1bd9d`, 465 lines; reference diff at lines 60 to 445 |
| paste-chatA.txt | sha256 `ea04120cda182b86244d49bb92347280228e68bef5f872b98209882c4befb572`, 10 lines |
| SHA256SUMS | sha256 `f079a88ae8bce3d76148e78f56b4924d39e0ae1827c9a1e95b08c8e478e0a014` |
| r1 kit folder | unchanged: 755 folder, 444 files; step-m1-1b.md 19e703b2..., paste-chatA.txt 6b7f943b..., SHA256SUMS ad555973..., files dated 14:02 London |

## 2. Paste

- L1 and L2 are byte-equal to the r1 kit paste (and to M1-1a2).
- L3 go-line names kit revision r2, the camera, the padding fix on .body.stage, the map cols and rows in the camera key, reset on resize, 6 tests and FLOOR 1458 to 1464.
- L4 is the standard `Environment: export TMPDIR=/tmp` line.
- L5: guide sha256 dbb391bc... matches, "465 lines" matches, no placeholder; EA trial commit a23408b0, tree a7672ad4.
- L6 Base: e84a8b51, a docs-only child of f8399c2c. L8 lists the 8 files of the Files table. L9 branch `step/m1-1b-r1-chatA` and hand-back under handback/step-m1-1b/r1/, as the guide explains (the builder has not run this step yet). L10 Checks: 1464/0, FLOOR 1464, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Box paths: box-paths PASS on the r2 kit. Raw grep finds no box path.

## 3. origin/main and reference diff

- origin/main is `e84a8b516de2012c0e889b97b4b9a9b6a61a9296`. gh-pages is 081c9b94.
- Reference diff sha256 ee0e879b... `git apply --check` passes on e84a8b51.
- Applied tree `a7672ad4104d0f5afd7015e1411f05168afdc74f`, as claimed. git status shows exactly the 8 files.
- All blobs match the Files table: FLOOR d1d4b21, m1-1b test c3c74d3, app.css 2776f1b, camera fd1e13d, home 66fcfb9, stage 9a448fc, studio 317ebb4, hud 5fb8812.
- `bash scripts/step-size.sh HEAD`: 270 changed lines (+265 -5), under the 400 cap.

## 4. Gates on the trial applied to e84a8b51 (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1464 tests, 1464 pass, 0 fail, 0 cancelled, 0 skipped; check:floor OK (1464) |
| root tsc / typecheck:tools | exit 0 / exit 0 |
| eslint | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1464/1464 pass, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b tests | 7/7, 11/11, 4/4, 6/6 |
| box-paths | PASS; added lines contain no box path |
| b2s smoke | Google Chrome, ports 19261, 19262, 19263: each 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0; check 4 at 390 and 360: HUD and page outside the board 0 px differ. b2s SHA256SUMS 4/4 OK |

## 5. Code audit

- **B1 fix:** `.body.stage { overflow: hidden; touch-action: none; position: relative; padding: 0; }`. The grid's untransformed origin is now the body's top-left, which matches `clientWidth`/`clientHeight` and the border-box pointer positions used by pinch and wheel. Other screens keep the normal `.body` padding.
- **B2 fix:** `cameraFor` appends `cols x rows` of the view to the project/stage key, so a change of map size on the same stage returns `defaultCamera(v)`. Same size keeps the stored camera, so edits, tool changes and Studio Sheet Back to Stage keep pan and zoom. Law 13 stays one camera slot plus one owner string.
- **6th test:** covers 6x9 to 24x24 (default large framing, 13-16 tiles across), panned and zoomed 24x24 back to 6x9 (centred small map), and Studio Back keeping the camera at the same size and giving the default when the size changed.
- home.ts, stage.ts, studio.ts and hud.ts blobs are the same as in the r1 kit. No rAF, timer or clock added. Law 12 named defaults unchanged.

## 6. Live Chrome (built Maker, headless Google Chrome, touch, demo project)

| Check | 390x844 | 360x800 |
|---|---|---|
| B1a demo 6x9 margins L/R, T/B | 51/51, 134/134; padding 0px | 36/36, 112/112; padding 0px |
| B2 grow 6x9 to 24x24 | `translate3d(0px, 15.71px, 0) scale(0.5804)`, 14.00 tiles across, left edge at 0, no blank strip | `translate3d(0px, 19.43px, 0) scale(0.5357)`, 14.00 tiles across |
| B1b wheel zoom in / out, unclamped | drift 0 px / 0 px | 0 px / 0 px |
| B1b pinch out / in, unclamped | drift 0 px (s 1.04 to 2) / 0 px (s 2 to 1.29) | 0 px (s 0.96 to 1.92) / 0 px |
| Drag pan past 12 px, water picked | grid pans, no tile changed | same |
| Edit tap while panned and zoomed | floor to water, 0 `#app` writes, `#app` and `.grid` same nodes, camera kept | same |
| Studio Sheet (Knight) then Back to Stage | camera kept exactly | same |
| B1c 24x24 at scale 2, pan to top-left | grid left/top = body left/top (0, 75) | same |
| B1c 24x24 at scale 2, pan to bottom-right | grid right 390 = body right 390, grid bottom 775 = body bottom 775: 0 px clip | right 360 = 360, bottom 731 = 731: 0 px clip |
| Recentre pill | 98.7x44 px, right edge 378, not clipped, on top, no overflow; resets to `0, 15.71, 0.5804` | 98.7x44 px, right edge 348; resets to `0, 19.43, 0.5357` |
| B2 shrink panned and zoomed 24x24 to 6x9 | `translate3d(51px, 134px, 0) scale(1)`, margins 51/51, 134/134 | `translate3d(36px, 112px, 0) scale(1)`, margins 36/36, 112/112 |
| Play / Test HUD #recentre | 88.9x48 px, not clipped, inside viewport, no overflow | 88.9x48 px, not clipped, no overflow |
| Page and console errors | none | none |

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22c`; src/types/core-types.ts sha256 `897d51db...`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4...`; .dependency-cruiser.cjs blob `6fa4688e`
- package.json sha256 `577a9e44...`; scripts/check-law.sh sha256 `2f133fa9...`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim trees equal e84a8b51
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. The camera key holds map size but not view size. A viewport change without a repaint or gesture (for example rotating the phone) can leave the old camera until the next pan, zoom or repaint re-clamps it. Same as noted for r1.
2. With `padding: 0`, a large map now draws edge to edge inside the stage body, and stage banners or notes inside the body lose the old 16 px inset. Intended by the guide.
3. In the automation, a CDP touch tap on the Recentre pill after a long run of CDP drags produced no click; a mouse click and a Playwright touch tap in a separate run reset the camera. Treated as a test-harness artefact, not a product fault.
4. Play HUD Recentre is 88.9 px wide here; the guide says the exact width depends on the font. No clipping.

## Repro

1. Check r2 kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; check paste L1, L2, L4, L5 and branch; box-paths and raw grep; confirm the r1 kit hashes.
2. Fresh anonymous clone; read origin/main.
3. Extract guide lines 60 to 445; git apply --check and apply on e84a8b51; write the tree; compare blobs with the Files table; bash scripts/step-size.sh HEAD.
4. npm ci; npm run green; tools tsc; Checks r1, M1-1a, M1-1a2 and M1-1b tests; npm test with TMPDIR at a fresh empty folder, then count entries.
5. b2s smoke three times on ports 19261-19263 with the full Chrome path; pins and do-not-touch trees.
6. Build the Maker site with tools/maker/build.ts, serve it locally, and in headless Chrome with touch at 390x844 and 360x800 measure grid and body rects for centring and far edges, measure the map point under the pointer or pinch midpoint before and after wheel and pinch, resize 6x9 to 24x24 and back, edit a cell while panned with the `#app` innerHTML setter counted, and open the Studio Sheet and go Back to Stage.
