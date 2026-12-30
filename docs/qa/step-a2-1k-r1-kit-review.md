# Step A2-1k r1 Kit Review — Roll 4 vary + stone-lantern@1 starter, and two docs-only fixes

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Kit:** a2-1k-v2/ (a2-1k-v1 ignored, as instructed)
- **Docs:** a2-1k-docs/
- **Base:** origin/main d0985ba18bb8650222df93c5afe87471f20341aa

## Verdicts

- **Kit: OK TO SEND** (0 must-fix items)
- **Docs: OK TO SEND** (0 must-fix items)

## 1. Kit integrity, tree, size and Files table

| File | Lines | Mode | sha256 | SHA256SUMS |
| --- | ---: | --- | --- | --- |
| step-a2-1k.md | 753 | 444 | bbce5dff1d5b2991558de46e5fd06e12790f4f531b8ce7adb73430f12ce87a13 | OK |
| paste-chatA.txt | 11 | 444 | a0140c7094b102a07b7b9452a99fd811b442c5c09685199cb84f459f20556b45 | OK |
| SHA256SUMS | 2 | 444 | 4a21c824d74910727d418b653c6789a099a2512a5c1eeff91a59ae94dcfab478 | — |

- Fresh anonymous clone at base d0985ba1. The reference diff (guide lines 174–752) applied cleanly with git apply --index.
- git write-tree = ddf55fc18b77fd8ac14bb8a21a4f250687ba3916 — exact match. A second fresh clone gave the same tree.
- bash scripts/step-size.sh d0985ba18bb8650222df93c5afe87471f20341aa → 346 changed lines (+311 -35). Matches the guide Size line and Done means. Within the 350 target and the 400 cap.
- 13 changed files. tests/FLOOR = 1765.
- Files table: 13/13 blobs and deltas match. No changed file ends with a trailing blank line. git diff --cached --check is clean.
- Paste: guide-integrity line says 753 lines and bbce5dff…, both correct. Base, branch, scope list (13 files), rulings R1–R5 and the Gates line (including depcruise src tools) agree with the guide.

| Path | Delta | Blob |
| --- | --- | --- |
| data/recipes/stone-lantern@1.json (new) | +28 −0 | 5a53685e86d9f90544096d83faac2f718d1420b1 |
| data/templates/demo.tileproj/recipes/stone-lantern@1.json (new) | +28 −0 | 5a53685e86d9f90544096d83faac2f718d1420b1 |
| src/art/debug-panels.ts | +5 −12 | 26e3c61dcdbf7e76ef8f7f0a150458223ea695ba |
| src/art/index.ts | +1 −0 | 0dc3b8806929283f49393bf05d8da2d8ae4a76e2 |
| src/art/recipe-bake.ts | +11 −7 | bd89e80893ef3853ee6596ab7f5158b435a98454 |
| src/art/recipe-finish.ts | +14 −10 | 7a7ea4d339b02f131ef24d981255c6b4bf1d7306 |
| src/art/recipe-vary.ts (new) | +61 −0 | efd7d90a1973a8870af7a7b99e4626fc099af0f4 |
| src/art/tile-seamless.ts | +5 −3 | dfa904be26b925fb3bd3c4dbba40565593ba8bd4 |
| tests/FLOOR | +1 −1 | fdd3a56258401def803da0365a19e61b17f1704a |
| tests/art/a2-1k-roll4-vary.test.ts (new) | +151 −0 | dbbc7e11c725c062448ce4d09b333e3f01697043 |
| tests/tools/f3b-pack.test.ts | +1 −1 | 443e4077da22de16a913b266f53e96931e29a633 |
| tests/tools/m1-1e-starter.test.ts | +1 −1 | 9fb3be57df62cae4f9969d0db5f3658c016cabc6 |
| tools/project/pack-template.ts | +4 −0 | fa26419b51792e53194854359a936d492697973a |

