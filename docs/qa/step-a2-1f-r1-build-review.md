# Phase 1c.2 Wave 2 Step A2-1f r1 Branch Review: Normal Map Export (slice 6 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `32075202`)

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1f-r1-chatA`
- **Tip:** `32075202d3e9b19558c3552b2b27d7110a473e8e` (`docs(handback): step A2-1f r1`, tree `18d058c6d9231a30ee8721107f73e6589e36224b`)
- **Code head:** `bde065c669800f524568645a7c65e618dbdface8` (`feat(art): step A2-1f normal map export`, tree `a44e13fcf2d4901ebe79311920efb22a13ae7913`)
- **Base:** `52ac091a5381e9408a41a821dc132e66165ef3e5` (`docs(maker,qa): add step A2-1f r1 kit and kit review`, `FLOOR 1692`), the kit docs commit on top of `a832211bfe6b1d151be15ff0dff1ae81007cc165`
- **`origin/main` at end of review:** `fcb11df4b727eae3846d68f7467552a9d5cbf1c1`, one docs-only commit after `52ac091a` (see section 5)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a2-1f-r1-kit-review.md`, `76` lines, sha256 `9238b4db37840d11e96371288a30c4a3125d7b273e9de7e16c7d76912e0052b6`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-a2-1f.md`, `376` lines, sha256 `183f3c74336661d4bd9f5ddb87da4d0016b44157f35ac876b21b6b6ce24a9716`, matching the approved kit.
- **Slice:** new `src/art/normal-map.ts` builds a pre-outline tangent-space RGB8 normal map: two-pass Chamfer 3-4 distance per op region, normalised by `min(region max, NORMAL_BEVEL_PX * 3)` with `NORMAL_BEVEL_PX = 4`, mixed with Rec. 709 luminance (`NORMAL_LUMA_WEIGHT = 0.35`), 3x3 Sobel, outward normals with y down, packed `n * 0.5 + 0.5`. `bakeRecipeNormalMap` shallow-copies the document, deletes v2 `finish` on the copy, runs `bakeRecipeInspect`, and passes `opIndex` as the owner so outline pixels are dropped. `src/art/index.ts` re-exports the module. New `tests/art/a2-1f-normal-map.test.ts` (6 tests). `tests/FLOOR` goes from `1692` to `1698`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `32075202`, tip tree `18d058c6`, code head (`HEAD^`) `bde065c6` and code tree (`HEAD^^{tree}`) `a44e13fc` all match the reported values. The code head's parent is `52ac091a`.
- `git log 52ac091a..tip`: 2 commits, `bde065c6 feat(art): step A2-1f normal map export` and `32075202 docs(handback): step A2-1f r1`. Both have noreply author and committer emails.
- Merge-base of `52ac091a` and the tip is `52ac091a`. `52ac091a` adds only the guide and the kit review on top of `a832211b`. Removing those two docs from the code tree `a44e13fc` writes the kit trial tree `6e0c1ed7fbe0eecba3a978c186d4fe66f0059096` exactly, so the shipped code is identical to the kit's trial code, with no delta.
- `git merge-tree --write-tree 52ac091a origin/step/a2-1f-r1-chatA`: exit 0, 0 conflicts, writes `18d058c6d9231a30ee8721107f73e6589e36224b` (the tip tree).
- `git diff --name-status 52ac091a HEAD`: exactly 7 files: `M src/art/index.ts` (`+1`), `A src/art/normal-map.ts` (`+130`), `A tests/art/a2-1f-normal-map.test.ts` (`+143`), `M tests/FLOOR` (`+1 -1`), and `A handback/step-a2-1f/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `src/project/`, or to `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-validate.ts` or `src/art/sel-out.ts`. No Sketchbook view, PNG export or lighting change.
- Blobs and line counts against the approved kit review and the guide Files table: **4/4 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/normal-map.ts` | `7290bfd8bc8bc5ffd061ebde08fa1f9b300e5fae` | 130 |
| `src/art/index.ts` | `3f4df3318b93dafcffc479d3ab52d88e0c68d8b9` | 19 |
| `tests/art/a2-1f-normal-map.test.ts` | `ce540d603c7a62ecb2b1c16e9703567fb497454a` | 143 |
| `tests/FLOOR` | `4e43fed58372fd7e9db11476f0c56bf30f751c06` | 1 (`1698`) |

- The sha256 values of all 4 files match the "Shipped tests (sha256)" list in the hand-back.
- `scripts/step-size.sh 52ac091a`: `step-size: 276 changed lines (+275 -1)`, `150-400: normal`, exit 0. Under the `350` target and the `400` hard cap. Against `a832211b` it prints `728` (`+727 -1`), exit 1, because the two kit docs (376 + 76 = 452 lines) are counted; the hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `52ac091a`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/normal-map.ts` imports only `src/art/` modules.

