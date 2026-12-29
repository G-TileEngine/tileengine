# Hand-back step-a2-1j r1
Step file: docs/maker/steps/step-a2-1j.md (sha256 23decc6a7b1d1a0af6e48def3861f75fbee41c3dbde451dc570f7b3f3302281a, 592 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 47a3c9fe274e985150d0e9b2286246556d4568d8 (the A2-1j r1 kit commit, and origin/main at the cut; parent 34ef47dbbe755dde94ea0370ec8e87aeee3f52e4, a docs-only child of the A2-1i merge)     Head commit: a96ae28f829424d1efa678710709c4dde5716751     Tree: df1eb5f393cd9faa6b15da149510f655429e064b     Branch: step/a2-1j-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 34ef47db, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/project/`, `docs/maker/data/` and `handoff/change-notices/` were not edited. The rest of `src/runtime/` besides `src/runtime/render/fx-look.ts` was not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new doc kind. No new dependency. No dialogue UI. No existing caller was switched from `r<n>` to `c<n>`.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1723
ℹ suites 9
ℹ pass 1723
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1723, floor 1723)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (221 modules, 645 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 47a3c9fe is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1723. `node --test tests/art/a2-1j-clean-edge-rotate.test.ts tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/render/render-core.test.ts tests/tools/pause3-release-export.test.ts tests/runtime/scene/fx-particles.test.ts` passed 37 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged. The base `r` and `n` look goldens are unchanged.

## Step size
`bash scripts/step-size.sh 47a3c9fe274e985150d0e9b2286246556d4568d8` on the clean code tree: step-size: 346 changed lines (+331 -15) against 47a3c9fe: 150-400: normal
Exit 0. It matches the guide trial (`346`, `+331 -15`). It is under the 350 target and under the 400 hard cap. This is the command the guide names.
`bash scripts/step-size.sh 34ef47dbbe755dde94ea0370ec8e87aeee3f52e4` prints step-size: 1043 changed lines (+1028 -15) against 34ef47db: over 500: rejected (split the step), exit 1. The extra 697 lines are the two kit docs this step did not author (the guide 592 and the kit review 105). 346 + 697 = 1043. The product diff is the 346.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4375, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
depcruise: 221 modules, 645 dependencies, 0 violations. A2-1i was 221 modules and 646 dependencies. This slice drops the two imports from `src/art/clean-edge.ts` and adds one import from `fx-look.ts` to that file, so the module count stays and the edge count falls by one. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. The module returns RGBA only and writes nothing into a project.

## Shipped tests (sha256)
b98fab09c4cbea40a70322080edfe82292baa1e77b2e7d92fc08c833280ce872  src/art/clean-edge.ts
30a5b39cc3c3ebe598b57a035c00bf9badbc88afd1014090c017fce323110b2c  src/art/index.ts
20d7a253bd677676a0644350ea93f539c9cdfa70276916bb53ab4f765b6778da  src/runtime/render/fx-look.ts
82597c8626f61a97c946a19b5e5640e0be80b9332d6276eafd0392dd4ee69bad  tests/art/a2-1j-clean-edge-rotate.test.ts
42b9098cae27a2e048f3101dc4688290b728c83ca2e0d714c7a2f6d5ebcdccd4  tests/runtime/render/render-core.test.ts
f99734ca7a669fd1b6ffc92d2f15b0ef815c429636f025d537a2a689da1c9fee  tests/tools/pause3-release-export.test.ts
d0b883deb0c74a59b4a3ad5b2feec686e47fe515a20d83a98c9838c1d7d6b1ac  tests/FLOOR
Git blobs match the Files table: clean-edge.ts 453aa366f817505a388ca7ab917f2a46261f9976, index.ts 6ade1d141190407dd3f6d12aff81e5f5cd29eb94, fx-look.ts ab8fcf1bc3fe5e6a3295306126f665bda2e1e5fa, a2-1j-clean-edge-rotate.test.ts d2cc1eb72f7d74039596362ff56156548bfc25df, render-core.test.ts 944f0b057016f57ef8efe25409b71572133c64a4, pause3-release-export.test.ts b65df01c5db0d72c8cf05ba357878ca7060cbe87, tests/FLOOR 9b5f360cc21234a16cd22d2897ac17bb6696420f.

## Helpers & self-review
- Helper 1: a read-only review of the import-free kernel, `cleanEdgeRotate`, and the `c<n>` look tag. Result: PASS. `CLEAN_EDGE_MAX_DIM` is the local 256 at src/art/clean-edge.ts:1-3, with a local clamp and no import. `cleanEdgeUpscale` and `portraitPixels` stay. `cleanEdgeRotate` is at :162-241: default scale 3, non-finite degrees throw, the output square is `ceil(hypot(w, h))`, the pivot is the source centre, sampling is nearest with the inverse map, `keepUpscaled` is capped at 1024 before allocation, and right angles use exact cosine and sine. `cleanEdgeCanRotate` reuses the validator and returns false on a refused input. `fx-look.ts` imports only `../../art/clean-edge.ts`. `lookBox` treats `c` like `r`. `turned` falls back to scale3x when the predicate is false. `turnTag` emits `c<n>` only when the third argument is true and lite is false. `pieceLook` still calls `turnTag(angle, lite)`. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All seven working blobs match the Files table. Step size against the kit is 346 (+331 -15), exit 0. Step size against 34ef47db is 1043 because of the two kit docs (592 + 105 = 697). Every new `??` uses a named const (`CLEAN_EDGE_KEEP_UPSCALED_DEFAULT`, `ZERO`, `NO_SPEC`, `EMPTY` or `CLEAR`). The old bare `""` right of `??` in `fx-look.ts` is now `NO_SPEC`. No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `clean-edge.ts` has zero imports. The only `src/runtime` change is `fx-look.ts`. No `Math.random`, `Math.atan2` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. No dialogue UI, no schema change, and no caller was switched from `r<n>` to `c<n>`. It changed nothing.
- Self-review: Done means, import-free `cleanEdgeRotate` plus an opt-in `c<n>` look that falls back to scale3x: done. Green 1723/0, floor 1723, tools tsc 0, depcruise 0 (221 modules, 645 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 346 (+331 -15), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4375, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 346 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. The rest of `src/runtime/` was not touched. No schema or version change. The art-recipe v1 golden hashes and the base `r`/`n` look goldens were not edited.
The step-size command named in the guide is the kit command, and it is 346. The same command against 34ef47db counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts only. `check:diff` findings are 0.
Law 13: the side cap stays `CLEAN_EDGE_MAX_DIM` 256, equal to `RECIPE_MAX_DIM`. `keepUpscaled` refuses a side over `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE` 1024 before allocating. The default output is the art-resolution square and is not subject to that extra cap. Input buffers are not mutated. No timer.
`Math.sin`, `Math.cos`, `Math.hypot` and `Math.ceil` are the guide's own rotation map. `Math.sqrt` and `Math.floor` stay the A2-1i distance and byte rounding. They are not a deviation. `check:law` is OK.
EA ruling A2-1j-R1 is the reason `clean-edge.ts` has no imports, `fx-look.ts` imports that file only, the render-core test allows that one import, and the Pause3 export test exempts exactly `src/art/clean-edge.js`. Every other `src/art` file stays forbidden. That is the guide's own ruling, not a deviation.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1j was started.
