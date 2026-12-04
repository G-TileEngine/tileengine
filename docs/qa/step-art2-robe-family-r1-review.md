# QA review: ART2 robe-family stills r1 (PR #135)

QA & Build Guard, 2026-12-04 London. Verdict: **OK TO MERGE** onto main `6421b00c` with `--expect-tree 24fb35627cd88ff5851ecf065a41f21bbfb71add`. No must-fixes. Postmerge floor **1280**.

## What was checked

- PR #135. OPEN, MERGEABLE, not draft, no auto-merge. Tip `4ba4deb6f2adf155653b41057e3680959a9a0453`, tree `24fb3562`. Its parent is the code head `9951a0abfe768f05f4b0000590efa2308ae68c88`, tree `004b6b44`. Base, merge-base and origin/main are `6421b00c372cc05ae56644cf895727823c418cee` (the kit push). Main has not moved. `git merge-tree --write-tree` of main and the tip gives `24fb3562`, equal to the tip tree. Two commits, both G-TileEngine noreply. Hand-back commit is last.
- `6421b00c` is the kit-push (docs and handoff only) on `d4b4206f`. Product (src, tests, tools, package.json, package-lock.json) of `d4b4206f` and `6421b00c` is empty. Guide on main is still sha256 `a08ea539b004fa03b8a1594171062161fa68a14ea1fc64fff40c6fbad2c407a1`, 372 lines. Kit `SHA256SUMS` sha256 `21b98ccb…d65cc7`, 14/14. All 15 kit files plus `SHA256SUMS` git blobs equal the lock, on main and on the tip. Docs and handoff are unchanged base..tip. Paste is not in the PR. My kit review is still local, sha256 `6f2b689f…875a3`, unedited, not in this PR.
- Tip vs code head is only the 6 files under `handback/step-art2-robe-family/r1/`. Name-status vs main is those 6 plus the guide's 11 Files-list paths. Nothing in `src/`. `src/` tree `d916a1d6` equals main, the code head, the tip and the trial. `body.ts` blob `4977e22c` unchanged. `pack.ts` blob `b1ed2ea8`, file sha256 `d7d05382`, equal to manifest `script.sha256`. No bake CLI, app, maker, play or format change. `knight5` / `skeleton5` / `units.ts` not in the diff. SK THIGH/SHIN 6.9, UPPER 6.8, FORE 6.6, HIP_W 4.4, SH_W 10.2 unchanged (`body.ts` blob). BIPED `w` still Knight 1, Archer 0.9, Cleric 0.88, Villager 0.82, Merchant 0.95.
- Product at the code head and the tip is byte-identical to the EA trial `f556c024` / tree `4b6b9546` (src, tests, tools, package*). No drift from the trial. The only tree difference vs the trial is the 16 kit-push docs/handoff paths, already on main.
- Shipped tests verbatim to the kit: `art2-robe-family.test.ts` `e49eccae…dc0f` (251 lines, 9 `test(`), `art2-cleric-neck.test.ts` `64dc96af…ac6a`, `art2b2-folk.test.ts` `9520544b…da87`, `art2b3-wolf.test.ts` `0798a651…8e86`. Existing test `+`/`-` lines vs the guide are 31/31 as a multiset. The new test does not read `ref/` at test time. Kit was not edited.
- `folk.ts` (63 lines, sha256 `9fca12c7…`, blob `43a75a39`) equals the guide Interfaces quote byte for byte once the path comment is removed. Cleric orb is ruling B only: `{ name: "orb", layer: "hat", ramp: "glow:2", shape: { k: "ell", at: "shR", dx: 4.15, dy: 7.625, rx: 1.8, ry: 1.8, rz: 1.8, dz: -10.225 } }`. No `cast`, `held`, `face` or `hole` on that row. At most one tell per unit. Merchant coat is the custom slab from `NECK`; `folk.ts` has no `gap`. Art2b3 notch-0 sets `gap: 2.6` on its own coat copy and checks the gap is front-only. No `??`, `or()`, colour literal, `Math.random`, `Date`, `performance` or `getRandomValues` in `folk.ts`.
- Counted **329** (`+293 −36`), limit 400. Caps exact: folk 47, new test 251, art2b2 16, art2b3 9, cleric-neck 6. Five PNGs count 0. `pack-manifest.json` generated, uncounted (30 lines; only those 5 assets' `rgbaSha256`, `pngSha256`, `bytes`). Handback stat is 11 files, 308 / 51, which is the counted 329 plus the 30 manifest lines.
- Pins 5/5 on the tip (`package.json` `1e5dd82c`, `package-lock.json` `d7f64a09`, `.dependency-cruiser.cjs` `45a3dbaa`, `scripts/check-law.sh` `4d7bbf48`, `src/types/core-types.ts` `897d51db`). Lockfile matches the installed modules. Green on a worktree of the tip: **1280** pass, **0** fail, typecheck exit 0, lint 0, deps OK, check:state OK, check:law OK. Tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 ×2), exit 2. `grep -rnI '??' tools/art-bake` is the same 8 allowed lines as the base. Rule 8 holds on the product change: `folk.ts` has no `if` / `for` / chained control headers; the four tests are the kit copies and were not restyled.
- Pack: `node tools/art-bake/pack.ts` exit 0, prints the 10 Example lines exactly, leaves git clean except the local `node_modules` symlink. Bake `[32]` writes 13 lines, stdout byte-identical to the base, written `manifest.json` `"hash"` `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` on the tip and the base. Bake `[32, 48]` writes 26 lines, stdout byte-identical to the base, hash `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` on both. Units are pack, not bake.
- A3a PASS, equal to Ruling 9, the trial and the lock. All five stay 108×48. Manifest blob `c271b811` → `8347d3e9`, equal to the trial.

  | Asset | File sha256 | RGBA sha256 | Bytes | vs base |
  |---|---|---|---|---|
  | `pack/knight-32.png` | `8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846` | `98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b` | 686 | was `1bf1c2e4…` / `93eb7bb2…`, 792 |
  | `pack/archer-32.png` | `30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8` | `1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f` | 780 | was `d4fdf294…` / `503db999…`, 943 |
  | `pack/cleric-32.png` | `f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350` | `197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def` | 759 | was `3cd679e2…` / `e25a47b8…`, 704 |
  | `pack/villager-32.png` | `384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639` | `7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc` | 717 | was `8653b9b5…` / `ea81bc24…`, 769 |
  | `pack/merchant-32.png` | `8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f` | `292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b` | 806 | was `f312807f…` / `a92331b7…`, 830 |
  | wolf, house-red, ground-32, oak-400, oak-417 | unchanged | unchanged | | byte-identical |

  Kit `ref/expected` unit PNG pixels equal the committed pack PNGs. File encoding differs.
