# step-f3c-t: the Sunny-pass phone trial page and the engine's `multiply` draw op (maker overhaul plan F3c, § (i))

The rebuild record for the F3c-T step (`step-f3c-t`). This is plan row F3c, the Sunny-pass phone trial: a standalone trial page under `tools/f3c-trial/` and the engine's `multiply` draw op, so later F3c-a (shadows) and F3c-b (grade, vignette, shafts, the sky band) can be designed from phone tables. `DrawOp` gains `"multiply"`, documented as engine-internal; the stored `Blend` stays `normal | add`. `paint` maps `add` to `lighter` and `multiply` to `multiply`, and resets to `source-over` in its `finally` for both. The trial reads each pack-manifest row's `shadow` list and `k` (absent `k` = 1) directly; it does not write r43's stored `AssetMeta.shadow` (that is F3c-a). The page sizes the board to CSS × `devicePixelRatio` and reports still, pan and place for variants 0, A and C, including a desktop table labelled "proxy only". Sky, by eye: both screen and world stay on whole pixels and neither swims between pan 0 and pan 1 at 1× and 4×, so **screen** (Ruling 9 / U3). This step is **not F3c-a**, **not F3c-b**, **not F4b** and **not a look pass in Test**. Nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **392** lines (the trial was 392; F3c-T's limit is the caps' sum, 400; 400 is the hard gate).

This step adds five product files under `tools/f3c-trial/` (`page.ts` 120 lines, `sun.ts` 73, `world.ts` 46, `table.ts` 24, `build.ts` 39), one shipped test `tests/tools/f3c-trial.test.ts` (81 lines, 7 tests, verbatim from the kit), and changes `src/runtime/render/types.ts` (`DrawOp`) and `src/runtime/canvas/canvas2d.ts` (`paint`). `src/core/**`, `src/sim/**`, `src/project/**`, `src/editor/**`, `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/export/**`, `data/**`, `fixtures/**`, `docs/**` on the branch, the kit folder, every existing test or smoke, and the root `package.json` / `package-lock.json` are unchanged. No project-format change, no stored field, no `multiply` in the stored `Blend`, no dependency. The phone page is built from the merge with `node tools/f3c-trial/build.ts <out folder>` and is published to a gh-pages subpath only with the CEO's typed OK.

