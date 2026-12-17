# Step F4b2b kit review (QA & Build Guard)

Kit: share folder f4b2b (guide step-f4b2b.md r1, paste, scope card step-f4b2.md r3, roadmap.md, PUSH-LIST, VERIFY, QA note, trial patch, numstat, kit/step-f4b2b tap-path smoke and plants). Base: main e4572e21 (F4b2a merged, PR #164).
All checks were rerun by QA on fresh worktrees of a fresh anonymous clone. EA's verify script was not run, no kit file was edited, nothing was pushed and no one was messaged.

## Verdict: NOT OK TO SEND (1 must-fix, F1)

Every hash, tree, count, green, smoke, plants and pin claim reproduces. One behaviour breaks the done-means line: a slow slide on the board can show or move the ghost, and in Move mode it can move the object.

## F1 (must-fix): the older long-press handler skips the clean-tap guard

- Where: tools/maker/home.ts. The new guard drops a board click (s:cell:) when board.dirty is set (more than one pointer, pointercancel, or 12 css px or more of movement). The existing long-press listener just below it is unchanged: on pointerup, if the same cell was held for 500 ms or more, it calls go(act) directly, without checking board.dirty.
- Effect (headless Chrome, touch, 390x844, demo project, house picked):
  - No ghost yet: an out-and-back slide of 14 css px that lasts 600 ms or 900 ms shows the green ghost and "Place here" on that tile. The same slide at 100 ms or 400 ms shows nothing.
  - Ghost shown on (1,1): the same slow 14 px slide on (4,1) moves the ghost to (4,1)/(5,1). The fast slide leaves it.
  - Move mode: the slow 14 px slide on a tile that fits moves the object there (house cells (1,1),(2,1) became (4,1),(5,1)) and ends Move. The fast slide does nothing.
  - A slow slide of 20 px or more gets pointercancel and is safe; a still long press showing the ghost is fine.
- Why it matters: the done-means line says "a pan, pinch or slide on the board never shows or moves the ghost", and UX Option A detail 5 says only a clean tap does. A slow finger slide of about 12 to 19 px is a normal phone gesture.
- Why the kit misses it: tap-path row 10b does the 12 px slide quickly, under 500 ms, and plant e removes the click guard only.
- Suggested fix (builder/EA choice): in the long-press pointerup, skip go(act) for a board cell when board.dirty is set; add a slow-slide row (about 14 px, 900 ms) to tap-path, for the ghost and for Move.
- Repro:
  1. Fresh worktree at e4572e21; apply the guide's embedded diff; commit it (so the tree is clean); npm ci.
  2. Build the maker (tools/maker/build.ts) and open /maker/ on a touch context at 390x844; New project, Continue, Create.
  3. Objects, pick the red house. With CDP Input.dispatchTouchEvent on tile (2,1): touchStart, after 300 ms touchMove 14 px up, after 300 ms touchMove back, after 300 ms touchEnd. The ghost appears.
  4. Tap (1,1) to show the ghost, repeat the slow slide on (4,1): the ghost moves there.
  5. Place the house at (1,1), open its sheet, tap Move, repeat the slow slide on (4,1): the house moves to (4,1).

## Integrity

| Check | Result |
|---|---|
| Root SHA256SUMS | 19f1a027d102cfad..., matches the claim; 26 entries, all OK |
| Kit SHA256SUMS | 2fac1aa3..., matches; tap-path.mjs 9c653382 and plants-f4b2b.py 53e139d5 OK |
| Claimed hashes | all match: guide d1e541ef (664 lines, explicit Done means line), paste 803de420, scope card r3 38e0d8ef, roadmap 42dc9459, PUSH-LIST 0c07b332, VERIFY 061302b9, QA note 6f2723b8; trial patch c9ddf116 matches PUSH-LIST |
| Modes | folders 755, files 444 |
| Box paths | 0 hits for /workspace, /tmp, /home in the whole kit folder |
| Guide diff vs trial patch | byte-equal, apart from the patch header and its format trailer |
| origin/main | d2b5287d, "docs(qa): F4b2a post-merge check PASS; rebuild record notes QA post-merge", parent e4572e21, so a descendant. It changes only docs/qa/step-f4b2a-postmerge-check.md and docs/rebuild/step-f4b2a.md: no overlap with the 6 push-list paths. The guide diff applies cleanly on d2b5287d, and the kit files drop in cleanly |

## Paste, PUSH-LIST, scope card, roadmap

- Paste: L1 and L2 are identical to the F4b2a paste. ChatA only ("ChatA builder only, no A/B"). It names the guide sha and 664 lines, trial tree d0932cea, the 9 Files-table paths, 395 lines, FLOOR 1378, tap-path 24 ok, six plants, b2s 37 ok, the pins and the Must NOT list. Consistent with the guide.
- PUSH-LIST: one docs-only kit commit on e4572e21 with 6 files, each with the sha QA measured. It notes d2b5287d and leaves the choice of base to CoS. Paste, patch, verify script, VERIFY and QA note are marked not pushed. Consistent.
- Scope card r3: nit 1 fixed (the stale "Blocked on: DSK's format change notice" and "step/step-f4b2-r1-chatA" are gone; the header names both branches and says nothing blocks F4b2b). Nit 2 explained: each half counts its own FLOOR change, so 640 + 2 + 2 = 644, with the combined count 642 on 8f99af17. The explanation is consistent. The "What F4b2 delivers" text now describes Option A.
- Roadmap: only L123 changes, "while dragging" becomes "after tapping a tile". Matches UX detail 6.

## Apply and reruns (fresh worktrees at e4572e21)

| Check | QA result |
|---|---|
| Apply guide diff on e4572e21 | clean; tree d0932cea623465b357635a7cb1166a84d3e6a299, matches EA's trial tree |
| Simulated docs-only kit commit on e4572e21 | 06314faf, 6 files; guide diff applies; result tree 04c9ec3c, the same tip tree EA recorded |
| Files and blobs | exactly the 9 Files-table paths; every before and after blob matches the table |
| Numstat | equals numstat-f4b2b.tsv |
| Step size | 395 changed lines (+379 -16) against e4572e21, and 395 (+379 -16) against the simulated kit commit; under 400 |
| FLOOR | 1374 -> 1378; 4 new tests |
| green | 1378 tests, 1378 pass, 0 fail; check:floor OK 1378; check:state OK; check:law OK; check:diff findings 0; exit 0 |
| check:diff against the kit commit | findings 0 |
| tools tsc | exit 2, only the 3 known lines |
| Tap-path smoke | 24 ok (12 rows at 390x844 and 12 at 360x800), SMOKE PASS, exit 0; "Place here" 48 css px |
| Plants (kit script) | a, b, c, d CAUGHT (unit, 1 failing each); e CAUGHT (smoke, 2 failing); f CAUGHT (smoke exit 1); restored: clean; PLANTS PASS. Run on the committed trial; on an uncommitted staged tree the script reports "restored: DIRTY" because it reads staged changes |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22c; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51db...; PNG changes 0 |
| Tree after | clean |

The request quoted the b2s sums as cb9e37b4e661...; the real value is cb9e37b4c6e661..., as the guide, PUSH-LIST and pins say. That is a typo in the request, not in the kit.

## Tap-path coverage and Move

- Rows 1 to 9 cover UX details 1 to 4 (ghost without placing, same tile no-op, other tile moves it, "Place here" 48 px or "Can't stand here" with no place button, clear on place, tool switch, close and Cancel). Rows 10 and 10b cover detail 5 for pan, pinch, there-and-back pan and a fast 12 px slide. Detail 6 is the roadmap edit. Row 11 covers the sheet: nudge, Move, Delete, Undo.
- Move: after Move, a tap on a spot that fits moves the object at once, with no second confirm (probe: house moved from (1,1) to (3,7) on one tap). A spot that doesn't fit shows the red ghost and "Can't stand here". The guide (UX section, "Move") and the QA note say this openly, as EA's choice: Option A is written for placing new art. The done-means line ties the ghost and "Place here" to "picking object art and tapping a tile", and asks only that "Move ... work". So this is not drift from the done-means line or from Option A as quoted in the kit. QA has not seen UX's ruling text itself; if UX meant Move to confirm too, UX should say so, and EA already offers it as a later small step.
- Move mode shows the green ghost on the object's own cells before any tap, with "Moving object · Tap a tile". Fine.

## Build law

- One clock / rAF: no new rAF, timer or clock in the diff. The touch guard uses pointer events only.
- Pipes: UNIT and TILE stay the only pipes; the new src/editor/stage/objects.ts reuses F4b2a's standAll, footprintCells and the nudge reader, and adds no game rule.
- No copied chess trees. Own entry and pack unchanged; pack-footprints.ts is a maker copy kept equal to the manifest by a test.
- Scope: 9 files, all maker, src/editor and tests. Nothing in src/core, src/project, src/runtime, src/types, tools/play-stage, tools/art-bake, fixtures, data or docs. core-types.ts unchanged.
- Mobile: the fit check runs on taps and repaints only; the pointer tracker is a few comparisons per event. Touch targets: "Place here" 48 px. Apart from F1, the touch guard works.

## Docs against code

- Picker lists sprite art with no clips that no unit wears; footprints oaks [1,1], house [2,1], user art 1x1, equal to the manifest (test 4).
- Place writes one row with id, assetId, at, footprint and blocks false (D1); Undo takes it back.
- Nudge pad moves 1 art px per tap, clamped to half a tile; {0,0} removes the key (D3).
- F4a carries (D6): More's size shows nothing for a map with no size, and Resize refuses a non-string mapRef with "Can't open this map". Tested.
- The code has one bar text the guide and done-means line don't mention: when a move's ghost is on a spot that fits but is the object's own tile (same-tile no-op), the bar says "Tap another tile". Harmless; a wording gap only.

## QA's four F4b2a kit nits

1. Fixed in scope card r3.
2. Explained in scope card r3 (640 + 2 + 2 = 644). Consistent.
3. Test 5 checks drawn offsets, not the cast shadow position: QA note says deferred to "a later carries step".
4. nudge reader has no 4096 cap: QA note says deferred to "the same later carries step as nit 3".
Nits 3 and 4 are recorded only in QA-NOTE-f4b2b.md, which is not pushed, and no owner is named for the carries step. They are not in the guide, scope card, roadmap or PUSH-LIST. Not blocking, but they should be recorded somewhere that lands on main, with an owner (for example EA), or they may be lost.

## Notes (not blocking)

1. Plant f ("Place here" button dropped) replaces only the condition part of the ghostLine body, so the line keeps its old ": ..." tail and no longer parses. The smoke exits 1 with a syntax error and 0 FAIL lines. It is caught, but by a crash, not by the button check. The smoke's rows 2, 3 and 7 do check the button, so coverage exists; EA could make plant f a valid edit.
2. See nits 3 and 4 above: carries with no owner, recorded only in an unpushed note.
3. Bar text "Tap another tile" is not in the guide.

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-f4b2b && sha256sum -c SHA256SUMS); find . -printf '%m %p\n'; scan for box paths.
- Fresh clone: git log origin/main; git diff --name-status e4572e21 origin/main; git apply --check the guide diff on e4572e21 and on d2b5287d; compare the written tree with d0932cea.
- Simulated kit commit on e4572e21 with the 6 push-list files; apply the guide diff; sh scripts/step-size.sh against each base; git ls-tree for the 9 files.
- npm ci; npm run green; node scripts/check-diff.ts <kit commit>; npx tsc -p tools/tsconfig.json --noEmit; commit the trial; python3 handoff/steps/tests/step-f4b2b/plants-f4b2b.py .; tap-path.mjs; b2s smoke; pins.
- F1: see the repro under F1.
