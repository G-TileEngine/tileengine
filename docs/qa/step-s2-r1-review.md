# Step S2 r1 — Independent QA Branch Review

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-23 (UTC)
**Reviewer:** QA & Build Guard
**Branch:** `origin/step/s2-r1-chatA`
**Tip:** `a89857100a78736198935697b081af803bb95128` (tree `655fd4d1c2af2cc8809c4780e56d1ab2f5cb60f6`)
**Code head:** `44255c1c9fae20bcb5ce0e891a49ba67a4db5a75` (tree `8f5931525fdc39a9dc03f7f20810e01dbc9fcd0d`)
**Base (`origin/main`):** `a2782fea84bc63413cafefb6ab45f92a96190c0b` (S2 r1 v2 kit commit; `docs/maker/steps/step-s2.md` sha256 `14dec2d7cd00b42d2d20d75a010a7ae2c56f815ce9699c28ddf83bee81be9acd`; `tests/FLOOR` 1541)
**`origin/gh-pages`:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched)
**Main moved during review:** `origin/main` advanced to `544807027df36006b99b40c1df962910d1aee22c` (`docs(maker): update Master Plan to r3.3`, 15:49 UTC), one docs-only commit on top of `a2782fea` touching only `docs/maker/master-plan-2026-12-23.md`. A trial merge (`git merge-tree`) of the branch onto `54480702` is clean (merged tree `26870e3ce63403b22ecadbd3ea934550be2de4bb`): the 32 code files plus the 3 handback files, with the Master Plan r3.3 kept and all 32 code blobs identical to the branch.

---

## 1. Remote & commit verification

- `git ls-remote` at start: `origin/main` = `a2782fea`, `origin/step/s2-r1-chatA` = `a8985710`, `origin/gh-pages` = `081c9b94`. Rechecked before the verdict: branch and gh-pages unchanged; `origin/main` had moved to `54480702` by one docs-only Master Plan r3.3 commit (see above; clean trial merge).
- Fresh anonymous clone, checkout of the branch tip `a8985710`.
- Commits `a2782fea..a8985710`: exactly two.
  - `44255c1c` `feat(maker): step S2 r1 labels cleanup and blocks`, parent `a2782fea`, tree `8f5931525fdc39a9dc03f7f20810e01dbc9fcd0d`.
  - `a8985710` `docs(handback): step S2 r1`, parent `44255c1c`, tree `655fd4d1c2af2cc8809c4780e56d1ab2f5cb60f6`.
- `a2782fea` differs from the kit base `7c8a9d87` only by docs (`docs/maker/master-plan-2026-12-23.md`, `docs/maker/steps/step-s2.md`, `docs/qa/step-s2-r1-kit-review.md`).
- `git diff a2782fea..44255c1c --name-only`: exactly the 32 files of the guide's Files table (30 M, 2 A).
- S2 v2 kit embedded reference diff applied to `a2782fea`: trial tree `8f5931525fdc39a9dc03f7f20810e01dbc9fcd0d`, equal to the code head tree. **32/32 blobs byte-identical**; all 32 also match the Files table blob prefixes.
- `git diff 44255c1c..a8985710 --name-only`: exactly `handback/step-s2/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`.
  - `node tools/checks/box-paths.ts handback/step-s2/r1`: `box-paths PASS`.
  - `handback-paths.py handback/step-s2`: `handback paths: 0 hits`; raw path grep: 0 matches.
  - `changed-files.txt` lists the same 32 files; `stat.txt` ends `32 files changed, 256 insertions(+), 99 deletions(-)`.
  - `HANDBACK.md` claims checked: base, code head, code tree, guide sha, 1549/0, floor 1549, check:diff 0, tools tsc 0, step size 355 (+256 -99), Checks r1 7/7, b2s 37 ok SMOKE PASS, pins, gh-pages `081c9b94`, shipped sha256 of the new test (`09461872…`) and `tools/maker/html.ts` (`67c6da25…`), and the cited line references. No false claims found. It notes its smoke used Chromium revision 1259 on the builder machine; this review reran the smoke with the pinned google-chrome and got the same 37/37.
- `bash scripts/step-size.sh a2782fea84bc63413cafefb6ab45f92a96190c0b`: `step-size: 355 changed lines (+256 -99) against a2782fea: 150-400: normal` (under the 400 cap).
- Pins (6/6 unchanged vs base): `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` blob `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` blob `31fad1cf8014b953a13f0a8896565da58693d912`.
- Out-of-scope trees `tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `tools/export`, `src/runtime`, `src/art`, `docs/` untouched. Inside `src/editor/` only the scoped 1-line P2-4 removal (`curveTotal`) in `src/editor/rules/levels.ts`.

## 2. Independent gates on `a8985710`

- `npm ci`: exit 0.
- `npm run green`: **1549 pass, 0 fail**; `check:floor OK (pass 1549, floor 1549)`; `eslint --max-warnings 0` clean; `depcruise` clean; `check:state OK (src)`; `check:law OK (src)`; `check:diff findings: 0 (base a2782fea)`; temp dir empty afterwards (0 leaks). Exit 0.
- `npm run typecheck`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted: `checks-box-paths` 7/7 + `s2-sweep-labels-cleanup` 8/8 = 15/15 pass.
- 3x b2s smoke: port 4301 **37/37 SMOKE PASS**, port 4302 **37/37 SMOKE PASS**, port 4303 **37/37 SMOKE PASS**.

## 3. Live headless Chrome touch pass (`390x844` & `360x800`, DPR 3, touch)

One local build of the tip. **28/28 PASS, 0 FAIL**, 0 console errors, 0 page errors.

- S1: Demo cells `48x48`, Blank cells `44x44`, no horizontal overflow, both widths.
- P1-5: Objects drawer `["Oak 400","House Red","Oak 417","Moss Crate"]` on Demo and Blank, no raw slugs; collapsed `.tray-min .tray-pill` reads `House Red`.
- P1-6: Lighting rail `aria-label` and lens heading `Lighting / Day` -> `Lighting / Night`.
- P2-8: tap opens radial (1), catch tap closes it (0), long-press opens it (1).
- P2-9: Demo Test `glReads=0`; `getImageData` stays at 9 load-time reads while draws go 13 -> 24 at both widths.
- CEO bug 1: Demo `house-1` opens `House Red · Blocks the way` (On pressed), Off then On works on its wall tile; a 2x1 House Red with a unit on its second cell refuses Blocks, the radial closes, and the Details sheet shows `Can't block here — a unit is standing on this spot.`
- CEO bug 2: `unit_hp` slider keeps the same DOM node (`sameNode=true`), `Changed · Undo` appears at once, Undo restores 9 -> 10 -> 9.
- CEO polish: `.map-acts + .stage-row` margin-top `10px`; `.pill-btn.primary .ico` transform `matrix(1, 0, 0, 1, 1.5, 0)`.

## 4. Notes

- No must-fix. No drift between the guide, the handback and the branch.
- gh-pages publish still needs the CEO's typed OK; this review publishes nothing.
