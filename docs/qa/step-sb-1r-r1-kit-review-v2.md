# Step SB-1r r1 Kit Review v2 — rework round (reference row, module Worker decode)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Reviews:** the SB-1r r1 v2 rework kit (step-sb-1r.md, paste-chatA.txt, SHA256SUMS), the one allowed rework round after the r1 review.
- **Earlier review, unchanged:** step-sb-1r-r1-kit-review.md (r1, sha256 f7183a5162bd039d1c4ef997ddc587e02e2821d3b656f97ef3dac7b8e68064dd), verdict NEEDS REWORK, must-fix M1 (main thread blocked for seconds during decode; Close did not respond).
- **Base:** 49f7b4ab9469febbadec6e2ba4bc65d73526d02c.

## Verdict

**Kit: OK TO SEND.** M1 is fixed and no must-fix remains.

On the exact r1 repro (4000×3000 JPEG, 4× CPU throttle, first load, Close tapped during "Reading…"), the page recorded no main-thread long task, and Close closed the Sketchbook about 40 ms after the tap reached the page. The in-flight worker was terminated (1 created, 1 terminated), and reopening shows "No reference". Bit-identical extracts, M2, EXIF, notices, the stale guard, fallback, leaks and layout all pass.

## 1. Base and kit integrity

| Check | Result |
| --- | --- |
| Guide step-sb-1r.md | 664 lines, sha256 74ec82cc2f3a096c61c6547d8ad0cd58ebd40600c07466479129523f85e581b8 — matches claim |
| Paste paste-chatA.txt | 11 lines, sha256 3982d62e7002b99c05597cb0f257d7bd8191e037e72a34da0aa451d1a1437d2a — matches claim |
| SHA256SUMS | 2348cbed…ddce; both files OK |
| r1 kit folder and r1 review | unchanged (r1 guide 17d640c5…, r1 paste 18274aad…, r1 review f7183a51…) |
| Main since 0182e5f7 | 5 commits, all docs: 0518b19 (SB-1b r2 post-merge QA), cda897a (recipe guide r2), ef605cc (plan v6.1), 49f7b4a (foliage plan), 36e99d6 (CN-040 foliage docs). No product, test or pin file changed |
| origin/main now | 36e99d64738385449527b2c1796881f34d20fab6, one docs-only commit after 49f7b4ab (3 docs files). The guide diff applies cleanly there and gives the same product diff |
| 7 permanent pins on 49f7b4ab and origin/main | body.ts 4977e22c, b2s SHA256SUMS 879c838a, core-types 04c152c4, depcruise 6fa4688e, package.json 6c78dd73, lock 85b42f99, check-law 31fad1cf — all at permanent blobs |
| Fresh anonymous clone at 49f7b4ab, guide diff applied with git apply --index | git write-tree = a962d3e0ba811a05be3cbcd639bf384bdba60423 — exact match |
| Embedded diff | byte-identical to the applied diff (536 lines) |
| Step size | step-size: 386 changed lines (+377 -9) against 49f7b4ab: 150-400: normal. Over the 350 target, under the 400 cap, as the guide says |
| src/ changes | none; 9 files in tools/maker and tests |
| FLOOR | 1769 → 1775 |

| File | Delta | Blob | Guide Files table |
| --- | --- | --- | --- |
| tests/FLOOR | +1 −1 | 23f6521b | matches |
| tests/tools/sb-1b-roll-ref.test.ts | +1 −2 | 3b6f5493 | matches |
| tests/tools/sb-1r-ref-row.test.ts (new) | +160 −0 | 6365e330 | matches |
| tools/maker/app.css | +10 −0 | 44777666 | matches |
| tools/maker/build.ts | +2 −0 | e4078397 | matches |
| tools/maker/home.ts | +15 −1 | 76b409bf | matches |
| tools/maker/sketchbook-ref-worker.ts (new) | +26 −0 | 7bb27c7f | matches |
| tools/maker/sketchbook-ref.ts (new) | +124 −0 | ab2ee69c | matches |
| tools/maker/sketchbook.ts | +38 −5 | af601fe1 | matches |

