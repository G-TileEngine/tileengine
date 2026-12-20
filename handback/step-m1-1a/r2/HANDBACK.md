# Hand-back step-m1-1a r2
Step file: docs/maker/steps/step-m1-1a.md (r2, sha256 a0d7ac1fe5d0f0169c4778eb9ac5ce4214b4e2597fb2dd5d47f9c43a98064354, 644 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: 2a699e52128f8e3fd7d3d2cc9a3626207b4342a3 (the M1-1a r2 kit commit, and origin/main at the cut; parent 767ff91519ba7bf872e282b9303f87a9ddcbb1a3, docs only, after 4ca6a212071940163ad162daf6593a0d25766f7d)     Head commit: 59c67c4b29a7b49979e5ec3e3b7a7e60cc42e685     Tree: c8166dbd6d44bd75203faf3d80c0fa371a28cddc     Branch: step/m1-1a-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.24.0     npm: 11.21.1     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut from 4ca6a212, before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The eleven blobs match the Files table. Built fresh from the kit, not on the r1 branch.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 11 files. No `.dependency-cruiser.cjs`, `src/core`, `src/sim`, `tools/f3c-trial`, `tools/f3c-b-trial`, `tools/art-bake`, `package.json` or `package-lock.json` file changed. The guide and the kit were already at the base and were not edited.

## Green
`package-lock.json` was not changed. `node_modules` was already installed, so `npm ci` was not re-run. `TMPDIR` was set to a writable directory with free inodes before green, the Checks r1 tests and the smoke. With it unset, 5 of the 7 Checks r1 tests throw. That was not a product edit. `npm run green` exited 0.
ℹ tests 1454
ℹ suites 0
ℹ pass 1454
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1454, floor 1454)
typecheck: exit 0    typecheck:tools: exit 0, no output    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (201 modules, 568 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 2a699e52)
tests/FLOOR is 1454.
Checks r1 tests 7/7, also run on their own with `node --test tests/tools/checks-box-paths.test.ts` and again inside that green run: a clean doc passes; one planted path of each kind fails with that path and line; a folder scans text files in subfolders and skips a non-text file; no argument, an unknown flag, or a bare allow flag prints usage and exits 2; the checked file's bytes and mode are unchanged; a checker that quotes a pattern is a hit unless that path is allowed; a missing path exits 2 and a symlink is not followed.

## Step size
`bash scripts/step-size.sh 2a699e52128f8e3fd7d3d2cc9a3626207b4342a3` on the clean code tree: step-size: 387 changed lines (+372 -15) against 2a699e52: 150-400: normal
Not measured against 4ca6a212. That would also count the kit's docs.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port 18983, never 0, no shot dir. This machine has no google-chrome on PATH, so the counted run pointed Playwright 1.66 at Chromium revision 1259 (headless shell). That was not a product edit and was not committed. Exit 0. 37 ok lines, 0 FAIL lines, SMOKE PASS.
ok   11 a zoom walk reallocates nothing @390: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB
ok   11 a zoom walk reallocates nothing @360: s 18 down to 5 and back (27 steps): texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB
Not published.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`npx tsc -p tools/tsconfig.json --noEmit`), also run on its own and again as `typecheck:tools` inside green: exit 0, no output. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
.dependency-cruiser.cjs blob 6fa4688e86cd71b71224138fc0c0657755b19780.
No new dependency. No page published. gh-pages was not published (still 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b). No literal `art-bake` substring under src/. `.dependency-cruiser.cjs` was not edited. No `⋯` or `▶` glyph under tools/maker.

## Shipped tests (sha256)
cd8e67b0ee9ed51632f1482a746c3845c62e69b6246f55fd1a585b9d239d32ce  tests/tools/m1-1a-shell.test.ts
Git blob 5eef3da4c3dd526bf1a8c25a680bf559a98c595d, the Files table. The step file pins that blob, not a separate tests sha256 table. Eleven tests, including the r2 identical-repaint test.

## Helpers & self-review
- Helper 1: a read-only review of the registry caps, the studio snapshot, the r2 mount skip, the Stage Switcher shortcut, the parsed-project cache, and the Files-table fence. Result: PASS. No product deviation. The eleven blobs match the guide diff. It changed nothing.
- Helper 2: a read-only law-12 and rule-8 scan of every new and changed line, plus the forbidden maker glyphs, plus tests/FLOOR. It also ran `node scripts/check-diff.ts`. Result: no findings. check:diff findings 0. No new bare literal to the right of `??`. tests/FLOOR is 1454 and a newline. The parsed-project cache and the last-html record are one slot each. It changed nothing.
- Self-review: Acceptance step size 387 (+372 -15): done. Green 1454/0, floor 1454, tools tsc 0, depcruise 0, check:state OK, check:law OK, check:diff 0: done. eslint clean: done. b2s 37 ok, SMOKE PASS, port 18983: done. Checks r1 7/7: done. The four pins and gh-pages 081c9b94: done. QA checklist: G1 the shipped test is the guide blob, done; G2 typecheck exit 0 and tools tsc exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the eleven Files rows plus this hand-back set, done; G7 387 lines, done; G8 check:law and check:state OK, done; G9 every kept value is the guide's, done; G10 the smoke line is met, done.

## Decisions & deviations
No product deviation. The eleven blobs match the Files table. The guide and the kit were not edited. `.dependency-cruiser.cjs` was not loosened. `src/core`, `src/sim`, `tools/f3c-trial`, and `tools/f3c-b-trial` were not touched. No existing Maker menu, act or workflow was removed. The Effect editor and the Unit page keep `e:close` and `u:back` and now say "← Back to Stage".
Law 12: no new bare literal to the right of `??`. The "Can't open" write was left unchanged, and `forgetMount()` is called just before it, at tools/maker/home.ts:68. `mount` compares through `mountHtml` at tools/maker/home.ts:56, which returns false without writing when the new string equals the last string it wrote, at tools/maker/studio.ts:39. It never reads `root.innerHTML`.
Law 13: `cachedProject` keeps one parse and replaces it when the files object changes, at tools/maker/project-files.ts:17. `bundle` and `stageRows` use it, at tools/maker/stage.ts:104 and tools/maker/stage.ts:243. `lastHtml` is one string, cleared by `forgetMount` at tools/maker/studio.ts:45. Nothing retained grows with frames.
`dockLayout` caps at 6 at tools/maker/registry.ts:33. `pillLayout` caps at 4 at tools/maker/registry.ts:38. `radialPages` pins the first action and pages at most twice at tools/maker/registry.ts:43. `clampRing` stays inside the view and above the dock at tools/maker/registry.ts:57. The map sheet adds `r:stages` at tools/maker/rooms.ts:76, and `r:stages` returns `then: ["m:switch"]` at tools/maker/rooms.ts:100. `home.ts` runs that `then` at tools/maker/home.ts:278. `studioOpen` remembers once at tools/maker/studio.ts:11. `studioBack` restores selection, sheet, tool and the Undo stack only for the same stage at tools/maker/studio.ts:17. Touch action and the Studio Sheet CSS are at tools/maker/app.css:119.
The browser path for the b2s smoke is how this machine runs the kit's counter. It was not committed. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
M1-1a2 can patch only dirty stage-grid cells. Camera, selection undo and object hit-testing stay in later slices. Not started.
