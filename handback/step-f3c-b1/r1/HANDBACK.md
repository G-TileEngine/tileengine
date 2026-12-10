# Hand-back step-f3c-b1 r1

Step file: docs/maker/steps/step-f3c-b1.md
Base commit: 9f9e70b44e43c713f886d2311dc2240bf4d56db7
Head commit: 6ed22399574c5eb48311a3bee50a42cffee9ea18
Tree: b5d2a06764eb4ddc6d5b81f3c7acb95ea1521166
Branch: step/step-f3c-b1-r1-chatA
PR: opened by Chief Of Staff from the branch
Node: v22.23.3    npm: 10.9.9    rg: ripgrep 14.1.1

## Changed files
M	src/runtime/canvas/canvas2d.ts
M	src/runtime/render/draw-list.ts
M	src/runtime/render/index.ts
A	src/runtime/render/sun.ts
M	src/runtime/render/types.ts
M	tests/FLOOR
A	tests/runtime/render/sun-gate.test.ts
A	tests/runtime/render/sun.test.ts

## Green
Code head 6ed22399574c5eb48311a3bee50a42cffee9ea18, tree b5d2a06764eb4ddc6d5b81f3c7acb95ea1521166.
npm ci: exit 0. npm run green: exit 0.
ℹ tests 1346
ℹ suites 0
ℹ pass 1346
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0 (no dependency violations found, 184 modules, 519 dependencies cruised)
check:floor: exit 0 (pass 1346, floor 1346)
check:diff: exit 0 (findings: 0, base 9f9e70b4)
check:state: exit 0 (check:state OK)
check:law: exit 0 (check:law OK)
No failing tests.

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Plants
Each set left the tree clean (only the eight counted files dirty).
plants-f3c-b1.py: 35/35 caught
plants-f3c-a.py: 38/38 caught
plants-f3c-t3.py: 21/21 caught
plants-f3c-t2.py: 18/18 caught
plants-f3c.py: 18/18 caught
plants-f3b.py: 32/32 caught
plants-g1.py: 38/38 caught
plants-f4a.py: 26/26 caught
plants-art2b4-walks.py: 30/30 (r1, cited)
plants-art2b3.py: 35/35 (r1, cited)
plants-art2-terrain-look.py: 27/27 (r1, cited)
plants-art1e.py: 40/40 (r1, cited)
plants-f3a.py: 24/24 caught
plants-f2b.py: 25/25 caught
plants-art1d3.py: 32/32 (r1, cited)
plants-art1d2.py: 30/30 (r1, cited)
plants-art1d1.py: 31/31 (r1, cited)
plants-art1c1.py: 34/34 (r1, cited)
plants-art1b2.py: 18/18 (r1, cited)
plants-art1b1.py: 38/38 (r1, cited)
plants-f2a2b.py: 27/27 caught
plants-f2a2a.py: 16/16 caught
plants-f2a1.py: 12/12 caught
plants-f0c.py: 13/13 caught
The eight stale sets are not gates (they fail the same way on the base and the trial; carried to F4b).

## Smoke
Each smoke run solo. ok counts are @390 then @360. All 25 passed in full, so they match the base's full pass. The known base flakes (s8c shop hero, s6b-levels timeouts) did not fire, so there is no solo rerun.
s0-play-input: 7, 7
s10b-effect-data: 4, 4
s10c-effect-editor: 4, 4
s10d-builtin-effects: 4, 4
s11a-export-mvp: 3, 3
s11a2-ready-sheet: 3, 3
s11b-debug-apk: 3, 3
s11c1-budgets: 3, 3
s3-test: 9, 9
s4a-stage-paint: 8, 8
s4b-stage-place: 8, 8
s4c-stages-maps: 9, 9
s5a-units: 8, 8
s5b-abilities: 8, 8
s5c-add-ability: 8, 8
s6a-win-rules: 9, 9
s6b-levels: 8, 8
s6c-checkpoint: 9, 9
s6d-baseline: 7, 7
s7-stage-links: 10, 10
s8-autosave-links: 8, 8
s8c-baseline-walk: 4, 4
s9-art-backgrounds: 6, 6
s9b-art-upload: 7, 7
s9c-link-markers: 3, 3
F3c-a kit smoke:
ok   1 stamps drawn @390: 60 multiply draws, all small stamps, cam s 2
ok   2 one per pack unit @390: 6 pack units, 6 distinct stamp places
ok   3 stamped pixels darkened by the shade ink @390: 60 stamps checked, 3360 art pixels, wrong 0
ok   4 nothing else changed @390: bleed 0
ok   5 quiet @390: ok
ok   1 stamps drawn @360: 60 multiply draws, all small stamps, cam s 2
ok   2 one per pack unit @360: 6 pack units, 6 distinct stamp places
ok   3 stamped pixels darkened by the shade ink @360: 50 stamps checked, 2800 art pixels, wrong 0
ok   4 nothing else changed @360: bleed 0
ok   5 quiet @360: ok
SMOKE PASS
exit 0

