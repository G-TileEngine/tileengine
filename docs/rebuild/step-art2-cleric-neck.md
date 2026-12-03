# step-art2-cleric-neck: the Cleric's collar deleted and the robe raised to the chin and sloped to the shoulders (ART2 gate look rework after the CEO's idle eye pass)

The rebuild record for the ART2 Cleric-neck step (`step-art2-cleric-neck`). This is the ART2 gate look rework after the CEO's idle eye pass (3 Dec 13:15 London, via Chief Of Staff: **not a pass**). It is **not ART2b4** and **not a plan row**: the maker overhaul plan was not updated. The rule it implements is UX's neck rule in UX's look response r2 (13:23 London, sha256 `6fb8825b958ee2f29136d99ea7e278480241d9b5a2d89074d0b5045e8fc199ef`), § 1 "Cleric neck (must-fix, the only unit change he named)". Counted **98** lines (the trial was 98; the limit is 400; `pack-manifest.json` is generated and is not counted; the pack PNG counts 0).

This step changes only `CLERIC.rows` in `tools/art-bake/recipes/folk.ts`. The `collar` row (an outlined cream `ell` at the head, `cast: true`) is **deleted**, and the robe slab's top level `[35.8, 5.8, 3.8]` is replaced by two, `[40, 2.6, 3.6]` (the head's bottom, so the robe starts on the row under the chin) and `[37, 6, 4.4]` (the shoulders slope out 1 px per row to the base's shoulder level). Rows are now boots, robe, sleeves, hair and hairback. On the pack Cleric the yoke is gone, no neck skin shows under the chin on any facing, and front and side y14 x16–19 are the robe's 1 px neckline `74,58,40` under the unchanged line rule. `pack.ts` reprints one pack PNG (`cleric-32.png`) and the Cleric asset's 3 lines in the regenerated `pack-manifest.json`. Two pin edits follow the guide: the ART2b2 test's Cleric RGBA and 5-unit silhouette pins, and the ART2b3 test's 6-unit silhouette pin. A new shipped test pins the neck rule. Bake-side only: nothing in `src/**`. `body.ts`, `BIPED`, the line rule (`unitView`), `pack.ts`, the bake CLI and RECIPES are unchanged. The bake manifest hash stays `7ae71cfa…`.

Guide: `docs/maker/steps/step-art2-cleric-neck.md` r1 (r1b lock; sha256 `5cdf3574399045cdb1fc8d7be62b3608f51344c2eab1bc747fd9970315e380aa`, 231 lines, blob `f3ed2c1b41511acfd7e3e7b7788940dd76d9c822`), on the kit-push `850dd8fd` and unchanged on the branch and at the merge.

Kit: `handoff/steps/tests/step-art2-cleric-neck/` (10 files; 9 content files plus `SHA256SUMS` sha256 `1b36c7e937d756ece5d1797720da2fb35019b24f5155d8e04eb56022c69ade6c`, 9 lines, blob `45ab0f22b62ef6d86ab4aaff21b8e249d051490f`; the three shipped tests, `plants-art2-cleric-neck.py`, and `ref/` with its expected output). The kit was on the kit-push, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `850dd8fdb3da4a55ae22b8fb4cc7d3dcb31e274a` (3 Dec 14:21:44, tree `be4997bb0b629f0d0fc411023a6414e33867c858`), the kit-push: the r1 guide (r1b lock), the 10-file kit and QA's kit review, docs and handoff only (12 files, +685), on `0d62cef9316b4e3e32be55cb2d7d11aa0e68061b` (12:26:36, tree `e16c7cdaa932a71bb5930f69812d9420e8726596`; ART2b3's merge `c0081995` plus its docs-only record, README row 52 and QA reviews). Product (`src/`, `tests/`, `tools/`) is identical on `c0081995`, `0d62cef9` and `850dd8fd`. ChatA branched from `850dd8fd` |
| Trial | EA trialled the step on `0d62cef9`. Trial commit `5bc308edc26850c9692655a1e374b20c14cf584e` (not in this repo), tree `e113faa2df6f2f9ece5088dd60272843cac159bd`, recoverable by `git am` of `art2-cleric-neck-trial.patch` (sha256 `6584a1f85caca97ff3622d38f47bf191ef5b60d42475839f4e7214bf627de321`) on `0d62cef9`. Counted 98 (+93 −5) of 400, green 1268, plants 8/8, base-against-trial equivalence 67 cases, 0 diffs. Product at `850dd8fd` equals `0d62cef9`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the r1b lock (sha256 `72346bcd36c5284d149923d812967255090494d56deec931e131467938ba9ebd`, 11 lines, citing guide `5cdf3574…`; not pushed). It differs from the r1 lock's paste only in the guide sha on L4. ChatA branched from the kit-push `850dd8fd` |
| Guide | `docs/maker/steps/step-art2-cleric-neck.md` r1, sha256 `5cdf3574…`, 231 lines, blob `f3ed2c1b41511acfd7e3e7b7788940dd76d9c822`. It is the r1b lock: against the r1 lock (sha256 `f988ad2c…`, never pushed) it differs on L10 only, see (d). Unchanged from the kit-push to the merge |
| Kit | `handoff/steps/tests/step-art2-cleric-neck/`, 10 files, `SHA256SUMS` sha256 `1b36c7e9…`, 9/9, on the kit-push (byte-identical; not re-pushed). `plants-art2-cleric-neck.py` sha256 `a5ce79e77ad49682d4ca4f70579d15ca39448ab5bbd2c6c98b6c3f979a9be03d`, 39 lines, blob `779c959cf0d6c0a3be6f4c059f276cb5b85b4ddc`, 8 plants (N1–N5, M1, M2, Q1) |
| Kit reviews | `docs/qa/step-art2-cleric-neck-kit-r1-review.md`, sha256 `3e730ddf0db42c940a1ae08bfecb430bdfdc7cb05540648784dc095ce41eab7c`, 35 lines, blob `b69c013ad88c56d0b77938e3042a9bad7ee254c4`, **OK TO SEND** for the r1b lock; no must-fixes. It agrees with the four EA rulings (below) and carries 7 notes, see (e). It is on main and was not edited |
| Branch r1 | `step/step-art2-cleric-neck-r1-chatA` from `850dd8fd`. Code head `5b9aa9a4663e8c13260d8546115129566fbeed21` (3 Dec 14:55:34, tree `88415f858a4fb739032b04b2c06efbfc14e92b91`, subject `feat(art-bake): step ART2 cleric neck`), tip `254962df653d357de4dea948d3acb385aeb16a1f` (14:58:12, tree `5730072e400fdb5bda77277b54e0fd63c50b380f`, hand-back only: 6 files under `handback/step-art2-cleric-neck/r1/`). Two commits only, G-TileEngine noreply on both. Counted **98** lines (trial 98, limit 400). One builder round, no rework. PR **#133**. **No drift from the trial:** `git diff` of the trial tree `e113faa2` against the code head on `src/`, `tests/` and `tools/` is empty, so `recipes/folk.ts`, the three shipped tests, `pack-manifest.json` and all 10 pack PNGs are byte-identical to the trial. The code head differs from the trial tree only by the kit-push's 12 docs and handoff files (the trial was cut before the kit-push) |
| QA r1 review | `docs/qa/step-art2-cleric-neck-r1-review.md` (sha256 `9f726dbd14c4c004aa650da7e988120658388445e6c991ad538e5a46aeaabb22`, 56 lines, blob `05532dda6b40bf6dc48d03e4d88608dbc87dd457`). Verdict **OK TO MERGE** onto `850dd8fd` with `--expect-tree 5730072e400fdb5bda77277b54e0fd63c50b380f`. No must-fixes. Postmerge floor 1268. Product trees at the code head, the tip and the trial `e113faa2` identical; shipped tests verbatim; counted 98 with each file on its cap; green 1268/0; A3a PASS; pixels on the tip's pack Cleric as the guide rules; plants 8/8 and every earlier set. One flag, not a REJECT: the hand-back's Helpers section lists two helper reviewers whose replies stopped at an acknowledgement with no findings (the section is present, so not the empty-helpers case; same class as P1-8). Non-blocking notes are in (e). The ruling and counts are summarised from that review |
| Merge first parent | `850dd8fdb3da4a55ae22b8fb4cc7d3dcb31e274a` (3 Dec 14:21:44, tree `be4997bb0b629f0d0fc411023a6414e33867c858`). This is ChatA's base; main had not moved |
| Merge | PR #133, merge commit `8f81044549a7b312d85f193a19903bd966cf123d`, 3 Dec 15:38:31. Tree `5730072e400fdb5bda77277b54e0fd63c50b380f` (the tree QA expected; equal to the tip tree). First parent `850dd8fd`, second parent `254962df`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #133: Step ART2 Cleric-neck r1: Cleric collar deleted, robe to the chin`. `merge-pr.sh --expect-tree 5730072e`: npm test on the merge **1268 pass / 0 fail**. `verify-merge.sh` at floor 1268: **RESULT PASS merge 8f810445** (pins 5/5 unchanged, smoke 0 failed) |
| Postmerge | QA ran `qa-postmerge.sh 8f81044549a7b312d85f193a19903bd966cf123d 254962df653d357de4dea948d3acb385aeb16a1f --qa-tree 5730072e400fdb5bda77277b54e0fd63c50b380f --floor 1268`: **PASS**. The tree matches, pins are 5/5, green is 1268/0 and smoke is 0 failed. One warning: main moved by `4a7b1c5f` (the docs-only QA r1 review, sha256 still `9f726dbd…`). `docs/qa/step-art2-cleric-neck-record-review.md`. |
| Post-merge docs | `4a7b1c5fa3ee6733a3ea1dd525919cd82847e82e` (3 Dec 15:39:53, tree `5a1bad2598e949c79926c4b09359b3c338ddb93a`, parent `8f810445`): `docs: ART2 Cleric-neck r1 QA review (QA OK TO MERGE)`, adding only `docs/qa/step-art2-cleric-neck-r1-review.md` (sha256 `9f726dbd…`). `verify-push.sh`: **RESULT PASS push 4a7b1c5f** (green 1268/0, pins 5/5, smoke 0 failed). This record and README row 53 come next, docs only |
| Tests | 1264 + N=4 (the shipped test `tests/tools/art2-cleric-neck.test.ts`, 4 tests, sha256 `f4e3510a66714f81d4b623a05bd65a8ecd7836e2c27f0b3c6e49a748a4eda654`, 89 lines, verbatim from the kit) = **1268 pass / 0 fail**. The floor after this merge is **1268**. `tests/tools/art2b2-folk.test.ts` changes on exactly the guide's 2 pin lines (Cleric RGBA `3dafab77…` → `e25a47b8…`; `SILHOUETTES` `dcb628f7…` → `e837fcc0…`; sha256 `0dc07f43ffa3a64b3fa57de9fa04af7694bf8b14a555cf286a44c8310da964a0`, 112 lines, verbatim from the kit). `tests/tools/art2b3-wolf.test.ts` changes on exactly the guide's 1 line (`SILHOUETTES6` `22a49dce…` → `452761ca…`; sha256 `c2ebc39eda7913e60cbbc7d1f32905a8040c9624ebbb4099d6c2e9f47cc82c19`, 112 lines, verbatim from the kit). `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053), exit 2. Lint 0, check:law OK. `grep -rnI '??' tools/art-bake` is the same 8 lines as the base. `plants-art2-cleric-neck.py`: 8/8. `plants-art2b3.py`: 35/35. `plants-art2b2.py` unmodified stops at F10 (retired by the guide's Ruling 8: the collar row is gone); with the guide's one-liner (F10 filtered out): 69/69. `plants-art2b1.py`: 38/38. `plants-art2.py` unmodified stops at A10 by design; with A10 and A25 filtered out: 34/34. `plants-art1e.py`: 40/40. `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. The guide's plant-anchor quotes, read as CommonMark code spans, equal the plant strings, each once in its file. `node tools/art-bake/pack.ts` prints ten lines (the Cleric line now `pack/cleric-32.png 108x48 e25a47b8…`, the other nine unchanged) and reproduces the committed PNGs and `pack-manifest.json` byte-equal. Bake at 32 and 48 prints twenty-six lines; manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` (unchanged). A3a: PASS (see (b)). Builder smoke was not run (no UI or export file changed) |

