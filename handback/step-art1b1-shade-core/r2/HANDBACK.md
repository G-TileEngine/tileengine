# Hand-back step-art1b1-shade-core r2
Step file: docs/maker/steps/step-art1b1-shade-core.md (r1, sha256 7de4499115cfbd644003deae371eb173a492f9eccb038e15a6dec7bb9dc7a0c2)
Base commit: 5a371ec7a458d3b695a5bd032f83aa073054865e     Head commit: 6f40227207aa4e52aafa25c6d196687a22c5cf0f     Tree: 8e052e54e363456957eeaf784722fb0b140c07de     Branch: step/step-art1b1-shade-core-r2-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1a-bake.test.ts
A	tests/tools/art1b1-shade-core.test.ts
M	tools/art-bake/bake.ts
A	tools/art-bake/blocks.ts
M	tools/art-bake/palette.json
M	tools/art-bake/palette.ts
A	tools/art-bake/recipes/lantern.ts
A	tools/art-bake/recipes/rock.ts
M	tools/art-bake/sprite.ts

## Green
npm test: 1209/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 6f40227207aa4e52aafa25c6d196687a22c5cf0f
Code tree: 8e052e54e363456957eeaf784722fb0b140c07de
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1209 pass, 0 fail; floor 1204 + 5 = 1209).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(156,221) TS7053
- tools/maker/home.ts(156,266) TS7053

## Plants
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, twice (before the code commit and on the code head). The tree was clean afterwards both times.

## Port check
`node tools/art-bake/bake.ts /tmp/b 32 48` printed:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
crate-48.png 27x40 foot 14,39 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
rock-48.png 43x31 foot 20,25 fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
lantern-48.png 19x49 foot 9,45 643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2
```
The six hashes are unchanged from r1.

## Smoke
Not run: no UI or export file changed.

## Rule 8 scan
The three replacements stay one statement per line. `pixelRgb` reads the step with `at(s.step, i)` on its own line. The outline channel stays one arrow expression. The ramp walk is `for (const [name, hexes] of Object.entries(p.ramps))` with the existing braced body; the `?? []` line is gone and no blank or comment was added in its place. No chained headers. No statement was joined onto a header. The ART1a braceless `if (…) continue;` and `if (listed !== undefined) return rgb(listed);` lines were not touched.

## Size
`git diff --numstat 5a371ec7a458d3b695a5bd032f83aa073054865e -- . ':!handback/**' ':!package-lock.json'` is 337 additions, 19 deletions, 9 files, counted 356. The limit is 368. sprite.ts stays on its cap of 88. palette.ts drops one counted line (the removed default), 69 against a cap of 72. No padding was added.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/art1a-bake.test.ts | 4 | 4 | 8 | 8 |
| tests/tools/art1b1-shade-core.test.ts | 93 | 0 | 93 | 96 |
| tools/art-bake/bake.ts | 5 | 3 | 8 | 8 |
| tools/art-bake/blocks.ts | 57 | 0 | 57 | 58 |
| tools/art-bake/palette.json | 2 | 0 | 2 | 2 |
| tools/art-bake/palette.ts | 68 | 1 | 69 | 72 |
| tools/art-bake/recipes/lantern.ts | 14 | 0 | 14 | 16 |
| tools/art-bake/recipes/rock.ts | 17 | 0 | 17 | 20 |
| tools/art-bake/sprite.ts | 77 | 11 | 88 | 88 |
| Total | 337 | 19 | 356 | 368 |

## Shipped tests (sha256, unchanged)
0458c848bbf4177567819663f22107ea3b92788ebb5ff83673fbc2d667ad0a5f  tests/tools/art1b1-shade-core.test.ts
da5ff0aeace540b1a6df9c3211ca9f2a15cd2047ebd922e692aceaba067b4f6b  tools/art-bake/palette.json
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1b1-shade-core passed. The kit was not edited.

## Helpers & self-review (required)
- Helper 7665c16a-2230-4c43-8a6d-158b4f40c135: asked to review the uncommitted three-line diff (caps, plant anchors, remaining `??`, Rule 8) in a worktree and not to edit. The returned transcript was only an opening sentence and contained no verdict. It did not edit this tree.
- Helper 13a255a1-4bd4-40f3-a974-da48c7b74816, resumed once: asked for the same checks plus a verdict line. Both returns were only an opening sentence, with no verdict and no edits. The checks were re-run in this chat (self-review below).
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, twice (before the code commit and on the code head). The tree was restored both times.
- One-off command files: none. The cap check, the bake, and the green run were inline shell, not saved scripts. Their logs are /tmp/art1b1r2-green.txt and /tmp/art1b1r2-tools-tsc.txt, copied into this folder where the hand-back asks for them.
- Self-review: Acceptance done. The diff against the r1 tip is only `sprite.ts` and `palette.ts`, and only the three quoted swaps: `const step = at(s.step, i);`, `mix[i]` with no `?? 0`, and `for (const [name, hexes] of Object.entries(p.ramps))` with the default line removed. `ban` was not renamed. `named()` order is still bias then outlineBy. `npm ci && npm run green` 1209/0. Tools tsc only the 3 base errors. Shipped test and palette.json sha unchanged. Plants 38/38. Port check prints the six pinned lines. Smoke not run. Rule 8 scan clean (section above). Counted 356, each file on or under its cap, under the 368 limit. Remaining `??` in the 9 Files-list files are only the ART1a shims (sprite.ts grid.mat, grid.step, outline reads, colourise `s.mat` / `m ?? edge`), the Ruling 7 bias line, bake.ts `process.argv[2] ?? fileURLToPath`, and the four lines already in tests/tools/art1a-bake.test.ts. No new `??`. The other seven product files are byte-identical to e35dbabb. QA checklist: G1 done (shipped sha, plants 38/38); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (signatures not changed); G5 done (do-not-touch paths absent from the r2 diff); G6 done (only the two source files plus this hand-back, on top of r1); G7 done (356, under 368, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- Only the three QA must-fixes. No other line was edited. `ban` stays `ban`. `named()` stays bias then outlineBy. `roundEven` was not touched. The r1 rewrite away from the trial text stays.
- Branched from the r1 tip eed4a89bc715f850382773ae28240284968ad32a, not from main. Main ddc6549ec883fb6787d7080331ccebe7c10c7067 was not merged. Base stays 5a371ec7a458d3b695a5bd032f83aa073054865e. The r1 hand-back was left in history and was not edited.
- Dropping `const hexes = p.ramps[name] ?? [];` removes one added line, so palette.ts is 68+/1− = 69 (cap 72) and the total is 356, not r1's 357. No blank line or comment was added to hold the count. sprite.ts stays 77+/11− = 88.
- The only `??` still allowed in new code is Ruling 7, `PALETTE.bias[m] ?? 0`, unchanged. ART1a in-range shims were not edited.
- The guide, the kit, docs, and the r1 hand-back were not edited. No new dependency. No `Math.random`, `Date`, or `performance` added. Smokes were not run: no UI or export file changed.

## Next step (optional proposal)
- ART1b2 (the barrel and the contact-shadow shapes) should branch from this step's merge.
