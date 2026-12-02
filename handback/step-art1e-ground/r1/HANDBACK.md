# Hand-back step-art1e-ground r1
Step file: docs/maker/steps/step-art1e-ground.md (r2, sha256 fcf0bb9923ed30a496cc5fd1e9da488e8d78afa42ef2805357fe176188956453)
Base commit: 79d2756e404bb83be98405e9a837f501cb4e77aa     Head commit: 4f9789a47f6510edd49581a55aa3b73979089736     Tree: 227c620317042d7591ad214ed9f069105bf7562f     Branch: step/step-art1e-ground-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
A	tests/tools/art1e-ground.test.ts
A	tools/art-bake/ground.ts
A	tools/art-bake/stamps-flower.ts

## Green
npm test: 1238/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 4f9789a47f6510edd49581a55aa3b73979089736
Code tree: 227c620317042d7591ad214ed9f069105bf7562f
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1238 pass, 0 fail; floor 1229 + 9 = 1238).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, on the same tree. The tree was clean afterwards.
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
`/tmp/b/manifest.json` hash: `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. RECIPES and the bake CLI did not change. In code, `tileRgba(plainTile("grass", 32))` is sha256 `6bb439aef6aa11248cbf25e74b0a2a2207ad25032802400816007aee46a18767`, and the 47 `edgeTile("pond", m, 48, 1)` tiles concatenated in BLOB47 order are `e2fe195402ab911e6341a1025e56b33e49daa2b0a61bf112d17f8096b0d2eff2`.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. No chained headers. The only new one-line control forms are an innermost `for (…) oneStatement;` (`tileRgba`'s `out.set`) and braceless `if (…) return x;` (the speck bins, the grass speck, the path and pond insides, and the path, pond and bank plain-tile returns) plus `if (ch === ".") continue;`. Throws stay braced. Nothing was joined onto a header to fit a cap. `stamps-flower.ts` and the shipped test add no control headers.

## ?? scan
`grep -n '??' tools/art-bake` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. Homogeneous lists are read through `at()`. A stamp row is a string, so the character is `at(row.split(""), i)`. Heterogeneous tuple slots (`[number, Rect]`, the corner row, and `[string, number]`) use `[0]`/`[1]`/`[2]`/`[3]` because `at()` widens those tuples and tools tsc rejects the union. `art.mat[p]` and `art.step[p]` are writes.

## Size
`git diff --numstat 79d2756e404bb83be98405e9a837f501cb4e77aa -- . ':!handback/**' ':!package-lock.json'` is 337 additions, 0 deletions, 3 files. The limit is 337. Each file is on its cap. The FLOWER grid rows are included.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/stamps-flower.ts | 40 | 0 | 40 | 40 |
| tools/art-bake/ground.ts | 200 | 0 | 200 | 200 |
| tests/tools/art1e-ground.test.ts | 97 | 0 | 97 | 97 |
| Total | 337 | 0 | 337 | 337 |

## Shipped tests (sha256, unchanged)
de73ebb25b58dd2347e07bc42e1e8f2601494f544ba845e82f8003f842f8d085  tests/tools/art1e-ground.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1e-ground passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper 5078676b-63aa-48e7-9f30-48b24c277aa4: read-only review of ground.ts against ref-art1e.py, Rule 8, law 12, and the plant anchors. It returned MUST-FIX NONE. It did not edit the tree.
- Helper 30ca96e3-25ef-4451-a6ae-bced92610832: read-only review of the 3-file list, the FLOWER rows against stamps.py, the shipped-test sha, the caps, and the `??` scan. It returned MUST-FIX NONE. It did not edit the tree.
- Kit script handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. An inline Python snippet (not saved) counted the plant anchors. The green log is /tmp/art1e-green.txt, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/art1e-plants.txt and /tmp/plants-art1d3.py.out, /tmp/plants-art1d2.py.out, /tmp/plants-art1d1.py.out, /tmp/plants-art1c2.py.out, /tmp/plants-art1c1.py.out, /tmp/plants-art1b1.py.out, /tmp/plants-art1b2.py.out, /tmp/plants-f2b.py.out. Tools tsc log: /tmp/art1e-tools-tsc.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1238/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 40/40, 32/32, 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the twenty-six lines and the hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 337, each file on its cap, on the 337 limit. Diff names only the 3 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 40/40); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 3 Files-list paths plus this hand-back); G7 done (337, on the limit, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. Nothing reads `ref/` at test time. RECIPES, the bake CLI, and the manifest hash are unchanged. No new dependency, no committed PNG, and no cache that grows.
- Base is 79d2756e404bb83be98405e9a837f501cb4e77aa. The guide names 0c8cd0b8cfa8b7c808ecc7875585cca2ea1f1bf6. CoS said main had moved by docs only, and to branch from 79d2756. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against 79d2756.
- FLOWER is the b-r3 stamps.py L203–L238 grids, one Python row per line, with that comment line. Written by hand; no script was kept. `y` is glow 1 (`#f2c45a`), not style_b3's `#f2d050`. `stamps-flower.ts` is 40 lines, on its cap.
- The value noise is a new periodic unseeded `pv`/`pfbm` in ground.ts (lattice index mod `floor(32/sc)`), not blocks.ts `vnoise`. Per-pixel hashes use `s + 101 * seed`. Macro fbm is 16 not 70, path fbm 8 not 9, water fbm 16 not 30, ripple `Y * π/4` and sway `sin(X * π/16)`, bank band `BW` 0.16 inside the hole, water depth `clamp(-dw / 0.4, 0, 1)`. Map-wide sun, vignette, wash, and cast shadow are not ported.
- `smin` is local. blocks.ts does not export it, and ART1e does not edit blocks.ts. The formula is common.py's. `linspace` is not called. Speck colours are petal_pink 1, fl_white 0, and petal_purple 1 at 0.4 and 0.7. `paintRamps` reads grass, dirt, stone, rock←stone, water, and bloom←petal_pink, and throws unless a ramp has 2–8 steps.
- Ground pixels use `X = x / (T/32)` and `u = (x + 0.5) / T`. Neighbour reads wrap with `(v + T) % T`. A corner bit counts only when both adjacent edges are set. Mask 255 is the plain path or pond tile.

## Next step (optional proposal)
- ART2: the layout-v1 ground sheet, its manifest row, and 8-frame water. The editor brush that writes masks stays in F3b.