## 2. Hand-back

- `handback/step-a2-1f/r1/changed-files.txt` is byte-identical to `git diff --name-status 52ac091a bde065c6` (4 paths).
- `stat.txt` is byte-identical to `git diff --stat 52ac091a HEAD -- src tests`: 4 files, 275 insertions, 1 deletion.
- `HANDBACK.md` (75 lines) names base `52ac091a`, code head `bde065c6`, tree `a44e13fc`, branch `step/a2-1f-r1-chatA`, guide sha256 and 376 lines, step size `276 (+275 -1)`, green `1698/1698` with `FLOOR 1698`, targeted `15` pass, depcruise 218 modules / 631 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, and gh-pages `d1ba6d57`. All of these match this review. It says the code tree differs from the trial tree only by the kit docs, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found. Its helper line cites `normal-map.ts:12, :15 and :64-74` for the input checks, but the `RangeError` checks are at lines 64-74 only; lines 12 and 15 are the source type and the normal-map type. This is a citation slip only.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1698`, `suites 9`, `pass 1698`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1698, floor 1698)`. `eslint --max-warnings 0` clean (standalone run exit 0). `depcruise`: `no dependency violations found (218 modules, 631 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 52ac091a)`.
- Explicit `node scripts/check-diff.ts 52ac091a`: `check:diff findings: 0`, exit 0.
- Targeted `node --test tests/art/a2-1f-normal-map.test.ts tests/art/a2-1e-mirror-shadow.test.ts tests/recipe-parity.test.ts`: `15` tests, `15` pass, `0` fail.
- All `tests/art/*.test.ts` (18 files): `96` tests, `96` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `8984`, `8985`, `8986`: each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` on all four checks in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Normal-Map Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip: `92` checks passed. The `3` first-pass failures were mistakes in the probe itself (see note 1).

- **Packing and edges:** flat interior `(128, 128, 255, 255)`; left edge `R 70`, right edge `R 185`, top edge `G 70`, bottom edge `G 185`; outside `(0, 0, 0, 0)`. Output is a `Uint8ClampedArray`. No NaN, no partial output alpha, blue never below `128` on opaque pixels. Left/right and top/bottom mirroring agree within `1` (rounding of `n * 0.5 + 0.5`).
- **Bevel:** on a wide rect the left-edge row reads `R 70, 70, 70, 97`, then `128` from the fifth pixel inward, so the `NORMAL_BEVEL_PX = 4` cap flattens a wide interior. A 3-wide bar has a flat centre (`128`) and outward sides (`37`, `218`); a 2-wide bar tilts outward; a 1-wide vertical line is flat across and its top end tilts up (`G 70`); a 1-px dot is flat.
- **Canvas border:** a shape filling the canvas treats the border as outside: left border `R 70`, right border `R 185`, corner `97, 97, 248`, centre flat.
- **Alpha:** alpha `1` counts as inside and gives the same map as alpha `255`. An alpha-0 hole is transparent in the map, and the pixels left, right and above the hole tilt toward it. Alpha `0` with owner `>= 0` is outside.
- **Owner:** two touching ops keep a seam (`168` and `87` on the shared edge), while the same pixels without owner are flat there (`128`). Owner `-1` pixels are dropped and act as outside for their neighbour (`R 198`). A uniform owner gives the same map as no owner.
- **Luminance:** a bright patch makes the pixel left of it tilt left (`R 94`), right of it tilt right (`R 161`), above it tilt up and below it tilt down. `lumaWeight: 0` leaves the flat interior flat. `{}` and `{ lumaWeight: undefined }` equal explicit `0.35`. A uniform colour with the default weight keeps a flat interior.
- **Determinism and inputs:** two direct runs match; the input rgba and owner buffers are unchanged; a `Uint8ClampedArray` input gives the same map as a `Uint8Array`. Two recipe runs match, and tile 32 and tile 48 give the same map.
- **Invalid inputs:** `w` or `h` of `0`, `257`, `-1`, `2.5`, `NaN` or a string, and short or long rgba or owner buffers, all throw `RangeError` with the guide's messages. `256x256` is accepted and takes about `38.5 ms`. An invalid recipe, `null`, `undefined`, a number, a string or an array document returns the recipe failure, and tile `0` returns `invalidValue`.
- **Recipe helper:** sel-out, AO, finish dither, `ink` outline, `tinted` outline, and all four together each give the same map as no finish, and the input document (including `finish`) is unchanged. A frozen v2 document with `finish` works. v2 ink outline: `44` outline pixels, `0` kept in the map, `0` body pixels missing. v1 `moss-crate`: tile 32 has `84` outline pixels and tile 48 has `126`, `0` kept, `0` body pixels missing. `bakeRecipe` rgba is unchanged after a normal-map call, and inspect rgba equals bake rgba.
- **Other recipe cases:** a carve hole is transparent and its neighbour tilts toward it. `$armor` matches ramp `bark`. A flat ellipse dome points outward on all four sides. A flat `mirrorX` rect with `lumaWeight: 0` is symmetric across the mirror axis. A hidden layer is absent from the map.
- **Build law:** the added lines contain no `requestAnimationFrame`, timer, `Math.random` or clock; `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. No module-level mutable state or cache (the region peak `Map` is local to each call). Constants are named. The map is returned, never stored (Law 10). No scope creep beyond the guide's files. `100` recipe normal maps of a mirrored SDF + sphere + finish + auto-shadow recipe took `80.6 ms`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `fcb11df4b727eae3846d68f7467552a9d5cbf1c1`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1f-r1-chatA` `32075202d3e9b19558c3552b2b27d7110a473e8e`.
- `origin/main` moved from `52ac091a` to `fcb11df4` during the review. `git diff --stat 52ac091a fcb11df4`: `docs/maker/combat-test-realm.md | 8 +`, 1 file changed, 8 insertions, docs-only, with no overlap with the branch's 7 files. `git merge-tree --write-tree fcb11df4 32075202`: exit 0, writes `df1c3be0b7766a88b1a7f3990ca7569edad9e2d9`. The review stays on base `52ac091a`.