EA rulings carried with the kit (QA agreed with each at the kit review and the r1 review; not reopened):

1. Cite UX look r2 (sha256 `6fb8825b…`, § 1); no Cleric orb in this step (the orb is UX look § 2, the later robe-family stills).
2. Guide open question 1 does not block. Front and side y14 x16–19 `74,58,40` is the robe's 1 px neckline under the line rule, not the old dark square (the base had a 2 px `74,58,40` block with neck skin beside it, plus the separately outlined yoke). No line-rule change. UX looks again at the later eye. **Open question 1 stays open.**
3. Manifest `bytes` 726 → 704 is the PNG file size; A3a and the guide's Ruling 6 allow it.
4. Sleeves and hands are unchanged; not this step.

Also carried: ART2b2's plant F10 ("no shadow under the collar") is retired, because the collar row it plants into no longer exists. ART2b3's open question 1 (the Wolf's shared shadow) stays open. `body.ts`, `BIPED` and the line rule are unchanged.

## (b) Files

From `git diff --name-status 850dd8fd..8f810445` on the Files-list paths (plus the 6 `handback/**` files). Line counts are `git diff --numstat` against first parent `850dd8fd`, excluding `pack-manifest.json` (generated, not counted) and the pack PNG (count 0). Caps are the guide's Size table. The trial was 98; the landed tree is 98. The limit is 400. `src/` is unchanged. `body.ts`, `pack.ts`, `quad.ts`, `recipes/wolf.ts`, `tools/art-bake/package.json` and the nine other pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/recipes/folk.ts` | M | 1 / 2 | 3 (exact) | yes. **3**, on cap (byte-identical to the trial; `CLERIC.rows` only) |
| `tests/tools/art2b2-folk.test.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap (sha256 `0dc07f43…`, verbatim from the kit; the guide's 2 pin lines only) |
| `tests/tools/art2b3-wolf.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap (sha256 `c2ebc39e…`, verbatim from the kit; the guide's 1 pin line only) |
| `tests/tools/art2-cleric-neck.test.ts` | A | 89 / 0 | 89 (exact) | yes. **89**, on cap (sha256 `f4e3510a…`, verbatim from the kit) |
| `tools/art-bake/pack/cleric-32.png` | M | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated (+3 / −3) | not counted | yes. 2476 lines; generated, not counted (the Cleric asset's `rgbaSha256`, `pngSha256` and `bytes` only; byte-identical to the trial) |
| **Total counted** | 4 counted files (plus the PNG and the manifest) | 93 / 5 | 98 (the caps' sum; limit 400) | **98** |

A3a (committed PNGs and manifest lines), measured at the merge against `850dd8fd`:

| File | sha256 (file) | RGBA sha256 | Change |
|---|---|---|---|
| `tools/art-bake/pack/cleric-32.png` | `3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5` | `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0` | **rewritten**, 704 bytes (base file `b4538797…`, 726 bytes, RGBA `3dafab77…`) |
| the other 9 pack PNGs (`ground-32`, `oak-400-32`, `oak-417-32`, `house-red-32`, `knight-32`, `archer-32`, `villager-32`, `merchant-32`, `wolf-32`) | git blobs equal `850dd8fd` | unchanged | byte-identical |
| `tools/art-bake/pack-manifest.json` | blob `a5811738f744942b6ca76e1c7340725f4c6bfbd4` | | the Cleric asset's `rgbaSha256`, `pngSha256` and `bytes` (726 → 704) only; `script.sha256` unchanged (`d7d05382…`, the sha256 of the unedited `pack.ts`) |

Bake manifest hash `7ae71cfa…`, unchanged.

## (c) Key code and git commands

Product at `8f810445` versus first parent `850dd8fd` (ChatA's base):

```
git diff --stat 850dd8fd 8f810445 -- . ':!handback/**' ':!docs/**'
git diff --numstat 850dd8fd 8f810445 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
git diff 850dd8fd 8f810445 -- tools/art-bake/recipes/folk.ts
git diff 850dd8fd 8f810445 -- tools/art-bake/pack-manifest.json
git diff e113faa2 5b9aa9a4 -- src tests tools      # empty: no drift from the trial
```

The whole product change, in `CLERIC.rows`:

```diff
   boots("leather:3"),
-  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[35.8, 5.8, 3.8], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
+  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
   tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
-  { name: "collar", layer: "outer", ramp: "wall:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8.4, rx: 4.6, ry: 2.2, rz: 4 } },
   ...hair("hair:3"),
```

`src/` is unchanged and equals `c0081995`'s. `recipes/folk.ts`, the three shipped tests, `pack-manifest.json` and all 10 pack PNGs at the code head, the tip and the merge are byte-identical to the trial tree `e113faa2`. No drift to rule on. The equivalence of the base `850dd8fd` bake against the merge (67 cases: the Cleric's rows equal the guide's; every unit's sheet, rows and views; the pack rows and images other than the Cleric) gives 0 diffs.

## (d) What went wrong, in order, and the fix

1. **The r1 kit lock cited UX's look by a box path (guide L10).** The first lock of the r1 kit (guide sha256 `f988ad2c…`) named the UX look response by its location on the team's machine as well as by sha256. A box path is not a repo path and must not reach main. Before the kit-push, the EA re-locked the kit as **r1b**: guide L10 now cites UX look r2 by its sha256 `6fb8825b…` only (still r1 in content; sha256 `5cdf3574…`, 231 lines), and the paste changed only in the guide sha on L4. The 10 kit files, the trial patch and the trial tree did not change. QA's kit review (`docs/qa/step-art2-cleric-neck-kit-r1-review.md`) reviewed the r1b lock and confirms the L10-only difference. The kit-push `850dd8fd` carries only r1b; the r1 lock was never in git. Reconstructed from the kit review on main and the guide blob at `850dd8fd`.
2. **ART2b2's plant F10 could not run.** F10 plants into the Cleric's `collar` row; with the row deleted its anchor count is 0, so `plants-art2b2.py` unmodified stops at F10, before any write. The guide's Ruling 8 retires F10 and gives a `python3 -c` filter (as ART2b1 did for ART2a's A10 and A25); with it, 69/69. The kit script was not edited.
3. **No builder rework.** One builder round; QA found no must-fixes; the code head equals the trial.

## (e) Do it right first time

- The fix is rows-only. Delete the `collar` row (no dummy collar) and replace the robe slab's top level by `[40, 2.6, 3.6]` and `[37, 6, 4.4]`; keep the last three levels, the ramp, the layer, `cast` off, and the boots, sleeves, hair and hairback rows. Do not touch `body.ts`, `BIPED`, the line rule, `pack.ts`, the bake CLI or RECIPES.
- The robe's top row takes the `wall` ramp's darkest step under the chin (front and side y14 x16–19 `74,58,40`). That is the line rule's single outline between head and garment (guide Ruling 5), not the old square; do not change the line rule to remove it (guide open question 1, for UX at the eye).
- Update exactly the ruled pins (ART2b2 test: Cleric RGBA and `SILHOUETTES`; ART2b3 test: `SILHOUETTES6`), copy the three shipped tests verbatim from the kit, and do not restyle them.
- Run `node tools/art-bake/pack.ts` once; only `cleric-32.png` and the Cleric's 3 manifest lines may move (A3a). `bytes` 726 → 704 is expected.
- Run the plant sweep with F10 and A10/A25 filtered as the guide says; the unmodified scripts stop at those anchors by design.
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine (see (d) 1).
- Look notes, not a pass: the four review sheets (Cleric idle at 1x and 4x, the 6-unit lineup at 1x and 4x) are previews for UX and the CEO's eye, not in the repo, and **not a pass**. On the pack Cleric: the yoke is gone; neck skin at y14–17 within the jaw ±2 is 0 on front, back and side; front and back opaque widths are 8, 10, 12 at y14–16; the back has robe fill between the outlines at y14, no square collar and no robe line under the hair. Versus the base pack only the Cleric moves; hands, boots and the lower robe outside the new slope do not.
- Guide open question 1 stays open (UX, at the eye). ART2b3's open questions 1–3 stay open. ART1a's P11 and F1's plant script still fail on the base, as before.

## QA non-blockers carried forward

From QA's kit review (`docs/qa/step-art2-cleric-neck-kit-r1-review.md`) and r1 review (`docs/qa/step-art2-cleric-neck-r1-review.md`), notes, not must-fixes:

1. Goal L27 says "with no neck skin showing"; UX's rule and the shipped test allow at most 1 px. The trial and the merge have 0, so the Goal holds and is tighter than UX.
2. UX's look file has moved on to r3 (14:07 London, sha256 `4f7484f8…`). r3 says the Cleric-neck kit is unchanged and its § 1 still matches; its body-style section is not this step. The guide's r2 cite stands. Body style is not settled by this step.
3. The kit's `ref/expected/cleric-32.png` file bytes differ from the committed pack PNG (encoding); the pixels are equal, which the guide requires.
4. The review sheets are previews, not a pass, not pushed, and not in the PR.
5. The hand-back's Helpers section lists two helpers whose replies returned no findings (flag, not REJECT, same class as P1-8) and names a scratch plant-runner file on the builder's machine; not a repo path, noted only.
6. Guide open question 1 stays open; ART2b3's open questions 1–3 stay open. Do not add the orb, the other-humanoid neck rule, the terrain look or walks in this step's files. Not ART2b4; no plan row.

The four ART1c2 carries and the five ART1c1 carries remain open, as do ART2b1's `stoneCell`/`rockCell` bake cost, DSK's three F3b points, `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI group. See `docs/qa/step-art1c2-review.md`, `docs/qa/step-art1c1-review.md` and `docs/rebuild/step-art1c2.md`.

## (f) Rebuild check

From a worktree at `8f810445` (or at `4a7b1c5f`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1268 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 x2
python3 handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py   # 8/8
python3 handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py         # 35/35
python3 handoff/steps/tests/step-art2b2-folk/plants-art2b2.py         # stops at F10 (retired)
python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"F10 ')); exec(compile(s, p, 'exec'))"
# 69/69
python3 handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py     # 38/38
python3 handoff/steps/tests/step-art2-pack/plants-art2.py             # stops at A10 by design
python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"
# 34/34
python3 handoff/steps/tests/step-art1e-ground/plants-art1e.py         # 40/40
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py        # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
(cd handoff/steps/tests/step-art2-cleric-neck && sha256sum -c SHA256SUMS)   # 9/9
git diff --numstat 850dd8fd 8f810445 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
# 93 + 5 = 98 counted (folk.ts 3, art2b2-folk.test.ts 4, art2b3-wolf.test.ts 2, art2-cleric-neck.test.ts 89); the PNG counts 0; the manifest is excluded
node tools/art-bake/pack.ts
# ten lines (ground, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant, wolf); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts "$(mktemp -d)" 32 48
# twenty-six lines (crate ... farmer); manifest hash 7ae71cfa... (unchanged)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `f4e3510a66714f81d4b623a05bd65a8ecd7836e2c27f0b3c6e49a748a4eda654`, `0dc07f43ffa3a64b3fa57de9fa04af7694bf8b14a555cf286a44c8310da964a0` and `c2ebc39eda7913e60cbbc7d1f32905a8040c9624ebbb4099d6c2e9f47cc82c19`.

**Closed here:** the Cleric's neck under UX's neck rule (UX look r2 § 1): the `collar` row deleted, the robe raised to the chin and sloped to the shoulders, one pack PNG and the Cleric's 3 manifest lines regenerated, the ruled pin edits in the ART2b2 and ART2b3 tests, the new shipped test, and ART2b2's plant F10 retired. `body.ts`, `BIPED`, the line rule, `pack.ts`, the bake CLI, RECIPES and the bake manifest hash are unchanged.

**Next:** the terrain kit (rock, bloom and tree; UX look §§ 3–5), then the robe-family stills (the other robed units' magic tells and the Cleric's orb; UX look § 2), then the CEO's eye on the result via CoS (guide open question 1 goes with that eye). This step is not a look pass and does not settle body style. ART2b4 (walks) is not started. Product at `8f810445`; current main `4a7b1c5f` is that merge plus the r1 QA review doc.

## Blob check

Each file must have exactly this git blob id at `8f810445`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/recipes/folk.ts` | `414c754736f6a92cef35435bca6d5b5f4f732e8d` | 58 |
| `tests/tools/art2-cleric-neck.test.ts` | `3b365a228c35b786b0117acfe622552c39dc7fcf` | 89 |
| `tests/tools/art2b2-folk.test.ts` | `2361331f4f0cdbc4b6e32ac6a3804d95604e09fa` | 112 |
| `tests/tools/art2b3-wolf.test.ts` | `5467b0f7dfabc44b27491aa5f65a1313bf80c032` | 112 |
| `tools/art-bake/pack-manifest.json` | `a5811738f744942b6ca76e1c7340725f4c6bfbd4` | 2476 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tools/art-bake/pack/cleric-32.png` | `e006307c68cc96bd9f2ad9fcb0961a7ae373dca4` | binary |

## Appendix: full code as merged (step ART2 Cleric-neck, PR #133)

### `tools/art-bake/recipes/folk.ts` (edited)

```
import { BIPED, SK, type Garment, type Layer, type Unit } from "../body.ts";

const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
const legs = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("thighs", layer, ramp, "hip*", "knee*", 3.2 + pad, 2.6 + pad), tube("shins", layer, ramp, "knee*", "ankle*", 2.6 + pad, 2 + pad, 0, t1)];
const sleeves = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("uppers", layer, ramp, "sh*", "elbow*", 2.4 + pad, 2.1 + pad), tube("fores", layer, ramp, "elbow*", "hand*", 2.1 + pad, 1.8 + pad, 0, t1)];
const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
const shirt = (name: string, ramp: string, layer: Layer, w: number, hem: number, wide: number): Garment => ({ name, layer, ramp, shape: { k: "slab", lv: [[35.8, SK.SH_W * w - 3.8, 3.6], [33.6, SK.SH_W * w - 1.2, 4.6], [26, 6.4 * w, 4.8], [hem, wide, 4.8]] } });
const hair = (ramp: string): Garment[] => [
  { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
  { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
];
export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rig: BIPED, rows: [
  ...legs("steel:5", "under", 0),
  boots("steel:5"),
  ...sleeves("steel:5", "under", 0),
  shirt("breastplate", "steel:5", "outer", 1, 15, 6),
  { name: "gauntlets", layer: "outer", ramp: "steel:5", shape: { k: "ell", at: "hand*", dx: 0, dy: -0.8, rx: 2.1, ry: 2.3 } },
  { name: "gorget", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8, rx: 4.4, ry: 2.6, rz: 4 } },
  { name: "belt", layer: "outer", ramp: "gold:3", shape: { k: "slab", lv: [[23.4, 6.1, 4.6], [21.8, 6.2, 4.6]] } },
  { name: "tabard", layer: "outer", ramp: "team_blue:4", shape: { k: "slab", lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8, notch: 2.1 } },
  { name: "pauldrons", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "sh*", dx: 0.4, dy: 1, rx: 4.2, ry: 3.2, rz: 3.6 } },
  { name: "helm", layer: "hat", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 0.4, rx: 5.8, ry: 6.2, rz: 5.8 } },
]};
export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  { name: "quiver", layer: "back", ramp: "leather:3", face: "back", shape: { k: "line", a: [6, 39, -5], b: [-3, 22, -5], r: 2.2 } },
  ...legs("pants:3", "under", 0),
  boots("leather:3"),
  ...sleeves("shirt_green:4", "under", 0),
  shirt("jerkin", "leather:3", "outer", 0.9, 14.5, 6.6),
  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 5.8, 4.8], [21.8, 5.9, 4.8]] } },
  tube("bracers", "outer", "leather:3", "elbow*", "hand*", 2.3, 2.1, 0.35, 0.85),
  { name: "hood", layer: "hat", ramp: "shirt_green:4", cast: true, hole: [-1.4, 3.8, 3.6, 2.6], shape: { k: "ell", at: "head", dx: 0, dy: 0.8, rx: 6.4, ry: 6.6, rz: 6.2 } },
  { name: "hoodtip", layer: "hat", ramp: "shirt_green:4", shape: { k: "line", a: [0, 50.5, -1], b: [0, 53.8, -4.2], r: 1.2 } },
]};
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  ...hair("hair:3"),
]};
export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  ...legs("pants:3", "under", -0.2, 0.55),
  tube("cuffs", "under", "pants:3", "knee*", "ankle*", 2.6, 2.5, 0.45, 0.58),
  boots("hair:3"),
  shirt("shirt", "shirt_green:4", "under", 0.82, 15, 6.2),
  tube("sleeves", "under", "shirt_green:4", "sh*", "elbow*", 2.5, 2.2, 0, 0.55),
  ...hair("hair:3"),
]};
export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  ...legs("pants:3", "under", 0),
  boots("pants:3"),
  { name: "apron", layer: "under", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [[35.8, 5.9, 3.8], [33.6, 8.6, 4.8], [26, 6.6, 5], [9.4, 8.2, 5.6]], gap: 2.6 } },
  ...sleeves("shirt_red:4", "outer", 0.2),
  { name: "brim", layer: "hat", ramp: "straw:4", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.4, rx: 14, ry: 1.6, rz: 13 } },
  { name: "crown", layer: "hat", ramp: "straw:4", shape: { k: "ell", at: "head", dx: 0, dy: 5.6, rx: 5, ry: 3.4, rz: 5 } },
]};
export const FOLK: readonly Unit[] = [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];
```

### `tests/tools/art2-cleric-neck.test.ts` (new)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, unitSheet, unitView, VIEWS, type View } from "../../tools/art-bake/body.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { CLERIC, FOLK } from "../../tools/art-bake/recipes/folk.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2-cleric-neck.py: the Cleric's idle sheet (front, back, side cells) under UX's neck rule (CEO idle eye pass, 3 Dec 13:15 London).
const PIN = "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const steps = (name: string): string[] => Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase()));
const KINDS = ["skin", "wall", "hair"] as const;

// Each pixel of a 1x cell as "<ramp>" or "<ramp>0" (that ramp's darkest step: a line or outline), "" when empty, "other" for any other ramp.
function cell(view: View): string[] {
  const rgba = colourise(unitView(CLERIC, view));
  return Array.from({ length: CELL.w * CELL.h }, (_v, i) => {
    if (rgba.subarray(i * 4 + 3, i * 4 + 4).every((a) => a === 0)) return "";
    const h = hex(rgba, i);
    const kind = KINDS.find((k) => steps(k).includes(h));
    if (kind === undefined) return "other";
    return steps(kind).indexOf(h) === 0 ? `${kind}0` : kind;
  });
}

// The neck as UX's rule reads it: the chin row is the row above the robe's top at the cell's middle columns (17, 18); the jaw is that row's head pixels.
function neck(view: View): { readonly k: (x: number, y: number) => string; readonly chin: number; readonly jaw: readonly number[]; readonly width: (y: number) => number } {
  const px = cell(view);
  const k = (x: number, y: number): string => (x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? "" : at(px, y * CELL.w + x));
  const top = Array.from({ length: CELL.h }, (_v, y) => y).find((y) => y > 8 && (k(17, y).startsWith("wall") || k(18, y).startsWith("wall")));
  assert.ok(top !== undefined, `${view}: the robe reaches the middle columns`);
  const chin = top - 1;
  const jaw = Array.from({ length: CELL.w }, (_v, x) => x).filter((x) => k(x, chin).startsWith(view === "back" ? "hair" : "skin") || k(x, chin).startsWith("skin"));
  const width = (y: number): number => Array.from({ length: CELL.w }, (_v, x) => x).filter((x) => k(x, y) !== "").length;
  return { k, chin, jaw, width };
}

test("the Cleric's idle sheet matches the ref under the neck rule: front, back and side cells of 36 x 48, and the other four humanoids keep their rows", () => {
  const sheet = unitSheet(CLERIC);
  assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
  assert.deepEqual(CLERIC.rows.map((g) => g.name), ["boots", "robe", "sleeves", "hair", "hairback"], "no collar row");
  assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
});

test("UX's neck rule, front, back and side at 1x: the robe's neckline touches the chin outline, no dark 2 px block and no gap pixel under the chin", () => {
  for (const view of VIEWS) {
    const { k, chin, jaw } = neck(view);
    assert.deepEqual([chin, jaw.length >= 4], [13, true], `${view}: the chin row and the jaw`);
    const lo = Math.min(...jaw);
    const hi = Math.max(...jaw);
    for (let x = lo; x <= hi; x++) assert.ok(k(x, chin + 1).startsWith("wall"), `${view}: the robe touches the chin at x ${x} (no skin, no gap pixel)`);
    for (let x = lo - 2; x <= hi + 1; x++) {
      const block = k(x, chin + 1) === "wall0" && k(x + 1, chin + 1) === "wall0" && k(x - 1, chin + 1).startsWith("skin") && k(x + 2, chin + 1).startsWith("skin");
      assert.equal(block, false, `${view}: a dark 2 px block under the chin at x ${x}`);
    }
  }
});

test("UX's neck rule, front, back and side at 1x: at most 1 px of neck skin in the opening, and no yoke (no second outline inside the robe under the head)", () => {
  for (const view of VIEWS) {
    const { k, chin, jaw } = neck(view);
    const lo = Math.min(...jaw);
    const hi = Math.max(...jaw);
    let skin = 0;
    for (let y = chin + 1; y <= chin + 4; y++) {
      for (let x = lo - 2; x <= hi + 2; x++) skin += k(x, y).startsWith("skin") ? 1 : 0;
    }
    assert.ok(skin <= 1, `${view}: ${skin} px of neck skin under the chin`);
    for (let y = chin + 1; y <= chin + 4; y++) {
      for (let x = lo - 2; x <= hi + 2; x++) {
        const inner = k(x, y) === "wall0" && k(x - 1, y).startsWith("wall") && k(x + 1, y).startsWith("wall") && k(x, y - 1) === "wall";
        assert.equal(inner, false, `${view}: a second outline inside the robe at (${x}, ${y})`);
      }
    }
  }
});

test("UX's neck rule, front and back at 1x: the robe's opening is no wider than the jaw and its shoulders slope up beside the jaw (no flat shelf)", () => {
  for (const view of ["front", "back"] as const) {
    const { chin, jaw, width } = neck(view);
    assert.ok(width(chin + 1) <= jaw.length + 2, `${view}: the neckline row is ${width(chin + 1)} px for a ${jaw.length} px jaw`);
    for (let y = chin + 2; y <= chin + 3; y++) assert.ok(width(y) > width(y - 1), `${view}: row ${y} wider than row ${y - 1}`);
  }
  const { jaw } = neck("front");
  assert.deepEqual(jaw, [15, 16, 17, 18, 19, 20], "the front jaw with its outline");
});
```

