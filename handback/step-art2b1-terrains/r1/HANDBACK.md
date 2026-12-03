# Hand-back step-art2b1-terrains r1
Step file: docs/maker/steps/step-art2b1-terrains.md (r1, sha256 ba170c0a44e978ad1bf3bd9c9d577ca35f57da22f3bbd39c1fd11ab5f3099fce)
Base commit: 76fba60715ec1eb51c133622b0489d14d19a93c1     Head commit: 48201edb3f933017bf9b9faf6f0d1be423b53865     Tree: f7a63c674b4dc6b8897b7434c5538dbd554aa79b     Branch: step/step-art2b1-terrains-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art2-pack.test.ts
A	tests/tools/art2b1-terrains.test.ts
M	tools/art-bake/ground.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack.ts
M	tools/art-bake/pack/ground-32.png

## Green
npm test: 1249/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 48201edb3f933017bf9b9faf6f0d1be423b53865
Code tree: f7a63c674b4dc6b8897b7434c5538dbd554aa79b
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1249 pass, 0 fail; floor 1244 + 5 = 1249).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py: 38/38 caught, on the finished tree before the code commit. Every file it touched was restored.
handoff/steps/tests/step-art2-pack/plants-art2.py unmodified: stops at A10 by design (Ruling 9), `AssertionError: ('A10 the slate house', 0)`, exit 1, before any write of that plant. The tree was restored.
The same script with A10 and A25 removed, as the guide's `python3 -c` filter: 34/34 caught. Every file it touched was restored.
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. Every file it touched was restored.

## Port check
`node tools/art-bake/pack.ts` printed:
```
pack/ground-32.png 512x1056 3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
```
Re-run on the code commit left `git status` clean. `writePack` itself prints nothing (the shipped test stubs `console.log`).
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
`/tmp/b/manifest.json` hash: `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. RECIPES and the bake CLI did not change.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
New control flow is one statement per line, with braced bodies. No chained headers. The only new one-line control forms are braceless `if (…) return x;` (the stone curb, the rock shadow and face, the bloom petal, and the stone, rock and bloom dispatch) and one innermost `for (…) oneStatement;` (the CLI's `console.log` of each asset). The rock-outside `if` is braced because it holds two statements. Throws stay braced. Nothing was joined onto a header to fit a cap.

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines:
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
No new `??` in tools/art-bake. Homogeneous lists are read through `at()`. The grass cell returned into the rock shadow is a `[string, number]` tuple, so the step is `g[1]` (and the material `g[0]`) because `at()` widens that tuple and tools tsc rejects the union. Same precedent as ART1e's `cell[0]` / `cell[1]`.

## Size
`git diff --numstat 76fba60715ec1eb51c133622b0489d14d19a93c1 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 180 additions and 17 deletions. Counted 197. The limit is 202. `pack-manifest.json` is generated and excluded (stat shows 425; it is not in the 197). The PNG is binary and counts 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/ground.ts | 55 | 3 | 58 (file 257) | 60, file ≤ 260 |
| tools/art-bake/pack.ts | 12 | 7 | 19 (file 124) | 22, file ≤ 126 |
| tests/tools/art2-pack.test.ts | 7 | 7 | 14 | 14 |
| tests/tools/art2b1-terrains.test.ts | 106 | 0 | 106 | 106 |
| tools/art-bake/pack/ground-32.png | 0 | 0 | 0 | 0 |
| Total | 180 | 17 | 197 | 202 |

## Shipped tests (sha256, unchanged)
a8c56853b3a1e00ebe5e7684984b3cd288f63d5269b50b025e8aa4a9b8499d00  tests/tools/art2b1-terrains.test.ts
f7888238495d8bd15744f38ef585800b49084d57eb8e413035fa83a2506fac42  tests/tools/art2-pack.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2b1-terrains passed. The kit was not edited. The shipped tests do not read `ref/`. The ART2a test diff is the guide's 7 lines and nothing else.

## Helpers & self-review (required)
- Helper eaf037e1-f1f6-4ebe-ba46-aeafd5d9e5b7: read-only review of pack.ts against the guide, the ART2b1 and ART2a plant anchors, Rule 8, law 12, and the carries. It returned MUST-FIX NONE and called the one-line CLI `for` allowed. It did not edit the tree.
- Helper 69e05063-9292-4977-930c-582a49391721: read-only review of the ground.ts diff against ref-art2b1.py, Rulings 6–8, Rule 8, and the ART2b1, ART2a, and ART1e anchors. It returned MUST-FIX NONE. It did not edit the tree.
- Kit script handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2-pack/plants-art2.py unmodified: stopped at A10 (`AssertionError: ('A10 the slate house', 0)`), before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2-pack/plants-art2.py with A10 and A25 filtered out, using the guide's command: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py: 24/24 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file: none. An inline Python snippet (not saved) counted the plant anchors. The green log is the terminal log copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/art2b1-plants/. Tools tsc was the 3 base errors above. Bake log: /tmp/art2b1-bake.txt.
- Self-review: Acceptance done. `npm ci && npm run green` 1249/0. Tools tsc only the 3 base errors. Both shipped tests match their listed sha256. Plants 38/38, ART2a 34/34 with the unmodified script stopping at A10, then 40/40, 32/32, 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the four pack lines and leaves the tree clean, and the bake's twenty-six lines and hash. Smoke not run, as the guide says. Rule 8 scan clean (section above). `??` scan is the 8 allowed lines. Counted 197, each file under its cap, under the 202 limit, manifest excluded. Diff names only the 6 Files-list paths plus this hand-back. QA checklist: G1 done (shipped shas, plants as ruled); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 6 Files-list paths plus this hand-back); G7 done (197, under 202, each cap held; the generated manifest is excluded); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. Both shipped tests are the kit files, byte for byte. Nothing reads `ref/` at test time. RECIPES, the bake CLI, and the manifest hash are unchanged. No new dependency, and no cache that grows. The ART2a test diff is the guide's 7 lines.
- Base is 76fba60715ec1eb51c133622b0489d14d19a93c1. The guide names 7f10d5d1557d346c2dea172720b02e44d1104a5a. CoS said main had moved by docs only, and to branch from 76fba607. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against 76fba607. origin/main later has d1c275c, which changes only docs/maker/ux/maker-overhaul-plan.md; this branch does not include it.
- Stone, rock, and bloom are per-pixel ports of ref-art2b1.py on ART1e's `h`, `pfbm`, `pv`, `holes`, and `band`. The cobble size, stagger, curb, the rock shadow at `(u - 0.08, v - 0.1)` on grass only, the south face at `v + 0.16`, and bloom's own leaf (not `grassCell`) are that ref's constants. The rock shadow reads `g[0]` and `g[1]` because `at()` widens a `[string, number]` tuple.
- Carries: the frame throw names the 2–8 range; `writePack(dir, pack = buildPack())` writes and prints nothing; the CLI builds the pack once, writes that pack, and prints the four lines with one innermost `for`; the house is `spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE))`; the ground file is `` `pack/ground-${PACK_TILE}.png` ``. A10 and A25 are retired on purpose.
- `pack-manifest.json` is generated and not counted (425 in `git diff --stat`, out of the 197). The committed sheet is filter-0 PNG bytes from png.ts. Decoded pixels match the kit sheet (sha 3636f31b…); the kit PNG itself uses a different filter, so the files are not byte-identical. No script was saved.

## Next step (optional proposal)
- ART2b2: the body and garment layer, bake-side only, and the five humanoid idles, then the CEO's eye pass before any walk.
