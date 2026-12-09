# step-g1-gates: gate hardening (check-law exit codes, no tools in src, derived debug-global audit, changed-lines Rule 8 and Law 12, test floor)

The rebuild record for the G1 gates step (`step-g1-gates`). It closes five holes in the gate so a broken check can never pass quietly: (1) `check:law` stops reading an `rg` error as "clean", and every law gate has a failing fixture; (2) dependency-cruiser rejects a `src/` import of `tools/` (`no-tools-in-src`); (3) the export audit finds debug globals by pattern instead of a hand list, and `release()` fails on an untagged one unless that line is the one exact statement named for that file in `RELEASE_HOOKS`; (4) a changed-lines check, `npm run check:diff`, enforces Rule 8 and law 12's `??` rule; (5) a bump-only test floor file, `tests/FLOOR`, plus `npm run check:floor`, which fails on a pass count under the floor and on skipped, todo and `.only` tests. `npm run green` now runs `check:floor` in place of `npm test`, then typecheck, lint, deps, check:state, check:law and **check:diff**. No game rule, no `src/` change, nothing stored, no format change. Nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **399** lines of 399 (the trial was 399; G1's limit is the caps' sum, 399; size rule: 150–400 normal).

Guide: `docs/maker/steps/step-g1-gates.md` r2 (EA kit r2, 2026-12-09; r1 must-fix M1: `RELEASE_HOOKS` exempted a whole hooked file, and r2 scopes it to one exact statement; sha256 `4625b6247c9fd09928c033734058bb2809249f1193c964ba30857298c049368f`, 475 lines, blob `b4f08856f70a00d80d8a13474c14f1cdeb4919a5`), on the kit-push `90a64514` and unchanged on the branch, at the merge and on main `4298d59b`. It is byte-identical to the locked r2 kit's guide.

