# step-f3c-t2: the Sunny-pass trial, round 2 (dirty-rect chunk rebuild, frame-count conditions, measured panel Hz; maker overhaul plan F3c, § (i))

The rebuild record for the F3c-T2 step (`step-f3c-t2`). This is plan row F3c, the second Sunny-pass phone trial, written so the CEO can rule on method C from a clean second run. It fixes the three things the F3c-T phone tables showed (`docs/qa/step-f3c-t-phone-tables.md`): a placement in C no longer rebuilds a whole 512 px chunk, every condition runs to at least 600 drawn frames, and dropped frames are counted against the phone's measured refresh interval rather than a fixed 120 Hz. The default run is 0 then C; A stays behind `?variants=`. Only `tools/f3c-trial/sun.ts`, `page.ts` and `table.ts`, the new `tests/tools/f3c-t2.test.ts` and the edited `tests/tools/f3c-trial.test.ts` change. No `src/` change, no maker change, nothing stored, no game rule. There is no per-chunk pixel cache on the JS heap (`bufs` from kit r1 was dropped in kit r2). This step is **not F3c-a**, **not F3c-b**, **not F4b** and **not a look pass in Test**. Nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **144** lines of 150 (the trial was 144; F3c-T2's limit is the caps' sum, 150; 400 is the hard gate). Counted **144 of 150** is over the **60–90** lines the CEO was told earlier: about half are the new tests (dirty-rect byte equality and the 600-frame/table checks); the rest is the trial-page wiring (dirty rects, conditions, the measured panel, default 0 then C).

The old F3c-T kit smoke (`handoff/steps/tests/step-f3c-t/smoke.mjs`) is **superseded** by the T2 kit smoke (`handoff/steps/tests/step-f3c-t2/smoke.mjs`). The old smoke expects A in the default plan and no longer passes. Kit folders are not edited.

Guide: `docs/maker/steps/step-f3c-t2.md` r2 (EA kit r2, 2026-12-05; r1 must-fix: drop the per-chunk ImageData heap cache; sha256 `db605bc5bcb844afe332bdbfd7ea4c5dc86b929ecc6b45340e8b57f7617ca391`, 238 lines, blob `7d1922ee91aeb08a3ef16e61bdd33831d9106369`), on the kit-push `76738471` and unchanged on the branch, at the merge and on main `40ac5bfa`. It is byte-identical to the locked r2 kit's guide.

Kit: `handoff/steps/tests/step-f3c-t2/` (5 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `dc5a8303936cdae6e90e33b384cc686bd325af832db856b75e3928ab19aa8b86`, 5 lines, blob `3cafa5a27819b2117cc5fc19d7a847e646364251`, 5/5: `handback-paths.py`, `plants-f3c-t2.py`, `smoke.mjs`, and the two shipped tests). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f3c-t2.py` sha256 `97dd981a18e9d257d3960574d1d84f785faa687d91f9c6de1d2023f2c6535a7b`, 40 lines, blob `2c9ab11ebae7ab57bf774add2d838145f85c956e`, 18 plants.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `767384716f098367c367b67caf60c79832e9af53` (5 Dec 21:30:33, tree `a655c9c2b81ad48e5bbbcfa46a6e3d26cf1eca80`), the kit-push `Kit: step F3c-T2 r2 (guide + handoff tests) and QA kit reviews`: the r2 guide, the kit folder (5 files plus `SHA256SUMS`), and QA's kit r1 review and r2 recheck, docs and handoff only (9 paths, +562), on `ae4098de9956afc30fad48f2097a19235a8bb1cd` (5 Dec 20:05:45, tree `6e9c905958bc871dcebb256fedfe2204a32c90e9`; `QA: F3c-T phone tables (method C; chunk rebuild over 16 ms)`). Product (`src/`, `tests/`, `tools/`, `data/`, `fixtures/`, `package.json`, `package-lock.json`) is identical on `ae4098de` and `76738471`; the kit-push is code-equal to `ae4098de`. The r2 guide and paste name `ae4098de` as the trial base and say to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `ae4098de` with `git am`, not on GitHub. Trial commit `19fe109d76f99b444f1a00b62006d6114a899fa5` (not on origin), tree `14f112be18f602af5a81f00c59d880dd3865fa50`, recoverable by `git am` of `f3c-t2-trial.patch` (sha256 `58fade777708ded8e85a9f925316e837c3d9b89147cfd8b85ed41344861615ad`) on `ae4098de`. That `git am` gives tree `14f112be`, not necessarily commit `19fe109d`, because the committer date differs; the tree is what matches. The numstat file `numstat-f3c-t2.tsv` has sha256 `419c5062329922983edb4399c42627f3ec3c8465e7e5f18a0d3b453a42a8f44c`. Counted 144 (+119 −25) of 150. QA applied the same patch to the kit-push `76738471` and got tree `ae959e8c`, the builder's code tree. The five Files-list blobs on the code head equal the trial tree |
| Paste | The EA paste for the lock (sha256 `fffa21bf50095c5f6ce6673ba345cc1555b48d8846403a5e10230a991183829e`, 12 lines, citing guide `db605bc5…`; its first line is the token placeholder only; not pushed). It names `ae4098de` as "main at" and says to branch from the kit-push commit, which is code-equal to `ae4098de`. It names the branch `step/step-f3c-t2-r1-chatA` and the handback floor 1311 + 3 = 1314 |
| Guide | `docs/maker/steps/step-f3c-t2.md` r2, sha256 `db605bc5bcb844afe332bdbfd7ea4c5dc86b929ecc6b45340e8b57f7617ca391`, 238 lines, blob `7d1922ee91aeb08a3ef16e61bdd33831d9106369`, byte-identical to the locked r2 kit's guide. Unchanged from the kit-push to the merge and on main `40ac5bfa`. Kit r1 to r2 was the must-fix to drop the per-chunk ImageData heap cache (`bufs`) |
| Kit | `handoff/steps/tests/step-f3c-t2/`, 5 files plus `SHA256SUMS`, `SHA256SUMS` sha256 `dc5a8303936cdae6e90e33b384cc686bd325af832db856b75e3928ab19aa8b86`, 5/5, on the kit-push (byte-identical to the lock; unchanged at the merge). `plants-f3c-t2.py` sha256 `97dd981a18e9d257d3960574d1d84f785faa687d91f9c6de1d2023f2c6535a7b`, 40 lines, blob `2c9ab11ebae7ab57bf774add2d838145f85c956e`, 18 plants |
| Kit reviews | QA's kit r1 review `docs/qa/step-f3c-t2-kit-r1-review.md` (sha256 `672a8dcdad62d796ae49607e08a0ff90fc0ed4699c3ba3ad1139e26d3e54d379`, 26 lines, blob `145bffc54eb8f299ad02b5fa1b7245216db6357c`): **FIXES** (one must-fix: drop `bufs`, the per-chunk ImageData heap cache). QA's kit r2 recheck `docs/qa/step-f3c-t2-kit-r2-recheck.md` (sha256 `8a1600521b7f486a380aeabcad0f457c2b3ff4d401ca4738dbd962a5c4919c03`, 21 lines, blob `c01ac7167aeb3a8a720c8b13d380561440861484`): **OK TO SEND**. Both are on the kit-push, in PR #141 and on main `40ac5bfa`, unchanged |
| Branch r1 | `step/step-f3c-t2-r1-chatA` from `76738471`. Code head `b7b2f9e12471d1a96a2cade5d71475e1b1e1ec17` (5 Dec 21:51:38, tree `ae959e8cf4e2033a554f36ac8ffd422c9cb29ead`, subject `feat(maker): step F3c-T2`), tip `6ac2fa7d2782ffeb41fd175a7a83446f99d9d56f` (5 Dec 22:00:20, tree `50cb846451562c0d452d554173f696d6b40e9143`, subject `docs(handback): step F3c-T2 r1`, hand-back only: `HANDBACK.md` sha256 `45ab2ae38a982f16c78108932e2699fbf38200c82d5a82dca318f3336f17fcff`, 183 lines, blob `4d2f38470f64fd93bc8a0a7ae783748fc4c05909`, plus `changed-files.txt`, `stat.txt`, and 12 PNGs under `shots/`). Two commits only, G-TileEngine noreply on both. Counted **144** lines (trial 144, limit 150; 400 is the hard gate). Built in ChatA. **No drift from the r2 trial:** all 5 Files-list blobs are byte-identical to the trial tree `14f112be`. The only tree difference between the code head and a trial-patched `ae4098de` is the 9 docs/handoff kit-push paths that `76738471` added on top of `ae4098de` |
| QA hand-back review | `docs/qa/step-f3c-t2-handback-r1-review.md` (sha256 `2554a7aaa7246672dd5c86bfdc35ce2a70117bfd7e7f622674638a92c60bc58d`, 25 lines, blob `59e88d3a87974ba28a309f900b5a8c6e14abc9a1`). Verdict **OK TO MERGE**, no must-fixes, no rework round. Base main `76738471`. Tip `6ac2fa7d`, tip tree `50cb8464`. Code commit `b7b2f9e1`, code tree `ae959e8c`. A merge onto an unmoved main has tree `50cb8464`. QA's own runs: the kit r2 patch applied to `76738471` gives tree `ae959e8c`; counted 144; green on the tip 1314/1314; plants F3c-T2 18/18; kit smoke 18 ok and SMOKE PASS. Notes, not blocking, QA accepted the drift: HANDBACK L12 says the commit message quotes the tip sha, but it does not; Helpers says four kit files where there are five; stills differ from EA's previews in the status-line frame count and the grass near the statue (run state, not code); the builder's dropped counts are from the desktop proxy; the `s8c-baseline-walk` flake recurred once in the suite and passed 8/8 alone |
| Merge first parent | `767384716f098367c367b67caf60c79832e9af53` (5 Dec 21:30:33, tree `a655c9c2b81ad48e5bbbcfa46a6e3d26cf1eca80`). This is ChatA's base; main had not moved before the merge |
| Merge | PR #141 (https://github.com/G-TileEngine/tileengine/pull/141, title `Step F3c-T2 dirty-rect chunk rebuild (r1, chatA)`; opened 9 Dec 12:41:39, marked merged by GitHub at 12:48:53), merge commit `6a83631358c8a7c92cbde5978ae96f25637e4366`, 9 Dec 12:46:20. Tree `50cb846451562c0d452d554173f696d6b40e9143` (the tree QA expected; equal to the tip tree). First parent `76738471`, second parent `6ac2fa7d2782ffeb41fd175a7a83446f99d9d56f` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #141: Step F3c-T2 dirty-rect chunk rebuild (r1, chatA)`. Merge vs tip: empty diff. Against the first parent: 20 files changed, 313 insertions and 25 deletions (the 5 Files-list paths at 119 / 25, and the hand-back text and shots) |
| Post-merge docs | `a61adb327aab1e5f60aee2195337393ac7769da6` (9 Dec 12:52:09, tree `38170008cddc90b7ecf868a88a7ea5f8946f1d35`, parent `6a836313`): `docs(qa): F3c-T2 handback r1 review (OK TO MERGE)`, adding only `docs/qa/step-f3c-t2-handback-r1-review.md` (sha256 `2554a7aa…`). Then `40ac5bfa25e9aa493c0b318e132b578383e0343d` (9 Dec 12:59:04, tree `4172e64b4d34aac6aa901ed79289fa3fa071e681`, parent `a61adb32`): `docs(qa): F3c-T2 postmerge PASS`, adding only `docs/qa/step-f3c-t2-postmerge.md` (sha256 `6055bbc002d6b87f7a9070f3964883349a0149294f7ac592b2779f18f36faee2`, 10 lines, blob `c5313007a8f2e1253a37b76a1627a747b5b1da74`). QA postmerge **PASS** on merge `6a836313`: tree `50cb8464`, parents `76738471` and `6ac2fa7d`, green 1314/0, pins 5/5 unchanged, pixel-suite smoke 0 failed. Product is unchanged by both docs commits. This record and README row 61 come next, docs only |
| Tests | 1311 + N=3 (the new shipped test `tests/tools/f3c-t2.test.ts`, 3 tests, sha256 `6f5265bfc4fbe7b0ea66efe4e7044395740bd7bc0e34d4cd2345b5cc68f4989b`, 51 lines, verbatim from the kit; the edited `tests/tools/f3c-trial.test.ts` stays 7 tests, sha256 `7923cfb810a6c181209f8cbff42ed3b56a42d1980869f3a1bb0334d618e94c33`, verbatim from the kit) = **1314 pass / 0 fail**. The floor after this merge is **1314** |

