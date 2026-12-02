# step-art2a: the first pack — the ground tileset, two oaks and the red house as committed PNGs, plus pack-manifest.json

The rebuild record for ART2a (step-art2-pack). This is the maker overhaul plan's ART2, part a (`docs/maker/ux/maker-overhaul-plan.md` L80, order L88, master copy L157, § (g) L158–L162, generated manifest L176, as the r1 guide on the kit-push base `a0748b2f` cites them). Counted **276** lines (the trial was 267; the limit is 280; `pack-manifest.json` is generated and is not counted; the four pack PNGs count 0).

This step adds the first pack at 32 px: `tools/art-bake/pack.ts` writes `tools/art-bake/pack/ground-32.png` (one tileset in sheet layout v1: grass with two variants, path and pond each with the 47 blob edge masks, pond with 8 water frames), `oak-400-32.png`, `oak-417-32.png` and `house-red-32.png` (sprites), and the generated `tools/art-bake/pack-manifest.json`. `ground.ts` is widened to 2–8 water frames, and the ART1e throw-message carry is applied (Ruling 10: `edgeTile` names the mask; `paintRamps` names the key). No bake CLI, RECIPES, app, maker, play, format, data or `map.tile` change. The bake manifest hash stays `7ae71cfa…`. Units and the other terrains are ART2b (Ruling 1).

Guide: `docs/maker/steps/step-art2-pack.md` r1 (sha256 `eea97d4d4ddc0516757d40cc2b9283dcdae5d0297eb745ddd8141c165dd73f3f`, 173 lines, blob `cf15992bc0fb2b8f1489ba6e2d05a8c20854ff51`), already on the kit-push base and on ChatA's base (they are the same sha).

