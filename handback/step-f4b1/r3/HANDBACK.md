# Hand-back step-f4b1 r3
Step file: docs/maker/steps/step-f4b1.md (r2, sha256 a776f217fdc8e2791aefb0751c2272593b64176bd93aa9cd117ac458b8705c67). Read from main. Not edited. F4b0's guide docs/maker/steps/step-f4b0.md was read for why the warm frame broke and for the r3 order. Not edited.
Base commit: 67dc8c8e4e95d98dbe040c858470aa824a0d3f82 (the F4b0 merge, tree 6188309984159c1f431bc51af5c3b77154abadae)     Code head: 569bec6166ca18c4a7592c6544426efd5bf21b85 (the replayed b25ec2d)     Code tree: 8a43afa778bb20c67968d30ae4b1de936969f4f7     Branch: step/step-f4b1-r3-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The code head above is the replayed r2 code commit. The replayed r2 hand-back sits on it: a7eb81926204df7dad8759b28256f47ac740f1c5, tree 0cb9a6d420aad0fb3fadd984b7089d7f8ccd4dc0. This hand-back commit is the branch tip and cannot store its own sha. Check: `git rev-parse HEAD^` is a7eb81926204df7dad8759b28256f47ac740f1c5, and `git rev-parse HEAD^^` is the code head.

## Replayed commits
PR #161's four commits, in order, onto the F4b0 merge. Both hand-back commits are kept.
02a49b690d7f0e30e9df7c463c8d90a93f7b4312 feat(play): step F4b1 r1 placed objects, live footprints and the per-chunk cast layer (replay of 1690501594d628d2f461932c93ca4ce97c58423a)
6860e0c65122aac9212c0235e2ca873ee83c2d89 docs(handback): step F4b1 r1 (replay of 361023456c138c306810a47cd025f00e7d5438b9)
569bec6166ca18c4a7592c6544426efd5bf21b85 fix(trial): step F4b1 r2 the trial page opens the demo project Test opens (replay of b25ec2de1a8aafa6e817f178bf2bb6e8d5bbf9d0)
a7eb81926204df7dad8759b28256f47ac740f1c5 docs(handback): step F4b1 r2 (replay of faea7c6cdde67ea9c403a92633799368157da667)

tests/FLOOR conflicted on the r1 code commit and again on the r2 code commit. Both times it was set to 1368. Nothing else conflicted. The r2 hand-back tree is the EA trial tree 474883720c592da6af4db151dc3b721efe6fdca7 plus the 9 docs, kit and hand-back files main gained between 4820c014 and this base. No code differs.

## Changed files
Same as changed-files.txt. Diff is the F4b0 merge to the code head, hand-back folders excluded. 23 files. No file was edited by hand.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1368
ℹ suites 0
ℹ pass 1368
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1368, floor 1368)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (186 modules, 526 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base 67dc8c8e)
tests/FLOOR is 1368.

## Step size
`sh scripts/step-size.sh 67dc8c8e4e95d98dbe040c858470aa824a0d3f82` on the clean tree: step-size: 395 changed lines (+367 -28) against 67dc8c8e: 150-400: normal

## Smoke
Served smoke, built by tools/f3c-b-trial/build.ts from this head. trial.json names project data/templates/demo.tileproj. Exit 0, SERVED SMOKE PASS. Lines 3 and 4:
ok   3 object assets known to the scene @390: 3 of 3
ok   4 cast chunk draws @390: 12
ok   3 object assets known to the scene @360: 3 of 3
ok   4 cast chunk draws @360: 18
The smoke's gate is more than 0 chunk draws. This run counted 12 and 18. The EA trial record's 10 and 17 is the same timing spread as r2, not a code change.

readback.mjs, built the same way. Both exit 0, READBACK SMOKE PASS.
SLOW 200: getImageData calls: 0 in frames, 9 outside frames (334 frames)
ok   1 setup reached the first graded frame
ok   2 no read-back in any frame: 0
ok   3 quiet: ok
READBACK SMOKE PASS
SLOW 0: getImageData calls: 0 in frames, 9 outside frames (123 frames)
ok   1 setup reached the first graded frame
ok   2 no read-back in any frame: 0
ok   3 quiet: ok
READBACK SMOKE PASS

The Test pictures below come from the F4b1 kit smoke, which printed SMOKE PASS at 390 and 360. That log is not copied here.

## Shots
Made again at this head, in this folder:
- 390-served.png and 360-served.png: the built trial page with ?hold=1, at 390×844 and 360×800. Both oaks, the house and the ground-band cast shadows are on the page.
- 390-test.png: Test of the fresh demo at 390×844 (1170×2532 device px).
- 360-test.png: the same at 360×800 (1080×2400 device px).
- crop-cols2-5-rows4-7-x4.png: columns 2 through 5 and rows 4 through 7 of the 390 Test shot, nearest-neighbour at 4×. The oak at column 5 stands beside the red house. Its shadow is on the ground at the house's base and does not darken the walls. A unit stands beside that cast shadow.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with only the three known lines: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) and (194,266) TS7053.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 starts cb9e37b4 (cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f). No new dependency.

## Helpers & self-review
- Helper 1: a read-only review of the rebase. It checked the tree, the four commits and their author, that the diff against the EA trial tree is only the 9 added files, that F4b0's alpha option and the demo-project trial build both survived, the pins, and the step-size line. Result: PASS. It changed nothing.
- Self-review: the four commits replayed and only tests/FLOOR resolved, to 1368: done. Tree 0cb9a6d420aad0fb3fadd984b7089d7f8ccd4dc0 equals the named tree: done. Green 1368/0, floor 1368, check:diff 0, check:law OK, eslint clean, tools tsc the three known lines: done. Step size 395 (+367 −28): done. Served smoke SERVED SMOKE PASS, 3 of 3, chunk draws above 0 at both widths, both served shots: done. readback PASS at SLOW 200 and SLOW 0, 0 in frames and 9 outside at each: done. Pins: done. The r2 pictures made again: done. No hand edit in src, tools, tests, fixtures, data, docs or a kit folder: done. QA checklist: G1 the shipped tests are the replayed blobs, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface, done; G5 do-not-touch paths were not hand-edited, done; G6 no file outside the replay, done; G7 395 lines, done; G8 check:law and check:state OK, done; G9 no new default, done; G10 each line above, done.

## Decisions & deviations
No code change and no new default. The only resolution was tests/FLOOR = 1368 on both conflicts, which is the paste, not a choice. F4b0's named defaults stay: `read = false` at tools/play-stage/page.ts:71, and `alpha` absent means the old sheet read (src/runtime/host/raf-driver.ts:27 and the `o.pixels?.(id) ?? o.alpha?.(id)` line at raf-driver.ts:92). The page still passes `alpha: (id) => alphas.get(id)` at page.ts:61 and asks for a read with `!pic.tiles` at page.ts:87. F4b1's named defaults stay, including `DEMO` = `data/templates/demo.tileproj` in tools/f3c-b-trial/build.ts. tools/play-stage/page.ts and src/runtime/host/raf-driver.ts were not in the replayed patches; the auto-merge of tests/runtime/render/sun-driver.test.ts was not a conflict.
Law 13 is unchanged: the page's alpha map is one entry per unit or object picture, and the cast layer is still one raster per chunk, replaced whole when the objects or the assets change.
origin/main had two docs-only files after the named base (a post-merge check and a paste check). This branch is onto 67dc8c8e, as specified, so those two files are not in it. Not published. Chief Of Staff publishes f4b/ only after a fresh typed CEO OK.

## Next step
Phone rows on the published f4b/ page. Not started.
