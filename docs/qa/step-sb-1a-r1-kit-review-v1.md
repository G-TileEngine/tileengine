# SB-1a r1 Kit Review & Phase 1c.4 Plan Amendments v2 Review

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (UTC)
- **Part 1 Verdict (SB-1a r1 kit, sb-1a-v3):** **NEEDS REWORK** (2 must-fix items)
- **Part 2 Verdict (Phase 1c.4 plan amendments, phase-1c4-docs-v2):** **OK TO SEND**

---

## Part 1 — SB-1a r1 Kit Review (Bake Sketchbook shell + live Sketch preview)

### Verdict: NEEDS REWORK

The functional implementation, tests, build-law checks, offline/rAF/leak invariants, and all six EA design rulings (`SB-1a-R1` through `SB-1a-R6`) are clean and verified. Two must-fix items block send:

1. **Primary `Bake` button is clipped 6 px below the viewport on all three mobile viewports.**
2. **Trial tree SHA and `Done means:` step-size count in `step-sb-1a.md` do not match the applied reference diff on base `8b544a88`.**

### Must-Fix Items (with repro steps)

#### Must-Fix #1 — `Bake` CTA clipped below viewport bottom on 390×844 DPR 3, 360×800 DPR 3, and 360×800 DPR 1

- **Observed (built Maker, fresh demo project → `More` → `Bake Sketchbook`):**
  - `390×844 DPR 3`: `button[data-act="sb:bake"]` renders at `x=28, y=798, w=334, h=52, right=362, bottom=850` (**6 px below viewport height `844`**).
  - `360×800 DPR 3`: `button[data-act="sb:bake"]` renders at `x=28, y=754, w=304, h=52, right=332, bottom=806` (**6 px below viewport height `800`**).
  - `360×800 DPR 1`: `button[data-act="sb:bake"]` renders at `x=28, y=754, w=304, h=52, right=332, bottom=806` (**6 px below viewport height `800`**).
  - Inline visual inspection of all four screenshots confirms the bottom rounded corners of the blue `Bake` button are sliced flat at the bottom viewport edge on every tested viewport.
- **Root cause:** `[data-studio="sketchbook"]` inherits `.sheet` (`tools/maker/app.css:24`) `padding: 16px; gap: 10px;` while `.sheet.studio` (`tools/maker/app.css:128`) sets `height: 100dvh; max-height: 100dvh;` without `box-sizing: border-box`, and `tools/maker/app.css:309-328` omits the `[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }` reset used by `[data-studio="ability-detail"]` (`tools/maker/app.css:280`).
- **Repro steps:**
  1. Apply the `step-sb-1a.md` reference diff onto base `8b544a884bb6a06797737ee673c0a79a6cdc999c`.
  2. Build Maker (`node tools/maker/build.ts`) and serve `tools/maker/dist/`.
  3. Open in headless Chrome at `390×844 DPR 3` (or `360×800 DPR 3` / `360×800 DPR 1`), click `More` then `Bake Sketchbook`.
  4. Call `document.querySelector('button[data-act="sb:bake"]').getBoundingClientRect()`: `bottom` exceeds `window.innerHeight` by `6 px`.
- **Required fix:** Add `[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }` in `tools/maker/app.css` (and confirm `.sb-bar` bottom safe-area padding keeps `Bake` fully inside `window.innerHeight` with clearance on all three viewports).

#### Must-Fix #2 — Trial tree SHA and `Done means:` step-size count mismatch

