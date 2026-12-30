# Step SB-1b r1 Kit Review v3 — rework re-review (reference pictures)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Reviews:** the SB-1b r1 rework kit sb-1b-v2/, the one allowed rework round after v2.
- **Earlier reviews, unchanged:** step-sb-1b-r1-kit-review.md (v1, sha256 10b6a50cc56284f21be886afe561f17acf1aef3c9d5f6d24666d7b08b2f04868) and step-sb-1b-r1-kit-review-v2.md (v2, sha256 afbb7f7262cdaa46c89d0a77ed261486fc07871dbd76854dc20e2d59af312980).
- **Base:** 1b798218acfa7abae6532481d38c87c2a3636a3e.

## Verdict

**Kit: NEEDS REWORK** (1 must-fix, M2). This was the last allowed rework round, so M2 needs escalation.

M1 itself is fixed: large phone photos now load quickly at a bounded size, with ramps and a thumbnail, and bad files show the notice. The fix introduced a new regression. The decode is bounded to 128 px on the long side, and the browser's resize does not produce the same pixels as `downscaleRef`'s box average. Pictures that loaded correctly in v1 now extract different palettes. For some pictures the ramp count changes too. The guide does not mention or justify this change.

## 1. Kit integrity

| Check | Result |
| --- | --- |
| Guide step-sb-1b.md | 649 lines, sha256 45bf8278deff68f130d13165b28764ee37ac956c136310c46b3ab83f3c95e69f — matches claim |
| Paste paste-chatA.txt | sha256 fa99a6f242aec05e0d520325e80e99dfb8d4720c841e581110ec8d47a2147918 — matches claim |
| SHA256SUMS | step-sb-1b.md: OK; paste-chatA.txt: OK |
| Fresh anonymous clone, base checked out, rework diff applied with git apply --index | git write-tree = 2959613733e42e06b8867623ebf7c85881f54955 — exact match |
| Step size | step-size: 392 changed lines (+381 -11) against 1b798218: 150-400: normal. Over the 350 target, under the 400 cap, as the guide says |
| Reference diff embedded in the guide | byte-identical to the applied diff (508 lines) |
| src/ changes | none |

| File | Delta | Blob | Guide Files table |
| --- | --- | --- | --- |
| tests/FLOOR | +1 −1 | adb88b75522e4d06b26c4f70df442fb348b7167a (1772) | matches |
| tests/tools/sb-1b-roll-ref.test.ts (new) | +181 −0 | cecd1e03c098bce69e1034382f8ea3b7520264da | matches |
| tools/maker/app.css | +21 −3 | ab61cdd70209e2310fc7eb6e360cec261a14e719 | matches |
| tools/maker/home.ts | +16 −1 | 34c43395e7a9081c3c31128b30eabaec49ce700a | matches |
| tools/maker/sketchbook-roll.ts (new) | +128 −0 | 9e8216ed1bcd436aa101b7bd79a6a3e30cff88f2 | matches |
| tools/maker/sketchbook.ts | +34 −6 | 14f6f6d0dfa30811d4b91dd6d718a254cbf60a23 | matches |

**Paste vs guide:** the paste names the guide as 649 lines with sha256 45bf8278…e69f, base 1b798218, FLOOR 1772, 7 tests, and rulings R5–R9. It matches the guide.

**Guide v1 → rework diff:** every change is one of the rework items or follows from them:
- FLOOR 1770 → 1772 and 5 → 7 tests.
- The scope line describes the bounded decode.
- Rulings heading R1–R4 → R1–R9, with R5 (large pictures), R6 (aria-label Change), R7 (focus trap deferred to SB-1b1), R8 (blank empty subtitle) and R9 (keeper with paletteCount) added.
- 360 tile size 80×80 → 79.5×80.
- Size 324 → 392, with the note that it is above the 350 target.
- Files table blobs and deltas.
- New section "Large reference pictures" with EA's timings.
- Done-means counts.
- Trial tree hash.
- The embedded diff.

Nothing unrelated changed. One small drift: R3 (guide line 71) still quotes the input markup without `aria-label="Change"`. The applied input has it (tools/maker/sketchbook-roll.ts:98), and R6 states it. Cosmetic.

## 2. Gates

