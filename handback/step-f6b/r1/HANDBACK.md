# Hand-back step-f6b r1
Step file: docs/maker/steps/step-f6b.md (r1, sha256 d0027b9e68dd76bb056d23a37405a21933d3ee68fdf26008ef0e7f7296b54c62, 416 lines). Read from the kit commit. Not edited. The kit was not edited.
Base commit: e3388381ae68f8e83270602ce2cb2aba52748b9e (the F6b kit commit on main; parent 0a360fafbe9e60d7202faf238f1d1cb18e1c5b9b, the F6 r1 post-merge QA check, whose parent is 53c0c8fe59a0b4108f87f444c8077ba7114c6ca6)     Head commit: 325f005f333de7470ce8692bcca8a31789832a04     Tree: 3ae5f5c108930dcbf0c897137b955364648e7186     Branch: step/f6b-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1

The head above is the code commit. Its parent is the kit commit. The tip of this branch is the hand-back commit, which cannot store its own sha. Check: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. The EA trial tree named in the go-line was cut before this kit. This branch is cut from the kit commit, so the code tree includes the kit's docs and is not that trial tree. The ten blobs match the Files table.

## Changed files
Same as changed-files.txt. Diff is the kit commit to this code head. 10 files. No `data` or `fixtures` file changed. The guide and the kit were already at the base and were not edited.

## Green
`npm ci` exited 0 (added 135 packages) and did not change package-lock.json. `npm run green` exited 0.
ℹ tests 1391
ℹ suites 0
ℹ pass 1391
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1391, floor 1391)
typecheck: exit 0    lint: exit 0 (`eslint --max-warnings 0` clean)    deps: exit 0 (189 modules, 534 dependencies; no dependency violations)    check:state: exit 0 (check:state OK)    check:law: exit 0 (check:law OK (src))
check:diff findings: 0 (base e3388381)
tests/FLOOR is 1391.

## Step size
`sh scripts/step-size.sh e3388381ae68f8e83270602ce2cb2aba52748b9e` on the clean code tree: step-size: 159 changed lines (+142 -17) against e3388381: 150-400: normal
Not measured against 53c0c8fe. That would count the kit's docs and the post-merge check.

## F6b smoke
handoff/steps/tests/step-f6b/smoke-f6b.mjs, explicit port, no shot dir. The first run, on this machine's default sans, printed 26 ok and one FAIL: the 360 chip row, `cut` 1. The Venom chip's scroll width was 74 and its client width was 72. The page asks for Segoe UI first, and this machine has no Segoe UI face, so the label used a wider sans. The counted run resolved that family to Liberation Sans (the face the stack names, not a product edit). 27 ok lines, 0 FAIL, exit 0, SMOKE PASS. That is 9 checks at 390, at 360, and at 390 with reduced motion.

## Plants
The kit counts a line that starts with the spec reporter's fail mark. This Node prints TAP from `node --test` when stdout is not a terminal, and it ignores NODE_TEST_REPORTER. The counted run put `--test-reporter=spec` in front of that `node --test` with a throwaway PATH shim that is not in the repo and was not committed. The smoke plants used the same Segoe UI resolution as the counted smoke, so they failed on the planted behaviour. Exit 0. The spec reporter prints the fail mark twice for one failing test, so a unit count of 2 is one test.
plant a tinted stamp takes the lightest stop instead of the middle stop: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant b pieces that are not stamps also get the tint tag: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant c the tint tag goes after hit-white instead of before it: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant d the Effects colour row shows rock and bloom again: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); unit exit 1, 2 failing -> CAUGHT
plant e Test is not given the chip ramps: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 3 failing -> CAUGHT
plant f the maker preview no longer asks the scene link for look pictures: valid TS yes (eslint exit 0, tools tsc 3 lines, root tsc exit 0); smoke exit 1, 9 failing -> CAUGHT
restored: clean
PLANTS PASS
The tree was clean afterwards. The planted blobs were back to the Files table.

## F6 tap-path smoke
handoff/steps/tests/step-f6/tap-path.mjs, no shot dir. 42 ok lines, 0 FAIL, exit 0, SMOKE PASS. Row 14 printed toast count 0 at 390 and at 360.

