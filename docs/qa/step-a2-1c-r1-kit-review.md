# Phase 1c.2 Wave 2 Step A2-1c r1 Kit Review: v2 Finish Wiring

**Verdict: `OK TO SEND`**. Kit integrity, trial tree, blobs, size, 7/7 pins, gates, 3x b2s smokes, and the adversarial finish probes all pass. No must-fix. Two non-blocking notes are in section 6.

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a2-1c-r1-chatA` (no remote `step/a2-1c*` branch yet)
- **Base:** `origin/main` `f31f4cddb155064ccde94fbcfa9dd4b97239d4c0` (`FLOOR 1673`), confirmed live at the start and at the end. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged.

## 1. Locked Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a2-1c.md: OK`. `SHA256SUMS` sha256 `46302ef9bdc40061bcdb321dec3a0f8e68441d53adf803e4ad49ce9813860a5f`.
- `step-a2-1c.md`: `451` lines, sha256 `a9dc684739347bc6b1a25b01a159da8e2d11a7df4505d4101f6511f4de34b6a9`. The mirror copy beside the kit folder is byte-identical (mode `444`).
- `paste-chatA.txt`: `10` lines, sha256 `8bcc609ed5e21492c19f2ab6792334c33275a273ad66c8ae12bc693049de977c`. Lines 1 and 2 are byte-identical to the standing L1/L2 of the A2-1a v2 and A2-1b pastes. Line 5 quotes `451` lines and sha256 `a9dc6847...`, matching the guide. Line 8 lists all 7 permanent pins by path.
- Branch name is consistent: guide lines 4 and 81 and paste lines 6 and 7 say `step/a2-1c-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide> --file-mode 444 --dir-mode 755`: `kit-presend PASS`, exit 0.
- `node tools/checks/box-paths.ts` on the kit files and the mirror: `box-paths PASS`. The raw grep for the box prefixes finds only the standard builder temp-dir assignment (guide lines 7 and 77, paste line 10). No real box path.
- The locked kit was not edited. It was re-checked unchanged after the trial.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`365` lines) passes `git apply --check` and applies cleanly on `f31f4cdd`, in the review clone and again in a second fresh clone.
- **Trial tree:** `535b48d4b5346885b08a4b958ccd895e55c94305` (exact match in both clones).
- **Step size:** `step-size: 267 changed lines (+259 -8)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 6, matching the Files table. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `data/`, `package.json`, `package-lock.json`, or to `src/art/recipe-validate.ts`, `src/art/sprite.ts`, `src/art/shade-modes.ts`, `src/art/recipe-inspect.ts`, `src/art/index.ts`, `src/project/`, `src/types/`.

| Path | Blob | Lines |
| --- | --- | ---: |
| `src/art/recipe-bake.ts` | `9392eec9337314be7d35f647e47fd102ba37ed62` | 174 |
| `src/art/recipe-finish.ts` | `52e106005486ce7f023b5d610de3a6b7c0330f81` | 92 |
| `src/art/recipe-v2-ops.ts` | `132912a96f344b232b7218755df23f485cf04fc6` | 165 |
| `src/art/sel-out.ts` | `d9bccb9c8af4ec411ebba7da657d2cb4168cc429` | 138 |
| `tests/art/a2-1c-finish.test.ts` | `3ad27ff81c12c31c0a2060533df2c898542e4e14` | 151 |
| `tests/FLOOR` | `b3892d90113f76ed33c803a311f8954c9826fa37` | 1 (`1680`) |

- Every blob and line count matches the Files table. Each changed file ends with a newline.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/recipe-finish.ts` imports only `blocks`, `palette`, `sel-out`, `shade-modes` and `sprite`, all in `src/art/`. No Node, I/O, DOM or network import was added.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npx tsc --noEmit -p tsconfig.json` exit 0; `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `npm run green`: exit 0. `tests 1680`, `pass 1680`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1680, floor 1680)`. `eslint --max-warnings 0` clean. `depcruise`: `no dependency violations found (216 modules, 623 dependencies cruised)`, so the local `NO_OP` in `sel-out.ts` keeps the graph acyclic. `check:state OK (src)`, `check:law OK (src)`. `check:diff findings: 0`.
- Targeted `node --test tests/art/a2-1c-finish.test.ts tests/art/a1-1h-sel-out.test.ts tests/art/a1-1e-shade-modes.test.ts tests/recipe-parity.test.ts`: `20` tests, `20` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `8971`, `8972`, `8973`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Finish Probes

Scratch Node probes ran against the trial tree and were removed with the clone. Expected values were computed independently (owner model, continuous-shade formula, `bayerStep`, `textureOffset`, sel-out/AO rules), not copied from the new tests.

- **v1 goldens and v2 lift:** `moss-crate@1` tile 32 RGBA SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. v2-lifted `moss-crate` with `finish` absent, `{}`, `{selout: false}`, `{dither: "none"}` or `{outline: "tinted"}` is byte-identical to v1 at tile 32 and 48, through `bakeRecipe` and `bakeRecipeInspect`, and with params `moss: 0`, seed 3. A v1 doc with `finish` is refused. With every finish option on, lifted `moss-crate` changes `118` pixels at tile 32 and `168` at tile 48, alpha unchanged, and inspect parity holds.
- **`bakeRecipe` vs `bakeRecipeInspect`:** `308` bakes across 14 scenes (overlaps, sphere, full-canvas edge rect, shapes touching `0` and `W-1`/`H-1`, corner `put` pixels, textured sphere plus carve, ellipse and shape carve masks, role overlaps, tone plus texture, transparent gaps, stamp/put, hidden layers and carve `target`, non-square `24x9`, `256x256` max dim), 11 finish combinations (absent, `{}`, selout, ao `{}`/`1`/`2`, dither, ink, tinted, all-on with ink, all-on with tinted), tiles 32 and 48: `0` rgba mismatches. Repeated and interleaved bakes are identical.
- **Owner op index and carve:** 8 scenes (overlap, carved hole, carve then repaint, carve `target`, shape plus ellipse plus shape-mask carve, full-canvas edge, hidden layer, skipped `at` op keeping later indices) under 4 finish combinations. Every painted pixel's inspect `opIndex` equals the independent owner model; every outer or hole outline pixel is opaque with `opIndex -1`; every transparent pixel is `opIndex -1`. `0` mismatches.
- **Dither and texture order:** sphere rect with `shade.dither: "bayer4"` plus each of the 4 textures, seeds 0, 5, 123: every owned pixel equals `clamp(bayerStep(cont) + textureOffset)`, that is dither first, then texture. In `471` pixels the reverse order would give a different step, so the check discriminates. Texture seeds use `seed + opIndex * 101` (op 1 checked separately). Textures clamp at step 0 and at the ramp top. `tone` plus texture/dither on a rect applies the texture on the tone's locked step. Shape with `light: "none"` and a flat textured shade matches `textureOffset`. A later plain op covering a textured op removes the texture.
- **No double dither:** `finish.dither: "bayer4"` on a sphere rect (steel, with bias) and on a flat `shade: 0.5` rect matches `bayerStep` of the continuous `colourise` position (rim and bias included) and stays within one step. It equals per-op `shade.dither`, and both together equal per-op alone. Locked steps 0 and max do not move. Noise-shaded flat rects and sphere-shaded shapes dither. `lightShift` (locked) does not.
- **Sel-out, AO and roles:** 11 scenes x 5 variants (selout, ao radius 1, ao radius 2, selout plus ao 1, selout plus ao 2) match an independent model: back-part pixels 4-touching a later op of different material or role drop 1; AO drops 1 at distance 1 and, with radius 2, at distance 2 inside the same back op; both add and clamp at step 0. Same material with roles absent/absent or body/body: `0` pixels change. Same material with body/cloak or absent/cloak: `15` pixels darken. Carving the front away removes the sel-out. A carved hole does not act as a front part. Sel-out on textured steps reads the textured locked step. Sel-out/AO pixels stay locked under `finish.dither`, while other auto pixels dither exactly as with finish dither alone, confirming the order sel-out, AO, dither.
- **Outline:** `finish.outline: "ink"` paints every outer and hole outline pixel `#2a1630` (`42,22,48`), including shapes touching the canvas edge; interior pixels, including sel-out/AO/dithered ones, are unchanged; `"tinted"` equals the plain bake. No outline leaks outside the canvas.
- **Palette lock:** every opaque pixel across the sel-out scenes with all finish options is a ramp colour, a tinted outline colour, or ink. `0` off-palette.
- **Finish schema coverage:** the DSK v2 `finish` block defines only `selout`, `ao.radius`, `dither` and `outline` (project-format r48 section 6.10.1). All four are wired. There is no `finish.rim` or `finish.palette` field; the top/left rim is part of the continuous position, as the guide says.
- **Deferred fields:** a valid doc with `mirrorX`, an `at` op, `shadow: "auto"`, `sockets` and `tile.seamless`, with all finish options on, bakes without error, keeps inspect parity, and equals the single back rect (the `at` op stays skipped and `mirrorX` paints only its own pixels), as the interim rules say.
- **Input document:** unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- **Build law:** no `requestAnimationFrame`, timer, `Map` or cache in the touched modules; finish allocates only per-bake arrays bounded by the canvas (`RECIPE_MAX_DIM 256`). Owner grid is `Int16Array`, safe because `RECIPE_MAX_OPS` is `256`. v1 bakes allocate an empty owner grid and still end in `colourise`.

## 5. Done Means

All Done-means lines hold: size `267`, both `tsc` exit 0, `npm run green` `1680 pass / 0 fail` with `FLOOR 1680`, targeted `20/20`, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged, protected paths untouched.

## 6. Non-Blocking Notes

- **Shape light is not dithered.** The Decisions section says finish dither affects auto-shaded pixels, listing "shape light". A `shape` with default top-left light stores a locked band step (`litStep`), so `finish.dither: "bayer4"` leaves it unchanged (measured identical to the plain bake). This follows the locked-step rule and no Done-means line requires otherwise, but the wording overstates it. Sphere-shaded shapes do dither.
- **Lifted `moss-crate` outline count.** With all finish options on, only `8` opaque pixels touching transparency carry `opIndex -1` on the lifted `moss-crate`; the outline itself is unchanged in alpha. Recorded for later inspect UI work only.
- Interim items stay deferred as the guide says: `bodyBase`, sockets and `at` anchors to A2-1d, `mirrorX` and `shadow: "auto"` to A2-1e, seamless wrapped textures to the tile slices.
