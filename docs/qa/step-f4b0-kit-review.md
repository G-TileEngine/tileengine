# Step F4b0 kit review (QA & Build Guard)

Kit: share folder f4b0 (guide step-f4b0.md, paste, PUSH-LIST, VERIFY, QA note, readback.mjs). Base: main 4820c014.
Also covered: the F4b1 r3 rebase of faea7c6c onto F4b0.
All checks were rerun by QA from fresh clones. EA's greens were not used and EA's verify scripts were not run.

## Verdict: PASS

There are no must-fixes. The kit can go to CoS for the docs-only push, and then to the builder.
The headless numbers below only stand in for a phone. The phone rerun after publish is still the proof for finding F1 (the 8 ms warm gate).

## Integrity

| Check | Result |
|---|---|
| Root SHA256SUMS | 8e084e81..., matches the claim; root and kit sums both verify |
| Claimed hashes | all match: guide 78f48032 (234 lines), paste 3d06a89a, PUSH-LIST 2151c761, VERIFY 833589f1, QA note 6b589168, readback.mjs 622ba923, kit SHA256SUMS 4f4daafe |
| Modes | folders 755, files 444 |
| Box paths in public docs | 0 hits in the guide, paste, PUSH-LIST, VERIFY, QA note and readback.mjs (readback uses tmpdir(), not a literal path) |
| Paste vs guide | match: same 4 files and blobs, the base rule, the Must NOT list, and readback NOT EXERCISED exit 3 on main+F4b0 |
| PUSH-LIST | docs-only commit on main 4820c014; b2s SUMS and body.ts unchanged |
| Guide citations vs main | alphaOf raf-driver L88-94, canvas2d frame() L113-117, sun-gl warm runs warm.prime() before drawArrays, trial.ts times only drawArrays: all correct |

## Part A: F4b0 applied to main 4820c014

| Check | Result |
|---|---|
| Apply | the patch applies cleanly; tree fbea3ea8 matches EA's (the commit differs only by date) |
| Blobs | raf-driver 2072ec16 -> 0a008e18, page.ts 0c8a51cd -> 2b0972aa, sun-driver.test 35298c89 -> 0ea5bb79, FLOOR f9ec74ed -> 5a57e1b8; all match the Files table |
| green | 1361/1361, 0 failures; check:floor OK 1361; check:state OK; check:law OK; check:diff 0; exit 0 |
| tools tsc | the 3 known lines only |
| Counted lines | 46 (+34 -12), matches the claim |
| body.ts / b2s SUMS | 4977e22c unchanged / cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f unchanged |
| b2s smoke | 37 ok, SMOKE PASS, tree clean after |
| Unit plant (drop the alpha fallback in alphaOf) | the sun-driver test fails (exit 1) |
| readback on main+F4b0 page | 0 reads in frames, 0 outside (724 frames), NOT EXERCISED, exit 3, as the paste expects (no on-top sun pictures on that route) |

## Part B: F4b1 r3 (faea7c6c rebased onto F4b0)

| Check | Result |
|---|---|
| Rebase | the only conflicts are in FLOOR; F4b1 r3's FLOOR is set to 1368; tree 47488372 matches EA's |
| Files | every F4b1 file equals the faea7c6c blob except FLOOR and sun-driver.test.ts; that test differs from F4b0 only by F4b1's added r.driver.dispose() line |
| Counted lines | 395 (+367 -28) against F4b0, under the 400 limit |
| green | 1368, 0 failures; floor 1368; check:law OK; check:diff 0 |
| Build | 159 files |
| served.mjs | PASS at 390 and 360: 3 of 3 assets, cast 10 / 17, quiet |
| readback SLOW=200 (x2) | PASS: 0 in frames, 9 outside; warm 1.5 / 1.7 ms, first graded 2.0 / 2.8 ms |
| readback SLOW=0 (x2) | PASS: 0 in frames, 9 outside; warm 0.7 / 0.6 ms, first graded 1.2 / 1.1 ms |
| Plant P1: drop the alpha fallback in alphaOf | readback FAIL: 8 reads in the warm frame (4.3 ms) at SLOW=200; 8 in graded frame 71 at SLOW=0; exit 1 |
| Plant P2: drop the alpha option in page.ts | readback FAIL: 8 reads in the warm frame (4.1 ms) at SLOW=200; 8 in frame 71 at SLOW=0; exit 1 |
| Late pictures (PNG responses held 1.5 s / 4 s, 10 s tail) | PASS in all 3 runs (SLOW=0 at 1.5 s and 4 s, SLOW=200 at 4 s): 0 in frames, 9 outside |
| Full headless trial r3, 390 | all rows PASS, 0 errors; GL setup warm stage 1.8 ms frame, first graded 2.2 ms |
| Full headless trial r3, 360 | all rows PASS, 0 errors; warm stage 1.5 ms frame, first graded 3.7 ms |