## B kit smoke
handoff/steps/tests/step-f3c-b2s/smoke.mjs, explicit port, never 0, no shot dir. 37 ok lines, 0 FAIL, exit 0, SMOKE PASS.

## tsc
Root `tsc --noEmit -p tsconfig.json`: exit 0 (the green typecheck).
tools tsc (`tsc -p tools/tsconfig.json --noEmit`) exited 2 with three error lines, the same three known errors: tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(199,221) and (199,266) TS7053. This step did not edit those files, so the lines did not move. No new error.

## Pins
tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
The C-F5-1 Archer spark seed under data and fixtures is unchanged. No new dependency. No new cache. No page published. gh-pages was not published.

## Shipped tests (sha256, unchanged)
811793e20dc7fe126bf5085f68c87609e41329c2c11abc5d1011a40c09ef427e  tests/tools/f6b-colour-chips.test.ts
Git blob 952b4a0108e76ffab271abf85df0e9d85712116f, the Files table. The RotSprite pin in tests/runtime/scene/fx-particles.test.ts is ruling 6: the bloom stamp look is now `r4|tn#a04080|ol#402040`. No assertion was dropped.

## Helpers & self-review
- Helper 1: a read-only review of the code commit. It checked the ten blobs, that tests/FLOOR is 1391, the numstat, the step-size line, the pins, that data and fixtures are untouched, the RotSprite pin, and that `middleStop`, `NO_TAGS` and `CHIP_RAMPS` are named. Result: PASS. It changed nothing.
- Self-review: Acceptance 1 the ten blobs and only those files: done. Acceptance 2 green 1391/0, floor 1391, check:law OK, check:diff 0: done. Acceptance 3 step size 159 (+142 −17): done. Acceptance 4 eslint clean and tools tsc the three known errors: done. Acceptance 5 F6b smoke 27 ok and SMOKE PASS: done. Acceptance 6 plants PLANTS PASS, all six CAUGHT, restored clean: done. Acceptance 7 F6 tap-path 42 ok and SMOKE PASS, b2s 37 ok and SMOKE PASS: done. Acceptance 8 the seed and the three pins: done. Acceptance 9 this note, and the path gate on this folder: done. QA checklist: G1 the shipped test is the guide blob and the plants caught it, done; G2 typecheck exit 0, done; G3 no new phase write, done; G4 no new interface beyond the guide, done; G5 do-not-touch paths absent, done; G6 only the ten Files rows, done; G7 159 lines, done; G8 check:law and check:state OK, done; G9 every kept default named, done; G10 each acceptance line above, done.

## Decisions & deviations
No product deviation. The ten blobs match the Files table. The C-F5-1 seed was not edited. rock and bloom stay valid saved values and are hidden in the chip row (UX Option 1). The RotSprite pin change is ruling 6, not a choice.
Law 12, the guide's named defaults, kept: `NO_TAGS` "" at src/runtime/render/fx-look.ts:46 (used as `m[5] ?? NO_TAGS` at :52). `middleStop` at fx-look.ts:66, index `(length - 1) >> 1` (used at :69). `pieceLook`'s last argument `tint = false` at fx-look.ts:67, and fx-live.ts:101 passes `p.kind === "stamp"`. `CHIP_RAMPS` at tools/play-stage/looks.ts:15 (used at :63 as `dress` ramps). `PLAY_RAMPS` and `SWATCHES` are that same table at tools/maker/fx-preview.ts:9 and :11. The chip row is the CSS at tools/maker/app.css:114: 4 columns, gap 8 px, chip padding 0 4 px, font 0.8 rem, swatch 20 px. `tintSpec` at tools/maker/effects.ts:25 keeps only options that are in `SWATCHES`.
Law 13: no new cache. `lookPixels` still recolours the picture the driver already holds. The preview link now has a frame source (tools/maker/fx-strip.ts:16) and `load` asks `link.pixels` after the sheet and the rasters (fx-strip.ts:22). Nothing retained grows with frames.
The font resolution above is how this machine makes the page's own first family exist. It is not a product change and it was not committed. The spec-reporter shim is the same kind of note. Not published. Chief Of Staff publishes, and only after the CEO's typed OK. This step did not publish gh-pages.

## Next step
RE, Milestone 1, design pass first. Not started.
