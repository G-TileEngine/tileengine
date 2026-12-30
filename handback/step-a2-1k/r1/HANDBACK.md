# Hand-back step-a2-1k r1
Step file: docs/maker/steps/step-a2-1k.md (sha256 bbce5dff1d5b2991558de46e5fd06e12790f4f531b8ce7adb73430f12ce87a13, 753 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 39274c1a8eeaee2f4963d8fe2e2b785829c264c1 (the A2-1k r1 kit commit, and origin/main at the cut; parent d0985ba18bb8650222df93c5afe87471f20341aa, docs-only)     Head commit: 4ed219e4a9d21933cb7042cfa6c4e88b56253312     Tree: 04b0f6aaf4c31699e17d2b9f9b97d9d04f4d0d0c     Branch: step/a2-1k-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `ddf55fc18b77fd8ac14bb8a21a4f250687ba3916`, cut from d0985ba1, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The thirteen working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 13 files. No `tools/maker/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh`, `src/types/art-recipe-v2-grammar.ts`, `src/art/recipe-validate.ts` or `src/art/recipe-cache.ts` changed. The b2s folder and its SHA256SUMS were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. No Maker UI. `stone-lantern@1` is unplaced on every map.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the thirteen trial blobs above).
tests 1765
pass 1765
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1765, floor 1765)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 663 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 39274c1a is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (427 modules, 1432 dependencies; no dependency violations, no circular import).
tests/FLOOR is 1765.
`node --test tests/art/a2-1k-roll4-vary.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1c-finish.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/tools/f3b-pack.test.ts tests/tools/m1-1e-starter.test.ts`: tests 34, pass 34, fail 0. The A2-1k file is 7 of those. The same 34 also sit inside that green run.

## Step size
`bash scripts/step-size.sh 39274c1a8eeaee2f4963d8fe2e2b785829c264c1` on the clean code tree: step-size: 346 changed lines (+311 -35) against 39274c1a: 150-400: normal
Exit 0. This is the guide's trial size (346, +311 -35), inside the 350 target and under the 400 hard cap. It is the command the guide names (`git log -1` of the step file is this kit commit).
`bash scripts/step-size.sh d0985ba18bb8650222df93c5afe87471f20341aa` prints step-size: 1255 changed lines (+1214 -41) against d0985ba1: over 500: rejected (split the step), exit 1. The extra lines are the kit docs this step did not author (903 insertions and 6 deletions). 346 + 909 = 1255. The product diff is the 346.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9521, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. 2D canvas resizes 0 on the zoom walk at 390 and at 360. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9522, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.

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
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. v1 recipes, including moss-crate@1, stay byte-identical. A v2 bake with shift absent or 0 takes the unshifted shadeCell path.

## Shipped tests (sha256)
1bdfe2aa993ffe5937d56875ac177ab235eb997c9c2c080a135370d7ee4c641a  tests/art/a2-1k-roll4-vary.test.ts
10df6f415572027cb45381d4cc7cd4f8774718642b9cf61ef0030a51659c4307  tests/tools/f3b-pack.test.ts
dad808bdf460db64b42dae4c8805c1c569b2d92e4776b0a370e5c69596df5d17  tests/tools/m1-1e-starter.test.ts
0192cd4571274af74dcc912466a53d9bd4bed9552bffc081c0d7d90f947128da  tests/FLOOR
Git blobs match the Files table: stone-lantern@1.json (both copies) 5a53685e86d9f90544096d83faac2f718d1420b1, debug-panels.ts 26e3c61dcdbf7e76ef8f7f0a150458223ea695ba, index.ts 0dc3b8806929283f49393bf05d8da2d8ae4a76e2, recipe-bake.ts bd89e80893ef3853ee6596ab7f5158b435a98454, recipe-finish.ts 7a7ea4d339b02f131ef24d981255c6b4bf1d7306, recipe-vary.ts efd7d90a1973a8870af7a7b99e4626fc099af0f4, tile-seamless.ts dfa904be26b925fb3bd3c4dbba40565593ba8bd4, tests/FLOOR fdd3a56258401def803da0365a19e61b17f1704a, a2-1k-roll4-vary.test.ts dbbc7e11c725c062448ce4d09b333e3f01697043, f3b-pack.test.ts 443e4077da22de16a913b266f53e96931e29a633, m1-1e-starter.test.ts 9fb3be57df62cae4f9969d0db5f3658c016cabc6, pack-template.ts fa26419b51792e53194854359a936d492697973a.

## Helpers & self-review
- Helper 1: a read-only review of rulings A2-1k-R1 through A2-1k-R5, Rule 8, Law 12, purity, import direction, finishV2 call sites, and the do-not-touch list, plus `node scripts/check-diff.ts`. Result: PASS. Slot seeds stay `variantSeed`. `rollVaryParams` copies the caller params and overrides sorted `vary.params` keys. `deriveVaryShift` discards one draw per sorted key, then draws dx then dy, and returns `NO_SHIFT` when shift is absent or 0. `shadeAt` is `shadeCell` on that path. Noise, bayer4 and texture sample origins move; sphere geometry, foot, sockets, outline, shadow, sel-out and AO do not. The cache key is unchanged. `mulberry32` is re-exported from debug-panels.ts. `recipe-vary.ts` has zero imports. The lantern copies are byte-identical and unplaced. check:diff findings 0. It changed nothing.
- Self-review: Done means, Roll 4 `vary.params` and bake-side `vary.shift`, plus the unplaced v2 starter: done. 7/7 A2-1k tests pass, and 34/34 with A1-1g, A2-1c, A2-1g, F3b and M1-1e. Acceptance step size 346 (+311 -35), 150-400 normal, inside the 350 target: done. Green 1765/0, floor 1765, tools tsc 0, depcruise src tools 0 (427 modules, 1432 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9521, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9522, 14 ok: done. The seven pins unchanged: done. v1 moss-crate@1 and shift 0 stay byte-identical: done. bakeRecipeInspect RGBA matches bakeRecipe: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the thirteen Files rows plus this hand-back set, done; G7 346 product lines, under the 350 target and the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The thirteen files are the Files table and nothing else. No schema or version change. No CN. No Maker UI. `stone-lantern@1` is copied into the demo template recipes and is not placed on a map.
The step-size command named in the guide, run against the kit commit, is the trial's 346. The same command against d0985ba1 counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named. `VARY_DEFAULTS` names the Mulberry32 constants. `check:diff` findings are 0. The shipped test's fixture numbers are the guide's own test, copied unchanged.
Law 13: `rollVaryParams` returns a fresh object per slot and keeps nothing. `deriveVaryShift` returns one `{dx, dy}` and keeps nothing. The recipe cache key is still ref, canonical params, seed and tile, so its bound did not change. Inputs are not mutated. No timer.
`src/art/` stays pure. `recipe-vary.ts` imports nothing. The other changed art files import only downward into that leaf. No DOM, I/O or timer was added.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1k was started.
