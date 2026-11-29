# Hand-back step-art1d1-house-body r1
Step file: docs/maker/steps/step-art1d1-house-body.md (r1, sha256 f38dd3fc6a5b661aca64af142306b97e17267fe797ee27b10c7a08f2735f2bb5)
Base commit: b402fbee21fed789fbe4620250a774edf1b90600     Head commit: 5243f7cacf21dd4b513ecb0d25e7f973900cae8e     Tree: 2108d8a071c1f2e47d9f70282570b51010f320dd     Branch: step/step-art1d1-house-body-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
A	tests/tools/art1d1-house-body.test.ts
A	tools/art-bake/recipes/house.ts
M	tools/art-bake/sprite.ts
A	tools/art-bake/stamps-house.ts
M	tools/art-bake/stamps.ts

## Green
npm test: 1225/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 5243f7cacf21dd4b513ecb0d25e7f973900cae8e
Code tree: 2108d8a071c1f2e47d9f70282570b51010f320dd
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1225 pass, 0 fail; floor 1223 + 2 = 1225).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. The tree was clean afterwards.

## Port check
`node tools/art-bake/bake.ts /tmp/b 32 48` printed the same fourteen lines as on main:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
crate-48.png 27x40 foot 14,39 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984
barrel-32.png 17x22 foot 9,21 3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2
barrel-48.png 23x31 foot 12,30 9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
rock-48.png 43x31 foot 20,25 fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
lantern-48.png 19x49 foot 9,45 643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2
oak-32.png 50x69 foot 25,66 845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8
oak-48.png 75x104 foot 38,99 700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88
bush-32.png 31x24 foot 16,20 3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe
bush-48.png 47x36 foot 23,31 71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766
fence-32.png 128x18 foot 2,15 7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41
fence-48.png 192x27 foot 3,23 91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb
```
`/tmp/b/manifest.json` hash: `9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5`. No house row. `houseBody` is reached only through the shipped test.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. Throws sit in braced bodies. No chained headers. The only new one-line control forms are `for (…) rect(…);`, `for (…) mids.push(…);`, and braceless `if (…) continue;`. Nothing was joined onto a header to fit a cap.

## ?? scan
`grep -n '??' tools/art-bake --glob '*.ts'` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. `place` writes through a local index `p`, so `c.step[y * c.w + x] = st` stays the one stamp line. Map reads are `=== undefined` branches. List reads go through `at()`.

## Size
`git diff --numstat b402fbee21fed789fbe4620250a774edf1b90600 -- . ':!handback/**' ':!package-lock.json'` is 355 additions, 1 deletion, 5 files, counted 356. The limit is 383. Each file is within its cap. `sprite.ts` and `stamps.ts` are on their caps. `stamps-house.ts` is 131, under 134; the grid rows are the Python rows and were not padded.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/art1d1-house-body.test.ts | 49 | 0 | 49 | 49 |
| tools/art-bake/recipes/house.ts | 136 | 0 | 136 | 160 |
| tools/art-bake/sprite.ts | 38 | 0 | 38 | 38 |
| tools/art-bake/stamps-house.ts | 131 | 0 | 131 | 134 |
| tools/art-bake/stamps.ts | 1 | 1 | 2 | 2 |
| Total | 355 | 1 | 356 | 383 |

## Shipped tests (sha256, unchanged)
e758c92c23a25b4fe02aefa6199bef80a8496c168ac1c96a5454f03ba9eb1885  tests/tools/art1d1-house-body.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1d1-house-body passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper 4cc909ce-7814-4e06-ba08-486f81e9dba9: reviewed house.ts against recipes.py house (chimney lines dropped) and b-r3 house3, draw order, shades, the shingle rng, the median, and Rule 8. It returned CLEAN, no must-fix. It did not edit the tree.
- Helper d7ff37d7-d1c0-48b0-8e6e-943bcf9b5045: reviewed place(), stamps-house.ts, the one-word export of G, the shipped test bytes, the plant anchors, and the caps. It returned CLEAN, no must-fix. It did not edit the tree.
- Helper dbface49-a97f-4136-a4c3-d957a7aa0e4d: counted every plant anchor and scanned the new code for Rule 8 and law 12. It returned CLEAN (31 anchors once, no new ??). It did not edit the tree.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. An inline Python snippet (not saved) checked roof-cell ly/lx on the frozen Python (none negative, none past the grid). The SHINGLE, RIDGE, SILL, BOX and BOX_LEG rows were taken from b-r3/stamps.py L241–L367, one row per line; no converter script was kept. The green log is /tmp/art1d1-green.txt, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/plants-art1d1.txt, /tmp/plants-art1c2.txt, /tmp/plants-art1c1.txt, /tmp/plants-art1b1.txt, /tmp/plants-art1b2.txt, /tmp/plants-f2b.txt. Tools tsc log: /tmp/art1d1-tools-tsc.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1225/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the fourteen lines and the hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 356, each file on or under its cap, under the 383 limit. Diff names only the 5 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 31/31); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 5 Files-list paths plus this hand-back); G7 done (356, under 383, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. The guide's example pixel shas (08a7b9f6…, 9a3a094b…) are not the shipped pins; the test is the authority and those pins match. No recipe is registered, so RECIPES, bake.ts, and the manifest hash do not change.
- Base is b402fbee21fed789fbe4620250a774edf1b90600. The guide names c55d59f9b01a1afd83beb3cc01059ce8963a77d1; the go-line named 0a778b791b883606b8721aba98c86c49cbb94204; CoS said main had moved by docs only, and to branch from b402fbee. `git diff` of tools, tests, src, package.json, and package-lock between c55d59f9, 0a778b79, and b402fbee is empty. Counted lines are against b402fbee.
- SHINGLE, RIDGE, SILL, BOX, and BOX_LEG come from b-r3/stamps.py L241–L367, one Python row per line, wrapped by the existing G. The JSON sha is the shipped pin a13510a8…. `stamps-house.ts` is 131 lines (cap 134); the shortfall is unused room, not a joined row. `G` is exported; its body is untouched. FLOWER grids are not in this step.
- The house has no scale (`k = tile / 32`). The shadow is the Python polygon, y down, with no negation. Seeds are 1, 2, and 3; flowers use `defaultRng(seed + 50)` and shingles `defaultRng(seed + 300)`. The skip chance is 0.11, the cell minimum is 6 pixels, and the variant odds are 0.45, 0.4, and 0.15. Planks, foundation, and every chimney (`chx`) line are not ported.
- Shingle cells are a Map keyed by row and column (`${r},${col}`). A missing key is an empty list via an explicit undefined check. The median is `roundEven` of the float32 product `sh * (n - 1)`, then `Math.trunc` of the numpy median (odd: the middle; even: the average of the two central values, trunc toward 0). The variant index is one `random()` against the normalised cumulative sums, searchsorted side right. Variant writes set mat, step, and float32 sh, and do not touch nolin.
- `place` is b-r3 `put` without `keep_mat`. It flips by reversing the character row, clamps the shifted step, and writes through a local index `p`. `at()` on a two-field legend tuple widens to `string | number`, so those two reads are asserted back (`as string`, `as number`); the bounds check still throws. Nothing reads `ref/` at test time. No new dependency, no committed PNG, and no cache that grows.

## Next step (optional proposal)
- ART1d2: flame-tip finials, eave kicks, the r6b chimney, and registering the houses. ART1d3: the units. FLOWER stamps stay out until ART1e.
