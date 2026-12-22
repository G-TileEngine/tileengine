# QA kit re-check: Step M1-1k r1 v2 kit (Part 1, shell chrome slice k: contextual radial wheel on tap-selected Units, Objects with Turn / Facing, and Tiles)

QA & Build Guard, 22 Dec 2026, 09:25 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no kit or earlier review doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

Both v1 must-fixes are fixed. A touch hold of about 0.8 s on tile 2,7, the Knight (0,8) and the oak (4,2) leaves the tile, unit or object wheel open after the finger lifts, at 390x844 and 360x800; the click that follows the hold still lands on the catch layer but is swallowed. A later real tap outside closes the wheel, and a wedge tapped after a hold works. The object wheel's Move wedge now finishes: oak 4,2, Move, tap 2,7 moves the oak to 2,7, clears the "Moving object" chip, opens no "Add here" sheet, and Undo returns it to 4,2; Cancel on the moving chip clears it and leaves the oak at 4,2. The kit, paste, reference diff, tree, all 6 blobs, step size, every gate, the b2s smoke and the pins reproduce EA's claims. The wheel behaviour from v1 still holds. No must-fix; three non-blocking notes.

## 1. Kit integrity and diff vs v1

| Item | Result |
|---|---|
| v2 folder / files | folder 755; step-m1-1k.md, paste-chatA.txt and SHA256SUMS all 444 (rechecked at the end, unchanged) |
| sha256sum -c SHA256SUMS | step-m1-1k.md OK, paste-chatA.txt OK |
| step-m1-1k.md | sha256 d383b4bf37bf9264582732e270603cf33e5b0f765ad3b1557129e1517b7d51b7 (as claimed), 549 lines; reference diff on lines 62 to 530 |
| paste-chatA.txt | sha256 0e39341a6de8577b638fe07c61ad39ac8dd3ffbcd5910cb6a199b2bf3b6f4fa7 (as claimed), 10 lines |
| SHA256SUMS | sha256 09b4b7ec67532e78e3c1ad8e15a6052c959538ef99619590ffcbcda12f82f702 (as claimed) |
| box-paths | node tools/checks/box-paths.ts PASS on the v2 kit folder |
| raw grep | hits only on the standard paste environment line (TMPDIR set to the system temp folder), lines naming the Maker home module, and the b2s smoke line naming the Chrome binary. No box path. |
| v1 kit untouched | v1 folder 755, files 444; step-m1-1k.md 7780a445...192028 (504 lines), paste-chatA.txt 32e1fecb...a254a, SHA256SUMS f80ef857...ab546d, as in the v1 review |
| v1 review doc untouched | step-m1-1k-r1-kit-review.md 444, sha256 d7ec83d8...f6a4a1, last written 08:42 |

Guide v1 to v2, only the expected changes:
- Opening: adds that a touch hold opens the wheel on finger lift and the click that follows that hold is swallowed once, with the next real touch starting fresh.
- Object wheel: adds that Move starts the object move with no tool open and the next tile tap is routed to the object-move handler, moving the object as one undoable edit with no "Add here".
- Tests: 4 new to 5 new; FLOOR 1513 to 1514.
- Files table: FLOOR ecbf604 to 00b89bd; m1-1k-radial 9a82753 to c971bb5; home c201251 to d6de037; stage a9d2a03 to 7028067. app.css 9290b22 and radial 008f91b unchanged.
- Reference diff header: trial bee1e5fd / tree f22cfd53 to b2cf632 / bf975250.
- Test file: FLOOR line 1514; helper code compacted (readDir, FACED, facingOf) with new objsOf and atOf; some blank lines removed; one added test for object wheel Move (oak 4,2 to 2,7, chip cleared, no Add here, no wheel, Undo back to 4,2).
- Maker home module: the click handler returns early once when swallowClick is set; pointerdown resets swallowClick; a hold on pointerup sets it before opening the wheel.
- stage.ts: faceClips inlined into nextFacing (same behaviour); cell taps go to objectTap when the Objects tool is on, or when no tool is open and an object move is pending.
- Verification: 1513 to 1514; step size 327 (+321 -6) to 347 (+338 -9); smoke port 18951 to 18961; new bullets for the two fixes and the unchanged wheel checks.

