# Step F5 r1 PR #166 review (QA & Build Guard)

PR #166, branch step/f5-r1-chatA into main. Tip 135b06c2 (tree f47391d1), code head a1f09ee2 (tree d10f709a), base f017c80b (the F5 kit commit on main).
Kit: share folder f5, root SHA256SUMS d5a66606..., which QA's kit review passed (OK TO SEND).
All checks were rerun by QA from a fresh anonymous clone, in a worktree on a filesystem with plenty of free inodes. CoS's and the builder's greens were not used, and EA's verify scripts were not run. Repo branches were not touched and nothing was pushed.
The PR data was read with the public API anonymously; no token was needed.

## Verdict: PASS

OK TO MERGE, pending the CEO's typed merge OK. No must-fixes. All CoS claims reproduced.

## 1. Base, chain, trees

- origin/main is f017c80bf33dce856ac5c4e24cf286db3ac8b1e4, one commit on 841030ac: "docs(maker): F5 kit (Abilities and effects you can see) + QA review OK TO SEND". It adds only 5 files: docs/maker/steps/step-f5.md, docs/qa/step-f5-kit-review.md, and handoff/steps/tests/step-f5/{SHA256SUMS, plants-f5.py, tap-path.mjs}. It is docs-only.
- The pushed kit docs match the share with zero drift:
  - step-f5.md is 32606375dae97bfed90d6e5bd1df682382a1cc9b4b429a84ab357aad604b9334 on main and at the tip.
  - kit SHA256SUMS is 2dac965229efa5aaf7c408c8624613bbcc59f3b63eaf627279dbdce0cfb88eec, tap-path.mjs is 8e259bef..., and plants-f5.py is 57ce65b8..., all the same on main, at the tip and in the share.
  - The kit folder's sha256sum -c is 2/2 OK.
  - docs/qa/step-f5-kit-review.md on main is b5484a6e..., byte-equal to QA's kit review.
- The PR is open, not merged, not a draft, mergeable (mergeable_state clean), with 2 commits and 21 changed files.
- The branch has strictly 2 commits on f017c80b and 0 merges:
  - a1f09ee2453d75b82f60f469a621e9f45ee3424f, tree d10f709ac8104aaaedf84d7ae958ccfb58fb854c, "feat(maker): step F5 r1 abilities and effects you can see".
  - 135b06c2605e7e2153eb463c1c257afeca25dda9, tree f47391d1b87df09bf9ee87228d792435b6b1088d, "docs(handback): step F5 r1".
- Both commits have author and committer G-TileEngine <G-TileEngine@users.noreply.github.com>.
- The merge base is f017c80b. git merge-tree --write-tree origin/main 135b06c2 gives f47391d1b87df09bf9ee87228d792435b6b1088d, the tip tree.
- gh-pages is unchanged at 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.

## 2. Diff and hand-back

- The code commit touches only the 18 Files-table paths (15 modified, 3 added). Nothing under docs, handoff, fixtures, data, src/core, src/project, src/runtime, src/sim, src/types, tools/art-bake, package.json or package-lock.json is touched.
- All 18 before blobs (on f017c80b) and all 18 after blobs (on a1f09ee2) match the Files table in docs/maker/steps/step-f5.md.
- git diff f017c80b a1f09ee2 is byte-equal to the approved F5 kit guide diff. The numstat is 18 files, +321 -22.
- The src, tools and tests trees of a1f09ee2 equal those of QA's kit-review trial tree 616f5499 (src d651a160, tools bb5f6d6e, tests be50c81a). The only differences between 616f5499 and the code head are the docs and kit files that main gained since e7c3f3a7.
- tools/play-stage/fx.ts changes one line only: "const FX_SHEET" becomes "export const FX_SHEET".
- The hand-back commit adds only 3 files: handback/step-f5/r1/HANDBACK.md (74 lines), changed-files.txt (18) and stat.txt (19).
- Hand-back checks:
  - python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f5 prints "handback paths: 0 hits".
  - A scan for "/workspace", "/tmp/", "/home/" and "file://" finds 0 hits, and a token scan finds 0 hits.
  - changed-files.txt equals git diff --name-status f017c80b a1f09ee2, and stat.txt equals its --stat.
- The hand-back's reported numbers match QA's reruns: base f017c80b, head a1f09ee2, tree d10f709a, guide 32606375..., green 1383/0, FLOOR 1383, check:diff 0 (base f017c80b), step size 343 (+321 -22), tap-path 24 ok, plants a-h CAUGHT with restored: clean, b2s 37 ok, the 3 known tools tsc lines, and the three pins. It has the section "Helpers & self-review".
- The hand-back says its first plants run marked a and b MISSED, because that Node printed TAP and the kit counts spec-reporter fail lines. The builder then used a throwaway PATH shim with --test-reporter=spec, which was not committed. QA ran plants-f5.py as written on Node v24.22.3, and a and b were CAUGHT (see section 3). So the kit script itself is fine.