## (b) Files

Counted: `git add -N . && git diff --numstat 76738471 -- . ':!handback/**' ':!package-lock.json'` from the code head (or the merge, whose product tree equals the code head). Caps are from the guide's Files table. Every file is at its trial count and at or under its cap.

| File | A/M | + / − | trial / cap | Landed |
|---|---|---|---|---|
| `tests/tools/f3c-t2.test.ts` | A | 51 / 0 | 51 / 51 | yes. **51**, on cap (3 tests, verbatim from the kit, sha256 `6f5265bf…`) |
| `tests/tools/f3c-trial.test.ts` | M | 4 / 4 | 8 / 8 | yes. **8**, on cap (table test follows the new header; verbatim from the kit, sha256 `7923cfb8…`) |
| `tools/f3c-trial/page.ts` | M | 27 / 15 | 42 / 44 | yes. **42**, under cap (dirty-rect placement update, 600-frame conditions, default 0 then C) |
| `tools/f3c-trial/sun.ts` | M | 19 / 0 | 19 / 21 | yes. **19**, under cap (`boxOf`, `dirtyRects`, `meets`) |
| `tools/f3c-trial/table.ts` | M | 18 / 6 | 24 / 26 | yes. **24**, under cap (FLOOR 600, CAP_MS 30 000, `panK`, measured panel, dropped@panel) |
| **Total counted** | 5 Files-list paths (plus the hand-back files, not counted) | 119 / 25 | 150 (the caps' sum; 144 is the trial and the landed total; 400 is the hard gate) | **144** |

Counted **144 of 150**, versus the **60–90** lines the CEO was told earlier. The hand-back's own stat is 119 insertions and 25 deletions, which is the counted 144. The tip adds 15 paths under `handback/step-f3c-t2/r1/` (HANDBACK, changed-files, stat, and 12 shots). They are excluded from the 144.

## (c) Key code and git commands

On a placement, `boxOf` is the union of the new caster's shape boxes, padded 1 px (no shapes: the empty rect `[0, 0, 0, 0]`). `dirtyRects` clips that box to every 16 × 16-tile chunk it meets, clipped to the map. In each touched chunk the page calls `shade` of the casters that meet the rect, a fresh raster sized to the rect, then `putImageData(img, dx, dy)` on the chunk's existing `OffscreenCanvas`. There is no per-chunk JS-heap pixel cache, no new canvas, and no full-chunk `ImageData` per placement. A missing layer or 2D context skips the put.

Conditions end at `FLOOR` 600 drawn frames and the minimum time (still 10 s, pan 6 s, place 5 s plus all ten placements), or at `CAP_MS` 30 000. A capped row under 600 frames prints `CAPPED-30s-UNDER-600`. `panK` ping-pongs, one way per 6 s. The panel interval is the p50 rAF gap of the 0 still row, or of the first row when 0 is not run. `dropped@panel` is a gap over 1.5 × that interval. `dropped@120Hz` is removed; `dropped@60Hz` (25 ms) stays for `?cap=60`. Default variants `"0C"`.

`node tools/f3c-trial/build.ts <out>` is unchanged (`build.ts` blob `0fe081f8b9a499118fa0ef42f4784ec7c30b1982`) and writes the phone page from the merge. The page is published to a new gh-pages subpath `f3c-t2/` only with the CEO's typed OK. F3c-T's `f3c-t/` and `device-page/` stay. The phone runs are four: Red Magic 9 Pro and S21 Ultra, each plain and once with `?cap=60`. No re-soak.

From a worktree at the merge (or at `40ac5bfa`, whose `src/`, `tests/`, `tools/` and `handoff/steps/tests/step-f3c-t2/` trees match the merge):

```
git diff --stat 767384716f098367c367b67caf60c79832e9af53 6a83631358c8a7c92cbde5978ae96f25637e4366
# 20 files changed, 313 insertions(+), 25 deletions(-)
git add -N . && git diff --numstat 767384716f098367c367b67caf60c79832e9af53 -- . ':!handback/**' ':!package-lock.json'
# 119 + 25 = 144 counted
# trial tree vs code head: the 9 kit-push docs/handoff paths sit only on the code head's ancestry; the 5 Files-list blobs are equal
```

The five files in the appendix below are the exact `git diff` from `76738471` to `6a836313` for the four edited files, then each counted file in full at the merge.

## (d) What went wrong, in order, and the fix

1. Kit r1 kept each chunk's pixels in `bufs`, a per-chunk ImageData heap cache, about 9.1 MiB extra heap on top of the 6.8 MiB layers, over the plan's 8 MiB limit. QA's kit r1 review required dropping `bufs`. EA issued kit r2: the dirty-rect update shades a fresh raster the size of the rect and puts it on the existing chunk canvas. QA's r2 recheck was **OK TO SEND**. The landed code is that r2 trial. No builder rework.

2. The paste names `ae4098de` as "main at" and already tells the builder to branch from the kit-push, which is code-equal to `ae4098de`. After the kit landed as `76738471`, that branching instruction was still right. No edit to the paste.

3. Counted **144 of 150** is over the **60–90** lines the CEO was told earlier. About half are the new tests; the rest is the dirty-rect, 600-frame, measured-panel and default-variant wiring. The hand-back Size section states this. Not a product fix.

4. The old F3c-T kit smoke is superseded by the T2 kit smoke, because the default plan is 0 then C and no longer includes A. It was not run and its kit folder was not edited.

5. HANDBACK nits, accepted as drift by QA (no edit required): L12 says the hand-back commit message quotes the full tip sha, but the tip message is only `docs(handback): step F3c-T2 r1`; Helpers says four kit files where `SHA256SUMS` lists five; the committed stills and crops, and the four 1× sky shots, drift from the EA previews (status-line frame count, and grass near the statue); the four 4× sky shots are pixel-identical to the EA previews. The builder's proxy dropped counts are labelled "proxy only". The phone run decides the gates (guide Ruling 10).

6. The `s8c-baseline-walk` flake recurred. In Chief Of Staff's read-only verify it failed once at 390 in the suite (shop hero / select / walk) and passed 8/8 on a solo rerun. The kit already recorded this flake. This step changes no maker code. QA says it now goes on the carries list.

There was no builder rework round and no must-fix on the hand-back. One builder round, ChatA, no drift from the r2 trial.

## (e) Do it right first time

- Drop the per-chunk ImageData heap cache. A dirty-rect `shade()` does not read old pixels.
- State the counted total against the 60–90 lines the CEO was told, and say why if it is over.
- Do not run the old F3c-T kit smoke as a gate for this step; use the T2 kit smoke.
- Branch from the kit-push, which is code-equal to the trial base. Counted lines use that kit-push as `<your base>`.
- The phone page is built from the merge and published to gh-pages `f3c-t2/` only after the CEO's typed OK naming that commit. Do not overwrite `device-page/` or `f3c-t/`. Desktop numbers in the hand-back stay labelled "proxy only".
- Four phone runs: both phones, plain and `?cap=60`. No re-soak.

## QA non-blockers carried forward

1. Law 12: `page.ts` L115 `g ?? {}` in `crop4` is unnamed in the F3c-T HANDBACK Decisions note. QA accepted the drift; no edit required. Not a later product carry unless a later step touches `crop4`.
2. Phone watch from F3c-T (QA, proxy only; not blocking): on the builder's desktop proxy table, C chunk rebuild was 19.7 ms against the plan's ≤ 16 ms, and C layer memory was 7.4 MiB against ≤ 8 MiB extra. The F3c-T phone tables then failed chunk rebuild on every run (Red Magic 19.9 / 53.0 / 26.7, S21 19.6 / 20.1 / 21.6). F3c-T2 is the dirty-rect answer to that. The T2 phone gates (worst chunk rebuild ≤ 4 ms on both phones, and the F3c-T limits) are the CEO's four runs on the `f3c-t2/` page, plain and `?cap=60`, no re-soak.
3. The CEO ruled method C, the cached hybrid, on 5 Dec 2026 20:09 London (placement card; Chief Of Staff holds his typed confirmation). F3c-a and F3c-b no longer wait on a method ruling; merging F3c-a is gated on the F3c-T2 phone tables passing the rebuild gate (plan § (i)). The stored sprite `shadow` (r43, CN-030) and the reader's `shadowInvalid` row are F3c-a (the trial reads the manifest). The palette-closure exemption list, the r6b graded-village check (U4), and C2 for units wait for F3c-a/b. Placing oaks and the house in Test is F4b, with the old "pop" tree (CEO 5 Dec, via Chief Of Staff).
4. Earlier carries named in `docs/rebuild/step-f3b-pack.md` and `docs/rebuild/step-f4a-tools.md` remain open: Law 12 size-meta / `moreRow` `String()` fallbacks go to F4b (`stage.ts` L115 and L208 at the F3b merge); D2 runtime `tileFor`; `s6c` should restore the checkpoint fixture after it runs; UX's Ruling 10 toast double-Undo, later polish; later art: the old pre-ART2 tree as its own named object, a shared style module with the house as reference, the parked cel-shaded stone/tree style, and the human-model week after RE.
5. `s8c-baseline-walk` flake: it failed once at 390 in the suite and passed 8/8 solo, as in the kit's own fresh-clone run. It now goes on the carries list. This step changes no maker code.
6. HANDBACK nits accepted as drift, no edit required: L12 tip-sha wording; "four" kit files instead of five; stills drifting from the EA previews; proxy dropped counts labelled proxy only.
7. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plants, kit smoke and the 25 smokes stay Chief Of Staff's; the EA's trial green, plants, smokes and kit smoke stay the EA's; QA's kit-r1 run, r2 recheck, hand-back review and postmerge PASS on merge `6a836313` are QA's runs.

## (f) Rebuild check

From a worktree at `6a836313` (or at `40ac5bfa`, whose `src/`, `tests/`, `tools/` and this step's kit folder match the merge):

```
npm ci && npm run green
# 1314 pass / 0 fail
npx tsc -p tools/tsconfig.json --noEmit
# only the 3 base errors: effect-designer/page.ts L101; maker/home.ts L194 x2
python3 handoff/steps/tests/step-f3c-t2/plants-f3c-t2.py
# 18/18 caught, and every earlier set as the guide lists
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 767384716f098367c367b67caf60c79832e9af53
# rule-8 findings: 0
python3 handoff/steps/tests/step-f3c-t2/handback-paths.py handback/step-f3c-t2
# handback paths: 0 hits
node handoff/steps/tests/step-f3c-t2/smoke.mjs . <port> <shot dir>
# 18 ok lines, SMOKE PASS
# 25 smokes solo at 390 and 360 with the guide's ok counts (s8c may flake once at 390 and pass on a solo rerun)
git add -N . && git diff --numstat 767384716f098367c367b67caf60c79832e9af53 -- . ':!handback/**' ':!package-lock.json'
# 119 + 25 = 144 counted
```

The phone page (not part of green) is rebuilt with `node tools/f3c-trial/build.ts <empty-or-new out folder>` on a clean worktree whose HEAD is `6a836313`. `build.json` must name that commit. Publish to `f3c-t2/` is a later CEO-gated step, not a rebuild gate.

## Blob check
Each file must have exactly this git blob id at `6a836313` (and at `40ac5bfa`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tests/tools/f3c-t2.test.ts` | `35cf3ce9917e0ccf8428100f12315a86932206b3` | 51 (sha256 `6f5265bf…`, verbatim from the kit) |
| `tests/tools/f3c-trial.test.ts` | `b4eace21a2f6957b30f243947faedf662bf9c64e` | 81 (sha256 `7923cfb8…`, verbatim from the kit) |
| `tools/f3c-trial/page.ts` | `1818f76681b89eb5fd0f65302953839b711a1772` | 132 |
| `tools/f3c-trial/sun.ts` | `048a4eaea1cf5c3f370fdeb7a7a2c27d8bb217f4` | 92 |
| `tools/f3c-trial/table.ts` | `039ca90e2d2f621dcdb95826c85327d3c417100e` | 36 |
| `tools/f3c-trial/world.ts` | `e1549d1eb86e72488d73971d3cf2e13d720b0d64` | 46 (unchanged) |
| `tools/f3c-trial/build.ts` | `0fe081f8b9a499118fa0ef42f4784ec7c30b1982` | 39 (unchanged) |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |


## Appendix: full code as merged (step F3c-T2, PR #141)

### `tests/tools/f3c-t2.test.ts` (new)

The whole file at `6a836313` (51 lines, git blob `35cf3ce9917e0ccf8428100f12315a86932206b3`, sha256 `6f5265bfc4fbe7b0ea66efe4e7044395740bd7bc0e34d4cd2345b5cc68f4989b`), new in this step:

```ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { A32, boxOf, dirtyRects, meets, shade, type Caster, type Rgba } from "../../tools/f3c-trial/sun.ts";
import { CAP_MS, DROP, ends, FLOOR, panelMs, panK, table, variantsOf } from "../../tools/f3c-trial/table.ts";
import { SIZE, TILE, trialWorld } from "../../tools/f3c-trial/world.ts";
const ROOT = join(import.meta.dirname, "../.."), read = (p: string): unknown => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const PROJECT = read("data/templates/demo.tileproj/project.json") as { project: { assets: Record<string, unknown> } }, MANIFEST = read("tools/art-bake/pack-manifest.json");
const png = (b: Buffer): { w: number; h: number } => ({ w: b.readUInt32BE(16), h: b.readUInt32BE(20) });
const SIZES = Object.fromEntries(Object.keys(PROJECT.project.assets).map((id) => [id, png(readFileSync(join(ROOT, `data/templates/demo.tileproj/assets/${id}.png`)))]));
const t = trialWorld(PROJECT, MANIFEST, SIZES), MAP = SIZE * TILE, CH = 16 * TILE, side = (c: number): number => Math.min(CH, MAP - c * CH);
const oakAt = (c: number, r: number): Caster => t.casterOf({ assetId: t.ids["oak-400-32"] ?? "", at: { c, r } });
const row = (img: Rgba, dx: number, dy: number, dw: number, y: number): Buffer => Buffer.from(img.data.subarray(((dy + y) * img.w + dx) * 4, ((dy + y) * img.w + dx + dw) * 4));
/** A placement's dirty shade() of each touched rect, against the same rect cropped from a full shade() of the chunk: the touched count and whether every byte matches. */
function dirtyVsFull(before: readonly Caster[], added: Caster): { touched: number; equal: boolean; changed: boolean } {
  const after = [...before, added], touched = dirtyRects(boxOf(added), MAP, CH);
  let equal = true, changed = false;
  for (const [cx, cy, dx, dy, dw, dh] of touched) {
    const r = [cx * CH + dx, cy * CH + dy, cx * CH + dx + dw, cy * CH + dy + dh] as const;
    const patch = shade(after.filter((c) => meets(c, r)), r[0], r[1], dw, dh), full = shade(after, cx * CH, cy * CH, side(cx), side(cy)), was = shade(before, cx * CH, cy * CH, side(cx), side(cy));
    for (let y = 0; y < dh; y += 1) {
      const got = Buffer.from(patch.data.subarray(y * dw * 4, (y + 1) * dw * 4));
      equal = equal && row(full, dx, dy, dw, y).equals(got);
      changed = changed || !row(was, dx, dy, dw, y).equals(got);
    }
  }
  return { touched: touched.length, equal, changed };
}
test("dirty-rect rebuild equals a full rebuild byte for byte: a shadow across a chunk edge, and one over existing shadows of both alphas (F3c-T2)", () => {
  const statics = t.world.objects.map(t.casterOf), crossing = oakAt(15, 5), over = oakAt(21, 2), contact = { ...over, a32: A32.contact, shapes: [["e", 0, -3, 12, 4]] as const };
  assert.deepEqual(dirtyVsFull(statics, crossing), { touched: 2, equal: true, changed: true });
  assert.deepEqual(dirtyVsFull([contact, ...statics], over), { touched: 1, equal: true, changed: true });
  const lit = shade([contact, ...statics], 640, 64, 64, 48);
  assert.ok(Array.from({ length: 64 * 48 }, (_, i) => lit.data[i * 4 + 3] ?? 0).some((a) => a === 64) && lit.data.includes(96));
});
test("a dirty shade() matches the crop of a full shade(); dirtyRects clips to chunks and the map edge; boxOf covers every shape, padded 1 px; meets is the box test", () => {
  const disc: Caster = { x: 112, y: 120, k: 1, a32: A32.cast, shapes: [["e", 0, 0, 6, 6]] }, r = [110, 110, 130, 130] as const;
  const patch = shade([disc], r[0], r[1], 20, 20), ref = shade([disc], 100, 100, 40, 40), px = (img: Rgba, x: number, y: number): number[] => [...img.data.subarray((y * img.w + x) * 4, (y * img.w + x) * 4 + 4)];
  assert.deepEqual([px(patch, 2, 10), px(ref, 12, 20), (px(ref, 12, 20)[3] ?? 0) > 0, meets(disc, r), meets(disc, [0, 0, 10, 10]), meets(disc, [110, 0, 130, 10]), meets(disc, [0, 110, 10, 130])], [px(ref, 12, 20), px(patch, 2, 10), true, true, false, false, false]);
  assert.deepEqual([dirtyRects([500, 10, 530, 20], MAP, CH), dirtyRects([1270, 1270, 1300, 1300], MAP, CH), dirtyRects(boxOf({ ...disc, shapes: [] }), MAP, CH)], [[[0, 0, 500, 10, 12, 10], [1, 0, 0, 10, 18, 10]], [[2, 2, 246, 246, 10, 10]], []]);
  assert.deepEqual(boxOf({ ...disc, shapes: [["e", 0, 0, 2, 2], ["e", 10, 0, 2, 2]] }), [109, 117, 125, 123]);
});
test("conditions run to 600 drawn frames and their minimum time, capped at 30 s; the pan ping-pongs; 0 and C by default; the measured panel and the cap flag (F3c-T2)", () => {
  assert.deepEqual([FLOOR, CAP_MS, ends(10_000, 599, 10_000, true, FLOOR, CAP_MS), ends(10_000, 600, 10_000, true, FLOOR, CAP_MS), ends(9_999, 900, 10_000, true, FLOOR, CAP_MS), ends(12_000, 900, 5_000, false, FLOOR, CAP_MS), ends(30_000, 10, 5_000, true, FLOOR, CAP_MS)], [600, 30_000, "run", "done", "run", "run", "capped"]);
  assert.deepEqual([0, 3_000, 6_000, 9_000, 12_000, 15_000].map((ms) => panK(ms, 6_000)), [0, 0.5, 1, 0.5, 0, 0.5]);
  assert.deepEqual([variantsOf(null), variantsOf("0AC"), variantsOf("CA")], [["0", "C"], ["0", "A", "C"], ["A", "C"]]);
  const rows = [{ variant: "C", cond: "still", ms: [1], gaps: [20, 20, 20], capped: false }, { variant: "0", cond: "still", ms: [1], gaps: [8, 8, 30], capped: false }, { variant: "0", cond: "pan", ms: [1, 1], gaps: [8], capped: true }];
  const text = table("F3c-T2 · test", rows, []).split("\n");
  assert.deepEqual([panelMs(rows), DROP.panel, text[1]?.startsWith("panel 8.0 ms (125 Hz)"), text[3], text[5]], [8, 1.5, true, "C still 1 1.0 1.0 1.0 1.0 | 3 0 of 3", "0 pan 2 1.0 1.0 1.0 1.0 | 0 0 of 1 CAPPED-30s-UNDER-600"]);
});
```

### `tests/tools/f3c-trial.test.ts` (edited)

The exact diff from `76738471` to `6a836313` (4 insertions, 4 deletions), then the whole file at `6a836313` (81 lines, git blob `b4eace21a2f6957b30f243947faedf662bf9c64e`, sha256 `7923cfb810a6c181209f8cbff42ed3b56a42d1980869f3a1bb0334d618e94c33`):

```diff
diff --git a/tests/tools/f3c-trial.test.ts b/tests/tools/f3c-trial.test.ts
index dfe003d..b4eace2 100644
--- a/tests/tools/f3c-trial.test.ts
+++ b/tests/tools/f3c-trial.test.ts
@@ -60,13 +60,13 @@ test("the C3/C4 crop: the oak's shadow overlaps the house's shadow at one alpha,
   const both = Array.from({ length: 160 * 128 }, (_, i) => [house?.data[i * 4 + 3] ?? 0, oak?.data[i * 4 + 3] ?? 0]);
   assert.deepEqual([both.some(([a, b]) => (a ?? 0) > 0 && (b ?? 0) > 0), t.unitsAt(0, false).some((u) => Math.abs(u.at.c - CROP.oak[0]) <= 3 && u.at.r === CROP.lane[1])], [true, true]);
 });
-test("the table: percentiles, drops over 12.5 ms and 25 ms, nine result rows and three memory rows (plan § (i) metrics)", () => {
+test("the table: percentiles, drops over 1.5 measured panel intervals and 25 ms, the panel line, nine result rows and three memory rows (plan § (i) metrics; F3c-T2)", () => {
   assert.deepEqual(stats([5, 1, 3, 2, 4]), { n: 5, p50: 3, p95: 5, p99: 5, max: 5 });
-  assert.deepEqual([dropped([8, 13, 26, 12.5], DROP.hz120), dropped([8, 13, 26, 25], DROP.hz60)], [2, 1]);
-  const rows = ["0", "A", "C"].flatMap((variant) => ["still", "pan", "place"].map((cond) => ({ variant, cond, ms: [1, 2], gaps: [16, 30] })));
+  assert.deepEqual([dropped([8, 13, 26, 12], DROP.panel * 8), dropped([8, 13, 26, 25], DROP.hz60)], [2, 1]);
+  const rows = ["0", "A", "C"].flatMap((variant) => ["still", "pan", "place"].map((cond) => ({ variant, cond, ms: [1, 2], gaps: [16, 16, 30], capped: false })));
   const mem = { mb: 1, layerMb: 0, builds: 2, layerBuilds: 0, heapMb: null, firstMs: 5, chunkMs: null, lost: false };
   const text = table("F3c-T · test", rows, ["0", "A", "C"].map((variant) => ({ ...mem, variant }))).split("\n");
-  assert.deepEqual([text.length, text[2], text[12], text.at(-1)?.startsWith("Android graphics memory")], [16, "0 still 2 2.0 2.0 2.0 2.0 | 2 1 of 2", "0 1.0 0.0 2 0 n/a 5.0 - no", true]);
+  assert.deepEqual([text.length, text[1], text[3], text[13], text.at(-1)?.startsWith("Android graphics memory")], [17, "panel 16.0 ms (63 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel", "0 still 2 2.0 2.0 2.0 2.0 | 1 1 of 3", "0 1.0 0.0 2 0 n/a 5.0 - no", true]);
 });
 test("the phone build: one static folder with the page, JSON inlined, the ten pack PNGs byte for byte and no maker code; a non-empty folder is refused", () => {
   const dir = mkdtempSync(join(tmpdir(), "f3c-t-")), out = join(dir, "out"), names = Object.keys((JSON.parse(build(out, "a".repeat(40))) as { files: Record<string, string> }).files), pngs = names.filter((n) => n.endsWith(".png"));
```

```ts
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { canvas2d } from "../../src/runtime/canvas/canvas2d.ts";
import { fitView } from "../../src/runtime/render/index.ts";
import { build, ENTRY } from "../../tools/f3c-trial/build.ts";
import { A32, alpha8, INK, RINGS, screen, shade, shafts, sky, type Caster } from "../../tools/f3c-trial/sun.ts";
import { DROP, dropped, stats, table } from "../../tools/f3c-trial/table.ts";
import { CROP, HOUSES, OAKS, POND, PONDS, SIZE, trialWorld } from "../../tools/f3c-trial/world.ts";
import { FakeCanvas } from "../runtime/canvas/fake-canvas.ts";
type Obj = Record<string, unknown>;
const ROOT = join(import.meta.dirname, "../..");
const read = (p: string): unknown => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const PROJECT = read("data/templates/demo.tileproj/project.json"), MANIFEST = read("tools/art-bake/pack-manifest.json");
const png = (b: Buffer): { w: number; h: number } => ({ w: b.readUInt32BE(16), h: b.readUInt32BE(20) }), ASSETS = Object.keys((PROJECT as { project: { assets: Obj } }).project.assets);
const SIZES = Object.fromEntries(ASSETS.map((id) => [id, png(readFileSync(join(ROOT, `data/templates/demo.tileproj/assets/${id}.png`)))]));
const at = (img: { w: number; data: Uint8ClampedArray }, x: number, y: number): number[] => [...img.data.subarray((y * img.w + x) * 4, (y * img.w + x) * 4 + 4)];
const disc = (x: number, y: number, k: number, a32: number): Caster => ({ x, y, k, a32, shapes: [["e", 0, -10, 3, 3]] });
test("multiply reaches the canvas as its own composite op and is reset after the draw; normal and add are unchanged (F3c-T)", () => {
  const view = new FakeCanvas(), sheet = { w: 4, h: 4, px: new Uint32Array(16).fill(0xff808080) }, r = canvas2d(view, { images: () => sheet, makeCanvas: () => new FakeCanvas() });
  r.beginFrame(fitView(8, 8, 1, 4, 4), "#000000");
  for (const op of ["multiply", "normal", "add"] as const) r.drawImage("s", 0, 0, 4, 4, 0, 0, 4, 4, op, false);
  r.endFrame();
  assert.deepEqual(view.log.map((row) => row.op), ["multiply", "source-over", "lighter"]);
  assert.equal(view.state.op, "source-over");
});
test("shadow shapes: foot origin, x right, y down, scaled by k; overlaps keep the larger alpha and never stack (r43, DSK D4)", () => {
  const one = shade([disc(20, 40, 1, A32.cast)], 0, 0, 40, 60), two = shade([disc(20, 40, 2, A32.cast)], 0, 0, 40, 60);
  assert.deepEqual([at(one, 20, 30), at(one, 20, 50)[3], at(two, 20, 20)[3], at(two, 20, 30)[3], at(two, 25, 20)[3]], [[...INK.shade, 64], 0, 64, 0, 64]);
  const merged = shade([disc(20, 40, 1, A32.cast), disc(21, 40, 1, A32.cast), disc(20, 41, 1, A32.contact)], 0, 0, 40, 60);
  assert.deepEqual([at(merged, 20, 27)[3], at(merged, 20, 31)[3], alpha8(A32.cast), alpha8(A32.contact)], [64, 96, 64, 96]);
  const poly = shade([{ x: 10, y: 10, k: 1, a32: A32.cast, shapes: [["p", [[0, 0], [6, 0], [6, 4], [0, 4]]]] }], 0, 0, 20, 20);
  assert.deepEqual([at(poly, 12, 12)[3], at(poly, 16, 12)[3], at(poly, 12, 9)[3]], [64, 0, 0]);
  assert.equal(new Set(Array.from({ length: 40 * 60 }, (_, i) => merged.data[i * 4 + 3])).size, 3);
});
test("shafts, grade and vignette, and the sky band use only the ruled whole-32nd alphas (DSK D4, UX U3)", () => {
  const sh = shafts(0, 0, 256, 4), alphas = new Set(Array.from({ length: 256 * 4 }, (_, i) => sh.data[i * 4 + 3]));
  assert.deepEqual([[...alphas].sort((a, b) => (a ?? 0) - (b ?? 0)), at(sh, 3, 0)[3], at(sh, 129, 0)[3], at(sh, 10, 0)[3], at(sh, 11, 0)[3], at(sh, 40, 0)[3]], [[0, 16, 32], 32, 32, 16, 0, 0]);
  const v = screen(100, 100), grade = [0, 1, 2].map((ch) => Math.round(255 * (1 - (A32.grade / 32) * (1 - (INK.grade[ch] ?? 0) / 255))));
  assert.deepEqual([at(v, 50, 50).slice(0, 3), at(v, 50, 50)[3], RINGS.length, A32.vignette.length], [grade, 255, 3, 3]);
  assert.equal(new Set(Array.from({ length: 100 }, (_, i) => at(v, i, 50)[0])).size, 4);
  const band = sky(16, 32, 0, 0), rowCover = (img: typeof band, y: number): number => Array.from({ length: 16 }, (_, x) => ((at(img, x, y)[3] ?? 0) > 0 ? 1 : 0) as number).reduce((a, b) => a + b, 0);
  assert.deepEqual([band.h, rowCover(band, 0), rowCover(band, 28), at(band, 0, 0)[3], alpha8(A32.sky)], [32, 16, 4, 48, 48]);
  assert.deepEqual(at(sky(16, 32, 1, 0), 0, 20), at(band, 1, 20));
  assert.notDeepEqual([0, 1, 2, 3].map((x) => at(sky(16, 32, 0, 0), x, 20)[3]), [0, 1, 2, 3].map((x) => at(sky(16, 32, 1, 0), x, 20)[3]));
});
test("the trial map: 40 × 40 at 32 px, 392 pond cells re-tiled with edges, 100 oaks, 10 houses and 10 walking units = 120 casters (UX U5)", () => {
  const t = trialWorld(PROJECT, MANIFEST, SIZES), tiles = t.world.layers[0]?.tiles ?? [], names = t.world.objects.map((o) => Object.entries(t.ids).find(([, id]) => id === o.assetId)?.[0]);
  assert.deepEqual([t.world.cols, t.world.rows, t.world.tileW, tiles.length, tiles.includes(null), PONDS.length * POND * POND], [SIZE, SIZE, 32, 1600, false, 392]);
  assert.ok(new Set(tiles).size > 2);
  assert.deepEqual([names.filter((n) => n?.startsWith("oak")).length, names.filter((n) => n === "house-red-32").length, t.unitsAt(0, false).length, OAKS, HOUSES.length], [100, 10, 10, 100, 10]);
  const oak = t.casterOf({ assetId: t.ids["oak-400-32"] ?? "", at: { c: 1, r: 1 } }), units = t.unitsAt(0, false), unit = t.contactOf(units[0] ?? { id: "", sprite: "", at: { c: 0, r: 0 }, offset: null, facing: null, alive: true });
  assert.deepEqual([oak.x, oak.y, oak.k, oak.a32, oak.shapes.length, unit.k, unit.a32, unit.shapes[0]?.[0]], [48, 64, 1.08, A32.cast, 1, 1, A32.contact, "e"]);
  assert.deepEqual([t.unitsAt(500, true)[0]?.at.r, t.unitsAt(500, false)[0]?.at.r, t.unitsAt(500, false)[0]?.action], [CROP.lane[1] + 1, CROP.lane[1], "walk"]);
});
test("the C3/C4 crop: the oak's shadow overlaps the house's shadow at one alpha, and a unit walks beside them (UX U5)", () => {
  const t = trialWorld(PROJECT, MANIFEST, SIZES), [house, oak] = ([["house-red-32", HOUSES[0]], ["oak-400-32", CROP.oak]] as const).map(([n, [c, r]]) => shade([t.casterOf({ assetId: t.ids[n] ?? "", at: { c, r } })], 576, 32, 160, 128));
  const both = Array.from({ length: 160 * 128 }, (_, i) => [house?.data[i * 4 + 3] ?? 0, oak?.data[i * 4 + 3] ?? 0]);
  assert.deepEqual([both.some(([a, b]) => (a ?? 0) > 0 && (b ?? 0) > 0), t.unitsAt(0, false).some((u) => Math.abs(u.at.c - CROP.oak[0]) <= 3 && u.at.r === CROP.lane[1])], [true, true]);
});
test("the table: percentiles, drops over 1.5 measured panel intervals and 25 ms, the panel line, nine result rows and three memory rows (plan § (i) metrics; F3c-T2)", () => {
  assert.deepEqual(stats([5, 1, 3, 2, 4]), { n: 5, p50: 3, p95: 5, p99: 5, max: 5 });
  assert.deepEqual([dropped([8, 13, 26, 12], DROP.panel * 8), dropped([8, 13, 26, 25], DROP.hz60)], [2, 1]);
  const rows = ["0", "A", "C"].flatMap((variant) => ["still", "pan", "place"].map((cond) => ({ variant, cond, ms: [1, 2], gaps: [16, 16, 30], capped: false })));
  const mem = { mb: 1, layerMb: 0, builds: 2, layerBuilds: 0, heapMb: null, firstMs: 5, chunkMs: null, lost: false };
  const text = table("F3c-T · test", rows, ["0", "A", "C"].map((variant) => ({ ...mem, variant }))).split("\n");
  assert.deepEqual([text.length, text[1], text[3], text[13], text.at(-1)?.startsWith("Android graphics memory")], [17, "panel 16.0 ms (63 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel", "0 still 2 2.0 2.0 2.0 2.0 | 1 1 of 3", "0 1.0 0.0 2 0 n/a 5.0 - no", true]);
});
test("the phone build: one static folder with the page, JSON inlined, the ten pack PNGs byte for byte and no maker code; a non-empty folder is refused", () => {
  const dir = mkdtempSync(join(tmpdir(), "f3c-t-")), out = join(dir, "out"), names = Object.keys((JSON.parse(build(out, "a".repeat(40))) as { files: Record<string, string> }).files), pngs = names.filter((n) => n.endsWith(".png"));
  writeFileSync(join(dir, "x"), "");
  assert.deepEqual([names.includes("tools/f3c-trial/page.js"), names.includes("data/templates/demo.tileproj/project.json.js"), names.some((n) => n.includes("tools/maker")), pngs.length, pngs.every((n) => readFileSync(join(out, n)).equals(readFileSync(join(ROOT, n))))], [true, true, false, 10, true]);
  assert.match(readFileSync(join(out, "index.html"), "utf8"), /src="\.\/tools\/f3c-trial\/page\.js"/);
  assert.throws(() => build(dir, "a".repeat(40)), /not empty/);
  mkdirSync(dirname(join(dir, "r", ENTRY)), { recursive: true });
  writeFileSync(join(dir, "r", ENTRY), 'import "../maker/home.ts";\n');
  assert.throws(() => build(join(dir, "o"), "a".repeat(40), join(dir, "r")), /build: tools\/maker\/home\.ts/);
  rmSync(dir, { recursive: true, force: true });
});
```

### `tools/f3c-trial/page.ts` (edited)

The exact diff from `76738471` to `6a836313` (27 insertions, 15 deletions), then the whole file at `6a836313` (132 lines, git blob `1818f76681b89eb5fd0f65302953839b711a1772`, sha256 `27645fa89cb6275b62b00ef55e06fc95300e88dd7b0ae9601ec656e6d264a9d3`):

```diff
diff --git a/tools/f3c-trial/page.ts b/tools/f3c-trial/page.ts
index 04ca075..1818f76 100644
--- a/tools/f3c-trial/page.ts
+++ b/tools/f3c-trial/page.ts
@@ -5,19 +5,19 @@ import { createDriver, type Driver, type HostCanvas, type HostEnv } from "../../
 import { fitView, type Band, type DrawOp, type Fit, type Overlay } from "../../src/runtime/render/index.ts";
 import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/runtime/scene/world-scene.ts";
 import { floorS } from "../play-stage/camera-touch.ts";
-import { screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
-import { CONDS, table, VARIANTS, type Mem, type Row } from "./table.ts";
+import { boxOf, dirtyRects, meets, screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
+import { CAP_MS, CONDS, ends, FLOOR, panK, table, variantsOf, type Mem, type Row } from "./table.ts";
 import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
-/** F3c-T phone trial (plan § (i)): variants 0, A and C, each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each run, smokes only). */
+/** F3c-T2 phone trial (plan § (i)): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
 const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
 const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
-const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 };
+const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0;
 const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
 const pics = new Map<string, ImageBitmap>(), layers = new Map<string, OffscreenCanvas>();
 for (const id of Object.keys(project.project.assets)) pics.set(id, await createImageBitmap(await (await fetch(new URL(`../../data/templates/demo.tileproj/assets/${id}.png`, import.meta.url))).blob()));
 const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) => [id, { w: b.width, h: b.height }]));
 const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
-const plan = SHOT !== null ? [["C", "still"] as const] : VARIANTS.flatMap((v) => CONDS.map((c) => [v, c] as const));
+const plan = SHOT !== null ? [["C", "still"] as const] : variantsOf(q.get("variants")).flatMap((v) => CONDS.map((c) => [v, c] as const));
 const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
 const ms: number[] = [], gaps: number[] = [];
 let at = 0, done = false, driver: Driver | undefined, run = fresh(), cam = { x: 0, y: 0, s: 1, padX: 0, padY: 0 };
@@ -36,6 +36,17 @@ const buildChunk = (cx: number, cy: number): void => {
   const x0 = cx * CHUNK_PX, y0 = cy * CHUNK_PX, w = Math.min(CHUNK_PX, SIZE * TILE - x0), h = Math.min(CHUNK_PX, SIZE * TILE - y0);
   put(`c:s:${cx},${cy}`, shade(statics(), x0, y0, w, h));
 };
+/** C's placement update: every chunk the new caster's padded shadow box touches gets a fresh shade() of just that rect (casters that meet it), put at (dx, dy) on the existing chunk canvas. No heap cache. */
+const touch = (obj: SceneObject): void => {
+  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(boxOf(trial.casterOf(obj)), SIZE * TILE, CHUNK_PX)) {
+    const r = [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh] as const, ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
+    for (const dest of ctx === null || ctx === undefined ? [] : [ctx]) {
+      const img = shade(statics().filter((c) => meets(c, r)), r[0], r[1], dw, dh);
+      dest.putImageData(new ImageData(img.data, dw, dh), dx, dy);
+      run.layerBuilds += 1;
+    }
+  }
+};
 /** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
 function fitNow(): Fit {
   const w = Math.round(board.clientWidth * devicePixelRatio), h = Math.round(board.clientHeight * devicePixelRatio);
@@ -57,12 +68,12 @@ function ours(variant: string, x: number, y: number, fit: Fit, units: readonly S
 }
 const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
   const [variant, cond] = plan[at] ?? ["C", "still"], el = performance.now() - run.t0, fit = fitNow(), maxX = Math.max(0, SIZE * TILE - fit.artW), maxY = Math.max(0, SIZE * TILE - fit.artH);
-  const k = Math.min(1, el / (MS["pan"] ?? 1) / SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
+  const k = panK(el, (MS["pan"] ?? 1) * SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
   const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
   for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
-    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now();
-    run.objects = [...run.objects, { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } }];
-    for (const [cx, cy] of variant === "C" ? [[Math.floor(c / 16), Math.floor(r / 16)] as const] : []) buildChunk(cx, cy);
+    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now(), obj = { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } };
+    run.objects = [...run.objects, obj];
+    for (const placed of variant === "C" ? [obj] : []) touch(placed);
     run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? 0, performance.now() - start) : null;
   }
   const units = trial.unitsAt(clock.now(), cond === "still"), scene = link.scene({ ...trial.world, objects: run.objects, units }, { tMs: clock.now(), stepMs: clock.stepMs });
@@ -82,11 +93,12 @@ function boot(): void {
   driver.start();
 }
 function advance(): void {
-  const [variant, cond] = plan[at] ?? ["C", "still"], dur = variant === "C" && cond === "still" && SOAK > 0 ? SOAK : (MS[cond] ?? 0) * SCALE, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
-  run.heap = typeof used === "number" ? Math.max(run.heap ?? 0, used / 1_048_576) : run.heap;
-  read.textContent = `F3c-T trial: variant ${variant}, ${cond}, ${Math.floor((performance.now() - run.t0) / 1000)} s (${at + 1} of ${plan.length})`;
-  if (SHOT !== null || done || performance.now() - run.t0 < dur || driver === undefined) return;
-  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0) });
+  const [variant, cond] = plan[at] ?? ["C", "still"], soak = variant === "C" && cond === "still" && SOAK > 0, el = performance.now() - run.t0, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
+  run.heap = typeof used === "number" ? used / 1_048_576 : run.heap;
+  read.textContent = `F3c-T2 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
+  const state = soak ? (el >= SOAK ? "done" : "run") : ends(el, ms.length, (MS[cond] ?? 0) * SCALE, cond !== "place" || run.placed >= PLACE.length, MIN_FRAMES, CAP_MS * SCALE);
+  if (SHOT !== null || done || state === "run" || driver === undefined) return;
+  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0), capped: state === "capped" });
   Object.assign(run, { prevTs: -1, t0: performance.now() });
   at += 1;
   if (plan[at]?.[0] === variant) return;
@@ -94,7 +106,7 @@ function advance(): void {
   if (at < plan.length) return boot();
   driver.dispose();
   done = true;
-  read.textContent = table(`F3c-T · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
+  read.textContent = table(`F3c-T2 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
   copy.hidden = false;
 }
 /** Drawn-frame ms is the time spent in a rAF callback that drew (view() builds included); gaps are every rAF interval. */
```

```ts
import project from "../../data/templates/demo.tileproj/project.json" with { type: "json" };
import manifest from "../art-bake/pack-manifest.json" with { type: "json" };
import { createClock } from "../../src/core/clock/index.ts";
import { createDriver, type Driver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { fitView, type Band, type DrawOp, type Fit, type Overlay } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/runtime/scene/world-scene.ts";
import { floorS } from "../play-stage/camera-touch.ts";
import { boxOf, dirtyRects, meets, screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
import { CAP_MS, CONDS, ends, FLOOR, panK, table, variantsOf, type Mem, type Row } from "./table.ts";
import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
/** F3c-T2 phone trial (plan § (i)): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0;
const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
const pics = new Map<string, ImageBitmap>(), layers = new Map<string, OffscreenCanvas>();
for (const id of Object.keys(project.project.assets)) pics.set(id, await createImageBitmap(await (await fetch(new URL(`../../data/templates/demo.tileproj/assets/${id}.png`, import.meta.url))).blob()));
const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) => [id, { w: b.width, h: b.height }]));
const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
const plan = SHOT !== null ? [["C", "still"] as const] : variantsOf(q.get("variants")).flatMap((v) => CONDS.map((c) => [v, c] as const));
const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
const ms: number[] = [], gaps: number[] = [];
let at = 0, done = false, driver: Driver | undefined, run = fresh(), cam = { x: 0, y: 0, s: 1, padX: 0, padY: 0 };
const put = (id: string, img: Rgba): void => {
  const old = layers.get(id), c = old !== undefined && old.width === img.w && old.height === img.h ? old : new OffscreenCanvas(img.w, img.h);
  c.getContext("2d")?.putImageData(new ImageData(img.data, img.w, img.h), 0, 0);
  layers.set(id, c);
  run.layerBuilds += 1;
};
const lay = (band: Exclude<Band, "base">, id: string, x: number, y: number, op: DrawOp): Overlay => ({ band, sheet: { id, columns: 1, fw: layers.get(id)?.width ?? 1, fh: layers.get(id)?.height ?? 1 }, x, y, op });
const statics = (): ReturnType<typeof trial.casterOf>[] => run.objects.map(trial.casterOf);
const chunks = Array.from({ length: Math.ceil(SIZE / 16) ** 2 }, (_, i) => [i % Math.ceil(SIZE / 16), Math.floor(i / Math.ceil(SIZE / 16))] as const);
/** World-px starts of the shaft tiles that cover [a, a + n): the shaft pattern repeats every SHAFT.period px in x and y, so C draws one cached period tile, not a map-sized layer. */
const span = (a: number, n: number): number[] => Array.from({ length: Math.floor((a + n) / SHAFT.period) - Math.floor(a / SHAFT.period) + 1 }, (_, i) => (Math.floor(a / SHAFT.period) + i) * SHAFT.period);
const buildChunk = (cx: number, cy: number): void => {
  const x0 = cx * CHUNK_PX, y0 = cy * CHUNK_PX, w = Math.min(CHUNK_PX, SIZE * TILE - x0), h = Math.min(CHUNK_PX, SIZE * TILE - y0);
  put(`c:s:${cx},${cy}`, shade(statics(), x0, y0, w, h));
};
/** C's placement update: every chunk the new caster's padded shadow box touches gets a fresh shade() of just that rect (casters that meet it), put at (dx, dy) on the existing chunk canvas. No heap cache. */
const touch = (obj: SceneObject): void => {
  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(boxOf(trial.casterOf(obj)), SIZE * TILE, CHUNK_PX)) {
    const r = [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh] as const, ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
    for (const dest of ctx === null || ctx === undefined ? [] : [ctx]) {
      const img = shade(statics().filter((c) => meets(c, r)), r[0], r[1], dw, dh);
      dest.putImageData(new ImageData(img.data, dw, dh), dx, dy);
      run.layerBuilds += 1;
    }
  }
};
/** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
function fitNow(): Fit {
  const w = Math.round(board.clientWidth * devicePixelRatio), h = Math.round(board.clientHeight * devicePixelRatio);
  if (board.width !== w || board.height !== h) {
    Object.assign(board, { width: w, height: h });
  }
  return fitView(w, h, floorS(devicePixelRatio, { w: TILE, h: TILE }), TILE, TILE);
}
/** Variant 0 has no layers. A rebuilds the view-sized layers on every drawn frame; C builds the shade chunk layers on map change, the shaft period tile once, and the screen layers on fit change. Unit contact shadows are stamped per frame in A and C. */
function ours(variant: string, x: number, y: number, fit: Fit, units: readonly SceneUnit[]): Overlay[] {
  if (variant === "0") return [];
  const band = UNDER ? "fxGround" : "wash", v = variant === "A" ? "a" : "c", world = SKY === "world", a = variant === "A";
  for (const [id, img] of a ? ([["a:s", () => shade(statics(), x, y, fit.artW, fit.artH)], ["a:h", () => shafts(x, y, fit.artW, fit.artH)]] as const) : []) put(id, img());
  for (const id of a || layers.get("c:v")?.width !== fit.artW || layers.get("c:v")?.height !== fit.artH ? [`${v}:v`] : []) put(id, screen(fit.artW, fit.artH));
  for (const id of a || layers.get("c:k") === undefined ? [`${v}:k`] : []) put(id, sky(world && !a ? SIZE * TILE : fit.artW, TILE, world && a ? x : 0, 0));
  const base = a ? [lay(band, "a:s", x, y, "multiply"), lay("wash", "a:h", x, y, "add")] : [...chunks.map(([cx, cy]) => lay(band, `c:s:${cx},${cy}`, cx * CHUNK_PX, cy * CHUNK_PX, "multiply")), ...span(x, fit.artW).flatMap((tx) => span(y, fit.artH).map((ty) => lay("wash", "c:h", tx, ty, "add")))];
  const dots = units.map((u) => lay("fxGround", `dot:${u.sprite}`, Math.round(trial.contactOf(u).x) - TILE / 2, Math.round(trial.contactOf(u).y) - TILE / 4, "multiply"));
  return [...base, ...dots, lay("wash", `${v}:v`, x, y, "multiply"), lay("wash", `${v}:k`, world && !a ? 0 : x, world ? 0 : y, "normal")];
}
const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
  const [variant, cond] = plan[at] ?? ["C", "still"], el = performance.now() - run.t0, fit = fitNow(), maxX = Math.max(0, SIZE * TILE - fit.artW), maxY = Math.max(0, SIZE * TILE - fit.artH);
  const k = panK(el, (MS["pan"] ?? 1) * SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
  const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
  for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now(), obj = { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } };
    run.objects = [...run.objects, obj];
    for (const placed of variant === "C" ? [obj] : []) touch(placed);
    run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? 0, performance.now() - start) : null;
  }
  const units = trial.unitsAt(clock.now(), cond === "still"), scene = link.scene({ ...trial.world, objects: run.objects, units }, { tMs: clock.now(), stepMs: clock.stepMs });
  cam = { x, y, s: fit.s, padX: fit.padX, padY: fit.padY };
  return { scene: { ...scene, overlays: [...scene.overlays, ...ours(variant, x, y, fit, units)] }, x, y, s: fit.s };
};
const load = (id: string): Promise<object> => (pics.get(id) ?? layers.get(id)) === undefined ? Promise.reject(new Error(`f3c-trial: no picture ${id}`)) : Promise.resolve(pics.get(id) ?? layers.get(id) ?? {});
function boot(): void {
  driver?.dispose();
  layers.clear();
  run = fresh();
  const variant = plan[at]?.[0] ?? "C";
  for (const u of variant === "0" ? [] : trial.unitsAt(0, false)) put(`dot:${u.sprite}`, shade([{ ...trial.contactOf(u), x: TILE / 2, y: TILE / 4 }], 0, 0, TILE, TILE / 2));
  for (const [cx, cy] of variant === "C" ? chunks : []) buildChunk(cx, cy);
  for (const id of variant === "C" ? ["c:h"] : []) put(id, shafts(0, 0, SHAFT.period, SHAFT.period));
  driver = createDriver({ env, canvas: board as unknown as HostCanvas, clock, clear: "#0d1220", load, view, ...(q.get("cap") === "60" ? { capFps: 60 } : {}) });
  driver.start();
}
function advance(): void {
  const [variant, cond] = plan[at] ?? ["C", "still"], soak = variant === "C" && cond === "still" && SOAK > 0, el = performance.now() - run.t0, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
  run.heap = typeof used === "number" ? used / 1_048_576 : run.heap;
  read.textContent = `F3c-T2 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
  const state = soak ? (el >= SOAK ? "done" : "run") : ends(el, ms.length, (MS[cond] ?? 0) * SCALE, cond !== "place" || run.placed >= PLACE.length, MIN_FRAMES, CAP_MS * SCALE);
  if (SHOT !== null || done || state === "run" || driver === undefined) return;
  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0), capped: state === "capped" });
  Object.assign(run, { prevTs: -1, t0: performance.now() });
  at += 1;
  if (plan[at]?.[0] === variant) return;
  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, lost: driver.backend.stats.lost });
  if (at < plan.length) return boot();
  driver.dispose();
  done = true;
  read.textContent = table(`F3c-T2 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
  copy.hidden = false;
}
/** Drawn-frame ms is the time spent in a rAF callback that drew (view() builds included); gaps are every rAF interval. */
function tick(cb: (ts: number) => void, ts: number): void {
  const before = driver?.stats.draws ?? 0, start = performance.now();
  cb(ts);
  const drew = (driver?.stats.draws ?? 0) > before, end = performance.now();
  ms.push(...(drew ? [end - start] : []));
  gaps.push(...(run.prevTs >= 0 ? [ts - run.prevTs] : []));
  Object.assign(run, { prevTs: ts, firstMs: drew && run.firstMs === 0 ? end - run.bootAt : run.firstMs });
  advance();
}
const env = { requestAnimationFrame: (cb: (ts: number) => void): number => window.requestAnimationFrame((ts) => tick(cb, ts)), cancelAnimationFrame: (id: number): void => window.cancelAnimationFrame(id), document, OffscreenCanvas, get devicePixelRatio() { return devicePixelRatio; } } as unknown as HostEnv;
copy.addEventListener("click", () => void navigator.clipboard.writeText(read.textContent));
/** For the smokes: the camera, the result and a 4× nearest-neighbour crop of the board in device px. */
const crop4 = (x: number, y: number, w: number, h: number): string => {
  const out = Object.assign(document.createElement("canvas"), { width: w * 4, height: h * 4 }), g = out.getContext("2d");
  Object.assign(g ?? {}, { imageSmoothingEnabled: false });
  g?.drawImage(board, x, y, w, h, 0, 0, w * 4, h * 4);
  return out.toDataURL("image/png");
};
Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });
boot();
```

### `tools/f3c-trial/sun.ts` (edited)

The exact diff from `76738471` to `6a836313` (19 insertions, 0 deletions), then the whole file at `6a836313` (92 lines, git blob `048a4eaea1cf5c3f370fdeb7a7a2c27d8bb217f4`, sha256 `b6546cf4441d126345d7e69a6c86250e27168e107ad029a41cb20a098d88ca3e`):

```diff
diff --git a/tools/f3c-trial/sun.ts b/tools/f3c-trial/sun.ts
index 749d5db..048a4ea 100644
--- a/tools/f3c-trial/sun.ts
+++ b/tools/f3c-trial/sun.ts
@@ -41,6 +41,25 @@ export function shade(casters: readonly Caster[], x0: number, y0: number, w: num
   }
   return out;
 }
+/** A world-px rect [x0, y0, x1, y1), end exclusive (F3c-T2 dirty rects). */
+export type Rect = readonly [number, number, number, number];
+/** A caster's world-px box: the union of its shapes' boxes, padded 1 px. No shapes gives an empty rect. */
+export function boxOf(c: Caster): Rect {
+  const bs = c.shapes.map((s) => box(c, s));
+  if (bs.length === 0) return [0, 0, 0, 0];
+  return [Math.min(...bs.map((b) => b[0])) - 1, Math.min(...bs.map((b) => b[1])) - 1, Math.max(...bs.map((b) => b[2])) + 1, Math.max(...bs.map((b) => b[3])) + 1];
+}
+/** The chunks a rect touches on a square map of mapPx world px cut into chunkPx chunks: [cx, cy, dx, dy, dw, dh], the rect clipped to each chunk in chunk px. */
+export function dirtyRects(r: Rect, mapPx: number, chunkPx: number): (readonly [number, number, number, number, number, number])[] {
+  const n = Math.ceil(mapPx / chunkPx), all = Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)] as const);
+  return all.map(([cx, cy]) => {
+    const x0 = cx * chunkPx, y0 = cy * chunkPx, dx = Math.max(r[0], x0) - x0, dy = Math.max(r[1], y0) - y0;
+    return [cx, cy, dx, dy, Math.min(r[2], x0 + chunkPx, mapPx) - x0 - dx, Math.min(r[3], y0 + chunkPx, mapPx) - y0 - dy] as const;
+  }).filter((d) => d[4] > 0 && d[5] > 0);
+}
+/** True when any of the caster's shape boxes meets rect r (world px, end exclusive). */
+const overlap = (a: Rect, b: Rect): boolean => a[2] > b[0] && a[0] < b[2] && a[3] > b[1] && a[1] < b[3];
+export const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));
 /** The add layer: diagonal sun shafts on world px, a 4/32 core and a 2/32 checker-dithered edge. */
 export function shafts(x0: number, y0: number, w: number, h: number): Rgba {
   const out = blank(w, h);
```

```ts
/** F3c-T trial layers (plan § (i) C): plain RGBA rasters in art px, alphas in whole 32nds (DSK D4). Trial code; F3c-a and F3c-b move what the CEO keeps into the engine. */
export type Shape = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
/** A foot point in world art px, the manifest row's k (missing = 1) and its shapes: base px from the foot (the resolved anchor), x right, y down, scaled by k (r43, CN-030). */
export type Caster = { readonly x: number; readonly y: number; readonly k: number; readonly shapes: readonly Shape[]; readonly a32: number };
export type Rgba = { readonly w: number; readonly h: number; readonly data: Uint8ClampedArray<ArrayBuffer> };
export const A32 = { cast: 8, contact: 12, grade: 2, vignette: [2, 4, 6], shaft: [2, 4], sky: 6 } as const;
export const INK = { shade: [30, 20, 36], grade: [255, 214, 160], vignette: [30, 20, 36], shaft: [255, 240, 192], sky: [214, 232, 255] } as const;
/** Vignette ring edges (radius from the centre, 1 = the view's half size), shaft period and widths in world px, the 4 × 4 Bayer order for the sky dither. */
export const RINGS = [0.75, 0.85, 0.95] as const, SHAFT = { period: 128, core: 8, edge: 16 } as const;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
export const alpha8 = (a32: number): number => Math.min(255, a32 * 8);
const blank = (w: number, h: number): Rgba => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
function inside(s: Shape, lx: number, ly: number): boolean {
  if (s[0] === "e") return ((lx - s[1]) / s[3]) ** 2 + ((ly - s[2]) / s[4]) ** 2 <= 1;
  let odd = false;
  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
    const [xi, yi] = s[1][i] ?? [0, 0], [xj, yj] = s[1][j] ?? [0, 0];
    odd = (yi > ly) !== (yj > ly) && lx < ((xj - xi) * (ly - yi)) / (yj - yi) + xi ? !odd : odd;
  }
  return odd;
}
/** World-px box of a shape: [x0, y0, x1, y1]. */
function box(c: Caster, s: Shape): readonly [number, number, number, number] {
  const pts = s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1];
  const xs = pts.map((p) => c.x + (p[0] ?? 0) * c.k), ys = pts.map((p) => c.y + (p[1] ?? 0) * c.k);
  return [Math.floor(Math.min(...xs)), Math.floor(Math.min(...ys)), Math.ceil(Math.max(...xs)), Math.ceil(Math.max(...ys))];
}
/** The multiply layer for the world rect (x0, y0, w, h): every pixel whose centre is inside a shape gets the shade ink at that caster's alpha; overlaps keep the larger alpha, so shadows merge and never stack. */
export function shade(casters: readonly Caster[], x0: number, y0: number, w: number, h: number): Rgba {
  const out = blank(w, h);
  for (const c of casters) {
    for (const s of c.shapes) {
      const [bx0, by0, bx1, by1] = box(c, s);
      const xa = Math.max(bx0, x0), ya = Math.max(by0, y0), bw = Math.max(0, Math.min(bx1, x0 + w) - xa), bh = Math.max(0, Math.min(by1, y0 + h) - ya);
      for (let n = 0; n < bw * bh; n += 1) {
        const x = xa + (n % bw), y = ya + Math.floor(n / bw), i = ((y - y0) * w + (x - x0)) * 4;
        if (!inside(s, (x + 0.5 - c.x) / c.k, (y + 0.5 - c.y) / c.k) || (out.data[i + 3] ?? 0) >= alpha8(c.a32)) continue;
        out.data.set([...INK.shade, alpha8(c.a32)], i);
      }
    }
  }
  return out;
}
/** A world-px rect [x0, y0, x1, y1), end exclusive (F3c-T2 dirty rects). */
export type Rect = readonly [number, number, number, number];
/** A caster's world-px box: the union of its shapes' boxes, padded 1 px. No shapes gives an empty rect. */
export function boxOf(c: Caster): Rect {
  const bs = c.shapes.map((s) => box(c, s));
  if (bs.length === 0) return [0, 0, 0, 0];
  return [Math.min(...bs.map((b) => b[0])) - 1, Math.min(...bs.map((b) => b[1])) - 1, Math.max(...bs.map((b) => b[2])) + 1, Math.max(...bs.map((b) => b[3])) + 1];
}
/** The chunks a rect touches on a square map of mapPx world px cut into chunkPx chunks: [cx, cy, dx, dy, dw, dh], the rect clipped to each chunk in chunk px. */
export function dirtyRects(r: Rect, mapPx: number, chunkPx: number): (readonly [number, number, number, number, number, number])[] {
  const n = Math.ceil(mapPx / chunkPx), all = Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)] as const);
  return all.map(([cx, cy]) => {
    const x0 = cx * chunkPx, y0 = cy * chunkPx, dx = Math.max(r[0], x0) - x0, dy = Math.max(r[1], y0) - y0;
    return [cx, cy, dx, dy, Math.min(r[2], x0 + chunkPx, mapPx) - x0 - dx, Math.min(r[3], y0 + chunkPx, mapPx) - y0 - dy] as const;
  }).filter((d) => d[4] > 0 && d[5] > 0);
}
/** True when any of the caster's shape boxes meets rect r (world px, end exclusive). */
const overlap = (a: Rect, b: Rect): boolean => a[2] > b[0] && a[0] < b[2] && a[3] > b[1] && a[1] < b[3];
export const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));
/** The add layer: diagonal sun shafts on world px, a 4/32 core and a 2/32 checker-dithered edge. */
export function shafts(x0: number, y0: number, w: number, h: number): Rgba {
  const out = blank(w, h);
  for (let i = 0; i < w * h; i += 1) {
    const x = x0 + (i % w), y = y0 + Math.floor(i / w), d = (((x + y) % SHAFT.period) + SHAFT.period) % SHAFT.period;
    const a = d < SHAFT.core ? A32.shaft[1] : d < SHAFT.edge && ((x ^ y) & 1) === 0 ? A32.shaft[0] : 0;
    if (a === 0) continue;
    out.data.set([...INK.shaft, alpha8(a)], i * 4);
  }
  return out;
}
/** Grade and vignette as one opaque multiply layer: each pixel is the product of the two factors 1 − (k/32)(1 − ink), so one pass does both. */
export function screen(w: number, h: number): Rgba {
  const out = blank(w, h);
  for (let i = 0; i < w * h; i += 1) {
    const r = Math.hypot(((i % w) + 0.5) / (w / 2) - 1, (Math.floor(i / w) + 0.5) / (h / 2) - 1), v = RINGS.filter((edge) => r > edge).length, a = v === 0 ? 0 : A32.vignette[v - 1] ?? 0;
    out.data.set([0, 1, 2].map((ch) => Math.round(255 * (1 - (A32.grade / 32) * (1 - (INK.grade[ch] ?? 0) / 255)) * (1 - (a / 32) * (1 - (INK.vignette[ch] ?? 0) / 255)))).concat(255), i * 4);
  }
  return out;
}
/** The sky band: one tile tall (gone by row 2), 8 steps, each a Bayer coverage of 16 − 2·step sixteenths at alpha 6/32. (ox, oy) is the dither phase: world px for the world-space band, 0 for the screen-space band. */
export function sky(w: number, tile: number, ox: number, oy: number): Rgba {
  const out = blank(w, tile);
  for (let i = 0; i < w * tile; i += 1) {
    const x = (i % w) + ox, y = Math.floor(i / w), step = Math.floor((y * 8) / tile), t = BAYER[(((y + oy) & 3) * 4) + (x & 3)] ?? 0;
    if (t >= 16 - 2 * step) continue;
    out.data.set([...INK.sky, alpha8(A32.sky)], i * 4);
  }
  return out;
}
```

### `tools/f3c-trial/table.ts` (edited)

The exact diff from `76738471` to `6a836313` (18 insertions, 6 deletions), then the whole file at `6a836313` (36 lines, git blob `039ca90e2d2f621dcdb95826c85327d3c417100e`, sha256 `1f698b573553ac55e80897189dec875e8ff25bdea77237554e63d81aef915f73`):

```diff
diff --git a/tools/f3c-trial/table.ts b/tools/f3c-trial/table.ts
index 273f3ed..039ca90 100644
--- a/tools/f3c-trial/table.ts
+++ b/tools/f3c-trial/table.ts
@@ -1,9 +1,21 @@
-/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames at 120 Hz and 60 Hz, memory and build counters. Plain text the CEO pastes. */
+/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames against the measured panel interval and at 60 Hz, memory and build counters. Plain text the CEO pastes. */
 export type Stats = { readonly n: number; readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number };
