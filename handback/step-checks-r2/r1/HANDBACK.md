# Hand-back step-checks-r2 r1
Step file: docs/maker/steps/step-checks-r2.md (r2 v2, sha256 960b81c7904fdfddfe79ee9ebf49eb3b15d57987aebe13bbacf6b8169ea148ea, 482 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: a7ea6c41c554e3354f94b4f11d7c89f8524dec99 (the Checks r2 v2 kit commit, and origin/main at the cut; parent b48fccfe1f9b83f8cd3c4f8ce9f4cecdad13b848, a docs-only child of 61c1e8228aaeb3b7b0544762c8b164083ed0a55e)     Head commit: a57743d090ae6d8ee0a21a09d3772b79d84de499     Tree: 5294da38517e5c10f4487bdd29a05ec6f5e4160c     Branch: step/checks-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 61c1e822, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The three working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 3 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `tools/play-stage`, `src/editor`, `tools/export`, `src/types`, `tools/art-bake`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/check-diff.ts`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks tests and the smoke. With it unset, the Checks r1 tests throw. That was not a product edit. The b2s kit working-tree modes were 600 for files and 700 for folders after checkout. They were set to 644 and 755 so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the three trial blobs above).
ℹ tests 1596
ℹ suites 9
ℹ pass 1596
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1596, floor 1596)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD a7ea6c41 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1596.
`node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts`: tests 14, pass 14, fail 0. The same 14 also passed inside that green run.

## Step size
`bash scripts/step-size.sh a7ea6c41c554e3354f94b4f11d7c89f8524dec99` on the clean code tree: step-size: 400 changed lines (+399 -1) against a7ea6c41: 150-400: normal
Exit 0. This is the guide's trial size. It sits on the 400 hard cap. The 350 target is missed, which the guide states, because the v2 fixes for absent selectors, bad JSON and unknown regression checks do not fit under 350 without joining lines. Not measured against 61c1e822. That would also count the kit's docs. The new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4255, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A separate `kit-presend` run on the b2s kit with `--file-mode 644`, plus a built play-stage page queried as `preset=combat-demo`, printed `kit-presend PASS`. That run was not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as H4b. The changed files live under tools/checks and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
b1ccf3b3208e7ea37ef21fc7fb798cfadba7ffd6d0951acdaaf3521036a5e88d  tests/tools/checks-kit-presend.test.ts
90f29e12460c6a7503ca3476934857bdc9494202d257bcbedcee9b6adccdd9d5  tools/checks/kit-presend.ts
Git blobs dbf4a8a8bc68fad36f44980225f9a768ea277810 and 28aea23fa5f0447f7197a77d65ba029b88fc7402, the added-file trial blobs in the Files table. tests/FLOOR matches 00e37d6. The new test file has 7 tests. The Checks r1 box-path tests still pass. FLOOR 1589 to 1596.

## Helpers & self-review
- Helper 1: a read-only review of the five Check B parts. Result: PASS, with one note that is the guide's own reference. The CLI flags and the PASS lines are at tools/checks/kit-presend.ts:13 and tools/checks/kit-presend.ts:262. The five parts run in order at tools/checks/kit-presend.ts:257. `parseArgs` is at tools/checks/kit-presend.ts:40 and `runCheck` is at tools/checks/kit-presend.ts:252. The seven tests start at tests/tools/checks-kit-presend.test.ts:36. The action gate is at tools/maker/home.ts:54, patchStage is at tools/maker/home.ts:94, saveStage is at tools/maker/home.ts:301, and Play still carries aria-label Test at tools/maker/chrome.ts:44. The note: the local server starts listening before the try, so a failure there is not closed by the finally. That is the guide's own reference, and the blob was not changed. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the three Files paths. The three working blobs match the trial blobs. tests/FLOOR at the kit is still 8ba317e. Step size 400 (+399 -1), exit 0, on the hard cap. The new files end with a newline. Every added `??` in tools has a named `DEF` binding on the right. No new `kind ===` in the diff. No ellipsis or play-triangle added under tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1596. The b2s sums file is unchanged. The only `setInterval` in the new tool is the Law 13 detector regex at tools/checks/kit-presend.ts:127, not a timer. check:diff findings 0. It changed nothing.
- Self-review: Done means, lock, lint, smoke, pages and regressions, including the v2 tagged failures: done. Check A, report.ts and scripts/check-diff.ts stay as they were. No pixel-proof and no Check C. A live `kit-presend` run on the b2s kit with `--file-mode 644` and a built play-stage page queried as `preset=combat-demo` printed `kit-presend PASS`. That check was not committed. Acceptance step size 400 (+399 -1), 150-400 normal, on the 400 hard cap, with the 350 target missed as the guide states: done. Green 1596/0, floor 1596, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4255, HUD 0 px differ outside the board: done. Checks r1 plus the new tests 14/14: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the three Files rows plus this hand-back set, done; G7 400 lines, on the hard cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The three blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `tools/play-stage`, `src/editor`, `tools/export`, `src/types`, `package.json`, `scripts/check-law.sh`, `scripts/check-diff.ts`, `tools/checks/box-paths.ts`, `tools/checks/report.ts` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named `DEF` bindings. The bare `?? 5` lives only inside a test fixture string.
Law 13: the smoke runs are sequential child processes, and the page probe closes the browser and the server on the path the tests take. The one `setInterval` is a detector regex, not a call.
The browser path for the b2s smoke and the live `kit-presend` page probe is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after Checks r2 was started. Pixel proof and the rendered Maker UI stay deferred to r2b. Check C stays deferred to r3.