- **Observed:**
  - Applying the reference diff from `step-sb-1a.md` onto base `8b544a884bb6a06797737ee673c0a79a6cdc999c` matches all 9 file blob SHAs in the guide's `Files` table verbatim (9/9):
    - `tests/FLOOR` `cfdfb83`
    - `tests/tools/f4a-tools.test.ts` `1b25fa3`
    - `tests/tools/sb-1a-sketchbook.test.ts` `125d919`
    - `tools/maker/app.css` `2c74a3c`
    - `tools/maker/home.ts` `bb94866`
    - `tools/maker/sketchbook.ts` `e29c60e`
    - `tools/maker/stage.ts` `b3b2f94`
    - `tools/maker/studio.ts` `593ab38`
    - `tools/maker/tool-bar.ts` `5af14c4`
  - However, `git write-tree` on the staged applied tree returns `d9d769001b308668bd04afff2dd55ee7548ac2db` (and on `cd1079a2eca1f4c1957324afc96affc4d695ae18` returns `f5cff91c392be71cf1b58dac6e104f81e6df3c58`), neither of which matches the claimed trial tree `d01030271e9084718071b0c43bbf8c7ee67a5f4e`.
  - `bash scripts/step-size.sh 8b544a884bb6a06797737ee673c0a79a6cdc999c` outputs `344 changed lines (+336 -8)`, whereas `step-sb-1a.md` `Done means:` cites `(EA trial: 343 changed lines, +335 -8)`.
- **Repro steps:**
  1. Clone `main` at `8b544a884bb6a06797737ee673c0a79a6cdc999c`, apply the reference diff from `step-sb-1a.md`, run `git add -A && git write-tree`.
  2. Run `bash scripts/step-size.sh 8b544a884bb6a06797737ee673c0a79a6cdc999c`.
- **Required fix:** After applying Must-Fix #1, regenerate the reference diff, `Files` table blob SHAs, exact `git write-tree` SHA on base `8b544a88`, exact `step-size.sh` line count in `Done means:`, and matching `paste-chatA.txt` / `SHA256SUMS`.

---

### Kit & Base Verification

- `step-sb-1a.md`: `620` lines, mode `444`, sha256 `24f47a61ffdc0df01c74d4397ff419ef2a550dcb7b7244fa2bf8956304778f75`.
- `paste-chatA.txt`: `10` lines, mode `444`, sha256 `debebcb00078f924b91edc437e275c0572fdc6b0dfb26d0c033b72bf1c4cdc6d`.
- `SHA256SUMS`: `2/2 OK` (sha256 `fef44908ddba7d01ce8ff92421fc4b9b422e11a87d21a2ab5b5d97437c1c7712`).
- Base `origin/main`: `8b544a884bb6a06797737ee673c0a79a6cdc999c` = `cd1079a2eca1f4c1957324afc96affc4d695ae18` + `docs/qa/step-a4-1-r1-post-merge.md` (sha256 `8a4dace07971e19c0e23ae5e74e6f34be073cf475ab88b477e8f4f02721e3c89`, exact match).
- A4-1 note fixes verified:
  - All 5 cited specs in `step-sb-1a.md` are listed in `paste-chatA.txt`.
  - No trailing blank line at EOF on any of the 9 modified/added files.
  - `paste-chatA.txt` line 1 (`export GH_BUILDER_TOKEN=<PASTE TOKEN HERE>`), line 2 (`Use all your helper agents, take your time, never rush, and self-review before hand-back.`), and `**Done means:**` in `step-sb-1a.md` are present and properly formatted.

### Standard Gates (all passed independently on applied tree)

