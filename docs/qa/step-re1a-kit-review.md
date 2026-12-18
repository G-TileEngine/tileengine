# Step RE1a kit review: "Browser-safe bake core in src/art/ + dep rules + art-style.md §(j) wording fix" (QA & Build Guard)

Kit: share folder re1a (guide step-re1a.md r1, paste step-re1a-r1-paste.md, PUSH-LIST.txt, VERIFY.md, QA-NOTE-re1a.md, re1a-trial.patch, numstat-re1a.tsv, kit/step-re1a plants-re1a.py and SHA256SUMS, tools/verify-re1a.sh, verify-out/). Base: main edf485a8 (67c35f4 CN-032 docs, then edf485a8 F6b r1 post-merge QA check).
All checks were rerun by QA on a fresh anonymous clone, on a filesystem with free inodes. EA's verify-re1a.sh was not run, no kit file was edited, nothing was pushed, merged or published, and no one was messaged.

## Verdict: OK TO SEND

Every EA claim reproduces on the fresh clone. The deep review of src/art/, the dep rules, the art-style.md §(j) wording and the CN-032 notes found no bug. Five small notes below are not blocking.

## Kit integrity

- Root SHA256SUMS is df29c48008e073d1867c1d5e030db7316a793d0c17626f7021bcb59ea34e84df, and all 21 entries are OK. kit/step-re1a/SHA256SUMS is e2c93f743923e34aa0e8b9bddc2fad968b8248461d1116f6a531e15235021e06, and plants-re1a.py (79159017...) is OK. Both were rechecked at the end of the review and are unchanged.
- Modes: 5 dirs, all 755; 22 files, all 444; 0 symlinks.
- Box paths: a scan for the box path prefixes and for tokens finds 0 hits. The only path-like hits are the 3 known tools tsc lines in verify-out/tsc.txt, which quote tools/maker/home.ts.
- Guide step-re1a.md: sha256 9496bcfd51bd8d7af086d029495a5c8ebf39dec7b49e938bdc385c5dc8505368, 493 lines. Paste step-re1a-r1-paste.md: sha256 26b12a74... Trial patch re1a-trial.patch: sha256 0fb02d08...
- The guide has an explicit "**Done means:**" line (L8) covering the browser-safe core (palette and outlineBy, deterministic vnoise/fbm, sprite ops including place with legend and keep mask and RGBA outline, declarative ShadeSpec, built-in "crate" parity), the dep rules, the art-style.md L62 §(j) wording, green 1397/0 with FLOOR 1397, b2s 37/37, 6 plants CAUGHT and the 3 pins.
- The paste is for a ChatA builder only (no A/B), branch step/re1a-r1-chatA. Its L1-2 are byte-equal to the F6b r1 paste L1-2.
- PUSH-LIST.txt names the 3 files to push (docs/maker/steps/step-re1a.md, handoff/steps/tests/step-re1a/plants-re1a.py and SHA256SUMS), all sha256 values match, and the 3 unchanged pins are listed. PUSH-LIST, VERIFY, QA-NOTE and the guide agree on the base, size 366 (+364 -2), 10 files, the counts and the pins. The Files table, numstat-re1a.tsv and the applied numstat agree.

## Apply, size and blobs

- origin/main is edf485a810827819f589388221289f8c4df13c83 and gh-pages is 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, both unchanged, checked before and after the reruns.
- The guide's embedded diff is byte-equal to the diff section of re1a-trial.patch; the patch only adds git's "-- " / "2.47.3" signature after it.
- Applied on edf485a8, the tree is b17d95c6b5e77cdbbd39502cbf8f962847e6cf85, EA's trial tree.
- All 10 before and after blobs match the Files table: .dependency-cruiser.cjs 64d740b4 -> 6fa4688e; art-style.md e112099c -> 81a587ee; src/art/bases.ts 97448058, blocks.ts 27599df5, index.ts 389674ea, palette.json de27468e, palette.ts 44f2a294, sprite.ts 8f268bff; tests/FLOOR 700bb688 -> 1a7d37ee; tests/art/re1a-bake-core.test.ts 0455112c.
- A simulated docs-only kit commit on edf485a8 (the 3 PUSH-LIST files) plus the trial gives step-size "366 changed lines (+364 -2)" across 10 files, 34 under the 400 cap. The same line comes out against edf485a8.

