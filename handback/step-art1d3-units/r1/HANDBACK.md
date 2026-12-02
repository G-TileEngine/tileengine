# Hand-back step-art1d3-units r1
Step file: docs/maker/steps/step-art1d3-units.md (r1, sha256 f1dd102f945f5842e2671e90f32745e8fb6704b63846535155734cb3e3f5cd47)
Base commit: a5dd77ccd1f910355343a2d14e8d2eb7a66b4dba     Head commit: a4db59a58c6d2827b7adacddd4b583546500d324     Tree: 4d6f03519cc0541ef5f24764b6579199b468af35     Branch: step/step-art1d3-units-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1b2-barrel-shadows.test.ts
M	tests/tools/art1c1-stamps-bush.test.ts
M	tests/tools/art1c2-oak-fence.test.ts
M	tests/tools/art1d2-house-top.test.ts
A	tests/tools/art1d3-units.test.ts
M	tools/art-bake/bake.ts
A	tools/art-bake/recipes/units.ts
M	tools/art-bake/sprite.ts
A	tools/art-bake/stamps-unit.ts

## Green
npm test: 1229/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: a4db59a58c6d2827b7adacddd4b583546500d324
Code tree: 4d6f03519cc0541ef5f24764b6579199b468af35
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1229 pass, 0 fail; floor 1227 + 2 = 1229).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. The tree was clean afterwards.