All rerun by QA on the applied tree. EA's verify scripts and lock were not used.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; ℹ tests 1772, ℹ pass 1772, ℹ fail 0; check:floor OK (pass 1772, floor 1772); both tsc inside green exit 0; eslint --max-warnings 0 clean; depcruise src: no dependency violations found (225 modules, 663 dependencies cruised); check:state OK (src); check:law OK (src); check:diff findings: 0 |
| npx tsc --noEmit -p tsconfig.json | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, no dependency violations found (428 modules, 1437 dependencies cruised) |
| npx depcruise --config .dependency-cruiser.cjs src | exit 0, no dependency violations found (225 modules, 663 dependencies cruised) |
| Focused suites (sb-1a, sb-1a2, sb-1b-roll-ref, f1-look-kit, f4a-tools, editor/maker-law) | ℹ tests 37, ℹ pass 37, ℹ fail 0; sb-1b-roll-ref alone 7/7, including the new tests at lines 140 and 172 |
| Permanent pins | 7/7 unchanged by blob: body.ts 4977e22cad7ab3a146442c6eca93aadbef3cdef6, core-types.ts 04c152c4f479f918dcf02f5d9664b5a13a9b567d, b2s SHA256SUMS 879c838a48e8a6273c7ca34d8096c1d44dbdd0fe, .dependency-cruiser.cjs 6fa4688e86cd71b71224138fc0c0657755b19780, package.json 6c78dd7370de636e9b8ea28b3c3f2128fe787e2e, check-law.sh 31fad1cf8014b953a13f0a8896565da58693d912, package-lock.json 85b42f99fca12de0729a19b6fb2772db70aff7ee |
| b2s SHA256SUMS | 4/4 OK |
| Goldens, re-baked moss-crate@1 | tile 32 19x27 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6; tile 48 27x40 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 — both match |
| Added-line scans | 0 requestAnimationFrame, 0 kind ===, 0 timers, 0 cache. createObjectURL appears for the size read (sketchbook-roll.ts:26) and is revoked in finally (line 35); the probe saw one create and one revoke per upload |

### Smokes

Solo and sequential, on free ports 9471–9474, avoiding 6081 and 5903. Headless Chrome, desktop.

| Run | Port | Result | Check 11 @390 | Check 11 @360 |
| --- | ---: | --- | --- | --- |
| b2s 1 | 9471 | exit 0, 37 ok / 0 FAIL, SMOKE PASS | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0; zoom-walk p95 3.10 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0; p95 2.90 ms |
| b2s 2 | 9472 | exit 0, 37 ok / 0 FAIL, SMOKE PASS | ok; same counters; p95 2.80 ms | ok; same counters; p95 2.50 ms |
| b2s 3 | 9473 | exit 0, 37 ok / 0 FAIL, SMOKE PASS | ok; same counters; p95 3.00 ms | ok; same counters; p95 3.00 ms |
| f4b1 | 9474 | exit 0, 14 ok / 0 FAIL, SMOKE PASS | — | — |

## 3. M1: large reference pictures

Method: the Maker was built from the applied tree and served locally. Each image was loaded in a fresh headless Chrome 157 context at 390×844, DPR 3, with touch: demo project, More → Bake Sketchbook, then the file set on input[data-sb-ref]. Load time runs from the change event until the reference row changes. createImageBitmap (options and result size), canvas width/height assignment, getImageData size, Image natural size, object URL create/revoke and bitmap close were instrumented. The four quadrant JPEGs are the same files used for the v2 review.

| Image | Load time | Label | Notice | Image natural size | Requested resize | Bitmap | Decode canvas | getImageData | CDP backingStorageSize peak sampled | usedJSHeapSize at UI update |
| --- | ---: | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: |
| 4000×3000 JPEG | 160 ms | 6 ramps | none | 4000x3000 | 128×96, high | 128×96 | 128×96 | 128×96 | 3.5 MiB | 10.7 MiB |
| 4096×4096 JPEG | 214 ms | 6 ramps | none | 4096x4096 | 128×128, high | 128×128 | 128×128 | 128×128 | 3.5 MiB | 9.9 MiB |
| 8160×6144 JPEG | 528 ms | 6 ramps | none | 8160x6144 | 128×96, high | 128×96 | 128×96 | 128×96 | 3.5 MiB | 10.7 MiB |
| 12000×9000 JPEG | 642 ms | 6 ramps | none | 12000x9000 | 128×96, high | 128×96 | 128×96 | 128×96 | 3.5 MiB | 11 MiB |
| solid 4096×4096 PNG (v1 timing image) | 254 ms | 1 ramp | none | 4096x4096 | 128×128, high | 128×128 | 128×128 | 128×128 | 3.5 MiB | 11.4 MiB |

