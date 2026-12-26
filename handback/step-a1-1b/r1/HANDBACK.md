# Hand-back step-a1-1b r1
Step file: docs/maker/steps/step-a1-1b.md (sha256 667fd6cd9dfbc34296e30b0ba9e1f9caccac6277174200292669bc60a9dfe0dc, 450 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4 (the A1-1b r1 kit commit, and origin/main at the cut; parent fb7dea758824a8af53b0fde0957a93471812e58a, a docs-only child of the A1-1a merge)     Head commit: d4b89d024eaad3849ba1ea7fbca6160c76cfbdac     Tree: dad77e9e5273d336b5757a7879ce46ca710eecff     Branch: step/a1-1b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from fb7dea75, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `tools/`, `scripts/`, `package.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. Lint reports are not stored. Art Health lint II stays for A1-1c. The 1x readability gate, Bayer and textures, the reference palette and underlay, debug panels and Roll 4, and sel-out plus AO stay for A1-1d through A1-1h. The M1-M8 macros stay for 1c.3.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the four trial blobs above).
ℹ tests 1632
ℹ suites 9
ℹ pass 1632
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1632, floor 1632)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (206 modules, 583 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD bc68de8e is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1632.
`node --test tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: tests 12, pass 12, fail 0. The A1-1b file is 8 of those, including moss-crate with the pinned golden hash. The same 12 also passed inside that green run.

## Step size
`bash scripts/step-size.sh bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4` on the clean code tree: step-size: 347 changed lines (+346 -1) against bc68de8e: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh fb7dea758824a8af53b0fde0957a93471812e58a` prints step-size: 871 changed lines (+870 -1) against fb7dea75: over 500: rejected (split the step), exit 1. The extra 524 lines are the two kit docs this step did not author (the guide 450, the kit review 74). 347 + 524 = 871, and +346 + 524 = +870. The product diff is the 347. All four files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4309, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 206 modules, 583 dependencies, 0 violations. A1-1a was 205 modules and 581 dependencies. The extra module is `src/art/art-health.ts`. The extra edges are its import of `src/art/recipe-inspect.ts` and the re-export from `src/art/index.ts`. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change. The art-recipe v1 goldens were not edited.

## Shipped tests (sha256)
7c96c7264f178f5e46284b0b7267c525f305bb3e31f708f54a64c6e26ed7dcb3  tests/art/a1-1b-art-health-1.test.ts
e412ae5e715561073488e8ddc3237dcee55ac240666aeb4db3380b0885a122d3  src/art/art-health.ts
Git blobs match the Files table: src/art/art-health.ts 6deebaab76e3f14ca62c2ec96cc5fab166065ce5, src/art/index.ts d847fac21e4fed8405e62dcd34b72a0ee55cc04e, tests/FLOOR a3845ee0f581a914742258097bd0a7371df1814e, the A1-1b test b18797ceaf27f77bf38257129a983914bbea2bc6. The new test file has 8 tests. FLOOR 1624 to 1632.

## Helpers & self-review
- Helper 1: a read-only review of the six diagnostics, the defaults, the exports, and the deferred slices. Result: PASS. The only import is src/art/recipe-inspect.ts at src/art/art-health.ts:1. The six codes are at src/art/art-health.ts:5. `lintArtHealthI` is at src/art/art-health.ts:134. `ok` ignores info only at src/art/art-health.ts:166. `edgeClip` and `footRow` default off at src/art/art-health.ts:24 and src/art/art-health.ts:25. The pixel cap is at src/art/art-health.ts:69. The re-export is src/art/index.ts:9. Coverage bounds stay metrics. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The four working blobs match the Files table exactly. The kit blobs of the two existing files are still the diff index prefixes. Step size against the kit is 347 (+346 -1), exit 0. Step size against fb7dea75 is 871 because of the kit docs. The five new `??` rights are fields of `ART_HEALTH_DEFAULTS`. The test file adds no `??`. No two-statement line in art-health.ts. No raw colour. No `node:`, `fs`, `document`, `window` or `fetch` import. tests/FLOOR is 1632. The b2s sums file and `tools/art-bake/body.ts` are unchanged. recipe-bake.ts and recipe-inspect.ts are unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval`. check:diff findings 0. It changed nothing.
- Self-review: Done means, the six Part I diagnostics, the opt-in edge and foot checks, and the eight tests: done. 8/8 A1-1b tests pass, and 12/12 with the A1-1a file. moss-crate pixels stay the pinned golden. Acceptance step size 347 (+346 -1), 150-400 normal, under 350 and under 400: done. Green 1632/0, floor 1632, tools tsc 0, depcruise 0 (206 modules, 583 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4309, HUD 0 px differ outside the board: done. The four pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 347 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The four blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts` were not edited. No schema or version change. The art-recipe v1 goldens were not edited.
The step-size command named in the guide, run against fb7dea75, counts the kit docs as well as this step. The product count against the kit commit is the trial's 347. That is why the hand-back quotes both lines.
Law 12: every new `??` right is a field of `ART_HEALTH_DEFAULTS`.
Law 13: each finding's pixel list is capped at `maxReportPixels` 256. `orphanPixelCount` keeps the full count. No timer and no stored report.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A1-1b was started. Art Health lint II stays for A1-1c. The 1x readability gate, Bayer and textures, the reference palette and underlay, debug panels and Roll 4, and sel-out plus AO stay for A1-1d through A1-1h. The M1-M8 macros stay for 1c.3.
