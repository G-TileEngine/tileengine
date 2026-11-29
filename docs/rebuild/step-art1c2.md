# step-art1c2: the B r3 leaf and tuft grids, the area fill, and the oak and fence recipes

The rebuild record for ART1c2 (step-art1c2-oak-fence). Part 2 of 2 of the maker overhaul plan's ART1c (`docs/maker/ux/maker-overhaul-plan.md` L77, order L87, recipe port L152–L156, as the r2 guide on the go-line base `9075a020` cites them; QA's split ruling `docs/qa/step-art1c-kit-review.md`). Counted **241** lines (the trial was 242; the limit is 252).

This step adds the B r3 LEAF and TUFT grids byte for byte, `linspace` and the area fill, and ports the oak (tree5) and the fence pixel for pixel at 32 and 48 px with their `k` and contact-shadow shapes, around the bush in `RECIPES`. The manifest hash lands on its final ART1c values. No app, maker, play, format or `map.tile` change. Shadow shapes are y-down from the foot, per DSK ruling `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`.

Guide: `docs/maker/steps/step-art1c2-oak-fence.md` r2 (sha256 `6c842c1c3ae78ba6bf9e7fd3682b560cc3a7df6e1b46adce0b1d2e686d777050`, 155 lines, blob `ddb8ea209d13aca1d7e791dc1caa40ccd9239345`), already on the go-line base.