- Backing storage before each load was 3.2 MiB, and after GC it was 3.2 MiB. usedSize before was 5.7 MiB.
- v2 review, same files, v1 kit: 4000×3000 took 1663 ms with a 48,000,000-byte decode canvas. 8160×6144 took 859 ms, showed "0 ramps" with no notice, and used a 200,540,160-byte canvas. 12000×9000 took 2465 ms, showed "0 ramps" with no notice, and used a 432,000,000-byte canvas. The solid 4096² PNG took 10141 ms.
- No bitmap, canvas or getImageData buffer exceeded the 128 budget in any run. The bitmap is closed (1 created, 1 closed per load). 0 page errors.
- Other over-4096 files: edge4097.png (4097×100) gave "1 ramp", decoded 128×3. huge5000.png (5000×3000) gave "1 ramp", decoded 128×77. huge12000.png (12000×9000) gave "1 ramp", decoded 128×96. jpg-huge-claim.jpg (SOF claims 20000×20000, tiny body) gave "4 ramps", decoded 128×128, in 1902 ms. None gave a silent 0.
- EA's timings (526 / 136 / 432 ms) and QA's (642 / 160 / 528 ms) differ by machine load, but both are well under a second. The decode sizes match EA's.
- **M1 is fixed** on (a) no silent 0, (b) no full-size canvas, and (c) a test for a picture over 4096 px.
- Wording drift: R5 (guide line 72) calls the size read "header only". The code calls `img.decode()` (tools/maker/sketchbook-roll.ts:30), which decodes the image rather than only reading its header. In practice no full-pixel backing store showed up: CDP backing storage peaked at 3.5 MiB. Not blocking.

## 4. Regression and edge probes

### (a) Pictures that worked before — M2

The v1 kit and the rework were built separately. Both `decodeImageFile` implementations ran in the same browser on the same files, followed by the same `extractRefPalette` and `downscaleRef`. Colour distance is deltaE76 between each stop and its nearest stop in the other result.

| Picture | v1 decoded size → ramps | Rework decoded size → ramps | Extract identical? | Nearest-stop deltaE76, v1→rework max / mean | UI label v1 → rework |
| --- | --- | --- | --- | --- | --- |
| ref.png 96×64 (v1 reference) | 96x64 → 6 | 96x64 → 6 | yes | 0 / 0 | 6 ramps → 6 ramps |
| ref.jpg, ref.webp, ref.gif, ref.bmp 96×64 | 96x64 → 6 | 96x64 → 6 | yes | 0 / 0 | 6 ramps → 6 ramps |
| s64.png 64×48 | 64x48 → 6 | 64x48 → 6 | yes | 0 / 0 | — |
| n1024.png 1024×768 | 1024x768 → 6 | 128x96 → 6 | **no** | 22.8 / 3.3 | 6 ramps → 6 ramps |
| n1024.jpg 1024×768 | 1024x768 → 6 | 128x96 → 6 | **no** | 8.4 / 1.7 | 6 ramps → 6 ramps |
| photo-4000x3000.jpg | 4000x3000 → 6 | 128x96 → 6 | **no** | 59.3 / 12.1 | 6 ramps → 6 ramps |
| photo-4096x4096.jpg | 4096x4096 → 6 | 128x128 → 6 | no (small) | 0.6 / 0.2 | 6 ramps → 6 ramps |
| exif6.jpg (stored 4000×3000) | 3000x4000 → 6 | 96x128 → 6 | **no** | 55.1 / 17.4 | 6 ramps → 6 ramps |
| exif1-portrait.jpg 3000×4000 | 3000x4000 → 6 | 96x128 → 6 | **no** | 55.1 / 17.5 | 6 ramps → 6 ramps |
| two.png 800×600 | 800x600 → 3 | 128x96 → **4** | **no** | 11.6 / 3.5 | **3 ramps → 4 ramps** |
| solid / near / black / white 800×600 | 800x600 → 1 | 128x96 → 1 | yes | 0 / 0 | 1 ramp → 1 ramp |
| v1-edge4096.png | 4096x4096 → 1 | 128x128 → 1 | yes | 0 / 0 | — |

