# Hand-back step-a4-1 r1
Step file: docs/maker/steps/step-a4-1.md (sha256 d087702ef4d6110f4578b8fb3b742b76c346cd469684230305484f87801123d4, 505 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 1d9db565b084a9bbe68523795d0edca81d98d55e (the A4-1 r1 kit commit, and origin/main at the cut; parent 70c93e2e95228e321ff222bcb9ded41c8e8eedef, a docs-only child of the BG-1b merge)     Head commit: b964a80f86e09246d7a88cc05fb9ada102726274     Tree: 745ea1f87732c22ceed5f0f9774ac52ac3ab316c     Branch: step/a4-1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The trial tree named in the guide was cut from 70c93e2e, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. `src/project/`, `docs/maker/data/` and `handoff/change-notices/` were not edited. The guide, the Phase 1c.4 docs and the kit review were already at the base and were not edited. No schema or version change. No CN. No Sketchbook UI. `deltaE76` was not changed.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
ℹ tests 1742
ℹ suites 9
ℹ pass 1742
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1742, floor 1742)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (224 modules, 658 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 1d9db565 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1742. `node --test tests/art/a4-1-cvd.test.ts tests/recipe-parity.test.ts` passed 10 tests, 0 fail. The v1 moss-crate golden is unchanged. The 34 Sharma pairs match to 4 decimals. Ally Green vs Enemy Red is pinned at 70.6, 30.6, 9.4, 68.3 and warns, with deuteranopia the lowest view. A shape cue leaves the level `warn`.

## Step size
`bash scripts/step-size.sh 1d9db565b084a9bbe68523795d0edca81d98d55e` on the clean code tree: step-size: 331 changed lines (+330 -1) against 1d9db565: 150-400: normal
Exit 0. It matches the guide trial (`331`, `+330 -1`). It is under the 350 target and under the 400 hard cap. This is the command the guide names.
`bash scripts/step-size.sh 70c93e2e95228e321ff222bcb9ded41c8e8eedef` prints step-size: 1795 changed lines (+1794 -1) against 70c93e2e: over 500: rejected (split the step), exit 1. The extra 1464 lines are the nine kit docs this step did not author (accessibility 211, UX v2 297, colour-format rulings 121, grok-build sketchbook 58, offline art 43, checklist 64, slice plan 95, the guide 505, and the kit review 70). 331 + 1464 = 1795. The product diff is the 331.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4378, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 224 modules, 658 dependencies, 0 violations. BG-1b was 223 modules and 655 dependencies. This slice adds `src/art/cvd.ts` and three edges: its imports of `ref-palette.ts` and `recipe-validate.ts`, and the `index.ts` re-export. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change. The art-recipe v1 golden hashes were not edited. The functions return new values and write nothing into a project.

## Shipped tests (sha256)
e9db5f9559a411e36897cc893742190a1e2b06ee981cc45815ffe8af628fd29c  src/art/cvd.ts
8198364fc9a30ec81ffee5bdc8debf64ba579d5ec135e1df0cdea201c965a886  src/art/index.ts
e1928d3cd3da3584278781df2c7f5e3fa0da6e73eff96bc1d6fda13d6457195d  tests/art/a4-1-cvd.test.ts
41126ebaec02546a64ec49d9a7a8ff32497c66c78ada68a7c709b0e2c73fd380  tests/FLOOR
Git blobs match the Files table: cvd.ts a9735a15628dbc1af49fda2f2793e32de005179e, index.ts b8adae6a96232fe3114f132962afd8eeca765462, a4-1-cvd.test.ts 858c449e3e04e4d6a5b012de3e58d972b1924bb5, tests/FLOOR 0975ddac68d44a950e4139c83549cb1600fb5b48.

## Helpers & self-review
- Helper 1: a read-only review of CIEDE2000, the Viénot simulation, the pair verdict, and the safe swatches. Result: PASS. `deltaE00` uses `kL = kC = kH = 1` at src/art/cvd.ts:28 and :97-131, and sRGB goes through `rgbToLab`. `deltaE76` is untouched. The simulation uses the 256-entry sRGB lookup, the Viénot 1999 LMS coefficients, the dichromat plane, the inverse, a clamp, and the exact encode curve. A bad colour or an unknown mode throws `RangeError`. `simulateCvdPixels` returns a new buffer, copies alpha, and refuses a side outside 1..256 or a short buffer. The verdict rounds to 1 decimal before `lowest` and `level`. `limit` is `COLOUR_LINT_DELTA_E_MIN` (20). `shapeCue` is recorded and never changes the level. Ties keep the earlier view. The three swatches are frozen and lowercase. There is no wall-clock assertion and no Sketchbook UI. `Math.atan2` is only the CIEDE2000 hue term. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. All four working blobs match the Files table. Step size against the kit is 331 (+330 -1), exit 0. Step size against 70c93e2e is 1795 because of the nine kit docs (1464). Every new `??` uses the named const `ZERO`. No number, string, template, array or object sits to the right of a new `??`. No Rule 8 hit. `cvd.ts` imports only `src/art/`. No `Math.random` or `setTimeout`. The seven pins are unchanged. check:diff findings 0. The nine kit docs were not edited. No format change and no `c<n>` look tag. It changed nothing.
- Self-review: Done means, offline Viénot–Brettel simulation, CIEDE2000, the pair verdict, and the safe-swatch library: done. Green 1742/0, floor 1742, tools tsc 0, depcruise 0 (224 modules, 658 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. Acceptance step size 331 (+330 -1), under 350 and under 400: done. b2s 37 ok, SMOKE PASS, port 4378, HUD 0 px differ outside the board: done. The seven pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 331 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide, the Phase 1c.4 docs and the kit review were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `src/runtime/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and the pins were not touched. No schema or version change. No CN. The art-recipe v1 golden hashes were not edited. `deltaE76` was not changed.
The step-size command named in the guide is the kit command, and it is 331. The same command against 70c93e2e counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` rights are the named const `ZERO`. `check:diff` findings are 0.
Law 13: a pixel buffer is refused outside 1..256 or when `rgba.length` is not `w * h * 4`. The input buffer is not mutated. No timer. The guide's own measurement of a 256×256 deuteranopia preview (6.58 ms) is not a test and was not added as one.
`Math.sqrt`, `Math.sin`, `Math.cos`, `Math.abs`, `Math.atan2`, `Math.round`, `Math.min`, `Math.max`, `Math.hypot` and `Math.exp` are the guide's own CIEDE2000 and sRGB formulas. They are not a deviation. `check:law` is OK.
EA rulings A4-1-R1, A4-1-R2 and A4-1-R3 are the guide's own: no screen in this slice, linear Viénot 1999, and a `pass` or `warn` decided from the 1-decimal values. `shapeCue` is recorded and never changes the level.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A4-1 was started.
