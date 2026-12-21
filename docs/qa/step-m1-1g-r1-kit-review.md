# QA kit review: Step M1-1g r1 kit (Part 1, Step M1-1g, optional object facing end-to-end), ChatA step kit

QA & Build Guard, 21 Dec 2026, 06:49 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, blobs, size and every gate reproduce. In real headless Chrome at 390x844 and 360x800 (touch), with the Demo's house-1 pointed at the knight sheet (idle down 0, up 1, right 2, left 3), the directional object draws frame 0 (down) before any facing is set, and its sheet shows Facing: South (pressed), North, East, West. The 1-frame house-red-32 sheet and the Moss Crate recipe sheet show no Facing row and keep Blocks the way. Tapping East, West and North stores "E", "W" and "N" and draws frames 2, 3 and 1 (background offsets -108px, -162px, -54px), with 0 #app innerHTML writes, 0 replaceChildren calls and the same #app and .grid nodes. With the Objects tool closed, Undo returns to "W" (frame 3) and Redo to "N" (frame 1), again with 0 writes and the same nodes. Reload and Continue keep "N" and frame 1. Base 696faabd shows no Facing row and keeps frame 0.

Test canvas, the gap EA could not capture: the knight object was moved to cell 1,1, which Test shows at the top of the board. In Test on the patched build, facing omitted and "S" draw the down frame, "N" the up frame, "E" the right frame and "W" the left frame; pixel diffs against omitted are 0, 1152, 38912 and 38848 px at 390, and 0, 648, 28152 and 21852 px at 360. On base every facing gives 0 px difference, and patched with facing omitted is pixel-identical to base. So Test draws the picked facing frame, matching unit test 3 and the SceneObject.frame path.

