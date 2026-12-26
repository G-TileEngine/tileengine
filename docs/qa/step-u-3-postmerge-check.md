# Phase 1b Maker Step U-3 r1 Post-Merge Check (PR #216)

Date: 2026-12-26 (Europe/London, UTC+0). Independent QA post-merge check of `origin/main` merge commit `ff9587175e1c70c1320563be47665bf600a3adf9`, from a fresh anonymous clone. No EA `verify-*.sh` script was run.

**Verdict: PASS.** The merge matches the reviewed branch tip `b35af2ec` exactly, all gates and smokes pass, and the live Maker built from merged `main` keeps the U-3 Ability Details flows on both touch viewports.

## 1. Git state

- `origin/main` = `ff9587175e1c70c1320563be47665bf600a3adf9` ("Merge PR #216: Step U-3 r1: Ability Details, Reach Pills + 7x7 Grid, Full-Bleed Effect Preview & Static Effect Cards", 2026-12-26 15:45 UTC+0).
- Parents: `d3a5030848f15f4fb1f48c46899d0e1e66577172` + `b35af2ecdc77716eb65b3fd5cbfdf8489584ec77`.
- Tree: `e091c62563d5b590e1c5b95670b9b2a4430ec91a`.
- `git diff b35af2ec ff958717`: empty (`0` lines). The merge tree is the branch tip tree.
- `origin/gh-pages` = `f025993bfbbb79732a59f7640b80066b013115e5`, untouched.
- Files-table blobs, `7/7` match the locked U-3 r1 kit review:
  - `tests/FLOOR` `c7720795b1cfdeefc037a04d7be0e6654264d983`
  - `tests/editor/u3-ability-details.test.ts` `41fd40a80ec1fe2beeed1243c296cd77b03b4258`
  - `tools/maker/ability-panel.ts` `0d5d32b1fec412f5ef756015e7bf2635c039a0fd`
  - `tools/maker/app.css` `9a6a1abd744592e30ff863b44239babe24d8e42b`
  - `tools/maker/studio.ts` `1b3d485b27bc223519dc9618a46fac73f1d339b7`
  - `tools/maker/unit-diagram.ts` `73a5a09cfb6eeddc13388a61fef573f1c439666d`
  - `tools/maker/units.ts` `867edafc65f3728e269a6be7e7807fd062e94bb8`
- Step size vs `d3a50308`: `step-size: 351 changed lines (+323 -28)`, 1 over the `350` target and inside the `400` hard cap. Including the 3 hand-back files the raw diff is `10` files, `+411 -28`.
- Changed paths vs `d3a50308`: the 3 hand-back files (added), `tests/FLOOR`, `tests/editor/u3-ability-details.test.ts` (added), and the 5 Maker files above. Nothing else.
- Permanent pins unchanged vs `d3a50308`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c` `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- Untouched trees vs `d3a50308`: `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `package.json`, and `docs/`: `0` diff.
- `tests/FLOOR` = `1620`.
- `handback/step-u-3/r1/`: exactly 3 files (`HANDBACK.md`, `changed-files.txt`, `stat.txt`). `node tools/checks/box-paths.ts`: `box-paths PASS`. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py`: `handback paths: 0 hits`. Raw grep for box paths: `0` hits.
- Locked QA docs unchanged, mode `444`: `step-u-3-r1-kit-review.md` sha256 `b6dfed2377730e4ba80c55c42eeb49595e71df9f83694e83d3e9e1c89fd1aa1f`; `step-u-3-r1-review.md` sha256 `813dc6ea137035ce92287e39f2693addcdb589793c5c0494f426771f87f0f0a9`.

## 2. Automated gates (freshly run on `ff958717`, `TMPDIR` set, `CHROME` pointing at the system Chrome)

