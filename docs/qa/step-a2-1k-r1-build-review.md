# Phase 1c.4 Step A2-1k r1 Branch Review: Roll 4 vary + stone-lantern@1 starter

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `96b9406c`)

- **Reviewed:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1k-r1-chatA`
- **Tip:** `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1` (`docs(handback): step A2-1k r1`, tree `a880fb946c7f3abc12371735a2978c99a26a4516`)
- **Code head:** `4ed219e4a9d21933cb7042cfa6c4e88b56253312` (`feat(art): step A2-1k Roll 4 vary.params and vary.shift`, tree `04b0f6aaf4c31699e17d2b9f9b97d9d04f4d0d0c`)
- **Base:** `39274c1a8eeaee2f4963d8fe2e2b785829c264c1` (`docs(maker,qa): add step A2-1k r1 kit, kit review and docs updates`), the kit docs commit and `origin/main`, on top of `d0985ba18bb8650222df93c5afe87471f20341aa`
- **`origin/main` at end of review:** `39274c1a8eeaee2f4963d8fe2e2b785829c264c1`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Guide:** `docs/maker/steps/step-a2-1k.md`, `753` lines, sha256 `bbce5dff1d5b2991558de46e5fd06e12790f4f531b8ce7adb73430f12ce87a13`, matching the approved kit `a2-1k-v2`.
- **Kit review on the branch:** `docs/qa/step-a2-1k-r1-kit-review.md`, `124` lines, sha256 `5f5c3222fe15c98e7a673e55f0dcb77a8b9407ec4a86c6b6edd1d1d17ff38c0a`, `OK TO SEND`; same content as the locked local copy.
- **Slice:** new zero-import leaf `src/art/recipe-vary.ts` (Mulberry32, CN-038 draw, wrap, `rollVaryParams`, `deriveVaryShift`). `rollVariants` draws `vary.params` per slot (`src/art/debug-panels.ts:165-167`). The bake derives `(dx, dy)` from the seed (`src/art/recipe-bake.ts:88`) and moves only the pattern sample origin: vnoise/fbm (`src/art/recipe-bake.ts:44`), `shade.texture` and `shade.dither` bayer4 (`src/art/recipe-finish.ts:47-50`) and finish bayer4 (`src/art/recipe-finish.ts:62`). Shift 0 or absent keeps `shadeCell` itself (`src/art/recipe-bake.ts:89`). Torus tile offset is added before the wrap (`src/art/tile-seamless.ts:97`, passed at `:145`). New v2 starter `stone-lantern@1` in `data/recipes/` and the demo template, copied by `tools/project/pack-template.ts:91-93` and placed on no map. `tests/FLOOR` goes from `1758` to `1765`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `96b9406c`, tip tree `a880fb94`, code head (`HEAD^`) `4ed219e4` and code tree (`HEAD^^{tree}`) `04b0f6aa` all match the reported values. The code head's parent is `39274c1a`, whose parent is `d0985ba1`.
- `git rev-list --count 39274c1a..tip`: 2 commits, `4ed219e4` and `96b9406c`. `d0985ba1..tip`: 3 commits, adding the kit docs commit `39274c1a`. All three have author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`.
- Merge-base of `origin/main` and the tip is `39274c1a`. `git merge-tree --write-tree origin/main HEAD` exits 0 and writes `a880fb946c7f3abc12371735a2978c99a26a4516`, the tip tree: clean fast-forward, no conflict.
- `git diff --name-status d0985ba1 39274c1a`: 4 files, 903 insertions, 6 deletions, docs-only.