Kit: `handoff/steps/tests/step-art2-pack/` (6 files; 5 content files plus `SHA256SUMS` sha256 `92db348614c49b1d54482086feb34c02768052eebb828081f61e434b86a6e869`, 5 lines, blob `6812864ce24d34d969c0ec867ac2c2b587daf5b2`; the shipped test, `plants-art2.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `a0748b2fd1d4c39ea710c9d7e5d9fc2f09c72057` (2 Dec 21:51:18, tree `f5a7d819710bd96d10932e701b980bb72eda324a`). ChatA's branch base, and the ART2a kit-push: the r1 guide, the 6-file kit and QA's r1 kit review, docs and handoff only on `8826c473` (the ART1e record, README row 48 and QA record review). Product (`tests/`, `tools/`, `src/`) matches `8826c473` (the ART1e merge `0dc9ec98` plus the docs-only ART1e QA review, record and record review) |
| Trial | EA trialled the step on `8826c473558ad43bc70aec9267a997b70cd8cb2b`. The r1 kit was OK TO SEND (QA's r1 review `docs/qa/step-art2a-kit-r1-review.md`: wording nits only, no must-fixes). Trial commit `9c84c5d057c96fa44233f661159a523cb50116d2` (the commit is not in this clone; applying the kit's `art2-trial.patch` on `8826c473` recovers tree `a145f64d6ad8e223207d6f48009afe7f60e616ad`). Counted 267/280 (the manifest excluded), floor 1244, plants 36/36 (QA's kit review). Product (`tests/`, `tools/`, `src/`) at `a0748b2f` is identical to `8826c473`, so the same product files apply on ChatA's base |
| Paste | Kit paste sha256 `f95b556aec110f62e146939d5cf31006211aa2cba37fde1430155eb25b561bd3`, 11 lines. Base is `8826c473558ad43bc70aec9267a997b70cd8cb2b` (ART1e's merge `0dc9ec98` plus the docs-only ART1e QA review, record, README row 48 and QA record review). The send-ready copy (sha256 `e2c4ea9a3770b4fbc32f2090041fc49b51f2ad826ea46a524cde78bfdb22ce55`, 12 lines) is that paste plus a CoS note: main had since moved, docs only, to `a0748b2f`, and to branch from that sha. ChatA branched from `a0748b2f`. Product is unchanged on that hop |
| Guide | `docs/maker/steps/step-art2-pack.md` r1, sha256 `eea97d4d…`, 173 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art2-pack/`, 6 files, `SHA256SUMS` sha256 `92db3486…`, already on the kit-push (byte-identical; not re-pushed). `plants-art2.py` sha256 `1b866d6610337a92ff99961b6cadf60f34fedee1d086eb1bb9d2d1ae6d340839`, 64 lines, blob `7e7afa6c5c7da2866663c45afa1da5ad7039a295`, 36 plants |
| Kit reviews | `docs/qa/step-art2a-kit-r1-review.md`, sha256 `1f08d4b69daa584bbce40f725b938d4ddf6ba1a6a5a4e7568d430d120b7f83bf`, 48 lines, blob `f6ec55b9762095e3935c623edf9c4db4198e58f0`, OK TO SEND for the r1 guide on `8826c473` (tree `a145f64d`; wording nits only, no must-fixes). Already on `a0748b2f` |
| Branch r1 | `step/step-art2-pack-r1-chatA` from `a0748b2f`. Code head `2956741572dcf7461f2b40dde741886a80769996` (2 Dec 22:30:35, tree `f4aef91d0720151a0c6def1f48afbc02dbbd8dca`), tip `81e336b9a273850b7b98bf87bc4430db0f0fdd92` (22:32:27, tree `cfdfb9472705c41fd8006a95c8747b05b4a79e0c`, hand-back only). Counted **276** lines (trial 267, under the 280 limit). One builder round, no rework. PR **#129**. `tools/art-bake/package.json`, the shipped test and all 4 pack PNGs are byte-identical to the trial tree `a145f64d`; `pack.ts`, `ground.ts` and `pack-manifest.json` are not. QA's Flag 1 and Flag 2 rulings are in the QA r1 review row below. |
| QA r1 review | `docs/qa/step-art2a-r1-review.md`, sha256 `8e2f156739b2befa899303bdcbd70c53f16113c3fd42eff763cd57a281749158`, 50 lines, blob `2a987e987ac0d59b21bdd719034a2dcffb679141`. Verdict **OK TO MERGE** onto `a0748b2f` with `--expect-tree cfdfb947`. Both flags accepted. **Flag 1 (`pack.ts` and `ground.ts` differ from the EA trial tree `a145f64d`): accepted after a behaviour check.** Per CoS's Flag 1, comments were dropped in `pack.ts`; `cell` / the `TERRAINS` and `OBJECTS` loops were extracted into `paint`, `fill` and `spriteOf`; `writePack` prints the four Example lines itself instead of rebuilding after the write; `sha` / argv naming differ. The quoted exports (`COLUMNS`, `WATER_FRAMES`, `WATER_MS`) and the pack name / layout string are kept. In `ground.ts` (still 205 lines), `const f = (frame * 2) / c.n` in `waterL` moved after depth (f is unused in the depth arithmetic); the path branch of `edgeTile` now passes `frames` into `draw` (the trial used `draw`'s default `n = 2`; path tiles do not read `c.n`); the water-frame throw is shortened from `art-bake: water frame ${f} of ${frames} is not a whole frame 0 to frames - 1 of 2-8 frames` to `art-bake: water frame ${f} of ${frames}` (it still names both values and fires on every bad input tried; it drops the allowed range from the message). The ART1e carry is kept. `pack-manifest.json` differs in one leaf only: `script.sha256` is the sha of `pack.ts` (`9fc6d4df…` vs the trial's `7863c330…`). QA compared the tip with the trial tree in **1508 cases, 0 diffs**: the 1177 ART1e-shape ground cases, pond edge tiles at 8 frames (all BLOB47 masks, 32 and 48, frames 0, 3, 7), path edge tiles with a frames argument, and `buildPack()` rows and RGBA. All 4 PNGs are byte-equal to the trial. Tip bake prints 26 lines with the unchanged hash `7ae71cfa`. **Flag 2 (counted 276 vs trial 267): accepted.** Within 280, and each per-file cap holds. Pushed as `7b4da86785f946a91ccb483bb03377d0c44f3aba`. The ruling, the 1508-case check, the throw note and the carries are summarised from `docs/qa/step-art2a-r1-review.md`. |
| Merge first parent | `a0748b2fd1d4c39ea710c9d7e5d9fc2f09c72057` (2 Dec 21:51:18, tree `f5a7d819710bd96d10932e701b980bb72eda324a`). This is ChatA's base; main had not moved |
| Merge | PR #129, merge commit `7691a9a2652b23019241f62d2a9ab8ee4b5d820b`, 2 Dec 22:57:02. Tree `cfdfb9472705c41fd8006a95c8747b05b4a79e0c` (the tree CoS and QA expected; `git merge-tree` of `a0748b2f` and the tip, equal to the tip tree). First parent `a0748b2f`, second parent `81e336b9`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #129: Step ART2a r1: The first pack`. `merge-pr.sh --expect-tree cfdfb947`: npm test on the merge **1244 pass / 0 fail** |
| Postmerge | PASS (QA). `qa-postmerge.sh 7691a9a2 81e336b9 --qa-tree cfdfb947 --floor 1244`: **RESULT PASS merge 7691a9a2 (1 warning)**. Tree matches QA merge-tree `cfdfb947`; parent2 = picked tip `81e336b9`; noreply author and committer; merge vs tip nothing else; pins 5/5 unchanged; npm green 1244 pass / 0 fail (floor 1244); smoke 0 failed. One warning: main moved 1 commit past the merge (`7b4da867`, the docs-only QA r1 review `docs/qa/step-art2a-r1-review.md`, sha256 `8e2f1567…`, 50 lines, the only change). |
| Tests | 1238 + N=6 (the shipped test `tests/tools/art2-pack.test.ts`, 6 tests, sha256 `4cf98121b598adb82a6952ebefc2d1803ab34d0113616dda1158e1734b4c4783`, 128 lines, verbatim from the kit) = **1244 pass / 0 fail**. The floor after this merge is **1244**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art2.py`: 36/36. `plants-art1e.py`: 40/40 (ART1e's 40 anchors still verbatim). `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. `node tools/art-bake/pack.ts` prints four lines (`pack/ground-32.png 512x864 6af0dd94…`, `pack/oak-400-32.png 50x69 43850bb1…`, `pack/oak-417-32.png 46x64 55cce134…`, `pack/house-red-32.png 80x66 08a7b9f6…`) and leaves git status clean; the committed PNGs and `pack-manifest.json` are reproduced byte-equal. Bake at 32 and 48 prints twenty-six lines (crate … farmer). Manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` (unchanged). RECIPES and the bake CLI did not change. Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status a0748b2f..7691a9a2` on the Files-list paths, which is the same product set as against ChatA's base `a0748b2f`. Line counts are `git diff --numstat` against first parent `a0748b2f`, excluding `pack-manifest.json` (generated, not counted) and the four pack PNGs (count 0). Caps are the guide's Size table. The trial was 267; the landed tree is 276. The limit is 280. `src/` is unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/pack.ts` | A | 119 / 0 | 120 | yes. **119** |
| `tools/art-bake/ground.ts` | M | 16 / 11 | 30, file ≤ 210 | yes. **27**, file **205 / 210** (the trial was 25, file 205) |
| `tools/art-bake/package.json` | M | 1 / 1 | 2 | yes. **2**, on cap (byte-identical to the trial; adds `"pack": "node pack.ts"` only) |
| `tests/tools/art2-pack.test.ts` | A | 128 / 0 | 128 | yes. **128**, on cap (sha256 `4cf98121b598adb82a6952ebefc2d1803ab34d0113616dda1158e1734b4c4783`, verbatim) |
| `tools/art-bake/pack/ground-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/oak-400-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/oak-417-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/house-red-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | A | generated | not counted | yes. 1679 lines; generated, not counted (differs from the trial in `script.sha256` only) |
| **Total counted** | 4 counted files (plus 4 PNGs and the manifest) | 276 | 280 | **276** |

## (c) Key code and git commands

Product at `7691a9a2` versus first parent `a0748b2f` (ChatA's base):

```
git diff --stat a0748b2f 7691a9a2 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff --numstat a0748b2f 7691a9a2 -- . ':!handback/**' ':!docs/**' ':!README.md' ':!tools/art-bake/pack-manifest.json'
git diff a0748b2f 7691a9a2 -- <path>
```

`src/` is unchanged. `tools/art-bake/package.json`, the shipped test and all 4 pack PNGs at the code head, the tip and the merge are byte-identical to the trial tree `a145f64d`. `pack.ts`, `ground.ts` and `pack-manifest.json` are not. QA's attribution, summarised from `docs/qa/step-art2a-r1-review.md`, is the Flag 1 ruling in (a): accepted after a behaviour check of both trees; **1508 cases, 0 diffs**; all 4 pack PNGs byte-equal to the trial; tip bake prints 26 lines with the unchanged hash `7ae71cfa`; the manifest differs only in `script.sha256`.

- `tools/art-bake/pack.ts` (new, 119 lines, **119 / 120**; the trial was 112 / 120). `COLUMNS` 16, `WATER_FRAMES` 8, `WATER_MS` 150. `groundSheet` lays out grass (variants `grass`, `flowers`; mask 255; 1 frame), path (47 `BLOB47` masks; 1 frame) and pond (47 masks; 8 frames) in sheet layout v1, 16 columns, 27 rows, 512 × 864, unused cells transparent. Objects are `oak(32, 400)`, `oak(32, 417, 0.92)` and `bakeOne("house-red", 32)`. `writePack` encodes the four PNGs with `png.ts` and writes `pack-manifest.json` (`JSON.stringify(…, null, 1)` plus a newline; `pack: "B r6b"`, `layout: "v1: terrain, variant, mask, frame"`, `script.sha256` of `pack.ts`). Versus the trial, per CoS's Flag 1: comments dropped; helpers extracted (`paint`, `fill`, `spriteOf`); `writePack` prints the four Example lines itself. The quoted exports and the pack name / layout string are kept. QA's 1508-case ruling, summarised from `docs/qa/step-art2a-r1-review.md`, is in (a).
- `tools/art-bake/ground.ts` (edited, 205 lines, **27 / 30**, file **205 / 210**; the trial was 25 counted, also 205 lines). Ruling 10: `edgeTile(kind, mask, T, f = 0, seed = 0, frames = 2)`; the frame count rides in `Ctx.n`; ripple phase `(frame * 2) / n`; sparkle in a one-line `spark` helper. The ART1e carry is applied: `art-bake: edge mask ${mask} is not a BLOB47 mask` and `art-bake: paint ramp "${key}" (palette ramp "${PAINT_SOURCE[key]}") is not 2-8 steps`. Versus the trial: `const f` in `waterL` moved after depth; the path branch of `edgeTile` passes `frames` into `draw` (path pixels do not read `c.n`); the water-frame throw drops the allowed range from the message (see the carry in (e)). Every ART1e plant anchor stays verbatim and occurs once.
- `tools/art-bake/package.json` (edited, 7 lines, **2 / 2**, on cap; same bytes as the trial). Adds `"pack": "node pack.ts"` to `scripts` only.
- `tests/tools/art2-pack.test.ts` (new, 128 lines, **128 / 128**, on cap): kit file, verbatim, sha256 `4cf98121…`. Six tests: the ground sheet layout and pixels against the ref, `tileProps` and pond clips, the 8 water frames (frame 0 is ART1e's still; 2 frames stay ART1e's pair), the two oaks and the red house, the committed PNGs as master copy (decode and regenerate the manifest byte for byte), and the ART1e throw-message carry.
- `tools/art-bake/pack/ground-32.png`, `oak-400-32.png`, `oak-417-32.png`, `house-red-32.png` (new, binary, count 0; same bytes as the trial). Written by `pack.ts` via `png.ts`. RGBA shas `6af0dd94…`, `43850bb1…`, `55cce134…`, `08a7b9f6…`.
- `tools/art-bake/pack-manifest.json` (new, 1679 lines, generated, not counted). Differs from the trial in `script.sha256` only (`9fc6d4df…` vs `7863c330…`), which is the hash of `pack.ts`.

Hand-back at the merge: `handback/step-art2-pack/r1/HANDBACK.md` (134 lines, sha256 `b625dc1f222852e71b2b59214a252f427d302c7820a0448bf48f7b9dede58eef`, blob `31445b2a1fc86013e8e9627a8a3156fbb17aef59`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions, and Next step.

## (d) What went wrong, in order, and the fix

1. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in `tools/art-bake/pack.ts` or `tools/art-bake/ground.ts`, as listed in (c). `package.json`, the shipped test and all 4 pack PNGs match the trial. `pack-manifest.json` follows `pack.ts`'s sha. The landed count is 276 rather than the trial's 267, under the 280 limit. Each file is within its cap. QA's attribution, summarised from `docs/qa/step-art2a-r1-review.md`, is the Flag 1 ruling in (a): 1508 cases with 0 diffs; every pack PNG byte-equal; tip bake prints 26 lines with the unchanged hash `7ae71cfa`; the only behaviour difference CoS recorded is the water-frame throw text. No product change was required. One builder round, no rework.
2. **Counted 276 versus trial 267, accepted as Flag 2.** The extra lines are the `pack.ts` rewrite (119 versus cap 120) and two more counted lines in `ground.ts` (27 versus cap 30; the file stays 205). It is under the limit and no rows were joined to dodge a cap.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the Flag 1 ruling summarised in (a), in `docs/qa/step-art2a-r1-review.md`, including the 1508-case equivalence check (0 diffs) and byte-equal pack PNGs; tip bake prints 26 lines with the unchanged hash `7ae71cfa`.
- Put the allowed range back in the water-frame throw the next time `ground.ts` is touched. The landed text is `art-bake: water frame ${f} of ${frames}`; the trial (and the guide's "throws" for a count outside 2–8 or a frame that isn't a whole number from 0 to n − 1) named the range as well: `art-bake: water frame ${f} of ${frames} is not a whole frame 0 to frames - 1 of 2-8 frames`. The landed text still names both values and fires on the bad inputs QA tried; a maker sees less.
- On a later `pack.ts` touch, three minor notes from the same review (no action needed for this merge): `writePack()` now prints the asset lines itself, so any caller prints, not only the command line; the `["house-red", () => bakeOne("house-red", PACK_TILE)] as const` tuple at `pack.ts` L90 is awkward (it reads as if shaped to keep a plant anchor); `"pack/ground-32.png"` is spelt out while the sprite names use `PACK_TILE` (equal while the tile is 32).
- The earlier ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `7691a9a2` (or at `7b4da867`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1244 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art2-pack/plants-art2.py             # 36/36
python3 handoff/steps/tests/step-art1e-ground/plants-art1e.py         # 40/40
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py        # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art2-pack && sha256sum -c SHA256SUMS
git diff --numstat a0748b2f 7691a9a2 -- . ':!handback/**' ':!docs/**' ':!README.md' ':!tools/art-bake/pack-manifest.json'
# 264 + 12 = 276 counted (pack.ts 119, ground.ts 27, package.json 2, test 128); PNGs count 0; manifest excluded
node tools/art-bake/pack.ts
# four lines (ground, oak-400, oak-417, house-red); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty-six lines (crate … farmer); manifest hash 7ae71cfa… (unchanged)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `4cf98121b598adb82a6952ebefc2d1803ab34d0113616dda1158e1734b4c4783`.

## QA non-blockers carried forward

QA's ART2a review (`docs/qa/step-art2a-r1-review.md`) carries one optional note, not a must-fix, for the next step that touches `ground.ts`: put the allowed range back in the water-frame throw, as in (e). The same review's three minor `pack.ts` notes (writePack now prints; the house tuple at L90; `"pack/ground-32.png"` spelt out instead of `PACK_TILE`) wait for a later touch of that file.

The ART1e throw-message carry (`edgeTile` names the mask; `paintRamps` names the key) was applied in this step (Ruling 10) and is closed here.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** the first pack at 32 px — the ground tileset in sheet layout v1 (grass, path, pond with 47 blob edges and 8 water frames), two oaks and the red house as committed PNGs, and `pack-manifest.json`. `ground.ts` accepts 2–8 water frames. The bake CLI, RECIPES and the bake manifest hash are unchanged. The ART1e throw-message carry is closed. The earlier art-step carries stay open.

**To ART2b:** the rest of the pack. ART2b adds the other terrains (to six) and the 6 demo units (Knight, Archer, Cleric, Wolf, Villager, Merchant) with idle and walk in 4 facings, after Open questions 1–3 in the ART2a guide; it starts with the body + garment layer recipe, then the wolf rig, and appends to `pack.ts` and the manifest (Ruling 1; nothing in ART2a moves). Then the CEO's eye on a 390 px map sheet (plan L162, at most 2 rounds). Product at `7691a9a2`; current main `7b4da867` is that merge plus the r1 QA review doc. F3 still copies the pack into the demo project and fixtures; the editor brush that writes masks stays in F3b.

## Blob check

Each file must have exactly this git blob id at `7691a9a2`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/pack.ts` | `881c66714f8ff4aed6a8bc7e2b71f9895b150f7d` | 119 |
| `tools/art-bake/ground.ts` | `8888f64e657ced5848f5ab64f6a894ba6103f701` | 205 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 |
| `tests/tools/art2-pack.test.ts` | `d8afe5f091d8a66fda9a35c6d4e8f4b81a478ffb` | 128 |
| `tools/art-bake/pack-manifest.json` | `54340f386a62405c869196d5e0c5da7bf7a78ea9` | 1679 |
| `tools/art-bake/pack/ground-32.png` | `10b91d84d6d1dfe719d4e5d07b010ff81ce769ca` | binary |
| `tools/art-bake/pack/oak-400-32.png` | `b68132be341945088e8be8d38b16fb477954bbb1` | binary |
| `tools/art-bake/pack/oak-417-32.png` | `133c7783ab12b61169851d5389bfda2c3b0c3f0f` | binary |
| `tools/art-bake/pack/house-red-32.png` | `ed9543ab1bd16ecd6898357bc4f3eb7346858622` | binary |

## Appendix: full code as merged (step ART2a, PR #129)

New files are `git show 7691a9a2652b23019241f62d2a9ab8ee4b5d820b:<path>` in full. Edited files are the exact `git diff a0748b2f 7691a9a2 -- <path>`, then the file in full at the merge. The four pack PNGs are binary; use the Blob check table, do not paste them.

### `tools/art-bake/pack.ts` (new)

```ts
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bakeOne } from "./bake.ts";
import { at } from "./blocks.ts";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "./ground.ts";
import { encodePng } from "./png.ts";
import { oak } from "./recipes/oak.ts";
import { colourise, type Made, type Shadow, type Tile } from "./sprite.ts";
export const PACK_TILE: Tile = 32;
export const COLUMNS = 16;
export const WATER_FRAMES = 8;
export const WATER_MS = 150;
export type Terrain = { readonly name: string; readonly logic: string; readonly offset: number; readonly variants: readonly string[]; readonly masks: readonly number[]; readonly frames: number };
export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly ms: readonly number[] };
export type TileProp = { readonly logic: string; readonly anim?: string };
export type PackImage = { readonly file: string; readonly w: number; readonly h: number; readonly rgba: Uint8Array };
export type TilesetRow = { readonly file: string; readonly kind: "tileset"; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly terrains: readonly Terrain[]; readonly tileProps: Readonly<Record<string, TileProp>>; readonly clips: readonly Clip[] };
export type SpriteRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly k: number; readonly shadow: readonly Shadow[] };
export type Row = TilesetRow | SpriteRow;
export type Pack = { readonly images: readonly PackImage[]; readonly rows: readonly Row[] };
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
function paint(t: Terrain, variant: string, mask: number, f: number): TileArt {
  if (t.name === "pond") return edgeTile("pond", mask, PACK_TILE, f, 0, t.frames);
  if (t.name === "path") return edgeTile("path", mask, PACK_TILE);
  return plainTile(variant === "flowers" ? "flowers" : "grass", PACK_TILE);
}
function fill(cells: TileArt[], tileProps: Record<string, TileProp>, clips: Clip[], spec: Omit<Terrain, "offset">): Terrain {
  const t: Terrain = { name: spec.name, logic: spec.logic, offset: cells.length, variants: spec.variants, masks: spec.masks, frames: spec.frames };
  for (let v = 0; v < t.variants.length; v++) {
    const variant = at(t.variants, v);
    for (let m = 0; m < t.masks.length; m++) {
      const mask = at(t.masks, m);
      const first = t.offset + (v * t.masks.length + m) * t.frames;
      for (let f = 0; f < t.frames; f++) cells.push(paint(t, variant, mask, f));
      if (t.frames > 1) {
        const name = `${variant}-${mask}`;
        tileProps[String(first)] = { logic: t.logic, anim: name };
        const frames = Array.from({ length: t.frames }, (_v, f) => first + f);
        clips.push({ name, frames, ms: Array.from({ length: t.frames }, () => WATER_MS) });
      }
      if (t.frames === 1) {
        tileProps[String(first)] = { logic: t.logic };
      }
    }
  }
  return t;
}
export function groundSheet(): { readonly image: PackImage; readonly row: TilesetRow } {
  const cells: TileArt[] = [];
  const tileProps: Record<string, TileProp> = {};
  const clips: Clip[] = [];
  const terrains = [
    fill(cells, tileProps, clips, { name: "grass", logic: "floor", variants: ["grass", "flowers"], masks: [255], frames: 1 }),
    fill(cells, tileProps, clips, { name: "path", logic: "path", variants: ["path"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "pond", logic: "water", variants: ["pond"], masks: BLOB47, frames: WATER_FRAMES }),
  ];
  const w = COLUMNS * PACK_TILE;
  const rows = Math.ceil(cells.length / COLUMNS);
  const rgba = new Uint8Array(w * rows * PACK_TILE * 4);
  for (let n = 0; n < cells.length; n++) {
    const px = tileRgba(at(cells, n));
    const x0 = (n % COLUMNS) * PACK_TILE;
    const y0 = Math.floor(n / COLUMNS) * PACK_TILE;
    for (let y = 0; y < PACK_TILE; y++) rgba.set(px.subarray(y * PACK_TILE * 4, (y + 1) * PACK_TILE * 4), ((y0 + y) * w + x0) * 4);
  }
  const file = "pack/ground-32.png";
  const height = rows * PACK_TILE;
  return {
    image: { file, w, h: height, rgba },
    row: { file, kind: "tileset", w, h: height, rgbaSha256: sha(rgba), tile: { w: PACK_TILE, h: PACK_TILE }, grid: { columns: COLUMNS, rows }, terrains, tileProps, clips },
  };
}
function spriteOf(name: string, recipe: string, made: Made): { readonly image: PackImage; readonly row: SpriteRow } {
  const file = `pack/${name}-${PACK_TILE}.png`;
  const sprite = made.sprite;
  const rgba = colourise(sprite);
  return {
    image: { file, w: sprite.w, h: sprite.h, rgba },
    row: { file, kind: "sprite", name, recipe, w: sprite.w, h: sprite.h, rgbaSha256: sha(rgba), anchor: { x: sprite.foot[0], y: sprite.foot[1], units: "px" }, k: made.k, shadow: made.shadow },
  };
}
export function buildPack(): Pack {
  const ground = groundSheet();
  const images: PackImage[] = [ground.image];
  const rows: Row[] = [ground.row];
  const oak400 = spriteOf("oak-400", "oak", oak(PACK_TILE, 400));
  const oak417 = spriteOf("oak-417", "oak", oak(PACK_TILE, 417, 0.92));
  const house = ["house-red", () => bakeOne("house-red", PACK_TILE)] as const;
  const red = spriteOf(house[0], house[0], house[1]());
  images.push(oak400.image, oak417.image, red.image);
  rows.push(oak400.row, oak417.row, red.row);
  return { images, rows };
}
export function packManifest(rows: readonly Row[], pngs: readonly Buffer[]): string {
  const assets = rows.map((row, i) => ({ ...row, pngSha256: sha(at(pngs, i)), bytes: at(pngs, i).length }));
  const sha256 = sha(readFileSync(fileURLToPath(import.meta.url)));
  return `${JSON.stringify({ pack: "B r6b", tile: PACK_TILE, layout: "v1: terrain, variant, mask, frame", script: { file: "tools/art-bake/pack.ts", sha256 }, assets }, null, 1)}\n`;
}
export function writePack(dir: string): string {
  const { images, rows } = buildPack();
  const pngs: Buffer[] = [];
  mkdirSync(join(dir, "pack"), { recursive: true });
  for (let i = 0; i < images.length; i++) {
    const image = at(images, i);
    const png = encodePng(image.w, image.h, image.rgba);
    pngs.push(png);
    writeFileSync(join(dir, image.file), png);
    console.log(`${image.file} ${image.w}x${image.h} ${at(rows, i).rgbaSha256}`);
  }
  const text = packManifest(rows, pngs);
  writeFileSync(join(dir, "pack-manifest.json"), text);
  return text;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  writePack(arg === undefined ? fileURLToPath(new URL(".", import.meta.url)) : arg);
}
```

### `tests/tools/art2-pack.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { at } from "../../tools/art-bake/blocks.ts";
import { BIT, BLOB47, edgeTile, paintRamps, tileRgba } from "../../tools/art-bake/ground.ts";
import { buildPack, COLUMNS, groundSheet, packManifest, PACK_TILE, WATER_FRAMES, WATER_MS, type SpriteRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j).
const PIN = {
  sheet: "6af0dd94156dd903c90388bc0616fb8ce2a8324d89b6e882ab7ebb64af776016",
  frames: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "70963ed7b7392c17cb113141eaa7b9d302d55cde07251e8c19ccc49ada95dcae", "a9a57c679d45e465acb8cf53011e3b7345c404e145e19b6bdbc0a75fe5370645", "61f72d9f81b414ec965ec03fd35433bae7ad4f5c66fc24e7977125625e1c8b91", "ed1ea939657806bf5c5e4f9a3c6ecc91afbaf337080c06704b7daf0b1c45b6c3", "5f76e175c6202febbb4dd8bc569097b1fd8b62faaf6b39216bb5c18ad1e5aa15", "7fca6f75eb362ba0f6dbb6017758a9490614894b5ea12e976b272a99c4321d91", "4ebaeb9f4145a0cc636115165859578d4324c8bfe4c27d28b562d73018c35e55"],
  art1e: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f"],
};
// From ART1c2's and ART1d2's refs: the two village oaks and the red house at 32 px.
const OBJECTS = [
  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0" },
  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93" },
  { file: "pack/house-red-32.png", name: "house-red", recipe: "house-red", w: 80, h: 66, sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
] as const;
const DIR = new URL("../../tools/art-bake/", import.meta.url);
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const frameSet = (f: number, n: number): string => {
  const h = createHash("sha256");
  for (const mask of BLOB47) h.update(tileRgba(edgeTile("pond", mask, 32, f, 0, n)));
  return h.digest("hex");
};

function decodePng(png: Buffer): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const idat: Buffer[] = [];
  let w = 0;
  let h = 0;
  for (let p = 8; p < png.length; p += png.readUInt32BE(p) + 12) {
    const type = png.toString("latin1", p + 4, p + 8);
    const body = png.subarray(p + 8, p + 8 + png.readUInt32BE(p));
    if (type === "IHDR") {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
    }
    if (type === "IDAT") {
      idat.push(body);
    }
  }
  const raw = inflateSync(Buffer.concat(idat));
  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    assert.equal(raw[y * (w * 4 + 1)], 0, "art-bake PNG rows use filter 0");
    rgba.set(raw.subarray(y * (w * 4 + 1) + 1, (y + 1) * (w * 4 + 1)), y * w * 4);
  }
  return { w, h, rgba };
}

