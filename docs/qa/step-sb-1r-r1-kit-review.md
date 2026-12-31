# Step SB-1r r1 Kit Review — Sketch tab reference row with local decode

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Reviews:** the SB-1r r1 kit (step-sb-1r.md, paste-chatA.txt, SHA256SUMS), successor to the reference part of SB-1b r1.
- **Base:** 0182e5f7048857911dc25feb81d9658717b916a3. origin/main is now 0518b1905fb279ab67fcde307d69200d8c6cd715, one docs-only commit later (docs/qa/step-sb-1b-r2-post-merge.md). The guide diff applies cleanly on current main and gives the same product diff.

## Verdict

**Kit: NEEDS REWORK** (1 must-fix, M1: the main thread is blocked for seconds while a reference picture is read, and Close does not respond until the block ends).

Everything else passes: integrity, gates, smokes, the bit-identical extract for every picture up to 4096, EXIF orientation, the over-4096 bound, notices, the stale-completion guard, leaks, and the layout at all three viewports. M2 from SB-1b r1 is not reintroduced.

## Must-fix

**M1 — Main-thread block during decode (mobile performance build law).**

- Measured longest single main-thread block, 4000×3000 JPEG (12 MP), CDP CPU throttle 4×: **29341 ms cold**, **5433 ms warm**. Unthrottled (1×): 7342 ms cold, 1378 ms warm. 4096×4096 at 1× cold: 9362 ms. 12000×9000 at 4×: 31602 ms (first load in that session).
- The busy state is set and painted before the block ("Reading…", `aria-busy="true"`, input disabled, painted 16 ms after the change at 1× and 56 ms at 4×), but once the block starts nothing on the page can respond.
- Close does not respond during the decode. A touch on the back/Close control sent by CDP about 0.6 s after the change was delivered to the page only at 7549 ms at 1× (decode done at 7516 ms, studio closed at 7573 ms). At 4× the touch was sent about 1.6 s after the change and delivered at 29557 ms (done 29510 ms, closed 29618 ms). So the tap is queued until the block ends.
- Escape does not close the Sketchbook (home.ts:819 only closes the recipe picker), so there is no keyboard way out either.
- Cause: the CPU profile of the page main thread shows `sha256Hex` (src/art/ref-palette.ts:19) taking 82.7% of the block for the cold 4000×3000 load at both 1× (5937 ms of 7140 ms) and 4× (26238 ms of 31287 ms). Its helpers `byteAt` and `rotr` add about 8%. `sha256Hex` is called inside `extractRefPalette` (src/art/ref-palette.ts:236) over the full source RGBA (48 MB at 4000×3000, 64 MB at 4096²). `decodeRefPixels` (tools/maker/sketchbook-ref.ts:54-57) calls `downscaleRef` and then `extractRefPalette`, which runs `downscaleRef` again, all synchronously on the main thread after the awaited decode. Image decode itself is small: at 4× cold, img.decode, createImageBitmap, drawImage and getImageData finish by 478 ms.
- Yielding between stages in tools/maker cannot help, because the hash is one synchronous call.

**Smallest fix (tools/maker only, no src/art change needed):** run `decodeRefPixels` (and, if wanted, the canvas read) in a module Worker owned by tools/maker, and post the `SketchRef` result back with the existing `refSeq` token so the stale guard still applies. The maker is served as plain ES modules, so a module Worker can import sketchbook-ref.js and src/art. A Worker does not add a clock or a requestAnimationFrame loop, and no repo check bans Workers in tools. Keep the busy state as it is. Done for the rework: at 4× CPU throttle, the longest main-thread block while loading the 4000×3000 JPEG stays well under 1 s, and a Close tap sent during the decode closes the Sketchbook within a normal tap delay; the late result is dropped and its bitmap and object URL are released.

If EA prefers not to use a Worker, the alternative is a src/art slice that makes the hash in `extractRefPalette` cheaper or incremental. That is not required for this rework.

## Repro for M1

