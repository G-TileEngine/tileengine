# step-art1d3: the knight, the boy and the farmer, and the three units in RECIPES

The rebuild record for ART1d3 (step-art1d3-units). Part 3 of 3 of the maker overhaul plan's ART1d (`docs/maker/ux/maker-overhaul-plan.md` L78, order L88, recipe port L153–L157, as the r3 guide on the kit-push base `a5dd77cc` cites them; those cites still land on the same lines on plan r9a at the merge first parent, which is that same sha). Counted **271** lines (the trial was 274; the limit is 277). With this merge, ART1d is complete (all 3 parts).

This step adds the knight (b-r5 pose D), the boy and the farmer (recipes.py unit with the b-r3 face and straw hat), pixel for pixel at 32 and 48 px with their `k` and contact-shadow polygons, and registers `knight`, `boy` and `farmer` in `RECIPES` after the houses. The manifest hash moves to `7ae71cfa…`. No app, maker, play, format or `map.tile` change. Shadow shapes are y-down from the foot, per DSK ruling `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`.

Guide: `docs/maker/steps/step-art1d3-units.md` r1 (sha256 `f1dd102f945f5842e2671e90f32745e8fb6704b63846535155734cb3e3f5cd47`, 154 lines, blob `7359032776eb3d98548c6979dd7d4c9c800a8168`), already on the kit-push base and on ChatA's base (they are the same sha).

