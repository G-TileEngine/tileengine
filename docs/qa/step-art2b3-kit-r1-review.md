# QA review: ART2b3 kit r1 (step-art2b3-wolf)

Verdict: **OK TO SEND.** No must-fixes.

Base `051459a2` (tree `2a2837fb`). This is merge `3a136964` plus the docs-only ART2b2 record, README row 51, the QA r1 review and the QA record review; the diff against `3a136964` is those 4 docs files only. Trial tree `04205132`. `git am` of the patch (sha256 `afba4c87…6a02`) on `051459a2` gives that tree (the commit sha differs). Guide sha256 `71160927…f4d0`, 254 lines. Kit SHA256SUMS `2077a16f…cd7e`. Paste sha256 `86d6ecb0…c5baf`. PUSH-LIST sha256 `0ecce171…c0f2`, 9 paths. origin/main was still `051459a2` at this review.

## What I checked

- The numstat matches the Size table. Counted **205** of 400 (`+184 −21`). Caps: body 27/30, folk 12/12, quad 37/45, wolf 10/14, pack 3/4, art2b2-folk test 4/4, wolf test 112/112. `pack-manifest.json` is uncounted (`65/1`). The PNG counts 0. `git diff --name-status` is exactly the 9 Files-list paths. Nothing in `src/` changes. `src` names none of the bake.
- green **1264/0** (floor 1264). `tsc -p tools/tsconfig.json` shows only the 3 base errors. `grep -rnI '??' tools/art-bake` is still 8. No empty catch, `Math.random`, `Date`, `performance` or `getRandomValues` in the new lines. `recipes/wolf.ts` has no colour literal and no `palette.json`.
- Kit SHA256SUMS 7/7. Box SHA256SUMS all pass. Both shipped tests are verbatim (`art2b3-wolf.test.ts` `7754d5e1…`, 8 tests, 112 lines; `art2b2-folk.test.ts` `8f10d21e…`). The art2b2-folk diff is exactly the guide's 2 ruled lines. `art2-pack.test.ts` is unchanged (`8d420780`).
- `node tools/art-bake/pack.ts` prints the 10 pinned lines (wolf `a36b5b5d…` 108×48) and leaves git clean. The 9 earlier pack PNG blobs equal the base (A3a). File sha256s and RGBA shas match the Ruling 9 table, including new `wolf-32.png` `d31101b5…` / `a36b5b5d…`. Manifest `script.sha256` is pack.ts `1ba32dc5…`. The first 9 assets are byte-equal; the Wolf row is appended. Bake at 32/48 prints 26 lines, hash `7ae71cfa` (unchanged). `SK`, `SCALE`, `CELL` and `VIEWS` are unchanged.
- Ref: `ref-art2b3.py` reproduces `ref-art2b3.json` and both expected PNGs by pixels. Pack wolf pixels equal the ref. Silhouettes RGBA `22a49dce…` matches the shipped pin. The ref's folk sheet shas equal the 5 committed unit RGBA shas.
- Plants: ART2b3 **35/35**. ART2b2 70, ART2b1 38, ART2a 34 (A10 and A25 dropped, as ruled), ART1e 40, ART1d3 32, ART1d2 30, ART1d1 31, ART1c2 24, ART1c1 34, ART1b1 38, ART1b2 18, F2b 25. Tree clean after each. The plant script's B5 and B6 anchors each appear once in `body.ts`.
- Pixel smoke on the wolf sheet: 8 colours, alpha only 0 or 255, 3 distinct views. Front and back bbox 12×26 (238 opaque); side 31×26 (364 opaque). Paws at y 1.44 and 1.50. Silhouette diff versus each humanoid is at least 350 px in every view (test pin 200).
- Wolf row: clips `idle-down` / `idle-up` / `idle-right` at frames 0/1/2, 150 ms; `noMirror` false; `from` `"new (UX)"`; shared shadow; `recipe: "body"`. `from` and `shadow` stay on the manifest row. `Unit.rig` is required. Joint throws name the garment row or `unit "<name>"` at the head marks. Notch `!== 0` is unchanged and now pinned (plant B6, shipped test).
- Plan `d1c275c7` (sha256 `a9267d26…`) L80, L88, L157, L159, L162, L176 match the guide. ART2b2 guide `d4eb267e`. project-format §6.3 L885–887 matches. The idle gate stays after this step. Walks stay ART2b4.

## Notes (not blocking, no edit required)

1. **Plant-anchor quotes.** Guide L190's last two `body.ts` quotes are not the plant strings. B5 is quoted with a trailing space after the closing backtick; the code has `jointAt(j, "head", \`unit "${u.name}"\`)` with no space there. B6 is quoted as two spaces before `&& s.notch !== 0 &&` plus a trailing space; the code and plant B6 have one space before and none after. The kit plants still match once each (35/35). Fix the two quotes before the push.
2. The kit's `ref/expected/wolf-32.png` is not byte-identical to the committed pack PNG (PNG encoding). Pixels are equal, which is what the guide requires.
3. Carried, not from this step: on the base, ART1a's plant P11 and F1's plant script already fail the same way. The back/side pair-check and no-copied-rows plants wait, as the guide says.
4. Look, size and the shared shadow are for UX and the CEO's idle eye pass, not this review. Open questions 1–3 stay open.