| Docs-commit file | Change | Lines | sha256 | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/features.md` | M | 143 | `038f069f2102c558f7e763f3aa44ee71795da6da717b2f75e1e487ed44bb41d0` | `a2-1k-docs/features.md`, match |
| `docs/maker/phase-1c4-slice-plan.md` | M | 61 | `df7f39f29dc7501a29e9d95a4a1da58b8ed0c7000dbd0f7cf98c175d0a1449ca` | `a2-1k-docs/phase-1c4-slice-plan.md`, match |
| `docs/maker/steps/step-a2-1k.md` | A | 753 | `bbce5dff1d5b2991558de46e5fd06e12790f4f531b8ce7adb73430f12ce87a13` | `a2-1k-v2/step-a2-1k.md`, match |
| `docs/qa/step-a2-1k-r1-kit-review.md` | A | 124 | `5f5c3222fe15c98e7a673e55f0dcb77a8b9407ec4a86c6b6edd1d1d17ff38c0a` | kit review, match |

- **Trial tree.** From the code tree `04b0f6aa`, removing the two added kit docs and restoring `docs/maker/features.md` and `docs/maker/phase-1c4-slice-plan.md` to their `d0985ba1` blobs writes `ddf55fc18b77fd8ac14bb8a21a4f250687ba3916` exactly, the kit trial tree. No product delta. (Simply deleting all four docs instead writes `98b7676f…`, because two of them are modifications, not additions.)
- **Scope.** Code commit vs `39274c1a`: exactly the 13 scoped files, 311 insertions, 35 deletions. The only data change is the two new `stone-lantern@1.json` files (+28 each). Hand-back commit vs code head: adds only `handback/step-a2-1k/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`. Branch vs base: 16 files, +415 −35.
- Files-table blobs and deltas, 13/13 match guide lines 135–147: `data/recipes/stone-lantern@1.json` +28 −0 `5a53685e`, `data/templates/demo.tileproj/recipes/stone-lantern@1.json` +28 −0 `5a53685e`, `src/art/debug-panels.ts` +5 −12 `26e3c61d`, `src/art/index.ts` +1 −0 `0dc3b880`, `src/art/recipe-bake.ts` +11 −7 `bd89e808`, `src/art/recipe-finish.ts` +14 −10 `7a7ea4d3`, `src/art/recipe-vary.ts` +61 −0 `efd7d90a`, `src/art/tile-seamless.ts` +5 −3 `dfa904be`, `tests/FLOOR` +1 −1 `fdd3a562`, `tests/art/a2-1k-roll4-vary.test.ts` +151 −0 `dbbc7e11`, `tests/tools/f3b-pack.test.ts` +1 −1 `443e4077`, `tests/tools/m1-1e-starter.test.ts` +1 −1 `9fb3be57`, `tools/project/pack-template.ts` +4 −0 `fa26419b`.
- **Step size.** `bash scripts/step-size.sh 39274c1a8eeaee2f4963d8fe2e2b785829c264c1`: `step-size: 346 changed lines (+311 -35) against 39274c1a: 150-400: normal`, exit 0, inside the 350 target. Against `d0985ba18bb8650222df93c5afe87471f20341aa`: `step-size: 1255 changed lines (+1214 -41) against d0985ba1: over 500: rejected (split the step)`, exit 1, because that base also counts the kit docs (903 + 6 = 909; 346 + 909 = 1255). The hand-back quotes both lines.
- **Pins 7/7 unchanged** vs base: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe`, `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. b2s `sha256sum -c SHA256SUMS`: 4/4 OK.
- **Protected paths** unchanged vs base: `src/types/`, `src/art/recipe-validate.ts`, `src/art/recipe-cache.ts`, `tools/maker/`, `scripts/`, `package.json`, `package-lock.json`, `tools/play-stage/`, `src/runtime/`.
- **Box paths.** `node tools/checks/box-paths.ts` on the three hand-back files and on the branch diff: `box-paths PASS`. Raw grep of the branch diff and hand-back files for the box prefixes: 0.

## 2. Gates (fresh anonymous clone, TMPDIR under the workspace)

| Gate | Result |
|---|---|
| `npm ci` | exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | exit 0, no output |
| `npx tsc -p tools/tsconfig.json --noEmit` | exit 0, no output |
| `npm run green` | exit 0; tests 1765, suites 9, pass 1765, fail 0, cancelled 0, skipped 0, todo 0; `check:floor OK (pass 1765, floor 1765)`; eslint exit 0; depcruise `225 modules, 663 dependencies`, no violations; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 39274c1a)` |
| Focused suites (guide line 163 list, 6 files) | tests 34, pass 34, fail 0; A2-1k file alone 7/7 |
| Full `tests/art/*.test.ts` (26 files) | tests 146, pass 146, fail 0 |
| `npx depcruise --config .dependency-cruiser.cjs src tools` | exit 0; `427 modules, 1432 dependencies`, no violations |
| `npx depcruise --config .dependency-cruiser.cjs src` | exit 0; `225 modules, 663 dependencies`, no violations |
| b2s smoke, port 9231 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9232 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9233 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| f4b1 smoke, port 9234 (solo) | exit 0, 14 ok, 0 FAIL, `SMOKE PASS` |

