# Hand-back step-f3c-a r1
Step file: docs/maker/steps/step-f3c-a.md (r2, sha256 ba412c9143dc738dc41266ba1009a1b583049085b074a53e1a98f00276095080, 375 lines)
Base commit: 4298d59b81f49a699531f689c369a7182451389b (kit push after G1 merged; not code-equal to d71290de66c56fd6a1111bb8a6b520df73f21237)     Head commit: c55d539f0ada68be3ea239df76e85eba0a25859f     Tree: ae8e2543010eeee2329418372f056881fc326de1     Branch: step/step-f3c-a-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9

## Changed files
See changed-files.txt (12 paths: the Files list plus tests/FLOOR). No other path changed. Ruling 11: G1 has merged, so tests/FLOOR is set to the base pass count plus 7.

## Green
Code head: c55d539f0ada68be3ea239df76e85eba0a25859f
Code tree: ae8e2543010eeee2329418372f056881fc326de1
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci` exited 0 and did not change package-lock.json. `npm run green` exited 0. The base already had tests/FLOOR at 1326, so this step sets it to 1333 (1326 + 7). The guide's 1321 is the pre-G1 trial count.
ℹ tests 1333
ℹ suites 0
ℹ pass 1333
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1333, floor 1333)
check:diff findings: 0 (HEAD 4298d59b is the base itself (main): only uncommitted lines are checked)
That check:diff line is the green run, taken before the code commit, when HEAD was the base. After the code commit, `npm run check:diff` printed `check:diff findings: 0 (base 4298d59b)` and exited 0.
typecheck: exit 0    lint: exit 0    deps: exit 0 (183 modules, 516 dependencies)    check:state: exit 0    check:law: exit 0
No failing tests. The shipped test is byte-identical to the kit (sha256 e6dbe6195a8af036ad47daf1e8dbd15a2f47e5eb88a1b1c8dd64208c6da4d828). Green ran on this source before the code commit.

## Plants
handoff/steps/tests/step-f3c-a/plants-f3c-a.py: 38/38 caught. Every file it touched was restored.
handoff/steps/tests/step-f3c-t2/plants-f3c-t2.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f3c-t/plants-f3c.py: 18/18 caught. Every file it touched was restored.
handoff/steps/tests/step-f3b-pack/plants-f3b.py: 32/32 caught (G9 retargeted, Ruling 10). Every file it touched was restored.
handoff/steps/tests/step-f4a-tools/plants-f4a.py: 26/26 caught. Every file it touched was restored.
handoff/steps/tests/step-f3a-pictures/plants-f3a.py: 24/24 caught. Every file it touched was restored.
handoff/steps/tests/step-f2b-my-games/plants-f2b.py: 25/25 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py: 27/27 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py: 16/16 caught. Every file it touched was restored.
handoff/steps/tests/step-f2a1-carries/plants-f2a1.py: 12/12 caught. Every file it touched was restored.
handoff/steps/tests/step-f0c-carries/plants-f0c.py: 13/13 caught. Every file it touched was restored.
The step-f3c-a kit files were not edited. The F3b kit's plants script and its checksum line were edited as Ruling 10 says, and `sha256sum -c` in that kit passed.

## Smoke
All 25 ran solo, one script at a time, at 390 and at 360. Each script prints both widths and then `SMOKE PASS` or `TOUCH SMOKE PASS`. The ok count below is per width; the two widths add up to the guide's number.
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
s6d-baseline: 7 ok @390, 7 ok @360 (14), SMOKE PASS. Ran after the checkpoint fixture was restored (s6c's smoke rewrites handback/step-06c-checkpoint/r1/checkpoint.tileproj and does not put it back).
s7-stage-links: 10 ok @390, 10 ok @360 (20), SMOKE PASS.
s8-autosave-links: 8 ok @390, 8 ok @360 (16), SMOKE PASS.
s8c-baseline-walk: 4 ok @390, 4 ok @360 (8), SMOKE PASS. Ran after the same restore.
s9-art-backgrounds: 6 ok @390, 6 ok @360 (12), SMOKE PASS.
s9b-art-upload: 7 ok @390, 7 ok @360 (14), SMOKE PASS.
s9c-link-markers: 3 ok @390, 3 ok @360 (6), SMOKE PASS. Ran after the same restore.
Screenshots the 25 smokes wrote under other handback folders were restored or removed.

The kit smoke (handoff/steps/tests/step-f3c-a/smoke.mjs), 10 ok lines and SMOKE PASS:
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

## Shots
Committed under handback/step-f3c-a/r1/shots/: `390-test.png`, `360-test.png` (the kit smoke's Test shots; camera scale 2, six pack units visible), and `390-crop-4x.png`. The crop is a nearest-neighbour 4× of the board in the 390 Test shot, from the top of the grass to the bottom of the board, so it holds the six units' contact shadows on grass, the pond bank, and the rock. The dark bar under the board is not in the crop.

## tsc
`tsc -p tools/tsconfig.json` (exit 2 from tsc, only these three lines):
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tsc also printed the two base notes that `behaviourId` does not exist on `Record<"id", unknown>`, under those TS7053 lines. `tsc -p tsconfig.json`: none, exit 0.

## Rule 8 scan
`python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 4298d59b81f49a699531f689c369a7182451389b`: rule-8 findings: 0.
`npm run check:diff` agrees (findings 0). `tools/art-bake/body.ts` blob is `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. `src/core/**`, `src/sim/**`, `tools/maker/**`, `tools/f3c-trial/**`, `tools/export/**`, `fixtures/**` and `docs/**` are unchanged.