Kit: `handoff/steps/tests/step-art1c2-oak-fence/` (13 files; `SHA256SUMS` sha256 `8ee4a4971d16c896dac41e8b450f28fa62e299451a0c2c975bc9d267ce1ee0df`, 12 lines, blob `e18723808d656b7b019e2621ddf96ee2417aa2e3`; the shipped test, `plants-art1c2.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `9075a0201a257a90b0bc2b74baa841e629f3a1ad` (28 Nov 19:57:53, tree `dc5f6a2225ca792071a2cbc5952f795b6fead40e`). The ART1c2 go-line base: the r2 guide and QA's r2 kit review, docs only on `c8911db4` (the ART1c1 merge `a47dcb18` plus QA's ART1c1 review). Product (`tests/`, `tools/`, `src/`) matches `c8911db4` |
| Trial | EA re-trialled the step on `c8911db47178a1c01a0ab8952d8dd19ee255f7f5`, after the `b510333b` + `8d8335ef` basis was void (see `docs/rebuild/step-art1c1.md` (d) 4). Trial commit `9f6935c59a705711f706629c0d7b33aaf6a60b8d` (the commit is not on `main`; the tree is present), tree `8eca5603f319460b5c3593e6f539425b634b4eeb`, parent `c8911db4`. Counted 242/252 (+236/−6), green 1223/0, plants 24/24, 34/34, 38/38, 18/18 and 25/25 (QA's r2 kit review `docs/qa/step-art1c2-r2-kit-review.md`). Product (`tests/`, `tools/`, `src/`) at `9075a020` is identical to `c8911db4`, so the same 9 product files apply on the go-line base |
| Paste | `6791fd0976f53f1c93b2559f2d71b6bda23dd3a276fd4fa688e23499b904b5b0`, 11 lines. Base in the paste is `c8911db4`. The send-ready copy (sha256 `4144af982a73c2cec2171b166b18d9f8be934940e9d502550ed8d559167ec228`, 12 lines) differs only by one CoS note after the Base line, that main had since moved, by docs only, to `9075a020`, and to branch from that sha |
| Guide | `docs/maker/steps/step-art1c2-oak-fence.md` r2, sha256 `6c842c1c…`, 155 lines, already on the base |
| Kit | `handoff/steps/tests/step-art1c2-oak-fence/`, 13 files, `SHA256SUMS` sha256 `8ee4a497…`, already on the base (byte-identical; not re-pushed with the r2 guide). `plants-art1c2.py` sha256 `87fa3d87d14c9650ed80b0d9c65e123f3eedcdcb8b1d7964aecac9c70554f0a8`, 47 lines, blob `f45068159a19616bc3635e51fdb7c8265d6c55fa`, 24 plants |
| Kit reviews | `docs/qa/step-art1c2-r2-kit-review.md`, sha256 `3de4eeae5817fe38804ebc64a0e3003e8821676e090e1b6c42cfc9bd66f3da05`, 22 lines, blob `ac6acbc203a9770f631f2d8c07c347ee11fcbc68`, OK TO SEND for the r2 re-trial on `c8911db4` (tree `8eca5603`). Already on `9075a020` |
| Branch r1 | `step/step-art1c2-oak-fence-r1-chatA` from `9075a020`. Code head `87491177a2ccef2f18ae0f620d3035ba56eaf108` (28 Nov 20:33:47, tree `e081925fb4924df8006ea34714511ed5472cc988`), tip `f95deda74c6a4fa574d452c32773f666d7d45ee6` (20:34:49, tree `cf1e6239b8eeb7196e0334a025aaa2cff1edfb0e`, hand-back only). Counted **241** lines (trial 242, under the 252 limit). One builder round, no rework. PR **#124**. `src/`, `tests/`, `stamps.ts` and `bake.ts` are byte-identical to the trial tree `8eca5603`; four tools files are not (`blocks.ts`, `sprite.ts`, `recipes/fence.ts`, `recipes/oak.ts`). QA's rulings on that drift, quoted from `docs/qa/step-art1c2-review.md`: **blocks.ts and sprite.ts: acceptable.** linspace and area are byte-identical bodies placed in a different spot, plus a renamed unused parameter (`_v`). **fence.ts: acceptable.** `0.2 * (ny > 0.9 ? 1 : 0)` and `(ny > 0.9 ? 0.2 : 0)` give the same double in both branches. Otherwise only blank lines changed. **oak.ts: acceptable.** The order of draws from defaultRng(seed) is unchanged: area makes no draws; two random() per cell for every cell, kept or not, because the `> 1.0 continue` comes after both draws; then integers() before random() per clump, because JS evaluates arguments left to right. The tufts loop and shadow are identical. `w`/`h` became `bw`/`bh`, the inlined predicates compute the same values, and `at(ys, j)` is the throwing read. Some reorderings are exact, because IEEE addition is commutative: `-tw + ox` becoming `ox - tw`, and `-(…) + oy` becoming `oy - (…)`. `x ** 2` becoming `x * x` is exact in V8. Pins hold at 32 and 48 and for seeds 400 and 417. Review: `docs/qa/step-art1c2-review.md`, sha256 `5471c7837e44c437973fc0869f784518ea14f97fb1e550343a9a1f4c5db16db5`, 26 lines, blob `534e9601c96d7f66f208ca43f15ba561aa7ab423`, OK TO OPEN PR (and then OK TO MERGE) onto `014df275` with `--expect-tree 153f0b39` |
| Merge first parent | `014df2755053de46444412325149341707e37494` (28 Nov 20:02:37, tree `de21e2746fdeb9b10ae6b31bdd62f6521935b0e2`). Docs only on the go-line base `9075a020`: the ART1c1 rebuild record and README row 43. Product (`tests/`, `tools/`, `src/`) is identical to the go-line base |
| Merge | PR #124, merge commit `694ace93631eada65319878d3fa092bbe8eea020`, 29 Nov 20:47:50. Tree `153f0b39963ada553236184f3f4a06f3fcaf2b3c` (the tree CoS and QA expected; `git merge-tree` of `014df275` and the tip). First parent `014df275`, second parent `f95deda7`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #124: Step ART1c2 r1: The oak and the fence`. `merge-pr.sh --expect-tree 153f0b39`: npm test on the merge **1223 pass / 0 fail** |
| After the merge | `b5128eb77a1edbf6f9ca1efcbf1996fb104a600a` (29 Nov 20:48:44, tree `5be9573f99da40503c04ead79b80b53c5ae90ffb`) adds only `docs/qa/step-art1c2-review.md` (sha256 `5471c783…`). `09739e95861ea6ac4706b6603866562cac601c23` (20:49:32, tree `5c673588e2db071cd73c7faf9beb6366481e23e0`) is the F3c Sunny pass: plan r8 sha256 `cc199394e310c988e12cc12569f4a37559e974894a39b12d9f146f733e8f4370` (463 lines), roadmap r15j sha256 `d37831a659ea0b8dbdd2d39188c66dfce9236778f4a944016dfe6f2e3bba12a1` (323 lines), and QA's F3c docs reviews `f81e6fd6…` and `02856e39…`. Product trees of `tests/`, `tools/` and `src/` on both commits are identical to `694ace93`. Current main, and the base for this record's push, is `09739e95` |
| Postmerge | PASS (QA, 29 Nov). Merge `694ace93` tree `153f0b39` (the tree CoS and QA expected), parent 2 = tip `f95deda7`, noreply author and committer, src/tests/tools diff merge-base..tip == parent1..merge, pins 5/5 unchanged, green 1223 pass / 0 fail (floor 1223), smoke 0 failed. QA also confirmed that the two docs-only commits `b5128eb7` and `09739e95` carry exactly `5471c783`, `f81e6fd6`, `02856e39`, `cc199394` and `d37831a6` |
| Tests | 1220 + N=3 (the shipped test `tests/tools/art1c2-oak-fence.test.ts`, 3 tests, sha256 `0fc48fba1cb0e87910c8af5a822f2e06aa05c7c76140f30ae82c61b48c347478`, 44 lines, verbatim from the kit) = **1223 pass / 0 fail**. The floor after this merge is **1223**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Bake hashes (from the shipped test and the hand-back port check): oak-32 `845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8`, oak-48 `700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88`, fence-32 `7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41`, fence-48 `91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb`, manifest `[32, 48]` `9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5` (the default-tiles `[32]` re-pin is `5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab`). bush-32 and bush-48 are unchanged. Builder smoke was not run (no UI or export file changed). QA postmerge: smoke 0 failed |

## (b) Files

From `git diff --name-status 014df275..694ace93 -- <the 9 Files paths>`, which is the same product set as against the go-line base `9075a020`. Line counts are `git diff --numstat` against first parent `014df275`. Caps are the guide's Files table (L63–L72). The trial was 242 (+236/−6); the landed tree is 241 (+235/−6). The limit is 252. `src/` is unchanged.

| `tools/art-bake/stamps.ts` | M | 92 / 0 | 92 | yes. **92**, on cap |
| `tools/art-bake/blocks.ts` | M | 4 / 0 | 5 | yes. **4**, under cap |
| `tools/art-bake/sprite.ts` | M | 8 / 0 | 10 | yes. **8**, under cap |
| `tools/art-bake/recipes/oak.ts` | A | 60 / 0 | 62 | yes. **60**, under cap |
| `tools/art-bake/recipes/fence.ts` | A | 19 / 0 | 24 | yes. **19**, under cap |
| `tools/art-bake/bake.ts` | M | 3 / 1 | 5 | yes. **4**, under cap |
| `tests/tools/art1b2-barrel-shadows.test.ts` | M | 4 / 4 | 8 | yes. **8**, on cap |
| `tests/tools/art1c1-stamps-bush.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/art1c2-oak-fence.test.ts` | A | 44 / 0 | 44 | yes. **44**, on cap (sha256 `0fc48fba1cb0e87910c8af5a822f2e06aa05c7c76140f30ae82c61b48c347478`, verbatim) |
| **Total** | 9 files | 235 / 6 | 252 | **241** |

## (c) Key code and git commands

Product at `694ace93` versus first parent `014df275` (and versus the go-line base `9075a020`, whose product trees match that first parent):

```
git diff --stat 014df275 694ace93 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff 014df275 694ace93 -- <path>
```

`src/` is unchanged. `tests/` at the code head, the tip and the merge is byte-identical to the trial tree `8eca5603`. `tools/art-bake/stamps.ts` and `tools/art-bake/bake.ts` also match the trial. Four tools files do not: `blocks.ts`, `sprite.ts`, `recipes/fence.ts` and `recipes/oak.ts`. QA's attribution, quoted from `docs/qa/step-art1c2-review.md`:

- **blocks.ts and sprite.ts: acceptable.** linspace and area are byte-identical bodies placed in a different spot, plus a renamed unused parameter (`_v`).
- **fence.ts: acceptable.** `0.2 * (ny > 0.9 ? 1 : 0)` and `(ny > 0.9 ? 0.2 : 0)` give the same double in both branches. Otherwise only blank lines changed.
- **oak.ts: acceptable.** The order of draws from defaultRng(seed) is unchanged: area makes no draws; two random() per cell for every cell, kept or not, because the `> 1.0 continue` comes after both draws; then integers() before random() per clump, because JS evaluates arguments left to right. The tufts loop and shadow are identical. `w`/`h` became `bw`/`bh`, the inlined predicates compute the same values, and `at(ys, j)` is the throwing read.
- Some reorderings are exact, because IEEE addition is commutative: `-tw + ox` becoming `ox - tw`, and `-(…) + oy` becoming `oy - (…)`. `x ** 2` becoming `x * x` is exact in V8. Pins hold at 32 and 48 and for seeds 400 and 417.

- `tools/art-bake/stamps.ts` (125 lines, **92 / 92**, on cap; same bytes as the trial). LEAF and TUFT are inserted after `G()`, before the unchanged BUSH grids. Each grid row is its own line. The shipped test pins the JSON sha of `{LEAF, TUFT, BUSH}`.
- `tools/art-bake/blocks.ts` (85 lines, **4 / 5**; the trial was 4 / 5, same body in a different place). Gains `linspace` (numpy's `i * step + start`, last sample `stop`), appended after `lightShift`. Existing bodies, including `at()`, are unchanged. The trial inserted `linspace` before `lightShift`; the unused `Array.from` callback parameter is `_v` here and `_` in the trial.
- `tools/art-bake/sprite.ts` (174 lines, **8 / 10**; the trial was 9 / 10). Gains `area`, appended after `stamp`/`stampAt`. Existing bodies, including `stamp` and `stampAt`, are unchanged. The trial inserted `area` before `stamp`. The `area` body is byte-identical to the trial.
- `tools/art-bake/recipes/oak.ts` (new, 60 lines, **60 / 62**; the trial was 58 / 62). The oak recipe; `SCALE` is 1.08 (the Python's tree scale); shadow numbers are the Python's, y-down, with no negation. One `defaultRng(seed)`: two `random()` calls on every grid cell, including cells that are not kept, then `integers` and `random` per kept clump after the back-to-front sort, then `integers` and `random` per rim tuft. QA's oak.ts ruling is in the list above.
- `tools/art-bake/recipes/fence.ts` (new, 19 lines, **19 / 24**; the trial was 21 / 24). The fence recipe; `SCALE` is 1.0 (the EA's identity value; the Python fence has no scale). QA's fence.ts ruling is in the list above.
- `tools/art-bake/bake.ts` (56 lines, **4 / 5**, same bytes as the trial). `NATURE` is `{ oak, bush, fence }`, with the oak before the bush and the fence after.
- `tests/tools/art1b2-barrel-shadows.test.ts` (48 lines, **8 / 8**, on cap): the four lines the guide quotes (L16, L40, L42, L44), so the ART1b2 test still passes with oak and fence in `RECIPES` and the re-pinned hashes `9d3ced19…` (`[32, 48]`) and `5836215f…` (`[32]`). Same bytes as the trial.
- `tests/tools/art1c1-stamps-bush.test.ts` (74 lines, **2 / 2**, on cap): the one line the guide quotes (L18), so the ART1c1 test still passes with oak and fence in `RECIPES`. Same bytes as the trial.
- `tests/tools/art1c2-oak-fence.test.ts` (new, 44 lines, **44 / 44**, on cap): kit file, verbatim, sha256 `0fc48fba…`. Three tests, including the bake pins oak-32 `845fe974…`, oak-48 `700e66b0…`, fence-32 `7bf1d595…`, fence-48 `91f33f3c…`, the leaf/tuft/linspace/area port check, and the contact-shadow / scale check.

Hand-back at the merge: `handback/step-art1c2-oak-fence/r1/HANDBACK.md` (106 lines, sha256 `b96abdbbc3d66aa34c258d7260e8fa5820409a7a88c53ce9a70312c7a3c5b50e`, blob `0d33a8ff1586f3192f809d9a5aa305a8f2fa933e`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions & deviations, and Next step.

## (d) What went wrong, in order, and the fix

1. **The first ART1c2 trial basis was void (not a builder failure).** The ART1c2 r1 trial sat on the EA's ART1c1 trial, not on the landed ART1c1 code (`docs/rebuild/step-art1c1.md` (d) 4). The EA re-trialled the patch on `c8911db4` (tree `8eca5603`). That r2 kit was QA OK TO SEND, with the r2 guide and QA's r2 kit review pushed as `9075a020`.
2. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in four `tools/art-bake/` files, as listed in (c): `blocks.ts`, `sprite.ts`, `recipes/fence.ts` and `recipes/oak.ts`. `src/`, `tests/`, `stamps.ts` and `bake.ts` match the trial. The landed count is 241 rather than the trial's 242. Each file is within its cap; the total is under 252. QA's attribution, quoted from `docs/qa/step-art1c2-review.md`, is the four rulings in (c) (blocks.ts and sprite.ts acceptable; fence.ts acceptable; oak.ts acceptable; the IEEE / V8 exact reorderings). No product change was required. One builder round, no rework.
3. **Four non-blocking carries (QA: nits, not blocking).** Listed in the non-blockers section below, from `docs/qa/step-art1c2-review.md`. They are still present at this merge. The five ART1c1 carries remain open. No fix was required for the merge.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the four rulings quoted in (c), in `docs/qa/step-art1c2-review.md`.
- A later step's trial that sits on an unpublished predecessor trial is void once that predecessor lands a rewrite. Re-trial on the real merge sha and re-issue the expected tree and the counted lines (already done here: the r2 re-trial on `c8911db4`).
- The nits QA listed (the oak `sc ≠ 1` flare regrouping, the doubled `gx`/`gy` in `area`, `linspace(…, 1)` versus numpy, and the five still-open ART1c1 carries) should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `694ace93` (or at `b5128eb7` or `09739e95`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1223 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py   # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py   # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py   # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art1c2-oak-fence && sha256sum -c SHA256SUMS
git diff --numstat 014df275 694ace93 -- . ':!handback/**' ':!docs/**' ':!README.md'
# 235 / 6 = 241, 9 files, each within its cap
node tools/art-bake/bake.ts /tmp/b 32 48
# oak-32 845fe974…, oak-48 700e66b0…, fence-32 7bf1d595…, fence-48 91f33f3c…, manifest hash 9d3ced19…
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `0fc48fba1cb0e87910c8af5a822f2e06aa05c7c76140f30ae82c61b48c347478`.

## QA non-blockers carried forward

Carried over from `docs/qa/step-art1c2-review.md`, still present at this merge. Nits, not blocking; fix on the next touch of these files:

1. oak.ts root flares: `ox + sd*tw - a*sc` regroups the trial's `sd*tw - a*sc + ox`. That can differ by one ulp when sc ≠ 1. Pins and the Python ref are sc = 1 only, so nothing catches it. If a later step uses sc, pin one sc ≠ 1 oak against the Python.
2. oak.ts area(): gx and gy are computed twice per pixel, once in the predicate and once in the shade. This is offline bake time only.
3. From the r2 kit review: linspace(…, 1) returns [stop] where numpy returns [start]. Unused at num = 1.
4. The five ART1c1 carries are still open (`docs/qa/step-art1c1-review.md`).

**Closed here:** the B r3 LEAF and TUFT grids byte for byte; `linspace` and the area fill; the oak and the fence pixel for pixel at 32 and 48 px (oak-32 `845fe974…`, oak-48 `700e66b0…`, fence-32 `7bf1d595…`, fence-48 `91f33f3c…`); the manifest hash re-pinned to `9d3ced19…`. The four carries above stay open, as do the five ART1c1 carries.

**To ART1d:** houses and the b-r3b stamps (shingles, ridges, sills, window boxes), after this merge; product at `694ace93`; current main `09739e95` is that merge plus the r1 QA doc and the F3c Sunny pass. The r2 guide on the go-line cited plan L87 and L152–L156. After F3c those cites shifted by +1 on plan r8 (`cc199394…`): L87 is now L88 and L152–L156 is now L153–L157. The plan L77 flowers edit (ART1c to ART1e) is still pending. FLOWER stays out until ART1e.

## Blob check

Each file must have exactly this git blob id at `694ace93`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/stamps.ts` | `32b6c13c4a1d263c5b15e5a9ff8f3a00d57a1aff` | 125 |
| `tools/art-bake/blocks.ts` | `fbb729bf1a0e9515cf08948aebba0734130157c4` | 85 |
| `tools/art-bake/sprite.ts` | `6563a92037f22ca75f0b300ead43076673d38c09` | 174 |
| `tools/art-bake/recipes/oak.ts` | `f6a7c11e15961482cdce1e779ad2cdfc0bd98c0b` | 60 |
| `tools/art-bake/recipes/fence.ts` | `a9e4f3b00134399d0fe7e398afd2c7a43f2c1f47` | 19 |
| `tools/art-bake/bake.ts` | `0edbc2dc92fa21d90e44c9e7adfaa1e9a8b6c836` | 56 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | `30f92763d7a04d60aa719d7ce81f5a0843801607` | 48 |
| `tests/tools/art1c1-stamps-bush.test.ts` | `4ddaaa86112b2bab7c9e69f15a91dfff350b0712` | 74 |
| `tests/tools/art1c2-oak-fence.test.ts` | `1eeaa16069f816ba389f538aaa8b3f7596bea18b` | 44 |

## Appendix: full code as merged (step ART1c2, PR #124)

New files are `git show 694ace93631eada65319878d3fa092bbe8eea020:<path>` in full. Edited files are `git diff 014df2755053de46444412325149341707e37494 694ace93631eada65319878d3fa092bbe8eea020 -- <path>`, which is the same product diff as against the go-line base `9075a020`.

### `tools/art-bake/stamps.ts` (edited)

```diff
diff --git a/tools/art-bake/stamps.ts b/tools/art-bake/stamps.ts
index 0f104c0..32b6c13 100644
--- a/tools/art-bake/stamps.ts
+++ b/tools/art-bake/stamps.ts
@@ -5,6 +5,98 @@ function G(block: string): readonly string[] {
   const w = Math.max(...rows.map((row) => row.length));
   return rows.map((row) => row.padEnd(w, "."));
 }
+export const LEAF: Stamps = { 32: [G(`
+..4433..
+.444332.
+34443321
+23332211
+.122110.
+..0000..
+`), G(`
+..443..
+.44432.
+3443321
+2332211
+.12110.
+..000..
+`), G(`
+..44433..
+.4444332.
+344433221
+.2222111.
+..00000..
+`), G(`
+..43..
+.4432.
+344321
+233211
+.2110.
+..00..
+`)], 48: [G(`
+....4.4.....
+..4444433...
+.444444332..
+34444443321.
+344443333221
+233333222211
+.2222221111.
+..11110000..
+....000.....
+`), G(`
+...4.44....
+..444443...
+.44444332..
+3444443321.
+3444333221.
+2333322211.
+.22221110..
+...1000....
+`), G(`
+.....4.44.....
+...44444433...
+.444444443322.
+34444443333221
+23333332222211
+.222222211110.
+...11100000...
+`), G(`
+...44.....
+..44443...
+.4444432..
+344444321.
+344433321.
+233332211.
+.2222111..
+..11000...
+...00.....
+`)] };
+
+// ---- crown-edge tufts: leaf tips that sit on the smooth crown outline (relative levels) ----
+export const TUFT: Stamps = { 32: [G(`
+.43.
+4433
+`), G(`
+..4..
+.443.
+44332
+`), G(`
+4.4
+443
+`)], 48: [G(`
+..4.4.
+.44443
+444433
+`), G(`
+...4...
+..443..
+.44433.
+4443322
+`), G(`
+.4..4.
+44.443
+444433
+`)] };
+
 // ---- bush clumps (relative levels) ----
 export const BUSH: Stamps = { 32: [G(`
 .443.
```

As merged:

```ts
import type { Tile } from "./sprite.ts";
export type Stamps = Readonly<Record<Tile, readonly (readonly string[])[]>>;
function G(block: string): readonly string[] {
  const rows = block.replace(/^\n+|\n+$/g, "").split("\n");
  const w = Math.max(...rows.map((row) => row.length));
  return rows.map((row) => row.padEnd(w, "."));
}
export const LEAF: Stamps = { 32: [G(`
..4433..
.444332.
34443321
23332211
.122110.
..0000..
`), G(`
..443..
.44432.
3443321
2332211
.12110.
..000..
`), G(`
..44433..
.4444332.
344433221
.2222111.
..00000..
`), G(`
..43..
.4432.
344321
233211
.2110.
..00..
`)], 48: [G(`
....4.4.....
..4444433...
.444444332..
34444443321.
344443333221
233333222211
.2222221111.
..11110000..
....000.....
`), G(`
...4.44....
..444443...
.44444332..
3444443321.
3444333221.
2333322211.
.22221110..
...1000....
`), G(`
.....4.44.....
...44444433...
.444444443322.
34444443333221
23333332222211
.222222211110.
...11100000...
`), G(`
...44.....
..44443...
.4444432..
344444321.
344433321.
233332211.
.2222111..
..11000...
...00.....
`)] };

// ---- crown-edge tufts: leaf tips that sit on the smooth crown outline (relative levels) ----
export const TUFT: Stamps = { 32: [G(`
.43.
4433
`), G(`
..4..
.443.
44332
`), G(`
4.4
443
`)], 48: [G(`
..4.4.
.44443
444433
`), G(`
...4...
..443..
.44433.
4443322
`), G(`
.4..4.
44.443
444433
`)] };

// ---- bush clumps (relative levels) ----
export const BUSH: Stamps = { 32: [G(`
.443.
44432
33321
.110.
`), G(`
..44..
.4443.
444332
.3221.
`)], 48: [G(`
..4.43..
.444432.
44444332
34443321
.2222111
..1100..
`), G(`
...44...
..44443.
.4444432
44443332
.3332221
..1110..
`)] };
```

### `tools/art-bake/blocks.ts` (edited)

```diff
diff --git a/tools/art-bake/blocks.ts b/tools/art-bake/blocks.ts
index c2afe22..fbb729b 100644
--- a/tools/art-bake/blocks.ts
+++ b/tools/art-bake/blocks.ts
@@ -79,3 +79,7 @@ export function lightShift(px: number, py: number, rx: number, ry: number): numb
   const g = sphere(nx, ny * 0.9) - 0.12 * sstep(0.1, 0.9, px / rx);
   return clamp(roundEven(-0.3 + g * 4.4 - 1.6 * sstep(0.15, 1.0, py / ry)), 0, 4);
 }
+export function linspace(start: number, stop: number, num: number): number[] {
+  const step = (stop - start) / (num - 1);
+  return Array.from({ length: num }, (_v, i) => (i === num - 1 ? stop : i * step + start));
+}
```

As merged:

```ts
export const clamp = (v: number, lo: number, hi: number): number => Math.min(Math.max(v, lo), hi);

export function roundEven(v: number): number {
  const f = Math.floor(v);
  const frac = v - f;
  if (frac < 0.5) {
    return f;
  }
  if (frac > 0.5) {
    return f + 1;
  }
  return f % 2 === 0 ? f : f + 1;
}

export function hash2(i: number, j: number, s: number): number {
  const h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) >>> 0;
  const m = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((m ^ (m >>> 16)) >>> 0) / 4294967296;
}

export function vnoise(x: number, y: number, sc: number, s: number): number {
  const u = x / sc;
  const v = y / sc;
  const i = Math.floor(u);
  const j = Math.floor(v);
  const fx = u - i;
  const fy = v - j;
  const a = hash2(i, j, s);
  const b = hash2(i + 1, j, s);
  const c = hash2(i, j + 1, s);
  const d = hash2(i + 1, j + 1, s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

export function fbm(x: number, y: number, sc: number, s: number, oct = 4): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * vnoise(x, y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}

const NORM = Math.sqrt(0.55 * 0.55 + 0.62 * 0.62 + 0.56 * 0.56);
export const LIGHT = [-0.55 / NORM, -0.62 / NORM, 0.56 / NORM] as const;

export function sphere(nx: number, ny: number): number {
  const z = Math.sqrt(clamp(1 - nx * nx - ny * ny, 0, 1));
  return 0.5 + 0.5 * (nx * LIGHT[0] + ny * LIGHT[1] + z * LIGHT[2]);
}

export const band = (t: number, n: number): number => roundEven(clamp(t, 0, 1) * (n - 1));
export function at<T>(list: readonly T[], i: number): T {
  const v = list[i];
  if (v === undefined) {
    throw new Error(`art-bake: index ${i} is outside a list of ${list.length}`);
  }
  return v;
}
export const sstep = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export function arange(start: number, stop: number, step: number): number[] {
  const n = Math.ceil((stop - start) / step);
  const delta = (start + step) - start;
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(start + i * delta);
  return out;
}
export function lightShift(px: number, py: number, rx: number, ry: number): number {
  const nx = clamp(px / rx, -1, 1);
  const ny = clamp(py / ry, -1, 1);
  const g = sphere(nx, ny * 0.9) - 0.12 * sstep(0.1, 0.9, px / rx);
  return clamp(roundEven(-0.3 + g * 4.4 - 1.6 * sstep(0.15, 1.0, py / ry)), 0, 4);
}
export function linspace(start: number, stop: number, num: number): number[] {
  const step = (stop - start) / (num - 1);
  return Array.from({ length: num }, (_v, i) => (i === num - 1 ? stop : i * step + start));
}
```

### `tools/art-bake/sprite.ts` (edited)

```diff
diff --git a/tools/art-bake/sprite.ts b/tools/art-bake/sprite.ts
index e33d6d8..6563a92 100644
--- a/tools/art-bake/sprite.ts
+++ b/tools/art-bake/sprite.ts
@@ -164,3 +164,11 @@ export function stamp(c: Canvas, x0: number, y0: number, grid: readonly string[]
 export function stampAt(c: Canvas, bx: number, by: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
   stamp(c, roundEven(bx * c.k - at(grid, 0).length / 2), roundEven(by * c.k - grid.length / 2), grid, mat, flip, shift);
 }
+export function area(c: Canvas, inside: (x: number, y: number) => boolean, mat: string, f: (x: number, y: number) => number): void {
+  for (let i = 0; i < c.mat.length; i++) {
+    const x = (i % c.w + 0.5) / c.k;
+    const y = (Math.floor(i / c.w) + 0.5) / c.k;
+    if (!inside(x, y)) continue;
+    fill(c, i, mat, f, false, x, y, 0, 0);
+  }
+}
```

As merged:

```ts
import { at, band, clamp, roundEven } from "./blocks.ts";
import { PALETTE, ramp, rgb, stepOf, type Rgb } from "./palette.ts";

export type Tile = 32 | 48;
export type Grid = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[] };
export type Sprite = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly sh: readonly number[]; readonly nolin: readonly boolean[] };
export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
export type Made = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[] };
export type Canvas = { readonly w: number; readonly h: number; readonly k: number; readonly ax: number; readonly ay: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[] };
export type Shade = number | ((x: number, y: number, nx: number, ny: number) => number);

export function newGrid(w: number, h: number, mat: string | null): Grid {
  const n = w * h;
  return { w, h, mat: Array.from({ length: n }, () => mat), step: Array.from({ length: n }, () => 0) };
}

export function put(grid: Grid, x: number, y: number, mat: string | null, step: number): void {
  const i = y * grid.w + x;
  grid.mat[i] = mat;
  grid.step[i] = step;
}

export function gridSprite(grid: Grid): Sprite {
  const w = grid.w + 2;
  const h = grid.h + 2;
  const mat: (string | null)[] = Array.from({ length: w * h }, () => null);
  const step: number[] = Array.from({ length: w * h }, () => 0);
  const sh: number[] = Array.from({ length: w * h }, () => 0);
  const nolin: boolean[] = Array.from({ length: w * h }, () => false);
  for (let y = 0; y < grid.h; y++) {
    for (let x = 0; x < grid.w; x++) {
      const m = grid.mat[y * grid.w + x] ?? null;
      if (m === null) continue;
      const top = ramp(m).length - 1;
      const i = (y + 1) * w + x + 1;
      mat[i] = m;
      step[i] = Math.min(Math.max(grid.step[y * grid.w + x] ?? 0, 0), top);
    }
  }
  return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step, sh, nolin };
}

export function outlineOf(s: Sprite): (string | null)[] {
  const out: (string | null)[] = Array.from({ length: s.mat.length }, () => null);
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      const i = y * s.w + x;
      if ((s.mat[i] ?? null) !== null) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
        const nb = s.mat[ny * s.w + nx] ?? null;
        if (nb === null || s.nolin[ny * s.w + nx] === true) continue;
        out[i] = nb;
        break;
      }
    }
  }
  return out;
}

function outlineRgb(name: string): Rgb {
  const listed = PALETTE.outlineBy[name];
  if (listed !== undefined) return rgb(listed);
  const dark = stepOf(name, 0);
  const mix = rgb(PALETTE.outline.colour);
  const ch = (i: 0 | 1 | 2): number => Math.trunc(dark[i] * PALETTE.outline.rampWeight + mix[i] * PALETTE.outline.colourWeight);
  return [ch(0), ch(1), ch(2)];
}

function rimAt(s: Sprite, i: number): boolean {
  const up = i >= s.w && at(s.mat, i - s.w) !== null;
  const left = i % s.w > 0 && s.mat[i - 1] !== null;
  return s.nolin[i] !== true && (!up || !left);
}
function pixelRgb(s: Sprite, i: number, m: string | null, name: string): Rgb {
  if (m === null) {
    return outlineRgb(name);
  }
  const step = at(s.step, i);
  if (step >= 0) {
    return stepOf(m, step);
  }
  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? 0)) + (rimAt(s, i) ? PALETTE.rim : 0);
  return stepOf(m, band(t, ramp(m).length));
}

export function colourise(s: Sprite): Uint8Array {
  const rgba = new Uint8Array(s.w * s.h * 4);
  const edge = outlineOf(s);
  for (let i = 0; i < s.mat.length; i++) {
    const m = s.mat[i] ?? null;
    const name = m ?? edge[i] ?? null;
    if (name === null) continue;
    const c = pixelRgb(s, i, m, name);
    rgba.set([c[0], c[1], c[2], 255], i * 4);
  }
  return rgba;
}

export function newCanvas(w: number, h: number, ax: number, ay: number, k: number): Canvas {
  const cw = roundEven(w * k);
  const ch = roundEven(h * k);
  const n = cw * ch;
  return { w: cw, h: ch, k, ax, ay, mat: Array.from({ length: n }, () => null), step: Array.from({ length: n }, () => -1), sh: Array.from({ length: n }, () => 0), nolin: Array.from({ length: n }, () => false) };
}

function fill(c: Canvas, i: number, mat: string, f: Shade, nol: boolean, x: number, y: number, nx: number, ny: number): void {
  const raw = typeof f === "function" ? f(x, y, nx, ny) : f;
  c.mat[i] = mat;
  c.sh[i] = Math.min(Math.max(Math.fround(raw), 0), 1);
  c.nolin[i] = nol;
}

export function ellipse(c: Canvas, cx: number, cy: number, rx: number, ry: number, mat: string, f: Shade, nol = false): void {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k;
    const y = (Math.floor(i / c.w) + 0.5) / c.k;
    const nx = (x - cx) / rx;
    const ny = (y - cy) / ry;
    if (nx * nx + ny * ny > 1.0) continue;
    fill(c, i, mat, f, nol, x, y, nx, ny);
  }
}

export function rect(c: Canvas, x0: number, y0: number, x1: number, y1: number, mat: string, f: Shade, nol = false): void {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k;
    const y = (Math.floor(i / c.w) + 0.5) / c.k;
    if (x < x0 || x >= x1 || y < y0 || y >= y1) continue;
    const nx = (x - x0) / Math.max(x1 - x0, 1e-6);
    const ny = (y - y0) / Math.max(y1 - y0, 1e-6);
    fill(c, i, mat, f, nol, x, y, nx, ny);
  }
}

export function canvasSprite(c: Canvas): Sprite {
  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: c.step, sh: c.sh, nolin: c.nolin };
}

export function stamp(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
  const top = ramp(mat).length - 1;
  for (let j = 0; j < grid.length; j++) {
    const line = at(grid, j);
    const row = flip ? [...line].reverse().join("") : line;
    const y = y0 + j;
    if (y < 0 || y >= c.h) continue;
    for (let i = 0; i < row.length; i++) {
      const ch = at([...row], i);
      const x = x0 + i;
      if (ch === "." || x < 0 || y < 0 || x >= c.w) continue;
      if (!/^[0-9]$/.test(ch)) {
        throw new Error(`art-bake: stamp pixel "${ch}" is not a digit or "."`);
      }
      const st = clamp(Number(ch) + shift, 0, top);
      c.mat[y * c.w + x] = mat;
      c.sh[y * c.w + x] = Math.fround(st / Math.max(top, 1));
      c.step[y * c.w + x] = st;
      c.nolin[y * c.w + x] = false;
    }
  }
}
export function stampAt(c: Canvas, bx: number, by: number, grid: readonly string[], mat: string, flip: boolean, shift: number): void {
  stamp(c, roundEven(bx * c.k - at(grid, 0).length / 2), roundEven(by * c.k - grid.length / 2), grid, mat, flip, shift);
}
export function area(c: Canvas, inside: (x: number, y: number) => boolean, mat: string, f: (x: number, y: number) => number): void {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k;
    const y = (Math.floor(i / c.w) + 0.5) / c.k;
    if (!inside(x, y)) continue;
    fill(c, i, mat, f, false, x, y, 0, 0);
  }
}
```

### `tools/art-bake/recipes/oak.ts` (new)

```ts
import { arange, at, clamp, lightShift, linspace, roundEven, sphere, sstep, vnoise } from "../blocks.ts";
import { defaultRng } from "../rng.ts";
import { LEAF, TUFT } from "../stamps.ts";
import { area, canvasSprite, newCanvas, rect, stamp, stampAt, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.08;
export function oak(tile: Tile, seed = 1, sc = 1.0): Made {
  const k = (tile / 32) * SCALE;
  const bw = 40 * sc + 6;
  const bh = 58 * sc + 6;
  const ox = roundEven(bw * k) / k / 2;
  const oy = roundEven(bh * k) / k - 3;
  const c = newCanvas(bw, bh, ox, oy, k);
  const rs = defaultRng(seed);
  const tw = 2.7 * sc;
  rect(c, ox - tw, oy - 14 * sc, ox + tw, oy + 0.5, "bark", (x, y, nx) => 0.8 - nx * 0.6 + 0.1 * (vnoise(x * 3, y * 0.6, 1, seed) - 0.5));
  for (const sd of [-1, 1]) {
    rect(c, ox + sd * tw - (sd < 0 ? 1.8 : 0) * sc, oy - 2.4 * sc, ox + sd * tw + (sd > 0 ? 1.8 : 0) * sc, oy + 0.5, "bark", sd > 0 ? 0.38 : 0.62);
  }
  const rx = 16.0 * sc;
  const ry = 17.5 * sc;
  const cx = ox;
  const cy = oy - (10.5 * sc + ry);
  area(c, (x, y) => {
    const ang = Math.atan2(y - cy, x - cx);
    const gx = (x - cx) / rx;
    const gy = (y - cy) / ry;
    const lob = 1 + 0.07 * Math.cos(ang * 5 + seed) + 0.03 * Math.cos(ang * 9 + seed * 2);
    return gx * gx + gy * gy <= lob * lob;
  }, "leaf", (x, y) => {
    const gx = (x - cx) / rx;
    const gy = (y - cy) / ry;
    return 0.04 + 0.3 * sphere(clamp(gx, -1, 1), clamp(gy, -1, 1) * 0.9) - 0.12 * sstep(0.2, 1.0, gy);
  });
  const gap = (tile === 32 ? 6.2 : 5.6) * sc;
  const ys = arange(-ry * 0.86, ry * 0.92, gap * 0.8);
  const pts: [number, number][] = [];
  for (let j = 0; j < ys.length; j++) {
    const yy = at(ys, j);
    const off = (j % 2) * gap * 0.5;
    for (const xx of arange(-rx - off, rx + 0.01, gap)) {
      const x = xx + (rs.random() - 0.5) * 1.4;
      const y = yy + (rs.random() - 0.5) * 1.2;
      if ((x / (rx * 0.86)) ** 2 + (y / (ry * 0.88)) ** 2 > 1.0) continue;
      pts.push([x, y]);
    }
  }
  pts.sort((a, b) => a[1] - b[1]);
  const leaf = LEAF[tile];
  for (const [x, y] of pts) {
    stampAt(c, cx + x, cy + y, at(leaf, rs.integers(leaf.length)), "leaf", rs.random() < 0.5, lightShift(x, y, rx, ry));
  }
  const tufts = TUFT[tile];
  for (const th of linspace(Math.PI * 1.06, Math.PI * 1.94, 9)) {
    const yy = ry * Math.sin(th);
    const xx = rx * Math.cos(th);
    const t = at(tufts, rs.integers(tufts.length));
    stamp(c, roundEven((cx + xx) * k - at(t, 0).length / 2), roundEven((cy + yy) * k) - t.length + 1, t, "leaf", rs.random() < 0.5, lightShift(xx, yy, rx, ry));
  }
  return { sprite: canvasSprite(c), k, shadow: [["e", 11 * sc, -3.5 * sc, 16.5 * sc, 8 * sc]] };
}
```

### `tools/art-bake/recipes/fence.ts` (new)

```ts
import { vnoise } from "../blocks.ts";
import { canvasSprite, ellipse, newCanvas, rect, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.0;
export function fence(tile: Tile, n = 4): Made {
  const k = (tile / 32) * SCALE;
  const len = n * 32 - 4;
  const c = newCanvas(len + 4, 18, 2, 15, k);
  const grain = (x: number, y: number): number => 0.07 * (vnoise(x * 0.5, y * 3, 1, 9) - 0.5);
  for (const y0 of [4.5, 9.0]) {
    rect(c, 2, y0, len + 2, y0 + 2.4, "fence", (x, y, _nx, ny) => 0.78 - 0.4 * ny + grain(x, y));
  }
  const posts = Math.floor(len / 18);
  for (let i = 0; i < posts + 1; i++) {
    const x = 3 + i * Math.min(18, (len - 4) / Math.max(1, posts));
    rect(c, x - 1.8, 3, x + 1.8, 16, "fence", (px, py, nx, ny) => 0.8 - 0.55 * nx + grain(px, py) - (ny > 0.9 ? 0.2 : 0));
    ellipse(c, x, 3, 1.8, 1.2, "fence", 0.92);
  }
  return { sprite: canvasSprite(c), k, shadow: [["p", [[0, 0], [len, 0], [len + 4, 3], [4, 3]]]] };
}
```

### `tools/art-bake/bake.ts` (edited)

```diff
diff --git a/tools/art-bake/bake.ts b/tools/art-bake/bake.ts
index 81ac024..0edbc2d 100644
--- a/tools/art-bake/bake.ts
+++ b/tools/art-bake/bake.ts
@@ -7,11 +7,13 @@ import { lantern } from "./recipes/lantern.ts";
 import { rock } from "./recipes/rock.ts";
 import { crate6 } from "./recipes/crate.ts";
 import { barrel6 } from "./recipes/barrel.ts";
+import { oak } from "./recipes/oak.ts";
 import { bush } from "./recipes/bush.ts";
+import { fence } from "./recipes/fence.ts";
 import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 
 const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
-const NATURE = { bush };
+const NATURE = { oak, bush, fence };
 export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...PROPS, ...NATURE };
 export const DEFAULT_TILES: readonly Tile[] = [32];
 export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
```

As merged:

```ts
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { encodePng } from "./png.ts";
import { lantern } from "./recipes/lantern.ts";
import { rock } from "./recipes/rock.ts";
import { crate6 } from "./recipes/crate.ts";
import { barrel6 } from "./recipes/barrel.ts";
import { oak } from "./recipes/oak.ts";
import { bush } from "./recipes/bush.ts";
import { fence } from "./recipes/fence.ts";
import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";

const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
const NATURE = { oak, bush, fence };
export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...PROPS, ...NATURE };
export const DEFAULT_TILES: readonly Tile[] = [32];
export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly sha256: string };

export function bakeOne(name: string, tile: Tile): Baked {
  const make = RECIPES[name];
  if (make === undefined) throw new Error(`art-bake: no recipe "${name}"`);
  const { sprite, k, shadow } = make(tile);
  const rgba = colourise(sprite);
  const sha256 = createHash("sha256").update(rgba).digest("hex");
  return { sprite, k, shadow, rgba, sha256 };
}

export function bakeAll(outDir: string, tiles: readonly Tile[] = DEFAULT_TILES): ManifestRow[] {
  mkdirSync(outDir, { recursive: true });
  const rows: ManifestRow[] = [];
  const hash = createHash("sha256");
  for (const name of Object.keys(RECIPES)) {
    for (const tile of tiles) {
      const { sprite, k, shadow, rgba, sha256 } = bakeOne(name, tile);
      const file = `${name}-${tile}.png`;
      writeFileSync(join(outDir, file), encodePng(sprite.w, sprite.h, rgba));
      hash.update(rgba);
      rows.push({ name, tile, file, w: sprite.w, h: sprite.h, foot: sprite.foot, k, shadow, sha256 });
    }
  }
  writeFileSync(join(outDir, "manifest.json"), `${JSON.stringify({ style: "B r6b", hash: hash.digest("hex"), sprites: rows }, null, 1)}\n`);
  return rows;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2] ?? fileURLToPath(new URL("./out", import.meta.url));
  const args = process.argv.slice(3);
  const tiles = args.length === 0 ? DEFAULT_TILES : args.map((arg) => {
    if (arg !== "32" && arg !== "48") throw new Error(`art-bake: tile must be 32 or 48 ("${arg}")`);
    return Number(arg) as Tile;
  });
  for (const row of bakeAll(outDir, tiles)) console.log(`${row.file} ${row.w}x${row.h} foot ${row.foot[0]},${row.foot[1]} ${row.sha256}`);
}
```

### `tests/tools/art1b2-barrel-shadows.test.ts` (edited)

```diff
diff --git a/tests/tools/art1b2-barrel-shadows.test.ts b/tests/tools/art1b2-barrel-shadows.test.ts
index fe164e8..30f9276 100644
--- a/tests/tools/art1b2-barrel-shadows.test.ts
+++ b/tests/tools/art1b2-barrel-shadows.test.ts
@@ -13,7 +13,7 @@ const PINS = [
 ] as const;
 
 test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
@@ -37,11 +37,11 @@ test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's
     const rows = bakeAll(dir, [32, 48]);
     const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
     assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
-    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "bush-32", "bush-48"]);
+    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48"]);
     assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
-    assert.equal(man.hash, "bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed");
+    assert.equal(man.hash, "9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5");
     bakeAll(dir);
-    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf");
+    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab");
   } finally {
     rmSync(dir, { recursive: true, force: true });
   }
```

As merged:

```ts
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { bakeAll, bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { rock } from "../../tools/art-bake/recipes/rock.ts";

// From the kit's ref/ref-art1b2.py: the frozen B r6b Python (b-r6/style_b6.py barrel6, crate6; recipes.py rock and lantern).
const PINS = [
  { name: "barrel", tile: 32, w: 17, h: 22, foot: [9, 21], sha: "3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2" },
  { name: "barrel", tile: 48, w: 23, h: 31, foot: [12, 30], sha: "9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c" },
] as const;

test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
});

test("ART1b2 contact shadows: each recipe's shapes in base px from the foot, scaled by k at placement, as the Python returns them", () => {
  assert.deepEqual(["crate", "barrel", "rock", "lantern"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.25, 1.875]]);
  assert.deepEqual(bakeOne("crate", 32).shadow, [["e", 1.6, -0.3, 8.138461538461538, 2.4], ["p", [[6.138461538461538, 0.4], [9.138461538461538, -0.2], [9.138461538461538, -5], [6.138461538461538, -6.4]]]]);
  assert.deepEqual(bakeOne("crate", 48).shadow, [["e", 1.6, -0.3, 8.01025641025641, 2.4], ["p", [[6.010256410256409, 0.4], [9.01025641025641, -0.2], [9.01025641025641, -5], [6.010256410256409, -6.4]]]]);
  assert.deepEqual(bakeOne("barrel", 32).shadow, [["e", 1.4, -0.5, 6.969230769230769, 2.2], ["p", [[4.969230769230769, 0.2], [7.769230769230769, -0.6], [7.36923076923077, -5], [4.569230769230769, -6]]]]);
  assert.deepEqual(bakeOne("barrel", 48).shadow, [["e", 1.4, -0.5, 6.584615384615384, 2.2], ["p", [[4.584615384615384, 0.2], [7.384615384615384, -0.6], [6.984615384615385, -5], [4.184615384615384, -6]]]]);
  assert.deepEqual([bakeOne("rock", 48).shadow, rock(32, 3, true).shadow], [[["e", 3, -0.8, 7, 2.6]], [["e", 4.050000000000001, -0.8, 9.450000000000001, 3.5100000000000002]]]);
  assert.deepEqual(bakeOne("lantern", 32).shadow, [["e", 3, -0.5, 4, 1.5]]);
});

test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's RGBA bytes in RECIPES order then tile order", () => {
  const dir = mkdtempSync(join(tmpdir(), "art1b2-"));
  try {
    const rows = bakeAll(dir, [32, 48]);
    const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
    assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48"]);
    assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
    assert.equal(man.hash, "9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5");
    bakeAll(dir);
    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
```

### `tests/tools/art1c1-stamps-bush.test.ts` (edited)

```diff
diff --git a/tests/tools/art1c1-stamps-bush.test.ts b/tests/tools/art1c1-stamps-bush.test.ts
index f4b8995..4ddaaa8 100644
--- a/tests/tools/art1c1-stamps-bush.test.ts
+++ b/tests/tools/art1c1-stamps-bush.test.ts
@@ -15,7 +15,7 @@ import { stepOf } from "../../tools/art-bake/palette.ts";
 const sha = (rgba: Uint8Array): string => createHash("sha256").update(rgba).digest("hex");
 
 test("ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "bush"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
   const b32 = bakeOne("bush", 32);
   const b48 = bakeOne("bush", 48);
   assert.deepEqual([b32.sprite.w, b32.sprite.h, b32.sprite.foot, b32.sha256], [31, 24, [16, 20], "3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe"]);
```

As merged:

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { arange, at } from "../../tools/art-bake/blocks.ts";
import { bush } from "../../tools/art-bake/recipes/bush.ts";
import { defaultRng } from "../../tools/art-bake/rng.ts";
import { canvasSprite, colourise, newCanvas, stamp, stampAt } from "../../tools/art-bake/sprite.ts";
import { BUSH } from "../../tools/art-bake/stamps.ts";
import { stepOf } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art1c1.py: the frozen B r6b Python (b-r3/style_b3.py bush3).
const sha = (rgba: Uint8Array): string => createHash("sha256").update(rgba).digest("hex");

test("ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
  const b32 = bakeOne("bush", 32);
  const b48 = bakeOne("bush", 48);
  assert.deepEqual([b32.sprite.w, b32.sprite.h, b32.sprite.foot, b32.sha256], [31, 24, [16, 20], "3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe"]);
  assert.deepEqual([b48.sprite.w, b48.sprite.h, b48.sprite.foot, b48.sha256], [47, 36, [23, 31], "71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766"]);
  assert.equal(sha(colourise(bush(32, 4).sprite)), "6293dad905b85df09fcacb2ab9d76dbcb19c2b628f0ff498970b3c337aceeda0");
  assert.equal(sha(colourise(bush(48, 4).sprite)), "46a069afd19698fbf3e1387d1660f2a57e25589829250d9ede95e0f0cb0fe49d");
});

test("ART1c1 seeded draws: defaultRng gives numpy's default_rng(seed) values for random() and integers(n), and refuses a seed or bound it can't match (law 12)", () => {
  const r = defaultRng(1);
  assert.deepEqual([r.random(), r.random(), r.random()], [0.5118216247002567, 0.9504636963259353, 0.14415961271963373]);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(() => r.integers(4)), [3, 3, 0, 1, 3, 1]);
  assert.equal(r.random(), 0.8277025938204418);
  const q = defaultRng(901);
  assert.deepEqual([0, 1, 2].map(() => [q.integers(2), q.random()]), [[1, 0.9366345823660002], [1, 0.35191666360541063], [0, 0.5860323659127303]]);
  assert.equal(defaultRng(0).integers(3), 2);
  const one = defaultRng(1);
  assert.deepEqual([one.integers(1), one.random()], [0, 0.5118216247002567]);
  assert.throws(() => defaultRng(-1), /rng seed must be a whole number from 0 to 4294967295/);
  assert.throws(() => defaultRng(2 ** 32), /rng seed must be a whole number from 0 to 4294967295/);
  assert.throws(() => defaultRng(1).integers(0), /integers\(0\) needs a whole number from 1 to 4294967295/);
  assert.deepEqual(arange(-16, 16.01, 6.2), [-16, -9.8, -3.6000000000000014, 2.599999999999998, 8.799999999999997, 14.999999999999996]);
});

test("ART1c1 stamps: the B r3 bush grids byte for byte, each digit shifted and clamped onto the material's ramp as a locked step", () => {
  assert.equal(createHash("sha256").update(JSON.stringify({ BUSH: { 32: BUSH[32], 48: BUSH[48] } })).digest("hex"), "23c35b55043b695f32cd220cac9d355c814bb458bcbc014fc43a0ae3b2e3bc5c");
  const c = newCanvas(3, 2, 0, 0, 1);
  stamp(c, -1, 0, ["0.48", "9..."], "leaf", false, 1);
  assert.deepEqual([c.mat, c.step], [[null, "leaf", "leaf", null, null, null], [-1, 5, 8, -1, -1, -1]]);
  stamp(c, 0, 1, ["13"], "leaf", true, 0);
  assert.deepEqual(c.step.slice(3), [3, 1, -1]);
  assert.deepEqual([...colourise(canvasSprite(c)).subarray(4, 8)], [...stepOf("leaf", 5), 255]);
  stampAt(c, 1.5, 1, ["7"], "fence", false, 0);
  assert.deepEqual([c.mat[1], c.step[1], c.step[4]], ["fence", 5, 1]);
  assert.throws(() => stamp(c, 0, 0, ["a"], "leaf", false, 0), /stamp pixel "a" is not a digit or "\."/);
  assert.throws(() => stampAt(c, 0, 0, [], "leaf", false, 0), /index 0 is outside a list of 0/);
});

test("ART1c1 contact shadow, scale and law 12: the bush's shape in base px from the foot (x right, y down) and its k as the Python returns them, and no new ?? default in tools/art-bake", () => {
  assert.deepEqual([bakeOne("bush", 32).k, bakeOne("bush", 48).k], [1.2, 1.7999999999999998]);
  assert.deepEqual([bakeOne("bush", 32).shadow, bush(48, 4).shadow], [[["e", 4, -1.5, 10, 3.8]], [["e", 4, -1.5, 10, 3.8]]]);
  assert.throws(() => at([7n], 1), /index 1 is outside a list of 1/);
  const dir = join(import.meta.dirname, "../../tools/art-bake");
  const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).sort();
  const defaults = files.flatMap((f) => readFileSync(join(dir, f), "utf8").split("\n").filter((l) => l.includes("??")).map((l) => `${f}: ${l.trim()}`));
  assert.deepEqual(defaults, [
    'bake.ts: const outDir = process.argv[2] ?? fileURLToPath(new URL("./out", import.meta.url));',
    "sprite.ts: const m = grid.mat[y * grid.w + x] ?? null;",
    "sprite.ts: step[i] = Math.min(Math.max(grid.step[y * grid.w + x] ?? 0, 0), top);",
    "sprite.ts: if ((s.mat[i] ?? null) !== null) continue;",
    "sprite.ts: const nb = s.mat[ny * s.w + nx] ?? null;",
    "sprite.ts: const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? 0)) + (rimAt(s, i) ? PALETTE.rim : 0);",
    "sprite.ts: const m = s.mat[i] ?? null;",
    "sprite.ts: const name = m ?? edge[i] ?? null;",
  ]);
});
```

### `tests/tools/art1c2-oak-fence.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { linspace } from "../../tools/art-bake/blocks.ts";
import { oak } from "../../tools/art-bake/recipes/oak.ts";
import { area, colourise, newCanvas, type Made } from "../../tools/art-bake/sprite.ts";
import { BUSH, LEAF, TUFT } from "../../tools/art-bake/stamps.ts";

// From the kit's ref/ref-art1c2.py: the frozen B r6b Python (b-r5/style_b5.py tree5, recipes.py fence).
const PINS = [
  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8" },
  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88" },
  { name: "fence", tile: 32, w: 128, h: 18, foot: [2, 15], sha: "7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41" },
  { name: "fence", tile: 48, w: 192, h: 27, foot: [3, 23], sha: "91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb" },
] as const;
const sha = (made: Made): string => createHash("sha256").update(colourise(made.sprite)).digest("hex");

test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0", "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93"]);
  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["183b178452bc5cc556271fc38dc9c6ad2ecf9b1a40676b5b5d3346e4603142c1", "0540ce4a2cc5d892b78aee2fd01cb731839314021f159fc4bca2ba006f31dbee"]);
});

test("ART1c2 stamps and crown: all the B r3 leaf, tuft and bush grids byte for byte, numpy's linspace, and the area fill by base-px centre", () => {
  const grids = { LEAF: { 32: LEAF[32], 48: LEAF[48] }, TUFT: { 32: TUFT[32], 48: TUFT[48] }, BUSH: { 32: BUSH[32], 48: BUSH[48] } };
  assert.equal(createHash("sha256").update(JSON.stringify(grids)).digest("hex"), "9489190d0e8319053ea1e2c44e67cda1edb543e0e9246ed1ee62933b9244ead5");
  assert.deepEqual([LEAF[32].length, LEAF[48].length, TUFT[32].length, TUFT[48].length], [4, 4, 3, 3]);
  assert.deepEqual(linspace(-1.3, 2.9, 7), [-1.3, -0.6, 0.10000000000000009, 0.8, 1.5000000000000002, 2.2, 2.9]);
  const c = newCanvas(4, 2, 0, 0, 2);
  area(c, (x, y) => x < 1 && y < 0.5, "leaf", (x) => x);
  assert.deepEqual([c.w, c.h, c.mat.filter((m) => m !== null).length, c.mat.slice(0, 3), c.mat[8]], [8, 4, 2, ["leaf", "leaf", null], null]);
});

test("ART1c2 contact shadows and scale: the oak's and fence's shapes in base px from the foot (x right, y down) and their k, as the Python returns them", () => {
  assert.deepEqual(["oak", "fence"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.08, 1.62], [1, 1.5]]);
  assert.deepEqual([bakeOne("oak", 48).shadow, oak(32, 417, 0.92).shadow], [[["e", 11, -3.5, 16.5, 8]], [["e", 10.120000000000001, -3.22, 15.180000000000001, 7.36]]]);
  assert.deepEqual(bakeOne("fence", 48).shadow, [["p", [[0, 0], [124, 0], [128, 3], [4, 3]]]]);
});
```

