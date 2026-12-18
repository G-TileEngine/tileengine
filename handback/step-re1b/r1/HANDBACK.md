# Hand-back step-re1b r1
Step file: docs/maker/steps/step-re1b.md (r3, sha256 bab731acf8f25a50e7cb37862d458ea3ed20445ca7e5b58938bc3ae2e2c98264, 501 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: da1dd677bd5fd714e59d4e4df720df46a08ef9ff (the RE1b r3 kit commit on main; parent b01e5de8a0cc14959db68209ae299f6b9acf7612, the Checks A-C r1 post-merge QA check)     Head commit: 70bea7c8a07952224ebb052c4b49a0e2e1a3953b     Tree: 9431a9bf70402045d1e6e8c67af1e01005a84db0     Branch: step/re1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven blobs match the Files table. Guide r3 is a base refresh of the r2 kit onto Checks A-C r1, with no code, design or scope change; the branch name stays r1 because the builder had not built yet.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/project`, `src/editor`, `src/runtime`, `tools/art-bake`, `data`, `fixtures`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `TMPDIR` was set to a writable directory with free inodes before `npm ci`, green, the plants and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1409
ℹ suites 0
ℹ pass 1409
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1409, floor 1409)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (198 modules, 557 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base da1dd677)
tests/FLOOR is 1409.

## Step size
`sh scripts/step-size.sh da1dd677bd5fd714e59d4e4df720df46a08ef9ff` on the clean code tree: step-size: 390 changed lines (+389 -1) against da1dd677: 150-400: normal
Not measured against 0350fd7d. That would count the kit's docs and the commits between that record and the kit.

## Plants
This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test. Plant g's unbounded rect did not finish inside the test's 5 s child limit, so the run failed on behaviour and was CAUGHT.
plant a base op allowed after ops[0]: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b formatVersion 2 accepted: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c when gate ignored during bake: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d pixel write budget unenforced: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant e LRU cache ignores byte cap: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant f canonicalParams skips sorting and default folding: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant g rect and ellipse loops are not clipped to the canvas: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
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
No new dependency. No page published. gh-pages was not published. No literal `art-bake` substring under src/. `.dependency-cruiser.cjs` was not edited.

## Shipped tests (sha256, unchanged)
d63c72169029183dbcefa5df08d737d6eae0b32b1972119effee8db3904755d1  tests/art/re1b-recipe.test.ts
Git blob 67775d2f89a029d395ca5f4221d0c8f06a4902e1, the Files table. The step file pins that blob, not a separate tests sha256 table.

## Helpers & self-review
- Helper 1: a read-only review of rulings 1-6, the validator codes, the clipped rect and ellipse loops, the LRU caps and key, the one-line `put` bounds check, the three index exports, and the Files-table fence. Result: PASS. No product deviation. The seven blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the src eslint restricted-globals list, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new `??`. tests/FLOOR is 1409 and a newline. It changed nothing.
- Self-review: Acceptance 1 step size 390 (+389 -1): done. Acceptance 2 green 1409/0, floor 1409, depcruise 0, check:state OK, check:law OK, check:diff 0: done. Acceptance 3 eslint clean and tools tsc the three known errors: done. Acceptance 4 b2s 37 ok and SMOKE PASS: done. Acceptance 5 plants PLANTS PASS, all seven CAUGHT, restored clean: done. Acceptance 6 the three pins: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 390 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. No project reader and no Editor or Test rendering.
Law 12, the guide's named defaults, kept: `RECIPE_MAX_DIM` 256, `RECIPE_MAX_OPS` 256, `RECIPE_MAX_PARAMS` 16 and `RECIPE_MAX_WRITES` 262144 at src/art/recipe-validate.ts:12. `RECIPE_DEFAULT_K` 1, `RECIPE_DEFAULT_SEED` 0, `RECIPE_DEFAULT_TILE` 32, `RECIPE_DEFAULT_OCTAVES` 4 and `RECIPE_DEFAULT_SALT` 0 at src/art/recipe-validate.ts:13. `NO_PARAMS` empty, `NO_SHADOW` empty and `ZERO_STEP` 0 at src/art/recipe-bake.ts:10. `RECIPE_CACHE_MAX_ENTRIES` 64 and `RECIPE_CACHE_MAX_BYTES` 8 MiB at src/art/recipe-cache.ts:3. `put` returns before indexing when x or y is outside the grid at src/art/sprite.ts:18. No new `??`.
Law 13: the cache is a `Map` capped at 64 entries and 8 MiB of RGBA. A bake larger than the byte cap is not stored. Eviction drops the least-recently-used entry. Callers must treat a returned bake as read-only, because a hit hands back the stored object. Nothing retained grows with frames. Rect and ellipse loops are clipped to the canvas before they iterate, so work per op is bounded by the canvas (at most 256 by 256) and the 262144 write budget still applies.
The spec-reporter shim and the browser path for the b2s smoke are how this machine runs the kit's counters. They were not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE1c can add the project reader. The cache trusts `ref`, the caller passes the resolved tile, and a non-integer placement seed stays H2 at the reader. Unknown top-level or op keys, and an undeclared `when.param`, stay deferred. Not started.
