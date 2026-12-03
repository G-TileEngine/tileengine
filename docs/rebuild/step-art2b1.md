# step-art2b1: stone, rock and bloom appended to the pack's ground tileset

The rebuild record for ART2b1 (step-art2b1-terrains). This is the maker overhaul plan's ART2, part b1 (`docs/maker/ux/maker-overhaul-plan.md` as updated on `d1c275c7`: the ART2 row, the order line, and § (g); the r1 guide on the kit-push base `76fba607` still cites the pre-update plan lines). Counted **197** lines (the trial was 194; the limit is 202; `pack-manifest.json` is generated and is not counted; the pack PNG counts 0).

This step appends three terrains to the pack's ground tileset at 32 px: stone (walkable cobbles, `floor`, 47 blob47 masks, offset 425), rock (a blocking outcrop, `wall-block`, 47 masks, offset 472) and bloom (a bed you walk over, `floor`, 1 mask 255, offset 519). The sheet grows to 16 columns × 33 rows, 512 × 1056, with 8 unused cells transparent. ART2a's cells 0–424 keep their pixels. `pack.ts` writes the new `tools/art-bake/pack/ground-32.png` and regenerates `tools/art-bake/pack-manifest.json`. ART2a's carries on `ground.ts` and `pack.ts` are applied (Ruling 8). No bake CLI, RECIPES, app, maker, play, format, data or `map.tile` change. The bake manifest hash stays `7ae71cfa…`. The humanoid idles, the Wolf, the CEO's eye pass and the walks are ART2b2–ART2b4 (Ruling 1).

Guide: `docs/maker/steps/step-art2b1-terrains.md` r1 (sha256 `ba170c0a44e978ad1bf3bd9c9d577ca35f57da22f3bbd39c1fd11ab5f3099fce`, 174 lines, blob `e1a97dfa02cde8514ef7811991f19d3d3c7260b4`), already on the kit-push base and on ChatA's base (they are the same sha).

