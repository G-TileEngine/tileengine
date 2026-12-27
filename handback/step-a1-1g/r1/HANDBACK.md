# Hand-back step-a1-1g r1
Step file: docs/maker/steps/step-a1-1g.md (sha256 cbf03b5044f012b26e2208f360459a1b44bcb3d1cdfc5f6f923be15430f1bd46, 425 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 6c4a83fdcaca53dae04cbf1078020b52f70ccc1e (the A1-1g r1 kit commit, and origin/main at the cut; parent 38de10351db04af2ce43f38dafd11241196ebe5b, a docs-only child of the A1-1f merge)     Head commit: de2ba45aca2afbe0a0e08566395991ee84fa6b11     Tree: eca3b4870562da0e782ceefdef252fdba4c716c4     Branch: step/a1-1g-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 38de1035, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/palette.json`, `tools/`, `scripts/`, `package.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Sel-out plus AO stays for A1-1h. The Sketchbook panel toggle, diagnostic tabs and Roll 4 strip stay with the UX-owned Sketchbook screens. The v2 vary nudges and the normal/height view wait for Wave 2. The M1-M8 macros stay for 1c.3.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the four trial blobs above).
ℹ tests 1659
ℹ suites 9
ℹ pass 1659
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1659, floor 1659)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (211 modules, 604 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 6c4a83fd is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1659.
`node --test tests/art/a1-1g-panels-variants.test.ts tests/art/a1-1f-ref-palette.test.ts tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: tests 39, pass 39, fail 0. The A1-1g file is 4 of those, including moss-crate at tile 32 with the pinned golden hash, the JCS canonical hash, and the four contract slot seeds. The same 39 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 6c4a83fdcaca53dae04cbf1078020b52f70ccc1e` on the clean code tree: step-size: 312 changed lines (+311 -1) against 6c4a83fd: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh 38de10351db04af2ce43f38dafd11241196ebe5b` prints step-size: 823 changed lines (+822 -1) against 38de1035: over 500: rejected (split the step), exit 1. The extra 511 lines are the two kit docs this step did not author (the guide 425, the kit review 86). 312 + 511 = 823, and +311 + 511 = +822. The product diff is the 312. All four files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4329, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 211 modules, 604 dependencies, 0 violations. A1-1f was 210 modules and 595 dependencies. The extra module is `src/art/debug-panels.ts`. The extra edges are its eight imports under `src/art/` (`art-health.ts`, `art-health-2.ts`, `palette.ts`, `readability.ts`, `recipe-inspect.ts`, `recipe-validate.ts`, `recipe-bake.ts`, `ref-palette.ts`) plus the re-export from `src/art/index.ts`. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change. The art-recipe v1 goldens were not edited. `src/art/art-health.ts` stays blob 6deebaab76e3f14ca62c2ec96cc5fab166065ce5. `src/art/art-health-2.ts` stays blob 8c5257da174483cb1551f14b29acbecd1e4f6986. `src/art/readability.ts` stays blob 7418b1efe6275216c3c1bad415e6226ffe38dea8. `src/art/shade-modes.ts` stays blob 0a91fb980fd9293b5035ffd389d0e47c55436e32. `src/art/ref-palette.ts` stays blob fe4b850d35a5c72cd3312513476047473ce65b29.

## Shipped tests (sha256)
8427da2d298c5dcf738da667362768625ae4e140a9dd17d0f1cb73e4510ba5ac  tests/art/a1-1g-panels-variants.test.ts
d90f138d990912a8d4e43fdf443b8ec3cb436123839b273dd24dcce63436c389  src/art/debug-panels.ts
Git blobs match the Files table: src/art/debug-panels.ts 63c0b9066fdefad59622b32044d516cd76e0b822, src/art/index.ts ae305e611034d30fed87e52853b5e31ac969dd76, tests/FLOOR df05bdc04b0e017b717e28adf589a1b233fa559c, the A1-1g test d1bbe8cf7c64aaf95e1fd24bb4573178a84287da. The new test file has 4 tests. FLOOR 1655 to 1659.

## Helpers & self-review
- Helper 1: a read-only review of the four panels, the diagnostic views, Roll 4, and the deferred slices. Result: PASS. The imports are at src/art/debug-panels.ts:1. The defaults are at src/art/debug-panels.ts:9. The silhouette is at src/art/debug-panels.ts:39. The value check is at src/art/debug-panels.ts:52. The stage zoom is at src/art/debug-panels.ts:65. The onion panel is at src/art/debug-panels.ts:82. The op-id view is at src/art/debug-panels.ts:113. The lint overlay is at src/art/debug-panels.ts:131. The empty-panel bound is at src/art/debug-panels.ts:27. `rollVariants` is at src/art/debug-panels.ts:167. The re-export is src/art/index.ts:14. art-health.ts, art-health-2.ts, readability.ts, shade-modes.ts, ref-palette.ts and palette.json were not edited. No `Math.random`. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The four working blobs match the Files table exactly. The earlier art blobs are unchanged. The kit blobs of the two existing files are still the diff index prefixes. Step size against the kit is 312 (+311 -1), exit 0. Step size against 38de1035 is 823 because of the kit docs. The new `??` rights are named consts (`NO_HEX`, `ZERO`, `NO_OP`, `NO_PARAMS`). The test file's `??` use `ZERO` and `NO_SEED`. No two-statement line in debug-panels.ts. No `node:`, `fs`, `document`, `window`, `canvas` or `fetch` import. tests/FLOOR is 1659. The b2s sums file and `tools/art-bake/body.ts` are unchanged. No `shadowBlur`, Gaussian, `setTimeout`, `setInterval` or `Math.random`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the four panels, the two diagnostic views, Roll 4, and the four tests: done. 4/4 A1-1g tests pass, and 39/39 with the A1-1a through A1-1f files. moss-crate pixels stay the pinned golden. The canonical hash matches the JCS vector. Acceptance step size 312 (+311 -1), 150-400 normal, under 350 and under 400: done. Green 1659/0, floor 1659, tools tsc 0, depcruise 0 (211 modules, 604 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4329, HUD 0 px differ outside the board: done. The four pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 312 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The four blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts` and `src/art/palette.json` were not edited. No schema or version change. The art-recipe v1 goldens were not edited.
The step-size command named in the guide, run against 38de1035, counts the kit docs as well as this step. The product count against the kit commit is the trial's 312. That is why the hand-back quotes both lines.
Law 12: every new `??` right is a named const.
Law 13: a non-positive, non-integer or oversized side, or a short buffer, returns an empty panel. The side cap is 256. Roll 4 keeps one bake per slot and uses SHA-256 slot seeds, never `Math.random`. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A1-1g was started. Sel-out plus AO stays for A1-1h. The M1-M8 macros stay for 1c.3.
