# Step N-1 r1 Kit Review v2 — neon and night palette ramps, rework round

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** n-1 v2
- **Branch named by the paste:** step/n-1-r1-chatA
- **Base:** ad003877813a472fa7d61fafbd44a3a0fcde0260
- **Expected trial tree:** faea835a258eeafed4119dd67593674a40aab034
- **Previous review:** step-n-1-r1-kit-review.md, NEEDS REWORK, root tsc TS7022 at tests/art/n-1-ramps.test.ts line 113

## Verdict

**OK.** The v1 must-fix is fixed, and no must-fix remains.

Line 113 of the new test is now `const hits: number[]`. That annotation, and the test blob it changes, is the only difference between the v1 reference diff and the v2 reference diff. The v2 diff applies on ad003877 and produces trial tree faea835a. Full npm run green exits 0 at 1833/0, and both typechecks exit 0.

## Must-fix

None.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | ad003877813a472fa7d61fafbd44a3a0fcde0260, "docs(qa): A2-1m2 r1 post-merge PASS and checklist tick". Parent 536481d5. On origin/main |
| 536481d5..ad003877 | Docs only. Modifies docs/maker/phase-1c4-checklist.md, ticking A2-1m and adding the A2-1m2 row, and adds docs/qa/step-a2-1m2-r1-post-merge.md. A2-1m is closed on this base. The N-1 checklist row moves from line 31 to line 32 |
| Clone | Full history, not shallow |
| Guide | 4d3e280e5db4a3e65ec6694b14cf4af14b5a4ef3528fda5a3421fe9e50ce846e, 412 lines. The embedded diff is byte-identical to the reference diff |
| Paste | 27e7229e8ba365d0f0d46cbbb120bc0abeb523426e89c2b6f53af23356aeaa0d |
| Diff | 0154f1ff6c8d73025b2d5b7e9695e75eccbf2857dbff471a5283826883f76168 |
| Kit SUMS | 546303e4b88661cd9999d521c758c23225d6834c0877f27bfc05fa854062249e, all entries OK |
| Docs SUMS | 1714f0391bbab1fcb48c274e58970114b7b1606c6aa29352197f3c9925edab96 |
| Wording patch | 28f8c5ac798f3d087d6391dae19a134f09450cefd723cfb67e6f2ed9114d73ba |
| Tick | f5c0893ff6ce6a7dca588c22d18e71e15bf236394cd6d9c044ecc8848ecb4516 |
| Apply check | git apply --check succeeds for the reference diff on ad003877, for the wording patch on ad003877, and for the tick after the wording patch |
| Trial tree | faea835a258eeafed4119dd67593674a40aab034, matches |
| Size | scripts/step-size.sh against ad003877: 167 changed lines (+156 −11). G7 excludes the 1-line fixture, so the G7 count is 166 |
| FLOOR | 1828 to 1833 |
| Files | The other nine blobs match v1. The new test blob is 853e0d7d0bb11323cfa9a784b5f1fba095b5315c, matching the v2 Files table |
| Modes | Kit and docs directories 755, files 444. No symlinks in the kit |
| Presend | kit-presend PASS |
| Box paths | box-paths PASS on the kit and docs |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Images | All kit PNGs and sketchbook-dom.json are byte-identical to the v1 kit |

## 2. v1 must-fix

v1 failed because tests/art/n-1-ramps.test.ts line 113 declared `const hits` with no type, and root tsc reported TS7022.

In v2 that line is:

`const hits: number[] = [...seen.attribution.opIndex].flatMap((own, p) => (own === i ? [p] : []));`

diff -u of the v1 and v2 reference diffs shows only two lines changed: the new-file index of tests/art/n-1-ramps.test.ts, from b31d99b to 853e0d7, and that hits declaration. No product file changed.

Root npx tsc --noEmit and npx tsc --noEmit -p tsconfig.json both exit 0. Tools tsc exits 0.

## 3. Gates rerun on the v2 trial

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1833 tests, 1833 pass, 0 fail. check:floor OK (pass 1833, floor 1833). Both typechecks inside green completed with no error |
| Focused | the six files named by the guide: exit 0, 30 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base ad003877 |
| b2s, solo | exit 0. 37 ok, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| 7 pins | unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| 31 recipes | tiles 32 and 48, plus the pelican: byte-identical to ad003877 |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on base and trial. No play-stage or render file changed. A2-1k holds, so no phone rows |