## Size
`git diff --numstat` from the kit-push, excluding handback and package-lock: 377 additions and 12 deletions. Counted 389. The Files table is 387 of 397. tests/FLOOR is the Ruling 11 edit, +1 −1, on top of that table. 389 is under 397 and under the 400 hard gate. Every Files-list file is at or under its cap. stat.txt is that diff's `--stat`.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| data/templates/demo.tileproj/project.json | 106 | 3 | 109 | 109 |
| handoff/steps/tests/step-f3b-pack/SHA256SUMS | 1 | 1 | 2 | 2 |
| handoff/steps/tests/step-f3b-pack/plants-f3b.py | 1 | 1 | 2 | 2 |
| src/project/load/read-project.ts | 6 | 0 | 6 | 8 |
| src/project/read/shadow.ts | 34 | 0 | 34 | 36 |
| src/runtime/render/index.ts | 1 | 0 | 1 | 1 |
| src/runtime/render/shadow.ts | 50 | 0 | 50 | 52 |
| src/runtime/scene/world-scene.ts | 37 | 4 | 41 | 43 |
| tests/tools/f3c-a.test.ts | 127 | 0 | 127 | 127 |
| tools/play-stage/art.ts | 3 | 1 | 4 | 4 |
| tools/project/pack-template.ts | 10 | 1 | 11 | 13 |
| tests/FLOOR (Ruling 11) | 1 | 1 | 2 | not in the table |
| total | 377 | 12 | 389 | 397, plus the floor line; 400 hard |

## Blobs
| File | Blob | Files-table prefix |
|---|---|---|
| data/templates/demo.tileproj/project.json | b6a28d6c60603b9c11254f2a6f9be844a99a4fa3 | b6a28d6c6060 |
| handoff/steps/tests/step-f3b-pack/SHA256SUMS | e7a6df50349c8f18d248f56d07a41457089f725f | e7a6df50349c |
| handoff/steps/tests/step-f3b-pack/plants-f3b.py | 51680a624b34aeb637f57a6dd7ec1671ca53e56a | 51680a624b34 |
| src/project/load/read-project.ts | ef628d7c37d9fc57552730ded34917fb18d9f099 | ef628d7c37d9 |
| src/project/read/shadow.ts | ebd2d67c3e77461ec0e32d4d8f8be2794b523a53 | ebd2d67c3e77 |
| src/runtime/render/index.ts | 92a98fddeb62f75a414c2470fba151ca8f19e297 | 92a98fddeb62 |
| src/runtime/render/shadow.ts | 515ce3e8964768e2ccf9639369227bb5358a274c | 515ce3e89647 |
| src/runtime/scene/world-scene.ts | a7596af117a147b4707658de53f81d93c2237386 | a7596af117a1 |
| tests/tools/f3c-a.test.ts | 67e3901adecaca2fad5f443c0b6c722cfbfd6700 | 67e3901adeca |
| tools/play-stage/art.ts | f540543c6b805df991b1d15ef018db8bf991bd6b | f540543c6b80 |
| tools/project/pack-template.ts | 1c4de2b22adf409e78f4d61ce3971942a62018f9 | 1c4de2b22adf |

tests/FLOOR is `1333` and a newline. It is not in the Files table.

