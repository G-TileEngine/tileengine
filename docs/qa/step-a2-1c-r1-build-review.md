# Phase 1c.2 Wave 2 Step A2-1c r1 Branch Review: v2 Finish Wiring (slice 3 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `654d0f0e`)

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1c-r1-chatA`
- **Tip:** `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d` (`docs(handback): step A2-1c r1`, tree `f3aa2ba98b9b7f26c9e934257f7dac2eb4091c4c`)
- **Code head:** `993d771a409623a8ea15564c9735f18ea366553e` (`feat(art): step A2-1c v2 finish wiring`, tree `8087474a49f7ad2097a645ac7a14b123be73b894`)
- **Base / `origin/main`:** `c4eeb29265191dea3b3e152255248af404370223` (`docs(maker,qa): add step A2-1c r1 kit and kit review`, `FLOOR 1673`)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a2-1c-r1-kit-review.md`, sha256 `5669405bb2e915702c264450c121aad02b3f2e5d5273c1ebeb9543a8a2aa7ee0`, `73` lines, `OK TO SEND`.
- **Guide:** `docs/maker/steps/step-a2-1c.md`, sha256 `a9dc684739347bc6b1a25b01a159da8e2d11a7df4505d4101f6511f4de34b6a9`, `451` lines, matching the approved kit and the hand-back.
- **Slice:** new `src/art/recipe-finish.ts` wires the v2 finish block. Per-op `shade.dither` runs before `shade.texture` and locks the result. Then `colourise`, then sel-out, AO, `finish.dither` and the outer outline, with `finish.outline: "ink"` painting `PALETTE.outline.colour` (`#2a1630`). `recipe-bake.ts` keeps a per-pixel owner op index (`Int16Array`, `-1` when unowned) on every v2 bake and calls `finishV2` only when a v2 document has a `finish` block or a known per-op shade mode. `recipe-v2-ops.ts` records the owner on shape writes and clears it on carve. `sel-out.ts` keeps `NO_OP = -1` locally so the bake can use sel-out without an import cycle. New `tests/art/a2-1c-finish.test.ts`. `tests/FLOOR` goes from `1673` to `1680`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `654d0f0e`, tip tree `f3aa2ba9`, code head (`HEAD^`) `993d771a` and code tree (`HEAD^^{tree}`) `8087474a` all match the reported values. The code head's parent is `c4eeb292`, which is `origin/main`.
- `git log --oneline origin/main..tip`: 2 commits, `993d771a feat(art): step A2-1c v2 finish wiring` and `654d0f0e docs(handback): step A2-1c r1`. Both have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `c4eeb29265191dea3b3e152255248af404370223`. `origin/main` has not moved since the cut. It is one docs-only commit after the kit trial base `f31f4cdd`, adding the guide and the kit review. Removing those two docs from the code tree `8087474a` writes the trial tree `535b48d4b5346885b08a4b958ccd895e55c94305` exactly.
- `git merge-tree --write-tree origin/main origin/step/a2-1c-r1-chatA`: exit 0, 0 conflicts, writes `f3aa2ba98b9b7f26c9e934257f7dac2eb4091c4c` (the tip tree).
- `git diff --name-status origin/main HEAD`: exactly 9 files. The 6 product/test files are `M src/art/recipe-bake.ts`, `A src/art/recipe-finish.ts`, `M src/art/recipe-v2-ops.ts`, `M src/art/sel-out.ts`, `M tests/FLOOR`, `A tests/art/a2-1c-finish.test.ts`. The code head to tip diff adds only `A handback/step-a2-1c/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `data/`, `src/project/` or `src/types/`, and none to `src/art/shade-modes.ts`, `src/art/recipe-inspect.ts`, `src/art/recipe-validate.ts`, `src/art/sprite.ts` or `src/art/index.ts`.
- Blobs and line counts against the approved kit review: **6/6 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/recipe-bake.ts` | `9392eec9337314be7d35f647e47fd102ba37ed62` | 174 |
| `src/art/recipe-finish.ts` | `52e106005486ce7f023b5d610de3a6b7c0330f81` | 92 |
| `src/art/recipe-v2-ops.ts` | `132912a96f344b232b7218755df23f485cf04fc6` | 165 |
| `src/art/sel-out.ts` | `d9bccb9c8af4ec411ebba7da657d2cb4168cc429` | 138 |
| `tests/art/a2-1c-finish.test.ts` | `3ad27ff81c12c31c0a2060533df2c898542e4e14` | 151 |
| `tests/FLOOR` | `b3892d90113f76ed33c803a311f8954c9826fa37` | 1 (`1680`) |

- The sha256 values of all 6 files also match the "Shipped tests (sha256)" list in the hand-back: `recipe-finish.ts` `02a5227a...`, `recipe-bake.ts` `7909fd3c...`, `recipe-v2-ops.ts` `76b5b81a...`, `sel-out.ts` `68a1bd3b...`, `a2-1c-finish.test.ts` `aa76b96e...`, `tests/FLOOR` `8c2f6582...`.
- The guide and the kit review on the branch are the same blobs as on `origin/main` (`f8b8dcf0` and `14026c19`), with the line counts and sha256 values above, and match the locked copies beside the kit.
- `scripts/step-size.sh origin/main`: `step-size: 267 changed lines (+259 -8)`, `150-400: normal`, exit 0. Under the `350` target and the `400` hard cap.
- **Pins 7/7 unchanged** on the tip and on `origin/main`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.

## 2. Hand-back

