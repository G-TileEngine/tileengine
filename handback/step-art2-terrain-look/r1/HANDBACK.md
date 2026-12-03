# Hand-back step-art2-terrain-look r1
Step file: docs/maker/steps/step-art2-terrain-look.md (r1, sha256 c6da83b369760b2a7e22cc10f5d58a839d764cb41c76958744fa1add380bfa55)
Base commit: 5471fe26ebedd9aaed2a051bbe826b10a602fd71     Head commit: 053ff7f000dccb8a841fb384bb68f59bd32d0d02     Tree: cb81eeb79845c73cc91998673742282b387cf35e     Branch: step/step-art2-terrain-look-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1b2-barrel-shadows.test.ts
M	tests/tools/art1c2-oak-fence.test.ts
M	tests/tools/art2-pack.test.ts
A	tests/tools/art2-terrain-look.test.ts
M	tests/tools/art2b1-terrains.test.ts
M	tools/art-bake/ground.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack/ground-32.png
M	tools/art-bake/pack/oak-400-32.png
M	tools/art-bake/pack/oak-417-32.png
M	tools/art-bake/recipes/oak.ts

## Green
npm test: 1271/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 053ff7f000dccb8a841fb384bb68f59bd32d0d02
Code tree: cb81eeb79845c73cc91998673742282b387cf35e
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json or any other tracked file. `npm run green` exited 0 (1271 pass, 0 fail; floor 1268 + 4 − 1 = 1271). Green ran on this source before the code commit.
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught, on the finished tree before the code commit. Every file it touched was restored.
handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py: 8/8 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2b2-folk/plants-art2b2.py without its retired F10, using the guide's filter: 69/69 caught. Every file it touched was restored. F10 stays retired (the collar anchor is already gone). The kit file was not edited.
handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py without B11, B12, B13, B14, B16, B17, B18, B19, B20, B21 and B22, using the guide's filter: 27/27 caught. Every file it touched was restored. Those plants sat on the rock face, cast shadow, emboss and the bloom grid this step deletes (Ruling 10). B10 and B15 stay. The kit file was not edited.
handoff/steps/tests/step-art2-pack/plants-art2.py without A10 and A25, using the guide's filter: 34/34 caught. Every file it touched was restored. The unmodified script still stops at A10 by the earlier ruling.
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py without T4, T5, T6, T7, T8, T20, T21 and T22, using the guide's filter: 16/16 caught. Every file it touched was restored. Those plants sat on the puff crown this step deletes (Ruling 10). T2, T3, T9, T10 and T11 stay. The kit file was not edited.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, on the same tree. Every file it touched was restored.

## Port check
`node tools/art-bake/pack.ts` printed:
```
pack/ground-32.png 512x1056 47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162
pack/oak-400-32.png 50x69 7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4
pack/oak-417-32.png 46x64 48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
Re-run on the code commit left `git status` clean. The other 7 PNGs are byte-identical to the base (not in the pack diff). `ground-32.png` is 66398 bytes, file sha256 `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94`. `oak-400-32.png` is 585 bytes, file sha256 `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140`. `oak-417-32.png` is 512 bytes, file sha256 `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d`. The manifest diff is those 3 assets' `rgbaSha256`, `pngSha256` and `bytes` only (9 lines each way). `script.sha256` stays `d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e` (`pack.ts` was not edited).
`node tools/art-bake/bake.ts "$(mktemp -d)" 32 48` printed twenty-six lines, matching the guide. Only the oak lines differ from the base:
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
The bake manifest's `"hash"` is `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`. The default `[32]` bake hash `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` is the copied art1b2 pin; that test passed. RECIPES and the bake CLI did not change.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
The product change is the guide's quoted `rockCell`, `bud`, `flower`, `free`, `bloomCell` and `oak`. One statement per line. Brace bodies that hold a statement take their own lines. No chained control headers.
`rockCell` and `bloomCell` use one-line `if (...) return ...`, which Rule 8 allows. `bud`'s outer `for` is braced; its inner `for` is an innermost `for (...) oneStatement`. The oak's flare `for` is braced. The crown notch and the three leaf-mark `if`s are one-line `if (...) return x`. Nothing was joined onto a header to fit a cap.
The five test files are the kit copies. `tests/tools/art2-terrain-look.test.ts` contains braceless `if (...) continue` and innermost `for (...) assert.ok(...)` lines. Those lines were not written here and were not restyled (sha256 `ec0d849e…`).

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??`. The new rock, bloom and oak code has none.

