# Hand-back step-n-1 r1

Step file: docs/maker/steps/step-n-1.md (sha256 4d3e280e5db4a3e65ec6694b14cf4af14b5a4ef3528fda5a3421fe9e50ce846e, 412 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 8d930c30bb484bfe883ba1dc3d0522ef009816e7 (the N-1 v2 kit commit, and origin/main at the cut). Parent is the stated base ad003877813a472fa7d61fafbd44a3a0fcde0260. A2-1m2 is merged as PR #254.     Head commit: 66b63a57f482a4d10bd74af39fc48f4b25e17c29     Tree: 14a068c8cbd0aa98aabcac3d05fbb8077e925dca     Branch: step/n-1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `faea835a258eeafed4119dd67593674a40aab034`, cut from ad003877, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `src/art/palette.ts`, `src/art/recipe-finish.ts`, `src/art/readability.ts` or `src/art/recipe-bake.ts`. No `src/core`, `src/sim`, `src/runtime`, play-stage, `docs/`, `data/`, goldens, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No formatVersion bump. No CN. No new dependency. No checklist tick. No new default.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1833
pass 1833
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 475916.965832
check:floor OK (pass 1833, floor 1833)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 8d930c30 is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts ad003877813a472fa7d61fafbd44a3a0fcde0260 66b63a57f482a4d10bd74af39fc48f4b25e17c29` printed `check:diff findings: 0 (base ad003877)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (433 modules, 1457 dependencies; no dependency violations).
tests/FLOOR is 1833.
`node --test` of the six named files: tests 30, pass 30, fail 0, duration_ms 30819.008662. The N-1 file is 5 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh 8d930c30bb484bfe883ba1dc3d0522ef009816e7` on the clean code tree: step-size: 167 changed lines (+156 -11) against 8d930c30: 150-400: normal
Exit 0. Inside the 350 target and the 400 hard cap. The guide's G7 note of 166 without the 1-line fixture is the same tree minus that file; the counted step is 167.
`bash scripts/step-size.sh ad003877813a472fa7d61fafbd44a3a0fcde0260` prints step-size: 869 changed lines (+852 -17) against ad003877. The extra lines are this kit's docs, which this step did not author. The step was not split.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9663, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9664, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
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
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin left by P-1, A2-1m1 and A2-1m2. No play-stage frame or render module is in the diff. b2s check 11 is 0 resizes at both sizes. Drawn play-stage pixels and the frame path are unchanged. No phone rows.

## Visual check
Headless Chromium revision 1259, deviceScaleFactor 3, touch. A maker build of this tree, with the test fixture copied only into that build's demo template so Sketchbook could open it. That copy was not committed and is not in the product tree. Zoom stayed at the default 4×. Grid and foot stayed off.

| Element | 390×844 CSS box | 360×800 CSS box | Decoded pixels |
| --- | --- | --- | --- |
| Fixture `neon-ramps@1` | 127, 378.5, 136 × 88 | 112, 356.5, 136 × 88 | 0 of 748 px differ from the bake; 352 opaque |
| Fantasy `stone-lantern@2` | 149, 362.5, 92 × 120 | 134, 340.5, 92 × 120 | 0 of 690 px differ from the bake; 365 opaque |

Those four boxes match the guide's reference table. The locked-palette button read `45 ramps · • used here` at both sizes. Each new ramp row, after scrolling that row into view, was 338 × 34 at x 25 on 390, and 308 × 34 at x 25 on 360. Computed swatch colours matched the locked stops, including `neon_cyan` `#4fd8f0` between `#1ea8c8` and `#48f4ff`. The y positions after each scroll were not the guide's y column, because each row was scrolled on its own. Screenshots: `sketchbook-390x844-fixture.png`, `sketchbook-390x844-palette.png`, `sketchbook-390x844-palette-end.png`, `sketchbook-390x844-fantasy.png`, and the same four at `360x800`. The palette-end shot shows neon_lime, asphalt_night, indigo_robe and teal. The CEO Neon city GIF is not in this checkout, so there is no compare sheet against it. Fantasy before and after are the same bake: the N-1 golden test keeps stone-lantern@2 byte-identical, and this preview differs from that bake by 0 px. One fantasy screenshot was taken, on this tree.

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
2c1eac31497d958329f23795dfdc788d07506ea94d4c87b96e1172e9f3196664  src/art/palette.json
1d91acffb92dabb0aa4e340e445e6e030439ca92f258a2d67a3698a71f0a8dca  src/types/art-recipe-v2-grammar.ts
75623a11684303d5637862bf064c2564ac2b21b06158e774d416eb869d2ad33e  tests/FLOOR
186555bc7b1448230439ea64afa5ffeaed37bb11770292eab72417a3a50827ef  tests/art/n-1-ramps.test.ts
fa19c7d5a7ccead1f629b8fb6926868531c9a9e0bd06ed79d97deb5e722c989a  tests/art/re1a-bake-core.test.ts
93232af5bd4d83b7f0ee4c533efe57f3581b687bc86557e054234c2b9d56ca38  tests/fixtures/n-1/neon-ramps.json
04884af11d9a119d7cfaa15fe039b85f2e63585bed1f15e10c8b51453e19a86c  tests/tools/art1a-bake.test.ts
c88f76eed061b1d608847a38575946fb9b5dcd7b075b3c1f056f5156fbe0ecfc  tests/tools/art1b1-shade-core.test.ts
ac97aa2a8db11909c10755f0f5a04d7e8f9185cc2adc641071112e8a95ce3cc5  tests/tools/sb-1b2b-palette-part-b.test.ts
789ae8c89df4b4b06bf6d2cb419d4d23803b606743bf844ed4ff5b33ee3e76b7  tools/art-bake/palette.json
Git blobs match the Files table: palette.json bfd10bf9029ec9a94ed5ac4c4ce056827655d529, art-recipe-v2-grammar.ts 3c639989c442311606c49574b6fd51eee61203f7, tests/FLOOR 12ac2f5ef1f1b1eced732b35165fb748c97bd8c6, n-1-ramps.test.ts 853e0d7d0bb11323cfa9a784b5f1fba095b5315c, re1a-bake-core.test.ts f72844ee3ed15f7cd01b26dee407d261ccacfbd7, neon-ramps.json 95e5523e23f22b6154d3842c3cc5dc0d40ef4a12, art1a-bake.test.ts 68f53a435faee233d1d0832e13f7d11674a48cbd, art1b1-shade-core.test.ts 8d38a860c5d25cd83326724fb269384aa7224491, sb-1b2b-palette-part-b.test.ts 83a9b7c0a76cc62b386eb4e575fa105b27bdfa26, tools palette.json 61e14b76fc939f497f3f354d27336d9621fee3b1.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, the 45-ramp order and stops, strict luma, the unchanged first 38 ramps, and Rule 8 / Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, seven ramps in both palettes and RECIPE_V2_RAMPS, counts 38 to 45, goldens byte-identical, fixture lint and both readers, A2-1k: done. 5/5 N-1 tests pass, and 30/30 with the named neighbours. Size 167: done. Green 1833/0, floor 1833, tools tsc 0, depcruise src tools 0 (433 modules, 1457 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9663, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9664, 14 ok: done. The seven pins unchanged: done. Visual boxes for the fixture and the Fantasy sprite match the guide, swatches match the locked stops, preview pixels differ 0 from the bake: done. The Neon city GIF is not in this checkout. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 167 counted lines, inside 150–400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The ten files are the Files table and nothing else. No schema or version change. No CN. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named in the guide, run against the kit commit, is 167. Against ad003877 the same command also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. No trailing blank line at EOF.
The visual maker build is not a product file. The fixture was present only in that build. The browser path for the smokes and the visual check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after N-1 was started.
