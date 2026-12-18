# QA review: Step F6b r1 branch (step/f6b-r1-chatA)

Reviewer: QA & Build Guard. Date: 2026-12-18 (London, UTC+0).
Scope: pre-PR review of `origin/step/f6b-r1-chatA`. No PR is open and nothing was published.

## Verdict

**PASS — OK TO OPEN PR & MERGE** (merge itself waits for the CEO's typed merge OK)

Every claim made by Chief Of Staff reproduces on a fresh anonymous clone on a filesystem with free inodes. No EA `verify-*.sh` script was run. No must-fix.

## 1. Base and kit

- `origin/main` = `e3388381ae68f8e83270602ce2cb2aba52748b9e` (tree `a2e786d5`), parent `0a360faf`, commit "Step F6b r1 kit and QA review", 02:54 London.
- Between `0a360faf` and `e3388381` only five files were added: `docs/maker/steps/step-f6b.md`, `docs/qa/step-f6b-kit-review.md`, and `handoff/steps/tests/step-f6b/{SHA256SUMS,plants-f6b.py,smoke-f6b.mjs}`. Docs-only: yes.
- Kit files on the base and at the tip match the locked F6b kit share:
  - `step-f6b.md` `d0027b9e68dd76bb…`
  - kit `SHA256SUMS` `d40cefa339bce944…`
  - `smoke-f6b.mjs` `450fc2c06e7767d4…`
  - `plants-f6b.py` `83e8a8da74432891…`
  - QA kit review `2406b2dc7556c49e…`

## 2. Branch shape

- Exactly 2 commits on `e3388381`, 0 merges, merge-base `e3388381`. Author and committer are the G-TileEngine noreply identity on both.
  - Code head `325f005f333de7470ce8692bcca8a31789832a04`, tree `3ae5f5c108930dcbf0c897137b955364648e7186`, 03:00 London.
  - Tip `11ce3921bef362af1b9831ae2dd3e32c7c591d3b`, tree `ffd987688608f6dc067aa576828c74a562258979`, 03:31 London.
- `git merge-tree --write-tree origin/main 11ce3921` = `ffd98768…` (the tip tree; clean merge).
- Public GitHub API: 0 open PRs; the newest PR is #167 (F6, merged). No PR exists for F6b.
- `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged.

## 3. Code commit (`e3388381..325f005f`)

- Touches exactly the 10 Files-table paths. `data`, `fixtures`, `docs`, `handoff`, `package.json` and `package-lock.json` are unchanged.
- All 10 before/after blobs match the Files table in `docs/maker/steps/step-f6b.md`.
- The code diff is byte-equal to the guide's embedded diff and to the diff section of the locked `f6b-trial.patch` (the patch only adds git's "-- " / "2.47.3" signature). No discrepancy.
- The `data`, `fixtures`, `tests`, `src` and `tools` trees of `325f005f` equal EA's trial tree `7e495f76`.
- `git diff --stat`: 10 files, +142 −17. `sh scripts/step-size.sh e3388381`: `step-size: 159 changed lines (+142 -17) against e3388381: 150-400: normal`.

## 4. Hand-back commit (`325f005f..11ce3921`)

- Adds only `handback/step-f6b/r1/HANDBACK.md` (blob `d50a3ee0`), `changed-files.txt` (`e4b11d8a`) and `stat.txt` (`9214e286`), all mode 100644.
- `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f6b` prints `handback paths: 0 hits`. A scan for "/workspace", "/tmp", "/home", "/cursor" and token prefixes finds only the quoted `tools/maker/home.ts` in the tsc line.
- `changed-files.txt` and `stat.txt` match git output (10 files, +142 −17).
- HANDBACK.md quotes base `e3388381`, code head `325f005f`, tree `3ae5f5c1`, green 1391/0, FLOOR 1391, `check:diff findings: 0 (base e3388381)`, size 159 (+142 −17), F6b smoke 27 ok, plants a–f CAUGHT with `restored: clean`, tap-path 42 ok, b2s 37 ok, the 3 known tools tsc lines, the pins, the untouched seed, and `f6b-colour-chips.test.ts` sha256 `811793e2…` (matches). It has § Helpers & self-review, and its Law 12 line references match the code.
- Builder notes: a throwaway spec-reporter shim for plants (Node v22), "not committed"; and the 360 px Venom font note (section 6). Neither shim nor font change is committed: the branch adds no executable or font file (0 files with mode 100755 in the tree, same as the base), and the only new mentions of the reporter or Liberation Sans are sentences in the new HANDBACK.
- Wording note, not blocking: the header says "PR: opened by Chief Of Staff from the branch", template wording; no PR exists yet.

## 5. Reruns at tip `11ce3921` (Node v24.22.3)

| Check | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run green` | exit 0; 1391 tests, 1391 pass, 0 fail; `check:floor OK (pass 1391, floor 1391)`; `check:state OK`; `check:law OK (src)`; `check:diff findings: 0 (base e3388381)` |
| `tests/FLOOR` | 1391 |
| `npx eslint --max-warnings 0 .` | exit 0, clean |
| `npx tsc -p tools/tsconfig.json --noEmit` | only the 3 known lines (`tools/effect-designer/page.ts` 101; `tools/maker/home.ts` 199 twice) |
| `smoke-f6b.mjs`, unmodified | exit 0; 27 ok; `SMOKE PASS`; check 1 "cut": 0 at 390, 360 and 390 reduced motion |
| `plants-f6b.py`, as written, no shim, clean committed tree | exit 0; a–f all "valid TS yes" and CAUGHT on behaviour; `restored: clean`; `PLANTS PASS` |
| F6 `tap-path.mjs` | exit 0; 42 ok; `SMOKE PASS` |
| b2s smoke | exit 0; 37 ok; `SMOKE PASS` |
| Pins | `body.ts` blob `4977e22c`; b2s `SHA256SUMS` `cb9e37b4c6e661…`; `core-types.ts` `897d51db` — all unchanged |
| C-F5-1 seed, PNG, kit | `data/` and `fixtures/` unchanged; 0 PNG changes; F6b kit folder `SHA256SUMS` OK |
| `git status` after every run | clean |

## 6. 360 px Venom chip font note

The page's font stack is `"Segoe UI", system-ui, -apple-system, sans-serif`. On this box headless Chrome draws the chips in Noto Sans (Segoe UI is not installed; fontconfig maps it to Selawik, but Chrome picked Noto Sans). I measured all 8 chips on the unmodified tip, then forced each font with a test-only style:

| Font | 360×800 chip size | Venom text width | Venom scroll/client width | Any chip cut | Page overflow |
|---|---|---|---|---|---|
| default (Noto Sans) | 76×48, client 72 | 44.5 px | 72/72 | none | none (360/360) |
| Roboto (Android) | 76×48 | 40.5 px | 72/72 | none | none |
| Selawik (Segoe UI metrics) | 76×48 | 42.75 px | 72/72 | none | none |
| Liberation Sans | 76×48 | 42.0 px | 72/72 | none | none |
| DejaVu Sans | 76×48 | 49.1 px | **74/72** | Venom only | none |
| 390×844 default, Roboto, DejaVu Sans | 83.5×48, client 80 | 44.5 / 40.5 / 49.1 px | 80/80 | none | none (390/390) |

- All chips are 48 px tall. The chip row does not overflow (row scroll width = client width), and the page has no sideways scroll in any case.
- With DejaVu Sans at 360, Venom's content is 2 px wider than the chip's inner width. The label is not clipped: the text ends at 343.6 px and the chip's outer edge is at 344 px, and a screenshot shows "Venom" fully readable, just close to the right border.
- Android WebView uses Roboto, where Venom has about 5 px to spare at 360. The builder's 2 px overrun matches a wider default sans such as DejaVu Sans.
- Finding: not a bug on the CEO's Android phones. It is a non-blocking note: on a device whose sans-serif is as wide as DejaVu Sans, the Venom chip at 360 px is tight against its border. A later polish could shrink the chip padding or font slightly; nothing is needed for F6b.

## 7. Build law and phone rows

- One clock/rAF: no clock, timer or rAF is added. No new cache (Law 13); `middleStop` and `NO_TAGS` are named (Law 12). UNIT/TILE pipes untouched, no copied chess trees, own entry and pack unchanged, no scope creep: only the 10 guide paths. `check:law` OK.
- Mobile touch and performance: chips are 48 px tall and 76 px wide at 360; the perf and stress budget tests pass inside green.
- F6b's Acceptance list (items 1–9) has no phone row. The phone look check is optional and gated on the CEO's typed OK before any page is published. `gh-pages` is unchanged.

## Notes (not blocking)

1. The 360 px Venom tightness with very wide sans fonts (section 6).
2. The hand-back header's "PR: opened by Chief Of Staff from the branch" is template wording.
3. The kit review's notes still stand: effect lights follow `tint_ramp` now that Test knows the 8 chip ramps, and a saved rock or bloom shows no pressed chip.

## Repro (QA)

- Fresh anonymous clone on a filesystem with free inodes. `git ls-remote origin main gh-pages step/f6b-r1-chatA`; read PRs with the public GitHub API.
- `git log` and `git diff --name-status 0a360faf e3388381`; compare sha256 of the kit files on the base and tip with the kit share.
- `git rev-list --count` and `--merges` for `e3388381..11ce3921`, trees, `git merge-tree --write-tree origin/main 11ce3921`.
- `git diff --name-status` for `e3388381..325f005f` and `325f005f..11ce3921`; compare the 10 blobs with the Files table; compare `git diff e3388381 325f005f` with the guide's diff block and `f6b-trial.patch`; `sh scripts/step-size.sh e3388381`.
- Hand-back: `handback-paths.py handback/step-f6b`; scan for box paths and tokens; list mode 100755 files.
- At `11ce3921`: `npm ci`, `npm run green`, `node scripts/check-diff.ts e3388381`, eslint, tools tsc, `smoke-f6b.mjs`, `plants-f6b.py`, F6 `tap-path.mjs`, the b2s smoke, pins, seed and PNG diff, `git status`.
- Font check: in headless Chrome with touch, open a fresh demo, ☰ Effects, Archer spark; read each chip's box, scrollWidth/clientWidth, text width and platform font (CDP `CSS.getPlatformFontsForNode`) at 360×800 and 390×844, default and with the font forced to Roboto, DejaVu Sans, Liberation Sans, Selawik and Noto Sans.