The Objects picker in an Empty project offers an unworn directional sprite added to the project (qa-knight-prop) on the patched build and not on base; the sprite places at 0,0 with no stored facing. No radial element is mounted. The M1-1d oak crown tap over 4,1 opens "Tile 4,2". The Play HUD #recentre in Test is 88.92x48, visible, in view and hit-tested to itself. Page overflow 0. 0 console or page errors. No blockers.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1g.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1g.md OK, paste-chatA.txt OK (rechecked at the end, unchanged) |
| step-m1-1g.md | sha256 `2c32c1b69cb93580730fde15f259cdb9de376b0136d96d5d4f35090d85d04a6e`, 575 lines; opening fence ```diff on line 70, closing fence on line 556, reference diff on lines 71 to 555 |
| paste-chatA.txt | sha256 `830fc8a0caf1fab6907776f158e7336f0a020a6e90f2f9130afdba44f2dfc799`, 10 lines |
| SHA256SUMS | sha256 `4fad72741d161ccce059a1df3fc6215f0af24124d9a82b46be002ca8148c141c` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1f r1 kit paste. L4 is byte-equal to the standard TMPDIR environment line of the M1-1f paste.
- L3 go-line names optional objects[].facing N/E/S/W, hard H2 invalidValue for null or other values, warning objectFacingUnused on a recipe object or an asset with no facing clips, the one resolver (exact clip, then down, then default; never mirrored or rotated; omitted facing on a directional asset draws down), the Editor frame and the Facing row only on a directional asset with each tap one undoable edit, the picked frame on the scene object in Test and exported games, export keeping facing, recipe bakes unchanged, and footprint and blocks never changing with facing. It names the 11 code files, 5 tests and FLOOR 1482 to 1487, and keeps M1-1a2 to M1-1f, the action gate and the save flushes.
- L5: guide sha256 2c32c1b6... matches, "575 lines" matches; EA trial commit 120419d3, tree b652f914 on 696faabd.
- L6 Base: 696faabd, a docs-only child of the M1-1f merge a697b639, FLOOR 1482. L8 lists the 13 files of the Files table. L9 branch `step/m1-1g-r1-chatA` and the 3-file handback under handback/step-m1-1g/r1/. L10 Checks: 1487/0, FLOOR 1487, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- No stale or contradictory instruction.
- Box paths: node tools/checks/box-paths.ts PASS on the kit folder and on both kit files. Raw grep for box path prefixes finds 0 hits.

## 3. origin/main and reference diff

- origin/main is `696faabd1360f77d1ebff547882c8aafc003c52e` (FLOOR 1482; adds the M1-1f QA docs over a697b639). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-1g branch on origin.
- Reference diff sha256 `4a9e09f0d6015b6fc3c07d767f6145bd23cb7c4b6a951baa69d0ea573fe70df1` (485 lines); `git apply --check` passes on 696faabd.
- Applied tree `b652f914dec41ebb2ce71915a179d7b95f9d2093`, as claimed. git status shows exactly the 13 files.
- All blobs match the Files table: objects f1452fa, read-project 376c5ff, placed 25617ca, world-scene fc86811, FLOOR 84abd85, m1-1g test 57fef07, map-pictures aac79d3, registry 2af97eb, stage 3ff7190, tool-bar 6059e2e, play-stage objects 86abb0a, placed-frozen 9254522, recipe-objects 6ea9b0b.
- `bash scripts/step-size.sh 696faabd`: 262 changed lines (+237 -25), under the 400 cap.

## 4. Gates on the trial applied to 696faabd (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1487 tests, 1487 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; tests/FLOOR 1487 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1487 tests, 1487 pass, 0 fail; 0 entries left in the folder; no qa-35g5a flake |
| Checks r1 + stage-rooms + M1-1a, M1-1a2, M1-1b, M1-1c, M1-1d, M1-1e, M1-1f, M1-1g | 46 tests, 46 pass, 0 fail (Checks r1 alone 7/7; M1-1g 5/5) |
| box-paths | PASS |
| b2s smoke | Google Chrome 157, ports 19531, 19532, 19533, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; HUD and page outside the board 0 px differ at 390 and 360 |

## 5. Code audit

- **placed.ts:** `readObjectFacing` returns omitted for undefined, the letter for "N"/"E"/"S"/"W", and bad for anything else including null. `objectDirectional` is true when any of down/left/right/up (bare or idle-) has a whole non-negative first frame. `objectFrame` returns null for a non-directional asset; otherwise exact facing clip, else down (unless the wanted clip is down), else null (default frame 0). Omitted, null or bad facing on a directional asset uses S, which maps to down. No mirror or rotate flag is set anywhere.
- **read-project.ts:** a present facing that is bad gives hard `invalidValue` at maps/<id>.json#/objects/<i>/facing. A valid facing on a recipe object (typeof recipe "object") or on an asset whose clips are not directional gives warning `objectFacingUnused`. The document text is byte-identical before and after reading.
- **editor objects.ts:** `Placed.facing` carries the stored value only when the row has the key. `setFacing` rewrites the row without the key, then adds the new facing unless null, so it is one map edit.
- **stage.ts / tool-bar.ts:** `faceRow` returns "" for a recipe object or a non-directional asset; otherwise South, North, East, West, keeping the current facing and dropping any facing whose own clip was not drawn; the current button has no data-act. `s:obj-face:<F>` commits `setFacing` through `commitMap` (one MakerCommand). The Objects picker now also lists sprite assets with directional clips that no unit wears. placed-object draw passes `sit.facing` to `objectPicture`, which draws `objectFrame(...) ?? FIRST_FRAME`.
- **registry.ts:** adds `radial:object-face` "Turn / Facing" needing `multiFacing`. Nothing mounts a radial (0 radial elements in the live Maker).
- **world-scene.ts:** optional `SceneObject.frame`, copied to the object standing; draw-list.ts line 75 reads `st.frame ?? 0`.
- **play-stage objects.ts, recipe-objects.ts, placed-frozen.ts:** asset rows get the frame from the manifest's project.assets clips through `objectFrame`; recipe rows are pushed unchanged. The release build swaps placed-source for placed-frozen, which now passes the manifest on. Without a manifest no frame is set.
- **Probes (node, patched tree):** reader on the knight object: null, 1, "e", "NW", "down", "", "S ", true, [] and {} each give invalidValue hard; "S", "N", "E", "W" and omitted give no facing row; house with "E" and recipe object with "E" give objectFacingUnused warning; house with null gives invalidValue hard; stored text unchanged in every case. objectFrame on knight clips: S/N/E/W give 0/1/2/3; omitted, null, "e", 1 and "NW" give 0. No down clip: S and omitted give null (default), E gives 2. Bare "down"/"right" names work (E 7, N 4). Only "right": W, N and omitted give null. Non-directional clips or undefined give null; negative or string frames are ignored. objectDrawnFacing with no down clip: S false, N/E/W true. Scene objects (objectsOf, placed-frozen and recipe-objects live): S/N/E/W give frames 0/1/2/3, omitted/null/"e" give 0, footprint stays {"w":2,"h":1}; frozen and live equal objectsOf; house with "E" gets no frame. Export: "W" and "N" kept with footprint unchanged; null and "e" kept as stored (export does not rewrite); omitted stays omitted.
- Build law: no rAF, timer or clock added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry and pack; src/core, src/sim, tools/f3c-trial, tools/f3c-b-trial and tools/export (including bake-recipes.ts) unchanged; no scope creep; depcruise 0. Law 12: new `??` right sides are the named constants SOUTH, SOUTH_FACE and FIRST_FRAME, or non-literals; test-file `?? "{}"` lines are outside the Law 12 folders. Law 13: no new cache; the existing bounded recipe cache is untouched. Rule 8 passes through check:diff. No `kind === ` or More/Play glyphs added in tools/maker.
- Doc/code: Done means matches the code, tests and live results.

## 6. Live Chrome (built Maker, headless Google Chrome, touch; base 696faabd built and compared)

| Check | 390x844 | 360x800 |
|---|---|---|
| Demo house-red-32 sheet (1-frame) | no Facing row; Blocks the way present | same |
| Demo Moss Crate recipe sheet | no Facing row; Blocks the way present (390) | not repeated |
| Demo house-1 pointed at knight sheet, no facing | draws frame 0 (offset -0px) | same |
| Knight object sheet | Facing: South pressed, North, East, West | same |
| Tap East / West / North | "E" frame 2 (-108px) / "W" frame 3 (-162px) / "N" frame 1 (-54px); #app innerHTML writes 0, replaceChildren 0, same #app and .grid; footprint 2x1 unchanged | same |
| Undo / Redo (Objects tool closed) | "W" frame 3 / "N" frame 1; writes 0, replaceChildren 0, same nodes | same |
| Reload, Continue | "N", frame 1 | same |
| Base 696faabd, same swap | no Facing row; frame 0 throughout | not repeated |
| Test, knight object moved to 1,1: omitted / S / N / E / W | down / down / up / right / left frames; diff vs omitted 0 / 0 / 1152 / 38912 / 38848 px | down / down / up / right / left; 0 / 0 / 648 / 28152 / 21852 px |
| Test, base, same facings | 0 px difference for every facing; patched omitted identical to base | same |
| Empty project picker with an added unworn directional sprite | qa-knight-prop offered and placed at 0,0 (base: not offered) | offered |
| Radial element mounted | 0 | 0 |
| Demo oak crown tap over 4,1 (M1-1d) | cell sheet "Tile 4,2" (same as base) | same |
| Test Play HUD #recentre | 88.92x48 at x 233.1, visible, in view, hit-tested to itself (same as base) | 88.92x48 at x 207.1, same |
| Page overflow; console and page errors | none; none | none; none |

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim and tools/export: 0 changed paths against 696faabd
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. On the Demo, the knight sheet is worn by the Knight unit, so the placed-object sheet title shows the asset id (asset_341db3a88e232227) instead of a name, because the title is looked up in the Objects picker list. This only happens for the test set-up; a directional sprite offered by the picker (qa-knight-prop) is listed by name.
2. In the shipped Demo and Empty templates every directional sprite is worn by a unit, and the Empty starter chips skip sprites with clips, so the new picker entry only shows once a project holds an unworn directional sprite. The live check added one to an Empty project.
3. Export keeps a stored facing exactly as stored, including an invalid value; the reader still reports it as hard invalidValue.
4. The Test check set the facing and the cell in the saved map through OPFS, because the house-1 swap already needed that; the Editor taps above prove the sheet writes the same stored values.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-1f paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 71 to 555; git apply --check and apply on 696faabd; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 696faabd.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees; node probes for reader values, resolver fallback, scene frames and export.
6. Build the Maker site from the patched tree and from base 696faabd (commit the patched tree locally so the build accepts it), serve both locally, and in headless Chrome with touch at 390x844 and 360x800: create a Demo, open the house sheet, then point house-1 at the knight sheet in the saved map, reload and Continue; open the object sheet, tap East, West, North while counting #app innerHTML writes and replaceChildren calls; close Objects, Undo, Redo; reload and Continue. Move the object to 1,1 with each facing and open Test to compare screenshots with the omitted case and with base. Add an unworn directional sprite to an Empty project's assets and check the Objects picker.
