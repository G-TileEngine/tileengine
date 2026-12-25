# Step Checks r2b v2 Kit Review: Shared Pixel Proof and Check B Parts 6–7 (`--pixels`, `--ui`)

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/checks-r2b-chatA`
- **Base:** `516a1269040c2c9c748a80cc513ab92f889e4a22` (`FLOOR 1596`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.
- **Rework of:** v1 kit review `NOT OK` (M1 empty `--pixels` config passed; M2 default dock selector missed `nav.toolbar.dock6`).

## 1. Locked Kit Integrity

- v2 kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-checks-r2b.md: OK`.
- `step-checks-r2b.md`: `534` lines, sha256 `f20244988c41c6808baf2aaf80067ada73ec20abd014f3d03bc409ff6de84cbd`. The top-level copy `step-checks-r2b-v2.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `7241a4e73aa485b38aeb9bb58d343100747c3d18625a345544c4fbebd8bf0f13`.
- `SHA256SUMS`: sha256 `400f2be05db2b661dcb922a6ac90c4b4feb7e8c358cb30b9710f15b7e1ff01af`.
- The paste names branch `step/checks-r2b-chatA`, base `516a1269040c2c9c748a80cc513ab92f889e4a22`, guide `534` lines and the v2 sha, hand-back `handback/step-checks-r2b/r1/HANDBACK.md`, and `FLOOR 1599`. It names the v2 fixes: empty `--pixels` fails, and the default dock selector matches `nav.toolbar.dock6`. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the v2 kit gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means, paste line 10).
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- Split: Check C (`qa-verify.ts`, `r3` / `r3b`) stays deferred.
- v1 untouched: `checks-r2b/` still mode `755` with files `444`; guide sha256 `eff8d07d1b25956d5612b3acd03ac86d3900262018badd350806763194bb3a20`; paste sha256 `2620133af5eab5ce5f199ea6bfab0191a50c80fd62726a9c499aa4fb0238e561`; `SHA256SUMS` sha256 `3a7be9d4e5f66f42e0624b087c518a436cd7330d4abc035cbf700d42f4f09a2e`; top-level `step-checks-r2b.md` still that guide sha. v1 review `step-checks-r2b-kit-review.md` still mode `444`, sha256 `52b011ca315c1baa69b53b8bae8c3cf883691c0213b307cfb625af3e4601e99f`.
- `origin/main` is still `516a1269040c2c9c748a80cc513ab92f889e4a22`. The trial was applied there.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `516a1269`.
- **Trial tree:** `3e55d9fd3bd4794e2e614c5e34fcf6f9ce84ce50` (exact match).
- **Step size:** `step-size: 398 changed lines (+393 -5)`, inside the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `00e37d62ba72347d62bc56900577efad0119a804` | `bf907913c676376a128ebd476555acbc5eef7fd7` |
| `tests/tools/checks-pixel-proof.test.ts` | A | — | `b3d4476f1b67820ee34cfaecb128c442004c9cd4` |
| `tools/checks/kit-presend.ts` | M | `28aea23fa5f0447f7197a77d65ba029b88fc7402` | `47cefc9408a41bb23d9adafd2e61cb4fdba3858a` |
| `tools/checks/pixel-proof.ts` | A | — | `877ae80f72f696a89a21dfac3bc0c15fe5d3ce98` |

- `kit-presend.ts` is the same blob as the v1 trial (`47cefc94`). The v2 fixes are in `pixel-proof.ts` and its test.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, `package.json`.
- **Code:** `runPixelProof` returns `config names no page and no shots` when both `page` and `shots` are absent, and `queries is not an array` when `queries` is present but not an array. `DEF.dockSel` is `.dock, .dock6, .toolbar.dock6, [data-dock]`. No `setTimeout`, `setInterval` or `requestAnimationFrame` in the check code.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` with `PLAYWRIGHT_CORE` and `CHROME` set: `1599` tests, `1599` pass, `0` fail, `check:floor OK (pass 1599, floor 1599)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts` + `tests/tools/checks-pixel-proof.test.ts`: `17` pass, `0` fail. The test file asserts the empty-config reason, the non-array `queries` reason, and the default `dock6` uneven-slot reason.
- `3×` b2s smoke, sequential, ports `6121`, `6122`, `6123`: each `37 ok`, `SMOKE PASS`.

## 4. M1 and M2

| Case | Exit | Result | Time | Stack trace |
|---|---|---|---|---|
| Clean kit, `--pixels` config `{}` | `1` | `kit-presend FAIL (1 reasons)`; `pixels: config names no page and no shots` | `387 ms` | none |
| Mode `644` kit, `--pixels` config `{}` | `1` | `kit-presend FAIL (2 reasons)`; `lock: file mode ... is 644 want 444` and `pixels: config names no page and no shots` | `385 ms` | none |
| Clean kit, `--pixels` with `"queries": "preset=combat-demo"` | `1` | `pixels: queries is not an array` | `388 ms` | none |
| Mode `644` kit, same string `queries` | `1` | both the `lock:` mode reason and `pixels: queries is not an array` | `389 ms` | none |
| `<nav class="toolbar dock6">` with uneven and overlapping slots, no `dockSelector` | `1` | `ui: ... dock: uneven slot widths` (twice) and `ui: ... dock: overlapping slots` | `1359 ms` | none |
| Same dock page plus mode `644` | `1` | the `lock:` mode reason plus the same `dock:` reasons | `1320 ms` | none |
| Even four-slot `nav.toolbar.dock6`, no override | `0` | `kit-presend PASS` | — | none |

Standalone `pixel-proof.ts --config` with `{}` exits `2` with the usage line, because the CLI still requires `--page` or `--shots` before `runPixelProof`. The M1 requirement is on `kit-presend --pixels`, which reports the tagged reason. Standalone `--config` with a page and string `queries` exits `1`, `queries is not an array`.

Carried error handling still holds: malformed `--pixels` JSON gives `pixels: malformed JSON`; malformed `--ui` JSON gives `ui: malformed JSON`; a missing `--shots` folder gives `shots: cannot read folder`; a corrupt PNG gives `shots/corrupt.png: invalid PNG`. Each exits `1` with no stack trace.

## 5. Positive Runs

- `pixel-proof.ts --page <built play-stage> --verbose`: exit `0`, `pixel-proof PASS`, `13099 ms`. All 3 viewports and `preset=combat-demo`, `preset=roam-demo`, `preset=combat-demo&frame=vertical` and default ran. Combat, roam and vertical boards measured `L=0 R=0 bot=0`.
- `kit-presend --pixels <built play-stage> --ui <built Maker entry>` on the locked v2 kit: exit `0`, `kit-presend PASS`.
- Dogfood `kit-presend` on the locked v2 kit: exit `0`, `kit-presend PASS`.

## 6. Non-blocking Notes

- Default play-stage is still not full-bleed. Verbose still reports gutters there, and the guide limits the gutter check to full-bleed stages. Same as v1.
- Loading the built Maker entry still opens "My games", which has no studio sheet, dock or radial. The planted fixtures, including the new `dock6` fixture, are what exercise those rules.
- Counted size stays `398`, under the `400` cap.

## 7. Sign-off

**Verdict: `OK TO SEND`.** M1 and M2 from the v1 review are fixed and independently reproduced. The v2 kit may go to the builder on branch `step/checks-r2b-chatA`.
