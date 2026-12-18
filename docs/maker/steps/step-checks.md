# Step checks — Checks A to C: three hand-run check scripts under `tools/checks/` (r1: check A, `box-paths`)

Step id: checks          Revision: r1 (CoS kit, 2026-12-18; from the CEO-approved checks brief by dr eggbot v2, queued after F4b, released after Step RE1a r1 merged)

- **Base:** `78d35b23348df2d49a0dda5ccaecb6669139477d` (on `main`: `6a548c6b` RE1a r1 record, followed by `78d35b23` Step RE1a r1 post-merge QA check), or the **checks kit commit** (CoS's one docs-only push of this kit on `78d35b23` or a later docs-only `main`). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-checks.md` and cut `step/checks-r1-chatA` from it if it is on `main`; measure `step-size` against your base so kit docs are not counted.
- **Split (hard cap 400 counted lines, never raised):** the three scripts with their tests are estimated at about 950–1150 counted lines (A about 150–200, B about 450–550, C about 350–450), so the step is split into three parts, one script per part, each at most 400 counted lines:
  - **r1 (this guide):** check A, `tools/checks/box-paths.ts`, plus the shared `tools/checks/report.ts` that B and C reuse.
  - **r2 (later kit):** check B, `tools/checks/kit-presend.ts`. Its full brief is in § Later parts.
  - **r3 (later kit):** check C, `tools/checks/qa-verify.ts`. Its full brief is in § Later parts.
  - If any part would pass 400, stop and report; CoS splits that part again. Do not wrap, split or join lines to fit.
- **Size (r1):** estimated **150–200 changed lines** (hard cap 400). The builder writes the code; there is no trial diff or exact-blob table for this step.
- **Floor:** `1397` plus the new r1 tests (`tests/FLOOR` rises from 1397 to the new pass count; green on `78d35b23`: 1397 pass, 0 fail).
- **Branch:** `step/checks-r1-chatA` (one builder, ChatA only, no A/B). Never push `main`, never publish `gh-pages`.

**Done means:** `tools/checks/box-paths.ts` scans the given files or folders for the three box path prefixes and prints `box-paths PASS` or `box-paths FAIL (n)` with one `<path>:<line>: <hit>` line per hit; `tools/checks/report.ts` holds the shared PASS/FAIL/usage output and exit-code handling; both are hand-run tools, never shipped, and not part of `npm test` or `npm run green` except through their own tests under `tests/tools/`; `npm run green` exits 0 at 1397 plus the new tests with `tests/FLOOR` equal to that count; every r1 acceptance case in § Acceptance passes; nothing in `src/`, existing scripts, smokes or kit folders changes; and all 3 permanent pins stay byte-identical.

## Rules for all three parts (from the brief)

1. **Folder and role:** `tools/checks/` is a new folder of hand-run tools, never shipped, not part of `npm test` or `npm run green`, like the smokes. Each check is one command that prints one line, `<check> PASS` or `<check> FAIL (<n> reasons)`, then on FAIL one line per reason. No routines, no watch mode, no logging between runs.
2. **Language:** Node TypeScript like `scripts/*.ts` (run with `node tools/checks/<name>.ts …`), or POSIX sh where simpler. No new dependency or pin change; Playwright only through `PLAYWRIGHT_CORE` and the browser through `CHROME`/`CHROME_PATH`, as the smokes do.
3. **Exit codes:** 0 PASS, 1 FAIL, 2 usage or input error (prints the usage line). Read-only on the inputs: never edit, move or chmod a checked file. Temp folders go under the OS temp dir and are removed on exit.
4. **Network:** none, except C `publish` fetching the served folder (HTTPS GET of public files, cache-busted) when given a URL; a local served folder is always accepted instead.
5. **Caps and laws:** each part stays within 400 counted lines (`sh scripts/step-size.sh`). Rule 8 (one statement per line) in all new code. Law 12: every default named in Decisions. Law 13: no unbounded cache.
6. **Paths:** no local absolute paths in any committed file or test fixture; fixtures use repo-relative paths. The three prefixes are written out in the script itself (a slash followed by `workspace`, by `home/box`, or by `cursor`), built so that this guide stays clean; CoS checks at hand-back that the script holds the real prefixes.

## Ground truth in the repo (read first)

- Box paths: the kit checker `handoff/steps/tests/step-f3c-b2s/handback-paths.py` (its patterns are broader than A needs).
- Kit lock: kit folders `handoff/steps/tests/<step-id>/` with `SHA256SUMS` (`sha256sum -c SHA256SUMS`); pastes such as `docs/maker/steps/step-11c1-paste.md`; QA kit reviews such as `docs/qa/step-f3c-b2-b2t-r5-kit-review.md` (sums, modes 444/755, paste lines).
- Laws: `BUILD_GUIDE.md` §2 law 12 and law 13, §7 Rule 8 and size caps; `scripts/check-diff.ts` already checks Rule 8 and law 12's `??` on added lines, so reuse its exported `rule8`, do not rewrite it. Size: `sh scripts/step-size.sh`; FLOOR: `tests/FLOOR`, `scripts/check-floor.ts`.
- Play pages: standalone play `node tools/play-stage/build.ts <out>`; trial page `node tools/f3c-b-trial/build.ts <out>` (`trial.json`); exported game via the maker's Build game (`tools/export/game.ts` `gameZip`, `markPage`), as the s11a smoke `handoff/steps/tests/s11a-export-mvp/smoke.mjs` does it. The kit smoke `handoff/steps/tests/step-f3c-b2s/smoke.mjs` check 17 (`SMOKE_PLAY`, `SMOKE_QUERY`, `SMOKE_ONLY=playscreen`) runs on pages built from `tools/play-stage/index.html`; the r7b blank board (`docs/qa/step-f3c-b2-r7b-recheck.md`, R4) was missed because the maker's Test builds its own `#board`.
- gh-pages: per-trial folder (e.g. `f3c-b/`) with `build.json` (commit, node, entry, files) and `trial.json` (commit, page, files); QA's `docs/qa/step-f3c-b2t-r7c-served-check.md`.
- PRs: `docs/qa/handback-checklist.md`, `handoff/HAND-BACK.md`, Files table in the guide (`## Files (every file's blob must equal this table)`, e.g. `docs/maker/steps/step-f3c-b2t.md`); QA's `docs/qa/step-f3c-b2t-r7c-pr159-review.md`.
- Phone tables: header printed by `tools/f3c-b-trial/trial.ts` (platform part of the UA, `Android WebView (wv: …)` or `Chrome`, dpr, board, `cap 60`/`cap off`, look), `panel … ms (N Hz …)`, four rows; phone checklist in `docs/maker/steps/step-f3c-b2s.md` § Phone-run checklist; QA's `docs/qa/step-f3c-b2t-r7c-phone-rows.md`.

## r1 scope

### Shared: `tools/checks/report.ts` (new)
- Exports the shared pieces B and C reuse: argument parsing helpers as needed, the result printer (`<check> PASS`, `<check> FAIL (<n> reasons)`, one line per reason), and the exit codes 0, 1 and 2 (usage line on 2). Keep it small.

### A. `node tools/checks/box-paths.ts <file-or-folder>… [--allow <path>]…`
- Scans the given files (folders recursively, text files only) for the three box path prefixes named in rule 6. Never edits.
- Output: `box-paths PASS` or `box-paths FAIL (n)`, then `<path>:<line>: <hit>` for each hit.
- Called from the repo-push flow before any push; on FAIL the bot holds the doc and asks its owner to reissue it.
- A file that quotes a pattern inside a checker's own source is reported as a hit unless listed with `--allow <path>` (the existing kit checkers, such as `handback-paths.py`, quote these patterns).
- Named defaults to record in Decisions (Law 12): what counts as a text file, whether symlinks are followed, and the order of hits.

### Tests (r1)
- `tests/tools/checks-box-paths.test.ts` (name may differ; record it) covers every r1 acceptance case below, run with `node --test` through `npm run green`. Fixtures are made in a temp folder at run time or kept under `tests/` with repo-relative paths; planted prefixes are built at run time so no fixture spells one.

## Files (r1; the builder fills the blobs in HANDBACK.md)

| File | Before (`78d35b23`) | Change |
|---|---|---|
| `tools/checks/report.ts` | new | shared output and exit codes |
| `tools/checks/box-paths.ts` | new | check A |
| `tests/tools/checks-box-paths.test.ts` | new | r1 acceptance tests |
| `tests/FLOOR` | `1a7d37eec18f9ba06931ef29649addac190ac0c5` | 1397 -> 1397 + new tests |

Only these paths, plus `handback/checks/r1/`. A shared test helper under `tools/checks/` or `tests/tools/` is allowed if named in Decisions.

## Acceptance (r1)

1. A clean doc passes: `box-paths PASS`, exit 0.
2. One planted path of each of the three kinds fails (exit 1) with the right `<path>:<line>`.
3. A folder scans every text file in it, including subfolders.
4. No argument gives exit 2 and prints the usage line.
5. The checked file's bytes and mode are unchanged after a run.
6. A file that quotes a pattern (e.g. `handoff/steps/tests/step-f3c-b2s/handback-paths.py`) is reported as a hit, and passes when listed with `--allow <path>`.
7. `sh scripts/step-size.sh <base>` prints at most 400 changed lines.
8. `npm ci && npm run green` exits 0 with 0 fail and `tests/FLOOR` equal to the pass count (1397 + new tests); `check:state OK`, `check:law OK`, `check:diff findings: 0`, depcruise 0 violations.
9. `npx eslint --max-warnings 0 .` exits 0; `npx tsc -p tools/tsconfig.json --noEmit` has only the 3 known error lines (`tools/effect-designer/page.ts`, `tools/maker/home.ts` twice).
10. `b2s` smoke (`node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>`, explicit non-zero port) prints 37 `ok` lines and `SMOKE PASS`.
11. Permanent pins unchanged:
    - `tools/art-bake/body.ts` git blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
    - `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
    - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`

## Must NOT

- No edits outside `tools/checks/`, its tests under `tests/tools/`, `tests/FLOOR` and `handback/checks/r1/`.
- No change to `src/`, existing scripts, smokes or kit folders; no new dependency or pin change.
- No routine, hook or scheduled run; no network in A.
- Do not build check B or C in r1.
- No local absolute paths in any committed file or fixture.
- Do not push `main`, force-push, open/merge a PR, or publish `gh-pages`.

## Hand-back (r1)

`handback/checks/r1/HANDBACK.md` as the branch's last commit, shape per `handoff/HAND-BACK.md`, with:
- the base, code head, tree, tip and branch, and the test counts in § Green (summary only, no full test log);
- the step-size line and the tools tsc count;
- § Smoke: each acceptance case's PASS and FAIL lines as printed by the check (cases 1–6), and the b2s smoke lines;
- `changed-files.txt` and `stat.txt` beside HANDBACK.md (QA's RE1a note);
- the three pin lines;
- § Helpers & self-review listing every helper agent, script and one-off command file used;
- § Decisions & deviations naming every default.
No local paths: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/checks` must print `handback paths: 0 hits`.

## Later parts (not built in r1; full brief kept for the r2 and r3 kits)

### B. `node tools/checks/kit-presend.ts --kit <kit folder> --paste <paste file> --guide <guide file> [--cap 400] [--pages <config>] [--regressions <file>] [--out <folder>]`
One pass for Engine Architect, in this order, collecting every reason:
1. Kit lock: `sha256sum -c SHA256SUMS` in the kit folder; file modes (default 444) and folder modes (default 755), both parameters; every sha quoted in the paste resolves to a locked file, the guide or a commit; line counts quoted in the paste match; counted lines within `--cap` (default 400, the BUILD_GUIDE §7 normal band).
2. Lint of guide and paste: box paths (check A's scan); a CEO-decision line without its "via" credit (the credit wording is a parameter, default `via CoS|via Chief Of Staff|via Chief of Staff`; the repo uses both forms, and either is accepted); stale shas and `L<n>`/`:<n>` line cites that do not match the locked files; Law 12 bare literal after `??` and Law 13 unbounded growth, via `scripts/check-diff.ts` where it applies and pattern checks for doc text; Rule 8 via the exported `rule8`.
3. Smoke: run the kit smoke twice, same inputs; a result that differs between runs is a FAIL (flake), and any SMOKE FAIL is a FAIL.
4. Play pages: load the trial page, the standalone play page and an exported game, each built from the tree under test, and require a non-empty board (the look-on board shows the picture, not one flat colour, as check 17 measures). The maker's Test page alone never counts.
5. Earlier phone failures: rerun each entry of `--regressions` (a small JSON or text list: name, page, query, check); each must pass.
- Output: `kit-presend PASS` or `kit-presend FAIL (n)` with reasons tagged by part (lock, lint, smoke, pages, regressions). On PASS also print the sums block for the hand-off: `sha256sum` lines for the kit folder, guide and paste, in the kit's `SHA256SUMS` format.
- Acceptance: the F3c-b2s r7c kit copy on main (`handoff/steps/tests/step-f3c-b2s/`, with its guide `docs/maker/steps/step-f3c-b2s.md`) passes; a kit with one sum changed fails lock; a file left at 644 fails modes; a paste quoting a wrong sha fails; a doc with a box path fails; a CEO line missing "via" fails; a stale L cite fails; a planted Rule 8 slip fails; a planted `#board` background (R4) fails the play-page part on the standalone and trial pages while the maker smoke alone would pass; a regression entry that fails is reported by name.
- Kit modes 444/755 are the defaults, taken from QA's r5 kit review.

### C. `node tools/checks/qa-verify.ts <publish|pr|phone> …`
- `publish --commit <sha> --folder <gh-pages folder> --count <expected files> --served <url-or-folder> [--pages-ref origin/gh-pages]`: the CEO's typed OK naming the commit stays a manual transcript check by QA, so the commit is an input. Compare every served file under `--folder` by sha256 with `--folder` at `--pages-ref`; the file count equals `--count`; `build.json` and `trial.json` name `--commit` and their `files` sums match the served files; the gh-pages commit changed only paths under `--folder` (`git diff --name-only <parent> <gh-pages>`).
- `pr --branch <step branch> --base <sha> --guide <guide file> [--floor <n>]`: commit check (linear, noreply author, claimed tip and tree as in HANDBACK.md); changed files within the guide's Files table plus `handback/<step-id>/r<N>/`; each Files-table blob (`git rev-parse <head>:<path>`) equals the table; trees as claimed; rerun `npm ci && npm run green` at or above FLOOR. Writes `qa-pr-<step>-<rN>.md` with the gate table and PASS or FAIL, only to the path given by `--out`.
- `phone --in <pasted text file> --expect <sets file>`: parse the pasted table blocks into the gate table (set, URL variant, frame p95 per row, dropped, verdict). First flag setup mistakes: browser label wrong for the expected set (a Game Space run labelled `Chrome`), refresh rate stuck (panel Hz not the set's expected Hz), missing device or phone name, and a `?cap=60` table whose header says `cap off` (or the reverse); a table from a `?hold=1` load is flagged too.
- Exit codes as above. Acceptance: the r7c served folder `f3c-b/` (146 files) at gh-pages `6330eb6b7887cfd09ac49f5f40e0938722e471c6` against `e4f924726556db16452a039208dcd1b684123a6b` passes with `--count 146`; one changed byte fails; a change outside the folder fails; PR #159's head (`e4f92472`, branch `step/step-f3c-b2t-r7-chatA`) passes; a wrong blob fails; a Game Space table labelled Chrome, a 60 Hz panel on the 120 Hz set, a missing phone name and a mislabelled `?cap=60` each give a setup FAIL before any gate verdict.

## Decisions already made (CoS, 2026-12-15)

- Size: the hard cap for each part is 400 counted lines; the step is split rather than using the 400–500 written-reason band.
- Check B accepts either "via" form (`via CoS`, `via Chief Of Staff`, `via Chief of Staff`).
- The gh-pages `f3c-b/` count (146) is a parameter.
- Where the notes and the kit folder go in the repo is decided by CoS at push time; r1 adds no kit folder.
- CoS checks the real prefixes in the script at hand-back.
