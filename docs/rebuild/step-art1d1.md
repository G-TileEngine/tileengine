# step-art1d1: the B r3 house body: shingle variants, ridge, sills and window boxes, and the legend stamp writer

The rebuild record for ART1d1 (step-art1d1-house-body). Part 1 of 3 of the maker overhaul plan's ART1d (`docs/maker/ux/maker-overhaul-plan.md` L78, order L88, recipe port L153–L157, as the r1 guide on the kit-push base `0a778b79` cites them; those cites still land on the same lines on plan r9a at the merge first parent `0a1f0dc3`). Counted **356** lines (the trial was 377; the limit is 383).

This step adds the B r3 house body (shingle variants, ridge, sills and window boxes) with its stamp grids and the legend stamp writer `place`, pixel for pixel at 32 and 48 px for the three roofs. `houseBody` is chimney-free. No recipe is registered: `RECIPES`, the bake output and the manifest hash do not change. No app, maker, play, format or `map.tile` change. Shadow shapes are y-down from the foot, per DSK ruling `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`.

Guide: `docs/maker/steps/step-art1d1-house-body.md` r1 (sha256 `f38dd3fc6a5b661aca64af142306b97e17267fe797ee27b10c7a08f2735f2bb5`, 143 lines, blob `39f6b488605980383bc78d7fe63306cab6b5d5e3`), already on the kit-push base and on ChatA's base.

