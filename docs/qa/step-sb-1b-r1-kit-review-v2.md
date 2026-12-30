# Step SB-1b r1 Kit Review v2 — large reference pictures

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Supersedes:** the kit verdict in step-sb-1b-r1-kit-review.md (v1, unchanged, sha256 10b6a50cc56284f21be886afe561f17acf1aef3c9d5f6d24666d7b08b2f04868).
- **Kit:** sb-1b/, guide step-sb-1b.md sha256 18afc03e79f13e700af1f4e5ffb6de92cc53a76562b505560c5d03c83f17e340; paste-chatA.txt sha256 7a54acb385ed2caf4ef357ec28ac32503990fc668a2a862a726ad628fe59da2b.
- **Base:** 1b798218acfa7abae6532481d38c87c2a3636a3e.

## Verdicts

- **Kit: NEEDS REWORK** (1 must-fix, M1)
- **Docs: OK TO SEND**, unchanged (sb-1b-docs/, plan v3 and checklist as reviewed in v1)

QA elevated v1's non-blocking note 3 to a must-fix. TileEngine is phone-first, and reference pictures will mostly be phone photos. Red Magic 9 Pro 50 MP mode takes about 8160×6144, and S21 Ultra 108 MP mode takes about 12000×9000. Mobile performance is build law.

A fresh anonymous clone at the base had the kit diff re-applied. git write-tree = 784600f08976b8f91a50bf32a42f9a321ff9c81a, the same trial tree as v1. Step size is 324 changed lines (+313 -11), leaving 76 lines up to the 400 cap.

## M1 (must-fix): reference decode must handle large phone photos

**Cause:** tools/maker/sketchbook-roll.ts:38-58, decodeImageFile, decodes the file at full resolution and allocates a canvas of bmp.width × bmp.height, copies the pixels with getImageData, and copies them again into a Uint8Array. tools/maker/sketchbook-roll.ts:34-36 passes those full-size pixels to downscaleRef and extractRefPalette. Any side over sourceMaxSide 4096 (src/art/ref-palette.ts:9, 58) yields an empty thumbnail and no ramps, and tools/maker/sketchbook.ts:150-152 still stores that result without a notice.

### Repro

1. Clone the repo, check out 1b798218acfa7abae6532481d38c87c2a3636a3e, apply the Reference diff from step-sb-1b.md, and run npm ci.
2. Build the Maker with build(out, "0".repeat(40), root, true) from tools/maker/build.ts and serve the output over a local static server.
3. Make four JPEG test images (quality 80), each split into four equal quadrants: top-left (200, 40, 40), top-right (40, 170, 60), bottom-left (40, 60, 200), bottom-right (230, 200, 40). Sizes: 4000×3000 (12 MP), 4096×4096, 8160×6144 (50 MP), 12000×9000 (108 MP).
4. For each image, open a fresh headless Chrome 157 context at 390×844, DPR 3, with touch. Create a demo project, then More → Bake Sketchbook.
5. Set the image on input[data-sb-ref] (the Change control in the reference row). Measure from the change event until the reference row shows the new file name or a notice.
6. Read .sb-ref-sub and .sb-note, and count non-transparent pixels in canvas[data-sb-ref-cv="1"]. Record the dimensions of each createImageBitmap result, canvas and getImageData call.

### Measurements

| Image | Load time | Label shown | Notice | Thumbnail non-transparent pixels | Decode canvas (w×h×4 proxy) | performance.memory usedJSHeapSize when shown | CDP peak backingStorageSize sampled |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: |
| 4000×3000 JPEG (12 MP) | 1663 ms | 6 ramps | none | 1452 | 4000×3000 = 48,000,000 bytes | 101.5 MiB | 94.9 MiB |
| 4096×4096 JPEG | 1991 ms | 6 ramps | none | 1936 | 4096×4096 = 67,108,864 bytes | 138.9 MiB | 131.3 MiB |
| 8160×6144 JPEG (50 MP) | 859 ms | **0 ramps** | **none** | **0** | 8160×6144 = 200,540,160 bytes | 392.8 MiB | 385.7 MiB |
| 12000×9000 JPEG (108 MP) | 2465 ms | **0 ramps** | **none** | **0** | 12000×9000 = 432,000,000 bytes | 834.4 MiB | 827.2 MiB |

- In every run the ImageBitmap, the decode canvas and the getImageData buffer were all full resolution. decodeImageFile then makes a further copy of the pixel buffer. Each row's decode-canvas figure is one buffer only.
- CDP Runtime.getHeapUsage usedSize stayed small (before 5.7 MiB; sampled peaks 6.6, 7.6, 7.1 and 7.2 MiB), because the pixel arrays are counted as backing storage. The backing-storage samples are the memory figures above; neither is a total for native bitmap and canvas memory.
- Oversized pictures finish faster than smaller supported ones only because downscaleRef and extractRefPalette skip them. They still allocate and read the full-size pixels.
- No page errors or crashes occurred in desktop headless Chrome. This was not run on a phone.
- The v1 timing also reproduced: the same solid-colour 4096×4096 PNG as v1 took 10141 ms and showed "1 ramp", with no notice. Load time varies with image content. The v1 run on that PNG measured 10329 ms.

### Required fix

Keep the fix in tools/maker, with no src/ edits, and keep the step size at or under 400 counted lines (350 target).

