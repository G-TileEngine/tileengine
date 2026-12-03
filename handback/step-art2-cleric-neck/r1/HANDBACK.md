# Hand-back step-art2-cleric-neck r1
Step file: docs/maker/steps/step-art2-cleric-neck.md (r1, sha256 5cdf3574399045cdb1fc8d7be62b3608f51344c2eab1bc747fd9970315e380aa)
Base commit: 850dd8fdb3da4a55ae22b8fb4cc7d3dcb31e274a     Head commit: 5b9aa9a4663e8c13260d8546115129566fbeed21     Tree: 88415f858a4fb739032b04b2c06efbfc14e92b91     Branch: step/step-art2-cleric-neck-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
A	tests/tools/art2-cleric-neck.test.ts
M	tests/tools/art2b2-folk.test.ts
M	tests/tools/art2b3-wolf.test.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack/cleric-32.png
M	tools/art-bake/recipes/folk.ts

## Green
npm test: 1268/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 5b9aa9a4663e8c13260d8546115129566fbeed21
Code tree: 88415f858a4fb739032b04b2c06efbfc14e92b91
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change `package-lock.json` or any other tracked file. `npm run green` exited 0 (1268 pass, 0 fail; floor 1264 + 4 = 1268). Green ran on this source before the code commit; the commit is that source and nothing else.
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py: 8/8 caught, on the finished tree before the code commit. Every file it touched was restored.
handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2b2-folk/plants-art2b2.py unmodified: stops at F10 by Ruling 8 (the collar row is gone, so the anchor count is 0). `AssertionError: ('F10 no shadow under the collar', 0)`, exit 1, before any write of that plant. The plants before it had already restored. The tree was restored. The kit script was not edited.
The same script with F10 removed, as the guide's `python3 -c` filter: 69/69 caught. Every file it touched was restored.
handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py: 38/38 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2-pack/plants-art2.py unmodified: stops at A10 by design, `AssertionError: ('A10 the slate house', 0)`, exit 1, before any write of that plant. The tree was restored.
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
`node tools/art-bake/pack.ts` printed, and the same ten lines again on the code commit, which left `git status` clean:
```
pack/ground-32.png 512x1056 3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
`git diff --name-only <base> HEAD -- tools/art-bake/pack/` is only `cleric-32.png`. The other 9 PNGs are byte-identical to the base (file shas are the guide's A3a table). `cleric-32.png` is 704 bytes, file sha256 `3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5`, RGBA sha256 `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0`. The manifest diff is the Cleric asset's 3 lines (`rgbaSha256`, `pngSha256`, `bytes` 726 to 704). `script.sha256` is unchanged (`d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e`); `pack.ts` was not edited.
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
The bake manifest's `"hash"` is `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0`. RECIPES and the bake CLI did not change.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
The product change is data only. `folk.ts` replaces the Cleric robe's `lv` on one line and deletes the collar row. No new control flow, no chained header, and nothing was joined onto a header to fit the cap.
The three test files are the kit copies, byte for byte. `tests/tools/art2-cleric-neck.test.ts` has two innermost braceless `for (…) assert.ok(...)` lines (54 and 85). Rule 8 allows an innermost `for` with one statement. They were not restyled. `tests/tools/art2b3-wolf.test.ts` still has the kit's braceless `if (edge) assert.ok(...)` at line 56. That line was not written here and was not restyled. The ART2b2 diff is the two pin lines only.

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines:
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
No new `??`. The Cleric rows add none.

## Size
`git diff --numstat 850dd8fdb3da4a55ae22b8fb4cc7d3dcb31e274a -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 93 additions and 5 deletions. Counted 98. The limit is 400. The caps' sum is 98. `pack-manifest.json` is generated and excluded (stat shows 6; it is not in the 98). The PNG is binary and counts 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/recipes/folk.ts | 1 | 2 | 3 | 3 (exact) |
| tests/tools/art2b2-folk.test.ts | 2 | 2 | 4 | 4 (exact) |
| tests/tools/art2b3-wolf.test.ts | 1 | 1 | 2 | 2 (exact) |
| tests/tools/art2-cleric-neck.test.ts | 89 | 0 | 89 | 89 (exact) |
| tools/art-bake/pack/cleric-32.png | 0 | 0 | 0 | 0 |
| Total | 93 | 5 | 98 | 98 (limit 400) |

## Shipped tests (sha256, unchanged)
f4e3510a66714f81d4b623a05bd65a8ecd7836e2c27f0b3c6e49a748a4eda654  tests/tools/art2-cleric-neck.test.ts
0dc07f43ffa3a64b3fa57de9fa04af7694bf8b14a555cf286a44c8310da964a0  tests/tools/art2b2-folk.test.ts
c2ebc39eda7913e60cbbc7d1f32905a8040c9624ebbb4099d6c2e9f47cc82c19  tests/tools/art2b3-wolf.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2-cleric-neck passed. The kit was not edited. The shipped tests do not read `ref/`. The ART2b2 test diff is the guide's 2 lines and the ART2b3 test diff is the guide's 1 line.