Kit: `handoff/steps/tests/step-g1-gates/` (7 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `52bf610386d3734e544ae94848c9508c005f8f034a452eda4970aea20ec5809e`, 7 lines, blob `4fcc5500e07c2fc87b296e1ac8890017b43aacab`, 7/7: `handback-paths.py`, `plants-g1.py`, and the five shipped tests). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-g1.py` sha256 `1310c110ec91adac3cc08da3911471ed8262ac4cb24dbe215be680a328d018ac`, 60 lines, blob `03e3b373d5fb8922757876566087e334225b7600`, 38 plants.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `90a64514f885c3bfce19dd7071dd9bb60a75f9d9` (9 Dec 13:42:50, tree `71380081d0dbc35f6588609ace9c35b99746ab26`), the kit-push `docs(handoff): step G1 gates kit r2 + QA kit reviews`: the r2 guide, the kit folder (7 files plus `SHA256SUMS`), QA's G1 kit r1 review and r2 recheck, and QA's G2 docs kit r1 review, docs and handoff only (12 paths, +888), on `d71290de66c56fd6a1111bb8a6b520df73f21237` (9 Dec 13:04:10, tree `2a2cb334ed150843eb7016e2286dbe79a87a26fa`; `docs(rebuild): step F3c-T2 record + README row 61`). Product (`src/`, `tests/`, `tools/`, `scripts/`, `data/`, `fixtures/`, `package.json`, `BUILD_GUIDE.md`, `.dependency-cruiser.cjs`) is identical on `d71290de` and `90a64514`; the kit-push is code-equal to `d71290de`. The r2 guide and paste name `d71290de` as the trial base and say to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `d71290de` with `git am`, not on GitHub. Trial commit `c7bfda2726c5a736351060395e933842ef483ced` (not on origin), tree `373be396c5dd91789a2d23a1f740421f87f790c5`, recoverable by `git am` of `g1-trial.patch` (sha256 `8f030847780988574f3a58213c34d9a6a3cabca89a41ff97ac2ff97fdbb39e6f`) on `d71290de`. That `git am` gives tree `373be396`, not necessarily commit `c7bfda27`, because the committer date differs; the tree is what matches. The numstat file `numstat-g1.tsv` has sha256 `afc6a6a1a9c79ccefc134393cc616a499ddc5aa5a777ea22b2a47485758f8a4f`. Counted 399 (+381 −18) of 399. QA applied the same patch and got tree `373be396`. The 15 Files-list blobs on the code head equal the trial tree |
| Paste | The EA paste for the lock (sha256 `602b1e3cae1c43f8976edecfe95585cab09df2eeb5851ae6603b9ebf8b9c63c4`, 12 lines, citing guide `4625b624…`; its first line is the token placeholder only; not pushed). It names `d71290de` as "main at" and says to branch from the kit-push commit, which is code-equal to `d71290de`. It names the branch `step/step-g1-gates-r1-chatA` and the floor 1314 + 12 = 1326 |
| Guide | `docs/maker/steps/step-g1-gates.md` r2, sha256 `4625b6247c9fd09928c033734058bb2809249f1193c964ba30857298c049368f`, 475 lines, blob `b4f08856f70a00d80d8a13474c14f1cdeb4919a5`, byte-identical to the locked r2 kit's guide. Unchanged from the kit-push to the merge and on main `4298d59b` |
| Kit | `handoff/steps/tests/step-g1-gates/`, 7 files plus `SHA256SUMS`, `SHA256SUMS` sha256 `52bf610386d3734e544ae94848c9508c005f8f034a452eda4970aea20ec5809e`, 7/7, on the kit-push (byte-identical to the lock; unchanged at the merge). `plants-g1.py` sha256 `1310c110ec91adac3cc08da3911471ed8262ac4cb24dbe215be680a328d018ac`, 60 lines, blob `03e3b373d5fb8922757876566087e334225b7600`, 38 plants |
| Kit reviews | QA's kit r1 review `docs/qa/step-g1-gates-kit-r1-review.md` (sha256 `2d7ec44dcd2f89a581c6ac42a138fadfdacd59aacdc7dd97832f1867cdea7567`, 24 lines, blob `588502b02fa9fdd7000bc3b533d0609626db5c2b`): **FIXES** (one must-fix, M1: `RELEASE_HOOKS` exempted a whole file from the debug-global check). QA's kit r2 recheck `docs/qa/step-g1-gates-kit-r2-recheck.md` (sha256 `22971248eeefca06061b0a1c5f4e889fd910b4e124ca823a9cfce1edc66d162b`, 18 lines, blob `5e9b196f4eee5ac9284d3da045ccd78d92a0758c`): **OK TO SEND**. M1 fixed: `RELEASE_HOOKS` holds one exact statement, whitespace-normalised, for `tools/f3c-trial/page.ts`. Both are on the kit-push, in PR #142 and on main `4298d59b`, unchanged. The same kit-push also added QA's G2 docs kit r1 review `docs/qa/step-g2-docs-kit-r1-review.md` (sha256 `2cb510fda856af2e2a87353a9afa99e30b6e5667cdc4d55e1beb433ccb682512`, 14 lines), which is not a G1 review |
| Branch r1 | `step/step-g1-gates-r1-chatA` from `90a64514`. Code head `fbf08fa5bb168068f294d88ddf9109da77d912df` (9 Dec 14:00:37, tree `dada4bf44ccf911c679fb0a2fd938364a3778a7a`, subject `feat(maker): step G1 gates`), tip `f7c7764e47d7de787a5daf68ab4d8b61fb7ff729` (9 Dec 14:14:59, tree `38dba6414503f2e72417105aa942ded09b7f70c3`, subject `docs(handback): step G1 gates r1`, hand-back only: `HANDBACK.md` sha256 `a4a21224f5c0b20269d59c42bdaa5fa82441ecef4e4e481006fdd2e218a085a4`, 249 lines, blob `9890304b97636c3a2f7e3e14ba5b43726a0c0020`, plus `changed-files.txt` and `stat.txt`; no shots). Two commits only, G-TileEngine noreply on both. Counted **399** lines (trial 399, limit 399). Built in ChatA. **No drift from the r2 trial:** all 15 Files-list blobs are byte-identical to the trial tree `373be396`. The only tree difference between the code head and a trial-patched `d71290de` is the 12 docs/handoff kit-push paths that `90a64514` added on top of `d71290de` |
| QA hand-back review | `docs/qa/step-g1-gates-handback-r1-review.md` (sha256 `d25b782189c2f61b29d96b6333eba90b5b43914191ed65035a60ba92aa549d32`, 19 lines, blob `bdb159150a867d40d92a5f3924c3bd5fd492d97d`), pushed in `867c445b`. Verdict **OK TO MERGE**, no must-fixes, no rework round. Base main `90a64514`. Tip `f7c7764e`, tip tree `38dba641`. Code commit `fbf08fa5`, code tree `dada4bf4`. QA's own runs: the kit r2 patch applied with `git am` on `d71290de` gives tree `373be396`, and every file it changes is byte-identical in `fbf08fa5`; between `90a64514` and `fbf08fa5` only the 15 listed paths change; the tip adds only `handback/step-g1-gates/r1/`; `tests/FLOOR` reads 1326; green at the tip 1326 pass / 0 fail, check:floor OK (1326/1326), check:diff 0 findings (base `90a64514`); plants-g1 38/38; all 25 smokes pass, s8c included; the `release()` code matches the probed kit r2 byte for byte. Notes, not blocking, QA accepted the drift: HANDBACK L12 still uses the same tip-sha wording as the earlier hand-backs; the builder did not run the F3c-T and F3c-T2 kit smokes, and Chief Of Staff ran them (T2 passes; the old F3c-T smoke fails the same way on base because it expects the page from before T2) |
| Merge first parent | `90a64514f885c3bfce19dd7071dd9bb60a75f9d9` (9 Dec 13:42:50, tree `71380081d0dbc35f6588609ace9c35b99746ab26`). This is ChatA's base; main had not moved before the merge |
| Merge | PR #142 (https://github.com/G-TileEngine/tileengine/pull/142, title `Step G1 gates (r1, chatA)`), merge commit `83461f6a28009405be046f2c560a2659694a90a0`, 9 Dec 14:47:40. Tree `38dba6414503f2e72417105aa942ded09b7f70c3` (the tree QA expected; equal to the tip tree). First parent `90a64514`, second parent `f7c7764e47d7de787a5daf68ab4d8b61fb7ff729` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #142: Step G1 gates (r1, chatA)`. Merge vs tip: empty diff. Against the first parent: 18 files changed, 661 insertions and 18 deletions (the 15 Files-list paths at 381 / 18, and the three hand-back text files) |
| Post-merge docs | `867c445ba29fb1e60fbd791bf4ec86180cecf4f9` (9 Dec 14:57:04, tree `2c491c450cb628631dbc8be4a6727d46c0050945`, parent `83461f6a`): `docs(qa): G1 handback r1 review + F3c-a kit r1 review`, adding `docs/qa/step-g1-gates-handback-r1-review.md` (sha256 `d25b7821…`) and `docs/qa/step-f3c-a-kit-r1-review.md`. Then `4298d59b81f49a699531f689c369a7182451389b` (9 Dec 15:01:23, tree `feec70f30a37c2dc222c0d7c7c074e3c3d153b23`, parent `867c445b`, current main): `docs(handoff): step F3c-a kit r2 + doc edits + QA r2 recheck`, docs and handoff only (the F3c-a guide, the plan and the T2 record edits, QA's F3c-a kit r2 recheck, and the F3c-a kit folder). Product is unchanged by both docs commits. QA postmerge **PASS**, doc `docs/qa/step-g1-gates-postmerge.md` (sha256 `bd6c264f3413ddf38a44d83019bcdbabccf9fdf5cd56942fdf51626b296dcaa4`, 18 lines), not yet on main: QA will push it together with this record. QA postmerge on merge `83461f6a`: tree `38dba641`, parents `90a64514` and `f7c7764e`, green 1326/0 with check:floor and check:diff included, smoke 0 failed. The pins check reported FAIL, expected: `package.json`, `.dependency-cruiser.cjs` and `scripts/check-law.sh` changed on purpose, and on main each is byte-identical to kit r2's trial tree `373be396`. Their new sha256 values on main are `d132e4a0…`, `6c714e09…` and `2f133fa9…`, which match Chief Of Staff's repinned values. QA accepted that pins result. This record and README row 62 come next, docs only |
| Tests | 1314 + 12 (the five shipped tests: `tests/check-diff.test.ts` 4, `tests/check-floor.test.ts` 3, `tests/gates.test.ts` +3, `tests/tools/debug-globals.test.ts` 2; the edited `tests/tools/play-stage-p19.test.ts` stays 3 tests) = **1326 pass / 0 fail**. `tests/FLOOR` is **1326**. Floors ahead: G2 at **1329** (main pass + 3) and F3c-a at **1333** (base pass + 7; F3c-a guide Ruling 11) |

## (b) Files

Counted: `git add -N . && git diff --numstat 90a64514 -- . ':!handback/**' ':!package-lock.json'` from the code head (or the merge, whose product tree equals the code head). Caps are from the guide's Files table. Every file is at its trial count and on its cap.

| File | A/M | + / − | trial / cap | Landed |
|---|---|---|---|---|
| `.dependency-cruiser.cjs` | M | 1 / 0 | 1 / 1 | yes. **1**, on cap (`no-tools-in-src`) |
| `BUILD_GUIDE.md` | M | 7 / 4 | 11 / 11 | yes. **11**, on cap (Rule 8 §7, the law 12 sentence, the §6 rows) |
| `package.json` | M | 3 / 1 | 4 / 4 | yes. **4**, on cap (`check:floor`, `check:diff`; green order) |
| `scripts/check-diff.ts` | A | 158 / 0 | 158 / 158 | yes. **158**, on cap (changed-lines Rule 8 and Law 12) |
| `scripts/check-floor.ts` | A | 36 / 0 | 36 / 36 | yes. **36**, on cap (one suite run, floor and marked tests) |
| `scripts/check-law.sh` | M | 9 / 8 | 17 / 17 | yes. **17**, on cap (rg status: 0 fail, 1 clean, other exit 2) |
| `tests/FLOOR` | A | 1 / 0 | 1 / 1 | yes. **1**, on cap (1326) |
| `tests/check-diff.test.ts` | A | 36 / 0 | 36 / 36 | yes. **36**, on cap (4 tests, verbatim from the kit) |
| `tests/check-floor.test.ts` | A | 26 / 0 | 26 / 26 | yes. **26**, on cap (3 tests, verbatim from the kit) |
| `tests/gates.test.ts` | M | 54 / 0 | 54 / 54 | yes. **54**, on cap (+3 tests, verbatim from the kit) |
| `tests/tools/debug-globals.test.ts` | A | 23 / 0 | 23 / 23 | yes. **23**, on cap (2 tests, verbatim from the kit) |
| `tests/tools/play-stage-p19.test.ts` | M | 2 / 1 | 3 / 3 | yes. **3**, on cap (verbatim from the kit) |
| `tools/apk/build.ts` | M | 4 / 2 | 6 / 6 | yes. **6**, on cap (`DEV_MARKS` plus `debugLines`) |
| `tools/export/debug-globals.ts` | A | 15 / 0 | 15 / 15 | yes. **15**, on cap (pattern detector and `RELEASE_HOOKS`) |
| `tools/play-stage/build.ts` | M | 6 / 2 | 8 / 8 | yes. **8**, on cap (`release()` and the re-exported tag) |
| **Total counted** | 15 Files-list paths (plus the hand-back files, not counted) | 381 / 18 | 399 (the caps' sum; 399 is the trial and the landed total) | **399** |

Counted **399 of 399**. The hand-back's own stat is 381 insertions and 18 deletions, which is the counted 399. The tip adds 3 paths under `handback/step-g1-gates/r1/`. They are excluded from the 399.

## (c) Key code and git commands

`check:law` reads `rg`'s exit status: 0 = hits (fail 1), 1 = clean, anything else prints `check:law: rg error in [name] on <dir>` and exits 2. `2>/dev/null` is gone. `.dependency-cruiser.cjs` adds `no-tools-in-src` (error, `^src` → `^tools`). `tools/export/debug-globals.ts` owns the derived detector and `RELEASE_HOOKS`, one entry, the exact f3c-trial statement. `release()` throws on any other untagged debug global in a hooked file. `scripts/check-diff.ts` checks added lines only: Rule 8 on src, tools, scripts and tests (not tests/fixtures), Law 12 `??` on src, tools and scripts. `scripts/check-floor.ts` runs the suite once and compares TAP pass to `tests/FLOOR` (1326), and fails if fail, cancelled, skipped or todo is not 0 or a test is marked only, skip or todo. Green order: check:floor, typecheck, lint, deps, check:state, check:law, check:diff.

Gate demos, as Chief Of Staff's read-only verify ran them on the code head (the builder's HANDBACK quotes the same results):

- A missing law root exits 2. `rg` prints its own error, then `check:law: rg error in [one-clock] on …`. No OK.
- A temporary `src/zz-probe.ts` importing `../tools/serve.ts` makes `npm run deps` exit 1: `error no-tools-in-src: src/zz-probe.ts → tools/serve.ts`.
- `release("a();\nwindow.__x = 1;", "tools/play-stage/page.ts")` throws naming `:2`. `release("window.__x = 1;\n", "tools/f3c-trial/page.ts")` and `release("Object.assign(window, { foo });\n", "tools/f3c-trial/page.ts")` throw naming `:1`. `release()` on the real f3c-trial page returns it unchanged. `node tools/f3c-trial/build.ts` exits 0.
- `node scripts/check-diff.ts 9bd9b5a^ 9bd9b5a` prints 13 rule-8 lines and 10 law-12 lines, `check:diff findings: 23`. `node scripts/check-diff.ts e35dbab^ e35dbab` prints the four law-12 lines (palette.ts:42, sprite.ts:73, :86, :90), findings 4.
- `node scripts/check-diff.ts origin/main` prints `check:diff findings: 0 (base origin/main 90a64514)`.
- An uncommitted two-statement line makes `npm run check:diff` exit 1.
- The floor raised by two (1328) plus a temporary test marked only (pass 1327) makes `npm run check:floor` exit 1 and names both problems.

From a worktree at the merge (or at `4298d59b`, whose `src/`, `tests/`, `tools/`, `scripts/` and this step's kit folder match the merge):

```
git diff --stat 90a64514f885c3bfce19dd7071dd9bb60a75f9d9 83461f6a28009405be046f2c560a2659694a90a0
# 18 files changed, 661 insertions(+), 18 deletions(-)
git add -N . && git diff --numstat 90a64514f885c3bfce19dd7071dd9bb60a75f9d9 -- . ':!handback/**' ':!package-lock.json'
# 381 + 18 = 399 counted
# trial tree vs code head: the 12 kit-push docs/handoff paths sit only on the code head's ancestry; the 15 Files-list blobs are equal
```

The files in the appendix below are the exact `git diff` from `90a64514` to `83461f6a` for the edited files, then each counted file in full at the merge.

## (d) What went wrong, in order, and the fix

1. Kit r1's `RELEASE_HOOKS` exempted a whole hooked file from the debug-global check. QA's kit r1 review required scoping the hook to one exact statement (M1). EA issued kit r2: `releaseHook` is true only when the file is named and the line equals that statement after whitespace normalisation. QA's r2 recheck was **OK TO SEND**. The landed code is that r2 trial. No builder rework.

2. The paste names `d71290de` as "main at" and already tells the builder to branch from the kit-push, which is code-equal to `d71290de`. After the kit landed as `90a64514`, that branching instruction was still right. No edit to the paste.

3. HANDBACK L12 says "the hand-back message quotes the full tip sha", but the tip commit message is only `docs(handback): step G1 gates r1`. QA accepted the drift, no edit required. Same class of tip-sha wording as the earlier hand-backs.

4. The builder did not run the F3c-T and F3c-T2 kit smokes. Chief Of Staff ran them in the read-only verify: the F3c-T2 kit smoke passed (18 ok, SMOKE PASS); the old F3c-T kit smoke failed with the same 8 FAIL kinds as on base `90a64514`, because it expects the page from before T2. QA accepted the drift, no edit required. It is not a G1 regression.

5. The postmerge pins check reported FAIL because `package.json`, `.dependency-cruiser.cjs` and `scripts/check-law.sh` changed on purpose. They were repinned to sha256 `d132e4a0…`, `6c714e09…` and `2f133fa9…`. QA accepted that result.

6. The first `check:diff` run against a stale local main (`34e39997`) gave 43 findings, because the base comes from the merge-base with `origin/main`. After a fast-forward, the rerun was 0. Lesson: verify clones need a fresh main. Run `git fetch` before green.

There was no builder rework round and no must-fix on the hand-back. One builder round, ChatA, no drift from the r2 trial.

## (e) Do it right first time

- Scope a release hook to one exact statement, not a whole file.
- Branch from the kit-push, which is code-equal to the trial base. Counted lines use that kit-push as `<your base>`.
- Fetch and fast-forward `origin/main` before `npm run check:diff` or green. A stale local main makes check:diff report findings that are not in the step.
- When a step changes a pinned file on purpose, repin it and say so. Do not treat the pins FAIL as a product fail.
- Do not use the old F3c-T kit smoke as a gate. The T2 kit smoke superseded it.

## QA non-blockers carried forward

1. Law 12: `page.ts` L115 `g ?? {}` in `crop4` is unnamed in the F3c-T HANDBACK Decisions note. QA accepted the drift; no edit required. Not a later product carry unless a later step touches `crop4`.
2. Phone watch from F3c-T (QA, proxy only; not blocking): on the builder's desktop proxy table, C chunk rebuild was 19.7 ms against the plan's ≤ 16 ms, and C layer memory was 7.4 MiB against ≤ 8 MiB extra. The F3c-T phone tables then failed chunk rebuild on every run (Red Magic 19.9 / 53.0 / 26.7, S21 19.6 / 20.1 / 21.6). F3c-T2 is the dirty-rect answer to that. The T2 phone gates (worst chunk rebuild ≤ 4 ms on both phones, and the F3c-T limits) are the CEO's four runs on the `f3c-t2/` page, plain and `?cap=60`, no re-soak.
3. The CEO ruled method C, the cached hybrid, on 5 Dec 2026 20:09 London (placement card; Chief Of Staff holds his typed confirmation). F3c-a and F3c-b no longer wait on a method ruling; merging F3c-a is gated on the F3c-T2 phone tables passing the rebuild gate (plan § (i)). The stored sprite `shadow` (r43, CN-030) and the reader's `shadowInvalid` row are F3c-a (the trial reads the manifest). The palette-closure exemption list, the r6b graded-village check (U4), and C2 for units wait for F3c-a/b. Placing oaks and the house in Test is F4b, with the old "pop" tree (CEO 5 Dec, via Chief Of Staff).
4. Earlier carries named in `docs/rebuild/step-f3b-pack.md` and `docs/rebuild/step-f4a-tools.md` remain open: Law 12 size-meta / `moreRow` `String()` fallbacks go to F4b (`stage.ts` L115 and L208 at the F3b merge); D2 runtime `tileFor`; `s6c` should restore the checkpoint fixture after it runs; UX's Ruling 10 toast double-Undo, later polish; later art: the old pre-ART2 tree as its own named object, a shared style module with the house as reference, the parked cel-shaded stone/tree style, and the human-model week after RE.
5. `s8c-baseline-walk` flake: it failed once at 390 in the suite and passed 8/8 solo, as in the kit's own fresh-clone run. It now goes on the carries list. This step changes no maker code.
6. HANDBACK nits accepted as drift, no edit required: L12 tip-sha wording; "four" kit files instead of five; stills drifting from the EA previews; proxy dropped counts labelled proxy only.
7. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plants, kit smoke and the 25 smokes stay Chief Of Staff's; the EA's trial green, plants, smokes and kit smoke stay the EA's; QA's kit-r1 run, r2 recheck, hand-back review and postmerge PASS on merge `6a836313` are QA's runs.
8. Pre-existing box share path: `docs/maker/ux/maker-overhaul-plan.md` L400 names a box share path. It was already on main before this step. Describe it as a box share path; do not copy the path onto public main. Not a G1 product change.
9. G1 accepted drift, no edit required: HANDBACK L12 tip-sha wording (the tip commit message does not quote the tip sha); the old F3c-T kit smoke fails the same 8 kinds as on base because it expects the pre-T2 page. The builder did not run the F3c-T/T2 kit smokes; Chief Of Staff ran them.
10. verify-merge pins: `package.json`, `.dependency-cruiser.cjs` and `scripts/check-law.sh` changed on purpose and were repinned (`d132e4a0`, `6c714e09`, `2f133fa9`). The first check:diff run against a stale local main (`34e39997`) gave 43 findings; after a fast-forward the rerun was 0. Lesson: verify clones need a fresh main.
11. Floors ahead: G2 at 1329, F3c-a at 1333.

## (f) Rebuild check

From a worktree at `83461f6a` (or at `4298d59b`, whose `src/`, `tests/`, `tools/`, `scripts/` and this step's kit folder match the merge). Fetch first, so `origin/main` is not stale:

```
git fetch origin && git merge --ff-only origin/main
npm ci && npm run green
# 1326 pass / 0 fail
# check:floor OK (pass 1326, floor 1326)
# check:diff findings: 0
npx tsc -p tools/tsconfig.json --noEmit
# only the 3 base errors: effect-designer/page.ts L101; maker/home.ts L194 x2
python3 handoff/steps/tests/step-g1-gates/plants-g1.py
# 38/38 caught, and every earlier set as the guide lists
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 90a64514f885c3bfce19dd7071dd9bb60a75f9d9
# rule-8 findings: 0
python3 handoff/steps/tests/step-g1-gates/handback-paths.py handback/step-g1-gates
# handback paths: 0 hits
# 25 smokes solo at 390 and 360 with the guide's ok counts
git add -N . && git diff --numstat 90a64514f885c3bfce19dd7071dd9bb60a75f9d9 -- . ':!handback/**' ':!package-lock.json'
# 381 + 18 = 399 counted
```

## Blob check
Each file must have exactly this git blob id at `83461f6a` (and at `4298d59b`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `.dependency-cruiser.cjs` | `64d740b43f2674098a117d184961a0dd054985c2` | 25 |
| `BUILD_GUIDE.md` | `765c27df810fbc29123d9b7f823e56cd8501c140` | 137 |
| `package.json` | `c911d3b67e75bd4eaff1bf2c692cecf989c73fb1` | 29 |
| `scripts/check-diff.ts` | `ea5b91fa932eadff1eb69f2216c39fe37ff20060` | 158 |
| `scripts/check-floor.ts` | `104d49c3f0305699193b7d8a6161fa6f248997fd` | 36 |
| `scripts/check-law.sh` | `31fad1cf8014b953a13f0a8896565da58693d912` | 42 |
| `tests/FLOOR` | `2d14433bf8c69035d27ea034b624b18654e0d396` | 1 |
| `tests/check-diff.test.ts` | `b9909bd067533927748fda8e53e253b285dcc6a0` | 36 (sha256 `7fdf7c16…`) |
| `tests/check-floor.test.ts` | `f1b88799cabc88ebc51fe29be3c74ce0db6edd40` | 26 (sha256 `4b351ea6…`) |
| `tests/gates.test.ts` | `b5fdf7248f807fdc500e433bc2178cfb46fc260c` | 105 (sha256 `2d33137c…`) |
| `tests/tools/debug-globals.test.ts` | `7b49b9a7d5a8707ca841b4c4fa3919472a905cb1` | 23 (sha256 `b65409ce…`) |
| `tests/tools/play-stage-p19.test.ts` | `c2b596940693b1b01b7e432dff1103278b99cda0` | 59 (sha256 `e4893927…`) |
| `tools/apk/build.ts` | `7b948f17943fc5905abd39aa3b3aeedcdad41786` | 162 |
| `tools/export/debug-globals.ts` | `b60732c07daa74273ceddb305685b82c4c924c2e` | 15 |
| `tools/play-stage/build.ts` | `d0b5ca4453d75e4d0af150642be9517998a3424f` | 54 |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

## Appendix: full code as merged (step G1 gates, PR #142)

### `.dependency-cruiser.cjs` (edited)

The exact diff from `90a64514` to `83461f6a` (1 insertions, 0 deletions), then the whole file at `83461f6a` (25 lines, git blob `64d740b43f2674098a117d184961a0dd054985c2`, sha256 `6c714e09054e2f683d39cde3c1440701c1dba10fefe56f422c922c67b9c38715`):

```diff
diff --git a/.dependency-cruiser.cjs b/.dependency-cruiser.cjs
index 6d7d1b2..64d740b 100644
--- a/.dependency-cruiser.cjs
+++ b/.dependency-cruiser.cjs
@@ -15,6 +15,7 @@ module.exports = {
     { name: "nothing-imports-sim", severity: "error", from: { path: "^src/(?!sim)" }, to: { path: "^src/sim" } },
     { name: "no-btf-folder", severity: "error", from: {}, to: { path: "(g-tile-engine|towerchess)" } },
     { name: "no-tests-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tests" } },
+    { name: "no-tools-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tools" } },
   ],
   options: {
     doNotFollow: { path: "node_modules" },
```

```cjs
/** Layer gate (ARCHITECTURE §2, single-package form; BUILD_GUIDE §3). Anything not allowed here is forbidden. */
module.exports = {
  forbidden: [
    { name: "no-circular", severity: "error", from: {}, to: { circular: true } },
    { name: "types-is-leaf", severity: "error", from: { path: "^src/types" }, to: { path: "^src/(?!types)" } },
    { name: "core-imports-only-types", severity: "error", from: { path: "^src/core" }, to: { path: "^src/(?!core|types)" } },
    { name: "state-imports-only-types", severity: "error", from: { path: "^src/state" }, to: { path: "^src/(?!state|types)" } },
    { name: "project-imports-only-types", severity: "error", from: { path: "^src/project" }, to: { path: "^src/(?!project|types|core/notice\\.ts$)" } },
    { name: "rules-below-runtime", severity: "error", from: { path: "^src/rules" }, to: { path: "^src/(runtime|sim|btf-adapters|project)" } },
    { name: "adapters-only-from-runtime-editor", severity: "error", from: { path: "^src/(?!runtime|editor|btf-adapters)" }, to: { path: "^src/btf-adapters" } },
    { name: "input-imports-only-types-core", severity: "error", from: { path: "^src/runtime/input" }, to: { path: "^src/(?!runtime/input|types|core)" } },
    { name: "fx-imports-only-types-core", severity: "error", from: { path: "^src/fx" }, to: { path: "^src/(?!fx|types|core)" } },
    { name: "paint-imports-only-types-notice", severity: "error", from: { path: "^src/paint" }, to: { path: "^src/(?!paint|types|core/notice\\.ts$)" } },
    { name: "only-runtime-editor-import-paint", severity: "error", from: { path: "^src/(?!paint|runtime|editor|btf-adapters)" }, to: { path: "^src/paint" } },
    { name: "nothing-imports-sim", severity: "error", from: { path: "^src/(?!sim)" }, to: { path: "^src/sim" } },
    { name: "no-btf-folder", severity: "error", from: {}, to: { path: "(g-tile-engine|towerchess)" } },
    { name: "no-tests-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tests" } },
    { name: "no-tools-in-src", severity: "error", from: { path: "^src" }, to: { path: "^tools" } },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
  },
};
```

### `BUILD_GUIDE.md` (edited)

The exact diff from `90a64514` to `83461f6a` (7 insertions, 4 deletions). The whole file is not repeated here: it is git blob `765c27df810fbc29123d9b7f823e56cd8501c140` (137 lines, sha256 `96efb77bbb4d62468f44ba0ef3aa41c215b4919926e620432b101169afa2f3f4`) at `83461f6a`, and it already contains older lines that name box paths and a token variable. The diff below is the G1 edit only.

```diff
diff --git a/BUILD_GUIDE.md b/BUILD_GUIDE.md
index 77a8bd4..765c27d 100644
--- a/BUILD_GUIDE.md
+++ b/BUILD_GUIDE.md
@@ -25,7 +25,7 @@ Priority order (CEO, 2026-11-09), never reordered: **1. grid tactics** (Fire Emb
 9. **Presentation is a swappable module.** Menu vs cards lives outside core and rules. Core and rules never mention hand, deck or card.
 10. **Maximum user freedom: warn, don't block.** Where the data allows an alternative, the engine accepts it and returns a warning (`notices`), not an exception. Throw only where the game truly can't run (a hard error) or on a programming error.
 11. **Own entry and pack.** Engine code lives in this repo with its own entry (`src/index.ts`). No imports from game, editor or BTF code.
-12. **No silent defaults.** Every constant, timeout, size or ordering you choose that the step didn't give is named in the Decisions note with its value and reason.
+12. **No silent defaults.** Every constant, timeout, size or ordering you choose that the step didn't give is named in the Decisions note with its value and reason. On changed lines, `npm run check:diff` also rejects a bare literal (number, string, template, array or object) right of `??`: name it as a constant (`null` and `undefined` are allowed).
 13. **Bounded runtime memory.** In `src/runtime/**` every cache or memo has a bound the step states (one slot, or an entry or byte cap), and nothing retained grows with frames or edits. Anything you replace or dispose is released: canvases shrunk to 0×0, buffers dropped, listeners removed. State the bound in the Decisions note. (Unbounded growth was a QA finding in s30 F-1, s31 F-2 and build A, and s32 F-1.)
 
 ### 2.1 Modes Designer constraints M1–M9 (MODES-v1; also engine law)
@@ -104,10 +104,12 @@ export function xGo(from: Phase, event: Event): Phase
 | `npm run lint` | `eslint --max-warnings 0 .` |
 | `npm run deps` | `depcruise src --config .dependency-cruiser.cjs` |
 | `npm run check:state` | `sh scripts/check-state.sh` — QA's xGo grep, verbatim |
-| `npm run check:law` | `sh scripts/check-law.sh` — one clock, seeded RNG, offline, no storage, no eslint-disable, no BTF paths, core has no rules or phase words |
-| `npm run green` | all six above, in that order |
+| `npm run check:law` | `sh scripts/check-law.sh` — one clock, seeded RNG, offline, no storage, no eslint-disable, no BTF paths, core has no rules or phase words; an `rg` error exits 2 |
+| `npm run check:floor` | `node scripts/check-floor.ts` — the one test run: pass ≥ `tests/FLOOR`, and fail, cancelled, skipped and todo all 0; no test marked only, skip or todo in `tests/` |
+| `npm run check:diff` | `node scripts/check-diff.ts` — Rule 8 (§7) and law 12's `??` check on the lines this branch adds against its merge-base with `origin/main` |
+| `npm run green` | `check:floor` (in place of `npm test`), typecheck, lint, deps, check:state, check:law and check:diff, in that order |
 
-**Green = every command above exits 0, `npm test` reports 0 failed, 0 skipped and 0 todo, and no test was added with `.only`/`.skip`/`.todo`.** Run `npm ci` first in a fresh checkout. `rg` (ripgrep) must be installed for the two check scripts.
+**Green = every command above exits 0, `npm test` reports 0 failed, 0 skipped and 0 todo, and no test was added with `.only`/`.skip`/`.todo`.** `tests/FLOOR` (one integer) only goes up: each step raises it to its own pass count. Run `npm ci` first in a fresh checkout. `rg` (ripgrep) must be installed for the two check scripts.
 
 Allowed dev dependencies (exact versions; anything else needs a Change Notice): `typescript 6.0.3`, `eslint 10.14.0`, `typescript-eslint 8.72.2`, `dependency-cruiser 18.7.2`, `@types/node 24.19.2`. No runtime dependencies.
 
@@ -120,6 +122,7 @@ Allowed dev dependencies (exact versions; anything else needs a Change Notice):
 - Never treat a suggestion as a ticket. The optional "next step" in your hand-back is a proposal only.
 - Never invent a type the core-types file or the step already defines.
 - Never add a dependency, a network call, storage, a timer, a second clock, `Math.random`, or a game rule word in core.
+- **Rule 8: one statement per line.** No second statement, chained `for`/`if` header, braced body on a header's line or one-line braced arrow body; only an innermost `for (…) one;` or a braceless `if (…) return …;` / `if (…) continue;` may share a line. An edited line may not gain a statement. `npm run check:diff` checks the lines a step adds (`src/`, `tools/`, `scripts/`, `tests/`); legacy lines are not retrofitted.
 - **Size and caps (the one rule).** A step is 150–400 changed lines (insertions plus deletions; `handback/` and the lockfile excluded; the shipped tests you copy in count). Up to 400 is normal; 400–500 needs a written reason (in Decisions); over 500 is rejected. Each file's cap is the proto's line count plus 4, written in the step's Files list. A re-based cap gives its reason in the step file. Never trim a test to fit.
 
 ## 8. How a step works (details in the step file and `handoff/HAND-BACK.md`)
```

### `package.json` (edited)

The exact diff from `90a64514` to `83461f6a` (3 insertions, 1 deletions), then the whole file at `83461f6a` (29 lines, git blob `c911d3b67e75bd4eaff1bf2c692cecf989c73fb1`, sha256 `d132e4a062d0284cea03eec2d314fa799fdfe10d962a91c1ff831fe932ebd1f4`):

```diff
diff --git a/package.json b/package.json
index b955de5..c911d3b 100644
--- a/package.json
+++ b/package.json
@@ -14,8 +14,10 @@
     "deps": "depcruise src --config .dependency-cruiser.cjs",
     "check:state": "sh scripts/check-state.sh",
     "check:law": "sh scripts/check-law.sh",
+    "check:floor": "node scripts/check-floor.ts",
+    "check:diff": "node scripts/check-diff.ts",
     "sim": "node scripts/sim.ts",
-    "green": "npm test && npm run typecheck && npm run lint && npm run deps && npm run check:state && npm run check:law"
+    "green": "npm run check:floor && npm run typecheck && npm run lint && npm run deps && npm run check:state && npm run check:law && npm run check:diff"
   },
   "devDependencies": {
     "@types/node": "24.19.2",
```

```json
{
  "name": "tileengine-engine",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "sideEffects": false,
  "engines": {
    "node": ">=22.18.0"
  },
  "scripts": {
    "test": "node --test \"tests/**/*.test.ts\"",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "lint": "eslint --max-warnings 0 .",
    "deps": "depcruise src --config .dependency-cruiser.cjs",
    "check:state": "sh scripts/check-state.sh",
    "check:law": "sh scripts/check-law.sh",
    "check:floor": "node scripts/check-floor.ts",
    "check:diff": "node scripts/check-diff.ts",
    "sim": "node scripts/sim.ts",
    "green": "npm run check:floor && npm run typecheck && npm run lint && npm run deps && npm run check:state && npm run check:law && npm run check:diff"
  },
  "devDependencies": {
    "@types/node": "24.19.2",
    "dependency-cruiser": "18.7.2",
    "eslint": "10.14.0",
    "typescript": "6.0.3",
    "typescript-eslint": "8.72.2"
  }
}
```

### `scripts/check-diff.ts` (new)

The whole file at `83461f6a` (158 lines, git blob `ea5b91fa932eadff1eb69f2216c39fe37ff20060`, sha256 `017fbebcf9d0dc215b00a2ee58de51dd2324a8b36466601bb3cc6a0c75a863c6`), new in this step:

```ts
/** Changed-lines gate (BUILD_GUIDE §2 law 12 and §7 Rule 8). Only lines this branch adds count, against its merge-base with origin/main (else main); legacy lines are not retrofitted.
 * Rule 8 (.ts in src/, tools/, scripts/ and tests/ outside tests/fixtures/): one statement per line, ported from handoff/steps/tests/step-f3a-pictures/rule8-scan.py.
 * Law 12 (.ts in src/, tools/ and scripts/): no bare literal (number, string, template, array or object) right of `??`; null and undefined are allowed.
 * Usage: node scripts/check-diff.ts [base [head]] (no head: the working tree, untracked .ts files included). */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";
export const RULE8_DIRS = /^(?:src|tools|scripts|tests)\/(?!fixtures\/)/;
export const LAW12_DIRS = /^(?:src|tools|scripts)\//;
/** The python scan's similarity bar for pairing an edited line with the base line it replaces. */
export const PAIR_RATIO = 0.6;
const HEADER = /^(if|for|while) \(/;
export function strip(line: string): string {
  const s = line.replace(/`(?:[^`\\]|\\.)*`/g, "``").replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)*'/g, "''");
  return s.replace(/\/(?:[^/\\\n*]|\\.)(?:[^/\\\n]|\\.)*\/[gimsuy]*(?=[,;)\].])/g, "//");
}
export const stmts = (line: string): number => strip(line).replace(/\bfor \([^;()]*(?:\([^()]*\)[^;()]*)*;[^;]*;/g, "for (").split(/;(?!\s*(?:$|\}|readonly\b|\w+\??:))/).length - 1;
function close(s: string, i: number): number {
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    depth += s[j] === "(" ? 1 : s[j] === ")" ? -1 : 0;
    if (depth === 0) return j + 1;
  }
  return s.length;
}
export function rule8(line: string): string[] {
  const s = strip(line).trim();
  const skip = /^(?:\/\/|\/\*|\*)/.test(s) || /^(?:export )?type \w+/.test(s) || s.startsWith("import ");
  const head = HEADER.exec(s);
  const rest = head === null ? "" : s.slice(close(s, s.indexOf("("))).trim();
  const header = head === null ? [] : HEADER.test(rest) ? ["chained header"] : head[1] === "if" && !rest.startsWith("{") && !/^(?:return\b|continue;)/.test(rest) ? ["braceless if that is not continue/return"] : rest.startsWith("{") && rest.trimEnd() !== "{" ? ["braced body on the header's line"] : [];
  const many = stmts(line) > 0 ? ["more than one statement"] : [];
  const arrow = /=> \{\s*\S/.test(s) && !s.endsWith("=> {") ? ["braced arrow body on one line"] : [];
  return skip ? [] : [...header, ...many, ...arrow];
}
const NO_INDEX: readonly number[] = [];
const NO_RUN = 0;
/** difflib.SequenceMatcher(None, a, b).ratio(), as the python scan pairs lines: autojunk on, so in a b of 200 or more characters one seen over len/100 + 1 times is not indexed. */
export function ratio(sa: string, sb: string): number {
  const a = Array.from(sa);
  const b = Array.from(sb);
  const b2j = new Map<string, readonly number[]>();
  for (const [j, ch] of b.entries()) b2j.set(ch, [...(b2j.get(ch) ?? NO_INDEX), j]);
  const popular = b.length >= 200 ? [...b2j].filter(([, js]) => js.length > Math.floor(b.length / 100) + 1) : [];
  for (const [ch] of popular) b2j.delete(ch);
  const longest = (alo: number, ahi: number, blo: number, bhi: number): [number, number, number] => {
    let best: [number, number, number] = [alo, blo, 0];
    let lens = new Map<number, number>();
    for (let i = alo; i < ahi; i++) {
      const next = new Map<number, number>();
      for (const j of b2j.get(String(a[i])) ?? NO_INDEX) {
        const k = (lens.get(j - 1) ?? NO_RUN) + 1;
        if (j < blo || j >= bhi) continue;
        next.set(j, k);
        best = k > best[2] ? [i - k + 1, j - k + 1, k] : best;
      }
      lens = next;
    }
    let [i, j, k] = best;
    while (i > alo && j > blo && a[i - 1] === b[j - 1]) {
      i -= 1;
      j -= 1;
      k += 1;
    }
    while (i + k < ahi && j + k < bhi && a[i + k] === b[j + k]) k += 1;
    return [i, j, k];
  };
  let matched = 0;
  const queue: [number, number, number, number][] = [[0, a.length, 0, b.length]];
  for (let q = queue.pop(); q !== undefined; q = queue.pop()) {
    const [alo, ahi, blo, bhi] = q;
    const [i, j, k] = longest(alo, ahi, blo, bhi);
    matched += k;
    queue.push(...(k > 0 && alo < i && blo < j ? [[alo, i, blo, j] as [number, number, number, number]] : []));
    queue.push(...(k > 0 && i + k < ahi && j + k < bhi ? [[i + k, ahi, j + k, bhi] as [number, number, number, number]] : []));
  }
  return a.length + b.length === 0 ? 1 : (2 * matched) / (a.length + b.length);
}
export function rule8Hunk(minus: readonly string[], plus: readonly string[]): string[] {
  return plus.flatMap((line) => {
    const best = minus.reduce((top: { r: number; l: string } | null, m) => (ratio(m, line) > (top?.r ?? PAIR_RATIO) ? { r: ratio(m, line), l: m } : top), null);
    if (best !== null) return stmts(line) > stmts(best.l) ? [`GAINED: ${line.trim().slice(0, 150)}`] : [];
    const why = rule8(line);
    return why.length > 0 ? [`NEW: ${why.join(", ")}: ${line.trim().slice(0, 150)}`] : [];
  });
}
const BARE = new Set([ts.SyntaxKind.NumericLiteral, ts.SyntaxKind.BigIntLiteral, ts.SyntaxKind.StringLiteral, ts.SyntaxKind.NoSubstitutionTemplateLiteral, ts.SyntaxKind.TemplateExpression, ts.SyntaxKind.ArrayLiteralExpression, ts.SyntaxKind.ObjectLiteralExpression]);
function bare(node: ts.Expression): boolean {
  const e = ts.isParenthesizedExpression(node) ? node.expression : node;
  return BARE.has(e.kind) || (ts.isPrefixUnaryExpression(e) && ts.isNumericLiteral(e.operand));
}
/** 1-based lines whose `??` has a bare literal on its right. */
export function law12(source: string): number[] {
  const file = ts.createSourceFile("x.ts", source, ts.ScriptTarget.Latest, true);
  const hits: number[] = [];
  const visit = (node: ts.Node): void => {
    const hit = ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken && bare(node.right);
    hits.push(...(hit ? [file.getLineAndCharacterOfPosition(node.getChildAt(2, file).getStart(file)).line + 1] : []));
    ts.forEachChild(node, visit);
  };
  visit(file);
  return hits;
}
type Hunk = { file: string; minus: string[]; plus: string[]; added: number[] };
const fresh = (file: string): Hunk => ({ file, minus: [], plus: [], added: [] });
export function hunks(diff: string): Hunk[] {
  const out: Hunk[] = [];
  let file = "";
  let line = 0;
  for (const l of diff.split("\n")) {
    const at = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(l);
    file = l.startsWith("+++ ") ? l.slice(6) : file;
    line = at === null ? line : Number(at[1]);
    out.push(...(at === null ? [] : [fresh(file)]));
    const h = out.at(-1);
    if (h === undefined || at !== null || l.startsWith("+++ ") || l.startsWith("--- ")) continue;
    h.minus.push(...(l.startsWith("-") ? [l.slice(1)] : []));
    h.plus.push(...(l.startsWith("+") ? [l.slice(1)] : []));
    h.added.push(...(l.startsWith("+") ? [line] : []));
    line += l.startsWith("+") ? 1 : 0;
  }
  return out;
}
const git = (...args: string[]): string => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
function baseOf(): string | null {
  for (const ref of ["origin/main", "main"]) {
    try {
      return git("merge-base", ref, "HEAD").trim();
    } catch {
      continue;
    }
  }
  return null;
}
export function check(base: string, head: string | undefined): string[] {
  const range = head === undefined ? [base] : [base, head];
  const untracked = head === undefined ? git("ls-files", "--others", "--exclude-standard", "--", "*.ts").split("\n").filter((f) => f !== "") : [];
  const whole = untracked.map((f): Hunk => ({ ...fresh(f), plus: readFileSync(f, "utf8").split("\n"), added: readFileSync(f, "utf8").split("\n").map((_, i) => i + 1) }));
  const all = [...hunks(git("diff", "-U0", "--no-color", "--no-ext-diff", ...range, "--", "*.ts")), ...whole];
  const r8 = all.filter((h) => RULE8_DIRS.test(h.file)).flatMap((h) => rule8Hunk(h.minus, h.plus).map((m) => `rule-8 ${h.file}: ${m}`));
  const files = [...new Set(all.filter((h) => LAW12_DIRS.test(h.file) && h.plus.length > 0).map((h) => h.file))];
  const l12 = files.flatMap((f) => {
    const added = new Set(all.filter((h) => h.file === f).flatMap((h) => h.added));
    const text = head === undefined ? readFileSync(f, "utf8") : git("show", `${head}:${f}`);
    return law12(text).filter((n) => added.has(n)).map((n) => `law-12 ${f}:${n}: bare literal right of ?? (name it: a const, with its reason in Decisions)`);
  });
  return [...r8, ...l12];
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.argv[2] ?? baseOf();
  const tip = git("rev-parse", "HEAD").trim();
  const note = base === null ? "no origin/main or main to diff against; nothing checked" : base === tip && process.argv[3] === undefined ? `HEAD ${base.slice(0, 8)} is the base itself (main): only uncommitted lines are checked` : git("rev-parse", base).trim().startsWith(base) ? `base ${base.slice(0, 8)}` : `base ${base} ${git("rev-parse", "--short=8", base).trim()}`;
  const found = base === null ? [] : check(base, process.argv[3]);
  for (const f of found) console.log(f);
  console.log(`check:diff findings: ${found.length} (${note})`);
  process.exitCode = found.length === 0 ? 0 : 1;
}
```

### `scripts/check-floor.ts` (new)

The whole file at `83461f6a` (36 lines, git blob `104d49c3f0305699193b7d8a6161fa6f248997fd`, sha256 `8b3fe6b6b715ee02fe90ad1c05866209fe84644c4547b204c7c18dac19ce4f37`), new in this step:

```ts
/** Test-floor gate (BUILD_GUIDE §6): one test run, spec on stdout and TAP in a temp file; pass must be at least tests/FLOOR (a plain integer that only goes up), and fail, cancelled, skipped and todo must be 0. Also fails on a test marked only, skip or todo anywhere in tests/. Usage: node scripts/check-floor.ts */
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
export const FLOOR_FILE = "tests/FLOOR";
export const MUST_BE_ZERO = ["fail", "cancelled", "skipped", "todo"] as const;
const MARK = /\b(?:test|it|describe|suite|t)\.(?:only|skip|todo)\s*\(|\b(?:only|skip|todo)\s*:\s*(?:true|["'`])/;
export function readFloor(text: string): number {
  if (!/^[1-9]\d*\n$/.test(text)) {
    throw new Error(`check:floor: ${FLOOR_FILE} must be one positive integer and a newline`);
  }
  return Number(text);
}
/** A missing count reads as NaN, so it fails every comparison below. */
export const count = (tap: string, key: string): number => Number(new RegExp(`^# ${key} (\\d+)$`, "m").exec(tap)?.[1] ?? Number.NaN);
export function verdict(tap: string, floor: number): string[] {
  const pass = count(tap, "pass");
  const low = pass >= floor ? [] : [`pass ${pass} is under the floor ${floor}`];
  return [...low, ...MUST_BE_ZERO.filter((key) => count(tap, key) !== 0).map((key) => `${key} ${count(tap, key)} is not 0`)];
}
export const marks = (text: string): number[] => text.split("\n").flatMap((line, i) => (MARK.test(line) ? [i + 1] : []));
export const markedFiles = (root: string): string[] => readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).flatMap((f) => marks(readFileSync(join(root, f), "utf8")).map((n) => `${root}/${f}:${n}`));
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = mkdtempSync(join(tmpdir(), "floor-"));
  const tapFile = join(dir, "tap.txt");
  const run = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "--test-reporter-destination=stdout", "--test-reporter=tap", `--test-reporter-destination=${tapFile}`, "tests/**/*.test.ts"], { stdio: "inherit" });
  const tap = readFileSync(tapFile, "utf8");
  rmSync(dir, { recursive: true, force: true });
  const floor = readFloor(readFileSync(FLOOR_FILE, "utf8"));
  const problems = [...verdict(tap, floor), ...markedFiles("tests").map((at) => `${at} marks a test only, skip or todo`)];
  for (const p of problems) console.error(`check:floor FAIL ${p}`);
  console.log(problems.length === 0 ? `check:floor OK (pass ${count(tap, "pass")}, floor ${floor})` : `check:floor: ${problems.length} problem(s)`);
  process.exitCode = problems.length === 0 && run.status === 0 ? 0 : 1;
}
```

### `scripts/check-law.sh` (edited)

The exact diff from `90a64514` to `83461f6a` (9 insertions, 8 deletions), then the whole file at `83461f6a` (42 lines, git blob `31fad1cf8014b953a13f0a8896565da58693d912`, sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`):