Examples of the changed stops:
- photo-4000x3000.jpg, v1: `#7a6a00/#968000/#b39600/#d0ae00/#eec500` and `#6a6c6f/#807a75/#95887b/#ab9781`. Rework: `#c9af26/#debf28/#f4ce2a/#ffde2c` and `#b1ab27/#c6bb2a/#dcca2c/#f2da2e`. A grey ramp became a yellow one.
- exif6.jpg, v1: `#5f0072/#76117a/#8c2181/#a23088`. Rework: `#a8002e/#bd0633/#d22237/#e8353c`.

Pictures whose long side is at most 128 px are unchanged. Larger pictures that v1 handled (129 to 4096 px) can change, because the browser resize blends pixels differently from the box average in downscaleRef (src/art/ref-palette.ts:59-77). The thumbnails also change size, for example 115x86 → 128x96 for 800×600, and 94x125 → 96x128 for the portraits.

### M2 (must-fix): the 128 px decode budget changes palettes of previously valid pictures

**Cause:** tools/maker/sketchbook-roll.ts:17 sets `SB_REF_DECODE_MAX_SIDE = REF_PALETTE_DEFAULTS.maxSide` (128). refDecodeTarget (lines 38-43) shrinks every picture whose long side is over 128. decodeImageFile (lines 53-78) then asks createImageBitmap for that smaller size (line 59). v1 decoded at full size and let downscaleRef do the reduction.

**Repro:**
1. Build the Maker from the v1 kit (trial tree 784600f08976b8f91a50bf32a42f9a321ff9c81a) and from the rework (trial tree 2959613733e42e06b8867623ebf7c85881f54955).
2. In each, open Bake Sketchbook and load two.png, an 800×600 PNG with a red left half and a blue right half. v1 shows "3 ramps"; the rework shows "4 ramps".
3. Load photo-4000x3000.jpg, the quadrant JPEG. Both show "6 ramps", but the extracted stops differ, as listed above. Compare with extractRefPalette on each decodeImageFile result.

**Required fix:** keep the M1 bounds, but do not resample pictures that v1 decoded at full size. For a picture whose long side is at most sourceMaxSide (4096), decode at native size, as v1 did. Only pictures over 4096 px a side get a bounded resize, and those failed in v1 anyway. Keep the decode canvas at or under 4096 px a side, and keep a named budget (Law 12). Then rerun the v1-vs-rework extract comparison on the files above; the results for pictures up to 4096 px must be identical. If a 128 px budget is kept instead, the guide must justify the palette change, and UX must accept it. The guide currently does neither. Stay in tools/maker and within the 400-line cap.

### (b) EXIF orientation

- exif6.jpg is stored as 4000×3000 with orientation 6. It was built so that the displayed image is a 3000×4000 portrait: red top half, blue bottom half, green top-left marker.
- The size read returned natural 3000x4000, and the requested resize was 96×128. The decoded pixels were 96x128, with top [220,30,30] red, bottom [31,30,220] blue and top-left [30,200,31] green. That matches v1, which decoded 3000x4000 with the same corners.
- exif8.jpg (orientation 8) and exif1-portrait.jpg gave the same portrait result.
- The header read is the oriented size, so nothing is squashed. The screenshot edge-exif6.png shows a portrait thumbnail: red over blue, with the green corner at top-left.

### (c) Bad and unusual files

Each file was loaded on a fresh page and watched for 8 s.

| File | Result | Notice within | Hang |
| --- | --- | --- | --- |
| fake.heic | stays "No reference" | img.decode rejected after about 1 ms | no |
| corrupt.png | stays "No reference" | img.decode rejected | no |
| trunc.png (truncated PNG body) | stays "No reference" | img.decode resolved, createImageBitmap failed | no |
| text.png | stays "No reference" | img.decode rejected | no |
| jpg-trunc-header.jpg (20 bytes) | stays "No reference" | img.decode rejected | no |
| png-trunc-header.png (12 bytes) | stays "No reference" | img.decode rejected | no |
| png-huge-claim.png (IHDR 30000×30000) | stays "No reference" | img.decode rejected | no |
| ref.svg | stays "No reference" | createImageBitmap failed | no |
| jpg-huge-claim.jpg | "4 ramps", decoded 128×128 | — | no |

