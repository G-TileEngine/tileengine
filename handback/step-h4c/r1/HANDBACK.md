# Hand-back step-h4c r1
Step file: docs/maker/steps/step-h4c.md (sha256 add985fa09fa34d9b6a847c0d186a3eced2df95409e7f72f27cbd90729ec32b5, 366 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: f1d5677ac341b9e4589724230b22b5526e3f9ae1 (the H4c r1 v2 kit commit, and origin/main at the cut; parent eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd, a docs-only child of the Checks r3b merge)     Head commit: ce4723724ebc090cc761b4441e8dd20e134a0dc3     Tree: e818b0329e511892269b2e077a4cd158226a3b9e     Branch: step/h4c-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from eb8fba9, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The two working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 2 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `tools/maker/`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No game-code injection. The chaos test found no play-stage bug, so nothing was stopped for a seed and an op.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the two trial blobs above).
ℹ tests 1605
ℹ suites 9
ℹ pass 1605
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1605, floor 1605)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD f1d5677a is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1605.
`node --test tests/runtime/h4c-combat-chaos.test.ts`: tests 3, pass 3, fail 0. The file's own timings: combat-queue 336.5 ms, roam-afterglow 51.0 ms, roam-interact 67.2 ms (12 seeds x 300 ops each, run twice). Those three sum to 454.7 ms, under 500 ms. The node test runner's wall clock for the whole process was 687 ms, which includes loading the play-stage modules. The same 3 also passed inside that green run. No play-stage bug was found.

## Step size
`bash scripts/step-size.sh f1d5677ac341b9e4589724230b22b5526e3f9ae1` on the clean code tree: step-size: 278 changed lines (+277 -1) against f1d5677a: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 300 target and under the 400 hard cap.
`bash scripts/step-size.sh eb8fba9ad3e33aa85005f56a0bb39769f2c7c8bd` prints step-size: 799 changed lines (+798 -1) against eb8fba9a: over 500: rejected (split the step), exit 1. The extra 521 lines are the three kit docs this step did not author (the guide 366, the r1 kit review 89, the v2 kit review 66). 278 + 521 = 799. The product diff is the 278. Both files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4273, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as Checks r3b. The changed files live under tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
2aa0c0e6bd5378268bd4043665225894f74a3b43431eec999f1365528f627f79  tests/runtime/h4c-combat-chaos.test.ts
Git blobs match the Files table: tests/FLOOR f1c7d2b9800105fbdbb9efd666d3331b84fec34d, the chaos test 3550551fb4aee3862971393f84081e49cbcf84d1. The new file has 3 tests. FLOOR 1602 to 1605. v2 Test 3 judges the solid crate from the crate data (`item.solid`, `item.area`, `item.at`, plus `LOOT_CRATE`), not from `solidInteractableTiles`.

## Helpers & self-review
- Helper 1: a read-only review of the three chaos invariants. Result: PASS. `mulberry32` and the seed mix are at tests/runtime/h4c-combat-chaos.test.ts:17 and tests/runtime/h4c-combat-chaos.test.ts:7. The v2 crate oracle is at tests/runtime/h4c-combat-chaos.test.ts:220. The action gate is at tools/maker/home.ts:54, patchStage is at tools/maker/grid-patch.ts:105, saveStage is at tools/maker/home.ts:301, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The two working blobs match the Files table exactly. tests/FLOOR at the kit is still 3c8cfd3. Step size against the kit is 278 (+277 -1), exit 0. Step size against eb8fba9 is 799 because of the kit docs. Every `??` in the new test has a named binding on the right. No new `kind ===` under tools/maker. tests/FLOOR is 1605. The b2s sums file is unchanged. No `Math.random`, `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur` or Gaussian in the new test. check:diff findings 0. It changed nothing.
- Self-review: Done means, a seeded chaos test with zero game-code injection, and the v2 crate oracle: done. 3/3 pass. The file's own three timings sum to 454.7 ms, under 500 ms. No seed and no op failed, so play-stage was not edited. Acceptance step size 278 (+277 -1), 150-400 normal, under the 300 target and the 400 cap: done. Green 1605/0, floor 1605, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4273, HUD 0 px differ outside the board: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the two Files rows plus this hand-back set, done; G7 278 product lines, under 300 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The two blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `tools/play-stage/`, `tools/maker/`, `src/`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. The chaos test found no bug, so there is no seed and no op to report.
The step-size command named in the guide, run against eb8fba9, counts the kit docs as well as this step. The product count against the kit commit is the trial's 278. That is why the hand-back quotes both lines.
Law 12: the new `??` rights are named bindings. The file is a test, which Law 12 does not scan.
Law 13: no timer, no `Math.random`, no DOM. Each seed is a bounded 300 ops.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after H4c was started.
