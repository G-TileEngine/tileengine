# Step F4b1 r3 rebase paste check (QA & Build Guard)

Paste: step-f4b1-r3-paste.md (16 lines), with its SHA256SUMS, in the f4b1-r3 share folder.
Target: PR #161 (branch step/step-f4b1-r2-chatA, tip faea7c6c) rebased onto main 67dc8c8e, the F4b0 merge (PR #162).
QA reran every check itself from fresh clones. EA's and CoS's greens were not used, and EA's verify scripts were not run.
GitHub main is 67dc8c8e and step/step-f4b1-r2-chatA is faea7c6c (git ls-remote). No step/step-f4b1-r3-chatA branch exists yet.

## Verdict: OK TO SEND

There are no must-fixes.

## 1. Kit files and paste text

| Check | Result |
|---|---|
| SHA256SUMS | 0038b18b566ff2ab389d313407bda88c2fd5916efc2dd5793807911a87b00953, matches the claim |
| Paste sha256 | f0174628abf7d7d49a3bce453407ccdfc2b917f49f57076fec7a43728d09ca68, matches; 16 lines |
| sha256sum -c | OK |
| Modes | both files 444 |
| Box paths | grep for /workspace, /tmp and /home finds 0 |
| Guide ref | docs/maker/steps/step-f4b1.md on main is a776f217..., as the paste says. The F4b0 guide sections named (§ Why this step exists, § After F4b0) exist |
| Base | main 67dc8c8e, tree 61883099, tests/FLOOR 1361: all correct |
| Commands | step 1 fetch and FETCH_HEAD check work against GitHub (FETCH_HEAD faea7c6c). Step 2 branch step/step-f4b1-r3-chatA and `--onto 67dc8c8e b9e1b4b0` are exact. The four replayed commits are named correctly |
| Conflicts | "tests/FLOOR conflicts twice, in 1690501 and b25ec2d, both to 1368" is correct (see section 2) |
| Expected tree | 0cb9a6d4 and FLOOR 1368 are correct. The note that the tree is 47488372 plus main's 9 docs, kit and hand-back files is present and correct (section 3) |
| 9f4a349e warning | correct: cherry-picking only 16905015 and b25ec2de onto 67dc8c8e, with FLOOR 1368, gives tree 9f4a349e |
| Hand-back | handback/step-f4b1/r3/HANDBACK.md. handback-paths.py exists on main |
| b2s sums | the paste only says handoff/steps/tests/step-f3c-b2s/SHA256SUMS stays cb9e37b4. Nothing tells the builder to change it |
| Smoke paths | served.mjs and readback.mjs are on main under handoff/steps/tests/step-f4b1-r2/ and step-f4b0/. Their sha256 match the locked kit copies (c8497f2b and 622ba923) |

## 2. Rebase done exactly as the paste says

```
git fetch origin && git fetch origin step/step-f4b1-r2-chatA     # FETCH_HEAD faea7c6cdde67ea9c403a92633799368157da667
git checkout -b step/step-f4b1-r3-chatA faea7c6c
git rebase --onto 67dc8c8e4e95d98dbe040c858470aa824a0d3f82 b9e1b4b0
```

| Replay | Conflict | tests/FLOOR stages (base / ours / theirs) | Set to |
|---|---|---|---|
| 1690501 r1 code | tests/FLOOR only | 1360 / 1361 / 1366 | 1368 |
| 3610234 r1 hand-back | none | | |
| b25ec2d r2 code | tests/FLOOR only | 1366 / 1368 / 1367 | 1368 |
| faea7c6 r2 hand-back | none | | |

Result: four commits, 67dc8c8e -> ebb96935 (r1 code) -> 6af42c9b (r1 hand-back) -> 0373b3a2 (r2 code, tree 8a43afa7) -> 0e7473d2 (r2 hand-back).
Tip tree 0cb9a6d420aad0fb3fadd984b7089d7f8ccd4dc0, tests/FLOOR 1368, clean tree. This matches the paste.
git range-diff b9e1b4b0..faea7c6c 67dc8c8e..0e7473d: both hand-back commits are identical (=). The two code commits differ only in tests/FLOOR and in the context line next to F4b0's added sun-driver test. F4b1's own changes are unchanged.

## 3. Tree against 47488372

git diff --name-status 47488372 0cb9a6d4 shows exactly 9 added files and nothing else:
docs/maker/steps/step-f4b0.md; docs/qa/step-f4b0-kit-review.md, step-f4b0-pr162-review.md, step-f4b0-cos-handback-verify.md; handback/step-f4b0/r1/HANDBACK.md, changed-files.txt, stat.txt; handoff/steps/tests/step-f4b0/readback.mjs, SHA256SUMS.
These are the same 9 files as the added files in git diff 4820c014 67dc8c8e. Outside docs, hand-back and handoff nothing differs, so code, tests, fixtures and data are identical to 47488372.