### `tests/tools/art2b2-folk.test.ts` (edited)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, joints, SK, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { edgeTile } from "../../tools/art-bake/ground.ts";
import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { ARCHER, CLERIC, FOLK, KNIGHT, MERCHANT, VILLAGER } from "../../tools/art-bake/recipes/folk.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2b2.py: each unit's idle sheet (front, back, side cells), RGBA sha256, and the 5 sheets as one black-fill silhouette sheet.
const PINS: Readonly<Record<string, string>> = {
  knight: "93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff",
  archer: "503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7",
  cleric: "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
  villager: "ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f",
  merchant: "a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5",
};
const SILHOUETTES = "e837fcc0db6f00a68addc9c6b816f0ef03f925c33139c734a869f9640d5d9b4c";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
const rows = (m: readonly boolean[]): number[] => Array.from({ length: CELL.h }, (_v, y) => m.slice(y * CELL.w, (y + 1) * CELL.w).filter(Boolean).length);
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const hexes = (rgba: Uint8Array): Set<string> => new Set(Array.from({ length: rgba.length / 4 }, (_v, i) => i).filter((i) => rgba[i * 4 + 3] !== 0).map((i) => hex(rgba, i)));

test("the 5 humanoids' idle sheets match the ref: front, back and side cells of 36 x 48 with the foot at (18, 46)", () => {
  assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
  assert.deepEqual([CELL.w, CELL.h, CELL.foot, VIEWS], [36, 48, [18, 46], ["front", "back", "side"]]);
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PINS[u.name]], u.name);
  }
});

