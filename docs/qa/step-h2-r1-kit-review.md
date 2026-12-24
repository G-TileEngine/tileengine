# Step H2 r1 Kit Review — Triple-A Combat HUD v2 Shell

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from fresh anonymous clone)
- **Branch:** `step/h2-r1-chatA`
- **Base:** `origin/main` `ef440e719ae45788d385b5542948a46a3799fd68` (`FLOOR 1568`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Locked Kit Integrity

- Directory mode `755`, all kit files mode `444`, `sha256sum -c SHA256SUMS` OK (`step-h2.md: OK`, `paste-chatA.txt: OK`), byte-identical top-level copy `step-h2.md` verified (`cmp -s`).
- `step-h2.md`: `452` lines, sha256 `365006d2fab2dbbc3034ec8c6f7019c26e22ce629bcebffa36c70ca974f42bb0`
- `paste-chatA.txt`: `10` lines, sha256 `8f9fd0d2828ba4c87a535d31c4035fdca181c1c4e451726d771b18144ab87cc8`
- `SHA256SUMS`: `2` lines, sha256 `54e7137dcadd3d9df755d5e828160ac90aec8211e210af1bfc4b9a9d8d5aa20e`
- `paste-chatA.txt` wording, branch (`step/h2-r1-chatA`), base (`ef440e719ae45788d385b5542948a46a3799fd68`), guide path/sha, 5-file Files table, 3-file handback set under `handback/step-h2/r1/`, and `FLOOR 1572` gates all consistent.
- Box-path check (`node tools/checks/box-paths.ts`): `box-paths PASS` (`0` hits).
- False CEO attributions: `0` hits.

## 2. Build Law & Scope Audit

- **One clock / `requestAnimationFrame`:** `2X` and `||` wire directly to the existing `createClock` instance (`setTimeScale`, `pause`, `resume`). Zero stray `setInterval`, `setTimeout`, or second `requestAnimationFrame` loops.
- **Layer discipline:** Play/Test-side only (`tools/play-stage/` + `tests/`). Zero diffs in `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/maker/`, or `tools/export/`. Editor remains on calm `r62`; zero schema bumps.
- **Law 10 / 12 / 13 & static checks:** Named defaults (`HUD_DEFAULTS`, `FALLBACK_ICON`), zero bare literals right of `??`, bounded memory, zero `shadowBlur`, zero `kind ===`, zero `readPixels`, `check:diff` 0 findings.
- **Permanent pins (6/6 unchanged):**
  - `tools/art-bake/body.ts`: blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
  - `src/types/core-types.ts`: sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
  - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`: sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`)
  - `.dependency-cruiser.cjs`: blob `6fa4688e86cd71b71224138fc0c0657755b19780`
  - `package.json`: blob `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`
  - `scripts/check-law.sh`: blob `31fad1cf8014b953a13f0a8896565da58693d912`

## 3. Clean Trial Apply & Exact Blobs

- Embedded reference diff applied cleanly (`git apply --check` & `git apply`) onto `ef440e719ae45788d385b5542948a46a3799fd68`.
- **Trial tree:** `a4cc84b713fd688c0b16be6ca4417dc0f73e546d` (exact match to guide).
- **Step size (`scripts/step-size.sh ef440e71`):** `338 changed lines (+319 -19)` (under 350 target / 400 cap).
- **Exact 5 Files-table blobs:**
  - `tests/FLOOR`: `0a02468565f691ea43bb68d3f7f937bee635005a`
  - `tests/runtime/h2-combat-hud.test.ts`: `adcff27c455608ccdf75bcbb338af00d68753eb2`
  - `tools/play-stage/combat-hud-model.ts`: `f75b35371b30829ddb09ba081e3a6779ac5f8c03`
  - `tools/play-stage/combat-hud.ts`: `22430dd7246d3edd1eb4d13529016fed6d62353a`
  - `tools/play-stage/page.ts`: `21be84cd400758f41a6748c0b4bad6bb2305dfdc`

## 4. Automated Gates & Smokes

- `npm run green`: exit `0` — `1572 pass, 0 fail`, `FLOOR 1572`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` `0` violations (`204` modules, `577` deps), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0` (no output).
- Targeted tests (`h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `perf-34a`): `26 pass, 0 fail` (`checks-box-paths` `7/7`).
- `3× b2s` smokes on fresh ports (`5201`, `5202`, `5203`): all `3/3` exited `0` cleanly (`SMOKE PASS`, covering Maker Demo Test, Back, Test, and standalone play-stage at `390×844` and `360×800`).

## 5. Live Headless Chrome, Geometry, Pixel & Visual Verification

- Unmodified trial builds (`play-stage` + `maker`) tested in headless Chrome with touch enabled:
  - **`360×800` DPR 3 (`?preset=combat-demo`):** all 7 interactive buttons `>= 44×44` CSS px (`speed` `44×44`, `pause` `44×44`, `end` `72×44`, 4 skill tiles `61×60`), `0` pairwise overlap, `0` viewport overflow, `0` console/page errors, `0` `readPixels`. Top-right strip `.ch-topr` strictly `["W1/2", "1X", "||"]` (`138×48`, `4 px` clear of portrait plate). Speed (`1X <-> 2X`) and Pause (`|| <-> ▶`) toggle cleanly. `32×32` NN bust rendered at exact `2×` (`64×64` CSS px). Default `3`-segment amber `CTR` track, `ULT` bar, and companion mini-badge all render cleanly.
  - **Shake steadiness (`360×800` DPR 3 & `390×844` DPR 3):** tapping `ULT` (`crit-ko` with camera shake) and polling HUD rects across 18 rAF frames recorded **`0.0 px` max delta** across `#combat-hud`, all 7 buttons, portrait, top-right, and orb plate.
  - **`360×800` DPR 1 & `390×844` DPR 3 (`?preset=combat-demo`):** `0` issues, `0` errors, `0` overflow; `390×844` skill tiles expand cleanly to `69×60` CSS px.
  - **PNG pixel analysis (`360×800` DPR 3 & DPR 1, `390×844` DPR 3):** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` (full-width floor, zero side gutters, zero dead bottom void).
  - **Query variants (`360×800` DPR 3):** `?ctr=1&companion=0` renders `1` CTR segment and omits `.ch-comp` cleanly; `?ctr=2` renders `2` CTR segments; `?frame=vertical` renders cleanly with `0` overlap/overflow/errors.
  - **Roam (`?preset=roam-demo`, `360×800` DPR 3):** `#combat-hud` omitted, `#roam-dpad` preserved (`4× 44×44` CSS px), East tap steps Arbiter and updates frame, `0` errors/overflow/`readPixels`.
  - **Default play-stage & Maker:** `#combat-hud` absent on default play-stage and Maker editor; `0` console/page errors; `0` `readPixels`.
  - **Inline visual inspection (6 screenshots):** verified `360×800` DPR 3 (idle, active `ULT` crit-ko with `CRIT!` / `-148` / slash-arc, vertical Torii frame, roam D-pad), `360×800` DPR 1 (idle), and `390×844` DPR 3 (idle). All 4 idle unit sprites and HP bars are 100% visible, unclipped, and clear of all HUD plates; triple-A gold-chamfered HUD shell, NN bust, ruby/cyan orbs, and skill tiles are crisp and legible.

## 6. Sign-Off

**`OK TO SEND`** — Engine Architect may hand the push list and verbatim `ChatA` paste to Chief Of Staff.
