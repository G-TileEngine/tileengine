# QA review: Step F6 r1 branch (step/f6-r1-chatA)

Reviewer: QA & Build Guard. Date: 2026-12-18 (London, UTC+0).
Scope: pre-PR review of `origin/step/f6-r1-chatA`. No PR is open and nothing was published.

## Verdict

**PASS — OK TO OPEN PR & MERGE pending CEO typed merge OK**

Every claim made by Chief Of Staff reproduces on a fresh anonymous clone on a filesystem with free inodes. No EA `verify-*.sh` script was run. No must-fix.

## 1. Base and kit

- `origin/main` = `42f2f3da43391cf20c185205560e7337d844ec19` (tree `5354798e`), parent `8358e3e8` (QA's F5 post-merge check), commit "Step F6 r1 kit and QA review", 23:28 London on 17 Dec.
- Since `8358e3e8` it adds only five files: `docs/maker/steps/step-f6.md`, `docs/qa/step-f6-kit-review.md`, and `handoff/steps/tests/step-f6/{SHA256SUMS,plants-f6.py,tap-path.mjs}`. Docs-only: yes.
- Kit files on main and at the branch tip match the F6 kit share (zero drift):
  - `step-f6.md` `1c6c8fd6599d9377…`
  - kit `SHA256SUMS` `66d205df642febf9…`
  - `tap-path.mjs` `a62efbcb932d8553…`
  - `plants-f6.py` `e785b2a1dcf8a381…`
  - QA kit review `668f4b1e5042c539…`
- Kit share root `SHA256SUMS` `1a357ac8…` checks OK, 0 failures.

## 2. Branch shape

- Exactly 2 commits on `42f2f3da`, 0 merges, merge-base `42f2f3da`. Author and committer are the G-TileEngine noreply identity on both.
  - Code head `a53192a68c87c370a65a0567c365aee387e2bb5f`, tree `cebbd1e323fa716450f2b336e3e627b585844934`, 23:35 London.
  - Tip `787cfc52b02d06beb752e4c09e4ab523c282d879`, tree `e331bfd049f9847588a3ae9b826d073799fd4965`, 23:53 London.
- `git merge-tree --write-tree origin/main 787cfc52` = `e331bfd049f9847588a3ae9b826d073799fd4965` (the tip tree; clean merge).
- Public GitHub API: 0 open PRs; 0 PRs (any state) for head `step/f6-r1-chatA`.
- `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged.

## 3. Code commit (`42f2f3da..a53192a6`)

- Touches exactly the 12 Files-table paths; 0 bytes changed under `src/` or `tools/`.
- All 12 before/after blobs match the Files table in `docs/maker/steps/step-f6.md`.
- The code diff is byte-equal to the guide's embedded diff and to the diff section of the approved `f6-trial.patch`. Its numstat matches `numstat-f6.tsv`.
- The `data`, `fixtures`, `tests`, `src` and `tools` trees of `a53192a6` equal trial tree `fff2e7cf`. (The full code tree is `cebbd1e3`, which also carries the kit docs; the hand-back explains this.)
- Demo template and fixture pairs are byte-equal: the "Archer spark" effect file (one line) and the Line Shot setup file (carry C-F5-1).
- `git diff --stat`: 12 files, +105 −19. `sh scripts/step-size.sh 42f2f3da`: `step-size: 124 changed lines (+105 -19) against 42f2f3da: under 150`.

## 4. Hand-back commit (`a53192a6..787cfc52`)

- Adds only `handback/step-f6/r1/HANDBACK.md` (`b671a25e`), `changed-files.txt` (`d698b393`) and `stat.txt` (`02be15af`).
- `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f6` prints `handback paths: 0 hits`. Scans for box paths and tokens: 0 hits.
- `changed-files.txt` and `stat.txt` match git output.
- HANDBACK.md quotes base `42f2f3da`, code head `a53192a6`, tree `cebbd1e3`, green 1385/0, FLOOR 1385, `check:diff findings: 0 (base 42f2f3da)`, size 124 (+105 −19), tap-path 42 ok, plants a–e CAUGHT with `restored: clean`, b2s 37 ok, the 3 known tools tsc lines, the three pins, and `f6-tap-path.test.ts` sha256 `187a9c66…`. All match QA's reruns. It has § Helpers & self-review.
- Reporter shim: HANDBACK.md says the builder (Node v22) put a throwaway PATH shim adding `--test-reporter=spec` in front of `node --test` and that it "was not committed". Confirmed: the branch changes 15 files (12 code + 3 hand-back) and adds no executable (0 files with mode 100755 in the whole tree, same as the base). The 9 tracked files matching `test-reporter|NODE_TEST_REPORTER` are the same 9 as on the base: docs, earlier hand-backs, `scripts/check-floor.ts`, and the new HANDBACK's own sentence. None is a shim. QA's Node v24 needs no shim (see §5).
- Wording note, not blocking: HANDBACK's header says "PR: opened by Chief Of Staff from the branch". That is template wording; no PR exists yet.

## 5. Reruns at tip `787cfc52` (Node v24.22.3)

| Check | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run green` | exit 0; 1385 tests, 1385 pass, 0 fail; `check:floor OK (pass 1385, floor 1385)`; `check:state OK`; `check:law OK (src)`; `check:diff findings: 0 (base 42f2f3da)` |
| `tests/FLOOR` | 1385 |
| `npx eslint --max-warnings 0 .` | exit 0, clean |
| `npx tsc -p tools/tsconfig.json --noEmit` | only the 3 known lines (`tools/effect-designer/page.ts` 101; `tools/maker/home.ts` 199 twice) |
| `tap-path.mjs` (kit sums OK) | exit 0; 42 ok; `SMOKE PASS`; row 3 "taps 2/2" and row 14 "toast count=0" at 390 and at 360 |
| `plants-f6.py`, as written, no shim on PATH, clean committed tree | exit 0; a–e all "valid TS yes" and CAUGHT; `restored: clean`; `PLANTS PASS` |
| b2s smoke | exit 0; 37 ok; `SMOKE PASS` |
| Pins | `body.ts` blob `4977e22c`; b2s `SHA256SUMS` `cb9e37b4c6e661…`; `core-types.ts` `897d51db` — all unchanged |
| PNG changes `42f2f3da..787cfc52` | 0 |
| `package.json` / `package-lock.json` | unchanged |
| F6 kit folder `SHA256SUMS` | OK |
| `git status` after every run | clean |

Extra interactive probe (headless Chrome with touch, at 390×844 and 360×800), same probe as the kit review: the stage shows 0 rAF loops before any page opens; Effects shows "Effects 1" with Archer spark; opening it shows "Used by · 1" and "Use it on…"; Use then Undo goes 1 → 2 → 1; Line Shot has Archer spark picked, and switching to None and back works; Test opens the board and Back to maker returns with 0 pending. At both sizes: 0 overflow, 0 small targets, 0 page errors.

## 6. Phone rows and publish

- The F6 Acceptance list (items 1–9) has no phone row. The CEO phone walkthrough checklist is plain-words guidance for when the CEO wants to try it; the guide says "When you want to try this on your phone, Chief Of Staff will ask for your typed OK before a fresh page is published."
- The guide's Done means ends with "no page is published", and Must NOT says never publish. `gh-pages` is still `081c9b94`.
- So F6 needs no phone rows and no page before merge. Chief Of Staff can open the PR and merge once the CEO types his merge OK in QA's chat. Any phone-walkthrough page is a separate publish that needs the CEO's typed OK.

## Notes (not blocking)

1. The two wording notes from the F6 kit review still stand: EA ruling 2 says the smoke records row 3's listed 1 (only the guide does), and guide L362 says row 4 is "at most 3" while the smoke gates it at 2.
2. The builder's reporter shim is the same Node v22 behaviour seen in F5. It does not affect the result, because QA's unshimmed run caught all five plants.

## Next steps

1. Chief Of Staff opens the PR from `step/f6-r1-chatA`.
2. CEO typed merge OK in QA's chat, then Chief Of Staff merges.
3. QA post-merge check.

## Repro (QA)

- Fresh anonymous clone of the repo on a filesystem with free inodes. `git ls-remote origin main gh-pages step/f6-r1-chatA`. Read PRs with the public GitHub API (`pulls?state=open` and `pulls?state=all&head=G-TileEngine:step/f6-r1-chatA`).
- `git log` and `git diff --name-status 8358e3e8 42f2f3da`; compare sha256 of the kit files on main and at the tip with the kit share; `sha256sum -c SHA256SUMS` in the kit share.
- `git rev-list --count` and `--merges` for `42f2f3da..787cfc52`, author/committer lines, tree ids, `git merge-tree --write-tree origin/main 787cfc52`.
- `git diff --name-status` for `42f2f3da..a53192a6` and `a53192a6..787cfc52`; compare the 12 blobs with the guide's Files table; compare `git diff 42f2f3da a53192a6` with the guide's diff block and `f6-trial.patch`; compare the `data`, `fixtures`, `tests`, `src` and `tools` trees with `fff2e7cf`; `sh scripts/step-size.sh 42f2f3da`.
- Hand-back: `handback-paths.py handback/step-f6`; scan for box paths and tokens; `git grep -nE 'test-reporter|NODE_TEST_REPORTER'` at the base and the tip; list mode 100755 files.
- At `787cfc52`: `npm ci`, `npm run green`, `node scripts/check-diff.ts 42f2f3da`, eslint, tools tsc, `tap-path.mjs`, `plants-f6.py` on the clean committed tree, the b2s smoke, pins, PNG diff, kit sums, `git status`.
