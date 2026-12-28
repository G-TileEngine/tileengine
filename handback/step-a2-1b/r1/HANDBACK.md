# Hand-back step-a2-1b r1
Step file: docs/maker/steps/step-a2-1b.md (sha256 d332828f85d28c2f1a1128828c633cc852fae464a49772db6b762a5c10d7237b, 413 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 7269a7ba3741050ed5f3f496e364b7c7c8f6885d (the A2-1b r1 kit commit, and origin/main at the cut; parent 85858e07f366fa301a77d6eeb686aa90ec25e932, a docs-only child of the A2-1a merge)     Head commit: 2488d2f6f5b3f426039b6f34d5e63e1c81534e9b     Tree: ce0d838960acdbb6a61e5f9ca3caaa5b2c93136c     Branch: step/a2-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 85858e07, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/recipe-validate.ts`, `src/art/sprite.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts` and `src/art/palette.json` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Recipe-driven v2 `finish` stays for A2-1c. `bodyBase`, sockets and `at` anchors stay for A2-1d. `mirrorX` and a real `shadow: "auto"` stay for A2-1e.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1673
ℹ suites 9
ℹ pass 1673
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1673, floor 1673)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (215 modules, 618 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 7269a7ba is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1673. `node --test tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts` passed 9 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh 7269a7ba3741050ed5f3f496e364b7c7c8f6885d` on the clean code tree: step-size: 183 changed lines (+165 -18) against 7269a7ba: 150-400: normal
Exit 0. It matches the guide trial (`183`, `+165 -18`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 85858e07f366fa301a77d6eeb686aa90ec25e932` prints step-size: 677 changed lines (+659 -18) against 85858e07: over 500: rejected (split the step), exit 1. The extra 494 lines are the two kit docs this step did not author (the guide 413, the kit review 81). 183 + 494 = 677. The product diff is the 183.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4340, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 215 modules, 618 dependencies, 0 violations. A2-1a was the same 215 modules and 618 dependencies. This slice edits existing modules and adds no import edge. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. `smin` now draws the polynomial smooth blend. A standalone `carve` erases painted pixels. `shadow: "auto"` still returns an empty shadow list until A2-1e.

## Shipped tests (sha256)
e0903e221abffb9026513318270751962896f2b59d15f0ac31b83bc14ccfda55  src/art/sdf.ts
fa5324ba162859c1dd348c8a3a191ff703cd4b1848a3799d0b6962f3187404d5  src/art/recipe-v2-ops.ts
16f859fdd6f266dba1981f178861a094fce9b3722548d005d246a1c300b8c2f9  src/art/recipe-bake.ts
8b683a334aa9336f01299f10b928a393c678fe5a5ecda8d8b78a95dd1c5d68b7  src/art/recipe-inspect.ts
05440cb9629b2f5bf49c7b323d628503829c0ab05904641028c574ba5c9b7402  src/art/index.ts
dc9c2fc18c41a25adce59ed4627a664300a5660d194b0e5dc80e0eb28897e191  tests/art/a2-1b-bool-carve.test.ts
3b20b436fb83582f4e4470391f1f468b6d3dcffd69edb14e2ad60bb1bf39d322  tests/FLOOR
Git blobs match the Files table: sdf.ts ebdccebb4a9b1b30643f05f9b1b32bb1fe909ad2, recipe-v2-ops.ts d348a66112d5227ac3f6437c7ca105a3da4b9590, recipe-bake.ts 29f556407484d520f0b108f92dc9091f251e944b, recipe-inspect.ts c1e0c89628f37b6c585b11b3fa4d54957de973fe, index.ts 97883788f08ca89873e9ff361966b9e4e2cfb506, a2-1b-bool-carve.test.ts 316a966dfd2aefc5d63a03f661dbaa0089f06b8f, tests/FLOOR e889d753021e246210069767100fe04589f4e975.

## Helpers & self-review
- Helper 1: a read-only review of the smooth blend, the carve contract, the owner layer and the deferred slices. Result: PASS on all five points. `SMIN_DEFAULT_K` is `SDF_LIMITS.sminK` at src/art/sdf.ts:65, and that field is `1` at sdf.ts:5. The polynomial is at sdf.ts:69. The hard fallback is at sdf.ts:68 and :70. The shape raster passes `false` at recipe-v2-ops.ts:64. `carve` runs at recipe-v2-ops.ts:131, after the hidden, `when` and `at` skips at :128-130. Erase sets `mat` null, `step` `-1`, `sh` `0` and `nolin` false at :113-116. `cleared` writes `NO_OP` at recipe-inspect.ts:37-39. The v1 moss-crate path and the A2-1a tests were not rewritten. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All seven working blobs match the Files table. Step size against the kit is 183 (+165 -18), exit 0. Step size against 85858e07 is 677 because of the two kit docs (413 + 81 = 494). No new `??`. No Rule 8 hit. `sdf.ts` imports nothing. `recipe-v2-ops.ts` imports only `src/art/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the polynomial `smin`, the standalone `carve`, the owner layer and the inspect `cleared`: done. Green 1673/0, floor 1673, tools tsc 0, depcruise 0 (215 modules, 618 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 183 (+165 -18), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4340, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 183 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The step-size command named in the guide, run against 85858e07, counts the kit docs as well as this step. The product count against the kit commit is 183, which is the trial figure.
Law 12: no new `??`. Absent `k` uses the named `SMIN_DEFAULT_K`.
Law 13: the caps stay the named constants (`RECIPE_MAX_DIM` 256, `SDF_LIMITS.maxDepth` 4, `maxNodes` 16, `maxEvals` 2097152, `RECIPE_MAX_WRITES`). An evaluation total over 2097152 returns `recipeOverBudget`. Input documents are not mutated. A `k` that is not finite falls back to a hard union, so the result stays finite. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1b was started. Recipe-driven v2 `finish` stays for A2-1c.
