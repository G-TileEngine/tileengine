# Hand-back step-a2-1i r1
Step file: docs/maker/steps/step-a2-1i.md (sha256 66abf1d8bf67e25c3ee97708d6fe777efdf1aa92414fdcc7525fd2bc93f88bd7, 459 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 202fff774c1c629461f90e8286215237e000e87e (the A2-1i r1 kit commit, and origin/main at the cut; parent 27409da920f099e3472786ee24f76ec71408400c, a docs-only child of the A2-1h merge)     Head commit: c6b74634dfc4cedbbf783e0068392a6513aaaee0     Tree: 13685a67aaed7eee6ddd2965d80f956a1b1ef5ac     Branch: step/a2-1i-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 27409da, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/project/`, `docs/maker/data/` and `handoff/change-notices/` were not edited. The guide and the kit were already at the base and were not edited. No schema or version change. No new doc kind. No new dependency. No `cleanEdgeRotate`. No `fx-look.ts` edit. No dialogue UI.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1714
ℹ suites 9
ℹ pass 1714
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1714, floor 1714)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (221 modules, 646 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 202fff77 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1714. `node --test tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/scene/fx-particles.test.ts` passed 18 tests, 0 fail. The v1 moss-crate golden `5c8bbaec...` is unchanged. The `r` and `n` look tags are unchanged.

## Step size
`bash scripts/step-size.sh 202fff774c1c629461f90e8286215237e000e87e` on the clean code tree: step-size: 328 changed lines (+327 -1) against 202fff77: 150-400: normal
Exit 0. It matches the guide trial (`328`, `+327 -1`). It is under the 350 target and under the 400 hard cap. This is the command the guide names.
`bash scripts/step-size.sh 27409da920f099e3472786ee24f76ec71408400c` prints step-size: 902 changed lines (+901 -1) against 27409da9: over 500: rejected (split the step), exit 1. The extra 574 lines are the two kit docs this step did not author (the guide 459 and the kit review 115). 328 + 574 = 902. The product diff is the 328.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4374, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 221 modules, 646 dependencies, 0 violations. A2-1h was 220 modules and 643 dependencies. This slice adds `src/art/clean-edge.ts` and its re-export, so the count grows by one module and the new edges. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. The module returns RGBA only and writes nothing into a project.

## Shipped tests (sha256)
e917f4524cea5f457f31e27beb424bb1bc1e20740fe0066ff80994556696f1e8  src/art/clean-edge.ts
d77943df6b4abe795d09423f16a4dc9f14d0b9502de36b5119be7a9611bff56d  src/art/index.ts
dea607d52c3b155fc61902dea288a12ca196a56bf7e88676c255881de5aedb6f  tests/art/a2-1i-clean-edge.test.ts
6ab4cca2e549669b8ed1304e0512977f811a8b948edc0cef7253c220ecbfc4ca  tests/FLOOR
Git blobs match the Files table: clean-edge.ts 9e309ed1e8614c31884954c5c18d230c53e95060, index.ts c62f70e6294b1a89cf8c5f6ab3378a7da539b137, a2-1i-clean-edge.test.ts 0f51d5ecd403d10c7d0b4c297dcc70b1c04741b9, tests/FLOOR 589edfdcb580828c7324c1811632b585731134e9.

## Helpers & self-review
- Helper 1: a read-only review of the upscaler, the slope classes, the portrait default and the scope. Result: PASS on all five points. Scale and side checks are at src/art/clean-edge.ts:5-6, :13, :28-40, :108 and :157. One output buffer is allocated at :88 and :112. Premultiply is at :46-50. The weighted distance is at :55-59. Slope classes are at :78. Cuts sort ascending by contrast at :82. Coverage, the blend and the byte round are at :119-143. The portrait default is `mode ?? PORTRAIT_DEFAULT_MODE` at :153. `"cleanEdge"` delegates at :158. There is no `cleanEdgeRotate`. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All four working blobs match the Files table. Step size against the kit is 328 (+327 -1), exit 0. Step size against 27409da is 902 because of the two kit docs (459 + 115 = 574). Every new `??` uses a named const (`ZERO`, `EMPTY`, `CLEAR` or `PORTRAIT_DEFAULT_MODE`). No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `src/art/clean-edge.ts` imports only `src/art/`. No `Math.random`, `Math.atan2`, `Math.sin`, `Math.cos` or `setTimeout`. `Math.sqrt` and `Math.floor` are the guide's distance and byte rounding. The seven pins are unchanged. check:diff findings 0. No `cleanEdgeRotate`, no `fx-look.ts` edit, no dialogue UI, and no schema change. It changed nothing.
- Self-review: Done means, a pure cleanEdge upscaler and a portrait helper that defaults to nearest: done. Green 1714/0, floor 1714, tools tsc 0, depcruise 0 (221 modules, 646 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 328 (+327 -1), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4374, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 328 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `src/runtime/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. The art-recipe v1 golden hashes were not edited. The `r` and `n` look tags were not edited.
The step-size command named in the guide is the kit command, and it is 328. The same command against 27409da counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are named consts only, including `PORTRAIT_DEFAULT_MODE` for the locked nearest default. `check:diff` findings are 0.
Law 13: the side cap stays `RECIPE_MAX_DIM` 256 for `cleanEdgeUpscale` and `PORTRAIT_MAX_SIDE` 96 for portraits. Scale is only an integer `2..4`. A bad source, a bad scale, or an unknown portrait mode throws `RangeError`. Each call allocates one output buffer. Input buffers are not mutated. No timer.
`Math.sqrt` and `Math.floor` are the guide's own distance and byte rounding. They are not a deviation. `check:law` is OK.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A2-1i was started.
