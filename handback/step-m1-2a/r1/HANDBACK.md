# Hand-back step-m1-2a r1
Step file: docs/maker/steps/step-m1-2a.md (r1, sha256 822b6ea8ef9d0695a06e43f51fbf930a1cfb6cb4a20c319a4ecd938157c9b589, 334 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: f6446d11671bb5692a1a6490d504be8bea4888d0 (the M1-2a kit commit, and origin/main at the cut; parent 287b96c67ae7ae84e9aeac517372f7cd0992ff8a, docs only, the guide plus the QA kit review)     Head commit: 950b359d35bb97c09b2736a916ad04a105d5f107     Tree: 70386c05c112c8fcc168ab60a623e6be5f0128de     Branch: step/m1-2a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 287b96c6, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `tools/maker`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the six blobs above).
ℹ tests 1488
ℹ suites 0
ℹ pass 1488
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1488, floor 1488)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD f6446d11 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1488.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh f6446d11671bb5692a1a6490d504be8bea4888d0` on the clean code tree: step-size: 113 changed lines (+74 -39) against f6446d11: under 150: below the normal band
Exit 0. The count is the guide's 113, under the 400 cap. The script's band label is because 113 is under 150. Not measured against 287b96c6. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18741, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited.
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
depcruise: 201 modules, 568 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
25af7dccfe96a77d245c08070b0334f2da87632474419a1229cc52b9c0fdfa4f  tests/runtime/render/sun.test.ts
dfe9d5bbd5213f597c0ff88c2424a67e97466f9ee61d8e9b74f5474f0a2f48ac  tests/runtime/render/sun-gate.test.ts
Git blobs f1c4101e8db0738900570a2ad22ace0d19bbb325 and 4faaada9d3b8c7f6ae3663a39512ede56c0f9e97, the Files table. The step file pins those blobs, not a separate tests sha256 table. sun.test.ts has 6 tests, one of them new. FLOOR 1487 to 1488.

## Helpers & self-review
- Helper 1: a read-only review of the shaft levels, the sky row steps, the flag bits, the GL formulas, and the untouched pins and maker. Result: PASS on all six points. `SHAFT_LEVELS` is at src/runtime/render/sun.ts:15. `SHAFT_PEAK` is at src/runtime/render/sun.ts:17. `SHAFT_MASK` is at src/runtime/render/sun.ts:39. `SKY_SHIFT` is at src/runtime/render/sun.ts:40. The level is at src/runtime/render/sun.ts:54 and the flags write is at src/runtime/render/sun.ts:59. `sunApply` is at src/runtime/render/sun.ts:93. The shader level is at src/runtime/canvas/sun-gl.ts:54. The export is at src/runtime/render/index.ts:23. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the six Files paths. The six blobs match the Files table. Step size 113 (+74 -39), exit 0. Added `??` in src use `NONE` and `SAME`. tests/FLOOR is 1488. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, Bayer dots gone in JS and GL, shafts are 3 levels over 3/8, level l takes l/3 of the shaft and no shaft on top, the sky band is 8 solid row steps, flags hold the level in bits 1-2 and the sky sixteenths in bits 3-6, GL equals JS with 0 px off by more than 2: done. QUANT, rint, clamp, nearest sampling, the on-top mask, the GL pane, capacity and fallback stay. Acceptance step size 113 (+74 -39), under the 400 cap: done. Green 1488/0, floor 1488, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18741, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 113 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The six blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema change. M1-1a to M1-1g, the action gate at tools/maker/home.ts:49, and the saveStage flushes at tools/maker/home.ts:224 are unchanged. The shader comment that still says a far-tail field lights Bayer cell 0 is the guide's float64-tail sentence, not a Bayer table, and the shader test accepts it.
Law 12: no new bare literal to the right of `??` in src. The rights on the changed lines are the named consts `NONE` and `SAME`.
Law 13: one table set per view, still 34 B per art px. Nothing retained grows with frames.
The level write is at src/runtime/render/sun.ts:54. The sky step and flags are at src/runtime/render/sun.ts:58 and src/runtime/render/sun.ts:59. Apply is at src/runtime/render/sun.ts:95. The shader gain is at src/runtime/canvas/sun-gl.ts:58.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-2b, the horizon backdrop, and the Dev Bench were not started.
