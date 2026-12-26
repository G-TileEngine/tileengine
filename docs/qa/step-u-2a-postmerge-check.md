# Phase 1b Maker Step U-2a r1 Post-Merge Check (PR #215)

Date: 2026-12-26 (Europe/London, UTC+0). Independent QA post-merge check of `origin/main` merge commit `2380e585265feb3b8d06f5e8ce9ed62d6cdf9e30`, from a fresh anonymous clone. No EA `verify-*.sh` script was run.

**Verdict: PASS.** The merge matches the reviewed branch tip `eafca4da` exactly, all gates and smokes pass, and the live Maker built from merged `main` keeps the M1 search fix and the U-2a flows on both touch viewports.

## 1. Git state

- `origin/main` = `2380e585265feb3b8d06f5e8ce9ed62d6cdf9e30` ("Merge PR #215: Step U-2a r1: Abilities Tab Cards, Bottom Add & Restyled Picker with Search on Top", 2026-12-26 11:37 UTC+0).
- Parents: `068d4e6f48f24ebee1caf9e2db59054dee858e65` + `eafca4da2877504017fb254329d4d0555f84bef7`.
- Tree: `92a7ca3cf98ef8cdbc3ae44c1e28129ad297865d`.
- `git diff eafca4da 2380e585`: empty (`0` lines). The merge tree is the branch tip tree.
- `origin/gh-pages` = `f025993bfbbb79732a59f7640b80066b013115e5`, untouched.
- Files-table blobs, `8/8` match the locked U-2a r1 v2 kit review:
  - `tests/FLOOR` `eff9e161f00715d3eca588184ebb26b2d5dcc19a`
  - `tests/editor/u2a-abilities-picker.test.ts` `6e9ab1b45efbbbf1dc2cd5c280b3468c54c698e6`
  - `tools/maker/ability-panel.ts` `0e42135fc42a10bcad97a7d9c8a4c64dccf495af`
  - `tools/maker/add-ability.ts` `971881da625712f3e8d78e66b1355435011b2b7c`
  - `tools/maker/app.css` `6e7ef95b45d1d26038b23587d5d641f15b39d6e3`
  - `tools/maker/home.ts` `9a3fb9afeb46d91ccaaff39a95f0e4462681be8d`
  - `tools/maker/studio.ts` `1ca7ecc83d31cb6735e886ff95c7d160a6526d42`
  - `tools/maker/units.ts` `7773e6738d70ab3d31417eaa24337975646dcdc1`
