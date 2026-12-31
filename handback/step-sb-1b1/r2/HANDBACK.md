# Hand-back step-sb-1b1 r2
Step file: docs/maker/steps/step-sb-1b1.md (sha256 a0a95e883f3873dc3c7abc1c0af18507f9d5559990a2ef6d4a8a248bdca85f11, 644 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 8171c5bb0238142977677dcaa8d97df889412ae4 (the SB-1b1 r2 kit commit, and origin/main at the cut; parent is the stated base cc7ef9c2904393fcfe42ed53b4e81db9894a35a8)     Head commit: f2e5ffc4c722772561b2877437324ea30b49ef58     Tree: 75b4d91199f9e18c235fab1e00659f06f591896a     Branch: step/sb-1b1-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `1383bd1cc0c082b70369561b0803d9a5d17d1a90`, cut from cc7ef9c2, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/`, `docs/`, `data/`, goldens, fixtures, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. The recipe-button truncation was not changed.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1787
pass 1787
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1787, floor 1787)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 8171c5bb is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (431 modules, 1447 dependencies; no dependency violations). The extra module is `tools/maker/sketchbook-debug.ts`. The guide's older 430 count is src plus tools before this file.
tests/FLOOR is 1787.
`node --test tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts`: tests 30, pass 30, fail 0. The SB-1b1 file is 4 of those. The same tests also sit inside that green run.

## Step size
`bash scripts/step-size.sh 8171c5bb0238142977677dcaa8d97df889412ae4` on the clean code tree: step-size: 385 changed lines (+366 -19) against 8171c5bb: 150-400: normal
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). Above the 350 target, inside the 400 hard cap. The guide's own diff is this size. The lines over 350 are the scroll-intent fix (SB-1b1-R1). The step was not split.
`bash scripts/step-size.sh cc7ef9c2904393fcfe42ed53b4e81db9894a35a8` prints step-size: 1249 changed lines (+1230 -19) against cc7ef9c2: over 500: rejected (split the step), exit 1. The extra lines are this kit's docs, which this step did not author. 385 product + 864 kit = 1249. The product diff is the 385.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9601, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9602, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.

## Debug tab
Headless Chrome, hasTouch, deviceScaleFactor as named. New Demo project, recipes written beside the project's own recipes, project reopened from My games (the editor, not Test), More, Bake Sketchbook, Sketch tab picker, then Debug. Pagoda is `stone-lantern@2`. Wide Wall is an unsaved session copy of that recipe with id `wide-wall`, version 1, size 80×32. Tall Pine is the same with id `tall-pine`, size 40×140, used only for the vertical scroll check. Neither copy was committed. 24 panel views (Pagoda and Wide Wall, 4 panels, 3 viewports): 0 pixel mismatches against `resolveDebugPanel` drawn with nearest-neighbour. 0 page errors. One tablist. No `.sb-roll-strip` on Debug. Page scrollHeight equals the viewport height and scrollWidth equals the viewport width at all three sizes. No sketchbook button was under 44 CSS px, and none sat outside the viewport.
Tabs are 175×44 at 390 and 160×44 at 360, both DPR 3 and DPR 1. Debug is selected. The four chips are `class="pick"`. At 390 each is 87×44. At 360 each is 79.5×44. Header meta is the panel name plus the true sprite size, never the scaled canvas.
390×844 DPR 3, stageW 338. Pagoda 23×30: Silhouette, Grey and Onion 92×120 at 4×; 1× / 4× is 116×120, scale 1, not stacked. Wide Wall 80×32: Silhouette, Grey and Onion 320×128 at 4×; 1× / 4× is stacked 320×161, scale 1. Meta `23×30` and `80×32`.
360×800 DPR 3 and DPR 1, stageW 308. Pagoda canvases are the same 92×120 and 116×120. Wide Wall Silhouette, Grey and Onion are 240×96 at 3×. Stacked 1× / 4× is 320×161. Meta unchanged.
Scroll, values `[scrollLeft, scrollTop]`. Wide Wall 80×32, set scrollLeft 12 on 1× / 4×, then Onion, Silhouette, 1× / 4×:
390×844 DPR 3: `[0,0] → [0,0] → [0,0] → [0,0]` (320 fits in 338, so 12 clamps to 0).
360×800 DPR 3: `[12,0] → [0,0] → [0,0] → [12,0]`.
360×800 DPR 1: `[12,0] → [0,0] → [0,0] → [12,0]`.
Tall Pine 40×140, set scrollTop 61 on Silhouette, then Grey, Silhouette:
390×844 DPR 3: `[0,17] → [0,17] → [0,17]` (61 clamps to 17).
360×800 DPR 3: `[0,61] → [0,61] → [0,61]`.
360×800 DPR 1: `[0,61] → [0,61] → [0,61]`.
After that, back on Wide Wall 1× / 4× with scrollLeft 12, Sketch then Debug keeps the position: `[0,0]` at 390 and `[12,0]` at both 360 viewports. Switching to Pagoda and back to Wide Wall, still on 1× / 4×, shows the same `[0,0]` or `[12,0]`. Close and reopen Bake Sketchbook, then Debug: `[0,0]` at all three viewports (tab, panel and scroll reset).
Keyboard at 360×800 DPR 3, focus on `#sb-tab-debug`: ArrowLeft selects Sketch (`#sb-tab-sketch` aria-selected true, focus `sb-tab-sketch`). End selects Debug (`#sb-tab-debug` aria-selected true, focus `sb-tab-debug`). The picker lives on the Sketch tab, so ArrowLeft again, then the picker opens. First Escape closes the picker only (picker gone, Sketchbook still open). Second Escape closes the Sketchbook.
Idle while Debug is open, before the probe's own timer: 0 rAF, 0 setTimeout, 0 setInterval. The 400 ms probe adds one setTimeout and no rAF or interval. No `src/` timer was added.
The long Pagoda name is clipped by the existing ellipsis (the 360 shot shows Stone Lante…). Wide Wall fits. That truncation was not fixed. No CSS was changed to chase it.
PNGs in this folder, one per panel: `390-dpr3-pagoda-silhouette.png`, `390-dpr3-pagoda-valueCheck.png`, `390-dpr3-pagoda-stageZoom.png`, `390-dpr3-pagoda-onionFoot.png`, `390-dpr3-wide-silhouette.png`, `390-dpr3-wide-valueCheck.png`, `390-dpr3-wide-stageZoom.png`, `390-dpr3-wide-onionFoot.png`, and the same eight names with `360-dpr3-` and with `360-dpr1-`.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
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
dd26c57b79ea85dc744e93c957f8738ae5e805d685d773bfcdfd5c057456a319  tests/tools/sb-1b1-debug-tab.test.ts
b7f9c0660a70cda128ecc9cca3118a0d6b647ade122e81cdeadc9d4cfa16f272  tests/FLOOR
11be6cd1ad8e63ec26f7aa9fbfe3a9318400dc0549802511ea562fbc5368e9fd  tools/maker/sketchbook-debug.ts
Git blobs match the Files table: sketchbook-debug.ts 8a26435a388ad31c92236891c06a2b8267b6b348, sketchbook.ts 13106baf1fca130420747f17d90d90b08add65f5, home.ts e8c00132cf2e05b4f9d8fd506682c698d0cfb604, app.css 6a8b854849503ebc4c5249b2c7af53f27049814b, sb-1a-sketchbook.test.ts 4ca5bb036ea570f557f19685e29b661587efd7c0, sb-1b-roll-ref.test.ts 42cdea161b9a2c1f802c4347ce01124e2664f354, sb-1r-ref-row.test.ts 8801acbfa0adf0692dc1d90914de6aaaa4a17814, sb-1b1-debug-tab.test.ts bd1dbfce343601c144813e2e6a9c8eceeddde1e1, tests/FLOOR 2b8bb9e2cd8de8f58bf4a43e0f531b4330649868.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product diff against the Files table, the seven pins, CSS tokens, `class="pick"` chips, no `kind ===`, no new timer, the one scroll listener and `SB_DEBUG_DEFAULTS.defaultScroll`, Law 12 and Rule 8, `check:diff`, and play-stage plus the Play pill. Result: PASS on all 7 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, Debug tab plus the Sketch/Debug tab bar, four panels, scroll intent kept across panel, tab and recipe changes and reset on reopen: done. 4/4 SB-1b1 tests pass, and 30/30 with the named neighbours. Acceptance step size 385 (+366 -19), 150-400 normal, above the 350 target and inside the 400 cap for the reason in Step size: done. Green 1787/0, floor 1787, tools tsc 0, depcruise src tools 0 (431 modules, 1447 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9601, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9602, 14 ok: done. Chrome at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1, 0 pixel mismatches, scroll tables as the guide, keyboard and Escape order: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 385 product lines, above 350 and inside the 400 cap because the guide's scroll-intent fix is those lines, not split, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The nine files are the Files table and nothing else. No schema or version change. No CN. No `src/` edit, so no phone rows. The recipe-button truncation was left as it is.
The step-size command named in the guide, run against the kit commit, is 385. The same command against cc7ef9c2 also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. New `??` rights are names. `check:diff` findings are 0. One statement per line. No trailing blank line on the nine files.
A viewport resize that clamps scroll is treated as user input. That is the kit review's note, not a change this step made.
The browser path for the smokes and the UI check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after SB-1b1 was started.
