# Hand-back step-h2 r1
Step file: docs/maker/steps/step-h2.md (r1, sha256 365006d2fab2dbbc3034ec8c6f7019c26e22ce629bcebffa36c70ca974f42bb0, 452 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 5a8d254a3e6a7dcede2d643346169ff95ffcd042 (the H2 kit commit, and origin/main at the cut; parent ef440e719ae45788d385b5542948a46a3799fd68, a docs-only child of the H1 merge)     Head commit: 8bace9e30675cdd52085b986fb05b5c56b2242ac     Tree: 5b471c443b0d66c90b429c182823263cae9246c4     Branch: step/h2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from ef440e71, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The five working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 5 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the five trial blobs above).
ℹ tests 1572
ℹ suites 5
ℹ pass 1572
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1572, floor 1572)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 5a8d254a is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1572.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 5a8d254a3e6a7dcede2d643346169ff95ffcd042` on the clean code tree: step-size: 338 changed lines (+319 -19) against 5a8d254a: 150-400: normal
Exit 0. Under the 350 target and under the 400 hard cap. Not measured against ef440e71. That would also count the kit's docs. The three new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4211, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as H1. The new files live under tools/play-stage, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was 07eff41d73a2a161953abb200985a528392bbe6f, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
12956fa05f1cc438addc8cfa7a274d10ecc16222819d108d9d7fbf1f47597f7f  tests/runtime/h2-combat-hud.test.ts
798a04d26286e85ad489fc5b478214243816e5f3b3cc1888d9b686e4a73de40f  tools/play-stage/combat-hud-model.ts
00f2eeff7aa9ff32087ad84f0694a076a4ec599fd6a389ea7115cfda802f49fa  tools/play-stage/combat-hud.ts
Git blobs adcff27c455608ccdf75bcbb338af00d68753eb2, f75b35371b30829ddb09ba081e3a6779ac5f8c03 and 22430dd7246d3edd1eb4d13529016fed6d62353a, the added-file trial blobs in the Files table. The modified files match the trial blobs (FLOOR 0a02468, page.ts 21be84c). The new test file has 4 tests. The H1, C2 and C2b tests still pass. FLOOR 1568 to 1572.

## Helpers & self-review
- Helper 1: a read-only review of the HUD view-model, the DOM shell, and the combat wiring. Result: PASS. `HUD_DEFAULTS` is at tools/play-stage/combat-hud-model.ts:11. `resolveCtrTrack` clamps at tools/play-stage/combat-hud-model.ts:13. `resolveHudModel` omits an unused slot and an absent companion at tools/play-stage/combat-hud-model.ts:20. `planCombatHudLayout` is at tools/play-stage/combat-hud-model.ts:27. `createCombatHud` mounts `#combat-hud` at tools/play-stage/combat-hud.ts:22 and paints with `imageSmoothingEnabled = false` at tools/play-stage/combat-hud.ts:19. `readOnly` disables END at tools/play-stage/combat-hud.ts:58 and the skill tiles at tools/play-stage/combat-hud.ts:117. Speed and pause drive the existing clock at tools/play-stage/page.ts:256 and tools/play-stage/page.ts:260. Roam still returns after the d-pad at tools/play-stage/page.ts:229 and never mounts the HUD. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. Play still carries aria-label Test at tools/maker/chrome.ts:44. The paused glyph at tools/play-stage/combat-hud.ts:62 is the guide's own reference and is not under tools/maker. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the five Files paths. The five working blobs match the trial blobs. The two modified files at the kit still have the Files table base prefixes. Step size 338 (+319 -19), exit 0, under the 350 target. The three new files end with a newline. Every added `??` in tools has a named binding on the right (`HUD_DEFAULTS.maxCtr`, `maxCtr`, `HUD_DEFAULTS.readOnly`, `FALLBACK_ICON`). No new `kind ===` in the diff. No `⋯` or `▶` added under tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1572. The b2s sums file is unchanged. No `shadowBlur`, Gaussian blur, `setTimeout` or `setInterval` in the new files or the page diff. combat-cues.ts is not in the diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, the portrait plate, the parameterized CTR track, the top-right strip, the orbs, END and the four skill tiles, the read-only dim, and a steady HUD during shake: done. H3 and Phase 2 QTE were not pulled in. The maker stays on r62. Default Demo Test and the b2s smoke stay off the preset. A live open with no backing-store override, at 360 by 800 device pixel ratio 3, 360 by 800 device pixel ratio 1, and 390 by 844 device pixel ratio 3, showed a board whose backing store equals its CSS size. Combat had the HUD, a 32 by 32 bust, the wave strip, two orbs, the companion badge, and 7 buttons at or above 44 by 44 CSS px, with 0 overlap, 0 overflow and 0 page errors. `ctr` 1, 2 and 3 drew 1, 2 and 3 segments. `companion=0` omitted the badge. An IAIDO tap left the HUD box and the button boxes unmoved. Roam showed four 44 px d-pad buttons and no combat HUD, at 360 by 800 and at 390 by 844. A Maker Demo Test opened the stage board with 0 page errors. A Maker Empty Test stayed in the maker and showed the place-a-unit line, with 0 page errors. That check was not committed. Acceptance step size 338 (+319 -19), 150-400 normal, under the 350 target and the 400 cap: done. Green 1572/0, floor 1572, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4211, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and the remote gh-pages tip 07eff41d, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the five Files rows plus this hand-back set, done; G7 338 lines, under 350, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The five blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are named bindings.
Law 13: the HUD reuses the existing clock and the existing frame cache. No extra timer and no extra rAF loop.
The paused glyph is the reference diff itself. It was not rewritten, because a rewrite would change the trial blob.
The browser path for the b2s smoke and the live phone check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after H2 was started.
