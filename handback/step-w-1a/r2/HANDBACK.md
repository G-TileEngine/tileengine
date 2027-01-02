# Hand-back step-w-1a r2

Step file: docs/maker/steps/step-w-1a.md (sha256 7ab9bfb3fe52a79d7c762247f0a74443790899cea00862fe67693fbbc71d325b, 565 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: a43fae0543ff7791e95a9f3af260a486f1ca9938 (the W-1a r2 v2 kit commit, and origin/main at the cut). Parent is the stated base 644bf4afc8309a6ef96088be4b3ac88c51da5165.     Head commit: 763dc9b6ad85e2d47e2e488db55d899ba7a9d711     Tree: a41ab2eaaafe87e6a293d54e6cf47f1efca09a4e     Branch: step/w-1a-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. This branch is cut from the kit commit, so the code tree includes those docs. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/runtime`, `src/core`, `src/sim`, play-stage, `docs/`, `data/`, goldens, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change beyond CN-043. No formatVersion bump. No new dependency. No checklist tick. No atlas LRU, no Maker or Export loader wiring, and no runtime hit-stop or offset warnings. `RECIPE_ATLAS_CACHE_MAX = 32` is an unused constant in the grammar file, inside the expected blob. It is not a cache.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1843
pass 1843
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 409700.747304
check:floor OK (pass 1843, floor 1843)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (226 modules, 669 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD a43fae05 is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 644bf4afc8309a6ef96088be4b3ac88c51da5165 763dc9b6ad85e2d47e2e488db55d899ba7a9d711` printed `check:diff findings: 0 (base 644bf4af)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (434 modules, 1462 dependencies; no dependency violations).
tests/FLOOR is 1843.
`node --test` of the two named files: tests 6, pass 6, fail 0, duration_ms 4505.988474. The W-1a file is 4 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh a43fae0543ff7791e95a9f3af260a486f1ca9938` on the clean code tree: step-size: 400 changed lines (+393 -7) against a43fae05: 150-400: normal
Exit 0. On the 400 hard cap. The guide's G7 count excludes the fixtures: synthetic-clips.json 1, synthetic-noclips.json 1, and the cases.json change of 8 lines. 400 - 10 = 390 counted lines. That is above the 350 target, which the guide states, and inside the 400 hard cap.
`bash scripts/step-size.sh 644bf4afc8309a6ef96088be4b3ac88c51da5165` prints step-size: 1480 changed lines (+1470 -10) against 644bf4af. The extra lines are this kit's docs, which this step did not author. The step was not split.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9683, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9684, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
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

## A2-1k
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin left by the earlier art steps. No play-stage frame or render module is in the diff. `src/runtime/render/draw-list.ts` was not edited. b2s check 11 is 0 resizes at both sizes. Drawn play-stage pixels and the frame path are unchanged. No phone rows.

## Visual check
Maker wiring is Part 2, so Sketchbook does not show the atlas. The check is the baked atlas itself, drawn nearest-neighbour at 3× in headless Chromium revision 1259, deviceScaleFactor 3, at both phone sizes. The atlas is 96×28, sha256 prefix 5788c29da2a69729. Three frames, shelf-packed left to right: idle 24×28 at x 0, walk_down frame 0 36×28 at x 24, walk_down frame 1 36×28 at x 60. Each crop differs 0 px from the separately baked frame. The canvas box is the same at both sizes because 3× fits both widths.

| Viewport | Canvas CSS box | Frame pixel diff |
| --- | --- | --- |
| 390×844 | 16, 48, 288 × 84 | idle 0, walk_down 0, walk_down 1 0 |
| 360×800 | 16, 48, 288 × 84 | idle 0, walk_down 0, walk_down 1 0 |

Screenshots: `atlas-390x844.png` and `atlas-360x800.png`. Fixture sha256 matches the guide: synthetic-clips `aa2b4d2a6ed61a132bbc41ee453957f5266dd786541b2eab25caa598a42cb13d`, synthetic-noclips `8e6228eaf7b270643a56922f8be2f611f9386fc1fe4a781a36170d6817bf54cf`.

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
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change beyond CN-043.

## Shipped files (sha256)
23f9da4ab7a82b7d01fba5a588244414cbe42b500222c0dbc7674a06d1c3e542  src/types/art-recipe-v2-grammar.ts
9806650ce1a3b2e579f875dfa9fd753bd12925d4a1e92ae561115567287dafc9  src/project/read/recipe.ts
c5f0956b7f5e25ff12adb700a68b66db547ba8acaf1c7504e437a02c567152e5  src/art/recipe-clips.ts
4d5578e70ab6143e60492e5607d2d01b37eb91005e4e39254c5b288f7e6127a9  src/art/index.ts
f96bdbdef55aeee87c7fcccf1fc7ecc24920e2693e86279983b6724c66dbd60f  tests/art/w-1a-recipe-clips.test.ts
aa2b4d2a6ed61a132bbc41ee453957f5266dd786541b2eab25caa598a42cb13d  tests/fixtures/w-1a/synthetic-clips.json
8e6228eaf7b270643a56922f8be2f611f9386fc1fe4a781a36170d6817bf54cf  tests/fixtures/w-1a/synthetic-noclips.json
175c674a31f2994a3c31c7062df0e016bdd54960ca0fdf7309186b32477a8716  tests/fixtures/recipe-parity/cases.json
b993a681f80f3674b58c19679c4705c769d1a5b4a006571ee8508b0d29d930d7  tests/FLOOR
Git blobs match the Files table: art-recipe-v2-grammar.ts d2c1caebfda3fffa645053395c0653af316dd0e2, recipe.ts 058e676551b125ee1a45ab3d74fdfff288e45179, recipe-clips.ts f8b9d6661316d5599c8f297e062f2182954fa452, index.ts 4ebc2bd5c95020b6e0b457fb9941f4a3f9ff92cb, w-1a-recipe-clips.test.ts d658ff7e9b32f8fd45e5101dda1036da29a85dfd, synthetic-clips.json 3b37bd041dc4e3650a9cde5fcddcc869af9d742c, synthetic-noclips.json e1a0bd86d01086cd4e4bc8871028627940b199bb, cases.json a682b3076cf9ae67434045e672695fb95d3fcef7, tests/FLOOR f625eb6ab6abaebfe94176fa9c5ad9b74e049598.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, CN-043 validation, the 256 KiB and 64 KiB caps, the shelf pack, W1-R2a offsets, and Rule 8 / Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing. It noted `RECIPE_ATLAS_CACHE_MAX = 32` is an unused constant inside the expected blob, not a cache.
- Self-review: Done means, clip grammar, pre-parse caps, idle and walk atlas, Law 10, both readers, A2-1k: done. 4/4 W-1a tests pass, and 6/6 with recipe-parity. Size 400 from the script, 390 counted under G7: done. Green 1843/0, floor 1843, tools tsc 0, depcruise src tools 0 (434 modules, 1462 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9683, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9684, 14 ok: done. The seven pins unchanged: done. Visual frame crops differ 0 from the separate bakes: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 390 counted lines, inside the 400 cap and above the 350 target as the guide states, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The nine files are the Files table and nothing else. No schema or version change beyond CN-043. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named in the guide, run against the kit commit, is 400. G7 subtracts the 10 fixture lines and counts 390. Against 644bf4af the same command also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. No trailing blank line at EOF.
The visual page is not a product file. Maker does not draw this atlas yet. The browser path for the smokes and the visual check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after W-1a was started. Part 2 (`w-1b`) was not started.
