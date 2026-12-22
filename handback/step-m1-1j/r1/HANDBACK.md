# Hand-back step-m1-1j r1
Step file: docs/maker/steps/step-m1-1j.md (r1, sha256 a47bc90923f88d34d85413fd858e78bb491ec6b9f4ad4cf08d85dffdad148925, 578 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 65ae2631e6b18759b646ce5baf8ac3132a1680d7 (the M1-1j kit commit, and origin/main at the cut; parent afeb2ca7b6a9940954230cd81c3e518b8931c8a7, docs only, the guide plus the QA kit review)     Head commit: cfbb88b57e3e9dc30d7165115ec902f1dad101e2     Tree: 9dd72660b51baa513c0b0f38b90fc74927e41d72     Branch: step/m1-1j-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from afeb2ca7, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the ten blobs above).
ℹ tests 1509
ℹ suites 0
ℹ pass 1509
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1509, floor 1509)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (202 modules, 571 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 65ae2631 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1509.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 65ae2631e6b18759b646ce5baf8ac3132a1680d7` on the clean code tree: step-size: 328 changed lines (+309 -19) against 65ae2631: 150-400: normal
Exit 0. The count is the guide's 328, under the 350 target and the 400 cap. Not measured against afeb2ca7. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18948, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The b2s folder and its SHA256SUMS were not edited. The drawer still carries class tool-sheet, which the smoke waits for.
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
7720afbd696d3289f23f309a4eb9030e02f61fa2f0fe272eb071a262a6110bd6  tests/tools/m1-1j-drawer.test.ts
Git blob 40b8e6ae01f16888868e425d8cf62e82ae306258, the Files table. The step file pins that blob, not a separate tests sha256 table. The new file has 4 tests. m1-1h-chrome.test.ts and re1d-editor-recipes.test.ts were updated and still pass. FLOOR 1505 to 1509.

## Helpers & self-review
- Helper 1: a read-only review of the shared drawer, search, pack chips, kept scroll, Map Overview, the gate and the save flushes. Result: PASS on all six points. The drawer markup is at tools/maker/drawer.ts:50. Paint uses it at tools/maker/tool-bar.ts:46 and Objects at tools/maker/tool-bar.ts:55. Nothing matches is at tools/maker/drawer.ts:43. The scroll cap is at tools/maker/drawer.ts:10 and the oldest key is dropped at tools/maker/drawer.ts:31. Scroll is stored at tools/maker/home.ts:71. The Map pill sends s:map at tools/maker/chrome.ts:8. The overview opens at tools/maker/stage.ts:550 and is drawn at tools/maker/drawer.ts:70. A minimap tap is at tools/maker/home.ts:635. The action gate is at tools/maker/home.ts:51 and saveStage is at tools/maker/home.ts:262. The chip row does not shrink at tools/maker/app.css:160. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the ten Files paths. The ten blobs match the Files table. Step size 328 (+309 -19), exit 0, 150-400 normal. Added `??` in tools use named consts or the character being escaped. No new `⋯` or `▶` in tools/maker. tests/FLOOR is 1509. The b2s sums file is unchanged. check:diff findings 0. It changed nothing.
- Self-review: Done means, the shared searchable drawer for Paint, Walls and Objects, the five pack chips, kept search and scroll, and the Map Overview with a minimap, tap-to-centre, Fit and recentre, Stages & maps and Close: done. The Recentre pill and the Camera lens still fit and recentre. Every earlier action, the persistent stage DOM, MakerCommand Undo/Redo, the action gate and the save flushes stay. Acceptance step size 328 (+309 -19), 150-400 normal, under the 350 target and the 400 cap: done. Green 1509/0, floor 1509, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18948, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows plus this hand-back set, done; G7 328 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The ten blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change. No Fantasy or Neon pack content, drawer snap heights, Units drawer, radial wheel, Horizon picker or effectTier editor. Search, chip and scroll stay in memory for the session and are not saved in the project.
Law 12: no new bare literal to the right of `??` in tools. The rights are `NO_KEY`, `NO_CHIP`, `NO_STATE`, `NO_SCROLL` and the character being escaped.
Law 13: the kept-scroll map is capped at 16 keys at tools/maker/drawer.ts:10. The oldest key is dropped at tools/maker/drawer.ts:31. The search box is 44 px at tools/maker/app.css:159.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1k (contextual radial wheel), the pack contents, drawer snap heights and the Units drawer were not started.
