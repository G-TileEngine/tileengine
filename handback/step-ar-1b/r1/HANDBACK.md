# Hand-back step-ar-1b r1
Step file: docs/maker/steps/step-ar-1b.md (sha256 40a2da5c2425e17278db36bc72a37a5861389b5bc1693a728ba215e936cee6f8, 464 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 7b6f5668a28a7eb2f160602000ec2e2b7f1d86b2 (the AR-1b r1 kit commit, and origin/main at the cut; parent is the stated base 562662143b10e9a4cf949408de9d07d300a30485)     Head commit: 6db8a7a117bb55518037299012837114bcef4c96     Tree: 439edde35af84190bdd6a2900bc1b272121bbe18     Branch: step/ar-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `ac2603bc984e95e7f1f7000ddcfa22575c46602e`, cut from 56266214, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `src/`, `docs/`, goldens, fixtures, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/maker`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. `stone-lantern@2`, `stone-lantern@1` and `moss-crate@1` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. The recipe-button truncation was not changed.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1783
pass 1783
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1783, floor 1783)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 7b6f5668 is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (430 modules, 1443 dependencies; no dependency violations). The guide's 430 module count matches. No `src/` edit, so the graph is unchanged.
tests/FLOOR is 1783.
`node --test tests/tools/ar-1b-kasuga.test.ts tests/tools/ar-1a-pagoda.test.ts tests/tools/m1-1e-starter.test.ts tests/tools/f3b-pack.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts tests/art/a2-1k-roll4-vary.test.ts tests/art/a2-1n-roll4-gate.test.ts`: tests 35, pass 35, fail 0. The AR-1b file is 1 of those. The same 35 also sit inside that green run.

## Step size
`bash scripts/step-size.sh 7b6f5668a28a7eb2f160602000ec2e2b7f1d86b2` on the clean code tree: step-size: 306 changed lines (+303 -3) against 7b6f5668: 150-400: normal
Exit 0. This is the command the guide names (`git log -1` of the step file is this kit commit). It is the guide's trial size (306, +303 -3). Inside the 350 target and the 400 hard cap.
`bash scripts/step-size.sh 562662143b10e9a4cf949408de9d07d300a30485` prints step-size: 886 changed lines (+882 -4) against 56266214: over 500: rejected (split the step), exit 1. The extra lines are this kit's docs, which this step did not author. 306 product + 580 kit = 886. The product diff is the 306.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9591, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9592, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.

## stone-lantern-kasuga@1 and goldens
Both copies sha256 `803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d`, git blob `6242bc4d2c4e03b3008b2e5499282dd8752a5628`. 136 lines, 60 ops, 60 op lines, not compacted. Lint score 100, `ok: true`, no warn or fail. Roll 4 at tile 32 and at tile 48: K[] K[] K[] K[], 4 distinct candidates. Default bake 23x30 at both tiles, sha256 `8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50`.
Both `stone-lantern@2` copies keep sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`. Lint 100. Roll 4 4/4 keepers. Bake 23x30 `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242`.
`data/recipes/stone-lantern@1.json` kept, sha256 `a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8`. Lint 100. Roll 4 K[] K[] K[] K[`paletteCount`], unchanged.
`moss-crate@1` bytes `fb955a679b3781a9920b6844253fbed04453bfbbcac94bb7a8974db7d14db6e3`, unchanged. Tile 32 seed 0 is 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile 48 seed 0 is 27x40 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.
29 recipes (24 BG-1a fixtures, plus the data and demo copies of the crate and the Pagoda, plus `stone-lantern@1`) at tiles 32 and 48 with the default seed and seeds 0, 1 and 7: 232 lines, 0 mismatches against the kit tree, 0 file-byte diffs. No golden file changed.
Demo map: `objectsWithRecipes` gives 4 objects and 1 recipe asset `recipe:["moss-crate@1",null,null,32]` 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, the same as the kit. Kasuga is not placed. The demo recipes folder now also holds `stone-lantern-kasuga@1`. Starter list is `moss-crate@1`, `stone-lantern-kasuga@1` and `stone-lantern@2`. Pack count is 21.

## Visual check
Headless Chrome, DPR 3, new Demo project, More, Bake Sketchbook, pick Stone Lantern (Kasuga), default 4x, then 2x and 1x, then Roll 4. Port 9593. VIEW PASS, 0 FAIL. 0 page errors. No tab bar. No page scroll.
Picker rows are `sb:pick:ref:moss-crate@1`, `sb:pick:ref:stone-lantern-kasuga@1` and `sb:pick:ref:stone-lantern@2`, with the full names Moss Crate, Stone Lantern (Kasuga) and Stone Lantern (Pagoda). Row heights are 71, 70 and 70 CSS px at 390.
Header meta is `23×30 · 4×`, then `23×30 · 2×`, then `23×30 · 1×`. The stage canvas is 92x120 CSS px at 4x, 46x60 at 2x and 23x30 at 1x. Every stage pixel matches the bake at 1x, 2x and 4x: 0 mismatches at both widths.
All 4 Roll 4 cards show a keeper check and `data-dim` is absent.
390x844 DPR 3: canvas left 149 top 329.5, 92x120 at 4x. Roll tiles 87x78, y 686, right edge 378. Button text content is "Stone Lantern (Kasuga)" plus v1.
360x800 DPR 3: canvas left 134 top 307.5, 92x120 at 4x. Roll tiles 79.5x78, y 642, right edge 348. Same button text.
The name span uses the existing ellipsis (`text-overflow: ellipsis` on `.sb-name`). This shell has no Segoe UI, so the painted clip was not read off the glyphs. The measured full name is 210.29 CSS px. At 390 the name box is 157.86 CSS px (clientWidth 158, scrollWidth 210). At 360 the name box is 127.86 CSS px (clientWidth 128, scrollWidth 210). Tile height is 78 rather than the review's 80, the same fallback-font shift as earlier Sketchbook checks. Widths and the canvas pixels match. No CSS was changed.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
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

## Shipped tests (sha256)
7442654005a65b8772a093b3b95e39f8f0226a2d603a053f191bea94b09b123b  tests/tools/ar-1b-kasuga.test.ts
5d3c9b3be4e292769f787b45b48f2afab911eba688753a53b99ce73c3eaae8a8  tests/FLOOR
803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d  data/recipes/stone-lantern-kasuga@1.json
Git blobs match the Files table: stone-lantern-kasuga@1.json 6242bc4d2c4e03b3008b2e5499282dd8752a5628 (both copies), tests/FLOOR 7e8e81804fe3a3208ff827658ca5c1707c66d5ef, ar-1b-kasuga.test.ts c825d3c750dd21b5271400c9750776e2bf9ed064, f3b-pack.test.ts 54123052a907709dd63a3f8a54c8dd7157fcc5e1, m1-1e-starter.test.ts eb97631461f76ab08447944ed6add63966b7173d, pack-template.ts de67cdf94dd3ad3c46a1c4195e00534786cb3f66.

## Helpers & self-review
- Helper 1: a read-only review of ART-R5, AR-1a-R2 applied again, the pack count, the starter list, the pins, Rule 8, Law 12, and the do-not-touch list, plus `node scripts/check-diff.ts`. Result: PASS on all 8 checks. Both copies are the ea102 bytes, one op per line, 60 ops. `stone-lantern@2`, `stone-lantern@1` and `moss-crate@1` are unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, Kasuga starter beside the unchanged Pagoda: done. 1/1 AR-1b test passes, and 35/35 with the named neighbours. Acceptance step size 306 (+303 -3), 150-400 normal, inside the 350 target: done. Green 1783/0, floor 1783, tools tsc 0, depcruise src tools 0 (430 modules, 1443 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9591, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9592, 14 ok: done. Lint 100, Roll 4 4/4 keepers at tiles 32 and 48, goldens and demo-map bakes byte-identical: done. Visual check at 390x844 and 360x800, stage pixels match the bake: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 306 product lines, inside the 350 target, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The seven files are the Files table and nothing else. No schema or version change. No CN. No `src/` edit, so no phone rows. The recipe-button truncation was left as it is.
The step-size command named in the guide, run against the kit commit, is the trial's 306. The same command against 56266214 also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new lines add no `??`. Named defaults live in the new test (`TILE`, `ZERO`, `SLOTS`, `LINT_100`, `KASUGA_SHA`, `PAGODA_SHA`). `check:diff` findings are 0.
The JSON was not reformatted. Both copies are the ea102 bytes (AR-1a-R2 applied again, ART-R5).
The visual tile height is 78 on this shell, not the review's 80. The measured name width is 210.29 CSS px, not the review's 182.37, because this shell has no Segoe UI. The canvas, the bake pixels, the tile widths and the keeper marks match. No CSS was changed.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after AR-1b was started.
