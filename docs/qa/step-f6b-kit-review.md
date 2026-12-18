# Step F6b kit review: "Colour chips change the effect" (QA & Build Guard)

Kit: share folder f6b (guide step-f6b.md r1, paste step-f6b-r1-paste.md, PUSH-LIST.txt, VERIFY.md, QA-NOTE-f6b.md, f6b-trial.patch, numstat-f6b.tsv, kit/step-f6b smoke-f6b.mjs, plants-f6b.py and SHA256SUMS, tools/verify-f6b.sh, verify-out/). Base: main 53c0c8fe (F6 merged, PR #167 + docs). Current origin/main: 0a360faf.
All checks were rerun by QA on fresh worktrees of a fresh anonymous clone, on a filesystem with free inodes. EA's verify-f6b.sh was not run, no kit file was edited, nothing was pushed and no one was messaged.

## Verdict: OK TO SEND

Every EA claim reproduces on the fresh clone. The extra checks on the runtime render code, the RotSprite pin, the phone gate and the interactive probes found no bug. Three small notes below are not blocking.

## Kit integrity

- Root SHA256SUMS is b2691de95ce5865f3d73060ada4cc610b5668fa57194e0a57f4e5cc25db6b320, and all 27 entries are OK. kit/step-f6b/SHA256SUMS is d40cefa339bce94420a0e71670996af63607d46a5366b70cedeb7af9108af823, and both entries (smoke-f6b.mjs 450fc2c0..., plants-f6b.py 83e8a8da...) are OK. Both were rechecked at the end of the review and are unchanged.
- Modes: 5 dirs, all 755; 28 files, all 444; 0 symlinks.
- Box paths: a scan for "/workspace", "/home/box", "/tmp/" and "/cursor/stores" over the kit, and for tokens, finds 0 hits.
- Guide step-f6b.md: sha256 d0027b9e68dd76bb056d23a37405a21933d3ee68fdf26008ef0e7f7296b54c62, 416 lines. Paste step-f6b-r1-paste.md: sha256 8e88033b16aad23c4909e8fbdd7a3f0f5ec3de70cb2718f84220db84df851c28, 12 lines.
- The paste is for a ChatA builder only (no A/B), branch step/f6b-r1-chatA. Its L1-2 are byte-equal to the F6 r1 paste L1-2.
- The guide has an explicit "**Done means:**" line (L12) covering the 8 chips and middle stop, the tn# tag on stamps only in tag order, unchanged looks with no chip (including the C-F5-1 seed), the preview frame source and look pictures, the shared CHIP_RAMPS, UX Option 1 in two rows of 4, 6 new tests and FLOOR 1391, green 1391, 159 counted lines, smoke 27 ok, 6 plants, tap-path 42 ok, b2s 37 ok, unchanged seed and pins, and no publish.
- PUSH-LIST.txt names the 4 files to push (docs/maker/steps/step-f6b.md and handoff/steps/tests/step-f6b/*), all sha256 values match, the unchanged pins are listed, and no page is published.
- VERIFY.md and QA-NOTE-f6b.md agree with the guide and with QA's reruns.

## Apply, size and blobs

- The guide's embedded diff is byte-equal to the diff section of f6b-trial.patch (sha256 538579afa7d0fe31fa872ed3b37e0335ba01a778345857dc77da9344a44e6189); the patch only adds git's "-- " / "2.47.3" signature after it.
- Applied on 53c0c8fe, the tree is 7e495f761cddaab24e66039d8a2a5baf24264eac, EA's trial tree.
- All 10 before and after blobs match the guide's Files table, and the numstat matches numstat-f6b.tsv: 10 files, +142 -17.
- Step size: "step-size: 159 changed lines (+142 -17)" (150-400: normal) against 53c0c8fe, against a simulated kit commit on 53c0c8fe, and against a simulated kit commit on origin/main 0a360faf.
- origin/main is 0a360faf, one commit after 53c0c8fe. It touches only docs/qa/step-f6-postmerge-check.md (added, QA's F6 post-merge check, sha256 55740a8c...) and docs/rebuild/step-f6.md (modified), so it is docs-only, has 0 paths in common with PUSH-LIST.txt, and the guide diff applies cleanly there.
- gh-pages is 081c9b94, unchanged.

## Fresh-clone reruns (trial on the simulated kit commit on 53c0c8fe, Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1391 tests, 1391 pass, 0 fail, check:floor OK (pass 1391, floor 1391), check:state OK (src), check:law OK (src), check:diff findings: 0 (base 53c0c8fe), exit 0 |
| node scripts/check-diff.ts <kit commit> | findings: 0 |
| tests/FLOOR | 1385 -> 1391 |
| npx eslint --max-warnings 0 . | exit 0 (0 warnings, kit smoke-f6b.mjs included) |
| npx tsc -p tools/tsconfig.json --noEmit | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| smoke-f6b.mjs | 27 ok (9 checks each at 390x844, 360x800 and 390x844 reduced motion), SMOKE PASS, exit 0 |
| plants-f6b.py (clean committed tree) | a-f each "valid TS yes" (eslint exit 0, tools tsc 3 lines, root tsc exit 0) and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| F6 tap-path.mjs | 42 ok, SMOKE PASS, exit 0 |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; b2s SHA256SUMS cb9e37b4c6e661...; core-types.ts sha256 897d51db...; all unchanged |
| Seed, PNG, deps, tree | data/ and fixtures/ unchanged (C-F5-1 Archer spark seed untouched); 0 PNG changes; package files unchanged; git status clean after every run |

All 6 plants were caught on behaviour, not on a crash: a, b, c fail assertions in f6b-colour-chips.test.ts; d fails the chip-row test; e fails smoke check 7 (Test stamp stays yellow) at all three sizes; f fails smoke checks 3, 4 and 5 (stamp "none", hit-white 0).

## Build law, caches and performance

- Law 13, no new cache: the diff adds no Map, WeakMap or cache. lookPixels builds the tinted picture with the existing recolour, and the driver keeps caching look pictures by id as before. A tinted stamp adds at most one look id per stamp, turn and outline combination, inside the existing 16 MB LRU.
- Law 12: middleStop is a named function with a comment; the missing tag list reads as the named NO_TAGS.
- Tag order: pieceLook pushes tn# only when tint is true and the ramp resolves, after the turn tag and before hw: and ol#. fx-live.ts passes p.kind === "stamp", so only stamps are tinted. The new tests check the order, including hit-white after the tint, and plant c (tint after hit-white) is caught.
- fx-strip: the preview link is now createSceneLink(frames) with a frame source built from fxPx, RASTERS and frameOf, and load reads fxPx(id) ?? pixelsOf(RASTERS[id]) ?? link.pixels(id). Plant f shows the previews lose the tinted, hit-white and outlined pieces without it.
- No new clock or rAF: no requestAnimationFrame, timer or clock is added in product code; the preview keeps its existing driver. UNIT/TILE pipes are untouched (no coordinate math changed). check:law OK.
- Performance: the per-piece work adds one middleStop lookup and at most one tag; recolour runs once per new look id and is then cached, so there is no per-frame recolour. The full suite, including the perf and stress budget tests, passes at 1391 / 0. The preview loop runs at 36 rAF per 600 ms at 390 and 360, the same as F6.
- Shared ramp table: dress().style.ramps is now CHIP_RAMPS (8 ramps) instead of water and fire only.

## RotSprite pin, phone gate and attribution

- tests/runtime/scene/fx-particles.test.ts changes one expected string in the RotSprite test: "r4|ol#402040" becomes "r4|tn#a04080|ol#402040" for the outlined stamp with tint_ramp bloom in a test world whose ramps include bloom. Every other assertion in that test, and the hit-white pin "r4|hw:white|ol#000000", is unchanged. No assertion is dropped.
- Phone gate: F6b changes how a tinted stamp is drawn, but only when its tint_ramp resolves in the ramps. On main, Test knew only water and fire; now Test knows the 8 chip ramps. No demo or fixture effect stores a chip (data/ and fixtures/ are unchanged, and the Archer spark seed has no chip), and smoke check 8 confirms a fresh demo's Line Shot stamp stays plain yellow with look "-". So the demo's Test look on the phone is unchanged, and the phone-gated look note in QA-NOTE-f6b.md and the guide's "Phone look check (phone-gated)" section are for an optional later page. F6b's Acceptance list has no phone row, and no page is published, so F6b needs no phone rows before merge.
- Attribution: UX Option 1 is credited to the Editor & UX Designer in the guide, QA-NOTE, paste and code comments. The middle stop, stamps only, shared table, preview look pictures and pin rulings are credited to EA. The CEO is named only for the typed OK before any phone page and for the earlier "CEO-approved btf-ashroad@3 effect ramps (16 Nov)" palette. No UX or EA choice is attributed to the CEO.

## Interactive QA probes (headless Chrome, touch, fresh demo project)

| Probe | 390x844 normal | 360x800 normal | 390x844 reduced motion |
|---|---|---|---|
| Stage landing | 0 rAF / 600 ms, 0 overflow | same | same |
| Effects colour row on Archer spark | exactly grass, dirt, stone, water, fire, frost, holy, venom; 2 rows of 4; chips 84x48; no rock or bloom; 0 buttons <44 px; 0 overflow | same, chips 76x48 | same |
| Effects preview, no chip | plain yellow 246,192,74 | same | same, 0 rAF / 600 ms |
| Effects preview, each chip | each chip gives its middle stop (grass 72,102,36; dirt 144,99,56; stone 86,86,92; water 42,93,138; fire 232,118,42; frost 34,112,178; holy 200,138,44; venom 60,132,36); 8 distinct, none yellow | same | same; picking fire redraws the still (canvas changed) and rAF stays 0 |
| Reload | frost still pressed, preview frost 34,112,178 | same | same |
| Undo | fire -> Undo (toast undo) -> frost pressed, preview frost | same | same |
| Reset to default | no chip pressed, plain yellow | same | same |
| Ability Effect row preview, venom | venom 60,132,36, 0 overflow | same | same, 0 rAF |
| Close sheets | 0 pending rAF, 0 rAF / 600 ms, 0 preview canvases | same | same |
| Test, Archer Line Shot with venom | stamp look tn#3c8424, changed pixels green (about 91,160,33), no yellow stamp | same | same |
| Page errors | 0 | 0 | 0 |

Edge cases, checked directly against the scene link with the new and the old ramp tables:

| Saved tint_ramp | Look with F6b ramps | Look with main's ramps |
|---|---|---|
| none | no tag | no tag |
| rock | no tag | no tag |
| bloom | no tag | no tag |
| unknown ("nosuch") or empty | no tag | no tag |
| grass, frost (and the other new chips) | tn# middle stop | no tag (main's Test did not know them) |
| fire | tn#e8762a | tn#e8762a |

rock, bloom and unknown values stay valid saved values and get no tint, as on main. Because rock and bloom are hidden from the row, a saved rock or bloom shows no chip pressed.

## Notes (not blocking)

1. Side effect of the shared table: Test's effect lights take their colour from lightColour, which looks up light_ramp, then tint_ramp. With the 8 chip ramps, an effect whose tint_ramp is grass, dirt, stone, frost, holy or venom now lights with that ramp's lightest stop instead of the default #ffb048 (for example frost #ecfbff, grass #c4aa4a). The snapToRamp fallback pool for tint_snap "ramp" with no picked ramp is also larger. No demo or fixture data stores those ramps, QA-NOTE ruling 7 discloses the snap pool, and the suite passes. Worth knowing for projects that already store a chip.
2. The preview's made map (existing, one canvas per look id) now also holds canvases for tinted looks. It is per preview and goes away with it, so it is not a new cache.
3. An effect saved with rock or bloom shows no pressed chip, because those chips are hidden. UX Option 1 says such an effect gets no tint, as before; the row gives no hint that a hidden value is stored. Cosmetic.

## Summary for EA

OK TO SEND. Root and kit SHA256SUMS, modes, 0 box paths, all 10 blobs, trial tree 7e495f76 and size 159 (+142 -17) reproduce on 53c0c8fe, on a simulated kit commit on 53c0c8fe, and on one on docs-only origin/main 0a360faf. Green is 1391/0 with FLOOR 1391, eslint is clean, tools tsc shows only the 3 known lines, smoke-f6b gives 27 ok, plants 6/6 valid TS and caught on behaviour with restored: clean, tap-path gives 42 ok, b2s gives 37 ok, and the pins and the C-F5-1 seed are unchanged. No new cache, clock or rAF; middleStop and NO_TAGS are named; tn# is on stamps only, after the turn and before hw: and ol#; the preview link has a frame source and load asks link.pixels(id). The RotSprite pin changes one expected string and drops no assertion. The demo's Test look is unchanged, so no phone rows are needed before merge. Probes at 390, 360 and reduced motion show the 8 chips in 2 rows of 4, each chip's middle stop in the Effects preview, the ability preview and Test, persistence over reload and undo, 0 overflow, 0 small targets, 0 leaked loops and 0 page errors.

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-f6b && sha256sum -c SHA256SUMS); find modes; scan for box paths.
- Fresh anonymous clone on a filesystem with free inodes: git ls-remote origin main gh-pages; git diff --name-status 53c0c8fe origin/main; extract the step-f6b.md diff block, compare with f6b-trial.patch, apply on 53c0c8fe, on a simulated kit commit on 53c0c8fe, and on one on 0a360faf; verify trial tree 7e495f76, all 10 blobs, and sh scripts/step-size.sh.
- On the simulated kit commit + trial commit: npm ci, npm run green, node scripts/check-diff.ts <kit commit>, npx eslint --max-warnings 0 ., npx tsc -p tools/tsconfig.json --noEmit, smoke-f6b.mjs, plants-f6b.py on the committed tree, F6 tap-path.mjs, the b2s smoke, pins, seed and PNG diff.
- git diff 53c0c8fe for the render, preview and test files; read the RotSprite test and the phone look check section.
- Interactive probes in headless Chrome with touch at 390x844 (normal and reduced motion) and 360x800 (normal): chip row layout and sizes, each chip in the Effects preview, reload, undo, reset, ability preview, Test cast, loops and page errors. Edge cases: scene-link looks for tint_ramp rock, bloom, unknown, empty and each chip, with the new and old ramp tables.