- Every rejected file showed "Couldn't read that reference picture." Roll 4 still responded afterwards (4 cards). 0 page errors.
- An earlier sequential pass appeared to time out on these files. That was a probe artefact: the notice text did not change from the previous file, so the mutation check never fired. The fresh-page runs settle it.
- GIF and BMP: accept is still `image/png,image/jpeg,image/webp` (tools/maker/sketchbook-roll.ts:98). When a GIF or BMP is supplied anyway, both decode to "6 ramps" with the same extract as v1. This is unchanged from v1, and the accept ruling stands: no fix needed.

### (d) "0 ramps means notice"

- sketchSetRef (tools/maker/sketchbook.ts:150-158) shows the notice and keeps the previous reference when the extract has 0 ramps (lines 153-155).
- Near-solid (120,120,121), solid grey, black and white 800×600 pictures all show "1 ramp" with no notice, the same as v1. Low-colour opaque pictures are not rejected.
- A fully transparent 800×600 PNG gives 0 ramps. v1 stored it and showed "0 ramps"; the rework shows "Couldn't read that reference picture." and keeps the previous reference. That follows R5 as written. It is acceptable: there are no visible pixels to extract.

### (e) Laws 12 and 13

- Law 12: the budget is the named constant `SB_REF_DECODE_MAX_SIDE` (tools/maker/sketchbook-roll.ts:17). check:diff findings: 0.
- Law 13: no new cache. The size read creates one object URL and revokes it in finally (lines 26 and 35).

## 5. Visual spot-check

Headless Chrome at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1. States: no reference, no reference with Roll 4, ref.png with Roll 4, a transparent PNG notice after ref.png, and the 12000×9000 JPEG. Screenshots are in sb-1b-qa-shots-v3/ and were viewed inline.

| Viewport | State | Reference row | Change | Roll 4 tiles | Bake / Roll 4 Variants | Max right / bottom |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | no ref, Roll 4 | [12, 610, 366, 64] | 78.67×44 | 4 × 87×80 (y 684..764) | 179×52 / 179×52 (y 782..834) | 378 / 834 |
| 390×844 DPR 3 | ref.png, Roll 4 | same | 78.67×44 | same | same | 378 / 834 |
| 360×800 DPR 3 | no ref, Roll 4 | [12, 566, 336, 64] | 78.67×44 | 4 × 79.5×80 (y 640..720) | 164×52 / 164×52 (y 738..790) | 348 / 790 |
| 360×800 DPR 1 | no ref, Roll 4 | [12, 566, 336, 64] | 78.67×44 | 4 × 79.5×80 (y 640..720) | 164×52 / 164×52 (y 738..790) | 348 / 790 |

- These match EA's bounds table, including the corrected 79.5×80 tiles at 360.
- 0 console errors, no tab bar, no page scroll, no studio overflow, 0 overlaps, no control under 44 px, nothing outside the viewport.
- **Blank subtitle:** the empty subtitle has height 0, and "No reference" is centred vertically in the 64 px row. The row keeps its size, and nothing looks collapsed or odd at any viewport. At 360 the v1 placeholder was cut to "Drop a picture to extract ra…"; that is gone.
- input[data-sb-ref] has aria-label "Change" at all three viewports.
- The notice "Couldn't read that reference picture." sits at [12, 728, 366, 36] (390) and [12, 684, 336, 36] (360), with no overlap.
- The focus trap remains deferred to SB-1b1, as recorded in R7.

## 6. Notes (non-blocking)

1. R5 says "header only", but the size read uses img.decode() (see section 3). Memory stayed bounded in these runs.
2. R3 still quotes the input without aria-label (see section 1).
3. When a 0-ramp or unreadable picture is chosen after a good one, the previous reference stays and the notice appears. This is reasonable, but UX may want to know.

## Summary

- Integrity, gates, pins, goldens and smokes all pass.
- M1 is fixed: large photos load in 160–642 ms at 128 px, with 6 ramps and no full-size canvas.
- EXIF orientation, bad files, the low-colour rule, Laws 12 and 13, and the visual check all pass.
- **M2 remains:** the 128 px decode budget changes the extracted palettes of pictures that worked in v1, and changes the ramp count of two.png from 3 to 4. The guide does not justify this.
- **Kit: NEEDS REWORK.** The rework round is used up, so this goes to escalation.
