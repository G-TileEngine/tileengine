# Step SB-1r r1 Build Review — ChatA handback

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Branch:** step/sb-1r-r1-chatA
- **Tip:** e7db8c751bd2567ddbcca4f5c4a20defa91e6b80 (tree 52f52126dde9f3d0a0e40a946f87531bb48c9955)
- **Code head:** d547d5d656f884629b01f0c91a52f74e80e637cb (tree 5f7b808fa338b086747a00bb321864485181e9e7)
- **Base:** 9e61ed27854dcb05ab72cef52eb064b54709a503 (main, includes the SB-1r kit docs)
- **Kit review passed:** step-sb-1r-r1-kit-review-v2.md, sha256 207ee297eae3cef1791902310493ca16bc07f6f8f014499eb3b4bf0c18d91ec4, OK TO SEND

## Verdict

**OK.** The handback matches the kit that was passed. No must-fix.

The nine product blobs are the kit blobs. Gates and smokes pass. On a real 4000×3000 photograph, Close during "Reading…" closed the Sketchbook about 49 ms after the tap at 4× and about 13 ms at 1×, the worker was terminated, and the late result was dropped. Layout matches the kit review: Change 78.67×44, Roll 4 tiles 80 px tall, reference row at y 610 (390) and y 566 (360). The builder's 78 px tiles, 84.8 px Change and 2 px row shift did not reproduce.

## 1. History and scope

Fresh anonymous clone.

| Check | Result |
| --- | --- |
| Commits base..tip | exactly 2: d547d5d6 feat(maker): step SB-1r Reference row and worker decode; e7db8c75 docs(handback): step SB-1r r1 |
| Code diff 9e61ed27..d547d5d6 | 9 files, +377 −9 |
| Tip adds | only handback/step-sb-1r/r1/HANDBACK.md, changed-files.txt, stat.txt (+108) |
| Trial tree | from the code tree, drop docs/maker/steps/step-sb-1r.md, docs/qa/step-sb-1r-r1-kit-review.md, docs/qa/step-sb-1r-r1-kit-review-v2.md and handoff/change-notices/CN-040-art-recipe-foliage.md, restore docs/maker/data/project-format.md and docs/maker/art/recipe-authoring-guide.md from 49f7b4ab: write-tree a962d3e0ba811a05be3cbcd639bf384bdba60423 |
| Kit applied to 49f7b4ab | kit diff applied with git apply --index: write-tree a962d3e0ba811a05be3cbcd639bf384bdba60423. All 9 product blobs equal the code head |
| Product blobs | FLOOR 23f6521b, sb-1b-roll-ref 3b6f5493, sb-1r-ref-row 6365e330, app.css 44777666, build.ts e4078397, home.ts 76b409bf, sketchbook-ref-worker 7bb27c7f, sketchbook-ref ab2ee69c, sketchbook af601fe1 |
| src/, scripts/, package files | unchanged |
| 7 pins | body.ts 4977e22c, b2s SHA256SUMS 879c838a, core-types 04c152c4, depcruise 6fa4688e, package.json 6c78dd73, lock 85b42f99, check-law 31fad1cf — same on 49f7b4ab, 9e61ed27, code head and tip |
| merge-tree origin/main + tip | 52f52126dde9f3d0a0e40a946f87531bb48c9955, and origin/main is an ancestor of the tip: fast-forward |
| step-size against 9e61ed27 | 386 changed lines (+377 −9): 150-400: normal |
| step-size against 49f7b4ab | 1621 (+1607 −14). Extra lines are docs: CN-040 commit 216, kit commit 1019, product 386 |
| FLOOR | 1775 |
| Guide on the base | docs/maker/steps/step-sb-1r.md sha256 74ec82cc…81b8, same as the kit |

## 2. Gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; tests 1775, pass 1775, fail 0, cancelled 0, skipped 0, todo 0; check:floor OK (1775/1775); check:state OK; check:law OK; check:diff findings 0 (base 9e61ed27); depcruise src 225 modules, 663 dependencies, no violations |
| tsc -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json | exit 0 |
| depcruise src tools | exit 0; 430 modules, 1442 dependencies, no violations |
| Focused tests | 40 pass / 0 fail; SB-1r file 6/6 |
| b2s SHA256SUMS | 4/4 OK |
| b2s smoke, 3 solo runs, ports 9531–9533 | exit 0 each; 37 ok, 0 FAIL, SMOKE PASS |
| f4b1 smoke, port 9534, after b2s | exit 0; 14 ok, 0 FAIL, SMOKE PASS |

