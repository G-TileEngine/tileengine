# Hand-back step-c1 r1
Step file: docs/maker/steps/step-c1.md (r1, sha256 be1f71415140cb21111c4fcbebc8bb59e2d1d77a8114787549b27c06e79a82e8, 523 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: e08f342db0d4d2eef814727881822132a4fa4ba9 (the C1 kit commit, and origin/main at the cut; parent 494e7b5b90af936d7e5408fdb70d8b0c30db0b06, docs only)     Head commit: e30508e49a1e235a5127b9d84278d95c4305a7ad     Tree: 6eb13144bdcd249b1deb03dcada296264db133d6     Branch: step/c1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 494e7b5b, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eight working blobs match the reference diff's new index hashes. The Files table lists the base blob for a modified file and the trial blob for an added file, which is the guide's own wording. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 8 files. No `.dependency-cruiser.cjs`, `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `src/types/core-types.ts`, `tools/play-stage/board.ts`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the eight blobs above).
ℹ tests 1553
ℹ suites 1
ℹ pass 1553
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1553, floor 1553)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD e08f342d is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1553.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh e08f342db0d4d2eef814727881822132a4fa4ba9` on the clean code tree: step-size: 349 changed lines (+336 -13) against e08f342d: 150-400: normal
Exit 0. Under the 400 cap. Not measured against 494e7b5b. That would also count the kit's docs. The three new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4191, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The on-board difference is the look, as before. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. The count rose by the two new src modules (pixel-ui.ts and combat-cues.ts). The cruiser config was not edited and was not loosened.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
0ae029a0e074042d16e520755a285eef836b05a3e2ff3424f5d23dfc7ef14c16  tests/runtime/c1-combat-cues.test.ts
666600eb3d4c3354b072c7369230235ef1a4ff7fa89644dda01bc01ac9cd8a9b  src/runtime/scene/combat-cues.ts
62b7c5040354c6594e5270be8a16c4f47480b242c5b3807e6044294ca4438abc  src/runtime/render/pixel-ui.ts
Git blobs f8eb6803eaa8ded631107a90a0e09e9ea5c669c5, 4faa59623bc73ec7c6aa89bd629bf42c07adf376 and ecd2cad981acbacfc3606673dc31d949ae2d4288, the added-file trial blobs in the Files table. The modified files match the reference diff's new index hashes (index.ts 2c3f5ed, FLOOR 6b6c6e5, scene-fence 824ebd6, art.ts 392c37c, page.ts 88ca5dd). The new test file has 4 tests. The scene fence was updated and still passes. FLOOR 1549 to 1553.

## Helpers & self-review
- Helper 1: a read-only review of the cue latch, the clip points, the 5x7 font, the page wiring, and the kept gates. Result: PASS on all five points. COMBAT_CUES is at src/runtime/scene/combat-cues.ts:4. flushImpact is at src/runtime/scene/combat-cues.ts:55. readClipMeta is at src/runtime/scene/combat-cues.ts:20. The font and the bars are at src/runtime/render/pixel-ui.ts:13, src/runtime/render/pixel-ui.ts:51, src/runtime/render/pixel-ui.ts:56, src/runtime/render/pixel-ui.ts:66 and src/runtime/render/pixel-ui.ts:78. Reduced motion and shake are at tools/play-stage/page.ts:34. Cue pixels are served first at tools/play-stage/page.ts:37. The idle memo is at tools/play-stage/page.ts:105. driver.start is at tools/play-stage/page.ts:141, after the picture load. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the eight Files paths. The eight working blobs match the reference diff. The five modified files at the kit still have the Files table base prefixes. Step size 349 (+336 -13), exit 0, 150-400 normal. The three new files end with a newline. Every added `??` in src and tools has a named const, a member, or a call on the right. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1553. The b2s sums file is unchanged. combat-cues.ts has no whole-word hp or damage. check:diff findings 0. It changed nothing.
- Self-review: Done means, the atomic flush, the 4 px lunge and 3 px recoil, the death-hold cap of 8, the clip points and events, the 5x7 font, the bars and the contact ellipse, and the page wiring: done. match-link.ts stays pure. board.ts was not edited. The maker action gate, the save flushes and the persistent stage DOM stay. Acceptance step size 349 (+336 -13), 150-400 normal, under the 400 cap: done. Green 1553/0, floor 1553, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4191, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eight Files rows plus this hand-back set, done; G7 349 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eight blobs match the reference diff. The Files table's modified-file blobs are the blobs at the kit, as the guide says. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/sim`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `src/types/core-types.ts`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named consts, members, or calls.
Law 13: pending impacts, pops, kicks and death-hold ghosts are capped at 8. The pixel cache is capped at 64. The idle cue world is one memo.
The scene file uses val and amount. It does not use the fenced words hp or damage.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after C1 was started.