## 3. Reruns at the PR tip 135b06c2 (fresh worktree)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1383 tests, 1383 pass, 0 fail, exit 0 |
| tests/FLOOR | 1383 |
| check:floor / check:state / check:law | OK (pass 1383, floor 1383) / OK (src) / OK (src) |
| node scripts/check-diff.ts f017c80b | findings: 0 (base f017c80b) |
| npx eslint --max-warnings 0 . | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | the 3 known lines only (effect-designer/page.ts 101; maker/home.ts 199 twice) |
| sh scripts/step-size.sh f017c80b | step-size: 343 changed lines (+321 -22) against f017c80b: 150-400: normal |
| tap-path.mjs | 24 ok (8 rows each at 390x844, 360x800 and 390x844 reduced motion), SMOKE PASS, exit 0 |
| plants-f5.py (committed tree, as written) | a-h each "valid TS yes" and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f; all unchanged |
| PNG / deps / tree | 0 PNG changes; package.json and package-lock.json unchanged; git status clean after every run |
| F5 kit sums | root and kit/step-f5 SHA256SUMS unchanged and OK |

- Reduced motion in the smoke: row 2 shows drawn 2, colours 7, rafPer600ms 0. Row 5 shows a new still after hide/show, frames drawn 2, then 0.

## 4. Extra QA probes at the tip (headless Chrome, touch, fresh demo project)

These are the same probes as in the kit review. The code is identical to the trial, and the results are the same.

- 390x844, normal and reduced motion:
  - The ability preview was opened and closed 6 times. After every close there were 0 preview canvases and 0 rAF calls.
  - 8 rapid effect picks on the ability page, then 4 re-picks of the same option, kept 1 canvas and at most 1 pending loop.
  - 16 colour picks in a row on the effect page kept 1 canvas. In reduced motion each pick drew exactly 2 frames, then 0.
  - Hiding the page stopped the loop, and showing it brought back one loop, or a new still under reduced motion.
  - No touch target was under 44 css px, scrollWidth equalled the width, and there were 0 page errors.
- Test from the effect page ran Test's own loop only. After "Back to maker" the preview looped again in normal motion, and in reduced motion it drew a still that stayed unchanged.
- 360x800, reduced motion: the same loop results. Tapping Added and closing the ability 5 times left 0 canvases and 0 rAF after each close. The cards were 84 px tall, with "Attack · 2", "Looks: 10 built-in effects", 2 Added pills and the "…" cut.

## 5. Build law and drift

- The F5 code adds no timer. The preview uses the engine clock and the shared driver from src/runtime/host/raf-driver.ts. One preview driver at most is kept by stopPreview() on every paint, on Test start and on hide.
- Docs and code agree: the 18 blobs, the size, FLOOR and the pins match the guide. The eyebrow pin 3 -> 6 is EA ruling 5, which QA accepted in the kit review.
- Carry C-F5-1 (demo effect seed) stays out of this step, as the guide says. The hand-back confirms there is no demo seed.

## 6. Phone rows

- The F5 guide's Done means line, Acceptance and Must NOT do not mention a phone, a device or phone rows. Must NOT says "Never publish a page".
- Test's look is unchanged: tools/play-stage/fx.ts only gains export on FX_SHEET, and the b2s smoke (37 ok) and the pins are unchanged.
- No page goes up for this step (gh-pages is still 081c9b94), so there is no page to run phone rows on.
- The phone-row gate applies only to steps that have phone rows. F5 has none, and its touch behaviour is checked by the tap-path smoke (touch, 390 and 360, with reduced motion) and by QA's probes. So the merge can go ahead on the CEO's typed merge OK without phone rows.

## Notes (not blocking)

1. The builder's plants needed a spec-reporter shim on its Node (hand-back, Plants). This does not affect the result: QA's run of the kit script as written caught all eight plants.
2. The kit review's small notes still stand: VERIFY.md's "drawn: 2" for reduced-motion row 4 (it prints 12), and the OS reduced-motion change applying only at the next repaint.

## Next steps

1. CEO typed merge OK for PR #166, then CoS merges.
2. QA post-merge check.
3. F6.

## Repro (QA)

- Clone the repo anonymously and run git fetch origin pull/166/head. Check git log for main, the kit commit and the PR chain, and read the PR with the public API.
- git diff --name-status for 841030ac..f017c80b, f017c80b..a1f09ee2 and a1f09ee2..135b06c2. Compare the sha256 of the kit docs on f017c80b with the share. Compare the 18 blobs with the guide's Files table. Compare git diff f017c80b a1f09ee2 with the guide's embedded diff, and the src, tools and tests trees of a1f09ee2 with 616f5499. Run git merge-tree --write-tree origin/main 135b06c2.
- At 135b06c2: npm ci, npm run green, eslint, tools tsc, sh scripts/step-size.sh f017c80b, node scripts/check-diff.ts f017c80b, tap-path.mjs, plants-f5.py on the committed tree, the b2s smoke, the pins, the PNG diff, the kit sums, and handback-paths.py.
- Probes: build the maker, open a fresh demo project with touch, and count rAF calls and pending callbacks through the cases in section 4.