test("the ground sheet is grass (2 variants), then path and pond (47 masks), pond with 8 frames, packed 16 across, and matches the ref", () => {
  const { image, row } = groundSheet();
  assert.deepEqual([PACK_TILE, COLUMNS, WATER_FRAMES, WATER_MS], [32, 16, 8, 150]);
  assert.deepEqual([image.w, image.h, row.grid, row.tile], [512, 864, { columns: 16, rows: 27 }, { w: 32, h: 32 }]);
  assert.equal(row.rgbaSha256, PIN.sheet);
  assert.equal(sha(image.rgba), PIN.sheet);
  assert.deepEqual(row.terrains.map((t) => [t.name, t.logic, t.offset, t.variants, t.masks.length, t.frames]), [["grass", "floor", 0, ["grass", "flowers"], 1, 1], ["path", "path", 2, ["path"], 47, 1], ["pond", "water", 49, ["pond"], 47, 8]]);
  assert.deepEqual(at(row.terrains, 1).masks, BLOB47);
  const unused: number[] = [];
  for (let y = 26 * 32; y < 864; y++) unused.push(...image.rgba.subarray((y * 512 + 9 * 32) * 4, (y + 1) * 512 * 4));
  assert.deepEqual([unused.length, unused.some((v) => v !== 0)], [7 * 32 * 32 * 4, false], "the 7 unused cells are transparent");
});

