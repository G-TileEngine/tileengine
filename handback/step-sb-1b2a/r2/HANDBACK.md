# Hand-back step-sb-1b2a r2
Step file: docs/maker/steps/step-sb-1b2a.md (sha256 a15c46d4051cd0819ec234c14a7045efc371b99320938555510849da55144aa9, 681 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 323d0254e807c42a0a8ab2beb4a4af90ec416b48 (the SB-1b2a r2 kit commit, and origin/main at the cut; parent is the stated base d7d8e21592de95f56a9b68f642b24e4bdb19a6cc)     Head commit: a89e756cca626daf54532a925081b431478b6e08     Tree: 3df3cd26a8c79bae42fb4e3ac5823746d75474a1     Branch: step/sb-1b2a-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `c61e59ccef8d20ebc90e1f4152dc6acffa680c40`, cut from d7d8e215, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit. No node_modules symlink was added.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `src/`, `docs/`, `data/`, goldens, fixtures, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. The recipe-button truncation was not changed. SB-1b2b (recipe summary, Locked palette accordion, Copy Ramps for AI) is not in this diff.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1790
pass 1790
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 434663.288095
check:floor OK (pass 1790, floor 1790)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 323d0254 is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed, because HEAD was the kit. After the code commit, `node scripts/check-diff.ts 323d0254e807c42a0a8ab2beb4a4af90ec416b48 a89e756cca626daf54532a925081b431478b6e08` printed `check:diff findings: 0 (base 323d0254)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (432 modules, 1452 dependencies; no dependency violations). The extra module is `tools/maker/sketchbook-palette.ts`.
tests/FLOOR is 1790.
`node --test tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1a-sketchbook.test.ts`: tests 33, pass 33, fail 0. The SB-1b2a file is 3 of those. The same tests also sit inside that green run.

## Step size
`bash scripts/step-size.sh 323d0254e807c42a0a8ab2beb4a4af90ec416b48` on the clean code tree: step-size: 349 changed lines (+319 -30) against 323d0254: 150-400: normal
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). Inside the 350 target and inside the 400 hard cap. The guide's own diff is this size. Tracked numstat is +125 -30; the two new files are 95 and 99 lines.
`bash scripts/step-size.sh d7d8e21592de95f56a9b68f642b24e4bdb19a6cc` prints step-size: 1203 changed lines (+1170 -33) against d7d8e215: over 500: rejected (split the step), exit 1. The extra lines are this kit's docs, which this step did not author. 349 product + 854 kit = 1203. The kit commit itself is 5 files, +851 -3: the step file, two QA kit reviews, the checklist and the slice plan. The product diff is the 349.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9611, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. An earlier run that shared the machine with green reported 4 2D canvas resizes at 390 while the GL canvas stayed 1216x2048 and texStorage2D stayed 0; the 360 walk in that same run was already 0. That run is not the result. The lines below are the solo re-run.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9612, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 13 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 12 of 13 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 12 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 11 of 12 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok

## Palette tab
Headless Chrome, hasTouch, deviceScaleFactor as named. New Demo project, More, Bake Sketchbook. No project reload. Reference is a session PNG of vertical stripes, not committed; the row shows the filename sb1b2a-ref.png and extractRefPalette returns 6 ramps. 0 page errors at all three viewports. 0 disabled buttons. 0 controls under 44 CSS px. 0 outside the viewport. 0 control-box overlap. Page scrollHeight equals the viewport height and scrollWidth equals the viewport width (844 by 390, and 800 by 360).
Tabs are three: Sketch, Palette, Debug. At 390x844 DPR 3 the boxes are Sketch 115.33x44, Palette 115.33x44, Debug 115.34x44. At 360x800 DPR 3 and at 360x800 DPR 1 they are 105.33x44, 105.33x44 and 105.34x44. The kit table's 115.33 and 105.33 are those subpixel boxes. The smallest control at every viewport is the back button (sb:close) at 45.41x44. The kit review's 48x44 is the same button under a different UI font. It is still at least 44. CSS was not changed to chase either number.
Empty Palette: the message is exactly "No reference loaded. Tap Change on Sketch to pick a picture." Guide is absent. Clear is absent. The picker is closed. 5 controls. Go to Sketch is 366x52 at 390 and 336x52 at both 360 viewports. Tapping it selects Sketch, sets data-pulse 1 on the Change button, and does not open the picker. The pulse is a CSS animation. prefers-reduced-motion turns the animation off and draws a 3px gold outline. No JS timer was added for it.
Loaded: the Sketch subtitle is "6 ramps · in Palette". The Palette head is "Reference · sb1b2a-ref.png". Guide is aria-pressed false and its text is "Guide on SketchOff". 6 ramp rows. 12 controls, 0 bad, 0 overlap, 0 disabled. The guide canvas backing store is 48 by 56 at every viewport. Its CSS border box is 58x66 at 390 and 52x59 at both 360 viewports (the 360 max-width rule shrinks the content box; padding and border stay). The picture box is 66x66 at 390 and 54x54 at 360. After tapping Guide and then ramp 0, both are aria-pressed true.
Clear: the toast textContent reads "Reference cleared · UndoUndo" because the Undo button's label sits in the same text. The message string is the specified "Reference cleared · Undo". The empty message returns. The Guide button is gone. Control count is 6 (the sketchbook controls plus Undo). 0 overlap of control boxes. At 360 the toast label wraps, so the word Undo from the message sits on a second line beside the Undo button. The existing toast is flex space-between. CSS was not changed. Undo restores guide pressed, ramp 0 pressed, the head "Reference · sb1b2a-ref.png", and the toast is gone.
Keyboard from Palette, at all three viewports: ArrowRight selects and focuses Debug. ArrowLeft selects and focuses Palette, then Sketch. End selects and focuses Debug. Home selects and focuses Sketch.
Idle while Palette is open, before the probe's own timer: 0 rAF, 0 setTimeout, 0 setInterval, at all three viewports. The 400 ms probe adds one setTimeout and no rAF or interval. The app scheduled none in that window. Undo had already cleared the existing 6000 ms toast timer. No new rAF, setTimeout or setInterval was added. Clear cancels a decode that is still in flight and bumps the ref sequence. The held reference is dropped when the toast closes.
Heap was read only at 360x800 DPR 3, from performance.memory, with no forced collection: 14.88 MiB before, 16.02 MiB after 30 Sketch/Palette clicks, 18.99 MiB after 30 more Debug/Palette clicks. The kit review's 5.87, 6.10 and 6.12 MiB was a different browser and was likely taken after a collection. These absolutes are not that number. The uncollected rise is not treated as a leak. No product file was changed to chase it.
The ramp name shirt_green ellipsizes in the 72px name column. That was not fixed. The recipe-button truncation was not fixed.
PNGs in this folder: `390-dpr3-empty.png`, `390-dpr3-loaded.png`, `390-dpr3-cleared.png`, `390-dpr3-undo.png`, and the same four names with `360-dpr3-` and with `360-dpr1-`.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck, and again on its own).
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

## Shipped tests (sha256)
2868d453b7e7c2929675168ae49124a9eb32a35bc7cc559e14504ed6a725ecf1  tests/tools/sb-1b2a-palette-tab.test.ts
c885dc8300961f3dfca63f74c54340b476d692a46e64d8c876ef98c8b74cb9d9  tests/FLOOR
da7a90b26b87a289f45781e61c534d767c4f4633101530d7d1c78a7bad532da7  tools/maker/sketchbook-palette.ts
Git blobs match the Files table: sketchbook-palette.ts 5cd6d2881a93472e5eddbd8d6da79c07c02373db, sketchbook.ts 56a2549dbade99c551b53be480a7e38f99d1fc02, sketchbook-debug.ts a0bea5b1dc4ba5a7b52898492be88a1a93b221eb, sketchbook-ref.ts c10c784495b0bc4ee68c870ebb4d6e5a4cd2e2aa, home.ts ba02f3587fd3a40c826a3afa0d3c59db57a37a1f, app.css d5a840638ead8c771f568f629ab798bb8dac0d37, sb-1b2a-palette-tab.test.ts ce25fc46547cd564f02733cf2f601a6f7336ddd8, sb-1b1-debug-tab.test.ts 0a97b6033a1f8a07affed141bba35ee01ef46838, sb-1r-ref-row.test.ts ecef009cabc14f11f93a9457caf1a1ad5f0381ad, tests/FLOOR c670086acd059adb0d2f11d35266705a88248e28.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product diff against the Files table, the seven pins, empty and loaded cards, Guide default Off, Clear plus Undo, the three-tab keys, the kept scroll listener, worker cancel, CSS tokens, `class="pick"`, no `kind ===`, no new timer, Law 12 and Rule 8, `check:diff`, and the Play pill. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing. Product `??` rights are names or null. One test line `?? false` sits outside the law dirs, and false is not in the bare set the checker flags.
- Self-review: Done means, Palette tab part A: a third tab, the Reference card, Guide on Sketch, ramp highlight, Clear Reference plus Undo: done. 3/3 SB-1b2a tests pass, and 33/33 with the named neighbours. Acceptance step size 349 (+319 -30), 150-400 normal, inside the 350 target and the 400 cap: done. Green 1790/0, floor 1790, tools tsc 0, depcruise src tools 0 (432 modules, 1452 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9611, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9612, 14 ok: done. Chrome at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1, with reference, without reference, Clear plus Undo, 3-tab keys, idle and heap: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 349 product lines, inside the 350 target and the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The ten files are the Files table and nothing else. No schema or version change. No CN. No `src/` edit, so no phone rows. The recipe-button truncation was left as it is. SB-1b2b was not started.
The step-size command named in the guide, run against the kit commit, is 349. The same command against d7d8e215 also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. New `??` rights are names or null. `check:diff` findings are 0. One statement per line. No trailing blank line on the ten files. Inputs are not mutated.
Guide defaults Off, stays across tab and recipe switches, and resets Off on reopen, on Clear, and when a new reference loads. Copy Ramps for AI is not in this step. Clear is immediate, uses the existing toast timer, and Undo restores the reference, the guide flag and the selection. Empty state has no disabled button. Go to Sketch pulses Change and does not open the picker. SB-1b1 scroll intent is still the one scroll listener. The Play pill aria-label is still Test. chrome.ts is not in the diff.
The back-button width 45.41 against the review's 48, the guide and picture border boxes, the toast wrap at 360, and the heap absolutes are measurement notes. CSS was not edited. The shirt_green ellipsis was not fixed.
The browser path for the smokes and the UI check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages. main was left at the kit commit.

## Next step
Nothing after SB-1b2a was started.
