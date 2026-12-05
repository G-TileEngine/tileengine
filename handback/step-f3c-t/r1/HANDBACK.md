# Hand-back step-f3c-t r1
Step file: docs/maker/steps/step-f3c-t.md (r2, sha256 8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9, 513 lines)
Base commit: d3aa6de67f327137b1937e71f575cdb9ed3327f5 (kit push; code-equal to 9de0b03b765dbf90d80f4f9254237059e85d4370)     Head commit: 2f44e3c612aab96cdf1f57f0a219964362b5c587     Tree: 66143d8a491d75c9b6b317ad1699dfb159a07ad3     Branch: step/step-f3c-t-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
See changed-files.txt (the eight Files-list paths). No other path changed. stat.txt is the diff stat against the kit-push, excluding handback and package-lock.json.

## Green
Code head: 2f44e3c612aab96cdf1f57f0a219964362b5c587
Code tree: 66143d8a491d75c9b6b317ad1699dfb159a07ad3
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1311
ℹ suites 0
ℹ pass 1311
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
The run's stdout was a file, so the reporter printed the same seven lines with a `#` prefix (`# tests 1311`, `# suites 0`, `# pass 1311`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`).
typecheck: exit 0    lint: exit 0    deps: exit 0 (181 modules, 512 dependencies)    check:state: exit 0    check:law: exit 0
No failing tests. Floor 1304 + 7 = 1311. The shipped test is byte-identical to the kit (sha256 7819ca2a8afbc84793a0102451e550b49ff5e25ee862849c3feda4aebfe48137). Green ran on this source before the code commit.

## Plants
handoff/steps/tests/step-f3c-t/plants-f3c.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught. Every file it touched was restored.
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. Every file it touched was restored.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The kit files were not edited. F1's plants were not run (stale on the base, as the earlier guides say). The tree snapshot matched after every set.