test("the mannequin stands on skeleton5's bones: every bone keeps its length, hips and shoulders their widths, the ankle 13.3 under the hip", () => {
  const len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const w of [1, 0.82]) {
    const j = joints(w);
    for (const s of ["L", "R"]) {
      const p = (n: string): V3 => j[n + s] as V3;
      const got = [len(p("hip"), p("knee")), len(p("knee"), p("ankle")), len(p("sh"), p("elbow")), len(p("elbow"), p("hand"))];
      got.forEach((v, i) => assert.ok(Math.abs(v - at([SK.THIGH, SK.SHIN, SK.UPPER, SK.FORE], i)) < 1e-9, `${w} ${s} bone ${i}`));
      assert.deepEqual([Math.abs(p("hip")[0]), Math.abs(p("sh")[0]), p("hip")[1] - p("ankle")[1]].map((v) => Math.round(v * 1e6) / 1e6), [SK.HIP_W * w, SK.SH_W * w, 13.3].map((v) => Math.round(v * 1e6) / 1e6));
    }
  }
});

test("palette rules: at most 16 colours per unit, all from palette.json's ramps, every edge pixel a ramp's darkest step, and the knight shows no skin", () => {
  const all = new Set(Object.values(PALETTE.ramps).flat().map((h) => h.toLowerCase()));
  const darkest = new Set(Object.values(PALETTE.ramps).map((r) => String(r[0]).toLowerCase()));
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    const used = hexes(sheet.rgba);
    assert.ok(used.size <= 16 && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours`);
    for (let i = 0; i < sheet.w * sheet.h; i++) {
      const x = i % sheet.w;
      const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || (n % sheet.w) - x > 1 || x - (n % sheet.w) > 1);
      if (sheet.rgba[i * 4 + 3] === 0 || !edge) continue;
      assert.ok(darkest.has(hex(sheet.rgba, i)), `${u.name} edge px ${i}`);
    }
  }
  const skin = new Set(Object.entries(PALETTE.ramps).filter(([name]) => name === "skin").flatMap(([, r]) => r.map((h) => h.toLowerCase())));
  assert.deepEqual([...hexes(unitSheet(KNIGHT).rgba)].filter((h) => skin.has(h)), []);
  for (const r of ["steel:abc", "steel:99", "steel:1", "nope:5"]) assert.throws(() => unitView({ ...KNIGHT, rows: [{ name: "x", layer: "body", ramp: r, shape: { k: "line", a: [0, 0, 0], b: [0, 1, 0], r: 1 } }] }, "front"), new RegExp(`^Error: art-bake: garment "x" has ramp "${r}"$`));
});

test("UX's unit rulings read in the fronts: pauldrons wider than the head, a pointed hood, a triangle robe, the slimmest villager, a brim wider than the shoulders, one quiver", () => {
  const [k, a, c, m] = [KNIGHT, ARCHER, CLERIC, MERCHANT].map((u) => rows(mask(u, "front")));
  const max = (r: readonly number[] | undefined, y0: number, y1: number): number => Math.max(...(r === undefined ? [] : r).slice(y0, y1));
  const first = (r: readonly number[] | undefined): number => (r === undefined ? -1 : r.findIndex((n) => n > 0));
  assert.ok(max(k, 15, 22) >= max(k, 0, 12) + 12, "pauldrons");
  assert.ok(first(a) < first(k) && max(a, 0, 2) <= 2, "hood tip");
  assert.ok(max(c, 40, 46) > max(c, 15, 40), "robe widest at the hem");
  assert.ok(max(m, 0, 10) > max(m, 10, 46), "brim wider than the shoulders");
  const px = FOLK.map((u) => mask(u, "front").filter(Boolean).length);
  assert.equal(Math.min(...px), at(px, FOLK.indexOf(VILLAGER)), "the villager is slimmest");
  for (const u of FOLK) {
    const f = mask(u, "front");
    const mirrored = f.every((b, i) => b === f[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]);
    assert.equal(mirrored, u !== ARCHER, `${u.name} symmetric`);
  }
  assert.deepEqual(FOLK.map((u) => u.noMirror), [true, true, true, false, false]);
});

test("the 5 silhouettes read apart: the black-fill sheet matches the ref and every two units differ by at least 70 front pixels", () => {
  const black = new Uint8Array(108 * 48 * 4 * 5);
  FOLK.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
    black[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
  }));
  assert.equal(sha(black), SILHOUETTES);
  const fronts = FOLK.map((u) => mask(u, "front"));
  for (let p = 0; p < 5; p++) {
    for (let q = p + 1; q < 5; q++) assert.ok(at(fronts, p).filter((b, i) => b !== at(fronts, q)[i]).length >= 70, `${p} ${q}`);
  }
});

test("the pack appends the 5 idle sheets after the house: one file each, 3 cells, the foot anchor, 1-frame idle clips per view, noMirror", () => {
  const { images, rows: all } = buildPack();
  const units = all.slice(4, 9) as UnitRow[];
  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 108, 48, PINS[u.name], u.noMirror, u.from]));
  for (const r of units) {
    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
  }
  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [10, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
});

test("non-pond edge tiles have one frame (ART2b1 kit review carry)", () => {
  for (const kind of ["path", "stone", "rock"] as const) assert.throws(() => edgeTile(kind, 255, 32, 1), new RegExp(`^Error: art-bake: ${kind} edges have one frame, not frame 1$`));
  assert.doesNotThrow(() => edgeTile("pond", 255, 32, 1));
});
```

### `tests/tools/art2b3-wolf.test.ts` (edited)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { QK, quadJoints } from "../../tools/art-bake/quad.ts";
import { FOLK, MERCHANT } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2b3.py: the Wolf's idle sheet (front, back, side cells) and the 6 sheets as one black-fill silhouette sheet.
const PIN = "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946";
const SILHOUETTES6 = "452761ca5d09922779c959c7e67652b2ada987f8b249356c2e05e17b042ee8b5";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
const count = (m: readonly boolean[], x0: number, x1: number, y0: number, y1: number): number => m.filter((b, i) => b && i % CELL.w >= x0 && i % CELL.w < x1 && Math.floor(i / CELL.w) >= y0 && Math.floor(i / CELL.w) < y1).length;
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const ramp = (name: string): Set<string> => new Set(Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase())));

test("the Wolf's idle sheet matches the ref: front, back and side cells of 36 x 48 with the foot at (18, 46), on its own quadruped rig", () => {
  const sheet = unitSheet(WOLF);
  assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
  assert.deepEqual([WOLF.name, WOLF.from, WOLF.w, WOLF.skin, WOLF.visor, WOLF.noMirror], ["wolf", "new (UX)", 1, "stone:4", false, false]);
  assert.equal(FOLK.some((u) => u.rig === WOLF.rig), false, "the humanoids keep the biped rig");
});

test("the quadruped rig: every leg bone keeps its length, the paws stand on the ground, the sides mirror in x, the far legs stand 1 back or forward", () => {
  const len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const w of [1, 0.9]) {
    const j = quadJoints(w);
    const p = (n: string): V3 => j[n] as V3;
    for (const s of ["L", "R"]) {
      const got = [len(p(`fhip${s}`), p(`fknee${s}`)), len(p(`fknee${s}`), p(`fpaw${s}`)), len(p(`hhip${s}`), p(`hknee${s}`)), len(p(`hknee${s}`), p(`hhock${s}`)), len(p(`hhock${s}`), p(`hpaw${s}`))];
      assert.deepEqual(got.map((v) => Math.round(v * 1e9) / 1e9), [QK.FORE_UP, QK.FORE_LOW, QK.HIND_UP, QK.HIND_MID, QK.HIND_LOW], `${w} ${s}`);
      assert.ok([p(`fpaw${s}`)[1], p(`hpaw${s}`)[1]].every((y) => y > 1.2 && y < 1.6), `${w} ${s} paws`);
      assert.deepEqual([Math.abs(p(`fhip${s}`)[0]), Math.abs(p(`hhip${s}`)[0])], [QK.FORE_W * w, QK.HIND_W * w]);
    }
    assert.deepEqual([p("fhipL")[2] - p("fhipR")[2], p("hhipL")[2] - p("hhipR")[2], p("fhipL")[1], p("hhipL")[1]], [2, -2, p("fhipR")[1], p("hhipR")[1]]);
  }
});

