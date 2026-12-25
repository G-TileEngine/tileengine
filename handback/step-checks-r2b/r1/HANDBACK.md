# Hand-back step-checks-r2b r1
Step file: docs/maker/steps/step-checks-r2b.md (r2b v2, sha256 f20244988c41c6808baf2aaf80067ada73ec20abd014f3d03bc409ff6de84cbd, 534 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 206c2059f518902c70fd0adcd4174884dee04d59 (the Checks r2b v2 kit commit, and origin/main at the cut; parent 516a1269040c2c9c748a80cc513ab92f889e4a22, a docs-only child of the Checks r2 merge)     Head commit: 69f003345d0ad50131e1d196d171fc127e618fa6     Tree: cb3a71a927d6aff8ab2e023d37a27f6f4901a796     Branch: step/checks-r2b-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 516a126, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. Check C stays deferred.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks tests and the smoke. With it unset, the Checks tests throw. That was not a product edit. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the four trial blobs above).
ℹ tests 1599
ℹ suites 9
ℹ pass 1599
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1599, floor 1599)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 206c2059 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1599.
`node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts tests/tools/checks-pixel-proof.test.ts`: tests 17, pass 17, fail 0. The same 17 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 206c2059f518902c70fd0adcd4174884dee04d59` on the clean code tree: step-size: 398 changed lines (+393 -5) against 206c2059: 150-400: normal
Exit 0. This is the guide's trial size, under the 400 hard cap.
`bash scripts/step-size.sh 516a1269040c2c9c748a80cc513ab92f889e4a22` prints step-size: 1137 changed lines (+1132 -5) against 516a1269: over 500: rejected (split the step), exit 1. The extra 739 lines are the three kit docs this step did not author (the guide 534, the kit review 123, the v2 kit review 82). 398 + 739 = 1137. The product diff is the 398. The new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4257, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
A live `pixel-proof` run on a built play-stage printed `pixel-proof PASS`. A live `kit-presend` run with `--pixels` and `--ui` printed `kit-presend PASS`. A `--pixels` config of `{}` exited 1 with `pixels: config names no page and no shots`. Those runs were not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as Checks r2. The changed files live under tools/checks and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
eef00c15461607f8fbba48b55ed558d58be70f2f7d4d4c5d9ceffc70d7200506  tests/tools/checks-pixel-proof.test.ts
4947c4d02daa4cb3820d7a226a467aa700cbb36f8431a029741f6a4492b6e028  tools/checks/pixel-proof.ts
6234d87b203ac480ce25b35037465bf0166cb3ca3a062e51b48070a3d9eff07f  tools/checks/kit-presend.ts
Git blobs match the Files table: tests/FLOOR bf907913c676376a128ebd476555acbc5eef7fd7, the test b3d4476f1b67820ee34cfaecb128c442004c9cd4, kit-presend.ts 47cefc9408a41bb23d9adafd2e61cb4fdba3858a, pixel-proof.ts 877ae80f72f696a89a21dfac3bc0c15fe5d3ce98. The new test file has 3 tests. The Checks r1 and r2 tests still pass. FLOOR 1596 to 1599.

## Helpers & self-review
- Helper 1: a read-only review of the pixel proof and the two new flags. Result: PASS. `decodePng` is at tools/checks/pixel-proof.ts:56. The six invariants are at tools/checks/pixel-proof.ts:90, tools/checks/pixel-proof.ts:115, tools/checks/pixel-proof.ts:121 and tools/checks/pixel-proof.ts:122. `runMakerUi` is at tools/checks/pixel-proof.ts:227. M1 is at tools/checks/pixel-proof.ts:192 and the `pixels:` prefix is at tools/checks/kit-presend.ts:259. M2 `DEF.dockSel` is at tools/checks/pixel-proof.ts:15. `--pixels` and `--ui` are wired at tools/checks/kit-presend.ts:271. The three tests start at tests/tools/checks-pixel-proof.test.ts:16. The action gate is at tools/maker/home.ts:54, patchStage is called at tools/maker/home.ts:94, saveStage is at tools/maker/home.ts:301, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The four working blobs match the Files table exactly. tests/FLOOR at the kit is still 00e37d6 and kit-presend.ts at the kit is still 28aea23. Step size against the kit is 398 (+393 -5), exit 0. Step size against 516a126 is 1137 because of the kit docs. Every added `??` in tools has a named binding or a call on the right. No new `kind ===`. No ellipsis or play-triangle added under tools/maker. tests/FLOOR is 1599. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval` in the new proof or the kit-presend diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, the pure-Node PNG decoder, the six invariants, the Maker UI runner, `--pixels` and `--ui`, M1 and M2: done. A live `pixel-proof` on a built play-stage printed `pixel-proof PASS`. A live `kit-presend` with `--pixels` and `--ui` printed `kit-presend PASS`. An empty `--pixels` object exited 1 with `pixels: config names no page and no shots`. Those checks were not committed. Acceptance step size 398 (+393 -5), 150-400 normal, under the 400 cap: done. Green 1599/0, floor 1599, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4257, HUD 0 px differ outside the board: done. Checks tests 17/17: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 398 product lines, under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The four blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, `package.json` and the pins were not touched. No schema or version change.
The step-size command named in the guide, run against 516a126, counts the kit docs as well as this step. The product count against the kit commit is the trial's 398. That is why the hand-back quotes both lines.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named `DEF` bindings or calls.
Law 13: the page probe closes the browser and the server in `finally`. No extra timer.
The browser path for the b2s smoke and the live proof is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after Checks r2b was started. Check C stays deferred to r3 and r3b.
