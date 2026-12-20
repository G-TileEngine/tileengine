# QA branch review: Step Pause Item 3 r1 hand-back (step/pause3-r1-chatA, PR not yet opened)

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. Nothing pushed, merged, edited or published.

## Verdict: OK TO OPEN PR & MERGE

The branch lineage, trees and 17-file diff match the claims, the code diff is byte-equal to the guide's reference diff, every gate reproduces on the tip, the release export trim and live Test behave as the locked gate asks, and b2s passes 37/37 in 3 of 3 runs. No must-fixes.

## 1. Lineage, commits and diff

| Item | Result |
|---|---|
| Remote refs | main `21430fb01a11efbe72216e259946328bbc3b1ecd` (the Pause Item 3 kit commit; main has not moved since); branch `b3f11751b963e16e71933d68b36f8257c82f6f26`; gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`; no PR head points at the tip |
| Base | 21430fb0 is on main; it adds only docs/maker/steps/step-pause3.md (sha256 79424e7d..., 453 lines) on 476a06b3 |
| Commits | 2, 0 merges, noreply author. Code head `f7a8a6616d453cd558d507d1e613847e8bd2ebc0`, tree `52e4dd390315736386b20018337e0fed50b81c47`, parent 21430fb0, 04:15:34 London. Tip `b3f11751`, tree `0433ba4da467f8daf5a5fe68d1e51379f878440d`, 04:44:01 London |
| Kit fix | The r1 kit HOLD (paste line 5 placeholder) was fixed in the r1b paste, which differs from r1 only by "453 lines"; the guide on the base is the same r1 guide (79424e7d...) |
| Code diff | 21430fb0..f7a8a661 touches exactly the 17 Files-table paths: 12 modified, 3 added, 2 deleted (ui-shell/mock-effects-v3). All 15 after-blobs match the table: package.json 6c78dd7, FLOOR 1eb0c5e, effect-e7-carries 74e8b73, apk-11b 0e28494, apk 59a388c, export-11a dec1d73, pause3-release-export 95424f0, page 373f58a, maker/build 9f587a2, maker/export 744867f, maker home.ts 63e5836, board 69abfbf, play-stage/build 765198a, placed-frozen b37f5af, placed-source 1de5ef5 |
| Reference diff | `git diff 21430fb0 f7a8a661` is byte-equal to the reference diff in the guide (both sha256 90e6539c...) |
| Step size | 168 counted lines (+147 -21) against 21430fb0, under the 400 cap |
| Hand-back commit | adds only handback/step-pause3/r1/HANDBACK.md (3f6e52d6), changed-files.txt (973dea21), stat.txt (4eafca06); no guide or code edit |
| Hand-back paths | box-paths PASS on the hand-back folder and changed files; handback-paths.py: `handback paths: 0 hits`; raw grep matches only the maker home module file name |
| Merge tree | `git merge-tree --write-tree origin/main b3f11751` = 0433ba4d, the tip tree, clean |

## 2. Reruns on the tip b3f11751 (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; runs check:floor, typecheck, typecheck:tools, lint, deps, check:state, check:law, check:diff; 1443 tests, 1443 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1443, floor 1443); tests/FLOOR 1443 |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 21430fb0 |
| Empty-TMPDIR npm test | fresh empty folder: 1443/1443 pass, then 0 entries left |
| Checks r1 tests | 7/7 |
| Pause3, RE1e, RE1f tests | 13/13 on their own |
| Status | clean after all runs |

## 3. Export trim and live Test (own probes)

- The Maker site build writes play-game/<stamp>/ beside play-stage/<stamp>/. Release tree 150 files, Test tree 160. The 10 files only in the Test tree are the 9 src/art/*.js and tools/play-stage/recipe-objects.js; nothing only in release. The only common file that differs is tools/play-stage/placed-source.js (plus build.json). Release has 0 src/art, 0 recipe-objects.js, 0 editor files.
- Release build.json: commit is the build sha, keys equal the release files, 0 sha256 mismatches. Two site builds give identical play-game and play-stage trees.
- Test tree against base 21430fb0: adds placed-source.js; board.js differs; nothing removed.
- buildGame on demo.tileproj with the release tree: ok, repeat zips byte-identical, 162 entries, 0 src/art/*.js, 0 recipe-objects.js, no placed-frozen.js, 0 recipes/ entries, 0 src/editor entries, baked asset_9b136bdd2e33d976.png present, zip build.json sums all match. With the Test tree: ok, 172 entries including the 9 src/art files.
- Live Test on demo.tileproj draws 1 recipe object (moss-crate@1), pixels 19x27, sha256 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6, same as base 21430fb0; scene().assets identity stable.

## 4. b2s smoke

Three runs on the tip, Google Chrome, ports 19061, 19062, 19063: each 37 ok, 0 FAIL, SMOKE PASS.

| Run | check 11 @390 | check 11 @360 |
|---|---|---|
| 1 | texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0, look memory 33.25 MiB | texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0, look memory 27.89 MiB |
| 2 | same | same |
| 3 | same | same |

The builder's earlier check 11 @360 failure (2D canvas resizes 18) did not reproduce here. b2s SHA256SUMS checks OK and is unchanged (cb9e37b4...).

## 5. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 fe8dcf6c...)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal the base; docs unchanged on the branch; ui-shell/mock-effects-v3/ deleted (folder gone).

## Hand-back claims against the code

HANDBACK.md, changed-files.txt and stat.txt match the branch: base, code head, tree, the 17 files, green counts, step size 168, leak 0, b2s 37 ok, tools tsc 0, the pins, and the shipped test sha256 e3567fe5 (blob 95424f0d). Every line cite checks out: page.ts:33 NO_REV, :98 held, :99 null return, :100 heldEntry, :103 await commit, :107 heldEntry and NO_REV, :95 undo line with ?? 0 unedited; package.json:13 and :21; board.ts:1; play-stage/build.ts:34, :36, :41; maker/build.ts:27; export.ts:24; home.ts:329 and :199.

Build law: no requestAnimationFrame, timer or clock and no chess in added lines; no new cache; Law 12 holds (check:diff 0); 168 lines.

## Notes (not blocking)

1. HANDBACK reports one earlier b2s run on the builder's machine that failed only check 11 at 360 (2D canvas resizes 18). My 3 runs here all show 0 resizes at 360 and 390. Watch check 11 in later steps.
2. HANDBACK says the builder used Node v22, did not re-run npm ci, and disabled Node's compile cache for the leak count. Nothing of that is committed. My reruns used Node v24 and a fresh npm ci, and the leak count was 0 without extra settings.
3. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording; no PR is open.
4. As the guide says, the APK demo export still builds the Test play tree, so an APK still carries the recipe interpreter.

## Repro

1. Fresh anonymous clone; fetch step/pause3-r1-chatA; git ls-remote origin main gh-pages step/pause3-r1-chatA and pull refs; git log of the branch.
2. git diff 21430fb0 f7a8a661 and compare with the guide's reference diff block; compare blobs with the Files table; sh scripts/step-size.sh 21430fb0 on the tip; git diff f7a8a661 b3f11751; box-paths and handback-paths on the hand-back; git merge-tree --write-tree origin/main b3f11751.
3. On the tip: npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; npx tsc --noEmit; eslint; node scripts/check-diff.ts 21430fb0; node --test tests/tools/checks-box-paths.test.ts; npm test with TMPDIR at a fresh empty folder, then count entries.
4. Build the Maker site with tools/maker/build.ts into an empty folder; compare play-game/<stamp>/ with play-stage/<stamp>/; check release build.json sums; build twice and compare; compare the Test tree with a base build.
5. Export demo.tileproj through buildGame with the release tree and with the Test tree; list zip entries and check sums; open demo.tileproj through openProject and createPlay on the tip and base and compare recipe pixels.
6. Run the b2s smoke on non-zero ports several times and read check 11 at 390 and 360; check pins and do-not-touch trees.