-/** A frame counts as dropped when its gap is over 1.5 panel frames: 12.5 ms at 120 Hz (8.3 ms), 25 ms at 60 Hz. */
-export const DROP = { hz120: 12.5, hz60: 25 } as const;
+/** A frame counts as dropped when its gap is over 1.5 measured panel intervals (`panel`), and dropped@60Hz is a gap over 25 ms, for ?cap=60 runs. */
+export const DROP = { panel: 1.5, hz60: 25 } as const;
 export const VARIANTS = ["0", "A", "C"] as const, CONDS = ["still", "pan", "place"] as const;
-export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[] };
+/** The variants to run: 0 and C unless ?variants= names others (any of 0, A, C; run in that order). */
+export const variantsOf = (param: string | null): string[] => VARIANTS.filter((v) => (param ?? "0C").includes(v));
+/** A condition runs until it has FLOOR drawn frames and its minimum time (and, for place, all ten placements), or until CAP_MS. */
+export const FLOOR = 600, CAP_MS = 30_000;
+export function ends(elMs: number, frames: number, minMs: number, ready: boolean, floor: number, capMs: number): "run" | "done" | "capped" {
+  if (elMs >= capMs) return "capped";
+  return elMs >= minMs && frames >= floor && ready ? "done" : "run";
+}
+/** Pan position 0..1 at elMs: a ping-pong across the map, one way every panMs, so the camera keeps moving for the whole condition. */
+export const panK = (elMs: number, panMs: number): number => ((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));
+/** The measured panel interval: the median rAF gap of the 0 still row (the first row when 0 was not run). */
+export const panelMs = (rows: readonly Row[]): number => stats((rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])?.gaps ?? []).p50;
+export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly capped: boolean };
 export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly lost: boolean };
 export function stats(ms: readonly number[]): Stats {
   const s = [...ms].sort((a, b) => a - b), at = (q: number): number => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
@@ -12,10 +24,10 @@ export function stats(ms: readonly number[]): Stats {
 export const dropped = (gaps: readonly number[], over: number): number => gaps.filter((g) => g > over).length;
 const f1 = (v: number): string => v.toFixed(1);
 export function table(head: string, rows: readonly Row[], mems: readonly Mem[]): string {
-  const lines = [head, "variant cond  frames p50 p95 p99 max | dropped@120Hz dropped@60Hz of gaps"];
+  const panel = panelMs(rows), lines = [head, `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz), the median rAF gap of 0 still; dropped = a gap over ${DROP.panel} x panel`, "variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag"];
   for (const r of rows) {
     const s = stats(r.ms);
-    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.hz120)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}`);
+    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.panel * panel)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}${r.capped && s.n < FLOOR ? " CAPPED-30s-UNDER-600" : ""}`);
   }
   lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
   for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
