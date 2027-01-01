# Hand-back step-a2-1m1 r1

Step file: docs/maker/steps/step-a2-1m1.md (sha256 88b33b38bd905cf43581a27e50d77e8c48f5398d5b408795e12b051889dda25f, 528 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 67982c3bf7e76efd571991d00b83813959d4d489 (the A2-1m1 v2 kit commit, and origin/main at the cut). Stated product base 23be4f411907ea96e2aa8eafacb79727934382a2 is an ancestor. Between it and the kit are the post-merge docs commit 3c611c9930650c0cd683c47d28133d2b59ec6aa0 and this kit. P-1 is merged via PR #252 (328cc69a956b2207cdabb3da9f272906387adefe).     Head commit: cb21c5124d21c4069029036d50a71de53acfbcd6     Tree: 7a3c473cb1979f582125ce9d8a76eccecaa374e6     Branch: step/a2-1m1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `297edd015348e197cc976b497866d531bb85464c`, cut from 23be4f41, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/art/readability.ts` (blob stays 1998b36ba67d84c33ca585f2e1bf7e8bba503712). No `tools/`, `docs/`, `data/`, goldens, existing fixtures other than the parity cases, `src/core`, `src/sim`, `src/runtime`, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The only shared file with P-1 is `tests/FLOOR`, now 1821. The guide and the kit were already at the base and were not edited. No schema or version change. No formatVersion bump. No CN. No new dependency. No checklist tick. `finish.holes` stays rejected as `bad finish`.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1821
pass 1821
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 551372.999284
check:floor OK (pass 1821, floor 1821)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 67982c3b is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 23be4f411907ea96e2aa8eafacb79727934382a2 cb21c5124d21c4069029036d50a71de53acfbcd6` printed `check:diff findings: 0 (base 23be4f41)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (433 modules, 1457 dependencies; no dependency violations).
tests/FLOOR is 1821.
`node --test` of the four named files: tests 22, pass 22, fail 0, duration_ms 6005.989094. The A2-1m1 file is 8 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh 67982c3bf7e76efd571991d00b83813959d4d489` on the clean code tree: step-size: 240 changed lines (+223 -17) against 67982c3b: 150-400: normal
Exit 0. Inside the 350 target and the 400 hard cap.
`bash scripts/step-size.sh 23be4f411907ea96e2aa8eafacb79727934382a2` prints step-size: 1149 changed lines (+1131 -18) against 23be4f41. The extra lines are the post-merge docs and this kit's docs, which this step did not author. The step was not split.

## Pelican pixel counts
Independent bake of `tests/fixtures/a2-1m1/pelican-bike.json` (sha256 dccce56d9cf06fa281784dea38c03fc3b0110483258f32485d6b8a178621cf4e). Before: 539 opaque pixels, 334 authored. Opt-out only (`outline: false` on frame_r, frame_b, frame_g, handlebars, crank, pelican_leg): 46 outline pixels cleared, 0 added, 0 authored pixels changed, opaque 493, lint 100. `finish.outline: "none"`: 205 outline pixels removed, 0 added, 0 authored pixels changed, opaque 334, lint 100. The same `"none"` recipe with `body_w` marked `weapon` lints 75 (`readability1x` `weaponMerged`); the armed copy with the outline still lints 100. Per-op `outline` true and false under `"none"` match the `"none"` pixels. That 100 is the post-P-1 unarmed result (A2M-R1). The 75 is a true report, not a relaxed check. The eight A2-1m1 tests pin these numbers and passed.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9641, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9642, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 13 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 12 of 13 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 13 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 12 of 13 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok

## A2-1k
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin P-1 left. No play-stage frame or render module is in the diff. b2s check 11 is 0 resizes at both sizes. Drawn play-stage pixels and the frame path are unchanged. No phone rows.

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
e94916a267895967d04a4f8c83c7527acf529924fe35c616cb306213b892590e  src/art/recipe-bake.ts
067dc564b5a759ff1381a58f29f00f3140aebbb94d6fc869283bc04f939a8cac  src/art/recipe-finish.ts
b243373eb1b650c54c3ea9920434e6b8d6af1a3647bf7733d47affd6251cb5a5  src/art/sel-out.ts
2232ca3abdd0f21b30db414f1927677322484bf4a215b03fff8a0b8dc51ecd5b  src/art/sprite.ts
814a295c162ba001756f01108238693b9333c21847c65f77f4b0dd9558ebd088  src/types/art-recipe-v2-grammar.ts
3c7fe4f45c4eaccde18cfc6e0c78059a09d5c196c0ca32f664cd81f3efbe7b50  tests/FLOOR
130c6b1d65750ac246d21f968c2d7c2fb7d3052b1ef76fd4ca43b5c48eee6334  tests/art/a2-1m1-edges.test.ts
dccce56d9cf06fa281784dea38c03fc3b0110483258f32485d6b8a178621cf4e  tests/fixtures/a2-1m1/pelican-bike.json
a8e3834b3f814f64428e8dfddadb244abacd743d28e0d324ce6f8e887780c277  tests/fixtures/recipe-parity/cases.json
Git blobs match the Files table: recipe-bake.ts 4bbb9c958cdc28e879bbb19dfad0391e7ee743d9, recipe-finish.ts 3fcff0cd6b3630aaf27c6437098e42fceaa800b5, sel-out.ts b777a75cf434b32321582e93d6518b4918e1e5c5, sprite.ts 82ceacae7a78377c81e02f6ebfec52a13e02df71, art-recipe-v2-grammar.ts cf6739432c368d51965c3c3486148860afef8e3d, tests/FLOOR e2241f09f57159f14fbce70aea841c01d59c3caf, a2-1m1-edges.test.ts d23f2cf702897c0671e7cb3193fb0ef41abf2f52, pelican-bike.json fb5716bf3771ab7ad9dd4977ac2b872d5b11269e, cases.json 2811534edbe566e9bbe6cae45672b48d0ccc46f7.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, the edge-flag behaviour (`OP_EDGE_DEFAULTS`, seed mask not `nolin`, exempt mask, `"none"` skips the ring, `finish.holes` still `bad finish`), Law 10, Rule 8 and Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, per-op outline and selout, `"none"` overrides them, both readers agree, Law 10 holds, pelican 46 and 205, goldens stay byte-identical, A2-1k holds: done. 8/8 A2-1m1 tests pass, and 22/22 with the named neighbours. Size 240: done. Green 1821/0, floor 1821, tools tsc 0, depcruise src tools 0 (433 modules, 1457 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9641, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9642, 14 ok: done. The seven pins unchanged: done. `src/art/readability.ts` untouched: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 240 counted lines, inside 150–400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The nine files are the Files table and nothing else. No schema or version change. No CN. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named in the guide, run against the kit commit, is 240. Against 23be4f41 the same command also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. No trailing blank line at EOF.
The guide's reference table still prints lint 75 for the unarmed `"none"` bake. After P-1 that bake lints 100, which is what A2M-R1 and the tests require. The 75 is the weapon-marked copy. CSS and the frame path were not touched.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1m1 was started. A2-1m2 (`finish.holes`) was not started.