The planted reads are the same 8 sheets seen on the live page (144x240 x5, 50x69, 46x64, 80x66).

For comparison, the live gh-pages f4b/ page (page commit faea7c6c) fails readback: 8 reads in the warm frame (2.6 ms) at SLOW=200, and 8 in graded frame 73 (4.3 ms) at SLOW=0. The r2 staged page also fails, with 8 reads in the warm frame. F4b0 removes exactly these reads.

## Build law

- One clock: no new rAF, timer or loop is added. The alpha read happens in the page's load callback, outside frames.
- Pipes: one optional driver option, alpha(id). Nothing touches src/core or the sim, and UNIT/TILE stay the only pipes.
- No copied chess trees. Own entry and pack are unchanged.
- No scope creep: 4 files, 46 lines. The b2s body and SUMS are untouched.
- Mobile performance: the change takes 8 whole-sheet reads out of the first frames. That is the cause of F1.

## Judgements asked for

- Alpha cache memory and lifetime: the Map holds one entry per unit/object picture and lives at match scope. It is never evicted during a match and is freed with the match or page. That is about 0.9 MB in the demo, which is fine. If the picture count grows a lot later, consider a cap. Not needed now.
- Late-loaded pictures: keep() sets the sheet and its alpha in the same synchronous callback. The driver only gets images through load(id), so any picture it can see already has its alpha. The in-frame fallback can't fire for read=true pictures. The delayed-PNG runs above confirm this: 0 reads in frames.
- Docs vs code: no drift found. Line numbers, blobs, counts and FLOOR values all match.
- Done means: the guide has no explicit "done means" line. Acceptance 1-8 serve as one, and all 8 are met above.

## Notes (not blocking)

1. The guide should get a single "done means" line, for example: "readback shows 0 reads in frames on f4b/ at SLOW=200 and 0; green 1361; 46 lines; b2s SUMS and body.ts unchanged". Acceptance already covers this.
2. page.ts reads from (cpu ?? g). If the willReadFrequently 2D context is null, the read falls back to the GPU canvas. This is rare and still outside frames, so it is only a note.
3. A picture flagged as tiles (read=false) but used as a standing object would still take the old in-frame read. No such picture exists today. The fallback is kept on purpose (D-list).
4. For the r3 paste: on rebase, FLOOR conflicts in the r1 commit (16905015) as well as in r2. Builders should expect two FLOOR conflicts and end at 1368.
5. A headless r2 run on the same box was noisier (zoom max 154 ms, 2 FAIL rows). That is likely box load, and it is the old page. Proxy only, and it does not bear on F4b0.

## Next steps

1. CoS pushes the docs-only kit to main.
2. Builder does F4b0, then QA reviews and merge.
3. Builder rebases F4b1 to r3 (FLOOR 1368, 395 lines), then QA reviews.
4. QA runs served.mjs and readback at SLOW=200 and 0 on the exact publish folder.
5. gh-pages publish only after the CEO's typed OK in chat.
6. Served check on the live page, then the phone rerun on S21 Chrome and Red Magic WebView, with the warm frame under 8 ms. Then merge OK.

## Repro (QA)

- Part A: clone main 4820c014, git am the F4b0 patch, npm ci, run green, check:diff, check:law, tools tsc and step-size. Then run the kit's b2s smoke and readback.mjs on a built page (node tools/f3c-b-trial/build.ts <out> <commit>).
- Part B: git rebase --onto <F4b0> b9e1b4b0 faea7c6c, fix FLOOR to 1368, build, then run served.mjs at 390 and 360 and readback.mjs at SLOW=200 and SLOW=0.
- Plants: commit each plant in a separate worktree, because build.ts refuses a dirty tree. P1 removes the alpha fallback from alphaOf in raf-driver.ts. P2 removes the alpha option in page.ts. Build and run readback: expect FAIL with 8 reads in the warm frame.
