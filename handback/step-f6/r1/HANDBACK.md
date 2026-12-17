# Hand-back step-f6 r1
Step file: docs/maker/steps/step-f6.md (r1, sha256 1c6c8fd6599d9377432e9da69a9c74404f8294da5f8eb20cb0557e1238b60e76, 400 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 42f2f3da43391cf20c185205560e7337d844ec19 (the F6 kit commit on main; parent 8358e3e8d4d605b34bedf5506d7a31f5bf641b5f, QA's F5 post-merge check, whose parent is 79e55caad3a529e36d63b0b7b39104f963e17cae)     Head commit: a53192a68c87c370a65a0567c365aee387e2bb5f     Tree: cebbd1e323fa716450f2b336e3e627b585844934     Branch: step/f6-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The twelve blobs match the Files table.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 12 files. No `src` or `tools` file changed. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1385
ℹ suites 0
ℹ pass 1385
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1385, floor 1385)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (189 modules, 534 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 42f2f3da)
tests/FLOOR is 1385.

## Step size
`sh scripts/step-size.sh 42f2f3da43391cf20c185205560e7337d844ec19` on the clean code tree: step-size: 124 changed lines (+105 -19) against 42f2f3da: under 150: below the normal band
Not measured against 79e55caa. That would count the kit's docs and the post-merge check. The guide requires this 124-line print. No lines were added to reach the 150 band.

## Tap-path smoke
handoff/steps/tests/step-f6/tap-path.mjs, no shot dir. 42 ok lines, 0 FAIL, exit 0, SMOKE PASS. That is 21 checks at 390 and 21 at 360. Row 14 printed toast count 0 at both sizes (EA ruling 5, observation only, no fix). Row 3 was gated at 2 taps (EA ruling 2); the plan was not edited.

## Plants
The kit counts a line that starts with the spec reporter's fail mark. This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a count of 2 is one test and a count of 4 is two tests.
plant a template and fixture diverge on Archer spark name: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b fixture Archer line shot drops the seeded effect: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 4 failing -> CAUGHT
plant c seeded effect changes its stamp duration: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d Effects menu count reports 0 instead of 1: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 2 failing -> CAUGHT
plant e template Archer line shot drops the seeded effect: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 4 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, no shot dir. 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. This step did not edit tools, so the lines did not move. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
No new dependency. No maker or engine code change. No page published. gh-pages was not published.

## Shipped tests (sha256, unchanged)
187a9c66a9120c6cf2061847624b43f4692a73cc472b825bce9990d95e9c4928  tests/tools/f6-tap-path.test.ts
Git blob be69da1651e0c3168fa2a5845897a6001beb8836, the Files table. The six pin files are the Files-table blobs. No assertion was dropped (EA ruling 3).

## Helpers & self-review
- Helper 1: a read-only review of the code commit. It checked the twelve blobs, that the two effect files share one blob and the two Line Shot files share one blob, that tests/FLOOR is 1385, the numstat, the step-size line, the pins, that the effect is one line named Archer spark with a 0.25 s stamp, and that the Archer line shot points at it with defaultRef rev 8. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 the twelve blobs and only those files: done. Acceptance 2 green 1385/0, floor 1385, check:law OK, check:diff 0: done. Acceptance 3 step size 124 (+105 −19): done. Acceptance 4 eslint clean and tools tsc the three known errors: done. Acceptance 5 tap-path 42 ok and SMOKE PASS: done. Acceptance 6 plants PLANTS PASS, all five CAUGHT, restored clean: done. Acceptance 7 B kit smoke 37 ok and SMOKE PASS: done. Acceptance 8 the three pins: done. Acceptance 9 this note, and the path gate on this folder: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface, done; G5 no src or tools edit, done; G6 only the twelve Files rows, done; G7 124 lines, the size the guide requires, done; G8 check:law and check:state OK, done; G9 no new default, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The twelve blobs match the Files table. No maker code and no engine code. The eyebrow and the screen-map were not edited. Row 3 gated at 2 taps is EA ruling 2. The effect seed is the approved one-line document: name Archer spark, id effect_01JDF5DEM00000000000000001, one stamp step of 0.25 s, and the Archer Line Shot answer source user, value that id, rev 1, defaultRef rev 8. Those values are the guide's, not new choices. The two demo folders are byte-equal for that effect file and for that Line Shot file.
The 124-line size is under the usual 150 band. The guide requires that count and the script's "under 150" line. Nothing was padded. No runtime cache was added, so nothing retained grows with frames. The spec-reporter shim is how this Node makes the kit's own fail counter see a failure; it is not a product change and it was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE, Milestone 1, design pass first. Carry 21 (automated sunny-look check on an exported build) stays a carry. The F2b My games toast was observed at 0 and was not fixed. Not started.
