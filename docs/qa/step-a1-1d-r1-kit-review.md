# Phase 1c.1 Wave 1 Step A1-1d r1 Kit Review: 1x Readability Gate

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1d-r1-chatA`
- **Base:** `origin/main` `9d0e3c3958854fec256ac24a69238b90b1c3bd80` (`FLOOR 1639`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** strict `1x` face-and-weapon readability gate (master plan 1c.1, EA architecture §4.3, DSK data contract, gauntlet §2.2), pure `src/art/`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1d.md: OK`.
- `step-a1-1d.md`: `456` lines, sha256 `a6c98c1a9d87e7433aaa2dd470a8c6447653a225971fdcc81b2aa0616b99d7b6`. The top-level copy `step-a1-1d.md` is byte-identical (`cmp`), mode `444`.
- `paste-chatA.txt`: `10` lines, sha256 `1da224f4cbe61f12ba176613c3f39688550240dd6d6a12c3ef4d7cb3d611a2a8`. Lines 1-2 are the standing builder lines, identical to the A1-1c r1 paste.
- The paste names `A1-1d r1`, branch `step/a1-1d-r1-chatA`, base `9d0e3c3958854fec256ac24a69238b90b1c3bd80`, guide `docs/maker/steps/step-a1-1d.md` with `456` lines and sha256 `a6c98c1a...`, hand-back `handback/step-a1-1d/r1/HANDBACK.md`, and `FLOOR 1645`. These match the guide.
- Box paths: `node tools/checks/box-paths.ts` on the guide, the paste and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10), the same as in the A1-1c kit.
- CEO attributions: none. The guide cites the EA architecture, the DSK data contract and the gauntlet thresholds by name, and states the eye-bar width and prop choices as design decisions, not CEO rulings.
- Done means is accurate: size `347` (`+346 -1`), both `tsc` runs exit 0, green `1645 pass / 0 fail` with `FLOOR 1645`, targeted art tests, b2s `37 ok`, goldens and pins unchanged.
- Deferral is clean: Bayer/textures (`A1-1e`), reference palette + underlay (`A1-1f`), debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`) and `M1`-`M8` macros (`1c.3`) are listed out of scope in the guide and paste, and the diff adds none of them.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `9d0e3c3958854fec256ac24a69238b90b1c3bd80`, `tests/FLOOR` reads `1639`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`372` lines) passes `git apply --check` and applies cleanly on `9d0e3c39`.
- **Trial tree:** `c9f23d82b020a076f306ea3c481d2b7bef3b5e63` (exact match).
- **Step size:** `step-size: 347 changed lines (+346 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match:**

| File | Action | Trial blob | Lines |
|---|---|---| ---: |
| `src/art/readability.ts` | A | `7418b1efe6275216c3c1bad415e6226ffe38dea8` | 208 |
| `src/art/index.ts` | M | `827e864b2ac416b9f2bf69d76bdf4e0b80a13917` | 11 |
| `tests/FLOOR` | M | `5b2b56c67c1b4a364fa5ec028f0f98fb3865ddd7` | 1 |
| `tests/art/a1-1d-readability.test.ts` | A | `5c558ac148d9a14770570024f7ffb24b39298e3a` | 136 |

- `tests/FLOOR` reads `1645`. `src/art/index.ts` gains one export line only.
- **Permanent pins unchanged (7/7 checked):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Out-of-scope paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and `.dependency-cruiser.cjs` all `0` diff.

## 3. Code and Edge-Case Audit

`src/art/readability.ts` (`208` lines), `src/art/index.ts` and `tests/art/a1-1d-readability.test.ts` (`136` lines, 6 tests) were read in full. Probes ran on the trial tree through `gateReadability1x`, `bakeRecipeInspect` and `bakeRecipe`.

- **`moss-crate`:** at tile `32` (`19x27`) and tile `48` (`27x40`), with and without attribution, the gate passes with both parts `checked: false`, no reasons, no notes and no marks. Inspect pixels equal `bakeRecipe` pixels at both sizes. Tile `32` golden SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` unchanged.
- **Baseline figures (`24x28`):** two separated 2-px eyes plus a bright side weapon pass with `roleMissing`, `eyeClusters 2`, `faceMinPixels 12`. A 6-px eye bar fails `eyesMerged` with 6 marks. Two 1-px eyes fail `eyeTooSmall` and `speckle`. Low-contrast eyes fail `eyeContrast` (contrast `0.0285`). A face with no eyes fails `eyeTooSmall` with no marks. A dull weapon fails `weaponMerged` (separation `0`); an outline line between weapon and cloak passes (separation `1`).
- **`eyesMerged`:** one horizontal eye run of width `2` or `3` passes; width `4` and `5` fail. One 2x2 eye block, one L-shaped 4-px cluster of width `3`, and one vertical 4-px run of width `1` pass. Two 2-px eyes with a 1-px gap pass (`eyeClusters 2`). This matches the guide's width rule (`eyeBarMinWidth 4`), which is narrower than the gauntlet line `components4 === 1 && eyePx >= 3` (see note 1).
- **`eyeTooSmall`:** a 1-px eye beside a 2-px eye fails and marks the 1-px cluster. Two 2-px eyes pass. Diagonal pairs are 4-connected separately, so two diagonal 2-px eyes give `eyeClusters 4` and fail `eyeTooSmall` and `speckle`.
- **`eyeContrast`:** threshold is strictly below `0.25`. Contrast `0.248198` and `0.249717` fail; exactly `0.25` (reported `0.25000000000000006`) and `0.250283` pass.
- **`faceTooSmall`:** at `24x28` the minimum is `12`. A role face of `10` or `11` px fails; `12`, `13` and `14` px do not fail `faceTooSmall`. Eye pixels count toward the sum: a 6x2 skin block holding 4 eye pixels reports `facePixels 8`, `eyePixels 4` and passes the area check. Two separated skin clusters report the largest cluster only. Reported `faceMinPixels`: `12` at `24x28`, `9` at `12x14`, `18` at `32x32`, `30` at `48x48` and `48x56`, matching `max(8, round(12 * clamp(area ratio, 0.75, 2.5)))`.
- **`weaponTooSmall`:** largest weapon cluster `1`, `2`, `3` fails; `4` and `5` pass.
- **`weaponBroken`:** vertical weapon with `0` or `1` gap passes; `2` gaps fail. Horizontal weapon (roles) with `0` or `1` gap passes; `2` and `3` gaps fail `weaponBroken`.
- **`weaponMerged`:** luma gap is inclusive at `0.18`. Via roles, grey weapon against the cloak with gap `0.181587` or `0.183118` is separated (share `1`); gap `0.179197`, `0.177666` or `0.175275` is not (share `0`, `weaponMerged`). Separation share is inclusive at `0.6`: share `0.4` and `0.5` fail, share `0.6`, `0.625`, `0.8` and `1` pass. A weapon with no touching neighbour reports separation `1`.
- **`speckle`:** `0` or `1` isolated speckle does not flag; `2` flag `speckle`. Two shade speckles inside the face box flag `speckle` alone, and two recoloured pixels inside the weapon flag `speckle` with `2` marks.
- **Roles:** `eyes`/`face`/`body`/`weapon` roles pick the regions, drop the `roleMissing` note, and report `weaponPixels 8` with `weaponMerged` for the dull weapon. `head` and `held` behave like `face` and `weapon`. Attribution without roles, and roles all `"none"`, use the v1 fallback with `roleMissing`. Face roles with no weapon role keep the weapon fallback and add `roleMissing`, as the guide states.
- **Marks cap:** a `300x20` canvas lists `226` marks. An `80x80` canvas with `810` speckles lists exactly `256`. A `300`-px merged weapon lists exactly `256` marks. `maxReportPixels` is `256`.
- **Degenerate inputs:** `0x0`, `0x5`, `5x0` and blank `1x1` pass unchecked with finite metrics. A single opaque skin pixel is a checked face and fails `faceTooSmall` and `eyeTooSmall` (`faceMinPixels 9`); a single iron pixel passes unchecked. Transparent pixels with RGB set count as empty. A short or empty `rgba` buffer passes unchecked without throwing. Alpha `1` counts as opaque, same result as alpha `255`. A short `opIndex` without roles still uses the fallback. Two runs are identical and inputs are not mutated. No `NaN` or `Infinity` in any probed report.
- **Build law:** `readability.ts` imports only `./art-health.ts`, `./palette.ts` and `./recipe-inspect.ts`. No clock, `requestAnimationFrame`, timers, `Math.random`, Node builtin or DOM. Named defaults `READABILITY_DEFAULTS` (Law 12). Marks capped at `256` (Law 13). No module-level mutable state or cache; the palette key sets are constant. The gate is advisory and is not wired into save, Test or export (Law 10). depcruise `208` modules, no violations. No schema bump.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1645` tests, `1645` pass, `0` fail, `0` skipped, `check:floor OK (pass 1645, floor 1645)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`208` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `node --test tests/art/*.test.ts`: `45/45` pass. `node --test tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `25/25` pass, including `A1-1d` `6/6`.
- `3x` b2s smoke, sequential, ports `8971`, `8972`, `8973`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.

## 5. Non-Blocking Notes

1. **`eyesMerged` is narrower than the gauntlet line.** Gauntlet §2.2 flags one eye component of `3` or more pixels. The kit also requires the cluster to span at least `4` px horizontally, so a single 3-px run, a 2x2 eye and a vertical 4-px run pass. The guide records this as a decision so one compact eye is not called a merged bar. The kit tests do not cover the width-`3` case.
2. **`roleMissing` is a note, not a reason.** The data contract lists `roleMissing` inside `ReadReason` and says the report adds it as an info reason. The kit puts it in `notes`, and `pass` ignores notes. Behaviour matches the kit text.
3. **Roles without a usable attribution pass unchecked.** `opts.roles` naming face or weapon roles, with no attribution or with an attribution smaller than the canvas, finds no owned pixels, so both parts are `checked: false` and the gate passes with no note. Callers are expected to pass the matching `A1-1a` attribution.
4. **A malformed attribution can throw.** An `opIndex` value outside `ops` throws `art: index ... outside list` from the existing `opAt` helper, the same as `lintArtHealth` on that input. Valid `bakeRecipeInspect` attributions do not hit this.
5. **No marks when a face has no eyes.** `eyeTooSmall` with zero eye pixels reports an empty mark list, because marks come from the small eye clusters.
6. **`speckle` is report-level.** A speckle-only failure sets report `pass: false` while `face.pass` and `weapon.pass` stay true. Callers should read report `pass` or `reasons`.
7. **Fallback weapons on props.** A prop with `leather`, `iron` or `steel` pixels on the side of its silhouette is checked as a weapon. A crate with side leather is `weapon.checked: true` and fails `weaponMerged`. `moss-crate` has no such pixels and stays unchecked, as the guide says.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes, and the readability probes for every check and threshold pass. Seven non-blocking notes (section 5).
