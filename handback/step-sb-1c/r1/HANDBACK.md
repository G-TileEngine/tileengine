# Hand-back step-sb-1c r1

Step file: docs/maker/steps/step-sb-1c.md (sha256 8fe546f1c24a74f10760b1d0db7675530074d710ff37fdbcc71e26fd39b947fc, 742 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: c7c953afee6c42b77045a8c704b1d4610c2d6f49 (the SB-1c v3 kit commit, and origin/main at the cut; parent is the stated base 87aedc806d0753c733e828d4f8d5e3ec6cb26e88)     Head commit: 24f4386f925fa2cf593ed1843eb0732dff86f0f8     Tree: 054ceabfe4b094f9b5110ad404b1a50fa90129d7     Branch: step/sb-1c-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `b72a514a744fa9b2e3884279b773436f5850ded8`, cut from 87aedc80, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/`, `docs/`, `data/`, goldens, fixtures, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. No checklist tick.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1806
pass 1806
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 408477.572039
check:floor OK (pass 1806, floor 1806)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD c7c953af is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 87aedc806d0753c733e828d4f8d5e3ec6cb26e88 24f4386f925fa2cf593ed1843eb0732dff86f0f8` printed `check:diff findings: 0 (base 87aedc80)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (433 modules, 1457 dependencies; no dependency violations). The extra module is `tools/maker/sketchbook-health.ts`.
tests/FLOOR is 1806.
`node --test` of the eight named sketchbook files: tests 49, pass 49, fail 0, duration_ms 6806.955352. The SB-1c file is 10 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh c7c953afee6c42b77045a8c704b1d4610c2d6f49` on the clean code tree: step-size: 400 changed lines (+369 -31) against c7c953af: 150-400: normal
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). It is the 400 hard cap and above the 350 preferred target. EA ruling SB-1c-R1, in the guide, says this ships as one step: the UX rulings fit in 400 counted lines without compacting statements, and splitting would repeat the Debug shell wiring. The step was not split.
`bash scripts/step-size.sh 87aedc806d0753c733e828d4f8d5e3ec6cb26e88` prints step-size: 1281 changed lines (+1250 -31) against 87aedc80: over 500: rejected (split the step), exit 1. The extra lines are this kit's docs, which this step did not author. 400 product + 881 kit = 1281. The kit commit is docs/maker/steps/step-sb-1c.md (+742) and docs/qa/step-sb-1c-v3-kit-review.md (+139). The product diff is the 400.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9621, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9622, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 12 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 11 of 12 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 12 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 11 of 12 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok

