# Hand-back step-checks-r3b r1
Step file: docs/maker/steps/step-checks-r3b.md (sha256 b5a817bf3800e62a11c6836e66e1b04ccfb8563ea9e2ce55d1868308e7deb3f5, 246 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: eb5567f535762a8495d31dad3a146b82c0de491f (the Checks r3b kit commit, and origin/main at the cut; parent 7a4180552c6f621549287da02f3af25bf3b2b822, a docs-only child of the Checks r3 merge)     Head commit: 8167dbeb202d3024fcc04d66acf5702061497f6c     Tree: a182e010410b339651ca142457e98a402ff730e8     Branch: step/checks-r3b-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 7a418055, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The three working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 3 files. No `.dependency-cruiser.cjs`, `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. `pixels` reuses `runPixelProof`. No pixel logic was copied.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks tests and the smoke. With it unset, the Checks tests throw. That was not a product edit. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the three trial blobs above).
ℹ tests 1602
ℹ suites 9
ℹ pass 1602
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1602, floor 1602)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD eb5567f5 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1602.
`node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts tests/tools/checks-pixel-proof.test.ts tests/tools/checks-qa-verify.test.ts`: tests 20, pass 20, fail 0. The same 20 also passed inside that green run. The new test's shot checks do not need `PLAYWRIGHT_CORE`. Green itself ran with it set, because the earlier pixel and page tests use it.

## Step size
`bash scripts/step-size.sh eb5567f535762a8495d31dad3a146b82c0de491f` on the clean code tree: step-size: 111 changed lines (+108 -3) against eb5567f5: under 150: below the normal band
Exit 0. This is the guide's trial size, under the 400 hard cap. The band is under 150 because the trial is 111, not because a file was left out.
`bash scripts/step-size.sh 7a4180552c6f621549287da02f3af25bf3b2b822` prints step-size: 459 changed lines (+456 -3) against 7a418055: 400-500: needs a written reason in Decisions, exit 0. The extra 348 lines are the two kit docs this step did not author (the guide 246, the kit review 102). 111 + 348 = 459. The product diff is the 111. The three files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4267, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
`tools/play-stage` and `src` are unchanged from 7a418055, so the live page is the play-stage of that commit. A live `qa-verify pixels --served` on that built folder printed `qa-verify PASS`. The same command on a local HTTP URL of that folder, served by a separate static process, printed `qa-verify PASS`. A planted side-gutter PNG through `--shots` exited 1 with `pixels: shots/gutter.png: full-bleed: side gutter L=10 R=0`. A flat `#board` page through `--served` exited 1 with `pixels: 360x800@1 [default]: units-above-floor: accentPx 0 < 200`. `qa-verify phone` with two expected sets and one pasted block exited 1 with `phone: setup: missing expected set chrome-120`. Those runs were not committed.
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as Checks r3. The changed files live under tools/checks and tests, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was f025993bfbbb79732a59f7640b80066b013115e5, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
88d0d7ad8c04a97027d6c0161fe9fa8b08f84be2e53a419f7159cc5d2fd5a989  tests/tools/checks-qa-verify.test.ts
01cb4f8fb9b9685b9daeede01e0fbbb02116c408e9a63cf583614b3b311b4b2f  tools/checks/qa-verify.ts
Git blobs match the Files table: tests/FLOOR 3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0, the test 337aea3f2de4914a93994818aa179c8b1a077bb0, qa-verify.ts 78989983024022c6841b7310d3effdb2808483ab. The test file gained 1 test. The Checks r1, r2, r2b and r3 tests still pass. FLOOR 1601 to 1602.

## Helpers & self-review
- Helper 1: a read-only review of the pixels subcommand and the missing-set phone rule. Result: PASS. `runPixelProof` and `readJsonObj` are imported at tools/checks/qa-verify.ts:8. `USAGE` is at tools/checks/qa-verify.ts:12. The pixels parser is at tools/checks/qa-verify.ts:290. `runPixels` is at tools/checks/qa-verify.ts:315. The missing-set line is at tools/checks/qa-verify.ts:284. The new test is at tests/tools/checks-qa-verify.test.ts:111. The action gate is at tools/maker/home.ts:54, patchStage is at tools/maker/grid-patch.ts:105, saveStage is at tools/maker/home.ts:301, and Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The three working blobs match the Files table exactly. tests/FLOOR at the kit is still f70509d, qa-verify.ts at the kit is still cc3f2be, and the test at the kit is still 3861805. Step size against the kit is 111 (+108 -3), exit 0. Step size against 7a418055 is 459 because of the kit docs. The added lines have no new `??`. No new `kind ===`. No ellipsis or play-triangle added under tools/maker. tests/FLOOR is 1602. The b2s sums file is unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval` in the diff. `pixel-proof.ts` has no diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, pixels reusing `runPixelProof`, and the missing expected set: done. Live folder and HTTP `pixels` both printed `qa-verify PASS`. The planted gutter and the flat board exited 1 with `pixels:` reasons. The phone case exited 1 with `phone: setup: missing expected set`. Those checks were not committed. Acceptance step size 111 (+108 -3), under the 400 cap: done. Green 1602/0, floor 1602, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4267, HUD 0 px differ outside the board: done. Checks tests 20/20: done. The four pins and the remote gh-pages tip f025993b, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the three Files rows plus this hand-back set, done; G7 111 product lines, under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The three blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json` and the pins were not touched. No schema or version change. No new numeric default. `--served` maps to `page`.
The step-size command named in the guide, run against 7a418055, counts the kit docs as well as this step. The product count against the kit commit is the trial's 111. That is why the hand-back quotes both lines. The 459 line is the docs, not a product overrun, so no split is needed.
Law 12: no new `??` on the added lines.
Law 13: a thrown pixel error becomes one tagged reason. No extra timer.
The browser path for the b2s smoke and the live pixels check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after Checks r3b was started.
