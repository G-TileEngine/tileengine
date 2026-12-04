# Hand-back step-art2-robe-family r1
Step file: docs/maker/steps/step-art2-robe-family.md (r1, sha256 a08ea539b004fa03b8a1594171062161fa68a14ea1fc64fff40c6fbad2c407a1)
Base commit: 6421b00c372cc05ae56644cf895727823c418cee     Head commit: 9951a0abfe768f05f4b0000590efa2308ae68c88     Tree: 004b6b4459c01ba7c092bfc867d292469012f066     Branch: step/step-art2-robe-family-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art2-cleric-neck.test.ts
A	tests/tools/art2-robe-family.test.ts
M	tests/tools/art2b2-folk.test.ts
M	tests/tools/art2b3-wolf.test.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack/archer-32.png
M	tools/art-bake/pack/cleric-32.png
M	tools/art-bake/pack/knight-32.png
M	tools/art-bake/pack/merchant-32.png
M	tools/art-bake/pack/villager-32.png
M	tools/art-bake/recipes/folk.ts

## Green
npm test: 1280/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 9951a0abfe768f05f4b0000590efa2308ae68c88
Code tree: 004b6b4459c01ba7c092bfc867d292469012f066
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json or any other tracked file. `npm run green` exited 0 (1280 pass, 0 fail; floor 1271 + 9 = 1280). Green ran on this source before the code commit.
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053
`npx tsc --noEmit -p tsconfig.json`: no errors, exit 0.

## Plants
handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py: 35/35 caught, on the finished tree before the code commit. Every file it touched was restored.
handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py without M1 and M2, using the guide's filter: 6/6 caught. Every file it touched was restored. M1 and M2 stay retired (they pinned the previous Cleric sheet). The kit file was not edited.
handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2b2-folk/plants-art2b2.py without F10, F14, F19, F20 and C14, using the guide's filter: 65/65 caught. Every file it touched was restored. Those five stay retired. F9 and Q2 stay. The kit file was not edited.
handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py without B11, B12, B13, B14, B16, B17, B18, B19, B20, B21 and B22, using the guide's filter: 27/27 caught. Every file it touched was restored. B10 and B15 stay. The kit file was not edited.
handoff/steps/tests/step-art2-pack/plants-art2.py without A10 and A25, using the guide's filter: 34/34 caught. Every file it touched was restored. The unmodified script still stops at A10 by the earlier ruling.
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py without T4, T5, T6, T7, T8, T20, T21 and T22, using the guide's filter: 16/16 caught. Every file it touched was restored. T2, T3, T9, T10 and T11 stay. The kit file was not edited.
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
pack/knight-32.png 108x48 98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b
pack/archer-32.png 108x48 1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f
pack/cleric-32.png 108x48 197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def
pack/villager-32.png 108x48 7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc
pack/merchant-32.png 108x48 292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
Re-run on the code commit left `git status` clean. The other 5 PNGs (ground, oak-400, oak-417, house-red, wolf) are byte-identical to the base (not in the pack diff). The manifest diff is the five unit assets' `rgbaSha256`, `pngSha256` and `bytes` only (15 lines each way, 30 in the stat). `script.sha256` stays `d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e` (`pack.ts` was not edited).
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
RECIPES and the bake CLI did not change. `body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
The product change in `folk.ts` is the guide's quoted file. One statement per line. `tube`, `boots`, `robe` and `tome` are one-line arrows. `hair` is an arrow whose body is an array literal, not a brace statement body. No `if`, no `for`, no chained control headers. Nothing was joined onto a header to fit a cap.
The four test files are the kit copies. `tests/tools/art2-robe-family.test.ts` and the ruled lines in the earlier tests contain braceless `if (...) continue` and innermost `for (...)` lines. Those lines were not written here and were not restyled (the four files match their listed sha256).

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines:
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
No new `??`. `folk.ts` has none. `or()` is not used in `folk.ts` (tube's `t0 = 0, t1 = 1` are the guide's defaults).

## Size
`git diff --numstat 6421b00c372cc05ae56644cf895727823c418cee -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 293 additions and 36 deletions. Counted 329. The limit is 400. The caps' sum is 329. `pack-manifest.json` is generated and excluded (stat shows 30; it is not in the 329). The five PNGs are binary and count 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/recipes/folk.ts | 26 | 21 | 47 | 47 (exact) |
| tests/tools/art2b2-folk.test.ts | 8 | 8 | 16 | 16 (exact) |
| tests/tools/art2b3-wolf.test.ts | 5 | 4 | 9 | 9 (exact) |
| tests/tools/art2-cleric-neck.test.ts | 3 | 3 | 6 | 6 (exact) |
| tests/tools/art2-robe-family.test.ts | 251 | 0 | 251 | 251 (exact) |
| 5 PNGs | 0 | 0 | 0 | 0 |
| Total | 293 | 36 | 329 | 329 (limit 400) |

