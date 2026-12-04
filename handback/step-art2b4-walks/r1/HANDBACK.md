# Hand-back step-art2b4-walks r1
Step file: docs/maker/steps/step-art2b4-walks.md (r1, sha256 4e6537fcff1ee5225ca6cc37d72c5564e77feb2eb28e486c67d800032498e9d5)
Base commit: 6376f456bf9fb55a436b6a786fcc61945fce5dcf     Head commit: 502c773f8db041b41ebf18622590c04aa712e876     Tree: f3ec645320450809cbd8f2e7c5da9eb2755ca62f     Branch: step/step-art2b4-walks-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art2-robe-family.test.ts
M	tests/tools/art2b2-folk.test.ts
M	tests/tools/art2b3-wolf.test.ts
A	tests/tools/art2b4-walks.test.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack.ts
M	tools/art-bake/pack/archer-32.png
M	tools/art-bake/pack/cleric-32.png
M	tools/art-bake/pack/knight-32.png
M	tools/art-bake/pack/merchant-32.png
M	tools/art-bake/pack/villager-32.png
M	tools/art-bake/pack/wolf-32.png
A	tools/art-bake/walk.ts

## Green
npm test: 1287/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 502c773f8db041b41ebf18622590c04aa712e876
Code tree: f3ec645320450809cbd8f2e7c5da9eb2755ca62f
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0 (1287 pass, 0 fail; floor 1280 + 7 = 1287). Green ran on this source before the code commit.
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053
`npx tsc --noEmit -p tsconfig.json`: no errors, exit 0.

## Plants
handoff/steps/tests/step-art2b4-walks/plants-art2b4-walks.py: 30/30 caught, on the finished tree. Every file it touched was restored. W13 stays retired and is not in the script.
handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py without M1 and M2, using the guide's filter: 33/33 caught. Every file it touched was restored. M1 and M2 stay retired. The kit file was not edited.
handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py without M1 and M2, using the guide's filter: 6/6 caught. Every file it touched was restored. The kit file was not edited.
handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught. Every file it touched was restored.
handoff/steps/tests/step-art2b2-folk/plants-art2b2.py without F10, F14, F19, F20, C14 and P3, using the guide's filter: 64/64 caught. Every file it touched was restored. Those six stay retired. The kit file was not edited.
handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py without B11, B12, B13, B14, B16, B17, B18, B19, B20, B21 and B22, using the guide's filter: 27/27 caught. Every file it touched was restored. The kit file was not edited.
handoff/steps/tests/step-art2-pack/plants-art2.py without A10 and A25, using the guide's filter: 34/34 caught. Every file it touched was restored.
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught. Every file it touched was restored.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught. Every file it touched was restored.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught. Every file it touched was restored.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught. Every file it touched was restored.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py without T4, T5, T6, T7, T8, T20, T21 and T22, using the guide's filter: 16/16 caught. Every file it touched was restored. The kit file was not edited.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught. Every file it touched was restored.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught. Every file it touched was restored.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
ART2b2's C14 applied alone (`const gap = view === "front" ? or(s.gap, 0) : 0;` to `const gap = or(s.gap, 0);` in body.ts) makes tests/tools/art2b3-wolf.test.ts fail (7 pass, 1 fail). body.ts was restored. Its blob is 4977e22cad7ab3a146442c6eca93aadbef3cdef6.

