# SB-1a2 r1 Kit Review (Bake Sketchbook recipe picker bottom sheet)

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Kit:** `sb-1a2/` (`step-sb-1a2.md` + `paste-chatA.txt`)
- **Base:** `origin/main` `8801bfaa3229f3006434ce0921a54ae44d4bc4af`

## Verdict: NEEDS REWORK (1 must-fix item)

Every functional, visual, touch, scroll, accessibility, Law 10, performance, smoke, and build-law check passed cleanly. One blocking gate failure requires rework before send:

1. **`depcruise` including `tools/` fails with a circular dependency between `tools/maker/sketchbook-picker.ts` and `tools/maker/sketchbook.ts`.**

---

## Must-Fix Items (with repro steps)

### Must-Fix #1 — Circular dependency error in `npx depcruise --config .dependency-cruiser.cjs src tools`

- **Observed:** Running `npx depcruise --config .dependency-cruiser.cjs src tools` on the applied tree exits `1` with:
  ```text
  error no-circular: tools/maker/sketchbook-picker.ts →
      tools/maker/sketchbook.ts →
      tools/maker/sketchbook-picker.ts

  x 1 dependency violations (1 errors, 0 warnings). 426 modules, 1428 dependencies cruised.
  ```
- **Cause:** `tools/maker/sketchbook-picker.ts:4` imports `type { Canvas2DLike, SketchRecipeItem }` from `./sketchbook.ts`, while `tools/maker/sketchbook.ts:8` imports runtime and type exports from `./sketchbook-picker.ts`. Because `npm run green` only runs `depcruise src`, this `tools/` cycle was not caught by `green`.
- **Repro steps:**
  1. Clone `main` at `8801bfaa3229f3006434ce0921a54ae44d4bc4af`.
  2. Apply the reference diff from `step-sb-1a2.md`.
  3. Run `npx depcruise --config .dependency-cruiser.cjs src tools`.
- **Required fix:** Move the `SketchRecipeItem` and `Canvas2DLike` type declarations from `tools/maker/sketchbook.ts:11-12` into `tools/maker/sketchbook-picker.ts`, remove the back-import at `tools/maker/sketchbook-picker.ts:4`, and re-export both types from `tools/maker/sketchbook.ts`. Verify `npx depcruise --config .dependency-cruiser.cjs src tools` exits `0`, then regenerate the reference diff, `Files` table blob SHAs/line counts, `git write-tree` SHA, `step-size.sh` count, `paste-chatA.txt`, and `SHA256SUMS`.

---

## 1. Kit Integrity, Base & Spec Quote Verification

| File | Lines | Mode | sha256 | SHA256SUMS |
| --- | ---: | --- | --- | --- |
| `step-sb-1a2.md` | 625 | 444 | `7e1b117dbaea75dcdad5a391e3203493fbe61f356897aeee4efd4b82c43fb188` | OK |
| `paste-chatA.txt` | 10 | 444 | `d07d62fd10107656703b3970e94e48526fa12fb9c19949cec4b9928499953e0d` | OK |

- **Base verified:** `8801bfaa3229f3006434ce0921a54ae44d4bc4af` = `507e54c6680fc5fe59bd0fe720f418edf2d9ba6a` + `docs/qa/step-sb-1a-r1-post-merge.md` (sha256 `48e080425aa524c0aa54883170527be5c019131115160f204ef469c52506bc11`) + `docs/qa/step-sb-1a-r1-kit-review-v1.md` (sha256 `82cf62575e2e6125e476d20b02ecec8d4c1b89259e7f4aa2ea477ff4cf4ec944`, byte-identical to locked v1 review).
- **Paste & guide hygiene:** `paste-chatA.txt` line 1 (`export GH_BUILDER_TOKEN=<PASTE TOKEN HERE>`), line 2 (`Use all your helper agents, take your time, never rush, and self-review before hand-back.`), all 5 cited specs, and `**Done means:**` are present and accurate. Zero trailing blank lines at EOF in all 7 changed files.
- **UX v2 §3.3–3.6 verbatim check:** `37/37` non-blank lines in `step-sb-1a2.md` match `docs/maker/bake-sketchbook-1c4-ux-v2.md` lines 81–125 with `0` diffs. Scope matches `docs/maker/phase-1c4-slice-plan.md` row 3.
- **Applied tree:** `git write-tree` = `f7ff78d421adbd439c4fe7f41af31ca4ee9edaa3` (exact match). All 7 `Files`-table blob SHAs and line counts match verbatim:
  - `tools/maker/sketchbook-picker.ts` (121, `8deb1f47…`)
  - `tools/maker/sketchbook.ts` (216, `3d06ba5e…`)
  - `tools/maker/home.ts` (865, `e59ca847…`)
  - `tools/maker/app.css` (357, `f9d851dd…`)
  - `tests/tools/sb-1a-sketchbook.test.ts` (103, `aa56394b…`)
  - `tests/tools/sb-1a2-picker.test.ts` (106, `03525c9c…`)
  - `tests/FLOOR` (1, `11ad8113…`)