Paste v1 to v2: line 3 go-line adds the hold and object Move sentences and FLOOR 1513 to 1514; line 5 updates guide sha, 549 lines, trial b2cf632b..., tree bf975250...; line 10 checks 1514 / FLOOR 1514. Base, file list, branch and handback unchanged.

## 2. Reference diff

- origin/main 0caa1277dbdad96cd9e2558d4c36abf32db2cc52 (FLOOR 1509); gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.
- git apply --check passes and the diff applies cleanly on 0caa1277.
- Applied tree bf9752509330714bc42d18b94dc14719cd7cd1b2, as claimed; exactly the 6 Files-table files.
- Blobs, all matching the Files table: FLOOR 00b89bd, m1-1k-radial c971bb5, app.css 9290b22, home d6de037, radial 008f91b, stage 7028067.
- bash scripts/step-size.sh 0caa1277: 347 changed lines (+338 -9), as claimed, under the 350 target and the 400 cap.
- F1 (no triple-dot or play-triangle) and P2 (no "kind === ") clean in added lines; no new rAF, timer or clock.

## 3. Gates

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1514 tests, 1514 pass, 0 fail, 0 skipped; check:floor OK (pass 1514, floor 1514); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules) |
| check:state / check:law / check:diff | OK / OK / 0 findings (against 0caa1277) |
| npm test with TMPDIR at a fresh empty scratch folder | 1514 pass, 0 fail, 0 leftover entries |
| m1-1k-radial | 5/5, including the new object wheel Move test |
| checks-box-paths | 7/7 |
| b2s smoke, Google Chrome 157, ports 19651, 19652, 19653 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, worst 1; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |

Pins, all unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db; b2s SHA256SUMS cb9e37b4; .dependency-cruiser.cjs blob 6fa4688e; package.json sha256 577a9e44; scripts/check-law.sh sha256 2f133fa9. Do-not-touch trees unchanged: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 4. Live headless Chrome (touch, dev Maker built from the patched tree, Demo)

### Must-fix 1: touch hold

| Size | Hold target | Wheel after finger lift | Events | Later real tap outside | Wedge after hold |
|---|---|---|---|---|---|
| 390x844 | tile 2,7 | tile wheel open, 58x58, hits 55555 | pointerdown/pointerup on the cell, then click on s:rad:close (swallowed) | closes | Add opens "Add here"; Close closes |
| 390x844 | Knight 0,8 | unit wheel open, 58x58, hits 555555 | pointerdown/pointerup on the unit pill, then click on s:rad:close (swallowed) | closes | Details opens "Knight · Your team" |
| 390x844 | oak 4,2 | object wheel open, 58x58, hits 55555 | pointerdown/pointerup on the cell, then click on s:rad:close (swallowed) | closes | Details opens the placed-object sheet |
| 360x800 | tile 2,7 | tile wheel open, 58x58, hits 55555 | same as 390 | closes | Add opens "Add here"; Close closes |
| 360x800 | Knight 0,8 | unit wheel open, 58x58, hits 555555 | same as 390 | closes | Details opens "Knight · Your team" |
| 360x800 | oak 4,2 | object wheel open, 58x58, hits 55555 | same as 390 | closes | Details opens the placed-object sheet |

- After each hold-opened wheel was closed by a tap outside, a normal tap on the same cell opened the wheel again and a normal tap outside closed it.
- A mouse hold on 2,7 still leaves the wheel open, and a mouse click outside closes it.
- A touch hold on another cell while a wheel is open closes it, as a tap outside would.
- With Paint (water) picked, both a tap and a touch hold on 2,1 paint it water and open no wheel. With the Knight's Move pending, a touch hold on 2,7 moves the Knight there. So swallowing the click after a hold does not lose those actions.
- The grid node stays the same after a hold opens the wheel and after it closes.

### Must-fix 2: object wheel Move

