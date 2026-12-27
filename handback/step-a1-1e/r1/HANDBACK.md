# Hand-back step-a1-1e r1
Step file: docs/maker/steps/step-a1-1e.md (sha256 c86388e614912e5ea7b6397db06fcdc38adbaf6268bc1c3d83f6d3b97368b7bd, 450 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 0017a0f589251da03f76256a663d2e8e883f6689 (the A1-1e r1 kit commit, and origin/main at the cut; parent b30b30906dbc11a7755017f12310b6b1e45cee15, a docs-only child of the A1-1d merge)     Head commit: a84cebe7d7a6b83ebc1f2ccb0be7c7c7d119f87b     Tree: e6f39a75dce7a63d0aa965ad4e8fd160bb0f0aed     Branch: step/a1-1e-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from b30b3090, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The four working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `.dependency-cruiser.cjs`, `src/core/`, `src/sim/`, `src/types/core-types.ts`, `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `tools/`, `scripts/`, `package.json`, `tools/art-bake/body.ts` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No new dependency. No recipe reads `shade.texture` or `dither`. The reference palette and underlay, debug panels and Roll 4, and sel-out plus AO stay for A1-1f through A1-1h. Recipe-driven dither and textures wait for A2-1c. Seamless tiles and autotile dithered edges wait for A2-1g and A2-1h. The M1-M8 macros stay for 1c.3.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smoke. The b2s kit working-tree modes were set to 644 for files and 755 for folders so the lock check matches `--file-mode 644`. Git does not store that difference, and it was not committed. `npm run green` exited 0 on the tree that was committed as the code head (the four trial blobs above).
ℹ tests 1651
ℹ suites 9
ℹ pass 1651
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1651, floor 1651)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (209 modules, 593 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 0017a0f5 is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1651.
`node --test tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: tests 31, pass 31, fail 0. The A1-1e file is 6 of those, including moss-crate at tile 32 and 48 with the pinned golden hash. The same 31 also passed inside that green run.

## Step size
`bash scripts/step-size.sh 0017a0f589251da03f76256a663d2e8e883f6689` on the clean code tree: step-size: 336 changed lines (+335 -1) against 0017a0f5: 150-400: normal
Exit 0. This is the guide's trial size. It is under the 350 target and under the 400 hard cap.
`bash scripts/step-size.sh b30b30906dbc11a7755017f12310b6b1e45cee15` prints step-size: 864 changed lines (+863 -1) against b30b3090: over 500: rejected (split the step), exit 1. The extra 528 lines are the two kit docs this step did not author (the guide 450, the kit review 78). 336 + 528 = 864, and +335 + 528 = +863. The product diff is the 336. All four files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4321, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 209 modules, 593 dependencies, 0 violations. A1-1d was 208 modules and 590 dependencies. The extra module is `src/art/shade-modes.ts`. The extra edges are its imports of `src/art/blocks.ts` and `src/art/palette.ts` plus the re-export from `src/art/index.ts`. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change. The art-recipe v1 goldens were not edited. `src/art/art-health.ts` stays blob 6deebaab76e3f14ca62c2ec96cc5fab166065ce5. `src/art/art-health-2.ts` stays blob 8c5257da174483cb1551f14b29acbecd1e4f6986. `src/art/readability.ts` stays blob 7418b1efe6275216c3c1bad415e6226ffe38dea8.

## Shipped tests (sha256)
d71ea73dca32f975c99f50dcd1ff58283023f9fff45aaf7018a85e04b3167ac7  tests/art/a1-1e-shade-modes.test.ts
44b2576c514f4a68ae3e832293a7968917382a835429de3157043fa10f8a9ea6  src/art/shade-modes.ts
Git blobs match the Files table: src/art/shade-modes.ts 0a91fb980fd9293b5035ffd389d0e47c55436e32, src/art/index.ts 7519baf499fcac154fac121af77f8b39f7e213e0, tests/FLOOR 49e657f9703eedf4735d25ca7983a5464809fb23, the A1-1e test fe10b2bd2f2b9bc811fb6f9b77113c2043964ca4. The new test file has 6 tests. FLOOR 1645 to 1651.

## Helpers & self-review
- Helper 1: a read-only review of the Bayer matrix, the four textures, the bounds, and the deferred slices. Result: PASS. The imports are at src/art/shade-modes.ts:1. The types are at src/art/shade-modes.ts:5. `BAYER4` is at src/art/shade-modes.ts:13. The defaults are at src/art/shade-modes.ts:15. `bayerStep` is at src/art/shade-modes.ts:36. `applyBayerDither` is at src/art/shade-modes.ts:118. `textureOffset` is at src/art/shade-modes.ts:69. Bark is at src/art/shade-modes.ts:47. Leaf is at src/art/shade-modes.ts:61. The bounds return is at src/art/shade-modes.ts:79. The re-export is src/art/index.ts:12. art-health.ts, art-health-2.ts and readability.ts were not edited. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. The four working blobs match the Files table exactly. art-health.ts, art-health-2.ts and readability.ts are still their earlier blobs. The kit blobs of the two existing files are still the diff index prefixes. Step size against the kit is 336 (+335 -1), exit 0. Step size against b30b3090 is 864 because of the kit docs. The new `??` rights are named consts (`D.seed`, `NO_ROW`, `ZERO`, `D.noWrap`, `NO_RGB`, `step`). The test file's `??` use `NO_COLOUR` and `ZERO`. No two-statement line in shade-modes.ts. No raw colour. No `node:`, `fs`, `document`, `window` or `fetch` import. tests/FLOOR is 1651. The b2s sums file and `tools/art-bake/body.ts` are unchanged. No `shadowBlur`, Gaussian, `setTimeout` or `setInterval`. check:diff findings 0. It changed nothing.
- Self-review: Done means, Bayer 4x4, the four textures, the bounds, and the six tests: done. 6/6 A1-1e tests pass, and 31/31 with the A1-1a through A1-1d files. moss-crate pixels stay the pinned golden at tile 32 and 48. Acceptance step size 336 (+335 -1), 150-400 normal, under 350 and under 400: done. Green 1651/0, floor 1651, tools tsc 0, depcruise 0 (209 modules, 593 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4321, HUD 0 px differ outside the board: done. The four pins and the remote gh-pages tip d1ba6d57, which this step did not publish: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back set, done; G7 336 product lines, under 350 and under 400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The four blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` and the pins were not touched. `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts` were not edited. No schema or version change. The art-recipe v1 goldens were not edited.
The step-size command named in the guide, run against b30b3090, counts the kit docs as well as this step. The product count against the kit commit is the trial's 336. That is why the hand-back quotes both lines.
Law 12: every new `??` right is a named const or a callback parameter.
Law 13: a canvas with a non-positive size, more than `maxPixels` pixels, or a short buffer returns 0 and writes nothing. Rects are clipped. A short mask treats missing entries as outside. No timer.
The browser path for the b2s smoke is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after A1-1e was started. The reference palette and underlay stay for A1-1f. Debug panels and Roll 4, and sel-out plus AO, stay for A1-1g and A1-1h. Recipe-driven dither and textures wait for A2-1c. The M1-M8 macros stay for 1c.3.
