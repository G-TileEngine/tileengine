# Checks A–C, part r1 branch review: check A (box-paths) + shared report.ts (QA & Build Guard)

Branch `origin/step/checks-r1-chatA`. Guide `docs/maker/steps/step-checks.md` r1. Request: CoS hand-back review request for Checks r1.
All checks were rerun by QA on a fresh anonymous clone, on a filesystem with free inodes, with `TMPDIR` set there. No greens from other bots were trusted, no EA `verify-*.sh` was run, and nothing was pushed, merged, published or messaged.

## Verdict: PASS / OK TO OPEN PR & MERGE

No must-fix. Every CoS claim checked out. The code meets the guide's Done means and every r1 acceptance case, stays inside the r1 Files table, and holds the build law. The merge still needs the CEO's own typed merge OK in QA's chat; a PASS here is not that OK.

## 1. Claims checked

| Claim | QA rerun | Result |
|---|---|---|
| Branch tip `900e4dab`, tree `92c50db2` | `git ls-remote`: `900e4daba68714fa86212703697c84b54c03d10d`, tree `92c50db26f226e4ef31f2e16576a65b2bf527094` | match |
| Base `bd450431` = main | `origin/main` = `bd4504313e19634c980758e52fd3f1cf49c9e027` (13:30 London); base is an ancestor | match |
| Code head `b5ad16fe`, tree `d979334a` | `b5ad16fef1ff0be8e7924f963e5b5bfe7222c1e7`, tree `d979334a232c24e9e607078fab9f211b4f95bdd7` | match |
| Ancestry, 2 commits, no merges, noreply | `bd450431` → `b5ad16fe` → `900e4dab`; author and committer `G-TileEngine <…noreply.github.com>` | match |
| Guide r1 sha256 `08624f1f…960e`, 125 lines | same sha256, 125 lines, added by `bd450431` | match |
| Kit review `65fcae66…` | `docs/qa/step-checks-r1-kit-review.md` sha256 `65fcae66f880244dc7b8c8545b1760b70b0d39131fe9f32675147b84b4534949` | match |
| Code diff only 4 paths | M `tests/FLOOR` (`1a7d37ee` → `ed45f450`, 1397 → 1404), A `tests/tools/checks-box-paths.test.ts` `2e4cc917`, A `tools/checks/box-paths.ts` `38b8d873`, A `tools/checks/report.ts` `89ea78d3` | match |
| Hand-back adds only 3 files | `handback/checks/r1/{HANDBACK.md, changed-files.txt, stat.txt}`; `handback-paths.py handback/checks` prints `handback paths: 0 hits` | match |
| Green 1404/0, FLOOR 1404 | `npm ci && npm run green` exit 0: 1404 tests, 1404 pass, 0 fail, 0 skipped; `check:floor OK (pass 1404, floor 1404)`; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base bd450431)` | match |
| New tests | 7 new tests in the new test file, all pass | match |
| Depcruise 0 (195/544) | no dependency violations, 195 modules, 544 dependencies | match |
| eslint clean | `npx eslint --max-warnings 0 .` exit 0 | match |
| Tools tsc 3 known lines | exit 2, only `tools/effect-designer/page.ts` 101 and `tools/maker/home.ts` 199 twice | match |
| Step size 350 | `step-size: 350 changed lines (+349 -1) against bd450431`, at code head and at tip | match |
| b2s smoke 37 ok | port 18971: 37 `ok`, 0 FAIL, `SMOKE PASS`, exit 0 | match |
| merge-tree = tip tree | `git merge-tree --write-tree bd450431 900e4dab` = `92c50db2…` | match |
| Pins | `body.ts` blob `4977e22c…`; `core-types.ts` sha256 `897d51db…552f`; b2s `SHA256SUMS` `cb9e37b4…f42f` | unchanged |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` | unchanged |
| No src, script, smoke, kit, docs or package change | 0 changed paths under `src/`, `scripts/`, `handoff/`, `docs/`, `package.json`, `package-lock.json`; checks B and C absent | match |

After every run `git status --porcelain` was clean.

## 2. Done means and acceptance

