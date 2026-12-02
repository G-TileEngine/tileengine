# Hand-back step-art2-pack r1
Step file: docs/maker/steps/step-art2-pack.md (r1, sha256 eea97d4d4ddc0516757d40cc2b9283dcdae5d0297eb745ddd8141c165dd73f3f)
Base commit: a0748b2fd1d4c39ea710c9d7e5d9fc2f09c72057     Head commit: 2956741572dcf7461f2b40dde741886a80769996     Tree: f4aef91d0720151a0c6def1f48afbc02dbbd8dca     Branch: step/step-art2-pack-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
A	tests/tools/art2-pack.test.ts
M	tools/art-bake/ground.ts
A	tools/art-bake/pack-manifest.json
A	tools/art-bake/pack.ts
A	tools/art-bake/pack/ground-32.png
A	tools/art-bake/pack/house-red-32.png
A	tools/art-bake/pack/oak-400-32.png
A	tools/art-bake/pack/oak-417-32.png
M	tools/art-bake/package.json

## Green
npm test: 1244/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 2956741572dcf7461f2b40dde741886a80769996
Code tree: f4aef91d0720151a0c6def1f48afbc02dbbd8dca
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1244 pass, 0 fail; floor 1238 + 6 = 1244).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art2-pack/plants-art2.py: 36/36 caught, on the finished tree before the code commit. The tree was clean afterwards.
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. The tree was clean afterwards.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. The tree was clean afterwards.

## Port check
`node tools/art-bake/pack.ts` on the committed tree printed the four Example lines and left `git status` clean:
```
pack/ground-32.png 512x864 6af0dd94156dd903c90388bc0616fb8ce2a8324d89b6e882ab7ebb64af776016
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
```
`node tools/art-bake/bake.ts /tmp/b 32 48` printed the same twenty-six lines as on the base:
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
`/tmp/b/manifest.json` hash: `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. RECIPES and the bake CLI did not change.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. No chained headers. In pack.ts the only one-line control forms are braceless `if (…) return …;` (paint's pond and path returns) and an innermost `for (…) oneStatement;` (the frame push, and the sheet row blit). The frame-count throw in ground.ts is braced. The only braceless control on a changed ground.ts line is `if (kind === "path") return …;`. No braceless assignment. Nothing was joined onto a header to fit a cap. The shipped test was copied verbatim and not restyled.

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??` in tools/art-bake. pack.ts reads argv with `arg === undefined ? … : arg`. Homogeneous lists are read through `at()`. `house[0]` / `house[1]` and `sprite.foot[0]` / `foot[1]` are heterogeneous tuple slots (`as const` pair, and `readonly [number, number]`); `at()` widens those and tools tsc rejects the union.

## Size
`git diff --numstat a0748b2fd1d4c39ea710c9d7e5d9fc2f09c72057 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 264 additions and 12 deletions. Counted 276. The limit is 280. pack-manifest.json is generated (1679 lines) and is not counted. The four PNGs are binary (`-` in numstat) and count 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/pack.ts | 119 | 0 | 119 | 120 |
| tools/art-bake/ground.ts | 16 | 11 | 27 | 30, file 205 / 210 |
| tools/art-bake/package.json | 1 | 1 | 2 | 2 |
| tests/tools/art2-pack.test.ts | 128 | 0 | 128 | 128 |
| PNGs (4) | 0 | 0 | 0 | 0 |
| tools/art-bake/pack-manifest.json | 1679 | 0 | excluded | generated |
| Total counted | 264 | 12 | 276 | 280 |

## Shipped tests (sha256, unchanged)
4cf98121b598adb82a6952ebefc2d1803ab34d0113616dda1158e1734b4c4783  tests/tools/art2-pack.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2-pack passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper a03b30fe-6925-48fa-ab54-c08f3e79eacc: read-only review of pack.ts against the guide, plants-art2.py anchors, Rule 8, and law 12. It returned MUST-FIX none and verdict PASS. It did not edit the tree.
- Helper 0cb6e5af-a006-4398-be7f-2a0c2c877ff5: read-only review of the ground.ts diff against Ruling 10 and the ART1e anchors. It returned MUST-FIX none and verdict PASS. It did not edit the tree.
- Leftover subagent d0545b44-9ae3-4992-abe6-989ce6cf6190 was already finished when this step started. Its note was an ART1b2 review, not ART2a. It was not used.
- Kit script handoff/steps/tests/step-art2-pack/plants-art2.py: 36/36 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. An inline Python snippet (not saved) counted the plant anchors. The green log is the session log of `npm ci && npm run green`, copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/art2a-plants/*.out. Tools tsc was run in the shell and is quoted in Green. A one-off decode (not saved) compared the committed sheet to the kit PNG: bytes differ because the kit PNG is not filter 0; decoded pixels match sha 6af0dd94….
- Self-review: Acceptance done. `npm ci && npm run green` 1244/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 36/36, 40/40, 32/32, 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the four pack lines with git status clean, and the bake's twenty-six lines and hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 276, each file inside its cap, under the 280 limit, manifest excluded. Diff names only the 9 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 36/36); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 9 Files-list paths plus this hand-back); G7 done (276 counted, manifest excluded as generated, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. The shipped test is the kit file, byte for byte. Nothing reads `ref/` at test time. RECIPES, the bake CLI, and the manifest hash are unchanged. No new dependency, and no cache that grows.
- Base is a0748b2fd1d4c39ea710c9d7e5d9fc2f09c72057. The guide names 8826c473558ad43bc70aec9267a997b70cd8cb2b. CoS said main had moved by docs only, and to branch from a0748b2. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against a0748b2.
- The sheet buffer's `w` is the pixel width, `COLUMNS * PACK_TILE` (512), so the plant size formula is the real sheet: 27 rows, 864 px, 425 cells, 7 unused cells transparent. The kit's ground-32.png is not filter 0; the committed PNG is filter 0 from png.ts. Decoded pixels match, sha 6af0dd94….
- Water phase is `(2j / n)·π` (`const f = (frame * 2) / c.n`) and the sparkle seed is `36 + j` in a one-line `spark` helper (the frame index, not the phase). `n` defaults to 2, so ART1e's two frames stay. `flowers()` builds `{ T, seed, k: T / 32, n: 2 }`. `smin` and the noise functions were not touched.
- The house entry is a two-slot tuple so `"house-red", () => bakeOne("house-red"` stays one plant string. `house[0]` / `house[1]` and `sprite.foot[0]` / `foot[1]` are direct indexes because `at()` widens those tuples. `writePack` prints the four lines; the tests never call it. `pack-manifest.json` is generated and not counted. No script was saved.
- The CLI folder is `arg === undefined ? own folder : arg`, not `??`. Counted 276 of 280: pack.ts 119/120, ground.ts 27/30 (file 205/210), package.json 2/2, test 128/128, four PNGs 0.

## Next step (optional proposal)
- ART2b: the 6 demo units (idle and walk, 4 facings) and the terrains to six, after the open rulings. This pack's cells and the two oaks and the red house should not move.
