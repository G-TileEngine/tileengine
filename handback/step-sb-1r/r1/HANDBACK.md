# Hand-back step-sb-1r r1
Step file: docs/maker/steps/step-sb-1r.md (sha256 74ec82cc2f3a096c61c6547d8ad0cd58ebd40600c07466479129523f85e581b8, 664 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 9e61ed27854dcb05ab72cef52eb064b54709a503 (the SB-1r r1 kit commit, and origin/main at the cut; parent 36e99d64738385449527b2c1796881f34d20fab6 is the docs-only CN-040 commit, whose parent is the stated base 49f7b4ab9469febbadec6e2ba4bc65d73526d02c)     Head commit: d547d5d656f884629b01f0c91a52f74e80e637cb     Tree: 5f7b808fa338b086747a00bb321864485181e9e7     Branch: step/sb-1r-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `a962d3e0ba811a05be3cbcd639bf384bdba60423`, cut from 49f7b4ab, before the CN-040 docs commit and this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The nine working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. No Debug tab, no tab bar, no Palette, no focus trap. Session-only: the reference writes nothing to the project.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the nine trial blobs above).
tests 1775
pass 1775
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1775, floor 1775)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 663 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 9e61ed27 is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (430 modules, 1442 dependencies; no dependency violations, no circular import). The guide's 430 module count matches.
tests/FLOOR is 1775.
`node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: tests 40, pass 40, fail 0. The SB-1r file is 6 of those. The same 40 also sit inside that green run.

## Step size
`bash scripts/step-size.sh 9e61ed27854dcb05ab72cef52eb064b54709a503` on the clean code tree: step-size: 386 changed lines (+377 -9) against 9e61ed27: 150-400: normal
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). It is the guide's trial size (386, +377 -9). Above the 350 soft target, inside the 400 hard cap.
`bash scripts/step-size.sh 49f7b4ab9469febbadec6e2ba4bc65d73526d02c` prints step-size: 1621 changed lines (+1607 -14) against 49f7b4ab: over 500: rejected (split the step), exit 1. The extra lines are the CN-040 docs commit and this kit's docs, which this step did not author. 386 product + 216 CN-040 + 1019 kit = 1621. The product diff is the 386.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9561, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. 2D canvas resizes 0 on the zoom walk at 390 and at 360. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9562, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.

## Headless Chrome
Stone Lantern, Reference row plus Roll 4 strip plus thumb bar, after a fresh Demo project, More, Bake Sketchbook, recipe switch, then Roll 4 Variants. Port 9563. VIEW PASS, 0 FAIL. 0 page errors. No tab bar. No page scroll. 0 overlaps. 0 studio overflow. 0 controls outside. 0 controls under 44x44. Reference row width and height match the guide (366x64 and 336x64). The row sits 2 px lower than the guide's y. Tile widths, right edges, thumb-bar boxes and tile bottoms match the guide. Tile height is 78, not the guide's 80, and the tile top is 2 px lower, on this headless shell. Segoe UI is not installed, so the 0.74rem mark and the Change label use the fallback sans. Change measured 84.8x44 rather than the guide's 78.67x44, still at least 44 and inside the row. The CSS blob was not changed.
390x844 DPR 3: reference row left 12 top 612 w 366 h 64, right 378. Change 84.8x44 at left 282.2 top 622. Tiles 87x78, y 686..764, right 378. Bake and Roll 4 Variants 179x52, y 782..834. Bottom 834 of 844.
360x800 DPR 3: reference row left 12 top 568 w 336 h 64, right 348. Change 84.8x44 at left 252.2 top 578. Tiles 79.5x78, y 642..720, right 348. Bake and Roll 4 Variants 164x52, y 738..790. Bottom 790 of 800.
360x800 DPR 1: same boxes as DPR 3.

## M1
A generated 4000x3000 JPEG (smooth gradient, not the QA photo bytes) was picked with Change on Stone Lantern after Roll 4, at 390x844 DPR 3. Long tasks were counted from the file change onward. Main-thread createImageBitmap calls 0. Main-thread object URLs 0. The worker path produced 6 ramps. Idle requestAnimationFrame over the next 400 ms: 0.
1x CPU throttle, full load: longest main-thread long task 0 ms, 0 long tasks at least 50 ms, total 8232 ms, workers created 1 and terminated 0 (the idle worker stays until Close, as the rework review describes).
4x CPU throttle, full load: one long task of 53 ms (the busy paint under 4x; the v2 kit review recorded the same 53 ms busy paint), total 8615 ms, workers 1 created and 0 terminated, 6 ramps. Well under 1 s. Not the trial's 0 ms, and not a main-thread decode.
Close during Reading at 4x, measured from the touch to the studio leaving the page, with no harness wait after the tap: busy row was showing, tap to closed 99.2 ms, workers 1 created and 1 terminated, main-thread bitmaps 0, object URLs 0. Reopen after 1.5 s shows No reference, so the late result was dropped. Two long tasks of 54 ms each (busy paint and the close) stayed under 1 s. The trial's close was 56.3 ms. 99.2 ms is the same prompt close on this shell, not a blocked decode.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change.

## Shipped tests (sha256)
9d4723027f2826003225571f0eeedd7c4d1cb1a9be1f63ba743ca1156aae02bb  tests/tools/sb-1r-ref-row.test.ts
8fa7cbeb3883b2fe4dc32dacb610ca2a41667c331db49f89690fa51acc442eee  tests/FLOOR
Git blobs match the Files table: tests/FLOOR 23f6521b133e0309984184c1de65dae0e4325e6b, sb-1b-roll-ref.test.ts 3b6f549328e99c24faa30cda493dfc3c3030ab77, sb-1r-ref-row.test.ts 6365e330de2d698284d9662a7856f37e0d331de4, app.css 447776666e1e5199eafb5966c63d75d9d8211ba5, build.ts e40783974856c254acf886f669c8b20adcb0b257, home.ts 76b409bf2f9e5831a24850ea220e600404f6d18a, sketchbook-ref-worker.ts 7bb27c7fad7de67d9c398d286673d24adafe7a6e, sketchbook-ref.ts ab2ee69c444a9e4c75576bbef7266ca465ca3d6f, sketchbook.ts af601fe16e8bbb032efd2b924d2b158be56b0f5b.

## Helpers & self-review
- Helper 1: a read-only review of rulings SB-1r-R1 through R8, Rule 8, Law 12, Law 13, P2, the empty-state sheet, import direction, CSS tokens, the change listener, and the do-not-touch list, plus `node scripts/check-diff.ts`. Result: PASS on all 17 checks. Native decode at or under 4096, bound-resize only above, zero-copy view, URL revoked in finally, Change label and blank subtitle, busy state and stale token, 0-ramp and error notices keep the previous ref, worker entry and transferable thumb, terminate on close and re-pick, fallback notice only when Worker or OffscreenCanvas is missing. check:diff findings 0. It changed nothing.
- Self-review: Done means, Reference row and off-main-thread decode, no tab bar: done. 6/6 SB-1r tests pass, and 40/40 with SB-1a, SB-1a2, SB-1b, F1, F4a and maker-law. Acceptance step size 386 (+377 -9), 150-400 normal, inside the 400 hard cap: done. Green 1775/0, floor 1775, tools tsc 0, depcruise src tools 0 (430 modules, 1442 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9561, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9562, 14 ok: done. Headless Chrome at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1: 0 errors, no tab bar, no page scroll, 0 overlaps, 0 overflow, every control at least 44x44 and inside: done. M1 1x longest long task 0 ms, 4x longest 53 ms, Close during Reading 99.2 ms with the worker terminated 1/1 and the late result dropped: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the nine Files rows plus this hand-back set, done; G7 386 product lines, under the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The nine files are the Files table and nothing else. No schema or version change. No CN. No src edit, so no phone rows.
The step-size command named in the guide, run against the kit commit, is the trial's 386. The same command against 49f7b4ab also counts the CN-040 docs and the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new maker lines add no `??`. Named defaults live in `SB_REF_DEFAULTS`. `check:diff` findings are 0.
Law 13: the worker closes its bitmap and clears the canvas in `finally`. The first sizing bitmap is closed before a resized decode. The host keeps one worker and no decode cache. Close and a new pick terminate it. Inputs are not mutated.
Law 19: no clock, no `requestAnimationFrame`, and no timer was added. Idle rAF over 400 ms after a load was 0.
The 2 px row shift, the 78 px tile height and the 84.8 px Change width are measurements on this shell, not a CSS change. Widths, row size, thumb-bar boxes, right edges and tile bottoms match the guide. Every control stays at least 44 and inside the viewport.
The M1 picture was a generated 4000x3000 gradient JPEG, so the totals are not the trial's photo totals. The gate is the main-thread long task and the close. 1x had no long task. 4x had a 53 ms busy paint, under 1 s, with 0 main-thread bitmaps. Close took 99.2 ms and terminated the worker.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after SB-1r was started.