- Done means: the check prints `box-paths PASS` or `box-paths FAIL (n)` plus one `<path>:<line>: <hit>` line per hit; `report.ts` holds the shared printer, usage line and exit codes 0/1/2; both are hand-run and reach green only through `tests/tools/`; green 1404/0 at FLOOR 1404; pins unchanged. Met.
- Acceptance 1 clean doc PASS exit 0: met. 2 each of the three prefixes FAIL exit 1 with the right line: met. 3 folder recursion including subfolders: met. 4 no argument exit 2 with usage: met. 5 bytes and mode unchanged: met (test compares bytes and `lstat` mode). 6 quoted checker is a hit (`box-paths FAIL (2)`) and passes with `--allow`: met. 7 size ≤ 400: 350. 8–11: as in § 1.
- Hand-back content matches the guide's Hand-back list: base, head, tree, branch, counts, step size, tools tsc, smoke lines for cases 1–6, b2s, three pins, Helpers & self-review, Decisions & deviations, and the two side files.

## 3. Adversarial runs of the check

Fixtures were built at run time in a scratch folder outside the clone; prefixes were assembled at run time.

| Case | Output | Exit |
|---|---|---|
| each prefix alone (workspace, home/box, cursor) | `box-paths FAIL (1)`, correct prefix | 1 |
| a temp-folder prefix and a `/home/<other>` path | `box-paths PASS` (by design, see note 1) | 0 |
| prefixes inside single and double backtick code spans | `box-paths FAIL (2)` | 1 |
| quoted search patterns in single and double quotes | `box-paths FAIL (2)` | 1 |
| binary-extension files (`.bin`, `.png`) holding a prefix | `box-paths PASS` (non-text suffix skipped, named default) | 0 |
| empty `.md` | `box-paths PASS` | 0 |
| missing file, alone or beside a real file | usage line only | 2 |
| unreadable file | usage line only | 2 |
| Windows line endings (CRLF) | `box-paths FAIL (1)`, line 2 correct | 1 |
| no trailing newline | `box-paths FAIL (1)`, line 1 | 1 |
| upper-case suffix `.MD` | `box-paths FAIL (1)` | 1 |
| extensionless text file holding a prefix | `box-paths PASS` (suffix rule, note 4) | 0 |
| two touching copies of one prefix on a line | both counted | 1 |
| UTF-16LE `.md` holding a prefix | `box-paths PASS` (read as UTF-8, note 4) | 0 |
| text file with trailing NUL bytes | `box-paths FAIL (1)` | 1 |
| symlink to a file, symlink to a folder, broken symlink, symlink loop in a folder | `box-paths PASS`, no hang (not followed, named default) | 0 |
| folder with subfolders | `box-paths FAIL (2)`, sorted by path | 1 |
| `--allow` with the exact printed path | `box-paths PASS` | 0 |
| `--allow` with a bare name or a `./` relative form of the same file | still FAIL (exact match, named default) | 1 |
| `--allow` naming a folder | still FAIL (not a directory prefix, named) | 1 |
| two `--allow` values for the two files in a folder | `box-paths PASS` | 0 |
| `--allow` before the file | works | 0 |
| `--allow` with no value, `--allow=<path>`, unknown flag | usage line only | 2 |
| same file given twice | counted twice (named) | 1 |

Exit codes: 0 PASS, 1 FAIL, 2 usage or input error, confirmed above.

## 4. Prefix spelling

- `git grep` over the tip for the three prefixes: among the files r1 adds or changes, only `tools/checks/box-paths.ts` line 13 (`PREFIXES`) spells them. The test file builds them at run time; the hand-back folder spells none. `report.ts` spells none.
- Scanning the check itself prints `box-paths FAIL (3)`, all three on line 13, and `--allow tools/checks/box-paths.ts` gives PASS. That is the guide's rule for a checker that quotes its patterns (Acceptance 6), so it is correct, not a false flag. Scanning `tools/checks` together with `report.ts` gives the same 3 hits.
- Scanning the test file and `handback/checks/r1` gives `box-paths PASS`.
- No token strings in the r1 files.

## 5. Build law

- One clock/rAF: no runtime code; nothing under `src/` changes. UNIT and TILE pipes: untouched. No copied chess trees. Own entry: a hand-run `node tools/checks/box-paths.ts`, never shipped, not wired into scripts. No scope creep: only check A and `report.ts`; B and C not built. Mobile touch and performance: not affected.
- Law 12: every default is named in HANDBACK Decisions (text suffixes, symlinks not followed, hit order, exact `--allow`, duplicate arguments, missing path exit 2, empty FAIL tail, TMPDIR rule).
- Law 13: no cache.
- Rule 8: `check:diff findings: 0`.

