# Hand-back step-dsk-v2a r1
Step file: docs/maker/steps/step-dsk-v2a.md (sha256 e155f9b211de407030c541f1f5d7f5fb197a5dba7b53df7c91279cbda7c57d9d, 393 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: cb588948fad0a5ab7cd532e9a787cafc57a11bd6 (the DSK-v2a r1 kit commit, and origin/main at the cut; parent 8c4d83fadb08f3f07eb66c090937d878e99a5583, a docs-only child of the A1-1h merge)     Head commit: aa5f1451bbe6aa9b2fdd5c790a28947ccf06c4c1     Tree: 4b8aa02da1063458511d612a3f4726e1304d2993     Branch: step/dsk-v2a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 8c4d83fa, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The one working blob matches the Files table blob exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 1 file. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `src/project/read/recipe.ts`, `src/art/recipe-validate.ts`, `src/art/recipe-bake.ts`, `tools/`, `scripts/`, `package.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Nothing imports the new module yet. Dual-reader wiring and the shared parity fixtures stay for DSK-v2b. Bake-time `anchorEmpty` stays for A2-1a and later.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blob above).
ℹ tests 1664
ℹ suites 9
ℹ pass 1664
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1664, floor 1664)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (213 modules, 609 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD cb588948 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is still 1664. This slice adds no test. Every v1 result is unchanged.

## Step size
`bash scripts/step-size.sh cb588948fad0a5ab7cd532e9a787cafc57a11bd6` on the clean code tree: step-size: 333 changed lines (+333 -0) against cb588948: 150-400: normal
Exit 0. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 8c4d83fadb08f3f07eb66c090937d878e99a5583` prints step-size: 899 changed lines (+899 -0) against 8c4d83fa: over 500: rejected (split the step), exit 1. The extra 566 lines are the three kit docs this step did not author (the guide 393, the kit review 90, the v2 kit review 83). 333 + 566 = 899. The product diff is the 333.
The guide prose says the trial is 331 counted lines and the Files table says 330 lines. The same guide's diff hunk is `@@ -0,0 +1,333 @@`, `wc -l` is 333, and the script prints 333. The blob is the table's `89dda2a25162d628325736e29af4fca4f815beaa`. The 330 and 331 figures are prose in the kit, not a different file. The file ends with a newline, so the count did not jump when it was committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4337, never 0, no shot dir. The guide's Done means does not require this smoke. It was run anyway and it passed. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 213 modules, 609 dependencies, 0 violations. A1-1h was 212 modules and 609 dependencies. The extra module is `src/types/art-recipe-v2-grammar.ts`. It imports nothing, and nothing imports it, so the edge count stays 609. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change. The art-recipe v1 goldens were not edited.

## Shipped tests (sha256)
e21a7e33d5825401d38c46ca9a29b3029ac37cae6a5b081838e0ea629a7dcccf  src/types/art-recipe-v2-grammar.ts
Git blob matches the Files table: src/types/art-recipe-v2-grammar.ts 89dda2a25162d628325736e29af4fca4f815beaa. No new test file. FLOOR stays 1664.

## Helpers & self-review
- Helper 1: a read-only review of the grammar, the caps, and the deferred slices. Result: PASS on points 1, 3 and 4. Point 2 is a FAIL that is the guide's own reference, left unchanged so the blob stays `89dda2a25162d628325736e29af4fca4f815beaa`. At src/types/art-recipe-v2-grammar.ts:189, a `put` that has both `step` and `shade` and no `tone` returns `null`. The guide prose says at most one of `step`, `shade` and `tone`. The reference diff wrote the narrower check. The other checks match the guide: unknown key at :245, size cap at :249, slot pattern at :4, SDF budget at :59 and :95, `part` is not an op at :130, `anchorForwardRef` at :101 and :125. The module imports nothing. `checkRecipeV2` is at :244. `RECIPE_V2_RAMPS` is at :6 (38 names). `RECIPE_V2_BODY_BASES` is at :7. No importer under src, tests or tools. tests/FLOOR stays 1664. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The working blob matches the Files table. The only untracked product file is the grammar module. Step size against the kit is 333 (+333 -0), exit 0. Step size against 8c4d83fa is 899 because of the three kit docs (393 + 90 + 83 = 566). The one new `??` right is the call `mirrorOf(raw, i, c)` at :144, not a bare literal. No Rule 8 hit. No import. tests/FLOOR is 1664. The b2s sums file, `tools/art-bake/body.ts` and `src/types/core-types.ts` are unchanged. No `shadowBlur`, Gaussian, `setTimeout`, `setInterval`, `Math.random` or `didYouMean`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the shared grammar, no importer, and FLOOR unchanged: done. Green 1664/0, floor 1664, tools tsc 0, depcruise 0 (213 modules, 609 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 333 (+333 -0), 150-400 normal, under 350 and under 400: done. The guide's 331 and 330 figures do not match this script or this file; the blob does. b2s 37 ok, SMOKE PASS, port 4337, HUD 0 px differ outside the board: done, and it was extra to the guide. The four pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped file is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the one Files row plus this hand-back set, done; G7 333 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blob matches the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. `src/project/read/recipe.ts`, `src/art/recipe-validate.ts` and `src/art/recipe-bake.ts` were not edited. No schema or version change. The art-recipe v1 goldens were not edited. Nothing imports the module.
The step-size command named in the guide, run against 8c4d83fa, counts the kit docs as well as this step. The product count against the kit commit is 333. The guide's trial sentence says 331 and the Files table says 330, while its own hunk and this script say 333. The shipped bytes are the table's blob. That is why the hand-back quotes the script lines and not the prose figure.
Law 12: the one new `??` right is a function call, not a bare literal.
Law 13: the caps are the named constants (size 256, ops 256, materials and layers 16, sockets 32, SDF nodes 16, SDF depth 4, file 65536). No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after DSK-v2a was started. Dual-reader wiring and the shared parity fixtures stay for DSK-v2b.