## 6. Non-Blocking Notes

1. **Probe oracles.** The three first-pass probe failures came from the probe: the symmetry checks required exact `255 - R` where rounding allows a difference of `1`, and counted transparent pixels, and the `mirrorX` symmetry check compared against column `24`, which is off the 24-wide canvas. Re-read with a tolerance of `1` and the correct mirror column, all three hold.
2. **`lumaWeight` is not validated**, as the kit review recorded. `NaN`, `Infinity` and `-Infinity` pack opaque pixels to `(0, 0, 0, 255)`; no NaN escapes because the output is clamped. A string `"0.3"`, `null`, `-1` and `5` are accepted. Callers pass a finite weight.
3. **Malformed direct source.** `bakeNormalMap` with a missing `rgba` or a `null` source throws `TypeError` rather than `RangeError`. The guide only requires `RangeError` for bad sizes and length mismatches.
4. **Comment wording.** The `bakeRecipeNormalMap` comment says the copy's v2 finish "keeps only its pre-sel-out passes", but the code deletes `finish` entirely, which is what the guide specifies and what the kit review accepted.
5. **`NORMAL_BEVEL_PX = 4`** remains the documented EA choice accepted at kit review.
6. **Step-size base in the guide.** The guide's Done-means line names `a832211b`, which counts the kit docs (`728`). The product count against `52ac091a` is `276`, matching the trial.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `32075202`.