- The four smokes ran one after another. Before the first, no other smoke or headless Chrome was running. Ports 6081 and 5903 were not used. No shared lock was used.
- Each b2s run: GL equals the JS reference with 0 px off by more than 2, worst 1 (4 such lines). HUD ungraded: `0 of 631800 px` differ outside the board at 390 and `0 of 583200 px` at 360.

### Check 11 (zoom walk) per run

Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Run | Check 11 @390 | p95 @390 | Check 11 @360 | p95 @360 |
|---|---|---:|---|---:|
| b2s 1 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0 | 3.20 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0 | 2.70 ms |
| b2s 2 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0 | 3.60 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0 | 3.10 ms |
| b2s 3 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0 | 3.60 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0 | 3.10 ms |

## 3. Recipe checks on the built branch (kit-review probes, base `d0985ba1` in a separate clone)

- **v1 goldens and moss-crate@1 (CoS request).** `tests/tools/golden` is unchanged vs base; `tests/tools/golden/demo-parity.json` sha256 `90dde42a3f1aeec4845ea3d5997e1f6bf06b9ec039bc070309d4eb4a49a86839`. Both `moss-crate@1.json` files (`data/recipes/` and the demo template) are byte-identical to base (`cmp`). `data/recipes/` holds only the unchanged `moss-crate@1` plus the new `stone-lantern@1`. Re-baked `moss-crate@1` RGBA: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`, the same on base and branch, matching the pins. `moss-crate@1` bakes for seeds 0..63 at tile 32: 64/64 identical to base. `rollVariants` on `moss-crate@1`, 5 base seeds × tiles 32 and 48: 10/10 identical to base (seeds, params, RGBA, keeper).
- **Shift 0 or absent matches the base bakes.** All 24 v2 fixture recipes on base (`tests/fixtures/bg-1a` hardened and naive), each as stored, with `vary.shift` removed, and with `vary.shift` set to 0, baked at 6 seeds × tiles 32 and 48: 864/864 RGBA and foot identical to base. Seamless-flagged probe recipes with shift 0: 24/24 identical to base for each of 9 pattern cases. Torus tile with shift 0: 30/30 identical to base; shift absent: 30/30 identical to base.
- **Inspect equals bake.** `stone-lantern@1` and `moss-crate@1`, seeds 0..49, tiles 32 and 48: `bakeRecipeInspect` equals `bakeRecipe` 200/200.
- **Preview equals the saved pick.** `stone-lantern@1`, base seeds 0..199, tiles 32 and 48 (400 rolls, 1600 slots): re-baking `bakeRecipe` with `pickVariant`'s `{ seed, params }` equals the preview RGBA 1600/1600; `bakeRecipeInspect` 1600/1600. The doc was not mutated in 400/400 rolls, and a caller params object `{ height: 0, tint: 0 }` was not mutated. Slot params matched an independent Mulberry32 and CN-038 draw 1600/1600, and `deriveVaryShift` matched it 1600/1600.
- **The 4 variants are distinct.** 400/400 rolls had 4 distinct RGBA (histogram `{"4":400}`). At base seed 0: s0 `{height 1, moss 0, tint 1}` shift (-2,-2); s1 `{height 2, moss 2, tint 0}` shift (1,2); s2 `{height 1, moss 2, tint 2}` shift (-1,2); s3 `{height 0, moss 2, tint 1}` shift (2,-1); all four keepers. Across 200 base seeds, height took ≥2 values in 191/200 rolls, tint in 191/200, moss in 192/200. Opaque rows ran 2..27 (height 2), 3..27 (height 1) and 4..27 (height 0), and the lamp showed the warm, cool or rose ramp by tint.
- **Starter validity.** `stone-lantern@1`: `validateArtRecipe` ok, `readRecipeDoc` ok, `lintRecipe` 0 fails, palette lock 0 off-palette pixels; palette lock clean 100/100 seeds. The two copies are byte-identical. `packTemplate` output: 20 files vs 19 on base; the only difference is the added `recipes/stone-lantern@1.json`, no other packed file changed. The demo map's only recipe object stays `moss-crate@1` (`tools/project/pack-template.ts:87`); no map references `stone-lantern`. So f3b-pack `made.size` 20 (`tests/tools/f3b-pack.test.ts:48`) and the m1-1e-starter list (`tests/tools/m1-1e-starter.test.ts:37`) are justified.
- **Pattern origin only.** Full-canvas 32×32 flat rects, shift 3, seeds 0..39, shifted pixel (x, y) vs shift-0 pixel (x+dx, y+dy), excluding the 1 px outer rim: vnoise 32090/32090, fbm 32090/32090, brick 32090/32090, shingle 32090/32090, bark 32090/32090, leafCluster 32090/32090, flat shade.dither bayer4 32090/32090, flat finish.dither bayer4 32090/32090, flat+vnoise finish.dither 32090/32090, flat shade.dither + brick 32090/32090. `stone-lantern@1` shift 2 vs shift 0, seeds 0..59: silhouette identical 60/60, foot and shadow identical 60/60, pixels changed 59/60. Inset 16×16 rects, 9 pattern cases × 20 seeds: silhouette identical 180/180, palette lock clean 180/180.
- **Seamless wrap.** Seamless full-canvas recipes, shift 3, seeds 0..39: shifted (x, y) equals shift-0 (wrap(x+dx), wrap(y+dy)) for vnoise, fbm, brick, shingle, bark, leafCluster, flat shade.dither, flat finish.dither, flat+vnoise finish.dither and flat shade.dither + brick, each 32659/32659. Torus tile: shifted pixel equals the base tile's `sample(x+dx, y+dy)` for shift 1, 2, 3 and 4, each 30720/30720; `tileSeam` delta 0 in 30/30 seeds for each shift. Torus `tileSeam` nonzero or sample mismatch across the 9 cases × 24 seeds × 3 cells: 0/72 each.
- **Purity.** `src/art/recipe-vary.ts` has zero `import` lines. The only imports in `src/art` from outside `src/art` are `../types/art-recipe-v2-grammar.ts` (2, existing). `mulberry32` lives at `src/art/recipe-vary.ts:10-19` and is re-exported at `src/art/debug-panels.ts:9`.

## 4. Build law, play-stage output, phone rows

- Added lines (255, including tests): 0 `requestAnimationFrame`, timer, `Math.random`, clock or network calls, and no new `Map` or cache. `requestAnimationFrame` in `src` stays only in `src/runtime/host/raf-driver.ts`.
- Law 12: the `??` right sides in added lines are the named `NO_SHIFT`, `ZERO` and `NO_VEC`; `VARY_DEFAULTS` names the constants (`src/art/recipe-vary.ts:3-6`). `check:diff findings: 0`.
- Law 13: `rollVaryParams` returns a fresh object (`src/art/recipe-vary.ts:42`); no new cache; the recipe cache key is unchanged (`src/art/recipe-cache.ts:25`, file unchanged).
- Law 10: unknown stored texture values are still skipped (`src/art/recipe-finish.ts:16`, check at `:19`).
- UNIT and TILE pipes: unchanged; the bake still takes the caller's tile.
- Own entry/pack: no new entry; the starter is added through the existing `packTemplate`.
- No copied chess trees. No scope creep: only the 13 scoped files. No UI, so no touch targets.
- No trailing blank line at the end of any of the 13 changed files; `git diff --check` clean.
- **Play-stage built output does change.** `node tools/play-stage/build.ts` on the tip (193 files) vs `d0985ba1` (192 files): `src/art/debug-panels.js`, `src/art/index.js`, `src/art/recipe-bake.js`, `src/art/recipe-finish.js` and `src/art/tile-seamless.js` differ, `src/art/recipe-vary.js` is new, and `build.json` differs in `commit` and those file hashes. Every other built file is byte-identical.
- **Rendered pixels do not change.** `objectsWithRecipes` on the packed demo project, tip vs base: 4 objects, 1 recipe asset `recipe:["moss-crate@1",null,null,32]` 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, identical. The packed demo map is byte-identical to base and places only `moss-crate@1` (v1, `formatVersion` 1), which never takes the vary path. `stone-lantern@1` is in the packed recipes but on no map. `rollVariants` has no caller outside `src/art`. The b2s GL-vs-JS and HUD lines match earlier runs.
- **Phone rows:** none are declared for this step, and none are needed. The play-stage bundle carries the new bake code, but the only recipe the stage draws is unchanged pixel for pixel, and A2-1k adds no rendering, loop or UI path. Under the plan rule that phone rows apply only when a slice touches play-stage rendering, this recipe-bake slice does not.

## 5. Hand-back vs code

- `handback/step-a2-1k/r1/changed-files.txt` is byte-identical to `git diff --name-status 39274c1a 4ed219e4`. `stat.txt` is byte-identical to `git diff --stat 39274c1a 4ed219e4`. `HANDBACK.md` is 77 lines.
- `HANDBACK.md:2-3`: guide sha256 and 753 lines, base, parent, code head, tree and branch all match.
- `HANDBACK.md:6`: the trial-tree explanation is correct; the reverted code tree equals `ddf55fc1`.
- Green 1765/0, floor 1765, both tsc 0, deps 225/663, depcruise src+tools 427/1432/0, focused 34/34 with the A2-1k file 7, step-size 346 (+311 −35) and 1255 (+1214 −41), pins, Files-table blobs and the four shipped-test sha256 values (`HANDBACK.md:58-61`) all match this review.
- Pins section: `HANDBACK.md:49` gives the SHA256SUMS file sha256 `cb9e37b4…` and `:50` the `src/types/core-types.ts` sha256 `897d51db…`; both are correct content hashes, and the blobs match the pins.
- Smoke claims (`HANDBACK.md:32-41`): b2s 37 ok, GL lines, HUD lines, check 11 resizes 0 at 390 and 360, f4b1 14 ok all match this review's runs.
- `HANDBACK.md:55`: v1 `moss-crate@1` byte-identical and shift absent or 0 on the unshifted path, confirmed in section 3. gh-pages `d1ba6d57` matches the remote.

## 6. Non-blocking notes

1. **check:diff wording.** `HANDBACK.md:21` quotes the pre-commit form `HEAD 39274c1a is the base itself (main)`; this review's run on the committed tip prints `check:diff findings: 0 (base 39274c1a)`. Same finding count.
2. **Toolchain.** `HANDBACK.md:4` reports Node v22.24.0 and npm 11.21.1; this review ran Node v24.24.0 and npm 11.21.2. All gates passed on both.
3. **Builder skipped `npm ci`** (`HANDBACK.md:12`, `node_modules` already installed). This review ran `npm ci` fresh; no effect.
4. **Sphere-shaded probes** do not equal the translated shift-0 pixel (sphere+vnoise 25470/32090, sphere bayer4 24471/32090), as the kit review noted: sphere lighting stays at its own position while only the noise or dither origin moves. Silhouette checks confirm geometry stays put.
5. **Kit test name.** `tests/art/a2-1k-roll4-vary.test.ts:79` "shift 0 and shift absent are byte-identical to pre-slice v2 bake" compares shift absent with shift 0 on the new code only. This review's comparison with base (864/864) covers it.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `96b9406c`. No must-fix items.