## 6. QA kit-review notes: handled?

1. Check A misses the temp-folder prefix and `/home/<other>`: not widened, and recorded. HANDBACK Decisions says the check does not take on the wider hand-back patterns and that `handback-paths.py` stays in use for hand-backs. The kit note left this to a CoS decision, and the guide's rule 6 names only the three prefixes, so this follows the guide. Confirmed by run (§ 3). Stays a note.
2. FAIL line exactly `box-paths FAIL (n)`: handled. `A_FAIL_TAIL` is empty; stated in Decisions.
3. Tests write temp files only under `TMPDIR`: handled. `mkdtempSync` under `TMPDIR`, and the test throws if `TMPDIR` is unset or empty. With `TMPDIR` unset, 5 of the 7 new tests fail with that message (see note 2).
4. Kit files mode 644 and no kit `SHA256SUMS`: a kit-push matter, not the branch's. The guide on main is still mode 644. Not blocking.
5. No EA review of the kit recorded: unchanged; the kit is CoS-designed. Not blocking.

## 7. Older hits already on main: docs/ and behaviour-library

CoS saw `box-paths docs` print `box-paths FAIL (379)`. QA reran it at the tip and got the same 379. `behaviour-library/behaviours.json` gives `box-paths FAIL (1046)`. Neither blocks r1: r1 changes no file under `docs/` or `behaviour-library/`, and the guide scopes r1 to new files and the hand-back, so r1 does not make this worse.

Method: each hit was read in context and classed as a real leaked box path (an absolute path into a box folder, which breaks the public-repo rule) or a pattern mention (a quoted search pattern, example or rule text).

### docs/ (379 hits in 157 files counted by hit)

| Class | Hits | Where |
|---|---|---|
| Real leaked box paths | 341 | docs/rebuild 142, docs/qa 132, docs/maker 64, `docs/STATES.md` 2, docs/research 1 |
| Pattern mentions | 38 | 24 files, all under docs/qa |

Real-leak examples, by target folder:
- The shared doc folder, about 321 hits: `docs/maker/steps/step-05-units.md:4`, `docs/maker/steps/step-06d-baseline-page.md:3` and `:25`, `docs/maker/steps/step-07-stage-links.md:205`.
- The old repo clone and data folder: `docs/maker/data/setup-format.md:172`, `:173`.
- The installed browser-test package folder, quoted as a smoke default in rebuild guides, about 34 hits: `docs/rebuild/step-00.md:187`, `docs/rebuild/step-06a.md:605`.
- The old chess source tree: `docs/maker/data/setup-format.md:171`, `docs/qa/handback-checklist.md:61`.
- APK build folders: `docs/maker/maker-spec/MS-00-play-input-and-talk.md:10`, `docs/qa/step-11b-apk-check.md:7`.
- QA worktrees and review folders: `docs/qa/step-11b-guide-review.md:10`, `docs/qa/step-06-guide-review.md:3`.

Pattern-mention examples: `docs/qa/step-checks-r1-kit-review.md:45`, `docs/qa/step-f6b-kit-review.md:14`, `docs/qa/step-f4b1-r3-paste-check.md:20`, `docs/qa/step-f5-kit-review.md:14`. A few pattern mentions describe the catalogue carry rather than quoting a pattern (`docs/qa/step-f4b1-r2-kit-review.md:39`, `docs/qa/step-f3c-b2t-r4-handback-review.md:59`); they are mentions, not leaks.

### behaviour-library/behaviours.json (1046 hits)

All 1046 are real leaked box paths: provenance fields (`canonical_src`, `source`, `path`, `old_path`, `default_source`) that point into box folders. None is a pattern mention. By root: old chess source about 767 (`:4`, `:148`), old repo data about 195 and docs about 92 (`:465`), towerchess docs snapshot about 116 (`:745`), before-the-fall about 75 (`:736`), plus smaller share and modes folders (`:256`).

### Rest of the tracked tree

