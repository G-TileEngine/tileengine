# Hand-back step-f3c-t2 r1
Step file: docs/maker/steps/step-f3c-t2.md (r2, sha256 db605bc5bcb844afe332bdbfd7ea4c5dc86b929ecc6b45340e8b57f7617ca391, 238 lines)
Base commit: 767384716f098367c367b67caf60c79832e9af53 (kit push; code-equal to ae4098de9956afc30fad48f2097a19235a8bb1cd)     Head commit: b7b2f9e12471d1a96a2cade5d71475e1b1e1ec17     Tree: ae959e8cf4e2033a554f36ac8ffd422c9cb29ead     Branch: step/step-f3c-t2-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
See changed-files.txt (5 paths, the Files list). No other path changed.

## Green
Code head: b7b2f9e12471d1a96a2cade5d71475e1b1e1ec17
Code tree: ae959e8cf4e2033a554f36ac8ffd422c9cb29ead
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1314
ℹ suites 0
ℹ pass 1314
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
The run's stdout was a file, so the reporter printed the same seven lines with a `#` prefix (`# tests 1314`, `# suites 0`, `# pass 1314`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`).
typecheck: exit 0    lint: exit 0    deps: exit 0 (181 modules, 512 dependencies)    check:state: exit 0    check:law: exit 0
No failing tests. Floor 1311 + 3 = 1314. Both shipped tests are byte-identical to the kit (sha256 6f5265bfc4fbe7b0ea66efe4e7044395740bd7bc0e34d4cd2345b5cc68f4989b and 7923cfb810a6c181209f8cbff42ed3b56a42d1980869f3a1bb0334d618e94c33). Green ran on this source before the code commit.

## Plants
handoff/steps/tests/step-f3c-t2/plants-f3c-t2.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f3c-t/plants-f3c.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught. Every file it touched was restored.
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. Every file it touched was restored.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The kit files were not edited.

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. A first runner mis-read its arguments, so those 25 did not start; the counts below are the rerun. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number.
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