## Fresh-clone reruns (trial on the simulated kit commit, fresh npm ci, Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1397 tests, 1397 pass, 0 fail, check:floor OK (pass 1397, floor 1397), depcruise "no dependency violations found (195 modules, 544 dependencies cruised)", check:state OK (src), check:law OK (src), check:diff findings: 0 (base edf485a8), exit 0 |
| node scripts/check-diff.ts <kit commit> | findings: 0 |
| tests/FLOOR | 1391 -> 1397 |
| npx eslint --max-warnings 0 . | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| kit SHA256SUMS in the clone | plants-re1a.py: OK |
| plants-re1a.py (clean committed tree) | a-f each "valid TS yes" (eslint exit 0, tools tsc 3 lines, root tsc exit 0) and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| b2s smoke (port 18983) | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f; all unchanged |
| Scope, tree | tools/, data/, fixtures/, package.json and package-lock.json unchanged; 0 PNG changes; git status clean after every run |

All 6 plants were caught on behaviour, not on a crash. a (src/core imports src/art) fails only-runtime-editor-import-art and core-imports-only-types; b (src/art imports node:path) fails art-no-node-or-io; c (place ignores the keep mask), d (hash2 ignores the seed), e (crate grid height) and f (outlineRgb ignores outlineBy) each fail assertions in re1a-bake-core.test.ts. So the plants do test the dep rules, in both directions.

## src/art/ code review

- Files: palette.json, palette.ts, blocks.ts, sprite.ts, bases.ts and the index.ts barrel. All imports inside src/art/ are "./palette.json" (JSON module import) or sibling ./ files. A search finds no node:, fs, path, crypto, zlib, url, sharp or pngjs import, and no Buffer, process, __dirname, requestAnimationFrame, timer, Date, performance or Math.random. The literal "art-bake" appears nowhere under src/.
- Determinism: hash2, vnoise and fbm are integer hash math; the test checks vnoise and fbm against tools/art-bake/blocks.ts. Shading uses Math.fround where the bake does, and roundEven is round-half-to-even. colourise writes a plain Uint8Array of RGBA, with no canvas.
- Crate parity: the crate test pins the 32 px 17x25 grid / 19x27 outlined RGBA, foot [10, 26], k 1.3 and the crate shadow, and the outlined RGBA sha256 99ef690d... at 32 px and 97047142... at 48 px (27x40, foot [14, 39]). It passes.
- palette.json holds the same data as tools/art-bake/palette.json (parsed JSON equal; only the whitespace differs, minified to one line). Its style string carries the CEO 2026-11-27 20:14 and 20:16 style ruling, copied as data from the existing palette.
- Law 13, no new cache: no Map, WeakMap or memo; every call builds its own arrays. Law 12: helpers are named (clamp, roundEven, at, band, sstep, jitterOf, fill, pixelRgb, outlineOf, lidStep, frontStep); the constants CRATE_SCALE, LIGHT, DIRS and NO_BIAS are named.
- No new clock or rAF, UNIT/TILE pipes untouched, no chess tree copied (no g-tile-engine or towerchess path). Nothing else under src/ imports src/art/ yet, so no runtime, engine or game behaviour changes. Scope is the 10 files in the table, nothing more.

## Dep rules

Three rules are added to .dependency-cruiser.cjs:
- art-imports-only-types: ^src/art may only import ^src/art or ^src/types.
- art-no-node-or-io: ^src/art may not import dependencyTypes core, npm or unknown.
- only-runtime-editor-import-art: anything under src/ outside src/art, src/runtime and src/editor may not import ^src/art.

QA probed each rule with depcruise in a scratch folder outside the clone:

| Probe | Result |
|---|---|
| art -> src/core, art -> src/editor | blocked by art-imports-only-types |
| art -> tools | blocked by the existing no-tools-in-src |
| art -> fs, art -> zlib, art -> node:crypto | blocked by art-no-node-or-io |
| art -> ./palette.json | allowed (exit 0) |
| core -> art | blocked by only-runtime-editor-import-art and core-imports-only-types |
| sim -> art, project -> art, paint -> art, src/index -> art | blocked by only-runtime-editor-import-art |
| runtime -> art, editor -> art | allowed, as the rule name says |

The unit test's dep-check test also runs depcruise on five planted cases (core->art, sim->art, art->node:fs, art->sharp, art->editor).

## art-style.md §(j) wording fix

