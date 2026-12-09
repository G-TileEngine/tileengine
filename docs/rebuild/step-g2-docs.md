# step-g2-docs: doc drift (path#symbol cites, missing targets, the kit layout, one size wording, a cite test, step-size)

The rebuild record for the G2 docs step (`step-g2-docs`). It makes the living docs true and keeps them true: every code cite in `BUILD_GUIDE.md`, `docs/host-guide.md` and `docs/qa/handback-checklist.md` names a file and a symbol (`path#symbol`), never a line number; the two missing targets are named in words, not cited as files; §8 says what a kit really holds; every place that states the size rule says the same thing; one test, `tests/docs-cites.test.ts` with `scripts/doc-cites.ts`, fails when a cited path or symbol disappears; and `scripts/step-size.sh` prints a step's counted lines and verdict. Docs and two small scripts only. No `src/`, `tools/` or `data/` change, no game rule, no format change. Nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **172** lines of 182 (the trial was 172; G2's limit is the caps' sum, 182; size rule: 150–400 normal).

Guide: `docs/maker/steps/step-g2-docs.md` r1-rebase2 (EA kit, 2026-12-09; base `867c445b`; sha256 `0c3964373e6d9e51e8ab5776b67550aa4c4e474349f11cf149de352d2a36be71`, 287 lines, blob `f1287d5c9416fbc1195ac40fb852802c0353eb67`), on the kit-push `65fa47ad` and unchanged on the branch, at the merge and on main `5b8ba3f5`. It is byte-identical to the locked r1-rebase2 kit's guide.

