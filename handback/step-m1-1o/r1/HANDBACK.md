# Hand-back step-m1-1o r1
Step file: docs/maker/steps/step-m1-1o.md (r1, sha256 1c0f9f206b1ef12221837451dc183649e16e095862a2b348504cc8a598c8ea44, 508 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 0e7b6eed5703ba316a37f1fb7d4f7f30d5d328ab (the M1-1o kit commit, and origin/main at the cut; parent 9ebd5790fff1b1cf6c0ad7da7f2b557d29b187f1, docs only, the guide)     Head commit: 2693b6e392eeb5bc46adcfdecc48ad2c2db4da60     Tree: 5e00728ae885330bf9202e258c83e59a6a7925ae     Branch: step/m1-1o-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 9ebd5790, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The twelve blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 12 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/art`, `src/runtime`, `src/editor`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The only `tools/play-stage` files changed are `camera-touch.ts` and `page.ts`. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the twelve blobs above).
ℹ tests 1537
ℹ suites 0
ℹ pass 1537
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1537, floor 1537)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 572 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 0e7b6eed is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1537.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 0e7b6eed5703ba316a37f1fb7d4f7f30d5d328ab` on the clean code tree: step-size: 254 changed lines (+240 -14) against 0e7b6eed: 150-400: normal
Exit 0. Under the 400 cap. Not measured against 9ebd5790. That would also count the kit's docs. Both new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4185, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
fe9901e04b202a9173fd248e183d95f36e34740d81b2287c9b9512d724c75153  tests/tools/m1-1o-toybox-play-units.test.ts
Git blob 3953f34f1938569578b8f0e67924aef4f03b8948, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 4 tests. The radial wedges helper was updated and still passes. FLOOR 1533 to 1537.

## Helpers & self-review
- Helper 1: a read-only review of Test framing, the toy tokens, the picture icons, the dock and radial wiring, and the kept gates. Result: PASS on all five points. backingOf is at tools/play-stage/camera-touch.ts:11. centreTarget is at tools/play-stage/camera-touch.ts:20. band uses backingOf at tools/play-stage/page.ts:44. Recentre restores the fitted zoom and the centre at tools/play-stage/page.ts:83. The seat key is at tools/play-stage/page.ts:58. Dock data-tone sits after aria-pressed at tools/maker/chrome.ts:29. Pills stay monochrome and Play stays aria-label Test at tools/maker/chrome.ts:45. Radial wedges carry a span label at tools/maker/radial.ts:42. Studio cards use toyBadge at tools/maker/tool-bar.ts:89. Add here keeps btn ghost at tools/maker/stage-sheets.ts:9. The hub pill is at tools/maker/app.css:213. The press dip is at tools/maker/app.css:203. The action gate is at tools/maker/home.ts:55, saveStage is at tools/maker/home.ts:280, and patchStage stays at tools/maker/home.ts:95. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the twelve Files paths. The twelve blobs match the Files table. Step size 254 (+240 -14), exit 0, 150-400 normal. Both new files end with a newline. The one added `??` in tools uses the named const DEFAULT_STUDIO_ART. icons.ts PATHS are unchanged. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal outside tokens.css. tests/FLOOR is 1537. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the backing size, the map-centre fallback, Recentre, the toy tokens in all three theme blocks, the offline picture icons, and the dock, radial, studio and Add-here wiring: done. The persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 254 (+240 -14), 150-400 normal, under the 400 cap: done. Green 1537/0, floor 1537, tools tsc 0, depcruise 0 (202 modules, 572 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4185, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the twelve Files rows plus this hand-back set, done; G7 254 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The twelve blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/art`, `src/runtime`, `src/editor` and `handoff/steps/tests/step-f3c-b2s` were not touched. The deferred P1 and P2 audit items were not started. No schema or version change.
Law 12: no new bare literal to the right of `??` in tools. The one added right is DEFAULT_STUDIO_ART.
Law 13: the toy icons are one static table. backingOf and centreTarget allocate nothing that grows with frames. The seat key is one string.
icons.ts PATHS stay monochrome. Fill stays only on play and more. Colour literals for the new skin live only in tokens.css.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
The post-M1-1o clean-code and regression sweep was not started.