Kit: `handoff/steps/tests/step-art1d1-house-body/` (17 files; `SHA256SUMS` sha256 `070775e426501ec5d065154f5562a9f5cda32c2fd602f713f7cc5f4c71bf1345`, 16 lines, blob `d305bfcbf9beea3be0d2eb17112578e28c852eef`; the shipped test, `plants-art1d1.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `b402fbee21fed789fbe4620250a774edf1b90600` (29 Nov 22:00:50, tree `ac2991dcf7ff621fdd81b346c8f68d373818aeb2`). ChatA's branch base. Docs only on the kit-push `0a778b79` (roadmap r16 and plan r9, DSK r16 and F4b rulings, QA r16 reviews). Product (`tests/`, `tools/`, `src/`) matches `0a778b79` and the trial base `c55d59f9` |
| Trial | EA trialled the step on `c55d59f9b01a1afd83beb3cc01059ce8963a77d1` (the ART1c2 record), tree `ba564f60b698e65e47c30348f2a75864e9c27ddb`. The trial commit named in the kit index is `c07380c518b0f630c8dd42d0236bac0b0e5cf335` (the commit is not in this clone; the tree is present). Counted 377/383 (+376/−1), floor 1225, plants 31/31 (QA's kit review `docs/qa/step-art1d-kit-review.md`). Product (`tests/`, `tools/`, `src/`) at `b402fbee` is identical to `c55d59f9` and to `0a778b79`, so the same 5 product files apply on ChatA's base |
| Paste | Original kit paste sha256 `e7f17d72544e7ec643926932fc9b75ebb2202f928eb8184752a114a9dbca3533`, 11 lines, named base `c55d59f9`. The send-ready copy (sha256 `460d3842abcf039848174adecad106ce32051b0078ed02ae192330bea783d2d3`, 11 lines) differs only in the Base line, which names the kit-push `0a778b791b883606b8721aba98c86c49cbb94204`. Later CoS notes (not a further paste edit) moved the branch point, docs only, through `b402fbee`, `f0274fab06d66ebcf15db180c6c87654cfa8de2a` and `0a1f0dc367c24c1b4dfa99a9ae7139bea6c9aac7`. ChatA branched from `b402fbee` |
| Guide | `docs/maker/steps/step-art1d1-house-body.md` r1, sha256 `f38dd3fc…`, 143 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art1d1-house-body/`, 17 files, `SHA256SUMS` sha256 `070775e4…`, already on the kit-push (byte-identical; not re-pushed). `plants-art1d1.py` sha256 `3ba46b4bc260b2c9b07b22958fdc563f7e401bdcf108a2003c83ca9db866c06f`, 54 lines, blob `55b326f8306768068c37032ad4fae35c64bdabbe`, 31 plants |
| Kit reviews | `docs/qa/step-art1d-kit-review.md`, sha256 `d29b04eb773a64a346b24eb8c53af908595f9b72394c88ee19105d5744c170c4`, 22 lines, blob `bab0962a4f4da63cc13c89735626b1efff5ebd91`, OK TO SEND for the ART1d kit (all 3 parts; only ART1d1 was pushed in that batch). Already on `0a778b79` |
| Branch r1 | `step/step-art1d1-house-body-r1-chatA` from `b402fbee`. Code head `5243f7cacf21dd4b513ecb0d25e7f973900cae8e` (29 Nov 22:45:41, tree `2108d8a071c1f2e47d9f70282570b51010f320dd`), tip `cacd48e27cd48b6058500be0212100a5e8e7d402` (22:46:55, tree `b458b80f3aa1e12d19943991ec14dee775773ade`, hand-back only). Counted **356** lines (trial 377, under the 383 limit). One builder round, no rework. PR **#125**. `src/`, `tests/`, `stamps.ts` and `bake.ts` are byte-identical to the trial tree `ba564f60`; three tools files are not (`recipes/house.ts`, `sprite.ts`, `stamps-house.ts`). QA's rulings on that drift, summarised from `docs/qa/step-art1d1-review.md`: **Flag 1, tools files differ from EA trial `ba564f60`: ACCEPTED.** QA ruled on behaviour, not text. QA put the trial's `sprite.ts`, `stamps-house.ts` and `recipes/house.ts` beside the builder's and compared the output. Both read the same `blocks.ts`, `palette.ts`, `rng.ts` and `stamps.ts`, which are unchanged from the trial. `bodyCanvas` for 32 and 48 px, red, slate and wood roofs, and seeds 0 to 59 (360 canvases): `mat`, `step`, `sh` and `nolin` are identical in every pixel. The `houseBody` sprites are identical too. The `stamps-house.ts` exports are equal as data, and the export names match the trial in both modules. Line by line, the differences are equivalent (helpers inlined in the same draw order with the same seed offsets; `0.62 - 0.25*(c?1:0)` equals `0.62 - (c?0.25:0)`; the ridge loop `x0 < A - ridge + 1` is the same as `x0 <= A - ridge` on integers; shingle medians match; the moss step is now clamped and 5 and 3 are unchanged on the 9-step leaf ramp). `place()`: the digit range test is the same as `/^[0-9]$/` on one character. The error text changed; the shipped test asserts `/not in the legend/` and `/no material/`, and both still match. `area` only moved. **Flag 2, counted 356 vs trial 377: ACCEPTED.** It is under every cap, and the grid rows are still one per line. **Flag 3, base `b402fbee` instead of the paste's `0a778b79`: ACCEPTED.** The difference is docs-only, and the merge onto `0a1f0dc3` is clean. Review: `docs/qa/step-art1d1-review.md`, sha256 `05a50c6d9545255ccf431a9fc3460f4031f469db8c6f589869a9021098828ca7`, 33 lines, blob `30ee609a9c0d98bc444bc998dd0ef5efb2d225e7`, OK TO MERGE onto `0a1f0dc3` with `--expect-tree cf6844c5` |
| Merge first parent | `0a1f0dc367c24c1b4dfa99a9ae7139bea6c9aac7` (2 Dec 12:28:38, tree `e3487250ce179d596117811d78935ce810b30d09`). Docs only on ChatA's base `b402fbee`, in two hops: `f0274fab` (roadmap r16a status pass and README) then `0a1f0dc3` (F4 Units tool cut: roadmap r16b, plan r9a, style-spec, IDEAS row, QA review). Product (`tests/`, `tools/`, `src/`) is identical to ChatA's base |
| Merge | PR #125, merge commit `5397d94ae01ae128c92c44d26525210dac5f086e`, 2 Dec 15:45:38. Tree `cf6844c54f0933e6bf33eefb59ec9d35ae830803` (the tree CoS and QA expected; `git merge-tree` of `0a1f0dc3` and the tip). First parent `0a1f0dc3`, second parent `cacd48e2`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #125: Step ART1d1 r1: The house body`. `merge-pr.sh --expect-tree cf6844c5`: npm test on the merge **1225 pass / 0 fail** |
| Postmerge | PASS (QA). `qa-postmerge.sh 5397d94a… cacd48e2… --qa-tree cf6844c5… --floor 1225`: tree matches QA merge-tree `cf6844c5`; parent2 = picked tip `cacd48e2`; noreply author and committer; `src/`/`tests/`/`tools/` diff merge-base..tip == parent1..merge; pins 5/5 unchanged; npm green 1225 pass / 0 fail (floor 1225); smoke 0 failed. One warning: main moved 1 commit past the merge (`b1251b4a`, the QA review doc only). |
| Tests | 1223 + N=2 (the shipped test `tests/tools/art1d1-house-body.test.ts`, 2 tests, sha256 `e758c92c23a25b4fe02aefa6199bef80a8496c168ac1c96a5454f03ba9eb1885`, 49 lines, verbatim from the kit) = **1225 pass / 0 fail**. The floor after this merge is **1225**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Bake at 32 and 48 prints the same fourteen lines as on the first parent (crate … fence). Manifest hash `9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5` is unchanged: no house recipe is registered. Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status 0a1f0dc3..5397d94a -- <the 5 Files paths>`, which is the same product set as against ChatA's base `b402fbee`. Line counts are `git diff --numstat` against first parent `0a1f0dc3`. Caps are the guide's Files table (L55–L62). The trial was 377 (+376/−1); the landed tree is 356 (+355/−1). The limit is 383. `src/` is unchanged.

| `tools/art-bake/stamps.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tools/art-bake/sprite.ts` | M | 38 / 0 | 38 | yes. **38**, on cap |
| `tools/art-bake/stamps-house.ts` | A | 131 / 0 | 134 | yes. **131**, under cap |
| `tools/art-bake/recipes/house.ts` | A | 136 / 0 | 160 | yes. **136**, under cap |
| `tests/tools/art1d1-house-body.test.ts` | A | 49 / 0 | 49 | yes. **49**, on cap (sha256 `e758c92c23a25b4fe02aefa6199bef80a8496c168ac1c96a5454f03ba9eb1885`, verbatim) |
| **Total** | 5 files | 355 / 1 | 383 | **356** |

## (c) Key code and git commands

Product at `5397d94a` versus first parent `0a1f0dc3` (and versus ChatA's base `b402fbee`, whose product trees match that first parent):

```
git diff --stat 0a1f0dc3 5397d94a -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff 0a1f0dc3 5397d94a -- <path>
```

`src/` is unchanged. `tests/` at the code head, the tip and the merge is byte-identical to the trial tree `ba564f60`. `tools/art-bake/stamps.ts` and `tools/art-bake/bake.ts` also match the trial. Three tools files do not: `recipes/house.ts`, `sprite.ts` and `stamps-house.ts`. QA's attribution, summarised from `docs/qa/step-art1d1-review.md`, is the Flag 1 ruling in (a): behaviour, not text; 360 canvases (`mat`, `step`, `sh` and `nolin` identical in every pixel, and the `houseBody` sprites identical); `stamps-house.ts` exports equal as data; the listed line-by-line equivalences; `place()` error text still matches the shipped test; `area` only moved.

- `tools/art-bake/stamps.ts` (125 lines, **2 / 2**, on cap; same bytes as the trial). `G` is exported; its body is untouched. The existing stamp grids are unchanged.
- `tools/art-bake/sprite.ts` (212 lines, **38 / 38**, on cap; the trial was 36 / 38). Gains `Legend` and `place`, appended after the existing `area`. Existing bodies, including `stamp`, `stampAt` and `area`, are unchanged. The trial placed `place` before `area`. QA's `place()` ruling is in (a).
- `tools/art-bake/stamps-house.ts` (new, 131 lines, **131 / 134**; the trial was 134 / 134). SHINGLE, RIDGE, SILL, BOX and BOX_LEG. The grid rows are the Python rows, one per line (not joined). The shortfall versus the trial is compacted comments and braces; `BOX_LEG` is moved above `BOX` and split across two lines. QA: the exports are equal as data.
- `tools/art-bake/recipes/house.ts` (new, 136 lines, **136 / 160**; the trial was 156 / 160). `bodyCanvas` and `houseBody`; no chimney; no recipe registration. Helpers are inlined in the same draw order, with the same seed offsets (+50 flowers, +300 shingles). The house has no scale (`k = tile / 32`). The shadow is the Python polygon, y-down, with no negation. QA's house.ts ruling (360 canvases; the listed equivalences) is in (a).
- `tests/tools/art1d1-house-body.test.ts` (new, 49 lines, **49 / 49**, on cap): kit file, verbatim, sha256 `e758c92c…`. Two tests: the red, slate and wood house bodies match the Python pixel for pixel at 32 and 48 px, and another seed changes the shingles and flowers; every shingle, ridge, sill and window-box grid is byte for byte the Python's, and `place()` draws a legend, flips, shifts and refuses a letter with no legend entry (law 12).

Hand-back at the merge: `handback/step-art1d1-house-body/r1/HANDBACK.md` (102 lines, sha256 `05823e11b49f52c1ab13a1067fb3c86805ef7e627a6cab35485098d4b7937f6c`, blob `cbe495da30cde21818f2e90ce7ee4cf4cbc467a9`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions & deviations, and Next step.

## (d) What went wrong, in order, and the fix

1. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in three `tools/art-bake/` files, as listed in (c): `recipes/house.ts`, `sprite.ts` and `stamps-house.ts`. `src/`, `tests/`, `stamps.ts` and `bake.ts` match the trial. The landed count is 356 rather than the trial's 377. Each file is within its cap; the total is under 383; the `stamps-house.ts` grid rows are still one per line. QA's attribution, quoted from `docs/qa/step-art1d1-review.md`, is the Flag 1 ruling in (a) (360-canvas pixel equality of `mat`, `step`, `sh` and `nolin`, and identical `houseBody` sprites). No product change was required. One builder round, no rework.
2. **Base `b402fbee` rather than the paste's `0a778b79`.** Docs only, accepted as Flag 3. The merge onto then-current main `0a1f0dc3` was clean (no overlapping paths). No product change was required.
3. **ART1d2's pre-trial sits on the ART1d1 trial tree, not on this landed code.** The ART1d2 kit index and paste name trial commit `d44847ac` / tree `743ec93d`, pre-trialled on ART1d1 trial tree `ba564f60`, and say the EA re-trials on the ART1d1 merge before the go-line. That is the same class of issue as ART1c2's void first trial (`docs/rebuild/step-art1c2.md` (d) 1). The ART1d2 trial patch applies cleanly on merge `5397d94a` (it does not touch the three files that drifted), but the counted lines and expected tree still need the EA's re-trial on the real merge, as the paste already requires.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the Flag 1 ruling quoted in (a), in `docs/qa/step-art1d1-review.md`, including the 360-canvas pixel-equality check.
- A later step's trial that sits on an unpublished predecessor trial is void once that predecessor lands a rewrite. Re-trial on the real merge sha and re-issue the expected tree and the counted lines (still owed for ART1d2, as its paste already says).
- QA listed no new nits for this step. The ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `5397d94a` (or at `b1251b4a`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1225 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art1d1-house-body && sha256sum -c SHA256SUMS
git diff --numstat 0a1f0dc3 5397d94a -- . ':!handback/**' ':!docs/**' ':!README.md'
# 355 / 1 = 356, 5 files, each within its cap
node tools/art-bake/bake.ts /tmp/b 32 48
# the same fourteen lines (crate … fence); manifest hash 9d3ced19… (unchanged; no house recipe)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `e758c92c23a25b4fe02aefa6199bef80a8496c168ac1c96a5454f03ba9eb1885`.

## QA non-blockers carried forward

QA's ART1d1 review (`docs/qa/step-art1d1-review.md`) lists no new carries for this step.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** the B r3 house body (shingle variants, ridge, sills and window boxes) and the legend stamp writer `place`; no recipe registered, so the manifest hash stays `9d3ced19…`. The nine earlier art-step carries stay open.

**To ART1d2:** flame-tip finials, eave kicks, the r6b chimney, and registering the houses in `RECIPES` (the manifest hash moves), after this merge; product at `5397d94a`; current main `b1251b4a` is that merge plus the r1 QA review doc. The ART1d2 paste is pre-trialled on trial tree `ba564f60` and already says the EA re-trials on the merge before the go-line. The ART1d2 kit and guide are not yet on main. FLOWER stays out until ART1e. ART1d3 is the units.

## Blob check

Each file must have exactly this git blob id at `5397d94a`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/stamps.ts` | `ed9847e4a07385f10c51e9142909464edfd8ff6c` | 125 |
| `tools/art-bake/sprite.ts` | `880153db52b658fe002304a60a8845fe68cf496c` | 212 |
| `tools/art-bake/stamps-house.ts` | `66794a30e739bcbc71bac95db2e32adac950f8b4` | 131 |
| `tools/art-bake/recipes/house.ts` | `7f73bd80d62f0a4c393c2400b77a6df2a7c36e3d` | 136 |
| `tests/tools/art1d1-house-body.test.ts` | `fbe65f3655678846fd0610ff00ded7c5346f9c5b` | 49 |

## Appendix: full code as merged (step ART1d1, PR #125)

New files are `git show 5397d94ae01ae128c92c44d26525210dac5f086e:<path>` in full. Edited files are `git diff 0a1f0dc367c24c1b4dfa99a9ae7139bea6c9aac7 5397d94ae01ae128c92c44d26525210dac5f086e -- <path>`, which is the same product diff as against ChatA's base `b402fbee`.

### `tools/art-bake/stamps.ts` (edited)

```diff
diff --git a/tools/art-bake/stamps.ts b/tools/art-bake/stamps.ts
index 32b6c13..ed9847e 100644
--- a/tools/art-bake/stamps.ts
+++ b/tools/art-bake/stamps.ts
@@ -1,6 +1,6 @@
 import type { Tile } from "./sprite.ts";
 export type Stamps = Readonly<Record<Tile, readonly (readonly string[])[]>>;
-function G(block: string): readonly string[] {
+export function G(block: string): readonly string[] {
   const rows = block.replace(/^\n+|\n+$/g, "").split("\n");
   const w = Math.max(...rows.map((row) => row.length));
   return rows.map((row) => row.padEnd(w, "."));
```

As merged:

```ts
import type { Tile } from "./sprite.ts";
export type Stamps = Readonly<Record<Tile, readonly (readonly string[])[]>>;
export function G(block: string): readonly string[] {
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

### `tools/art-bake/sprite.ts` (edited)

```diff
diff --git a/tools/art-bake/sprite.ts b/tools/art-bake/sprite.ts
index 6563a92..880153d 100644
--- a/tools/art-bake/sprite.ts
+++ b/tools/art-bake/sprite.ts
@@ -172,3 +172,41 @@ export function area(c: Canvas, inside: (x: number, y: number) => boolean, mat:
     fill(c, i, mat, f, false, x, y, 0, 0);
   }
 }
