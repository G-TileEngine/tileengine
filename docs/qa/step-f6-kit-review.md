# Step F6 kit review: "Tap-path check, C-F5-1 demo effect seed, and CEO phone walkthrough" (QA & Build Guard)

Kit: share folder f6 (guide step-f6.md r1, paste step-f6-r1-paste.md, PUSH-LIST.txt, VERIFY.md, QA-NOTE-f6.md, f6-trial.patch, numstat-f6.tsv, kit/step-f6 tap-path.mjs, plants-f6.py and SHA256SUMS, tools/verify-f6.sh, verify-out/). Base: main 79e55caa (F5 merged, PR #166 + docs). Current origin/main: 8358e3e8.
All checks were rerun by QA on fresh worktrees of a fresh anonymous clone, on a filesystem with free inodes. EA's verify-f6.sh was not run, no kit file was edited, nothing was pushed and no one was messaged.

## Verdict: OK TO SEND

Every EA claim reproduces on the fresh clone. The extra probes for C-F5-1 ("Archer spark"), touch targets, overflow, loops and Test return found no bug. Two small wording notes below are not blocking.

## Kit integrity

- Root SHA256SUMS is 1a357ac8e588f0c777abbb85d7dcd5147a6d312efb634c65a8ed40b373b32232, and all 26 entries are OK. kit/step-f6/SHA256SUMS is 66d205df642febf975a1f347267244b827e0bed1cb39f6130cc9b7a82e3fc7b2, and both entries (tap-path.mjs, plants-f6.py) are OK. Both were rechecked at the end of the review and are unchanged.
- Modes: 5 dirs, all 755; 27 files, all 444; 0 symlinks.
- Box paths: a scan for "/workspace", "/tmp/" and "/home/" over the kit finds 0 hits.
- Guide step-f6.md: sha256 1c6c8fd6599d9377432e9da69a9c74404f8294da5f8eb20cb0557e1238b60e76, 400 lines. Paste: sha256 79274d85..., 12 lines.
- The paste is for a ChatA builder only, no A/B. Its L1-2 are byte-equal to the F5 r1 paste L1-2.
- The guide has an explicit "Done means:" line (L12) covering the C-F5-1 seed in template and fixture, the updated test pins, 2 new tests in tests/tools/f6-tap-path.test.ts, green 1385 / FLOOR 1385, 124 counted lines, tap-path 42 ok, 5 plants caught, b2s 37 ok, unchanged pins, and no publish.
- PUSH-LIST.txt names the 4 files to push (step-f6.md and kit/step-f6/*), all sha256 values match, and no page is published.

## Apply, size and blobs

- The guide's embedded diff is byte-equal to git's diff of the trial and to the diff section of f6-trial.patch (sha256 48a25860f26abbf6298c762d9e29280783597ae0c90c71a9abe5fc0e2f50237c).
- Applied on 79e55caa, the tree is fff2e7cffe9790e082a19848523fc725f7ec47da, EA's trial tree.
- All 12 before and after blobs match the guide's Files table, and the numstat matches numstat-f6.tsv: 12 files, +105 -19.
- Step size: "step-size: 124 changed lines (+105 -19)" (under 150) against 79e55caa, against a simulated kit commit on 79e55caa, and against a simulated kit commit on 8358e3e8.
- origin/main is 8358e3e8, one commit after 79e55caa. It touches only docs/qa/step-f5-postmerge-check.md (added) and docs/rebuild/step-f5.md (modified), so it is docs-only, has 0 paths in common with PUSH-LIST.txt, and the guide diff applies cleanly there with identical data, fixtures, tests, src and tools trees.

## Fresh-clone reruns (trial tree fff2e7cf on simulated kit commit)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1385 tests, 1385 pass, 0 fail, check:floor OK (pass 1385, floor 1385), check:state OK (src), check:law OK (src), check:diff findings: 0 (base 79e55caa), exit 0 |
| node scripts/check-diff.ts <kit commit> | findings: 0 |
| tests/FLOOR | 1383 -> 1385 |
| npx eslint --max-warnings 0 . | exit 0 (0 warnings, kit tap-path.mjs included) |
| npx tsc -p tools/tsconfig.json --noEmit | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| tap-path.mjs | 42 ok (21 checks each at 390x844 and 360x800), SMOKE PASS, exit 0 |
| plants-f6.py (committed tree) | a-e each "valid TS yes" (eslint exit 0, tools tsc 3 lines, root tsc exit 0) and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; b2s SHA256SUMS cb9e37b4c6e661...; core-types.ts sha256 897d51db...; all unchanged |
| PNG / src & tools / tree | 0 PNG changes; 0 src/** or tools/** changes; git status clean after every run |

- All 5 plants were caught on behaviour (not syntax crashes): a, b and c fail unit assertions in f6-tap-path.test.ts; d fails smoke row 6 ("Effects 0"); e fails smoke rows 6 and 7 ("Not used yet" and picked="false").

## Scope, disclosures and build law

- C-F5-1 demo effect seed ("Archer spark"): data/templates/demo.tileproj and fixtures/demo.tileproj both carry the byte-equal one-line effects/effect_01JDF5DEM00000000000000001.json (blob 13a91573) and byte-equal setups/setup_01JDAT00000000000000000005.json (blob 392253fd, Archer Line Shot pointing at the seed with defaultRef.rev 8). Both folders pass parseProject and readProject with 0 hard or warning findings, Test resolves the effect cleanly, and the b2s smoke (37 ok) and pins are unchanged, so no golden or phone gate is broken.
- Screen-map row 3 (☰ Units = 2 taps vs plan's listed 1 tap): EA ruling 2 is clearly labeled under "## EA rulings (17 Dec 2026)" in step-f6.md and QA-NOTE-f6.md, and is never attributed to the CEO. The plan moved Units to ☰ Units in r9a while leaving the tap count at 1; reaching ☰ Units takes 2 taps, matching the other ☰ rows. This does not conflict with F6's Done means (which gates on the smoke's 42 ok) and is acceptable.
- Carry 21: properly recorded under "## Carry (owner EA, not in F6)" in step-f6.md (L49), which lands on main as docs/maker/steps/step-f6.md, so it is not only in unpushed QA-NOTE-f6.md. The F2b My games toast observation is also recorded there (toast count=0 at 390 and 360).
- Test pin updates: the 6 modified test files follow the new seeded effect with no assertion dropped. In tests/rules/wired.test.ts, "effect" is checked through playDocsOf in the test only and is not added to WIRED.
- Build law: 0 changes in src/** or tools/**; no new clocks, timers or rAF loops; UNIT/TILE pipes untouched; no copied chess trees; no scope creep; check:law OK (src).
- Merge vs publish: F6 requires no phone rows and publishes no page ("Never publish a page. The F6 builder never publishes gh-pages", gh-pages stays 081c9b94). Merging PR #F6 needs only QA PASS and the CEO's typed merge OK. The CEO's phone walkthrough checklist in step-f6.md is for a separate, post-merge publish that itself requires the CEO's typed OK before any page goes up on gh-pages.

## Interactive QA probes (headless Chrome, touch, fresh demo project)

Tested at 390x844 (normal and reduced motion) and 360x800 (normal) beyond tap-path.mjs:

| Probe | 390x844 normal | 360x800 normal | 390x844 reduced motion |
|---|---|---|---|
| Stage landing | 0 rAF / 600 ms, 0 overflow, 0 targets <44 px | same | same |
| ☰ Effects -> Archer spark | Effects 1, "Archer spark" + "1 ability uses this", 1 canvas, 36 rAF / 600 ms, Used by · 1, Use it on… Basic Attack (not Line Shot), 0 overflow, 0 targets <44 px | same (37 rAF / 600 ms) | same, 0 rAF / 600 ms after still |
| Use it on Basic Attack -> Undo | Used by · 2 -> Undo -> Used by · 1, 1 canvas, 1 loop | same | same, 0 rAF / 600 ms |
| Close effect & menu | 0 canvases, 0 rAF / 600 ms | same | same |
| Archer -> Edit -> Line Shot -> Effect | Archer spark aria-pressed="true", 1 canvas, 36 rAF / 600 ms, 0 overflow, 0 targets <44 px | same | same, 0 rAF / 600 ms |
| Switch None -> built-in -> Archer spark | aria-pressed updates cleanly, 1 canvas, 1 loop | same | same, 0 rAF / 600 ms |
| Close ability & Back | 0 canvases, 0 rAF / 600 ms | same | same |
| ▶ Test -> Back to maker | Test board opens (1 loop, maker hidden); Back to maker returns to map with 0 rAF / 600 ms, 0 overflow | same | same |
| Page errors | 0 | 0 | 0 |

## Notes (not blocking)

1. step-f6.md EA ruling 2 and QA-NOTE-f6.md say "The smoke records the listed 1 and gates the row at 2." In kit/step-f6/tap-path.mjs L174, row 3 gates at 2 ("taps 2/2") and does not print or comment the listed 1; only the guide and QA-NOTE record the listed 1. Wording only.
2. step-f6.md L362 describes row 4 as "at most 3; 2 used", while tap-path.mjs L184 gates row 4 at 2 ("taps 2/2"), which is stricter and passes. Wording only.

## Summary for EA

OK TO SEND. Root and kit SHA256SUMS, modes, 0 box paths, all 12 blobs, trial tree fff2e7cf, and size 124 (+105 -19) reproduce on 79e55caa and on docs-only origin/main 8358e3e8. Green is 1385/0 with FLOOR 1385, eslint is clean, tools tsc shows only the 3 known lines, tap-path gives 42 ok, plants 5/5 valid TS and caught with restored: clean, b2s gives 37 ok, and all pins are unchanged. C-F5-1 ("Archer spark") is byte-equal across template and fixture, schema-clean, and works interactively in Effects, Line Shot and Test at 390 and 360 with 0 overflow, 0 small targets and 0 page errors. EA ruling 2 (row 3 at 2 taps) is properly attributed to EA and accepted, Carry 21 lands on main in step-f6.md, and F6 publishes no page. Optional wording polish: EA ruling 2 says the smoke records row 3's listed 1 (only the guide does), and L362 says row 4 is at most 3 while the smoke gates it at 2.

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-f6 && sha256sum -c SHA256SUMS); find modes; scan for box paths.
- Fresh anonymous clone on a filesystem with free inodes: git ls-remote origin main gh-pages; git diff --name-status 79e55caa origin/main; extract step-f6.md diff block, compare with f6-trial.patch, apply on 79e55caa, on a simulated kit commit on 79e55caa, and on one on 8358e3e8; verify trial tree fff2e7cf, all 12 blobs, and sh scripts/step-size.sh.
- On the simulated kit commit + trial commit: npm ci, npm run green, node scripts/check-diff.ts <kit commit>, npx eslint --max-warnings 0 ., npx tsc -p tools/tsconfig.json --noEmit, tap-path.mjs, plants-f6.py on the committed tree, b2s smoke, pins and PNG diff.
- Interactive probes in headless Chrome with touch at 390x844 (normal and reduced motion) and 360x800 (normal), exercising Archer spark in Effects (including Use it on… and Undo), Line Shot Effect row switching, Test and Back to maker.
