# Hand-back step-w-2 r1

Step file: docs/maker/steps/step-w-2.md (sha256 b473f56d3b308f28b576a264deaac72f59af268977630bd9e1f2d89e7eaa0984, 719 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: c71c037de4880acc1cf8f04b098a5b63c2152162 (the W-2 r1 kit commit, and origin/main at the cut). Parent is the stated base 4d841e1f5d207d3a323f83c7d7d43702f79982db. W-1a is PR #257. W-1b is PR #258.     Head commit: 30d685888c0dd9eff7ee4c07267f96d1b3dea47a     Tree: 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653     Branch: step/w-2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The guide names trial tree `2a397c5c` on base `4d841e1f`. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/core`, `src/sim`, `src/art`, `src/runtime/host/raf-driver.ts`, `docs/`, `data/`, goldens, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change beyond CN-043. No formatVersion bump. No new dependency. No checklist tick. No new notice code. W-2t was not built. Nothing was published.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1852
pass 1852
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 366485.273597
check:floor OK (pass 1852, floor 1852)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (226 modules, 671 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD c71c037d is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 4d841e1f5d207d3a323f83c7d7d43702f79982db 30d685888c0dd9eff7ee4c07267f96d1b3dea47a` printed `check:diff findings: 0 (base 4d841e1f)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (434 modules, 1466 dependencies; no dependency violations).
tests/FLOOR is 1852.
`node --test tests/runtime/w-2-clip-playback.test.ts`: tests 5, pass 5, fail 0, duration_ms 685.646305. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh c71c037de4880acc1cf8f04b098a5b63c2152162` on the clean code tree: step-size: 365 changed lines (+326 -39) against c71c037d: 150-400: normal
Exit 0. Inside the 400 hard cap. The guide's G7 count excludes the 1-line walk-map fixture. 365 - 1 = 364 counted lines (+325 -39). That is above the 350 target and inside the 400 hard cap, which is the size the guide states.
`bash scripts/step-size.sh 4d841e1f5d207d3a323f83c7d7d43702f79982db` prints step-size: 1329 changed lines (+1289 -40) against 4d841e1f. The extra lines are this kit's docs, which this step did not author. The step was not split.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9703, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. The demo map has no packed clips, so this smoke does not exercise the new walk frames.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9704, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 12 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 11 of 12 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 10 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok

## A2-1k and the phone rows
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin. b2s check 11 is 0 resizes at both sizes. The frame path did change: `draw-list.ts`, `world-scene.ts` and `tools/play-stage/art.ts` are in this diff. The demo smoke does not draw a packed clip, so it does not stand in for the walking-character rows.
W-2t was not built. No page was published. The gated phone rows (S21 Ultra Chrome and Red Magic 9 Pro Game Space WebView, plus the report-only Red Magic Chrome row) are not run here. The guide says the merge waits until W-2t is built, reviewed and published at gh-pages `w-2/` after the CEO's typed OK. This step did not publish gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made.

## Visual check
Headless Chromium revision 1259, deviceScaleFactor 3. The draw list is the test's two units on one tile at tMs 200, scale 2, with `walk_left` removed so west mirrors `walk_right`. Both commands are the same rect: sx 24, sy 0, 36×28, drawn at 140, 140, 72×56. One is flipped. Two paints of that list differ 0 px. The screenshot also places the east walker 90 px left and the mirrored west walker 90 px right so both facings are visible. Those side copies are not extra draw commands. Fixture sha256 `3c1916fd0439075d348e288fc447b99d7bf6de5f0090d142e4d51c7f524cdd34`. The test itself also checks `dx / s` is `[62, 62]` at t 0 and `[63, 61]` at t 150, difference -2, and reduceMotion is frame 0, no clip, `dueMs` Infinity.

| Element | 390×844 CSS box | 360×800 CSS box |
| --- | --- | --- |
| Canvas | 0, 0, 390 × 844 | 0, 0, 360 × 800 |
| Both engine sprites | 140, 140, 72 × 56 | 140, 140, 72 × 56 |
| East, shown aside | 50, 140, 72 × 56 | 50, 140, 72 × 56 |
| Mirrored west, shown aside | 230, 140, 72 × 56 | 230, 140, 72 × 56 |

Screenshots: `walk-390x844.png` and `walk-360x800.png`.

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
No new dependency. No page published. No schema change beyond CN-043.

## Shipped files (sha256)
8b6b9dab872f171a346124ae12491fbad622a7c97ca913c6323462f385a4b242  src/runtime/render/draw-list.ts
dbe89f43511eb20e30fb9ffba8d1e485fa10156106773ff9a699076214c6a3e2  src/runtime/render/frames.ts
3eb73e27e9dd41570759adf3629342b799b1aebe5b145dffcb91324ac0e06965  src/runtime/render/index.ts
83108e0439fa1a375b518c8b1b071fffbf462e861448cda9a6a3d26a0a26adac  src/runtime/render/types.ts
5267789582ba099cb87e2bfa6baa5e63165d2945c011d3bcc493dde31f691722  src/runtime/scene/world-scene.ts
beaada588b2bedb83ba6fbaf75808c02982be4960e3e0ac1b8129cd7025c987d  tests/FLOOR
3c1916fd0439075d348e288fc447b99d7bf6de5f0090d142e4d51c7f524cdd34  tests/fixtures/w-2/walk-map.json
b3149bf458b9f7ba310874cac726330422760a3556e12f466a421b4ee35e4774  tests/runtime/w-2-clip-playback.test.ts
abbad68cea57e9aedc1762273d6a00069c6b3522f70edfe1315dc84110d75805  tools/play-stage/art.ts
Git blobs match the Files table: draw-list.ts 8180c8919f2a3d2514fbfc9af0a8c734672aabc6, frames.ts 37bb698b475e4127dfa09ceaaf1cfa01ce8ea752, render/index.ts 5de2e553bfe9db2e4f5c13e7f827e4be100e4c9a, types.ts 49ac9888b61e31f0786fe28a826001fe91bcf0d4, world-scene.ts d688aa7a8b553c3bebc816f06a03913908e39376, tests/FLOOR 881d98605260cb4f56d790d9febddd7f2a09057a, walk-map.json 335f5980e1ea78665173e842d15d4ede51e9946e, w-2-clip-playback.test.ts 722fd1be7bec71747a6f8975d1326d3a9b5f6b1f, art.ts 043c61115668d176a617aec6f463f712cd01c374.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, the shared clock, W2-R6, W2-R8, the skipped instanceOffset, and Rule 8 / Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing. It noted the reference diff's standing-cache `kind` comparison is inside the expected blob.
- Self-review: Done means, walk and idle clips, mirrored fallback, action dueMs, one-frame end, missing moveClip, reduceMotion, Law 19, Law 10: done. 5/5 W-2 tests pass. Size 365 from the script, 364 counted under G7: done. Green 1852/0, floor 1852, tools tsc 0, depcruise src tools 0 (434 modules, 1466 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9703, check 11 at 0 resizes: done. f4b1 SMOKE PASS, port 9704, 14 ok: done. The seven pins unchanged: done. Visual paints differ 0: done. Phone rows: not run, and not claimed. W-2t was not built. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 364 counted lines, inside the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done. The phone-row line is not met, and the guide says the merge waits.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The nine files are the Files table and nothing else. No schema or version change beyond CN-043. `src/art` was not edited. Nothing game-specific was added to core or sim. `raf-driver.ts` was not edited. No new timer.
The step-size command against the kit commit is 365. G7 subtracts the 1 fixture line and counts 364. Against 4d841e1f the same command also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. No trailing blank line at EOF.
The visual page is not a product file. The side-by-side copies are only so both facings can be seen. The browser path for the smokes and the visual check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages. W-2t was not started.

## Next step
Nothing after W-2 was started. W-2t was not started.
