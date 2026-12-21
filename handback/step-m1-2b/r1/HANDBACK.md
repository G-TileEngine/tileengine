# Hand-back step-m1-2b r1
Step file: docs/maker/steps/step-m1-2b.md (r1, sha256 207b721497c85118f1fe7db93f7166d91db4b6954a2fb501164551440ec732df, 660 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 85f5340b130e8c6bc7033d69e5ee4b2cd911b6b1 (the M1-2b kit commit, and origin/main at the cut; parent 0eb65bacd20af67191380808f050f651d13c67af, docs only, the guide plus the QA kit review)     Head commit: b7689b2ad51804726932d6df84e8aba64e83f048     Tree: c6b2ed85e510e419c89e76f7a176aff17f0c51d3     Branch: step/m1-2b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 0eb65bac, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The thirteen blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 13 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `tools/maker`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the thirteen blobs above).
ℹ tests 1496
ℹ suites 0
ℹ pass 1496
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1496, floor 1496)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 571 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 85f5340b is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1496.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 85f5340b130e8c6bc7033d69e5ee4b2cd911b6b1` on the clean code tree: step-size: 332 changed lines (+305 -27) against 85f5340b: 150-400: normal
Exit 0. The count is the guide's 332, under the 400 cap. Not measured against 0eb65bac. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18841, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. The demo stores no lighting, so it plays day.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 202 modules, 571 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change. tile-project stays v6 and stage stays v2.

## Shipped tests (sha256)
9c6b6c57ddf2a12bd79170530374eccd1a65ec38fcf87b68303ef41d9a517aed  tests/project/lighting.test.ts
8b5efea4b047780b3abe8152cd2950759b21ca04cf5a4305951ab49446d0f5f0  tests/runtime/render/lighting-regimes.test.ts
Git blobs 87b899f7486cca2cf8632d6683c3d2923f67e24c and 8cb2aed9aebc0efb9e926906be53a09e12aab26e, the Files table. The step file pins those blobs, not a separate tests sha256 table. lighting.test.ts has 3 tests. lighting-regimes.test.ts has 5 tests. FLOOR 1488 to 1496.

## Helpers & self-review
- Helper 1: a read-only review of the reader, the four regimes, the GL regime uniform, the driver option, the night swap and the untouched pins. Result: PASS against the guide on every clause. `LIGHTING_VALUES` is at src/project/load/lighting.ts:6. `LIGHTING_FALLBACK` is at src/project/load/lighting.ts:9. The warning is at src/project/load/lighting.ts:16. `lightingOf` is at src/project/load/lighting.ts:33. The rows are pushed at src/project/load/read-project.ts:153. `REGIMES` is at src/runtime/render/sun.ts:52. The shaft level is still at src/runtime/render/sun.ts:71 and the flags write is still at src/runtime/render/sun.ts:76. The shader uniform is at src/runtime/canvas/sun-gl.ts:42 and the uniform write is at src/runtime/canvas/sun-gl.ts:176. The driver option is at src/runtime/host/raf-driver.ts:37 and the apply call is at src/runtime/host/raf-driver.ts:124. Play resolves the regime at tools/play-stage/page.ts:34. `REGIME_WASH` is at tools/play-stage/looks.ts:33 and `nightSwap` is at tools/play-stage/looks.ts:77. It changed nothing. It marked one line against a stricter prompt wording: `createMoonlit` is constructed once at page load (tools/play-stage/page.ts:34). That line is the guide's own reference. The swap runs only when the night map is non-empty (tools/play-stage/page.ts:70).
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the thirteen Files paths. The thirteen blobs match the Files table. Step size 332 (+305 -27), exit 0, 150-400 normal. Added `??` in src and tools use named consts, a function, or `null`. tests/FLOOR is 1496. The b2s sums file is unchanged. check:diff findings 0. The `kind ===` checks in nightSwap are the guide's reference and were not flagged. It changed nothing.
- Self-review: Done means, four regimes, stage then project then day, invalid values warn lightingInvalid and skip that level, day is the identity, morning cool pale, evening golden amber, night a darker blue base, GL picks the same constants, the driver takes lighting default day, play resolves the stage's regime, the night wash is 0.8 only at night, and night swaps nightVariant art: done. M1-2a stepped bands stay, and GL equals JS with 0 px off by more than 2: done. Acceptance step size 332 (+305 -27), 150-400 normal, under the 400 cap: done. Green 1496/0, floor 1496, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18841, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the thirteen Files rows plus this hand-back set, done; G7 332 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The thirteen blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. No maker lighting UI. Night light pools, the FX_LIGHT caps and the lite fallback were not added. M1-1a to M1-2a, the action gate at tools/maker/home.ts:49, and the saveStage flushes at tools/maker/home.ts:224 are unchanged.
Law 12: no new bare literal to the right of `??` in src or tools, except `null` on the nightVariant shape keys (the guide's reference). The other rights are `NONE`, `SAME`, `NO_ADD`, `LIGHTING_DEFAULT`, `LIGHTING_FALLBACK`, `DAY_REGIME[key]` and `stagePath(id)`.
Law 13: one table set per view, still 34 B per art px. `createMoonlit` is built once at page load, not per frame. The stored lighting is never rewritten.
The reader fallback is at src/project/load/lighting.ts:35. Day is at src/runtime/render/sun.ts:45. Apply takes the regime at src/runtime/render/sun.ts:110. The night wash is at tools/play-stage/looks.ts:33. The driver lighting is at tools/play-stage/page.ts:64 and the light plan is at tools/play-stage/page.ts:71.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-2c (night light pools), the horizon backdrop, and the Dev Bench were not started.
