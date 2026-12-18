# Hand-back checks r1
Step file: docs/maker/steps/step-checks.md (r1, sha256 08624f1f87c79f0aa06760a2132502cfa57838c25c565b4802bdace6fb9d960e, 125 lines). Read from the kit commit. Not edited.
Base commit: bd4504313e19634c980758e52fd3f1cf49c9e027 (the checks kit commit on main; parent 78d35b23348df2d49a0dda5ccaecb6669139477d, the Step RE1a r1 post-merge QA check, whose parent is 6a548c6bd86d0ef7e55c96279ab663ea04fb37f0)     Head commit: b5ad16fef1ff0be8e7924f963e5b5bfe7222c1e7     Tree: d979334a232c24e9e607078fab9f211b4f95bdd7     Branch: step/checks-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 4 files. No `src/`, script, smoke, kit, docs, package.json or package-lock.json file changed.

Blobs at the code head:
- tools/checks/report.ts 89ea78d34123af44512efb7d564db2f63ba5ee11
- tools/checks/box-paths.ts 38b8d8731b0e46b756767eeb3de2252f44ca4327
- tests/tools/checks-box-paths.test.ts 2e4cc917bd98d6123856d076f0cb0099af04f3dd
- tests/FLOOR ed45f450e2506725de6cb2baeda14fb924af4ce6 (was 1a7d37eec18f9ba06931ef29649addac190ac0c5)

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0. The counted run set TMPDIR to a private directory first, because the new tests refuse the system temp folder.
ℹ tests 1404
ℹ suites 0
ℹ pass 1404
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1404, floor 1404)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (195 modules, 544 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base bd450431)
tests/FLOOR is 1404.

## Step size
`sh scripts/step-size.sh bd4504313e19634c980758e52fd3f1cf49c9e027` on the clean code tree: step-size: 350 changed lines (+349 -1) against bd450431: 150-400: normal

## Smoke
1. A clean doc: `box-paths PASS`, exit 0.
2. One planted path of each of the three kinds, the third line carrying two hits: `box-paths FAIL (4)`, exit 1. The four hit lines were that file at lines 2, 3, 4 and 4, the earlier match on line 4 first. The hit text is omitted here so this folder does not spell a prefix.
3. A folder with a text file, a csv, a nested markdown file, and a non-text file in the subfolder: `box-paths FAIL (3)`, exit 1. Order was the text file, then the csv, then the nested file. The non-text file was not a hit.
4. No argument, an unknown flag, and `--allow` with no value: each exited 2 and printed only `usage: node tools/checks/box-paths.ts <file-or-folder>… [--allow <path>]…`
5. A failing run left the checked file's bytes and mode unchanged. That run printed `box-paths FAIL (1)`, exit 1.
6. `handoff/steps/tests/step-f3c-b2s/handback-paths.py`: `box-paths FAIL (2)`, exit 1. Both hits are line 11 of that path. The same path with `--allow` set to that same path: `box-paths PASS`, exit 0.
A missing path exited 2 and printed only the usage line. A symlink to a text file was not followed (`box-paths PASS`). Scanning the directory that holds the real file and the link printed `box-paths FAIL (1)` for the real file only.

b2s smoke (`node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>`, explicit non-zero port, no shot dir): 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. This step did not edit those files, so the lines did not move. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
No new dependency. No new cache. No page published. gh-pages was not published. Check B and check C were not built.

## Shipped tests (sha256)
6d8cd8c54c9184b11e5e9ccf3c74116e154409ef04a4fee6f70b73594e2221a8  tests/tools/checks-box-paths.test.ts
Git blob 2e4cc917bd98d6123856d076f0cb0099af04f3dd. The guide has no shipped-test blob table; this file is the one this step added. The three prefixes are planted at run time and are not spelled in the test file.

## Helpers & self-review
- Helper 1: a read-only review of the uncommitted check A files against the guide, Acceptance 1-6, Rule 8, law 12, the empty FAIL tail, TMPDIR-only temps, and the named match, text, symlink and hit-order rules. Result: PASS. No bugs. It changed nothing. It noted that a path given twice is scanned twice, that any stat or read failure is exit 2, and that an allow value starting with a dash is usage. Those are named in Decisions.
- No other helper. No one-off command file was written or committed.
- Self-review: Acceptance 1 clean doc PASS: done. Acceptance 2 three planted kinds FAIL with the right lines: done. Acceptance 3 folder recursion, non-text skipped: done. Acceptance 4 no argument exits 2 and prints the usage line: done. Acceptance 5 bytes and mode unchanged: done. Acceptance 6 the quoted checker is a hit unless allowed: done. Acceptance 7 step size 350, under 400: done. Acceptance 8 green 1404/0, floor 1404, check:state OK, check:law OK, check:diff findings 0, depcruise 0: done. Acceptance 9 eslint clean, tools tsc the three known lines: done. Acceptance 10 b2s 37 ok and SMOKE PASS: done. Acceptance 11 the three pins: done. QA checklist: G1 the new test's sha256 is recorded, done; G2 typecheck exit 0, done; G3 no phase write, done; G4 no interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the four Files rows plus this hand-back, done; G7 350 lines, done; G8 check:law and check:state OK, done; G9 every default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. r1 is check A plus report.ts only.
The fail line is `box-paths FAIL (n)`. A_FAIL_TAIL is empty, so the shared printer does not append " reasons". report.ts still exports REASONS_TAIL (" reasons") and the exit codes 0, 1 and 2 for later checks. Exit 2 prints only the usage line, on stdout.
PREFIXES in tools/checks/box-paths.ts are the three rule-6 strings, written out there. A hit is indexOf. The next search starts one character later (RESUME_AT = 1). There is no word boundary. This check does not take on the wider hand-back patterns. Keep running handback-paths.py for hand-backs.
TEXT_EXT is that checker's suffix set, compared with path.extname lowercased. A non-text file is skipped, even when named. UTF8 is utf8. Lines are split on a newline and numbered from 1. A trailing newline adds an empty last line, which cannot hold a hit.
FOLLOW_LINKS is false, so openStat uses lstat. A symlink is not read and not descended. Any other node that is not a regular file or a directory is skipped. A missing path, or any stat or read error, fails the whole run with exit 2 and no hit lines.
Hits sort by path (UTF-16 code-unit order), then line, then match index, then PREFIXES order. Directory names sort the same way before descent. --allow is exact equality with the printed path. It may repeat. It is not a suffix and not a directory prefix. A path listed twice is scanned twice.
An argument that starts with a dash, other than the exact flag --allow, is usage. The value after --allow is required and may not start with a dash. No file argument is usage.
Tests plant the three strings at run time and write temps only under TMPDIR. If TMPDIR is unset or empty the test throws. It does not call os.tmpdir(). No shared test helper file. Argument parsing stays in box-paths.ts. Law 13: no cache, and nothing is retained after the run.

## Next step
r2, check B (kit-presend), when its kit is sent. Not started. r3 is check C. Not started.