Kit: `handoff/steps/tests/step-art1d3-units/` (19 files; `SHA256SUMS` sha256 `9a51157ff275cf72f69b50ac93f5d61197ddbfbcf67338c254a3f841f31b6121`, 18 lines, blob `03f02bdcf49672d2f0464c843f53847dd25cb163`; the shipped test, `plants-art1d3.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `a5dd77ccd1f910355343a2d14e8d2eb7a66b4dba` (2 Dec 18:15:40, tree `f244914f28e2ddfa0e6b7c4c035e895ed076dd84`). ChatA's branch base, and the ART1d3 kit-push: the r3 guide, the 19-file kit, QA's r2 review and r3 recheck, docs and handoff only on `0594f6e7` (the ART1d2 record, README row 46 and QA record review). Product (`tests/`, `tools/`, `src/`) matches `0594f6e7` (the ART1d2 merge `832fdb36` plus the docs-only ART1d2 QA review, record and record review) |
| Trial | EA re-trialled the step on `0594f6e78049d315d9e9e04abf44ae9a2f62f457`, after a must-fix on the r2 trial (the shipped test failed the root typecheck; QA's r2 review `docs/qa/step-art1d3-kit-r2-review.md`, NOT YET). Trial commit `888cdb02c755732759d1f4ac0756ea0ab615d07c` (the commit is not in this clone; the tree is present), tree `a1b73e32d7acb50a54a28b80504fb66c3581ee8a`, parent `0594f6e7`. Counted 274/277 (+265/−9), floor 1229, plants 32/32 (QA's r3 recheck `docs/qa/step-art1d3-kit-r3-recheck.md`). Product (`tests/`, `tools/`, `src/`) at `a5dd77cc` is identical to `0594f6e7`, so the same 9 product files apply on ChatA's base |
| Paste | Kit paste sha256 `859f2988dbd19b5fabf55de930c6581f263f89bc23475f4dff815bbeaac528be`, 11 lines. Base is `0594f6e78049d315d9e9e04abf44ae9a2f62f457` (ART1d2's merge `832fdb36` plus the docs-only ART1d2 QA review, record, README row 46 and QA record review). The send-ready copy (sha256 `641dcd233e32af15d7156f70b60812256ee2dfe23e3a26c72604252b7e05a8dd`, 12 lines) is that paste plus a CoS note: main had since moved, docs only, to `a5dd77cc`, and to branch from that sha. ChatA branched from `a5dd77cc`. Product is unchanged on that hop |
| Guide | `docs/maker/steps/step-art1d3-units.md` r1, sha256 `f1dd102f…`, 154 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art1d3-units/`, 19 files, `SHA256SUMS` sha256 `9a51157f…`, already on the kit-push (byte-identical; not re-pushed). `plants-art1d3.py` sha256 `24e699e8dcf044c3c951d6d7a1aedc89c85c7bb48e355fb05b80ed85ca297047`, 55 lines, blob `2b202fd8ac0c35bbbb595519206270f9b0fcee39`, 32 plants |
| Kit reviews | `docs/qa/step-art1d3-kit-r2-review.md`, sha256 `3efafd7ea27fa9e8f2f064576568b242b0f492e45daf4c92f350e06034631d0d`, 29 lines, blob `9105ef958ac290b66d3c90d67ecb01d53f39eb2c`, NOT YET (one must-fix: the shipped test failed the root typecheck). `docs/qa/step-art1d3-kit-r3-recheck.md`, sha256 `40e4909df8462305904621c97206b640b86f7d07eb9b6ba855896c2c8a18a40b`, 21 lines, blob `10ad4229c7f405bb35b38ae9c25cffb0d26f1c14`, OK TO SEND for the r3 re-trial on `0594f6e7` (tree `a1b73e32`; the must-fix is cleared). Both already on `a5dd77cc` |
| Branch r1 | `step/step-art1d3-units-r1-chatA` from `a5dd77cc`. Code head `a4db59a58c6d2827b7adacddd4b583546500d324` (2 Dec 18:34:58, tree `4d6f03519cc0541ef5f24764b6579199b468af35`), tip `424e29c67d37bb14bf82224d86d7edfcd9be9489` (18:35:58, tree `90e365139f631a4096f9ec1aad78c0ae50e62e28`, hand-back only). Counted **271** lines (trial 274, under the 277 limit). One builder round, no rework. PR **#127**. `src/`, `tests/`, `sprite.ts` and `bake.ts` are byte-identical to the re-trial tree `a1b73e32`; two tools files are not (`recipes/units.ts`, `stamps-unit.ts`). QA's rulings on that drift, summarised from `docs/qa/step-art1d3-r1-review.md`: **Flag 1 (tools differ from the EA trial tree `a1b73e32`): accepted after a behaviour check.** Only `stamps-unit.ts` (comments, a blank, import order) and `recipes/units.ts` (helpers inlined or moved) differ. QA compared both trees: `knight` at 32 and 48 for blue, red and the default team, `boy` and `farmer` at 32 and 48, and the `KNIGHT`, `FACE`, `FACE_LEG` and `HAT` exports (14 cases, 0 diffs). Baking both trees gives byte-equal stdout, manifest and all PNGs. **Flag 2 (counted 271 vs trial 274): accepted.** The shortfall is trimmed comments. Every file is inside its cap, and no stamp rows were joined. Review: `docs/qa/step-art1d3-r1-review.md`, sha256 `50ce4c0f395bf9e4424bd5a2d459574f0619e6381438ff14181c83e9f2ea8dad`, 31 lines, blob `ca6ce50bdf5422970d9910c928db18763bfdab03`, OK TO MERGE onto `a5dd77cc` with `--expect-tree 90e36513`. Pushed as `15b02d16f83fea8b38f82fa88a0a05057c811552` |
| Merge first parent | `a5dd77ccd1f910355343a2d14e8d2eb7a66b4dba` (2 Dec 18:15:40, tree `f244914f28e2ddfa0e6b7c4c035e895ed076dd84`). This is ChatA's base; main had not moved |
| Merge | PR #127, merge commit `b8a0b2e3887580ec02348bd2f22c7439a1e90211`, 2 Dec 18:52:51. Tree `90e365139f631a4096f9ec1aad78c0ae50e62e28` (the tree CoS and QA expected; `git merge-tree` of `a5dd77cc` and the tip, equal to the tip tree). First parent `a5dd77cc`, second parent `424e29c6`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #127: Step ART1d3 r1: The units`. `merge-pr.sh --expect-tree 90e36513`: npm test on the merge **1229 pass / 0 fail** |
| Postmerge | PASS (QA). `qa-postmerge.sh b8a0b2e3… 424e29c6… --qa-tree 90e36513… --floor 1229`: tree matches QA merge-tree `90e36513`; parent2 = picked tip `424e29c6`; noreply author and committer; `src/`/`tests/`/`tools/` diff merge-base..tip == parent1..merge; pins 5/5 unchanged; npm green 1229 pass / 0 fail (floor 1229); smoke 0 failed. One warning: main moved 1 commit past the merge (`15b02d16`, the QA review doc only). |
| Tests | 1227 + N=2 (the shipped test `tests/tools/art1d3-units.test.ts`, 2 tests, sha256 `7be09790c2bd5f149852919027d0c101e614592376d02c01451df4830d1ee66d`, 37 lines, verbatim from the kit) = **1229 pass / 0 fail**. The floor after this merge is **1229**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Bake at 32 and 48 prints twenty-six lines (crate … house-wood, then knight, boy, farmer). Manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. The `[32]` default-tiles pin in the ART1b2 test is `686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6`. Knight k is 1.4 at 32 and 2.0999999999999996 at 48; feet [19, 41] / [27, 61]. Boy and farmer k is 1.45 at 32 and 2.175 at 48; feet [16, 42] / [24, 63]. Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status a5dd77cc..b8a0b2e3 -- <the 9 Files paths>`, which is the same product set as against ChatA's base `a5dd77cc`. Line counts are `git diff --numstat` against first parent `a5dd77cc`. Caps are the guide's Files table (L55–L66). The trial was 274 (+265/−9); the landed tree is 271 (+262/−9). The limit is 277. `src/` is unchanged.

| `tools/art-bake/stamps-unit.ts` | A | 149 / 0 | 152 | yes. **149**, under cap |
| `tools/art-bake/recipes/units.ts` | A | 64 / 0 | 66 | yes. **64**, under cap |
| `tools/art-bake/sprite.ts` | M | 2 / 1 | 3 | yes. **3**, on cap |
| `tools/art-bake/bake.ts` | M | 3 / 1 | 5 | yes. **4**, under cap |
| `tests/tools/art1b2-barrel-shadows.test.ts` | M | 4 / 4 | 8 | yes. **8**, on cap |
| `tests/tools/art1c1-stamps-bush.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/art1c2-oak-fence.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/art1d2-house-top.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/art1d3-units.test.ts` | A | 37 / 0 | 37 | yes. **37**, on cap (sha256 `7be09790c2bd5f149852919027d0c101e614592376d02c01451df4830d1ee66d`, verbatim) |
| **Total** | 9 files | 262 / 9 | 277 | **271** |

## (c) Key code and git commands

Product at `b8a0b2e3` versus first parent `a5dd77cc` (ChatA's base):

```
git diff --stat a5dd77cc b8a0b2e3 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff a5dd77cc b8a0b2e3 -- <path>
```

`src/` is unchanged. `tests/` at the code head, the tip and the merge is byte-identical to the re-trial tree `a1b73e32`. `tools/art-bake/sprite.ts` and `tools/art-bake/bake.ts` also match the trial. Two tools files do not: `recipes/units.ts` and `stamps-unit.ts`. QA's attribution, summarised from `docs/qa/step-art1d3-r1-review.md`, is the Flag 1 ruling in (a): accepted after a behaviour check of both trees; `knight` at 32 and 48 for blue, red and the default team, `boy` and `farmer` at 32 and 48, and the `KNIGHT`, `FACE`, `FACE_LEG` and `HAT` exports (14 cases, 0 diffs); bake output, manifest and all PNGs from the two trees byte-equal.

- `tools/art-bake/stamps-unit.ts` (new, 149 lines, **149 / 152**; the trial was 152 / 152). `KNIGHT`, `FACE_LEG`, `FACE` and `HAT`. The grid rows are the Python rows, one per line (not joined). The shortfall versus the trial is two dropped comment lines, a blank, and a reordered import. QA: the exported grids and `FACE_LEG` are equal to the trial's.
- `tools/art-bake/recipes/units.ts` (new, 64 lines, **64 / 66**; the trial was also 64 / 66). `knight`, `boy` and `farmer`. The knight's `k` is `(tile / 32) * 1.4`; the boy and farmer use `(tile / 32) * 1.45`. The shadow polygons are y-down, with no negation. The farmer's dead leather band is not drawn (Ruling 3). Helpers are inlined or moved (footy via a loop; the GEAR legend inlined; the boy's hair and the farmer's straw ellipses moved into `body()` by shirt). QA's units.ts ruling (14 cases, 0 diffs) is in (a).
- `tools/art-bake/sprite.ts` (213 lines, **3 / 3**, on cap; same bytes as the trial). `place` gains a trailing `keep: string | null = null` and one skip line, right after `const p`. Existing bodies are otherwise unchanged.
- `tools/art-bake/bake.ts` (61 lines, **4 / 5**, under cap; same bytes as the trial). Gains `UNITS`; `RECIPES` is `{ ...CORE, ...HOUSES, ...UNITS }`, so the units sit after the houses.
- `tests/tools/art1b2-barrel-shadows.test.ts` (48 lines, **8 / 8**, on cap): the four lines the guide quotes, so the ART1b2 test still passes with the units in `RECIPES` and the re-pinned hashes `7ae71cfa…` (`[32, 48]`) and `686955bc…` (`[32]`). Same bytes as the trial.
- `tests/tools/art1c1-stamps-bush.test.ts` (74 lines, **2 / 2**, on cap): the one line the guide quotes, so the ART1c1 test still passes with the units in `RECIPES`. Same bytes as the trial.
- `tests/tools/art1c2-oak-fence.test.ts` (44 lines, **2 / 2**, on cap): the one line the guide quotes, so the ART1c2 test still passes with the units in `RECIPES`. Same bytes as the trial.
- `tests/tools/art1d2-house-top.test.ts` (42 lines, **2 / 2**, on cap): the one line the guide quotes, so the ART1d2 test still passes with the units in `RECIPES`. Same bytes as the trial.
- `tests/tools/art1d3-units.test.ts` (new, 37 lines, **37 / 37**, on cap): kit file, verbatim, sha256 `7be09790…`. Two tests: the knight, boy and farmer bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the houses in `RECIPES`, and the red-team knight; the knight, face and hat grids are byte for byte the Python's, and `place()` with `keep` draws only over that material.

Hand-back at the merge: `handback/step-art1d3-units/r1/HANDBACK.md` (124 lines, sha256 `ae0fb14cbca252a1633c1f57ac22c8dc03a3316e0ae4f9f71180b441ca3f14f1`, blob `ad505682f22d9525713da4be1c1d7b3877856a5e`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions & deviations, and Next step.

## (d) What went wrong, in order, and the fix

1. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in two `tools/art-bake/` files, as listed in (c): `recipes/units.ts` and `stamps-unit.ts`. `src/`, `tests/`, `sprite.ts` and `bake.ts` match the trial. The landed count is 271 rather than the trial's 274, under the 277 limit. Each file is within its cap; the `stamps-unit.ts` grid rows are still one per line. QA's attribution, summarised from `docs/qa/step-art1d3-r1-review.md`, is the Flag 1 ruling in (a): 14 behaviour cases with 0 diffs; bake output, manifest and PNGs byte-equal. No product change was required. One builder round, no rework.
2. **Counted 271 versus trial 274, accepted as Flag 2.** The shortfall is trimmed comments in `stamps-unit.ts` (149 versus cap 152). It is under cap and no rows were joined.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the Flag 1 ruling summarised in (a), in `docs/qa/step-art1d3-r1-review.md`, including the 14 behaviour cases with 0 diffs, and byte-equal bake output and PNGs.
- A later step's trial that sits on an unpublished predecessor trial is void once that predecessor lands a rewrite. Re-trial on the real merge sha and re-issue the expected tree and the counted lines (already done here: the r3 re-trial on `0594f6e7`, after the r2 must-fix). ChatA may still land a rewrite of the re-trial text; that is then a behaviour ruling, as in (d) 1, not a void trial.
- QA listed no new nits for this step. The ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `b8a0b2e3` (or at `15b02d16`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1229 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py         # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art1d3-units && sha256sum -c SHA256SUMS
git diff --numstat a5dd77cc b8a0b2e3 -- . ':!handback/**' ':!docs/**' ':!README.md'
# 262 / 9 = 271, 9 files, each within its cap
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty-six lines (crate … house-wood, then knight, boy, farmer); manifest hash 7ae71cfa…
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `7be09790c2bd5f149852919027d0c101e614592376d02c01451df4830d1ee66d`.

## QA non-blockers carried forward

QA's ART1d3 review (`docs/qa/step-art1d3-r1-review.md`) lists no new carries for this step.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** the knight (b-r5 pose D), the boy and the farmer, registered after the houses in `RECIPES`; the manifest hash re-pinned to `7ae71cfa…`. ART1d is complete (all 3 parts: the house body, the house top, and the units). The nine earlier art-step carries stay open.

**To ART1e:** FLOWER stamps and the ground recipe, after this merge; product at `b8a0b2e3`; current main `15b02d16` is that merge plus the r1 QA review doc. The knight's other poses and a red-team `RECIPES` entry stay out.

## Blob check

Each file must have exactly this git blob id at `b8a0b2e3`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/stamps-unit.ts` | `7d4f4fa110564210093de6de90704ec75409ebc6` | 149 |
| `tools/art-bake/recipes/units.ts` | `ca37a4b03d6fcb40ddc94f708a6fbcc4f4492f41` | 64 |
| `tools/art-bake/sprite.ts` | `6c1641baf8414eb02c062c0c3ea826e959343262` | 213 |
| `tools/art-bake/bake.ts` | `c4b4af7fd147845affd8b9fe2260a5eb3a422470` | 61 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | `db53a5190a5a3b3e86c8d1943e32ff42452bb760` | 48 |
| `tests/tools/art1c1-stamps-bush.test.ts` | `5f514556b857a46518162cfbf7c61e71d424f704` | 74 |
| `tests/tools/art1c2-oak-fence.test.ts` | `c278ef94c4febd435966ad584c1aeebb2f7c77c2` | 44 |
| `tests/tools/art1d2-house-top.test.ts` | `0cbb624de1fbf1b76725dee652d183c947d3e322` | 42 |
| `tests/tools/art1d3-units.test.ts` | `ed2ca98532e4e1fad0252a044683e91f9b0ccd6e` | 37 |

## Appendix: full code as merged (step ART1d3, PR #127)

New files are `git show b8a0b2e3887580ec02348bd2f22c7439a1e90211:<path>` in full. Edited files are `git diff a5dd77ccd1f910355343a2d14e8d2eb7a66b4dba b8a0b2e3887580ec02348bd2f22c7439a1e90211 -- <path>`, which is the same product diff as against ChatA's base `a5dd77cc`.

### `tools/art-bake/stamps-unit.ts` (new)

```ts
import type { Legend } from "./sprite.ts";
import type { Pair } from "./stamps-house.ts";
import { G } from "./stamps.ts";
export const KNIGHT: Pair = { 32: G(`
...................db.................
..................dcb.................
..................cca.................
..................cca.................
..................dba.................
.................ccb..................
................66cb66................
..............6677766665..............
..............6677666654..............
.............666776655545.............
.............666655554443.............
.............544444433333.............
.............044444443322.............
.............000400000322.............
.............544444443322.............
.........6626444444443322.............
........66611344444443322265..........
........667612233344332226152.........
........5455511222233336661415........
........3443331111133366661412........
........5611155546554444431412........
.........2YYY11535544433331413........
........YYDYYYY134433325451412........
.......YDDDYDDYy1433322333141.........
......YDDDDYDDDYy133321111641.........
......YDDDDYDDDYy1322211.2643.........
......YYYYZZYDDYy1221111Z5643.........
......YDDDZZYYYYyacccbbay565Y.........
......YDDDDYDDDYylmmmLLLl5543.........
.......YDDYYDDDYxlmmLLLLl3332.........
........YDYYDDYylmmmLLLLL.xx..........
.........YYYYYylmmmmLLLLL.............
.............21111m111322.............
.............63232..43321.............
............543321..53321.............
............643321..43332.............
............63332...43332.............
............63232...43332.............
............66321....6332.............
............5443.....5433.............
.....................422..............
......................................
......................................
`), 48: G(`
...........................dcb........................
..........................cdca........................
..........................dcba........................
..........................ccba........................
..........................dcba........................
.........................cccb.........................
.........................ccba.........................
.........................dcba.........................
.........................ccba.........................
.......................62dcba66.......................
.....................6677dc666666.....................
....................66777776666555....................
...................6667777666665555...................
..................666667776666555445..................
..................666667766655555444..................
..................666666655555544443..................
..................655555555554444433..................
..................544444333333322222..................
..................044444433334333222..................
..................000004000000033222..................
..................000004000000033222..................
..................544444000000333222..................
..................544444444444333222...65.............
............666652444444444444333222...63.............
...........66666213444444440443332225..64.............
..........6666661132444444444333323312264.............
..........656776611223333322233222266616425...........
..........4455655513122222222333666666164144..........
..........4333444441311111333333666776163143..........
..........6344443333133333333335655655162122..........
..........5573333335665536555444444431662122..........
...........411111115555355554443444431662154..........
............YYYYYYY1155355444443333331662132..........
..........YYYYYYYYYYY14344443333335551661222..........
.........YYYDDDYYDYYYy14433333222443316512............
.........YDDDDDYDDDYYYy1443333322222216513............
........YYDDDDDYDDDDYYy1333333221111316514............
........YDDDDDDYDDDDDYyy13332222111.4165134...........
........YYDDDDDYDDDDDYYy13322211111.6564432...........
........YYYYYYZZZDDDDDYx1222211111aZ5564432...........
........YDDYYYZZZYYYYYYx122111111aYYY57443............
........YDDDDDZZZYYYYYYxaccccccbbaal5565YZZ...........
........YDDDDDYYDDDDDDYxacbbbbmLLLLl56654yy...........
........YYDDDDYYDDDDDYYxlmmmLLLLLLLl343322............
.........YYDDDYYDDDDDYylmmmmLLLLLLLl333322............
..........YYDDYYDDDDYYxlmmmmLLLLLLLL.3222.............
...........YYDYYDDYYYxlmmmmmLLLLLLLL..yy..............
............YYYYYYYyllmmmmmmLLLLLLL1..................
.................Y11111LLLLLLLL13222..................
..................64322111..21133222..................
.................553323221..43333221..................
.................63432321...43333321..................
.................54332321...44433321..................
.................64332321....4333321..................
.................6432322.....4333321..................
.................6332321.....43333213.................
................55332321.....43333222.................
................66332321.....33333221.................
...............66665543......6665542..................
...............54543221......4544322..................
.................3222........423222...................
......................................................
......................................................
......................................................
`) };
export const FACE_LEG: Legend = { K: ["skin", 4], k: ["skin", 3], n: ["skin", 2], m: ["skin", 1], e: ["hair", 0], E: ["fl_white", 0] };
export const FACE: Pair = { 32: G(`
KKkkkkk
Kekkkek
kkknkkk
.kkmkk.
`), 48: G(`
.KKKkkkkkk.
KKKkkkkkkkk
KkeEkkkeEkk
kkeekkkeekk
kkkkknkkkkk
.kkkmmmkkk.
..kkkkkkk..
`) };
export const HAT: Pair = { 32: G(`
......4443332......
.....444333322.....
.....bbbbbbbbb.....
..443333333332221..
4433333333322222110
.11222222221111100.
...000000000000....
`), 48: G(`
...........444433...........
.........44443333322........
........4443333333222.......
........4433333333222.......
........bbbbbbbbbbbbb.......
....4444333333333333222211..
.44443232323232323232222111.
443333333333333333322222111.
.1122222222222222222211110..
...11111111111111111110000..
......00000000000000000.....
`) };
```

### `tools/art-bake/recipes/units.ts` (new)

```ts
import { at, roundEven, sphere } from "../blocks.ts";
import { canvasSprite, ellipse, newCanvas, place, rect, type Canvas, type Made, type Tile } from "../sprite.ts";
import { FACE, FACE_LEG, HAT, KNIGHT } from "../stamps-unit.ts";

const CX = 11;
const FY = 29;
export type Team = "blue" | "red";

export function knight(tile: Tile, team: Team = "blue"): Made {
  const k = (tile / 32) * 1.4;
  const grid = KNIGHT[tile];
  let y = -1;
  for (let i = 0; i < grid.length; i++) y = at(grid, i).replaceAll(".", "") !== "" ? i : y;
  const footy = (y < 0 ? 0 : y + 1);
  const footx = tile === 48 ? 27 : 19;
  const c = newCanvas(at(grid, 0).length / k, (footy + 1) / k, footx / k, footy / k, k);
  const leg: Record<string, readonly [string, number]> = {
    x: ["gold", 0], y: ["gold", 1], Y: ["gold", 2], Z: ["gold", 3],
    a: ["plume", 0], b: ["plume", 1], c: ["plume", 2], d: ["plume", 3],
    l: ["leather", 0], L: ["leather", 1], m: ["leather", 2], M: ["leather", 3],
  };
  for (let i = 0; i < 5; i++) leg[at(["A", "B", "C", "D", "E"], i)] = [`team_${team}`, i] as const;
  place(c, 0, 0, grid.slice(0, footy + 1), "steel8", leg);
  return { sprite: canvasSprite(c), k, shadow: [["e", 0.6, -0.4, 8.6, 2.6]] };
}
function body(c: Canvas, shirt: string): void {
  for (const sd of [-1, 1]) rect(c, CX + sd * 2 - 1.3, FY - 6, CX + sd * 2 + 1.3, FY, "pants", (_x, _y, nx, ny) => ny > 0.75 ? 0.15 : 0.65 - 0.4 * nx);
  ellipse(c, CX, FY - 10, 4.8, 4.8, shirt, (_x, _y, nx, ny) => 0.15 + 0.85 * sphere(nx, ny));
  for (const sd of [-1, 1]) ellipse(c, CX + sd * 4.8, FY - 9.5, 1.5, 3, shirt, (_x, _y, nx, ny) => 0.1 + 0.8 * sphere(nx, ny));
  ellipse(c, CX, FY - 16, 3.6, 3.6, "skin", (_x, _y, nx, ny) => 0.25 + 0.75 * sphere(nx, ny));
  for (const sd of [-1, 1]) rect(c, CX + sd * 1.4 - 0.5, FY - 16, CX + sd * 1.4 + 0.5, FY - 15, "hair", 0.05);
  if (shirt === "shirt_green") {
    ellipse(c, CX, FY - 18, 3.9, 2.6, "hair", (_x, _y, nx, ny) => 0.2 + 0.8 * sphere(nx, ny));
  }
  if (shirt === "shirt_red") {
    ellipse(c, CX, FY - 18.2, 7.2, 2.6, "straw", (_x, _y, nx, ny) => 0.25 + 0.7 * sphere(nx, ny * 0.6));
    ellipse(c, CX, FY - 20, 4.0, 2.8, "straw", (_x, _y, nx, ny) => 0.35 + 0.65 * sphere(nx, ny));
  }
}
function face(c: Canvas, tile: Tile): void {
  const grid = FACE[tile];
  place(c, roundEven(CX * c.k - at(grid, 0).length / 2), roundEven((FY - 15.4) * c.k - grid.length / 2), grid, null, FACE_LEG, false, 0, "skin");
}
export function boy(tile: Tile): Made {
  const k = (tile / 32) * 1.45;
  const c = newCanvas(22, 32, CX, FY, k);
  body(c, "shirt_green");
  face(c, tile);
  return { sprite: canvasSprite(c), k, shadow: [["e", 1.5, -0.3, 6.5, 2.4]] };
}
export function farmer(tile: Tile): Made {
  const k = (tile / 32) * 1.45;
  const c = newCanvas(22, 32, CX, FY, k);
  body(c, "shirt_red");
  face(c, tile);
  for (let i = 0; i < c.mat.length; i++) {
    if (c.mat[i] === "straw") {
      c.mat[i] = null;
    }
  }
  const hat = HAT[tile];
  place(c, roundEven(CX * c.k - at(hat, 0).length / 2), roundEven((FY - 15.6) * c.k) - hat.length, hat, "straw", { b: ["leather", 1] });
  return { sprite: canvasSprite(c), k, shadow: [["e", 1.5, -0.3, 6.5, 2.4]] };
}
```

### `tools/art-bake/sprite.ts` (edited)

```diff
diff --git a/tools/art-bake/sprite.ts b/tools/art-bake/sprite.ts
index 880153d..6c1641b 100644
--- a/tools/art-bake/sprite.ts
+++ b/tools/art-bake/sprite.ts
@@ -173,7 +173,7 @@ export function area(c: Canvas, inside: (x: number, y: number) => boolean, mat:
   }
 }
 export type Legend = Readonly<Record<string, readonly [string, number]>>;
-export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0): void {
+export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0, keep: string | null = null): void {
   for (let j = 0; j < grid.length; j++) {
     const line = at(grid, j);
     const row = flip ? [...line].reverse() : [...line];
@@ -203,6 +203,7 @@ export function place(c: Canvas, x0: number, y0: number, grid: readonly string[]
       const top = ramp(name).length - 1;
       const st = clamp(base + shift, 0, top);
       const p = y * c.w + x;
+      if (keep !== null && at(c.mat, p) !== keep) continue;
       c.mat[p] = name;
       c.sh[p] = Math.fround(st / Math.max(top, 1));
       c.step[p] = st;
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
export type Legend = Readonly<Record<string, readonly [string, number]>>;
export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0, keep: string | null = null): void {
  for (let j = 0; j < grid.length; j++) {
    const line = at(grid, j);
    const row = flip ? [...line].reverse() : [...line];
    const y = y0 + j;
    if (y < 0 || y >= c.h) continue;
    for (let i = 0; i < row.length; i++) {
      const ch = at(row, i);
      const x = x0 + i;
      if (ch === "." || x < 0 || x >= c.w) continue;
      const digit = ch >= "0" && ch <= "9";
      let name: string;
      let base: number;
      if (digit) {
        if (mat === null) {
          throw new Error("art-bake: stamp digit has no material");
        }
        name = mat;
        base = Number(ch);
      } else {
        const hit = legend === null ? undefined : legend[ch];
        if (hit === undefined) {
          throw new Error(`art-bake: stamp letter "${ch}" is not in the legend`);
        }
        name = at(hit, 0) as string;
        base = at(hit, 1) as number;
      }
      const top = ramp(name).length - 1;
      const st = clamp(base + shift, 0, top);
      const p = y * c.w + x;
      if (keep !== null && at(c.mat, p) !== keep) continue;
      c.mat[p] = name;
      c.sh[p] = Math.fround(st / Math.max(top, 1));
      c.step[p] = st;
      c.nolin[p] = false;
    }
  }
}
```

### `tools/art-bake/bake.ts` (edited)

```diff
diff --git a/tools/art-bake/bake.ts b/tools/art-bake/bake.ts
index 7cc4836..c4b4af7 100644
--- a/tools/art-bake/bake.ts
+++ b/tools/art-bake/bake.ts
@@ -11,13 +11,15 @@ import { oak } from "./recipes/oak.ts";
 import { bush } from "./recipes/bush.ts";
 import { fence } from "./recipes/fence.ts";
 import { house } from "./recipes/house-top.ts";
+import { boy, farmer, knight } from "./recipes/units.ts";
 import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 
 const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
 const NATURE = { oak, bush, fence };
 const HOUSES = { "house-red": (tile: Tile) => house(tile, "roof_red", 1), "house-slate": (tile: Tile) => house(tile, "roof_slate", 2), "house-wood": (tile: Tile) => house(tile, "roof_wood", 3) };
 const CORE = { ...PROPS, ...NATURE };
-export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...CORE, ...HOUSES };
+const UNITS = { knight: (tile: Tile) => knight(tile, "blue"), boy, farmer };
+export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...CORE, ...HOUSES, ...UNITS };
 export const DEFAULT_TILES: readonly Tile[] = [32];
 export type Baked = { readonly sprite: Sprite; readonly k: number; readonly shadow: readonly Shadow[]; readonly rgba: Uint8Array; readonly sha256: string };
 export type ManifestRow = { readonly name: string; readonly tile: Tile; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly sha256: string };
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
import { house } from "./recipes/house-top.ts";
import { boy, farmer, knight } from "./recipes/units.ts";
import { colourise, type Made, type Shadow, type Sprite, type Tile } from "./sprite.ts";

const PROPS = { crate: crate6, barrel: barrel6, rock, lantern };
const NATURE = { oak, bush, fence };
const HOUSES = { "house-red": (tile: Tile) => house(tile, "roof_red", 1), "house-slate": (tile: Tile) => house(tile, "roof_slate", 2), "house-wood": (tile: Tile) => house(tile, "roof_wood", 3) };
const CORE = { ...PROPS, ...NATURE };
const UNITS = { knight: (tile: Tile) => knight(tile, "blue"), boy, farmer };
export const RECIPES: Readonly<Record<string, (tile: Tile) => Made>> = { ...CORE, ...HOUSES, ...UNITS };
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
index 05a0ff5..db53a51 100644
--- a/tests/tools/art1b2-barrel-shadows.test.ts
+++ b/tests/tools/art1b2-barrel-shadows.test.ts
@@ -13,7 +13,7 @@ const PINS = [
 ] as const;
 
 test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
@@ -37,11 +37,11 @@ test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's
     const rows = bakeAll(dir, [32, 48]);
     const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
     assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
-    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48"]);
+    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48", "knight-32", "knight-48", "boy-32", "boy-48", "farmer-32", "farmer-48"]);
     assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
-    assert.equal(man.hash, "6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599");
+    assert.equal(man.hash, "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0");
     bakeAll(dir);
-    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "46d597bfa28e66f3f47d265fd9e03da0c9d021393f356db8d519866890beea9c");
+    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6");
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
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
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
    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48", "knight-32", "knight-48", "boy-32", "boy-48", "farmer-32", "farmer-48"]);
    assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
    assert.equal(man.hash, "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0");
    bakeAll(dir);
    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
```

### `tests/tools/art1c1-stamps-bush.test.ts` (edited)

```diff
diff --git a/tests/tools/art1c1-stamps-bush.test.ts b/tests/tools/art1c1-stamps-bush.test.ts
index 1e71103..5f51455 100644
--- a/tests/tools/art1c1-stamps-bush.test.ts
+++ b/tests/tools/art1c1-stamps-bush.test.ts
@@ -15,7 +15,7 @@ import { stepOf } from "../../tools/art-bake/palette.ts";
 const sha = (rgba: Uint8Array): string => createHash("sha256").update(rgba).digest("hex");
 
 test("ART1c1 port check: the bush bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the ART1b props in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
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
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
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

### `tests/tools/art1c2-oak-fence.test.ts` (edited)

```diff
diff --git a/tests/tools/art1c2-oak-fence.test.ts b/tests/tools/art1c2-oak-fence.test.ts
index 5efc992..c278ef9 100644
--- a/tests/tools/art1c2-oak-fence.test.ts
+++ b/tests/tools/art1c2-oak-fence.test.ts
@@ -17,7 +17,7 @@ const PINS = [
 const sha = (made: Made): string => createHash("sha256").update(colourise(made.sprite)).digest("hex");
 
 test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
   for (const pin of PINS) {
     const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
```

As merged:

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
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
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

### `tests/tools/art1d2-house-top.test.ts` (edited)

```diff
diff --git a/tests/tools/art1d2-house-top.test.ts b/tests/tools/art1d2-house-top.test.ts
index 00fe822..0cbb624 100644
--- a/tests/tools/art1d2-house-top.test.ts
+++ b/tests/tools/art1d2-house-top.test.ts
@@ -18,7 +18,7 @@ const PINS = [
 const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");
 
 test("ART1d2 port check: the red, slate and wood houses bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the fence in RECIPES, and another seed changes them", () => {
-  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood"]);
+  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
   for (const pin of PINS) {
     const { sprite, sha256, k, shadow } = bakeOne(pin.name, pin.tile);
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
```

As merged:

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { chimneyGrid, house } from "../../tools/art-bake/recipes/house-top.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";
import { EAVE_KICK, FINIAL } from "../../tools/art-bake/stamps-top.ts";

// From the kit's ref/ref-art1d2.py: the frozen B r6b house (recipes.py house, b-r3 house3, b-r3b house3b, b-r6b house6).
const PINS = [
  { name: "house-red", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
  { name: "house-red", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "9a3a094bcc0f209eadd603f7885e4f04775b99261ccec21265080b69d564d802" },
  { name: "house-slate", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "7c6270606547211c09ebc1e96bb8e175acebcdb327171847f50c871b35a00572" },
  { name: "house-slate", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "345030dee639320581a6ff14e46919b4273565996aeabf3f74912379136b101b" },
  { name: "house-wood", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "9b6f8c9bba930ac44c7dfa536e84406ee2728f50122b7d8fdc01320a162ddd3f" },
  { name: "house-wood", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "030579657d1ec2ebc258c4248751ba56778208878503d56f1f54ac120b9b3dd0" },
] as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d2 port check: the red, slate and wood houses bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the fence in RECIPES, and another seed changes them", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256, k, shadow } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.tile / 32], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
  }
  const seed9 = [["roof_red", 32], ["roof_red", 48], ["roof_slate", 32], ["roof_slate", 48], ["roof_wood", 32], ["roof_wood", 48]] as const;
  assert.deepEqual(seed9.map(([roof, tile]) => sha(colourise(house(tile, roof, 9).sprite))), [
    "24a1c6ca1d525145cf9026eeda2dcdcc80bbe324905401d3ff95c68eabc457a3",
    "aca62fa6e405d139fd9f3c7bd13436439b5fab7d0437a3765b33a82c236ca926",
    "9643e898d0b1158556910046e29780e0e27d4549f4111eb9cc95029ad6a8331c",
    "91e66915b078bc7fb388a9a400612a792aa9fda1bf1f0d4ec3b77b99ae5ddcdd",
    "4904dfee37de0c1931084d1494a53ea01d8aec8b7067cab4eb9b2df19d035f15",
    "b21da22d41461de7f57a280f564b5a7884cab1b35e9e0f56a4e53991e77c3836",
  ]);
});

test("ART1d2 stamps and chimney: the finial and eave-kick grids and the chimney's step grid at both sizes are byte for byte the Python's", () => {
  assert.equal(sha(JSON.stringify({ FINIAL: { 32: FINIAL[32], 48: FINIAL[48] }, EAVE_KICK: { 32: EAVE_KICK[32], 48: EAVE_KICK[48] } })), "eee1c0bb29c79090537dc837efbf55d32ed3f9106a2b23e30d06ef2ee92c977c");
  assert.equal(sha(JSON.stringify({ 32: chimneyGrid(32), 48: chimneyGrid(48) })), "44f2d9ec042a43f6e163f72d568c46711bd90081a662f6c80773f4f1737c6377");
});
```

### `tests/tools/art1d3-units.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { knight } from "../../tools/art-bake/recipes/units.ts";
import { colourise, newCanvas, place } from "../../tools/art-bake/sprite.ts";
import { FACE, FACE_LEG, HAT, KNIGHT } from "../../tools/art-bake/stamps-unit.ts";

// From the kit's ref/ref-art1d3.py: the frozen B r6b chain (b-r5 knight5 pose D, b-r3 unit3 with the r3 face and straw hat over recipes.py unit).
const PINS = [
  { name: "knight", tile: 32, w: 38, h: 42, foot: [19, 41], k: 1.4, sha: "95668bd6c1a8a8669e195825f678d13792be7f761d3b9486e38cfab6517424d2" },
  { name: "knight", tile: 48, w: 54, h: 62, foot: [27, 61], k: 2.0999999999999996, sha: "f16db1267bfadac1a41c7fe2395e5747951776baa519cc86a8660847323db1f9" },
  { name: "boy", tile: 32, w: 32, h: 46, foot: [16, 42], k: 1.45, sha: "2eaa26fa4af5a7e97be7b049a924289933d2532f3dd91055c0ae28e4558855fc" },
  { name: "boy", tile: 48, w: 48, h: 70, foot: [24, 63], k: 2.175, sha: "99f4608180f0418f9e9b7dc2e0e9622f5e6fd4ded3d915e6d6d712aa3bf72ce4" },
  { name: "farmer", tile: 32, w: 32, h: 46, foot: [16, 42], k: 1.45, sha: "195407769ed073c3b10eefd1ad6e93b11ca29e85a9e2ce9bbc05e73c38733cc4" },
  { name: "farmer", tile: 48, w: 48, h: 70, foot: [24, 63], k: 2.175, sha: "ae64592df2147cdf179970a9b31b5a29c63974ffce97b5192c7a5b4ac0e05226" },
] as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d3 port check: the knight, boy and farmer bake pixel for pixel the same as the B r6b Python at 32 and 48 px, after the houses in RECIPES and the red-team knight", () => {
  assert.deepEqual(Object.keys(RECIPES).slice(7), ["house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256, k, shadow } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.k], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [pin.name === "knight" ? ["e", 0.6, -0.4, 8.6, 2.6] : ["e", 1.5, -0.3, 6.5, 2.4]]);
  }
  assert.deepEqual(([32, 48] as const).map((tile) => sha(colourise(knight(tile, "red").sprite))), ["f23cd9df46983e52c4f5ae7ba11f6695709371853fa2c862322f7bf77a7e5dda", "6f4702b0eb1644ba8ea195663b5980ac26eb7c8aba1830cc80e310cbcdbb30aa"]);
});

test("ART1d3 stamps and keep: the knight, face and hat grids are byte for byte the Python's, and place() with keep draws only over that material", () => {
  assert.equal(sha(JSON.stringify({ KNIGHT: { 32: KNIGHT[32], 48: KNIGHT[48] }, FACE_LEG, FACE: { 32: FACE[32], 48: FACE[48] }, HAT: { 32: HAT[32], 48: HAT[48] } })), "04675596d0ca24f71fe6ea95b77549f1eb8c4ad20664eba8b1d4e14b7c21fcc6");
  const c = newCanvas(2, 1, 0, 0, 1);
  c.mat[0] = "skin";
  place(c, 0, 0, ["KK"], null, FACE_LEG, false, 0, "skin");
  assert.deepEqual([c.mat, c.step[0], c.step[1]], [["skin", null], 4, -1]);
});
```

