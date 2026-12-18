# QA review: Step RE1a r1 branch (step/re1a-r1-chatA)

Reviewer: QA & Build Guard. Date: 2026-12-18 (London, UTC+0).
Scope: pre-PR review of `origin/step/re1a-r1-chatA`, "Browser-safe bake core in src/art/ + dep rules + art-style.md §(j) wording fix". No PR is open and nothing was published.

## Verdict

**PASS — OK TO OPEN PR & MERGE** (merge itself waits for the CEO's typed merge OK)

Every claim made by Chief Of Staff reproduces on a fresh anonymous clone on a filesystem with free inodes. No EA `verify-*.sh` script was run, no locked kit file was edited, and nothing was pushed, merged or published. No must-fix.

## 1. Base and kit

- `origin/main` = `4efb0e7f62470d0fef1259f1af1316d30111ca56` (tree `40361e35`), parent `edf485a8`, commit "Step RE1a r1 kit and QA review", 05:35 London.
- Between `edf485a8` (the kit review base) and `4efb0e7f` only four files were added: `docs/maker/steps/step-re1a.md`, `docs/qa/step-re1a-kit-review.md`, and `handoff/steps/tests/step-re1a/{SHA256SUMS,plants-re1a.py}`. Docs-only: yes.
- Kit files on the base match the locked RE1a kit share:
  - `docs/maker/steps/step-re1a.md` `9496bcfd51bd8d7af086d029495a5c8ebf39dec7b49e938bdc385c5dc8505368`
  - kit `SHA256SUMS` `e2c93f743923e34aa0e8b9bddc2fad968b8248461d1116f6a531e15235021e06`
  - `plants-re1a.py` `79159017222d136dc48726f1c00956b5c911950dc1159c21ea5bfcbf6cb045a4`
  - QA kit review `docs/qa/step-re1a-kit-review.md` `855d3a198206e2213fc06bc099eb14bf0bb28b045d2dd6c30f4f2cb62c7d8a7d` (pushed, byte-equal to the share copy)
- The kit share's root `SHA256SUMS` is still `df29c480…84df`, all entries OK, rechecked at the end.

## 2. Branch shape

- Exactly 2 commits on `4efb0e7f`, 0 merges, merge-base `4efb0e7f`. Author and committer are the G-TileEngine noreply identity on both.
  - Code head `72391493a79d343701cf4ef4935e16f018d738e8`, tree `a0e007008262bbeb7f60961e7fbd3dcc0fa83a79`, 11:18 London.
  - Tip `2babf0e8319063018a66ac6ab86080141a916e6b`, tree `e629b4e9508a19a22d65809104f6a1502b50d5bb`, 11:28 London.
- `git merge-tree --write-tree origin/main 2babf0e8` = `e629b4e9…` (the tip tree; clean merge).
- Public GitHub API: 0 open PRs; no PR exists for RE1a (the newest PR is #168, F6b, merged).
- `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged, checked before and after the reruns.

## 3. Code commit (`4efb0e7f..72391493`)

- Touches exactly the 10 Files-table paths: `.dependency-cruiser.cjs`, `docs/maker/art-style.md`, `src/art/{bases,blocks,index,palette,sprite}` plus `src/art/palette.json`, `tests/FLOOR`, `tests/art/re1a-bake-core.test.ts`. All are mode 100644.
- All 10 before/after blobs match the Files table in `docs/maker/steps/step-re1a.md`: dep-cruiser `64d740b4` -> `6fa4688e`; art-style `e112099c` -> `81a587ee`; bases `97448058`, blocks `27599df5`, index `389674ea`, palette.json `de27468e`, palette.ts `44f2a294`, sprite `8f268bff`; FLOOR `700bb688` -> `1a7d37ee`; test `0455112c`.
- The code diff is byte-equal to `git diff edf485a8 b17d95c6` of EA's trial, which is the guide's embedded diff and the diff section of `re1a-trial.patch` (the patch only adds git's "-- " / "2.47.3" signature).
- The `src`, `tools`, `data`, `fixtures` and `tests` trees of `72391493` equal EA's trial tree `b17d95c6b5e77cdbbd39502cbf8f962847e6cf85` (rebuilt by applying the guide diff on `edf485a8`). The only difference between the trial tree and the code commit is the 4 kit docs files on the base.
- `git diff --numstat`: 10 files, +364 −2. `sh scripts/step-size.sh 4efb0e7f`: `step-size: 366 changed lines (+364 -2) against 4efb0e7f: 150-400: normal`, at the code head and at the tip. (Measured against `edf485a8` it would count the kit docs, 1043 lines; the guide says to measure from the kit commit.)

## 4. Hand-back commit (`72391493..2babf0e8`)

- Adds only `handback/step-re1a/r1/HANDBACK.md` (blob `2d03631f`, sha256 `17838a60…`, 81 lines), mode 100644. There is no `changed-files.txt` or `stat.txt` (see notes).
- `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1a` prints `handback paths: 0 hits`. A scan for box paths and token prefixes finds only the quoted `tools/maker/home.ts` in the tsc line.
- HANDBACK.md quotes base `4efb0e7f`, code head `72391493`, tree `a0e00700`, the 10 changed files, green 1397/0, FLOOR 1397, depcruise 195 modules / 544 deps, `check:diff findings: 0 (base 4efb0e7f)`, size 366 (+364 −2), plants a–f valid TS and CAUGHT with `restored: clean` and `PLANTS PASS`, b2s 37 ok and SMOKE PASS, the 3 known tools tsc lines, the 3 pins, and `re1a-bake-core.test.ts` sha256 `1df3c75e…` (matches). All match QA's reruns. It explains that the head is the code commit because the hand-back commit cannot store its own sha, and that the code tree differs from the EA trial tree only by the kit docs. It has § Helpers & self-review and § Decisions & deviations; the Law 12 line references (`NO_BIAS` sprite.ts:12 and :59, `CRATE_SCALE` bases.ts:3, `Shadow` sprite.ts:6, `BASES` bases.ts:43) match the code.
- Builder notes: a throwaway spec-reporter shim for plants (Node v22), and a Chromium headless shell path for b2s, both "not committed". Neither is committed: the branch adds no mode 100755 file (0 in the tree, same as the base), and the only symlink is the existing `tools/maker/catalogue.json`.
- Wording note, not blocking: the header says "PR: opened by Chief Of Staff from the branch", template wording; no PR exists yet.

## 5. Reruns at tip `2babf0e8` (Node v24.22.3)

| Check | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run green` | exit 0; 1397 tests, 1397 pass, 0 fail; `check:floor OK (pass 1397, floor 1397)`; depcruise "no dependency violations found (195 modules, 544 dependencies cruised)"; `check:state OK (src)`; `check:law OK (src)`; `check:diff findings: 0 (base 4efb0e7f)` |
| `tests/FLOOR` | 1397 |
| `npx eslint --max-warnings 0 .` | exit 0, clean |
| `npx tsc -p tools/tsconfig.json --noEmit` | exit 2, only the 3 known lines (`tools/effect-designer/page.ts` 101; `tools/maker/home.ts` 199 twice) |
| kit `SHA256SUMS` | `plants-re1a.py: OK` |
| `plants-re1a.py`, as written, no shim, clean committed tree | exit 0; a–f all "valid TS yes" (eslint exit 0, tools tsc 3 lines, root tsc exit 0) and CAUGHT on behaviour; `restored: clean`; `PLANTS PASS` |
| b2s smoke, port 18983 | exit 0; 37 ok; `SMOKE PASS` |
| Pins | `body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; b2s `SHA256SUMS` `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `core-types.ts` `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` — all unchanged |
| Scope | `tools/art-bake`, `data/`, `fixtures/`, `package.json` and `package-lock.json` unchanged; 0 PNG changes; the literal `art-bake` appears in 0 files under `src/`; no Node import, `Buffer` or `process` in `src/art/` |
| `git status` after every run | clean |

Plant catches: a (src/core imports src/art) fails `only-runtime-editor-import-art` and `core-imports-only-types`; b (src/art imports node:path) fails `art-no-node-or-io`; c–f fail assertions in `re1a-bake-core.test.ts`. None is a crash or syntax error.

## 6. Code, build law, attribution and phone rows

- The code is byte-equal to the trial reviewed in the kit review (OK TO SEND), so its findings carry over. QA also reread the six src/art files at the tip: `src/art/` imports only `./palette.json` and sibling files; no clock, timer or rAF; no new cache (Law 13); named helpers and constants (Law 12); UNIT/TILE pipes untouched; no copied chess trees; no scope creep beyond the 10 guide paths. `check:law` OK.
- Dep rules: `art-imports-only-types`, `art-no-node-or-io` and `only-runtime-editor-import-art` are the blobs reviewed in the kit review, and plants a and b show depcruise enforces them.
- `src/art/sprite.ts` `Shadow` matches CN-030 `ShadowShape`; `BASES = { crate: crateBase }` uses the bare lowercase id from CN-032 and project-format r45. The `art-style.md` L62 §(j) wording is the reviewed blob `81a587ee`.
- Attribution: the CEO is named only in the palette style string copied from the existing palette, and in the hand-back's line that CoS publishes only after the CEO's typed OK. No CoS, EA, UX, DSK or builder ruling is labelled as a CEO ruling.
- Phone rows: none. RE1a changes no visible screen and its Acceptance list has no phone row. `gh-pages` is unchanged and nothing was published.

- src/art files: palette.ts (ramps, stepOf, outlineRgb with outlineBy), blocks.ts (hash2, vnoise, fbm, sphere, lightShift, declarative ShadeSpec with noise jitter), sprite.ts (Grid/Canvas, put, rect, ellipse, stamp, stampAt, place with legend and keep mask, outlineOf, colourise to RGBA, Shadow), bases.ts (crate grid and base, BASES), palette.json and index.ts. Imports are ./palette.json with { type: "json" } and sibling ./ files only.
- Determinism: integer hash noise, Math.fround where the bake uses it, round-half-to-even rounding; the tests compare vnoise/fbm with tools/art-bake/blocks.ts and the crate outlined RGBA sha256 at 32 px (99ef690d...) and 48 px (97047142...).
- Mobile and performance: nothing in src/art/ runs yet (no other src file imports it), so there is no runtime, touch or frame cost on the phone today. The full suite, including the perf and stress budget tests, passes at 1397 / 0.

## Notes (not blocking)

1. The hand-back commit has only `HANDBACK.md`; F5, F6 and F6b also had `changed-files.txt` and `stat.txt`. The RE1a guide (L50) and paste name only `handback/step-re1a/r1/HANDBACK.md` as the final commit, and HANDBACK.md's "## Changed files" section lists the 10 paths with A/M status, so the changed-file list the QA checklist asks for is present. Not a must-fix; CoS can decide whether to ask for the two extra files in later steps.
2. The paste asks the hand-back to quote "the tip sha and tree". HANDBACK.md quotes the code head `72391493` and its tree `a0e00700`, and explains why. The tip `2babf0e8` and tree `e629b4e9` are on the branch, so nothing is missing for review.
3. The hand-back header's "PR: opened by Chief Of Staff from the branch" is template wording.
4. The kit review's non-blocking notes still stand: `put()` has no bounds check; the dep-check test uses the system temp folder; runtime/editor may import `src/art/`; the new §(j) wording differs from the plan's proposed sentence.

## Repro (QA)

- Fresh anonymous clone on a filesystem with free inodes. `git ls-remote origin main gh-pages step/re1a-r1-chatA`; read PRs with the public GitHub API.
- `git log` and `git diff --name-status edf485a8 4efb0e7f`; compare sha256 of the kit files and the QA kit review on the base with the kit share.
- `git rev-list --count` and `--merges` for `4efb0e7f..2babf0e8`, trees, `git merge-tree --write-tree origin/main 2babf0e8`.
- `git diff --name-status` and `--raw` for `4efb0e7f..72391493` and `72391493..2babf0e8`; compare the 10 blobs with the Files table; apply the guide's diff block on `edf485a8` to rebuild trial tree `b17d95c6`, then compare `src`, `tools`, `data`, `fixtures` and `tests` trees and `git diff`; `sh scripts/step-size.sh 4efb0e7f`.
- Hand-back: `handback-paths.py handback/step-re1a`; scan for box paths and tokens; list mode 100755 files; compare HANDBACK.md numbers with reruns.
- At `2babf0e8`: `npm ci`, `npm run green`, `node scripts/check-diff.ts 4efb0e7f`, eslint, tools tsc, `plants-re1a.py` on the committed tree, the b2s smoke on port 18983, pins, scope and PNG diff, `git status`.