**Paste vs guide:** the paste names the guide as 664 lines with sha256 74ec82cc…81b8, base 49f7b4ab, branch step/sb-1r-r1-chatA, the 9 files, FLOOR 1775, 6 tests and rulings R1–R8. It matches the guide.

## 2. Gates

All rerun by QA on the applied tree. EA's verify scripts, lock and logs were not used.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; tests 1775, pass 1775, fail 0; check:floor OK (pass 1775, floor 1775); check:state OK; check:law OK; check:diff findings 0; depcruise src: no violations (225 modules, 663 dependencies) |
| tsc -p tsconfig.json and tsc -p tools/tsconfig.json | both exit 0 |
| depcruise src tools | exit 0; 430 modules, 1442 dependencies, no violations (guide says 430) |
| Focused tests (Done-means list) | 40 pass / 0 fail; SB-1r tests 6/6 |
| Permanent pins | 7/7 unchanged |
| b2s SHA256SUMS | 4/4 OK |
| Goldens | moss-crate@1 tile 32 19x27 5c8bbaec…, tile 48 27x40 6c7079ff…; demo-parity.json 90dde42a… — unchanged |
| b2s smoke, 3 solo runs (ports 9521–9523) | exit 0 each; 37 ok, SMOKE PASS; check 11 ok at 390 and 360 in all runs; zoom-walk p95 2.10–2.80 ms |
| f4b1 smoke (port 9524) | exit 0; 14 ok, SMOKE PASS |

## 3. M1 — main-thread responsiveness and Close during Reading

Exact r1 repro: open Bake Sketchbook, Roll 4, CDP CPU throttle, pick the picture, send a Close touch through CDP about 0.6 s after the change while "Reading…" shows.

| Run | CPU | Busy painted | Close touch delivered (after change) | Studio closed (after change) | Tap to closed | Long tasks ≥ 50 ms | Workers created / terminated | After reopen |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| photo-4000x3000.jpg, first load | 4× | 53 ms, "Reading…", disabled | 662 ms | 702 ms | ~40 ms | 1 × 53 ms (see note) | 1 / 1 | "No reference" |
| photo-12000x9000.jpg, first load | 4× | 52 ms | 677 ms | 727 ms | ~50 ms | 0 | 1 / 1 | "No reference" |
| photo-4096x4096.jpg, cold | 4× | 54 ms | 662 ms | 711 ms | ~49 ms | 0 | 1 / 1 | "No reference" |
| photo-4000x3000.jpg, first load | 1× | 17 ms | 631 ms | 642 ms | ~11 ms | 0 | 1 / 1 | "No reference" |

r1 for comparison, same repro: 4× Close delivered at 29557 ms, closed at 29618 ms, longest block 29341 ms; 1× delivered at 7549 ms, longest block 7342 ms.

Full loads with no Close (change to row done):

| Picture | 1× cold / repeat | 4× cold / repeat | Long tasks ≥ 50 ms during the load |
| --- | --- | --- | --- |
| photo-4000x3000.jpg | 7217 / 7129 ms | 1476 / 7272 ms | 0 |
| photo-4096x4096.jpg | 10074 / 1847 ms | 10215 / 9990 ms (repeat run 1893 ms) | 0 |
| photo-12000x9000.jpg | 8616 / 8440 ms | 2398 / 8591 ms | 0 |
| jpg-huge-claim.jpg (20000×20000 header) | 13191 / 12913 ms | 13194 / 13102 ms | 0 |

Totals vary a lot between runs because the heavy work is in the worker and the machine was shared; none of it blocks the main thread. The one 53 ms long task in the 4× Close run started at 3254 ms on the page clock, before the file change (the Roll 4 and setup phase); no long task was recorded from the change onward in any full-load run. EA's "0 ms, 0 long tasks" holds for the decode itself.

The main thread creates no bitmaps and no object URLs on the worker path (0 / 0), matching EA.

## 4. Worker lifecycle