L62 (in §5 Port check, the line plan §(j) item 1 names) changes from "The port stays in tools/art-bake/ with its own package.json. No bake code or library reaches the root package.json, the engine or games." to "The offline Node/CLI/PNG-I/O port stays in tools/art-bake/ with its own package.json. A thin browser-safe bake core lives in src/art/ (roadmap row RE, plan § (h) and § (j)); no Node, CLI or PNG-I/O bake code or dependency reaches the root package.json, the engine or games."
The old line does contradict plan §(h) once RE1a adds src/art/, so the drift is real. The new line matches the code: the Node port stays in tools/art-bake/ (unchanged), and src/art/ is browser-safe. It keeps the ban on Node, CLI and PNG-I/O code and adds no new rule. It cites the roadmap and plan, and names no person, so no ruling is attributed to the CEO.

## CN-032 notes, attribution and phone gate

- Shadow: src/art/sprite.ts L6 is Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]], the same shape as ShadowShape in src/project/read/shadow.ts (CN-030), and Made.shadow is readonly Shadow[]. No adapter is needed.
- Base ids: BASES = { crate: crateBase }, a bare lowercase id, matching { "op": "base", "id": "crate" } in CN-032 and project-format r45 §6.10. No "@" appears, so it cannot be confused with a project "<id>@<version>" ref.
- The pinned notes 1-6 in step-re1a.md and the QA note match the code.
- Attribution: the CEO is named only inside the palette style string copied from the existing palette. No CoS, EA, UX, DSK or builder ruling is labelled as a CEO ruling.
- Phone gate: RE1a has no phone rows (the only "phone" text is context inside the art-style diff), adds no visible change, and the guide, paste and PUSH-LIST say the builder never publishes gh-pages. gh-pages is unchanged.

## Notes (not blocking)

1. put(grid, x, y, ...) does not check bounds, so an out-of-range x or y writes a stray index or grows the array. The crate only writes inside its grid. Worth a guard when RE1b/RE1c let recipe ops call put.
2. The dep-check test makes its scratch folders with mkdtempSync(join(tmpdir(), ...)), so it writes to the system temp folder rather than TMPDIR under the workspace. It passed here and cleans up after itself.
3. src/runtime/ and src/editor/ may import src/art/. That follows the rule name, but RE1b/RE1c should confirm which of them is meant to render recipes.
4. The new §(j) wording is not the sentence plan §(j) item 1 proposed ("During the port (ART1a–ART2) the recipes stay in tools/art-bake/ ..."). It describes the state after RE1a instead, which is accurate now, but plan §(j) item 1 still quotes the old proposal.
5. VERIFY.md says the trial blobs match tip cee6701d (tree b17d95c6). Only the tree was checked by QA; the tree matches.

## Summary for EA

OK TO SEND. Root and kit SHA256SUMS, modes, 0 box paths, all 10 blobs, trial tree b17d95c6 and size 366 (+364 -2) reproduce on edf485a8 and on a simulated kit commit on edf485a8. Green is 1397/0 with FLOOR 1397, depcruise 0 violations (195 modules, 544 deps), eslint is clean, tools tsc shows only the 3 known lines, plants 6/6 valid TS and caught on behaviour with restored: clean, b2s gives 37 ok, and the pins are unchanged. src/art/ has no Node import, no cache, no clock and no rAF. The three dep rules block what the guide says and are tested by plants a and b. The §(j) wording fixes real drift without naming the CEO. Shadow and the "crate" base id match CN-030, CN-032 and project-format r45. No phone rows and no publish.

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-re1a && sha256sum -c SHA256SUMS); find modes; scan for box paths and tokens.
- Fresh anonymous clone on a filesystem with free inodes: git ls-remote origin main gh-pages; extract the step-re1a.md diff block, compare with re1a-trial.patch, apply on edf485a8; verify tree b17d95c6 and all 10 blobs; commit the 3 PUSH-LIST files as a simulated kit commit, apply the diff, and run sh scripts/step-size.sh <kit commit>.
- On the simulated kit commit + trial commit: npm ci, npm run green, node scripts/check-diff.ts <kit commit>, npx eslint --max-warnings 0 ., npx tsc -p tools/tsconfig.json --noEmit, plants-re1a.py on the committed tree, the b2s smoke on port 18983, pins, scope diff, git status.
- Read src/art/*, the .dependency-cruiser.cjs diff, the art-style.md diff, src/project/read/shadow.ts, CN-032 §1 and project-format r45 §6.10; probe the dep rules with depcruise in a scratch folder.