## Size
`git diff --numstat 5471fe26ebedd9aaed2a051bbe826b10a602fd71 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 206 additions and 90 deletions. Counted 296. The limit is 400. The caps' sum is 296. `pack-manifest.json` is generated and excluded (stat shows 18; it is not in the 296). The three PNGs are binary and count 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/ground.ts | 25 | 23 | 48 | 48 (exact) |
| tools/art-bake/recipes/oak.ts | 19 | 39 | 58 | 58 (exact) |
| tests/tools/art2b1-terrains.test.ts | 5 | 19 | 24 | 24 (exact) |
| tests/tools/art1c2-oak-fence.test.ts | 4 | 4 | 8 | 8 (exact) |
| tests/tools/art2-pack.test.ts | 3 | 3 | 6 | 6 (exact) |
| tests/tools/art1b2-barrel-shadows.test.ts | 2 | 2 | 4 | 4 (exact) |
| tests/tools/art2-terrain-look.test.ts | 148 | 0 | 148 | 148 (exact) |
| 3 PNGs | 0 | 0 | 0 | 0 |
| Total | 206 | 90 | 296 | 296 (limit 400) |

## Shipped tests (sha256, unchanged)
ec0d849ee25d3f4b8909f45cbd607097b59c424908d6e01cd0f99b4faa95fd12  tests/tools/art2-terrain-look.test.ts
2a4492353bf3a1daac765d146eaf7af88a0d54cbd14f9ab295ff96466fff945c  tests/tools/art2b1-terrains.test.ts
8a3a4b779662f0df0af6609dd4a247a1b34bc6f9b466cdbf2166d395c8877c63  tests/tools/art1c2-oak-fence.test.ts
059e0ec5ba1a90cb88c4e4c8dd3cc0af413f2efd0bf0b958148ca961fb2c4dcf  tests/tools/art2-pack.test.ts
ec77d853ac910779384cdf0a6bd409cda7866dbade120d1d8ccbb8fc3f1f0137  tests/tools/art1b2-barrel-shadows.test.ts
`sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2-terrain-look passed. The kit was not edited. The shipped tests do not read `ref/`.

## Helpers & self-review (required)
- Helper 658f340e-e898-4445-b3a5-5969ae2eb560: read-only review of the snapshot of `ground.ts`, `oak.ts` and the product diff against the guide's interfaces (Rule 8, law 12, anchors, caps). It was told to write `/tmp/terrain-look/verdict.txt`. It returned only an acknowledgement, wrote no file, and did not edit the tree (worktree isolation). No product change came from it.
- Kit script handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py: 8/8 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b2-folk/plants-art2b2.py, F10 filtered: 69/69 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py, B11–B14 and B16–B22 filtered: 27/27 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2-pack/plants-art2.py, A10 and A25 filtered: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py, T4–T8 and T20–T22 filtered: 16/16 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught, before the code commit. The tree was restored.
- One-off command file `/tmp/terrain-look/run-plants.py`: ran each plant script above, applied the guide's filters, and checked `sha256sum -c` plus `git status` after each. Inline Python (not saved) counted anchors and compared the bake log to the guide's 26 lines. The green log is split into the test, typecheck and checks files in this folder. Tools tsc was the 3 base errors above. Bake log: `/tmp/terrain-look/bake.log`. Pack log: `/tmp/terrain-look/pack-rerun.log`.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1271/0. Tools tsc only the 3 base errors. The five shipped tests match their listed sha256. Plants 27/27, then 8/8, 35/35, 69/69, 27/27, 34/34, 40/40, 32/32, 30/30, 31/31, 16/16, 34/34, 38/38, 18/18 and 25/25, with the retired filters as ruled. Port check prints the ten pack lines and leaves the tree clean, the 7 other PNGs byte-identical, and the bake's twenty-six lines and hash. Smoke not run, as the guide says. Rule 8 scan clean for the new product code (section above; the kit test was not restyled). `??` scan is the 8 allowed lines. Counted 296, each file at its cap, under the 400 limit, manifest excluded. Diff names only the 11 Files-list paths plus this hand-back. QA checklist: G1 done (shipped shas, plants as ruled); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted interfaces kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 11 Files-list paths plus this hand-back); G7 done (296, under 400, each cap held; the generated manifest is excluded); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or this step's plant anchors. `rockCell`, `bud`, `flower`, `free`, `bloomCell` and the whole of `oak.ts` are the guide's text. The five tests are the kit files, byte for byte. Nothing reads `ref/` at test time. No new dependency, and no cache that grows.
- Base is `5471fe26ebedd9aaed2a051bbe826b10a602fd71` (the kit-push). The guide names `9b40846954f8aa4a1fa13d24e869b66fcc025dfb`. `git diff` of tools, tests, src, package.json and package-lock between those two shas is empty. Counted lines are against `5471fe2`.
- The rock is the flat outcrop in `rockCell` only (`recipes/rock.ts` untouched). The bloom helpers sit between `rockCell` and `bloomCell`. Grass outside the rock is `grassCell`. The oak crown is one `area` fill; the trunk top is `oy - 22 * sc`. No stamp, no `sphere`, no colour literal, no new ramp.
- ART2b1's rock-height test is deleted by the kit copy, not rewritten. Retired plants B11–B14, B16–B22 and T4–T8, T20–T22 were not kept alive with dummy code. B10, B15, T2, T3, T9, T10 and T11 anchors stay once each.
- Counted 296, the caps' sum, under 400. Nothing was wrapped or joined to fit. The manifest is generated and excluded. The three PNGs count 0. `script.sha256` is unchanged because `pack.ts` was not edited.
- Earlier open questions stay open (Cleric-neck 1, ART2b3 1–3, ART2b1 1–5). This step adds none. The read-only reviewer returned no verdict, so no product change came from it. The kit tests were not restyled.

## Next step (optional proposal)
- The robe-family stills (UX look § 2), then the CEO's eye. Not ART2b4.