| Gate | Result |
|---|---|
| `npm ci` | exit `0` |
| `tsc -p tsconfig.json` & `tsc -p tools/tsconfig.json` | exit `0` / `0` |
| `npm run green` | `1750 pass / 0 fail`, `check:floor OK (1750)`, `eslint 0`, `depcruise` `224` modules / `658` deps / `0` violations, `check:state OK`, `check:law OK`, `check:diff findings: 0` |
| Focused suites (`sb-1a-sketchbook`, `f1-look-kit`, `f4a-tools`, `maker-law`) | `22 pass / 0 fail` |
| `scripts/step-size.sh 8b544a88` | `344 changed lines (+336 -8)` (under 350 cap; see Must-Fix #2 for doc mismatch) |
| Permanent pins (7/7) & b2s `SHA256SUMS` (4/4) | `7/7` unchanged, `4/4 OK` |
| v1 `moss-crate@1` goldens | unchanged (tile 32 `5c8bbaec…`, tile 48 `6c7079ff…`) |
| 3 solo sequential b2s smokes (ports `9081`, `9082`, `9083`) | `37 ok / 0 fail` × 3 (`SMOKE PASS`) |
| `f4b1` smoke (port `9084`) | `14/14 ok` (`SMOKE PASS`) |
| Offline / network / AI / new rAF / timer scan on `tools/maker/sketchbook.ts` | `0` hits |
| Law 10 probe (unknown/invalid `recipes/*.json` and `map.objects[0].recipe`) | input `files` preserved verbatim; `invalid` / `default` empty states and fallback toast (`"This object's recipe can't be shown. Showing Moss Crate."`) verified |
| `studioShell` 4-arg & 5-arg backwards compatibility (`tools/maker/studio.ts:33`) | byte-identical output verified |
| Runtime / play-stage path change | None (`src/` untouched) → **no phone rows required for SB-1a** |

### Visual Check Results (Headless Chrome, built Maker)

- **Viewports tested:** `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1` (demo project → `More` → `Bake Sketchbook`).
- **Passing checks:**
  - `0` console errors, `0` page errors on all 3 viewports.
  - `0` idle `requestAnimationFrame` ticks over `600 ms` (one clock / no new rAF loop).
  - Calm r62 light-surface editor look (`bg = rgb(255, 255, 255)`), full header title visible (`titleClip = false`), `● Offline` chip in bounds, no tab bar (`tabs = false`), read-only `<span class="sb-name">` (`nameTag = SPAN`).
  - Tap targets all `>= 44 px` (`minBtn = 48×44` at `390×844`, `47×44` at `360×800`); `0` button overlaps; `pageScrollX = false`, `pageScrollY = false`, `bodyScrollY = false`.
  - Decoded PNG / canvas pixels: default `4×` canvas renders `76×108` with `8144` non-zero pixels and `crisp4x = true` (integer-scaled nearest-neighbour blocks); `Grid` and `Foot` toggles visibly and measurably change pixels (`4x=76x108:3570266480 -> grid:true -> foot:true -> 2x=38x54 -> 1x=19x27 -> bakeSame:true`).
  - Open/close leak check (`5×` cycles): `0` leftover `[data-studio="sketchbook"]` nodes.
- **Failing check:** `Bake` CTA clipped `6 px` past bottom viewport edge on all 3 viewports (Must-Fix #1).
- **Screenshots preserved (mode 444, inspected inline):** `sb-1a-qa-shots/390x844-dpr3-default.png`, `sb-1a-qa-shots/390x844-dpr3-grid-foot.png`, `sb-1a-qa-shots/360x800-dpr3-default.png`, `sb-1a-qa-shots/360x800-dpr1-default.png`.

### Rulings on EA's SB-1a-R1 through SB-1a-R6

1. **`SB-1a-R1` (picker split to `SB-1a2`):** **Accept.** Combined with `SB-1a-R6` (read-only `<span>`), there is no dead or misleading UI control in `SB-1a`.
2. **`SB-1a-R2` (`studioShell` optional 6th arg `tail = ""`, `tools/maker/studio.ts:33`):** **Accept.** Verified 4-arg and 5-arg callers produce byte-identical HTML.
3. **`SB-1a-R3` (default zoom `4×`, `tools/maker/sketchbook.ts:13`):** **Accept.** Crisp `76×108` Moss Crate preview on mobile.
4. **`SB-1a-R4` (empty-state priority `invalid > starters > default`, `tools/maker/sketchbook.ts:78-84`):** **Accept.** Law 10 preserved (invalid files untouched).
5. **`SB-1a-R5` (`Grid` 1 px at `2×`/`4×`, 8 px at `1×`, `tools/maker/sketchbook.ts:14,145-153`):** **Accept.** Visually clean in `390x844-dpr3-grid-foot.png`.
6. **`SB-1a-R6` (read-only `<span class="sb-name">` + `vN` badge, `tools/maker/sketchbook.ts:184`):** **Accept.** Clean, non-interactive header until `SB-1a2`.

---

## Part 2 — Phase 1c.4 Plan Amendments v2 Review

### Verdict: OK TO SEND

### File Integrity & Byte-Identity Checks

- `phase-1c4-slice-plan.md`: `61` lines, sha256 `44b137aedade14be7fea02b0d982715c30e9c585940da737e9a80ec7bdfafc9c`.
- `phase-1c4-checklist.md`: `30` lines, sha256 `17b47a7c05f03c374e1a405b5e62e3c59e91355a492dbfc5ef3d36120659101a`.
- `roll4-vary-rulings.md`: `35` lines, sha256 `60f00643b44fc2bf419ad1ba7c176d1302107a54485289b0bfcbc7d35d8f7ecb` — **byte-identical** to DSK's original `roll4-vary-rulings.md`.
- Five unchanged specs (`accessibility-novelist-suite-ux.md`, `bake-sketchbook-1c4-ux-v2.md`, `bake-sketchbook-colour-format-rulings.md`, `grok-build-sketchbook.md`, `offline-art-vfx-3wave-ux.md`): **5/5 byte-identical** to v1 `phase-1c4-docs`.
- `SHA256SUMS`: `8/8 OK`. `node tools/checks/box-paths.ts`: `PASS`. Raw grep: `0` hits.

### Amendment Verification & Rulings

1. **`no CN` claim verified:** `vary` (`{ params?: Record<name, [min, max]>, shift?: int }`, `shift` `0..4`, `<= 16` params) is already in the shipped v2 grammar (`src/types/art-recipe-v2-grammar.ts:10,300-311`, `docs/maker/data/project-format.md:1436`, `handoff/change-notices/CN-038-art-wave12-aux-formats.md` line 67). Colour variation uses existing `when`-gated `int` params (no `vary.materials`, no schema bump, no CN-039).
2. **`moss-crate@1` goldens & v1 behaviour:** `moss-crate@1` is `formatVersion: 1` with no `vary` block (so `shift` is absent → `(0, 0)` offset, zero RNG draws per DSK's `roll4-vary-rulings.md`). `A2-1k` adds a new v2 starter rather than touching `moss-crate@1`; v1 goldens and v1 behaviour remain untouched.
3. **Scope-creep & attribution rulings (all accepted; none attributed to CEO):**
   - **`SB-1a2` (picker split, 1c.4 now 11 slices):** Engine Architect ruling `SB-1a-R1`, traced to `bake-sketchbook-1c4-ux-v2.md` §3.3–3.5 measuring ~545 lines combined; split to honour the 350-line slice cap. Not scope creep.
   - **`A2-1k` (`vary.params` + `vary.shift` + v2 starter before `SB-1b`):** DSK + Engine Architect ruling, traced to `CN-038` line 67, `docs/maker/data/project-format.md:1436`, `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` lines 233 & 236, and DSK's locked `roll4-vary-rulings.md`. Not scope creep.
   - **`SB-2a` (moved to first code slice of Phase 1c.5):** Engine Architect + UX choice, traced to `docs/maker/master-plan-2026-12-23.md` line 219 (Fantasy & Neon Starter Art Packs in 1c.5) and `CN-033`. Sequencing after the first Fantasy tiles reduces 1c.4 risk without adding scope.
4. **Visual check & phone-row requirements for the amended slices:**
   - **`SB-1a2`:** Full headless Chrome UI visual check required (bottom sheet, DOM boxes, tap targets, screenshots); **no phone rows** (no runtime/play-stage change).
   - **`A2-1k`:** Pure `src/art/` slice; **no UI visual check and no phone rows**.
   - **`SB-2a` (1c.5):** Full headless Chrome UI visual check required (Day/Night stage preview); **S21 Ultra Chrome + Red Magic 9 Pro Game Space WebView phone rows required** if it touches live runtime/play-stage lighting or switches any caller to `c<n>`.

---

## Non-Blocking Notes & Team Observations

- **`kit-presend` observation (reported, not fixed):** EA noted that `kit-presend` does not currently check `paste-chatA.txt` lines 1–2 or the `**Done means:**` line in `step-*.md`. Flagged for the tooling owner to consider adding.