## Shipped tests (sha256, unchanged)
e49eccae574d3040feeeee6324b53d10bb2a0b92df5941efd42839cd9d2fdc0f  tests/tools/art2-robe-family.test.ts
9520544ba0c846b3a540663485e9550735c48ac8bfd12ff6d9f1c4f9e018da87  tests/tools/art2b2-folk.test.ts
0798a65190617a45fc52c09c2e386a1698a386dbe716783c2629576904608e86  tests/tools/art2b3-wolf.test.ts
64dc96af7d62fb0af650d2b66f96d92cf04cfd15d884bbfaf62295c37de3ac6a  tests/tools/art2-cleric-neck.test.ts
`sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2-robe-family passed. The kit was not edited. The shipped tests do not read `ref/`.

## Helpers & self-review (required)
- Helper b6ba3d00-01dd-465e-8cd1-9d04d681ba92: read-only review of the pre-sweep snapshot of `folk.ts` and the four tests against the guide (interface, caps, kit shas, must-nots, ruled test lines). Verdict PASS. It found no product change and did not edit the tree.
- Helper 5e4564dd-2e18-49cf-bb27-be9e66d19a69: read-only Rule 8, law 12 and plant-anchor review of the snapshot `folk.ts`, including the live ART2b2 folk anchors other than retired F10, F14, F19 and F20. Verdict PASS. All 33 robe-family anchors once, no substring pair, F9 and Q2 once, no `??`, no colour literal. It did not edit the tree. No product change.
- Kit script handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py: 35/35 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py, M1 and M2 filtered: 6/6 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b2-folk/plants-art2b2.py, F10, F14, F19, F20 and C14 filtered: 65/65 caught, before the code commit. The tree was restored.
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
- One-off command file `/tmp/robe-family/run-plants.py`: ran each plant script above, applied the guide's filters, and checked `sha256sum -c` plus `git status` after each. Inline Python (not saved) dry-counted the filters, checked the folk anchors, and read the bake manifest hashes. The green log is split into the test, typecheck and checks files in this folder. Tools tsc was the 3 base errors above. Bake logs: `/tmp/robe-family/bake32.log` and `/tmp/robe-family/bake48.log`. Pack log: `/tmp/robe-family/pack-rerun.log`.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1280/0. Tools tsc only the 3 base errors; root tsc none. The four shipped tests match their listed sha256. Plants 35/35, then 6/6, 27/27, 35/35, 65/65, 27/27, 34/34, 40/40, 32/32, 30/30, 31/31, 16/16, 34/34, 38/38, 18/18 and 25/25, with the retired filters as ruled. Port check prints the ten pack lines and leaves the tree clean, the 5 other PNGs byte-identical, the manifest diff the five units' 30 lines, and both bake hashes unchanged. Smoke not run, as the guide says. Rule 8 scan clean for the new product code (section above; the kit tests were not restyled). `??` scan is the 8 allowed lines. Counted 329, each file at its cap, under the 400 limit, manifest excluded. Diff names only the 11 Files-list paths plus this hand-back. QA checklist: G1 done (shipped shas, plants as ruled); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted `folk.ts` kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 11 Files-list paths plus this hand-back); G7 done (329, under 400, each cap held; the generated manifest is excluded); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted `folk.ts`. The four tests are the kit files, byte for byte. The Cleric orb is UX ruling B only (`ell` at `shR`, `glow:2`, `dx: 4.15`, `dy: 7.625`, `rz: 1.8`, `dz: -10.225`), with no face, hole, cast or second tell. Nothing reads `ref/` at test time. No new dependency, and no cache that grows.
- Base is `6421b00c372cc05ae56644cf895727823c418cee` (the kit-push). The guide names `d4b4206f121439ec5eb8d4dbf0f98a98e9071ccf`. `git diff` of tools, tests, src, package.json and package-lock between those two shas is empty. Counted lines are against `6421b00`.
- `body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. The line rule is untouched. Each unit's `w`, `from`, `skin`, `visor`, `noMirror` and `rig` are the base's. The Cleric may use 18 colours for this one orb; every other unit stays at 16 or fewer.
- The Merchant coat has no `gap`. The art2b3 notch test injects `gap: 2.6` on its coat copy. Retired plants F10, F14, F19, F20, C14, M1 and M2 were not kept alive with a dummy row or helper. F9 `[1.6, 14.5, 8.4]` and Q2's crown line stay once each.
- Counted 329, the caps' sum, under 400. Nothing was wrapped or joined to fit. The manifest is generated and excluded. The five PNGs count 0. `script.sha256` is unchanged because `pack.ts` was not edited. The bake did not change (`5a80b053…` and `57bb178c…`).
- Earlier open questions stay open (Cleric-neck 1, ART2b3 1–3, ART2b1 1–5). This step adds none. Both read-only reviewers returned PASS and no product change. The kit tests were not restyled.

## Next step (optional proposal)
- The CEO's eye on these stills, via Chief Of Staff. Not ART2b4.
