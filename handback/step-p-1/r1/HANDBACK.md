# Hand-back step-p-1 r1

Step file: docs/maker/steps/step-p-1.md (sha256 75d9192b699453bed1326f6d0a9a417a30610957c052012cd3461786998869a2, 793 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f (the P-1 kit commit, and origin/main at the cut; parent is the stated base 8d89ed077072625b9465a6b1d01bf1a68590c337)     Head commit: 75c4641f8f6fba1d221dc82aa88c887b7a79b4ea     Tree: 6695fe9159ba58eb0fde8b1597fabe562ee32b78     Branch: step/p-1-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e`, cut from 8d89ed07, before this kit. This branch is cut from the kit commit, so the code tree includes those docs and is not that trial tree. The working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `tools/`, `docs/`, `data/`, goldens, existing fixtures, `src/core`, `src/sim`, `src/runtime`, play-stage, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The only `src/` file changed is `src/art/readability.ts`. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. No checklist tick.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the trial blobs above).
tests 1813
pass 1813
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 406111.453516
check:floor OK (pass 1813, floor 1813)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 664 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD b5ea5de2 is the base itself (main): only uncommitted lines are checked)
That parenthetical is what green printed before the code commit existed. After the code commit, `node scripts/check-diff.ts 8d89ed077072625b9465a6b1d01bf1a68590c337 75c4641f8f6fba1d221dc82aa88c887b7a79b4ea` printed `check:diff findings: 0 (base 8d89ed07)`, exit 0.
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (433 modules, 1457 dependencies; no dependency violations).
tests/FLOOR is 1813.
`node --test` of the nine named files: tests 48, pass 48, fail 0, duration_ms 18456.076922. The P-1 file is 7 of those. The same tests also sit inside that green run.
Both `tsc --noEmit -p tsconfig.json` and `tsc -p tools/tsconfig.json --noEmit`, run on their own before green and again inside green: exit 0. Count of tsc errors: 0.

## Step size
`bash scripts/step-size.sh b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f` on the clean code tree: step-size: 600 changed lines (+598 -2) against b5ea5de2: over 500: rejected (split the step)
Exit 1. That is the raw count. numstat is readability.ts 4/1, tests/FLOOR 1/1, the new test 253/0, and the pinned fixture 340/0. QA G7 excludes test fixtures. Excluding only `tests/fixtures/p-1/body-base-b1@1.json` (340 lines, no final newline, sha256 506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9, 9289 bytes) leaves 260 counted lines (+258 -2). That is inside the 350 target and the 400 hard cap. The script exit 1 is expected: the script does not apply the fixture exclusion, and it is a permanent pin, so it was not edited. The step was not split.
While the fixture was still untracked, the same command printed 599, because `wc -l` counts newline bytes and the fixture's last line has none. After the commit, git numstat counts that line, and the raw size is 600.
`bash scripts/step-size.sh 8d89ed077072625b9465a6b1d01bf1a68590c337` prints step-size: 1528 changed lines (+1526 -2) against 8d89ed07. The extra lines are this kit's docs, which this step did not author. 600 product + 928 kit = 1528. The kit commit is docs/maker/steps/step-p-1.md (+793) and docs/qa/step-p-1-kit-review-v2.md (+135).

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9634, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. Check 11 at 0 resizes on the zoom walk at 390 and at 360. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. A first run on port 9633 failed only check 11 at 390 (2D canvas resizes 4) while texStorage2D stayed 0 and the GL canvas stayed 1216x2048. The 360 walk on that run was already 0 resizes. The solo rerun on 9634 is the result quoted here. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9635, never 0, after the passing b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.
ok   1 placed objects in Test @390: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @390: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @390: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @390: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @390: 10 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @390: true
ok   6 quiet @390: ok
ok   1 placed objects in Test @360: [["asset_07aac8f778572536",4,2,1,1],["asset_fdf4ea322976111f",5,5,1,1],["asset_4e35d3f410735c07",3,6,2,1]]
ok   2 their pictures loaded @360: 3 of 3
ok   3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @360: 11 chunk draws, sizes 192x288
ok   4 the cast layer is drawn before the contact stamps @360: first chunk draw #0, first stamp #2
ok   5 the cast layer darkens the board, never lightens it @360: 10 of 11 darken, 0 lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)
ok   7 one objects array between frames (the cast layer and the scene cache hold) @360: true
ok   6 quiet @360: ok

## A2-1k
The test `P-1 demo-map bakes stay byte-identical` passed. `objectsWithRecipes` on the demo map is 4 objects and the pinned digest `c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da`. The only product source change is `src/art/readability.ts`. Play stage does not import it. Baked pixels of the unarmed body, the weapon-role copy and the role-less copy are identical (sha256 `8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace`, 0 of 672 pixels differ). b2s is 37 ok with check 11 at 0 resizes, and the frame path is unchanged. No phone rows.

## Visual evidence
Decoded pixels: unarmed, weapon-role and role-less copies share one 24×28 bake. 0 of 672 pixels differ between them, and that bake is the pinned hash above. Bake does not read the readability mask, so the unarmed body before and after this step is the same picture. `pixel-comparison.png` shows the three copies at 8× and a blank fourth panel, which is the diff. `pixel-comparison.json` records the counts.
Headless Chrome, DPR 2, hasTouch. A new Demo project was given the pinned fixture and two in-memory copies (one op marked weapon, and every role removed) through the built session only. No template file in the repo was changed. The copies use distinct ids and names so all three appear in the picker. 0 page errors. Each measured element was scrolled into view. CSS pixels:
| Viewport | Version | Preview | Thumbnail | Art Health |
| --- | --- | --- | --- | --- |
| 390x844 | Unarmed | 147, 366.5, 96×112 | 27, 558, 48×48 | 12, 475, 366×102; 100, 1× OK, 15 checks pass |
| 390x844 | Weapon role | 147, 366.5, 96×112 | 27, 399, 48×48 | 12, 475, 366×102; 100, 1× OK, 15 checks pass |
| 390x844 | No roles | 147, 366.5, 96×112 | 27, 320, 48×48 | 12, 475, 366×102; 100, 1× OK, 15 checks pass |
| 360x800 | Unarmed | 132, 346.2, 96×112 | 27, 548, 48×48 | 12, 475, 336×102; 100, 1× OK, 15 checks pass |
| 360x800 | Weapon role | 132, 344.5, 96×112 | 27, 389, 48×48 | 12, 475, 336×102; 100, 1× OK, 15 checks pass |
| 360x800 | No roles | 132, 344.5, 96×112 | 27, 310, 48×48 | 12, 475, 336×102; 100, 1× OK, 15 checks pass |
The preview size and the 390 preview origin match the guide. The 360 short-name previews match the guide's 344.5. The unarmed name is longer, so that one preview sits at 346.2. Art Health x, y and width match the guide; the card is 102 tall here and 106 in the guide. Thumbnail x, width and height match; the y values follow each row's place in the picker, which depends on the copy names. CSS was not changed. The role-less copy still shows 100 because the existing rule skips the 1× gate for a role-less v2 recipe. The direct gate still applies the dark-pixel fallback, as the test pins.
PNGs in this folder: `390x844-unarmed-preview.png`, `390x844-unarmed-thumbnail.png`, `390x844-unarmed-art-health.png`, and the same three for `armed` and `legacy`, then the same nine names with `360x800-`. Also `pixel-comparison.png`, `pixel-comparison.json` and `ui-bounding-boxes.json`.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck, and the standalone run).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f, blob 879c838a48e8a6273c7ca34d8096c1d44dbdd0fe.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f, blob 04c152c4f479f918dcf02f5d9664b5a13a9b567d.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change.

## Shipped files (sha256)
18c0f668436ea7a1b47c67ae8d6f2aeda720ca700b9a3db360e23b83ea32beec  src/art/readability.ts
7c450d148ad64e75b2af14e4bb7f7ce67614cce3e5ba5a0d0a453704fca5c567  tests/FLOOR
518996d95af05fefea7c337aaf50a7e8d7688f8f202922f19662eeacf72f09ac  tests/art/p-1-unarmed-readability.test.ts
506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9  tests/fixtures/p-1/body-base-b1@1.json
Git blobs match the Files table: readability.ts 1998b36ba67d84c33ca585f2e1bf7e8bba503712, tests/FLOOR b4a9699cfcab1ee4145ff528b45b79a9cb626b76, p-1-unarmed-readability.test.ts 6964cf0f7cbe2863d0ef044be6133da71c30ada9, body-base-b1@1.json a44949f750402e8a71f0baee7f87dc77b1a64048.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted product against the Files table, the seven pins, the unarmed rule (`""` and `"none"` are not declared roles; a declared role list with no `"weapon"` skips only the dark-pixel fallback), Law 10, Rule 8 and Law 12. Result: PASS on all 5 checks. Blobs match. Pins match. check:diff findings 0. It changed nothing.
- Self-review: Done means, unarmed B1 lints 100 and passes the 1× gate, the weapon-role copy keeps the weapon checks, the role-less copy keeps the fallback, A2-1n pins stay, Law 10 holds, existing bakes stay byte-identical, and A2-1k holds with no phone rows: done. 7/7 P-1 tests pass, and 48/48 with the named neighbours. Counted size 260, raw 600: done. Green 1813/0, floor 1813, tools tsc 0, depcruise src tools 0 (433 modules, 1457 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9634, check 11 at 0 resizes, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9635, 14 ok: done. Chrome at 390×844 and 360×800, the boxes and PNGs above: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the Files rows plus this hand-back set, done; G7 260 counted lines after dropping the pinned fixture, inside 150–400, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The four files are the Files table and nothing else. No schema or version change. No CN. The fixture has no final newline, on purpose, and was not given one. `src/art` stays mode-blind. Nothing game-specific was added to core or sim.
The step-size command named in the guide, run against the kit commit, is 600 raw. Counted under G7 it is 260. The same command against 8d89ed07 also counts the kit docs.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The added lines have no `??`. `check:diff` findings are 0. One statement per line. No trailing blank line on the three text files. The fixture ends without a newline, as pinned.
The Art Health card height, the long-name preview y, and the thumbnail row positions differ from the guide's browser. They were measured and not chased.
The browser path for the smokes and the UI check is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after P-1 was started.