## 2. Standard gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npx tsc --noEmit -p tsconfig.json | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npm run green | exit 0; 1765 tests, 1765 pass / 0 fail; check:floor OK (pass 1765, floor 1765); eslint 0 warnings; depcruise src 225 modules / 663 deps / 0 violations; check:state OK; check:law OK; check:diff findings: 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, no dependency violations found (427 modules, 1432 dependencies cruised) |
| npx depcruise --config .dependency-cruiser.cjs src | exit 0, no dependency violations found (225 modules, 663 dependencies cruised) |
| Focused suites (guide list, 6 files) | 34 pass / 0 fail |
| Full tests/art/*.test.ts | 146 pass / 0 fail |
| Permanent pins | 7/7 unchanged by blob (see below) |
| b2s SHA256SUMS | 4/4 OK |
| Protected files | src/types/, src/art/recipe-validate.ts, src/art/recipe-cache.ts, tools/maker/, scripts/, package.json, package-lock.json unchanged |
| Goldens | tests/tools/golden unchanged; demo-parity.json sha256 90dde42a3f1aeec4845ea3d5997e1f6bf06b9ec039bc070309d4eb4a49a86839 |

Pins (applied tree): tools/art-bake/body.ts 4977e22cad7ab3a146442c6eca93aadbef3cdef6; src/types/core-types.ts 04c152c4f479f918dcf02f5d9664b5a13a9b567d; handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a48e8a6273c7ca34d8096c1d44dbdd0fe; .dependency-cruiser.cjs 6fa4688e86cd71b71224138fc0c0657755b19780; package.json 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e; scripts/check-law.sh 31fad1cf8014b953a13f0a8896565da58693d912; package-lock.json 85b42f99fca12de0729a19b6fb2772db70aff7ee.

### Smokes

Solo and sequential, on free ports 9211–9214, avoiding 6081 and 5903. No shared lock or other bot's logs were used.

| Run | Port | Result | Check 11 @390 | Check 11 @360 |
| --- | ---: | --- | --- | --- |
| b2s 1 | 9211 | 37 ok / 0 FAIL, SMOKE PASS | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; zoom-walk p95 3.30 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; zoom-walk p95 2.90 ms |
| b2s 2 | 9212 | 37 ok / 0 FAIL, SMOKE PASS | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; zoom-walk p95 3.30 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; zoom-walk p95 2.80 ms |
| b2s 3 | 9213 | 37 ok / 0 FAIL, SMOKE PASS | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; zoom-walk p95 2.70 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; zoom-walk p95 2.80 ms |
| f4b1 | 9214 | 14 ok / 0 FAIL, SMOKE PASS | — | — |

## 3. EA's specific checks (own probes against the base tree d0985ba1 in a separate clone)

- **v1 path and moss-crate@1 unchanged.** Both moss-crate@1 files (data/recipes and the demo template) are byte-identical to base. Re-baked moss-crate@1 RGBA: tile 32 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6, tile 48 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9, the same on base and applied. moss-crate@1 bakes for seeds 0..63 at tile 32: 64/64 identical to base. rollVariants on moss-crate@1 for 5 base seeds × tiles 32 and 48: 10/10 identical to base (seeds, params, RGBA, keeper).
- **shift 0 / absent takes the original path.** All 24 v2 fixture recipes on base (tests/fixtures/bg-1a hardened and naive), each as stored, with vary.shift removed, and with vary.shift set to 0, baked at 6 seeds × tiles 32 and 48: 864/864 RGBA and foot identical to base. The seamless-flagged probe recipes with shift 0 (9 pattern cases × 24 seeds) were also identical to base, 216/216. Torus tile with shift 0: 30/30 identical to base; shift absent: 30/30 identical to base.
- **bakeRecipeInspect matches bakeRecipe.** stone-lantern@1 and moss-crate@1, seeds 0..49, tiles 32 and 48: 200/200 identical. bakeRecipeInspect calls bakeRecipe with a sink (src/art/recipe-inspect.ts:68), so it gets the same shift.
- **src/art stays pure.** src/art/recipe-vary.ts has zero import lines. No src/art file contains Math.random, Date.now, performance.now, requestAnimationFrame or setTimeout. The only imports in src/art from outside src/art are ../types/art-recipe-v2-grammar.ts (existing). mulberry32 moved to src/art/recipe-vary.ts:10-19 with the same constants as the base debug-panels copy, and is re-exported at src/art/debug-panels.ts:9.
- **Preview variant = saved pick.** stone-lantern@1, base seeds 0..199, tiles 32 and 48 (400 rolls, 1600 slots): re-baking bakeRecipe with pickVariant's { seed, params } equals the preview RGBA 1600/1600; bakeRecipeInspect 1600/1600. The doc was not mutated in 400/400 rolls, and a caller params object { height: 0, tint: 0 } was not mutated.
- **Independent CN-038 stream.** With my own Mulberry32 and draw formula, slot params matched 1600/1600 and deriveVaryShift matched 1600/1600.
- **4 Roll 4 variants differ.** 400/400 rolls had 4 distinct RGBA (histogram {"4":400}). At base seed 0 the slots were: s0 {height 1, moss 0, tint 1} shift (-2,-2); s1 {height 2, moss 2, tint 0} shift (1,2); s2 {height 1, moss 2, tint 2} shift (-1,2); s3 {height 0, moss 2, tint 1} shift (2,-1). Across 200 base seeds, height took ≥2 values in 191/200 rolls, tint in 191/200, moss in 192/200. Opaque rows ran 2..27 (height 2), 3..27 (height 1) and 4..27 (height 0), and the lamp showed the warm, cool or rose ramp by tint. So proportions and colours both change.
- **Pattern origin only.** Full-canvas 32×32 flat rects, shift 3, seeds 0..39, comparing each shifted pixel (x, y) with the shift-0 pixel (x+dx, y+dy), excluding the 1 px outer rim where rim lighting depends on position: vnoise 32090/32090, fbm 32090/32090, brick 32090/32090, shingle 32090/32090, bark 32090/32090, leafCluster 32090/32090, flat shade.dither bayer4 32090/32090, flat finish.dither bayer4 32090/32090, flat+vnoise finish.dither 32090/32090, flat shade.dither + brick 32090/32090. stone-lantern@1 shift 2 vs shift 0, seeds 0..59: silhouette identical 60/60, foot and shadow identical 60/60, pixels changed 59/60. Inset 16×16 rects across the 9 pattern cases × 20 seeds: silhouette identical 180/180, palette lock clean 180/180. stone-lantern@1 palette lock clean 100/100 seeds.
- **Seamless wrap.** Seamless full-canvas recipes, shift 3, seeds 0..39: shifted (x, y) equals shift-0 (wrap(x+dx), wrap(y+dy)) for vnoise, fbm, brick, shingle, bark, leafCluster, flat shade.dither, flat finish.dither, flat+vnoise finish.dither and flat shade.dither + brick, each 32659/32659. Torus tile: shifted pixel equals the base tile's sample(x+dx, y+dy) for shift 1, 2, 3 and 4, each 30720/30720; tileSeam delta 0 in 30/30 seeds for each shift. The wrap is applied at src/art/recipe-bake.ts:44, src/art/recipe-finish.ts:47, :49 and :62, and the offset is added before the torus wrap at src/art/tile-seamless.ts:97.

## 4. Rulings, quotes, starter and scope

- Guide lines 56–90 are byte-identical to docs/maker/roll4-vary-rulings.md (35 lines, sha256 60f00643b44fc2bf419ad1ba7c176d1302107a54485289b0bfcbc7d35d8f7ecb, the same file on main, in the shared copy and in the accepted plan v2 folder).
- Guide line 42 = CN-038 line 67, word for word. Guide line 46 = project-format.md line 1436. Guide lines 50 and 52 = arch doc lines 233 and 236. All exact.
- Grammar quote (guide lines 100–114) = src/types/art-recipe-v2-grammar.ts lines 300–314 on base, exact.
- **A2-1k-R1** matches DSK §1 and CN-038: per-slot Mulberry32 at the slot seed, sorted keys, CN-038 formula, fresh params object. Implemented at src/art/debug-panels.ts:165-170 and src/art/recipe-vary.ts:41.
- **A2-1k-R2** matches DSK §1 "Reproducible after a pick": start at seed, discard one draw per sorted key, then dx, dy; absent or 0 returns NO_SHIFT and the unshifted path (src/art/recipe-vary.ts:53, src/art/recipe-bake.ts:88-89). Defaults are named in VARY_DEFAULTS (src/art/recipe-vary.ts:3).
- **A2-1k-R3** matches DSK §1: only vnoise/fbm, shade.texture and bayer4 sample origins move; seamless adds the offset before the wrap. Verified by the probes above.
- **A2-1k-R4**: validator untouched; the kit test covers recipeInvalid and recipeOverBudget cases.
- **A2-1k-R5**: stone-lantern@1 is formatVersion 2, passes validateArtRecipe and readRecipeDoc, lintRecipe has 0 fails, paletteLockPixels is 0. The two copies are byte-identical. tools/project/pack-template.ts:91-93 copies it into the demo template recipes and adds no map object (the only placed recipe object stays moss-crate-1, line 87). No map or other file references stone-lantern. packTemplate output: 20 files vs 19 on base; the only difference is the added recipes/stone-lantern@1.json, and no other packed file changed. So f3b-pack made.size 19 → 20 (tests/tools/f3b-pack.test.ts:48) and the m1-1e-starter list (tests/tools/m1-1e-starter.test.ts:37) are justified and in scope.
- **Scope creep:** none. The 13 files are exactly the guide scope. No UI, format, schema or CN change.
- **Build law:** no requestAnimationFrame, clock, timer, Math.random, network or cache added; UNIT/TILE pipes untouched; no copied chess trees; own entry/pack kept; no UI, so no touch targets; Law 10 kept (unknown texture values still skipped, src/art/recipe-finish.ts:16); Law 12 named defaults; Law 13 no new cache; cache key unchanged (src/art/recipe-cache.ts:25, file unchanged).

## 5. Docs-only fixes

| File | Lines | Mode | sha256 | SHA256SUMS |
| --- | ---: | --- | --- | --- |
| phase-1c4-slice-plan.md | 61 | 444 | df7f39f29dc7501a29e9d95a4a1da58b8ed0c7000dbd0f7cf98c175d0a1449ca | OK |
| features.md | 143 | 444 | 038f069f2102c558f7e763f3aa44ee71795da6da717b2f75e1e487ed44bb41d0 | OK |
| SHA256SUMS | 2 | 444 | 8a1f1741374791b90032846c5d542e2965e5109d1b987aadabf5ee6500cc8e86 | — |

Both docs pass box-paths (box-paths PASS) and raw grep (0 hits).

**Slice plan.** Main's docs/maker/phase-1c4-slice-plan.md is identical to the accepted plan v2. The docs fix changes only rows 5 and 6 (lines 28–29):
- Row 5 adds "Shipped, reuse, do not rebuild: src/art/debug-panels.ts (A1-1g: debugPanels, panelSilhouette, panelValueCheck, panelStageZoom, panelOnionFoot, rollVariants, pickVariant)". On d0985ba1 all seven are exported: panelSilhouette line 39, panelValueCheck 52, panelStageZoom 74, panelOnionFoot 92, debugPanels 140, rollVariants 167, pickVariant 181 of src/art/debug-panels.ts. A1-1g merged as PR #223.
- Row 6 adds "Shipped, reuse, do not rebuild: src/art/ref-palette.ts (A1-1f: extractRefPalette, guideMask, downscaleRef)". On d0985ba1: downscaleRef line 59, guideMask 199, extractRefPalette 225 of src/art/ref-palette.ts. A1-1f merged as PR #222.
- Nothing else in the plan changed.

**features.md.** Changes against main: baseline line 3 (498246fb → d0985ba1, PR #241, 1758 tests), line 26 wording, and added lines for H4a–H4c, the art slices, Unit Sheet v2, Bake Sketchbook, and the two Checks tools; FLOOR and depcruise counts updated.
- Baseline: d0985ba1 is "docs(qa): add step SB-1a2 r1 post-merge check", after merge 0375478 "Merge PR #241: Step SB-1a2 r1". tests/FLOOR on d0985ba1 is 1758. 498246fb is "Merge PR #205". The merges after #205 run through #241 with none missing (#229 and #230 are titled "Merge pull request"). The range PRs #206–#241 is right.
- Line 26: no Bayer code remains in src/runtime (only comments recalling "U3's Bayer"); the renderer moved to stepped bands in M1-2a. src/art/recipe-finish.ts uses bayerStep for shade.dither and finish.dither "bayer4" (base lines 46, 59, 78). Correct.
- Spot-checked claims, all true on d0985ba1: bakeRecipeInspect, opAt, occludedOps exported; lintArtHealthI, lintArtHealthII, lintArtHealth, gateReadability1x exported; BAYER4 and texture kinds shingle, brick, bark, leafCluster in src/art/shade-modes.ts; applySelOut, applyContactAo, applyFinishSelOutAo exported; src/types/art-recipe-v2-grammar.ts exists; bakeNormalMap, bakeRecipeNormalMap exported; tileSeam and bakeAutotile exported; cleanEdgeUpscale, cleanEdgeRotate, portraitPixels exported; lintRecipe and RECIPE_MACROS exist; simulateCvd, deltaE00, cvdPairVerdict in src/art/cvd.ts; steadyUi and shakeCam exported; recipeArtRows exported; Choose a recipe picker with IntersectionObserver thumbnails exists; tile-project formatVersion 6 and map 5; demo map places moss-crate@1; bounded recipe cache (RECIPE_CACHE_MAX_ENTRIES 64); catalogue rev 30 with 65 behaviours; depcruise src on base 224 modules / 0 violations; qa-verify subcommands publish, pr, phone, pixels; kit-presend accepts --pixels and --ui (Parts 6–7 per PR #209); MAX_UNDO = 50.

## Non-blocking notes

1. The kit test named "shift 0 and shift absent are byte-identical to pre-slice v2 bake" (tests/art/a2-1k-roll4-vary.test.ts:79) compares shift absent with shift 0 on the new code only; it does not compare with the base bake. QA's own comparison with base (864/864) covers this.
2. Sphere-shaded probes do not equal the translated shift-0 pixel, which is expected: the sphere lighting stays at its own position while only the noise or dither origin moves. Silhouette checks confirm geometry stays put.
3. The recipe raster of a seamless-flagged recipe is not itself seamless at shift 0 either; the seamless output is the torus tile from bakeRecipeSeamlessTile, which stays seamless after the shift.
