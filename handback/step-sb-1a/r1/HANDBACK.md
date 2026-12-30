# Hand-back step-sb-1a r1
Step file: docs/maker/steps/step-sb-1a.md (sha256 6acae251790f113c199a9505279cbb525c0cbf64daaf105b4953671909e21966, 622 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 3612ce2d0a82213facf7e6cecd35904de1f3d00c (the SB-1a r1 kit commit, and origin/main at the cut; parent 8b544a884bb6a06797737ee673c0a79a6cdc999c, docs-only)     Head commit: 2de2f19fa1fbf9361fd0559352b8e778888b9da7     Tree: 13fccd701d87e32c5972ed5c79dd94a7150aed48     Branch: step/sb-1a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 8b544a88, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The nine working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 9 files. No `src/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No tab bar and no recipe picker. The picker stays SB-1a2.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the nine trial blobs above).
tests 1750
pass 1750
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1750, floor 1750)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (224 modules, 658 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 3612ce2d is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1750.
`node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: tests 22, pass 22, fail 0. The SB-1a file is 8 of those. The same 22 also sit inside that green run.

## Step size
`bash scripts/step-size.sh 3612ce2d0a82213facf7e6cecd35904de1f3d00c` on the clean code tree: step-size: 345 changed lines (+337 -8) against 3612ce2d: 150-400: normal
Exit 0. This is the guide's trial size (345, +337 -8), inside the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 8b544a884bb6a06797737ee673c0a79a6cdc999c` prints step-size: 1409 changed lines (+1262 -147) against 8b544a88: over 500: rejected (split the step), exit 1. The extra lines are the kit docs this step did not author. The product diff is the 345.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9471, never 0, no shot dir. Sequential under TEST.lock, before f4b1. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. 2D canvas resizes 0 on the zoom walk at 390 and at 360. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9472, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
Headless Chrome viewport check, after both smokes, port 9481, fresh maker build, Demo then Empty, at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1. VIEW PASS, 0 FAIL. Each size: 0 page errors, page scroll false, sheet scroll false, studio-body scroll false, baked canvas 76x108 with ink 2036, 7 controls and none under 44x44 or outside the viewport, title Bake Sketchbook fully visible and in view, no tablist. Empty project: no canvas, Back to Stage 52 px tall and inside the viewport (366x52 at 390, 336x52 at 360), tap closes the sketchbook and the stage toolbar is back. Not committed. Not published.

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
depcruise: 224 modules, 658 dependencies, 0 violations. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. No schema change.

## Shipped tests (sha256)
679cae9c4ac978311275340b3fcc9c51a355c1845364184619679b327c0d9225  tests/tools/sb-1a-sketchbook.test.ts
1444d94ab32805c793f82bbf27dd89acf845a3c2d477cf89662b4b1d68e4147c  tests/tools/f4a-tools.test.ts
Git blobs match the Files table: tests/FLOOR cfdfb83dc375ca0d417e7f09d6f9d3a0d520cf89, tests/tools/f4a-tools.test.ts 1b25fa3c602e2dec81a5fc729f1cf2c17d818424, tests/tools/sb-1a-sketchbook.test.ts 125d919d413a30ef5c78d789a6f59dedff859231, tools/maker/app.css 5b1d3514995973309fa8aaaffae767e0344be516, tools/maker/home.ts bb94866b4e1c3e959514850e7197ad110213b3f6, tools/maker/sketchbook.ts e29c60eedb974b7b5705f768791c48b51ab05223, tools/maker/stage.ts b3b2f94d3983e967ce75d29599076791b9f71253, tools/maker/studio.ts 593ab38a181f09a7e2d92ff10b46768485e7554a, tools/maker/tool-bar.ts 5af14c44e9393bcc59adb4d0765dad4138dde2b2. The new file has 8 tests. FLOOR 1742 to 1750.

## Helpers & self-review
- Helper 1: a read-only review of sketchbook.ts, the home sb: routing, studioShell's tail argument, moreRow and STUDIO_CAPS, against SB-1a-R1 through R6, Rule 8, Law 12 and P2. Result: PASS. No `kind ===`. Empty-state priority is invalid, then starters, then default. Default zoom is 4. Grid step is 8 at 1x and 1 at 2x and 4x. openSketchbook, sketchAct and drawSketchPreview do not mutate files. A demo open baked a non-empty 19x27 sprite. It changed nothing.
- Helper 2: a read-only review of the click path, the colour law and layout risk for the headless viewport check. Result: the click path was used (dock More via s:tool:more, then s:more:bakeSketchbook; Empty via tpl:empty; close via the Back to Stage button). It warned that content-box min-width plus padding might clip Grid and Foot and ellipsize the title at 360. The live check then passed at all three sizes, so that risk did not occur. It changed nothing.
- Self-review: Done means, the Bake Sketchbook shell, live nearest-neighbour preview, 1x 2x 4x, Grid, Foot, Bake, and the three empty states: done. 8/8 SB-1a tests pass, and 22/22 with F1, F4a and maker-law. Acceptance step size 345 (+337 -8), 150-400 normal, inside the 350 target: done. Green 1750/0, floor 1750, tools tsc 0, depcruise 0 (224 modules, 658 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9471, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9472, 14 ok: done. Headless Chrome at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1: 0 errors, no page scroll, canvas non-empty, controls at least 44x44 and inside the viewport, full title, Back to Stage closes: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the nine Files rows plus this hand-back set, done; G7 345 product lines, under the 350 target and the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The nine blobs match the Files table. The guide and the kit were not edited. The reference diff was applied as written. `.dependency-cruiser.cjs` was not loosened. `src/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. No raw colour outside tokens.css. No new `kind ===`. No tab bar. No recipe picker. The picker stays SB-1a2.
The step-size command named in the guide, run against 8b544a88, counts the kit docs as well as this step. The product count against the kit commit is the trial's 345. That is why the hand-back quotes both lines.
Law 12: the new `??` rights are named consts (`ZERO`, `DEFAULT_EMPTY`) or an indexed item. Law 13: the preview writes one ImageData of the baked sprite times the zoom (1, 2 or 4) and does not keep a frame cache.
The browser path for the smokes and the live Maker check is how this machine runs Chromium. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after SB-1a was started. The recipe picker bottom sheet stays SB-1a2. Roll 4, Palette, Debug and Colour were not started.
