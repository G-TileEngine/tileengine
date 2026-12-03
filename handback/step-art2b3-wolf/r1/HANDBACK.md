# Hand-back step-art2b3-wolf r1
Step file: docs/maker/steps/step-art2b3-wolf.md (r1, sha256 cb16001c91c707e4e29d0984bd4528f0c7af0d695427f05d06fe85537b17f5ac)
Base commit: 092115cac4003a546f1e1b59b5bbe8818b1dc0e2     Head commit: 368b5ffc646ab55b323cf774c5ae81cf28f6e9cf     Tree: e818f9c54e869c04538dfd267a93383730b36c49     Branch: step/step-art2b3-wolf-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art2b2-folk.test.ts
A	tests/tools/art2b3-wolf.test.ts
M	tools/art-bake/body.ts
M	tools/art-bake/pack-manifest.json
M	tools/art-bake/pack.ts
A	tools/art-bake/pack/wolf-32.png
A	tools/art-bake/quad.ts
M	tools/art-bake/recipes/folk.ts
A	tools/art-bake/recipes/wolf.ts

## Green
npm test: 1264/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 368b5ffc646ab55b323cf774c5ae81cf28f6e9cf
Code tree: e818f9c54e869c04538dfd267a93383730b36c49
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0. `npm run green` exited 0 (1264 pass, 0 fail; floor 1256 + 8 = 1264). Green ran on this source; `npm ci` then reinstalled the lockfile and left every tracked file unchanged.
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(192,221) TS7053
- tools/maker/home.ts(192,266) TS7053