test("only frame 0 of each cell is paintable: tileProps carry logic, and each pond cell's anim names its 8-frame clip", () => {
  const { row } = groundSheet();
  const keys = Object.keys(row.tileProps).map(Number);
  assert.equal(keys.length, 2 + 47 + 47);
  assert.deepEqual(keys.slice(0, 4), [0, 1, 2, 3]);
  assert.deepEqual(keys.slice(49, 52), [49, 57, 65]);
  assert.deepEqual(row.tileProps["0"], { logic: "floor" });
  assert.deepEqual(row.tileProps["48"], { logic: "path" });
  assert.equal(row.clips.length, 47);
  for (const [i, mask] of BLOB47.entries()) {
    const first = 49 + i * 8;
    const clip = at(row.clips, i);
    assert.deepEqual(row.tileProps[String(first)], { logic: "water", anim: `pond-${mask}` });
    assert.deepEqual(clip, { name: `pond-${mask}`, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((f) => first + f), ms: Array(8).fill(150) });
  }
});

test("the 8 water frames match the ref, frame 0 is ART1e's still, and 2 frames stay ART1e's pair", () => {
  assert.deepEqual(Array.from({ length: 8 }, (_v, f) => frameSet(f, 8)), PIN.frames);
  assert.equal(new Set(PIN.frames).size, 8);
  assert.deepEqual([frameSet(0, 2), frameSet(1, 2)], PIN.art1e);
});

