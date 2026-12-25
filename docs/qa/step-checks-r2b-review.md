# Step Checks r2b Branch Review: Shared Pixel Proof and Check B Parts 6–7

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `step/checks-r2b-chatA`
- **Tip:** `9d183389e1cd163e17c67afff127f48eb183afdd`, tree `fa9fc2a3e2a3af7724f0a0aaf2720508453d9d8f`
- **Code head:** `69f003345d0ad50131e1d196d171fc127e618fa6`, tree `cb3a71a927d6aff8ab2e023d37a27f6f4901a796`
- **Base:** `origin/main` `206c2059f518902c70fd0adcd4174884dee04d59` (Checks r2b v2 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins

- Tip, tip tree, code head (`HEAD^`) and code tree match the reported values. The code head's parent is `206c2059`. Merge-base of `origin/main` and the tip is `206c2059`.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with no conflicts. The merge tree is `fa9fc2a3e2a3af7724f0a0aaf2720508453d9d8f`, the same as the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. From `origin/main` to the code head, the only changes are the 4 Files-table files.
- `docs/maker/steps/step-checks-r2b.md` on `origin/main` is `534` lines, sha256 `f20244988c41c6808baf2aaf80067ada73ec20abd014f3d03bc409ff6de84cbd`, byte-identical to the locked v2 guide.
- **4/4 Files-table blobs match the locked v2 kit review:**

| File | Base blob | Branch blob |
|---|---|---|
| `tests/FLOOR` | `00e37d62ba72347d62bc56900577efad0119a804` | `bf907913c676376a128ebd476555acbc5eef7fd7` |
| `tests/tools/checks-pixel-proof.test.ts` | — | `b3d4476f1b67820ee34cfaecb128c442004c9cd4` |
| `tools/checks/kit-presend.ts` | `28aea23fa5f0447f7197a77d65ba029b88fc7402` | `47cefc9408a41bb23d9adafd2e61cb4fdba3858a` |
| `tools/checks/pixel-proof.ts` | — | `877ae80f72f696a89a21dfac3bc0c15fe5d3ce98` |

- **Step size:** `step-size: 398 changed lines (+393 -5)` against `206c2059`, inside the `400` cap. `tests/FLOOR` is `1599`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, `docs/`, `package.json`.
- Locked reviews untouched, both mode `444`: v1 `step-checks-r2b-kit-review.md` sha256 `52b011ca315c1baa69b53b8bae8c3cf883691c0213b307cfb625af3e4601e99f`; v2 `step-checks-r2b-v2-kit-review.md` sha256 `7f78111b79cbe5fcc41a4d83b4635fa048ab9f564cb8ba46642828f26d57984f`.

## 2. Hand-back Audit

- `handback/step-checks-r2b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on that folder: `box-paths PASS`. Raw grep: `0` hits. `handback-paths.py`: `handback paths: 0 hits`.
- Claims checked against the branch:
  - Guide sha256 `f2024498...` and `534` lines: match.
  - Base `206c2059`, code head `69f00334`, code tree `cb3a71a9`: match.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`4` files, `+393 -5`).
  - Shipped sha256 values match: test `eef00c15461607f8fbba48b55ed558d58be70f2f7d4d4c5d9ceffc70d7200506`, `pixel-proof.ts` `4947c4d02daa4cb3820d7a226a467aa700cbb36f8431a029741f6a4492b6e028`, `kit-presend.ts` `6234d87b203ac480ce25b35037465bf0166cb3ca3a062e51b48070a3d9eff07f`.
  - The four blobs quoted in the hand-back match the Files table.
  - Step size against the kit commit is `398 (+393 -5)`. Against `516a1269` it is `1137`, exit `1`, and the extra `739` lines are the three kit docs (`534 + 123 + 82`). That explanation is correct.
  - Green `1599/1599`, `FLOOR 1599`, targeted `17/17`, and the new test file has `3` tests: match this review.
  - Line references match: `decodePng` at `pixel-proof.ts:56`; `analyzeImage` `:90`; `checkLayout` `:115`; `checkCanvasSizing` `:121`; `checkMotion` `:122`; `runMakerUi` `:227`; M1 empty-config return `:192`; `pixels:` prefix at `kit-presend.ts:259`; M2 `dockSel` at `pixel-proof.ts:15`; `--pixels` wiring at `kit-presend.ts:271`; first new test at `checks-pixel-proof.test.ts:16`. The Maker references at `home.ts:54`, `home.ts:94`, `home.ts:301` and `chrome.ts:44` point at the named code. `chrome.ts:44` sets the Play label to `Test`, and the next line writes it as `aria-label`.
  - Pins and `gh-pages` `f025993b` match.
- CEO mention: only the standing rule that Chief Of Staff publishes after the CEO's typed OK. No false design attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` with `PLAYWRIGHT_CORE` and `CHROME` set: `1599` tests, `1599` pass, `0` fail, `check:floor OK (pass 1599, floor 1599)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 206c2059)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted Checks tests: `17` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6131`, `6132`, `6133`: each `37 ok`, `SMOKE PASS`.

## 4. Live Runs from the Tip

| Case | Exit | Result |
|---|---|---|
| `pixel-proof.ts --page <built play-stage> --verbose` | `0` | `pixel-proof PASS`. All 3 viewports and the combat, roam, vertical and default queries ran. |
| Dogfood `kit-presend` on the locked v2 kit | `0` | `kit-presend PASS` |
| `kit-presend --pixels <built play-stage> --ui <built Maker>` | `0` on reruns | See the note below. The first combined run failed once; later combined runs passed. |
| Clean kit, `--pixels {}` | `1` | `pixels: config names no page and no shots` |
| Mode `644` kit, `--pixels {}` | `1` | `lock:` mode reason and `pixels: config names no page and no shots` |
| Clean kit, string `queries` | `1` | `pixels: queries is not an array` |
| Mode `644` kit, string `queries` | `1` | both the `lock:` mode reason and `pixels: queries is not an array` |
| Uneven overlapping `nav.toolbar.dock6`, no `dockSelector` | `1` | `ui: ... dock: uneven slot widths` and `ui: ... dock: overlapping slots` |
| Same dock page plus mode `644` | `1` | the `lock:` mode reason plus the same `dock:` reasons |

No stack traces on the negative runs.

**One-off edge-cut:** the first `kit-presend --pixels --ui` run exited `1` with `pixels: 360x800@3 [preset=roam-demo]: edge-cut: 12 accent px at screen edge`. The standalone `pixel-proof` run just before it had passed, and its verbose line for that same viewport and query showed a normal roam board. After that, `14` further combined `--pixels --ui` runs passed, plus `3` `--pixels`-only runs and later standalone `pixel-proof` runs. The failure did not repeat, including while a b2s smoke was running and after the smokes finished. Treated as a one-off, not a merge blocker. Worth watching if it returns on the post-merge check.

## 5. Non-blocking Notes

- The default play-stage is still not full-bleed. Verbose still reports gutters there, and the guide limits the gutter check to full-bleed stages.
- The built Maker entry still opens "My games", so a `--ui` pass on that entry does not by itself exercise the studio sheet, dock or radial. The planted fixtures cover those rules.

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The branch matches the locked v2 kit, the hand-back claims check out, and the gates and M1/M2 spot-checks pass. Merge still needs the CEO's typed OK naming `9d183389`.