## 3. M1, fallback, extract, leaks

The earlier QA file named photo-4000x3000.jpg is a generated four-colour quadrant image (sha256 53c59a00…cd8b, 200395 bytes). For this review the M1 picture is a real photograph: a Nikon D80 landscape (Wikimedia Commons, Fronalpstock), centre-cropped to 4:3 and scaled to 4000×3000, JPEG quality 90, 3203225 bytes, sha256 266866fb3fb6296db12d7d01e1ce2f63008c693d4841e82391bc539d6a5569ed. The generated file was also rerun for comparison.

Close during "Reading…", first load, 390×844 DPR 3, Roll 4, CDP touch on Close about 0.6 s after the change:

| Picture | CPU | Busy painted | pointerdown after change | Closed after change | Tap to closed | Long tasks ≥ 50 ms | Workers created / terminated | Main-thread bitmaps | Reopen |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| real 4000×3000 | 4× | 55 ms, Reading…, disabled | 663 ms | 712 ms | 49 ms | 0 | 1 / 1 | 0 | No reference |
| real 4000×3000 | 1× | 19 ms, Reading…, disabled | 632 ms | 645 ms | 13 ms | 0 | 1 / 1 | 0 | No reference |
| generated 4000×3000 | 4× | 54 ms | 670 ms | 723 ms | 53 ms | 0 | 1 / 1 | 0 | No reference |
| generated 4000×3000 | 1× | 16 ms | 634 ms | 658 ms | 24 ms | 0 | 1 / 1 | 0 | No reference |

The busy screenshots show "Reading…" with Change dimmed when the Close touch was sent.

Full loads, long tasks counted from the file change:

| Picture | CPU | Cold / repeat total | Long tasks ≥ 50 ms | Idle rAF / timeouts / intervals |
| --- | --- | --- | --- | --- |
| real 4000×3000 | 1× | 1458 / 1453 ms | 0 | 0 / 0 / 0 |
| real 4000×3000 | 4× | 7301 / 7333 ms | 1 × 50 ms on the repeat, 7282 ms after the change | 0 / 0 / 0 |
| real 4000×3000, 3 more 4× sessions | 4× | 7408 / 7501, 7296 / 7421, 7263 / 7256 ms | 1 × 56 ms on one cold load, 7206 ms after the change; otherwise 0 | 0 / 0 / 0 |
| generated 4000×3000 | 1× / 4× | 7153 / 1357 ms; 7837 / 7408 ms | 0 | 0 / 0 / 0 |
| 4096² | 1× / 4× | 2057 / 10036 ms; 2096 / 2121 ms | 0 | 0 / 0 / 0 |

Two long tasks of 50 ms and 56 ms appeared near the end of a real-photo load at 4×, about 7.2 s after the change. They did not repeat in the other runs, and they are far under 1 s. Close stayed prompt. After a finished load one idle worker stays alive until Close, as in the kit review. It has no timers or loops.

**R8 fallback.** Worker deleted before load, and separately OffscreenCanvas deleted: during Reading the note is "Background decode unavailable; reading on main thread." No worker is created. ref.png loads with 6 ramps, two.png with 3 ramps, and corrupt.png keeps two.png and shows "Couldn't read that reference picture."

**Extract.** Worker result against pure src/art, and against the fallback path:

| Picture | Worker size | Ramps | Extract, thumbnail and hash identical to pure src/art | Fallback same as worker |
| --- | --- | ---: | --- | --- |
| two.png | 800×600 | 3 | yes | yes |
| real-4000x3000.jpg | 4000×3000 | 6 | yes | yes |
| photo-4000x3000.jpg | 4000×3000 | 6 | yes | yes |
| photo-4096x4096.jpg | 4096×4096 | 6 | yes | yes |
| exif6.jpg, exif8.jpg, exif1-portrait.jpg | 3000×4000 | 6 | yes | yes |
| n1024 png/jpg, ref png/jpg/webp/gif/bmp, s64.png | native | 6 | yes | yes |
| edge4096.png | 4096×4096 | 1 | yes | yes |
| solid.png / transparent.png | 800×600 | 1 / 0 | yes | yes |
| photo-8160x6144.jpg | 4096×3084 | 6 | bounded; pure native gives 0 | yes |
| photo-12000x9000.jpg | 4096×3072 | 6 | bounded | yes |
| edge4097, huge5000, huge12000 | long side 4096 | 1 | bounded | yes |
| jpg-huge-claim.jpg (20000×20000) | 4096×4096 | 4 | bounded | yes |

