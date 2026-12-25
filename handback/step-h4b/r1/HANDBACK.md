# Hand-back step-h4b r1
Step file: docs/maker/steps/step-h4b.md (r1, sha256 b3f4860c62dacea314fba2848d5e97292db98575050703a2cbb0a7f6095c34c3, 498 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 3ff41b0a8c058e6acbee31e307f447b0513c80a9 (the H4b kit commit, and origin/main at the cut; parent 8da8a448938cc63735500c961a06fcad7c76e5bc, a docs-only child of the H4a merge)     Head commit: 4f6de90295b57daece7d41246aab094ac4492f65     Tree: 444ca488ad5fb2a0af1b129e60d363b275b46a4c     Branch: step/h4b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 8da8a448, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The six working blobs match the Files table trial blobs. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 6 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `tools/art-bake`, `handoff/steps/tests/step-f3c-b2s`, `package.json` or `scripts/check-law.sh` file changed. The guide and the kit were already at the base and were not edited. No schema or version change.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the six trial blobs above).
ℹ tests 1589
ℹ suites 9
ℹ pass 1589
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1589, floor 1589)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (204 modules, 577 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD 3ff41b0a is the base itself (main): only uncommitted lines are checked)
tests/FLOOR is 1589.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: tests 7, pass 7, fail 0.

## Step size
`bash scripts/step-size.sh 3ff41b0a8c058e6acbee31e307f447b0513c80a9` on the clean code tree: step-size: 273 changed lines (+259 -14) against 3ff41b0a: 150-400: normal
Exit 0. Under the guide's 320 target, under the 350 max target and under the 400 hard cap. Not measured against 8da8a448. That would also count the kit's docs. The new files end with a newline, so the count did not jump when they were committed.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 4247, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. The smoke does not set preset=combat-demo, so it stays on the default Test path and does not mount the combat HUD. The b2s folder and its SHA256SUMS were not edited. Play still carries aria-label Test, which the smoke presses.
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
depcruise: 204 modules, 577 dependencies, 0 violations. Same count as H4a. The changed files live under tools/play-stage, which the src cruise does not count. The cruiser config was not edited and was not loosened.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was 07eff41d73a2a161953abb200985a528392bbe6f, which is not a commit this step made. `.dependency-cruiser.cjs` was not edited. No schema change.

## Shipped tests (sha256)
6b5c1e5c6e4382e9347f741e015275a9fe9426d7329208f47410ae97a9aaacdd  tests/runtime/h4b-interact-alcove.test.ts
Git blob b3769ca9bbb12174021d708bf99dd74e7f3aec98, the added-file trial blob in the Files table. The modified files match the trial blobs (FLOOR 8ba317e, combat-demo.ts 1aa0d6b, page.ts 5a5f2f6, roam-ui.ts a211f7a). The new module matches too (roam-interact.ts 59fe549). The new test file has 4 tests. The H1, H3b and H4a tests still pass. FLOOR 1585 to 1589.

## Helpers & self-review
- Helper 1: a read-only review of the passage, the crate, and the INTERACT pad. Result: PASS. `findAdjacentInteractable` is at tools/play-stage/roam-interact.ts:14. The passages are at tools/play-stage/roam-interact.ts:9. `solidInteractableTiles` is at tools/play-stage/roam-interact.ts:28 and stays solid after it is consumed. `triggerInteractable` is at tools/play-stage/roam-interact.ts:17. `setRoamArt` is at tools/play-stage/combat-demo.ts:207 and `placeRoamActor` is at tools/play-stage/combat-demo.ts:210. `syncInteract` is at tools/play-stage/page.ts:250 and runs from `clock.now()` inside the existing driver tick. `onInteract` is at tools/play-stage/page.ts:432. The pause sheet also hides `#roam-interact` at tools/play-stage/roam-ui.ts:56. `?preset=roam-demo` still returns through the H1 d-pad at tools/play-stage/page.ts:237 before the roam UI is created. The action gate is at tools/maker/home.ts:54, saveStage is at tools/maker/home.ts:301, and patchStage stays at tools/maker/home.ts:94. Play still carries aria-label Test at tools/maker/chrome.ts:44. It changed nothing.
- Helper 2: a read-only scope, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the six Files paths. The six working blobs match the trial blobs. The four modified files at the kit still have the Files table base prefixes. Step size 273 (+259 -14), exit 0, under the 320 target. The new files end with a newline. Every added `??` in tools has `null` or a named binding on the right. No new `kind ===` in the diff. The field is `role`, not `kind`. No ellipsis or play-triangle added under tools/maker. No new colour literal under tools/maker. tests/FLOOR is 1589. The b2s sums file is unchanged. No `shadowBlur`, Gaussian blur, `setTimeout` or `setInterval` in the changed play files or the new test. combat-cues.ts is not in the diff. check:diff findings 0. It changed nothing.
- Self-review: Done means, the `>>` / `<<` passages, the alcove, the solid crate, and the INTERACT pad: done. No Aura or inventory is granted. No extra area. The maker stays on r62. Default Demo Test and the b2s smoke stay off the preset. A live open with no backing-store override, at 360 by 800 device pixel ratio 3, 360 by 800 device pixel ratio 1, and 390 by 844 device pixel ratio 3, started with INTERACT and the D-pad hidden. Real taps cleared wave 1, END showed `W2/2`, and Free Roam then showed INTERACT at 176 by 64, dimmed and disabled, to the right of the D-pad, with 0 overlap and 0 overflow. The D-pad walked onto `>>` and the alcove lit `INTERACT · OPEN CRATE` beside the crate. `||` opened the Pause sheet and Escape closed it. Tapping INTERACT showed `+1 AURA CELL · CRATE OPENED` and returned the pad to dimmed disabled. A canvas tap on the passage tile, using the stage-frame inverse, also entered the alcove and lit OPEN CRATE on all three sizes. After opening, a return to the cleared room and a second entry left the pad dimmed beside the crate, so the opened state survived the round trip. `1: IAIDO [A]` then `2: WIRE [TILE]` still queued with Aura 40 and a delta of -20, and the HUD box did not move on READY. `readonly=1` left INTERACT hidden on `W1/2`. `?preset=roam-demo` showed four 44 px d-pad buttons, no combat HUD and no INTERACT pad. `?frame=vertical` still booted `W1/2` with INTERACT hidden. `readPixels` was 0. That check was not committed. Acceptance step size 273 (+259 -14), 150-400 normal, under the 320 target and the 400 cap: done. Green 1589/0, floor 1589, tools tsc 0, depcruise 0 (204 modules, 577 dependencies), check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 4247, HUD 0 px differ outside the board: done. Checks r1 7/7: done. The four pins and the remote gh-pages tip 07eff41d, which this step did not publish: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the six Files rows plus this hand-back set, done; G7 273 lines, under 320, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The six blobs match the Files table trial blobs. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `src/rules`, `src/art`, `tools/maker`, `src/editor`, `tools/export`, `src/types`, `package.json`, `scripts/check-law.sh` and `handoff/steps/tests/step-f3c-b2s` were not touched. No schema or version change.
Law 12: no new bare literal to the right of `??` in src or tools. The added rights are `null` or named bindings.
Law 13: one clock. The crate flash, the toast and the area change read `clock.now()` inside the existing driver tick. No extra timer.
The browser path for the b2s smoke and the live phone check is how this machine runs the kit's counter. Neither was committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after H4b was started.