## Plants
handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, on the finished tree before the code commit. Every file it touched was restored.
handoff/steps/tests/step-art2b2-folk/plants-art2b2.py: 70/70 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py: 38/38 caught, on the same tree. Every file it touched was restored.
handoff/steps/tests/step-art2-pack/plants-art2.py unmodified: stops at A10 by design (Ruling 9 of ART2b1), `AssertionError: ('A10 the slate house', 0)`, exit 1, before any write of that plant. The tree was restored.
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
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
Re-run on the code commit left `git status` clean. `writePack` itself prints nothing (the shipped test stubs `console.log`). The 9 earlier PNGs are byte-identical to the base (no diff). `wolf-32.png` is 617 bytes, file sha256 `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f`.
`node tools/art-bake/bake.ts /tmp/art2b3-bake-out 32 48` printed twenty-six lines (the guide's `/tmp/b` path; the lines do not depend on the directory):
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
New control flow is one statement per line, with braced bodies. No chained headers. `jointAt`'s throw stays in a braced `if`. `quad.ts`'s side loop is a braced `for`. The nine side joints are one `Object.assign`, the same shape as the biped's joint write, not a joined header. The pack append stays inside the existing braced `for`. The CLI's innermost `for (…) console.log` is unchanged. Nothing was joined onto a header to fit a cap.
The shipped `tests/tools/art2b3-wolf.test.ts` is the kit file verbatim. It contains one braceless `if (edge) assert.ok(...)` at line 56. That line was not written here and was not restyled (the file's sha256 is the kit's).

## ?? scan
`grep -rnI '??' tools/art-bake` shows only the 8 allowed lines:
- sprite.ts: `grid.mat[…] ?? null`, `grid.step[…] ?? 0`, `(s.mat[i] ?? null) !== null`, `s.mat[ny * s.w + nx] ?? null`, `PALETTE.bias[m] ?? 0`, `s.mat[i] ?? null`, `m ?? edge[i] ?? null`
- bake.ts: `process.argv[2] ?? fileURLToPath(...)`
No new `??`. `Unit.rig` is required. `or()` is still only `(v === undefined ? d : v)` for the type-optional Shape fields. The quadruped `tube` helper defaults `t0` and `t1` the way `folk.ts` does. Homogeneous lists are read through `at()`, except the plant-forced `a[2]`, `b[0]`, `hole[3]`, and `CELL.foot[0]` / `CELL.foot[1]`.

## Size
`git diff --numstat 092115cac4003a546f1e1b59b5bbe8818b1dc0e2 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'` is 179 additions and 21 deletions. Counted 200. The limit is 400. The caps' sum is 221. `pack-manifest.json` is generated and excluded (stat shows 66; it is not in the 200). The PNG is binary and counts 0.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tools/art-bake/body.ts | 15 | 12 | 27 | 30 |
| tools/art-bake/recipes/folk.ts | 6 | 6 | 12 | 12 (exact) |
| tools/art-bake/quad.ts | 34 | 0 | 34 | 45 |
| tools/art-bake/recipes/wolf.ts | 8 | 0 | 8 | 14 |
| tools/art-bake/pack.ts | 2 | 1 | 3 | 4 |
| tests/tools/art2b2-folk.test.ts | 2 | 2 | 4 | 4 (exact) |
| tests/tools/art2b3-wolf.test.ts | 112 | 0 | 112 | 112 (exact) |
| tools/art-bake/pack/wolf-32.png | 0 | 0 | 0 | 0 |
| Total | 179 | 21 | 200 | 221 (limit 400) |

## Shipped tests (sha256, unchanged)
7754d5e1e0a7685ba65e4baea0b276b61291f5c26da03911d49e1eebc9dbd433  tests/tools/art2b3-wolf.test.ts
8f10d21e7d3892dc0040288979ca0f143b5b99ab04fc46b0d2fdad9076b1d2df  tests/tools/art2b2-folk.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art2b3-wolf passed. The kit was not edited. The shipped tests do not read `ref/`. The ART2b2 test diff is the guide's 2 lines and nothing else.

## Helpers & self-review (required)
- Helper 5621365b-fad3-4deb-8e1a-69063254bc00: read-only review of the product against the guide, ref-art2b3.py, and plants-art2b3.py (Rule 8, law 12, anchors, caps, the Files list). It returned PASS on every check except one MUST-FIX: the kit test's braceless `if (edge) assert.ok` at tests/tools/art2b3-wolf.test.ts:56. That was not applied. The file is the kit copy, sha256 7754d5e1…, and a shipped test is not restyled. While it was reading, the plant run briefly mutated body.ts; it re-read the restored file. It did not edit the tree.
- Kit script handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught, before the code commit. The tree was restored.
- Kit script handoff/steps/tests/step-art2b2-folk/plants-art2b2.py: 70/70 caught, before the code commit. The tree was restored.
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
- One-off command file: none. An inline Python snippet (not saved) counted the plant anchors. The green log is the terminal log copied into this folder as the test, typecheck, and checks output. Plant logs: /tmp/art2b3-plants/. Tools tsc was the 3 base errors above. Bake log: /tmp/art2b3-bake.log. Pack log: /tmp/art2b3-pack.log.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1264/0. Tools tsc only the 3 base errors. Both shipped tests match their listed sha256. Plants 35/35, ART2b2 70/70, ART2b1 38/38, ART2a 34/34 with the unmodified script stopping at A10, then 40/40, 32/32, 30/30, 31/31, 24/24, 34/34, 38/38, 18/18, and 25/25. Port check prints the ten pack lines and leaves the tree clean, and the bake's twenty-six lines and hash. Smoke not run, as the guide says. Rule 8 scan clean for the new product code (section above; the kit test was not restyled). `??` scan is the 8 allowed lines. Counted 200, each file under its cap, under the 400 limit, manifest excluded. Diff names only the 9 Files-list paths plus this hand-back. QA checklist: G1 done (shipped shas, plants as ruled); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept); G5 done (do-not-touch paths absent from the diff); G6 done (only the 9 Files-list paths plus this hand-back); G7 done (200, under 400, each cap held; the generated manifest is excluded); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces or the plant anchors. Both shipped tests are the kit files, byte for byte. Nothing reads `ref/` at test time. RECIPES, the bake CLI, and the bake hash are unchanged. No new dependency, and no cache that grows. The ART2b2 test diff is the guide's 2 lines.
- Base is 092115cac4003a546f1e1b59b5bbe8818b1dc0e2. The guide names 051459a2af6162bd580bbed9331f0a773bed8b49. CoS said main had moved by docs only, and to branch from 092115c. `git diff` of tools, tests, src, package.json, and package-lock between those two shas is empty. Counted lines are against 092115c.
- `Unit.rig` is required. `jointAt` names the garment row, or the unit for the head marks. `parts()` takes the joints `unitView` already read, so it no longer takes the unit. `bone` is exported and still uses `Math.sqrt`. `BIPED` is `{ joints, base: mannequin }`. The humanoid sheets did not move.
- `quad.ts`'s `tube` helper defaults `t0` and `t1` the way `folk.ts` does. The nine side joints are one `Object.assign`, the same shape as the biped's joint write. The contact-shadow line stays `above > n && at(ps, above).cast`. The notch-0 check stays. `from` and `shadow` stay on the unit row, so they land in the manifest only.
- Counted 200, under 400. `folk.ts` is 12, the exact cap. `quad.ts` is 34 (cap 45) and `wolf.ts` is 8 (cap 14); neither was padded. The 6-unit silhouette sheet is rebuilt by the test and is not committed.
- The manifest's `script.sha256` is `d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e`, the hash of this `pack.ts`, not the trial's `1ba32dc5…`, because this `pack.ts` is not the trial file. The Wolf asset is appended. `wolf-32.png` is the guide's file sha `d31101b5…` (617 bytes) and RGBA `a36b5b5d…`. The 9 earlier PNGs are byte-identical to the base, and their file shas match the guide's A3a table.
- A read-only review asked to brace the kit test's `if (edge) assert.ok` at line 56. That file is the kit, sha256 `7754d5e1…`, and was left unchanged.

## Next step (optional proposal)
- The idle gate: the 6 idles and the silhouette sheet to the CEO's eye pass before any walk. ART2b4 is the walks.
