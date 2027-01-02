# Hand-back step-w-2t r1

Step file: docs/maker/steps/step-w-2t.md (sha256 cb3f03173d04406e850eadc2a5c5e0b9ceda2ce7c3d145f06b40d46963465995, 492 lines). It lives on origin/main e7a47ddb89e83f65001cece3b01bee6298758d04, a docs-only commit on c71c037d. It was read from there and was not added to this branch. The kit was not edited.
W-2 tip this branch was cut from: 2462340f5aa86a3da3619512aa0b54b7c40bcbb0. Its parent tree is 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653, and that tip differs from 8ab3c18b only under handback/step-w-2/r1/. That check passed before the branch was cut.     Head commit: 30fd00f13c13cb5fb70400c06c6cb1d04712301a     Tree: e01a26acf3a80bda454f0617297bd34009437135     Branch: step/w-2t-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the W-2 tip. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The guide names that full tree `e01a26acf3a80bda454f0617297bd34009437135`. The code commit's tree is that hash. W-2's hand-back was not edited. This diff is the six Files-table files only.

## Changed files
Same as changed-files.txt, relative to the W-2 tip. 6 files. handback/step-w-2/ is not in the diff. No `src/**`, no `tools/play-stage/**`, no `docs/`, no `data/`, no goldens, no `package.json`, no `package-lock.json`, and none of the seven pins. No new dependency. No checklist tick. Nothing was published.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green, the served check, and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1855
pass 1855
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 360053.513167
check:floor OK (pass 1855, floor 1855)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (226 modules, 671 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base c71c037d)
After the code commit, `node scripts/check-diff.ts 2462340f5aa86a3da3619512aa0b54b7c40bcbb0 30fd00f13c13cb5fb70400c06c6cb1d04712301a` printed `check:diff findings: 0 (base 2462340f)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (438 modules, 1491 dependencies; no dependency violations).
tests/FLOOR is 1855.
`node --test tests/tools/w-2-trial.test.ts`: tests 3, pass 3, fail 0, duration_ms 888.061841. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.
`git diff --name-only HEAD -- src` is empty.

## Step size
`bash scripts/step-size.sh 2462340f5aa86a3da3619512aa0b54b7c40bcbb0` on the clean code tree: step-size: 347 changed lines (+346 -1) against 2462340f: 150-400: normal
Exit 0. That is the guide's G7 counted size. Inside the 350 target and inside the 400 hard cap.

## Served check
Built with `node tools/w-2-trial/build.ts` from the clean code head, then `node tools/w-2-trial/served.ts` on that folder. This machine has no google-chrome on PATH, so the run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. `ok: true`. `reasons: []`. Pixel proof used `fullBleed: true`. The string `"fullBleed": false` is not a setting in any of the six files. The only mention is the comment that forbids it.
The readout is a short desktop row (`frames=20`), not a phone row:
W-2t · Chrome · X11; Linux x86_64 · dpr 3 · board 390x844 s 2 · packed frames 3
gates: frame p95 <= 8.3 ms, dropped <= 1%, probe p50 <= 2 ms, setup (excl. context & first graded) <= 8 ms · panel 16.7 ms (60 Hz)
setup frames: context 4.5 ms (excluded), first graded 0.0 ms (excluded), worst other setup frame 2.4 ms PASS
walk 20 | frame p50 1.1 p95 1.4 max 1.4 | probe p50 n/a ms | dropped 0/20 0.0% | PASS
Packed frames 3. The three hold shots are full-bleed floor with the two walkers: `w2t-390x844-dpr3.png`, `w2t-360x800-dpr3.png`, `w2t-360x800-dpr1.png`.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9713, never 0, no shot dir. Sequential under TEST.lock, before f4b1. Same Chromium path as the served check. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1. HUD ungraded at 390 and at 360: 0 px differ outside the board. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9714, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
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
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin. No `src/**` file changed, so recipe bakes are the W-2 bytes. b2s check 11 is 0 resizes at both sizes.
The gated phone rows were not run. This desktop served check is not those rows. The page was not published. W-2's merge still waits on S21 Ultra Chrome and Red Magic 9 Pro Game Space WebView after Chief Of Staff publishes gh-pages `w-2/` and only after the CEO's typed OK. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. origin/main at hand-back was e7a47ddb89e83f65001cece3b01bee6298758d04. This step did not push main.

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
No new dependency. No page published.

## Shipped files (sha256)
bd1a81ba1ae674cd5820390ca082a7d3b59d5d69c79ecf878b76d6b252017df7  tests/FLOOR
e617199f622014f3c557804828adb217e16ae4b033eaa73171e1f88ec6e2bff6  tests/tools/w-2-trial.test.ts
a3309a514555645586c69d2d12306bf50f59e793b0fc0e2fca98b56fb3847664  tools/w-2-trial/build.ts
3b665716d2f74d012892b2dd919a6a05e0cdafb074d234becf75fb03e0c3f448  tools/w-2-trial/model.ts
b60f8ccbc7044901e7029fdd37633f334bde51d144bc53beb30a97e1a7f10187  tools/w-2-trial/served.ts
94bad68554380fa8d1b4e51a119f2493854dad54d05da6559c892e09e1547a46  tools/w-2-trial/trial.ts
Git blobs match the Files table: tests/FLOOR 7dbf0f4f643e253b20152948f6328f8c91a66e1c, w-2-trial.test.ts 6aa8694addb0d243197a456c2a311dfa16dc137a, build.ts e4e5bcb8f6867a32937d185c44ad06cc6ffd4384, model.ts 04efebeda3476d0c59c835a04a910d4087f65b73, served.ts 376612e24245cce1e8016f0e02b8e80ee50a79aa, trial.ts 25a73e4a9ba7d960e7f8dbfecb6464dedf013d30.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, W2T-R1 through W2T-R4, and Rule 8 / Law 12. Result: PASS on the tree, the pins, the size (347), and check:diff findings 0. It marked Rule 8 as a fail because five `void (cond ? effect : value)` lines are statements (`trial.ts` four lines, `served.ts` one). Those lines are the reference diff. The repo's `check-diff` and `check:law` report 0 findings, and green exited 0. The blobs were not rewritten. It changed nothing.
- Self-review: Done means, one driver, fixtures by reference, four-direction walk, readout, served check, zero src edits: done. 3/3 W-2t tests pass. Size 347: done. Green 1855/0, floor 1855, tools tsc 0, depcruise src tools 0 (438 modules, 1491 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. Served check ok true, reasons empty, fullBleed true: done. b2s 37 ok, SMOKE PASS, port 9713, check 11 at 0 resizes: done. f4b1 SMOKE PASS, port 9714, 14 ok: done. The seven pins unchanged: done. W-2 hand-back untouched: done. Phone rows: not run, and not claimed. Not published. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 347 counted lines, inside the 350 target, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines and the served check are met, done. The CEO phone rows are still outstanding, which the guide already says.

## Decisions & deviations
No product deviation. The blobs match the Files table. The code tree matches the guide's predicted tree e01a26ac. The guide was not copied onto this branch. W-2's hand-back was not edited. The six files are the Files table and nothing else. No `src/**` change. The five void-ternary lines stay, because they are the kit and the repo checker accepts them.
Law 12: `check:diff` findings are 0. No trailing blank line at EOF.
The built page and the browser path were not committed. Not published. Chief Of Staff publishes gh-pages `w-2/` only after the CEO's typed OK. This step did not publish.

## Next step
Nothing after W-2t was started. The phone rows were not started.