```diff
diff --git a/scripts/check-law.sh b/scripts/check-law.sh
index cf182df..31fad1c 100644
--- a/scripts/check-law.sh
+++ b/scripts/check-law.sh
@@ -4,10 +4,14 @@
 ROOT="${1:-src}"
 command -v rg >/dev/null 2>&1 || { echo "check:law: ripgrep (rg) is required" >&2; exit 2; }
 fail=0
+scan() { # name, dir, rg args... (rg exit: 0 = hits, 1 = clean, anything else = an rg error, never read as clean)
+  name="$1"; dir="$2"; shift 2
+  out=$(rg -n "$@" "$dir")
+  case $? in 0) echo "check:law FAIL [$name]:"; echo "$out"; fail=1;; 1) ;; *) echo "check:law: rg error in [$name] on $dir" >&2; exit 2;; esac
+}
 gate() { # name, rg args...
   name="$1"; shift
-  out=$(rg -n -g '*.ts' -g '*.tsx' "$@" "$ROOT" 2>/dev/null)
-  if [ -n "$out" ]; then echo "check:law FAIL [$name]:"; echo "$out"; fail=1; fi
+  scan "$name" "$ROOT" -g '*.ts' -g '*.tsx' "$@"
 }
 # One clock: no timer or wall-clock source anywhere in src/.
 gate one-clock -e '\b(setInterval|setTimeout|queueMicrotask)\b' -e '\bperformance\.now\b' -e '\bDate\.now\b' -e '\bnew Date\b'
@@ -27,15 +31,12 @@ gate no-btf-path -e 'g-tile-engine' -e 'towerchess'
 gate no-card-types -g '!**/types/core-types.ts' -e '\b\w*(Card|Deck)(s|[A-Z]\w*)?\b'
 # Core: no game rules (ENGINE.md "Do not") and no phase logic (MODES-v1 M2).
 if [ -d "$ROOT/core" ]; then
-  out=$(rg -n -i -g '*.ts' -e '\b(hp|maxhp|mana|cost|deck|damage|cards?|phase\w*)\b' "$ROOT/core")
-  if [ -n "$out" ]; then echo "check:law FAIL [core-no-rules-no-phase]:"; echo "$out"; fail=1; fi
-  out=$(rg -n -g '*.ts' -e 'from\s+["\x27][^"\x27]*/(state|rules|project|runtime|btf-adapters)/' "$ROOT/core")
-  if [ -n "$out" ]; then echo "check:law FAIL [core-imports-nothing-above]:"; echo "$out"; fail=1; fi
+  scan core-no-rules-no-phase "$ROOT/core" -i -g '*.ts' -e '\b(hp|maxhp|mana|cost|deck|damage|cards?|phase\w*)\b'
+  scan core-imports-nothing-above "$ROOT/core" -g '*.ts' -e 'from\s+["\x27][^"\x27]*/(state|rules|project|runtime|btf-adapters)/'
 fi
 # Paint layer (CN-008): integer maths only (no **, pow, trig, exp, log, hypot), no wall time or locale, no game-rule words.
 if [ -d "$ROOT/paint" ]; then
-  out=$(rg -n -g '*.ts' -e '[\w)\]]\s*\*\*' -e '\bMath\.(pow|sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|asinh|acosh|atanh|exp|expm1|log|log2|log10|log1p|hypot)\b' -e '\b(Date|Intl|performance)\b' -e '\b(hp|maxhp|mana|cost|damage)\b' "$ROOT/paint")
-  if [ -n "$out" ]; then echo "check:law FAIL [paint-integer-only]:"; echo "$out"; fail=1; fi
+  scan paint-integer-only "$ROOT/paint" -g '*.ts' -e '[\w)\]]\s*\*\*' -e '\bMath\.(pow|sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|asinh|acosh|atanh|exp|expm1|log|log2|log10|log1p|hypot)\b' -e '\b(Date|Intl|performance)\b' -e '\b(hp|maxhp|mana|cost|damage)\b'
 fi
 [ "$fail" -eq 0 ] && echo "check:law OK ($ROOT)"
 exit "$fail"
```

