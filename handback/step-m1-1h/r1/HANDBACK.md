# Hand-back step-m1-1h r1
Step file: docs/maker/steps/step-m1-1h.md (r1, sha256 98b98d51146134b0f0840a735d6654ba64d48dd05c7f9ad01312c48a5c475df2, 737 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 08685e25e06b419657a8ae142520b247d9f06c98 (the M1-1h kit commit, and origin/main at the cut; parent fdd8ee72699ba33347479473801c279cad43daae, docs only, the guide plus the QA kit review)     Head commit: 40f7c81f47a1387857e91b7b59128392d7027b04     Tree: ada9465c5da852ee75f7e77469d452b6bae58011     Branch: step/m1-1h-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from fdd8ee72, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seventeen blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 17 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the seventeen blobs above).
ℹ tests 1501
ℹ suites 0
ℹ pass 1501
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1501, floor 1501)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 571 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 08685e25 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1501.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 08685e25e06b419657a8ae142520b247d9f06c98` on the clean code tree: step-size: 338 changed lines (+307 -31) against 08685e25: 150-400: normal
Exit 0. The count is the guide's 338, under the 350 target and the 400 cap. Not measured against fdd8ee72. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18943, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. The dock still carries class toolbar, which the smoke waits for.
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
depcruise: 202 modules, 571 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
62985733b0d30b22b5595ac6fd6b457b3fcd0f2be3ef51cc4fb6822d5485c628  tests/tools/m1-1h-chrome.test.ts
Git blob 7d2a65713f5591145e614b9baa77e3d2dce431f0, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 5 tests. f4a-tools.test.ts and f2a2-menu-kit.test.ts were updated and still pass. FLOOR 1496 to 1501.

## Helpers & self-review
- Helper 1: a read-only review of the dock, the pills, studioShell, Recentre, the Empty template, the title fallback, the resize clamp, the gate and the save flushes. Result: PASS on all six points. `dockBar` is at tools/maker/chrome.ts:17 and the toolbar class is at tools/maker/chrome.ts:25. The pill actions are at tools/maker/chrome.ts:8 and `pillBar` is at tools/maker/chrome.ts:28. Walls and Move are at tools/maker/stage.ts:536. Rules hands on at tools/maker/stage.ts:477 and the More prefix is at tools/maker/stage.ts:540. The first More row is at tools/maker/tool-bar.ts:72. `studioShell` is at tools/maker/studio.ts:38. The Unit editor mounts at tools/maker/home.ts:106. `studioBack` is at tools/maker/home.ts:162 and `studioOpen` is at tools/maker/home.ts:174. Recentre is at tools/maker/app.css:127. `starterGround` keeps one bare layer at tools/maker/starter.ts:103. The title fallback is at tools/maker/stage.ts:214. The resize clamp is at tools/maker/home.ts:593. The action gate is at tools/maker/home.ts:49 and `saveStage` is at tools/maker/home.ts:230. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the seventeen Files paths. The seventeen blobs match the Files table. Step size 338 (+307 -31), exit 0, 150-400 normal. Added `??` in tools use named consts or a field, never a bare literal. No new `kind ===` and no `⋯` or `▶` in tools/maker. tests/FLOOR is 1501. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, six dock slots, four pills, studioShell with Back to Stage, Recentre clear of the Done chip, the Empty map 14x18 with one empty ground layer, first paint fills that layer, the title fallback and the resize clamp: done. Every earlier action, the persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 338 (+307 -31), 150-400 normal, under the 350 target and the 400 cap: done. Green 1501/0, floor 1501, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18943, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seventeen Files rows plus this hand-back set, done; G7 338 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seventeen blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. No side rail, Project Settings, theme toggle, drawer, Map Overview, radial wheel or pause sheet.
Law 12: no new bare literal to the right of `??` in tools. The rights are `NO_COLS`, `row.assetId`, `NO_NAME`, `MORE_DOCK`, `NO_TOOL` and `MORE_PILL`.
Law 13: the dock and the pills are one string per draw. The Studio snapshot is one remembered stage. Nothing retained grows with frames.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1i (side rail, Lighting lens, Project Settings, theme toggle), M1-1j and M1-1k were not started. Undo after resize stays a carried note, as the guide left it out.
