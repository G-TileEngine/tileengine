# Hand-back step-a2-1m2 r1

Step file: docs/maker/steps/step-a2-1m2.md (sha256 9ba84d5c3a8cf760ba19c244b09241ca8949d56c3102ebbf36b9082f232de9ed, 419 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: ce805073c896c53ffd4cf99e96474598ba4faca0 (the A2-1m2 v2 kit commit, and origin/main at the cut). Parent is the stated base f010b96c5214789eda0e2f6ac4142667914d4982. A2-1m1 is merged as PR #253.     Head commit: 91ef5dbf8cc96118635490913db8b83bb3d6017a     Tree: a378f2c091289dd40a122d1328393f47c866e2f0     Branch: step/a2-1m2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `4c03a84c833e8277629955edd0ab7493f80d7b96`, cut from f010b96c, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `src/art/readability.ts` (blob stays 1998b36ba67d84c33ca585f2e1bf7e8bba503712). No `src/art/recipe-bake.ts`, `src/art/sprite.ts` or `src/art/sel-out.ts`. No `tools/`, `docs/`, `data/`, goldens, `src/core`, `src/sim`, `src/runtime`, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No formatVersion bump. No CN. No new dependency. No checklist tick. No lint check change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1828
pass 1828
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 591369.440317
check:floor OK (pass 1828, floor 1828)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD ce805073 is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts f010b96c5214789eda0e2f6ac4142667914d4982 91ef5dbf8cc96118635490913db8b83bb3d6017a` printed `check:diff findings: 0 (base f010b96c)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (433 modules, 1457 dependencies; no dependency violations).
tests/FLOOR is 1828.
`node --test` of the four named files: tests 24, pass 24, fail 0, duration_ms 9433.059551. The A2-1m2 file is 7 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh ce805073c896c53ffd4cf99e96474598ba4faca0` on the clean code tree: step-size: 223 changed lines (+215 -8) against ce805073: 150-400: normal
Exit 0. Inside the 350 target and the 400 hard cap.
`bash scripts/step-size.sh f010b96c5214789eda0e2f6ac4142667914d4982` prints step-size: 812 changed lines (+804 -8) against f010b96c. The extra lines are this kit's docs, which this step did not author. The step was not split.

## Pelican pixel counts
Independent bake of the merged fixture `tests/fixtures/a2-1m1/pelican-bike.json`. Before: 539 opaque pixels, 334 authored. Holes `"open"`: 70 outline pixels cleared, 0 added, 0 authored pixels changed, opaque 469, lint 100. Holes `"open"` plus `outline: false` on frame_r, frame_b, frame_g, handlebars, crank and pelican_leg: 94 outline pixels cleared, 0 added, 0 authored pixels changed, opaque 445, lint 100. The seven A2-1m2 tests pin these numbers and passed.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9651, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9652, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 10 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 12 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 11 of 12 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok

## A2-1k
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin left by P-1 and A2-1m1. No play-stage frame or render module is in the diff. b2s check 11 is 0 resizes at both sizes. Drawn play-stage pixels and the frame path are unchanged. No phone rows.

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

## Shipped files (sha256)
0ac49442e72eebb71f0f14718991aa723f458fe6c0b2c7b124cd1cb99cd93d81  src/art/recipe-finish.ts
f28aae4a8f5f50526d32903cc18fb2dd128682590286ee76aa46aba820e7d9e3  src/types/art-recipe-v2-grammar.ts
c1fd655e2b7c4ce1422ae7a58979482ea420a04f9853c3527895595460adb79a  tests/FLOOR
db8b62babeec1f102f2f15117192e31820cc55bc542d535638aca74b2f5f44f3  tests/art/a2-1m1-edges.test.ts
4f57b8c43abe4ffad91873138f03a56c009064534ec2bd288eabebcd95db01e0  tests/art/a2-1m2-holes.test.ts
1eb82e26d6eadea659c06d6fee506c4986f1f046df01a09ca8fa171198506d47  tests/fixtures/recipe-parity/cases.json
Git blobs match the Files table: recipe-finish.ts f6136e4f77b8ccccda2005fd0ac1374a27fa18c0, art-recipe-v2-grammar.ts 954929a56d508c361d04b07809f5609fc033ce8f, tests/FLOOR a4a445d2a558c6292152a195d2ada75809fa1cff, a2-1m1-edges.test.ts e4b82773215447b527173f68a4d8a635a4bf357a, a2-1m2-holes.test.ts 972d15f41a5e4c942a78c60f609dfb09482cc03d, cases.json 82c1bdcd140ff615f32131e5715427745010e85d.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, the holes flood (`FINISH_DEFAULTS.holes` is `"fill"`, 4-connected border flood, no wrap, authored pixels untouched), `bad finish holes` versus `bad finish`, Law 10, Rule 8 and Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, holes `"fill"` and `"open"`, default `"fill"`, 70 and 94 pelican counts, binding equality on moss-crate and stone-lantern, `"none"` ignores holes for pixels but still validates them, goldens stay byte-identical, A2-1k holds: done. 7/7 A2-1m2 tests pass, and 24/24 with the named neighbours. Size 223: done. Green 1828/0, floor 1828, tools tsc 0, depcruise src tools 0 (433 modules, 1457 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9651, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9652, 14 ok: done. The seven pins unchanged: done. `src/art/readability.ts` untouched: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 223 counted lines, inside 150–400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The six files are the Files table and nothing else. No schema or version change. No CN. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named in the guide, run against the kit commit, is 223. Against f010b96c the same command also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. No trailing blank line at EOF.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1m2 was started.