- `handback/step-a2-1c/r1/changed-files.txt` lists the same 6 paths with the same status letters as `git diff --name-status origin/main 993d771a`.
- `stat.txt` is byte-identical to `git diff --stat origin/main HEAD -- src tests`: 6 files, 259 insertions, 8 deletions.
- `HANDBACK.md` (77 lines) names base `c4eeb292`, code head `993d771a`, tree `8087474a`, branch `step/a2-1c-r1-chatA`, guide sha256 and 451 lines, step size `267 (+259 -8)`, green `1680/1680` with `FLOOR 1680`, targeted `20` pass, depcruise 216 modules / 623 dependencies / 0 violations, and gh-pages `d1ba6d57`. All of these match this review. It says the code tree differs from the trial tree only by the kit docs, which the reconstruction above confirms. It reports the b2s `SHA256SUMS` and `core-types.ts` pins by content sha256 (`cb9e37b4...`, `897d51db...`) rather than by git blob; both content hashes match the files on the tip, and the git blobs are the pinned ones. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path because google-chrome was not on PATH there; neither was committed. No product deviation is claimed, and none was found.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1680`, `suites 9`, `pass 1680`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1680, floor 1680)`. `eslint --max-warnings 0` clean. `depcruise`: `no dependency violations found (216 modules, 623 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base c4eeb292)`.
- Targeted `node --test tests/art/a2-1c-finish.test.ts tests/art/a1-1h-sel-out.test.ts tests/art/a1-1e-shade-modes.test.ts tests/recipe-parity.test.ts`: `20` tests, `20` pass, `0` fail.
- `node --test tests/art/*.test.ts` (15 files): `78` tests, `78` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `8981`, `8982`, `8983`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates. No Engine Architect verify script was run.

## 4. Finish Probes

Scratch Node probes ran against the checked-out tip. Expected values were computed independently from the sphere formula, the colourise rim and bias rule, `bayerStep` and `textureOffset`, not copied from the new tests.

### v1 goldens and v2 lift

- `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match, and `bakeRecipeInspect` gives the same RGBA.
- v2-lifted `moss-crate` (`formatVersion: 2`) with `finish` absent, `{}`, `{selout: false}`, `{dither: "none"}` or `{outline: "tinted"}` is byte-identical to v1 at tiles 32 and 48, through `bakeRecipe` and `bakeRecipeInspect`.
- With every finish option on (`selout`, `ao` radius 2, `dither: "bayer4"`, `outline: "ink"`), lifted `moss-crate` changes `118` pixels at tile 32 and `168` at tile 48, alpha unchanged, and inspect parity holds.

### Inspect parity, outline and ink

- `bakeRecipe` vs `bakeRecipeInspect`: `160` bakes across 8 scenes (overlap, sphere plus front, rect carve hole, ellipse carve, full-canvas textured rect touching the edges, same-material role boundary, bark texture, non-square `24x9` with carve), 10 finish combinations (absent, `{}`, selout, ao radius 1, ao radius 2, dither, ink, tinted, all-on with ink, all-on with tinted), tiles 32 and 48, seed 5: `0` rgba mismatches.
- Outer and hole outline pixels, identified as opaque pixels whose plain-bake inspect `opIndex` is `-1`: `306` checked across the 8 scenes with all finish options on. Every one has `opIndex === -1` and colour `#2a1630` (`42,22,48`). `0` bad. Every transparent pixel is `opIndex -1`.

### Dither and texture order, no double dither

- Sphere rect with `shade.dither: "bayer4"` plus each of `shingle`, `brick`, `bark` and `leafCluster`, seeds 0, 5 and 123: all `1728` owned pixels equal `clamp(bayerStep(cont) + textureOffset)`, that is dither first, then texture. `0` bad. In `368` of those pixels the texture-first locked step differs, so the check tells the two orders apart. Texture seeds use `seed + opIndex * 101`.
- `finish.dither: "bayer4"` on an auto sphere rect (steel) matches `bayerStep` of the continuous position on all `144` owned pixels and moves `31` of them against the plain bake. Per-op `shade.dither` matches the same value on all `144`.
- Per-op `shade.dither` plus `finish.dither` is byte-identical to per-op `shade.dither` alone, so finish dither does not dither a locked step again.
- Locked flat steps 3 and 0 are unchanged by `finish.dither`.
- The `12` pixels darkened by sel-out stay unchanged when `finish.dither` is added. The other auto pixels of the back op dither exactly as they do with finish dither alone (`10` changed, `0` mismatches).

### Other

- The input document is unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- The four touched modules contain no `requestAnimationFrame`, `setTimeout`, `setInterval` or `Math.random`. `recipe-finish.ts` imports only `blocks`, `palette`, `sel-out`, `shade-modes` and `sprite`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `c4eeb29265191dea3b3e152255248af404370223`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1c-r1-chatA` `654d0f0ee28d9ff80e1ed07bce5e9e8f80c83c1d`. All unchanged.

## 6. Carried Non-blocking Notes (from the kit review)

1. **Shape light is not dithered.** The guide's Decisions section says finish dither affects auto-shaded pixels, listing "shape light". A `shape` with default top-left light stores a locked band step, so `finish.dither: "bayer4"` leaves it unchanged. This follows the locked-step rule and no Done-means line requires otherwise, but the wording overstates it. Sphere-shaded shapes do dither.
2. **Lifted `moss-crate` outline count.** With all finish options on, only a small set of opaque pixels touching transparency carry `opIndex -1` on the lifted `moss-crate`; the outline alpha is unchanged. Recorded for later inspect UI work only.
3. Interim items stay deferred as the guide says: `bodyBase`, sockets and `at` anchors to A2-1d, `mirrorX` and `shadow: "auto"` to A2-1e, seamless wrapped textures to the tile slices.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `654d0f0e`.