| Check | Result |
| --- | --- |
| Worker file | sketchbook-ref-worker.js is emitted inside the stamped maker folder beside sketchbook-ref.js, loaded with `new URL("./sketchbook-ref-worker.js", import.meta.url)`, type module. It is part of the maker's own stamped pack; no new page or app entry. build.ts adds one `walk(REF_WORKER)` so the worker and its imports are emitted |
| Imports | worker imports sketchbook-ref.js only; sketchbook-ref.ts imports src/art only through src/art/index.ts |
| Terminate on Close | Close during Reading: 1 created, 1 terminated, 0 live. Close after a finished load terminates the idle worker too |
| Terminate on re-pick | 4096² in flight, then s64.png: workers 2 created, 1 terminated, 1 live; result s64.png, 6 ramps |
| Reopen after Close mid-decode | "No reference" after 12 s; late result dropped |
| Worker alive at idle | After a finished load, one idle worker stays alive until Close, reset or reopen (live 1). It holds no timers, intervals or animation frames, and does no work while idle, so it is not a clock. Bounded to one: a later pick reuses it |
| Terminated targets | A terminated worker target can stay listed for a short time; after 3 s only the live worker remained. Over 6 close-mid-decode cycles, created and terminated counts matched (6 / 6 after close) |
| Timers and loops | none in sketchbook-ref.ts or sketchbook-ref-worker.ts (no setTimeout, setInterval, requestAnimationFrame or loop over time) |
| Idle page | 0 requestAnimationFrame, 0 timeouts, 0 intervals in 800 ms idle after a load |
| Law 13 | no cache in the worker or host; worker closes its bitmap and clears its canvas in finally (readBitmapPixels, sketchbook-ref.ts:59-78); result thumbnail buffer is transferred |
| Leaks | 8 loads: heap after GC 6158 → 6196 KiB, DOM 292. 8 cycles of close-mid-decode, reopen and load: heap 6405 KiB, DOM 293. Main-thread object URLs constant (10 created, 0 revoked, none from the reference path); main-thread bitmaps 0 |
| Law 10 | OPFS 29 files before, 29 after, 0 changed |

## 5. R8 fallback

| Forced condition | Notice | Path | Result |
| --- | --- | --- | --- |
| Worker deleted before load | "Background decode unavailable; reading on main thread." during Reading | main thread, 0 workers created | ref.png 6 ramps; two.png 3 ramps; corrupt.png → "Couldn't read that reference picture.", two.png kept |
| OffscreenCanvas deleted before load | same notice during Reading | main thread, 0 workers created | same results |

The fallback notice is cleared when the load finishes. On the fallback path the old main-thread block returns, which R8 accepts because both gated phone browsers support module Workers and OffscreenCanvas.

## 6. Extract identity, M2, EXIF, over 4096, bad files

Worker result compared with pure src/art (native `createImageBitmap`, `downscaleRef` + `extractRefPalette`), and with the fallback `decodeImageFile` path.

| Picture | Worker size | Ramps | Extract identical | Thumbnail identical | Source hash identical | Fallback same as worker |
| --- | --- | ---: | --- | --- | --- | --- |
| two.png | 800×600 | 3 | yes | yes | yes | yes |
| photo-4000x3000.jpg | 4000×3000 | 6 | yes | yes | yes | yes |
| photo-4096x4096.jpg | 4096×4096 | 6 | yes | yes | yes | yes |
| exif6.jpg, exif8.jpg, exif1-portrait.jpg | 3000×4000 | 6 | yes | yes | yes | yes |
| n1024.png, n1024.jpg | 1024×768 | 6 | yes | yes | yes | yes |
| ref.png, ref.jpg, ref.webp, ref.gif, ref.bmp | 96×64 | 6 | yes | yes | yes | yes |
| s64.png | 64×48 | 6 | yes | yes | yes | yes |
| edge4096.png | 4096×4096 | 1 | yes | yes | yes | yes |
| solid.png | 800×600 | 1 | yes | yes | yes | yes |
| transparent.png | 800×600 | 0 | yes | yes | yes | yes |

**M2:** not reintroduced; two.png gives 3 ramps.

**EXIF:** orientations 6, 8 and 1 decode to upright 3000×4000 in the worker, identical to the oriented pure path. The thumbnail top middle is [220, 30, 30] and bottom middle [31, 30, 220] at all three viewports, and the screenshots show it upright.

Over 4096 (pure native extract gives 0 ramps, so no pure baseline):