## Drift
| piece | dark outline share before / after | light before / after | distance from house before / after |
|---|---|---|---|
| cleric | 0.20 / 0.20 | -34.5 / -34.9 | 5.06 / 5.06 |
| villager | 0.72 / 0.72 | +8.9 / +10.0 | 2.01 / 2.01 |
| merchant | 0.58 / 0.58 | +20.4 / +22.6 | 2.56 / 2.56 |
| wolf | 0.84 / 0.84 | -32.1 / -32.6 | 2.52 / 2.52 |
The palette term (+1 when a piece has no off-palette colour) is held at its stored value: after the grade every pixel is off-palette, so it would say nothing.
house (reference, graded at its own place): dark 0.97 / 0.97, light +3.2 / +4.6

## tsc
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc -p tsconfig.json: none (exit 0). eslint --max-warnings 0: clean.

## Rule 8 scan
rule-8 findings: 0

## Size
numstat against the base, handback excluded: 238 insertions + 4 deletions = 242 counted lines. Limit 400. Normal band is 150-400. No file over its cap: canvas2d.ts 2 of 4, draw-list.ts 7 of 9, index.ts 1 of 3, sun.ts 91 of 97, types.ts 3 of 5, FLOOR 2 of 4, sun-gate.test.ts 82 of 88, sun.test.ts 54 of 60.

## Blobs
src/runtime/canvas/canvas2d.ts cc2fc484d32103c11f14082210b8bfc980ba0726
src/runtime/render/draw-list.ts 10b97900e9afc816c7b44bb3980772cb22e5bfec
src/runtime/render/index.ts 4e9c23d748b608491dbc562de81ad9060b0f31ed
src/runtime/render/sun.ts e54ef842fd80ee98e5cea82b68adce0b39cab568
src/runtime/render/types.ts 2e1c04bfc643cbb0f511675177cc6e4f9e634ba4
tests/FLOOR cd692fa07fb1d34658cf6e1abe405aae1501b3ab
tests/runtime/render/sun-gate.test.ts 2b58738595bf671751e4fa7241d7d75284ae4ef8
tests/runtime/render/sun.test.ts 39500c4499417933a37a6153c0dc0ca12afbcc1f
Each matches the Files table. tools/art-bake/body.ts stays 4977e22cad7ab3a146442c6eca93aadbef3cdef6.

## Shipped tests (sha256, unchanged)
a78f0a5e3a0e9603250e776e26c9e8bc650eebf5f21a254f046b38391fa2a94c  tests/runtime/render/sun.test.ts
3487f22fe5cc85fbb8d42cbb619f860ee0982fcdb063dcb858ae48f41727f574  tests/runtime/render/sun-gate.test.ts
Both byte-identical to the kit copies. Kit SHA256SUMS checked clean.

