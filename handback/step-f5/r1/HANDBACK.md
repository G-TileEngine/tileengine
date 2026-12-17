# Hand-back step-f5 r1
Step file: docs/maker/steps/step-f5.md (r1, sha256 32606375dae97bfed90d6e5bd1df682382a1cc9b4b429a84ab357aad604b9334, 733 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: f017c80bf33dce856ac5c4e24cf286db3ac8b1e4 (the F5 kit commit on main; parent 841030ac9155701bb6e556a8d97c7fef1601e2dd, QA's F4b2b post-merge check, whose parent is e7c3f3a7325448a574382e764d7b3371515dc6a6)     Head commit: a1f09ee2453d75b82f60f469a621e9f45ee3424f     Tree: d10f709ac8104aaaedf84d7ae958ccfb58fb854c     Branch: step/f5-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eighteen blobs match the Files table.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 18 files. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1383
ℹ suites 0
ℹ pass 1383
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1383, floor 1383)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (189 modules, 534 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base f017c80b)
tests/FLOOR is 1383.

## Step size
`sh scripts/step-size.sh f017c80bf33dce856ac5c4e24cf286db3ac8b1e4` on the clean code tree: step-size: 343 changed lines (+321 -22) against f017c80b: 150-400: normal
Not measured against e7c3f3a7. That would count the kit's docs and the post-merge check.

## Tap-path smoke
handoff/steps/tests/step-f5/tap-path.mjs, no shot dir. 24 ok lines, 0 FAIL, exit 0, SMOKE PASS. That is 8 rows at 390, at 360, and at 390 with reduced motion.

## Plants
The kit counts a line that starts with the spec reporter's fail mark. This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. A first run of the kit as written marked plants a and b MISSED (unit exit 1, 0 failing lines, valid TypeScript) for that reason. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0.
plant a Added cards dropped: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b tapping Added does not open the ability: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c colour swatches dropped: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 3 failing -> CAUGHT
plant d Use it on writes nothing: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant e a new preview leaves the old one running: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f leaving the stage does not stop the preview: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 2 failing -> CAUGHT
plant g reduced motion keeps looping: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 3 failing -> CAUGHT
plant h ability Effect row preview dropped: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 3 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, no shot dir. 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. The home.ts lines moved from 194 to 199 because this step inserted lines above them. The columns and the error codes are unchanged. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
No new dependency. No demo effect seed. `tools/play-stage/fx.ts` only adds `export` on `FX_SHEET`.

## Shipped tests (sha256, unchanged)
fd00cea054594bd7d257f90df28b3338565f19cc13dc36e83a78c8f55bf6859f  tests/tools/f5-abilities-effects.test.ts
Git blob 1f138cda60278be619971e99eb2319305a4534bd, the Files table. The F2a2 and F2b eyebrow pin moves from 3 to 6, which is EA ruling 5.

## Helpers & self-review
- Helper 1: a read-only review of the code commit. It checked the eighteen blobs, that tests/FLOOR is 1383, the numstat, the pins, every added `??`, the named defaults, the three new eyebrow headers, that `FX_SHEET` only gained `export`, and that no demo seed was added. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 the eighteen blobs and only those files: done. Acceptance 2 green 1383/0, floor 1383, check:law OK, check:diff 0: done. Acceptance 3 step size 343 (+321 −22): done. Acceptance 4 eslint clean and tools tsc the three known errors: done. Acceptance 5 tap-path 24 ok and SMOKE PASS: done. Acceptance 6 plants PLANTS PASS, all eight CAUGHT, restored clean: done. Acceptance 7 B kit smoke 37 ok and SMOKE PASS: done. Acceptance 8 the three pins: done. Acceptance 9 this note, and the path gate on this folder: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eighteen Files rows, done; G7 343 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The eighteen blobs match the Files table. The eyebrow pin 3 to 6 is EA ruling 5, not a choice. The spec-reporter shim is how this Node makes the kit's own fail counter see a failure; it is not a product change and it was not committed.
Law 12, the guide's named defaults, kept: `MINI` {from: 1, to: 5, centre: 3} at tools/maker/unit-diagram.ts:44 (used at :45). `NO_OPTIONS` [] at tools/maker/widgets.ts:8 (used as `spec.options ?? NO_OPTIONS` at :21, replacing the old `?? []`). `PLAY_RAMPS` water and fire, Test's own ramps, at tools/maker/fx-preview.ts:11 (used at tools/maker/fx-strip.ts:33). `SWATCHES` at fx-preview.ts:13 is the pack grass, dirt and stone ramps, then the btf-ashroad@3 effect ramps, then `PLAY_RAMPS` (used at tools/maker/effects.ts:46). Rock and bloom are absent, so they have no swatch. `PREVIEW` at fx-preview.ts:15 is caption "Sample cast · loops", tile 16, stillMs 240, token `--stage-bg`. The 150 px box and radius 16 are the CSS at tools/maker/app.css:64, not a second size. `--stage-bg` is `#1a2233` at tools/maker/tokens.css:32, the only new colour literal, which is where the maker law allows one.
Law 13: one preview driver. `stopPreview` runs before a new one starts (fx-preview.ts:41), `paint` stops it first (home.ts:51), hiding the page stops it and showing the page starts it again, and reduced motion stops the loop after the still (two draws, then no more frames). Nothing retained grows with frames.
D1 through D8 are the guide's, not new choices. The shipped test's own `?? ""` and `?? []` are the guide's test text, not product defaults. Not published. Chief Of Staff publishes, and only after the CEO's typed OK.

## Next step
F6. The demo effect seed (carry C-F5-1) is not in this step. Not started.
