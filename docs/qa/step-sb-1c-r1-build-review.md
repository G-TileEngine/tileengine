# Step SB-1c r1 Build Review — ChatA handback, Debug tab additions

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/sb-1c-r1-chatA
- **Tip:** 7f22978d538f367613242f25b06eb3afc6abca44 (tree ba48d7a3c33eb7d59c23bb60402357865144cab6)
- **Code head:** 24f4386f925fa2cf593ed1843eb0732dff86f0f8 (tree 054ceabfe4b094f9b5110ad404b1a50fa90129d7)
- **Base:** origin/main c7c953afee6c42b77045a8c704b1d4610c2d6f49, parent 87aedc806d0753c733e828d4f8d5e3ec6cb26e88
- **Kit review:** step-sb-1c-v3-kit-review.md, sha256 0a43f17e2ad066573683493573b64e1bfa19b0a9f022575b9f5373cb393013ef

## Verdict

**OK TO OPEN PR & MERGE.** No must-fix.

The code diff is byte-identical to the passed v3 kit reference diff. Removing the two kit docs from the code-head tree gives the kit trial tree. Gates, smokes, heap and the three viewports pass when rerun on the code head. The handback matches the code, except the wording "CSS was not changed", which is non-blocking drift because app.css adds 29 lines.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| Remote refs | main c7c953afee6c42b77045a8c704b1d4610c2d6f49; gh-pages d1ba6d570ada9bb02cd916067ec0ef78e9d243c7; branch tip 7f22978d538f367613242f25b06eb3afc6abca44 |
| Kit commit | c7c953af is "docs(maker): SB-1c v3 kit guide and QA kit review". Against 87aedc80 it adds only docs/maker/steps/step-sb-1c.md (sha256 8fe546f1c24a74f10760b1d0db7675530074d710ff37fdbcc71e26fd39b947fc) and docs/qa/step-sb-1c-v3-kit-review.md (sha256 0a43f17e2ad066573683493573b64e1bfa19b0a9f022575b9f5373cb393013ef). Both match the reviewed copies |
| Commits | Exactly 2 on main: code commit 24f4386f on c7c953af, then handback commit 7f22978d. Tip tree ba48d7a3…, code tree 054ceabf… |
| Fast-forward | merge-base of main and the tip is c7c953af, and main is an ancestor of the tip |
| Reference diff | c8b75a71d0cca2f6b6641831cb1ed6d9c542d6b710ee7e77ede5658d8e3158a3 applied on c7c953af writes tree **054ceabfe4b094f9b5110ad404b1a50fa90129d7** |
| Trial tree | Removing the 2 kit docs from that tree gives **b72a514a744fa9b2e3884279b773436f5850ded8** |
| Product diff | The code-head diff against c7c953af is byte-identical to the v3 reference diff (cmp). 9 files, all mode 100644. Blobs match the guide Files table and the handback |
| Tip scope | The tip adds only 24 files under handback/step-sb-1c/r1/: 21 PNGs, HANDBACK.md, changed-files.txt and stat.txt. All mode 100644. No product file differs between the code head and the tip |
| Size | step-size.sh against c7c953af on the clean code tree and on the tip: **400 changed lines (+369 −31)** |
| FLOOR | 1806 |
| 7 pins | 7/7 unchanged on main, the code head and the tip: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Symlinks | The only symlink in the tip tree is the pre-existing tools/maker/catalogue.json |
| Box paths | Handback text files pass tools/checks/box-paths.ts, including copies under text names. A raw grep of HANDBACK.md, changed-files.txt and stat.txt finds no box path. The 21 PNGs contain no box-path string. The product diff has no box path |

## 2. Gates rerun on the code head

Fresh anonymous clone, npm ci, then:

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0, **1806 pass / 0 fail**, check:floor OK (pass 1806, floor 1806) |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, no dependency violations (**433 modules, 1457 dependencies**) |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint | exit 0 |
| check-law | exit 0, check:law OK (src) |
| check:state | exit 0, check:state OK (src) |
| check:diff | exit 0, findings 0 (base c7c953af) |
| focused, 8 sketchbook test files | exit 0, **49 pass / 0 fail** |
| maker build | exit 0 |
| b2s smoke | exit 0, **37 ok**, 0 FAIL. Check 11 at 390 and at 360: 2D canvas resizes 0 |
| f4b1 smoke | exit 0, **14 ok**, 0 FAIL |

Builder claims green 1806/1806, depcruise 433 modules / 1457 deps, and targeted 49/49 match this rerun.

## 3. Done means and UX rulings

The product bytes are the passed kit, so the Done means line and the UX rulings are the same code the kit review passed. Rechecked live on the code head:

| Item | Result |
| --- | --- |
| Chip row Op-ID, Marks, Normals | Present. Headers name the view: Marks · 19×27, Normals · 19×27, Op-ID · 19×27 |
| Op-ID tap | Note "Step 1 · crate" |
| Normals | Display-only normal map |
| Art Health | Open by default. Enter then Space left focus on sb:dbg:health |
| Macros | Closed by default. Show M5 opens 8 rows, M9 absent |
| Copy fallback | Read-only textarea, first line "{", contains recipe-lint, label checks.json |
| paletteLock pill | span, "✓ Palette lock", class sb-pill ok, with no reference loaded |
| One primary | Copy checks.json is the one primary on the Debug sheet |