test("the objects are the two village oaks and the red house, pixel for pixel the ART1 bakes, anchored at the foot", () => {
  const rows = buildPack().rows.slice(1) as SpriteRow[];
  assert.deepEqual(rows.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256]), OBJECTS.map((o) => [o.file, o.name, o.recipe, o.w, o.h, o.sha]));
  assert.deepEqual(rows.map((r) => [r.kind, r.anchor, r.k]), [["sprite", { x: 25, y: 66, units: "px" }, 1.08], ["sprite", { x: 23, y: 61, units: "px" }, 1.08], ["sprite", { x: 40, y: 58, units: "px" }, 1]]);
  assert.deepEqual(at(rows, 2).shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
});

test("the committed PNGs are the master copy: each decodes to the rebuilt pixels, and pack-manifest.json is regenerated byte for byte", () => {
  const { images, rows } = buildPack();
  const pngs = images.map((image) => readFileSync(new URL(image.file, DIR)));
  for (const [i, image] of images.entries()) {
    const png = decodePng(at(pngs, i));
    assert.deepEqual([png.w, png.h], [image.w, image.h], image.file);
    assert.equal(sha(png.rgba), at(rows, i).rgbaSha256, image.file);
  }
  const manifest = readFileSync(new URL("pack-manifest.json", DIR), "utf8");
  assert.equal(manifest, packManifest(rows, pngs));
  const parsed = JSON.parse(manifest) as { script: { sha256: string }; assets: { file: string; pngSha256: string; bytes: number }[] };
  assert.equal(parsed.script.sha256, sha(readFileSync(new URL("pack.ts", DIR))));
  assert.deepEqual(parsed.assets.map((a) => a.file), ["pack/ground-32.png", ...OBJECTS.map((o) => o.file)]);
});