## Port check
`node tools/art-bake/pack.ts` printed:
```
pack/ground-32.png 512x1056 47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162
pack/oak-400-32.png 50x69 7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4
pack/oak-417-32.png 46x64 48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 144x240 43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b
pack/archer-32.png 144x240 34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938
pack/cleric-32.png 144x240 b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2
pack/villager-32.png 144x240 0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2
pack/merchant-32.png 144x240 dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399
pack/wolf-32.png 144x240 b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396
```
Re-run on the code commit left `git status` clean. The house, the ground and both oak PNGs are byte-identical to the base (not in the pack diff). Each unit's idle cells 0-2 are pixel-identical to its base PNG. `script.sha256` is `d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5`, the new pack.ts file sha256.
`node tools/art-bake/bake.ts "$(mktemp -d)"` printed thirteen lines. The bake manifest's `"hash"` is `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161`:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
barrel-32.png 17x22 foot 9,21 3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
oak-32.png 50x69 foot 25,66 f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367
bush-32.png 31x24 foot 16,20 3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe
fence-32.png 128x18 foot 2,15 7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41
house-red-32.png 80x66 foot 40,58 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
house-slate-32.png 80x66 foot 40,58 7c6270606547211c09ebc1e96bb8e175acebcdb327171847f50c871b35a00572
house-wood-32.png 80x66 foot 40,58 9b6f8c9bba930ac44c7dfa536e84406ee2728f50122b7d8fdc01320a162ddd3f
knight-32.png 38x42 foot 19,41 95668bd6c1a8a8669e195825f678d13792be7f761d3b9486e38cfab6517424d2
boy-32.png 32x46 foot 16,42 2eaa26fa4af5a7e97be7b049a924289933d2532f3dd91055c0ae28e4558855fc
farmer-32.png 32x46 foot 16,42 195407769ed073c3b10eefd1ad6e93b11ca29e85a9e2ce9bbc05e73c38733cc4
```
`node tools/art-bake/bake.ts "$(mktemp -d)" 32 48` printed twenty-six lines. The bake manifest's `"hash"` is `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
crate-48.png 27x40 foot 14,39 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984
barrel-32.png 17x22 foot 9,21 3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2
barrel-48.png 23x31 foot 12,30 9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
rock-48.png 43x31 foot 20,25 fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
lantern-48.png 19x49 foot 9,45 643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2
oak-32.png 50x69 foot 25,66 f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367
oak-48.png 75x104 foot 38,99 2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c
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
The bake CLI did not change.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
`walk.ts` is the guide's quoted file, 103 lines. One statement per line. Brace bodies that hold a statement take their own lines. The three `if (s.k === ...) return ...;` lines in `turnShape` are braceless `if (...) return x;`. The `for (let y = 0; y < CELL.h; y++) rgba.set(...)` line is an innermost braceless `for (...) oneStatement;`. Arrow lines are expression bodies, not brace statement bodies. No chained control headers. The new `pack.ts` lines are one statement each (`WALK_MS`, the two clip consts, and the sheet and grid substitutions). Nothing was joined onto a header to fit a cap.
The four test files are the kit copies. They were not restyled (each matches its listed sha256).

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines, none in `walk.ts`:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??`. `or()` is not used in `walk.ts` or the `pack.ts` diff.

## Size
`git diff --numstat 6376f456bf9fb55a436b6a786fcc61945fce5dcf -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 268 additions and 14 deletions. Counted 282. The limit is 400. The caps' sum is 282. `pack-manifest.json` is generated and excluded (stat shows it; it is not in the 282). The six PNGs are binary and count 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/walk.ts | 103 | 0 | 103 | 103 (exact) |
| tools/art-bake/pack.ts | 8 | 4 | 12 | 12 (exact) |
| tests/tools/art2b4-walks.test.ts | 146 | 0 | 146 | 146 (exact) |
| tests/tools/art2b2-folk.test.ts | 5 | 4 | 9 | 9 (exact) |
| tests/tools/art2b3-wolf.test.ts | 5 | 4 | 9 | 9 (exact) |
| tests/tools/art2-robe-family.test.ts | 1 | 2 | 3 | 3 (exact) |
| 6 PNGs | 0 | 0 | 0 | 0 |
| Total | 268 | 14 | 282 | 282 (limit 400) |

