# Step F5 kit review: "Abilities and effects you can see" (QA & Build Guard)

Kit: share folder f5 (guide step-f5.md r1, paste step-f5-r1-paste.md, PUSH-LIST.txt, VERIFY.md, QA-NOTE-f5.md, f5-trial.patch, numstat-f5.tsv, kit/step-f5 tap-path.mjs, plants-f5.py and SHA256SUMS, tools/verify-f5.sh, verify-out/). Base: main e7c3f3a7 (F4b2b merged, PR #165). Current origin/main: 841030ac.
All checks were rerun by QA on fresh worktrees of a fresh anonymous clone. EA's verify-f5.sh was not run, no kit file was edited, nothing was pushed and no one was messaged.

## Verdict: OK TO SEND

Every EA claim reproduces on the fresh clone, apart from one wording slip in VERIFY.md (note 1). The extra build-law, loop-life, touch and mobile probes found no bug. Four small notes below are not blocking.

## Kit integrity

- Root SHA256SUMS is d5a66606af4495c027a60c1e5ff5546ebcd91f1c58994c0c2ad5bc0a8ee1dd44, and all 25 entries are OK. kit/step-f5/SHA256SUMS is 2dac965229efa5aaf7c408c8624613bbcc59f3b63eaf627279dbdce0cfb88eec, and both entries are OK. Both were rechecked at the end of the review and are unchanged.
- Modes: 5 dirs, all 755; 26 files, all 444; no symlinks.
- Box paths: a scan for "/workspace", "/tmp/" and "/home/" over the kit finds 0 hits.
- Guide step-f5.md: sha256 32606375dae97bfed90d6e5bd1df682382a1cc9b4b429a84ab357aad604b9334, 733 lines, both as the paste says. Paste: sha256 670171cb..., 12 lines.
- The paste is for a ChatA builder only, no A/B. Its L1-2 are byte-equal to the F4b2b r2 paste L1-2.
- The guide has an explicit "Done means:" line (L12) that covers the cards, Added, swatches, the preview, reduced motion, one preview at most and its stops, "Used by"/"Use it on…" with Undo, green 1383/FLOOR 1383, 343 lines, the plants, the pins and b2s 37.
- This kit has no separate scope card or roadmap file. The push list names only 4 files, so none is missing from it. The guide's read-only pointers check out on the base: roadmap L124 is the F5 row, style-spec §7 has the compact ability card, the effect preview and the eyebrow rule, and plan L54/L85/L254/L393 name F5.

## Apply, size and blobs

- The guide's embedded diff is byte-equal to git's diff of the trial. f5-trial.patch (sha256 050d1a50...) is a format-patch whose body is the same diff; the range-diff is equal.
- Applied on e7c3f3a7, the tree is 616f54993be5b65c02d3217a0c8d96b630e187c0, EA's trial tree.
- All 18 before and after blobs match the guide's Files table, and the numstat matches numstat-f5.tsv: 18 files, +321 -22.
- Step size: "step-size: 343 changed lines (+321 -22)" against e7c3f3a7, against a simulated kit commit on e7c3f3a7, and against a simulated kit commit on 841030ac. All are under the 400 cap.
- origin/main is 841030ac, one commit after e7c3f3a7. It changes only docs/qa/step-f4b2b-postmerge-check.md (added) and docs/rebuild/step-f4b2b.md (modified), so it is docs-only. It has 0 paths in common with the PUSH-LIST (the guide and handoff/steps/tests/step-f5/). The guide diff applies cleanly on 841030ac, and the code blobs there equal the e7c3f3a7 trial.
- C-F5-1 (demo effect seed, owner EA, about 15-25 lines) is recorded in the guide's "## Carry" section (L39-40) and named in the PUSH-LIST row for the guide. The guide lands on main as docs/maker/steps/step-f5.md, so the carry is not only in the unpushed QA-NOTE-f5.md. The Must NOT section also bars the seed.

## Fresh-clone reruns (trial tree 616f5499)

| Check | Result |
|---|---|
| Base e7c3f3a7 green | 1378 pass / 0 fail, floor 1378, state OK, law OK, exit 0 |
| F5 green | 1383 pass / 0 fail, check:floor OK (pass 1383, floor 1383), check:state OK (src), check:law OK (src), check:diff findings: 0 (base e7c3f3a7), exit 0 |
| npx eslint --max-warnings 0 . | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | the 3 known lines only (effect-designer/page.ts 101; maker/home.ts 199 twice) |
| tests/FLOOR | 1378 -> 1383 |
| tap-path.mjs | 24 ok (8 rows each at 390x844, 360x800 and 390x844 reduced motion), SMOKE PASS, exit 0 |
| plants-f5.py (committed tree) | a-h each "valid TS yes" (eslint exit 0, tools tsc 3 lines, root tsc exit 0) and CAUGHT; restored: clean; PLANTS PASS |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; b2s SHA256SUMS cb9e37b4c6e661...; core-types.ts sha256 897d51db...; all unchanged |
| PNG / tree | no PNG changed; git status clean after every run |

- The plants were caught on behaviour. a, b, d and e fail F5 unit-test assertions. c fails smoke row 4 (0 swatches). f fails row 7 (rAF 36 with the canvas gone). g fails reduced-motion rows 2, 4 and 5 (loop keeps running). h fails row 2 because the preview canvas never appears, which is the missing feature, not a syntax crash.
- Environment note: the box root filesystem ran out of inodes during this review. The first green run failed 10 build tests with ENOSPC, which is not a code fault. The reruns were done on a worktree on a filesystem with free inodes, with TMPDIR there, and passed as in the table.
- Reduced motion: smoke row 2 shows drawn 2, colours 7, rafPer600ms 0. Row 5 shows a new still after hide/show, frames drawn 2, then 0. Row 4 prints drawn 12 (see note 1).

## Code checks

- Test's look: tools/play-stage/fx.ts changes one line, "const FX_SHEET" to "export const FX_SHEET". No other file under tools/play-stage is touched. The b2s smoke (37 ok) and the pins are unchanged, so no phone gate is reopened.
- Eyebrow pin 3 -> 6: legitimate, and not a silent weakening. The two tests still assert an exact count, and the F2a2 test still pins the exact .eyebrow CSS rule, which F5 does not change. The maker now has exactly 6 'class="eyebrow"': game-menu "Stages", hero "Last edited", home "All games", add-ability "Attack · N", and effects "Used by · N" and "Use it on…". The 3 new ones are the group headers that style-spec §7 asks for ("Eyebrow section header (F1): the § 2 eyebrow ... above each group in a sheet or page. A count goes after a middot"). The F2a2 test name is updated to say six.
- Build law, one clock: the F5 diff adds no setTimeout, setInterval or queueMicrotask. fx-strip.ts uses the engine clock (createClock) and the shared driver createDriver from src/runtime/host/raf-driver.ts, the one rAF module. Nothing in src/ changes for timing, and check:law OK (src) holds. check:law scans src only, as before. The maker already had a tool-side driver (the Effect Designer), so the preview follows that pattern and does not add a second engine loop.
- Build law, one preview: fx-preview.ts keeps a single "live" driver. Every paint() in home.ts calls stopPreview() first, then mounts only on the stage screen when a preview canvas was painted. Starting Test calls stopPreview(). Hidden calls stopPreview(), and shown remounts only on the stage. Reduced motion stops asking for frames after 2 draws, because the wrapper returns 0.

## Extra QA probes (headless Chrome, touch, fresh demo project, 390x844 and 360x800, normal and reduced motion)

The probes count requestAnimationFrame calls and the callbacks still pending, as a stand-in for live loops.

| Probe | Normal motion | Reduced motion |
|---|---|---|
| Idle maker | 0 rAF / 600 ms | 0 |
| Ability preview opened and closed 6 times | open: 1 canvas, about 24 rAF / 400 ms; closed: 0 canvases, 0 rAF, every time | open: 1 canvas, 0 rAF / 400 ms; closed: 0 / 0 |
| Added tapped, then the ability closed, 5 times, alternating the two Added cards | open: 1 canvas, 36 / 600 ms; closed: 0 / 0 | not repeated (same code path) |
| Ability Effect row: 8 rapid effect picks, then the same pick 4 times | always 1 canvas; afterwards 1 pending callback, 36 / 600 ms | always 1 canvas; afterwards 0 pending, 0 rAF |
| Effect page: 16 colour picks in a row (fire, water, frost, holy, venom, grass, rock, bloom, twice) | 1 canvas each time, about 36 / 600 ms after each | 1 canvas, exactly 2 draws per pick, 0 rAF afterwards |
| Effect page: 4 slider inputs, name typed, "Use it on…" (Used by 0 -> 1), Undo (back to 0) | 1 canvas, 36 / 600 ms throughout | 2 draws per repaint, then 0 |
| Page hidden, then shown (ability and effect page) | hidden: 0 pending, 0 rAF; shown: 1 loop again | hidden: 0; shown: a new still, then 0 |
| Test from the effect page, then "Back to maker" | in Test: 1 loop (Test's own), maker hidden; back: preview loops again | in Test: 1 loop (Test's own); back: 1 still, picture unchanged over 700 ms, 0 rAF |
| Back from the effect page, effects menu closed | 0 preview canvases, 0 rAF | 0 / 0 |
| Touch targets under 44 css px on the ability and effect pages | none | none |
| Horizontal overflow | scrollWidth = width (390 and 360) | same |
| Page errors | 0 | 0 |

- Cards: the goal card reads "Attack · 2" and is 72 px tall. The sheet eyebrow reads "Attack · 2", with "Looks: 10 built-in effects". Both cards are 84 px tall (at least 64), each with a 5x5 mini diagram, an Added pill, and a summary cut with "…" (scrollWidth > clientWidth, text-overflow ellipsis). This holds at 390 and 360.
- No leaked or concurrent preview loops were seen in any probe. At most one callback was pending outside Test, and Test's loop is the only one while Test runs.

## Notes (not blocking)

1. VERIFY.md says reduced-motion "rows 2, 4 and 5 show rafPer600ms: 0 with drawn: 2". Row 4 prints drawn: 12, in EA's own verify-out/tap-path.txt and in QA's rerun. Row 4 counts from before "New effect", and the later repaints (the Fire pick, "Use it on…") each add 2 draws. Row 4 also does not assert drawn === 2. The behaviour is right: rafPer600ms is 0, and each repaint draws exactly 2 (QA colour-switch probe). This is a wording slip only.
2. Changing the OS reduced-motion setting while a preview is open does nothing until the next repaint, because the setting is read when the preview mounts. Repro: open the effect page with reduced motion, switch the emulated setting to no preference, and the preview stays still. Pick a colour, and it starts looping (36 / 600 ms). The other way round, a looping preview stops after the next repaint. This is not in "Done means" and is harmless.
3. When Test starts from the effect page, the preview driver is disposed, but its canvas stays in the hidden maker DOM until the return repaint. No loop runs on it.
4. The maker has an older toast timer (window.clearTimeout in home.ts) that F5 does not touch. It is outside src/, so check:law does not see it.

## Summary for EA

OK TO SEND. The kit sums, modes, blobs, trial tree 616f5499 and size 343 (+321 -22) all reproduce on e7c3f3a7 and on docs-only 841030ac, which has no overlap with the push list. C-F5-1 is in the guide's Carry section, which lands on main. Base green is 1378/0 and F5 green is 1383/0 with FLOOR 1383. State, law and diff are OK, eslint is clean, and tools tsc shows the 3 known lines. Tap-path gives 24 ok, plants 8/8 valid TS and caught, b2s 37 ok, and the pins are unchanged. The fx.ts change is only the export, and the eyebrow pin 3 -> 6 matches the 6 eyebrow headers and style-spec §7. The preview reuses the shared rAF driver, and it is stopped on every paint, close, Back, leaving the stage, Test and hide, with no leaked loops under rapid switching or repeated open/close. Optional doc fix: VERIFY.md's "drawn: 2" for reduced-motion row 4 (it prints 12).

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-f5 && sha256sum -c SHA256SUMS); find modes; scan for box paths.
- Fresh anonymous clone: git ls-remote origin main; git diff --name-status e7c3f3a7 origin/main; extract the guide's diff block and git apply --index it on e7c3f3a7 and on 841030ac; compare the tree with 616f5499 and the blobs with the Files table.
- Make a simulated kit commit (guide plus kit/step-f5) on e7c3f3a7 and on 841030ac, apply the guide diff, then run sh scripts/step-size.sh against each base.
- npm ci; npm run green; npx eslint --max-warnings 0 .; node scripts/check-diff.ts e7c3f3a7; npx tsc -p tools/tsconfig.json --noEmit. Run tap-path.mjs, then plants-f5.py on the committed tree, then the b2s smoke, one after another. Check the pins and git status. If the root filesystem is out of inodes, use a worktree on a filesystem with free inodes, with TMPDIR there.
- Probes: build the maker, open a fresh demo project with touch at 390x844 and 360x800, with and without reduced motion, and count rAF calls and pending callbacks through the cases in the probe table.