Of the files F4b1 changed (b9e1b4b0..faea7c6c), only tests/FLOOR (1367 -> 1368) and tests/runtime/render/sun-driver.test.ts differ between faea7c6c and the r3 tree. The test file differs only by F4b0's own added test.

## 4. Reruns on the rebased tip 0e7473d2

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1368 tests, 1368 pass, 0 fail; check:floor OK (floor 1368); check:state, check:law OK; check:diff findings 0 (base 67dc8c8e) |
| check:diff / check:law | findings 0 / OK |
| eslint --max-warnings 0 | exit 0, clean |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; maker/home.ts 194 twice) |
| step size vs 67dc8c8e | 395 changed lines (+367 -28), 150-400 normal |
| body.ts blob | 4977e22cad7ab3a146442c6eca93aadbef3cdef6 |
| b2s SHA256SUMS | cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f |
| Trial build | tools/f3c-b-trial/build.ts exit 0; trial.json commit 0e7473d2, project data/templates/demo.tileproj |
| served.mjs (F4b1 r2 kit copy, given folder), 2 runs | SERVED SMOKE PASS both. 390: 3 of 3 known, 10 cast chunk draws. 360: 3 of 3 known, 17 cast chunk draws |
| served.mjs (main's copy) | SERVED SMOKE PASS, same counts |
| readback.mjs SLOW=200, 2 runs | READBACK SMOKE PASS; 0 in frames, 9 outside frames; warm 2.5 / 2.9 ms, first graded 2.4 / 2.6 ms (headless) |
| readback.mjs SLOW=0, 2 runs | READBACK SMOKE PASS; 0 in frames, 9 outside frames; warm 0.8 / 0.7 ms, first graded 1.4 / 1.3 ms (headless) |
| Full headless trial 390x844 dpr 3 | context 4.2 ms in a 4.8 ms frame (accepted); warm 1.9 ms; worst other setup frame 1.9 ms PASS; first graded frame 2.3 ms PASS; still, pan, zoom and floor PASS; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |
| Full headless trial 360x800 dpr 3 | context 6.1 ms in a 7.1 ms frame (accepted); warm 2.1 ms; worst other setup frame 2.1 ms PASS; first graded frame 4.4 ms PASS; all four rows PASS; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |
| Tree after runs | clean (0 changed) |

The headless figures are a proxy, not a phone result. QA F1 (the warm frame over 8 ms on both phones) stays open until the phone reruns on r3's f4b/ publish.

## 5. Notes (not blocking)

- The F4b0 guide on main (§ After F4b0, item 2) says "The only conflict is tests/FLOOR". The paste is more precise: the file conflicts twice. The builder follows the paste. EA may tidy the guide wording later.
- The paste gives the served cast counts as 10 at 390 and 17 at 360. These counts vary with timing; the smoke gates only on more than 0. A different count with SERVED SMOKE PASS is not a failure.
- The paste's step-size line is measured before the hand-back. handback/ is not counted, so it stays 395 after the hand-back commit.

## Repro

1. Fresh clone of G-TileEngine/tileengine. Check git ls-remote: main 67dc8c8e, step/step-f4b1-r2-chatA faea7c6c.
2. In the f4b1-r3 share folder: sha256sum SHA256SUMS step-f4b1-r3-paste.md; sha256sum -c SHA256SUMS; stat -c %a on both; grep -cE '/workspace|/tmp|/home' step-f4b1-r3-paste.md.
3. Do the rebase as in section 2. At each stop, list git diff --name-only --diff-filter=U, write 1368 to tests/FLOOR, git add tests/FLOOR, git rebase --continue.
4. git rev-parse HEAD^{tree} (0cb9a6d4); cat tests/FLOOR (1368); git diff --name-status 47488372 HEAD.
5. npm ci && npm run green; npm run check:diff; npm run check:law; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; sh scripts/step-size.sh 67dc8c8e4e95d98dbe040c858470aa824a0d3f82.
6. git rev-parse HEAD:tools/art-bake/body.ts; sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS.
7. Build the trial page: node tools/f3c-b-trial/build.ts <folder> <HEAD>. With PLAYWRIGHT_CORE and CHROME set, run served.mjs . <port> <folder> <shots>, then SLOW=200 and SLOW=0 readback.mjs . <port> <folder>.
8. Full trial at 390x844 and 360x800, dpr 3, and read the GL setup line.