+export type Legend = Readonly<Record<string, readonly [string, number]>>;
+export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0): void {
+  for (let j = 0; j < grid.length; j++) {
+    const line = at(grid, j);
+    const row = flip ? [...line].reverse() : [...line];
+    const y = y0 + j;
+    if (y < 0 || y >= c.h) continue;
+    for (let i = 0; i < row.length; i++) {
+      const ch = at(row, i);
+      const x = x0 + i;
+      if (ch === "." || x < 0 || x >= c.w) continue;
+      const digit = ch >= "0" && ch <= "9";
+      let name: string;
+      let base: number;
+      if (digit) {
+        if (mat === null) {
+          throw new Error("art-bake: stamp digit has no material");
+        }
+        name = mat;
+        base = Number(ch);
+      } else {
+        const hit = legend === null ? undefined : legend[ch];
+        if (hit === undefined) {
+          throw new Error(`art-bake: stamp letter "${ch}" is not in the legend`);
+        }
+        name = at(hit, 0) as string;
+        base = at(hit, 1) as number;
+      }
+      const top = ramp(name).length - 1;
+      const st = clamp(base + shift, 0, top);
+      const p = y * c.w + x;
+      c.mat[p] = name;
+      c.sh[p] = Math.fround(st / Math.max(top, 1));
+      c.step[p] = st;
+      c.nolin[p] = false;
+    }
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
export type Legend = Readonly<Record<string, readonly [string, number]>>;
export function place(c: Canvas, x0: number, y0: number, grid: readonly string[], mat: string | null, legend: Legend | null, flip = false, shift = 0): void {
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
      c.mat[p] = name;
      c.sh[p] = Math.fround(st / Math.max(top, 1));
      c.step[p] = st;
      c.nolin[p] = false;
    }
  }
}
```

### `tools/art-bake/stamps-house.ts` (new)

```ts
import type { Legend, Tile } from "./sprite.ts";
import { G } from "./stamps.ts";
export type Grids = readonly (readonly string[])[];
export type Pair = Readonly<Record<Tile, readonly string[]>>;
// ---- roof shingle bits, in tile-cell coordinates (column 0 is the joint). Digits are steps relative to the
//      cell's own mid step (4 = the cell's normal colour); M/m are moss (leaf 5/3). Keys: (tile size, roof kind) ----
export const SHINGLE: Readonly<Record<Tile, { readonly tile: Grids; readonly slate: Grids }>> = { 32: { tile: [G(`
1666665
1555554
1555554
1444443
0111111
`), G(`
1444443
1433343
1333333
1322232
0111111
`), G(`
155MM54
14MmMm4
144mm44
1333333
0111111
`)], slate: [G(`
166665
155554
144443
011111
`), G(`
144443
133333
132223
011111
`), G(`
15MM54
1MmMm4
133m33
011111
`)], }, 48: { tile: [G(`
16666666665
15555555554
15555555554
15555555554
14444444443
14444444443
01111111111
00000000000
`), G(`
14444444443
14443344443
14433334443
13333333333
13333333333
13222222232
01111111111
00000000000
`), G(`
1555MM55554
144MmMMm444
14MmmmMm444
144mmmm4444
14444m44443
13333333333
01111111111
00000000000
`)], slate: [G(`
166666665
155555554
155555554
144444443
011111111
000000000
`), G(`
144444443
144333443
133333333
132222223
011111111
000000000
`), G(`
155MM5554
14MmMm444
144mm4444
13333m333
011111111
000000000
`)] } };
export const RIDGE: Pair = { 32: G(`
566653
444442
211110
`), 48: G(`
.56666553
556666554
444444443
222222221
111111110
`) };