Guide: `docs/maker/steps/step-f3c-t.md` r2 (EA kit r2, 2026-12-05; r1 must-fix: place run 5 s; sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`, 513 lines, blob `6a1ac5605025fb033318eb20eda29880b9d19045`), on the kit-push `d3aa6de6` and unchanged on the branch, at the merge and on main `e587949a`. It is byte-identical to the locked r2 kit's guide. Kit r1 had one required guide (and paste) edit from QA (`MS.place` 5_000; place 5 s, not 3.5 s), then r2 was locked and given OK TO SEND; only `page.ts` changed in the trial tree.

Kit: `handoff/steps/tests/step-f3c-t/` (4 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `b69a33352b00c649c8767b3b5df987c2fdafd3204ba210621e1258fa41a4398c`, 4 lines, blob `2631b595b60973a3dfbc3733c860287b8d451a25`, 4/4; the shipped test, `plants-f3c.py`, `smoke.mjs` and `handback-paths.py`). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f3c.py` sha256 `0e6a5f9a246023907c9d1e4a1d3414149f13247630ef0a18192995e799333fbe`, 39 lines, blob `ddfdb779cd00b112b59b92abb00584168b1ae753`, 18 plants.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `d3aa6de67f327137b1937e71f575cdb9ed3327f5` (5 Dec 14:40:53, tree `815b11179436e05c3ca0df93a49ea57d43a37f21`), the kit-push `F3c-T kit r2: guide, test kit, QA r1 review and r2 recheck (docs/handoff only)`: the r2 guide, the kit, and QA's kit r1 review and r2 recheck, docs and handoff only (8 paths, +767), on `9de0b03b765dbf90d80f4f9254237059e85d4370` (5 Dec 13:38:00, tree `a64feea194d4e2bb5f7eab3c19329fea2379cf71`; `project-format r43 (DSK): sprite cast shadow, CN-030 (QA OK TO PUSH)`; project-format sha256 `d6e87b4d266a8b5315852d58420677706bc966681893bac85f3d1f3f62d709f7`, 4173 lines, blob `8447c2ee9bf1524c5539a2bcd9f89c23b46e484e`; CN-030 sha256 `3c8f1dcb5f20798bcd3791a3a91e686733e77e0b18d257bf39c91806bbc05eaf`, 24 lines, blob `50248552e89f7ea55734094b5d88977f0703f302`). That r43 commit sits on `aae61dfd52b8c02b3dfa9e73f3c56a1f2f216996` (the F3b pack rebuild record, README row 59, and QA's record review). Product (`src/`, `tests/`, `tools/`, `package.json`, `package-lock.json`) is identical on `9de0b03b` and `d3aa6de6`; the kit-push is code-equal to `9de0b03b`. The r2 guide and paste name `9de0b03b` as the trial base and say to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `9de0b03b`. Trial commit `4ac729a8afec02e40d28b1f6c1c22bdf08fdb98b` (never pushed; it does not resolve on origin), tree `bd2272abc1c500d163f3bd43b75f32d2f6ff8173`, recoverable by `git am` of `f3c-t-trial.patch` (sha256 `63c3f317da4a2a031ae765f2a637e677fe4b5997bdf6a702b9a90b0e0ae2f545`) on `9de0b03b`. That `git am` gives tree `bd2272ab`, not necessarily commit `4ac729a8`, because the committer date differs; the tree is what matches (the guide, QA's kit r2 recheck and Chief Of Staff's verify agree). The numstat file `numstat-f3c-t.tsv` has sha256 `2f719aa5e4c8bc9f702221e68a337192b51db811e15ae660818f6cf59f4fc310`. Counted 392 (+388 −4) of 400, green 1311, plants F3c-T 18/18 and every earlier live set required by the guide (F3b 32, F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13), 25/25 smokes (in the EA's fresh-clone run `s6a-win-rules` timed out once at 360 and passed on a solo rerun; this step changes no maker code), the kit smoke 15 ok and SMOKE PASS, Rule 8 0 findings (the EA's and QA's kit-review runs; QA's full fresh run on the r1 trial, then the r2 recheck of the one `page.ts` change, is QA's). Product at `d3aa6de6` equals `9de0b03b` in `src/`, `tests/` and `tools/` except the kit's shipped-test copy, which is not in `9de0b03b`; the builder copies that test onto the kit-push. The eight Files-list blobs on the code head equal the trial tree |
| Paste | The EA paste for the lock (sha256 `2e107bcd8108b64524e626f877bcd78bf150b85f5a6f2326d03877df772f0ab6`, 12 lines, citing guide `8325a612…`; its first line is the token placeholder only; not pushed). It names `9de0b03b` as "main at" and says to branch from the kit-push commit, which is code-equal to `9de0b03b` |
| Guide | `docs/maker/steps/step-f3c-t.md` r2, sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`, 513 lines, blob `6a1ac5605025fb033318eb20eda29880b9d19045`, byte-identical to the locked r2 kit's guide. Unchanged from the kit-push to the merge and on main `e587949a`. Kit r1 to r2 was the place-run 5 s must-fix (guide, paste, template); only `page.ts` changed in the trial (`MS.place` 5_000, blob `04ca07528a61…`) |
| Kit | `handoff/steps/tests/step-f3c-t/`, 4 files plus `SHA256SUMS`, `SHA256SUMS` sha256 `b69a33352b00c649c8767b3b5df987c2fdafd3204ba210621e1258fa41a4398c`, 4/4, on the kit-push (byte-identical to the lock; not re-pushed; unchanged at the merge). `plants-f3c.py` sha256 `0e6a5f9a246023907c9d1e4a1d3414149f13247630ef0a18192995e799333fbe`, 39 lines, blob `ddfdb779cd00b112b59b92abb00584168b1ae753`, 18 plants |
| Kit reviews | QA's kit r1 review `docs/qa/step-f3c-t-kit-r1-review.md` (sha256 `acb83b8ca423834d1b0a4a17c248d18218e5b1fd4db04602662184a5e26a7133`, 26 lines, blob `91768fde556cee87456d34d5bbdf31a69666d463`): **FIXES** (one required edit: place 5 s). QA's kit r2 recheck `docs/qa/step-f3c-t-kit-r2-recheck.md` (sha256 `c844bab64ae3a27a2df579a14580de909ee5fbfa1d7cde0c402225d825876e17`, 10 lines, blob `4cba592d37d468c0acdf4d92f071414d0fba5b01`): **OK TO SEND**. Both are on the kit-push, in PR #140 and on main `e587949a`, unchanged. Notes, not blocking (see QA non-blockers) |
| Branch r1 | `step/step-f3c-t-r1-chatA` from `d3aa6de6`. Code head `2f44e3c612aab96cdf1f57f0a219964362b5c587` (5 Dec 15:13:43, tree `66143d8a491d75c9b6b317ad1699dfb159a07ad3`, subject `feat(maker): step F3c-T`), tip `5b04d3a5fb2a3e5a8bc5a6cdf70177e865c5701f` (15:21:11, tree `38906bd9e9337d6f3309c8592b89954eada244c1`, subject `docs(handback): step F3c-T r1`, hand-back only: `HANDBACK.md` sha256 `91893ebc2f5c65ff2e50a4519eee948b322a44da80ba149077d2433c9942fc1a`, 234 lines, blob `5cec82733fe95d1d82f34a776d85b70911c9e16c`, plus `changed-files.txt`, `stat.txt`, and 12 PNGs under `shots/` — two still/crop shots per width and the eight sky shots, as the guide's Hand-back section requires). Two commits only, G-TileEngine noreply on both. Counted **392** lines (trial 392, limit 400; 400 is the hard gate). Built in ChatA. The branch has two commits on the kit-push, a linear history of that base, and no force-push signs. Chief Of Staff's read-only verify found it the only `*f3c-t*` branch on origin, and PR **#140** was already open when QA gave OK TO MERGE. **No drift from the trial:** all 8 Files-list blobs are byte-identical to the trial tree `bd2272ab`. The only tree difference between the code head and a trial-patched `9de0b03b` is the 8 docs/handoff kit-push paths that `d3aa6de6` added on top of `9de0b03b`, so the code is code-equal to the trial |
| QA r1 review | `docs/qa/step-f3c-t-r1-review.md` (sha256 `762ff464c8ce16c784736bbf7ce2fcbeddb0683298f067a61b9ee752522964e9`, 21 lines, blob `692b0e49dcdbe589de80ded07271de2b505f3399`). Verdict **OK TO MERGE**, no must-fixes, no rework round, onto `d3aa6de6` with expected merge tree `38906bd9`. Postmerge floor **1311**. Read from the file: PR #140, branch tip `5b04d3a5` (tree `38906bd9`), code head `2f44e3c6` (tree `66143d8a`); the tip adds only `handback/step-f3c-t/r1/`; the code equals the r2 trial tree QA rechecked; no box paths in the hand-back; Green 1311/0; Size 392 of 400; sky decision (screen, by eye, both modes pass) is sound. Notes, none blocking (see QA non-blockers): Law 12, page.ts L115 `g ?? {}` in `crop4` is unnamed in the HANDBACK Decisions note (QA names it in the review and accepts the drift); two proxy figures to read first on the phone (C chunk rebuild 19.7 ms against ≤ 16 ms; C layer memory 7.4 MiB against ≤ 8 MiB). QA's postmerge on merge `7023f435` passed (green 1311/0, 5 pins unchanged, smoke 0 fail). The review names the expected merge tree `38906bd9` while main stays `d3aa6de6`, floor 1311, no pin |
| Merge first parent | `d3aa6de67f327137b1937e71f575cdb9ed3327f5` (5 Dec 14:40:53, tree `815b11179436e05c3ca0df93a49ea57d43a37f21`). This is ChatA's base; main had not moved |
| Merge | PR #140 (https://github.com/G-TileEngine/tileengine/pull/140, title `Step F3c-T sunny phone trial (r1, chatA)`; opened 5 Dec 15:42:42, marked merged by GitHub at 15:51:39), merge commit `7023f4356f3d8a9147ab6e93e9bdbad3a75ce509`, 5 Dec 15:48:59. Tree `38906bd9e9337d6f3309c8592b89954eada244c1` (the tree QA expected; equal to the tip tree). First parent `d3aa6de6`, second parent `5b04d3a5fb2a3e5a8bc5a6cdf70177e865c5701f` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #140: Step F3c-T sunny phone trial (r1, chatA)`. Merge vs tip: empty diff. Against the first parent: 23 files changed, 639 insertions and 4 deletions (the 8 Files-list paths at 388 / 4, and the hand-back text and shots). Chief Of Staff reported `verify-merge.sh`: RESULT PASS, 1311 pass / 0 fail |
| Post-merge docs | `e587949aecd271bc119033b6102a7df93cbe9398` (5 Dec 15:55:24, tree `f8ce99e729411b29330b0dce8ac645fa26258d06`, parent `7023f435`): `QA review: step F3c-T r1 (PR #140 merged as 7023f435)`, adding only `docs/qa/step-f3c-t-r1-review.md` (sha256 `762ff464…`, 21 lines, unedited). Product is unchanged. Chief Of Staff reported `verify-push.sh`: RESULT PASS, 1311 pass / 0 fail. QA's postmerge on merge `7023f435` passed: green 1311/0, 5 pins unchanged, smoke 0 fail. This record and README row 60 come next, docs only |
| Tests | 1304 + N=7 (the shipped test `tests/tools/f3c-trial.test.ts`, 7 tests, sha256 `7819ca2a8afbc84793a0102451e550b49ff5e25ee862849c3feda4aebfe48137`, 81 lines, verbatim from the kit) = **1311 pass / 0 fail** (`npm run green` exit 0: the builder's hand-back, Chief Of Staff's read-only verify on the code head, QA's rerun on the tip, and `verify-merge.sh` on the merge; each reports the same count). The floor after this merge is **1311**. No existing test was edited or retired |

## (b) Files

Counted: `git add -N . && git diff --numstat d3aa6de6 -- . ':!handback/**' ':!package-lock.json'` from the code head (or the merge, whose product tree equals the code head). Caps are from the guide's Files table. Every file is at its trial count and at or under its cap.

| File | A/M | + / − | trial / cap | Landed |
|---|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | M | 3 / 3 | 6 / 6 | yes. **6**, on cap (`paint` maps `multiply` and resets in `finally`) |
| `src/runtime/render/types.ts` | M | 2 / 1 | 3 / 3 | yes. **3**, on cap (`DrawOp` gains `"multiply"`, engine-internal) |
| `tests/tools/f3c-trial.test.ts` | A | 81 / 0 | 81 / 83 | yes. **81**, under cap (7 tests, verbatim from the kit, sha256 `7819ca2a…`) |
| `tools/f3c-trial/build.ts` | A | 39 / 0 | 39 / 40 | yes. **39**, under cap (the phone-page build) |
| `tools/f3c-trial/page.ts` | A | 120 / 0 | 120 / 123 | yes. **120**, under cap (the driver, variants, `?cap` / `?soak` / `?sky`, `crop4`) |
| `tools/f3c-trial/sun.ts` | A | 73 / 0 | 73 / 74 | yes. **73**, under cap (shadow shapes, shafts, screen layer, sky band) |
| `tools/f3c-trial/table.ts` | A | 24 / 0 | 24 / 24 | yes. **24**, on cap (the readout and Copy table) |
| `tools/f3c-trial/world.ts` | A | 46 / 0 | 46 / 47 | yes. **46**, under cap (the 40-tile trial map, casters, units) |
| **Total counted** | 8 Files-list paths (plus the hand-back files, not counted) | 388 / 4 | 400 (the caps' sum; 392 is the trial and the landed total; 400 is the hard gate) | **392** |

The hand-back's own stat is 388 insertions and 4 deletions, which is the counted 392. The tip adds 15 paths under `handback/step-f3c-t/r1/` (HANDBACK, changed-files, stat, and 12 shots). They are excluded from the 392.

## (c) Key code and git commands

`DrawOp` is `"normal" | "add" | "multiply"` at `src/runtime/render/types.ts` L15, with the comment that `multiply` is engine-internal and never stored. The stored `Blend` in `src/types/core-types.ts` stays `"normal" | "add"`. `paint` in `src/runtime/canvas/canvas2d.ts` maps `add` to `lighter` and `multiply` to `multiply`, leaves any other op as `""` (source-over), and resets to `source-over` in `finally` when a mode was set (L41 and L46 at the merge).

The trial page (`tools/f3c-trial/page.ts`) runs variants 0, A and C through still (10 s), pan (6 s) and place (5 s). C caches shade per 16 × 16-tile chunk and draws shafts from one 128 × 128 period tile. Shadows are measured from the resolved foot, x right, y down, numbers × `k` (Ruling 3, r43 / CN-030 / S1). The screen layer folds grade and vignette into one opaque multiply pass (Ruling 7). `node tools/f3c-trial/build.ts <out>` writes one static folder (TS stripped, JSON inlined as `.json.js`, the template's ten PNGs byte for byte, `build.json` naming the commit), and refuses a non-empty folder, a dirty tree, a commit that is not HEAD, and any import of `tools/maker` or `catalogue.json`.

From a worktree at the merge (or at `e587949a`, whose `src/`, `tests/`, `tools/` and `handoff/steps/tests/step-f3c-t/` trees match the merge):

```
git diff --stat d3aa6de67f327137b1937e71f575cdb9ed3327f5 7023f4356f3d8a9147ab6e93e9bdbad3a75ce509
# 23 files changed, 639 insertions(+), 4 deletions(-)
git add -N . && git diff --numstat d3aa6de67f327137b1937e71f575cdb9ed3327f5 -- . ':!handback/**' ':!package-lock.json'
# 388 + 4 = 392 counted
git diff d3aa6de67f327137b1937e71f575cdb9ed3327f5 2f44e3c612aab96cdf1f57f0a219964362b5c587 -- src/runtime/canvas/canvas2d.ts src/runtime/render/types.ts
# the two engine edits
# trial tree vs code head: the 8 kit-push docs/handoff paths sit only on the code head's ancestry, not in these trees; the 8 Files-list blobs are equal
```

The eight files in the appendix below are the exact `git diff` from `d3aa6de6` to `7023f435` for the two edited files, then each file in full at the merge.

## (d) What went wrong, in order, and the fix

1. Kit r1 used a 3.5 s place run. QA's kit r1 review required `MS.place` 5_000 and the wording "place 5 s" in the guide, paste, Decisions and open-points. EA issued kit r2; only `page.ts` changed in the trial (blob `04ca07528a61…`). QA's r2 recheck was **OK TO SEND**. The landed code is that r2 trial. No builder rework.

2. The paste names `9de0b03b` as "main at" and already tells the builder to branch from the kit-push, which is code-equal to `9de0b03b`. After the kit landed as `d3aa6de6`, that branching instruction was still right. No edit to the paste.

3. HANDBACK Decisions names every `??` in `page.ts`, `world.ts`, `table.ts`, `sun.ts` and `build.ts` except `page.ts` L115 `Object.assign(g ?? {}, { imageSmoothingEnabled: false })` in the smoke-only `crop4` helper. Chief Of Staff's read-only verify recorded this as a Law 12 naming miss, not a code miss (the line is in the trial blob). QA named the default in the r1 review: if a 2D context is missing, smoothing is set on a throwaway object and the next line's `g?.drawImage` draws nothing, so the crop comes back blank (the smoke would fail on it, not pass silently). Source: builder. QA accepted the drift: not blocking, no edit required.

4. In the EA's fresh-clone kit verify, `s6a-win-rules` timed out once at 360 in its editor row and passed 18/18 on a solo rerun. This step changes no maker code. The builder and Chief Of Staff's verify passed `s6a` on the first run; QA's postmerge runs green and the pixel-suite smoke, not `s6a`. Not a product fix.

There was no builder rework round and no must-fix on the hand-back. One builder round, ChatA, no drift from the r2 trial.

## (e) Do it right first time

- Name every `??` default in the new trial files in the HANDBACK Decisions note, including helpers such as `crop4`. QA can accept a miss; the record should still name it.
- Place is 5 s (`MS.place` 5_000). Do not revive 3.5 s.
- Branch from the kit-push, which is code-equal to the trial base. Counted lines use that kit-push as `<your base>`.
- The phone page is built from the merge and published to a gh-pages subpath only after the CEO's typed OK naming that commit. Desktop numbers in the hand-back stay labelled "proxy only".
- Do not overwrite the existing `device-page/` publish; F3c-T is its own subpath, as `baseline-08b/` was.

## QA non-blockers carried forward

1. Law 12: `page.ts` L115 `g ?? {}` in `crop4` is unnamed in the HANDBACK Decisions note. QA accepted the drift; no edit required. Not a later product carry unless a later step touches `crop4`.
2. Phone watch (QA, proxy only; not blocking): on the builder's desktop proxy table, C chunk rebuild was 19.7 ms against the plan's ≤ 16 ms, and C layer memory was 7.4 MiB against ≤ 8 MiB extra. These are not phone numbers. QA says to read p99 and max first on the phone tables, then those two figures. The CEO runs the published page on the S21 Ultra and the Red Magic 9 Pro (also once with `?cap=60` and once with `?soak=300`).
3. F3c-a and F3c-b wait on the CEO's ruling from those phone tables (plan § (i)). The stored sprite `shadow` (r43, CN-030) and the reader's `shadowInvalid` row are F3c-a (the trial reads the manifest). The palette-closure exemption list, the r6b graded-village check (U4), and C2 for units wait for F3c-a/b. Placing oaks and the house in Test is F4b, with the old "pop" tree (CEO 5 Dec, via Chief Of Staff).
4. Earlier carries named in `docs/rebuild/step-f3b-pack.md` and `docs/rebuild/step-f4a-tools.md` remain open: Law 12 size-meta / `moreRow` `String()` fallbacks go to F4b (`stage.ts` L115 and L208 at the F3b merge); D2 runtime `tileFor`; `s6c` should restore the checkpoint fixture after it runs; UX's Ruling 10 toast double-Undo, later polish; later art: the old pre-ART2 tree as its own named object, a shared style module with the house as reference, the parked cel-shaded stone/tree style, and the human-model week after RE.
5. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plants, kit smoke, the 25 smokes and `verify-merge.sh` stay Chief Of Staff's; the EA's trial green, plants, smokes and kit smoke stay the EA's; QA's kit-r1 run, r2 recheck, tip green and postmerge PASS on merge `7023f435` are QA's runs.

## (f) Rebuild check

From a worktree at `7023f435` (or at `e587949a`, whose `src/`, `tests/`, `tools/` and this step's kit folder match the merge):

```
npm ci && npm run green          # 1311 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L194 x2
npx tsc --noEmit -p tsconfig.json    # no errors
npx eslint --max-warnings 0 .        # exit 0
python3 handoff/steps/tests/step-f3c-t/plants-f3c.py                  # 18/18
python3 handoff/steps/tests/step-f3b-pack/plants-f3b.py               # 32/32
python3 handoff/steps/tests/step-f4a-tools/plants-f4a.py              # 26/26
python3 handoff/steps/tests/step-f3a-pictures/plants-f3a.py           # 24/24
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
python3 handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py    # 27/27
python3 handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py       # 16/16
python3 handoff/steps/tests/step-f2a1-carries/plants-f2a1.py          # 12/12
python3 handoff/steps/tests/step-f0c-carries/plants-f0c.py            # 13/13
# 193/193 in all, 0 missed, 0 error; tree clean after each. F1's set is stale on the base and is not run
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py d3aa6de67f327137b1937e71f575cdb9ed3327f5
# rule-8 findings: 0
python3 handoff/steps/tests/step-f3c-t/handback-paths.py handback/step-f3c-t
# handback paths: 0 hits
node handoff/steps/tests/step-f3c-t/smoke.mjs . <port> <shot dir>
# 15 ok lines, SMOKE PASS
# 25 smokes solo at 390 and 360 with the guide's ok counts
git add -N . && git diff --numstat d3aa6de67f327137b1937e71f575cdb9ed3327f5 -- . ':!handback/**' ':!package-lock.json'
# 388 + 4 = 392 counted
```

The phone page (not part of green) is rebuilt with `node tools/f3c-trial/build.ts <empty-or-new out folder>` on a clean worktree whose HEAD is `7023f435`. `build.json` must name that commit. Publish is a later CEO-gated step, not a rebuild gate.

## Blob check
Each file must have exactly this git blob id at `7023f435` (and at `e587949a`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | `5267baf762c3e382b5212df159fd6d679e6db849` | 151 |
| `src/runtime/render/types.ts` | `a5cf8125a5e72121143452bfe7cbc9ff978cfb14` | 39 |
| `tests/tools/f3c-trial.test.ts` | `dfe003dd6364ab07a7ca4d56e047f7dcb0541198` | 81 (sha256 `7819ca2a…`, verbatim from the kit) |
| `tools/f3c-trial/build.ts` | `0fe081f8b9a499118fa0ef42f4784ec7c30b1982` | 39 |
| `tools/f3c-trial/page.ts` | `04ca07528a6116f30eb14c9f5c94f0574343d798` | 120 |
| `tools/f3c-trial/sun.ts` | `749d5db6871e77e25c2359983bdd6ab1101e190a` | 73 |
| `tools/f3c-trial/table.ts` | `273f3ed5ec9d1d668cd7640e59b8bb4281539fc8` | 24 |
| `tools/f3c-trial/world.ts` | `e1549d1eb86e72488d73971d3cf2e13d720b0d64` | 46 |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

Note: sha256 `7819ca2a…` is `tests/tools/f3c-trial.test.ts`'s file sha256; its git blob id is `dfe003dd6364ab07a7ca4d56e047f7dcb0541198`.

## Appendix: full code as merged (step F3c-T, PR #140)

### `src/runtime/canvas/canvas2d.ts` (edited)

The exact diff from `d3aa6de6` to `7023f435` (3 insertions, 3 deletions), then the whole file at `7023f435` (151 lines, git blob `5267baf762c3e382b5212df159fd6d679e6db849`, sha256 `f16ef4b74ef82f2758f9fe449136a9a067e25d6cb29b9696d58d65e8fa3ce2d9`):

```diff
diff --git a/src/runtime/canvas/canvas2d.ts b/src/runtime/canvas/canvas2d.ts
index 8ce3477..5267baf 100644
--- a/src/runtime/canvas/canvas2d.ts
+++ b/src/runtime/canvas/canvas2d.ts
@@ -38,12 +38,12 @@ export function canvas2d(canvas: CanvasLike, opts: Canvas2DOptions): Canvas2D {
     onto.drawImage(img, (tile % cols) * sheet.fw, Math.floor(tile / cols) * sheet.fh, sheet.fw, sheet.fh, dx, dy, dw, dh);
   };
   const paint = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number, op: DrawOp, flipX: boolean): void => {
-    const add = op === "add";
-    if (add) ctx.globalCompositeOperation = "lighter";
+    const mode = op === "add" ? "lighter" : op === "multiply" ? "multiply" : "";
+    if (mode !== "") ctx.globalCompositeOperation = mode;
     try {
       if (!flipX) ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
       else { ctx.save(); try { ctx.translate(dx + dw, dy); ctx.scale(-1, 1); ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh); } finally { ctx.restore(); } }
-    } finally { if (add) ctx.globalCompositeOperation = "source-over"; }
+    } finally { if (mode !== "") ctx.globalCompositeOperation = "source-over"; }
   };
   const eachStatic = (box: Box, draw: (tile: number, c: number, r: number) => void): void => {
     for (let r = box.r0; r < box.r0 + box.ch; r += 1) for (let c = box.c0; c < box.c0 + box.cw; c += 1) { const tile = tileAt(box.layer, c, r); if (isStatic(box.layer, tile)) draw(tile, c, r); }
```

The whole file:

```ts
import { CHUNK, LOOK, STEPS, isStatic, type Cam, type DrawOp, type Fit, type LightPlan, type Pixels, type RenderScene, type Renderer, type Sheet, type TileLayer } from "../render/index.ts";

export type Ctx2D = {
  imageSmoothingEnabled: boolean; globalCompositeOperation: string; fillStyle: unknown;
  save(): void; restore(): void; beginPath(): void; rect(x: number, y: number, w: number, h: number): void; clip(): void;
  fillRect(x: number, y: number, w: number, h: number): void; translate(x: number, y: number): void; scale(x: number, y: number): void; fill?(): void;
  drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void; createImageData?(w: number, h: number): { data: Uint8ClampedArray }; putImageData?(data: { data: Uint8ClampedArray }, x: number, y: number): void; getImageData?(x: number, y: number, w: number, h: number): { data: Uint8ClampedArray };
};
export type CanvasLike = { width: number; height: number; getContext(id: "2d"): Ctx2D | null; addEventListener?(type: string, fn: () => void): void; removeEventListener?(type: string, fn: () => void): void };
export type Canvas2DOptions = { readonly images: (id: string) => object | undefined; readonly makeCanvas: (w: number, h: number) => CanvasLike; readonly buildsPerFrame?: number; readonly budgetBytes?: number; readonly pixels?: (id: string) => Pixels | undefined };
export type Canvas2D = Renderer & { world(scene: RenderScene, rev: number): void; lights(plan: LightPlan, fit: Fit, cam: Cam): void; frame(id: string, frame: number, fw: number, fh: number): Pixels | undefined; busy(): boolean; dispose(): void; readonly stats: { builds: number; bytes: number; lost: boolean; missing: boolean; capped: boolean; lightBuilds: number } };
type Entry = { id: string; canvas: CanvasLike; sig: string; img: object | undefined; frame: number; bytes: number; stale: boolean };
type Box = { layer: TileLayer; c0: number; r0: number; cw: number; ch: number };

export function canvas2d(canvas: CanvasLike, opts: Canvas2DOptions): Canvas2D {
  const ctx = canvas.getContext("2d");
  if (ctx === null) throw new Error("canvas2d: no 2d context");
  const budget = opts.budgetBytes ?? 32 * 2 ** 20, limit = opts.buildsPerFrame ?? 2, stats = { builds: 0, bytes: 0, lost: false, missing: false, capped: false, lightBuilds: 0 }, lru: Entry[] = [], gen = new Map<string, Entry>();
  let scene: RenderScene | null = null, rev = Number.NaN, frame = 0, built = 0, open = false, lost = false, missing = false, capped = false, hold = false;
  let lightsKey: LightPlan | null = null, lightMiss: LightPlan | null = null, darkC: CanvasLike | null = null, glowC: CanvasLike | null = null, lightBytes = 0, genBytes = 0;
  const tileAt = (layer: TileLayer, c: number, r: number): number | null | undefined => layer.tiles[r * (scene?.cols ?? 0) + c];
  const sigOf = (layer: TileLayer, c0: number, r0: number, cw: number, ch: number): string => {
    let sig = `${layer.sheet.id}/${layer.sheet.columns}`;
    for (let r = r0; r < r0 + ch; r += 1) for (let c = c0; c < c0 + cw; c += 1) { const tile = tileAt(layer, c, r); sig += isStatic(layer, tile) ? `:${tile}` : ":."; }
    return sig;
  };
  const boxOf = (id: string): Box | null => {
    const hit = /^chunk:([ag])(\d+):(\d+),(\d+)$/.exec(id);
    const layer = hit === null || scene === null ? undefined : (hit[1] === "a" ? scene.above : scene.ground)[Number(hit[2] ?? 0)];
    if (hit === null || scene === null || layer === undefined) return null;
    const c0 = Number(hit[3]) * CHUNK, r0 = Number(hit[4]) * CHUNK;
    return c0 >= scene.cols || r0 >= scene.rows ? null : { layer, c0, r0, cw: Math.min(CHUNK, scene.cols - c0), ch: Math.min(CHUNK, scene.rows - r0) };
  };
  const drop = (entry: Entry): void => { const at = lru.indexOf(entry); if (at >= 0) lru.splice(at, 1); stats.bytes -= entry.bytes; entry.canvas.width = 0; entry.canvas.height = 0; };
  const touch = (entry: Entry): void => { const at = lru.indexOf(entry); if (at >= 0) lru.splice(at, 1); lru.push(entry); entry.frame = frame; };
  const tileBlit = (onto: Ctx2D, img: object, sheet: Sheet, tile: number, dx: number, dy: number, dw: number, dh: number): void => {
    const cols = Math.max(1, sheet.columns);
    onto.drawImage(img, (tile % cols) * sheet.fw, Math.floor(tile / cols) * sheet.fh, sheet.fw, sheet.fh, dx, dy, dw, dh);
  };
  const paint = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number, op: DrawOp, flipX: boolean): void => {
    const mode = op === "add" ? "lighter" : op === "multiply" ? "multiply" : "";
    if (mode !== "") ctx.globalCompositeOperation = mode;
    try {
      if (!flipX) ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      else { ctx.save(); try { ctx.translate(dx + dw, dy); ctx.scale(-1, 1); ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh); } finally { ctx.restore(); } }
    } finally { if (mode !== "") ctx.globalCompositeOperation = "source-over"; }
  };
  const eachStatic = (box: Box, draw: (tile: number, c: number, r: number) => void): void => {
    for (let r = box.r0; r < box.r0 + box.ch; r += 1) for (let c = box.c0; c < box.c0 + box.cw; c += 1) { const tile = tileAt(box.layer, c, r); if (isStatic(box.layer, tile)) draw(tile, c, r); }
  };
  const bake = (id: string, box: Box): Entry | null => {
    const img = opts.images(box.layer.sheet.id), map = scene;
    if (img === undefined || map === null) { missing = true; return null; }
    const w = box.cw * map.tileW, h = box.ch * map.tileH, made = opts.makeCanvas(w, h), bctx = made.getContext("2d");
    if (bctx === null) { missing = true; return null; }
    bctx.imageSmoothingEnabled = false;
    eachStatic(box, (tile, c, r) => tileBlit(bctx, img, box.layer.sheet, tile, (c - box.c0) * map.tileW, (r - box.r0) * map.tileH, box.layer.sheet.fw, box.layer.sheet.fh));
    const entry: Entry = { id, canvas: made, sig: sigOf(box.layer, box.c0, box.r0, box.cw, box.ch), img, frame, bytes: w * h * 4, stale: false };
    stats.builds += 1; stats.bytes += entry.bytes; built += 1; lru.push(entry);
    return entry;
  };
  const freeLights = (): void => { stats.bytes -= lightBytes; lightBytes = 0; lightsKey = null; if (darkC !== null) { darkC.width = 0; darkC.height = 0; } if (glowC !== null) { glowC.width = 0; glowC.height = 0; } darkC = null; glowC = null; };
  const dropGen = (entry: Entry): void => { gen.delete(entry.id); stats.bytes -= entry.bytes; genBytes -= entry.bytes; entry.canvas.width = 0; entry.canvas.height = 0; };
  const onLost = (): void => { lost = true; stats.lost = true; }, onRestored = (): void => { lost = false; stats.lost = false; hold = true; stats.missing = false; lightMiss = null; freeLights(); for (const entry of [...lru]) drop(entry); for (const entry of [...gen.values()]) dropGen(entry); };
  canvas.addEventListener?.("contextlost", onLost); canvas.addEventListener?.("contextrestored", onRestored);
  return {
    stats,
    world(next, nextRev) {
      scene = next;
      if (nextRev === rev) return;
      rev = nextRev;
      for (const entry of [...lru]) {
        const box = boxOf(entry.id);
        if (box === null) { drop(entry); continue; }
        if (entry.sig !== sigOf(box.layer, box.c0, box.r0, box.cw, box.ch) || opts.images(box.layer.sheet.id) !== entry.img) entry.stale = true;
      }
    },
    busy: () => !lost && (hold || missing || capped),
    dispose() { canvas.removeEventListener?.("contextlost", onLost); canvas.removeEventListener?.("contextrestored", onRestored); for (const entry of [...lru]) drop(entry); for (const entry of [...gen.values()]) dropGen(entry); freeLights(); lightMiss = null; scene = null; },
    lights(plan, fit, cam) {
      if (!open || lost) return;
      if (lightMiss === plan) return;
      if (lightsKey !== plan) {
        const same = darkC !== null && glowC !== null && darkC.width === plan.w && darkC.height === plan.h;
        if (!same) freeLights();
        const dark = same && darkC !== null ? darkC : opts.makeCanvas(plan.w, plan.h), glow = same && glowC !== null ? glowC : opts.makeCanvas(plan.w, plan.h);
        if (same) { dark.width = plan.w; glow.width = plan.w; }
        const dctx = dark.getContext("2d"), gctx = glow.getContext("2d");
        if (dctx === null || gctx === null) { dark.width = 0; dark.height = 0; glow.width = 0; glow.height = 0; freeLights(); lightMiss = plan; missing = true; return; }
        const put = (onto: Ctx2D, colour: (i: number) => string): void => { onto.imageSmoothingEnabled = false; for (let y = 0; y < plan.h; y += 1) { let from = -1, ink = ""; for (let x = 0; x <= plan.w; x += 1) { const c = x < plan.w ? colour(y * plan.w + x) : ""; if (c === ink) continue; if (from >= 0) { onto.fillStyle = ink; onto.fillRect(from, y, x - from, 1); } from = c === "" ? -1 : x; ink = c; } } };
        put(dctx, (i) => { const k = plan.dark[i] ?? 0; return k === 0 ? "" : `rgba(3,8,26,${k / STEPS})`; });
        put(gctx, (i) => { const lv = plan.level[i] ?? 0; if (lv < 4) return ""; const idx = plan.tint?.[i] ?? 0; const ink = idx > 0 ? plan.colours?.[idx - 1] ?? "255,176,72" : "255,176,72"; return `rgba(${ink},${((lv - 3) * 2) / STEPS})`; });
        if (!same) { lightBytes = plan.w * plan.h * 8; stats.bytes += lightBytes; darkC = dark; glowC = glow; }
        lightsKey = plan; stats.lightBuilds += 1;
      }
      if (darkC === null || glowC === null) return;
      const dx = fit.padX - cam.devX, dy = fit.padY - cam.devY, dw = plan.w * plan.res * fit.s, dh = plan.h * plan.res * fit.s;
      ctx.imageSmoothingEnabled = false; ctx.drawImage(darkC, 0, 0, plan.w, plan.h, dx, dy, dw, dh);
      ctx.globalCompositeOperation = "lighter"; ctx.drawImage(glowC, 0, 0, plan.w, plan.h, dx, dy, dw, dh); ctx.globalCompositeOperation = "source-over";
    },
    beginFrame(fit: Fit, clear: string) {
      frame += 1; built = 0; missing = false; capped = false;
      if (open) { ctx.restore(); open = false; }
      if (lost) return;
      if (canvas.width !== fit.devW) canvas.width = fit.devW;
      if (canvas.height !== fit.devH) canvas.height = fit.devH;
      ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = clear; ctx.fillRect(0, 0, fit.devW, fit.devH);
      ctx.save(); open = true; ctx.beginPath(); ctx.rect(fit.padX, fit.padY, fit.artW * fit.s, fit.artH * fit.s); ctx.clip();
    },
    frame(id, index, fw, fh) {
      const img = opts.images(id); if (img === undefined) return undefined;
      const cols = Math.max(1, Math.floor(((img as { width?: number }).width ?? fw) / fw) || 1), bctx = opts.makeCanvas(fw, fh).getContext("2d");
      if (bctx?.getImageData === undefined) return undefined;
      bctx.drawImage(img, (index % cols) * fw, Math.floor(index / cols) * fh, fw, fh, 0, 0, fw, fh); return { w: fw, h: fh, data: bctx.getImageData(0, 0, fw, fh).data };
    },
    drawImage(id, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX) {
      if (lost) return;
      if (!id.startsWith("chunk:")) {
        const hit = gen.get(id);
        if (hit !== undefined) { gen.delete(id); hit.frame = frame; gen.set(id, hit); paint(hit.canvas, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return; }
        const px = opts.pixels?.(id);
        if (px !== undefined) {
          const made = opts.makeCanvas(px.w, px.h), bctx = made.getContext("2d");
          if (bctx?.createImageData === undefined || bctx.putImageData === undefined) { missing = true; return; }
          const image = bctx.createImageData(px.w, px.h); image.data.set(px.data); bctx.putImageData(image, 0, 0);
          gen.set(id, { id, canvas: made, sig: "", img: undefined, frame, bytes: px.w * px.h * 4, stale: false }); stats.bytes += px.w * px.h * 4; genBytes += px.w * px.h * 4; paint(made, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return;
        }
        const img = opts.images(id);
        if (img === undefined) missing = true; else paint(img, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX);
        return;
      }
      const box = boxOf(id), map = scene;
      if (box === null || map === null) { missing = true; return; }
      const hit = lru.find((entry) => entry.id === id);
      if (hit !== undefined && !hit.stale) { touch(hit); paint(hit.canvas, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return; }
      if (built < limit) { if (hit !== undefined) drop(hit); const made = bake(id, box); if (made !== null) paint(made.canvas, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return; }
      const img = opts.images(box.layer.sheet.id), scaleX = dw / (box.cw * map.tileW || 1), scaleY = dh / (box.ch * map.tileH || 1);
      if (img === undefined) { missing = true; return; }
      capped = true;
      eachStatic(box, (tile, c, r) => tileBlit(ctx, img, box.layer.sheet, tile, dx + (c - box.c0) * map.tileW * scaleX, dy + (r - box.r0) * map.tileH * scaleY, box.layer.sheet.fw * scaleX, box.layer.sheet.fh * scaleY));
    },
    fillRect(x, y, w, h, colour) { if (lost) return; ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); },
    fillRects(rects, colour) { if (lost) return; ctx.beginPath(); ctx.fillStyle = colour; for (let i = 0; i < rects.length; i += 4) ctx.rect(rects[i] ?? 0, rects[i + 1] ?? 0, rects[i + 2] ?? 0, rects[i + 3] ?? 0); ctx.fill?.(); },
    endFrame() {
      if (open) { ctx.restore(); open = false; }
      if (!lost) { while (genBytes + lightBytes > LOOK.cacheBytes) { const oldest = gen.values().next().value; if (oldest === undefined || oldest.frame === frame) break; dropGen(oldest); } while (stats.bytes > budget) { const oldest = lru[0]; if (oldest === undefined || oldest.frame === frame) break; drop(oldest); } for (const entry of [...gen.values()]) if (frame - entry.frame >= 120) dropGen(entry); }
      stats.missing = missing; stats.capped = capped;
      if (!lost && !missing && !capped) hold = false;
    },
  };
}
```

### `src/runtime/render/types.ts` (edited)

The exact diff from `d3aa6de6` to `7023f435` (2 insertions, 1 deletions), then the whole file at `7023f435` (39 lines, git blob `a5cf8125a5e72121143452bfe7cbc9ff978cfb14`, sha256 `d380e8e788d21e72a0d18a1ff6756e2cf3da595049bb4379af6daa907ed1eed1`):

```diff
diff --git a/src/runtime/render/types.ts b/src/runtime/render/types.ts
index 8709df0..a5cf812 100644
--- a/src/runtime/render/types.ts
+++ b/src/runtime/render/types.ts
@@ -11,7 +11,8 @@ export type Cam = { readonly x: number; readonly y: number; readonly devX: numbe
 /** Fixed bands, drawn in this order. `fxGround` sits on the ground; `flash` sits over the glow. "wash" holds the night wash and stage dim (slice 31). */
 export const BANDS = ["base", "fxGround", "wash", "fxAir", "glow", "flash", "ui"] as const;
 export type Band = (typeof BANDS)[number];
-export type DrawOp = "normal" | "add";
+/** `multiply` (F3c) darkens what is under it; engine-internal, never stored (the stored `Blend` stays normal | add). */
+export type DrawOp = "normal" | "add" | "multiply";
 export type DrawCmd = { readonly band: Band; readonly sheet: string; readonly sx: number; readonly sy: number; readonly sw: number; readonly sh: number; readonly dx: number; readonly dy: number; readonly dw: number; readonly dh: number; readonly op: DrawOp; readonly flipX: boolean; readonly selfLit?: boolean; readonly rects?: readonly number[]; readonly colour?: string };
 /** A baked motion atlas: `n` poses in one row, shared by every tile of that index. */
 export type TileMotion = { readonly key: string; readonly n: number; readonly parts: readonly MotionPart[] };
```

The whole file:

```ts
import type { MotionPart } from "./motion.ts";
/** Render core types (step 27). Pure data: the renderer reads these and never mutates engine state. */
/** One clip, in the project-format §6.2 AssetMeta `clips[]` shape. */
export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly fps?: number; readonly ms?: readonly number[]; readonly loop?: boolean; readonly events?: unknown; readonly points?: unknown };
/** AssetMeta `anchor` (§6.2). Absent, or "auto" until slice 30 resolves it, means bottom-centre. */
export type Anchor = { readonly x: number; readonly y: number; readonly units: "px" | "norm" } | "auto";
/** A frame sheet: an asset id plus its grid. `fw`/`fh` are the frame (or tile) size in art px. */
export type Sheet = { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number; readonly anchor?: Anchor };
export type Fit = { readonly s: number; readonly devW: number; readonly devH: number; readonly artW: number; readonly artH: number; readonly padX: number; readonly padY: number; readonly tilesW: number; readonly tilesH: number };
export type Cam = { readonly x: number; readonly y: number; readonly devX: number; readonly devY: number };
/** Fixed bands, drawn in this order. `fxGround` sits on the ground; `flash` sits over the glow. "wash" holds the night wash and stage dim (slice 31). */
export const BANDS = ["base", "fxGround", "wash", "fxAir", "glow", "flash", "ui"] as const;
export type Band = (typeof BANDS)[number];
/** `multiply` (F3c) darkens what is under it; engine-internal, never stored (the stored `Blend` stays normal | add). */
export type DrawOp = "normal" | "add" | "multiply";
export type DrawCmd = { readonly band: Band; readonly sheet: string; readonly sx: number; readonly sy: number; readonly sw: number; readonly sh: number; readonly dx: number; readonly dy: number; readonly dw: number; readonly dh: number; readonly op: DrawOp; readonly flipX: boolean; readonly selfLit?: boolean; readonly rects?: readonly number[]; readonly colour?: string };
/** A baked motion atlas: `n` poses in one row, shared by every tile of that index. */
export type TileMotion = { readonly key: string; readonly n: number; readonly parts: readonly MotionPart[] };
/** A tile layer. `anims` is `tileProps.anim` resolved to clips: tile index → clip. Tiles share one offsetMs. `motion` is the atlas plan per tile index. */
export type TileLayer = { readonly sheet: Sheet; readonly tiles: readonly (number | null)[]; readonly anims?: Readonly<Record<number, Clip>>; readonly motion?: Readonly<Record<number, TileMotion>> };
/** A unit, prop, or effect anchored on a unit. `ox`/`oy` move the drawing, never the sort. `flipX` comes from the clip fallback (slice 30, `noMirror`). */
export type Standing = { readonly kind: "object" | "unit" | "fxBehind" | "fxFront"; readonly sheet: Sheet; readonly c: number; readonly r: number; readonly dx?: number; readonly dy?: number; readonly ox?: number; readonly oy?: number; readonly z?: number; readonly frame?: number; readonly clip?: Clip; readonly flipX?: boolean; readonly faceSwap?: boolean; readonly key?: string; readonly motion?: TileMotion; readonly squash?: boolean; readonly lagMs?: number; readonly sceneLit?: boolean; readonly look?: string; readonly scale?: number; readonly op?: DrawOp };
/** Anything drawn above the world: wash, effect air, glow or UI. `x`/`y` are top-left in world art px. */
export type Overlay = { readonly band: Exclude<Band, "base">; readonly sheet: Sheet; readonly x: number; readonly y: number; readonly frame?: number; readonly clip?: Clip; readonly startMs?: number; readonly op?: DrawOp; readonly selfLit?: boolean; readonly look?: string; readonly scale?: number };
export type SceneDot = { readonly band: Exclude<Band, "base" | "ui">; readonly x: number; readonly y: number; readonly size: number; readonly colour: string; readonly alpha: number };
/** A map background picture. `depth` 1 scrolls with the map; 0 stays on screen. Drawn at native size, never scaled. */
export type Backdrop = { readonly sheet: Sheet; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
export type RenderScene = { readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number; readonly ground: readonly TileLayer[]; readonly above: readonly TileLayer[]; readonly standing: readonly Standing[]; readonly overlays: readonly Overlay[]; readonly dots?: readonly SceneDot[]; readonly dueMs?: number; readonly backdrop?: readonly Backdrop[] };
export type DrawList = { readonly cmds: readonly DrawCmd[]; readonly dueMs: number };
/** The draw adapter (ARCH §12.4). Canvas2D (step 28) and WebGL2 (later) implement it; the test backend lives in tests/. */
export interface Renderer {
  beginFrame(fit: Fit, clear: string): void;
  drawImage(sheet: string, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number, op: DrawOp, flipX: boolean): void;
  fillRect(x: number, y: number, w: number, h: number, colour: string): void;
  fillRects?(rects: readonly number[], colour: string): void;
  endFrame(): void;
}
/** What the last drawn frame depended on. `rev` is the host's world/project revision. */
export type FrameStamp = { readonly rev: number; readonly tMs: number; readonly s: number; readonly devW: number; readonly devH: number; readonly camDevX: number; readonly camDevY: number };
```

### `tests/tools/f3c-trial.test.ts` (new)

The whole file at `7023f435` (81 lines, git blob `dfe003dd6364ab07a7ca4d56e047f7dcb0541198`, sha256 `7819ca2a8afbc84793a0102451e550b49ff5e25ee862849c3feda4aebfe48137`):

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
test("the table: percentiles, drops over 12.5 ms and 25 ms, nine result rows and three memory rows (plan § (i) metrics)", () => {
  assert.deepEqual(stats([5, 1, 3, 2, 4]), { n: 5, p50: 3, p95: 5, p99: 5, max: 5 });
  assert.deepEqual([dropped([8, 13, 26, 12.5], DROP.hz120), dropped([8, 13, 26, 25], DROP.hz60)], [2, 1]);
  const rows = ["0", "A", "C"].flatMap((variant) => ["still", "pan", "place"].map((cond) => ({ variant, cond, ms: [1, 2], gaps: [16, 30] })));
  const mem = { mb: 1, layerMb: 0, builds: 2, layerBuilds: 0, heapMb: null, firstMs: 5, chunkMs: null, lost: false };
  const text = table("F3c-T · test", rows, ["0", "A", "C"].map((variant) => ({ ...mem, variant }))).split("\n");
  assert.deepEqual([text.length, text[2], text[12], text.at(-1)?.startsWith("Android graphics memory")], [16, "0 still 2 2.0 2.0 2.0 2.0 | 2 1 of 2", "0 1.0 0.0 2 0 n/a 5.0 - no", true]);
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

### `tools/f3c-trial/build.ts` (new)

The whole file at `7023f435` (39 lines, git blob `0fe081f8b9a499118fa0ef42f4784ec7c30b1982`, sha256 `72e5226515d52f5042740a40f58415a90721b661de7b37ab6fbcbbd9abf34010`):

```ts
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { refuse, release, ROOT, sha, toJs } from "../play-stage/build.ts";
/** The page's only HTML: a full-screen board, the readout, and the Copy button the table turns on. */
export const HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>F3c-T trial</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:#0d1220}#board{display:block;width:100vw;height:100vh;height:100dvh;image-rendering:pixelated;touch-action:none}#read{position:fixed;top:0;left:0;right:0;margin:0;padding:4px 8px;background:rgba(8,10,16,.78);color:#f4efe2;font:12px/1.3 monospace;white-space:pre-wrap;z-index:5}#copy{position:fixed;bottom:12px;right:12px;min-height:44px;z-index:6}</style></head><body><canvas id="board"></canvas><pre id="read">F3c-T trial: loading</pre><button id="copy" type="button" hidden>Copy table</button><script type="module" src="./tools/f3c-trial/page.js"></script></body></html>\n`;
/** Static build of the trial page for a phone (a gh-pages subpath, published by CoS only with the CEO's OK): TS stripped, JSON inlined as .json.js, the template's pack PNGs copied byte for byte. */
export const ENTRY = "tools/f3c-trial/page.ts", ASSETS = "data/templates/demo.tileproj/assets", BAD = /tools\/maker|catalogue\.json/;
export function build(out: string, commit: string, root: string = ROOT): string {
  const why = !/^[0-9a-f]{40}$/.test(commit) ? "build: commit must be a full 40-character sha" : existsSync(out) && readdirSync(out).length > 0 ? "build: not empty" : "";
  if (why !== "") {
    throw new Error(why);
  }
  const bag = new Map<string, string | Buffer>(), seen = new Set<string>();
  const walk = (rel: string): void => {
    if (BAD.test(rel)) {
      throw new Error(`build: ${rel}`);
    }
    seen.add(rel);
    const raw = readFileSync(join(root, rel), "utf8");
    bag.set(rel.endsWith(".json") ? `${rel}.js` : rel.replace(/\.ts$/, ".js"), rel.endsWith(".json") ? `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}` : toJs(rel, release(raw, rel), (dep) => (seen.has(dep) ? undefined : walk(dep))));
  };
  walk(ENTRY);
  bag.set("index.html", HTML);
  for (const name of readdirSync(join(root, ASSETS)).filter((n) => n.endsWith(".png"))) bag.set(`${ASSETS}/${name}`, readFileSync(join(root, ASSETS, name)));
  const files = [...bag].sort(([a], [b]) => (a < b ? -1 : 1)), body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: Object.fromEntries(files.map(([k, v]) => [k, sha(v)])) }, null, 2)}\n`;
  for (const [name, data] of files) {
    mkdirSync(dirname(join(out, name)), { recursive: true });
    writeFileSync(join(out, name), data);
  }
  writeFileSync(join(out, "build.json"), body);
  return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), why = out === undefined ? "usage: node tools/f3c-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(git("rev-parse", "HEAD").trim(), process.argv[3], git("status", "--porcelain", "--untracked-files=no"));
  console.error(why ?? build(out ?? "", process.argv[3] ?? git("rev-parse", "HEAD").trim()));
  process.exitCode = why === null ? 0 : 1;
}
```

### `tools/f3c-trial/page.ts` (new)

The whole file at `7023f435` (120 lines, git blob `04ca07528a6116f30eb14c9f5c94f0574343d798`, sha256 `572612a62ebafc2e2eb831d94f73d32b89505df2adbbb044e12f71e9db027332`):

```ts
import project from "../../data/templates/demo.tileproj/project.json" with { type: "json" };
import manifest from "../art-bake/pack-manifest.json" with { type: "json" };
import { createClock } from "../../src/core/clock/index.ts";
import { createDriver, type Driver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { fitView, type Band, type DrawOp, type Fit, type Overlay } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/runtime/scene/world-scene.ts";
import { floorS } from "../play-stage/camera-touch.ts";
import { screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
import { CONDS, table, VARIANTS, type Mem, type Row } from "./table.ts";
import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
/** F3c-T phone trial (plan § (i)): variants 0, A and C, each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each run, smokes only). */
const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 };
const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
const pics = new Map<string, ImageBitmap>(), layers = new Map<string, OffscreenCanvas>();
for (const id of Object.keys(project.project.assets)) pics.set(id, await createImageBitmap(await (await fetch(new URL(`../../data/templates/demo.tileproj/assets/${id}.png`, import.meta.url))).blob()));
const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) => [id, { w: b.width, h: b.height }]));
const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
const plan = SHOT !== null ? [["C", "still"] as const] : VARIANTS.flatMap((v) => CONDS.map((c) => [v, c] as const));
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
  const k = Math.min(1, el / (MS["pan"] ?? 1) / SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
  const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
  for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now();
    run.objects = [...run.objects, { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } }];
    for (const [cx, cy] of variant === "C" ? [[Math.floor(c / 16), Math.floor(r / 16)] as const] : []) buildChunk(cx, cy);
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
  const [variant, cond] = plan[at] ?? ["C", "still"], dur = variant === "C" && cond === "still" && SOAK > 0 ? SOAK : (MS[cond] ?? 0) * SCALE, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
  run.heap = typeof used === "number" ? Math.max(run.heap ?? 0, used / 1_048_576) : run.heap;
  read.textContent = `F3c-T trial: variant ${variant}, ${cond}, ${Math.floor((performance.now() - run.t0) / 1000)} s (${at + 1} of ${plan.length})`;
  if (SHOT !== null || done || performance.now() - run.t0 < dur || driver === undefined) return;
  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0) });
  Object.assign(run, { prevTs: -1, t0: performance.now() });
  at += 1;
  if (plan[at]?.[0] === variant) return;
  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, lost: driver.backend.stats.lost });
  if (at < plan.length) return boot();
  driver.dispose();
  done = true;
  read.textContent = table(`F3c-T · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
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

### `tools/f3c-trial/sun.ts` (new)

The whole file at `7023f435` (73 lines, git blob `749d5db6871e77e25c2359983bdd6ab1101e190a`, sha256 `52ed68994377841b54e10344ffb2a3a07d5be5bc65b745b20922564b2345139d`):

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

### `tools/f3c-trial/table.ts` (new)

The whole file at `7023f435` (24 lines, git blob `273f3ed5ec9d1d668cd7640e59b8bb4281539fc8`, sha256 `021bc4bf3a0d0d69fe7960cd6a172d83030c459383b3790294414aa8375cacf6`):

```ts
/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames at 120 Hz and 60 Hz, memory and build counters. Plain text the CEO pastes. */
export type Stats = { readonly n: number; readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number };
/** A frame counts as dropped when its gap is over 1.5 panel frames: 12.5 ms at 120 Hz (8.3 ms), 25 ms at 60 Hz. */
export const DROP = { hz120: 12.5, hz60: 25 } as const;
export const VARIANTS = ["0", "A", "C"] as const, CONDS = ["still", "pan", "place"] as const;
export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[] };
export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly lost: boolean };
export function stats(ms: readonly number[]): Stats {
  const s = [...ms].sort((a, b) => a - b), at = (q: number): number => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
  return { n: s.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: s[s.length - 1] ?? 0 };
}
export const dropped = (gaps: readonly number[], over: number): number => gaps.filter((g) => g > over).length;
const f1 = (v: number): string => v.toFixed(1);
export function table(head: string, rows: readonly Row[], mems: readonly Mem[]): string {
  const lines = [head, "variant cond  frames p50 p95 p99 max | dropped@120Hz dropped@60Hz of gaps"];
  for (const r of rows) {
    const s = stats(r.ms);
    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.hz120)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}`);
  }
  lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
  for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
  lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
  return lines.join("\n");
}
```

### `tools/f3c-trial/world.ts` (new)

The whole file at `7023f435` (46 lines, git blob `e1549d1eb86e72488d73971d3cf2e13d720b0d64`, sha256 `81818197e01681777237aec2745484015dba27aef67b745533c5782ddaf573f3`):

```ts
import { retile } from "../../src/editor/stage/retile.ts";
import { footAt } from "../../src/runtime/render/frames.ts";
import type { SceneAsset, SceneObject, SceneUnit, SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { assetOf, assetsOf } from "../play-stage/art.ts";
import { A32, type Caster, type Shape } from "./sun.ts";
type Obj = Record<string, unknown>;
export type Size = { readonly w: number; readonly h: number };
export type Trial = { readonly world: SceneWorld; readonly ids: Readonly<Record<string, string>>; readonly casterOf: (o: SceneObject) => Caster; readonly unitsAt: (tMs: number, nudged: boolean) => SceneUnit[]; readonly contactOf: (u: SceneUnit) => Caster };
/** The trial map (plan § (i) F3c-T, UX U5): 40 × 40 tiles at 32 px from the demo template's ART2 pack, two 14 × 14 ponds (392 of 1600 cells), 100 oaks, 10 houses and 10 walking units. */
export const SIZE = 40, TILE = 32, OAKS = 100, PONDS = [[3, 18], [22, 24]] as const, POND = 14;
export const HOUSES = [[19, 2], [9, 1], [30, 1], [2, 36], [12, 37], [33, 18], [18, 20], [26, 9], [8, 26], [36, 8]] as const;
/** The C3/C4 crop: an oak one tile right of the house at (19, 2), and unit 0's lane on row 3 beside it. */
export const CROP = { oak: [20, 2], lane: [18, 3] } as const;
/** Ten placements, one per chunk centre (chunk 0 twice), for condition (iii). */
export const PLACE = [[8, 8], [24, 8], [36, 8], [8, 24], [24, 24], [36, 24], [8, 36], [24, 36], [36, 36], [10, 10]] as const;
const UNIT_NAMES = ["knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"] as const;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const inPond = (c: number, r: number): boolean => PONDS.some(([pc, pr]) => c >= pc && c < pc + POND && r >= pr && r < pr + POND);
export function trialWorld(project: unknown, manifest: unknown, sizes: Readonly<Record<string, Size>>): Trial {
  const metas = assetsOf(project), ids = Object.fromEntries(Object.entries(metas).map(([id, m]) => [isObj(m) ? String(m["name"]) : id, id]));
  const rows = isObj(manifest) && Array.isArray(manifest["assets"]) ? (manifest["assets"] as Obj[]) : [];
  const rowOf = (id: string): Obj => rows.find((r) => String(r["file"]).endsWith(`/${String(isObj(metas[id]) ? metas[id]["name"] : "")}.png`)) ?? {};
  const assets: Record<string, SceneAsset> = Object.fromEntries(Object.entries(metas).map(([id, meta]) => [id, assetOf(meta, id, sizes[id]?.w ?? 0, sizes[id]?.h ?? 0, { w: TILE, h: TILE, from: "settings" })] as const).filter((e): e is readonly [string, SceneAsset] => e[1] !== null));
  const ground = ids["ground-32"] ?? "", terrain = Array.from({ length: SIZE * SIZE }, (_, i) => (inPond(i % SIZE, Math.floor(i / SIZE)) ? 1 : 0));
  const map = retile({ cols: SIZE, rows: SIZE, layers: [{ id: "ground", tileset: ground, autotile: 8, tiles: [] }], logic: { terrain, palette: { "0": "floor", "1": "water" } } }, project);
  const tiles = ((map["layers"] as Obj[])[0]?.["tiles"] ?? []) as (number | null)[];
  const taken = new Set<string>([...HOUSES, CROP.oak].flatMap(([c, r]) => [-1, 0, 1].map((d) => `${c + d},${r}`)));
  for (let i = 0; i < 10; i += 1) taken.add(`${CROP.lane[0] + (i % 5)},${CROP.lane[1] + Math.floor(i / 5)}`);
  const objects: SceneObject[] = [...HOUSES.map(([c, r]) => ({ assetId: ids["house-red-32"] ?? "", at: { c, r } })), { assetId: ids["oak-400-32"] ?? "", at: { c: CROP.oak[0], r: CROP.oak[1] } }];
  for (let i = 0; objects.length < HOUSES.length + OAKS && i < SIZE * SIZE * 8; i += 1) {
    const c = (i * 7 + Math.floor(i / SIZE) * 3) % SIZE, r = (i * 13 + 5) % SIZE;
    if (inPond(c, r) || taken.has(`${c},${r}`) || r < 1) continue;
    taken.add(`${c},${r}`);
    objects.push({ assetId: ids[i % 2 === 0 ? "oak-400-32" : "oak-417-32"] ?? "", at: { c, r } });
  }
  const castAt = (id: string, foot: { readonly x: number; readonly y: number }, a32: number): Caster => ({ x: foot.x, y: foot.y, k: typeof rowOf(id)["k"] === "number" ? Number(rowOf(id)["k"]) : 1, shapes: (Array.isArray(rowOf(id)["shadow"]) ? rowOf(id)["shadow"] : []) as Shape[], a32 });
  const casterOf = (o: SceneObject): Caster => castAt(o.assetId, footAt(o.at.c, o.at.r, TILE, TILE), A32.cast);
  const contactOf = (u: SceneUnit): Caster => castAt(u.sprite, footAt(u.at.c, u.at.r, TILE, TILE, (u.offset?.dx ?? 0) * TILE, (u.offset?.dy ?? 0) * TILE), A32.contact);
  const lanes = [CROP.lane, [6, 1], [28, 4], [1, 12], [20, 14], [30, 16], [4, 33], [16, 34], [27, 38], [34, 30]] as const;
  const unitsAt = (tMs: number, nudged: boolean): SceneUnit[] => lanes.map(([c0, r0], i) => {
    const p = ((tMs / 1000 + i * 0.37) % 8 + 8) % 8, pos = p < 4 ? p : 8 - p, whole = Math.min(3, Math.floor(pos));
    return { id: `u${i}`, sprite: ids[UNIT_NAMES[i % UNIT_NAMES.length] ?? ""] ?? "", at: { c: c0 + whole, r: r0 + (nudged && i === 0 ? 1 : 0) }, offset: { dx: pos - whole, dy: 0 }, facing: p < 4 ? "E" : "W", alive: true, action: "walk" };
  });
  const world: SceneWorld = { cols: SIZE, rows: SIZE, tileW: TILE, tileH: TILE, mapSeed: 1, assets, layers: [{ tileset: ground, aboveUnits: false, visible: true, tiles }], units: [], objects, overlays: [] };
  return { world, ids, casterOf, unitsAt, contactOf };
}
```