## 4. Palette

Both palette files parse to the same content, 45 ramps. chimney stays index 37. The new ramps are indices 38–44: neon_cyan 6, neon_magenta 5, neon_amber 5, neon_lime 5, asphalt_night 6, indigo_robe 5, teal 2. They have 34 stops.

neon_cyan is #0b2238, #125070, #1ea8c8, #4fd8f0, #48f4ff, #e8fdff. Rec.709 integer luma 31 < 69 < 141 < 189 < 208 < 249, matching the memo. #48f4ff is step 4, 0-based.

All 45 ramps in both palette files rise strictly, with no #000000 or #ffffff.

## 5. Visual check

The kit images are the v1 images. Decoded again on this review.

The fixture 1x PNG matches the fixture bake, 0 differing pixels. The fantasy 1x PNG matches the stone-lantern@2 bake. Fantasy before and after screenshots are byte-identical at 390 and 360.

The Sketchbook fixture preview matches the fixture bake with 0 mismatched opaque pixels at 390 and 360. The Fantasy preview matches the lantern bake with 0 mismatched opaque pixels at 390 and 360, before and after.

Viewed: the compare sheet shows the seven ramps, the fixture, Fantasy before and after, and the Neon city reference. The palette-end shot shows neon_lime, asphalt_night, indigo_robe and teal, and says 45 ramps. The fixture preview shows the ramp columns. The Fantasy preview is the stone lantern.

## 6. Docs wording and tick

The guide quotes plan line 53 word for word as it is on ad003877.

The wording patch is docs only. It changes checklist line 32, plan lines 53, 325, 338 and 352, and combat-first-order.md line 29. Line counts stay unchanged: checklist 164, plan 400, combat-first order 212.

The patched N-1 rows say all seven ramps are signed off by UX and their stops are locked, and they keep the older sentence that the listed indigo_robe and teal stops are confirmed by the CEO (via CoS). The memo on main says all seven ramps are signed off by UX (2027-01-01). The sign-off attribution is UX, not the CEO.

Plan line 352 says neon_cyan is pinned to 6 steps per EA N1-R2, and that the visor colour #48f4ff is step 4. That matches the memo and the palette.

combat-first-order.md line 29 now says the gate is satisfied: UX sign-off for all seven ramps and EA N1-R2 are on main (project-format r53, docs/maker/n-1-ramps-decision.md section 2); no CN needed (EA N1-R1). That matches the memo. The v1 note about the stale CN gate is resolved.

The tick applies after the wording patch. It checks checklist line 32 and adds "(merged PR #<PR> <SHA>, FLOOR 1833)", and it keeps the patched wording.

## 7. Build law

- One clock: no requestAnimationFrame, timer or clock change.
- UNIT and TILE: unchanged.
- Scope: the ten Files-table files. The only product change from v1 is the type annotation in the new test.
- Law 10, Law 12 and Law 13: unchanged from v1. No new default, and the ramps are fixed data.
- Non-UI data step.

## Notes

- The plan and checklist depends-on cells still say "DSK's recorded sign-off". The memo is DSK's record of the UX sign-off, so this is not a wrong attribution. Non-blocking.
- The guide and paste still set TMPDIR to the system temporary directory. Not flagged.

## Repro

1. Confirm origin/main is ad003877 and that 536481d5..ad003877 changes only the checklist and adds the A2-1m2 post-merge review.
2. diff -u the v1 and v2 reference diffs and confirm the only content change is the hits annotation.
3. git apply --check the v2 diff on ad003877, apply it, and compare the written tree with faea835a.
4. Run bash scripts/step-size.sh ad003877.
5. Run npm run green, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
6. Run b2s alone, then f4b1.
7. Compare the 31 recipe bakes and the demo-map digest with ad003877.
8. Check both palette files for 45 strictly rising ramps and the neon_cyan luma.
9. Decode the Sketchbook PNGs and compare the fixture and Fantasy previews with the bakes.
10. git apply --check the wording patch on ad003877, apply it, then apply the tick. Confirm line counts are unchanged and combat-first-order.md line 29 shows the gate as satisfied.