1. Apply the kit on 0182e5f7 and serve the built maker. Open a project, open Bake Sketchbook, and roll 4 variants.
2. In DevTools, set CPU throttling to 4×. Start a Performance recording, or install a long-task PerformanceObserver.
3. Pick photo-4000x3000.jpg with Change. The row shows "Reading…" and Change is disabled.
4. While "Reading…" is showing, tap the back/Close control.
5. Observed: the page stays frozen for about 29 s on the first load (about 5.4 s on a repeat). The Close tap takes effect only after the decode finishes. Expected: the page stays responsive and Close works during the read.

## 1. Kit integrity

| Check | Result |
| --- | --- |
| Guide step-sb-1r.md | 579 lines, sha256 17d640c55cf7588dd043530b7e606073f6a2a222588577ed95267d538dc988b5 — matches claim |
| Paste paste-chatA.txt | 11 lines, sha256 18274aadfc72bf7c00d3e3cf2aed0a088e251d793ed486ffa5115989e0ee3e22 — matches claim |
| SHA256SUMS | both files OK |
| Fresh anonymous clone, base checked out, guide diff applied with git apply --index | git write-tree = ba4827ed187f199d79955e1f9d6ea99b2bbe0ca2 — exact match |
| Step size | step-size: 331 changed lines (+322 -9) against 0182e5f7: 150-400: normal |
| src/ changes | none; 7 files, all in tools/maker and tests |
| Paste vs guide | consistent (base, tree, FLOOR 1774, rulings) |
| Done means | includes `depcruise src tools`; all listed items pass except the decode perf line, which the guide defines as end-to-end time only (see M1) |
| Plan row 6 | requirements are implemented: native decode up to 4096, bounded resize above, busy state, notices, Change label, bit pin up to 4096 |

| File | Blob | Guide Files table |
| --- | --- | --- |
| tests/FLOOR (1774) | bbd4bf19 | matches |
| tests/tools/sb-1b-roll-ref.test.ts | 3b6f5493 | matches |
| tests/tools/sb-1r-ref-row.test.ts (new) | 02316c35 | matches |
| tools/maker/app.css | 44777666 | matches |
| tools/maker/home.ts | 55942183 | matches |
| tools/maker/sketchbook-ref.ts (new) | 3db77623 | matches |
| tools/maker/sketchbook.ts | f8f8d5d2 | matches |

## 2. Gates

All rerun by QA on the applied tree. EA's scripts and lock were not used.

| Gate | Result |
| --- | --- |
| npm run green | exit 0; tests 1774, pass 1774, fail 0; check:floor OK (pass 1774, floor 1774); check:state OK; check:law OK; check:diff findings 0 |
| tsc -p tsconfig.json and tsc -p tools/tsconfig.json | both exit 0 |
| depcruise src tools | exit 0; 429 modules, 1441 dependencies, no violations |
| depcruise src | exit 0; 225 modules, 663 dependencies |
| Focused tests (Done-means list) | 39 pass / 0 fail; SB-1r tests 5/5 |
| Permanent pins | 7/7 unchanged |
| b2s SHA256SUMS | 4/4 OK |
| Goldens | moss-crate@1 tile 32 and tile 48 unchanged; demo parity unchanged |
| b2s smoke, 3 solo runs | exit 0 each; 37 ok, SMOKE PASS; check 11 ok at 390 and 360 in all runs; zoom-walk p95 2.40–3.20 ms |
| f4b1 smoke | exit 0; 14 ok, SMOKE PASS |

## 3. Extract identity and M2

The kit decode was compared with the pure src/art path (full native pixels through `downscaleRef` + `extractRefPalette`) for the v3 comparison set.

| Picture | Decoded size | Ramps | Pixels identical | Thumbnail identical | Extract identical |
| --- | --- | ---: | --- | --- | --- |
| two.png | 800×600 | 3 | yes | yes | yes |
| photo-4000x3000.jpg | 4000×3000 | 6 | yes | yes | yes |
| exif6.jpg, exif8.jpg, exif1-portrait.jpg | 3000×4000 | 6 | yes | yes | yes |
| n1024.png, n1024.jpg | 1024×768 | 6 | yes | yes | yes |
| ref.png, ref.jpg, ref.webp, ref.gif, ref.bmp | 96×64 | 6 | yes | yes | yes |
| s64.png | 64×48 | 6 | yes | yes | yes |
| photo-4096x4096.jpg, edge4096.png | 4096×4096 | 6, 1 | yes | yes | yes |
| solid, near, black, white | native | 1 | yes | yes | yes |
| transparent.png | native | 0 (notice) | yes | yes | yes |