Kit: `handoff/steps/tests/step-g2-docs/` (4 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `ebaec210be2c741730e15297967142b0a8757b8bcc51bc2b4ce3281982ac5c99`, 4 lines, blob `49f6d15b4050d769a8c354670ea56044191a328e`, 4/4: `handback-paths.py`, `plants-g2.py`, and the two shipped tests). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-g2.py` sha256 `3d04c15ed88bf64d5172fee9912e45d732c4f462cae1560c13fee06a899c9af2`, 43 lines, blob `40c994e74bd5ee730635a7f7671d90eb931342d2`, 21 plants.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1` (9 Dec 16:59:59, tree `7baf34f2c88b00fedab236ff94fee1ce0417c2d1`), the kit-push `docs(handoff): step G2 docs kit r1-rebase2`: the r1-rebase2 guide and the kit folder (4 files plus `SHA256SUMS`), docs and handoff only (6 paths, +443), on `33776e2d8e5a82357565701f6e76f949f2a1d72e` (9 Dec 15:14:24, tree `9e812f15985845d0f7c3e81603ad809fd46f1346`; `docs(rebuild): step G1 gates record + README row 62; QA postmerge, addendum, G2 rebase2 recheck`). Product (`src/`, `tests/`, `tools/`, `scripts/`, `data/`, `fixtures/`, `package.json`, `BUILD_GUIDE.md`, `docs/host-guide.md`, `docs/qa/handback-checklist.md`, `handoff/HAND-BACK.md`) is identical on `867c445b` and `65fa47ad`; the kit-push is code-equal to the guide's base `867c445b`. The guide and paste name `867c445b` as the trial base and say to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `867c445b` with `git am`, not on GitHub. Trial tree `108b4b126901cfd3bb36a283b2c53968790a8ec8`, recoverable by `git am` of `g2-trial.patch` (sha256 `ea63ebdbec1f18b5da0cb4948976b4b6aaa9fc6ed4b47422253a1a28281ae47f`) on `867c445b`. The trial commit `37c45ff7` is named in the kit's push list and is not an object on origin; the tree is what matches. The numstat file `numstat-g2.tsv` has sha256 `8aa05228c92d07ce8e7bf7f01fa36efb76e75bd11b392ac987c9bb81e03e92fd`. Counted 172 (+147 −25) of 182. QA applied the same patch and got tree `108b4b12`. The 9 Files-list blobs on the code head equal the trial tree |
| Paste | The EA paste for the lock (sha256 `728146aea81a94ab4648db6ba3ea9e05ee20ca0dfd5dee6d951b91322d652065`, 12 lines, citing guide `0c396437…`; its first line is the token placeholder only; not pushed). It names the branch `step/step-g2-docs-r1-chatA` and the floor 1326 + 3 = 1329 |
| Guide | `docs/maker/steps/step-g2-docs.md` r1-rebase2, sha256 `0c3964373e6d9e51e8ab5776b67550aa4c4e474349f11cf149de352d2a36be71`, 287 lines, blob `f1287d5c9416fbc1195ac40fb852802c0353eb67`, byte-identical to the locked kit's guide. Unchanged from the kit-push to the merge |
| Kit | `handoff/steps/tests/step-g2-docs/`, 4 files plus `SHA256SUMS`, `SHA256SUMS` sha256 `ebaec210be2c741730e15297967142b0a8757b8bcc51bc2b4ce3281982ac5c99`, 4/4, on the kit-push (byte-identical to the lock; unchanged at the merge). `plants-g2.py` sha256 `3d04c15ed88bf64d5172fee9912e45d732c4f462cae1560c13fee06a899c9af2`, 43 lines, blob `40c994e74bd5ee730635a7f7671d90eb931342d2`, 21 plants |
| Kit reviews | QA's kit r1 review `docs/qa/step-g2-docs-kit-r1-review.md` (sha256 `2cb510fda856af2e2a87353a9afa99e30b6e5667cdc4d55e1beb433ccb682512`, 14 lines, blob `eb834f6093db55911fd56b39f1440de568a2cf07`): **OK TO SEND**, on the earlier base `76738471`. QA's kit r1-rebase2 recheck `docs/qa/step-g2-docs-kit-rebase2-recheck.md` (sha256 `cfb9a0b82219bb2f68e6b36f465bd27a8d67f46fd4ce8e8cec07526f458a0ae7`, 14 lines, blob `a9a293e18b73f652d6edfa6657597dff29536365`): **OK TO SEND**. Compared with the earlier re-base patch, the only new change line is `tests/FLOOR` 1326 → 1329. The recheck is in `33776e2d`. Both are on the kit-push's ancestry and unchanged at the merge |
| Branch r1 | `step/step-g2-docs-r1-chatA` from `65fa47ad`. Code head `34f1dd2acfbd5e01506d8a4ac0b4eee29e74d6c7` (9 Dec 17:49:11, tree `7bd14f54332bd19385decad12d07ba5d667ea757`, subject `docs: step G2 doc cites`), tip `2367ebc1698668c1b111acd727abb03dfcc0db7f` (9 Dec 17:50:23, tree `7e335cd970ee305738494be63f1c082329372b3c`, subject `docs(handback): step G2 docs r1`, hand-back only: `HANDBACK.md` sha256 `d2f16bffb9f18cd9d9d0b75ff74776ce0a17282f306caa2b245e782b6341f126`, 124 lines, blob `f4d483f9cdd09a22035ae4af7760373069190884`, plus `changed-files.txt` and `stat.txt`; no shots). Two commits only, G-TileEngine noreply on both. Counted **172** lines (trial 172, limit 182). Built in ChatA. **No drift from the r1-rebase2 trial:** all 9 Files-list blobs are byte-identical to the trial tree `108b4b12` |
| QA hand-back review | `docs/qa/step-g2-docs-handback-r1-review.md` (sha256 `98e1c4bb54b4ecdb4e8c319b7580e642f74e78ae3f4db0e6e51413b78a78876c`, 21 lines), pushed with this record. Verdict **OK TO MERGE**, no must-fixes, no rework round. Tip `2367ebc1`, tip tree `7e335cd9`. Code head `34f1dd2a`, code tree `7bd14f54`. Kit base `65fa47ad`. The PR's base is main `b5f6a6c5`. QA's own runs: 9 counted paths, every blob at the code head matches the guide's Files table; the hand-back commit touches only `handback/step-g2-docs/r1/`; `sh scripts/step-size.sh 65fa47ad` at the code head prints 172 (+147 −25), the normal band, under the 182 limit; `git merge-tree` onto `b5f6a6c5` gives `074fe799`, the expected tree, with no conflicts; on that merge tree the kit sums verify, both shipped tests are byte-identical to the kit's, and `handback-paths.py` prints 0 hits; `npm run green` exits 0: tests 1329, pass 1329, fail 0; check:floor OK (pass 1329, floor 1329); check:state OK; check:law OK; check:diff findings 0 (base `b5f6a6c5`); plants-g2.py 21/21 caught, exit 0, tree clean; the HANDBACK Green section quotes the summary only, with the code head sha and tree. Accepted drift, not blocking, no edit required: the tip commit message doesn't quote the tip sha, and the HANDBACK doesn't claim it does; the checklist diff rewrites two older lines that named box or out-of-repo paths into repo-relative wording (inside the Files table blob, and an improvement); run on a merge commit with an older explicit base, `step-size.sh` counts everything since that base (788 lines against `65fa47ad` on the merge tree), and it is meant for a step branch against its own base, as the guide says |
| Merge first parent | `b5f6a6c5d57d474b72058dda99d4dc83df5f841d` (9 Dec 20:31:16, tree `b3f3a7f08d81d0cf58808e80cfb4569e5c98102c`; `docs(handoff): step F3c-T3 faster chunk rebuild kit r1 + QA kit review`). Main had moved past the kit-push with five docs-and-handoff-only commits (QA's F3c-a hand-back review, three F3c-T2 phone-table docs, and the F3c-T3 kit). Product is identical on `65fa47ad` and `b5f6a6c5` |
| Merge | PR #144 (https://github.com/G-TileEngine/tileengine/pull/144, title `Step G2 docs (r1, chatA)`), merge commit `5b8ba3f52e78f51f8917746fece4a5dc8e757cee`, 9 Dec 22:09:19. Tree `074fe7993da0b259d6c01d87c447e6a832d70642` (the tree QA expected). First parent `b5f6a6c5`, second parent `2367ebc1698668c1b111acd727abb03dfcc0db7f` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #144: Step G2 docs (r1, chatA)`. Against the first parent: 12 files changed, 290 insertions and 25 deletions (the 9 Files-list paths at 147 / 25, and the three hand-back files). Merge vs tip: 9 paths added, all docs and handoff from the main-only commits between the kit-push and `b5f6a6c5` (the F3c-T3 guide and kit folder, and QA's F3c-a hand-back review and F3c-T2 phone-table docs) |
| Post-merge docs | `3becd4157c7017761f64e8af03ba07b93daea761` (9 Dec 22:20:46, tree `093d503b0af7c522e3273729bf6f91d4d01ad067`, parent `5b8ba3f5`): `docs(rebuild): step G2 docs record + README row 63; QA G2 handback r1 review`, adding this record, README row 63 and `docs/qa/step-g2-docs-handback-r1-review.md` (sha256 `98e1c4bb54b4ecdb4e8c319b7580e642f74e78ae3f4db0e6e51413b78a78876c`). Product is unchanged by that docs commit. QA postmerge **PASS** on both `5b8ba3f5` and `3becd415`, doc `docs/qa/step-g2-docs-postmerge.md` (sha256 `38f2d2f34ec0a0f5ea3f5222ea6a02e276215ab8b4f317c21a595e587da6d019`, 15 lines, blob `bf41253f41b98733389f680d88fa2399cb1ba581`), pushed together with this edit. QA postmerge on merge `5b8ba3f5`: tree `074fe799`, parents `b5f6a6c5` and `2367ebc1`, green 1329/0, pins 5/5 unchanged, smoke 0 failed. The one warning was expected: main had moved by the docs-only commit `3becd415` |
| Tests | 1326 + 3 (the two shipped tests: `tests/docs-cites.test.ts` and `tests/step-size.test.ts`) = **1329 pass / 0 fail**. `tests/FLOOR` is **1329** |

## (b) Files

Counted: `git add -N . && git diff --numstat 65fa47ad -- . ':!handback/**' ':!package-lock.json'` from the code head (or the merge, whose product tree equals the code head). Caps are from the guide's Files table. Every file is at its trial count and at or under its cap.

| File | A/M | + / − | trial / cap | Landed |
|---|---|---|---|---|
| `BUILD_GUIDE.md` | M | 2 / 2 | 4 / 5 | yes. **4**, under cap (law 19 `path#symbol`; §8 kit bullet) |
| `docs/host-guide.md` | M | 18 / 18 | 36 / 38 | yes. **36**, under cap (`path#symbol`; missing targets named in words) |
| `docs/qa/handback-checklist.md` | M | 3 / 3 | 6 / 7 | yes. **6**, under cap (source line, G7 row, §5 item 2) |
| `handoff/HAND-BACK.md` | M | 1 / 1 | 2 / 2 | yes. **2**, on cap (Bounds and size) |
| `scripts/doc-cites.ts` | A | 30 / 0 | 30 / 33 | yes. **30**, under cap (`citeProblems`, `hasSymbol`, `NOT_YET`) |
| `scripts/step-size.sh` | A | 24 / 0 | 24 / 27 | yes. **24**, under cap (counted lines and §7 verdict) |
| `tests/FLOOR` | M | 1 / 1 | 2 / 2 | yes. **2**, on cap (1326 → 1329) |
| `tests/docs-cites.test.ts` | A | 25 / 0 | 25 / 25 | yes. **25**, on cap (verbatim from the kit) |
| `tests/step-size.test.ts` | A | 43 / 0 | 43 / 43 | yes. **43**, on cap (verbatim from the kit) |
| **Total counted** | 9 Files-list paths (plus the hand-back files, not counted) | 147 / 25 | 172 / 182 | **172** |

Counted **172 of 182**. The hand-back's own stat is 147 insertions and 25 deletions, which is the counted 172. The tip adds 3 paths under `handback/step-g2-docs/r1/`. They are excluded from the 172.

## (c) Key code and git commands

`scripts/doc-cites.ts` exports `DOCS` (BUILD_GUIDE.md, docs/host-guide.md, docs/qa/handback-checklist.md), `hasSymbol` (whole-word match) and `citeProblems(doc, text, root)`. In backticks, a repo path that is not a shape (`<…>`, `*`, `...`) must exist; a `path#symbol` must name a whole word in that file; a `file:line` cite is a problem; any `L<number>` word in the text is a problem. `NOT_YET` lists five paths the docs name before they exist, each with its reason. `scripts/step-size.sh [base]` uses the argument, else the merge-base with `origin/main`, else with `main`; no base exits 2. It prints `step-size: N changed lines (+A -D) against <base8>: <verdict>` and exits 1 over 500. Verdicts: under 150 below the normal band, 150–400 normal, 401–500 needs a written reason in Decisions, over 500 rejected. It is run with `sh`; `package.json` is not touched. Living-doc edits: law 19 and the §8 kit bullet in BUILD_GUIDE; the host guide's header and its rule cites; the checklist source line, G7 and §5 item 2; HAND-BACK Bounds and size. `tests/FLOOR` 1326 → 1329.

Demos, as the builder's HANDBACK quotes them and as Chief Of Staff's read-only verify confirmed the cite and size lines:

- `citeProblems` on the base's three docs: 19 problems (16 file:line cites, 1 L-number line, 2 missing targets). On this step's three docs: 0.
- `sh scripts/step-size.sh 65fa47ad` at the code head: `step-size: 172 changed lines (+147 -25) against 65fa47ad: 150-400: normal` (exit 0).
- A temporary untracked 600-line text file, then removed: 772 changed lines, `over 500: rejected (split the step)` (exit 1).
- An empty git repository with no main: `step-size: no origin/main or main to measure from; give a base` (exit 2).

From a worktree at the merge:

```
git diff --stat b5f6a6c5d57d474b72058dda99d4dc83df5f841d 5b8ba3f52e78f51f8917746fece4a5dc8e757cee
# 12 files changed, 290 insertions(+), 25 deletions(-)
git add -N . && git diff --numstat 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1 -- . ':!handback/**' ':!package-lock.json'
# 147 + 25 = 172 counted
# trial tree vs code head: the 9 Files-list blobs are equal
```

The files in the appendix below are the exact `git diff` from `65fa47ad` to `5b8ba3f5` for the edited files whose diff has no box path, then each counted file in full at the merge where that full file has no box path. The checklist diff is not copied, for the reason given in its appendix note.

## (d) What went wrong, in order, and the fix

1. Kit r1 was reviewed on base `76738471` and given **OK TO SEND**. The kit was then re-based twice, last as r1-rebase2 on `867c445b`, so that `tests/FLOOR` became 1326 + 3 = 1329. QA's r1-rebase2 recheck was **OK TO SEND**. The landed blobs are that trial. No builder rework.

2. Main moved after the branch was cut, with five docs-and-handoff-only commits, to `b5f6a6c5`. The merge onto `b5f6a6c5` has tree `074fe799`, the tree QA expected, with no conflicts. Product did not change in those commits.

3. The checklist diff removes one older line that named a box path and one cite of a file not kept in this repo, and adds repo-relative wording. QA accepted the drift, no edit required. This record does not copy those removed lines.

There was no builder rework round and no must-fix on the hand-back. One builder round, ChatA, no drift from the r1-rebase2 trial.

## (e) Do it right first time

- Cite code as `path#symbol`, never as a line number. Name a missing target in words.
- Branch from the kit-push, which is code-equal to the trial base. Counted lines use that kit-push as `<your base>`.
- Run `sh scripts/step-size.sh` on the step branch against its own base. On a merge commit with an older explicit base it counts every commit since that base.
- Fetch and fast-forward `origin/main` before `npm run check:diff` or green.
- Do not copy a removed box path into a rebuild record. Describe it.

## QA non-blockers carried forward

1. Law 12: `page.ts` L115 `g ?? {}` in `crop4` is unnamed in the F3c-T HANDBACK Decisions note. QA accepted the drift; no edit required. Not a later product carry unless a later step touches `crop4`.
2. Phone watch from F3c-T (QA, proxy only; not blocking): on the builder's desktop proxy table, C chunk rebuild was 19.7 ms against the plan's ≤ 16 ms, and C layer memory was 7.4 MiB against ≤ 8 MiB extra. The F3c-T phone tables then failed chunk rebuild. F3c-T2 is the dirty-rect answer to that. The T2 phone tables: S21 run 2 passed the rebuild gate at 3.0 ms; the Red Magic FAIL stands (rerun 11.5 ms). PR #143 (F3c-a) stays held for that Red Magic 4 ms gate.
3. The CEO ruled method C, the cached hybrid, on 5 Dec 2026 20:09 London (placement card; Chief Of Staff holds his typed confirmation). F3c-a and F3c-b no longer wait on a method ruling; merging F3c-a is gated on the F3c-T2 phone tables passing the rebuild gate (plan § (i)). The stored sprite `shadow` (r43, CN-030) and the reader's `shadowInvalid` row are F3c-a. The palette-closure exemption list, the r6b graded-village check (U4), and C2 for units wait for F3c-a/b. Placing oaks and the house in Test is F4b, with the old "pop" tree.
4. Earlier carries named in `docs/rebuild/step-f3b-pack.md` and `docs/rebuild/step-f4a-tools.md` remain open: Law 12 size-meta / `moreRow` `String()` fallbacks go to F4b; D2 runtime `tileFor`; `s6c` should restore the checkpoint fixture after it runs; UX's Ruling 10 toast double-Undo, later polish; later art: the old pre-ART2 tree as its own named object, a shared style module with the house as reference, the parked cel-shaded stone/tree style, and the human-model week after RE.
5. `s8c-baseline-walk` flake: it failed once at 390 in the suite and passed 8/8 solo. It stays on the carries list. This step changes no maker code.
6. Pre-existing box share path: `docs/maker/ux/maker-overhaul-plan.md` L400 names a box share path. It was already on main before this step. Describe it as a box share path; do not copy the path onto public main. Not a G2 product change. The checklist also still has older unchanged lines that name box paths; G2's diff does not add any.
7. G2 accepted drift, no edit required: the tip commit message does not quote the tip sha, and the HANDBACK doesn't claim it does; the checklist diff rewrites two older lines that named box or out-of-repo paths into repo-relative wording; `step-size.sh` on a merge commit with an older explicit base counts everything since that base (788 lines against `65fa47ad` on the merge tree).
8. Rule 8 hits in p19, from QA's G2 kit r1-rebase2 recheck, not blocking: the kit copy of `tests/tools/play-stage-p19.test.ts` under `handoff/steps/tests/step-g1-gates/` is byte-identical to the live file. The 2 lines that break Rule 8 predate it. Whichever step next edits p19 must fix those lines, and check:diff will enforce that.
9. **FLOOR, G2 merged first.** Main's floor before this merge was 1326. G2 sets `tests/FLOOR` to **1329** (+3). PR #143 (F3c-a, still open and held for the Red Magic 4 ms gate) sets 1333 (+7). Because G2 merged first, PR #143 must re-sum `tests/FLOOR` to 1326 + 3 + 7 = **1336** and rerun green before it merges. That rebase or re-sum is a builder or Chief Of Staff follow-up later, not part of this record's push. T3 (kit on main, not yet built) re-sums by Ruling 9 the same way.

## (f) Rebuild check

From a worktree at `5b8ba3f5`. Fetch first, so `origin/main` is not stale:

```
git fetch origin && git merge --ff-only origin/main
npm ci && npm run green
# 1329 pass / 0 fail
# check:floor OK (pass 1329, floor 1329)
# check:diff findings: 0
npx tsc -p tools/tsconfig.json --noEmit
# only the 3 base errors: effect-designer/page.ts L101; maker/home.ts L194 x2
python3 handoff/steps/tests/step-g2-docs/plants-g2.py
# 21/21 caught, and every earlier set as the guide lists, including G1 38/38
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1
# rule-8 findings: 0
python3 handoff/steps/tests/step-g2-docs/handback-paths.py handback/step-g2-docs
# handback paths: 0 hits
sh scripts/step-size.sh 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1
# on the step branch this is 172, normal. On the merge commit it also counts the main-only docs commits; do not use that figure as the step size
git add -N . && git diff --numstat 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1 -- . ':!handback/**' ':!package-lock.json'
# 147 + 25 = 172 counted
```

No smoke is required: the guide says no `src/`, `tools/` or `data/` change.

## Blob check

Each counted file must have exactly this git blob id at `5b8ba3f5`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `BUILD_GUIDE.md` | `f82984fe3a040475216c1e81545e19118069f40f` | 137 |
| `docs/host-guide.md` | `c985a34e07f7811be06eacfdfd461cfb3b9ab6e4` | 57 |
| `docs/qa/handback-checklist.md` | `c3ba3a8c499852e6f2de028ee65f30ebdc52f9a3` | 92 |
| `handoff/HAND-BACK.md` | `34161caee170aee85ed70601c4be7542aff334a1` | 71 |
| `scripts/doc-cites.ts` | `18ff1e426183c20fd2edd4b8e5e61dca14ccc29e` | 30 |
| `scripts/step-size.sh` | `0b2f90a66b017cea88ed5b4b70abe19c32f6a68c` | 24 |
| `tests/FLOOR` | `7ae5be655b03340e828bf743089adccad5f4e8f3` | 1 (1329) |
| `tests/docs-cites.test.ts` | `2c0b74325cf69a56dcae64a8fc418687416f42d3` | 25 (sha256 `23340d97…`, verbatim from the kit) |
| `tests/step-size.test.ts` | `2d6302d7d82ab118684dc48e944b4b7d7628aa7a` | 43 (sha256 `cafc2559…`, verbatim from the kit) |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

## Appendix: full code as merged (step G2 docs, PR #144)

### `BUILD_GUIDE.md` (edited)

The exact diff from `65fa47ad` to `5b8ba3f5` (2 insertions, 2 deletions). The whole file is not repeated here: it is git blob `f82984fe3a040475216c1e81545e19118069f40f` (137 lines, sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`). The diff is law 19 (`path#symbol`) and the §8 kit bullet.

```diff
diff --git a/BUILD_GUIDE.md b/BUILD_GUIDE.md
index 765c27d..f82984f 100644
--- a/BUILD_GUIDE.md
+++ b/BUILD_GUIDE.md
@@ -48,3 +48,3 @@ Priority order (CEO, 2026-11-09), never reordered: **1. grid tactics** (Fire Emb
 18. **No silent image downscale or reject.** The maker says which limit was hit.
-19. **One frame loop, one redraw check.** Reuse the render-on-change check in `src/runtime/render/dirty.ts` (`needsDraw` L3–10, `present` L12–21), called by the single frame loop in `src/runtime/host/raf-driver.ts` (L84, L88). No second dirty-rect system.
+19. **One frame loop, one redraw check.** Reuse the render-on-change check (`src/runtime/render/dirty.ts#needsDraw`, `src/runtime/render/dirty.ts#present`), called by the single frame loop (`src/runtime/host/raf-driver.ts#createDriver`). No second dirty-rect system.
 20. **No optimising AI that isn't built yet.**
@@ -133,3 +133,3 @@ Allowed dev dependencies (exact versions; anything else needs a Change Notice):
 - **Shipped tests.** Each step ships the QA-reviewed proto test files verbatim under `handoff/steps/tests/<step-id>/`, at their repo paths (for example `handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts` → `tests/runtime/host/x.test.ts`), named with their sha256 in the step's Tests section. Take them from `origin/main` (the kit commit), copy them in unchanged, and make them pass. You may **add** tests, in new files or after the shipped ones. Never weaken, rename, skip or delete a shipped test or assertion. A weakened, renamed or deleted shipped test is a REJECT unless the step's 'Existing tests changed by ruling' names it; a failing shipped test is a must-fix. The hand-back lists each shipped file's sha256, unchanged.
-- Each step file has the sections in `handoff/STEP-TEMPLATE.md`. Hand back: the changed-file list, raw `npm test` and `npm run typecheck` output, the other green commands' output, a 5–10 line **Decisions & deviations** note, the head commit, and an optional next step.
+- **The kit.** Each step is a kit: the guide `docs/maker/steps/<step-id>.md` (Goal, Rulings, Files and edits with each file's cap and blob, shipped tests, plants, Decisions, Acceptance, Must NOT, Hand-back sections); the paste (the go-line CoS sends); `PUSH-LIST.md` and `VERIFY.md` (CoS's push list and EA's fresh-clone check; not pushed); and the folder `handoff/steps/tests/<step-id>/` (the shipped tests at their repo paths, the plants script, any kit smoke, `SHA256SUMS`). `handoff/STEP-TEMPLATE.md` is only a stub now (the old template moved to the private repo). Size: `sh scripts/step-size.sh` prints the step's changed lines (numstat against the merge-base with `main`; a binary file such as a PNG counts 0) and the §7 verdict. Hand back: the changed-file list, raw `npm test` and `npm run typecheck` output, the other green commands' output, a 5–10 line **Decisions & deviations** note, the head commit, and an optional next step.
```

### `docs/host-guide.md` (edited)

The exact diff from `65fa47ad` to `5b8ba3f5` (18 insertions, 18 deletions), then the whole file at `5b8ba3f5` (57 lines, git blob `c985a34e07f7811be06eacfdfd461cfb3b9ab6e4`, sha256 `584ac137b736227118ff31d3b9a9e4dd53806ee4ad74118b6b20038bbbbb3943`).

```diff
diff --git a/docs/host-guide.md b/docs/host-guide.md
index 7dc7a9c..c985a34 100644
--- a/docs/host-guide.md
+++ b/docs/host-guide.md
@@ -2,15 +2,15 @@
 
-For whoever writes the host: the page, app or tool that runs a match and draws it. Each rule names the line it rests on (main `f128bc5a`, after P1). QA checks every rule against its line. Sources: `post34-diagnosis-plan.md` D3, `integration-seams.md`, QA `docs/qa/post34-answers.md` row 16, QA `docs/qa/step-p1-review.md` N1.
+For whoever writes the host: the page, app or tool that runs a match and draws it. Each rule names the file and symbol it rests on as `path#symbol` (symbols, not line numbers, so a cite survives edits above it; `tests/docs-cites.test.ts` checks every cite). QA checks every rule against its symbol. Sources: `post34-diagnosis-plan.md` D3, `integration-seams.md`, QA's post-34 answers row 16 (not kept in this repo), QA `docs/qa/step-p1-review.md` N1.
 
 ## Scene rules (seams)
-1. **Water vs objects (seam 7).** Tiles draw at instance offset 0, so a river reads as one stream (`src/runtime/render/draw-list.ts:43`). Objects and standing pieces get a hash offset per asset and cell (`draw-list.ts:65`, `frames.ts:43`). Do not expect two copies of one object to animate in step.
-2. **New tile animations (seam 8).** `isStatic` (`src/runtime/render/chunk-plan.ts:7`) is the only gate that keeps animated tiles out of the chunk bakes (`chunk-plan.ts:20,25`). Any new per-tile animation must extend it, or it freezes inside the chunk.
-3. **One clock (seam 13).** The driver draws with `o.clock.now()` and `o.clock.stepMs` (`src/runtime/host/raf-driver.ts:83,86`). Pass the same time to `link.scene(world, { tMs, stepMs })` (`src/runtime/scene/world-scene.ts:14,16`). A different time desyncs effects from motion.
-4. **Draw cut (seam 27).** The 300-piece cut (`FX_BUDGET.frame`, `src/runtime/render/fx-particles.ts:4`) applies to each draw-list build, not to a whole frame. Chunked base passes count separately.
-5. **Unique unit ids (seam 35).** The effect actor index keeps the first unit with a given id (`world-scene.ts:110`). Duplicate ids are not legal. With duplicates, the second unit gets no effects.
-6. **Effects are values (seam 37).** The effects cache keys on the identity of `world.effects` and its objects (`world-scene.ts:11,115`). To change an effect, replace both the array and the object. Pushing into the same array, or editing an object in place, is not seen.
-7. **Light walls (step P1).** Pass `lightWalls: wallsFrom(grid)` in the light world (`Blockers.lightWalls`, `src/runtime/render/visibility.ts:1`; `wallsFrom` at `visibility.ts:5`), so thin walls (door frames, fences) stop light like the movement walls do. A wall bit on either side of an edge stops light, on all four sides. Without `lightWalls`, light goes through edge walls, as before P1.
+1. **Water vs objects (seam 7).** Tiles draw at instance offset 0, so a river reads as one stream (`src/runtime/render/draw-list.ts#buildDrawList`). Objects and standing pieces get a hash offset per asset and cell (`src/runtime/render/frames.ts#instanceOffset`, `src/runtime/render/frames.ts#hash32`). Do not expect two copies of one object to animate in step.
+2. **New tile animations (seam 8).** `isStatic` (`src/runtime/render/chunk-plan.ts#isStatic`) is the only gate that keeps animated tiles out of the chunk bakes (`src/runtime/render/chunk-plan.ts#chunkedList`). Any new per-tile animation must extend it, or it freezes inside the chunk.
+3. **One clock (seam 13).** The driver draws with `o.clock.now()` and `o.clock.stepMs` (`src/runtime/host/raf-driver.ts#createDriver`). Pass the same time to `link.scene(world, { tMs, stepMs })` (`src/runtime/scene/world-scene.ts#SceneClock`, `src/runtime/scene/world-scene.ts#SceneLink`). A different time desyncs effects from motion.
+4. **Draw cut (seam 27).** The 300-piece cut (`FX_BUDGET.frame`, `src/runtime/render/fx-particles.ts#FX_BUDGET`) applies to each draw-list build, not to a whole frame. Chunked base passes count separately.
+5. **Unique unit ids (seam 35).** The effect actor index keeps the first unit with a given id (`src/runtime/scene/world-scene.ts#createSceneLink`). Duplicate ids are not legal. With duplicates, the second unit gets no effects.
+6. **Effects are values (seam 37).** The effects cache keys on the identity of `world.effects` and its objects (`src/runtime/scene/world-scene.ts#SceneWorld`, `src/runtime/scene/world-scene.ts#createSceneLink`). To change an effect, replace both the array and the object. Pushing into the same array, or editing an object in place, is not seen.
+7. **Light walls (step P1).** Pass `lightWalls: wallsFrom(grid)` in the light world (`Blockers.lightWalls`, `src/runtime/render/visibility.ts#Blockers`; `src/runtime/render/visibility.ts#wallsFrom`), so thin walls (door frames, fences) stop light like the movement walls do. A wall bit on either side of an edge stops light, on all four sides. Without `lightWalls`, light goes through edge walls, as before P1.
 
 ## Frame timing
-8. **p95 (P-34b-2).** p95 means nearest rank: sort the n frame times ascending and take index `ceil(0.95 × n) − 1`. The lite switch uses exactly this (`raf-driver.ts:39`). The phone page reads `s[floor(n × q)]` (`tools/device-page/page.ts:21`), one rank higher when 0.95 × n is a whole number (slightly stricter; tools only). Read the budgets in `docs/qa/device-runs/TEMPLATE.md:53` with this rule.
+8. **p95 (P-34b-2).** p95 means nearest rank: sort the n frame times ascending and take index `ceil(0.95 × n) − 1`. The lite switch uses exactly this (`src/runtime/host/raf-driver.ts#LITE`). The phone page reads `s[floor(n × q)]` (`tools/device-page/page.ts#samples`), one rank higher when 0.95 × n is a whole number (slightly stricter; tools only). Read the device-run budgets with this rule (the device-run template moved to the private repo; `docs/qa/device-runs/TEMPLATE.md` is its stub).
 
@@ -21,6 +21,6 @@ No hostile value causes an uncaught raw throw at `submit` or `after`. The four d
 |---|---|---|
-| `submit(world, action)` | a notice (`logFull`, `timeLimit`, `actionRefused`, `unlockFailed`); no log entry, no throw | `src/sim/actions.ts:26-28` |
-| `clock.after(ms, cb)` | `RangeError` through `onError`, plus an inert timer `{ id: 0, dueMs: -1 }` | `src/core/clock/clock.ts:120` |
-| `log.append` / `restore` | a named throw (`append: log full`, `append: not an action`, `restore: snapshot …`) | `src/core/log/log.ts:62,64`; `src/sim/run.ts:59,62,65` |
-| `loadSave` | a result code (`SaveRefusal`) or a named `load: …` throw | `run.ts:68,78-84` |
+| `submit(world, action)` | a notice (`logFull`, `timeLimit`, `actionRefused`, `unlockFailed`); no log entry, no throw | `src/sim/actions.ts#submit` |
+| `clock.after(ms, cb)` | `RangeError` through `onError`, plus an inert timer `{ id: 0, dueMs: -1 }` | `src/core/clock/clock.ts#after` |
+| `log.append` / `restore` | a named throw (`append: log full`, `append: not an action`, `restore: snapshot …`) | `src/core/log/log.ts#append`; `src/sim/run.ts#restore` |
+| `loadSave` | a result code (`SaveRefusal`) or a named `load: …` throw | `src/sim/run.ts#loadSave` |
 
@@ -29,11 +29,11 @@ Hosts catch around `append`, `restore` and `loadSave`. They read notices after `
 ## Restore and log: known limits (not coded in P1)
-9. **A getter in an action runs during `submit`.** `submit` copies the action first (`actions.ts:25`). A getter can step the clock during that copy, and the entry is then logged at the later tick. A getter can also call `submit` again, and both entries are logged. (QA probes "S7 re-entrant: getter steps clock" and "S7 re-entrant: getter submits again".) Hosts pass plain data only. Actions from a network or a file go through `JSON.parse` first.
-10. **Lying log entries (row 14).** `restore` reads `log.entries()` once, caps its length and checks each entry, refusing a bad log as `restore: the log is not plain data` (`src/sim/run.ts:61-67`). The copy is shallow. An entry whose `tick` or `action` getters return a different value on each read is not deep-copied. Pass a log made by `createLog` or `parseLog`, never a hand-built object.
-11. **Oversized actions cost heap first (QA P1 N1).** `plainCopy` runs before the effects cap (`actions.ts:25`, then `readAction`; the cap is `tooLong` at `src/core/log/log.ts:38-40`, refused as `actionRefused` at `actions.ts:29`). A 1e6-effect action costs about 93 MB of temporary heap before it is refused. Cap input size at the host edge (text length or message size).
+9. **A getter in an action runs during `submit`.** `submit` copies the action first (`src/sim/actions.ts#plainCopy`). A getter can step the clock during that copy, and the entry is then logged at the later tick. A getter can also call `submit` again, and both entries are logged. (QA probes "S7 re-entrant: getter steps clock" and "S7 re-entrant: getter submits again".) Hosts pass plain data only. Actions from a network or a file go through `JSON.parse` first.
+10. **Lying log entries (row 14).** `restore` reads `log.entries()` once, caps its length and checks each entry, refusing a bad log as `restore: the log is not plain data` (`src/sim/run.ts#restore`). The copy is shallow. An entry whose `tick` or `action` getters return a different value on each read is not deep-copied. Pass a log made by `createLog` or `parseLog`, never a hand-built object.
+11. **Oversized actions cost heap first (QA P1 N1).** `plainCopy` runs before the effects cap (`src/sim/actions.ts#plainCopy`, then `readAction`; the cap is `src/core/log/log.ts#tooLong`, refused as `src/sim/actions.ts#actionRefused`). A 1e6-effect action costs about 93 MB of temporary heap before it is refused. Cap input size at the host edge (text length or message size).
 
 ## State table
-12. **END_TURN in actMenu (Modes; doc only).** `END_TURN` is accepted only from `idle` and `unitSelected` (`src/state/tactics.flow.table.ts:11`). In `actMenu` (after a move, `tactics.input.table.ts:9`) no row takes it. The host finishes the action first (`CHOOSE_ACTION` or `WAIT`, `tactics.input.table.ts:11,13`) or sends `UNDO_MOVE` (`tactics.input.table.ts:10`). `FUSE_EXPIRE` still ends the side from `actMenu` (`tactics.flow.table.ts:12`).
+12. **END_TURN in actMenu (Modes; doc only).** `END_TURN` is accepted only from `idle` and `unitSelected` (`src/state/tactics.flow.table.ts#END_TURN`). In `actMenu` (after a move, `src/state/tactics.input.table.ts#MOVE_DONE`) no row takes it. The host finishes the action first (`src/state/tactics.input.table.ts#CHOOSE_ACTION` or `src/state/tactics.input.table.ts#WAIT`) or sends `UNDO_MOVE` (`src/state/tactics.input.table.ts#UNDO_MOVE`). `FUSE_EXPIRE` still ends the side from `actMenu` (`src/state/tactics.flow.table.ts#FUSE_EXPIRE`).
 
 ## Match → picture recipe
-`src/sim` and the scene link never import each other (`nothing-imports-sim`, `.dependency-cruiser.cjs:15`). `SceneUnit` (`world-scene.ts:6`) is its own shape. The host joins them in one function:
+`src/sim` and the scene link never import each other (`.dependency-cruiser.cjs#nothing-imports-sim`). `SceneUnit` (`src/runtime/scene/world-scene.ts#SceneUnit`) is its own shape. The host joins them in one function:
```

````markdown
# Host guide (D3): rules for the game that wires the engine

For whoever writes the host: the page, app or tool that runs a match and draws it. Each rule names the file and symbol it rests on as `path#symbol` (symbols, not line numbers, so a cite survives edits above it; `tests/docs-cites.test.ts` checks every cite). QA checks every rule against its symbol. Sources: `post34-diagnosis-plan.md` D3, `integration-seams.md`, QA's post-34 answers row 16 (not kept in this repo), QA `docs/qa/step-p1-review.md` N1.

## Scene rules (seams)
1. **Water vs objects (seam 7).** Tiles draw at instance offset 0, so a river reads as one stream (`src/runtime/render/draw-list.ts#buildDrawList`). Objects and standing pieces get a hash offset per asset and cell (`src/runtime/render/frames.ts#instanceOffset`, `src/runtime/render/frames.ts#hash32`). Do not expect two copies of one object to animate in step.
2. **New tile animations (seam 8).** `isStatic` (`src/runtime/render/chunk-plan.ts#isStatic`) is the only gate that keeps animated tiles out of the chunk bakes (`src/runtime/render/chunk-plan.ts#chunkedList`). Any new per-tile animation must extend it, or it freezes inside the chunk.
3. **One clock (seam 13).** The driver draws with `o.clock.now()` and `o.clock.stepMs` (`src/runtime/host/raf-driver.ts#createDriver`). Pass the same time to `link.scene(world, { tMs, stepMs })` (`src/runtime/scene/world-scene.ts#SceneClock`, `src/runtime/scene/world-scene.ts#SceneLink`). A different time desyncs effects from motion.
4. **Draw cut (seam 27).** The 300-piece cut (`FX_BUDGET.frame`, `src/runtime/render/fx-particles.ts#FX_BUDGET`) applies to each draw-list build, not to a whole frame. Chunked base passes count separately.
5. **Unique unit ids (seam 35).** The effect actor index keeps the first unit with a given id (`src/runtime/scene/world-scene.ts#createSceneLink`). Duplicate ids are not legal. With duplicates, the second unit gets no effects.
6. **Effects are values (seam 37).** The effects cache keys on the identity of `world.effects` and its objects (`src/runtime/scene/world-scene.ts#SceneWorld`, `src/runtime/scene/world-scene.ts#createSceneLink`). To change an effect, replace both the array and the object. Pushing into the same array, or editing an object in place, is not seen.
7. **Light walls (step P1).** Pass `lightWalls: wallsFrom(grid)` in the light world (`Blockers.lightWalls`, `src/runtime/render/visibility.ts#Blockers`; `src/runtime/render/visibility.ts#wallsFrom`), so thin walls (door frames, fences) stop light like the movement walls do. A wall bit on either side of an edge stops light, on all four sides. Without `lightWalls`, light goes through edge walls, as before P1.

## Frame timing
8. **p95 (P-34b-2).** p95 means nearest rank: sort the n frame times ascending and take index `ceil(0.95 × n) − 1`. The lite switch uses exactly this (`src/runtime/host/raf-driver.ts#LITE`). The phone page reads `s[floor(n × q)]` (`tools/device-page/page.ts#samples`), one rank higher when 0.95 × n is a whole number (slightly stricter; tools only). Read the device-run budgets with this rule (the device-run template moved to the private repo; `docs/qa/device-runs/TEMPLATE.md` is its stub).

## Doors: how each entry point refuses (QA row 16)
No hostile value causes an uncaught raw throw at `submit` or `after`. The four doors refuse in four different shapes, kept as they are:

| Door | Refusal shape | Line |
|---|---|---|
| `submit(world, action)` | a notice (`logFull`, `timeLimit`, `actionRefused`, `unlockFailed`); no log entry, no throw | `src/sim/actions.ts#submit` |
| `clock.after(ms, cb)` | `RangeError` through `onError`, plus an inert timer `{ id: 0, dueMs: -1 }` | `src/core/clock/clock.ts#after` |
| `log.append` / `restore` | a named throw (`append: log full`, `append: not an action`, `restore: snapshot …`) | `src/core/log/log.ts#append`; `src/sim/run.ts#restore` |
| `loadSave` | a result code (`SaveRefusal`) or a named `load: …` throw | `src/sim/run.ts#loadSave` |

Hosts catch around `append`, `restore` and `loadSave`. They read notices after `submit` and listen on `onError` for the clock.

## Restore and log: known limits (not coded in P1)
9. **A getter in an action runs during `submit`.** `submit` copies the action first (`src/sim/actions.ts#plainCopy`). A getter can step the clock during that copy, and the entry is then logged at the later tick. A getter can also call `submit` again, and both entries are logged. (QA probes "S7 re-entrant: getter steps clock" and "S7 re-entrant: getter submits again".) Hosts pass plain data only. Actions from a network or a file go through `JSON.parse` first.
10. **Lying log entries (row 14).** `restore` reads `log.entries()` once, caps its length and checks each entry, refusing a bad log as `restore: the log is not plain data` (`src/sim/run.ts#restore`). The copy is shallow. An entry whose `tick` or `action` getters return a different value on each read is not deep-copied. Pass a log made by `createLog` or `parseLog`, never a hand-built object.
11. **Oversized actions cost heap first (QA P1 N1).** `plainCopy` runs before the effects cap (`src/sim/actions.ts#plainCopy`, then `readAction`; the cap is `src/core/log/log.ts#tooLong`, refused as `src/sim/actions.ts#actionRefused`). A 1e6-effect action costs about 93 MB of temporary heap before it is refused. Cap input size at the host edge (text length or message size).

## State table
12. **END_TURN in actMenu (Modes; doc only).** `END_TURN` is accepted only from `idle` and `unitSelected` (`src/state/tactics.flow.table.ts#END_TURN`). In `actMenu` (after a move, `src/state/tactics.input.table.ts#MOVE_DONE`) no row takes it. The host finishes the action first (`src/state/tactics.input.table.ts#CHOOSE_ACTION` or `src/state/tactics.input.table.ts#WAIT`) or sends `UNDO_MOVE` (`src/state/tactics.input.table.ts#UNDO_MOVE`). `FUSE_EXPIRE` still ends the side from `actMenu` (`src/state/tactics.flow.table.ts#FUSE_EXPIRE`).

## Match → picture recipe
`src/sim` and the scene link never import each other (`.dependency-cruiser.cjs#nothing-imports-sim`). `SceneUnit` (`src/runtime/scene/world-scene.ts#SceneUnit`) is its own shape. The host joins them in one function:

```ts
sceneFromMatch(snap: plain SimSnapshot data, art: MatchAssets) -> SceneWorld
// MatchAssets = the map's picture (cols, rows, tileW, tileH, mapSeed, layers, assets) + sprites: unitId -> asset id
```

- Take the snapshot as plain data: a `JSON.parse` of a save, a network message, or `snapshot(world)`.
- Map each unit to a `SceneUnit`: id, sprite from its `unitId`, `at`, `offset`, `facing` (the same N/E/S/W), `alive`.
- The action is `move` while `offset` is set, else `idle`. Skip units with no sprite.
- Take turn phases from the save itself, not from a replay: a replayed snapshot's phases can differ from the saved ones.
- Then `link.scene(world, clock)` and `buildDrawList` (or the driver), on one clock (rule 3).

`tools/host-example/match-picture.ts` is a working copy. It plays a `stage-fixed` match, keeps only the log, replays it fresh, snapshots, copies as JSON and draws the last frame. Run `node tools/host-example/match-picture.ts`; it prints `stage-fixed replay to tick 460: 6 units, 6 drawn standing, 60 draw commands`. It is tools only (src never imports it). `tsconfig.json` includes it, so tsc and lint cover it. The real link is `sceneFromMatch` in `src/runtime/scene/match-link.ts`.

## Playing ability effects
13. **Read the saved effect.** `readEffect` (`src/project/read/effect.ts`) turns a `behaviour-setup` v3 file with `behaviourId: "effect"` into `{id, rev, values}`. A `source:"default"` knob is copied only when that key is own on the host `defaults`; otherwise the runtime default stands (`DOC.connect` is 0.92).
14. **Cue, cast, hit.** `cueFromEntry(entry, stepMs, refOf)` reads the action (`refOf` is given the action, so one `effects` entry wins and `via.ref` never does). `createCastFx({sheetOf, values})` compiles each `ref@rev` once. Put `effects(nowMs)` on `world.effects` (replace the array only when the list changes, seam 37). `fx:hit` fires at `toTick(castMs + hitOffsetMs, stepMs)`. The sim does not wait.
15. **Misses.** `node tools/host-example/match-fx.ts` prints `match-fx: 3 cues, 2 live at 50ms, 2 hits, notes: unknownRef missing`. A missing ref is `unknownRef`. `"none"` adds no note and no picture.
````

### `docs/qa/handback-checklist.md` (edited)

The exact diff is `git diff -U1 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1 5b8ba3f52e78f51f8917746fece4a5dc8e757cee -- docs/qa/handback-checklist.md` (3 insertions, 3 deletions). The diff itself is not copied here: one removed line named a box path, and another removed cite named a file that is not kept in this repo. The three added lines are repo-relative and are listed below. The whole file is git blob `c3ba3a8c499852e6f2de028ee65f30ebdc52f9a3` (92 lines, sha256 `57d8c44db19655123b67609b8cba911f1fc9f66b643aed18f27995582fcdb12d`) and is not repeated, because older unchanged lines in it still name box paths.

Added lines:

```diff
+Applies to every step kit in `handoff/steps/`. Based on Grok Build's workflow answer (not kept in this repo); must be re-checked against BUILD_GUIDE.md, STATES.md and the step template once the Architect finishes them (see §5).
+| G7 | Step size cap | `sh scripts/step-size.sh <base>`, or `git diff --numstat <base>..HEAD -- . ':!handback/' ':!package-lock.json'` (changed lines per step = insertions + deletions; a binary file such as a PNG counts 0; shipped tests copied in count; generated files, test fixtures and the hash-pinned verbatim `core-types.ts` excluded) | 150–400 changed lines is normal and every file is within its cap (proto + 4, listed in the step's Files section, or the step's stated re-base). 400–500 = accept only with a written reason in Decisions; > 500 = REJECT (split the step). Over a file cap = must-fix (never trim a test to fit); under 150 = flag. *(BUILD_GUIDE §7 guide-3 eb3ccab0, CN-016)* |
+2. Every step file has all six sections (Goal / Files / Interfaces quoted exactly / Tests / Do not touch / Acceptance). Each one is 150–400 changed lines (numstat; 400–500 needs a written reason in Decisions, over 500 is rejected), with each file's cap (proto + 4) listed in its Files section; its tests are named and runnable, and its acceptance lines are testable (no "works well").
```

### `handoff/HAND-BACK.md` (edited)

The exact diff from `65fa47ad` to `5b8ba3f5` (1 insertion, 1 deletion), then the whole file at `5b8ba3f5` (71 lines, git blob `34161caee170aee85ed70601c4be7542aff334a1`, sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).

```diff
diff --git a/handoff/HAND-BACK.md b/handoff/HAND-BACK.md
index 9337148..34161ca 100644
--- a/handoff/HAND-BACK.md
+++ b/handoff/HAND-BACK.md
@@ -60,3 +60,3 @@ npm test: <pass>/<fail>/<skipped>/<todo>    typecheck: exit <n>    lint: exit <n
 - **No silent defaults:** every value the step didn't give (a constant, a size, an ordering, a tie-break) is named with its value and reason.
-- **Bounds and size (BUILD_GUIDE law 13, §7):** state each runtime cache or memo's bound (nothing retained grows with frames or edits); a step over 400 changed lines gives its reason here (over 500 is rejected).
+- **Bounds and size (BUILD_GUIDE law 13, §7):** state each runtime cache or memo's bound (nothing retained grows with frames or edits); changed lines per step are counted by numstat (`sh scripts/step-size.sh`; a PNG counts 0): 150–400 is normal, 400–500 needs its reason here, over 500 is rejected; each file stays within its cap (proto + 4) in the step's Files section.
 - A decision may not override BUILD_GUIDE, a quoted interface or Do-not-touch. If one of those is wrong, stop and say so; the Architect issues a Change Notice.
```

````markdown
# HAND-BACK.md — what Grok Build returns after every step

Guide version guide-3 (2026-11-13, CN-016). Matches QA & Build Guard's `docs/qa/handback-checklist.md` §0–§2. A hand-back missing any of items 1–4 or 8 below is **REJECT (incomplete)** without review.

## Where
- **Repo:** https://github.com/G-TileEngine/tileengine (visibility is the CEO's call). Never push to `main`.
- **Branch:** `step/<step-id>-r<N>-chatA` — `<step-id>` is the step file's id (e.g. `step-ed-e6-designer-page`), `r1` for the first hand-back, `r2`, `r3`… for the rework round after a REJECT. One builder chat (ChatA) per step, one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). **Delivery (CN-028, from ED-E6):** commit the hand-back on the branch as its last commit and push that branch only, once, with the builder token through a one-shot credential helper: `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/<step-id>-r<N>-chatA` (keep the single quotes so the token is read only when git asks; it never appears on the command line). Never push to `main` or any other branch or tag, never force-push, never delete a branch, and never open, merge or close a PR. Chief Of Staff opens the PR to `main` from the branch. The Architect merges after ACCEPT and tags `accepted/<step-id>`.
- **Token (CN-028, token issued 2026-11-17):** The CEO gives the builder chat the token in chat, once, at the start of the step. The builder keeps it as `GH_BUILDER_TOKEN`, set with `export GH_BUILDER_TOKEN=...` in the shell that runs git (without `export` the credential helper sees nothing; never write a real value), and never prints, echoes, logs or commits it, and never stores it in `.git/config` or a saved remote. Push once, through a one-shot credential helper: `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/<step-id>-r<N>-chatA` (keep the single quotes so the token is read only when git asks; it never appears on the command line) (e.g. `step/step-ed-e6-designer-page-r1-chatA`). Commits stay authored and committed as `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Only `step/**` branches are pushed: never `main`, never a tag, never a force-push (the rulesets block all three). If the token ever appears in output, the builder says so and the CEO revokes and reissues it. Never write the builder account's numeric id, and never write a token value anywhere (files, messages, logs).
- **Hand-back location (decided on purpose, CEO via CoS 2026-11-09):** in the repo, on that branch, at `handback/<step-id>/r<N>/`, committed as the branch's **last** commit. Never edit an earlier `rN` folder.
- **Base commit:** every step file states it. The diff is always `<base>..<head>`. For `step-00` the base is `main` @ the commit Chief Of Staff pushes with the kit (today `main` holds only `README.md`). For later steps it is `main`'s SHA after the previous step was accepted (the merge of its PR, tagged `accepted/<previous step-id>`), written in the step file as `<base: main's SHA after <previous step-id> was accepted>` until the Architect fills in the hash at publish.

## What (files in `handback/<step-id>/r<N>/`)
| # | File | Content | QA input |
|---|---|---|---|
| 1 | `HANDBACK.md` | Step id + step file path, revision `rN`, base commit, head commit (the commit **before** the hand-back commit), branch, PR link | §0.1 |
| 2 | `changed-files.txt` | `git diff --name-status <base>..<head> -- . ':!handback'` (A/M/D/R) | §0.2 |
| 3 | `test-output.txt` | raw `npm test` output, unedited | §0.3 |
| 3 | `typecheck-output.txt` | raw `npm run typecheck` output | §0.3 |
| 3b | `checks-output.txt` | raw `npm run lint`, `npm run deps`, `npm run check:state`, `npm run check:law` output | G3, G8 |
| 4 | `HANDBACK.md` § Decisions & deviations | 5–10 plain lines (rules below) | §0.4, G9 |
| 5 | `HANDBACK.md` § Next step (optional) | a proposal, never a change | §0.5 |
| 6 | `stat.txt` | `git diff --stat <base>..<head> -- . ':!package-lock.json' ':!handback'` | G7 |
| 7 | `HANDBACK.md` § Shipped tests | `sha256sum` of every shipped test file as it sits in `tests/`; each must equal the sha256 in the step file (BUILD_GUIDE §8) | G1 |
| 8 | `HANDBACK.md` § Helpers & self-review | **Required** (CEO 2026-11-14, BUILD_GUIDE §0): one line per helper agent used (what it was asked to review or test, and what it found or changed), then your self-review against every Acceptance line and the QA checklist, each marked done | §0.6 |
The pushed branch is the patch: QA clones `step/<step-id>-r<N>-chatA` for the clean checkout (§1) and reviews `<base>..<head>`. No `diff.patch` is needed. Your hand-back message quotes the branch name, the full 40-character tip sha, its tree, the Base sha, the test counts (`pass N fail 0`, with the floor from the step doc) and any smoke the step doc requires. The PR line in HANDBACK.md reads `PR: opened by Chief Of Staff from the branch` (never a guessed PR state).

## `HANDBACK.md` shape
```
# Hand-back <step-id> r<N>
Step file: <path of the step file answered>
Base commit: <hash>     Head commit: <hash>     Tree: <hash>     Branch: step/<step-id>-r<N>-chatA     PR: opened by Chief Of Staff from the branch
Node: <node -v>     npm: <npm -v>     rg: <rg --version first line>

## Changed files
<same as changed-files.txt>

## Green
npm test: <pass>/<fail>/<skipped>/<todo>    typecheck: exit <n>    lint: exit <n>    deps: exit <n>    check:state: exit <n>    check:law: exit <n>

## Smoke (when the step doc requires one, e.g. E6's browser smoke)
<each line the step doc's Acceptance asks for, quoted from the run>

## Shipped tests (sha256, unchanged)
<sha256sum output for each shipped file, at its tests/ path>

## Helpers & self-review (required)
- Helper <n>: <what it reviewed or tested> → <what it found or changed>
- Self-review: Acceptance <each line: done / fixed>; QA checklist G1–G10 <done / fixed>

## Decisions & deviations (5–10 lines)
- ...

## Next step (optional proposal)
- ...
```

## Decisions & deviations rules (QA G9)
- 5–10 lines, plain words.
- List **every** deviation from the step file: an extra file (named and justified), a changed signature, a skipped test, a new dependency (name, exact version, why — only those BUILD_GUIDE §6 allows), a default you chose.
- **No silent defaults:** every value the step didn't give (a constant, a size, an ordering, a tie-break) is named with its value and reason.
- **Bounds and size (BUILD_GUIDE law 13, §7):** state each runtime cache or memo's bound (nothing retained grows with frames or edits); changed lines per step are counted by numstat (`sh scripts/step-size.sh`; a PNG counts 0): 150–400 is normal, 400–500 needs its reason here, over 500 is rejected; each file stays within its cap (proto + 4) in the step's Files section.
- A decision may not override BUILD_GUIDE, a quoted interface or Do-not-touch. If one of those is wrong, stop and say so; the Architect issues a Change Notice.
- The note must match the diff exactly.
- A shipped test is never a deviation you may choose: copy it unchanged. If one looks wrong, stop and say so; a weakened, renamed or deleted shipped test is a REJECT, and a failing shipped test is a must-fix.

## Outcomes and rework
- **ACCEPT** (QA writes `docs/qa/step-<NN>-review.md`; one QA review of the one build, no A/B) → RaiKynn accepts via Chief Of Staff → the PR is merged. No tags: the merge commit on `main` is the record and the next step's base.
- **ACCEPT WITH NOTES** → same, and the notes go into the next step's brief. The step is not reopened.
- **REJECT** → QA's report lists each failure (file:line, command, expected vs actual, smallest fix). Fix it in the **same step** (the rework round): branch `step/<step-id>-r<N+1>-chatA` from the `r<N>` head, hand back in `handback/<step-id>/r<N+1>/`, and push the new branch (Chief Of Staff opens the new PR and closes the old one; the old branch is left alone). Touch only the failed items. Base commit stays the same.
- **CHANGE NOTICE REQUIRED** → stop. The Architect issues a Change Notice; you re-run the step against it ("refactor, do not patch").
- Three REJECTs on one step → escalated to Chief Of Staff; the step is split or re-specified.
````

### `scripts/doc-cites.ts` (new)

The whole file at `5b8ba3f5` (30 lines, git blob `18ff1e426183c20fd2edd4b8e5e61dca14ccc29e`, sha256 `2bd31817db9d9b83f86b94681880f9b7e63699143c5ec7d41a2b66d28f017e95`).

```ts
/** Doc cites (BUILD_GUIDE §8): in the living docs, every backticked repo path exists, every `path#symbol` names text that is in that file, and no cite is a line number (lines drift; cite path#symbol). */
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
export const DOCS = ["BUILD_GUIDE.md", "docs/host-guide.md", "docs/qa/handback-checklist.md"] as const;
const REPO = /^(?:(?:src|tests|tools|scripts|docs|handoff|data|fixtures|behaviour-library)\/|(?:BUILD_GUIDE\.md|package\.json|tsconfig\.json|eslint\.config\.mjs|\.dependency-cruiser\.cjs)(?=$|[#:]))/;
const SHAPE = /[<>*]|\.\.\./;
const LINE_CITE = /^[^\s`]+\.\w+:\d/;
const LINE_WORD = /\bL\d+\b/;
const pathOf = (cite: string): string => String(cite.split("#")[0]);
/** The symbol must stand as a whole word in the file (`#after` does not match `afterAll`). */
export const hasSymbol = (text: string, symbol: string): boolean => new RegExp(`(?<![\\w$-])${symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$-])`).test(text);
/** Repo paths a doc names before they exist, each with its reason. */
export const NOT_YET: Readonly<Record<string, string>> = {
  "src/net/": "law 8: the network home, not built yet",
  "src/platform/": "law 8: the storage home, not built yet",
  "src/core/path": "MODES-v2 hook: a future path module that must not be precluded",
  "tests/runtime/host/x.test.ts": "§8: an example of a shipped test's repo path",
  "handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts": "§8: an example of a shipped test's kit path",
};
export function citeProblems(doc: string, text: string, root: string): string[] {
  const lines = text.split("\n").flatMap((line, i) => (LINE_WORD.test(line) ? [`${doc}:${i + 1}: a line-number cite (L…); cite path#symbol`] : []));
  const ticks = [...text.matchAll(/`([^`\n]+)`/g)].map((m) => String(m[1]));
  const cites = ticks.filter((t) => REPO.test(t) && !SHAPE.test(t));
  const numbered = cites.filter((t) => LINE_CITE.test(t)).map((t) => `${doc}: \`${t}\` cites a line number; cite path#symbol`);
  const paths = cites.filter((t) => !LINE_CITE.test(t) && !(pathOf(t) in NOT_YET));
  const missing = paths.filter((t) => !existsSync(join(root, pathOf(t)))).map((t) => `${doc}: \`${t}\` is not in the repo`);
  const symbols = paths.filter((t) => t.includes("#") && existsSync(join(root, pathOf(t))));
  const unfound = symbols.filter((t) => !statSync(join(root, pathOf(t))).isFile() || !hasSymbol(readFileSync(join(root, pathOf(t)), "utf8"), t.slice(t.indexOf("#") + 1))).map((t) => `${doc}: \`${t}\` names a symbol that is not in that file`);
  return [...lines, ...numbered, ...missing, ...unfound];
}
```

### `scripts/step-size.sh` (new)

The whole file at `5b8ba3f5` (24 lines, git blob `0b2f90a66b017cea88ed5b4b70abe19c32f6a68c`, sha256 `b8bdc89fd5949d237cb40bfc30a639d3763d42d2b64f0bb9b75e92c38ef15bf6`).

```sh
#!/bin/sh
# Step size (BUILD_GUIDE §7): changed lines (insertions + deletions, numstat) against the merge-base with origin/main, else main, or a base you give.
# handback/ and package-lock.json are not counted; a binary file (a PNG) counts 0; untracked files count every line (binary 0).
# Usage: sh scripts/step-size.sh [base]   Exit 0 up to 500 lines, 1 over 500, 2 with no base.
base=${1:-$(git merge-base origin/main HEAD 2>/dev/null || git merge-base main HEAD 2>/dev/null)}
[ -n "$base" ] || { echo "step-size: no origin/main or main to measure from; give a base" >&2; exit 2; }
git rev-parse -q --verify "$base^{commit}" >/dev/null || { echo "step-size: $base is not a commit" >&2; exit 2; }
tracked=$(git diff --numstat "$base" -- . ':!handback/**' ':!package-lock.json' | awk '$1 != "-" { a += $1; d += $2 } END { print a + 0, d + 0 }')
new=0
for f in $(git ls-files --others --exclude-standard -- . ':!handback/**' ':!package-lock.json'); do
  if grep -Iq . "$f"; then
    new=$((new + $(wc -l < "$f")))
  fi
done
a=$(( ${tracked% *} + new ))
d=${tracked#* }
n=$((a + d))
if [ "$n" -gt 500 ]; then verdict="over 500: rejected (split the step)"
elif [ "$n" -gt 400 ]; then verdict="400-500: needs a written reason in Decisions"
elif [ "$n" -ge 150 ]; then verdict="150-400: normal"
else verdict="under 150: below the normal band"
fi
echo "step-size: $n changed lines (+$a -$d) against $(echo "$base" | cut -c1-8): $verdict"
[ "$n" -le 500 ]
```

### `tests/FLOOR` (edited)

The exact diff from `65fa47ad` to `5b8ba3f5`:

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 2d14433..7ae5be6 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1326
+1329
```

The whole file at `5b8ba3f5` (1 lines, git blob `7ae5be655b03340e828bf743089adccad5f4e8f3`, sha256 `b79ba45cc3397d11b0995cb8ec0be2c8a58a22185b33d0bce897aa7fc59c18a0`).

```
1329
```

### `tests/docs-cites.test.ts` (new)

The whole file at `5b8ba3f5` (25 lines, git blob `2c0b74325cf69a56dcae64a8fc418687416f42d3`, sha256 `23340d975a6c895479c1617c6863d4681af923111749c97cf87a60f8bb98a2c3`).

```ts
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { citeProblems, DOCS, hasSymbol, NOT_YET } from "../scripts/doc-cites.ts";

test("doc cites: every repo path in BUILD_GUIDE.md, the host guide and the QA checklist exists, each path#symbol is in its file, and no cite is a line number", () => {
  assert.deepEqual(DOCS, ["BUILD_GUIDE.md", "docs/host-guide.md", "docs/qa/handback-checklist.md"]);
  assert.deepEqual(DOCS.flatMap((doc) => citeProblems(doc, readFileSync(doc, "utf8"), ".")), []);
});

test("doc cites: a missing path, a missing symbol, a file:line cite and an L-number are each named; shapes, outside names and NOT_YET pass", () => {
  const root = mkdtempSync(join(tmpdir(), "cites-"));
  try {
    mkdirSync(join(root, "src"));
    writeFileSync(join(root, "src/a.ts"), "export const alpha = 1;\n");
    const text = ["`src/a.ts#alpha` `src/a.ts` `src/<layer>/` `src/**` `world-scene.ts:12` `chess/x.ts` `src/net/`", "`src/b.ts` `src/a.ts#beta` `src/a.ts:3` `src/` (`needsDraw` L3–10)"].join("\n");
    assert.deepEqual(citeProblems("d.md", text, root), ["d.md:2: a line-number cite (L…); cite path#symbol", "d.md: `src/a.ts:3` cites a line number; cite path#symbol", "d.md: `src/b.ts` is not in the repo", "d.md: `src/a.ts#beta` names a symbol that is not in that file"]);
    assert.deepEqual([hasSymbol("after(ms)", "after"), hasSymbol("afterAll()", "after"), hasSymbol("x-after", "after"), hasSymbol("a.b(", "a.b")], [true, false, false, true]);
    assert.deepEqual(Object.keys(NOT_YET), ["src/net/", "src/platform/", "src/core/path", "tests/runtime/host/x.test.ts", "handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts"]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
```

### `tests/step-size.test.ts` (new)

The whole file at `5b8ba3f5` (43 lines, git blob `2d6302d7d82ab118684dc48e944b4b7d7628aa7a`, sha256 `cafc25593612a7a9d7103bdecc94ed92b007c26890ca5d7ec76d6afe0b84acef`).

```ts
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const SCRIPT = join(process.cwd(), "scripts/step-size.sh");
const git = (cwd: string, ...args: string[]): string => spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", ...args], { cwd, encoding: "utf8" }).stdout.trim();
const lines = (n: number, tag: string): string => Array.from({ length: n }, (_, i) => `${tag} ${i}\n`).join("");
const size = (cwd: string, base?: string): { status: number | null; out: string } => {
  const r = spawnSync("sh", base === undefined ? [SCRIPT] : [SCRIPT, base], { cwd, encoding: "utf8" });
  return { status: r.status, out: (r.stdout + r.stderr).trim() };
};

test("step size: numstat against the base, PNGs (tracked or new), handback/ and the lockfile count 0, untracked files count, and the 150/400/500 verdicts", () => {
  const repo = mkdtempSync(join(tmpdir(), "size-"));
  try {
    git(repo, "init", "-q", "-b", "trunk");
    writeFileSync(join(repo, "a.txt"), lines(10, "old"));
    writeFileSync(join(repo, "q.png"), Buffer.from([137, 80, 78, 71, 0, 1]));
    git(repo, "add", ".");
    git(repo, "commit", "-q", "-m", "base");
    const base = git(repo, "rev-parse", "HEAD");
    writeFileSync(join(repo, "a.txt"), lines(5, "old") + lines(100, "new"));
    mkdirSync(join(repo, "handback"));
    writeFileSync(join(repo, "handback/h.md"), lines(900, "h"));
    writeFileSync(join(repo, "package-lock.json"), lines(900, "k"));
    writeFileSync(join(repo, "p.png"), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13]));
    writeFileSync(join(repo, "q.png"), Buffer.from([137, 80, 78, 71, 0, 2, 0, 3]));
    assert.deepEqual(size(repo, base), { status: 0, out: `step-size: 105 changed lines (+100 -5) against ${base.slice(0, 8)}: under 150: below the normal band` });
    writeFileSync(join(repo, "b.txt"), lines(100, "b"));
    assert.match(size(repo, base).out, /: 205 changed lines \(\+200 -5\) .*: 150-400: normal$/);
    writeFileSync(join(repo, "b.txt"), lines(300, "b"));
    assert.match(size(repo, base).out, /: 405 changed lines .*: 400-500: needs a written reason in Decisions$/);
    writeFileSync(join(repo, "b.txt"), lines(396, "b"));
    assert.deepEqual(size(repo, base).status, 1);
    assert.match(size(repo, base).out, /: 501 changed lines .*: over 500: rejected \(split the step\)$/);
    assert.deepEqual(size(repo), { status: 2, out: "step-size: no origin/main or main to measure from; give a base" });
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});
```