This kit's smoke (`handoff/steps/tests/step-f3c-t2/smoke.mjs`), 18 ok lines and SMOKE PASS:
ok   1 rows @390: 0/still:38 0/pan:30 0/place:31 C/still:26 C/pan:17 C/place:18
ok   2 order @390: p50<=p95<=p99<=max
ok   3 memory @390: 0 layerMB 0.0 layerBuilds 0 · C layerMB 6.8 layerBuilds 32
ok   4 chunk rebuild @390: C 2.8 ms
ok   5 context @390: no loss, head and tail lines
ok   6 panel @390: panel 16.7 ms (60 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel
ok   7 quiet @390: ok
ok   8 shots @390: s 5 cam 523,0
ok   1 rows @360: 0/still:54 0/pan:33 0/place:30 C/still:33 C/pan:16 C/place:17
ok   2 order @360: p50<=p95<=p99<=max
ok   3 memory @360: 0 layerMB 0.0 layerBuilds 0 · C layerMB 6.7 layerBuilds 32
ok   4 chunk rebuild @360: C 2.1 ms
ok   5 context @360: no loss, head and tail lines
ok   6 panel @360: panel 16.7 ms (60 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel
ok   7 quiet @360: ok
ok   8 shots @360: s 5 cam 532,0
ok   9 A behind ?variants=A @390: 3 A rows, layerBuilds 102
ok   10 sky pairs @390: screen and world, pan 0 and 1, 1x and 4x
SMOKE PASS

## Smoke note
The F3c-T kit smoke (`handoff/steps/tests/step-f3c-t/smoke.mjs`) is superseded by this kit's smoke, because the default plan is 0 then C and no longer includes A. It was not run and its kit folder was not edited.

## Shots
Committed under `handback/step-f3c-t2/r1/shots/`: `390-01-trial-c.png`, `390-02-crop-4x.png` (5 × 5 tiles from tile 18,1), `360-01-trial-c.png`, `360-02-crop-4x.png`, and the eight `390-sky-{screen,world}-pan{0,1}-{1x,4x}.png`.

## Proxy table
proxy only. One full default run of the CLI-built page (build.json commit is the code head above). No query string, so variants 0 then C, no fast flag, cap off, sky screen, order over. Headless, CSS 390×844, device pixel ratio 3. Headless rAF is about 60 Hz, so drawn-frame ms is CPU time in the callback and the drop counts are not phone numbers. Worst chunk rebuild is 1.0 ms (C). C heapMB 9.5 against variant 0 heapMB 9.5. C layerMB 6.8. Every row is 600 frames and no row carries the cap flag. On this run dropped@panel equals dropped@60Hz, because 1.5 × the 16.7 ms panel is 25.05 ms.
```
F3c-T2 · X11; Linux x86_64 · dpr 3 · 1170x2532 · s 5 · cap off · sky screen · order over
panel 16.7 ms (60 Hz), the median rAF gap of 0 still; dropped = a gap over 1.5 x panel
variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag
0 still 600 0.3 0.5 1.9 12.4 | 10 10 of 599
0 pan 600 0.3 1.1 4.7 9.9 | 33 33 of 599
0 place 600 0.3 0.5 3.5 10.1 | 17 17 of 599
C still 600 0.3 0.6 1.9 68.4 | 153 153 of 599
C pan 600 0.4 0.6 1.5 2.2 | 142 142 of 599
C place 600 0.3 0.6 0.8 1.6 | 92 92 of 599
variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost
0 5.3 0.0 7 0 9.5 13.4 - no
C 5.3 6.8 7 32 9.5 119.1 1.0 no
Android graphics memory: read it from the phone's developer options (not visible to a page)
```

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc also printed the two base notes that `behaviourId` does not exist on `Record<"id", unknown>`, under those TS7053 lines. `tsc -p tsconfig.json`: none, exit 0.

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 767384716f098367c367b67caf60c79832e9af53`: rule-8 findings: 0.
`tools/art-bake/**` is untouched. `body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. `tools/f3c-trial/world.ts` and `build.ts` and `src/**` are unchanged.

## Size
`git diff --numstat` from the kit-push, excluding `handback/**` and `package-lock.json`: 119 additions and 25 deletions. Counted 144. The limit is 150. The hard gate is 400. Every file is at or under its cap. The trial was 144. stat.txt is that diff's `--stat`.
Counted 144 is over the 60–90 lines the CEO was told: about half are the new tests, and the rest is the dirty-rect, 600-frame, measured-panel and default-variant wiring.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/f3c-t2.test.ts | 51 | 0 | 51 | 51 |
| tests/tools/f3c-trial.test.ts | 4 | 4 | 8 | 8 |
| tools/f3c-trial/page.ts | 27 | 15 | 42 | 44 |
| tools/f3c-trial/sun.ts | 19 | 0 | 19 | 21 |
| tools/f3c-trial/table.ts | 18 | 6 | 24 | 26 |
| total | 119 | 25 | 144 | 150 |

## Blobs
| File | Blob | Files-table prefix |
|---|---|---|
| tests/tools/f3c-t2.test.ts | 35cf3ce9917e0ccf8428100f12315a86932206b3 | 35cf3ce9917e |
| tests/tools/f3c-trial.test.ts | b4eace21a2f6957b30f243947faedf662bf9c64e | b4eace21a2f6 |
| tools/f3c-trial/page.ts | 1818f76681b89eb5fd0f65302953839b711a1772 | 1818f76681b8 |
| tools/f3c-trial/sun.ts | 048a4eaea1cf5c3f370fdeb7a7a2c27d8bb217f4 | 048a4eaea1cf |
| tools/f3c-trial/table.ts | 039ca90e2d2f621dcdb95826c85327d3c417100e | 039ca90e2d2f |

## Decisions
F3c-T's Decisions still hold except the three this step replaces: `DROP.hz120` 12.5, the default variants, and the one-way pan. `??` fallbacks this step did not rewrite are unchanged from that note.
- `FLOOR` 600 and `CAP_MS` 30 000 · tools/f3c-trial/table.ts L9 · Ruling 5.
- `ends` returns capped when elapsed ≥ cap, else done only when elapsed ≥ min time and frames ≥ floor and ready, else run · tools/f3c-trial/table.ts L11–L12 · Ruling 5.
- Still 10 s, pan 6 s, place 5 s · tools/f3c-trial/page.ts L14 `MS` · Ruling 5, copied.
- Place is ready only after all ten `PLACE` entries · tools/f3c-trial/page.ts L99 · Ruling 5.
- `?fast=1` scales every time by 0.1, including the cap (3 s), and `MIN_FRAMES` is 0; otherwise `MIN_FRAMES` is `FLOOR` · tools/f3c-trial/page.ts L12 and L14, cap passed as `CAP_MS * SCALE` at L99 · Ruling 7.
- `?soak` on C still ends at the soak time only (no frame floor, no cap) · tools/f3c-trial/page.ts L96 and L99 · Ruling 7.
- `panK` ping-pongs 0..1, one way per `panMs` (6 s times the scale) · tools/f3c-trial/table.ts L15, called at tools/f3c-trial/page.ts L71 · Ruling 6 (EA choice over scaling to the run length).
- `MS["pan"] ?? 1` if the pan duration were missing · tools/f3c-trial/page.ts L71 · carried fallback, now the `panK` period.
- `MS[cond] ?? 0` if a condition duration were missing · tools/f3c-trial/page.ts L99 · carried fallback, now the `ends` minimum.
- `plan[at] ?? ["C", "still"]` past the plan · tools/f3c-trial/page.ts L70 and L96 · carried fallback.
- `PLACE[run.placed] ?? [0, 0]` and oak id `?? ""` · tools/f3c-trial/page.ts L74 · carried fallbacks.
- `DROP.panel` 1.5 times the measured interval; `DROP.hz60` 25 ms; `dropped@120Hz` is removed · tools/f3c-trial/table.ts L4 and L30 · Ruling 8.
- Panel interval is the p50 rAF gap of the 0 still row, or of `rows[0]` when that row is absent (`?? rows[0]`), and a missing `gaps` is `[]` (`?.gaps ?? []`); a 0 ms panel prints 0 Hz · tools/f3c-trial/table.ts L17 and L27 · Ruling 8.
- Empty `stats` percentiles and max are 0 · tools/f3c-trial/table.ts L21–L22 · unchanged `??`, still the table's empty-row fallback.
- Default variants `"0C"` (`param ?? "0C"`); `?variants=` keeps any of 0, A, C in that order · tools/f3c-trial/table.ts L7, called at tools/f3c-trial/page.ts L20 · Ruling 9.
- A shot query still forces a single C still plan · tools/f3c-trial/page.ts L20 · carried.
- `heapMB` is the JS heap sample at the end of the variant (the last rAF), not a running max; if the browser exposes no heap, the previous value stays (fresh starts at null, printed `n/a`) · tools/f3c-trial/page.ts L97 and L21 · Ruling, heap line in the Decisions note.
- `chunkRebuildMs` is the worst whole placement, from just before the object is added to just after the last touched chunk's `putImageData` · tools/f3c-trial/page.ts L74–L77 · Ruling 4.
- `boxOf` pads the union of shape boxes by 1 px; no shapes returns the empty rect `[0, 0, 0, 0]` · tools/f3c-trial/sun.ts L49–L50 · Ruling 2.
- `dirtyRects` clips that box to every 16-tile chunk it meets (`CHUNK_PX` 16 × 32) and to the map; a chunk is touched only when both clipped sides are > 0 · tools/f3c-trial/sun.ts L53–L58 and tools/f3c-trial/page.ts L13 and L41 · Ruling 2.
- `meets` is true when any shape box overlaps the rect · tools/f3c-trial/sun.ts L61–L62 · Ruling 2.
- The update shades only the casters that meet the rect, into a fresh raster the size of the rect, then `putImageData(img, dx, dy)` on the existing chunk canvas · tools/f3c-trial/page.ts L44–L45 · Ruling 2.
- A missing chunk canvas or a missing 2D context skips that put (no new canvas, no per-chunk JS-heap pixel cache) · tools/f3c-trial/page.ts L43 · Ruling 2.
- Each such put counts one `layerBuilds` · tools/f3c-trial/page.ts L46 · kept with the existing `put` counter.
- The flag text `CAPPED-30s-UNDER-600` is printed only when the row is capped and its frame count is under `FLOOR` · tools/f3c-trial/table.ts L30 · Ruling 5.

## Helpers & self-review
- Read-only helper 7f892630-eb78-43c1-b453-5ed50d2d600b: checked the five blobs, both kit-test sha256s, counted 144 on only those paths, `body.ts`, unchanged `world.ts` and `build.ts` and `src/**` (stored Blend still `normal | add`), no `bufs`, and that `touch()` shades the dirty rect and `putImageData`s it. It listed every `??` as changed or unchanged. PASS. It did not edit.
- handoff/steps/tests/step-f3c-t2/plants-f3c-t2.py and the nine earlier plant scripts (F3c-T, F3b, F4a, F3a, F2b, F2a2b, F2a2a, F2a1, F0c): each set caught and restored.
- handoff/steps/tests/step-f3a-pictures/rule8-scan.py: rule-8 findings 0.
- `sha256sum -c` of handoff/steps/tests/step-f3c-t2/SHA256SUMS: all four kit files OK. The SHA256SUMS file itself matches sha256 dc5a8303936cdae6e90e33b384cc686bd325af832db856b75e3928ab19aa8b86.
- An inline Python extractor took the guide's diff fence; `git apply --check` then `git apply`. The two kit tests were copied verbatim.
- An inline Python ran the ten plant scripts and compared the git diff and status snapshot after each.
- A local Playwright runner (sandbox headless Chromium, sandbox Playwright) drove the kit smoke, the 25 smokes one script at a time, and the full default run of the built page.
- `npm ci` and `npm run green`. The green stdout was a file and was not committed.
- Cited docs were checked by sha256 and not edited: docs/qa/step-f3c-t-phone-tables.md, docs/rebuild/step-f3c-t.md, docs/maker/steps/step-f3c-t.md, docs/maker/ux/maker-overhaul-plan.md, BUILD_GUIDE.md.
- Self-review: Acceptance green 1314/0 done; both shipped tests byte-identical done; blobs match the Files table and nothing else changed done; tsc the three base errors and root tsc none done; eslint and check:law done; plants 18/18 and every earlier set restored done; 25 smokes and the kit smoke 18 ok done; Rule 8 0 done; size 144 of 150, over 90 stated done; shots under handback/step-f3c-t2/r1/shots done; proxy table with worst chunk rebuild, C heap against 0, and C layerMB done; path gate run before the hand-back commit; `src/**`, maker, play-stage, art-bake, export, world.ts, build.ts, data, fixtures, docs and kit folders unchanged done. No test-output log. No stored field, no dependency, no time-slicing.
