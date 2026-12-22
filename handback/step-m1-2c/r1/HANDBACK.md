# Hand-back step-m1-2c r1
Step file: docs/maker/steps/step-m1-2c.md (r1, sha256 21a4a5ce697ff0434efee9735eb6b07300804ca0a68535255cc40c0d5e9875d6, 431 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 3adce3247f27b0b054b5288129158dbca009f0ad (the M1-2c kit commit, and origin/main at the cut; parent 3ab396599f7b47369b817067e5da18feba05afa2, docs only, the guide plus the QA kit review)     Head commit: fe93e6c1dbad78e375a80315eade58ec9bf1db51     Tree: 59fb448e3b847186976974ac3027ea6039efb7c5     Branch: step/m1-2c-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 3ab39659, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/maker`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the eight blobs above).
ℹ tests 1519
ℹ suites 0
ℹ pass 1519
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1519, floor 1519)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 572 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 3adce324 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1519.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 3adce3247f27b0b054b5288129158dbca009f0ad` on the clean code tree: step-size: 213 changed lines (+194 -19) against 3adce324: 150-400: normal
Exit 0. The count is the guide's 213, under the 350 target and the 400 cap. Not measured against 3ab39659. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18423, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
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
depcruise: 202 modules, 572 dependencies, 0 violations. The extra edge is `light.ts` importing `capLights` from `fx-light.ts`. The cruise config was not edited.
No new dependency package. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
1fac1a6a96eebf2f67562685cf520a40feba4b07aff15231fdbd0404b5d41c4c  tests/runtime/render/night-pools.test.ts
Git blob 9c7fb1f82eb6ebf229e72636975f86af594becc4, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 5 tests. FLOOR 1514 to 1519.

## Helpers & self-review
- Helper 1: a read-only review of the lite caps, night pools, litPlan, and the play page wiring. Result: PASS on all six points. FX_LIGHT_LITE is at src/runtime/render/fx-light.ts:58. NIGHT_POOL is at src/runtime/render/fx-light.ts:60. capLights is at src/runtime/render/fx-light.ts:62. The re-export is at src/runtime/render/index.ts:19. Lite per-effect and on-screen caps are at src/runtime/render/fx-live.ts:90, src/runtime/render/fx-live.ts:103 and src/runtime/render/fx-live.ts:107. The pop-to-steady downgrade stays at src/runtime/render/fx-live.ts:105. The plan lite key is at src/runtime/render/light.ts:26 and the cap call is at src/runtime/render/light.ts:31. LIGHT_RES_LITE is at tools/play-stage/looks.ts:17. Night-only merge is at tools/play-stage/looks.ts:55. nightPools is at tools/play-stage/looks.ts:121. Pools are built once at tools/play-stage/page.ts:34. lite is read at tools/play-stage/page.ts:70 and passed into link.scene at tools/play-stage/page.ts:71 and litPlan at tools/play-stage/page.ts:72. Added render lines have no DOM or window words. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the eight Files paths. The eight blobs match the Files table. Step size 213 (+194 -19), exit 0, 150-400 normal. No added `??` in src or tools. tests/FLOOR is 1519. The b2s sums file is unchanged. check:diff findings 0. Added render lines have no window, document or DOM words. It changed nothing.
- Self-review: Done means, the named lite and night-pool constants, capLights at 4 normal and 2 lite, the fx-live lite caps, the lite-keyed lighting plan, night pools only at night, and LIGHT_RES_LITE in lite: done. Day, morning and evening stay free of night pools. Every earlier action, the persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Maker UI was not edited. Acceptance step size 213 (+194 -19), 150-400 normal, under the 350 target and the 400 cap: done. Green 1519/0, floor 1519, tools tsc 0, depcruise 0 (202 modules, 572 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18423, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 213 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eight blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/maker` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. No Maker UI, no Horizon picker, no Uncapped Dev Bench and no effectTier.
Law 12: no new `??` in src or tools. The new caps are named consts, FX_LIGHT_LITE and NIGHT_POOL.
Law 13: pools are built once per match at tools/play-stage/page.ts:34, not per frame. litPlan keeps the merged lights array in a WeakMap so a steady frame stays cached. The render core still has no DOM and no wall time.
isNightLightSource is at tools/play-stage/looks.ts:113. The lite flag on the plan call is at tools/play-stage/looks.ts:56.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-2d (Horizon backdrop) and M1-2e (Uncapped Dev Bench) were not started.
