# ART1d2 r1 review (PR #126)

Verdict: **OK TO MERGE.**

- PR #126, head `fbeb8324`, base main `2ed2ad74`. Tip tree `1b1f3131`.
- `git merge-tree --write-tree 2ed2ad74 fbeb8324` gives `1b1f313198946c0c79c63fd55f7266f208903070`, the same as the tip tree.
- Green at the tip: 1227 pass, 0 fail. Lint, deps, check:state and check:law pass.
- Tools tsc shows only the 3 base errors (page.ts L101, home.ts L192 twice).
- The shipped test `tests/tools/art1d2-house-top.test.ts` is verbatim (sha256 `6d9222e9…`).
- Kit `SHA256SUMS` is `e07518cf…`, and `sha256sum -c` is clean.
- Plants: ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18, F2b 25/25.
- Count is 196/200: stamps-top.ts 31/33, house-top.ts 106/108, bake.ts 5/5, art1b2 test 8/8, art1c1 test 2/2, art1c2 test 2/2, and the shipped test 42/42.
- The diff names only the 7 Files-list paths plus the hand-back.
- `grep -rn '??' tools/art-bake` still shows the 8 allowed lines. The new files have no `??`, no empty catch, no Math.random, Date, performance or rAF.
- Rule 8 scan of the two new files is clean.
- Bake `32 48` prints 20 lines. The six house lines match the guide. The manifest hash is `6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599`.
- Real pixels: the six house PNGs hold 48 colours at 32 px and 51 at 48 px.

## Flags

**Flag 1 (tools differ from the EA re-trial tree `7f07e73f`): accepted on behaviour.**
- stamps-top.ts drops two comment lines and reorders the two imports. The exported FINIAL and EAVE_KICK grids are equal to the trial's, still one row per line.
- house-top.ts inlines helpers and writes chimneyGrid as loops. I imported both trees side by side and compared outputs. chimneyGrid(32) and chimneyGrid(48) are equal. house(tile, roof, seed) is equal for both tiles, all three roofs and seeds 0 to 39 (240 cases, 0 differences).
- Bake output and PNG files from the two trees are byte-equal.
- Exported names and signatures (chimneyGrid, house, FINIAL, EAVE_KICK) are kept.

**Flag 2 (stamps-top.ts 31/33): accepted.** It is under cap and no rows were joined.

## Postmerge
`qa-postmerge.sh <merge> fbeb8324 --qa-tree 1b1f3131 --floor 1227`.
