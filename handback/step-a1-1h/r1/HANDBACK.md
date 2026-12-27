# Hand-back step-a1-1h r1
Step file: docs/maker/steps/step-a1-1h.md (sha256 0ecd930b277bea19aa8a7a0c601b39745e7e2debc7041e408100f969c8b0e79b, 369 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: b3d1df61278ef470a855e8af09b5288c65f43c64 (the A1-1h r1 kit commit, and origin/main at the cut; parent 6d03acd70ffdcd1f6c089a2ffad83a49a84f0915, a docs-only child of the A1-1g merge)     Head commit: 7945a55bfb56a7aa99f19c744e6c30640317a707     Tree: dead94a3cfec92d8be7250863e70865c0b250996     Branch: step/a1-1h-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 6d03acd7, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `src/art/debug-panels.ts`, `src/art/ref-palette.ts`, `src/art/shade-modes.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/sprite.ts`, `src/art/palette.json`, `tools/`, `scripts/`, `package.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Recipe-driven v2 finish wiring stays for A2-1c. The M1-M8 macros stay for 1c.3. The Sketchbook screens stay for 1c.4. The `outline: "ink"` field is not added.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the four trial blobs above).
ℹ tests 1664
ℹ suites 9
ℹ pass 1664
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1664, floor 1664)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (212 modules, 609 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD b3d1df61 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1664.
`node --test tests/art/a1-1h-sel-out.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a1-1f-ref-palette.test.ts tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: tests 44, pass 44, fail 0. The A1-1h file is 5 of those, including moss-crate at tile 32 and 48 with the pinned golden hash. The same 44 also passed inside that green run.

## Step size
`bash scripts/step-size.sh b3d1df61278ef470a855e8af09b5288c65f43c64` on the clean code tree: step-size: 259 changed lines (+258 -1) against b3d1df61: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 6d03acd70ffdcd1f6c089a2ffad83a49a84f0915` prints step-size: 711 changed lines (+710 -1) against 6d03acd7: over 500: rejected (split the step), exit 1. The extra 452 lines are the two kit docs this step did not author (the guide 369, the kit review 83). 259 + 452 = 711, and +258 + 452 = +710. The product diff is the 259. All four files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4333, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 212 modules, 609 dependencies, 0 violations. A1-1g was 211 modules and 604 dependencies. The extra module is `src/art/sel-out.ts`. The extra edges are its four imports under `src/art/` (`blocks.ts`, `palette.ts`, `recipe-inspect.ts`, `recipe-validate.ts`) plus the re-export from `src/art/index.ts`. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change. The art-recipe v1 goldens were not edited. `src/art/debug-panels.ts` stays blob 63c0b9066fdefad59622b32044d516cd76e0b822. `src/art/ref-palette.ts` stays blob fe4b850d35a5c72cd3312513476047473ce65b29. `src/art/shade-modes.ts` stays blob 0a91fb980fd9293b5035ffd389d0e47c55436e32.

## Shipped tests (sha256)
e0b64dfcaeea7c523ec4c90bf450883768faf327f5d0e2c0c414be91215c992c  tests/art/a1-1h-sel-out.test.ts
94d56e5191f6241a7ccc2d4bac09bd06e4e8e0ce3798a311232bae80933b250c  src/art/sel-out.ts
Git blobs match the Files table: src/art/sel-out.ts 01586bc7cba9ed7217c63c162905e8b63fff7692, src/art/index.ts ddbd636f46c5a6bf5cf4ec394ace17b3b38a0e65, tests/FLOOR eeda1003324b0b4f81e476a28ae6e5afd6b5673a, the A1-1h test cbcd69c18f55101c4d9786d811868805a14e71ce. The new test file has 5 tests. FLOOR 1659 to 1664.

## Helpers & self-review
- Helper 1: a read-only review of the boundary, the crease, the clamps, and the deferred slices. Result: PASS on points 1, 2 and 4. Point 3 is a FAIL that is the guide's own reference, left unchanged so the blob stays `01586bc7cba9ed7217c63c162905e8b63fff7692`. At src/art/sel-out.ts:118, `colours[next] ?? NO_RGB` writes `[0, 0, 0]` when the stored step is a non-integer such as `1.5`, because `stepShown` keeps a stored step that is `>= 0` and that index is then missing from the ramp. Integer locked steps and auto-shade steps do not take that path. The rest of the point matches the guide: authored pixels at src/art/sel-out.ts:29, the 4-connected front test at src/art/sel-out.ts:45, AO spread at src/art/sel-out.ts:63, radius clamp at src/art/sel-out.ts:130, finish order at src/art/sel-out.ts:133, and the empty result at src/art/sel-out.ts:26. The re-export is src/art/index.ts:15. recipe-bake.ts, recipe-inspect.ts, sprite.ts, shade-modes.ts, debug-panels.ts and palette.json were not edited. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The four working blobs match the Files table exactly. The earlier art blobs are unchanged. The kit blobs of the two existing files are still the diff index prefixes. Step size against the kit is 259 (+258 -1), exit 0. Step size against 6d03acd7 is 711 because of the kit docs. The new `??` rights are named consts (`NO_OP`, `ZERO`, `D.roleNone`, `NO_MAT`, `D.autoStep`, `NONE`, `NO_RGB`, `OFF`, `NO_AO`). The test file's `??` use `ZERO`, `NO_CELL` and `NO_RGB`. No two-statement line in sel-out.ts. No `node:`, `fs`, `document`, `window`, `canvas` or `fetch` import. tests/FLOOR is 1664. The b2s sums file and `tools/art-bake/body.ts` are unchanged. No `shadowBlur`, Gaussian, `setTimeout`, `setInterval` or `Math.random`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the sel-out boundary, the contact AO crease, the finish helper, and the five tests: done. 5/5 A1-1h tests pass, and 44/44 with the A1-1a through A1-1g files. moss-crate pixels stay the pinned golden at tile 32 and 48. Acceptance step size 259 (+258 -1), 150-400 normal, under 350 and under 400: done. Green 1664/0, floor 1664, tools tsc 0, depcruise 0 (212 modules, 609 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4333, HUD 0 px differ outside the board: done. The four pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 259 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The four blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/sprite.ts`, `src/art/shade-modes.ts`, `src/art/debug-panels.ts` and `src/art/palette.json` were not edited. No schema or version change. The art-recipe v1 goldens were not edited.
The step-size command named in the guide, run against 6d03acd7, counts the kit docs as well as this step. The product count against the kit commit is the trial's 259. That is why the hand-back quotes both lines.
Law 12: every new `??` right is a named const.
Law 13: a non-positive, non-integer or oversized side, or a short buffer, returns an empty result. The side cap is 256. AO radius is clamped to 0..2. Integer drops stop at ramp step 0. Caller buffers are copied, never written.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A1-1h was started. Recipe-driven v2 finish wiring stays for A2-1c. The M1-M8 macros stay for 1c.3. The Sketchbook screens stay for 1c.4.
