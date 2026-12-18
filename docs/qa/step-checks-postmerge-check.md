# Checks A–C, part r1 post-merge check: PR #170 (QA & Build Guard)

All checks were rerun by QA on a fresh anonymous clone, on a filesystem with free inodes, with `TMPDIR` set there. No EA `verify-*.sh` or CoS `verify-merge` was run, no greens from other bots were trusted, and nothing was pushed, merged, published or messaged.

## Verdict: PASS

The merge lands exactly the reviewed Checks r1 branch on top of a docs-only main commit. Main HEAD is green at 1404/0, FLOOR 1404, and the pins and gh-pages are unchanged. The docs commit adds no box paths.

## 1. Main history since the reviewed base

Main HEAD is `0350fd7d729ab397ad7dce6e277b2ed021f1e541` (tree `83d2898c`, 15:50:19 London).

| Commit | Time (London) | Parent(s) | Subject | Paths |
|---|---|---|---|---|
| `bd450431` | 13:30:47 | `78d35b23` | Checks A–C r1 kit and QA review (reviewed base) | docs |
| `0cb5a9d8` | 14:49:49 | `bd450431` | docs(qa): Checks A–C r1 QA review; rebuild README row 75 | A `docs/qa/step-checks-r1-review.md`, M `docs/rebuild/README.md` |
| `a7de0c44` | 15:43:26 | `0cb5a9d8`, `900e4dab` | Merge PR #170 | merge |
| `0350fd7d` | 15:50:19 | `a7de0c44` | docs(rebuild): Checks A–C r1 (PR #170) record, README row 75 update | A `docs/rebuild/step-checks.md`, M `docs/rebuild/README.md` |

- `0cb5a9d8e2ad20143a50152a65bdc94a156b2812` (tree `d53b4a06`) is CoS's docs push of QA's branch review. It sits directly between `bd450431` and the merge, and it is docs-only. The pushed `docs/qa/step-checks-r1-review.md` is byte-equal to QA's share copy (sha256 `a3a4b8e38a4f48e487cae1ac425430694c1f4bae6e545d4444b8ae625c59f4e9`, mode 644 in git).
- The branch `step/checks-r1-chatA` is still at the reviewed tip `900e4dab`.

## 2. Merge commit

- `a7de0c44ab1c05569e9ba7ddb1ac90ba91072e1a`, tree `0e7b90fc532ec76df7764fdb8e97540cbb71496b`, parents `0cb5a9d8e2ad20143a50152a65bdc94a156b2812` and `900e4daba68714fa86212703697c84b54c03d10d`. Matches CoS.
- `git merge-tree --write-tree 0cb5a9d8 900e4dab` gives `0e7b90fc532ec76df7764fdb8e97540cbb71496b`, the merge tree. No conflict resolution changed anything.
- The merge's diff against its first parent is identical, blob for blob, to the reviewed branch diff against `bd450431`:

| Change | Path | Blob |
|---|---|---|
| A | `handback/checks/r1/HANDBACK.md` | `6caf174` |
| A | `handback/checks/r1/changed-files.txt` | `38f2ebd` |
| A | `handback/checks/r1/stat.txt` | `fa661bb` |
| M | `tests/FLOOR` (1397 → 1404) | `1a7d37e` → `ed45f45` |
| A | `tests/tools/checks-box-paths.test.ts` | `2e4cc91` |
| A | `tools/checks/box-paths.ts` | `38b8d87` |
| A | `tools/checks/report.ts` | `89ea78d` |

- The merge tree differs from the branch tip tree only by the two docs paths that `0cb5a9d8` added on main.
- `handback-paths.py handback/checks` prints `handback paths: 0 hits`. `box-paths` on `handback/checks/r1`, `tools/checks/report.ts` and the new test file prints `box-paths PASS`.

## 3. Public API

- `GET /repos/G-TileEngine/tileengine/pulls/170`: state closed, merged true, merge commit `a7de0c44ab1c05569e9ba7ddb1ac90ba91072e1a`, head `step/checks-r1-chatA` at `900e4dab`, base main at `0cb5a9d8`, merged at 15:46:05 London, merged by `G-TileEngine`.
- `GET /repos/G-TileEngine/tileengine/commits/a7de0c44…`: tree `0e7b90fc…`, parents `0cb5a9d8…` and `900e4dab…`. Matches.

## 4. Docs commit `0350fd7d`

- Docs-only: A `docs/rebuild/step-checks.md` (99 lines, blob `9d5eb1d9`) and M `docs/rebuild/README.md` (row 75, +1 −1).
- Row 75 now records the CEO merge OK "Ok to merge" at 18 Dec 15:39 London in QA's chat, the PR #170 merge `a7de0c44`, and "QA's post-merge check not yet included". The record's line 22 names message t1117u; QA did not re-read that message in this check.
- `box-paths docs/rebuild/step-checks.md` prints `box-paths PASS`, exit 0. `box-paths docs/qa/step-checks-r1-review.md` and `box-paths docs/rebuild/README.md` also print `box-paths PASS`. `box-paths docs` still prints `box-paths FAIL (379)`, the same count as at the reviewed tip, so the docs commit adds no leaks. The older hits are the cleanup item from the branch review.

## 5. Main HEAD `0350fd7d`

| Check | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run green` | exit 0; 1404 tests, 1404 pass, 0 fail, 0 skipped; `check:floor OK (pass 1404, floor 1404)`; `check:state OK`; `check:law OK`; `check:diff findings: 0` |
| `tests/FLOOR` | 1404 |
| depcruise | no dependency violations (195 modules, 544 dependencies) |
| `npx eslint --max-warnings 0 .` | exit 0 |
| `npx tsc -p tools/tsconfig.json --noEmit` | only the 3 known lines: `tools/effect-designer/page.ts` 101, `tools/maker/home.ts` 199 twice |
| b2s smoke, port 18972 | 37 `ok`, 0 FAIL, `SMOKE PASS`, exit 0 |
| `tools/art-bake/body.ts` blob | `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, unchanged |
| `src/types/core-types.ts` sha256 | `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`, unchanged |
| b2s `SHA256SUMS` sha256 | `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, unchanged |
| gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged |
| `git status` after runs | clean |

On main, `check:diff` uses HEAD as its own base, so its 0 findings only cover uncommitted lines. The merge content was checked by the diff comparison in § 2 instead.

## Notes (not blocking)

1. `check:diff` on main does not compare against the pre-merge base; see § 5.
2. The pushed QA review doc is mode 644 in git, as earlier pushed review docs are.
3. The older box-path hits on main (docs 379, and more elsewhere) are unchanged and remain a separate cleanup item.

## Repro (QA)

- Fresh anonymous clone; `git ls-remote origin` for main, gh-pages and `step/checks-r1-chatA`; `git log --format='%H %T %P %ad %s' bd450431..origin/main`; `git diff --name-status` for `bd450431`→`0cb5a9d8` and `a7de0c44`→`0350fd7d`.
- `git merge-tree --write-tree 0cb5a9d8 900e4dab`; compare `git diff --raw 0cb5a9d8 a7de0c44` with `git diff --raw bd450431 900e4dab`; `git diff --name-status 900e4dab a7de0c44`.
- Public API: the PR #170 endpoint and the merge commit endpoint.
- At `0350fd7d`, with `TMPDIR` set on a filesystem with free inodes: `npm ci`, `npm run green`, eslint, tools tsc, b2s smoke with an explicit port, pins, `box-paths` on the new record, the QA review, README and `docs`, `handback-paths.py handback/checks`, `git status`.