```sh
#!/bin/sh
# Build-law greps (BUILD_GUIDE §2; QA checklist §3). Independent of ESLint so a disable comment can't hide a hit.
# Usage: sh scripts/check-law.sh [root]   (root defaults to src)
ROOT="${1:-src}"
command -v rg >/dev/null 2>&1 || { echo "check:law: ripgrep (rg) is required" >&2; exit 2; }
fail=0
scan() { # name, dir, rg args... (rg exit: 0 = hits, 1 = clean, anything else = an rg error, never read as clean)
  name="$1"; dir="$2"; shift 2
  out=$(rg -n "$@" "$dir")
  case $? in 0) echo "check:law FAIL [$name]:"; echo "$out"; fail=1;; 1) ;; *) echo "check:law: rg error in [$name] on $dir" >&2; exit 2;; esac
}
gate() { # name, rg args...
  name="$1"; shift
  scan "$name" "$ROOT" -g '*.ts' -g '*.tsx' "$@"
}
# One clock: no timer or wall-clock source anywhere in src/.
gate one-clock -e '\b(setInterval|setTimeout|queueMicrotask)\b' -e '\bperformance\.now\b' -e '\bDate\.now\b' -e '\bnew Date\b'
# One frame loop: rAF only in src/runtime/host/raf-driver.ts (glob is relative to the search root, so it is written root-agnostic).
gate one-frame-loop -g '!**/runtime/host/raf-driver.ts' -e '\b(requestAnimationFrame|cancelAnimationFrame)\b'
# Seeded RNG only.
gate seeded-rng -e '\bMath\.random\b' -e '\bcrypto\.getRandomValues\b'
# Offline-first: network only in src/net and src/platform.
gate no-network -g '!**/net/**' -g '!**/platform/**' -e '\b(fetch|WebSocket|XMLHttpRequest|EventSource|RTCPeerConnection)\b' -e 'sendBeacon'
# Storage only in src/platform.
gate no-storage -g '!**/platform/**' -e '\b(localStorage|sessionStorage|indexedDB)\b'
# No lint escapes anywhere in src/ (DSK's core-types.ts included).
gate no-eslint-disable -e 'eslint-disable'
# No BTF/chess trees: nothing may reference the BTF folders.
gate no-btf-path -e 'g-tile-engine' -e 'towerchess'
# Rules never depend on cards: no identifier ending in Card(s)/Deck(s) in src/ (CoreDeck: card-hand presentation and loader only). Cardinal etc. pass.
gate no-card-types -g '!**/types/core-types.ts' -e '\b\w*(Card|Deck)(s|[A-Z]\w*)?\b'
# Core: no game rules (ENGINE.md "Do not") and no phase logic (MODES-v1 M2).
if [ -d "$ROOT/core" ]; then
  scan core-no-rules-no-phase "$ROOT/core" -i -g '*.ts' -e '\b(hp|maxhp|mana|cost|deck|damage|cards?|phase\w*)\b'
  scan core-imports-nothing-above "$ROOT/core" -g '*.ts' -e 'from\s+["\x27][^"\x27]*/(state|rules|project|runtime|btf-adapters)/'
fi
# Paint layer (CN-008): integer maths only (no **, pow, trig, exp, log, hypot), no wall time or locale, no game-rule words.
if [ -d "$ROOT/paint" ]; then
  scan paint-integer-only "$ROOT/paint" -g '*.ts' -e '[\w)\]]\s*\*\*' -e '\bMath\.(pow|sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|asinh|acosh|atanh|exp|expm1|log|log2|log10|log1p|hypot)\b' -e '\b(Date|Intl|performance)\b' -e '\b(hp|maxhp|mana|cost|damage)\b'
fi
[ "$fail" -eq 0 ] && echo "check:law OK ($ROOT)"
exit "$fail"
```

