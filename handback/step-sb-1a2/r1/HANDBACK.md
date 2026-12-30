# Hand-back step-sb-1a2 r1
Step file: docs/maker/steps/step-sb-1a2.md (sha256 a7584695b746a1145ba3c006d2ef329d3df98d32cf4ceba174b67caaff0fd1df, 629 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: d11f0132f98cb40dd517b61f0ecc6f27ac680fa2 (the SB-1a2 r1 kit commit, and origin/main at the cut; parent 8801bfaa3229f3006434ce0921a54ae44d4bc4af, docs-only)     Head commit: f109d75e1612b7b165dbc048c62b36d64aa2b0af     Tree: bc51de989a659facebf8615c8f53d3ea7ea92f5f     Branch: step/sb-1a2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 8801bfaa, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `src/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No tab bar, search, Roll 4, Palette, Debug or Colour. Session-only: the picker writes nothing to the project.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the seven trial blobs above).
tests 1758
pass 1758
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1758, floor 1758)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (224 modules, 658 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD d11f0132 is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (426 modules, 1427 dependencies; no dependency violations, no circular import).
tests/FLOOR is 1758.
`node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: tests 30, pass 30, fail 0. The SB-1a2 file is 8 of those. The same 30 also sit inside that green run.

## Step size
`bash scripts/step-size.sh d11f0132f98cb40dd517b61f0ecc6f27ac680fa2` on the clean code tree: step-size: 348 changed lines (+327 -21) against d11f0132: 150-400: normal
Exit 0. This is the guide's trial size (348, +327 -21), inside the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 8801bfaa3229f3006434ce0921a54ae44d4bc4af` prints step-size: 1213 changed lines (+1192 -21) against 8801bfaa: over 500: rejected (split the step), exit 1. The extra lines are the kit docs this step did not author. The product diff is the 348.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9511, never 0, no shot dir. Sequential under TEST.lock, before f4b1. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. 2D canvas resizes 0 on the zoom walk at 390 and at 360. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9512, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
Headless Chrome viewport check, after both smokes, port 9513, fresh Demo project, More, Bake Sketchbook, sheet closed then open, at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1. VIEW PASS, 0 FAIL. 0 page errors. No page scroll. 0 overlap, 0 outside, nested studio 0. Escape and scrim tap both close the sheet and return focus to sb:pick:open. Lazy thumb opaque 1623 at each size.
390x844 DPR 3 closed: recH=48, bakeBottom=834/844, minBtn=44, outside empty, 0 scroll. Open: top=220, bottom=844, left=0, right=390, h=624, w=390, close w=44 h=44 left=334 top=242 right=378 bottom=286.
360x800 DPR 3 closed: recH=48, bakeBottom=790/800, minBtn=44, outside empty, 0 scroll. Open: top=210, bottom=800, left=0, right=360, h=590, w=360, close w=44 h=44 left=304 top=232 right=348 bottom=276.
360x800 DPR 1 closed: recH=48, bakeBottom=790/800, minBtn=44, outside empty, 0 scroll. Open: top=210, bottom=800, left=0, right=360, h=590, w=360, close w=44 h=44 left=304 top=232 right=348 bottom=276.
Not committed. Not published.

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
depcruise src: 224 modules, 658 dependencies, 0 violations. depcruise src tools: 426 modules, 1427 dependencies, 0 violations. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. No schema change.

## Shipped tests (sha256)
bb859f6061a2f8621bb35deb955f5cf35f3599745992ebae84e07b2a81196822  tests/tools/sb-1a2-picker.test.ts
a2fcd70e2ad78bcc3491cea54491f3f5454bfddcf9055b822743c90613cc3984  tests/tools/sb-1a-sketchbook.test.ts
Git blobs match the Files table: tests/FLOOR 11ad8113c23abb178fc61af4fc94af676447e5f7, tests/tools/sb-1a-sketchbook.test.ts aa56394bf2f92d89b0679f12086f5f08433d3315, tests/tools/sb-1a2-picker.test.ts 03525c9c3a9d13ad13d06a37b28bb14d61d7ded2, tools/maker/app.css f9d851dd7debe8fed2ae13e1446b721fbceb4cb8, tools/maker/home.ts e59ca8475549d34d2ea46d5a43149e48426b75de, tools/maker/sketchbook-picker.ts 77d09792a47c20a903552606d1de73aae76686e7, tools/maker/sketchbook.ts 21bdbf9e2c1801084ae37578605d207ef911dad4. The new file has 8 tests. FLOOR 1750 to 1758.

## Helpers & self-review
- Helper 1: a read-only review of the picker, seed and params switching, close triggers, focus return, CSS tokens, Rule 8, Law 12 and P2. Result: PASS. No circular import. Current ref changes nothing. Other refs use RECIPE_DEFAULT_SEED unless the origin ref is restored. Escape and a 40 px downward grab-swipe close only the picker. check:diff findings 0. It changed nothing.
- Self-review: Done means, the 48 px recipe button, the Choose a recipe sheet, subtitle counts, Latest, duplicate-name ids, Current and On map, lazy thumbs and the 256 cache: done. 8/8 SB-1a2 tests pass, and 30/30 with SB-1a, F1, F4a and maker-law. Acceptance step size 348 (+327 -21), 150-400 normal, inside the 350 target: done. Green 1758/0, floor 1758, tools tsc 0, depcruise src tools 0 (426 modules, 1427 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9511, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9512, 14 ok: done. Headless Chrome closed and open at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1 matches the guide's measured bounds, including sheet 624 and 590, close 44x44, thumb opaque 1623, Escape and scrim focus return: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 348 product lines, under the 350 target and the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. The reference diff was applied as written. `.dependency-cruiser.cjs` was not loosened. `src/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. No raw colour outside tokens.css. No new `kind ===`. The picker does not nest `.sheet.studio`. The SB-1a sketchbook padding reset is kept.
The step-size command named in the guide, run against 8801bfaa, counts the kit docs as well as this step. The product count against the kit commit is the trial's 348. That is why the hand-back quotes both lines.
Law 12: the new `??` rights in tools are the named const ZERO, or a `new Set` expression. The test file's `??` rights use NONE_STR. Law 13: the thumbnail cache is a Map capped at RECIPE_MAX_PROJECT (256) and is cleared on open, close and reset.
The browser path for the smokes and the live Maker check is how this machine runs Chromium. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after SB-1a2 was started. Roll 4, the reference row, Palette, Debug and Colour were not started.