test("edge tiles name the bad mask or frame, and the paint ramps name the bad key (ART1e carry)", () => {
  assert.throws(() => edgeTile("path", BIT.NE, 32), /^Error: art-bake: edge mask 2 is not a BLOB47 mask$/);
  assert.throws(() => edgeTile("pond", 255, 32, 8, 0, 8), /water frame 8 of 8/);
  assert.throws(() => edgeTile("pond", 255, 32, 0, 0, 9), /water frame 0 of 9/);
  assert.throws(() => edgeTile("pond", 255, 32, 0, 0, 1), /water frame 0 of 1/);
  assert.throws(() => edgeTile("pond", 255, 32, 0.5, 0, 8), /water frame 0.5 of 8/);
  const ramps = PALETTE.ramps as Record<string, readonly string[]>;
  const dirt = paintRamps().dirt;
  ramps["dirt"] = ["#102030"];
  try {
    assert.throws(() => paintRamps(), /^Error: art-bake: paint ramp "dirt" \(palette ramp "dirt"\) is not 2-8 steps$/);
  } finally {
    ramps["dirt"] = dirt;
  }
  assert.deepEqual(paintRamps().dirt, PALETTE.ramps["dirt"]);
});
```

### `tools/art-bake/pack-manifest.json` (new, generated)

1679 lines, git blob `54340f386a62405c869196d5e0c5da7bf7a78ea9` at `7691a9a2`; regenerate with `node tools/art-bake/pack.ts`.

### `tools/art-bake/ground.ts` (edited)

Diff from `a0748b2f`:

```diff
diff --git a/tools/art-bake/ground.ts b/tools/art-bake/ground.ts
index 2744f5b..8888f64 100644
--- a/tools/art-bake/ground.ts
+++ b/tools/art-bake/ground.ts
@@ -11,7 +11,7 @@ const M = 0.1875;
 const E = 2;
 const K = 0.2;
 const BW = 0.16;
-type Ctx = { readonly T: Tile; readonly seed: number; readonly k: number };
+type Ctx = { readonly T: Tile; readonly seed: number; readonly k: number; readonly n: number };
 type Rect = readonly [number, number, number, number];
 const STRIPS: readonly (readonly [number, Rect])[] = [
   [BIT.N, [-E, -E, 1 + E, M]],
@@ -103,11 +103,13 @@ function pathCell(c: Ctx, x: number, y: number, u: number, v: number, mask: numb
   if (pd < 0) return ["dirt", band(pathL(c, x, y, pd), 6)];
   return grassCell(c, x, y);
 }
-function waterL(c: Ctx, x: number, y: number, dw: number, lee: boolean, f: number): number {
+const spark = (c: Ctx, X: number, Y: number, f: number): boolean => h(c, Math.floor(X / 2), Math.floor(Y), 36 + f) > 0.985;
+function waterL(c: Ctx, x: number, y: number, dw: number, lee: boolean, frame: number): number {
   const X = x / c.k;
   const Y = y / c.k;
   const depth = clamp(-dw / 0.4, 0, 1);
-  const dash = (Math.sin(Y * Math.PI / 4 + 2.2 * Math.sin(X * Math.PI / 16) + 9 * pfbm(X, Y, 16, 33, 2) + f * Math.PI) > 0.94 && h(c, Math.floor(X / 3), Math.floor(Y), 34) > 0.62) || h(c, Math.floor(X / 2), Math.floor(Y), 36 + f) > 0.985 ? 1 : 0;
+  const f = (frame * 2) / c.n;
+  const dash = (Math.sin(Y * Math.PI / 4 + 2.2 * Math.sin(X * Math.PI / 16) + 9 * pfbm(X, Y, 16, 33, 2) + f * Math.PI) > 0.94 && h(c, Math.floor(X / 3), Math.floor(Y), 34) > 0.62) || spark(c, X, Y, frame) ? 1 : 0;
   let wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (pfbm(X, Y, 16, 31, 2) - 0.5) + 0.1 * (h(c, Math.floor(X), Math.floor(Y), 35) - 0.5);
   wL = wL + 0.3 * dash + (dw > -0.05 ? 0.22 : 0) + 0.12 * sstep(-0.35, -0.05, dw);
   return wL - 0.22 * (lee && dw > -0.3 ? 1 : 0);
@@ -121,8 +123,8 @@ function pondCell(c: Ctx, x: number, y: number, u: number, v: number, mask: numb
   if (d < -BW) return ["water", band(waterL(c, x, y, d + BW, lee, f), 7)];
   return d < 0 ? ["bank", band(bankL(c, x, y, d + BW), 5)] : grassCell(c, x, y);
 }
-function draw(T: Tile, seed: number, pixel: (c: Ctx, x: number, y: number, u: number, v: number) => readonly [string, number]): TileArt {
-  const c: Ctx = { T, seed, k: T / 32 };
+function draw(T: Tile, seed: number, pixel: (c: Ctx, x: number, y: number, u: number, v: number) => readonly [string, number], n = 2): TileArt {
+  const c: Ctx = { T, seed, k: T / 32, n };
   const mat: string[] = [];
   const step: number[] = [];
   for (let y = 0; y < T; y++) {
@@ -165,12 +167,15 @@ export const blobMask = (mask: number): number => {
   return m;
 };
 export const BLOB47: readonly number[] = Array.from({ length: 256 }, (_v, m) => m).filter((m) => blobMask(m) === m);
-export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0): TileArt {
+export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0, frames = 2): TileArt {
   if (blobMask(mask) !== mask) {
-    throw new Error("not a BLOB47 mask");
+    throw new Error(`art-bake: edge mask ${mask} is not a BLOB47 mask`);
   }
-  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask));
-  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f));
+  if (!Number.isInteger(frames) || frames < 2 || frames > 8 || !Number.isInteger(f) || f < 0 || f >= frames) {
+    throw new Error(`art-bake: water frame ${f} of ${frames}`);
+  }
+  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask), frames);
+  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f), frames);
 }
 export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
   if (kind === "path") return edgeTile("path", 255, T, 0, seed);
