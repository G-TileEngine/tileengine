# QA kit review: Step M1-1a r2 (Part 1, Step M1-1a, Maker UX shell + stability-first responsiveness), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and the staged kits were not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

r2 fixes the one r1 must-fix. In live Chrome the identical-repaint skip now fires on the Stage and My games screens and keeps the same DOM nodes, a changed repaint still rewrites, and stage scroll is still kept. The kit is intact, the paste is well formed, the reference diff gives the claimed tree, and every gate reproduces. No must-fixes.

## 1. Kit integrity and delta from r1

| Item | Result |
|---|---|
| Folder / files | r2 kit folder 755; step-m1-1a.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1a.md OK, paste-chatA.txt OK |
| step-m1-1a.md | sha256 `a0d7ac1fe5d0f0169c4778eb9ac5ce4214b4e2597fb2dd5d47f9c43a98064354`, 644 lines |
| paste-chatA.txt | sha256 `a277828ff8f2504aba2e0f0297fd4cca0d300b2ea42a8febff7b9abd1596ccca`, 10 lines |
| SHA256SUMS | sha256 `7e5d7c9e0715d865403949a99e28d4d295d31f4d5b8eb60643ec31bbeca16d43` |
| r1 kit | the r1 kit folder is untouched: folder 755, files 444, sums OK, step-m1-1a.md 136f607f..., paste-chatA.txt f6ca6c18..., SHA256SUMS 408efaf9..., file times unchanged from 05:50 |

## 2. Paste

- L1 and L2 are byte-equal to the prior ChatA pastes.
- L3 go-line describes the r2 skip (mountHtml and forgetMount in studio.ts, never root.innerHTML), 11 tests, FLOOR 1443 to 1454, and says r2 supersedes r1 and is built fresh from the base.
- L4 is the standard `Environment: export TMPDIR=...` line.
- L5: guide sha256 a0d7ac1f... matches, "644 lines" matches, no placeholder; EA r2 trial commit 9dd04a17, tree b576ab6e.
- L6 Base: 4ca6a212, current origin/main 767ff915 (docs-only child), or the r2 kit commit. L8 lists the same 11 files. L9 branch `step/m1-1a-r2-chatA`, hand-back under handback/step-m1-1a/r2/. L10 Checks: 1454/0, FLOOR 1454, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Box paths: box-paths PASS on both r2 kit files. Raw grep finds only the L4 environment line, not a leaked path.

## 3. origin/main and reference diff

- origin/main is `767ff91519ba7bf872e282b9303f87a9ddcbb1a3`, the docs-only child of 4ca6a212; no M1-1a guide or branch is on origin.
- Extracted diff (guide lines 66 to 633). `git apply --check` passes on 4ca6a212 and on 767ff915.
- On 4ca6a212 the applied tree is `b576ab6efc158a02ce28b0c44a92d38468ffafef`, as claimed. On 767ff915 it is 83956cbb.
- 11 files, +372 -15. All blobs match the Files table: FLOOR 6991c76, m1-1a-shell test 5eef3da, app.css b04e5d1, effects 4be07fe, home 01d67b1, project-files a58f1f5, registry 6bc74e0, rooms f42cd21, stage c4e1d70, studio ce4a129, units e3c97e8.
- `scripts/step-size.sh 767ff915`: 387 changed lines (+372 -15), under the 400 cap. (Against 4ca6a212 from the 767ff915 checkout it counts 715, because the 5 docs files of 767ff915 are included; that is not the step size.)
- Delta from r1: only tests/FLOOR, the M1-1a test, home.ts and studio.ts changed; the other 7 files keep their r1 blobs.

## 4. Gates on the r2 trial applied to origin/main (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1454 tests, 1454 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1454, floor 1454); tests/FLOOR 1454 |
| root tsc / typecheck:tools | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 767ff915 |
| Empty-TMPDIR npm test | 1454/1454 pass, then 0 entries left |
| Checks r1 tests | 7/7 |
| M1-1a tests | 11/11, including the r2 identical-repaint test |
| box-paths | PASS on the 11 changed files and both kit files |
| b2s smoke | Google Chrome, ports 19121, 19122, 19123: each 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0. b2s SHA256SUMS OK, unchanged |

