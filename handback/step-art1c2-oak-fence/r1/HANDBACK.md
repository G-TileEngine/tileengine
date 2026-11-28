# Hand-back step-art1c2-oak-fence r1
Step file: docs/maker/steps/step-art1c2-oak-fence.md (r2, sha256 6c842c1c3ae78ba6bf9e7fd3682b560cc3a7df6e1b46adce0b1d2e686d777050)
Base commit: 9075a0201a257a90b0bc2b74baa841e629f3a1ad     Head commit: 87491177a2ccef2f18ae0f620d3035ba56eaf108     Tree: e081925fb4924df8006ea34714511ed5472cc988     Branch: step/step-art1c2-oak-fence-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1b2-barrel-shadows.test.ts
M	tests/tools/art1c1-stamps-bush.test.ts
A	tests/tools/art1c2-oak-fence.test.ts
M	tools/art-bake/bake.ts
M	tools/art-bake/blocks.ts
A	tools/art-bake/recipes/fence.ts
A	tools/art-bake/recipes/oak.ts
M	tools/art-bake/sprite.ts
M	tools/art-bake/stamps.ts

## Green
npm test: 1223/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 87491177a2ccef2f18ae0f620d3035ba56eaf108
Code tree: e081925fb4924df8006ea34714511ed5472cc988
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1223 pass, 0 fail; floor 1220 + 3 = 1223).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. The tree was clean afterwards.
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
oak-32.png 50x69 foot 25,66 845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8
oak-48.png 75x104 foot 38,99 700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88
bush-32.png 31x24 foot 16,20 3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe
bush-48.png 47x36 foot 23,31 71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766
fence-32.png 128x18 foot 2,15 7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41
fence-48.png 192x27 foot 3,23 91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb
```
`/tmp/b/manifest.json` hash for tiles 32 and 48: `9d3ced198718154d67623169e06b3eb2207a62fb2da0271ace255db18f247be5`. The oak-48 row has `"k": 1.62` and the shadow `["e", 11, -3.5, 16.5, 8]`. Default tiles `[32]` hash, from `node tools/art-bake/bake.ts /tmp/b32 32`: `5836215ff7f2644783ab5dbdf0b3b42d215ffbd823beb71bfdec9d41b77c81ab`.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. The only new one-line control form is the braceless `if (!inside(x, y)) continue;` in `area` and the braceless `if ((x / (rx * 0.86)) ** 2 + (y / (ry * 0.88)) ** 2 > 1.0) continue;` in the oak's clump loop. No chained headers. `linspace` is one return. Nothing was joined onto a header to fit a cap.

## ?? scan
`grep -n '??' tools/art-bake --glob '*.ts'` shows only the 8 allowed lines, and ART1c1's shipped test still pins that same list:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. The leaf pick, the tuft pick, and the tuft width go through `at()`.

## Size
`git diff --numstat 9075a0201a257a90b0bc2b74baa841e629f3a1ad -- . ':!handback/**' ':!package-lock.json'` is 235 additions, 6 deletions, 9 files, counted 241. The limit is 252. Each file is within its cap. `stamps.ts` is on its cap.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/art1b2-barrel-shadows.test.ts | 4 | 4 | 8 | 8 |
| tests/tools/art1c1-stamps-bush.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/art1c2-oak-fence.test.ts | 44 | 0 | 44 | 44 |
| tools/art-bake/bake.ts | 3 | 1 | 4 | 5 |
| tools/art-bake/blocks.ts | 4 | 0 | 4 | 5 |
| tools/art-bake/recipes/fence.ts | 19 | 0 | 19 | 24 |
| tools/art-bake/recipes/oak.ts | 60 | 0 | 60 | 62 |
| tools/art-bake/sprite.ts | 8 | 0 | 8 | 10 |
| tools/art-bake/stamps.ts | 92 | 0 | 92 | 92 |
| Total | 235 | 6 | 241 | 252 |

## Shipped tests (sha256, unchanged)
0fc48fba1cb0e87910c8af5a822f2e06aa05c7c76140f30ae82c61b48c347478  tests/tools/art1c2-oak-fence.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1c2-oak-fence passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper 8cc0dba4-6a9b-4a68-a27e-6ee286fdd265: reviewed oak.ts and fence.ts against `tree5` and `fence`, Rule 8, every plant anchor, the rng draw order, the shadow axis, and the line caps. It returned PASS, no must-fix. It did not edit the tree.
- Helper 6ef98ab6-7f46-4bb0-98f8-4bf342342f61: reviewed stamps.ts, linspace, area, bake.ts, the ART1b2 and ART1c1 diffs, the 9-file list, the `??` scan, and the counted total. It returned PASS, no must-fix. It did not edit the tree.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. An inline Python snippet (not saved) turned `b-r3/stamps.py` lines 10–101 into the LEAF and TUFT rows. The green log is /tmp/art1c2-green.txt, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/plants-art1c2.txt, /tmp/plants-art1c1.txt, /tmp/plants-art1b1.txt, /tmp/plants-art1b2.txt, /tmp/plants-f2b.txt. Tools tsc log: /tmp/art1c2-tools-tsc.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1223/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the fourteen lines and both hashes. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 241, each file on or under its cap, under the 252 limit. Diff names only the 9 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 24/24); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 9 Files-list paths plus this hand-back); G7 done (241, under 252, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. The four ART1b2 lines and the one ART1c1 line are the ones the guide names, and nothing else in those tests changed.
- Base is 9075a0201a257a90b0bc2b74baa841e629f3a1ad. The guide names c8911db47178a1c01a0ab8952d8dd19ee255f7f5; CoS said main had moved by docs only, and to branch from 9075a020. After that, origin/main moved again to 014df2755053de46444412325149341707e37494, still docs only (the ART1c1 rebuild record). `git diff` of tools, tests, src, and the root package between 9075a020 and 014df27 is empty. Counted lines are against 9075a020.
- LEAF and TUFT were produced from `b-r3/stamps.py` lines 10–101, one Python row per line, with the same `G` wrapping as BUSH. The JSON sha of `{LEAF, TUFT, BUSH}` is the shipped pin. `stamps.ts` is 92 added lines, on its cap.
- `SCALE` is 1.08 for the oak (the Python's tree scale) and 1.0 for the fence (the EA's identity value; the Python fence has no scale). The shadow numbers are the Python's, y-down, with no negation. `linspace` is numpy's `i * step + start`, and the last sample is `stop`. `area` paints a pixel when its base-px centre is inside the shape.
- The oak draws from one `defaultRng(seed)`: two `random()` calls on every grid cell, including cells that are not kept, then `integers` and `random` per kept clump after the back-to-front sort, then `integers` and `random` per rim tuft. Tufts use `stamp` bottom-anchored, not `stampAt`. Nothing reads `ref/` at test time. No new dependency, no committed PNG, and no cache that grows.

## Next step (optional proposal)
- ART1d: houses and the b-r3b stamps (shingles, ridges, sills, window boxes), on this merge. FLOWER stays out until ART1e.