- Step size vs `068d4e6f`: `step-size: 326 changed lines (+288 -38)` (`scripts/step-size.sh`, 8 step files). Including the 3 hand-back files the raw diff is `416 (+378 -38)`; the hand-back is not counted in step size.
- Changed paths vs `068d4e6f`: the 3 hand-back files (added), `tests/FLOOR`, `tests/editor/u2a-abilities-picker.test.ts` (added), and the 5 Maker files above plus `tools/maker/units.ts`. Nothing else.
- Permanent pins unchanged vs `068d4e6f` (`0` diff): `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` `04c152c4` (sha256 `897d51db`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a` (sha256 `cb9e37b4`, `sha256sum -c` `4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`. `package-lock.json` `85b42f99` unchanged.
- Untouched trees vs `068d4e6f`: `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `package.json`: `0` diff.
- `tests/FLOOR` = `1616`.
- `handback/step-u-2a/r1/`: exactly 3 files (`HANDBACK.md`, `changed-files.txt`, `stat.txt`). `node tools/checks/box-paths.ts`: `box-paths PASS`. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py`: `handback paths: 0 hits`. Raw grep for box paths: `0` hits.
- Locked QA docs unchanged, mode `444`: `step-u-2a-r1-kit-review.md` sha256 `53698da68e687b8c3edccfa224d47b8cdda7b9da6a5765a090d591a191ac4efd`; `step-u-2a-r1-v2-kit-review.md` sha256 `50ffa392cd17a9a2da98f397821a91684889eb22effe878b59ff946fef101c9c`; `step-u-2a-r1-review.md` sha256 `68e0cd0f824d234b2aa20f95a7c7df665d05dc4e7dbfd4be8a5696b586538cdd`.

## 2. Automated gates (freshly run on `2380e585`, `TMPDIR` set)

- `npm ci`: exit 0 (`135` packages).
- `npm run green`: exit 0. `1616` tests, `1616` pass, `0` fail, `0` skipped, `0` cancelled. `check:floor OK (pass 1616, floor 1616)`. `typecheck`, `typecheck:tools`, `lint` (`eslint --max-warnings 0`), `deps` (`204` modules, `577` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`.
- `check:diff` inside green on `main` checks only uncommitted lines (`findings: 0`). Run against the base: `node scripts/check-diff.ts 068d4e6f`: `check:diff findings: 0 (base 068d4e6f)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0. `npx tsc --noEmit -p tsconfig.json`: exit 0.
- `tests/editor/u2a-abilities-picker.test.ts`: `4/4`. The 8 related editor files (`u2a-abilities-picker`, `u1b-unit-art-preview`, `u1a-unit-sheet`, `units`, `ability-panel`, `add-ability`, `maker-law`, `checkpoint`): `31/31`.
- b2s smoke, 3 runs one after another, ports `6341`, `6342`, `6343`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- Working tree clean after the runs.

## 3. Live Headless Chrome (touch on, Maker built from merged `main` `2380e585`, stamp `83d1b773d10d`)

Viewports `360x800@3` and `390x844@3`. Flow: New project, Demo, Continue, Create, More, Units. Same result on both viewports unless noted.

- **Archer Abilities tab (default):** `Abilities` selected, Preview-on-stage card shown. 2 restyled cards (Basic Attack, Line Shot), each with a 25-cell 5x5 mini diagram, name, summary, pill tags (3 and 2), card `Test` and `×`. `Add ability` is at the bottom of the tab, below the last card (`296x48` at `360`, `326x48` at `390`).
- **Knight Abilities tab:** `No abilities yet. Add one below.`, `Add ability` at the bottom (`296x48` at `360`, `326x48` at `390`). No "Coming soon".
- **Picker:** one `section.sheet.studio[data-studio="ability-picker"]`, `0` nested, from Archer and from Knight. Search field on top (`48.0` tall, top `119`), above the first card (top `270.8`).
- **M1, `zzzzzz`:** typed one character at a time; focus stayed in the field, caret at 6. Both picker cards `hidden`, `display: none`, `boundingBox() === null`. `No abilities match your search.` shown alone (`display: block`).
- **M1, `LiNe`:** Basic Attack `display: none`, box `null`. Only Line Shot visible (`display: flex`, `296x84.4` at `360`, `326x84.4` at `390`). Empty state `display: none`, box `null`. Focus kept, caret at 4.
- **Cleared search:** both cards back to `display: flex`.
- **Add and Undo (Knight):** tapping Line Shot returns to the Unit sheet `Abilities` tab with the new card marked `data-just-added` and the bottom `Changed · Undo` toast (Undo `74.6x48.0`; toast bottom `784` at `360`, `828` at `390`). Toast `Undo` removes it, restores the empty line, and keeps the sheet open.
- **Remove and Undo (Archer):** card `×` on Basic Attack leaves Line Shot and shows the bottom `Changed · Undo` toast. `Undo` restores both cards and keeps the sheet open.
- **Buttons:** every hittable button in the top sheet on the Units list, Archer Abilities (top and scrolled to bottom), Knight Abilities, the picker (open, `zzzzzz`, `LiNe`), after remove with the toast, and after add with the toast is at least `44.0x44.0` CSS px (smallest side `44.0`, `0` undersized). `0` buttons outside the viewport sideways, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors on both viewports.
- **Screenshots inspected:** Archer cards, Archer scrolled to the bottom, Knight empty, picker, `zzzzzz`, `LiNe`, removed with toast, added with toast. The `zzzzzz` shots show the empty line with no cards; the `LiNe` shots show only Line Shot with its `Added` mark. Calm r62 Maker look, crisp 5x5 mini diagrams, bottom toast clear of the cards. On the added-toast shot the toast covers the lower part of the blue `Test` button while it is shown; this is the existing toast overlay, not a regression.

## 4. Result

No drift between the reviewed branch and merged `main`. **PASS.**
