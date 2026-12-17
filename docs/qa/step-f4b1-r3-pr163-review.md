# Step F4b1 r3 PR #163 review (QA & Build Guard)

PR #163, "Step F4b1 r3: objects + cast layer, rebased on F4b0 (supersedes #161)". Branch step/step-f4b1-r3-chatA.
Tip b8869892e8afe4951772a6493bc15bc1de4cdf4b (tree 2a4df91d), code head 569bec61 (tree 8a43afa7), replayed r2 hand-back a7eb8192 (tree 0cb9a6d4).
Branch base 67dc8c8e (the F4b0 merge). PR base main 5693aeb6.
QA reran every check itself from a fresh clone. CoS's greens were not used, and EA's verify scripts were not run.

## Verdict: PASS

There are no must-fixes. r3 is PR #161's F4b1 replayed unchanged onto F4b0, as the r3 paste requires.
This is a code review PASS only. The merge still needs the phone rows on r3's f4b/ publish (QA F1, the warm frame) and the CEO's own merge OK. The publish needs the CEO's typed OK naming the commit.

## 1. Chain, base and merge

| Check | Result |
|---|---|
| GitHub refs | main 5693aeb6; step/step-f4b1-r3-chatA and refs/pull/163/head both b8869892 |
| PR state | open; base main 5693aeb6; mergeable true, mergeable_state clean; 5 commits |
| Chain | 67dc8c8e -> 02a49b69 (r1 code) -> 6860e0c6 (r1 hand-back) -> 569bec61 (r2 code) -> a7eb8192 (r2 hand-back) -> b8869892 (r3 hand-back). One parent each, no merges |
| Against QA's paste rebase | 02a49b69 = ebb96935, 6860e0c6 = 6af42c9b, 569bec61 = 0373b3a2, a7eb8192 = 0e7473d2. Each pair has the same tree, parent, author and message. They differ only in the committer line (identity and date) |
| Code head tree | 8a43afa7, as claimed |
| Tree before r3 hand-back | a7eb8192 tree 0cb9a6d420aad0fb3fadd984b7089d7f8ccd4dc0, as the paste requires. tests/FLOOR 1368 |
| Main 5693aeb6 | adds only docs/qa/step-f4b0-postmerge-check.md and docs/qa/step-f4b1-r3-paste-check.md (the second is QA's own doc, sha256 8c9f27d0...). No code, test, kit or hand-back change |
| Merge onto main | git merge-tree --write-tree origin/main b8869892 is clean, tree 98ede75d. GitHub's test merge ref is 98157d9e with the same tree 98ede75d |
| Docs and kit | nothing under docs/, handoff/, scripts/, package.json or package-lock.json changes between 67dc8c8e and the tip |

## 2. r3 hand-back

| Check | Result |
|---|---|
| Files | a7eb8192..b8869892 adds only handback/step-f4b1/r3/: HANDBACK.md (84 lines), changed-files.txt, stat.txt, 390-served.png, 360-served.png, 390-test.png, 360-test.png, crop-cols2-5-rows4-7-x4.png (8 files) |
| Box paths | handback-paths.py handback/step-f4b1 prints "handback paths: 0 hits"; a path grep finds 0 |
| changed-files.txt / stat.txt | both identical to the real diff 67dc8c8e..569bec61 outside handback/: 23 files, +367 -28 |
| Claims | base, code head and tree, the four replayed commits, both FLOOR conflicts set to 1368, tree 0cb9a6d4, green 1368/0, step size 395, served and readback PASS, pins, and the three known tsc lines all match QA's reruns |
| Phone results | none claimed. It says phone rows are "Not started" and that publishing waits for a fresh typed CEO OK |
| Pictures | 390-served, 360-served, 360-test and the crop are byte-identical to r2's. 390-test differs from r2's (35cff707 vs 25fc1881), which fits "made again". The served shots show both oaks, the house and the cast shadows; the Test shots show the same scene |
| Drift | none found between the hand-back, the paste and the code |

## 3. Reruns at the tip b8869892

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1368 tests, 1368 pass, 0 fail; check:floor OK (floor 1368); check:state OK; check:law OK; check:diff findings 0 (base 67dc8c8e) |
| check:diff / check:law | findings 0 / OK |
| eslint --max-warnings 0 | exit 0 |
| tools tsc | exit 2, only the 3 known lines (effect-designer/page.ts 101; maker/home.ts 194 twice) |
| step size vs 67dc8c8e | 395 changed lines (+367 -28) |
| body.ts blob | 4977e22cad7ab3a146442c6eca93aadbef3cdef6 |
| b2s SHA256SUMS | cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f |
| served.mjs on the tip build | SERVED SMOKE PASS; 390: 3 of 3 known, 10 cast chunk draws; 360: 3 of 3, 17 |
| Plant P2 (page passes no alpha) | readback FAIL at SLOW=200: 8 getImageData in the warm frame (5 x 144x240, 50x69, 46x64, 80x66). FAIL at SLOW=0: 8 getImageData in a graded frame. Exit 1 both. readback still catches the regression on this tip |

## 4. Staged publish folder for f4b/

Built from a clean checkout of b8869892 with `node tools/f3c-b-trial/build.ts <out> b8869892e8afe4951772a6493bc15bc1de4cdf4b`, the builder the guide names for the f4b/ page. Node v24.22.3, the same as r2-out's build.json.
Staged as r3-out in the f4b1-phone folder, with r3-SHA256SUMS (sha256 of each file, sorted paths).

| Check | Result |
|---|---|
| Files | 159; sha256sum -c r3-SHA256SUMS: all OK |
| r3-SHA256SUMS sha256 | 28ff6a22af07ce048815b2406b4f52e4fc07b2130bb0295f91c79c632fe17fa9 (r2-SHA256SUMS is 50e2fdc0...) |
| build.json / trial.json | commit b8869892; project data/templates/demo.tileproj |
| served.mjs on the exact folder, 2 runs | SERVED SMOKE PASS both; 390: 3 of 3, 10 chunk draws; 360: 3 of 3, 17 |
| readback SLOW=200 on the exact folder, 2 runs | READBACK SMOKE PASS; 0 in frames, 9 outside; warm 2.3 / 2.4 ms, first graded 2.5 / 2.7 ms (headless) |
| readback SLOW=0 on the exact folder, 2 runs | READBACK SMOKE PASS; 0 in frames, 9 outside; warm 0.7 / 1.0 ms, first graded 1.6 / 1.7 ms (headless) |
| Full headless trial 390x844 dpr 3 | context 4.2 ms in a 5.1 ms frame (accepted); warm 2.3 ms; worst other setup frame 2.3 ms PASS; first graded frame 4.0 ms PASS; still, pan, zoom, floor PASS; GL vs JS reference 0 px off; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |
| Full headless trial 360x800 dpr 3 | context 4.9 ms in a 5.9 ms frame (accepted); warm 2.5 ms; worst other setup frame 2.5 ms PASS; first graded frame 4.4 ms PASS; all four rows PASS; GL vs JS reference 0 px off by more than 2; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |

Diff against r2-out: the same 159 paths. Only 4 files differ:
- build.json and trial.json: only the commit field, faea7c6c -> b8869892.
- src/runtime/host/raf-driver.js: F4b0's change, `o.pixels?.(id)` becomes `o.pixels?.(id) ?? o.alpha?.(id)`, plus the comment.
- tools/play-stage/page.js: F4b0's change. An `alphas` map, `keep` gains `read = false`, unit and object pictures (`!pic.tiles`) are read once at load on a CPU canvas, and the driver gets `alpha: (id) => alphas.get(id)`. One import line gains spacing only.
No F4b1 file differs from r2, as expected for a rebase.

## 5. Build law

| Rule | Result |
|---|---|
| One clock / requestAnimationFrame | holds. The diff from 67dc8c8e adds no requestAnimationFrame, timer or second clock |
| UNIT and TILE as the only pipes | holds. Objects are placed and measured in tiles and world art px through the existing scene and render paths; no new pipe |
| No copied chess trees | holds. No chess code in the diff |
| Own entry / pack | holds. The page is the existing trial build, marked for the demo project through the export's own route |
| No scope creep | holds. r3 adds no code; the only new commit is the r3 hand-back |
| Mobile touch and performance | headless setup gate met at both widths, warm included. The phone proof is still owed: QA F1 stays open until S21 Chrome and the Red Magic WebView rows pass on r3's f4b/ publish |

## 6. Notes (not blocking)

- Cast chunk draw counts vary with timing (builder 12/18, CoS 10-11/17-18, QA 10/17). The gate is more than 0.
- At 360 the headless zoom row had one 58.5 ms frame and the floor row one 15.6 ms frame, with 0.3% and 0% dropped. Both rows printed PASS. These are headless desktop figures; the phone rows decide.
- The r3 hand-back's served shots are not byte-identical to QA's served shots of the staged folder (different capture scale or timing), but both show the same scene.

## Repro

1. Fresh clone; fetch main and refs/pull/163/head. Check the chain and trees with git log --format='%h %t %p %s' 67dc8c8e..b8869892.
2. Compare each replayed commit with QA's paste rebase by tree, and git diff 67dc8c8e origin/main --name-only for main's two docs. git merge-tree --write-tree origin/main b8869892.
3. git diff --name-status a7eb8192 b8869892; python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b1; compare changed-files.txt and stat.txt with git diff 67dc8c8e 569bec61 outside handback/.
4. At b8869892: npm ci && npm run green; npm run check:diff; npm run check:law; npx eslint --max-warnings 0 .; npx tsc -p tools/tsconfig.json --noEmit; sh scripts/step-size.sh 67dc8c8e4e95d98dbe040c858470aa824a0d3f82; git rev-parse HEAD:tools/art-bake/body.ts; sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS.
5. node tools/f3c-b-trial/build.ts <r3-out> b8869892e8afe4951772a6493bc15bc1de4cdf4b; list and hash every file into r3-SHA256SUMS; diff -r against r2-out.
6. With PLAYWRIGHT_CORE and CHROME set: node handoff/steps/tests/step-f4b1-r2/served.mjs . <port> <r3-out> <shots>; SLOW=200 and SLOW=0 node handoff/steps/tests/step-f4b0/readback.mjs . <port> <r3-out>.
7. Full trial on r3-out at 390x844 and 360x800, dpr 3; read the GL setup line.
8. Plant: in a worktree at b8869892 remove `alpha: (id) => alphas.get(id), ` from tools/play-stage/page.ts, commit, build, and run readback at SLOW=200 and SLOW=0. Both must FAIL with 8 reads in a frame.
