# Checks A–C, part r1 kit review: check A (box-paths) + shared report.ts (QA & Build Guard)

Kit: share folder checks-kit. The only file for main is `docs/maker/steps/step-checks.md` (125 lines, sha256 `08624f1f87c79f0aa06760a2132502cfa57838c25c565b4802bdace6fb9d960e`, matches). Go-line `step-checks-r1-paste.md` (sha256 `a53189cfaf47de5068da90d9b6ddd229c7a94db85e41ee02d79ae1d8fdaa563b`, matches), plus `push-sha256.txt`.
Source brief: `devplan-checks/GROK-BUILD-BRIEF.md` (14 Dec, sha256 `1bcfc1da…bae9`, 48 lines), found outside the repo and the share folder; it is not on main.
All checks were run by QA on a fresh anonymous clone, on a filesystem with free inodes. No greens were trusted, no EA `verify-*.sh` was run, the kit was not edited, and nothing was pushed or messaged.

## Verdict: OK TO SEND

No must-fix. The guide has a clear Done means, testable r1 acceptance, an r1 Files table, a size estimate under 400 and r2/r3 clearly out of scope. The r1 scope matches brief check A plus the shared report. Build law holds, the base is green, and every named file exists. Notes below, including the prefix drift and the kit modes, are not blocking.

## 1. Kit files

- Hashes: guide `08624f1f…960e`, 125 lines; paste `a53189cf…a563b`, 11 lines; `push-sha256.txt` names the guide with the same sha256. There is no kit `SHA256SUMS`, which fits "r1 adds no kit folder".
- Modes: 4 dirs 755; 3 files 644, not the locked 444 of earlier kits (note 1). No symlinks.
- Box paths and tokens: a scan for the box path prefixes and token prefixes finds 0 hits. `handback-paths.py` on the kit folder prints `handback paths: 0 hits`.
- The paste is for a ChatA builder only (no A/B), branch `step/checks-r1-chatA`, hand-back `handback/checks/r1/` with HANDBACK.md, changed-files.txt and stat.txt. Its L1–2 are byte-equal to the RE1a r1 paste L1–2. The paste and guide agree on base, scope, floor, caps, pins and must-nots.
- The guide is not on main yet (`docs/maker/steps/step-checks.md` absent at `78d35b23`).

## 2. Base