### `tests/FLOOR` (new)

The whole file at `83461f6a` (1 lines, git blob `2d14433bf8c69035d27ea034b624b18654e0d396`, sha256 `e8a57c5d416c4c70274ee8260b1cace91d73b459d514f8ddd6317de8b7139858`), new in this step:

```
1326
```

### `tests/check-diff.test.ts` (new)

The whole file at `83461f6a` (36 lines, git blob `b9909bd067533927748fda8e53e253b285dcc6a0`, sha256 `7fdf7c168547dfa03debff62ea43cb45ec5dcfd98cfd6e969b3ce39985a6935a`), new in this step:

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { hunks, LAW12_DIRS, law12, PAIR_RATIO, ratio, RULE8_DIRS, rule8, rule8Hunk, stmts } from "../scripts/check-diff.ts";

test("check:diff rule 8: one statement per line, as the F3a python scan reads it", () => {
  assert.deepEqual(rule8("for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {"), ["chained header"]);
  assert.deepEqual(rule8("  if (a === undefined) throw new Error(\"no\");"), ["braceless if that is not continue/return"]);
  assert.deepEqual(rule8("if (a) { go(); }"), ["braced body on the header's line"]);
  assert.deepEqual(rule8("const a = 1; const b = 2;"), ["more than one statement"]);
  assert.deepEqual(rule8("const f = (x: number): number => { return x; };"), ["braced arrow body on one line"]);
  for (const ok of ["for (let i = 0; i < n; i++) total += i;", "if (a) return b;", "if (a) continue;", "while (k < 3) k += 1;", 'const s = "a; b; c";', "const r = /;x;/g;", "// one; two;", "type T = { a: string; b: number };", 'import { a } from "./a.ts";', "if (a) {", "const f = (): void => {"]) assert.deepEqual(rule8(ok), [], ok);
  assert.equal(stmts("const a = 1; const b = 2; c();"), 2);
});

test("check:diff rule 8: an edited line pairs with the base line it replaces (difflib ratio over 0.6) and may not gain a statement", () => {
  assert.equal(PAIR_RATIO, 0.6);
  assert.equal(ratio("abcde", "abxde"), 0.8);
  assert.equal(ratio("const x = 1;", "const y = 2; z();"), 0.6896551724137931);
  assert.equal(ratio("a".repeat(250) + "b", "a".repeat(240) + "c".repeat(20)), 0.9393346379647749);
  assert.equal(ratio("x".repeat(3) + "y".repeat(300), "y".repeat(300) + "x".repeat(3)), 0.009900990099009901);
  assert.deepEqual(rule8Hunk(["  let a = 1; let b = 2;"], ["  let a = 1; let b = 3;"]), []);
  assert.deepEqual(rule8Hunk(["  const a = load(x);"], ["  const a = load(x); keep(a);"]), ["GAINED: const a = load(x); keep(a);"]);
  assert.deepEqual(rule8Hunk([], ["go(); stop();"]), ["NEW: more than one statement: go(); stop();"]);
});

test("check:diff law 12: a bare literal right of ?? is flagged by line; null, undefined and named values are not", () => {
  const src = ["const a = x ?? 0;", 'const b = x ?? "";', "const c = x ?? [];", "const d = x ?? {};", "const e = x ?? `t${y}`;", "const f = x ?? -1;", "const g = (arr[i] ?? 0) + 1;", "const h = x ?? null;", "const i = x ?? undefined;", "const j = x ?? DEFAULT_J;", "const k = x ?? make();", "const l = x ??", "  (2);"].join("\n");
  assert.deepEqual(law12(src), [1, 2, 3, 4, 5, 6, 7, 13]);
});

test("check:diff: added-line numbers come from the -U0 hunks, and the folders each rule covers", () => {
  const diff = ["diff --git a/src/a.ts b/src/a.ts", "--- a/src/a.ts", "+++ b/src/a.ts", "@@ -3,0 +4,2 @@ ctx", "+one();", "+two();", "@@ -9 +11 @@", "-old();", "+new();"].join("\n");
  assert.deepEqual(hunks(diff), [{ file: "src/a.ts", minus: [], plus: ["one();", "two();"], added: [4, 5] }, { file: "src/a.ts", minus: ["old();"], plus: ["new();"], added: [11] }]);
  assert.deepEqual(["src/a.ts", "tools/b.ts", "scripts/c.ts", "tests/d.test.ts", "tests/fixtures/e.ts", "docs/f.ts"].map((f) => RULE8_DIRS.test(f)), [true, true, true, true, false, false]);
  assert.deepEqual(["src/a.ts", "tools/b.ts", "scripts/c.ts", "tests/d.test.ts"].map((f) => LAW12_DIRS.test(f)), [true, true, true, false]);
});
```

### `tests/check-floor.test.ts` (new)

The whole file at `83461f6a` (26 lines, git blob `f1b88799cabc88ebc51fe29be3c74ce0db6edd40`, sha256 `4b351ea60f18df23066e487e6404f11a9d41fc8a409b0e338201eb4d26cbce06`), new in this step:

```ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { count, FLOOR_FILE, marks, readFloor, verdict } from "../scripts/check-floor.ts";

const TAP = "# tests 12\n# suites 0\n# pass 12\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n";

test("floor: tests/FLOOR is one plain positive integer", () => {
  assert.match(readFileSync(FLOOR_FILE, "utf8"), /^[1-9]\d*\n$/);
  assert.equal(readFloor("1311\n"), 1311);
  for (const bad of ["1311", " 1311\n", "13.5\n", "0\n", "1311\n1\n"]) assert.throws(() => readFloor(bad), /must be one positive integer/, bad);
});

test("floor: pass at or over the floor with fail, cancelled, skipped and todo all 0, else each problem is named", () => {
  assert.equal(count(TAP, "pass"), 12);
  assert.deepEqual(verdict(TAP, 12), []);
  assert.deepEqual(verdict(TAP, 13), ["pass 12 is under the floor 13"]);
  assert.deepEqual(verdict(TAP.replace("# skipped 0", "# skipped 1").replace("# todo 0", "# todo 2"), 12), ["skipped 1 is not 0", "todo 2 is not 0"]);
  assert.deepEqual(verdict(TAP.replace("# fail 0", "# fail 1").replace("# cancelled 0", "# cancelled 1"), 12), ["fail 1 is not 0", "cancelled 1 is not 0"]);
  assert.deepEqual(verdict("# pass 12\n", 1), ["fail NaN is not 0", "cancelled NaN is not 0", "skipped NaN is not 0", "todo NaN is not 0"]);
});

