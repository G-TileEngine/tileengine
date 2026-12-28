# Hand-back step-a2-1a r1
Step file: docs/maker/steps/step-a2-1a.md (sha256 6679f7f4ee5bda5d678de8e84264bb7f5134dd0514aa77c996cdaf030f952d8c, 529 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 1216138954b2fe629a8518b658d1560a8cd80079 (the A2-1a r1 kit commit, and origin/main at the cut; parent 9c479870422ad223644f08c220223057872accac, a docs-only child of the DSK-v2b merge)     Head commit: 16c1bd880eaee26bc3ddc4fe6604970b5e7487ee     Tree: 0011fa2b9c62aeb4f311c0bc62c7c4f8a7936bd7     Branch: step/a2-1a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 9c479870, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/recipe-validate.ts`, `src/art/recipe-inspect.ts`, `src/art/sprite.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts` and `src/art/palette.json` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Smooth `smin` blending and standalone `carve` stay for A2-1b. Recipe-driven v2 `finish` stays for A2-1c. `bodyBase`, sockets and `at` anchors stay for A2-1d. `mirrorX` and a real `shadow: "auto"` stay for A2-1e.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1669
ℹ suites 9
ℹ pass 1669
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1669, floor 1669)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (215 modules, 618 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 12161389 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1669. `node --test tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts` passed 5 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged. Valid v2 parity fixtures now bake.

## Step size
`bash scripts/step-size.sh 1216138954b2fe629a8518b658d1560a8cd80079` on the clean code tree: step-size: 350 changed lines (+340 -10) against 12161389: 150-400: normal
Exit 0. It matches the guide trial (`350`, `+340 -10`). It is at the `<= 350` target and under the 400 hard cap.
`bash scripts/step-size.sh 9c479870422ad223644f08c220223057872accac` prints step-size: 1091 changed lines (+1081 -10) against 9c479870: over 500: rejected (split the step), exit 1. The extra 741 lines are the three kit docs this step did not author (the guide 529, the kit review 126, the v2 kit review 86). 350 + 741 = 1091. The product diff is the 350.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4339, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
depcruise: 215 modules, 618 dependencies, 0 violations. DSK-v2b was 213 modules and 611 dependencies. The two new modules are `src/art/sdf.ts` and `src/art/recipe-v2-ops.ts`. The seven new edges are the bake import, the four imports inside `recipe-v2-ops.ts`, and the two new re-exports from `src/art/index.ts`. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. The temporary v2 bake guard is gone. A valid v2 document now bakes. `shadow: "auto"` returns an empty shadow list until A2-1e.

## Shipped tests (sha256)
6aa8af21ccb7a2953f21d0d59af4b954d0a075705f920ddb0ce4aaf0281d813a  src/art/sdf.ts
daff64f0adae4872f2e7364fdc40ffe6baa45a5dd8f26bebf81bee1e03ad8b12  src/art/recipe-v2-ops.ts
4b8e685189af3edfebf4c8b88b168863b00a60558a2a3a2d8590829c11f0f5f8  src/art/recipe-bake.ts
63b1c41a39ad99ebd6c7c3e0fc6e4e3b963d273871afe0cae2e7b57c8a98aca1  src/art/index.ts
de26943c1f07dabeb0cda291cab78abdf0a8fdacdf9547858ff7e3fbfae2e2e1  tests/art/a2-1a-sdf.test.ts
1de2a838eec8361ebc38f18335c30d6b67e1183da53ac11d1cc5816e0d2cb3d0  tests/recipe-parity.test.ts
8baca5db52c83e049b4f57ab49fb7914c92458c4721a0cba3d60b84149c93dda  tests/FLOOR
Git blobs match the Files table: sdf.ts 50be7ebf6c18cd1c65182a6de5410ebd24cda3e7, recipe-v2-ops.ts 0e000f4165979f45b85bdaf9272ccf4e552b6c70, recipe-bake.ts d480f0292588d2d0b996a862459d42fe0d8ee69b, index.ts 4551410342b15512c3a1112754f00c1e568f8d2b, a2-1a-sdf.test.ts bce2057ef216c80e8b9ecd7287e521f0a38eb84a, recipe-parity.test.ts 1cb9879d7aadb7dd4f3a32be6df2789f3db5f25c, tests/FLOOR 7fb595a3954a01dc28dfb1625809b227ddba2950.

## Helpers & self-review
- Helper 1: a read-only review of the SDF module, the v2 raster, the bake entry and the deferred slices. Result: PASS on all five points. `SDF_LIMITS` is at src/art/sdf.ts:5 (`maxDepth` 4, `maxNodes` 16, `maxEvals` 2097152) and has no `eps`. The contained-capsule guard is `l2 <= rr * rr` at sdf.ts:33. `sdfSmin` is at sdf.ts:65. `hardSmin` true is a plain union at sdf.ts:97. `applyV2Op` skips a hidden layer, a failed `when`, `at` and `carve` at recipe-v2-ops.ts:82-85, and rasterises `shape` at :86. The evaluation budget is at :57-58. Coverage is `sdfEval(..., true) <= 0` at :64. The bake guard is gone. `formatVersion === 2` calls `applyV2Op` at recipe-bake.ts:65 and :82-90. `shadow: "auto"` is an empty list. The parity test now expects valid v2 to bake. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All seven working blobs match the Files table. Step size against the kit is 350 (+340 -10), exit 0. Step size against 9c479870 is 1091 because of the three kit docs (529 + 126 + 86 = 741). The five new `??` rights are `ORIGIN` and `V2_DEFAULTS.flatShade`, not bare literals. No Rule 8 hit. `sdf.ts` imports nothing. `recipe-v2-ops.ts` imports only `src/art/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. The six pins are unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the eight primitives, the `shape` raster, attribution, and the v2 bake entry: done. Green 1669/0, floor 1669, tools tsc 0, depcruise 0 (215 modules, 618 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 350 (+340 -10), at the 350 target and under 400: done. b2s 37 ok, SMOKE PASS, port 4339, HUD 0 px differ outside the board: done. The six pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 350 product lines, at the 350 target and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The Goal bullet still lists `eps = 1e-9` among the `SDF_LIMITS` fields. The Decisions section of the same guide says the unused `eps` constant was removed, and the shipped blob has no `eps` field. That is the kit's own rework, already in the reference diff. The file was not rewritten.
The step-size command named in the guide, run against 9c479870, counts the kit docs as well as this step. The product count against the kit commit is 350, which is the trial figure.
Law 12: every new `??` right is a named const or a field of one.
Law 13: the caps are the named constants (`RECIPE_MAX_DIM` 256, `SDF_LIMITS.maxDepth` 4, `maxNodes` 16, `maxEvals` 2097152, `RECIPE_MAX_WRITES`). An evaluation total over 2097152 returns `recipeOverBudget`. Input documents are copied, not mutated. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1a was started. Smooth `smin` blending and standalone `carve` stay for A2-1b.
