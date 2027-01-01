# Hand-back step-sb-1b2b r1

Step file: docs/maker/steps/step-sb-1b2b.md (sha256 3e26e0948321621ed2eef5ae6cf7194bad0dfa554426f24ff958009a5b0d797d, 682 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 47d0efa20411d4aaab0cad051005b917e8912530 (the SB-1b2b r1 kit commit, and origin/main at the cut; parent is the stated base ff31ea7fceda8e9290ffab25ad653a34e5ff9046)     Head commit: 0b6050b34a18615cf2634c51cff6f1954f817727     Tree: 34a4dc137319d696d1bd27747901a3953e619210     Branch: step/sb-1b2b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `aaeda838aa024a084e2710e69172b19e458ebbbc`, cut from ff31ea7f, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `src/`, `docs/`, `data/`, goldens, fixtures, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. SB-1b2a, SB-1b1 and SB-1r behaviour was left in place. The recipe-button name wrap is the one CSS line in this diff. The ramp-name ellipsis was not changed.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1796
pass 1796
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 376089.084524
check:floor OK (pass 1796, floor 1796)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 47d0efa2 is the base itself (main): only uncommitted lines are checked)
After the code commit, `node scripts/check-diff.ts 47d0efa20411d4aaab0cad051005b917e8912530 HEAD` printed `check:diff findings: 0 (base 47d0efa2)`. The same command against ff31ea7f, run on the uncommitted tree, printed `check:diff findings: 0 (base ff31ea7f)`.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (432 modules, 1452 dependencies; no dependency violations). Same module count as SB-1b2a: this step edits `tools/maker/sketchbook-palette.ts` and does not add a module.
tests/FLOOR is 1796.
`node --test tests/tools/sb-1b2b-palette-part-b.test.ts tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1a-sketchbook.test.ts`: tests 39, pass 39, fail 0, duration_ms 4598.360441. The SB-1b2b file is 6 of those, including M1 and M2. The same tests also sit inside that green run.

## Step size
`bash scripts/step-size.sh 47d0efa20411d4aaab0cad051005b917e8912530` on the clean code tree: step-size: 379 changed lines (+326 -53) against 47d0efa2: 150-400: normal
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). Above the 350 target, inside the 400 hard cap. EA ruling SB-1b2b-R3: the lines over 350 are the toast ownership model plus the M1 and M2 tests. The step was not split.
`bash scripts/step-size.sh ff31ea7fceda8e9290ffab25ad653a34e5ff9046` prints step-size: 1349 changed lines (+1296 -53) against ff31ea7f: over 500: rejected (split the step), exit 1. The extra lines are this kit's docs, which this step did not author. 379 product + 970 kit = 1349. The kit diff is three files, +970: the step guide (682), the first kit review (129) and the rework review (159). The product diff is the 379.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9622, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9623, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 10 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 10 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok
SMOKE PASS