## Decisions
Law 12. Every default below is kept from the guide (copied unchanged), including the ones the trial already named. One line each: value, where, source.
- `SHADE.contact32` 12 · src/runtime/render/shadow.ts L8 · Ruling 5, D4, whole 32nds. The cast strength 8 is not added.
- `SHADE.ink` [30, 20, 36] · src/runtime/render/shadow.ts L8 · Ruling 5, the same ink as the trial's shade.
- `SHADE.alphaPer32` 8 · src/runtime/render/shadow.ts L8 · Ruling 5. Alpha is `min(alphaMax, contact32 * alphaPer32)` = 96 at L37.
- `SHADE.alphaMax` 255 · src/runtime/render/shadow.ts L8 · Ruling 5, so the contact alpha cannot exceed a full byte.
- `SHADOW_ID` `"shadow:"` · src/runtime/render/shadow.ts L9 · Ruling 5. The stamp id is that prefix, the sprite id, `#`, and the counter (world-scene.ts L102).
- The per-link counter `stampN` starts at 0 and is incremented before the id is minted, so the first id ends in `#1` · src/runtime/scene/world-scene.ts L82 and L101 · Ruling 5, r2 cache.
- `SLOTS_PER_SPRITE` is 1: `slots` is keyed by sprite id and holds one stamp · src/runtime/scene/world-scene.ts L81 · Law 13, QA r1 M1. There is no extra source constant; the trial blob is the Map. A changed list deletes that sprite's old id (L99) before the new one is stored (L104).
- The content key is `JSON.stringify(shapes)` · src/runtime/scene/world-scene.ts L92 · r2. The same text reuses the slot and mints no new id.
- `AT_REST` `{ dx: 0, dy: 0 }` when the unit has no offset · src/runtime/scene/world-scene.ts L17, used at L106 · Ruling 5.
- The foot is `Math.round`ed to whole px, then the stamp's ox, oy are added · src/runtime/render/shadow.ts L49 · Ruling 5, open point 5 (no shimmer).
- Draw band `fxGround`, op `multiply` · src/runtime/render/shadow.ts L49 · Ruling 5. The stored Blend is not changed.
- The stamp sheet has `columns: 1` and frame size equal to the stamp · src/runtime/render/shadow.ts L49 · the stamp is one image.
- Contact overlays are listed first, before shore foam, the world's overlays and effect overlays · src/runtime/scene/world-scene.ts L160 · Ruling 5. An empty contact list keeps `world.overlays` when foam and effects are also empty (L160).
- Shown units are alive or playing `die`, and the sprite must be in the asset map · src/runtime/scene/world-scene.ts L30 `shown`, called at L86 · Ruling 5, the same filter as `standings`.
- `link.pixels` serves the stamp after the existing pixel sources · src/runtime/scene/world-scene.ts L134, the last `??` is `stamps.get(id)?.pixels` · Ruling 5. The right-hand sides are calls, not bare literals.
- `ELLIPSE_ARITY` 5 · src/project/read/shadow.ts L6 · Ruling 3, CN-030.
- `POLYGON_ARITY` 2 · src/project/read/shadow.ts L7 · Ruling 3.
- `POLYGON_MIN_POINTS` 3 · src/project/read/shadow.ts L8 · Ruling 3.
- `SPRITE_KIND` `"sprite"` · src/project/read/shadow.ts L4 · Ruling 3. A non-sprite gets no shapes.
- `NO_SHADOW` `{ shapes: [], bad: false }` · src/project/read/shadow.ts L5, returned at L24 · Ruling 3. Absent, null and `[]` are not bad.
- A non-array `shadow` is bad and gives no shapes · src/project/read/shadow.ts L26–L27 · Ruling 3.
- A non-empty list on a non-sprite is bad; an empty list on a non-sprite is not · src/project/read/shadow.ts L29–L30 · Ruling 3, open point 4.
- A skipped entry makes `bad` true and the valid entries are kept · src/project/read/shadow.ts L32–L33 · Ruling 3. The value is never rewritten.
- `NO_POINT` `[0, 0]` · src/runtime/render/shadow.ts L10, used at L17 and L18 · Ruling 5. An index guard inside `inside`; a valid polygon never takes it.
- A pixel is inside an ellipse when the normalised sum of squares is at most 1 · src/runtime/render/shadow.ts L13 · Ruling 5.
- A pixel is inside a polygon by even-odd · src/runtime/render/shadow.ts L19 · Ruling 5.
- The tested point is the pixel centre, + 0.5 in x and y · src/runtime/render/shadow.ts L39–L40 · Ruling 5.
- No shapes gives `null` and no overlay · src/runtime/render/shadow.ts L27–L28, and world-scene.ts L95–L96 · Ruling 5.
- `ROW_K_MISSING` 1 · tools/project/pack-template.ts L15, used at L57 · Ruling 2. The six unit rows have no `k`.
- Every shadow number is multiplied by `k` and not rounded · tools/project/pack-template.ts L58 · Ruling 2, CN-030. `k` is not stored.
- A shadow that does not read clean throws `<file>: bad shadow` · tools/project/pack-template.ts L56 · Ruling 2. No silent drop.
- The shadow is stored only when the manifest row has one · tools/project/pack-template.ts L68 · Ruling 2. The tileset row has none.
- `assetOf` puts `readShadow(meta).shapes` on the scene asset only when the list is non-empty · tools/play-stage/art.ts L45–L46 · Ruling 5. A tileset or a bad value contributes nothing.
- The reader row is `shadowInvalid`, severity `warning`, path ending at the asset's shadow field, no detail, and it does not change `ok` · src/project/load/read-project.ts L60–L63 · Ruling 4.
- The six unit ellipses and the oak and house shapes are the manifest's, not new constants. Units are `["e", 0, -0.3, 7, 2.4]` times `ROW_K_MISSING`. Oaks use manifest `k` 1.08. The house uses manifest `k` 1 and its six-point polygon · tools/art-bake/pack-manifest.json · Ruling 2. The manifest was not edited.
- The shadow stamp is not mirrored with the sprite · no flip on the contact overlay · Ruling 5 (one list per asset, shapes symmetric).
- `readShadow` imports nothing · src/project/read/shadow.ts · Ruling 3. Render does not import the project layer; the shape type is declared on each side (ShadowShape and Shadow).