```

```ts
/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames against the measured panel interval and at 60 Hz, memory and build counters. Plain text the CEO pastes. */
export type Stats = { readonly n: number; readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number };
/** A frame counts as dropped when its gap is over 1.5 measured panel intervals (`panel`), and dropped@60Hz is a gap over 25 ms, for ?cap=60 runs. */
export const DROP = { panel: 1.5, hz60: 25 } as const;
export const VARIANTS = ["0", "A", "C"] as const, CONDS = ["still", "pan", "place"] as const;
/** The variants to run: 0 and C unless ?variants= names others (any of 0, A, C; run in that order). */
export const variantsOf = (param: string | null): string[] => VARIANTS.filter((v) => (param ?? "0C").includes(v));
/** A condition runs until it has FLOOR drawn frames and its minimum time (and, for place, all ten placements), or until CAP_MS. */
export const FLOOR = 600, CAP_MS = 30_000;
export function ends(elMs: number, frames: number, minMs: number, ready: boolean, floor: number, capMs: number): "run" | "done" | "capped" {
  if (elMs >= capMs) return "capped";
  return elMs >= minMs && frames >= floor && ready ? "done" : "run";
}
/** Pan position 0..1 at elMs: a ping-pong across the map, one way every panMs, so the camera keeps moving for the whole condition. */
export const panK = (elMs: number, panMs: number): number => ((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));
/** The measured panel interval: the median rAF gap of the 0 still row (the first row when 0 was not run). */
export const panelMs = (rows: readonly Row[]): number => stats((rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])?.gaps ?? []).p50;
export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly capped: boolean };
export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly lost: boolean };
export function stats(ms: readonly number[]): Stats {
  const s = [...ms].sort((a, b) => a - b), at = (q: number): number => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
  return { n: s.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: s[s.length - 1] ?? 0 };
}
export const dropped = (gaps: readonly number[], over: number): number => gaps.filter((g) => g > over).length;
const f1 = (v: number): string => v.toFixed(1);
export function table(head: string, rows: readonly Row[], mems: readonly Mem[]): string {
  const panel = panelMs(rows), lines = [head, `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz), the median rAF gap of 0 still; dropped = a gap over ${DROP.panel} x panel`, "variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag"];
  for (const r of rows) {
    const s = stats(r.ms);
    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.panel * panel)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}${r.capped && s.n < FLOOR ? " CAPPED-30s-UNDER-600" : ""}`);
  }
  lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
  for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
  lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
  return lines.join("\n");
}
```