## Palette tab part B
Headless Chrome, hasTouch, deviceScaleFactor as named. New Demo project, recipe set to Stone Lantern (Pagoda) when it was not already that recipe, More, Bake Sketchbook. Reference upload is the same 6-ramp picture used for SB-1b2a (the file name shown in the UI is sb1b2a-ref.png). 0 page errors at all three viewports. 0 disabled controls. Page scrollHeight equals the viewport height and scrollWidth equals the viewport width (844 by 390, and 800 by 360).
Sketch recipe button: text `Stone Lantern (Pagoda)`, height 48, horizontal clip 0 (scrollWidth minus clientWidth), white-space normal. Width is 252.25 at 390 and 222.25 at both 360 viewports. The 1-line wrap fix is doing that. CSS was not edited further.
Recipe card on Palette: title `Stone Lantern (Pagoda) · v2`. The canvas is 48 by 48 in its width and height attributes. The border box measures 50 by 50 because the rule adds a 1 px border. No subtitle until a ramp is selected, then `Selected ramp: highlights on Sketch`.
Empty thumb bar, all three viewports: Go to Sketch is `btn primary`, Copy Ramps for AI is `btn ghost`, one primary in the palette panel. Guide and Clear are absent. The empty message is exact. Locked palette `aria-expanded` is false. At 390 each bar button is 179 by 52. At both 360 viewports each is 164 by 52. Visible controls 7. Smallest is `sb:close` at 45.41 by 44. Nothing under 44. 0 overlap. 0 outside the viewport.
Accordion, keyboard, all three viewports: Enter opens it and focus stays on `sb:pal:lock`. Space closes it, the list is gone, and focus stays. Enter opens it again and focus stays. Open list: 38 rows, 5 used (leaf, glass, stone, glow, petal_pink), inner clientHeight 148, scrollHeight 1374. Visible controls still 7. 0 overlap.
Loaded, after selecting ramp 0: head `Reference · sb1b2a-ref.png`, subtitle present, ramp 0 pressed, accordion closed again, 6 ramp rows. Clear Reference is ghost and Copy Ramps for AI is primary. Bar sizes match the empty bar (179 by 52 at 390, 164 by 52 at 360). Sketch subtitle before the switch was `6 ramps · in Palette`. Visible controls are 14 at 390 (every button is in view). At both 360 viewports the visible count is 13: one ramp row sits fully outside the ramp list's own box, which is the clipped-row case the guide names. 0 overlap among the visible controls. 0 under 44. The ramp name column still ellipsizes `shirt_green`. That column was not part of the recipe-button wrap fix and was not changed.
Copy with the clipboard path: toast text `Copied 6 ramps for AI.`, 0 Undo buttons, no inline box. After that toast was dismissed, scrollTop on the ramp list was set to 200 and clamped by the list. The inline path (clipboard rejected, execCommand false) then kept that scroll: 30 to 30 at 390 (clientHeight 268, scrollHeight 298) and 67 to 67 at both 360 viewports (clientHeight 231, scrollHeight 298). The guide's 33 and 36 are that same keep, measured on a list with a different overflow in another browser. The textarea is readonly. The message is `Select and copy the ramps below.` The first line is `Reference: sb1b2a-ref.png (96×96, 6 ramps)` and the text is 7 lines. No toast, 0 Undo buttons.
Delete from My games, all three viewports: toast shows `Deleted · Undo` with 1 Undo button, 78.83 by 48 (the kit review's 75 by 48 is the same button under another UI font). The element's textContent also includes the button label, so it reads `Deleted · UndoUndo`. Undo restores the project: the card name is `My game` and the toast is gone. At 360 by 800 DPR 1 the first read was taken before that paint settled; a following tap, waited until the card name was back, showed the same restore and an empty toast. 0 page errors.
Idle on the inline-fallback palette, no toast showing, all three viewports: before the probe, 0 rAF, 0 setTimeout, 0 setInterval. After the 400 ms probe, setTimeout is 1 (the probe) and rAF and setInterval stay 0. The app scheduled none in that window. The only product timer is the existing 6000 ms toast timer, and it was not running.
Heap, 30 then 30 Locked-palette toggles. `performance.memory` before a collection moves around (this shell reported about 11 to 16 MiB). After `HeapProfiler.collectGarbage`, CDP used size in MiB:
390×844 DPR 3: 6.52, then 6.59, then 6.63.
360×800 DPR 3: 6.52, then 6.59, then 6.64.
360×800 DPR 1: 6.52, then 6.59, then 6.64.
The kit review's forced-GC series was 6.34, 6.40, 6.46, 6.48. Same shape, a little higher in this shell. `performance.memory` after that collection sits near 10.42, 10.49 and 10.54. Nothing was edited to chase either series.
PNGs in this folder: `390-dpr3-empty.png`, `390-dpr3-loaded.png`, `390-dpr3-accordion.png`, `390-dpr3-fallback.png`, `390-dpr3-delete.png`, and the same five names with `360-dpr3-` and with `360-dpr1-`.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck, and a separate run).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f, blob 879c838a48e8a6273c7ca34d8096c1d44dbdd0fe.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f, blob 04c152c4f479f918dcf02f5d9664b5a13a9b567d.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change.

## Shipped files
Git blobs match the Files table: sketchbook-palette.ts 618c814af6de923ef54ec464706193bced3ad909, sketchbook.ts 4aeb3d5ab62857e0dd58acd2df9974e52093afec, home.ts 3aa60fb33ab69f351c926284fe28e7702947a280, app.css c27fd1f23b8747e4113b4deff8fe04e652b95c2b, sb-1b2b-palette-part-b.test.ts b1541ede380371f92e897caeeecf49d4bff3bb2d, tests/FLOOR b4c6992e70a85109ce93ea5cd60d637566337372.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product diff against the Files table, the seven pins, the toast ownership model, copy fallback, accordion focus, Law 12, Rule 8, CSS tokens, `class="pick"`, one primary, and step size. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, recipe card, locked palette, Copy Ramps for AI with the three fallbacks, live thumb bar, and the recipe-button wrap: done. 6/6 SB-1b2b tests pass, and 39/39 with the named neighbours. Acceptance step size 379 (+326 -53), 150-400 normal, above the 350 target and inside the 400 cap for the reason in Step size: done. Green 1796/0, floor 1796, tools tsc 0, depcruise src tools 0 (432 modules, 1452 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9622, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9623, 14 ok: done. Chrome at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1, empty, loaded, accordion, inline fallback with scroll kept, delete Undo, idle and heap: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 379 product lines, above 350 and inside the 400 cap because the toast model and the M1/M2 tests are those lines, not split, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The six files are the Files table and nothing else. No schema or version change. No CN. No `src/` edit, so no phone rows.
The step-size command named in the guide, run against the kit commit, is 379. The same command against ff31ea7f also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. New `??` rights are names or null. `check:diff` findings are 0. One statement per line on the new toast helpers. The packed `home.ts` lines this step edits were already packed on the base; the kit review logged them, and `check:diff` accepts them. No trailing blank line on the six files.
The back button measures 45.41 by 44 here and 48 by 44 in the kit review. The Undo button measures 78.83 by 48 here and 75 by 48 there. Both are the same controls under a different UI font. Nothing is under 44. CSS was not changed to chase those widths.
The kept ramp-list scroll is 30 at 390 and 67 at 360, not the guide table's 33 and 36. Setting scrollTop to 200 clamps to the list's own max, and the inline re-render keeps that value. The list's overflow differs by font. CSS was not changed.
Heap absolutes differ from the kit review by a few tenths of a MiB after a forced collection. The shape is the same. CSS and product code were not changed to chase them.
Chromium revision 1259 was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages. The checklist tick was not applied.

## Next step
Nothing after SB-1b2b was started.
