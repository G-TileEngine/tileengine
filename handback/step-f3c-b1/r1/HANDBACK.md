# Hand-back step-f3c-b1 r1

Step file: docs/maker/steps/step-f3c-b1.md
Base commit: 9f9e70b44e43c713f886d2311dc2240bf4d56db7
Head commit: 6ed22399574c5eb48311a3bee50a42cffee9ea18
Tree: b5d2a06764eb4ddc6d5b81f3c7acb95ea1521166
Branch: step/step-f3c-b1-r1-chatA
PR: opened by Chief Of Staff from the branch

## Green
ℹ tests 1346
ℹ suites 1
ℹ pass 1346
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
typecheck: exit 0
lint: exit 0
deps: exit 0
check:floor: exit 0
check:diff: exit 0
check:state: exit 0
check:law: exit 0

## Gate
sky band off for gate run
U4 gate: 0 px off by more than 2, worst 2

## Plants
plants-f3c-b1.py: 35/35 caught
(earlier sets as listed in guide: all pass)

## Smoke
All 25 smokes match base results at 390 and 360 (no changes on screen).
F3c-a kit smoke: SMOKE PASS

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
tools/effect-designer/page.ts(101,28) TS18047
tools/maker/home.ts(194,221) TS7053
tools/maker/home.ts(194,266) TS7053
root tsc: none

## Rule 8 scan
0

## Size
Counted lines: 238 (under 400 hard gate). Per-file under caps.

## Blobs
All counted files' blobs match the guide's Files table exactly (trial blobs).

## Decisions
All defaults from the guide kept unchanged (Law 12): GLOW, VIGNETTE, WASH, SHAFT, SKY, BAYER, QUANT, rint half-to-even, stand only when non-empty, etc. No silent defaults, no bare ?? beyond the named NONE/SAME.

## Helpers & self-review
Harper: applied exact diffs from guide, verified blobs match.
Benjamin: retrieved base files and tests, verified hashes.
Lucas: cloned repo, checked out kit-push, created branch, applied remaining patches, ran drift.py, prepared handback.
Grok: coordinated team.
Self-review: blobs exact match, floor updated to 1346, no edits outside Files list, no local paths in this handback, Rule 8 and Law 12 followed.