// ---- window sill (stone steps) and flower box. Box legend: g/G/d leaf 3/5/1, p/P petal pink, w white, u/U purple, y gold, c/C/x/X crate 4/3/1/0 ----
export const SILL: Pair = { 32: G(`
555555555554
211111111110
`), 48: G(`
.5555555555555555.
455555555555555554
211111111111111110
`) };
export const BOX_LEG: Legend = { g: ["leaf", 3], G: ["leaf", 5], d: ["leaf", 1], p: ["petal_pink", 1], P: ["petal_pink", 2], w: ["fl_white", 0],
  u: ["petal_purple", 1], U: ["petal_purple", 2], y: ["gold", 3], c: ["crate", 4], C: ["crate", 3], x: ["crate", 1], X: ["crate", 0] };
export const BOX: Pair = { 32: G(`
.p.w..u.p..w..
pyp.wywupypwyw
GpGgGwGuGpGgwG
dgGgdgGgdGgdgd
cccccccccccccc
CCxCCCCxCCCCxC
XXXXXXXXXXXXXX
`), 48: G(`
..p...w....u...p..w..
.pPp.wyw..uUu.pPp.wyw
..pyp.w.u.uyu..p.wyw.
.GpG.GwgG.GuG.GpGgGwG
dGgGgdGgGdgGgGdGgGgGd
dgdgdgdgdgdgdgdgdgdgd
ccccccccccccccccccccc
CCCxCCCCCCxCCCCCCxCCC
CCCxCCCCCCxCCCCCCxCCC
XXXXXXXXXXXXXXXXXXXXX
`) };
```

### `tools/art-bake/recipes/house.ts` (new)

```ts
import { at, clamp, hash2, roundEven, vnoise } from "../blocks.ts";
import { ramp } from "../palette.ts";
import { defaultRng } from "../rng.ts";
import { BOX, BOX_LEG, RIDGE, SHINGLE, SILL } from "../stamps-house.ts";
import { canvasSprite, newCanvas, place, rect, type Canvas, type Made, type Shadow, type Tile } from "../sprite.ts";

