# Hand-back step-m1-1a2 r1
Step file: docs/maker/steps/step-m1-1a2.md (r1, sha256 05611c5fe9dde1747cb13bb3714eccb010575060a03e66cfc2982b252c28b89f, 560 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 3a16b2f161404137eadd255459edbd0de9b79696 (the M1-1a2 kit commit, and origin/main at the cut; parent 20a664d9e2fd97e5e17780714cfd1dbb7566a7cf, docs only, after 7a9c4f9e612082aa053b58bd9f0ab4ef071154b0)     Head commit: d2fe7e0a573745e52a95e288f5a80c7c8d1df2e7     Tree: 1a68c891e752894bad60708f9e3c063c8dcc4cad     Branch: step/m1-1a2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the guide was cut from 7a9c4f9e, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The seven blobs match the Files table. Built fresh from the kit.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 7 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed with `npm ci`, so it was not re-run for the gates. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0 on the tree that was committed as the code head (the seven blobs above).
ℹ tests 1458
ℹ suites 0
ℹ pass 1458
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1458, floor 1458)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 3a16b2f1)
tests/FLOOR is 1458.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`bash scripts/step-size.sh 3a16b2f161404137eadd255459edbd0de9b79696` on the clean code tree: step-size: 398 changed lines (+388 -10) against 3a16b2f1: 150-400: normal
Not measured against 7a9c4f9e. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 19033, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS.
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
depcruise: 201 modules, 568 dependencies, 0 violations.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). No literal `art-bake` substring added under src/. `.dependency-cruiser.cjs` was not edited. No `⋯` or `▶` glyph in the new grid-patch file.

## Shipped tests (sha256)
b8871b1b9ecfbfa06df80be4123f765d8bd2c10b0af43c6d180442bef1ec5776  tests/tools/m1-1a2-grid-patch.test.ts
5a4339178e35ed6951f1682da84cd0d9394511d9d5c0172d3204ce6dd82ac2ba  tests/tools/m1-1a-shell.test.ts
Git blobs 8503185da169d35ef13bb14d26fa84c48c4a58f9 and ec22735dc6548f52cafba2f9185ecfad6913b879, the Files table. The step file pins those blobs, not a separate tests sha256 table. Four new tests. The shell test's one edit drops the two-space indent check on `mountHtml(root, html)`, because that call now sits in the fallback branch.

## Helpers & self-review
- Helper 1: a read-only review of patchStage, keptStage, dropStage, noteHtml, mount, paint, the Can't open write, and enterPlay, against Done means. Result: PASS on in-place patch (authored strings, grid kept, dirty cells only), on every listed fallback, on lastHtml after a patch, and on the fresh/live handoff. The home.ts diff does not touch the action gate or the saveStage flushes. No product bug. It changed nothing.
- Helper 2: a read-only compare of cellsHtml's marksBy, linksBy, seatsBy and coversBy with the previous per-cell scans and with placedAt. Result: PASS. First mark, first link and first seat win. data-obj is presence, so last-wins versus any-wins does not change the attribute. Numeric coordinates match. placedAt stays imported for the object-tap path outside cellsHtml. It changed nothing.
- Helper 3: a read-only scope, Rule 8, Law 12, blob and step-size check, plus `node scripts/check-diff.ts`. Result: PASS. Only the seven Files paths. check:diff findings 0. The seven blobs match the Files table. Step size 398 (+388 -10). No forbidden glyph in grid-patch.ts. It changed nothing.
- Self-review: Done means, dirty-cell patch and the four maps, with full-mount fallbacks and lastHtml kept consistent: done. Acceptance step size 398 (+388 -10): done. Green 1458/0, floor 1458, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 19033: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped tests are the guide blobs, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the seven Files rows plus this hand-back set, done; G7 398 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The seven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, and `tools/f3c-b-trial` were not touched. No existing Maker menu, act or workflow was removed. The action gate at tools/maker/home.ts:44 and the saveStage flushes before Test, Export and stage switch were not edited.
Law 12: no new bare literal to the right of `??`. New rights are `null` or the named consts `NO_ATTRS`, `NO_CLASS` and `NO_ATTR_LIST` in tools/maker/grid-patch.ts, plus the existing `ONE_CELL`. The Can't open write was left unchanged, including its legacy `??`, at tools/maker/home.ts:87. `forgetMount()` stays just before it, at tools/maker/home.ts:85. `dropStage()` is its own guard at tools/maker/home.ts:82.
Law 13: `live` and `fresh` are one remembered paint, cleared by `dropStage` at tools/maker/grid-patch.ts:52 and stored by `keptStage` at tools/maker/grid-patch.ts:133. `lastHtml` is one string, set by `noteHtml` at tools/maker/studio.ts:49 after a patch and cleared by `forgetMount` at tools/maker/studio.ts:45. The four cell maps are built inside `cellsHtml` at tools/maker/stage.ts:228 and dropped when that render returns. Nothing retained grows with frames or edits.
Patching compares authored piece strings at tools/maker/grid-patch.ts:67, never a browser serialization. A successful patch calls `noteHtml` at tools/maker/home.ts:63 and does not assign `#app` innerHTML. Entering Test calls `dropStage()` at tools/maker/home.ts:204 and does not clear `lastHtml`, so an identical return still skips in `mountHtml` at tools/maker/studio.ts:39. Camera, selection undo and object hit-testing were not started.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1b can wrap this persistent grid in a camera viewport. Selection undo (M1-1c) and unified object hit-testing (M1-1d) stay later. Not started.