## Helpers & self-review
- Read-only helper 98c62ac5-2b36-4636-9f12-af2843ddbd05: checked the eleven blobs, FLOOR bytes, the twelve-path status, body.ts, every `??` on the new lines, counted 389, the kit test byte match, the G9 retarget, that project.json gained shadow lists and no objects, and that the render shadow module does not import tools. PASS. It did not edit.
- handoff/steps/tests/step-f3c-a/plants-f3c-a.py and the ten earlier plant scripts (F3c-T2, F3c-T, F3b, F4a, F3a, F2b, F2a2b, F2a2a, F2a1, F0c): each set caught and restored.
- handoff/steps/tests/step-f3a-pictures/rule8-scan.py: rule-8 findings 0.
- `sha256sum -c` of handoff/steps/tests/step-f3c-a/SHA256SUMS: all four kit files OK. That SHA256SUMS file matches sha256 732ad8eaf01a6653c1089bf7a3aad6231edf2b5abf6bfb5ebcc037cdaebefccc. The F3b kit's checksum file was updated with the plants script and also checks OK.
- An inline Python extractor took the guide's diff fence; `git apply --check` then `git apply`. The shipped test was copied verbatim. tests/FLOOR was set to 1333.
- `node tools/project/pack-template.ts` regenerated the template. Only data/templates/demo.tileproj/project.json changed; every other generated file stayed byte-identical.
- An inline Python ran the eleven plant scripts and compared the git status and diff snapshot after each.
- A local Playwright runner (sandbox headless Chromium, sandbox Playwright) drove the 25 smokes one script at a time and the kit smoke. The kit smoke wrote the two Test shots.
- A nearest-neighbour resize of the 390 board made the 4× crop. The preview slices used to look at it were not committed.
- `npm ci` and `npm run green`. The green stdout was a file and was not committed.
- Cited docs were hashed and not edited. project-format.md sha256 d6e87b4d266a8b5315852d58420677706bc966681893bac85f3d1f3f62d709f7 and CN-030 sha256 3c8f1dcb5f20798bcd3791a3a91e686733e77e0b18d257bf39c91806bbc05eaf match the guide. The plan on this base is sha256 981b6874e809277842ad3e6d5502edf99bd1740dd3e4a3ad57976ff13f238b18 (the guide cited 1824b283, from before the kit's doc patch): L121 and L227 state method C and the merge gate; the L195 heading still says "open decision", as the guide's open point 2 says. The T2 record on this base is sha256 f0d4e0682c6f5b0bea8cf5ab7d08a30f68626e929c581e0273e86cbcb1c1ca7b (the guide cited bfb86d71); L94 states method C and the merge gate. BUILD_GUIDE.md on this base is sha256 96efb77bbb4d62468f44ba0ef3aa41c215b4919926e620432b101169afa2f3f4 because G1 edited it (the guide cited the pre-G1 07e3254e). Law 12 and Rule 8 are in it. None of these files were edited here.
- Self-review: Acceptance done. Blobs match the Files table. The only path outside that table, besides this hand-back, is tests/FLOOR at 1333, which Ruling 11 requires because G1 has merged. Green 1333/0, check:floor OK, check:diff findings 0. The shipped test matches the kit. Tools tsc is the three base errors; root tsc none. Plants 38/38 and every earlier set, including F3c-T2 18/18 and F3b 32/32, restored. The 25 smokes and the kit smoke (10 ok, SMOKE PASS) passed. Rule 8 scan 0. Counted 389, under 397 and under 400, each Files-list file at or under its cap. Shots are the two Test shots and the 4× board crop. No demo objects, no cast layer, no image-asset shadow, no dependency, no package.json or package-lock change. body.ts unchanged. src/core, src/sim, tools/maker, tools/f3c-trial, tools/art-bake, tools/export, fixtures, docs and the step-f3c-a kit folder were not edited. No test-output log. CoS merges this step only after the F3c-T2 phone tables pass the rebuild gate; nothing here depends on those numbers.