test("floor: a test marked only, skip or todo is caught; clock.skip() is not", () => {
  const lines = ["test\u002eonly(\"a\", () => {});", "describe\u002eskip(\"b\", () => {});", "it\u002etodo(\"c\");", "t\u002eskip();", "test(\"d\", { on\u006cy: true }, () => {});", "test(\"e\", { sk\u0069p: \"later\" }, () => {});", "k.skip(5);", "const only = 1;"];
  assert.deepEqual(marks(lines.join("\n")), [1, 2, 3, 4, 5, 6]);
});
```

### `tests/gates.test.ts` (edited)

The exact diff from `90a64514` to `83461f6a` (54 insertions, 0 deletions), then the whole file at `83461f6a` (105 lines, git blob `b5fdf7248f807fdc500e433bc2178cfb46fc260c`, sha256 `2d33137c08232669fed49f774803db98ade349c54db3ea4e977cb005c63e9855`):

```diff
diff --git a/tests/gates.test.ts b/tests/gates.test.ts
index f5049fc..b5fdf72 100644
--- a/tests/gates.test.ts
+++ b/tests/gates.test.ts
@@ -1,6 +1,9 @@
 import { test } from "node:test";
 import assert from "node:assert/strict";
 import { spawnSync } from "node:child_process";
+import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { dirname, join } from "node:path";
 import { ESLint } from "eslint";
 
 function run(script: string, root?: string): number {
@@ -49,3 +52,54 @@ test("gates: eslint rejects wall time, Math.random, rule words and upward import
     assert.ok(ids.has(rule), `expected ${rule}, got ${[...ids].join(", ")}`);
   }
 });
+
+const LAW_CASES: readonly (readonly [gate: string, file: string, line: string])[] = [
+  ["one-clock", "a.ts", "setTimeout(go, 1);"],
+  ["one-frame-loop", "a.ts", "requestAnimationFrame(go);"],
+  ["seeded-rng", "a.ts", "export const r = Math.random();"],
+  ["no-network", "a.ts", "fetch(url);"],
+  ["no-storage", "a.ts", "localStorage.clear();"],
+  ["no-eslint-disable", "a.ts", "// eslint-disable-next-line"],
+  ["no-btf-path", "a.ts", 'export const p = "towerchess";'],
+  ["no-card-types", "a.ts", "export type HandCard = string;"],
+  ["core-no-rules-no-phase", "core/a.ts", "export const hp = 1;"],
+  ["core-imports-nothing-above", "core/a.ts", 'import { x } from "../state/x.ts";'],
+  ["paint-integer-only", "paint/a.ts", "export const s = Math.sin(1);"],
+];
+
+test("gates: each check:law gate fails on its own one-line fixture and names only itself", () => {
+  for (const [gate, file, line] of LAW_CASES) {
+    const root = mkdtempSync(join(tmpdir(), "law-"));
+    try {
+      mkdirSync(dirname(join(root, file)), { recursive: true });
+      writeFileSync(join(root, file), `${line}\n`);
+      const r = spawnSync("sh", ["scripts/check-law.sh", root], { encoding: "utf8" });
+      assert.equal(r.status, 1, gate);
+      assert.deepEqual([...r.stdout.matchAll(/check:law FAIL \[([\w-]+)\]/g)].map((m) => m[1]), [gate]);
+    } finally {
+      rmSync(root, { recursive: true, force: true });
+    }
+  }
+});
+
+test("gates: check:law exits 2 on an rg error (a missing root), never OK", () => {
+  const r = spawnSync("sh", ["scripts/check-law.sh", join(tmpdir(), "no-such-law-root")], { encoding: "utf8" });
+  assert.equal(r.status, 2);
+  assert.ok(!r.stdout.includes("check:law OK"));
+});
+
+test("gates: deps rejects a src import of tools/ (no-tools-in-src)", () => {
+  const root = mkdtempSync(join(tmpdir(), "deps-"));
+  try {
+    mkdirSync(join(root, "src"));
+    mkdirSync(join(root, "tools"));
+    writeFileSync(join(root, "src/a.ts"), 'import { x } from "../tools/b.ts";\nexport const y = x;\n');
+    writeFileSync(join(root, "tools/b.ts"), "export const x = 1;\n");
+    writeFileSync(join(root, "tsconfig.json"), "{}\n");
+    const r = spawnSync(join(process.cwd(), "node_modules/.bin/depcruise"), ["src", "--config", join(process.cwd(), ".dependency-cruiser.cjs")], { cwd: root, encoding: "utf8" });
+    assert.equal(r.status, 1);
+    assert.match(r.stdout, /error no-tools-in-src: src\/a\.ts → tools\/b\.ts/);
+  } finally {
+    rmSync(root, { recursive: true, force: true });
+  }
+});
```

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { ESLint } from "eslint";

function run(script: string, root?: string): number {
  const args = root ? [script, root] : [script];
  const r = spawnSync("sh", args, { encoding: "utf8" });
  return r.status ?? -1;
}

test("gates: check:state passes on src and on a clean fixture", () => {
  assert.equal(run("scripts/check-state.sh"), 0);
  assert.equal(run("scripts/check-state.sh", "tests/fixtures/state-good"), 0);
});

test("gates: check:state fails on direct phase writes and a second transition function", () => {
  assert.equal(run("scripts/check-state.sh", "tests/fixtures/state-bad"), 1);
});

test("gates: check:law passes on src and fails on a law-breaking core fixture", () => {
  assert.equal(run("scripts/check-law.sh"), 0);
  assert.equal(run("scripts/check-law.sh", "tests/fixtures/law-bad"), 1);
  assert.equal(run("scripts/check-law.sh", "tests/fixtures/law-good"), 0);
});

test("gates: eslint allows the frame loop only in src/runtime/host/raf-driver.ts", async () => {
  const eslint = new ESLint();
  const code = "export const go = (f: (t: number) => void): number => requestAnimationFrame(f);\nexport const t = setTimeout;";
  const rules = async (filePath: string): Promise<string[]> => {
    const [res] = await eslint.lintText(code, { filePath });
    return (res?.messages ?? []).map((m) => `${m.ruleId ?? "?"}:${m.line}`);
  };
  assert.deepEqual(await rules("src/runtime/host/raf-driver.ts"), ["no-restricted-globals:2"]);
  assert.deepEqual(await rules("src/runtime/host/other.ts"), ["no-restricted-globals:1", "no-restricted-globals:2"]);
});

test("gates: eslint rejects wall time, Math.random, rule words and upward imports in src/core", async () => {
  const eslint = new ESLint();
  const code = [
    'import { xGo } from "../state/xgo.ts";',
    "export const hp = Date.now() + Math.random();",
    "export const t = setTimeout;",
    "export { xGo };",
  ].join("\n");
  const [res] = await eslint.lintText(code, { filePath: "src/core/probe.ts" });
  const ids = new Set((res?.messages ?? []).map((m) => m.ruleId));
  for (const rule of ["no-restricted-imports", "no-restricted-properties", "no-restricted-globals", "id-denylist"]) {
    assert.ok(ids.has(rule), `expected ${rule}, got ${[...ids].join(", ")}`);
  }
});

const LAW_CASES: readonly (readonly [gate: string, file: string, line: string])[] = [
  ["one-clock", "a.ts", "setTimeout(go, 1);"],
  ["one-frame-loop", "a.ts", "requestAnimationFrame(go);"],
  ["seeded-rng", "a.ts", "export const r = Math.random();"],
  ["no-network", "a.ts", "fetch(url);"],
  ["no-storage", "a.ts", "localStorage.clear();"],
  ["no-eslint-disable", "a.ts", "// eslint-disable-next-line"],
  ["no-btf-path", "a.ts", 'export const p = "towerchess";'],
  ["no-card-types", "a.ts", "export type HandCard = string;"],
  ["core-no-rules-no-phase", "core/a.ts", "export const hp = 1;"],
  ["core-imports-nothing-above", "core/a.ts", 'import { x } from "../state/x.ts";'],
  ["paint-integer-only", "paint/a.ts", "export const s = Math.sin(1);"],
];

test("gates: each check:law gate fails on its own one-line fixture and names only itself", () => {
  for (const [gate, file, line] of LAW_CASES) {
    const root = mkdtempSync(join(tmpdir(), "law-"));
    try {
      mkdirSync(dirname(join(root, file)), { recursive: true });
      writeFileSync(join(root, file), `${line}\n`);
      const r = spawnSync("sh", ["scripts/check-law.sh", root], { encoding: "utf8" });
      assert.equal(r.status, 1, gate);
      assert.deepEqual([...r.stdout.matchAll(/check:law FAIL \[([\w-]+)\]/g)].map((m) => m[1]), [gate]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }
});

test("gates: check:law exits 2 on an rg error (a missing root), never OK", () => {
  const r = spawnSync("sh", ["scripts/check-law.sh", join(tmpdir(), "no-such-law-root")], { encoding: "utf8" });
  assert.equal(r.status, 2);
  assert.ok(!r.stdout.includes("check:law OK"));
});

test("gates: deps rejects a src import of tools/ (no-tools-in-src)", () => {
  const root = mkdtempSync(join(tmpdir(), "deps-"));
  try {
    mkdirSync(join(root, "src"));
    mkdirSync(join(root, "tools"));
    writeFileSync(join(root, "src/a.ts"), 'import { x } from "../tools/b.ts";\nexport const y = x;\n');
    writeFileSync(join(root, "tools/b.ts"), "export const x = 1;\n");
    writeFileSync(join(root, "tsconfig.json"), "{}\n");
    const r = spawnSync(join(process.cwd(), "node_modules/.bin/depcruise"), ["src", "--config", join(process.cwd(), ".dependency-cruiser.cjs")], { cwd: root, encoding: "utf8" });
    assert.equal(r.status, 1);
    assert.match(r.stdout, /error no-tools-in-src: src\/a\.ts → tools\/b\.ts/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
```

### `tests/tools/debug-globals.test.ts` (new)

The whole file at `83461f6a` (23 lines, git blob `7b49b9a7d5a8707ca841b4c4fa3919472a905cb1`, sha256 `b65409ce5a4c6d427411325199e93204d5579201a14db16cc3d6c182eb5ffd0b`), new in this step:

```ts
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { debugGlobal, debugLines, DEV_ONLY, RELEASE_HOOKS, releaseHook } from "../../tools/export/debug-globals.ts";
import { release } from "../../tools/play-stage/build.ts";

test("debug globals: any __name on window, globalThis or self, and any Object.assign/defineProperty onto them, is a debug global", () => {
  for (const line of ["window.__x = 1;", "globalThis.__docs = d;", 'window["__y"] = 1;', "self?.__z();", "globalThis?.['__b'] = 2;", "Object.assign(window, { a });", "Object.assign(globalThis, { __hud: h });", "Object.defineProperty(self, 'q', {});"]) assert.ok(debugGlobal(line), line);
  for (const line of ["x.__proto__ = y;", "window.__proto__;", "self__x = 1;", "window.innerWidth;", "Object.assign(view, { a });", `if (DEV) Object.assign(window, { __play: m }); ${DEV_ONLY}`]) assert.ok(!debugGlobal(line), line);
  assert.deepEqual(debugLines("a();\nwindow.__x = 1;\nb();\nObject.assign(self, {});"), [2, 4]);
});

test("debug globals: release() fails on an untagged one with file:line, cuts a tagged one, and passes only the one exact statement named for a release hook, in that one file", () => {
  assert.throws(() => release("a();\nwindow.__x = 1;", "tools/x/page.ts"), /release: tools\/x\/page\.ts:2 untagged debug global/);
  assert.throws(() => release("Object.assign(window, { __hud: h });", "p.ts"), /p\.ts:1 untagged debug global/);
  assert.equal(release(`a();\nif (DEV) Object.assign(window, { __docs: d }); ${DEV_ONLY}\nb();`, "p.ts"), "a();\nb();");
  assert.deepEqual(Object.keys(RELEASE_HOOKS), ["tools/f3c-trial/page.ts"]);
  const file = "tools/f3c-trial/page.ts", hook = String(RELEASE_HOOKS[file]?.statement);
  assert.equal(release(readFileSync(file, "utf8"), file), readFileSync(file, "utf8"));
  assert.ok(releaseHook(file, "  " + hook.replace(/ /g, "  ") + "  "));
  assert.throws(() => release("window.__x = 1;\n", file), /release: tools\/f3c-trial\/page\.ts:1 untagged debug global/);
  assert.throws(() => release(hook + "\nObject.assign(window, { foo });\n", file), /release: tools\/f3c-trial\/page\.ts:2 untagged debug global/);
});
```

### `tests/tools/play-stage-p19.test.ts` (edited)

The exact diff from `90a64514` to `83461f6a` (2 insertions, 1 deletions), then the whole file at `83461f6a` (59 lines, git blob `c2b596940693b1b01b7e432dff1103278b99cda0`, sha256 `e489392780220b2e904935272b04b27bd4b01c103c1212d9d1bf511b61d63d2a`):