test("palette rules for the Wolf: at most 16 colours, all from stone and wall, alpha only 0 or 255, every edge pixel a ramp's darkest step", () => {
  const sheet = unitSheet(WOLF);
  const used = new Set<string>();
  const allowed = new Set([...ramp("stone"), ...ramp("wall")]);
  const darkest = new Set([ramp("stone"), ramp("wall")].map((r) => [...r][0]));
  for (let i = 0; i < sheet.w * sheet.h; i++) {
    const a = sheet.rgba[i * 4 + 3];
    assert.ok(a === 0 || a === 255, `alpha ${i}`);
    if (a === 0) continue;
    used.add(hex(sheet.rgba, i));
    const x = i % sheet.w;
    const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || Math.abs((n % sheet.w) - x) > 1 || (x % CELL.w === 0 && n === i - 1) || (x % CELL.w === CELL.w - 1 && n === i + 1));
    if (edge) assert.ok(darkest.has(hex(sheet.rgba, i)), `edge px ${i}`);
  }
  assert.ok(used.size <= 16 && [...used].every((h) => allowed.has(h)), `${used.size} colours`);
});

test("UX's Wolf reads in its cells: a ruff wider than the head, a bushy tail behind the hind legs, mirrorable fronts, a side longer than tall", () => {
  const [front, back, side] = [mask(WOLF, "front"), mask(WOLF, "back"), mask(WOLF, "side")];
  const widest = (m: readonly boolean[], y0: number, y1: number): number => Math.max(...Array.from({ length: y1 - y0 }, (_v, k) => count(m, 0, CELL.w, y0 + k, y0 + k + 1)));
  assert.ok(widest(front, 31, 37) >= widest(front, 24, 28) + 4, "the ruff is wider than the head");
  const sheet = unitSheet(WOLF).rgba;
  const cream = Array.from({ length: CELL.h }, (_v, y) => Array.from({ length: CELL.w }, (_w, x) => ramp("wall").has(hex(sheet, y * 108 + x)))).flat();
  assert.ok(cream.filter((b, i) => b && Math.floor(i / CELL.w) >= 29 && Math.floor(i / CELL.w) < 38).length >= 40, "a cream ruff under the head");
  assert.ok(count(side, 0, 9, 34, 43) >= 40 && count(side, 0, 9, 39, 43) > count(side, 0, 9, 34, 38), "a bushy tail, widest at its tip");
  for (const m of [front, back]) assert.ok(m.every((b, i) => b === m[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]), "symmetric");
  const cols = Array.from({ length: CELL.w }, (_v, x) => count(side, x, x + 1, 0, CELL.h)).filter((n) => n > 0).length;
  const rowsUsed = Array.from({ length: CELL.h }, (_v, y) => count(side, 0, CELL.w, y, y + 1)).filter((n) => n > 0).length;
  assert.ok(cols >= rowsUsed + 4, `side ${cols} x ${rowsUsed}`);
});

