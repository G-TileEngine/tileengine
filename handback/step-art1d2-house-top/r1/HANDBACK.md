# Hand-back step-art1d2-house-top r1
Step file: docs/maker/steps/step-art1d2-house-top.md (r1, sha256 9e82fe546ba465575b827e8e2dd726d58c0d6f7cf3d819a111b1d43025bfbf02)
Base commit: 2ed2ad7441ccc9f693cb37a54302a0abca3e8086     Head commit: 0d39d36db565d992f7f8fb7a3307d03f61516112     Tree: fcd49010eda835c4b32b6affd2c3cb918ab4af6f     Branch: step/step-art1d2-house-top-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1b2-barrel-shadows.test.ts
M	tests/tools/art1c1-stamps-bush.test.ts
M	tests/tools/art1c2-oak-fence.test.ts
A	tests/tools/art1d2-house-top.test.ts
M	tools/art-bake/bake.ts
A	tools/art-bake/recipes/house-top.ts
A	tools/art-bake/stamps-top.ts

## Green
npm test: 1227/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 0d39d36db565d992f7f8fb7a3307d03f61516112
Code tree: fcd49010eda835c4b32b6affd2c3cb918ab4af6f
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1227 pass, 0 fail; floor 1225 + 2 = 1227). Both ART1d2 tests passed (ok 1087, ok 1088).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. The tree was clean afterwards.

## Port check
`node tools/art-bake/bake.ts /tmp/b 32 48` printed twenty lines. The fourteen earlier rows are unchanged, then the six houses:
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
```
`/tmp/b/manifest.json` hash: `6e881216eec83a2be8ed2a3863f7ae4dddbc779c7dfc41bf5eab731277753599`. Each house row has k 1 at 32 and 1.5 at 48, and shadow `[["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]` (y down, no negation).

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. No chained headers. The only one-line control forms are the innermost `for (let x = 0; x < w; x++) at(rows, cap)[x] = 5;`, the innermost `for (let x = x0 + w + 1; x < x1; x++) darken(y0 + j, x);`, and braceless `if (…) continue;` / `if (…) return …;`. The row under the stack stays braced, so both plant strings of that header appear once. Nothing was joined onto a header to fit a cap.

## ?? scan
`grep -n '??' tools/art-bake` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. house-top.ts and stamps-top.ts have none. List reads go through `at()`.

## Size
`git diff --numstat 2ed2ad7441ccc9f693cb37a54302a0abca3e8086 -- . ':!handback/**' ':!package-lock.json'` is 189 additions, 7 deletions, 7 files, counted 196. The limit is 200. Each file is within its cap. `bake.ts` and the three older tests are on their caps. `stamps-top.ts` is 31, under 33; `house-top.ts` is 106, under 108. The grid rows are the Python rows and were not padded.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/stamps-top.ts | 31 | 0 | 31 | 33 |
| tools/art-bake/recipes/house-top.ts | 106 | 0 | 106 | 108 |
| tools/art-bake/bake.ts | 4 | 1 | 5 | 5 |
| tests/tools/art1b2-barrel-shadows.test.ts | 4 | 4 | 8 | 8 |
| tests/tools/art1c1-stamps-bush.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/art1c2-oak-fence.test.ts | 1 | 1 | 2 | 2 |
| tests/tools/art1d2-house-top.test.ts | 42 | 0 | 42 | 42 |
| Total | 189 | 7 | 196 | 200 |

## Shipped tests (sha256, unchanged)
6d9222e970ad8bb589047b9822e0b5fa758b39905c3b966754cbfaab9870f125  tests/tools/art1d2-house-top.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1d2-house-top passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper cc0ba1b1-630b-4ebc-8e1a-062bfa9c7a8f: reviewed bake.ts (HOUSES, CORE, RECIPES), stamps-top.ts rows against stamps2.py, the three older test diffs, the shipped-test sha, the 7-file list, and the `??` scan. It returned PASS, no must-fix. It did not edit the tree.
- Helper 730e0bd3-bf1f-4b24-b525-653da1d2b368: reviewed house-top.ts against house3b, chimney_grid, and house6 (finials, kicks, stack, side edges, roof shadow, darken), plus the plant anchors and Rule 8. It returned PASS, no must-fix. It did not edit the tree.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. FINIAL and EAVE_KICK were transcribed by hand from b-r3b/stamps2.py L221–L249, one row per line; no converter script was kept. The green log is /tmp/art1d2-green.txt, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/plants-art1d2.txt, /tmp/plants-art1d1.txt, /tmp/plants-art1c2.txt, /tmp/plants-art1c1.txt, /tmp/plants-art1b1.txt, /tmp/plants-art1b2.txt, /tmp/plants-f2b.txt. Tools tsc log: /tmp/art1d2-tools-tsc.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1227/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the twenty lines and the hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 196, each file on or under its cap, under the 200 limit. Diff names only the 7 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 30/30); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 7 Files-list paths plus this hand-back); G7 done (196, under 200, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. The guide's example pixel shas are prefixes of the full pins; the test is the authority and they match. `house` and `chimneyGrid` are exported as written.
- Base is 2ed2ad7441ccc9f693cb37a54302a0abca3e8086. The guide names b1251b4a838fcd7edf4f9d612fd9ccf05d73bcc2. CoS said main had moved by docs only, and to branch from 2ed2ad7. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against 2ed2ad7.
- FINIAL and EAVE_KICK come from b-r3b/stamps2.py L221–L249, one Python row per line, wrapped by the existing G. The JSON sha is eee1c0bb29c79090537dc837efbf55d32ed3f9106a2b23e30d06ef2ee92c977c. `stamps-top.ts` is 31 lines (cap 33); the shortfall is unused room, not a joined row. No converter script was kept.
- The chimney is the Python algorithm, not a frozen grid (frozen rows would not fit the cap). The JSON sha of `{32:{rows,above},48:{rows,above}}` is 44f2d9ec042a43f6e163f72d568c46711bd90081a662f6c80773f4f1737c6377. `house` draws on ART1d1 `bodyCanvas`. k is `tile / 32` via `c.k`; there is no house scale.
- The local `darken(y, x)` is the one step-lower-by-2 shared by the right-hand roof shadow and the row under the stack, so that plant line appears once. Finial and kick offsets, chimney `(CX + 15.5)`, the extra drop of 2 at 48 px and 1 at 32, shadow widths 3 and 2, and the `/ 4` widening are the Python's. The shadow polygon is y down, with no negation. A roof pixel with no step yet uses `roundEven` of the float32 product `sh * (n - 1)`.
- `CORE` stays `{ ...PROPS, ...NATURE }` and `NATURE` stays `{ oak, bush, fence }`, each once. `RECIPES` is `{ ...CORE, ...HOUSES }` so ART1d3 can append `UNITS`. Nothing reads `ref/` at test time. No new dependency, no committed PNG, and no cache that grows.

## Next step (optional proposal)
- ART1d3: the boy, farmer, and knight, appended onto HOUSES and CORE. FLOWER stamps and the ground recipe stay out until ART1e.