```diff
diff --git a/tests/tools/play-stage-p19.test.ts b/tests/tools/play-stage-p19.test.ts
index 73540d9..c2b5969 100644
--- a/tests/tools/play-stage-p19.test.ts
+++ b/tests/tools/play-stage-p19.test.ts
@@ -6,6 +6,7 @@ import { test } from "node:test";
 import { buildWeb, debugGlobals, listFiles } from "../../tools/apk/build.ts";
 import { boardBox, fit, HUD_FOOT, HUD_TOP, PLATE_H, ROW_FOOT, TILE } from "../../tools/play-stage/board.ts";
 import { DEV_ONLY, release } from "../../tools/play-stage/build.ts";
+import { debugGlobal } from "../../tools/export/debug-globals.ts";
 import { createCam, seatCam } from "../../tools/play-stage/camera-touch.ts";
 import { docsToInput } from "../../tools/play-stage/load.ts";
 import { demoDocs } from "./demo-fixture.ts";
@@ -42,7 +43,7 @@ test("export audit: a release www drops every DEV path (define + dead-code remov
     for (const name of listFiles(rel)) assert.ok(!readFileSync(join(rel, name), "utf8").includes("Object.assign(window"), name);
     assert.deepEqual(debugGlobals(dev), ["tools/play-stage/dev.js", "tools/play-stage/page.js"]);
     const page = readFileSync(join(dev, "tools/play-stage/page.js"), "utf8");
-    for (const g of ["__play", "__driver", "__cam", "__hud", "__fx", "__link"]) assert.ok(page.includes(g), g);
+    assert.ok(page.split("\n").some((line) => line.endsWith(DEV_ONLY) && debugGlobal(line.slice(0, -DEV_ONLY.length))), "the dev page keeps its tagged hook line");
     writeFileSync(join(rel, "planted.js"), "globalThis.__link = 1;\n");
     assert.deepEqual(debugGlobals(rel), ["planted.js"]);
   } finally { rmSync(rel, { recursive: true, force: true }); rmSync(dev, { recursive: true, force: true }); }
```

```ts
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { buildWeb, debugGlobals, listFiles } from "../../tools/apk/build.ts";
import { boardBox, fit, HUD_FOOT, HUD_TOP, PLATE_H, ROW_FOOT, TILE } from "../../tools/play-stage/board.ts";
import { DEV_ONLY, release } from "../../tools/play-stage/build.ts";
import { debugGlobal } from "../../tools/export/debug-globals.ts";
import { createCam, seatCam } from "../../tools/play-stage/camera-touch.ts";
import { docsToInput } from "../../tools/play-stage/load.ts";
import { demoDocs } from "./demo-fixture.ts";

const hudSrc = readFileSync(new URL("../../tools/play-stage/hud.ts", import.meta.url), "utf8");

test("the board canvas sits between the HUD bands: row 0 is whole and below the top bar at 390 and 360 @3x; the banner is in the top band and click-through", () => {
  assert.equal(HUD_FOOT, ROW_FOOT + PLATE_H);
  for (const w of [390, 360]) {
    const dpr = 3, box = boardBox(844), devW = w * dpr, devH = box.height * dpr, cam = createCam(1);
    assert.deepEqual(box, { top: HUD_TOP, height: 844 - HUD_TOP - HUD_FOOT });
    seatCam(cam, fit(devW, devH, 6, 9, dpr).s, dpr);
    const padY = Math.floor((devH - Math.floor(devH / cam.s) * cam.s) / 2), top = box.top + padY / dpr, bottom = top + (TILE * cam.s) / dpr;
    assert.ok(top >= HUD_TOP, `${w}: row 0 top ${top} is under the top bar`);
    assert.ok(bottom <= box.top + box.height, `${w}: row 0 bottom ${bottom} runs past the board`);
  }
  assert.match(hudSrc, /#top\{[^}]*top:0;height:\$\{HUD_TOP\}px;/);
  assert.match(hudSrc, /#banner\{[^}]*top:0;height:\$\{HUD_TOP\}px;/);
  assert.match(hudSrc, /#plate\{[^}]*bottom:\$\{ROW_FOOT\}px;height:\$\{PLATE_H\}px;/);
  assert.match(hudSrc, /#hud #banner\{pointer-events:none\}/);
  assert.match(hudSrc, /#row\{[^}]*bottom:24px;height:64px;/);
  assert.equal(24 + 64, ROW_FOOT);
});

test("export audit: a release www drops every DEV path (define + dead-code removal); the dev build keeps the hooks for the smokes", () => {
  assert.equal(release(`a\nimport { DEV } from "./dev.ts"; ${DEV_ONLY}\nif (DEV) go(); ${DEV_ONLY}  \nc`), "a\nc");
  assert.throws(() => release(`window.__x = 1; ${DEV_ONLY}`), /must be an if \(DEV\) statement/);
  assert.throws(() => release("if (DEV) go();"), /DEV is used outside a dev-only line/);
  const rel = mkdtempSync(join(tmpdir(), "p19r5-")), dev = mkdtempSync(join(tmpdir(), "p19r5-"));
  try {
    buildWeb(rel, "0".repeat(40)); buildWeb(dev, "0".repeat(40), undefined, true);
    assert.deepEqual(debugGlobals(rel), []);
    assert.ok(!listFiles(rel).includes("tools/play-stage/dev.js") && listFiles(dev).includes("tools/play-stage/dev.js"));
    for (const name of listFiles(rel)) assert.ok(!readFileSync(join(rel, name), "utf8").includes("Object.assign(window"), name);
    assert.deepEqual(debugGlobals(dev), ["tools/play-stage/dev.js", "tools/play-stage/page.js"]);
    const page = readFileSync(join(dev, "tools/play-stage/page.js"), "utf8");
    assert.ok(page.split("\n").some((line) => line.endsWith(DEV_ONLY) && debugGlobal(line.slice(0, -DEV_ONLY.length))), "the dev page keeps its tagged hook line");
    writeFileSync(join(rel, "planted.js"), "globalThis.__link = 1;\n");
    assert.deepEqual(debugGlobals(rel), ["planted.js"]);
  } finally { rmSync(rel, { recursive: true, force: true }); rmSync(dev, { recursive: true, force: true }); }
});

test("stage seed 24301 is the host seed when docs give none", () => {
  const docs = demoDocs(), stage = docs.stage, { hostSeed: _host, ...rest } = docs;
  assert.equal(typeof stage === "object" && stage !== null && "seed" in stage && stage.seed, 24301);
  assert.equal(docs.hostSeed, 24301);
  assert.equal(docsToInput(rest).input.hostSeed, 24301);
  assert.equal(docsToInput({ ...rest, hostSeed: 7 }).input.hostSeed, 7);
  void _host;
});
```

### `tools/apk/build.ts` (edited)

The exact diff from `90a64514` to `83461f6a` (4 insertions, 2 deletions), then the whole file at `83461f6a` (162 lines, git blob `7b948f17943fc5905abd39aa3b3aeedcdad41786`, sha256 `78cc90707e7482550b4f8d848e2f02ecf76e56a9542ec9f134158101549fa1ae`):

```diff
diff --git a/tools/apk/build.ts b/tools/apk/build.ts
index bd97e99..7b948f1 100644
--- a/tools/apk/build.ts
+++ b/tools/apk/build.ts
@@ -6,11 +6,13 @@ import { dirname, join, relative } from "node:path";
 import { fileURLToPath } from "node:url";
 import { gameZip } from "../export/game.ts";
 import { unzipStore } from "../export/zip.ts";
+import { debugLines, DEV_ONLY } from "../export/debug-globals.ts";
 import { build, refuse, ROOT } from "../play-stage/build.ts";
 
 export const APP_ID = "com.tileengine.play", APP_NAME = "TileEngine", MIN_SDK = 26;
 export const CAP = { core: "6.2.0", app: "6.0.3", android: "6.2.0", cli: "6.2.0" } as const;
-export const DEBUG_GLOBALS = ["__play", "__driver", "__cam", "__hud", "__fx", "__link", "DEV", "// dev-only"] as const;
+/** What a release www may never hold besides a debug global (debug-globals.ts): the DEV flag or a dev-only tag left behind. */
+export const DEV_MARKS = ["DEV", DEV_ONLY] as const;
 const FORBIDDEN = ["editor", "effect-designer", "painter-proto", "ui-shell"];
 const NET = /(?:https?|wss?):\/\/[^\s"'`<>\\]+/gi;
 const MAIN = `package ${APP_ID};
@@ -58,7 +60,7 @@ export function writeMeta(file: string, commit: string, wwwSha256: string): void
   mkdirSync(dirname(file), { recursive: true });
   writeFileSync(file, `${JSON.stringify({ commit, wwwSha256, playOnly: true, appId: APP_ID, minSdk: MIN_SDK, androidScheme: "https" }, null, 2)}\n`);
 }
-export const debugGlobals = (dir: string): string[] => listFiles(dir).filter((name) => { const text = readFileSync(join(dir, name), "utf8"); return DEBUG_GLOBALS.some((g) => text.includes(g)); });
+export const debugGlobals = (dir: string): string[] => listFiles(dir).filter((name) => { const text = readFileSync(join(dir, name), "utf8"); return DEV_MARKS.some((g) => text.includes(g)) || debugLines(text).length > 0; });
 export function buildWeb(out: string, commit: string, root: string = ROOT, dev = false): string { return build(out, commit, root, dev); }
 export function patchMainActivity(android: string): string {
   const dest = join(android, "app/src/main/java", ...APP_ID.split("."), "MainActivity.java");
```

```ts
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { gameZip } from "../export/game.ts";
import { unzipStore } from "../export/zip.ts";
import { debugLines, DEV_ONLY } from "../export/debug-globals.ts";
import { build, refuse, ROOT } from "../play-stage/build.ts";

export const APP_ID = "com.tileengine.play", APP_NAME = "TileEngine", MIN_SDK = 26;
export const CAP = { core: "6.2.0", app: "6.0.3", android: "6.2.0", cli: "6.2.0" } as const;
/** What a release www may never hold besides a debug global (debug-globals.ts): the DEV flag or a dev-only tag left behind. */
export const DEV_MARKS = ["DEV", DEV_ONLY] as const;
const FORBIDDEN = ["editor", "effect-designer", "painter-proto", "ui-shell"];
const NET = /(?:https?|wss?):\/\/[^\s"'`<>\\]+/gi;
const MAIN = `package ${APP_ID};

import android.os.Bundle;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle saved) {
    super.onCreate(saved);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    hideSystemBars();
  }

  private void hideSystemBars() {
    getWindow().getDecorView().setSystemUiVisibility(
      android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN
        | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
  }
}
`;

export function listFiles(dir: string): string[] {
  const out: string[] = [];
  const walk = (at: string): void => {
    for (const e of readdirSync(at, { withFileTypes: true })) {
      const p = join(at, e.name);
      if (e.isDirectory()) walk(p); else out.push(relative(dir, p).replaceAll("\\", "/"));
    }
  };
  if (existsSync(dir)) walk(dir);
  return out.sort();
}
export const networkUrls = (dir: string): string[] => listFiles(dir).flatMap((name) => [...readFileSync(join(dir, name), "utf8").matchAll(NET)].map((m) => `${name}: ${m[0]}`));
export const playOnly = (dir: string): string[] => listFiles(dir).filter((name) => FORBIDDEN.some((bad) => name.includes(bad)));
export function treeSha(dir: string): string {
  const hash = createHash("sha256");
  for (const name of listFiles(dir)) { hash.update(name); hash.update("\0"); hash.update(readFileSync(join(dir, name))); hash.update("\0"); }
  return hash.digest("hex");
}
export function writeMeta(file: string, commit: string, wwwSha256: string): void {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify({ commit, wwwSha256, playOnly: true, appId: APP_ID, minSdk: MIN_SDK, androidScheme: "https" }, null, 2)}\n`);
}
export const debugGlobals = (dir: string): string[] => listFiles(dir).filter((name) => { const text = readFileSync(join(dir, name), "utf8"); return DEV_MARKS.some((g) => text.includes(g)) || debugLines(text).length > 0; });
export function buildWeb(out: string, commit: string, root: string = ROOT, dev = false): string { return build(out, commit, root, dev); }
export function patchMainActivity(android: string): string {
  const dest = join(android, "app/src/main/java", ...APP_ID.split("."), "MainActivity.java");
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, MAIN);
  return dest;
}
export function patchGradle(android: string): void {
  const files = ["app/build.gradle", "variables.gradle"].map((rel) => join(android, rel)).filter((file) => existsSync(file));
  let saw = false;
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    const re = /\bminSdk(?:Version)?(?:\s*=\s*|\s+)\d+/g;
    if (re.test(text)) saw = true;
    re.lastIndex = 0;
    const next = text.replace(re, (hit) => hit.replace(/\d+$/, String(MIN_SDK)));
    writeFileSync(file, next);
  }
  if (!saw) throw new Error("apk: no minSdk");
  const man = join(android, "app/src/main/AndroidManifest.xml");
  let xml = readFileSync(man, "utf8").replace(/^[ \t]*<uses-permission android:name="android.permission.INTERNET" \/>\r?\n/gm, "");
  if (!xml.includes('android:screenOrientation="portrait"')) {
    if (!/<activity\s/.test(xml)) throw new Error("apk: no activity");
    xml = xml.replace(/<activity(\s)/, '<activity android:screenOrientation="portrait"$1');
  }
  writeFileSync(man, xml);
}
export function buildApk(www: string, android: string): void {
  const bad = debugGlobals(www);
  if (bad.length > 0) throw new Error(`apk: www has debug paths: ${bad.join(", ")}`);
  patchMainActivity(android); patchGradle(android);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const flag = process.argv[2], dest = process.argv[3];
  const head = String(execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", cwd: ROOT })).trim();
  const dirty = String(execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], { encoding: "utf8", cwd: ROOT }));
  if (flag === "--web") {
    if (dest === undefined) { console.error("usage: node tools/apk/build.ts --web <out>"); process.exit(1); }
    const why = refuse(head, undefined, dirty);
    if (why !== null) { console.error(why); process.exit(1); }
    buildWeb(dest, head);
    writeMeta(join(dirname(dest), "apk-build.json"), head, treeSha(dest));
  } else if (flag === "--apk") {
    const android = join(ROOT, "tools/apk/android"), cap = join(ROOT, "tools/apk/node_modules/@capacitor/cli");
    if (!existsSync(cap) || !existsSync(android)) { console.error("apk: Capacitor or android/ is missing. CoS/EA run npm i and cap add android in tools/apk on the box."); process.exit(2); }
    try { buildApk(dest ?? join(ROOT, "tools/apk/www"), android); }
    catch (err) { console.error(err instanceof Error ? err.message : String(err)); process.exit(1); }
  } else if (flag === "--game") {
    void runGame(dest, head, dirty);
  } else { console.error("usage: node tools/apk/build.ts --web <out> | --apk | --game [<zip>]"); process.exit(1); }
}
export function gameWww(zip: Uint8Array, www: string): void {
  if (existsSync(www) && readdirSync(www).length > 0) throw new Error("apk: www is not empty");
  mkdirSync(www, { recursive: true });
  for (const entry of unzipStore(zip)) {
    const dest = join(www, entry.name);
    const rel = relative(www, dest);
    if (rel === ".." || rel.startsWith("../") || rel === "") throw new Error(`apk: path leaves www: ${entry.name}`);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, entry.data);
  }
  const need = ["index.html", "build.json", "project/files.js"];
  const problems = [...need.filter((name) => !existsSync(join(www, name))).map((name) => `missing ${name}`), ...playOnly(www), ...networkUrls(www), ...debugGlobals(www)];
  if (problems.length > 0) throw new Error(`apk: ${problems.join(", ")}`);
}
export function zipCommit(www: string): string {
  const text = readFileSync(join(www, "build.json"), "utf8");
  const commit = /"commit": "([0-9a-f]{40})"/.exec(text)?.[1];
  if (commit === undefined) throw new Error("apk: no commit");
  return commit;
}
export async function demoZip(commit: string, root: string = ROOT): Promise<Uint8Array> {
  const dir = mkdtempSync(join(tmpdir(), "apk-play-"));
  try {
    build(dir, commit, root, false);
    const play = Object.fromEntries(listFiles(dir).map((name) => [name, readFileSync(join(dir, name), "utf8")]));
    const demo = join(root, "fixtures/demo.tileproj");
    const text = Object.fromEntries(listFiles(demo).map((name) => [name, readFileSync(join(demo, name), "utf8")]));
    return await gameZip(play, text, {});
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
async function runGame(zipArg: string | undefined, head: string, dirty: string): Promise<void> {
  try {
    const why = zipArg === undefined ? refuse(head, undefined, dirty) : null;
    if (why !== null) {
      console.error(why);
      process.exit(1);
    }
    const bytes = zipArg === undefined ? await demoZip(head) : new Uint8Array(readFileSync(zipArg));
    const www = join(ROOT, "tools/apk/www");
    gameWww(bytes, www);
    writeMeta(join(ROOT, "tools/apk/artifacts/apk-build.json"), zipCommit(www), treeSha(www));
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
```