export type Roof = "roof_red" | "roof_slate" | "roof_wood";
export const CX = 40;
export const FY = 58;
export const RX0 = CX - 35;
export const RX1 = CX + 35;
export const RY0 = FY - 50;
export const RY1 = FY - 14;
export const SHADOW: readonly Shadow[] = [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]];

export function bodyCanvas(tile: Tile, roof: Roof, seed: number): Canvas {
  const k = tile / 32;
  const c = newCanvas(80, 66, CX, FY, tile / 32);
  const WX0 = CX - 32;
  const WX1 = CX + 32;
  const WY0 = FY - 15;
  const WY1 = FY + 2;
  const rowh = roof === "roof_slate" ? 4.0 : 5.0;
  const tw = roof === "roof_slate" ? 6.0 : 7.0;
  rect(c, WX0, WY0, WX1, WY1, "wall", (x, y) => {
    const base = 0.66 + 0.05 * (vnoise(x, y, 3, seed) - 0.5);
    return y < WY0 + 3.2 ? base - 0.42 : base;
  });
  for (const a of [WX0, WX1 - 2, CX - 9, CX + 7]) rect(c, a, WY0 + 1, a + 2, WY1, "timber", (_x, _y, nx) => 0.62 - 0.35 * nx);
  rect(c, WX0, WY1 - 2, WX1, WY1, "timber", (_x, _y, _nx, ny) => 0.45 - 0.2 * ny);
  for (const wx of [CX - 20, CX + 20]) {
    rect(c, wx - 5, WY0 + 4.5, wx + 5, WY0 + 11.5, "timber", 0.3);
    rect(c, wx - 4, WY0 + 5.5, wx + 4, WY0 + 10.5, "glass", (_x, _y, nx, ny) => (nx < 0.3 && ny < 0.35) ? 0.85 : 0.25 - 0.15 * ny);
    rect(c, wx - 0.5, WY0 + 5.5, wx + 0.5, WY0 + 10.5, "timber", 0.55);
    rect(c, wx - 4, WY0 + 7.6, wx + 4, WY0 + 8.4, "timber", 0.55);
    rect(c, wx - 5.5, WY0 + 11.5, wx + 5.5, WY0 + 12.6, "timber", 0.75);
  }
  rect(c, CX - 5, WY0 + 3.5, CX + 5, WY1, "timber", 0.25);
  rect(c, CX - 4, WY0 + 4.5, CX + 4, WY1, "door", (x, _y, _nx, ny) => 0.62 - ((x - CX + 4) % 2.7 < 0.7 ? 0.25 : 0) - 0.12 * ny);
  rect(c, CX + 2, WY0 + 10, CX + 3, WY0 + 11, "gold", 0.9);
  rect(c, CX - 6, WY1 - 0.5, CX + 6, WY1 + 2.8, "stone", (_x, _y, _nx, ny) => ny < 0.35 ? 0.85 : 0.45);
  const flowers = defaultRng(seed + 50);
  const bloom = ["fl_pink", "fl_purple", "fl_white", "fl_pink"] as const;
  for (const bx of [CX - 20, CX + 20]) {
    rect(c, bx - 7, WY1 - 2.5, bx + 7, WY1 + 1.5, "crate", (_x, _y, _nx, ny) => 0.5 - 0.25 * ny);
    rect(c, bx - 7, WY1 - 5.5, bx + 7, WY1 - 2.5, "leaf", (x, y) => 0.35 + 0.35 * (hash2(Math.floor(x), Math.floor(y), seed) > 0.5 ? 1 : 0), true);
    for (let q = 0; q < 10; q++) {
      const fx = bx - 6.2 + flowers.random() * 12.4;
      const fy = WY1 - 5.6 + flowers.random() * 2.6;
      rect(c, fx, fy, fx + 1, fy + 1, at(bloom, q % 4), 0.8, true);
    }
  }
  rect(c, RX0, RY0, RX1, RY1, roof, (x, y, nx, ny) => {
    const yr = y - RY0;
    const r = Math.floor(yr / rowh);
    const ry = yr - r * rowh;
    const xs = x - RX0 + (r % 2) * tw / 2;
    const col = Math.floor(xs / tw);
    const cxx = xs - col * tw;
    let b = 0.6 + 0.16 * (hash2(col, r, seed) - 0.5) + 0.12 * (1 - nx) - 0.1 * ny;
    b = b + (ry < 1.0 ? 0.2 : 0) - (ry > rowh - 1.15 ? 0.32 : 0) - (cxx < 0.95 ? 0.22 : 0);
    b = b - (yr > 36 - 2.2 ? 0.15 : 0) + (yr < 1.2 ? 0.15 : 0);
    return b;
  });
  const rs = defaultRng(seed + 300);
  const n = ramp(roof).length;
  const variants = roof === "roof_slate" ? SHINGLE[tile].slate : SHINGLE[tile].tile;
  const cdf = [0.45, 0.45 + 0.4, 0.45 + 0.4 + 0.15];
  const cells = new Map<string, [number, number, number, number][]>();
  for (let i = 0; i < c.mat.length; i++) {
    if (at(c.mat, i) !== roof) continue;
    const x = (i % c.w + 0.5) / k;
    const y = (Math.floor(i / c.w) + 0.5) / k;
    const yr = y - RY0;
    const r = Math.floor(yr / rowh);
    const ryy = yr - r * rowh;
    const xs = x - RX0 + (r % 2) * tw / 2;
    const col = Math.floor(xs / tw);
    const cxx = xs - col * tw;
    const rounded = roundEven(Math.fround(at(c.sh, i) * (n - 1)));
    const key = `${r},${col}`;
    const list = cells.get(key);
    const pix: [number, number, number, number] = [i, Math.floor(ryy * k), Math.floor(cxx * k), rounded];
    if (list === undefined) {
      cells.set(key, [pix]);
    } else {
      list.push(pix);
    }
  }
  for (let rr = 1; rr < Math.trunc(36 / rowh) - 1; rr++) {
    for (let cc = -1; cc < Math.trunc(70 / tw) + 2; cc++) {
      if (rs.random() > 0.11) continue;
      const found = cells.get(`${rr},${cc}`);
      const cell = found === undefined ? [] : found;
      if (cell.length < 6) continue;
      const u = rs.random();
      const grid = at(variants, cdf.filter((edge) => edge / at(cdf, 2) <= u).length);
      const mids: number[] = [];
      for (let j = 0; j < cell.length; j++) mids.push(at(at(cell, j), 3));
      mids.sort((a, b) => a - b);
      const half = Math.floor(mids.length / 2);
      const mid = mids.length % 2 === 1 ? at(mids, half) : Math.trunc((at(mids, half - 1) + at(mids, half)) / 2);
      const width = at(grid, 0).length;
      const local = cell;
      for (let i = 0; i < local.length; i++) {
        const pix = at(local, i);
        const ly = at(pix, 1);
        const lx = at(pix, 2);
        if (ly >= grid.length || lx >= width) continue;
        const ch = at([...at(grid, ly)], lx);
        if (ch === ".") continue;
        const moss = ch === "M" || ch === "m";
        const name = moss ? "leaf" : roof;
        const raw = moss ? (ch === "M" ? 5 : 3) : Number(ch) + mid - 4;
        const st = clamp(raw, 0, ramp(name).length - 1);
        const pi = at(pix, 0);
        c.mat[pi] = name;
        c.step[pi] = st;
        c.sh[pi] = Math.fround(st / (ramp(name).length - 1));
      }
    }
  }
  const ridge = at(RIDGE[tile], 0).length;
  for (let x0 = roundEven(RX0 * k); x0 < roundEven(RX1 * k) - ridge + 1; x0 += ridge) {
    place(c, x0, roundEven(RY0 * k) - 1, RIDGE[tile], roof, null);
  }
  for (const wx of [CX - 20, CX + 20]) {
    const sill = SILL[tile];
    place(c, roundEven(wx * k - at(sill, 0).length / 2), roundEven((WY0 + 11.5) * k), sill, "stone", null);
    place(c, roundEven((wx - 7) * k), roundEven((WY1 + 1.5) * k) - BOX[tile].length, BOX[tile], null, BOX_LEG);
  }
  return c;
}
export function houseBody(tile: Tile, roof: Roof, seed: number): Made {
  return { sprite: canvasSprite(bodyCanvas(tile, roof, seed)), k: tile / 32, shadow: SHADOW };
}
```

### `tests/tools/art1d1-house-body.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { houseBody } from "../../tools/art-bake/recipes/house.ts";
import { colourise, newCanvas, place, type Legend, type Tile } from "../../tools/art-bake/sprite.ts";
import { BOX, BOX_LEG, RIDGE, SHINGLE, SILL } from "../../tools/art-bake/stamps-house.ts";

