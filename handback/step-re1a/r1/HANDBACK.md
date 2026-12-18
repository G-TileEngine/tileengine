# Hand-back step-re1a r1
Step file: docs/maker/steps/step-re1a.md (r1, sha256 9496bcfd51bd8d7af086d029495a5c8ebf39dec7b49e938bdc385c5dc8505368, 493 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 4efb0e7f62470d0fef1259f1af1316d30111ca56 (the RE1a kit commit on main; parent edf485a810827819f589388221289f8c4df13c83, the F6b r1 post-merge QA check)     Head commit: 72391493a79d343701cf4ef4935e16f018d738e8     Tree: a0e007008262bbeb7f60961e7fbd3dcc0fa83a79     Branch: step/re1a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten blobs match the Files table.

## Changed files
M	.dependency-cruiser.cjs
M	docs/maker/art-style.md
A	src/art/bases.ts
A	src/art/blocks.ts
A	src/art/index.ts
A	src/art/palette.json
A	src/art/palette.ts
A	src/art/sprite.ts
M	tests/FLOOR
A	tests/art/re1a-bake-core.test.ts
Diff is the kit commit to this code head. 10 files. No `data`, `fixtures`, `tools/art-bake`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1397
ℹ suites 0
ℹ pass 1397
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1397, floor 1397)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (195 modules, 544 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 4efb0e7f)
tests/FLOOR is 1397.

## Step size
`sh scripts/step-size.sh 4efb0e7f62470d0fef1259f1af1316d30111ca56` on the clean code tree: step-size: 366 changed lines (+364 -2) against 4efb0e7f: 150-400: normal
Not measured against edf485a810827819f589388221289f8c4df13c83. That would count the kit's docs.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test and a unit count of 4 is two tests.
plant a src/core imports src/art: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); deps exit 2, 2 failing -> CAUGHT
plant b src/art imports node:path: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); deps exit 1, 1 failing -> CAUGHT
plant c place ignores keep material mask: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d vnoise/fbm hash2 ignores seed: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
plant e crate base breaks 32 px 17x25 grid dimensions: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f outlineRgb ignores outlineBy override: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18983, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. This step did not edit those files, so the lines did not move. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
No new dependency. No new cache. No page published. gh-pages was not published. No literal `art-bake` substring under src/.

## Shipped tests (sha256, unchanged)
1df3c75e0f10c5ebfb8c862fd3629de9ca9224e4c3002601c869e089644d8ea9  tests/art/re1a-bake-core.test.ts
Git blob 0455112c8270cd10036ba095812f8555386adf4b, the Files table. The step file pins that blob, not a separate tests sha256 table.

## Helpers & self-review
- Helper 1: a read-only review of the five pinned rulings, the three dep-cruise rules, the art-style wording, the Shadow type against src/project/read/shadow.ts ShadowShape, the bare `crate` id, and the import fence. Result: all pass, no product deviation, ten blobs match the Files table. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new line, plus the src eslint restricted-globals list, plus tests/FLOOR. Result: no findings. The only `??` in src/art is `PALETTE.bias[m] ?? NO_BIAS` at src/art/sprite.ts:59. It changed nothing.
- Helper 3: a read-only parity check of src/art against tools/art-bake for palette, vnoise, fbm, crate grid, outline and colourise. Result: match. Noise samples agreed. Crate outlined RGBA sha256 matched both pins. body.ts blob stayed 4977e22cad7ab3a146442c6eca93aadbef3cdef6. It changed nothing.
- Self-review: Acceptance 1 step size 366 (+364 -2): done. Acceptance 2 green 1397/0, floor 1397, check:state OK, check:law OK, check:diff 0, depcruise 0 violations: done. Acceptance 3 eslint clean and tools tsc the three known errors: done. Acceptance 4 b2s 37 ok and SMOKE PASS: done. Acceptance 5 plants PLANTS PASS, all six CAUGHT, restored clean: done. Acceptance 6 the three pins: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows plus this hand-back, done; G7 366 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The ten blobs match the Files table. The guide and the kit were not edited. Nothing under tools/art-bake, data, fixtures, package.json or package-lock.json was edited.
Law 12, the guide's named default, kept: `NO_BIAS` is 0 at src/art/sprite.ts:12, used as `PALETTE.bias[m] ?? NO_BIAS` at src/art/sprite.ts:59, so a missing ramp bias adds nothing. `CRATE_SCALE` is 1.3 at src/art/bases.ts:3, the locked crate scale. `Shadow` at src/art/sprite.ts:6 is the same shape as CN-030 Shadow and ShadowShape. `BASES` at src/art/bases.ts:43 registers the bare id `crate` only.
Law 13: no new cache and no memo. `bakeBase`, `gridSprite`, `colourise`, `newCanvas` and `evalShade` return new values. Nothing retained grows with frames or edits.
The spec-reporter shim is how this Node makes the kit's plant counter see a failing test. It is not a product change and it was not committed. The browser path for the b2s smoke is the same kind of note. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE1b can take `Shadow[]` and the bare base id `crate` with no adapter. Not started.
