# Hand-back step-art1c1-stamps-bush r1
Step file: docs/maker/steps/step-art1c1-stamps-bush.md (r1, sha256 cce60bdc4dc66989d9dd4858c4c676c2204f8c740765d5bd06ac989694bacc94)
Base commit: b81c13c571a6759c0e1b17c7101e14b2f818c99d     Head commit: b35199322d3c7c8c55d727a51f24dab615a8de72     Tree: e3a10d85cbce4dff0709252f2d96e92f17bd610f     Branch: step/step-art1c1-stamps-bush-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1b2-barrel-shadows.test.ts
A	tests/tools/art1c1-stamps-bush.test.ts
M	tools/art-bake/bake.ts
M	tools/art-bake/blocks.ts
A	tools/art-bake/recipes/bush.ts
A	tools/art-bake/rng.ts
M	tools/art-bake/sprite.ts
A	tools/art-bake/stamps.ts

## Green
npm test: 1220/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: b35199322d3c7c8c55d727a51f24dab615a8de72
Code tree: e3a10d85cbce4dff0709252f2d96e92f17bd610f
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1220 pass, 0 fail; floor 1216 + 4 = 1220).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. The tree was clean afterwards.

## Port check
`node tools/art-bake/bake.ts /tmp/b 32 48` printed:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
crate-48.png 27x40 foot 14,39 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984
barrel-32.png 17x22 foot 9,21 3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2
barrel-48.png 23x31 foot 12,30 9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
rock-48.png 43x31 foot 20,25 fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
lantern-48.png 19x49 foot 9,45 643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2
bush-32.png 31x24 foot 16,20 3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe
bush-48.png 47x36 foot 23,31 71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766
```
`/tmp/b/manifest.json` hash for tiles 32 and 48: `bbff43e28ecf0c2c7f625de8c08506275885cda9450647d1f56fb9afdeb098ed`. The bush-48 row has `"k": 1.7999999999999998` and the shadow `["e", 4, -1.5, 10, 3.8]`. Default tiles `[32]` hash, from the shipped test's bakeAll pin: `d5c70018a8f726696aeb3efe4116055c7298e7cd28957b1edd44c33343d36abf`.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. The only new one-line control forms are an innermost `for (…) oneStatement;` (`rng.ts` pool fill, `blocks.ts` `arange`) and a braceless `if (…) continue;` / `if (…) return …;` (the bush clump cut-off, the stamp's off-canvas and dot pixels, and `integers(1)`). Every new throw is braced. No chained headers. `mix` and `rot` and `u128` each return one expression. Nothing was joined onto a header to fit a cap.

## ?? scan
`grep -n '??' tools/art-bake --glob '*.ts'` shows only the 8 allowed lines, and the shipped test pins that same list:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. Index reads that cannot miss go through `at()`.

## Size
`git diff --numstat b81c13c571a6759c0e1b17c7101e14b2f818c99d -- . ':!handback/**' ':!package-lock.json'` is 278 additions, 16 deletions, 8 files, counted 294. The limit is 303. Each file is within its cap. `rng.ts` is on its cap.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/art1b2-barrel-shadows.test.ts | 4 | 4 | 8 | 8 |
| tests/tools/art1c1-stamps-bush.test.ts | 74 | 0 | 74 | 74 |
| tools/art-bake/bake.ts | 4 | 1 | 5 | 6 |
| tools/art-bake/blocks.ts | 24 | 0 | 24 | 26 |
| tools/art-bake/recipes/bush.ts | 24 | 0 | 24 | 26 |
| tools/art-bake/rng.ts | 85 | 0 | 85 | 85 |
| tools/art-bake/sprite.ts | 30 | 11 | 41 | 42 |
| tools/art-bake/stamps.ts | 33 | 0 | 33 | 36 |
| Total | 278 | 16 | 294 | 303 |

## Shipped tests (sha256, unchanged)
98cf2d315554d56fa0131d2c9d6ff3ba7e9cde4fbcec4a31a5e523fd5235c6a3  tests/tools/art1c1-stamps-bush.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1c1-stamps-bush passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper d6056aaf-d200-4ee1-adef-3a1ac84adefb: asked to review the uncommitted 8-file diff for the caps, every plant anchor, the 8 `??` lines, Rule 8, the do-not-touch list, and the bush shadow. It returned PASS, no must-fix. It did not edit the tree.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file /tmp/rng-proto.mjs: checked the SeedSequence and PCG64 port against the shipped `defaultRng` pins before `rng.ts` was written. It is not in the repo.
- The cap check, the bake, eslint, tools tsc, and the green run were inline shell, not saved scripts. The green log is /tmp/art1c1-green.txt, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/art1c1-plants.txt, /tmp/art1b1-plants.txt, /tmp/art1b2-plants.txt, /tmp/f2b-plants.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1220/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 34/34, 38/38, 18/18, and 25/25. Port check prints the ten lines and the `[32, 48]` hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 294, each file on or under its cap, under the 303 limit. Diff names only the 8 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 34/34); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 8 Files-list paths plus this hand-back); G7 done (294, under 303, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. The four ART1b2 lines are the ones the guide names, and nothing else in that test changed.
- Base is b81c13c571a6759c0e1b17c7101e14b2f818c99d. The guide names 74bfde0388633af0a999147be9cdbeedad7146a4; CoS said main had moved by docs only, and `git diff` of tools, tests, src, and the root package between those two commits is empty. Counted lines are against b81c13c.
- Private helpers in `rng.ts`: `u32`, `hashmix`, `mix`, `poolOf`, `words`, `u128`, `rot`. The generator is numpy's SeedSequence (pool of 4) feeding PCG64 XSL-RR. `integers` is Lemire on buffered 32-bit halves (low half first). A seed outside 0…4294967295, or a bound outside 1…4294967295, throws. Each rng keeps one spare 32-bit half and nothing else; nothing grows with frames.
- `stamps.ts` was written by hand from `b-r3/stamps.py` lines 102–127. `G` strips surrounding newlines and pads short rows with `.`. It is 33 lines, under the 36 cap; each grid row is its own line. The BUSH JSON sha is the shipped pin.
- `SCALE` is 1.2. The shadow numbers are the Python's, y-down, with no negation. `at()` says `index i is outside a list of n` (the guide's open question; no test pinned the old sprite message). The shipped test does not read `ref/`. No new dependency and no committed PNG.

## Next step (optional proposal)
- ART1c2 (`step-art1c2-oak-fence`): the LEAF and TUFT grids, `linspace`, `area`, the oak, and the fence, on this merge.