// From the kit's ref/ref-art1d1.py: the frozen B r3 house over the chimney-free base house (recipes.py, b-r3/style_b3.py house3).
const PINS = [
  { name: "house-red", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "9db54476b7062124de944b32c25db31ab40e6fe2eef12a62d62cf7874f3e8b3b" },
  { name: "house-red", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "a14ea2d5306dee8b7f2ae6c2319605694b107d224550110d1419e8b3fb83f5e9" },
  { name: "house-slate", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "41e8863455645577e228ec691bdf966bce45381fc59cf0ff29891c797e2767e9" },
  { name: "house-slate", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "fec1b3b92340ff8f3938b7a428ae4a7bec21f530dd6faaa414a2859965b4d7ef" },
  { name: "house-wood", tile: 32, w: 80, h: 66, foot: [40, 58], sha: "8eda287d823e6315d2704f6e877ee102cc263f012775c4798cc5fc1cb017554a" },
  { name: "house-wood", tile: 48, w: 120, h: 99, foot: [60, 87], sha: "7a8de6047a947dd920372d3c74f64f45db4e09c635b88490090d85b0cad51827" },
] as const;
const ROOFS = { "house-red": ["roof_red", 1], "house-slate": ["roof_slate", 2], "house-wood": ["roof_wood", 3] } as const;
const sha = (data: Uint8Array | string): string => createHash("sha256").update(data).digest("hex");

