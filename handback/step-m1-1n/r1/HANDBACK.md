# Hand-back step-m1-1n r1
Step file: docs/maker/steps/step-m1-1n.md (r1, sha256 993430d2a2a65e53e5bbee6b36a0b6cce136e52f65e49f2a0a04bf4954f0175e, 737 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 6a13b176fb7a6e3537bcbb249e15f6c677da26eb (the M1-1n kit commit, and origin/main at the cut; parent 534657b810a9bf2732415dddf269693270d3de9c, docs only, the guide)     Head commit: 4a88a708a7466f582df95ee82da14c313ceaf639     Tree: 0a090fd6d7bf15109e38d31bc2c88df6718e0bf6     Branch: step/m1-1n-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 534657b8, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The twelve blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 12 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/runtime`, `src/editor`, `tools/play-stage`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the twelve blobs above).
ℹ tests 1533
ℹ suites 0
ℹ pass 1533
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1533, floor 1533)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 572 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 6a13b176 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1533.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 6a13b176fb7a6e3537bcbb249e15f6c677da26eb` on the clean code tree: step-size: 349 changed lines (+304 -45) against 6a13b176: 150-400: normal
Exit 0. The count is the guide's 349, under the 350 target and the 400 cap. Not measured against 534657b8. That would also count the kit's docs. Before the new test was committed, `wc -l` on that file (it has no trailing newline) reported one line short; the committed numstat is the 349 above.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4183, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
a5d3e38b5e087f6f0b1a06560d8e36c151eb717e95f80cefc6941876bef785cd  tests/tools/m1-1n-tray-erase-events.test.ts
Git blob 7b283e1ba48be387e02def90830b100e7c5197a8, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 5 tests. Five existing Maker tests were updated and still pass. FLOOR 1528 to 1533.

## Helpers & self-review
- Helper 1: a read-only review of the tray, Erase, Events, and the kept gates. Result: PASS on all four points. Minimize is at tools/maker/drawer.ts:78. The collapsed strip is at tools/maker/drawer.ts:73. The key cap is SCROLL_KEYS_MAX at tools/maker/drawer.ts:10. DOCK_CAPS is at tools/maker/chrome.ts:6. The erase strip is at tools/maker/tool-bar.ts:102. The erase tap records one map-and-stage undo at tools/maker/stage.ts:541 and never touches units. Events lists Stairs, Door and Gate at tools/maker/tool-bar.ts:105. The link tail is at tools/maker/stage.ts:247. Linked cells take .cell.ev at tools/maker/app.css:195. The side rail tucks while Erase or Events is active at tools/maker/stage.ts:451. Add here stays unit placement at tools/maker/stage.ts:436. The action gate is at tools/maker/home.ts:55, saveStage is at tools/maker/home.ts:280, and patchStage stays at tools/maker/home.ts:95. Play stays aria-label Test at tools/maker/chrome.ts:39. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the twelve Files paths. The twelve blobs match the Files table. The one added `??` in tools uses the named const STAGE_FALLBACK. No new `kind ===` and no `⋯` or `▶` in tools/maker. No new colour literal outside tokens.css. tests/FLOOR is 1533. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the collapsible tray, Paint Erase Events More, the erase strip, Events as the one home for stage links, and Add here as unit placement only: done. The persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 349 (+304 -45), 150-400 normal, under the 350 target and the 400 cap: done. Green 1533/0, floor 1533, tools tsc 0, depcruise 0 (202 modules, 572 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4183, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the twelve Files rows plus this hand-back set, done; G7 349 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The twelve blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/runtime`, `src/editor`, `tools/play-stage`, `tools/f3c-trial`, `tools/f3c-b-trial` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. The deferred Test-camera slice and Slice D were not started.
Law 12: no new bare literal to the right of `??` in tools. The one added right is STAGE_FALLBACK.
Law 13: minimized drawer keys and scroll keys are capped at 16. The tray is one string per draw. The erase undo stores one map and one stage. Nothing retained grows with frames.
The guide's non-blocking note stands: the collapsed Objects strip shows the stored art label, not friendlyName. That is the reference blob, not a change.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
The deferred Test-camera slice and M1-1o were not started.