## Debug additions
Headless Chrome, hasTouch, deviceScaleFactor as named. New Demo project, More, Bake Sketchbook, Choose a recipe, Moss Crate, Debug. 0 page errors. Page scrollHeight equals the viewport height and scrollWidth equals the viewport width at all three sizes (844 by 390, and 800 by 360). No sketchbook button was under 44 CSS px. The stage Test control stays the existing dock button under the scrim. The Debug sheet has one primary, Copy checks.json.
Default Debug is Silhouette, Art Health open. Header `Silhouette · 19×27`. Score 76, warning count 2, 1× OK. 19 sketchbook buttons. Copy checks.json and Copy Macros for AI are 179×52 at 390 and 164×52 at 360. Silhouette to Grey gap is 8 px. Sketch to Palette tab gap is 8 px. Smallest Debug chips at 360 are Grey, 1× / 4× and Onion at 70.91×44. The back button measures 45.41×44 at all three viewports. The kit table's 48×44 is that same back control under another UI font. 45.41 is still at least 44. CSS was not changed.
The Macros toggle sits below the viewport on the default view (scrolling content, as the guide allows). At 360 the Foot gap row ends at y 734 and the copy buttons start at y 738, a 4 px layout distance. The Debug body clips that row, so the visible gap from the clip to the bar is larger. The kit review recorded the same 734 / 738 pair and did not treat it as a must-fix. CSS was not changed.
Op-ID, tap on sprite pixel 4,4: note `Step 1 · crate`, header `Op-ID · 19×27`. At 390 the ? button is display none. At both 360 viewports the note is one ellipsized line and ? is 44×44, aria-expanded false. Tapping it sets aria-expanded true and leaves focus on sb:dbg:note. Tapping it again sets aria-expanded false and leaves focus there.
After that Op-ID tap, the first Art Health row is Fill ratio and it is fully inside the viewport. At 390 its box is y 569–665. At 360 its box is y 598–694, above the copy bar at y 738. The kit's boxes were 572–644 and 598–686. The top at 360 matches. The row is taller here because the message wraps under this font. CSS was not changed.
Marks: header `Marks · 19×27`. Tapping Fill ratio sets that row aria-pressed true and stays on Marks. Normals: header `Normals · 19×27`, and the canvas has no tap action.
Show M5 opens Macros. Eight rows, M1 through M8, M5 marked, M9 absent. Copy Macros for AI toast text is `Copied macros for AI.` with 0 Undo buttons. With clipboard and execCommand blocked, Copy checks.json shows a read-only textarea, aria-label checks.json, message `Select and copy the text below.`, and the text starts `{` then `"kind": "recipe-lint"`. That path shows no Undo toast.
Enter then Space on Art Health left focus on sb:dbg:health both times. Enter closed it. Space opened it again.
Palette, with no reference loaded: the lock pill is a span, class `sb-pill ok`, text `✓ Palette lock`, not a button. The fail form `✗ Palette lock · N` with the danger tokens is the unit test, not this passing recipe.
Idle, quiet window after the copy toast had already expired: 0 new rAF, 0 new setTimeout, 0 setInterval. The one setTimeout counted earlier was the existing 6000 ms toast timer. No new timer was added in the product.
Heap after three CDP collections, then 30 Debug toggles and four more batches of 30. performance.memory MiB, then CDP used MiB. 390: 11.16 / 7.27, 11.16 / 7.27, 11.24 / 7.36, 11.29 / 7.40, 11.34 / 7.45, 11.33 / 7.45. 360 DPR 3: 11.17 / 7.28, 11.16 / 7.28, 11.24 / 7.36, 11.28 / 7.40, 11.34 / 7.45, 11.33 / 7.45. 360 DPR 1: 11.17 / 7.28, 11.16 / 7.28, 11.25 / 7.36, 11.29 / 7.40, 11.34 / 7.45, 11.34 / 7.45. The guide's 10.48 to 11.58 performance.memory table is another browser. CDP here starts near the kit review's 7.15 and the last samples flatten. These toggles are lighter than that review's copy-inclusive rounds, so the path is not that 7.153 to 7.728 table. No heap fix. No product file was changed to chase a number.
PNGs in this folder: `390-dpr3-default.png`, `390-dpr3-opid.png`, `390-dpr3-marks.png`, `390-dpr3-normals.png`, `390-dpr3-macros.png`, `390-dpr3-fallback.png`, `390-dpr3-palette.png`, and the same seven names with `360-dpr3-` and with `360-dpr1-`.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck, and the standalone run).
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
fba0f7035864690dbaeb17df1af6be0c49f11b1de9971eb2398e5d61ceaaf9ac  tests/tools/sb-1c-debug-additions.test.ts
fdcf29aab2f2414222fa3e081d3d2fbb67bdb95d7b0850c8f7d02b2ebe3512aa  tests/FLOOR
a5c017567d3a35856e651eb16829401d082a6605a4e94b535b664f1a1580bfa7  tools/maker/sketchbook-health.ts
Git blobs match the Files table: sketchbook-health.ts 97171264b683740aa6306b889939cd73932223d0, sketchbook.ts dedba45bc359db0bd9ca32bfdb47e7e0b9da1949, sketchbook-debug.ts 87a2d6764703a04801416f4e9bdcc47f244a43ba, sketchbook-palette.ts 2207190b9d5707282e60a4d662cc27975ccab164, home.ts e45f92127e73532db2702d5eee771935c48bd51e, app.css 16d7a1e1c53c1d5f4f84d196cdee24ee536d37e9, sb-1c-debug-additions.test.ts b4f60f55c8efcf83cc6e48c2e3aec225ea968782, sb-1b1-debug-tab.test.ts 4d274ac1ee48deb006b577100db858a32be9df93, tests/FLOOR 8522d8c37137a8d33d4a51ed3bd5e8bc3436dc46.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product diff against the Files table, the seven pins, the UX rulings (fail pill, omitted fix line, Show M map, fails outside the inner scroll, ? note), copy toast with no Undo, Law 12 and Rule 8, no new timer, Law 10, and the Play pill. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, Op-ID, Marks, display-only Normals, Art Health, Macros M1–M8, Copy checks.json, Copy Macros for AI, and the paletteLock pill: done. 10/10 SB-1c tests pass, and 49/49 with the named neighbours. Acceptance step size 400 (+369 -31), at the 400 cap and above the 350 target for the reason in Step size, not split: done. Green 1806/0, floor 1806, tools tsc 0, depcruise src tools 0 (433 modules, 1457 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9621, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9622, 14 ok: done. Chrome at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1, the measurements above: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 400 product lines, at the hard cap and above 350 because SB-1c-R1 keeps it one step, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The nine files are the Files table and nothing else. No schema or version change. No CN. No `src/` edit, so no phone rows.
The step-size command named in the guide, run against the kit commit, is 400. The same command against 87aedc80 also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. New `??` rights are names. `copyLabel: ""` is a plain initializer, not `??`. `check:diff` findings are 0. One statement per line. The two legacy lines that already declared `res`, `cw` and `ch` together only gained the extra argument. No trailing blank line on the nine files.
The back-button width, the taller Fill ratio row, and the heap absolutes differ from the kit's browser. They were measured and not chased. The 4 px Foot-gap to copy-bar distance is the kit review's non-blocking note.
The browser path for the smokes and the UI check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after SB-1c was started.