## Shipped tests (sha256, unchanged)
a0aaa998d3528a320861db456aba1d1efba93493543589b75438922c3a693f1e  tests/tools/art2b4-walks.test.ts
ffd412ac3f8e5c98c4f5e005a455f2bcf7d09bccca88afefe7ffc1f87cef0f90  tests/tools/art2b2-folk.test.ts
1745292d74b80e2db8dd97473a7e0a68b0890889ad3f2137def531a893d0a8b0  tests/tools/art2b3-wolf.test.ts
ea9236eeaade73d7759ed0c6c3d70bce3702521c82c9fb41fdd51b89bf083d5e  tests/tools/art2-robe-family.test.ts
64dc96af7d62fb0af650d2b66f96d92cf04cfd15d884bbfaf62295c37de3ac6a  tests/tools/art2-cleric-neck.test.ts
`sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2b4-walks passed. The kit was not edited. The shipped tests do not read `ref/`. The Cleric-neck test is unchanged.

## Helpers & self-review (required)
- Helper 5376cf3f-f1fc-4901-a2fd-32a8093b5ef5: read-only Rule 8, law 12 and plant-anchor review of `walk.ts` and the `pack.ts` diff, including the live ART2b2 pack anchors and the retired P3 string. Verdict PASS. 103 lines, newline at end, no `??`, no `or()`, no `Math.random` / `Date` / `performance` / `getRandomValues`, every listed anchor once, no substring pair. It did not edit the tree.
- Helper 1a9460bb-33c9-428a-b219-7533843bf29a: read-only diff fidelity against the guide fence and the ruled test lines. Verdict PASS. `walk.ts` byte-identical to the Interfaces fence. `pack.ts` is 8 insertions and 4 deletions, only the quoted hunks. The four test sha256 values match. `body.ts`, `folk.ts`, `wolf.ts` and `quad.ts` blobs match the base. It did not edit the tree.
- Helper 7a6b149c-2927-4475-bf77-88aed075d368: read-only review of the seven walk tests against `walk.ts` and `unitOf` (bones, ground, stride, Wolf trot, rows 0-40, left mask, pack clips, throws). It ran `art2b4-walks.test.ts` and reported no likely failure. It did not edit the tree.
- Kit script handoff/steps/tests/step-art2b4-walks/plants-art2b4-walks.py: 30/30 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py, M1 and M2 filtered: 33/33 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py, M1 and M2 filtered: 6/6 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2b2-folk/plants-art2b2.py, F10, F14, F19, F20, C14 and P3 filtered: 64/64 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py, B11–B14 and B16–B22 filtered: 27/27 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art2-pack/plants-art2.py, A10 and A25 filtered: 34/34 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py, T4–T8 and T20–T22 filtered: 16/16 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. The tree was restored.
- One-off command file `/tmp/art2b4/run-plants.py`: ran each plant script above with the guide's filters, checked a tree hash after each, and applied C14 alone then restored `body.ts`.
- One-off command file `/tmp/art2b4/bin/node`: a PATH wrapper in front of `/usr/bin/node`. The kit scripts were not edited. When they called `node --test`, the wrapper ran the listed files one at a time with the same flags and returned the first non-zero status (or 0 if every file passed). Caught versus missed is the suite exit bit. A passing probe of `art2b4-walks.test.ts` through the wrapper was 7/7.
- Inline Python (not saved): extracted the guide fence into `walk.ts`, compared idle cells 0-2 and the kit PNGs, and checked the manifest anchors. Bake logs: `/tmp/art2b4/bake32.log` and `/tmp/art2b4/bake48.log`. Pack log: `/tmp/art2b4/pack-final.log`. The green log is split into the test, typecheck and checks files in this folder. Tools tsc was the 3 base errors above.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1287/0. Tools tsc only the 3 base errors; root tsc none. The four shipped tests match their listed sha256. Plants 30/30, then 33/33, 6/6, 27/27, 35/35, 64/64, 27/27, 34/34, 40/40, 32/32, 30/30, 31/31, 16/16, 34/34, 38/38, 18/18 and 25/25, with the retired filters as ruled. C14 alone fails `art2b3-wolf.test.ts` and `body.ts` is restored. Port check prints the ten pack lines and leaves the tree clean, the house, ground and both oaks byte-identical, idle cells 0-2 unchanged, `script.sha256` the new pack.ts, and both bake hashes unchanged (`5a80b053…`, `57bb178c…`). Smoke not run, as the guide says. Rule 8 scan clean for the new product code. `??` scan is the 8 allowed lines. Counted 282, each file at its cap, under the 400 limit, manifest excluded. Diff names only the Files-list paths plus this hand-back. QA checklist: G1 done (shipped shas, plants as ruled); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted `walk.ts` and the `pack.ts` diff kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the Files-list paths plus this hand-back); G7 done (282, under 400, each cap held; the generated manifest is excluded); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted `walk.ts` or the quoted `pack.ts` diff. The four tests are the kit files, byte for byte. `WALK_MS` is 150 next to `IDLE_MS`. Nothing reads `ref/` at test time. No new dependency, and no cache that grows.
- Base in this hand-back is `6376f456bf9fb55a436b6a786fcc61945fce5dcf` (the kit-push this branch starts from). The guide names `ca3dc8d7fd8eaa71a2500773d36f04f931affc1f`. `git diff` of src, tests, tools, package.json and package-lock between those two shas is empty. Counted lines are against `6376f456`.
- `body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `recipes/folk.ts` `43a75a39a47b94a077e270e52a7286d65d12e975`, `recipes/wolf.ts` `629406dfecc935064a1c0d1125e7b9fcfb56aff7` and `quad.ts` `edb651e3321f2b969f99c9e684d08560392f0175`. No unit field, radius, `SK`, `CELL`, `VIEWS`, `mannequin()` or rest joint changed.
- Counted 282, the caps' sum, under 400. Nothing was wrapped or joined to fit. The manifest is generated and excluded. The six PNGs count 0. `script.sha256` is the new pack.ts. The bake did not change (`5a80b053…` and `57bb178c…`).
- A session interrupt during an earlier sweep left W18's edit in `walk.ts` (`return s` instead of the turned line). That file was restored from the guide fence before the code commit. The successful sweeps above ran on the restored tree.
- The plant sweeps called the kit scripts unchanged. `node` on PATH was `/tmp/art2b4/bin/node`, which runs the test files one at a time and stops at the first failure. The kit's caught/missed check is that exit bit. Open questions stay open (Cleric-neck 1, ART2b3 1–3, ART2b1 1–5, the Cleric's `noMirror`). This step adds none.

## Next step (optional proposal)
- Not F3a, not F5, and not casting. F3b still waits. The human body style is not locked.