Kit: `handoff/steps/tests/step-art2b1-terrains/` (7 files; 6 content files plus `SHA256SUMS` sha256 `e84cf2f5a8dc70891a73bd149c34ef53c29987a47053dea3aa8d12a6f255e2d9`, 6 lines, blob `901ec2b11fd7eb05e53ffa98376be47fe8bf24b0`; the two shipped tests, `plants-art2b1.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `76fba60715ec1eb51c133622b0489d14d19a93c1` (3 Dec 00:12:07, tree `e6e594ba469c738969cd7887333ca97ead15b475`). ChatA's branch base, and the ART2b1 kit-push: the r1 guide, the 7-file kit and QA's r1 kit review, docs and handoff only on `7f10d5d1` (the ART2a record, README row 49 and QA record review). Product (`tests/`, `tools/`, `src/`) matches `7f10d5d1` (the ART2a merge `7691a9a2` plus the docs-only ART2a QA review, record and record review) |
| Trial | EA trialled the step. The r1 kit was OK TO SEND (QA's r1 review `docs/qa/step-art2b1-kit-r1-review.md`: no must-fixes). Trial commit `d98a1c79` (the commit is not in this clone; the trial tree `40842a50a0783a801da454d88d3a47a2a31a8f8b` is in the clone and can be read with `git archive 40842a50`). Counted 194/202 (the manifest excluded), floor 1249, plants 38/38. Product (`tests/`, `tools/`, `src/`) at `76fba607` is identical to `7f10d5d1` and to the later merge first parent `d1c275c7`, so the same product files apply on ChatA's base |
| Paste | Kit paste sha256 `b577328d7aa09067ad7178dab0e28ac79c7e4d7e38816dfca3e236c3d6feacec`, 11 lines. Base is `7f10d5d1557d346c2dea172720b02e44d1104a5a` (ART2a's merge `7691a9a2` plus the docs-only ART2a QA review, record, README row 49 and QA record review). The send-ready copy (sha256 `4c308d650cc6753e583c6d0ab6fd46ecffdf86ff20c20a22f9d0cad3ebae7814`, 12 lines) is that paste plus a CoS note: main had since moved, docs only, to `76fba607`, and to branch from that sha. ChatA branched from `76fba607`. Product is unchanged on that hop. After the paste went out, main moved once more, docs only, to `d1c275c7` (the plan ART2b split, QA OK TO PUSH); product is unchanged on that hop too |
| Guide | `docs/maker/steps/step-art2b1-terrains.md` r1, sha256 `ba170c0a…`, 174 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art2b1-terrains/`, 7 files, `SHA256SUMS` sha256 `e84cf2f5…`, already on the kit-push (byte-identical; not re-pushed). `plants-art2b1.py` sha256 `e5fd932d52c8b917b76a0d2ed762fac4bc207ad13227e61d4222019fd765c300`, 68 lines, blob `8f01f2acee74abaa8ba5b565618bec8bee20bfb6`, 38 plants |
| Kit reviews | `docs/qa/step-art2b1-kit-r1-review.md`, sha256 `08eff88df1718cf97d9ee8e434d97642501fed2c779b0348d3ca0b2f970bbe8e`, 46 lines, blob `416d17b6066bd3cd0091f5aa8add48f0a9445bd8`, OK TO SEND for the r1 guide on `7f10d5d1` (no must-fixes). Already on `76fba607`. The plan update (`docs/maker/ux/maker-overhaul-plan.md`, the ART2b split) was reviewed separately, OK TO PUSH, and landed as `d1c275c7` (docs only; the file stays 524 lines) |
| Branch r1 | `step/step-art2b1-terrains-r1-chatA` from `76fba607`. Code head `48201edb3f933017bf9b9faf6f0d1be423b53865` (3 Dec 00:43:20, tree `f7a63c674b4dc6b8897b7434c5538dbd554aa79b`), tip `5a79222d9a318aa13f9b646b3aa7057185d34fb6` (00:44:40, tree `6ffd629fffdb2ada2c6052b7792de6c97c4a2e65`, hand-back only). Counted **197** lines (trial 194, under the 202 limit). One builder round, no rework. PR **#130**. `tools/art-bake/package.json`, both shipped tests and `pack/ground-32.png` are byte-identical to the trial tree `40842a50`; the oak and house pack PNGs were already on the base and are unchanged. `pack.ts`, `ground.ts` and `pack-manifest.json` are not byte-identical to the trial. QA's drift ruling is in the QA r1 review row below. |
| QA r1 review | `docs/qa/step-art2b1-r1-review.md`, sha256 `a6ce7756ab2a40a966336d32e2262eafd9086b4b547e3618ea635d5081fa16bf`, 68 lines, blob `679f01a6cba18e7e003d1d9412de814efb0ecc98`. Verdict **OK TO MERGE** onto `d1c275c7` with `--expect-tree 49456f2b1424fe57a2495881ef670e558989c283`. No must-fixes. Drift accepted after a behaviour check. In `pack.ts` (still 124 lines), the CLI print loop now walks `pack.images` by index with `at()`, where the trial walked `pack.rows`; the printed lines are byte-equal. In `ground.ts` (257 lines against the trial's 254), `cobble` is inlined into `stoneCell`, and `rockCell` and `bloomCell` work out their values first and return after. `pack-manifest.json` differs in one leaf only: `script.sha256` is the sha of `pack.ts` (`6114a6db…` vs the trial's `6da7fa47…`). QA compared the tip with the trial tree in **4737 cases, 0 diffs**: `plainTile` for all 8 kinds at 32, 48 and 64 px, seeds 0, 1, 7 and 13, frames 0 and 1; `edgeTile` for path, stone, rock and bloom on every BLOB47 mask; pond at frames 0 and 1 of 2, and 0 and 5 of 8; a non-BLOB47 mask on stone and rock; the water-frame throw for 6 bad inputs; the whole `groundSheet()` (image and row); and every `buildPack()` row and image. `pack/ground-32.png` is byte-equal to the trial. Tip bake prints 26 lines with the unchanged hash `7ae71cfa`. **Counted 197 vs trial 194: accepted.** Within 202, and each per-file cap holds. Non-blocking notes from the same review are in (e). Pushed as `26ee6d4323f56da4db0f046acd77e6c98906ec1c`. The ruling, the 4737-case check and the notes are summarised from `docs/qa/step-art2b1-r1-review.md`. |
| Merge first parent | `d1c275c7f7a4b0ab3f053fc4ccaf9de13d52665f` (3 Dec 00:16:03, tree `585efed743f1133b1f2a0684716dafa79e548fe4`). This is the kit-push `76fba607` plus the docs-only plan ART2b split. ChatA's base is `76fba607`; product (`tests/`, `tools/`, `src/`) is identical on the two shas. `git merge-tree --write-tree d1c275c7 5a79222d` is `49456f2b`, with no conflicts |
| Merge | PR #130, merge commit `2ae725c9194151ae7ba9bc55ed71115547e7f0b3`, 3 Dec 01:24:17. Tree `49456f2b1424fe57a2495881ef670e558989c283` (the tree CoS and QA expected; `git merge-tree` of `d1c275c7` and the tip). The merge tree is not the tip tree `6ffd629f`, because the first parent carries the plan file the branch does not have. First parent `d1c275c7`, second parent `5a79222d`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #130: Step ART2b1 r1: Stone, rock and bloom`. `merge-pr.sh --expect-tree 49456f2b`: npm test on the merge **1249 pass / 0 fail** |
| Postmerge | QA ran `qa-postmerge.sh 2ae725c9… 5a79222d… --qa-tree 49456f2b… --floor 1249`: **PASS**. The tree matches, pins are 5/5, green is 1249/0 and smoke is 0 failed. One warning: main moved by `26ee6d43` (the docs-only QA r1 review). `docs/qa/step-art2b1-record-review.md`. |
| Tests | 1244 + N=5 (the shipped test `tests/tools/art2b1-terrains.test.ts`, 5 tests, sha256 `a8c56853b3a1e00ebe5e7684984b3cd288f63d5269b50b025e8aa4a9b8499d00`, 106 lines, verbatim from the kit) = **1249 pass / 0 fail**. The floor after this merge is **1249**. `tests/tools/art2-pack.test.ts` stays 6 tests and changes on exactly the guide's 7 lines (sha256 `f7888238495d8bd15744f38ef585800b49084d57eb8e413035fa83a2506fac42`, 128 lines, verbatim from the kit). `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art2b1.py`: 38/38. `plants-art2.py` unmodified stops at A10 by design (Ruling 9); with the guide's one-liner (A10 and A25 filtered out): 34/34. `plants-art1e.py`: 40/40 (ART1e's 40 anchors still verbatim). `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. `node tools/art-bake/pack.ts` prints four lines (`pack/ground-32.png 512x1056 3636f31b…`, `pack/oak-400-32.png 50x69 43850bb1…`, `pack/oak-417-32.png 46x64 55cce134…`, `pack/house-red-32.png 80x66 08a7b9f6…`) and leaves git status clean; the committed PNGs and `pack-manifest.json` are reproduced byte-equal. Bake at 32 and 48 prints twenty-six lines (crate … farmer). Manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` (unchanged). RECIPES and the bake CLI did not change. Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status d1c275c7..2ae725c9` on the Files-list paths, which is the same product set as against ChatA's base `76fba607`. Line counts are `git diff --numstat` against first parent `d1c275c7` (equal to the counts against `76fba607`), excluding `pack-manifest.json` (generated, not counted) and the pack PNG (count 0). Caps are the guide's Size table. The trial was 194; the landed tree is 197. The limit is 202. `src/` is unchanged. `tools/art-bake/package.json` and the oak and house pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/ground.ts` | M | 55 / 3 | 60, file ≤ 260 | yes. **58**, file **257 / 260** (the trial was 55, file 254) |
| `tools/art-bake/pack.ts` | M | 12 / 7 | 22, file ≤ 126 | yes. **19**, file **124 / 126** (the trial was also 19, file 124) |
| `tests/tools/art2-pack.test.ts` | M | 7 / 7 | 14 (exact) | yes. **14**, on cap (sha256 `f7888238…`, verbatim from the kit; the guide's 7 lines only) |
| `tests/tools/art2b1-terrains.test.ts` | A | 106 / 0 | 106 (exact) | yes. **106**, on cap (sha256 `a8c56853…`, verbatim from the kit) |
| `tools/art-bake/pack/ground-32.png` | M | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated | not counted | yes. 2092 lines; generated, not counted (differs from the trial in `script.sha256` only) |
| **Total counted** | 4 counted files (plus the PNG and the manifest) | 197 | 202 | **197** |

## (c) Key code and git commands

Product at `2ae725c9` versus first parent `d1c275c7` (equal, for these paths, to ChatA's base `76fba607`):

```
git diff --stat d1c275c7 2ae725c9 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff --numstat d1c275c7 2ae725c9 -- . ':!handback/**' ':!docs/**' ':!README.md' ':!tools/art-bake/pack-manifest.json'
git diff d1c275c7 2ae725c9 -- <path>
```

`src/` is unchanged. `tools/art-bake/package.json`, both shipped tests and `pack/ground-32.png` at the code head, the tip and the merge are byte-identical to the trial tree `40842a50`. `pack.ts`, `ground.ts` and `pack-manifest.json` are not. QA's attribution, summarised from `docs/qa/step-art2b1-r1-review.md`, is the drift ruling in (a): accepted after a behaviour check of both trees; **4737 cases, 0 diffs**; `pack/ground-32.png` byte-equal to the trial; tip bake prints 26 lines with the unchanged hash `7ae71cfa`; the manifest differs only in `script.sha256`.

- `tools/art-bake/ground.ts` (edited, 257 lines, **58 / 60**, file **257 / 260**; the trial was 55 counted, 254 lines). Adds `stoneCell`, `rockCell` and `bloomCell` (Ruling 6: per-pixel ports of the kit's `ref/ref-art2b1.py` on ART1e's `h`, `pfbm`, `pv`, `holes` and `band`). `stone` is walkable cobbles with a curb; `rock` is a `wall-block` outcrop with a south face and a cast shadow on grass; `bloom` is a one-mask bed with its own leaf (not `grassCell`). Dispatch is wired into `plainTile` / `edgeTile`. Versus the trial: `cobble` is inlined into `stoneCell`; `rockCell` and `bloomCell` work out their values first and return after. The ART2a water-frame throw carry is applied: the landed text is `art-bake: water frame ${f} of ${frames} (need 2-8 frames, frame 0 to frames - 1)`. The ART1e carry stays: `edgeTile` names the mask; `paintRamps` names the key. Every remaining ART1e plant anchor stays verbatim and occurs once.
- `tools/art-bake/pack.ts` (edited, 124 lines, **19 / 22**, file **124 / 126**; the trial was also 19 counted, 124 lines). Appends stone (offset 425, 47 masks, 1 frame, `floor`), rock (offset 472, 47 masks, 1 frame, `wall-block`) and bloom (offset 519, mask 255, 1 frame, `floor`) after pond; the sheet is 33 rows, 512 × 1056, 8 unused cells transparent. The ART2a `pack.ts` carries are applied: `writePack(dir, pack = buildPack())` writes and prints nothing; the CLI builds the pack once, writes that pack, and prints the four Example lines with one innermost `for`; the house is `spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE))`; the ground file is `` `pack/ground-${PACK_TILE}.png` ``. Versus the trial, the CLI print loop walks `pack.images` by index with `at()`, where the trial walked `pack.rows`; the printed lines are byte-equal. QA's 4737-case ruling, summarised from `docs/qa/step-art2b1-r1-review.md`, is in (a).
- `tests/tools/art2-pack.test.ts` (edited, 128 lines, **14 / 14**, on cap): kit file, verbatim, sha256 `f7888238…`. The guide's 7 lines only: the comment, the sheet pin `3636f31b…`, the size 512 × 1056 / 33 rows, `terrains.slice(0, 3)` for the ART2a three, the 8 unused cells, and `tileProps` length 2 + 47 + 47 + 47 + 47 + 1. The six tests stay; the new terrains are proven in the ART2b1 test.
- `tests/tools/art2b1-terrains.test.ts` (new, 106 lines, **106 / 106**, on cap): kit file, verbatim, sha256 `a8c56853…`. Five tests: stone, rock and bloom match the ref at 32 and 48 px (and a seed changes them); only the paint ramps (`stone` / `petal_pink` on grass, no `fl_*`); rock has a darker south face and a cast shadow on the grass; the pack sheet appends the three terrains after ART2a; and the ART2a carries (`writePack` prints nothing, the ground file follows `PACK_TILE`, the frame throw names the range).
- `tools/art-bake/pack/ground-32.png` (edited, binary, count 0; same bytes as the trial). Written by `pack.ts` via `png.ts`. RGBA sha `3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89`. The oak and house pack PNGs are unchanged (RGBA shas `43850bb1…`, `55cce134…`, `08a7b9f6…`).
- `tools/art-bake/pack-manifest.json` (edited, 2092 lines, generated, not counted). Differs from the trial in `script.sha256` only (`6114a6db…` vs `6da7fa47…`), which is the hash of `pack.ts`.
- `tools/art-bake/package.json` is unchanged (7 lines, blob `610c4b65…`, same bytes as the trial and as ART2a).

Hand-back at the merge: `handback/step-art2b1-terrains/r1/HANDBACK.md` (134 lines, sha256 `f9f3e6d252aecf0dc38b84661e22fbbf46540f1b23594316677d2d698f1d1dfa`, blob `8b1d7e5cfbae7766e405f460db1e5b5bbbb455bd`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions, and Next step.

## (d) What went wrong, in order, and the fix

1. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in `tools/art-bake/pack.ts` or `tools/art-bake/ground.ts`, as listed in (c). `package.json`, both shipped tests and `pack/ground-32.png` match the trial. `pack-manifest.json` follows `pack.ts`'s sha. The landed count is 197 rather than the trial's 194, under the 202 limit. Each file is within its cap. QA's attribution, summarised from `docs/qa/step-art2b1-r1-review.md`, is the drift ruling in (a): 4737 cases with 0 diffs; the pack PNG byte-equal; tip bake prints 26 lines with the unchanged hash `7ae71cfa`. No product change was required. One builder round, no rework.
2. **Counted 197 versus trial 194, accepted.** The extra lines are the `ground.ts` rewrite (257 versus the trial's 254, counted 58 versus 55, under cap 60). `pack.ts` stays 124 lines, counted 19. It is under the limit.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the drift ruling summarised in (a), in `docs/qa/step-art2b1-r1-review.md`, including the 4737-case equivalence check (0 diffs) and a byte-equal pack PNG; tip bake prints 26 lines with the unchanged hash `7ae71cfa`.
- `edgeTile` for stone and rock ignores `f` and `frames` (carried from the kit review). A later step that touches `edgeTile` could throw when `f ≠ 0` on kinds that are not pond.
- In `ground.ts`, `stoneCell` works out the cobble for every pixel, even mortar and grass ones, and `rockCell` calls `grassCell` for every pixel, even rock ones. This only affects bake time in Node, not the app or phones, and the pixels don't change (summarised from the same review).
- Held for the CEO's eye pass at the idle gate after ART2b3: bloom beds end in hard rectangles (1 mask); the stone curb and the rock's cast shadow are faint at 1×.
- The earlier ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `2ae725c9` (or at `26ee6d43`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1249 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py    # 38/38
python3 handoff/steps/tests/step-art2-pack/plants-art2.py            # stops at A10 by design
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
cd handoff/steps/tests/step-art2b1-terrains && sha256sum -c SHA256SUMS
git diff --numstat d1c275c7 2ae725c9 -- . ':!handback/**' ':!docs/**' ':!README.md' ':!tools/art-bake/pack-manifest.json'
# 180 + 17 = 197 counted (ground.ts 58, pack.ts 19, art2-pack.test.ts 14, art2b1-terrains.test.ts 106); PNG counts 0; manifest excluded
node tools/art-bake/pack.ts
# four lines (ground, oak-400, oak-417, house-red); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty-six lines (crate … farmer); manifest hash 7ae71cfa… (unchanged)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `a8c56853b3a1e00ebe5e7684984b3cd288f63d5269b50b025e8aa4a9b8499d00` and `f7888238495d8bd15744f38ef585800b49084d57eb8e413035fa83a2506fac42`.

## QA non-blockers carried forward

QA's ART2b1 review (`docs/qa/step-art2b1-r1-review.md`) carries three notes, not must-fixes:

1. `edgeTile` for stone and rock ignores `f` and `frames` (already noted in the kit review). A later step that touches it could throw when `f ≠ 0` on kinds that are not pond.
2. `stoneCell` computes cobble per pixel (including mortar and grass) and `rockCell` calls `grassCell` per pixel (including rock). Bake time in Node only; the pixels don't change.
3. Held for the CEO's eye pass at the idle gate after ART2b3: bloom beds end in hard rectangles (1 mask); the stone curb and the rock's cast shadow are faint at 1×.

The ART2a water-frame throw carry, and the three minor `pack.ts` notes (writePack printed the asset lines; the house tuple; the ground file spelt out instead of `PACK_TILE`), were applied in this step (Ruling 8) and are closed here.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** stone, rock and bloom on the pack's ground tileset (six terrains; sheet layout v1, 33 rows, 512 × 1056), the regenerated `pack-manifest.json`, the ART2a test's 7 ruled lines, and the new shipped test. The ART2a carries on the water-frame throw and on `pack.ts` are closed. The bake CLI, RECIPES and the bake manifest hash are unchanged. The earlier art-step carries stay open.

**To ART2b2:** a body + garment layer recipe, bake-side only, with the idles (front, back, side) of the 5 humanoids (Knight, Archer, Cleric, Villager, Merchant) and a 32 px black-fill silhouette sheet. Then ART2b3 (a quadruped rig and the Wolf's idle), the gate (the 6 idles and the silhouette sheet to the CEO's eye pass via CoS; the look notes in (e) go with that pass), and ART2b4 (walks). Product at `2ae725c9`; current main `26ee6d43` is that merge plus the r1 QA review doc. F3 still copies the pack into the demo project and fixtures; the editor brush that writes masks stays in F3b.

## Blob check

Each file must have exactly this git blob id at `2ae725c9`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/ground.ts` | `6e97c691df4c665c6ddd8777f38045d102083c2b` | 257 |
| `tools/art-bake/pack.ts` | `0a0472e2dd43a22c7c6b5cde4ff7aab52da73219` | 124 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tests/tools/art2-pack.test.ts` | `290e072cc2a5db9e421bc969a31d043491029436` | 128 |
| `tests/tools/art2b1-terrains.test.ts` | `361364a3224e7fe6f5d69961212312bb9b6d455c` | 106 |
| `tools/art-bake/pack-manifest.json` | `e2e20d9547d29ffacde11c5dafdd076bfa4c58ec` | 2092 |
| `tools/art-bake/pack/ground-32.png` | `84d2e6275ceabe85e1bd51e723b959032b0f3231` | binary |
| `tools/art-bake/pack/oak-400-32.png` | `b68132be341945088e8be8d38b16fb477954bbb1` | binary (unchanged) |
| `tools/art-bake/pack/oak-417-32.png` | `133c7783ab12b61169851d5389bfda2c3b0c3f0f` | binary (unchanged) |
| `tools/art-bake/pack/house-red-32.png` | `ed9543ab1bd16ecd6898357bc4f3eb7346858622` | binary (unchanged) |

## Appendix: full code as merged (step ART2b1, PR #130)

### `tools/art-bake/pack.ts` (edited)

```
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
  if (t.name === "stone" || t.name === "rock") return edgeTile(t.name, mask, PACK_TILE);
  if (t.name === "bloom") return plainTile("bloom", PACK_TILE);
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
    fill(cells, tileProps, clips, { name: "stone", logic: "floor", variants: ["stone"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "rock", logic: "wall-block", variants: ["rock"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "bloom", logic: "floor", variants: ["bloom"], masks: [255], frames: 1 }),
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
  const file = `pack/ground-${PACK_TILE}.png`;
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
  const red = spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE));
  images.push(oak400.image, oak417.image, red.image);
  rows.push(oak400.row, oak417.row, red.row);
  return { images, rows };
}
export function packManifest(rows: readonly Row[], pngs: readonly Buffer[]): string {
  const assets = rows.map((row, i) => ({ ...row, pngSha256: sha(at(pngs, i)), bytes: at(pngs, i).length }));
  const sha256 = sha(readFileSync(fileURLToPath(import.meta.url)));
  return `${JSON.stringify({ pack: "B r6b", tile: PACK_TILE, layout: "v1: terrain, variant, mask, frame", script: { file: "tools/art-bake/pack.ts", sha256 }, assets }, null, 1)}\n`;
}
export function writePack(dir: string, pack: Pack = buildPack()): string {
  const { images, rows } = pack;
  const pngs: Buffer[] = [];
  mkdirSync(join(dir, "pack"), { recursive: true });
  for (let i = 0; i < images.length; i++) {
    const image = at(images, i);
    const png = encodePng(image.w, image.h, image.rgba);
    pngs.push(png);
    writeFileSync(join(dir, image.file), png);
  }
  const text = packManifest(rows, pngs);
  writeFileSync(join(dir, "pack-manifest.json"), text);
  return text;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  const pack = buildPack();
  writePack(arg === undefined ? fileURLToPath(new URL(".", import.meta.url)) : arg, pack);
  for (let i = 0; i < pack.images.length; i++) console.log(`${at(pack.images, i).file} ${at(pack.images, i).w}x${at(pack.images, i).h} ${at(pack.rows, i).rgbaSha256}`);
}
```

### `tools/art-bake/ground.ts` (edited)

```
import { at, band, clamp, hash2, sstep } from "./blocks.ts";
import { PALETTE, stepOf } from "./palette.ts";
import type { Tile } from "./sprite.ts";
import { FLOWER, FLOWER_LEG } from "./stamps-flower.ts";
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank" | "bloom";
export type EdgeKind = "path" | "pond" | "stone" | "rock";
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
function stoneCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const row = Math.floor(Y / 8);
  const sx = X + mod(row, 2) * 4;
  const col = Math.floor(sx / 8);
  const ex = Math.abs(sx - col * 8 - 4);
  const ey = Math.abs(Y - row * 8 - 4);
  const sz = 3 + 0.6 * h(c, mod(col, 4), mod(row, 4), 51);
  const mortar = ex > sz || ey > sz || (ex + ey > sz * 1.6);
  const lit = (8 - (sx - col * 8) - (Y - row * 8)) / 8;
  const L = 0.56 + 0.22 * (h(c, mod(col, 4), mod(row, 4), 50) - 0.5) + 0.12 * lit + 0.1 * (pfbm(X, Y, 16, 53, 2) - 0.5) + 0.1 * (h(c, x, y, 52) - 0.5) - (ex + ey > sz * 1.6 - 1.2 && lit < 0 ? 0.16 : 0);
  const cobble: readonly [string, number] = ["stone", mortar ? band(0.2 + 0.16 * (h(c, x, y, 54) - 0.5), 6) : band(L, 6)];
  const sd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 55) - 0.5) * 0.04;
  if (sd < -0.06) return cobble;
  if (sd < 0) return ["stone", band(0.34 + 0.12 * (h(c, x, y, 56) - 0.5), 6)];
  return grassCell(c, x, y);
}
function rockCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const g = grassCell(c, x, y);
  const n0 = pfbm(X, Y, 8, 61, 3);
  const jit = (pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12;
  const rd = -holes(mask, u, v) + jit;
  if (rd >= 0) {
    if (-holes(mask, u - 0.08, v - 0.1) < 0 && g[0] === "grass") return [g[0], Math.max(g[1] - 2, 0)];
    return g;
  }
  const face = -holes(mask, u, v + 0.16) + jit >= 0;
  const fL = 0.3 + 0.1 * (h(c, x, Math.floor(Y / 3), 65) - 0.5) - 0.1 * (h(c, x, 0, 66) > 0.6 ? 1 : 0) + 0.12 * (n0 - 0.5);
  const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03;
  const tL = 0.56 + 0.3 * (n0 - 0.5) + 3 * (n0 - pfbm(X + 1, Y + 1, 8, 61, 3)) + 0.08 * (h(c, x, y, 63) - 0.5) - (crack ? 0.28 : 0) - (rd > -0.06 ? 0.2 : 0);
  if (face) return ["stone", band(fL, 6)];
  return ["stone", band(tL, 6)];
}
function bloomCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const bi = mod(Math.floor(X / 4), 8);
  const bj = mod(Math.floor(Y / 4), 8);
  const dx = Math.floor(X) - Math.floor(X / 4) * 4 - 1 - Math.floor(h(c, bi, bj, 72) * 2);
  const dy = Math.floor(Y) - Math.floor(Y / 4) * 4 - 1 - Math.floor(h(c, bi, bj, 73) * 2);
  const on = h(c, bi, bj, 71) > 0.1 + 0.7 * pfbm(bi * 4 + 2, bj * 4 + 2, 16, 74, 2) - 0.25 && dx >= 0 && dx <= 1;
  const petal = on && dy >= 0 && dy <= 1;
  const leaf = 0.36 + 0.2 * (pfbm(X, Y, 16, 3, 3) - 0.5) + 0.14 * (h(c, x, y, 5) - 0.5) - (on && dy === 2 ? 0.12 : 0);
  if (petal) return ["petal_pink", 2 - dx - dy];
  return ["grass", band(leaf, 8)];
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
    throw new Error(`art-bake: water frame ${f} of ${frames} (need 2-8 frames, frame 0 to frames - 1)`);
  }
  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask), frames);
  if (kind === "stone") return draw(T, seed, (c, x, y, u, v) => stoneCell(c, x, y, u, v, mask));
  if (kind === "rock") return draw(T, seed, (c, x, y, u, v) => rockCell(c, x, y, u, v, mask));
  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f), frames);
}
export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
  if (kind === "path") return edgeTile("path", 255, T, 0, seed);
  if (kind === "pond") return edgeTile("pond", 255, T, f, seed);
  if (kind === "bank") return draw(T, seed, (c, x, y) => ["bank", band(bankL(c, x, y, 9), 5)]);
  if (kind === "bloom") return draw(T, seed, (c, x, y) => bloomCell(c, x, y));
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

### `tests/tools/art2-pack.test.ts` (edited)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { at } from "../../tools/art-bake/blocks.ts";
import { BIT, BLOB47, edgeTile, paintRamps, tileRgba } from "../../tools/art-bake/ground.ts";
import { buildPack, COLUMNS, groundSheet, packManifest, PACK_TILE, WATER_FRAMES, WATER_MS, type SpriteRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j); the sheet from ART2b1's ref-art2b1.py.
const PIN = {
  sheet: "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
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
  assert.deepEqual([image.w, image.h, row.grid, row.tile], [512, 1056, { columns: 16, rows: 33 }, { w: 32, h: 32 }]);
  assert.equal(row.rgbaSha256, PIN.sheet);
  assert.equal(sha(image.rgba), PIN.sheet);
  assert.deepEqual(row.terrains.slice(0, 3).map((t) => [t.name, t.logic, t.offset, t.variants, t.masks.length, t.frames]), [["grass", "floor", 0, ["grass", "flowers"], 1, 1], ["path", "path", 2, ["path"], 47, 1], ["pond", "water", 49, ["pond"], 47, 8]]);
  assert.deepEqual(at(row.terrains, 1).masks, BLOB47);
  const unused: number[] = [];
  for (let y = 32 * 32; y < 1056; y++) unused.push(...image.rgba.subarray((y * 512 + 8 * 32) * 4, (y + 1) * 512 * 4));
  assert.deepEqual([unused.length, unused.some((v) => v !== 0)], [8 * 32 * 32 * 4, false], "the 8 unused cells are transparent");
});

test("only frame 0 of each cell is paintable: tileProps carry logic, and each pond cell's anim names its 8-frame clip", () => {
  const { row } = groundSheet();
  const keys = Object.keys(row.tileProps).map(Number);
  assert.equal(keys.length, 2 + 47 + 47 + 47 + 47 + 1);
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

### `tests/tools/art2b1-terrains.test.ts` (new)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
import { buildPack, groundSheet, writePack } from "../../tools/art-bake/pack.ts";

// From the kit's ref/ref-art2b1.py: stone, rock and bloom from the paint ramps with ART1e's noise and edges, RGBA sha256.
const PINS = {
  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "5e9bc3be319fd7d8391a3eaa8907d784c9b6a59462f91acf93daab42fcac1bf0", bloom: "ffbd491a4362efa98a70b7b81d55b8b9db1db17722e131ec9931d8beb05f41f1", rock0: "5b27de41eeabb771dee475a59e2e8f20c3430bfc80030a81082c90c4c00fe3ef", bloomSeed1: "8267f636d71d81995af4a3952356bb75b1721270bf2b5e89acf894db3b6ee51c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "d6b007c03697d11ee8ec436a12e4c4555a5f3703de4229ea6033afd6d9393073", bloom: "9d826a46c733c918593049d52fd703eabaca874b88dadfbe38219767fd6a8efa", rock0: "064231353f1019ecbe713d0167831aa8c998a6e839d7cc5bd9d94fe1fff66c0d", bloomSeed1: "b1ff7ddc5cb98793eaf7292d23c89df2821894bad37c8d0877f8f10f8fd5f1cd", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
} as const;
const ART2A_ROWS = "e7408d70e555220d5403b1c659f21db192cdd379f8c17a8ab71799a7c9cc64e2";
const TILES = [32, 48] as const;
const sha = (arts: readonly TileArt[]): string => {
  const h = createHash("sha256");
  for (const art of arts) h.update(tileRgba(art));
  return h.digest("hex");
};
const mats = (arts: readonly TileArt[]): string[] => [...new Set(arts.flatMap((a) => a.mat))].sort();

test("stone and rock (47 masks each) and the bloom bed match the ref at 32 and 48 px, and a seed changes them", () => {
  for (const tile of TILES) {
    const pin = PINS[tile];
    assert.equal(sha(BLOB47.map((mask) => edgeTile("stone", mask, tile))), pin.stone47, `stone ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("rock", mask, tile))), pin.rock47, `rock ${tile}`);
    assert.equal(sha([plainTile("bloom", tile)]), pin.bloom, `bloom ${tile}`);
    assert.equal(sha([edgeTile("rock", 0, tile)]), pin.rock0, `rock mask 0 ${tile}`);
    assert.equal(sha([plainTile("bloom", tile, 0, 1)]), pin.bloomSeed1, `bloom seed 1 ${tile}`);
    assert.equal(sha([edgeTile("stone", 255, tile, 0, 1)]), pin.stoneSeed1, `stone seed 1 ${tile}`);
  }
});

test("only paint ramps: stone and rock draw stone on grass, bloom draws petal_pink on grass, no fl_* ramp", () => {
  for (const tile of TILES) {
    const lawn = mats(Array.from({ length: 8 }, (_v, seed) => plainTile("grass", tile, 0, seed)));
    for (const kind of ["stone", "rock"] as const) {
      const used = mats(BLOB47.map((mask) => edgeTile(kind, mask, tile)));
      assert.deepEqual(used.filter((m) => m !== "stone" && !lawn.includes(m)), [], kind);
      assert.ok(used.includes("stone") && used.includes("grass"), kind);
    }
    assert.ok(edgeTile("stone", 255, tile).mat.every((m) => m === "stone"));
    assert.ok(edgeTile("rock", 255, tile).mat.every((m) => m === "stone"));
    assert.deepEqual(mats([plainTile("bloom", tile), plainTile("bloom", tile, 0, 1)]), ["grass", "petal_pink"]);
  }
});

test("rock reads as height: a darker south face under the top, and a cast shadow on the grass to the south-east", () => {
  const top = edgeTile("rock", 255, 32);
  const lone = edgeTile("rock", 0, 32);
  const mean = (art: TileArt, rows: readonly number[]): number => {
    const steps = rows.flatMap((y) => Array.from({ length: 12 }, (_v, i) => at(art.step, y * 32 + 10 + i)));
    return steps.reduce((a, b) => a + b, 0) / steps.length;
  };
  assert.ok(mean(lone, [24, 25]) < mean(top, [24, 25]) - 0.8, "south face darker than the top");
  assert.ok(lone.mat.slice(0, 32).every((m) => m !== "stone"), "row 0 of a lone rock is grass");
  const grass = plainTile("grass", 32);
  const shaded = Array.from({ length: 1024 }, (_v, i) => i).filter((i) => at(lone.mat, i) === "grass" && at(lone.step, i) < at(grass.step, i));
  assert.ok(shaded.length > 40, `${shaded.length} shaded grass px`);
  assert.deepEqual(shaded.filter((i) => i % 32 < 16 && Math.floor(i / 32) < 16), [], "no shadow to the north-west");
});

test("the pack sheet appends stone, rock and bloom after ART2a's 425 cells: offsets, logic and the brush's frame-0 index", () => {
  const { image, row } = groundSheet();
  assert.deepEqual(row.terrains.map((t) => [t.name, t.logic, t.offset, t.variants.length, t.masks.length, t.frames]), [["grass", "floor", 0, 2, 1, 1], ["path", "path", 2, 1, 47, 1], ["pond", "water", 49, 1, 47, 8], ["stone", "floor", 425, 1, 47, 1], ["rock", "wall-block", 472, 1, 47, 1], ["bloom", "floor", 519, 1, 1, 1]]);
  assert.equal(createHash("sha256").update(image.rgba.subarray(0, 26 * 32 * 512 * 4)).digest("hex"), ART2A_ROWS, "ART2a's cells 0-415 keep their pixels");
  const brush: number[] = [];
  for (const t of row.terrains) {
    for (let v = 0; v < t.variants.length; v++) {
      for (let m = 0; m < t.masks.length; m++) brush.push(t.offset + (v * t.masks.length + m) * t.frames);
    }
  }
  assert.deepEqual(Object.keys(row.tileProps).map(Number), brush);
  assert.deepEqual([row.tileProps["425"], row.tileProps["472"], row.tileProps["519"]], [{ logic: "floor" }, { logic: "wall-block" }, { logic: "floor" }]);
  assert.equal(row.clips.length, 47);
  const cell = (n: number): string => {
    const h = createHash("sha256");
    for (let y = 0; y < 32; y++) h.update(image.rgba.subarray(((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32) * 4, ((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32 + 32) * 4));
    return h.digest("hex");
  };
  assert.equal(cell(425 + 46), sha([edgeTile("stone", 255, 32)]));
  assert.equal(cell(472), sha([edgeTile("rock", 0, 32)]));
  assert.equal(cell(519), sha([plainTile("bloom", 32)]));
});

test("ART2a carries: writePack prints nothing, the ground file follows PACK_TILE, and the frame throw names the range", () => {
  const dir = mkdtempSync(join(tmpdir(), "art2b1-"));
  const log = console.log;
  const lines: unknown[] = [];
  console.log = (...args: unknown[]) => lines.push(args);
  try {
    const pack = buildPack();
    const text = writePack(dir, pack);
    assert.equal(text, readFileSync(join(dir, "pack-manifest.json"), "utf8"));
  } finally {
    console.log = log;
    rmSync(dir, { recursive: true });
  }
  assert.deepEqual(lines, []);
  assert.equal(groundSheet().row.file, "pack/ground-32.png");
  assert.throws(() => edgeTile("pond", 255, 32, 8, 0, 8), /^Error: art-bake: water frame 8 of 8 \(need 2-8 frames, frame 0 to frames - 1\)$/);
  assert.throws(() => edgeTile("rock", 3, 32), /^Error: art-bake: edge mask 3 is not a BLOB47 mask$/);
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2092 lines, git blob `e2e20d9547d29ffacde11c5dafdd076bfa4c58ec` at `2ae725c9`; regenerate with `node tools/art-bake/pack.ts`.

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

### Pack PNGs

- `tools/art-bake/pack/ground-32.png` (edited, binary): git blob `84d2e6275ceabe85e1bd51e723b959032b0f3231`, sha256 `ce5672570095de2200552576acb8a8816f14f7c3984bd4ad043f92d21da947ba`; RGBA sha `3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89`.
- `tools/art-bake/pack/oak-400-32.png` (unchanged): git blob `b68132be341945088e8be8d38b16fb477954bbb1`.
- `tools/art-bake/pack/oak-417-32.png` (unchanged): git blob `133c7783ab12b61169851d5389bfda2c3b0c3f0f`.
- `tools/art-bake/pack/house-red-32.png` (unchanged): git blob `ed9543ab1bd16ecd6898357bc4f3eb7346858622`.
