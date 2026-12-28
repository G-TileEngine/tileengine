# Hand-back step-a2-1e r1
Step file: docs/maker/steps/step-a2-1e.md (sha256 75e7cf46a33b5729674a1011911e769330d97ea537b62bf5f34a36b40be24414, 530 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 0fcef41c78cf18127c28b27faff4e6f23a93a3f6 (the A2-1e r1 kit commit, and origin/main at the cut; parent 0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8, a docs-only child of the A2-1d merge)     Head commit: 2576925867aa27b7e0e1e0eb46006e3c0e4b3cbb     Tree: 50a44a98058c73ce98092d23a3276f56a03498a2     Branch: step/a2-1e-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 0047943d, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The five working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 5 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/art/recipe-validate.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts`, `src/art/bases.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-inspect.ts` and `src/art/index.ts` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No document-level `mirrorX`. No `_L`/`_R` socket swap.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1692
ℹ suites 9
ℹ pass 1692
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1692, floor 1692)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (217 modules, 627 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 0fcef41c is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1692. `node --test tests/art/a2-1e-mirror-shadow.test.ts tests/art/a2-1d-sockets.test.ts tests/recipe-parity.test.ts` passed 14 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged.

## Step size
`bash scripts/step-size.sh 0fcef41c78cf18127c28b27faff4e6f23a93a3f6` on the clean code tree: step-size: 345 changed lines (+335 -10) against 0fcef41c: 150-400: normal
Exit 0. It matches the guide trial (`345`, `+335 -10`). It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8` prints step-size: 1003 changed lines (+993 -10) against 0047943d: over 500: rejected (split the step), exit 1. The extra 658 lines are the three kit docs this step did not author (the guide 530, the kit review 66, the v2 kit review 62). 345 + 658 = 1003. The product diff is the 345.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4370, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 217 modules, 627 dependencies, 0 violations. A2-1d was the same 217 modules and 627 dependencies. This slice updates existing modules and adds no module. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. v2 ops that set `mirrorX` now copy owned pixels across the axis and re-light the copies. `shadow: "auto"` returns one contact ellipse and changes no sprite pixel.

## Shipped tests (sha256)
606b35595e117219f41c7616075fa91f45cdaf032c5b32422a3104d832fa6881  src/art/sockets.ts
5b9192fad46c167f3e46206db1593ba0ff279bbbcd8719a74686d80dc8be1445  src/art/recipe-bake.ts
a98a65a57932bf5eb55e34ac0c4c1e6998d804b0213fccef913d0ff5f257f654  src/art/recipe-v2-ops.ts
bfda52d28741fad930d246ef4ed36e406cb97a54fba6bc0a30796bbb1ff18e0f  tests/art/a2-1e-mirror-shadow.test.ts
e891c0d86f6857f2f0edaf50ba8bd3c6ccf50033583a7a3c8a13194954e2f929  tests/FLOOR
Git blobs match the Files table: sockets.ts 0e628726385faea20edfd8dea2cb72c94005fee4, recipe-bake.ts e7f2bf9a25ffcc6730187b7a24679c43dca47663, recipe-v2-ops.ts c2c31da4548a5097e40aad67469e5a6e742642fd, a2-1e-mirror-shadow.test.ts ff066a96c52408f8c0564559abaecf14a6785c00, tests/FLOOR f245d2b6c8d0b322fd7345d3a39c0f87735d03a1.

## Helpers & self-review
- Helper 1: a read-only review of the mirror axis, the snapshot copy, the re-light and the auto shadow. Result: PASS on all five points. Absent, `false`, `base` and `carve` do not mirror at src/art/sockets.ts:205. The foot axis is `foot[0]` at sockets.ts:208-210. The canvas axis is `(w - 1) / 2` at sockets.ts:212-213. An earlier op id uses that box centre at sockets.ts:222-226. `anchorForwardRef` is at sockets.ts:216-217. `anchorEmpty` is at sockets.ts:222-224. `unknown anchor target` is at sockets.ts:219-220. The snapshot is taken before any copy at sockets.ts:233-237. `x' = 2A - x` is at sockets.ts:240-242. `$slot` materials go through `v2Material` at recipe-v2-ops.ts:193-199. Explicit sphere `cx` is mirrored at recipe-v2-ops.ts:196-197 and again for shape at recipe-v2-ops.ts:176-181. Gradient re-eval counts 4 leaf evals at recipe-v2-ops.ts:165. Auto shadow runs after colourise or finish at recipe-bake.ts:221-224. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All five working blobs match the Files table. Step size against the kit is 345 (+335 -10), exit 0. Step size against 0047943d is 1003 because of the three kit docs (530 + 66 + 62 = 658). New `??` rights are `null`, named consts, a parameter, or the boolean keyword `false`. No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. The touched modules import only `src/art/` and `src/types/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. No document-level `mirrorX` and no `_L`/`_R` swap in the product diff. It changed nothing.
- Self-review: Done means, per-op `mirrorX` plus `shadow: "auto"`: done. Green 1692/0, floor 1692, tools tsc 0, depcruise 0 (217 modules, 627 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 345 (+335 -10), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4370, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the five Files rows plus this hand-back set, done; G7 345 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited.
The step-size command named in the guide, run against 0047943d, counts the kit docs as well as this step. The product count against the kit commit is 345, which is the trial figure.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are `null`, named consts (`ONE`, `ZERO`, `CLEAR`, `NO_OWNER`, `NO_SHADOW`, `NO_NUM`), the parameter `foot`, or the boolean keyword `false` on `g.nolin[i] ?? false`. That `false` is the guide's own reference. It is not a rejected literal, and `check:diff` findings are 0. It was not renamed.
Law 13: the caps stay the named constants (`RECIPE_MAX_DIM` 256, `SDF_LIMITS.maxEvals` 2097152, `RECIPE_MAX_WRITES`). Each mirror copy counts as one write. A gradient re-light counts 4 SDF leaf evaluations per copied pixel. The snapshot is one pass over the op's own pixels. Input documents are not mutated. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1e was started.