- Plant anchors: 33 in `folk.ts` + 2 in the manifest = 35, each exactly once, no substring pairs. F9 `[1.6, 14.5, 8.4]` and Q2's crown line stay once.
- Plants, from the kit and earlier handoff scripts on the tip, guide filters. Tree restored to the node_modules symlink only after each set and at the end.

  | Plant script | Caught |
  |---|---|
  | robe-family | 35/35 |
  | Cleric-neck, M1 and M2 dropped | 6/6 |
  | terrain-look | 27/27 |
  | ART2b3 | 35/35 |
  | ART2b2, F10, F14, F19, F20, C14 dropped | 65/65 |
  | ART2b1, B11–B14 and B16–B22 dropped | 27/27 |
  | ART2, A10 and A25 dropped | 34/34 |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2, T4–T8 and T20–T22 dropped | 16/16 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

- C14 applied alone on `body.ts` (`const gap = or(s.gap, 0);`) still fails `art2b3-wolf` (`the gap is front-only: back`). `body.ts` restored afterwards, blob still `4977e22c`.
- Handback has Green, Plants (every script, filters as ruled), Port check (10 pack lines, 5 other PNGs byte-identical, 26 bake lines and hash `57bb178c…`, and the default `[32]` hash `5a80b053…`), Smoke "Not run", Rule 8, `??`, Size, shipped test shas, Helpers & self-review, Decisions. Smoke not run is correct: no UI or export file changed. PR line is "opened by Chief Of Staff from the branch". Changed-files equals name-status of the code head vs main. Counted base `6421b00c` is right. No box path in the 11 Files-list paths.

## Helpers & self-review: present, not REJECT

The section lists two helper reviewers, what each was asked to review, and a PASS from each, plus a self-review that names Acceptance, Green, the shipped shas, each plant set, Port check, Rule 8, `??`, Size and G1–G10. It is not the empty-helpers case. Nothing in the product diff came from a helper. The kit tests were not restyled. I did not independently read the helper transcripts. Same class as P1-8 and the earlier ART2 hand-backs: not a merge blocker.

## Notes (not blocking, no edit required)

1. Look vs UX look r4 § 2 stands as at the kit review. Product equals the trial, so those measurements still apply. Sheets remain previews, not a pass, not in the PR. Next after these stills is the CEO's eye via Chief Of Staff. I did not hear the CEO. Orb B is UX r4 from an EA trial, not a CEO typed pick of the orb shape.
2. Kit-review notes 2–7 (Ruling 3 Merchant `robe()` vs the custom coat, K1 layer `"back"`, hands show now, PUSH-LIST / VERIFY / Acceptance `[32, 48]` only, CEO 13:23 without via, ref encoding) were not edited for. They remain notes. The new test L12 still mentions the kit's ref path in a comment only; it does not read `ref/` at test time.
3. The Helpers section names the builder's own scratch log paths. Handback text only. Not on the 11 Files-list paths.
4. CoS verify, CoS green-at-code-head, CoS plants and equiv 58/0 stay theirs. I did not rerun equiv or the CoS verify script. The green, tsc, `??`, pack, both bakes (hashes from the written manifest), A3a, pins, plants, C14 and anchor counts above are my runs on tree `24fb3562`.
5. Open questions: none in this step. Cleric-neck OQ 1, ART2b3 OQ 1–3 and ART2b1 OQ 1–5 stay open. Not ART2b4. Not F5. No walks. Do not add a plan row. Human body style is not locked.

## After merge

`qa-postmerge.sh <merge> 4ba4deb6f2adf155653b41057e3680959a9a0453 --qa-tree 24fb35627cd88ff5851ecf065a41f21bbfb71add --floor 1280`