## Port check
`node tools/art-bake/bake.ts /tmp/b 32 48` printed twenty-six lines:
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
house-red-32.png 80x66 foot 40,58 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
house-red-48.png 120x99 foot 60,87 9a3a094bcc0f209eadd603f7885e4f04775b99261ccec21265080b69d564d802
house-slate-32.png 80x66 foot 40,58 7c6270606547211c09ebc1e96bb8e175acebcdb327171847f50c871b35a00572
house-slate-48.png 120x99 foot 60,87 345030dee639320581a6ff14e46919b4273565996aeabf3f74912379136b101b
house-wood-32.png 80x66 foot 40,58 9b6f8c9bba930ac44c7dfa536e84406ee2728f50122b7d8fdc01320a162ddd3f
house-wood-48.png 120x99 foot 60,87 030579657d1ec2ebc258c4248751ba56778208878503d56f1f54ac120b9b3dd0
knight-32.png 38x42 foot 19,41 95668bd6c1a8a8669e195825f678d13792be7f761d3b9486e38cfab6517424d2
knight-48.png 54x62 foot 27,61 f16db1267bfadac1a41c7fe2395e5747951776baa519cc86a8660847323db1f9
boy-32.png 32x46 foot 16,42 2eaa26fa4af5a7e97be7b049a924289933d2532f3dd91055c0ae28e4558855fc
boy-48.png 48x70 foot 24,63 99f4608180f0418f9e9b7dc2e0e9622f5e6fd4ded3d915e6d6d712aa3bf72ce4
farmer-32.png 32x46 foot 16,42 195407769ed073c3b10eefd1ad6e93b11ca29e85a9e2ce9bbc05e73c38733cc4
farmer-48.png 48x70 foot 24,63 ae64592df2147cdf179970a9b31b5a29c63974ffce97b5192c7a5b4ac0e05226
```
`/tmp/b/manifest.json` hash: `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. The knight row at 48 has `"k": 2.0999999999999996` and shadow `["e", 0.6, -0.4, 8.6, 2.6]`. The boy and farmer rows at 48 have `"k": 2.175` and shadow `["e", 1.5, -0.3, 6.5, 2.4]`.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. No chained headers. The only new one-line control forms are innermost `for (…) oneStatement;` (the knight's last-ink scan, the team-letter loop, and the boy's and farmer's pants, arms and hair-pixel loops) and the braceless `if (keep !== null && at(c.mat, p) !== keep) continue;`. The shirt and straw-clear `if`s stay braced. Nothing was joined onto a header to fit a cap.

## ?? scan
`grep -n '??' tools/art-bake --glob '*.ts'` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. `place` still writes through a local index `p`. The keep test reads that index through `at()`. The farmer's straw clear is the planted `c.mat[i] === "straw"` read. Other list reads go through `at()`.

## Size
`git diff --numstat a5dd77ccd1f910355343a2d14e8d2eb7a66b4dba -- . ':!handback/**' ':!package-lock.json'` is 262 additions, 9 deletions, 9 files, counted 271. The limit is 277. Each file is within its cap. `sprite.ts` is on its cap. `stamps-unit.ts` is 149, under 152; the grid rows are the Python rows and were not padded. `units.ts` is 64, under 66. `bake.ts` is counted 4, under 5.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/art1b2-barrel-shadows.test.ts | 4 | 4 | 8 | 8 |
| tests/tools/art1c1-stamps-bush.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/art1c2-oak-fence.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/art1d2-house-top.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/art1d3-units.test.ts | 37 | 0 | 37 | 37 |
| tools/art-bake/bake.ts | 3 | 1 | 4 | 5 |
| tools/art-bake/recipes/units.ts | 64 | 0 | 64 | 66 |
| tools/art-bake/sprite.ts | 2 | 1 | 3 | 3 |
| tools/art-bake/stamps-unit.ts | 149 | 0 | 149 | 152 |
| Total | 262 | 9 | 271 | 277 |

## Shipped tests (sha256, unchanged)
7be09790c2bd5f149852919027d0c101e614592376d02c01451df4830d1ee66d  tests/tools/art1d3-units.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1d3-units passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper d3dadcdf-683e-490f-935c-0e354e5ea7fe: reviewed units.ts against knight5, recipes.py unit (boy and farmer), and unit3, plus place()'s keep line, Rule 8, and the plant anchors. It returned PASS, no must-fix. It did not edit the tree.
- Helper 5359a185-53b9-46f2-b15e-0bf1f21958f3: reviewed the bake.ts and sprite.ts diffs, the four older test diffs, the shipped-test sha, the stamp anchors, the 9-file list, the caps, and the `??` scan. It returned PASS, no must-fix. It did not edit the tree.
- Kit script handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. An inline Python snippet (not saved) wrote stamps-unit.ts from b-r5/knight5_grids.py pose D and b-r3/stamps.py FACE, FACE_LEG and HAT, one row per line, then was discarded. The green log is /tmp/art1d3-green.txt, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/plants-art1d3.txt, /tmp/plants-art1d2.txt, /tmp/plants-art1d1.txt, /tmp/plants-art1c2.txt, /tmp/plants-art1c1.txt, /tmp/plants-art1b1.txt, /tmp/plants-art1b2.txt, /tmp/plants-f2b.txt. Tools tsc log: /tmp/art1d3-tools-tsc.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1229/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 32/32, 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the twenty-six lines and the hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 271, each file on or under its cap, under the 277 limit. Diff names only the 9 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 32/32); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 9 Files-list paths plus this hand-back); G7 done (271, under 277, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. RECIPES is `{ ...CORE, ...HOUSES, ...UNITS }` with `const UNITS = { knight: (tile: Tile) => knight(tile, "blue"), boy, farmer }`. CORE stays `{ ...PROPS, ...NATURE }` and NATURE stays `{ oak, bush, fence }`, each once.
- Base is a5dd77ccd1f910355343a2d14e8d2eb7a66b4dba. The guide names 0594f6e78049d315d9e9e04abf44ae9a2f62f457. CoS said main had moved by docs only, and to branch from a5dd77c. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against a5dd77c.
- KNIGHT pose D, FACE, FACE_LEG and HAT come from b-r5/knight5_grids.py and b-r3/stamps.py L165–L200, one Python row per line, wrapped by the existing G. An inline script wrote the file and was not kept. The grids' JSON sha is the shipped pin 04675596…. `stamps-unit.ts` is 149 lines (cap 152); the shortfall is unused room, not a joined row.
- The knight's k is `tile / 32 * 1.4`. Foot x is 27 at 48 px and 19 at 32. footy is the last non-dot row plus 1, and the canvas is one row taller than that. The boy and the farmer use k `tile / 32 * 1.45`, canvas 22×32, foot (11, 29). Their shadows and the face offset 15.4 and hat offset 15.6 are the Python's.
- The farmer's dead leather band is not drawn (Ruling 3). The two straw ellipses are drawn, the face is stamped only over skin, every straw pixel is then cleared, and the hat stamp follows. `place` gains `keep` as one parameter and one line. Nothing reads `ref/` at test time. No new dependency, no committed PNG, and no cache that grows.

## Next step (optional proposal)
- ART1e: FLOWER stamps and the ground recipe. The knight's other poses and a red-team RECIPES entry stay out.