## Helpers & self-review (required)
- Helper e280d933-bec9-4da1-8631-9728b92e7acc: read-only review of the snapshot diff (the Cleric rows, the pin lines, the anchors, the test shas, Rule 8). Worktree isolation, so it could not edit this tree. Its reply stopped at an acknowledgement and returned no findings.
- Helper d67aa13b-4395-481a-9656-2dba961d1146 (first ask and a resume): the same review, asked to print a six-line verdict. Both replies stopped at an acknowledgement and returned no findings. It did not edit this tree. No product change came from either helper. The kit tests were not restyled.
- One-off command file `/tmp/art2-cleric-review/run-plants.sh`: ran every plant script below, then `sha256sum -c` of the six product files and a `git status` compare after each. Every restore check passed. Not committed.
- Inline Python (not saved): counted the plant anchors (each once, none a substring of another), counted F10 and A10/A25 lines before the sweep, and decoded `pack/cleric-32.png` and the kit's `ref/expected/cleric-32.png`. Both RGBA hashes are `e25a47b8…`. The kit file itself is PIL (sha `4150360f…`, 1132 bytes) and is not the committed pack file.
- Kit script handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py: 8/8 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b2-folk/plants-art2b2.py unmodified: stopped at F10 (`AssertionError: ('F10 no shadow under the collar', 0)`), before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b2-folk/plants-art2b2.py with F10 filtered out, using the guide's command: 69/69 caught, before the code commit. The tree was restored.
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
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1268/0. Tools tsc only the 3 base errors. The three shipped tests match their listed sha256. Plants 8/8, ART2b3 35/35, ART2b2 69/69 with the unmodified script stopping at F10, ART2b1 38/38, ART2a 34/34 with the unmodified script stopping at A10, then 40/40, 32/32, 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the ten pack lines and leaves the tree clean, the other 9 PNGs byte-identical, the manifest diff the Cleric's 3 lines, and the bake's twenty-six lines and hash. Smoke not run, as the guide says. Rule 8 scan clean for the product change (section above; the kit tests were not restyled). `??` scan is the 8 allowed lines. Counted 98, each file at its exact cap, under the 400 limit, manifest excluded. Diff names only the 6 Files-list paths plus this hand-back. QA checklist: G1 done (shipped shas, plants as ruled); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted Cleric rows kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 6 Files-list paths plus this hand-back); G7 done (98, under 400, each cap held; the generated manifest is excluded); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted Cleric rows or the plant anchors. The collar row is deleted; there is no dummy collar. Boots, sleeves, hair, the other four units, and every helper are unchanged. The three test files are the kit files, byte for byte. Nothing reads `ref/` at test time. No new dependency, and no cache that grows.
- Base is 850dd8fdb3da4a55ae22b8fb4cc7d3dcb31e274a, the kit-push. The guide names 0d62cef9316b4e3e32be55cb2d7d11aa0e68061b. CoS said main had moved by docs only, and to branch from the kit-push. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against 850dd8f.
- The robe `lv` is the guide's, on one line: `[[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]]`. The hem `[1.6, 14.5, 8.4]` stays. The line rule in `body.ts` was not changed. Open question 1 (does the darkest-step neckline read as the neckline) stays open.
- ART2b2 plant F10 is retired, same class as A10 and A25. The unmodified script stops on the missing collar anchor. The sweep that counts is the guide's filter, 69/69. The kit plant file was not edited.
- Counted 98, the caps' sum, under 400. `folk.ts` is 3, the exact cap. The manifest is generated and not counted. `script.sha256` stays `d7d05382…` because `pack.ts` was not edited. The 5-unit and 6-unit silhouette sheets are rebuilt by the tests and are not committed.
- The kit's `ref/expected/cleric-32.png` is the ref painter's PIL file (sha `4150360f…`, 1132 bytes). Its pixels equal the committed pack file (both RGBA `e25a47b8…`). The committed file is `pack.ts`'s output: sha `3cd679e2…`, 704 bytes, as the guide's A3a table. The other 9 pack PNGs are byte-identical to the base.
- Two read-only reviewers returned no verdict. Nothing in the diff came from them. The kit test's braceless `if` and `for` lines were left as copied.

## Next step (optional proposal)
- The robe-family stills kit (the neck rule on the other four, plus their tells) and the terrain look kit. ART2b4, the walks, is still not started. ART2b3's open question 1 stays open.