**Extract bit-identical:** yes, for every picture up to 4096 in the set. **M2:** not reintroduced; two.png still gives 3 ramps, as in v1.

Over 4096, the pure native extract returns 0 ramps because `usable()` rejects sides over `sourceMaxSide` 4096, so there is no pure baseline. These pictures are bound-resized with resizeQuality "high":

| Picture | Bitmap | Ramps |
| --- | --- | ---: |
| photo-8160x6144.jpg | 4096×3084 | 6 |
| photo-12000x9000.jpg | 4096×3072 | 6 |
| edge4097.png | 4096×100 | 1 |
| huge5000.png | 4096×2458 | 1 |
| huge12000.png | 4096×3072 | 1 |
| jpg-huge-claim.jpg (20000×20000 header) | 4096×4096 | 4 |

The largest bitmap or canvas side seen was 4096. Peak backing storage during a load: 94.9 MiB (4000×3000), 131.4 MiB (4096²), 99.7 MiB (8160×6144), 99.4 MiB (12000×9000), 80.1 MiB (huge5000). After each load and a forced GC, backing storage returned to 3.2 MiB.

## 4. EXIF

exif6.jpg, exif8.jpg and exif1-portrait.jpg all decode to 3000×4000, the same as the oriented `createImageBitmap` and the `Image` natural size. The decoded pixels are byte-identical to the oriented pure path, and the extract is identical (6 ramps). In the thumbnail, the top middle is red [220, 30, 30] and the bottom middle is blue [31, 30, 220] for all three, and the drawn content is 33×44 in the 44×44 box, a portrait aspect. The screenshots show all three upright. **EXIF: pass.**

## 5. Main-thread responsiveness

| Picture | CPU | Total, change to UI done (cold / warm) | Longest long task (cold / warm) |
| --- | --- | --- | --- |
| s64.png | 1× | 48 ms | 0 |
| photo-4000x3000.jpg | 1× | 7433 / 1465 ms | 7342 / 1378 ms |
| photo-4096x4096.jpg | 1× | 9481 / 1719 ms | 9362 / 1603 ms |
| photo-8160x6144.jpg | 1× | 1659 / 1781 ms | 1496 / 1385 ms |
| photo-12000x9000.jpg | 1× | 1895 / 1822 ms | 1572 / 1466 ms |
| photo-4000x3000.jpg | 4× | 29473 / 5551 ms | **29341 / 5433 ms** |
| photo-4096x4096.jpg | 4× | 7833 ms (after earlier loads) | 7689 ms |
| photo-12000x9000.jpg | 4× | 32010 ms (first load in session) | 31602 ms |

The guide's 12 s cold end-to-end budget is met at 1× (9481 ms for 4096²; EA measured 9.96 s). The budget does not measure responsiveness, and the longest block fails the review rule: over about 5 s at 4×, or Close not responding during the decode. Both fail.

Profile share of the main-thread block: sha256Hex 81.8–82.7% for cold 4000×3000 (1× and 4×), 79.0% for 12000×9000 at 1×, 59.3% for warm 4000×3000 at 4×. downscaleRef is about 1.5–2%. The hash runs on the page main thread.

Node timings on synthetic pixels, unthrottled: at 4096², downscaleRef about 0.45 s, sha256Hex about 2.7 s, extractRefPalette about 3.2 s. At 4000×3000, sha256Hex about 2.0 s and extractRefPalette about 2.4 s.

Close during decode: see M1. After the late Close, reopening shows "No reference", and the bitmap was closed (1 created, 1 closed).

## 6. Behaviour

