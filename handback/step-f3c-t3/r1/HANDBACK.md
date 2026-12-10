# Hand-back step-f3c-t3 r1
Step file: docs/maker/steps/step-f3c-t3.md (r1, sha256 330ca5fa8f5b1f42172de4a68cdc1d75d739185933a0c8c0d7962b5add7543f0, 325 lines)
Base commit: b86e699ab9822ad783128b197ea2ccc4a5535f81 (origin/main after the G2 merge, PR #144; ancestor of that commit is the kit-push b5f6a6c5d57d474b72058dda99d4dc83df5f841d, code-equal to 7ea0992c5aa2eecec811868e54a4257fe7eb67ca on tools/f3c-trial, src, and tools/art-bake/body.ts)     Head commit: 2c9559c3494fcb21a8e5cc27b0c894ceb4f577ce     Tree: 97c4710d3e8a52e5276ea916333dd18bc6bb2110     Branch: step/step-f3c-t3-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
See changed-files.txt (6 paths, the Files list). No other path changed between the base and the code head.

## Green
Code head: 2c9559c3494fcb21a8e5cc27b0c894ceb4f577ce
Code tree: 97c4710d3e8a52e5276ea916333dd18bc6bb2110
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package.json or package-lock.json. `npm run green` exited 0 on the committed source.
ℹ tests 1332
ℹ suites 0
ℹ pass 1332
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 296415.673457
check:floor OK (pass 1332, floor 1332)
check:diff findings: 0 (base b86e699a)
typecheck: exit 0    lint: exit 0    deps: exit 0 (181 modules, 512 dependencies)    check:state: exit 0 (check:state OK (src))    check:law: exit 0 (check:law OK (src))
No failing tests. The shipped test is byte-identical to the kit (sha256 6192c5b605aca5e9da0c3d984ada160a0a58db4dc150e01268a16730badd5891).

## Floor
The base's `tests/FLOOR` is 1329 and its pass count is 1329 (G2 added 3 to the kit-push's 1326). This step adds 3 tests, so `tests/FLOOR` is 1332. Ruling 9: G2 had merged before this code commit's parent; F3c-a has not merged, so the floor is not 1336 or 1339. The Files-table blob `7ae5be655b03` is the 1329 line from the trial on `7ea0992c`. Ruling 9 says `tests/FLOOR` is the only counted blob that may differ. It does: blob `85ce1508b00ada074b377cbf3091dac05a2bfc7e` is the line 1332. `check:floor` printed `check:floor OK (pass 1332, floor 1332)`.

## Plants
Each set printed its count and restored every file it touched. The trial sources it edited are the committed blobs below, other than `tests/FLOOR`, which is not a plant anchor.
handoff/steps/tests/step-f3c-t3/plants-f3c-t3.py: 21/21 caught.
handoff/steps/tests/step-f3c-t2/plants-f3c-t2.py: 18/18 caught.
handoff/steps/tests/step-f3c-t/plants-f3c.py: 18/18 caught.
handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught.
handoff/steps/tests/step-g1-gates/plants-g1.py: 38/38 caught.
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught.
handoff/steps/tests/step-art2b4-walks/plants-art2b4-walks.py: 30/30 caught.
handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py: 35/35 caught.
handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py: 27/27 caught.
handoff/steps/tests/step-art1e-ground/plants-art1e.py: 40/40 caught.
handoff/steps/tests/step-art1d3-units/plants-art1d3.py: 32/32 caught.
handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py: 30/30 caught.
handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py: 31/31 caught.
handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py: 34/34 caught.
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught.
The kit files were not edited.

