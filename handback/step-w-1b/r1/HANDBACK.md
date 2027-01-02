# Hand-back step-w-1b r1

Step file: docs/maker/steps/step-w-1b.md (sha256 a51f28cc453ab9f4ae32f00280c4fc7b3122799633cccc6a6c1b4bbfcd0e33e1, 682 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: a5ec3387de2a40e0a728f750e1c2209f9c14031f (the W-1b r1 kit commit, and origin/main at the cut). Parent is the stated base 99b3ccd5de75beecd9f7b4624be6ade609df0bae. W-1a is merged as PR #257.     Head commit: b7d15b6d2cbfa381f8bf65b925a0b99e8be1b9ae     Tree: d10e8f0f50af994aea511d8e879d9282e167edc5     Branch: step/w-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. This branch is cut from the kit commit, so the code tree includes those docs. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 17 files. No `src/core`, `src/sim`, `docs/`, `data/`, goldens, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/runtime/render/draw-list.ts` was not edited. The guide and the kit were already at the base and were not edited. No schema or version change beyond CN-043. No formatVersion bump. No new dependency. No checklist tick. No shared-clock clip playback and no packed-atlas play-stage loading. Those are W-2.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1847
pass 1847
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 403877.608055
check:floor OK (pass 1847, floor 1847)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (226 modules, 671 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD a5ec3387 is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 99b3ccd5de75beecd9f7b4624be6ade609df0bae b7d15b6d2cbfa381f8bf65b925a0b99e8be1b9ae` printed `check:diff findings: 0 (base 99b3ccd5)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (434 modules, 1466 dependencies; no dependency violations).
tests/FLOOR is 1847.
`node --test` of `tests/art/w-1b-clips-runtime.test.ts`, `tests/art/w-1a-recipe-clips.test.ts` and `tests/recipe-parity.test.ts`: tests 10, pass 10, fail 0, duration_ms 5691.090178. The W-1b file is 4 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh a5ec3387de2a40e0a728f750e1c2209f9c14031f` on the clean code tree: step-size: 385 changed lines (+368 -17) against a5ec3387: 150-400: normal
Exit 0. Inside the 400 hard cap. The guide's G7 count excludes the fixture: synthetic-action-clips.json is 1 line. 385 - 1 = 384 counted lines, above the 350 target and inside the 400 hard cap, which is the size the guide states.
`bash scripts/step-size.sh 99b3ccd5de75beecd9f7b4624be6ade609df0bae` prints step-size: 1172 changed lines (+1155 -17) against 99b3ccd5. The extra lines are this kit's docs, which this step did not author. The step was not split.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9693, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9694, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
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
`objectsWithRecipes` on the demo map is 4 objects and the digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`, the same pin left by the earlier art steps. No play-stage frame module is in the diff. The play-stage edit is `tools/play-stage/art.ts` copying `hitStop` and `offsets` when present. b2s check 11 is 0 resizes at both sizes. Drawn play-stage pixels and the frame path are unchanged. No phone rows.

## Visual check
UI changes are out of scope, so Sketchbook does not draw the action atlas. The check is the baked atlas itself, drawn nearest-neighbour at 2× in headless Chromium revision 1259, deviceScaleFactor 3, at both phone sizes. The atlas is 168×28. Five frames, left to right: idle 24×28, slash frame 0 36×28, slash frame 1 36×28, walk_down frame 0 36×28, walk_down frame 1 36×28. Slash playback is three steps `[1, 2, 1]` packed as two unique frames. Each crop differs 0 px from the separately baked frame. Opaque counts: idle 248, slash 318 and 343, walk 305 and 305. The canvas box is the same at both sizes because 2× fits both widths. Fixture sha256 `4df0a54c05705dfd514b826e5d54507d7b02be0523d0d97c8c5a680992774172`.

| Element | CSS box at 390×844 and at 360×800 | Pixel diff |
| --- | --- | --- |
| Atlas canvas | 16, 48, 336 × 56 | 0 |
| idle_0 | 16, 48, 48 × 56 | 0 |
| slash_0 | 64, 48, 72 × 56 | 0 |
| slash_1 | 136, 48, 72 × 56 | 0 |
| walk_down_0 | 208, 48, 72 × 56 | 0 |
| walk_down_1 | 280, 48, 72 × 56 | 0 |

Screenshots: `atlas-390x844.png` and `atlas-360x800.png`.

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
c95cb08dc9f3b0505620f4edd8d15da5438b3956dc521c309fed4ca5aa625add  src/art/index.ts
be0136006ea1f6277462e7f015613dcf9ec10aa89921575cfd9350243be30737  src/art/recipe-cache.ts
586716fcf55486efe1bea7fd6c33ba33474e0a159b852bf091ac2013ab223037  src/art/recipe-clips.ts
6905107f425cccbf7fe4c67d263bccb2d42482f7e456c13f7ae82efefa36b06d  src/project/read/index.ts
f6c7ab868a8e9f943a042d3c7dd473622741b342b34c34f12d55ad5360885f48  src/project/read/project-recipes.ts
4f1fff283afdaeb23ac1f5deb0398f70b567e68f8f6672775a64c5f09c3ea440  src/project/read/recipe.ts
f1b15fe6fb90f429cfa6a238fd1a4e44dec1cf8e86708ef7f25ab60a54ad25a0  src/runtime/render/frames.ts
30e14876cce3528e07dfce45998103d465d77aa588d26b518ce09a9b56198c00  src/runtime/render/index.ts
9c842914fe73b0971b846679d7186e00daf4cba014bc8cacbfdf8252da0374cd  src/runtime/render/types.ts
e712656ce504e572d88cabcba6711968dab68801c60c72f3f2d31473feab41d9  src/runtime/scene/world-scene.ts
5b044fca6de8161f43dd96cfdb4b35aa53cf2f90a1e9d59c9be071259579f883  tests/FLOOR
f2496fe80c0564916ef89a96ce35bd5eba0979cf646c45e8158fc9ab09beae77  tests/art/w-1b-clips-runtime.test.ts
4df0a54c05705dfd514b826e5d54507d7b02be0523d0d97c8c5a680992774172  tests/fixtures/w-1b/synthetic-action-clips.json
5ac8e972b2b7760a53068375611dc28c771c2fc90344edbf32f40756ffb1727f  tools/export/bake-recipes.ts
4c55cd17b838660486cd958041986671bc10198fd45035e6e60815d057da210f  tools/maker/project-files.ts
19b73ecdf726bf517f6e33b73e1e97cbf714e3810134d0d56176211dab752dc2  tools/maker/store.ts
f01bfcc0c0323d2b2260599c5e571fe64828c3daee1d4ea16c877b0a437257dc  tools/play-stage/art.ts
Git blobs match the Files table: index.ts c52db13ff9c88920b20dbbfb77feb5a7ad30ec76, recipe-cache.ts 869af0dcc203985a9a2ec72a48fda220a8f73cb9, recipe-clips.ts e7ac5a975305778f90cea288c948c95c56d73c58, read/index.ts ff7fd5d65dc33353007a11c6692c9c71629e862c, project-recipes.ts ad33da52e341122e380defc701ed6bc1f91171d8, recipe.ts 233c8d90cae4983527e3af7e24719a6cb8013e4a, frames.ts e10dced0258c528a926274780816a6e0058e1359, render/index.ts 4cfa8885f7b485d7e766864aa84157feda4f534a, types.ts 797d52a46a436dcf35169d1ba490639ceddc1095, world-scene.ts 95682de3c13c68af43e1e3bcf6ff73856bc60451, tests/FLOOR e1d33be0896707f159a1aff1381ff6ee6964f204, w-1b-clips-runtime.test.ts 611fbc96765d59c9b018fec39bec45000f7c85b1, synthetic-action-clips.json dca6b62d5636437f62a009fdfe4d3bb1ae848e11, bake-recipes.ts 576dc8fb3f998bdc07d9c6610a117c302be1c3b9, project-files.ts 863cf64020a2326a1c3d5057efb3a0bec635c319, store.ts 1326d04cbd4de553e0113c6bbe5a1ff2886f6d3d, art.ts 2164b02d864e4a05055f2f96d35ffac9224cb354.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, the slash atlas, the warnings, the 32-entry and 32 MiB atlas cache, the 256 KiB loader wiring, and Rule 8 / Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing. It confirmed the blank line at the end of project-recipes.ts was already on HEAD and no added line is a trailing blank.
- Self-review: Done means, action atlas, hitStop and offsets, warnings, LRU, loader caps, A2-1k: done. 4/4 W-1b tests pass, and 10/10 with W-1a and recipe-parity. Size 385 from the script, 384 counted under G7: done. Green 1847/0, floor 1847, tools tsc 0, depcruise src tools 0 (434 modules, 1466 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9693, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9694, 14 ok: done. The seven pins unchanged: done. Visual frame crops differ 0 from the separate bakes: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 384 counted lines, inside the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The seventeen files are the Files table and nothing else. No schema or version change beyond CN-043. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named against the kit commit is 385. G7 subtracts the 1 fixture line and counts 384. Against 99b3ccd5 the same command also counts the kit docs.
`src/project/read/project-recipes.ts` still ends with the blank line that was already on the kit parent. No added line is that blank. `check:law` is OK.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines use named defaults. `check:diff` findings are 0. One statement per line. 
The visual page is not a product file. Maker does not draw this atlas. The browser path for the smokes and the visual check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after W-1b was started. W-2 was not started.