| Check | Result |
| --- | --- |
| Busy state | painted before decode: "Reading…", aria-busy true, input disabled; visible in the busy screenshots at all three viewports |
| Stale guard, close mid-decode | 4096² started (busy true), closed during the read, reopened: "No reference"; still "No reference" after 14 s; bitmap closed |
| Stale guard, re-pick | big then small: final ref.png, 6 ramps. Small then big: final photo-4096x4096.jpg. The later pick wins; both bitmaps closed |
| R5 notices | 0-ramp picture: "No colour ramps found in that picture.", previous ref.png kept ("6 ramps"). Decode error: "Couldn't read that reference picture.", previous ref.png kept |
| Bad files | fake.heic, corrupt.png, trunc.png, text.png, jpg-trunc-header.jpg, png-trunc-header.png, png-huge-claim.png, ref.svg: clean error notice, previous reference kept, no hang (0.2–1.7 s), no console errors, Roll still works |
| Change label | visible "Change", input aria-label "Change" |
| Idle | 0 requestAnimationFrame, 0 timeouts, 0 intervals in 600 ms idle after a load |
| Leaks | 8 loads: DOM 293 throughout; heap after GC 6032 → 6284 KiB; bitmaps 9 created, 9 closed. 8 more open/close cycles with a load each: DOM 293, heap 6558 KiB, bitmaps 17 created, 17 closed. Object URLs: created minus revoked stays constant (10) across loads, so each reference URL is revoked |
| Law 10 | 29 OPFS files, 0 changed after the loads |
| Law 13 | no decode or hash cache; canvas cleared and bitmap closed in finally (sketchbook-ref.ts:80-85); object URL revoked in finally (sketchbook-ref.ts:36-38) |

## 7. Visual check

Viewports 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1; states: no reference, no reference with Roll 4, busy with Roll 4, loaded 4096² with Roll 4, loaded ref.png with Roll 4, 0-ramp notice, error notice, exif6. All 24 screenshots were viewed.

| Viewport | Reference row with Roll 4 | Change | Tiles | Notice | Result |
| --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | [12, 610, 366, 64] | [288.33, 620, 78.67, 44] | 4 × 87×80, y 684 | [12, 728, 366, 36] | matches EA bounds |
| 360×800 DPR 3 | [12, 566, 336, 64] | [258.33, 576, 78.67, 44] | 4 × 79.5×80, y 640 | [12, 684, 336, 36] | matches EA bounds |
| 360×800 DPR 1 | [12, 566, 336, 64] | [258.33, 576, 78.67, 44] | 4 × 79.5×80, y 640 | [12, 684, 336, 36] | matches EA bounds |

In every state: 0 console errors, no tab bar, no page scroll, no studio overflow, 0 overlaps, 0 controls under 44×44, nothing outside or clipped. With a notice, the row moves up (390: y 564; 360: y 520) and stays clear of the notice. Screenshots are saved with the review shots.

## 8. Answers to EA's questions

1. **9.96 s cold decode at 4096², and is a src/art fix slice needed?** QA measured 9481 ms cold and 1719 ms warm at 1×, with a longest block of 9362 ms. The time is mostly `sha256Hex` inside `extractRefPalette`, and it runs on the main thread. At 4× the 12 MP photo blocks for 29.3 s cold and 5.4 s warm. A src/art fix slice is **not required**: moving `decodeRefPixels` into a tools/maker module Worker removes the block without changing src/art and keeps the bit-identical extract. A src/art slice to speed up or split the hash is optional.
2. **EXIF:** pass. Orientations 6, 8 and 1 give upright 3000×4000 pixels, byte-identical to the oriented pure path, with identical extracts and upright portrait thumbnails.
3. **Extract bit-identical:** yes, for every picture up to 4096 in the v3 comparison set (pixels, thumbnail and extract).
4. **M2:** not reintroduced. two.png gives 3 ramps, and all ramp counts match the pure path.

## 9. Rework scope

Fix M1 only. Keep the native decode up to 4096, the bit pin, EXIF handling, notices and the stale guard unchanged. One rework round is allowed.