Known stale, not gates, not re-run. The guide records that each stops with an AssertionError on an anchor that no longer appears once, on `7ea0992c` itself: ART1a (`plants-art1a.py`, stops at `P11 the outline mix rounds instead of truncating`); ART1c2 (`plants-art1c2.py`, stops at `T4 the 48 px leaf spacing changed`); ART2 cleric neck (`plants-art2-cleric-neck.py`, stops at `M1 the manifest's cleric pixels`); ART2 pack (`plants-art2.py`, stops at `A10 the slate house`); ART2b2 folk (`plants-art2b2.py`, 42 caught, C14 missed, then stops at `F10 no shadow under the collar`); ART2b1 terrains (`plants-art2b1.py`, stops at `B11 the rock shadow cast north-west`); F1 look kit (`plants-f1.py`, stops at `P1 a second primary on the stage top bar`); ART2 robe family (`plants-art2-robe-family.py`, stops at `M1 the manifest's knight pixels`). The step-f3c-a kit is for code that has not merged. The step-g2-docs kit is G2's, and that code is already in the base. Neither was run as a plant of this step.

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number. `s6b-levels` passed on the first run.
s0-play-input: 7 ok @390, 7 ok @360 (14), TOUCH SMOKE PASS.
s10b-effect-data: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10c-effect-editor: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10d-builtin-effects: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s11a-export-mvp: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11a2-ready-sheet: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11b-debug-apk: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11c1-budgets: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s3-test: 9 ok @390, 9 ok @360 (18), TOUCH SMOKE PASS.
s4a-stage-paint: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4b-stage-place: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s4c-stages-maps: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s5a-units: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5b-abilities: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s5c-add-ability: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6a-win-rules: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6b-levels: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s6c-checkpoint: 9 ok @390, 9 ok @360 (18), SMOKE PASS.
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Ran after the checkpoint fixture was restored (s6c's smoke rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj` and does not put it back).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Ran after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Ran after the same restore.
Screenshots the smokes wrote under other `handback/` folders were restored or removed.

This kit's smoke (`handoff/steps/tests/step-f3c-t3/smoke.mjs`), 20 ok lines and SMOKE PASS. `?fast=1` is a tenth of the frames and is not the 4 ms gate; the full default run is in Proxy table.
ok   1 rows @390: 0/still:61 0/pan:34 0/place:31 C/still:21 C/pan:17 C/place:13
ok   2 order @390: p50<=p95<=p99<=max
ok   3 memory @390: 0 layerMB 0.0 layerBuilds 0 · C layerMB 6.8 layerBuilds 32
ok   4 chunk rebuild @390: C 3.8 ms
ok   5 cold and warm @390: cold 3.8 warm 0.2 worst 3.8
ok   6 context @390: no loss, head and tail lines
ok   7 panel @390: panel 16.7 ms (60 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel
ok   8 quiet @390: ok
ok   9 shots @390: s 5 cam 523,0
ok   1 rows @360: 0/still:46 0/pan:36 0/place:30 C/still:23 C/pan:20 C/place:17
ok   2 order @360: p50<=p95<=p99<=max
ok   3 memory @360: 0 layerMB 0.0 layerBuilds 0 · C layerMB 6.7 layerBuilds 32
ok   4 chunk rebuild @360: C 6.2 ms
ok   5 cold and warm @360: cold 3.4 warm 6.2 worst 6.2
ok   6 context @360: no loss, head and tail lines
ok   7 panel @360: panel 16.7 ms (60 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel
ok   8 quiet @360: ok
ok   9 shots @360: s 5 cam 532,0
ok   10 A behind ?variants=A @390: 3 A rows, layerBuilds 82
ok   11 sky pairs @390: screen and world, pan 0 and 1, 1x and 4x
SMOKE PASS

## Smoke note
The F3c-T2 kit smoke (`handoff/steps/tests/step-f3c-t2/smoke.mjs`) is superseded by this kit's smoke, because the head line now says `F3c-T3`. It was not run and its kit folder was not edited.

## Shots
Committed under `handback/step-f3c-t3/r1/shots/`: `390-01-trial-c.png`, `390-02-crop-4x.png` (5 × 5 tiles from tile 18,1), `360-01-trial-c.png`, `360-02-crop-4x.png`, and the eight `390-sky-{screen,world}-pan{0,1}-{1x,4x}.png`.

## Proxy table
proxy only. One full default run of the CLI-built page (build.json commit is the code head above). No query string, so variants 0 then C, no fast flag, cap off, sky screen, order over. Headless, CSS 390×844, device pixel ratio 3. Headless rAF is about 60 Hz, so drawn-frame ms is CPU time in the callback and the drop counts are not phone numbers. Worst chunk rebuild (`chunkRebuildMs`) is 1.0 ms (C). Cold 0.6 ms, worst warm 1.0 ms, so the worst of all ten is a warm placement on this run. C heapMB 9.5 against variant 0 heapMB 9.5. C layerMB 6.8, layerBuilds 32. Every row is 600 or 601 frames and no row carries the cap flag. No context loss. On this run dropped@panel equals dropped@60Hz, because 1.5 × the 16.7 ms panel is 25.05 ms. The 4 ms gate is the phone's, not this proxy.
```
F3c-T3 · X11; Linux x86_64 · dpr 3 · 1170x2532 · s 5 · cap off · sky screen · order over
panel 16.7 ms (60 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel
variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag
0 still 601 0.2 0.3 0.8 12.7 | 1 1 of 600
0 pan 600 0.3 0.4 1.1 1.9 | 0 0 of 599
0 place 600 0.2 0.3 2.0 6.5 | 0 0 of 599
C still 600 0.4 1.3 3.5 45.9 | 307 307 of 599
C pan 600 0.4 1.4 4.1 7.6 | 322 322 of 599
C place 600 0.4 1.3 2.3 5.7 | 306 306 of 599
variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost
0 5.3 0.0 7 0 9.5 13.4 - no
C 5.3 6.8 7 32 9.5 94.9 1.0 no
C rebuild: cold 0.6 ms (first placement), worst warm 1.0 ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)
Android graphics memory: read it from the phone's developer options (not visible to a page)
```

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc also printed the two base notes that `behaviourId` does not exist on `Record<"id", unknown>`, under those TS7053 lines. `tsc -p tsconfig.json`: none, exit 0.

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py b86e699ab9822ad783128b197ea2ccc4a5535f81`: rule-8 findings: 0.
`tools/art-bake/**` is untouched. `body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. `tools/f3c-trial/sun.ts` blob `048a4eaea1cf5c3f370fdeb7a7a2c27d8bb217f4` and `build.ts` blob `0fe081f8b9a499118fa0ef42f4784ec7c30b1982` are unchanged. `src/**` is unchanged.

## Size
`git diff --numstat` from the base, excluding `handback/**` and `package-lock.json`: 191 additions and 20 deletions. Counted 211. The limit is 219. The hard gate is 400. Every file is at or under its cap. stat.txt is that diff's `--stat`.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/FLOOR | 1 | 1 | 2 | 2 |
| tests/tools/f3c-t3.test.ts | 57 | 0 | 57 | 57 |
| tools/f3c-trial/page.ts | 28 | 17 | 45 | 47 |
| tools/f3c-trial/rebuild.ts | 92 | 0 | 92 | 94 |
| tools/f3c-trial/table.ts | 4 | 1 | 5 | 7 |
| tools/f3c-trial/world.ts | 9 | 1 | 10 | 12 |
| total | 191 | 20 | 211 | 219 |

## Blobs
| File | Blob | Files-table prefix |
|---|---|---|
| tests/FLOOR | 85ce1508b00ada074b377cbf3091dac05a2bfc7e | 7ae5be655b03 (Ruling 9; this blob is the 1332 line) |
| tests/tools/f3c-t3.test.ts | c6812a45c9ce228c88d7a7d3a0aa0b2bd704282f | c6812a45c9ce |
| tools/f3c-trial/page.ts | 0db7f5d15e21ce3bc12f19b1210e62717ecf2035 | 0db7f5d15e21 |
| tools/f3c-trial/rebuild.ts | 865e0b8da7bf392040afb2cf32d32d8aaf489eec | 865e0b8da7bf |
| tools/f3c-trial/table.ts | 5a6a3c22e091d66beee658aa17899953ef805b68 | 5a6a3c22e091 |
| tools/f3c-trial/world.ts | 6f635937a02f3d1fec2b477d825b2cefb3aee299 | 6f635937a02f |

## Decisions
F3c-T2's Decisions still hold except where this step replaces the fresh raster and splits cold from warm. Variants, the 600-frame floor, the 30 s cap, and the measured panel are unchanged (guide Ruling 7) and are not renamed here. The shipped comments say Ruling 1 for the warm-up, Ruling 2 for the scratch, and Ruling 3 for the kinds map. The guide's numbered rulings are 2, 3, and 4 for those three. The comments are the shipped text; the blobs match, so they were not edited.
- `WARM_PX` 8, one 8 × 8 world-px rect per caster kind · tools/f3c-trial/rebuild.ts:5 · guide Ruling 2.
- `kindsOf` keeps the first object of each asset id · tools/f3c-trial/rebuild.ts:12 · guide Ruling 2. The demo kinds are house-red, oak-400, and oak-417.
- `warmRects` centres that square on the caster's padded box and clips it to the map · tools/f3c-trial/rebuild.ts:14-19 · guide Ruling 2.
- `warm()` runs `redo(r, false)` once per kind, so it is not counted in `layerBuilds` (the add is `counted ? 1 : 0`) · tools/f3c-trial/page.ts:49 and tools/f3c-trial/page.ts:54-56 · guide Ruling 2. C's layerBuilds stays 32 on the default run.
- The warm-up runs after the nine chunks are built and before the first measured placement · tools/f3c-trial/page.ts:100-101 · guide Ruling 2.
- One scratch per link, `new ImageData(CHUNK_PX, CHUNK_PX)`, `CHUNK_PX` is `16 * TILE` (512) · tools/f3c-trial/page.ts:41 and tools/f3c-trial/page.ts:14 · guide Ruling 3, Law 13. 512 × 512 × 4 bytes = 1 MiB. Every redraw, including the warm-up, writes into it and `putImageData`s the top-left `w × h`. It holds no state between redraws: each redraw clears its own rows first.
- Why it is bounded: one buffer per link, size fixed by the chunk size, not by the map, the object count, or the number of placements. T2 r1's `bufs` was one full-chunk buffer per chunk. C's memory on the proxy run is layerMB 6.8 plus this 1.0 MiB, inside the plan's 8 MiB.
- A redraw wider or taller than the plate throws `f3c-trial: a <w> x <h> redraw is over the <width> x <height> scratch` and does not draw · tools/f3c-trial/rebuild.ts:87-89 · guide Ruling 3.
- `put()` still builds an `ImageData` for the boot shade, the shaft tile, and the unit stamps · tools/f3c-trial/page.ts:27 · that is the existing path, not a second scratch. Boot of the nine chunks still calls `shade()` · tools/f3c-trial/page.ts:38 · guide Ruling 1.
- `kinds` is one caster template per asset id, read once at `trialWorld`, bounded by the project's asset count, not a pixel cache · tools/f3c-trial/world.ts:40 · guide Ruling 4.
- `ORIGIN` is `{ x: 0, y: 0 }`, the foot a kind is read at · tools/f3c-trial/world.ts:17 · guide Ruling 4.
- An asset id missing from `kinds` falls back to `castAt` · tools/f3c-trial/world.ts:44 · guide Ruling 4.
- `CLEAR` is 0, an empty pixel's alpha · tools/f3c-trial/rebuild.ts:7 · guide Ruling 4. It is the right-hand side of `p[0] ?? CLEAR` and `p[1] ?? CLEAR` (tools/f3c-trial/rebuild.ts:31-32), `cross[m] ?? CLEAR` (tools/f3c-trial/rebuild.ts:70), and `into[i + 3] ?? CLEAR` (tools/f3c-trial/rebuild.ts:73).
- `NO_POINT` is `[0, 0]` · tools/f3c-trial/rebuild.ts:8 · guide Ruling 4. It is the right-hand side of `s[1][i] ?? NO_POINT` (tools/f3c-trial/rebuild.ts:30), `s[1][e] ?? NO_POINT` (tools/f3c-trial/rebuild.ts:60), and the previous-point read (tools/f3c-trial/rebuild.ts:61).
- `NO_MS` is 0 · tools/f3c-trial/page.ts:15 · guide Ruling 5. It is the right-hand side of `run.chunkMs ?? NO_MS` (tools/f3c-trial/page.ts:85) and `run.warmMs ?? NO_MS` (tools/f3c-trial/page.ts:87).
- `coldMs` is the first placement's whole update (`run.placed === 0` in the loop body, before the for-increment). `warmMs` is the worst of placements 2–10. `chunkMs` stays the worst of all ten · tools/f3c-trial/page.ts:85-87 · guide Ruling 5.
- The cold/warm line prints only when both are numbers, after the memory rows · tools/f3c-trial/table.ts:19 and tools/f3c-trial/table.ts:34-35 · guide Ruling 5. The header and the readout say `F3c-T3` · tools/f3c-trial/page.ts:109 and tools/f3c-trial/page.ts:120.
- `shadeInto` writes the same bytes as `shade()`. The shipped test checks that. No second scratch, no per-chunk buffer, no time-slicing (guide Ruling 6).

## Helpers & self-review
- The guide's diff fence was applied with `git apply`. The shipped test was copied from the kit. `sha256sum -c` of handoff/steps/tests/step-f3c-t3/SHA256SUMS: all four kit files OK. The SHA256SUMS file itself is sha256 35cb3022363578fc364697e0e13418e0e862e27791acba002faaa5c8b7ff83a2.
- `npm ci` and `npm run green`. The green stdout was not committed.
- The plant scripts named above, each caught and restored.
- handoff/steps/tests/step-f3a-pictures/rule8-scan.py: rule-8 findings 0.
- A local Playwright runner (sandbox headless Chromium, sandbox Playwright) drove the 25 smokes one script at a time, the kit smoke, and one full default run of the built page.
- While the step was open, origin/main moved to the G2 merge. The six-file commit was made on that parent with `tests/FLOOR` 1332 (Ruling 9). A review helper was started and stopped; it left no commit of its own.
- Self-review: Acceptance green 1332/0 with check:floor and check:diff done; shipped test byte-identical done; blobs match the Files table except `tests/FLOOR` under Ruling 9, and nothing else changed done; tsc the three base errors and root tsc none done; eslint and check:law done; plants 21/21 and every earlier set restored, stale sets named and not used as gates done; 25 smokes and the kit smoke 20 ok done; Rule 8 0 done; size 211 of 219 done; shots under handback/step-f3c-t3/r1/shots done; proxy table with the cold/warm line, C heap against 0, and C layerMB done; path gate run before the hand-back commit; `src/**`, maker, play-stage, art-bake, export, sun.ts, build.ts, data, fixtures, docs, and kit folders unchanged done. No test-output log. No stored field, no dependency, no time-slicing, no second scratch.
