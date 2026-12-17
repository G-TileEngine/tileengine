# Hand-back step-f4b0 r1
Step file: docs/maker/steps/step-f4b0.md (r1, sha256 78f48032f9f3233a8adba0fca8cf39021c1da00944237078516c90a76a5bcc66, 234 lines). Read from the kit commit. Not edited.
Base commit: 61d812626f9838f2e538a33ea7249a42107f3499 (the F4b0 kit commit on main, parent 4820c014a173c5e810fefcc594a26e7a80ed4e2b)     Head commit: cf23b8d15baacab949270cd6608616a0e61d04f4     Tree: a0f1b5c433f5e08c5e113ea24c3e314107711db0     Branch: step/step-f4b0-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^{tree}` on the code commit is the tree above.

## Changed files
M	src/runtime/host/raf-driver.ts
M	tests/FLOOR
M	tests/runtime/render/sun-driver.test.ts
M	tools/play-stage/page.ts

Same as changed-files.txt. Diff is the kit commit to this code head. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1361
ℹ suites 0
ℹ pass 1361
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1361, floor 1361)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (185 modules, 521 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 61d81262)
tests/FLOOR is 1361.

## Step size
`sh scripts/step-size.sh 61d812626f9838f2e538a33ea7249a42107f3499` on the clean code tree: step-size: 46 changed lines (+34 -12) against 61d81262: under 150: below the normal band
Not measured against 4820c014. The four files are +4 −2, +11 −5, +18 −4 and +1 −1.

## Plants
Unit plant: `o.pixels?.(id) ?? o.alpha?.(id)` in src/runtime/host/raf-driver.ts put back to `o.pixels?.(id)`. `node --test --test-reporter=spec --test-name-pattern F4b0 tests/runtime/render/sun-driver.test.ts` exited 1.
ℹ tests 1
ℹ pass 0
ℹ fail 1
The F4b0 test failed its own line: with alpha given, the sheet was read back (one getImageData, at frame 14) and alpha was not asked; with alpha omitted, the sheet was still read once. Restored afterwards. Blob back to 0a008e182de723311c7578ba503e103620c4c1be. The tree was clean.

## Smoke
readback.mjs, default SLOW 200, built by tools/f3c-b-trial/build.ts from this head. trial.json names no project (the bundled fixture). Exit 3.
getImageData calls: 0 in frames, 0 outside frames (694 frames)
ok   1 setup reached the first graded frame
ok   2 no read-back in any frame: 0
ok   3 quiet: ok
READBACK SMOKE NOT EXERCISED (no picture was read at all: run it on a page with pictures, F4b1's f4b/)
That is the guide's D8 for this step. The real check is F4b1 r3.

B kit smoke (handoff/steps/tests/step-f3c-b2s/smoke.mjs): 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with only the three known lines: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053. None in the files this step edited.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 starts cb9e37b4 (cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f). No new dependency.

## Helpers & self-review
- Helper 1: a read-only review of the code commit against the four blobs, the numstat, D2, D3, D4, D6, D9 and the must-not list. It checked the test fence, the rig getImageData logger, that a test can pass its own load, body.ts, the B kit checksum prefix, and the step-size line. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 the four blobs and only those files: done. Acceptance 2 green 1361/0, floor 1361, check:law OK, check:diff 0, eslint clean, tools tsc the three known lines: done. Acceptance 3 step size 46 (+34 −12): done. Acceptance 4 the unit plant fail 1 and a clean tree after restore: done. Acceptance 5 readback NOT EXERCISED, exit 3, checks 1–3 ok, 0 in frames and 0 outside: done. Acceptance 6 B kit smoke 37 ok and SMOKE PASS: done. Acceptance 7 the two pins: done. Acceptance 8 this note, and the path gate on this folder: done. QA checklist: G1 the new test is the guide text and the plant caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 the alpha option is the guide's, done; G5 do-not-touch paths absent, done; G6 only the four Files rows, done; G7 46 lines, under 150 as D1 states, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No deviation. The four blobs match the Files table.
Law 12, this step, the guide's named defaults, kept: `read = false` on `keep` at tools/play-stage/page.ts:71, so a picture is not read unless asked. `alpha` is absent by default (src/runtime/host/raf-driver.ts:27); `alphaOf` then keeps the old one-time sheet read (raf-driver.ts:92–94). Pictures are asked with `!pic.tiles` (page.ts:87). Backdrop loads call `keep` without the flag (page.ts:92), so tilesets and backdrops are not read.
The guide's own fallback, not a new choice: if the `willReadFrequently` context is null, the read uses the sheet context already held, `cpu ?? g` at page.ts:83. The right-hand side is that context, not a bare literal. The rig's `?? 0` bytes are the guide's test logger (tests/runtime/render/sun-driver.test.ts:72), not a product default.
Law 13: the page's `alphas` map holds one entry per unit or object picture, the same bound as `sheets`, and it goes away with the page. The driver's own alpha cache is still capped at `imagesMax` (default 256, already there) and is not the path Test takes once `alpha` is passed. Nothing grows with frames.
Under 150 is the guide's D1: a bug fix with one test, split out so F4b1 stays inside 400. Not a trimmed file. Not published. Chief Of Staff publishes, and only after the CEO's typed OK.

## Next step
step-f4b1 r3 (PR #161's code rebased onto this step, F4b1's files unchanged, FLOOR 1368) waits on QA's PASS and the merge. Not started.