test("ART1d1 port check: the red, slate and wood house bodies match the Python pixel for pixel at 32 and 48 px, and another seed changes the shingles and flowers", () => {
  for (const pin of PINS) {
    const [roof, seed] = ROOFS[pin.name];
    const { sprite, k, shadow } = houseBody(pin.tile, roof, seed);
    assert.equal(sha(colourise(sprite)), pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot, k], [pin.w, pin.h, pin.foot, pin.tile / 32], `${pin.name} at ${pin.tile} size, foot and k`);
    assert.deepEqual(shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
  }
  const seed9: readonly (readonly [(typeof ROOFS)[keyof typeof ROOFS][0], Tile])[] = [["roof_red", 32], ["roof_red", 48], ["roof_slate", 32], ["roof_slate", 48], ["roof_wood", 32], ["roof_wood", 48]];
  assert.deepEqual(seed9.map(([roof, tile]) => sha(colourise(houseBody(tile, roof, 9).sprite))), [
    "77958a690ca91923fa69435041771afae179aa12a8472f959d24ed86f54c4a1f",
    "8b13300c99a2934767935ca2298a59a0475d30cf820175fc475c2f4e780cbbc6",
    "80f7e163912d829c0a08c55bcaa56ad3dd36b3aaf619bff06a2377721bc92c06",
    "008a1b77d98d22310e417e796943ce1f63c8e6b417ce607d0be855fcc5918b30",
    "8647301fcf44d093add6a3215a2b13bf7bd18955031f15723d9923b68f888506",
    "d25d74a49ccb8ebf956a0e9eac7e19be366111c32c780b682c3f26eccd8d47d8",
  ]);
});