- `npm ci`: exit 0 (`135` packages).
- `npm run green`: exit 0. `1620` tests, `1620` pass, `0` fail, `0` skipped, `0` cancelled, `0` todo. `check:floor OK (pass 1620, floor 1620)`. `typecheck`, `typecheck:tools`, `lint` (`eslint --max-warnings 0`), `deps` (`204` modules, `577` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`.
- `check:diff` inside green on `main` checks only uncommitted lines (`findings: 0`). Run against the base: `node scripts/check-diff.ts d3a5030848f15f4fb1f48c46899d0e1e66577172`: `check:diff findings: 0 (base d3a50308)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0. `npx tsc --noEmit -p tsconfig.json`: exit 0.
- Targeted run (`u3-ability-details`, `u2a-abilities-picker`, `u1b-unit-art-preview`, `u1a-unit-sheet`, `units`, `ability-panel`, `add-ability`, `maker-law`, `checkpoint`, `effects-10c`, `effects-10d`, `f1-look-kit`): `51/51`, including `U-3` `4/4`.
- b2s smoke, 3 runs one after another, ports `6371`, `6372`, `6373`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- Working tree clean after the runs.

## 3. Live Headless Chrome (touch on, Maker built from merged `main` `ff958717`, stamp `6cd093ffbb94`)

Viewports `360x800@3` and `390x844@3`. Flow: New project, Demo, Continue, Create, menu, Units, Archer, Line Shot. Same result on both viewports unless noted.

- **Open details:** tapping the Line Shot card opens one `section.sheet.studio[data-studio="ability-detail"]`, `0` nested. Title `Line Shot (stops on first hit)`. Header button `← Back`. No "Coming soon".
- **Reach pills:** `4` pills (`1 tile` `68.0x48.0`, `2`/`3`/`4 tiles` `74.6x48.0`), `3 tiles` pressed at start.
- **`7x7` grid:** `49` cells, one caster at index `24`, row `3`, column `3`, `data-caster="true"`; `12` cells `on` at reach 3.
- **Reach change and Undo:** `1 tile` presses that pill, the grid drops to `4` `on` cells, and the bottom `Changed · Undo` toast appears (Undo `74.6x48.0`). Toast `Undo` restores `3 tiles` and `12` `on` cells, and the details sheet stays open (one sheet).
- **Full-bleed preview:** hero and `canvas[data-fx]` are `left 0`, `right 360`, width `360` at `360`, and `left 0`, `right 390`, width `390` at `390`. `image-rendering: pixelated`. `0` horizontal overflow. Canvas pixels sampled over about 1 s change, so the preview animates.
- **Static effect cards:** `None` (`Default`), `Archer spark` (`Saved`, pressed at start), and `10` `Built-in` cards under the `Built-in` heading.
- **Effect tap and scroll:** with the inner `.studio-body > .body` at `scrollTop 900`, tapping `Cut` by touch selects it, changes the hero label to `Cut`, and shows the toast; `scrollTop` stays `900`. Toast `Undo` restores `Archer spark` and keeps `900`. The details sheet stays open.
- **Back:** `← Back` returns to the Unit sheet `Abilities` tab as one non-nested sheet. With the Unit sheet at `scrollTop 120` before opening details, Back restores `120`. After the reach change was undone, the Line Shot card shows `Range (tiles): 3, Damage: 2`.
- **Buttons:** every hittable button in the sheet or toast on the Unit sheet Abilities tab, Ability Details (top, reach with toast, scrolled to effect cards, after an effect tap with toast) is at least `44.0x44.0` CSS px (smallest side `44.0`, `0` undersized). `0` buttons outside the viewport sideways, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on both viewports.
- **Screenshots inspected:** Ability Details top, Reach card after `1 tile` with the bottom toast, scrolled to the effect cards, after selecting `Cut`, and Back to the Abilities tab. Full-bleed crisp preview, Reach pills and `7x7` grid with the caster marked `You` in the centre, static effect cards, calm r62 Maker look, no clipping.

## 4. Non-blocking notes

- Step size `351` is 1 line over the `350` target, inside the `400` hard cap, as already recorded in the branch review.
- The bottom toast floats over the lower effect cards while open. This is the standing bottom-toast behaviour, not a regression.
- Built-in card summaries read `3 steps · fire` before any built-in is picked and `1 step` after `Cut` is picked, the existing `withFx` catalogue copy already noted in the branch review.

## 5. Result

No drift between the reviewed branch and merged `main`. **PASS.**