| Picture | Worker size | Ramps | Fallback same |
| --- | --- | ---: | --- |
| photo-8160x6144.jpg | 4096×3084 | 6 | yes |
| photo-12000x9000.jpg | 4096×3072 | 6 | yes |
| edge4097.png | 4096×100 | 1 | yes |
| huge5000.png | 4096×2458 | 1 | yes |
| huge12000.png | 4096×3072 | 1 | yes |
| jpg-huge-claim.jpg (20000×20000) | 4096×4096 | 4 | yes |

The fake 20000×20000 is held to 4096×4096. Note: the worker first calls `createImageBitmap(file)` at native size to learn the size, then closes it and decodes again with the resize (sketchbook-ref-worker.ts:9-15). r1 read the size from an `Image` instead. Chrome memory for the whole browser stayed flat during these loads (about 222–230 MiB RSS, no rise above 1 MiB), so the native bitmap is not kept at full size. The fake 20000² takes about 13 s end to end, against 4.2 s in r1, but the main thread stays free.

Bad files: fake.heic, corrupt.png, trunc.png, text.png, jpg-trunc-header.jpg, png-trunc-header.png, png-huge-claim.png and ref.svg each show "Couldn't read that reference picture.", keep the previous ref.png (6 ramps), finish in about 0.6 s, show no console errors, and Roll still works.

## 7. Build law and scope

- Own entry/pack: the worker is emitted into the maker's stamped folder; the maker page entry is unchanged. Pass.
- One clock: no timers or animation loops added; idle shows 0 rAF. Pass.
- UNIT and TILE pipes, no copied chess trees: not touched. Pass.
- Scope: every change maps to R1–R8. build.ts (+2) is the worker emit named in R6. No scope creep.
- Step size 386, as claimed.

## 8. Visual check

Viewports 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1; states: no reference, no reference with Roll 4, busy with Roll 4, loaded 4096² with Roll 4, loaded ref.png with Roll 4, 0-ramp notice, error notice, exif6. All 24 screenshots were viewed, plus the fallback and M1 busy shots.

| Viewport | Reference row with Roll 4 | Change | Tiles | Notice | Result |
| --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | [12, 610, 366, 64] | [288.33, 620, 78.67, 44] | 4 × 87×80, y 684 | [12, 728, 366, 36] | matches EA bounds |
| 360×800 DPR 3 | [12, 566, 336, 64] | [258.33, 576, 78.67, 44] | 4 × 79.5×80, y 640 | [12, 684, 336, 36] | matches EA bounds |
| 360×800 DPR 1 | [12, 566, 336, 64] | [258.33, 576, 78.67, 44] | 4 × 79.5×80, y 640 | [12, 684, 336, 36] | matches EA bounds |

In every state: 0 console errors, no tab bar, no page scroll, no studio overflow, 0 overlaps, 0 controls under 44×44, nothing outside or clipped. Busy shows "Reading…" with Change dimmed. Notices keep the previous ref.png. Layout is the same as r1.

## 9. Drift between kit docs and code

No drift that affects behaviour. Three wrong statements in the guide's EA trial notes:
- Guide line 65 says the EXIF pictures give "3 ramps". They give 6 ramps, as in r1.
- Guide line 68 says re-picking "settles on `ref.png` (`4 ramps`)" after picking s64.png. QA measured the final reference as s64.png, 6 ramps, which is the correct later pick.
- Guide line 67 says `jpg-huge-claim.jpg` gives `6 ramps`. QA measured 4 ramps, the same as the r1 review.

EA's other claims (write-tree, size, FLOOR, green, depcruise, smokes, no src edits, R6–R8, M1 Close behaviour) match QA's reruns.

## 10. Notes (not must-fix)

1. One idle worker stays alive after a finished load until Close, reset or reopen. It is bounded to one and has no timers or loops.
2. For pictures over 4096 the worker decodes at native size once before the bounded decode. Memory stayed flat in Chrome; worth watching on phones for very large files.
3. The fake 20000×20000 takes about 13 s end to end, longer than r1, with the main thread free.
4. QA's visual run wrote its screenshots into the r1 review shots folder and replaced the 24 r1 visual screenshots there. The v2 screenshots are kept separately with this review.
