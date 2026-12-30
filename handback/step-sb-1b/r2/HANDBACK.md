# Hand-back step-sb-1b r2
Step file: docs/maker/steps/step-sb-1b.md (sha256 7981e2a28b927cf18c12bfd9a13ffe019824a2c70a89c41840c0b644be22cb40, 387 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18 (the SB-1b r2 kit commit, and origin/main at the cut; parent 1b798218acfa7abae6532481d38c87c2a3636a3e, docs-only)     Head commit: c7913277cc1501d4e05817804ae888df276afa84     Tree: a1e20c2c0eb62f55a299841446f7cf1641fdc535     Branch: step/sb-1b-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was `05e48669a68aaf053c857e014d405b236b1b3b83`, cut from 1b798218, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The five working blobs match the Files table blobs exactly. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 5 files. No `src/`, `scripts/`, `package.json`, `package-lock.json`, `tools/art-bake/body.ts`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `scripts/check-law.sh` or `handoff/steps/tests/step-f3c-b2s` file changed. The guide and the kit were already at the base and were not edited. No schema or version change. No CN. No new dependency. No Debug tab, no tab bar, no reference row, no file input, no image decode. Session-only: Roll 4 writes nothing to the project.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run for this step's own gates. `TMPDIR` was set to a writable directory with free inodes before green and the smokes. `npm run green` exited 0 on the tree that was committed as the code head (the five trial blobs above).
tests 1769
pass 1769
fail 0
cancelled 0
skipped 0
todo 0
check:floor OK (pass 1769, floor 1769)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (eslint --max-warnings 0 clean)    deps: exit 0 (225 modules, 663 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (HEAD d11e0a5f is the base itself (main): only uncommitted lines are checked)
`npx depcruise --config .dependency-cruiser.cjs src tools` exited 0 (428 modules, 1436 dependencies; no dependency violations, no circular import).
tests/FLOOR is 1769.
`node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: tests 34, pass 34, fail 0. The SB-1b file is 4 of those. The same 34 also sit inside that green run.

## Step size
`bash scripts/step-size.sh d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18` on the clean code tree: step-size: 188 changed lines (+178 -10) against d11e0a5f: 150-400: normal
Exit 0. This is the guide's trial size (188, +178 -10), inside the 350 target and under the 400 hard cap. It is the command the guide names (`git log -1` of the step file is this kit commit).
`bash scripts/step-size.sh 1b798218acfa7abae6532481d38c87c2a3636a3e` prints step-size: 1278 changed lines (+1251 -27) against 1b798218: over 500: rejected (split the step), exit 1. The extra lines are the kit docs this step did not author (1073 insertions and 17 deletions). 188 + 1090 = 1278. The product diff is the 188.

## Smoke
b2s smoke: `handoff/steps/tests/step-f3c-b2s/smoke.mjs`, explicit port 9541, never 0, no shot dir. Sequential under TEST.lock, before f4b1. This machine has no google-chrome on PATH, so the counted run pointed Playwright at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS. GL equals the JS reference with 0 px off by more than 2, worst 1, at 390 s 7 and s 1 and at 360 s 6 and s 1. HUD ungraded at 390 and at 360: 0 px differ outside the board between look on and look off. 2D canvas resizes 0 on the zoom walk at 390 and at 360. The b2s folder and its SHA256SUMS were not edited.
ok   5 GL equals the JS reference @390 s 7: 168x285 art px, mask ones 38201: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @390 s 1: 1171x1993 art px, mask ones 2319804: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 6: 181x311 art px, mask ones 45836: 0 px off by more than 2, worst 1
ok   5 GL equals the JS reference @360 s 1: 1081x1861 art px, mask ones 1997742: 0 px off by more than 2, worst 1
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ graded vs plain (the context lost); on the board 2315070 px differ, shot 1170x2532
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ graded vs plain (the context lost); on the board 1997352 px differ, shot 1080x2400
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
f4b1 smoke: `handoff/steps/tests/step-f4b1/smoke.mjs`, explicit port 9542, never 0, after b2s, still under the same lock. Exit 0. 14 ok lines, 0 FAIL lines, SMOKE PASS.

## Headless Chrome
Stone Lantern, Roll 4 strip open, after a fresh Demo project, More, Bake Sketchbook, recipe switch, then Roll 4 Variants. Port 9543. VIEW PASS, 0 FAIL. 0 page errors. No tab bar. No reference row. No file input. No page scroll. 0 controls outside. 0 controls under 44x44. Tile bottoms, widths, right edges and both thumb-bar buttons match the guide. Tile height is 78, not the guide's 80, and the tile top is 2 px lower, on this headless shell. Segoe UI is not installed, so the 0.74rem mark uses the fallback sans line box. The card is content-sized above its 76 px min-height, and the strip sits on the thumb bar, so the bottom stays on the guide's line. The CSS blob was not changed.
390x844 DPR 3: tiles 87x78, y 686..764, four of them, right 378. Bake 179x52 at left 12 top 782. Roll 4 Variants 179x52 at left 199 top 782. Bottom 834 of 844. Right 378 of 390.
360x800 DPR 3: tiles 79.5x78, y 642..720, four of them, right 348. Bake 164x52 at left 12 top 738. Roll 4 Variants 164x52 at left 184 top 738. Bottom 790 of 800. Right 348 of 360.
360x800 DPR 1: same boxes as DPR 3. Tiles 79.5x78, y 642..720. Bake and Roll 4 Variants 164x52, y 738..790. Bottom 790. Right 348.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error. Count of tools tsc errors: 0.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
package.json blob 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e.
package-lock.json blob 85b42f99fca12de0729a19b6fb2772db70aff7ee.
scripts/check-law.sh blob 31fad1cf8014b953a13f0a8896565da58693d912.
No new dependency. No page published. This step did not push gh-pages. At hand-back the remote gh-pages tip was d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, which is not a commit this step made. No schema change.

## Shipped tests (sha256)
7323d27380c2aac9413a6199d388feaac8aa596c9a70b80e8f8a3a2548121ee0  tests/tools/sb-1b-roll-ref.test.ts
2e0fd5409ffd0f9005682f50a7526424170313d854812b5d2d31aefeb5cc135e  tests/FLOOR
Git blobs match the Files table: tests/FLOOR ff5a5069a753e1f0f6cbf0cd01c5f3fc74029be5, sb-1b-roll-ref.test.ts ef885ad1354231be84a2c70286ca83776da0a6b3, app.css a43b31cb78397a11beb11ae5fc19d5d9625f11b0, sketchbook-roll.ts f430ccc2d78bcbdc7dbdd80831be4d7e4291d846, sketchbook.ts 99a806d539db559b0e35a0ed9719eb93d73aa405.

## Helpers & self-review
- Helper 1: a read-only review of rulings SB-1b-R1, R2, R4, R6, R7 and R9, Rule 8, Law 12, P2, session-only state, import direction, the empty-state thumb bar, home.ts routing, CSS tokens, and the do-not-touch list, plus `node scripts/check-diff.ts`. Result: PASS on all 16 checks. No tab bar, no reference row, no decode. Dimmed cards stay visible and a flagged tap sets only rollNote. Keeper picks call pickVariant. class="pick" and btn ghost are literal. The discriminator is tag. check:diff findings 0. It changed nothing.
- Self-review: Done means, Roll 4 strip and Bake plus Roll 4 Variants, no tab bar and no reference row: done. 4/4 SB-1b tests pass, and 34/34 with SB-1a, SB-1a2, F1, F4a and maker-law. Acceptance step size 188 (+178 -10), 150-400 normal, inside the 350 target: done. Green 1769/0, floor 1769, tools tsc 0, depcruise src tools 0 (428 modules, 1436 dependencies), check:state OK, check:law OK, check:diff 0, eslint 0: done. b2s 37 ok, SMOKE PASS, port 9541, GL equals JS with 0 px off by more than 2: done. f4b1 SMOKE PASS, port 9542, 14 ok: done. Headless Chrome at 390x844 DPR 3, 360x800 DPR 3 and 360x800 DPR 1: 0 errors, no tab bar, no reference row, no page scroll, every control at least 44x44 and inside, 360 tile width 79.5: done. Tile height measured 78 rather than the guide's 80, recorded above, CSS not changed: done. The seven pins unchanged: done. QA checklist: G1 the shipped files are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the five Files rows plus this hand-back set, done; G7 188 product lines, under the 350 target and the 400 cap, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke lines are met, done.

## Decisions & deviations
No product deviation. The blobs match the Files table. The guide and the kit were not edited. The five files are the Files table and nothing else. No schema or version change. No CN. No Debug tab and no reference row.
The step-size command named in the guide, run against the kit commit, is the trial's 188. The same command against 1b798218 counts the kit docs as well as this step.
Law 12: `check:diff` rejects a number, string, template, array or object right of `??`. The new `??` right in the shipped test is the named `EMPTY_OBJ`. `SB_ROLL_DEFAULTS` names the thumb size and the zero and one used in the labels. `check:diff` findings are 0.
Law 13: Roll 4 keeps the `rollVariants` result on the session only. Close and recipe switch clear it. Nothing grows with frames. Inputs are not mutated. No timer was added.
The tile height of 78 against the guide table's 80 is a measurement on this shell, not a CSS change. Width 79.5, the thumb-bar boxes, the right edges and the tile bottoms match the guide. The card stays above 44 and inside the viewport.
The browser path for the smokes is how this machine runs Chromium. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
Nothing after SB-1b was started.