@@ -178,7 +183,7 @@ export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
   if (kind === "bank") return draw(T, seed, (c, x, y) => ["bank", band(bankL(c, x, y, 9), 5)]);
   const art = draw(T, seed, (c, x, y) => grassCell(c, x, y));
   if (kind === "flowers") {
-    flowers(art, { T, seed, k: T / 32 });
+    flowers(art, { T, seed, k: T / 32, n: 2 });
   }
   return art;
 }
@@ -192,7 +197,7 @@ export function paintRamps(): Record<keyof typeof PAINT_SOURCE, readonly string[
   for (const key of Object.keys(PAINT_SOURCE) as (keyof typeof PAINT_SOURCE)[]) {
     const hexes = PALETTE.ramps[PAINT_SOURCE[key]];
     if (hexes === undefined || hexes.length < 2 || hexes.length > 8) {
-      throw new Error("art-bake: paint ramp is not 2-8 steps");
+      throw new Error(`art-bake: paint ramp "${key}" (palette ramp "${PAINT_SOURCE[key]}") is not 2-8 steps`);
     }
     out[key] = hexes;
   }
```

Full file at `7691a9a2`:

```ts
import { at, band, clamp, hash2, sstep } from "./blocks.ts";
import { PALETTE, stepOf } from "./palette.ts";
import type { Tile } from "./sprite.ts";
import { FLOWER, FLOWER_LEG } from "./stamps-flower.ts";
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank";
export type EdgeKind = "path" | "pond";
export type TileArt = { readonly size: Tile; readonly mat: string[]; readonly step: number[] };
export const BIT = { N: 1, NE: 2, E: 4, SE: 8, S: 16, SW: 32, W: 64, NW: 128 } as const;
export const PAINT_SOURCE = { grass: "grass", dirt: "dirt", stone: "stone", rock: "stone", water: "water", bloom: "petal_pink" } as const;
const M = 0.1875;
const E = 2;
const K = 0.2;
const BW = 0.16;
type Ctx = { readonly T: Tile; readonly seed: number; readonly k: number; readonly n: number };
type Rect = readonly [number, number, number, number];
const STRIPS: readonly (readonly [number, Rect])[] = [
  [BIT.N, [-E, -E, 1 + E, M]],
  [BIT.E, [1 - M, -E, 1 + E, 1 + E]],
  [BIT.S, [-E, 1 - M, 1 + E, 1 + E]],
  [BIT.W, [-E, -E, M, 1 + E]],
];
const CORNERS: readonly (readonly [number, number, number, Rect])[] = [
  [BIT.NE, BIT.N, BIT.E, [1 - M, -E, 1 + E, M]],
  [BIT.SE, BIT.S, BIT.E, [1 - M, 1 - M, 1 + E, 1 + E]],
  [BIT.SW, BIT.S, BIT.W, [-E, 1 - M, M, 1 + E]],
  [BIT.NW, BIT.N, BIT.W, [-E, -E, M, M]],
];
const has = (mask: number, bit: number): boolean => (mask & bit) !== 0;
const mod = (i: number, n: number): number => ((i % n) + n) % n;
const h = (c: Ctx, i: number, j: number, s: number): number => hash2(i, j, s + 101 * c.seed);
const wrap = (c: Ctx, v: number): number => (v + c.T) % c.T;
const tick = (c: Ctx, x: number, y: number): boolean => h(c, x, Math.floor(y / 2), 6) > 0.84;
const peb = (c: Ctx, x: number, y: number): boolean => h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 12) > 0.86 && h(c, Math.floor(x / c.k), Math.floor(y / c.k), 13) > 0.35;
function pv(X: number, Y: number, sc: number, s: number): number {
  const n = Math.floor(32 / sc);
  const i = Math.floor(X / sc);
  const j = Math.floor(Y / sc);
  const fx = X / sc - i;
  const fy = Y / sc - j;
  const a = hash2(mod(i, n), mod(j, n), s);
  const b = hash2(mod(i + 1, n), mod(j, n), s);
  const d = hash2(mod(i, n), mod(j + 1, n), s);
  const e = hash2(mod(i + 1, n), mod(j + 1, n), s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy;
}
function pfbm(X: number, Y: number, sc: number, s: number, oct: number): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * pv(X, Y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}
function smin(a: number, b: number, k: number): number {
  const t = clamp(0.5 + 0.5 * (b - a) / k, 0, 1);
  return b + (a - b) * t - k * t * (1 - t);
}
function box(u: number, v: number, rect: Rect): number {
  const dx = Math.max(at(rect, 0) - u, u - at(rect, 2));
  const dy = Math.max(at(rect, 1) - v, v - at(rect, 3));
  return Math.sqrt(Math.max(dx, 0) * Math.max(dx, 0) + Math.max(dy, 0) * Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
}
function holes(mask: number, u: number, v: number): number {
  let dist = 9;
  for (let i = 0; i < STRIPS.length; i++) {
    if (!has(mask, at(STRIPS, i)[0])) {
      dist = smin(dist, box(u, v, at(STRIPS, i)[1]), K);
    }
  }
  for (let i = 0; i < CORNERS.length; i++) {
    if (has(mask, at(CORNERS, i)[1]) && has(mask, at(CORNERS, i)[2]) && !has(mask, at(CORNERS, i)[0])) {
      dist = smin(dist, box(u, v, at(CORNERS, i)[3]), K);
    }
  }
  return dist;
}
function speckOf(col: number): readonly [string, number] {
  if (col < 0.4) return ["petal_pink", 1];
  if (col < 0.7) return ["fl_white", 0];
  return ["petal_purple", 1];
}
function grassCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const macro = pfbm(X, Y, 16, 3, 3) - 0.5;
  const L = 0.54 + 0.2 * macro + 0.14 * (h(c, x, y, 5) - 0.5) + 0.12 * (tick(c, x, y) ? 1 : 0) - 0.08 * (tick(c, x, wrap(c, y - 1)) ? 1 : 0) + 0.22 * (h(c, x, y, 8) > 0.985 && h(c, Math.floor(X / 6), Math.floor(Y / 6), 81) > 0.45 ? 1 : 0);
  if (h(c, x, y, 77) > 0.9985 || (h(c, wrap(c, x - 1), y, 77) > 0.9985 && h(c, x, y, 78) > 0.5)) return speckOf(h(c, wrap(c, x - 1), y, 77) > 0.9985 ? h(c, wrap(c, x - 1), y, 78) : h(c, x, y, 78));
  return ["grass", band(L, 8)];
}
function pathL(c: Ctx, x: number, y: number, pd: number): number {
  const pL = 0.62 + 0.14 * (pfbm(x / c.k, y / c.k, 8, 11, 2) - 0.5) + 0.22 * (peb(c, x, y) ? 1 : 0) - 0.18 * (peb(c, x, wrap(c, y - 1)) && !peb(c, x, y) ? 1 : 0);
  return pd > -0.07 ? pL - 0.3 : pL;
}
function pathCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const pd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 9) - 0.5) * 0.06;
  if (pd < 0) return ["dirt", band(pathL(c, x, y, pd), 6)];
  return grassCell(c, x, y);
}
const spark = (c: Ctx, X: number, Y: number, f: number): boolean => h(c, Math.floor(X / 2), Math.floor(Y), 36 + f) > 0.985;
function waterL(c: Ctx, x: number, y: number, dw: number, lee: boolean, frame: number): number {
  const X = x / c.k;
  const Y = y / c.k;
  const depth = clamp(-dw / 0.4, 0, 1);
  const f = (frame * 2) / c.n;
  const dash = (Math.sin(Y * Math.PI / 4 + 2.2 * Math.sin(X * Math.PI / 16) + 9 * pfbm(X, Y, 16, 33, 2) + f * Math.PI) > 0.94 && h(c, Math.floor(X / 3), Math.floor(Y), 34) > 0.62) || spark(c, X, Y, frame) ? 1 : 0;
  let wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (pfbm(X, Y, 16, 31, 2) - 0.5) + 0.1 * (h(c, Math.floor(X), Math.floor(Y), 35) - 0.5);
  wL = wL + 0.3 * dash + (dw > -0.05 ? 0.22 : 0) + 0.12 * sstep(-0.35, -0.05, dw);
  return wL - 0.22 * (lee && dw > -0.3 ? 1 : 0);
}
const bankL = (c: Ctx, x: number, y: number, db: number): number => 0.62 - 0.45 * sstep(0.12, 0, db) + 0.18 * (h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 40) - 0.5);
function pondCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number, f: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const d = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 21) - 0.5) * 0.03;
  const lee = -holes(mask, u - 0.14, v - 0.18) + BW > 0;
  if (d < -BW) return ["water", band(waterL(c, x, y, d + BW, lee, f), 7)];
  return d < 0 ? ["bank", band(bankL(c, x, y, d + BW), 5)] : grassCell(c, x, y);
}
function draw(T: Tile, seed: number, pixel: (c: Ctx, x: number, y: number, u: number, v: number) => readonly [string, number], n = 2): TileArt {
  const c: Ctx = { T, seed, k: T / 32, n };
  const mat: string[] = [];
  const step: number[] = [];
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const u = (x + 0.5) / T;
      const v = (y + 0.5) / T;
      const cell = pixel(c, x, y, u, v);
      mat.push(cell[0]);
      step.push(cell[1]);
    }
  }
  return { size: T, mat, step };
}
function flowers(art: TileArt, c: Ctx): void {
  const T = c.T;
  for (const n of [0, 1]) {
    const grid = at(FLOWER[T], Math.floor(h(c, n, 0, 90) * 3));
    const x0 = Math.floor(h(c, n, 1, 90) * (T - at(grid, 0).length + 1));
    const y0 = Math.floor(h(c, n, 2, 90) * (T - grid.length + 1));
    for (let j = 0; j < grid.length; j++) {
      for (let i = 0; i < at(grid, 0).length; i++) {
        const ch = at(at(grid, j).split(""), i);
        if (ch === ".") continue;
        const spec = FLOWER_LEG[ch] as readonly [string, number];
        const p = (y0 + j) * T + x0 + i;
        art.mat[p] = spec[0];
        art.step[p] = spec[1];
      }
    }
  }
}
export const blobMask = (mask: number): number => {
  let m = mask;
  for (let i = 0; i < CORNERS.length; i++) {
    const row = at(CORNERS, i);
    const a = row[1];
    const b = row[2];
    m = has(mask, a) && has(mask, b) ? m : m & ~row[0];
  }
  return m;
};
export const BLOB47: readonly number[] = Array.from({ length: 256 }, (_v, m) => m).filter((m) => blobMask(m) === m);
export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0, frames = 2): TileArt {
  if (blobMask(mask) !== mask) {
    throw new Error(`art-bake: edge mask ${mask} is not a BLOB47 mask`);
  }
  if (!Number.isInteger(frames) || frames < 2 || frames > 8 || !Number.isInteger(f) || f < 0 || f >= frames) {
    throw new Error(`art-bake: water frame ${f} of ${frames}`);
  }
  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask), frames);
  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f), frames);
}
export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
  if (kind === "path") return edgeTile("path", 255, T, 0, seed);
  if (kind === "pond") return edgeTile("pond", 255, T, f, seed);
  if (kind === "bank") return draw(T, seed, (c, x, y) => ["bank", band(bankL(c, x, y, 9), 5)]);
  const art = draw(T, seed, (c, x, y) => grassCell(c, x, y));
  if (kind === "flowers") {
    flowers(art, { T, seed, k: T / 32, n: 2 });
  }
  return art;
}
export function tileRgba(art: TileArt): Uint8Array {
  const out = new Uint8Array(art.size * art.size * 4);
  for (let i = 0; i < art.size * art.size; i++) out.set([...stepOf(at(art.mat, i), at(art.step, i)), 255], i * 4);
  return out;
}
export function paintRamps(): Record<keyof typeof PAINT_SOURCE, readonly string[]> {
  const out = {} as Record<keyof typeof PAINT_SOURCE, readonly string[]>;
  for (const key of Object.keys(PAINT_SOURCE) as (keyof typeof PAINT_SOURCE)[]) {
    const hexes = PALETTE.ramps[PAINT_SOURCE[key]];
    if (hexes === undefined || hexes.length < 2 || hexes.length > 8) {
      throw new Error(`art-bake: paint ramp "${key}" (palette ramp "${PAINT_SOURCE[key]}") is not 2-8 steps`);
    }
    out[key] = hexes;
  }
  return out;
}
```

### `tools/art-bake/package.json` (edited)

Diff from `a0748b2f`:

```diff
diff --git a/tools/art-bake/package.json b/tools/art-bake/package.json
index 26d117e..610c4b6 100644
--- a/tools/art-bake/package.json
+++ b/tools/art-bake/package.json
@@ -3,5 +3,5 @@
   "private": true,
   "description": "Step ART1a: the B r6b art bake, Python recipes ported to TypeScript (outside green; no dependencies): node bake.ts [out-dir] [32|48 ...]",
   "type": "module",
-  "scripts": { "bake": "node bake.ts" }
+  "scripts": { "bake": "node bake.ts", "pack": "node pack.ts" }
 }
```

Full file at `7691a9a2`:

```json
{
  "name": "tileengine-art-bake",
  "private": true,
  "description": "Step ART1a: the B r6b art bake, Python recipes ported to TypeScript (outside green; no dependencies): node bake.ts [out-dir] [32|48 ...]",
  "type": "module",
  "scripts": { "bake": "node bake.ts", "pack": "node pack.ts" }
}
```

### Pack PNGs (new, binary)

The four committed files under `tools/art-bake/pack/` (`ground-32.png`, `oak-400-32.png`, `oak-417-32.png`, `house-red-32.png`) are binary. Their git blob ids at `7691a9a2` are in the Blob check table. `node tools/art-bake/pack.ts` must reproduce them byte-equal, and they are byte-identical to the trial tree `a145f64d`.