Over all tracked files the check prints `box-paths FAIL (1663)` in 266 files: behaviour-library 1046, docs 379, data 99, handback 67, handoff 55, fixtures 11, tools 3 (the check's own `PREFIXES`), `BUILD_GUIDE.md` 2 (`:23`, a rule naming the banned source trees, so a rule mention), `src/types/core-types.ts` 1 (`:5`, a real path in a comment; this file is pinned). The data, fixtures and handback catalogue copies (`slice.json`: 77 + 11 + 7 + 11 + 8) are the known catalogue provenance carry that earlier QA reviews recorded as carry 16. handoff holds 22 pattern mentions, mostly the kit `handback-paths.py` copies. Scanning `.` also reads `node_modules`, where 6 hits are relative imports ending in `./…cursor`, a false positive of the substring match (note 5).

### Recommendation

- A separate cleanup step is needed if the public-repo rule is to hold for older files. It is not part of r1. Suggested order: (a) `behaviour-library/behaviours.json` and the catalogue copies, which are data and may feed served pages; (b) docs/rebuild, docs/qa and docs/maker; (c) old hand-backs. Rewriting paths as repo-relative paths keeps the references useful. Pinned files (`core-types.ts`) and locked kit copies need a CoS decision before any edit. Whether catalogue provenance strings reach served pages is a separate question for CoS.
- Allowlist for the check: allow only files whose job is to spell the patterns, by exact path with `--allow`: `tools/checks/box-paths.ts` and the kit `handback-paths.py` copies. Do not allowlist docs folders or `behaviours.json`, because that would hide real leaks. Pattern mentions in QA docs can be allowed per file when a sweep reviews them, or rewritten without the leading slash.
- Until a sweep runs, use the check on new or changed files and hand-back folders, not on the whole tree.

## 8. Drift and scope

- No drift between the guide and the code on scope, output, exit codes or files. The guide's rule 1 gives the FAIL form `<check> FAIL (<n> reasons)`; check A uses `box-paths FAIL (n)`, as Done means, § A and QA's kit note 3 say, and Decisions records it. `report.ts` keeps `REASONS_TAIL` for later checks. Not drift.
- The guide's base line allows the kit commit; `bd450431` is that commit.
- No scope creep.

## Notes (not blocking)

1. The check flags only the three guide prefixes, so a temp-folder path or a `/home/<other>` path passes. Keep `handback-paths.py` for hand-backs until CoS decides whether check A should widen.
2. The new tests throw when `TMPDIR` is unset, so `npm run green` fails on a machine without `TMPDIR`. This meets QA's note, but a later part could fall back to a folder with free inodes, or the hand-back rules could say to set `TMPDIR`.
3. `--allow` matches only the exact printed path, so the allow value must be spelled as the file argument was. Named in Decisions.
4. Text detection is by suffix, so an extensionless text file, and a UTF-16 file, are skipped. Named for suffixes; UTF-16 is an edge case.
5. The match is a substring with no boundary, so a relative import such as `./…cursor` counts as a hit. Seen only in `node_modules` so far. A later sweep should skip `node_modules` or add a boundary rule.
6. Hit lines print the path as given, so passing an absolute box path as the argument puts that path in the output. Call the check with repo-relative paths.
7. Older files on main hold real box paths (§ 7). A cleanup step is recommended; it does not block r1.

## Repro (QA)

- Fresh anonymous clone of the public repo; fetch `step/checks-r1-chatA`; `git ls-remote origin` for main, gh-pages and the branch; `git log --format='%H %T %P %an %ae'` over the base to the tip; `git diff --raw` for base to code head and code head to tip; `git merge-tree --write-tree`.
- At the tip, with `TMPDIR` set on a filesystem with free inodes: `npm ci`, `npm run green`, `npx eslint --max-warnings 0 .`, `npx tsc -p tools/tsconfig.json --noEmit`, `sh scripts/step-size.sh bd450431`, b2s smoke with an explicit port, pins, `handback-paths.py handback/checks`, `git status`. Rerun the new test file with `TMPDIR` unset.
- Build the § 3 fixtures at run time with prefixes assembled from pieces, run `node tools/checks/box-paths.ts` on each, and record output and exit code.
- `git grep` the tip for the three prefixes; run the check on its own file, `tools/checks`, the test file and the hand-back folder.
- Run the check on `docs`, `behaviour-library/behaviours.json` and every tracked file; read each hit in context and class it.
