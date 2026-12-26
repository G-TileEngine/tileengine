# Hand-back step-a1-1a r1
Step file: docs/maker/steps/step-a1-1a.md (sha256 64e77289ed8511468b591a5393b48da3b50f5d18a9ca124282da432996035f71, 362 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 80429361735abdebe1b10459c3fbe3dff49c52f4 (the A1-1a r1 kit commit, and origin/main at the cut; parent db2901b9c5c3ccf6a22e97179586e32bce3b339d, a docs-only child of the U-3 merge)     Head commit: ea19957bf7e09dd9c03f617e9e61e1ea66f38b68     Tree: d281ce5f2131ac151043b83de5a5a1b10735c6f9     Branch: step/a1-1a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from db2901b9, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The five working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 5 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Attribution is not stored in projects and is not cached. Art Health lint, the 1x readability gate, Bayer and textures, the reference palette and underlay, debug panels and Roll 4, and sel-out plus AO stay deferred to A1-1b through A1-1h.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the five trial blobs above).
ℹ tests 1624
ℹ suites 9
ℹ pass 1624
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1624, floor 1624)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (205 modules, 581 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 80429361 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1624.
`node --test tests/art/a1-1a-op-attribution.test.ts tests/art/re1a-bake-core.test.ts tests/art/re1b-recipe.test.ts tests/art/re1c1-cache.test.ts tests/art/re1d-recipe-fixes.test.ts`: tests 24, pass 24, fail 0. The A1-1a file is 4 of those, including golden parity for moss-crate and the crate-base recipes. The same 24 also passed inside that green run. The RE1a dep-check still blocks art from node:fs, sharp, and the editor.

## Step size
`bash scripts/step-size.sh 80429361735abdebe1b10459c3fbe3dff49c52f4` on the clean code tree: step-size: 231 changed lines (+227 -4) against 80429361: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh db2901b9c5c3ccf6a22e97179586e32bce3b339d` prints step-size: 666 changed lines (+662 -4) against db2901b9: over 500: rejected (split the step), exit 1. The extra 435 lines are the two kit docs this step did not author (the guide 362, the kit review 73). 231 + 435 = 666, and +227 + 435 = +662. The product diff is the 231. All five files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4303, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 205 modules, 581 dependencies, 0 violations. U-3 was 204 modules and 577 dependencies. The extra module is `src/art/recipe-inspect.ts`. The extra edges are its three `src/art/` imports plus the re-export from `src/art/index.ts`. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change. The art-recipe v1 goldens were not edited.

## Shipped tests (sha256)
06661ee535468987f55cf29f809906bd10d50e458a0417df6d11cf5cab30c1b0  tests/art/a1-1a-op-attribution.test.ts
b05b81ba6c431e48e515a30934c34afc6692ec660cd7c7f6ffcbdb1708a1df73  src/art/recipe-inspect.ts
Git blobs match the Files table: src/art/index.ts 357785d92508dff7f6366552280a1cd5094e7ff9, src/art/recipe-bake.ts 7145690c6a0dc7d1d4b7fb123ab5fcded08aa85a, src/art/recipe-inspect.ts 1ee4de6f2b977514effe1661732f088529e43911, tests/FLOOR 6086cfb0df18551ec37f5d0ca3d966a670916257, the A1-1a test b48b55de969d28d30159e7b2a4e2bcb6f758cd99. The new test file has 4 tests. FLOOR 1620 to 1624.

## Helpers & self-review
- Helper 1: a read-only review of the sink, the inspect bake, the exports, and the deferred slices. Result: the product points PASS except one note that is the guide's own order. `AttributionSink` is at src/art/recipe-bake.ts:12. The optional sink defaults to `NO_SINK` at src/art/recipe-bake.ts:49. `wrote` runs only after an in-canvas store. `NO_OP` is at src/art/recipe-inspect.ts:5. The map is one `Int16Array` filled with `NO_OP`, and alpha 0 pixels are reset after the bake. `opAt`, `opSummary` and `occludedOps` match the guide. The re-export is src/art/index.ts:8. `src/art/` imports only `src/art/`. It noted that `bakeRecipeInspect` validates the doc before `bakeRecipe` checks the tile (src/art/recipe-inspect.ts:62), so a doc that is both invalid and on a bad tile returns the doc failure. That order is the reference diff. The focused test covers invalid docs and a bad tile as separate cases and passed. It was left. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The five working blobs match the Files table exactly. The kit blobs of the three existing files are still the diff index prefixes. Step size against the kit is 231 (+227 -4), exit 0. Step size against db2901b9 is 666 because of the kit docs. The product sources add no `??`. The test file's three `??` use `ALPHA_CLEAR` and `NO_OP`. No two-statement line in the changed src files. No `node:`, `fs`, `document`, `window` or `fetch` import. tests/FLOOR is 1624. The b2s sums file and `tools/art-bake/body.ts` are unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the optional sink, the inspect bake, the op table, and the four tests: done. 4/4 A1-1a tests pass, and 24/24 with the RE1a, RE1b, RE1c1 and RE1d files. Golden pixels stay byte-identical, including the pinned moss-crate hash. Acceptance step size 231 (+227 -4), 150-400 normal, under 350 and under 400: done. Green 1624/0, floor 1624, tools tsc 0, depcruise 0 (205 modules, 581 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4303, HUD 0 px differ outside the board: done. The four pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the five Files rows plus this hand-back set, done; G7 231 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The five blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. The art-recipe v1 goldens were not edited.
The step-size command named in the guide, run against db2901b9, counts the kit docs as well as this step. The product count against the kit commit is the trial's 231. That is why the hand-back quotes both lines.
Law 12: the product sources add no `??`. The test file's three use named consts.
Law 13: one `Int16Array` of `w * h`, replaced in `start`, capped by the existing recipe dimension. The empty starter array is dropped when the bake starts. No second retained pixel buffer and no timer. A bake with no sink allocates nothing extra.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A1-1a was started. Art Health lint stays for A1-1b. The 1x readability gate, Bayer and textures, the reference palette and underlay, debug panels and Roll 4, and sel-out plus AO stay for A1-1c through A1-1h.
