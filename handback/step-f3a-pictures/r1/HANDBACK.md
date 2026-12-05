# Hand-back step-f3a-pictures r1
Step file: docs/maker/steps/step-f3a-pictures.md (r1, sha256 aa4f0be5fe340c8f31f1aa98d4a11a4da8dc53499332e437c5abb5a7d0162018)
Base commit: ca00501ec9d377590fb7658483efe5496d2b3ba8     Head commit: 347fa67dc938bd6c85e8e39886e83b138fcb9d3e     Tree: eb2d8f97c540e277e838d57befa7ea0416cf0430     Branch: step/step-f3a-pictures-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
A	fixtures/pictures/tiles-32.png
A	fixtures/pictures/unit-32x48.png
A	tests/tools/f3a-pictures.test.ts
M	tools/maker/app.css
M	tools/maker/build.ts
M	tools/maker/home.ts
A	tools/maker/map-pictures.ts
M	tools/maker/stage.ts
M	tools/maker/store.ts
A	tools/play-stage/art.ts
M	tools/play-stage/backdrop.ts
M	tools/play-stage/board.ts
M	tools/play-stage/build.ts
M	tools/play-stage/camera-touch.ts
M	tools/play-stage/fx.ts
M	tools/play-stage/load.ts
M	tools/play-stage/looks.ts
M	tools/play-stage/page.ts
M	tools/play-stage/project.ts
M	tools/play-stage/touch.ts

## Green
Code head: 347fa67dc938bd6c85e8e39886e83b138fcb9d3e
Code tree: eb2d8f97c540e277e838d57befa7ea0416cf0430
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1293
ℹ suites 0
ℹ pass 1293
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
No failing tests. Floor 1287 + 6 = 1293. The shipped test is byte-identical to the kit (sha256 4c23d14d798e69fdd32c621a24b1453b7dcd984b32587b6ed7142e23d09c07cb). Green ran on this source before the code commit.
A first green, started while the smokes were rewriting `handback/step-06c-checkpoint`, failed four test files that import that checkpoint (`autosave-links`, `baseline-page`, `baseline-walk`, `link-markers`). The fixture was restored from git. The lines above are the rerun. No product file changed between the two.