- **Size:** `bash scripts/step-size.sh 8801bfaa3229f3006434ce0921a54ae44d4bc4af` → `346 changed lines (+326 -20)`. Matches both the **Size:** line and **Done means:**.

## 2. Standard Gates (fresh anonymous clone)

| Gate | Result |
| --- | --- |
| `npm ci` | exit `0` |
| `npx tsc --noEmit -p tsconfig.json` & `tools/tsconfig.json` | exit `0` / `0` |
| `npm run green` | exit `0`; `1758 pass / 0 fail`; `check:floor OK (pass 1758, floor 1758)`; eslint `0`; `depcruise src` `224` modules / `658` deps / `0` violations; `check:state OK`; `check:law OK`; `check:diff findings: 0` |
| Focused suites (`sb-1a-sketchbook`, `sb-1a2-picker`, `f1-look-kit`, `f4a-tools`, `maker-law`) | `30 pass / 0 fail` |
| `npx depcruise --config .dependency-cruiser.cjs src tools` | **FAIL (exit 1):** `1` `no-circular` error (`sketchbook-picker.ts ↔ sketchbook.ts`), `426` modules / `1428` deps (**Must-Fix #1**) |
| Permanent pins (7/7) & b2s `SHA256SUMS` (4/4) | `7/7` unchanged, `4/4 OK` |
| `src/`, `scripts/`, `package*.json`, goldens, templates | unchanged → **no phone rows required** |
| Build law / network / rAF / CSS literals scan on added lines | `0` rAF, `0` network/AI, `0` `kind ===`, `0` raw CSS colour literals |
| 3 solo sequential b2s smokes (ports `9101`, `9102`, `9103`) | `37 ok / 0 FAIL` × 3 (`SMOKE PASS`) |
| `f4b1` smoke (port `9104`, solo) | `14 ok / 0 FAIL` (`SMOKE PASS`) |

## 3. Rulings

### EA Rulings `SB-1a2-R1` through `SB-1a2-R4` (all attributed as EA rulings)

1. **`SB-1a2-R1` (EA ruling — close triggers & focus return, no `popstate`):** **Accept.** `44×44` close button, scrim tap, downward grab-swipe (`>= 40 px`, `tools/maker/home.ts:803-816`), and `Escape` (`tools/maker/home.ts:817-821`) all close only the picker and return focus to `button[data-act="sb:pick:open"]`.
2. **`SB-1a2-R2` (EA ruling — subtitle singular/plural):** **Accept.** Verified `"1 recipe in this project"` and `"29 recipes · 31 versions in this project"`.
3. **`SB-1a2-R3` (EA ruling — case-insensitive duplicate-name id disambiguation):** **Accept.** Verified `"19×27 px · moss-crate"` and `"19×27 px · oak-box"`.
4. **`SB-1a2-R4` (EA ruling — `48×48` nearest-neighbour thumbnail fit & session cache cap `RECIPE_MAX_PROJECT = 256`):** **Accept.** Verified `48×48` canvas with `1623` opaque pixels on Moss Crate.

### SB-1a Side Finding (valid `moss-crate@1` + invalid `recipes/broken@1.json`)

- **Ruling: Does NOT block SB-1a2.** `docs/maker/bake-sketchbook-1c4-ux-v2.md` §3.3–3.6 (lines 81–125) does not ask the picker to list or badge invalid recipes; §3.5 orders groups by each group's newest valid version, and `phase-1c4-slice-plan.md` row 3 specifies switching between valid project recipes. Carried forward as a non-blocking observation.

## 4. Visual, Interaction, Accessibility & Leak Check (Headless Chrome, built Maker)

Tested on `390×844 DPR 3`, `360×800 DPR 3`, and `360×800 DPR 1` (demo project → `More` → `Bake Sketchbook`, touch `tap()` events).

| Viewport | Closed `recBtn` | Closed `Bake` bottom (safe +34 / +48) | Open sheet box | Open `Close` box | Lazy thumb |
| --- | --- | --- | --- | --- | --- |
| `390×844 DPR 3` | `x=25, y=98, w=270.56, h=48` | `834/844` (`800` / `786`) | `x=0, y=220, w=390, h=624, bottom=844` | `x=334, y=242, w=44, h=44, right=378, bottom=286` | `48×48`, `1623` opaque px |
| `360×800 DPR 3` | `x=25, y=98, w=240.56, h=48` | `790/800` (`756` / `742`) | `x=0, y=210, w=360, h=590, bottom=800` | `x=304, y=232, w=44, h=44, right=348, bottom=276` | `48×48`, `1623` opaque px |
| `360×800 DPR 1` | `x=25, y=98, w=240.56, h=48` | `790/800` (`756` / `742`) | `x=0, y=210, w=360, h=590, bottom=800` | `x=304, y=232, w=44, h=44, right=348, bottom=276` | `48×48`, `1623` opaque px |

- **Bounds, safe area, tap targets & nesting:** `0` controls outside viewport (including simulated bottom safe-area insets of `34 px` and `48 px` on both closed and open states), `0` controls under `44 px`, `0` overlaps, `0` horizontal overflow, `0` page scroll, `nestedStudio = 0`, `[data-studio="sketchbook"]` reset (`tools/maker/app.css:310`) and `.sb-bar` safe-area padding (`tools/maker/app.css:325`) preserved.
- **Close triggers & focus return:** Touch tap on close button, touch tap on scrim, downward pointer grab-swipe (`55 px >= 40 px`), and `Escape` all closed the picker (`openCount = 0`) and returned focus to `button[data-act="sb:pick:open"]`.
- **Accessibility:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby="sb-pick-title"` → `"Choose a recipe"`; recipe button `aria-haspopup="dialog"`, `aria-expanded` toggling `false`/`true`, full accessible label `"Choose recipe, current Moss Crate, version 1"`; sane tab order `["sb:pick:close", "sb:pick:ref:moss-crate@1"]`.
- **31-recipe live OPFS test (`390×844` & `360×800`):**
  - Subtitle `"29 recipes · 31 versions in this project"`.
  - Scrolling: `.sb-pick-list` `scrollHeight = 2474` vs `clientHeight = 547` (@390) / `513` (@360), `listScrolled = true`, `pageScrolled = false`.
  - Version grouping & disambiguation: `moss-crate@10` (`Latest`, `19×27 px · moss-crate`) → `moss-crate@2` → `moss-crate@1` → `oak-box@1` (`19×27 px · oak-box`).
  - 40-char long name (`"Ancient Mossy Golden Treasure Chest Mark"`): ellipsis-truncated cleanly in both the row (`rowOverflowX = false`) and the raised indigo button (`nameOverflow = false`, `outside = []`), with `v1` and chevron unshrunk.
  - Recipe switching: picking `Emerald Crate` (`blue-gem@2`) updated preview pixels (hash `2029066805` → `758397493`), name, and `v2`.
  - **Law 10:** all 31 recipe files and map files in OPFS were byte-identical before and after opening, picking, and closing (`law10OpfsUnchanged = true`).
- **Look, rAF & leaks:** Calm r62 light surface (`rgb(255, 255, 255)`), `0` console/page errors, `0` external network requests, `0` idle rAF ticks over `600 ms` (closed and open), and `0` leaks over 8 picker cycles + 8 Sketchbook cycles (DOM elements constant: `304` picker open, `284` picker closed, `256` Sketchbook closed; `0` leftover sheets).

### Screenshots (mode 444, inspected inline)

Folder `sb-1a2-qa-shots/`:
- `390x844-dpr3-closed.png`, `390x844-dpr3-open.png`, `390x844-dpr3-multi30-open.png`, `390x844-dpr3-picked-blue.png`, `390x844-dpr3-picked-longname.png`
- `360x800-dpr3-closed.png`, `360x800-dpr3-open.png`, `360x800-dpr3-multi30-open.png`, `360x800-dpr3-picked-blue.png`, `360x800-dpr3-picked-longname.png`
- `360x800-dpr1-closed.png`, `360x800-dpr1-open.png`

## Non-Blocking Notes

1. Trial commit `ada51df7440dee9a7b08b52aaf0a9fd2b4366950` is not published on the remote, so it could not be checked; the `git write-tree` SHA was verified directly.
2. Carried forward from SB-1a: a project containing both a valid `moss-crate@1.json` and an unparseable `recipes/broken@1.json` still fails `parseProject()` and shows the `invalid` empty state. Does not block SB-1a2.