test("the 6 silhouettes read apart: the black-fill sheet matches the ref and the Wolf differs from each humanoid by at least 200 px in every view", () => {
  const units = [...FOLK, WOLF];
  const black = new Uint8Array(108 * 48 * 4 * 6);
  units.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
    black[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
  }));
  assert.equal(sha(black), SILHOUETTES6);
  for (const v of VIEWS) {
    const w = mask(WOLF, v);
    for (const u of FOLK) assert.ok(mask(u, v).filter((b, i) => b !== w[i]).length >= 200, `${u.name} ${v}`);
  }
});

test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 3 cells, the foot anchor, the format facings, mirrorable", () => {
  const { images, rows } = buildPack();
  assert.deepEqual([images.length, rows.slice(4, 9).map((r) => r.file)], [10, FOLK.map((u) => `pack/${u.name}-32.png`)]);
  const r = at(rows, 9) as UnitRow;
  assert.deepEqual(Object.keys(r), ["file", "kind", "recipe", "name", "from", "w", "h", "rgbaSha256", "tile", "grid", "anchor", "clips", "noMirror", "shadow"]);
  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 108, 48, PIN, false]);
  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
});

test("bad Wolf data throws and names the row: an unknown joint, a rig with no head, a bad ramp", () => {
  const row = { name: "x", layer: "outer", ramp: "stone:4", shape: { k: "ell", at: "nope", dx: 0, dy: 0, rx: 1, ry: 1 } } as const;
  assert.throws(() => unitView({ ...WOLF, rows: [row] }, "side"), /^Error: art-bake: garment "x" has no joint "nope"$/);
  assert.throws(() => unitView({ ...WOLF, rows: [{ ...row, shape: { k: "tube", a: "tail0", b: "tail9", ra: 1, rb: 1 } }] }, "front"), /^Error: art-bake: garment "x" has no joint "tail9"$/);
  const noHead = (w: number): Readonly<Record<string, V3>> => Object.fromEntries(Object.entries(quadJoints(w)).filter(([k]) => k !== "head"));
  assert.throws(() => unitView({ ...WOLF, rig: { ...WOLF.rig, joints: noHead }, rows: [] }, "back"), /^Error: art-bake: garment "nape" has no joint "head"$/);
  assert.throws(() => unitView({ ...WOLF, rig: { joints: noHead, base: () => [] }, rows: [] }, "front"), /^Error: art-bake: unit "wolf" has no joint "head"$/);
  assert.throws(() => unitView({ ...WOLF, skin: "stone:9" }, "front"), /^Error: art-bake: garment "haunch" has ramp "stone:9"$/);
});

