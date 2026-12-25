# Hand-back step-checks-r3 r1
Step file: docs/maker/steps/step-checks-r3.md (sha256 e6c3cb12de7485526fe46f271dabe2b3b1cdfc191c3f8ca51a0c452458d96191, 477 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 1644766d5547fa7e741ccb49ebcc27a2ba3c7d90 (the Checks r3 kit commit, and origin/main at the cut; parent 2373f3401d46f4f9d10e1a1885bc062bb8ea054c, a docs-only child of the Checks r2b merge)     Head commit: bc3aeaa6e866b3ceb61c43ba3a52e154e44670af     Tree: 944d0ac3e79f8b6ecac278ab166a37e8a495b83c     Branch: step/checks-r3-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 2373f340, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The three working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 3 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. Check C pixels mode stays deferred to r3b.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks tests and the smoke. With it unset, the Checks tests throw. That was not a product edit. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the three trial blobs above).
ℹ tests 1601
ℹ suites 9
ℹ pass 1601
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1601, floor 1601)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 1644766d is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1601.
`node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts tests/tools/checks-pixel-proof.test.ts tests/tools/checks-qa-verify.test.ts`: tests 19, pass 19, fail 0. The same 19 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 1644766d5547fa7e741ccb49ebcc27a2ba3c7d90` on the clean code tree: step-size: 394 changed lines (+393 -1) against 1644766d: 150-400: normal
Exit 0. This is the guide's trial size, under the 400 hard cap.
`bash scripts/step-size.sh 2373f3401d46f4f9d10e1a1885bc062bb8ea054c` prints step-size: 1012 changed lines (+1011 -1) against 2373f340: over 500: rejected (split the step), exit 1. The extra 618 lines are the two kit docs this step did not author (the guide 477, the kit review 141). 394 + 618 = 1012. The product diff is the 394. The new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4263, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A first smoke run, started while the machine was still loaded, failed one zoom line at 390 (`2D canvas resizes 4`). Nothing in the render path changed in this step. The same script rerun alone on port 4263 is the counted run above: resizes 0, 37 ok, SMOKE PASS.
A live `qa-verify publish` on pages ref `6330eb6b`, folder `f3c-b`, count 146, commit `e4f92472`, printed `qa-verify PASS`. A live `qa-verify pr` on `origin/step/step-f3c-b2t-r7-chatA`, base `5ce08b15`, guide `docs/maker/steps/step-f3c-b2t.md`, without `--skip-green`, printed `qa-verify PASS`. Those runs were not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as Checks r2b. The changed files live under tools/checks and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
7e330c0148cd4d2774cb2aa171f9577147da08a76a6814ef99bc958fea4ab577  tests/tools/checks-qa-verify.test.ts
eae4c9861e991a21ad263bbb2b5d8fc2c59bb8e8113d5650bedc775fb4f29c41  tools/checks/qa-verify.ts
Git blobs match the Files table: tests/FLOOR f70509d547b9a0303026c640bd344df0ee400c65, the test 38618055e8043e45f7436f6ab6fbe81d77783ba0, qa-verify.ts cc3f2bec9ac0d72276a141048720dc5b9443e3da. The new test file has 2 tests. The Checks r1, r2 and r2b tests still pass. FLOOR 1599 to 1601.

## Helpers & self-review
- Helper 1: a read-only review of publish, pr and phone. Result: PASS. The three subcommands are dispatched at tools/checks/qa-verify.ts:282. There is no pixels subcommand. `runPublish` is at tools/checks/qa-verify.ts:90, `runPr` at tools/checks/qa-verify.ts:163, and `runPhone` at tools/checks/qa-verify.ts:230. The named `CFG` defaults are at tools/checks/qa-verify.ts:12. The two tests start at tests/tools/checks-qa-verify.test.ts:33 and tests/tools/checks-qa-verify.test.ts:79. The action gate is at tools/maker/home.ts:54, patchStage is at tools/maker/grid-patch.ts:105, saveStage is at tools/maker/home.ts:301, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The three working blobs match the Files table exactly. tests/FLOOR at the kit is still bf90791. Step size against the kit is 394 (+393 -1), exit 0. Step size against 2373f340 is 1012 because of the kit docs. Every added `??` in tools has a named binding or a call on the right. No new `kind ===`. No ellipsis or play-triangle added under tools/maker. tests/FLOOR is 1601. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval` in the new verifier. check:diff findings 0. It changed nothing.
- Self-review: Done means, publish, pr and phone, with pixels deferred: done. A live publish on `6330eb6b:f3c-b` (count 146, commit `e4f92472`) printed `qa-verify PASS`. A live pr on `origin/step/step-f3c-b2t-r7-chatA` (base `5ce08b15`) printed `qa-verify PASS`, including its own worktree green. Those checks were not committed. Acceptance step size 394 (+393 -1), 150-400 normal, under the 400 cap: done. Green 1601/0, floor 1601, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4263, HUD 0 px differ outside the board: done. Checks tests 19/19: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the three Files rows plus this hand-back set, done; G7 394 product lines, under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The three blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json` and the pins were not touched. No schema or version change.
The step-size command named in the guide, run against 2373f340, counts the kit docs as well as this step. The product count against the kit commit is the trial's 394. That is why the hand-back quotes both lines.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named `CFG` bindings or calls.
Law 13: the pr worktree is removed in `finally`. The child stdout buffer is the named `CFG.maxBuf`. No extra timer.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after Checks r3 was started. Check C pixels mode stays deferred to r3b.
