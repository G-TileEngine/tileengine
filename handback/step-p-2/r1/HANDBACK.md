# Hand-back step-p-2 r1

Step file: docs/maker/steps/step-p-2.md (sha256 ee9c2bc52c79085f38af18d3eb4b91beeba468f96d6b09f9acf49d1e490a50f9, 488 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: ecaae67e2d1e8c16beccc26f5a07f287e19ea0a5 (the P-2 r1 v2 kit commit, and origin/main at the cut). Parent is the stated base 6e2c876571253107393aa5f30b8d5f77ddca211a. N-1 is merged as PR #255.     Head commit: 1fc25f6c5a07cc8e9036ed21cc4dfe41fee1420b     Tree: d4d22cadf63d8b1a2722565dd239e0b032233822     Branch: step/p-2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `f6c696ad76a4168aabcfb035a943be039214ac82`, cut from 6e2c8765, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. N-1 palettes stay at their blobs: `src/art/palette.json` bfd10bf9029ec9a94ed5ac4c4ce056827655d529 and `tools/art-bake/palette.json` 61e14b76fc939f497f3f354d27336d9621fee3b1. No `src/core`, `src/sim`, `src/runtime`, play-stage, `docs/`, `data/`, goldens, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change beyond CN-044. No formatVersion bump. No new dependency. No checklist tick.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1839
pass 1839
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 361058.798677
check:floor OK (pass 1839, floor 1839)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD ecaae67e is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 6e2c876571253107393aa5f30b8d5f77ddca211a 1fc25f6c5a07cc8e9036ed21cc4dfe41fee1420b` printed `check:diff findings: 0 (base 6e2c8765)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (433 modules, 1457 dependencies; no dependency violations).
tests/FLOOR is 1839.
`node --test` of the two named files: tests 8, pass 8, fail 0, duration_ms 4274.019139. The P-2 file is 6 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh ecaae67e2d1e8c16beccc26f5a07f287e19ea0a5` on the clean code tree: step-size: 301 changed lines (+296 -5) against ecaae67e: 150-400: normal
Exit 0. Inside the 400 hard cap. The guide's G7 count excludes the fixtures: hooded-mage-original.json 1, hooded-mage-vary.json 1, existing-recipes.sha256 62, and the 9 added cases.json lines. 301 - 73 = 228 counted lines, inside the 350 target.
`bash scripts/step-size.sh 6e2c876571253107393aa5f30b8d5f77ddca211a` prints step-size: 1013 changed lines (+1005 -8) against 6e2c8765. The extra lines are this kit's docs, which this step did not author. The step was not split.

## Fixture size
The original People study fixture is 18023 bytes, sha256 260e744e46baffd2103cfcdb9d5f6dc7b18a918e5bb03baa9fbcb804e83b297b. The redone fixture is 6148 bytes, sha256 3e82c16741cb1faf89c766dd7b96e18a13db10e536b94bdd1b7e1af387407a8b. The stored size falls by 11875 bytes, about 65.9%.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9673, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9674, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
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

## A2-1k
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin left by P-1, A2-1m1, A2-1m2 and N-1. No play-stage frame or render module is in the diff. b2s check 11 is 0 resizes at both sizes. Drawn play-stage pixels and the frame path are unchanged. No phone rows.

## Visual check
Headless Chromium revision 1259, deviceScaleFactor 3, touch. A maker build of this tree, with `hooded-mage-vary@1` copied only into that build's demo template so Sketchbook could open it. That copy was not committed. Zoom stayed at the default 4×. Roll 4 used the open seed 0. All four cards read keeper. Picking each card made the preview match that variant's bake, 0 of 672 px differ. Variants 2, 3 and 4 share one bake (`9cd67c270b91`); variant 1 is the other (`59671488d737`). That repeat is the independent draw in proposed ruling P2-R5. Before the roll, the authored seed-0 preview differed from variant 1 by 23 px. The People study phone sheets are not in this checkout, so there is no sheet comparison. Screenshots: `sketchbook-390x844-roll.png` and `sketchbook-360x800-roll.png`.

| Element | 390×844 CSS box | 360×800 CSS box |
| --- | --- | --- |
| Preview after a pick | 147, 322.5, 96 × 112 | 132, 300.5, 96 × 112 |
| Variant 1 | 12, 686, 87 × 78 | 12, 642, 79.5 × 78 |
| Variant 2 | 105, 686, 87 × 78 | 97.5, 642, 79.5 × 78 |
| Variant 3 | 198, 686, 87 × 78 | 183, 642, 79.5 × 78 |
| Variant 4 | 291, 686, 87 × 78 | 268.5, 642, 79.5 × 78 |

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
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change beyond CN-044.

## Shipped files (sha256)
da14437233f97a437500d4ba1fb3e777d8d98335576ee6f557e9c21b1e616cc8  src/art/index.ts
c7b910b1437144eb0362213cb2a03e9f2d8a33e61009fa757b32d9f802613ab8  src/art/recipe-bake.ts
b40761b114b6e0e3db7862e933ca54b92817a6602c60fc1b390c71c6986ecd07  src/art/recipe-vary.ts
aa8cd9230d20d2386d77f63cab8cca5a5e4e1dd5bc7ca146dc43acc55f91b386  src/types/art-recipe-v2-grammar.ts
f6f0004be7508cc003176057698c45129e9c46ccd66c582f936a34994b2b57c0  tests/FLOOR
1b66246bae4b41712be4f2e013fd3e719b2995fd7f3384cfc4227b5c28a9ce4e  tests/art/p-2-vary-materials.test.ts
dac70d81aac9009cd78146c6bc71b799ca0056bc78222c2fbe93e10da5fff0a5  tests/fixtures/p-2/existing-recipes.sha256
260e744e46baffd2103cfcdb9d5f6dc7b18a918e5bb03baa9fbcb804e83b297b  tests/fixtures/p-2/hooded-mage-original.json
3e82c16741cb1faf89c766dd7b96e18a13db10e536b94bdd1b7e1af387407a8b  tests/fixtures/p-2/hooded-mage-vary.json
77164bb940448be69201f2f79f64e037c76b4f708e567784f7c12ae2b2029124  tests/fixtures/recipe-parity/cases.json
Git blobs match the Files table: index.ts 63cf6060a6a2f8ee6289e9421f21e1ce2799726d, recipe-bake.ts 8968703379184e283ffe462d32fcf1cb0e1ae172, recipe-vary.ts 5d50f62bfdcf6efbcfb492dbc439290abe010487, art-recipe-v2-grammar.ts 5f8c0e20a88894834e3aaa32ac1dd2a14bf90cda, tests/FLOOR c5a86fa8bb561d8ec9b0f893ab9be4bf8e525099, p-2-vary-materials.test.ts a9d0a3395856e4bd0ac74bd06db4342bb61579f3, existing-recipes.sha256 7c7af2611e2dd7308b46b7cf3ed3f3099d60aa89, hooded-mage-original.json 685caf1915c96a68c9673d683f1a86c2662ff61c, hooded-mage-vary.json 24b678b2219644909f1e597eb098565d056f7ca6, cases.json 4c85d146c09e815880ff4d1c1cfc4f78c7e9ae51.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, seed 0 returning the same materials reference, Mulberry32 after params and shift, the cap of 16, the untouched N-1 ramp list, and Rule 8 / Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, four seeded variants, seed 0 by reference, existing recipes byte-identical, Law 10, both readers, A2-1k: done. 6/6 P-2 tests pass, and 8/8 with recipe-parity. Size 301 from the script, 228 counted under G7: done. Green 1839/0, floor 1839, tools tsc 0, depcruise src tools 0 (433 modules, 1457 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9673, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9674, 14 ok: done. The seven pins unchanged: done. N-1 palettes untouched: done. Visual previews differ 0 from each variant bake: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 228 counted lines, inside 200–350, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The ten files are the Files table and nothing else. No schema or version change beyond CN-044. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named in the guide, run against the kit commit, is 301. G7 subtracts the 73 fixture lines and counts 228. Against 6e2c8765 the same command also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. No trailing blank line at EOF.
The visual maker build is not a product file. The fixture was present only in that build. The browser path for the smokes and the visual check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after P-2 was started.