## Plants
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The kit files were not edited. F1's plants were not run (stale on the base, as the guide says).

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number. `handoff/steps/tests/s0-play-input/touch-smoke.mjs` is unedited, sha256 `d528795e50897328c1f300d0bbd5807e3f74cc80ca0f27eed0af6e77f4903941`.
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
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Rerun after the checkpoint fixture was restored (the first run built while s6c's smoke had replaced that fixture).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Rerun after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Rerun after the same restore.
No smoke file was edited. Screenshots the smokes wrote under `handback/` were restored or removed, so that folder matches the base plus this hand-back.

## Look
`shots-f3a.mjs` on the kit-push worktree versus this tree:
map: same (1170x2532, 0 of 2962440 px differ)
test: same (1170x2532, 0 of 2962440 px differ)
shots: pixel-equal (map and Test, 390 x 844 @3x)

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
`tsc -p tsconfig.json`: none, exit 0. The base's two TS7053 errors at home.ts L192 are at L194 (Ruling 10).

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py ca00501`: rule-8 findings: 0.
No new `??` or `or()` in `tools/art-bake/**`. That tree is untouched. `body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`.

## Size
`git diff --numstat ca00501 -- . ':!handback/**' ':!package-lock.json'` is 320 additions and 71 deletions. Counted 391. The limit is 400. The caps' sum is 400. The two PNGs are binary and count 0. Every file is at or under its cap. The trial was 391.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| fixtures/pictures/tiles-32.png | 0 | 0 | 0 | 0 |
| fixtures/pictures/unit-32x48.png | 0 | 0 | 0 | 0 |
| tests/tools/f3a-pictures.test.ts | 93 | 0 | 93 | 94 |
| tools/maker/app.css | 1 | 0 | 1 | 1 |
| tools/maker/build.ts | 5 | 4 | 9 | 9 |
| tools/maker/home.ts | 17 | 3 | 20 | 22 |
| tools/maker/map-pictures.ts | 44 | 0 | 44 | 45 |
| tools/maker/stage.ts | 4 | 3 | 7 | 7 |
| tools/maker/store.ts | 4 | 0 | 4 | 4 |
| tools/play-stage/art.ts | 58 | 0 | 58 | 59 |
| tools/play-stage/backdrop.ts | 8 | 8 | 16 | 16 |
| tools/play-stage/board.ts | 30 | 17 | 47 | 49 |
| tools/play-stage/build.ts | 1 | 1 | 2 | 2 |
| tools/play-stage/camera-touch.ts | 12 | 10 | 22 | 22 |
| tools/play-stage/fx.ts | 2 | 2 | 4 | 4 |
| tools/play-stage/load.ts | 1 | 1 | 2 | 2 |
| tools/play-stage/looks.ts | 8 | 6 | 14 | 14 |
| tools/play-stage/page.ts | 25 | 9 | 34 | 36 |
| tools/play-stage/project.ts | 2 | 2 | 4 | 4 |
| tools/play-stage/touch.ts | 5 | 5 | 10 | 10 |
| Total | 320 | 71 | 391 | 400 |

## Helpers & self-review
- Helper e3a6545a-c704-4e04-a316-592160d768ad: read-only check that the applied hunks match the guide's fenced diff, that `art.ts` and `map-pictures.ts` match the fenced sources, that the test and both PNGs match the kit, that the diff names only the Files list, that every plant anchor occurs once, and that Ruling 11 holds (no new `JSON.parse` in `tools/play-stage`, one `JSON.parse` in `project-files.ts`, F2b's `bindStage` / `keepStage` pin). Verdict PASS. It did not edit the tree.
- Kit script handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. The tree was restored.
- Kit script handoff/steps/tests/step-f3a-pictures/rule8-scan.py: 0 findings.
- Kit script handoff/steps/tests/step-f3a-pictures/shots-f3a.mjs: map same, test same, shots pixel-equal.
- Kit check `sha256sum -c SHA256SUMS` in the kit folder: all 7 files OK. SHA256SUMS itself is `70920a8e32ddc449dc988738101758d942c498c9881d9b370f3b8b85ce40109d`.
- One-off command file `/tmp/f3a-run-smokes.py`: ran the 25 smokes one at a time and counted the ok lines. It did not edit product files. Its "BAD" flag compared each width to the guide's combined count; the scripts themselves exited 0 except the three that needed the checkpoint restore, which were rerun and passed.
- One-off inline Python, not saved: extracted `art.ts`, `map-pictures.ts` and the quoted diff from the guide, then `git apply`. A second inline Python ran the six plant scripts in order.
- One-off inline Node, not saved: launched headless Chromium once to confirm Playwright could start. No product edit.
- Self-review: Acceptance done. `npm ci` exit 0 and `npm run green` 1293/0 on the rerun. Tools tsc is the three lines above; root tsc none. Plants 24/24, 25/25, 27/27, 16/16, 12/12, 13/13, each leaving the tree clean. Shots pixel-equal. All 25 smokes pass at 390 and 360 with the counts above. Size 391, each file at or under its cap, under 400. Rule 8 scan 0. Diff names only the 20 Files-list paths plus this hand-back. `src/**`, `tools/art-bake/**`, `data/**`, `fixtures/demo.tileproj/**`, `docs/**`, smokes, kit folders, `package.json` and `package-lock.json` are unchanged. Open questions 1–5 stay open. No test-output log is committed.

## Decisions & deviations (Law 12)
- No deviation from the quoted `art.ts`, `map-pictures.ts` or the quoted diff. The two fixture PNGs and the shipped test are the kit bytes. Nothing writes `map.tile` or `settings.tileSize`. The templates and the demo fixture gain no picture.
- The fallback cell is 16 (`TILE`), DSK A3. `cellOf` returns `from` so a later reader report can use it. No report row is added (Open question 1). `map.tile` and `settings.tileSize` count only as integers 1–4096 (4096: the largest picture side a phone canvas takes, as `picture.ts`'s check). Anything else falls through.
- Placeholders scale nearest-neighbour from 16 to the cell, cached per sheet id. Gestures use `cell.w`. Touch and the camera use `w` and `h`. Map picture layers replace the synthetic ground (layer 0) once a tileset picture loads; canopy and objects stay. A loaded unit sprite replaces the team-coloured placeholder, with no tint.
- `tileProps` keeps `anim` only. `margin`, `spacing` and `packed` are undrawable and named. Pictures are listed sorted by asset id. Template pictures are written sorted by path, before every text write.
- Maker pictures use the 48 CSS px cell, `bottom: -1px` and `left: -1px`, the unit's idle-down frame, loaded once per landing on a game's map. Messages are "Tile picture …", "Unit picture …", and "Picture <id> can't be drawn: check its tile, frame and grid".
- `home.ts` gains two lines above the old L192, so the base's TS7053 pair is at L194. No other value was chosen.

## Next step (optional proposal)
- Not F3c, not F4, and not casting. F3b still waits on the CEO's ART2 look pass. No plan row from here.