## Smoke
Each of the 25 ran as its own script, at 390 and at 360. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number.
s0-play-input: 7 ok @390, 7 ok @360 (14), TOUCH SMOKE PASS.
s10b-effect-data: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10c-effect-editor: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s10d-builtin-effects: 4 ok @390, 4 ok @360 (8), SMOKE PASS.
s11a-export-mvp: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11a2-ready-sheet: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Rerun alone after the first attempt found its port busy (three scripts had been started together).
s11b-debug-apk: 3 ok @390, 3 ok @360 (6), SMOKE PASS.
s11c1-budgets: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Rerun alone after the same port clash.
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
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Run after the checkpoint fixture was restored (s6c's smoke rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj` and does not put it back).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Run after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Run after the same restore.
Screenshots the smokes wrote under other `handback/` folders were restored or removed.

Kit smoke (`handoff/steps/tests/step-f3c-t/smoke.mjs`), 15 ok lines and SMOKE PASS:
ok   1 rows @390: 0/still:19 0/pan:14 0/place:28 A/still:5 A/pan:2 A/place:2 C/still:19 C/pan:10 C/place:6
ok   2 order @390: p50<=p95<=p99<=max
ok   3 memory @390: 0 layerMB 0.0 layerBuilds 0 · A layerMB 1.4 layerBuilds 46 · C layerMB 6.8 layerBuilds 32
ok   4 chunk rebuild @390: C 30.9 ms
ok   5 context @390: no loss, head and tail lines
ok   6 quiet @390: ok
ok   7 shots @390: s 5 cam 523,0
ok   1 rows @360: 0/still:52 0/pan:20 0/place:28 A/still:7 A/pan:4 A/place:3 C/still:16 C/pan:12 C/place:7
ok   2 order @360: p50<=p95<=p99<=max
ok   3 memory @360: 0 layerMB 0.0 layerBuilds 0 · A layerMB 1.2 layerBuilds 66 · C layerMB 6.7 layerBuilds 32
ok   4 chunk rebuild @360: C 16.2 ms
ok   5 context @360: no loss, head and tail lines
ok   6 quiet @360: ok
ok   7 shots @360: s 5 cam 532,0
ok   8 sky pairs @390: screen and world, pan 0 and 1, 1x and 4x
SMOKE PASS

## Shots
Committed under `handback/step-f3c-t/r1/shots/`, from the kit smoke: `390-01-trial-c.png` and `360-01-trial-c.png` (the frozen C view), `390-02-crop-4x.png` and `360-02-crop-4x.png` (5 × 5 tiles from tile 18,1: the red house, the crop oak's shadow over the house, unit 0's lane beside them), and the eight sky shots `390-sky-{screen,world}-pan{0,1}-{1x,4x}.png`.

## Sky decision
Ruling 9, by eye, on those eight shots. At 4× the dither is whole pixels in both modes (crisp Bayer blocks, densest at the top step, gone by the next row), and it does not shimmer between pan 0 and pan 1. At 1×, screen stays locked to the top of the frame while the roofs and tree tops slide one tile, so the band does not swim with them. World stays locked to those same tree tops and roof edges (it moves with the world) and does not shimmer. Both pass. U3: if both pass, take screen. Kept `?sky` default screen.

## Proxy table
proxy only. One full desktop run of the CLI-built page (build.json names the code head above; no `?fast=1`). Desktop viewport 1280×800 CSS, device pixel ratio 1. Headless rAF runs at about 60 Hz, so a gap over 12.5 ms counts as a 120 Hz drop here and is not a phone number. Drawn-frame ms is CPU time in the callback. Variant A rebuilds the view-sized shade on every drawn frame, so its milliseconds on this desktop view are not phone numbers.
```
F3c-T · X11; Linux x86_64 · dpr 1 · 1280x800 · s 2 · cap off · sky screen · order over
variant cond  frames p50 p95 p99 max | dropped@120Hz dropped@60Hz of gaps
0 still 584 0.3 0.9 2.8 9.3 | 583 19 of 583
0 pan 339 0.4 3.1 7.0 9.3 | 338 21 of 338
0 place 301 0.3 0.5 1.7 5.2 | 300 0 of 300
A still 33 252.1 422.1 660.6 660.6 | 32 32 of 32
A pan 24 220.9 414.5 487.0 487.0 | 23 23 of 23
A place 35 117.1 234.9 249.5 249.5 | 34 34 of 34
C still 497 0.4 2.5 8.3 186.9 | 496 79 of 496
C pan 269 0.6 3.6 5.7 7.3 | 268 79 of 268
C place 239 0.4 5.0 11.0 22.5 | 238 54 of 238
variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost
0 5.8 0.0 8 0 9.5 10.5 - no
A 5.8 3.0 8 378 9.5 692.0 - no
C 5.8 7.4 8 32 9.5 238.5 19.7 no
Android graphics memory: read it from the phone's developer options (not visible to a page)
```

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three error lines, plus the two "Property does not exist" notes tsc prints under the same TS7053 lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
`tsc -p tsconfig.json`: none, exit 0. eslint `--max-warnings 0`: clean (the lint step of green).

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py d3aa6de67f327137b1937e71f575cdb9ed3327f5`: rule-8 findings: 0.
`tools/art-bake/**` is untouched. `body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`.

## Size
`git diff --numstat` from the kit-push, excluding `handback/**` and `package-lock.json`: 388 additions and 4 deletions. Counted 392. The limit is 400. The hard gate is 400. Every file is at or under its cap. The trial was 392. stat.txt is that diff's stat. No line was wrapped, split or joined to fit.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| src/runtime/canvas/canvas2d.ts | 3 | 3 | 6 | 6 |
| src/runtime/render/types.ts | 2 | 1 | 3 | 3 |
| tests/tools/f3c-trial.test.ts | 81 | 0 | 81 | 83 |
| tools/f3c-trial/build.ts | 39 | 0 | 39 | 40 |
| tools/f3c-trial/page.ts | 120 | 0 | 120 | 123 |
| tools/f3c-trial/sun.ts | 73 | 0 | 73 | 74 |
| tools/f3c-trial/table.ts | 24 | 0 | 24 | 24 |
| tools/f3c-trial/world.ts | 46 | 0 | 46 | 47 |
| total | 388 | 4 | 392 | 400 |

## Blobs
Each counted file's blob (`git hash-object`) against the Files table. Prefixes match; full blobs below.
src/runtime/canvas/canvas2d.ts `5267baf762c3e382b5212df159fd6d679e6db849` (table `5267baf762c3`)
src/runtime/render/types.ts `a5cf8125a5e72121143452bfe7cbc9ff978cfb14` (table `a5cf8125a5e7`)
tests/tools/f3c-trial.test.ts `dfe003dd6364ab07a7ca4d56e047f7dcb0541198` (table `dfe003dd6364`)
tools/f3c-trial/build.ts `0fe081f8b9a499118fa0ef42f4784ec7c30b1982` (table `0fe081f8b9a4`)
tools/f3c-trial/page.ts `04ca07528a6116f30eb14c9f5c94f0574343d798` (table `04ca07528a61`)
tools/f3c-trial/sun.ts `749d5db6871e77e25c2359983bdd6ab1101e190a` (table `749d5db6871e`)
tools/f3c-trial/table.ts `273f3ed5ec9d1d668cd7640e59b8bb4281539fc8` (table `273f3ed5ec9d`)
tools/f3c-trial/world.ts `e1549d1eb86e72488d73971d3cf2e13d720b0d64` (table `e1549d1eb86e`)

## Decisions
Law 12. Every default below is kept from the guide (copied unchanged). One line each: value, where, source. Stored `Blend` is unchanged at src/types/core-types.ts L357: `"normal" | "add"` (Ruling 2; `multiply` is engine-internal only). `DrawOp` is `"normal" | "add" | "multiply"` at src/runtime/render/types.ts L15. `paint` maps `add` to `lighter` and `multiply` to `multiply`, and any other op to `""` (leave source-over), then resets to `source-over` in `finally` when a mode was set (src/runtime/canvas/canvas2d.ts L41 and L46).

- A32 cast 8, contact 12, grade 2, vignette [2, 4, 6], shaft [2, 4], sky 6. tools/f3c-trial/sun.ts L6. D4.
- alpha8 = min(255, a32 × 8). tools/f3c-trial/sun.ts L11. D4.
- INK shade [30, 20, 36], grade [255, 214, 160], vignette [30, 20, 36], shaft [255, 240, 192], sky [214, 232, 255]. tools/f3c-trial/sun.ts L7. Guide.
- RINGS [0.75, 0.85, 0.95]. tools/f3c-trial/sun.ts L9. Ruling 7.
- SHAFT period 128, core 8, edge 16. tools/f3c-trial/sun.ts L9. Ruling 8.
- BAYER 4 × 4 order [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]. tools/f3c-trial/sun.ts L10. Ruling 9.
- Sky: 8 steps, coverage 16 − 2·step, one tile tall. tools/f3c-trial/sun.ts L68–L69. Ruling 9.
- Polygon vertex missing: [0, 0]. tools/f3c-trial/sun.ts L17 (`?? [0, 0]`, twice). Guide.
- Shape point coordinate missing: 0. tools/f3c-trial/sun.ts L25 (`p[0] ?? 0`, `p[1] ?? 0`). Guide.
- Existing shade alpha missing: 0, and overlaps keep the larger alpha (skip when the pixel is already at least this caster's alpha). tools/f3c-trial/sun.ts L37. Ruling 3, max merge.
- Pixel test uses the pixel centre `(x + 0.5, y + 0.5)`. tools/f3c-trial/sun.ts L37. Ruling 3. y is down (foot origin, sun.ts L3).
- Vignette step missing: 0. tools/f3c-trial/sun.ts L59 (`A32.vignette[v - 1] ?? 0`). Guide.
- Grade and vignette ink channel missing: 0. tools/f3c-trial/sun.ts L60 (`INK.grade[ch] ?? 0`, `INK.vignette[ch] ?? 0`). Guide.
- Bayer index missing: 0. tools/f3c-trial/sun.ts L68 (`?? 0`). Guide.
- Unknown manifest row: `{}`. tools/f3c-trial/world.ts L22 (`rowOf` `?? {}`). Ruling 3.
- Manifest `assets` missing or not a list: no rows. tools/f3c-trial/world.ts L21. Guide.
- Asset meta that is not an object: the id is used as the name key. tools/f3c-trial/world.ts L20. Guide.
- Picture size missing: width 0 and height 0. tools/f3c-trial/world.ts L23 (`?? 0`, twice). Guide.
- Ground id missing: `""`. tools/f3c-trial/world.ts L24 (`ids["ground-32"] ?? ""`). Guide.
- Retiled tiles missing: `[]`. tools/f3c-trial/world.ts L26 (`?? []`). Guide.
- House id and crop oak id missing: `""`. tools/f3c-trial/world.ts L29 (twice). Guide.
- Placed oak id missing: `""`. tools/f3c-trial/world.ts L34. Guide.
- Absent `k`, or `k` not a number: 1. tools/f3c-trial/world.ts L36. Ruling 3.
- Absent or non-list `shadow`: no shapes (`[]`). tools/f3c-trial/world.ts L36. Ruling 3.
- Unit offset dx or dy missing: 0. tools/f3c-trial/world.ts L38 (`?? 0`, twice). Guide.
- Unit kind name missing: `""`, and that sprite id missing: `""`. tools/f3c-trial/world.ts L42 (twice). Guide.
- SIZE 40, TILE 32, OAKS 100, PONDS (3, 18) and (22, 24), POND 14. tools/f3c-trial/world.ts L10. Guide.
- HOUSES ten cells, first (19, 2). tools/f3c-trial/world.ts L11. Guide.
- CROP oak (20, 2), lane (18, 3). tools/f3c-trial/world.ts L13. Guide.
- PLACE ten chunk centres. tools/f3c-trial/world.ts L15. Ruling 5.
- Ten unit lanes, the first the crop lane. tools/f3c-trial/world.ts L39. Guide.
- Six unit kinds in turn: knight, archer, cleric, villager, merchant, wolf. tools/f3c-trial/world.ts L16. Guide.
- 4-tile ping-pong in 8 s, action `walk`, facing E then W, alive true, dy 0. tools/f3c-trial/world.ts L41–L42. Guide.
- No oak on row 0 (`r < 1`). tools/f3c-trial/world.ts L32. Guide.
- mapSeed 1; the world starts with no units and no overlays; the ground layer is visible and not above units. tools/f3c-trial/world.ts L44. Guide.
- Empty percentile sample: 0. tools/f3c-trial/table.ts L9 (`?? 0`). Guide.
- Empty max: 0. tools/f3c-trial/table.ts L10 (`?? 0`). Guide.
- Percentile index is floor(n · q), clamped to the last sample. tools/f3c-trial/table.ts L9. Ruling 10.
- DROP 12.5 ms at 120 Hz and 25 ms at 60 Hz. tools/f3c-trial/table.ts L4. Ruling 10.
- `?sky` missing falls back to `?shot`, and anything other than `world` is screen. tools/f3c-trial/page.ts L12. Ruling 9, U3.
- `?order` other than `under` is over (shade in `wash`). tools/f3c-trial/page.ts L12. Ruling 6.
- `?fast=1` scales durations by 0.1; otherwise scale is 1. tools/f3c-trial/page.ts L12. Ruling 5 (smokes only).
- `?pan` missing: 0. tools/f3c-trial/page.ts L13 (`?? 0`). Guide.
- `?soak` missing: 0 (no soak). tools/f3c-trial/page.ts L13 (`?? 0`). Ruling 10.
- Chunk is 16 tiles (512 px). tools/f3c-trial/page.ts L13. Ruling 4.
- A placement every 300 ms. tools/f3c-trial/page.ts L13. Ruling 5.
- Still 10 s, pan 6 s, place 5 s. tools/f3c-trial/page.ts L14. Ruling 5 (r2: place is 5 s).
- Sheet width or height missing: 1. tools/f3c-trial/page.ts L30 (`?? 1`, twice). Guide.
- Plan index past the end: variant `C`, condition `still`. tools/f3c-trial/page.ts L59 and L85 (`?? ["C", "still"]`). Guide.
- Pan duration missing: 1 ms, so the pan fraction stays defined. tools/f3c-trial/page.ts L60 (`MS["pan"] ?? 1`). Guide.
- Placement index past PLACE: cell (0, 0). tools/f3c-trial/page.ts L63 (`?? [0, 0]`). Guide.
- Placed oak id missing: `""`. tools/f3c-trial/page.ts L64. Guide.
- Chunk rebuild time starts at 0 when a C placement is timed. tools/f3c-trial/page.ts L66 (`chunkMs ?? 0`). Guide.
- A picture id missing from both maps: reject; the resolved picture missing again: `{}`. tools/f3c-trial/page.ts L72 (two `??` onto the layer map, then `?? {}`). Guide.
- Variant missing at boot: `C`. tools/f3c-trial/page.ts L77 (`?? "C"`). Guide.
- `?cap=60` sets capFps 60; otherwise the cap is off. tools/f3c-trial/page.ts L81 and L97. Ruling 10.
- Condition duration missing: 0. tools/f3c-trial/page.ts L85 (`MS[cond] ?? 0`). Guide.
- Heap sample starts at 0 when the browser exposes a used-heap number. tools/f3c-trial/page.ts L86 (`heap ?? 0`). Ruling 10 (`n/a` when it does not).
- Driver draw count missing: 0. tools/f3c-trial/page.ts L102 and L104 (`?? 0`). Guide.
- Board clear `#0d1220`. tools/f3c-trial/page.ts L81, and the page background in the HTML string. tools/f3c-trial/build.ts L7. Guide.
- Canvas backing = round(CSS size × devicePixelRatio). The env has no ResizeObserver. Scale is play-stage's floorS. tools/f3c-trial/page.ts L39–L45. Ruling 11.
- Unit stamps sit on the rounded foot. tools/f3c-trial/page.ts L55. Ruling 11.
- Camera before the first fit: x 0, y 0, s 1, pad 0. tools/f3c-trial/page.ts L23. Guide.
- BAD matches `tools/maker` or `catalogue.json`. tools/f3c-trial/build.ts L9. Ruling 12.
- The phone page is the HTML string (full-screen board, readout, Copy button). tools/f3c-trial/build.ts L7. Ruling 12.
- build.json fields: commit, node, entry (`index.html`), files. tools/f3c-trial/build.ts L27. Ruling 12.
- `build()` root defaults to play-stage's ROOT. tools/f3c-trial/build.ts L10. Guide.
- CLI commit omitted: HEAD, and refuse rejects a commit that is not HEAD. tools/f3c-trial/build.ts L36–L37 (`process.argv[3] ??` HEAD). Ruling 12.
- CLI out omitted is refused as usage; the later `out ?? ""` is only reached when out is set. tools/f3c-trial/build.ts L36–L37. Ruling 12.
- A non-empty out folder, a dirty tree, or a commit that is not 40 hex digits is refused. tools/f3c-trial/build.ts L11 and L36. Ruling 12.

No deviation from the guide. No new dependency. Nothing stored. No cache grows with frames: C's shade chunks are the 3 × 3 map chunks, the shaft tile is one period, and A's layers are one view.

## Helpers & self-review
- Helper reviewer 49ee113f-337f-4e8d-baf0-53d1d17ede72: read-only review of the applied diff before green. Confirmed the eight blobs, the kit test byte-for-byte, scope, the art-bake body blob, the 18 plant anchors, counted size 392 of 400, the multiply mapping, stored Blend unchanged, and the `??` list. Did not edit. Result: pass.
- A second read-only helper was asked to re-list the defaults and did not start. The builder checked every `??` in page.ts, world.ts, table.ts and sun.ts against the sources. The Decisions lines above are that check.
- handoff/steps/tests/step-f3c-t/plants-f3c.py and the seven earlier plant scripts (F3b, F4a, F3a, F2b, F2a2b, F2a2a, F2a1, F0c): each set caught, and an inline Python compared the git diff and status snapshot after each and found them restored.
- handoff/steps/tests/step-f3a-pictures/rule8-scan.py on the kit-push: 0 findings.
- sha256sum -c of handoff/steps/tests/step-f3c-t/SHA256SUMS: all four files OK. The guide file's sha256 matches the go-line.
- An inline Python extracted the guide's diff fence; `git apply --check` then `git apply` applied it. The kit test was copied verbatim to tests/tools/f3c-trial.test.ts.
- A local Playwright runner (sandbox headless Chromium, sandbox Playwright) ran the kit smoke, the 25 smokes, and the one full desktop run of the built page. The desktop run used the CLI build of the code head.
- `npm ci` and `npm run green`. The green stdout stayed out of the commit (CEO rule: summary only).

Self-review against Acceptance: blobs match the Files table, done; nothing outside the Files list plus this handback, done; green 1311 pass, 0 fail, done; shipped test sha256 matches the kit, done; tools tsc is the three base errors only, root tsc none, eslint clean, check:law OK, done; plants 18/18 and the seven earlier sets, tree restored after each, done; 25 smokes at 390 and 360 with the guide's counts, kit smoke 15 ok and SMOKE PASS, done; Rule 8 scan 0, done; size 392 of 400, every file at or under its cap, done; shots and the by-eye sky decision (screen), done; proxy table labelled proxy only, done; hand-back paths gated before this commit; body.ts blob unchanged, and src/core, src/sim, tools/maker, tools/play-stage, tools/art-bake, tools/export, data, fixtures, docs and the kit folders were not edited, done. QA checklist: changed files named, done; no test-output log committed, done; Decisions names every kept default, done; Helpers line present, done. No product file was edited after the reviewer pass.