## 5. mountHtml / forgetMount audit

- studio.ts keeps one module-level `lastHtml: string | null`, the last string mount wrote. mountHtml(root, html) returns false without touching the DOM when the string equals lastHtml; otherwise it writes root.innerHTML and records the string. forgetMount() sets it to null. One slot, in memory only, never persisted: Law 13 holds.
- home.ts mount() calls mountHtml(root, html) and then restores the .body scroll for the same screen key, including when the write was skipped (setting the same scroll again is harmless).
- Every #app write in tools/maker: home.ts has exactly one direct `root.innerHTML =`, the "Can't open" (missing) screen, and the new `if (state.screen === "missing") { forgetMount(); }` runs just before it. The fatal, load, stage and home/trash paints go through mount(). Returning from Test only sets root.hidden = false and calls paint(). No replaceChildren, replaceWith or append on #app; the Test canvas is appended to document.body.
- In-place DOM edits inside #app (the unit stat span text and its "Same as army" sibling swap) happen on a path that returns without repainting, and the next generated HTML reflects the saved state, so a later skip does not hide a change.
- Law 12 and Rule 8: check:diff 0 against 767ff915. No forbidden F1 glyphs in added lines.

## 6. Live Chrome probe (r2 trial against base 767ff915, 390x500, demo project)

The innerHTML setter on #app was wrapped to count writes, and nodes were tagged to see whether they survive.

| Step | r2 | base |
|---|---|---|
| My games, identical repaint (dev write of the same text) | 0 writes, same node kept | 1 write, node replaced |
| My games, identical repaint with scroll 250 | 0 writes, scroll 250 | 1 write, scroll 0 |
| Stage, identical repaint | 0 writes, same node kept | 1 write, node replaced |
| Stage, identical repaint with scroll 80 | 0 writes, same node kept, scroll 80 | 1 write, node replaced, scroll 0 |
| Stage, changed repaint (cell tap opens sheet) | 1 write, node replaced, scroll 80 kept | 1 write, scroll 0 |
| Stage, after sheet close / tool switch | scroll 80 kept | scroll 0 |
| Effect studio, identical repaint | 0 writes, name input node kept, half-typed value kept, studio scroll 120 kept | not run |
| "Can't open" for a missing project, then Back | shows "Can't open", then My games again | not run |
| Page errors | none | none |

The r1 must-fix is resolved.

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 fe8dcf6c...)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal 4ca6a212.

## Notes (not blocking)

1. mountHtml trusts that #app still holds what it last wrote. Today every #app write is covered, and the r2 test pins the single direct write and the forgetMount call. Any future code that writes #app outside mountHtml must call forgetMount().
2. lastHtml keeps one full screen HTML string (about 23 KB for the demo stage) alive; bounded to one slot.
3. Carried from r1: studioShell() is tested but not used by the Effect editor or Unit page; scroll memory is per screen name, so the home card menu and New project reset the home scroll as on the base.

## Repro

1. Check r2 kit modes and sha256sum -c SHA256SUMS; record hashes; confirm the r1 kit sums are unchanged; check paste L1, L2, L4, L5 and branch; box-paths and raw grep on the kit.
2. Fresh anonymous clone; git log origin/main.
3. Extract the diff block; git apply --check on 4ca6a212 and 767ff915; apply on 4ca6a212 and git write-tree; apply on 767ff915; compare blobs with the Files table; bash scripts/step-size.sh 767ff915.
4. npm ci; npm run green; tools tsc; root tsc; eslint; node scripts/check-diff.ts 767ff915; Checks r1 tests; M1-1a tests; npm test with TMPDIR at a fresh empty folder, then count entries; box-paths on changed files.
5. Build the Maker site through tools/maker/build.ts for the trial and the base; serve both; in Chrome wrap the #app innerHTML setter, tag nodes, create several demo games, and trigger identical repaints with the dev write of the same text on My games and the Stage; check writes, node identity and scroll; tap a cell for a changed repaint; open a missing project and go Back.
6. b2s smoke three times on non-zero ports with the full Chrome path; pins and do-not-touch trees.