### `tools/export/debug-globals.ts` (new)

The whole file at `83461f6a` (15 lines, git blob `b60732c07daa74273ceddb305685b82c4c924c2e`, sha256 `21c963c04ffe20eaf9b8e91b3e970135b45d4bcfa7a4b419f80df7d279466619`), new in this step:

```ts
/** Export audit (BUILD_GUIDE §7): a debug global is any `__name` on window, globalThis or self, or any Object.assign/defineProperty onto one of them. `__proto__` is not one. A line ending in the dev-only tag is the dev build's and release() cuts it. */
export const DEV_ONLY = "// dev-only";
const NAMED = /\b(?:window|globalThis|self)\s*(?:\??\.\s*|(?:\?\.)?\[\s*["'`])__(?!proto__)[A-Za-z]/;
const ONTO = /\bObject\.(?:assign|defineProperty|defineProperties)\(\s*(?:window|globalThis|self)\b/;
/** Release lines a named release page may keep, by repo path: the one exact statement (whitespace-normalised) and its reason (Law 12: named, never silent). Any other debug-global line in that file still throws. */
export const RELEASE_HOOKS: Readonly<Record<string, { readonly statement: string; readonly reason: string }>> = {
  "tools/f3c-trial/page.ts": { statement: 'Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });', reason: "the trial smoke reads window.trial and window.crop4 on the published phone page (no __ name)" },
};
const oneSpace = (text: string): string => text.trim().replace(/\s+/g, " ");
export function releaseHook(rel: string, line: string): boolean {
  const hook = RELEASE_HOOKS[rel];
  return hook !== undefined && oneSpace(line) === oneSpace(hook.statement);
}
export const debugGlobal = (line: string): boolean => !line.trimEnd().endsWith(DEV_ONLY) && (NAMED.test(line) || ONTO.test(line));
export const debugLines = (text: string): number[] => text.split("\n").flatMap((line, i) => (debugGlobal(line) ? [i + 1] : []));
```

### `tools/play-stage/build.ts` (edited)

The exact diff from `90a64514` to `83461f6a` (6 insertions, 2 deletions), then the whole file at `83461f6a` (54 lines, git blob `d0b5ca4453d75e4d0af150642be9517998a3424f`, sha256 `0871f2b0ff5973d64a27f481b0a8c1e9ef584505846e41790aa09bcc89c9cc2c`):

```diff
diff --git a/tools/play-stage/build.ts b/tools/play-stage/build.ts
index 767668f..d0b5ca4 100644
--- a/tools/play-stage/build.ts
+++ b/tools/play-stage/build.ts
@@ -5,6 +5,7 @@ import { stripTypeScriptTypes } from "node:module";
 import { dirname, join, relative, resolve } from "node:path";
 import { posix } from "node:path";
 import { fileURLToPath } from "node:url";
+import { debugGlobal, DEV_ONLY, releaseHook } from "../export/debug-globals.ts";
 export const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
 export const ENTRY = "tools/play-stage/page.ts", PAGE = "tools/play-stage/index.html", SCRIPT = ['src="./page.ts"', 'src="./tools/play-stage/page.js"'] as const;
 export const toHtml = (html: string): string => html.replace(SCRIPT[0], SCRIPT[1]).replace("</title>", '</title><link rel="icon" href="data:,">');
@@ -18,9 +19,12 @@ export function toJs(rel: string, src: string, dep: (rel: string) => void): stri
   const bad = /(?:from\s+|import\s+)"([^."][^"]*)"/.exec(out); if (bad !== null) throw new Error(`build: non-relative import ${bad[1] ?? ""} in ${rel}`); return out;
 }
 export const refuse = (head: string, asked: string | undefined, dirty: string): string | null => dirty !== "" ? "build: the checkout has uncommitted changes; build.json must name a real commit" : asked !== undefined && asked !== head ? `build: ${asked} is not the checked-out commit ${head}; check it out first` : null;
-export const DEV_ONLY = "// dev-only";
+export { DEV_ONLY };
 export function release(src: string, rel = ""): string {
-  return src.split("\n").filter((line) => {
+  return src.split("\n").filter((line, i) => {
+    if (debugGlobal(line) && !releaseHook(rel, line)) {
+      throw new Error(`release: ${rel}:${i + 1} untagged debug global (tag the line ${DEV_ONLY} or name that exact line in RELEASE_HOOKS)`);
+    }
     const cut = line.trimEnd(), code = cut.endsWith(DEV_ONLY) ? cut.slice(0, -DEV_ONLY.length).trimEnd() : null;
     if (code !== null) { if (code !== 'import { DEV } from "./dev.ts";' && !/^if \(DEV\)/.test(code)) throw new Error(`release: ${rel} dev-only line must be an if (DEV) statement`); return false; }
     if (/(^|[^A-Za-z0-9_])DEV([^A-Za-z0-9_]|$)/.test(line)) throw new Error(`release: ${rel} DEV is used outside a dev-only line`);
```

```ts
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { debugGlobal, DEV_ONLY, releaseHook } from "../export/debug-globals.ts";
export const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const ENTRY = "tools/play-stage/page.ts", PAGE = "tools/play-stage/index.html", SCRIPT = ['src="./page.ts"', 'src="./tools/play-stage/page.js"'] as const;
export const toHtml = (html: string): string => html.replace(SCRIPT[0], SCRIPT[1]).replace("</title>", '</title><link rel="icon" href="data:,">');
export const sha = (text: string | Uint8Array): string => createHash("sha256").update(text).digest("hex");
export const strip = (src: string): string => stripTypeScriptTypes(src, { mode: "strip" });
export const ours = (text: string): boolean => { const keys = [...text.matchAll(/\n {2}"([^"\\]+)":/g)].map((m) => m[1] ?? ""); return keys.join() === "commit,node,entry,files" && /\n {2}"commit": "[0-9a-f]{40}",\n/.test(text) && /\n {2}"node": "[^"\\]*",\n/.test(text) && /\n {2}"entry": "index.html",\n/.test(text) && /\n {2}"files": \{/.test(text); };
export const onlyBuild = (out: string, text: string): boolean => { const files = new Set([...text.matchAll(/\n {4}"([^"\\]+)":/g)].map((m) => m[1] ?? "")); return readdirSync(out, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).every((e) => { const name = relative(out, join(e.parentPath, e.name)).replaceAll("\\", "/"); return name === "build.json" || files.has(name); }); };
const RENAME = /(from\s+|import\s+)"(\.[^"]*)"/g;
export function toJs(rel: string, src: string, dep: (rel: string) => void): string {
  const out = strip(src).replace(RENAME, (all, pre: string, spec: string) => { const json = spec.endsWith(".json"), next = json ? `${spec}.js` : spec.replace(/\.ts$/, ".js"), base = posix.normalize(posix.join(posix.dirname(rel), spec)), file = json ? base : base.replace(/\.js$/, ".ts"); dep(json || file.endsWith(".ts") ? file : `${file}.ts`); return `${pre}"${next}"`; }).replace(/\s+with\s*\{\s*type:\s*"json"\s*\}/g, "");
  const bad = /(?:from\s+|import\s+)"([^."][^"]*)"/.exec(out); if (bad !== null) throw new Error(`build: non-relative import ${bad[1] ?? ""} in ${rel}`); return out;
}
export const refuse = (head: string, asked: string | undefined, dirty: string): string | null => dirty !== "" ? "build: the checkout has uncommitted changes; build.json must name a real commit" : asked !== undefined && asked !== head ? `build: ${asked} is not the checked-out commit ${head}; check it out first` : null;
export { DEV_ONLY };
export function release(src: string, rel = ""): string {
  return src.split("\n").filter((line, i) => {
    if (debugGlobal(line) && !releaseHook(rel, line)) {
      throw new Error(`release: ${rel}:${i + 1} untagged debug global (tag the line ${DEV_ONLY} or name that exact line in RELEASE_HOOKS)`);
    }
    const cut = line.trimEnd(), code = cut.endsWith(DEV_ONLY) ? cut.slice(0, -DEV_ONLY.length).trimEnd() : null;
    if (code !== null) { if (code !== 'import { DEV } from "./dev.ts";' && !/^if \(DEV\)/.test(code)) throw new Error(`release: ${rel} dev-only line must be an if (DEV) statement`); return false; }
    if (/(^|[^A-Za-z0-9_])DEV([^A-Za-z0-9_]|$)/.test(line)) throw new Error(`release: ${rel} DEV is used outside a dev-only line`);
    return true;
  }).join("\n");
}
export function build(out: string, commit: string, root: string = ROOT, dev = false): string {
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("build: commit must be a full 40-character sha");
  const bj = join(out, "build.json"), prior = existsSync(out) && readdirSync(out).length > 0, text = prior && existsSync(bj) ? readFileSync(bj, "utf8") : "";
  if (prior && (text === "" || !ours(text) || !onlyBuild(out, text))) throw new Error(text === "" ? `build: ${out} is not empty; give an empty folder` : `build: ${out}/build.json is not one this builder wrote (commit, node, entry, files) or the folder holds other files; give an empty folder`);
  const bag = new Map<string, string>(), seen = new Set<string>();
  const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); if (rel.includes("editor")) throw new Error(`build: ${rel}`); const raw = readFileSync(join(root, rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
  walk(ENTRY); bag.set("index.html", toHtml(readFileSync(join(root, PAGE), "utf8")));
  const files = Object.fromEntries([...bag].sort(([a], [b]) => (a < b ? -1 : 1))), sums = Object.fromEntries(Object.keys(files).map((k) => [k, sha(files[k] ?? "")]));
  const body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: sums }, null, 2)}\n`;
  if (existsSync(out)) rmSync(out, { recursive: true });
  mkdirSync(out, { recursive: true });
  for (const [name, src] of Object.entries(files)) { const dest = join(out, name); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, src); }
  writeFileSync(bj, body); return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], asked = process.argv[3];
  if (out === undefined) { console.error("usage: node tools/play-stage/build.ts <out folder> [commit, which must be HEAD]"); process.exit(1); }
  const head = String(execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", cwd: ROOT })).trim(), dirty = String(execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], { encoding: "utf8", cwd: ROOT })), why = refuse(head, asked, dirty);
  if (why !== null) { console.error(why); process.exit(1); }
  build(out, asked ?? head);
}
```