## Decisions
No deviation from the guide's diff. No new dependency, no caller, no stored field, no switch. Counted lines 242 (under 400). The sun tables are one set per view (the caller keeps them; Law 13); the code comment's 34 B per art px is the stated upper bound (Ruling 7).
GLOW.radius 3.2 · src/runtime/render/sun.ts:6 · Ruling 3
GLOW.gain 0.18 · src/runtime/render/sun.ts:6 · Ruling 3
GLOW.ink [60, 36, -10] · src/runtime/render/sun.ts:6 · Ruling 3
GLOW.inkScale 0.8 · src/runtime/render/sun.ts:6 · Ruling 3
VIGNETTE.cx 6.5/12 · src/runtime/render/sun.ts:8 · Ruling 5 (accepted off-centre)
VIGNETTE.cy 5.4/11 · src/runtime/render/sun.ts:8 · Ruling 5
VIGNETTE.rx 6.5/12 · src/runtime/render/sun.ts:8 · Ruling 3
VIGNETTE.ry 6/11 · src/runtime/render/sun.ts:8 · Ruling 3
VIGNETTE.from 0.55 · src/runtime/render/sun.ts:8 · Ruling 3
VIGNETTE.to 1.15 · src/runtime/render/sun.ts:8 · Ruling 3
VIGNETTE.dim 0.2 · src/runtime/render/sun.ts:8 · Ruling 3
VIGNETTE.ink [6, -3, 12] · src/runtime/render/sun.ts:8 · Ruling 3
WASH.corner 0.9 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.sx 0.8 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.sy 1.05 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.radius 3.6 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.band 0.5 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.bandAt 0.6 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.bandWidth 1.5 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.fade 6.5 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.gain 0.06 · src/runtime/render/sun.ts:9 · Ruling 3
WASH.ink [14, 8, -6] · src/runtime/render/sun.ts:9 · Ruling 3
SHAFT.dir [0.8, 0.6] · src/runtime/render/sun.ts:11 · Ruling 3
SHAFT.bands (0.7, 0.32, 0.5), (2.6, 0.42, 0.42), (4.3, 0.26, 0.3) · src/runtime/render/sun.ts:11 · Ruling 3
SHAFT.fade 4.2 · src/runtime/render/sun.ts:11 · Ruling 3
SHAFT.top 0.64 · src/runtime/render/sun.ts:11 · Ruling 3
SHAFT.gain 1.05 · src/runtime/render/sun.ts:11 · Ruling 3
SHAFT.ink [30, 22, 4] · src/runtime/render/sun.ts:11 · Ruling 3
SKY.steps 8 · src/runtime/render/sun.ts:13 · Ruling 3 (U3)
SKY.keep 2 · src/runtime/render/sun.ts:13 · Ruling 3
SKY.alpha 6/32 · src/runtime/render/sun.ts:13 · Ruling 3
SKY.ink [214, 232, 255] · src/runtime/render/sun.ts:13 · Ruling 3
BAYER [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] · src/runtime/render/sun.ts:14 · Ruling 3
BAYER_N 16 · src/runtime/render/sun.ts:15 · Ruling 3
QUANT 2^16 · src/runtime/render/sun.ts:17 · Ruling 4
rint half to even · src/runtime/render/sun.ts:19 · Ruling 4
output clamped to 0-255 · src/runtime/render/sun.ts:88 · Ruling 4
glow, vignette and wash fields round to the nearest 1/QUANT · src/runtime/render/sun.ts:25 · Ruling 4
shaft field rounds up · src/runtime/render/sun.ts:47 · Ruling 4
wash clamped to 0-1 before that step · src/runtime/render/sun.ts:44 · Ruling 3
view sample at the pixel centre, (i + 0.5) / tileW and (j + 0.5) / tileH · src/runtime/render/sun.ts:41 · Ruling 3
SHAFT_BIT 1 · src/runtime/render/sun.ts:33 · Ruling 6
SKY_BIT 2 · src/runtime/render/sun.ts:34 · Ruling 6
NONE 0 (a missing typed-array read adds nothing) · src/runtime/render/sun.ts:24 · Law 12
SAME 1 (a missing scale keeps the pixel) · src/runtime/render/sun.ts:24 · Law 12
off-map mask value 1 · src/runtime/render/sun.ts:62 · Ruling 6
DrawList.stand added only when non-empty · src/runtime/render/draw-list.ts:91 · Ruling 6
a missing stand starts the mask walk at cmds.length, so no pixel is marked · src/runtime/render/sun.ts:65 · Ruling 6
CanvasLike.getContext takes an optional willReadFrequently bag; type only, no caller · src/runtime/canvas/canvas2d.ts:9 · Ruling 1
tests/FLOOR 1346 = the base's 1339 + 7 · tests/FLOOR:1 · Ruling 11 (G2 is already on the base)

## Helpers & self-review
- Review agent: read-only check of Rulings 1-12, callers of sunApply, sunTables and sunTop, every new `??`, the stand rule, the eight-file diff and Rule 8. Result: all six checks passed. sunApply, sunTables and sunTop are defined, exported and tested only. Every new `??` in src is NONE, SAME, or cmds.length. The shipped tests keep the kit's own `??` literals; check:diff findings were 0. A plant left tools/play-stage/art.ts dirty for a moment; a re-read was clean and that file is not in the commit.
- Plant runner: F3c-b1, F3c-a, F3c-T3, F3c-T2, F3c-T, F3b, G1 and F4a, then (after a killed ART2b4 plant had dirtied tools/art-bake/walk.ts, which was restored to the base blob before any commit) F3a, F2b, F2a2b, F2a2a, F2a1 and F0c. Each printed its caught line and left nothing outside the eight files. The sets the guide marks r1-cited were not re-run.
- Smoke runner: the 25 smokes, each solo, then the F3c-a kit smoke. All passed. Untracked shot files the smokes wrote under handback were removed and are not in the commit.
- Self-review: Acceptance green 1346/0 done; both shipped tests byte-identical done; blobs match the Files table done; tools tsc is the three base errors only and root tsc is none done; gate lines done; plants as the guide lists done, tree clean after each done; 25 smokes and the kit smoke done; Rule 8 findings 0 done; size 242 at or under 400 and every file cap done; drift table done; path gate run before this commit. QA checklist: G1 plants caught and shipped tests verbatim done; G2 typecheck exit 0 done; G3 no new phase write (no src/state edit) done; G4 no new quoted interface beyond the guide's diff done; G5 do-not-touch paths absent done; G6 only the Files list done; G7 242 lines, each file under its cap done; G8 check:law and check:state OK, no new clock or caller done; G9 every kept default named done; G10 each acceptance line above done.