test("a slab notch of 0 is no notch, even on a slab with a front gap (QA ART2b2 carry)", () => {
  const coat = (notch: number): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, notch } } : g)) });
  assert.deepEqual(unitView(coat(0), "front").step, unitView(MERCHANT, "front").step);
  assert.notDeepEqual(unitView(coat(1), "front").step, unitView(MERCHANT, "front").step);
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2476 lines, git blob `a5811738f744942b6ca76e1c7340725f4c6bfbd4` at `8f810445`; regenerate with `node tools/art-bake/pack.ts`. The Cleric asset's lines as merged (L2219–L2282; only `rgbaSha256`, `pngSha256` and `bytes` changed):

```
  {
   "file": "pack/cleric-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "cleric",
   "from": "new (UX)",
   "w": 108,
   "h": 48,
   "rgbaSha256": "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
   "tile": {
    "w": 36,
    "h": 48
   },
   "grid": {
    "columns": 3,
    "rows": 1
   },
   "anchor": {
    "x": 18,
    "y": 46,
    "units": "px"
   },
   "clips": [
    {
     "name": "idle-down",
     "frames": [
      0
     ],
     "ms": [
      150
     ]
    },
    {
     "name": "idle-up",
     "frames": [
      1
     ],
     "ms": [
      150
     ]
    },
    {
     "name": "idle-right",
     "frames": [
      2
     ],
     "ms": [
      150
     ]
    }
   ],
   "noMirror": true,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5",
   "bytes": 704
  },
```

### `tools/art-bake/package.json` (unchanged)

```
{
  "name": "tileengine-art-bake",
  "private": true,
  "description": "Step ART1a: the B r6b art bake, Python recipes ported to TypeScript (outside green; no dependencies): node bake.ts [out-dir] [32|48 ...]",
  "type": "module",
  "scripts": { "bake": "node bake.ts", "pack": "node pack.ts" }
}
```

### Pack PNG

- `tools/art-bake/pack/cleric-32.png` (rewritten, binary): git blob `e006307c68cc96bd9f2ad9fcb0961a7ae373dca4`, sha256 `3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5`, 704 bytes; RGBA sha `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0`; 108 × 48 (3 cells of 36 × 48: front, back, side). Base blob `7e7fc3c2825ff5297f7636ab242a7d2c17d06f3c`, sha256 `b4538797…`, 726 bytes, RGBA `3dafab77…`.
- The nine other pack PNGs (`ground-32`, `oak-400-32`, `oak-417-32`, `house-red-32`, `knight-32`, `archer-32`, `villager-32`, `merchant-32`, `wolf-32`) are unchanged; their git blobs are in the ART2b2 and ART2b3 records.
