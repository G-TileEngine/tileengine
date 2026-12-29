# Hand-back step-a2-1g r1
Step file: docs/maker/steps/step-a2-1g.md (sha256 3bb97a24ca053eee5d80717f772a805cac1c02848c8f7d699ac3f91cc44b56b5, 459 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: df286e9542774d22acaa88c7a59ff3b793286d36 (the A2-1g r1 kit commit, and origin/main at the cut; parent bdf3cf650dc5034ec3e88661396387901135e885, a docs-only CTR note on 38851652068abfa56c4a393b0dca7899677a6922, a docs-only child of the A2-1f merge)     Head commit: fba2c47fa4b16e80c6302f75a24a6c643f4c7a7b     Tree: fdfb5daa76f67ba474c48e71b0e32bc2108f4206     Branch: step/a2-1g-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 38851652, before this kit and before the CTR note. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/types/art-recipe-v2-grammar.ts`, `src/art/recipe-validate.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/blocks.ts`, `src/art/shade-modes.ts` and `src/project/` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No autotile baker, no 16/47-mask table, and no art-autotile document.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1704
ℹ suites 9
ℹ pass 1704
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1704, floor 1704)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (219 modules, 636 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD df286e95 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1704. `node --test tests/art/a2-1g-seamless-tiles.test.ts tests/art/a2-1f-normal-map.test.ts tests/recipe-parity.test.ts` passed 14 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh df286e9542774d22acaa88c7a59ff3b793286d36` on the clean code tree: step-size: 344 changed lines (+343 -1) against df286e95: 150-400: normal
Exit 0. It matches the guide trial (`344`, `+343 -1`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 38851652068abfa56c4a393b0dca7899677a6922` prints step-size: 909 changed lines (+908 -1) against 38851652: over 500: rejected (split the step), exit 1. The extra 565 lines are docs this step did not author: the guide 459, the kit review 103, and the CTR note `docs/maker/combat-test-realm.md` 3. 344 + 565 = 909. The product diff is the 344.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4372, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 219 modules, 636 dependencies, 0 violations. A2-1f was 218 modules and 631 dependencies. This slice adds `src/art/tile-seamless.ts` and its re-export, so the count grows by one module and the new edges. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. Seamless tiles are returned to the caller and never written into a project.

## Shipped tests (sha256)
29f3205d2431613fb64050595795399948e7a9be2be1ffa9b0556514ff8d6d0f  src/art/tile-seamless.ts
a2a1c0afa4dc3a23d9bd91ed750dc4949b267eb574e2ecf6a7101c4d23d49181  src/art/index.ts
6e3691bd8a8dde8a6905eb102392f9954bcc5a92d9de73d1ca1060a251d62795  tests/art/a2-1g-seamless-tiles.test.ts
0768a122bbfb02f6f2b89d5d1eda441d8a93800d8222add4665e0f8e3ae9d83d  tests/FLOOR
Git blobs match the Files table: tile-seamless.ts f81682ef8837f34e2367ad4699b3f46edee387c8, index.ts 1b8ffa0113dde44b09e7a2c861bd6676d13f817f, a2-1g-seamless-tiles.test.ts d49119b31af38f813c3fdc8650fd72ee198a3c3a, tests/FLOOR a1efcad9e9f4e78abde101e54e0ade55295aa08f.

## Helpers & self-review
- Helper 1: a read-only review of the 4D torus, the seamless bake, the variant picker, the recipe entry and the wrap-seam lint. Result: PASS on all seven points. Wrap before the angle is at src/art/tile-seamless.ts:18 and :53. `Math.cos` and `Math.sin` are at :54, which the guide requires. fbm octaves are at :59-65. `TILE_VARIANTS` is 4 at :5. `tileVariant` recovers the uint32 then takes it modulo the count at :74-75. It does not use `hash2(...) & 3`. `bakeRecipeSeamlessTile` calls `bakeRecipe` first at :134-136. Not seamless returns the plain bake at :139-140. `tileSeam` compares stored column 0 with `sample(w, y)` and stored row 0 with `sample(x, h)` at :153-162. `LINT_SEAM_DELTA_MAX` is 0. There is no literal single-tile edge lint. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All four working blobs match the Files table. Step size against the kit is 344 (+343 -1), exit 0. Step size against 38851652 is 909 because of docs this step did not author (459 + 103 + 3 = 565). Every new `??` uses a named const or a named property (`D.kind`, `D.scale`, `TILE_VARIANTS`, `RECIPE_DEFAULT_SEED`, `ZERO`, `TILE_NOT_DECLARED`, `COUNT_ZERO`, `BAD_DIM`). No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `src/art/tile-seamless.ts` imports only `src/art/`. No `Math.random`, `Math.atan2` or `setTimeout`. `Math.cos` and `Math.sin` are the guide's torus. The seven pins are unchanged. check:diff findings 0. No autotile baker, no mask table, and no art-autotile document. It changed nothing.
- Self-review: Done means, seamless ground tiles with a wrap-seam lint: done. Green 1704/0, floor 1704, tools tsc 0, depcruise 0 (219 modules, 636 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 344 (+343 -1), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4372, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 344 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The step-size command named in the guide, run against 38851652, counts the kit docs and the CTR note as well as this step. The product count against the kit commit is 344, which is the trial figure.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts and named properties only. `TILE_NOT_DECLARED` is the named `false` used for an absent `seamless` flag. `check:diff` findings are 0.
Law 13: the side cap stays `RECIPE_MAX_DIM` 256. A size outside `1..256`, a bad kind, `scale <= 0`, octaves outside `1..8`, a variant outside `0..3`, a variant count outside `1..4`, or a buffer whose length is not `w * h * 4`, throws `RangeError`. The bake is one pass over `w * h`. The seam lint samples only the wrap column and the wrap row. Input documents and input buffers are not mutated. No timer.
`Math.cos` and `Math.sin` are the guide's own 4D torus (section 5.4). They are not a deviation. `check:law` is OK.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1g was started.