test("ART1d1 stamps: every shingle, ridge, sill and window-box grid is byte for byte the Python's, and place() draws a legend, flips, shifts and refuses a letter with no legend entry (law 12)", () => {
  const pair = (p: Readonly<Record<32 | 48, readonly string[]>>): unknown => ({ 32: p[32], 48: p[48] });
  const shingle = { "32-tile": SHINGLE[32].tile, "32-slate": SHINGLE[32].slate, "48-tile": SHINGLE[48].tile, "48-slate": SHINGLE[48].slate };
  assert.equal(sha(JSON.stringify({ SHINGLE: shingle, RIDGE: pair(RIDGE), SILL: pair(SILL), BOX: pair(BOX), BOX_LEG })), "a13510a8f8d8395fde135d62ea227f79c69a0ce85d9effdc4b995113fa36f9e3");
  const c = newCanvas(4, 2, 0, 0, 1);
  const legend: Legend = { a: ["leaf", 2] };
  place(c, 0, 0, ["a1", "1."], "leaf", legend, true, 1);
  assert.deepEqual([c.mat.slice(0, 2), c.step.slice(0, 2), c.mat[4], c.step[5]], [["leaf", "leaf"], [2, 3], null, 2]);
  assert.throws(() => place(c, 0, 0, ["z"], "leaf", legend), /not in the legend/);
  assert.throws(() => place(c, 0, 0, ["1"], null, null), /no material/);
});
```