- `origin/main` = `78d35b23348df2d49a0dda5ccaecb6669139477d` (13:10:04 London, "docs(qa): Step RE1a r1 post-merge QA check"), parent `6a548c6b`.
- Since `6a548c6b`: A `docs/qa/step-re1a-postmerge-check.md` (sha256 `b8f9a05c…`, byte-equal to QA's share copy) and M `docs/rebuild/step-re1a.md` (4 lines). Docs-only: yes.
- QA rerun at `78d35b23` (fresh `npm ci`, Node v24): green 1397 pass / 0 fail, FLOOR 1397, depcruise 0 violations (195 modules, 544 deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`, eslint exit 0, tools tsc only the 3 known lines, b2s 37 ok SMOKE PASS, pins `body.ts` `4977e22c…`, b2s SHA256SUMS `cb9e37b4…f42f`, `core-types.ts` `897d51db…` unchanged, `git status` clean after every run. `gh-pages` is `081c9b94…`, unchanged.

## 3. Guide structure and r1 scope

- Explicit `**Done means:**` line: present. It covers box-paths output, the shared report, hand-run tools tested only through `tests/tools/`, green at 1397 plus new tests, every r1 acceptance case, no change to `src/`, scripts, smokes or kit folders, and the 3 pins.
- Acceptance (r1) has 11 testable items: clean doc passes; each of the three prefixes planted fails with the right `<path>:<line>`; folder recursion; no argument gives exit 2 and usage; bytes and mode unchanged; a quoted pattern is a hit unless `--allow`; size ≤ 400; green and checks; eslint and tools tsc; b2s 37 ok; pins.
- Files table (r1): `tools/checks/report.ts`, `tools/checks/box-paths.ts`, `tests/tools/checks-box-paths.test.ts` (all new) and `tests/FLOOR`, plus `handback/checks/r1/`. A shared test helper is allowed if named in Decisions. The builder fills the blobs in HANDBACK.md; there is no trial diff, which is fine for a builder-written step.
- Size: estimated 150–200 changed lines, hard cap 400. The split gives B about 450–550, so r2 may itself need a further split; the guide says CoS splits again if a part passes 400.
- Scope: r1 is check A plus `report.ts`. Must NOT says "Do not build check B or C in r1", and § Later parts is marked "not built in r1". r2 and r3 are clearly out of scope.
- Against brief check A: the three prefixes, recursive text-only scan, PASS / `FAIL (n)` / `<path>:<line>: <hit>` output, repo-push use, and all six brief acceptance points are kept, including `--allow` for a checker that quotes the patterns. The shared `report.ts` is an addition from the split, not extra scope. Nothing from A is dropped.

## 4. Build law

- New code goes only under `tools/checks/` and `tests/tools/`, plus `tests/FLOOR`. No `src/` change, no runtime pipe, no clock or rAF. Check A has no network, routine, hook or scheduled run. No new dependency.
- Own entry: `node tools/checks/box-paths.ts …`, a hand-run tool, never shipped. Tests run through `node --test "tests/**/*.test.ts"`, so they join green without a script change.
- Pins named and unchanged; nothing publishes gh-pages ("Never push main, a tag or gh-pages").
- `tools/tsconfig.json` includes `**/*.ts`, so the new tools files are covered by tools tsc, and Acceptance 9 requires only the 3 known lines. eslint does not ignore `tools/checks/` or `tests/tools/`.
- `scripts/check-diff.ts` does export `rule8` (needed by B, not r1). All other named files and scripts exist on `78d35b23`: `handback-paths.py`, `step-11c1-paste.md`, the r5 kit review, `BUILD_GUIDE.md`, `step-size.sh`, `tests/FLOOR`, `check-floor.ts`, the play-stage, trial and export builds, the s11a and b2s smokes, the r7b/r7c QA docs, `handback-checklist.md`, `HAND-BACK.md`, `step-f3c-b2t.md`, `trial.ts`, `step-f3c-b2s.md`. `tools/checks/` does not exist yet, as expected.

## 5. box-paths rules and drift

- The brief and guide name three prefixes: a slash followed by `workspace`, by `home/box`, or by `cursor`.
- `handoff/steps/tests/step-f3c-b2s/handback-paths.py` is broader: `file://`, `/workspace`, `/tmp`, `/home/`, `/cursor/`, `/Users/`, `/root/`, `/private/`, `/var/folders/`, `/mnt/`, Windows drive paths, and any absolute path of two or more segments. The brief itself says its patterns "are broader than A needs".
- Drift: check A as specified does not flag `/tmp/…` or a `/home/<other user>/…` path, which the existing checker flags and QA's reviews scan for. It does flag the three brief prefixes.
- `tools/maker/home.ts`: neither set flags it, because both need a leading slash before `home`. No false positive there.
- Quoted search patterns: the existing checker reports them as hits; check A does the same unless `--allow <path>` lists the file. Acceptance 6 tests `handback-paths.py` this way. Consistent.
- Output wording: rule 1 says `<check> FAIL (<n> reasons)`, while Done means, § A and the paste say `box-paths FAIL (n)`. The brief has the same two forms. The A-specific form is the one to use (note 3).

## 6a. Executable details for the builder

- The new tests must plant the prefixes at run time, as the guide says, so no committed fixture spells one; the hand-back scan (`handback-paths.py handback/checks`) would flag a spelled prefix in the hand-back.
- `report.ts` should print the usage line on exit 2 and keep the exit codes in one place, so r2 and r3 reuse them unchanged.
- `--allow <path>` needs a defined match rule (exact repo-relative path or suffix); the guide asks for this kind of default to be named in Decisions, together with text-file detection, symlink handling and hit order.
- Node v24 runs the `.ts` tools directly, as the existing `scripts/*.ts` do; no build step is added.

## 6. Design, attribution and CEO approval

- The guide says "r1 (CoS kit, 2026-12-18; from the CEO-approved checks brief by dr eggbot v2…)". It does not say EA designed or reviewed it, and nothing in the kit records an EA review. The slice and kit are from CoS, based on dr eggbot v2's brief. Note only.
- Attribution: CoS decisions are labelled "Decisions already made (CoS, 2026-12-15)". The CEO is named for the approved brief, for the typed OK naming a publish commit (check C), and in check B's "via" credit rule. No CoS, EA, UX, DSK or builder choice is labelled as a CEO ruling.
- CEO approval to send the brief to ChatA (CoS: t12u in dr eggbot v2's chat, 13:11 London): not verified. This run has no transcript access, so it is recorded as CoS's statement only. It is not a gate for this review.

## 7. CoS question: "the r7c kit copy on main"

- "r7c" names two revisions cut together on 13 Dec: F3c-b2s r7c ("the GPU look is shown as it is", PR #158) and F3c-b2t r7c ("phone trial page for the shown GPU look", PR #159). The kits for both were pushed in one commit, `b5110e3` "docs(handoff): step F3c-b2s r7c and F3c-b2t r7c kits".
- That commit changed `docs/maker/steps/step-f3c-b2s.md`, `docs/maker/steps/step-f3c-b2t.md` and the kit folder `handoff/steps/tests/step-f3c-b2s/`. There is no `handoff/steps/tests/step-f3c-b2t/` on main.
- Kit folders on main for this stack: `handoff/steps/tests/step-f3c-b2/` (older F3c-b2 kit) and `handoff/steps/tests/step-f3c-b2s/` (SHA256SUMS, handback-paths.py, plants-f3c-b2s.py, smoke.mjs, tests/…).
- Answer: CoS's reading is confirmed. The brief's "r7c kit copy on main" is `handoff/steps/tests/step-f3c-b2s/`, the kit folder of F3c-b2s r7c, with guide `docs/maker/steps/step-f3c-b2s.md`. The guide's B acceptance already names it that way, so no correction is needed. This matters for r2, not r1.

## Notes (not blocking)

1. The kit files are mode 644 and the folders 755; earlier locked kits had files at 444. There is no kit SHA256SUMS. The guide hash matches the quoted value, so this is a lock-hygiene note only.
2. Check A follows the brief's three prefixes and so misses `/tmp/…` and `/home/<user>/…` paths that `handback-paths.py` flags. If CoS wants check A to replace the wider scan before pushes, the prefix list needs a decision; otherwise keep running `handback-paths.py` for hand-backs.
3. The FAIL line has two forms in the guide (`FAIL (<n> reasons)` and `FAIL (n)`). The builder should use `box-paths FAIL (n)` as in Done means and § A, and say so in Decisions.
4. Rule 3 says temp folders go under the OS temp dir. On this box the system temp folder can run out of inodes; tests should honour `TMPDIR`.
5. No EA review of this CoS kit is recorded.

## Repro (QA)

- In the kit folder: sha256sum of each file; `stat` modes; scan for box paths and tokens; `handback-paths.py <kit folder>`; compare paste L1–2 with the RE1a paste.
- Fresh anonymous clone: `git ls-remote origin main gh-pages`; `git diff --name-status 6a548c6b origin/main`; at `78d35b23`: `npm ci`, `npm run green`, eslint, tools tsc, b2s smoke on port 18983, pins, `git status`.
- Read the guide, paste and brief side by side; check every named path with `git cat-file -t 78d35b23:<path>`; read `handback-paths.py`, `tools/tsconfig.json`, `eslint.config.mjs`.
- r7c: `git log --all -i --grep=r7c`; `git show --stat b5110e3`; list `handoff/steps/tests/`.