- (a) A picture over 4096 px per side must either load at a bounded size or show a clear notice. It must never silently show "0 ramps" with an empty thumbnail.
- (b) Decode must not allocate a full-resolution canvas above the downscale budget. Bound the size at decode time, for example with the createImageBitmap resize options, capping the long side at most at 4096 or at the downscaleRef input budget, or with a bounded draw.
- (c) Add a test for a picture over 4096 px, and record the 12 MP (4000×3000) load time in the hand-back.

### Feasibility (throwaway local probe, headless Chrome 157; not added to the kit)

createImageBitmap(file, { resizeWidth, resizeHeight, resizeQuality: "high" }) is available and honours the requested size.

| Image | Resized bitmap at long side 1024 | Decode + read time | Resized bitmap at long side 128 | Decode + read time | 128-side RGBA bytes | extractRefPalette on the 128-side pixels |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| 4000×3000 | 1024×768 | 69 ms | 128×96 | 49 ms | 49,152 | 6 ramps |
| 4096×4096 | 1024×1024 | 91 ms | 128×128 | 68 ms | 65,536 | 6 ramps |
| 8160×6144 | 1024×771 | 234 ms | 128×96 | 196 ms | 49,152 | 6 ramps |
| 12000×9000 | 1024×768 | 584 ms | 128×96 | 479 ms | 49,152 | 6 ramps |

- All four resized quadrants kept their colours.
- A bounded step-down draw also works: the 12000×9000 image was loaded into an image element and drawn to 1024×768, then 512×384, 256×192 and 128×96 canvases in 532 ms. No full-resolution canvas was created for the draw.
- A parser reading the first 65,536 bytes of the 12000×9000 JPEG found its original dimensions, so the aspect-preserving target size can be computed before decoding.
- These feasibility times cover decoding and pixel reads only, not the Maker's UI update.
- downscaleRef already reduces references to at most maxSide 128 (src/art/ref-palette.ts:9), so a small bounded input is enough. The builder chooses the exact budget within the M1 constraints. Verify the chosen path on the target Android WebView if the old-browser fallback matters.

## Should-fix in the same rework (not blocking on its own)

1. **Hidden file input:** give input[data-sb-ref] an accessible name, or take it out of the tab order. It is hidden with display: none (tools/maker/app.css:367), has no aria-label, and showed no visible focus when reached. The visible Change label is not itself focusable.
2. **Keep Tab focus inside the dialog.** This is pre-existing: SB-1a and SB-1a2 already let focus escape. The same test was run at 390×844 DPR 3 on the merged versions.

| Build | From last thumb-bar button: Tab, Tab, Tab, Tab | From back button: Shift+Tab, Shift+Tab, Shift+Tab |
| --- | --- | --- |
| SB-1a (23c4da5a) | sb:bake → BODY (outside) → m:switch (outside) → s:cell:0,0 (outside) → s:cell:1,0 (outside) | sb:close → s:tool:more (outside) → s:tool:events (outside) → s:tool:erase (outside) |
| SB-1a2 (0375478d) | same as SB-1a | same as SB-1a |
| Base main (1b798218) | same as SB-1a | same as SB-1a |
| SB-1b kit | sb:roll → BODY (outside) → m:switch (outside) → s:cell:0,0 (outside) → s:cell:1,0 (outside) | same as SB-1a |

The Sketchbook dialog is declared role="dialog" aria-modal="true" at tools/maker/studio.ts:35.

## Non-blocking notes for UX, via EA

1. The placeholder "Drop a picture to extract ramps" (tools/maker/sketchbook-roll.ts:77) has no drop handler: in v1, dropping a PNG on the reference row left "No reference". UX v2 describes a "Drop-in reference" (docs/maker/bake-sketchbook-1c4-ux-v2.md:55) and says drop any reference picture into the Sketchbook (line 166). The exact placeholder sentence was not found in UX v2. UX should either add drop support in a later slice or change the copy to point to Change.
2. At 360×800, at both DPR 3 and DPR 1, that same placeholder is cut by an ellipsis to "Drop a picture to extract ra…" (tools/maker/app.css:365).
3. stone-lantern@1 slot 4 (zero-based slot 3) is marked keeper true while its reasons are ["paletteCount"] (v1 probe). The card shows ✓ and the aria-label "Variant 4, keeper", and does not show the reason. UX should decide whether a keeper with a reason should show that reason.

## Accept ruling (carried over unchanged from v1)

**Ruling on the accept question:** no fix is needed. EA asked whether the reference file input's `accept` must change, saying the kit uses `accept="image/*"`. That is not what the locked kit contains. The applied input is `accept="image/png,image/jpeg,image/webp"` (tools/maker/sketchbook-roll.ts:78), which is the same string as `tools/maker/art.ts` line 73. Guide line 71 (SB-1b-R3) quotes exactly that markup and says it "matches `tools/maker/art.ts`". The ruling text is true as written, and the accept attribute already matches art.ts. Neither needs to change. The string `image/*` appears nowhere in the kit or the docs.

## Other v1 results

All other v1 results remain as recorded in the v1 review: green 1770/0, both tsc exit 0, depcruise 0 violations, pins 7/7, goldens matching, focused tests 35/35, three b2s smokes 37 ok, f4b1 14 ok, and the visual check at all three viewports. These were not all rerun for v2. This is the one allowed rework round; QA will re-review the reworked kit.