## 4. UI at three viewports

Headless Chrome on the built Maker from the code head. Moss Crate, Debug tab.

| Viewport | Overflow | Targets under 44×44 | Back button | Idle rAF / intervals | Op-ID note | First Art Health check after Op-ID tap |
| --- | --- | --- | --- | --- | --- | --- |
| 390×844 DPR 3 | 0 | 0 | 48×44 | 0 / 0 | "Step 1 · crate", ? hidden | Fill ratio, y 572–644, fully visible |
| 360×800 DPR 3 | 0 | 0 | 48×44 | 0 / 0 | ? is 44×44, aria-expanded false then true, focus stays on sb:dbg:note | Fill ratio, y 598–686, fully visible |
| 360×800 DPR 1 | 0 | 0 | 48×44 | 0 / 0 | same as 360 DPR 3 | Fill ratio, y 598–686, fully visible |

0 page errors. 0 disabled buttons. Copy bar is 179×52 at 390 and 164×52 at 360, labels on one line in this browser.

The builder reports the back button as 45.41×44. This browser measures 48×44, the same as the kit review. Both are at least 44. The difference is the known DejaVu fallback, not a defect.

Own screenshots match the kit PNGs pixel for pixel for default, Op-ID, Macros and fallback at 390 DPR 3 and 360 DPR 3 (0 differing pixels). The Palette shots differ from the kit PNGs only by the leftover copy toast in the kit PNG, as in the kit review.

## 5. Handback PNGs

All 21 handback PNGs were viewed and decoded. Sizes are 1170×2532 for 390 DPR 3, 1080×2400 for 360 DPR 3, and 360×800 for 360 DPR 1. Each set shows default Debug, Op-ID, Marks, Normals, Macros, the inline checks.json fallback, and the Palette pill.

They show the same states as the kit: Silhouette default with Art Health open, Op-ID note "Step 1 · crate" with ? at 360, Marks overlay, Normals display-only, M5 marked, read-only recipe-lint fallback, and the display-only "✓ Palette lock" pill.

They are not pixel-identical to the kit PNGs or to this review's screenshots. Differing pixels are large, for example 270044 on 390 default and 224823 on 360 DPR 3 default. The visible cause is font: text wraps more, the Fill ratio row is taller, and at 360 the copy-bar labels wrap onto two lines ("Copy" / "checks.json"). The buttons stay 52 px tall in the builder's own measurement and the labels stay readable. This matches the handback's note that the back-button width and the taller Fill ratio row differ from the kit's browser. Not a product difference: the product blobs are the kit blobs.

## 6. Heap (Law 13)

CDP JSHeapUsedSize after three forced collections, 390×844 DPR 3, same cycle pattern as the kit review. Base is c7c953af, whose product files are the 87aedc80 product files. Trial is the code head.

| Round | Base MiB | Code head MiB | Base nodes / listeners / canvases | Code head nodes / listeners / canvases |
| --- | --- | --- | --- | --- |
| 0 | 6.372 | 7.153 | 554 / 45 / 1 | 695 / 45 / 1 |
| 5 | 6.582 | 7.625 | 554 / 45 / 1 | 695 / 45 / 1 |
| 8 | 6.643 | 7.707 | 554 / 45 / 1 | 695 / 45 / 1 |
| 9 | 6.644 | 7.710 | 554 / 45 / 1 | 695 / 45 / 1 |
| 10 | 6.658 | 7.727 | 554 / 45 / 1 | 695 / 45 / 1 |
| closed | 6.634 | 7.631 | 504 / 45 / 0 | 643 / 45 / 0 |

The code head grows 7.153 → 7.727 MiB and flattens at the end, the same shape as the kit review (7.153 → 7.728). Nodes stay 695, listeners 45, canvases 1. The higher baseline is the added Debug content. No heap fix is needed.

The handback's own heap path is lighter and reports CDP used near 7.27 → 7.45. It says that path is not the kit review's table. That is consistent with a lighter toggle set, and this rerun matches the kit review.

## 7. Handback drift

- HANDBACK.md says "CSS was not changed" on the back-button line, the 4 px Foot-gap line, and the taller Fill ratio line. tools/maker/app.css adds 29 lines in this step, and the handback's own stat.txt lists those 29 lines. The sentence is explaining that the builder did not change CSS to chase a font difference, but it reads as if the step did not touch CSS. Non-blocking wording drift. The code is the kit.
- Head, tree, base, guide sha, FLOOR, step-size, pins and file blobs in the handback match the repository.
- changed-files.txt and stat.txt match the 9-file diff.

## Repro

1. Check out c7c953af, apply the v3 reference diff, and compare the written tree to 054ceabfe4b094f9b5110ad404b1a50fa90129d7. Remove the two kit docs and compare to b72a514a744fa9b2e3884279b773436f5850ded8.
2. cmp the code-head diff against c7c953af with the v3 reference diff.
3. On a clean code tree, bash scripts/step-size.sh c7c953af.
4. npm ci, npm run green, depcruise src tools, both tsc commands, lint, check-law, check-state, check-diff, the focused 8 test files, then b2s and f4b1.
5. git diff --name-only 24f4386f 7f22978d and confirm every path is under handback/step-sb-1c/r1/.
6. Build the Maker and measure the three viewports, idle animation frames, the ? button and the back button.
7. Decode the 21 handback PNGs and compare them with the kit PNGs.