| Size | Step | Result |
|---|---|---|
| 390x844 | oak 4,2, Move wedge | "Moving object · Tap a tile" with Cancel; oak at 4,2 |
| 390x844 | tap 2,7 | oak at 2,7; chip cleared; no sheet; no wheel |
| 390x844 | Undo | oak back at 4,2 |
| 390x844 | oak 4,2, Move, Cancel | chip cleared; oak at 4,2; next tap on 2,7 opens the tile wheel |
| 360x800 | oak 4,2, Move wedge | "Moving object · Tap a tile" with Cancel; oak at 4,2 |
| 360x800 | tap 2,7 | oak at 2,7; chip cleared; no sheet; no wheel |
| 360x800 | Undo | oak back at 4,2 |
| 360x800 | oak 4,2, Move, Cancel | chip cleared; oak at 4,2; next tap on 2,7 opens the tile wheel |

- A touch hold on the destination 2,7 during the oak move also moves the oak there, at both sizes.
- The house (3,6) Move wedge then tap 1,2 moves the house to 1,2, both sizes.
- Move from the placed-object sheet (Details, Move) still moves the oak to 2,7.
- The dock Move pick, then oak, then 2,7 now also moves the oak to 2,7 at both sizes. In v1 and on base this opened "Add here" and left the oak at 4,2, so the routing fix also repairs that older path.

### Sanity, both sizes

- Tap-opened wheels: Knight and NPC unit wheels (6 wedges, "What do they do?" first), oak and house object wheels, tile 2,7, Demo corners 0,0, 5,0, 5,8, and Empty corners 0,0, 13,0, 0,17, 13,17. All wedges 58x58, 5 of 5 hit points, inside the viewport, below the header and above the dock, overflow 0. Clamped centres match v1 (left 96, right 294 at 390 and 264 at 360, bottom 672 at 390 and 628 at 360).
- Unit wedges: Knight "What do they do?" and Edit open Unit Studio; NPC "What do they do?" opens "Crate placed: What do they do?"; Move shows "Moving Knight/Crate · Tap a tile"; Details opens the unit sheet; Test opens Test; Remove removes. Tile Add and Unit open "Add here"; Paint and Object open their drawers.
- Turn / Facing on house-1 (dev write to the 4-facing sheet): stores W, N, E, S with the wheel open. Undo taps give S (first tap also closes the wheel), E, N, W, then no facing.
- 0 console or page errors in every run.

## Notes (not blocking)

1. swallowClick is cleared only by the next pointerdown. A click that arrives without a pointerdown, such as keyboard Enter or Space on a focused control, would be swallowed once if it came straight after a touch hold. Phones are touch-first, so this is unlikely to be met in normal use; worth clearing the flag on the next keydown or after the click task if keyboard use matters.
2. With the oak's Move pending, tapping the Knight's tile 0,8 moves the oak onto 0,8 with no "Can't stand here" note. This is the existing object move rule (the sheet's Move uses the same handler) and not introduced by this slice; noted only.
3. Carried from v1: while the wheel is open the Undo chip and pill sit under the catch layer, so the first tap on them closes the wheel; Undo works on the next tap.

## Repro

1. Check v2 kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; box-paths and raw grep; confirm the v1 kit and the v1 review doc hashes are unchanged; diff v1 and v2 guide and paste.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 62 to 530; git apply --check and apply on 0caa1277; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 0caa1277.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; m1-1k-radial; checks-box-paths; npm test with TMPDIR at a fresh empty scratch folder.
5. b2s smoke three times on distinct ports; pins and do-not-touch trees.
6. Build the dev Maker from the patched tree, serve it, and in headless Chrome with touch at 390x844 and 360x800: touch-hold (CDP touch events, about 0.8 s) tile 2,7, Knight 0,8 and oak 4,2, logging pointerdown, pointerup and click targets; then tap outside, tap a wedge, and try a normal tap; tap the oak, Move, 2,7, read oak-1 position from the dev read hook, Undo; repeat with Cancel; rerun the v1 wheel, wedge, Turn / Facing and corner checks.
