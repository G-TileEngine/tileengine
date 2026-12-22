# Hand-back step-m1-1l r1
Step file: docs/maker/steps/step-m1-1l.md (r1, sha256 9ef0e853a6bd9e40a57b639424c5a39e18800bee1a6b533bba9379b62e694e9e, 775 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: f39b5b4833975f5dc385fea77c14ee42725d2d49 (the M1-1l kit commit, and origin/main at the cut; parent b10091b0c4229a9a5e5f9ce6241426193ad1147e, docs only, the guide plus the QA kit review)     Head commit: a6071264400b7d6d0e0a763de153e09dfba5187c     Tree: a4de35de113b03525362b57764cffb0aec9c642d     Branch: step/m1-1l-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from b10091b0, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The twenty blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 20 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/runtime`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the twenty blobs above).
ℹ tests 1524
ℹ suites 0
ℹ pass 1524
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1524, floor 1524)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 572 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD f39b5b48 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1524.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh f39b5b4833975f5dc385fea77c14ee42725d2d49` on the clean code tree: step-size: 289 changed lines (+208 -81) against f39b5b48: 150-400: normal
Exit 0. The count is the guide's 289, under the 350 target and the 400 cap. Not measured against b10091b0. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4179, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 202 modules, 572 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
9de3e7c08f880031d10cbd0cba2907a07f403e6141f794e40aba222a457023f8  tests/tools/m1-1l-chrome-cleanup.test.ts
Git blob f08e52c8365dfd912161b6a473f3e87af369fa2c, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 5 tests. Ten existing Maker tests were updated and still pass. FLOOR 1519 to 1524.

## Helpers & self-review
- Helper 1: a read-only review of the top row, the rail, the Map Overview zoom, the staleRev fix and the ask guard. Result: PASS on all five points. The stage pill is at tools/maker/stage.ts:410. The Undo and Redo split is at tools/maker/chrome.ts:35. The redo glyph is at tools/maker/icons.ts:4. The banner clearance is at tools/maker/app.css:84. The spriteless token is at tools/maker/app.css:46. The radial clamp measures the pills and the stage pill at tools/maker/home.ts:129. rail:view and rail:hud are at tools/maker/registry.ts:16. View and Art is drawn at tools/maker/rail.ts:44. Zoom out and zoom in are at tools/maker/drawer.ts:70. savedRev is at tools/maker/stage.ts:146. The paint chain returns the fresh host at tools/maker/stage.ts:689. The ask sheet opens only when the banner is null at tools/maker/stage.ts:878. The action gate is at tools/maker/home.ts:55 and saveStage is at tools/maker/home.ts:280. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the twenty Files paths. The twenty blobs match the Files table. Step size 289 (+208 -81), exit 0, 150-400 normal. The one added `??` in tools uses the named const MORE_PILL. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal outside tokens.css. tests/FLOOR is 1524. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the floating stage pill, the split Undo and Redo capsule, Play still labelled Test, the five re-anchored stage rules, View and Art, the gated hud row, Map Overview zoom, the staleRev sync and the ask-sheet guard: done. The persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 289 (+208 -81), 150-400 normal, under the 350 target and the 400 cap: done. Green 1524/0, floor 1524, tools tsc 0, depcruise 0 (202 modules, 572 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4179, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the twenty Files rows plus this hand-back set, done; G7 289 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The twenty blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/runtime`, `tools/f3c-trial`, `tools/f3c-b-trial` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. Slice B, Slice C and Slice D were not started.
Law 12: no new bare literal to the right of `??` in tools. The one added right is MORE_PILL.
Law 13: the top row is one string per draw. savedRev reads the tree that was just written. Nothing retained grows with frames.
The remaining `--header-h` rule is the non-stage top bar at tools/maker/app.css:3. The unit token uses tokens.css variables only at tools/maker/app.css:46.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1m (bottom dock slimming), M1-1n and M1-1o were not started.