two.png gives 3 ramps, so M2 is not reintroduced. EXIF 6 thumbnail pixels: top middle [220, 30, 30], bottom middle [31, 30, 220], upright, at all three viewports.

**Lifecycle and leaks.** Re-pick of s64.png while 4096² was in flight: workers 2 created, 1 terminated, result s64.png, 6 ramps. Close mid-decode terminates the worker; reopen after 12 s shows "No reference". Close after a finished load terminates the idle worker. 8 loads: heap after GC 6155 → 6192 KiB. 8 close-mid-decode cycles plus loads: 6403 KiB, DOM 292 → 293. Main-thread object URLs stay at the app baseline (10 created, 0 revoked). Main-thread bitmaps 0. OPFS 29 files before and after, 0 changed.

## 4. Visual check

Shots are in the build QA shots folder beside this review. DOM boxes, decoded thumbnail pixels, and the screenshots were checked at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1.

| Viewport | Reference row with Roll 4 | Change | Roll 4 tiles | Builder handback |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | [12, 610, 366, 64] | [288.33, 620, 78.67, 44] | 4 × 87×80, y 684..764 | row top 612, Change 84.8×44 at left 282.2, tiles 87×78, y 686..764 |
| 360×800 DPR 3 | [12, 566, 336, 64] | [258.33, 576, 78.67, 44] | 4 × 79.5×80, y 640..720 | row top 568, Change 84.8×44 at left 252.2, tiles 79.5×78, y 642..720 |
| 360×800 DPR 1 | [12, 566, 336, 64] | [258.33, 576, 78.67, 44] | 4 × 79.5×80, y 640..720 | same as builder DPR 3 |

QA's boxes are the same as the kit review and the guide. The builder's differences are not in the shipped code: app.css is the kit blob 44777666, and the other eight product blobs match too. On this machine "Segoe UI" resolves to Selawik, a metric-compatible face, and the kit measurements reproduce. The builder's shell measured differently. Its numbers still keep every control at least 44 px, so this is a measurement note, not a product defect.

In every state: 0 console errors, no tab bar, no page scroll, 0 overlaps, 0 controls under 44×44, nothing outside or clipped. Busy shows "Reading…". Notices keep the previous ref.png. The screenshots viewed show the reference row, Change, the Roll 4 strip and Bake as laid out in the kit review.

## 5. Handback docs vs code

- Commits, trees, blobs, file list, stat, step size 386, FLOOR 1775, green 1775/1775, depcruise counts, focused 40 and smokes 37/14 match this rerun.
- The handback pin lines quote sha256 for b2s SHA256SUMS (cb9e37b4…) and core-types (897d51db…). Those content hashes match. The blob ids of the seven pins are unchanged.
- No box paths in the three handback files.
- Drift, not a product fault:
  - The builder measured the M1 picture as a generated gradient and says the totals are not the trial photo totals. The real photograph here still closes promptly.
  - The handback says the v2 kit review recorded the same 53 ms busy paint. That review recorded one 53 ms entry whose start was before the file change, and no long task from the change onward.
  - The handback's layout numbers (row 2 px low, tiles 78 px, Change 84.8 px) do not match the guide, the kit review, or this rerun. The CSS is unchanged, so the difference is the builder's measuring shell.

## 6. Notes

1. One idle worker stays alive after a finished load until Close, reset or reopen. Bounded to one, no timers.
2. A 50 ms and a 56 ms long task appeared once each near the end of a 4× real-photo load. Other runs had none. Close during Reading stayed under 60 ms.
3. The builder's layout measurements differ from the guide. They did not reproduce here, and the shipped CSS is the kit CSS.
