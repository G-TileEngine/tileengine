# QA review: ART2 terrain-look r1 (PR #134)

QA & Build Guard, 2026-12-03 London. Verdict: **OK TO MERGE** onto main `5471fe26` with `--expect-tree 30b3e8399a5c640ba4e87e8e175626661eac143a`. No must-fixes. Postmerge floor 1271.

## What was checked

- PR #134. OPEN, MERGEABLE, not draft, no auto-merge. Tip `6f500b8f8924eb5adfa79813a1abbd2d3beffb75`, tree `30b3e839`. Its parent is the code head `053ff7f000dccb8a841fb384bb68f59bd32d0d02`, tree `cb81eeb7`. Base and origin/main are `5471fe26ebedd9aaed2a051bbe826b10a602fd71`. Main has not moved. `git merge-tree --write-tree` of main and the tip gives `30b3e839`, equal to the tip tree. Two commits, both G-TileEngine noreply. Hand-back commit is last.
- `5471fe26` is the kit-push (docs and handoff only) on `9b408469`. Guide on main is still sha256 `c6da83b3…fa55`, 385 lines. Kit `SHA256SUMS` sha256 `c108a832…acaf`, 13/13 on the tip. My kit review is still local, sha256 `778a36b6…14bd5`, unedited, not in this PR.
- Tip vs code head is only the 6 files under `handback/step-art2-terrain-look/r1/`. Name-status vs main is those 6 plus the guide's 11 Files-list paths. Nothing in `src/`. `src/` tree `d916a1d6` equals `5471fe26`, `9b408469`, `5b9aa9a4` and `c0081995`. No `body.ts`, `pack.ts` source, `recipes/rock.ts`, bake CLI, app, maker, play or format change.
- Product at the code head and the tip is byte-identical to the EA trial `afee614b` / tree `7d001a0a` except the 15 kit-push docs/handoff paths. `ground.ts` and `oak.ts` blobs equal the trial. No drift from the trial.
- Shipped tests verbatim to the kit: `art2-terrain-look.test.ts` `ec0d849e…`, `art2b1-terrains.test.ts` `2a449235…`, `art1c2-oak-fence.test.ts` `8a3a4b77…`, `art2-pack.test.ts` `059e0ec5…`, `art1b2-barrel-shadows.test.ts` `ec77d853…`. New test 148 lines, 4 `test(`, does not read `ref/`. Kit was not edited.
- `ground.ts`: only `rockCell`, `bloomCell` and the three bloom helpers `bud`, `flower`, `free` between them. That block equals the guide Interfaces quote exactly. Every other line of `ground.ts` equals the base. `oak.ts` equals the guide Interfaces quote exactly (the whole file). No `sphere` / `LEAF` / `TUFT` / `MASSES` / stamp. Size, anchor and shadow kept. `rs.random()` is the seeded `defaultRng`, not `Math.random`. No new `??`, empty catch, clock, rAF, `Date`, `performance` or `getRandomValues`.
- Counted 296 (`+206 −90`), limit 400. Each file at its exact cap (`ground.ts` 48, `oak.ts` 58, art2b1 test 24, art1c2 test 8, art2-pack test 6, art1b2 test 4, new test 148, 3 PNGs 0). `pack-manifest.json` generated, uncounted (18 lines; only those 3 assets' `rgbaSha256`, `pngSha256`, `bytes`).
- Pins 5/5. Lockfile sha256 `d7f64a09…` matches. Green on a worktree of the tip: 1271 pass, 0 fail, typecheck exit 0, lint 0, deps OK, check:state OK, check:law OK. Tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 ×2), exit 2. `grep -rnI '??' tools/art-bake` is the 8 allowed lines. Rule 8 holds on the product change: one-line `if (...) return …` allowed; `bud`'s inner `for (...) top = top && …;` is an innermost one-statement for; oak's `for (const sd of [-1, 1]) {` has a brace body. Kit tests were not restyled.
- Pack: `node tools/art-bake/pack.ts` prints the 10 Example lines; reprints all 10 PNGs byte for byte; status clean except the local `node_modules` symlink. Same 10 lines again after the plants. `pack.ts` sha256 `d7d05382…` equals manifest `script.sha256`. `ART2A_ROWS` `e7408d70…` still pinned.
- A3a PASS, equal to Ruling 5 and to the trial.

  | Asset | File sha256 | RGBA sha256 | Bytes | vs base |
  |---|---|---|---|---|
  | `pack/ground-32.png` | `1acb5259…` | `47a49aa1…` | 66398 | rewritten; cells 472–519 only (48 of 528); cells 0–471 byte-identical |
  | `pack/oak-400-32.png` | `07aac8f7…` | `7b956066…` | 585 | rewritten (base `232b222a…` / `43850bb1…`, 861) |
  | `pack/oak-417-32.png` | `fdf4ea32…` | `48af965a…` | 512 | rewritten (base `864da076…` / `55cce134…`, 782) |
  | other 7 pack PNGs | unchanged | unchanged | | byte-identical, including wolf and cleric |

  Bake `[32, 48]`: 26 lines, hash `7ae71cfa…` → `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`. Only oak-32 `f8149e3d…` (base `845fe974…`) and oak-48 `2f5d799f…` (base `700e66b0…`) move. Feet 25,66 and 38,99. rock-32 from `recipes/rock.ts` unchanged. Default `[32]`: 13 sprites, hash `686955bc…` → `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161`. Only the oak-32 row moves.
- Ref `expected` PNGs: pixels equal the committed pack ground/oaks and the bake oak-32/oak-48. File encoding differs.
- Plants, from copies byte-identical to the kit and earlier handoff scripts on the tip. Tree clean afterwards (`?? node_modules` only).

  | Plant script | Caught |
  |---|---|
  | terrain-look | 27/27 |
  | Cleric-neck | 8/8 |
  | ART2b3 | 35/35 |
  | ART2b2, F10 dropped | 69/69 |
  | ART2b1, B11–B14 and B16–B22 dropped | 27/27 |
  | ART2a, A10 and A25 dropped | 34/34 |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2, T4–T8 and T20–T22 dropped | 16/16 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

- Handback has Green, Plants (every script, filters as ruled), Port check (10 pack lines, 7 other PNGs byte-identical, 26 bake lines and hash `57bb178c…`, and the default `[32]` hash `5a80b053…`), Smoke "Not run", Rule 8, `??`, Size, shipped test shas, Helpers & self-review, Decisions. Smoke not run is correct: no UI or export file changed. PR line is "opened by Chief Of Staff from the branch". Counted base `5471fe26` is right; product vs `9b408469` is empty.

## Helpers & self-review: flag, not REJECT

The section is present. It lists one helper reviewer, what it was asked to review, and that the reply stopped at an acknowledgement and wrote no verdict file. It is not the empty-helpers case. The REJECT line is for a missing section. The self-review is present and names Acceptance, Green, the shipped shas, each plant set, Port check, Rule 8, `??`, Size and G1–G10. Nothing in the diff came from the helper. The kit tests were not restyled. Same class as P1-8 and Cleric-neck r1: flag, not a merge blocker.

## Notes (not blocking, no edit required)

1. Look vs UX look r3 §§3–5 stands as at the kit review. Product equals the trial, so those measurements still apply. Rock paler/smoother, facet tile-periodic at 4x. Bloom 3 px join = speck + added mark; density square from the 32 px repeat (Ruling 8). Oak weakest; oak-400 boxy; trunk-in-crown weak. Sheets remain previews, not a pass, not in the PR. I did not hear the CEO.
2. The Helpers section names scratch `/tmp` paths for the builder's own logs. Handback text only. Not on the 11 Files-list paths. No box path in the product diff. Noted only.
3. CoS verify, CoS green-at-code-head, and equiv 668/0 stay theirs. I did not rerun equiv. The green, tsc, `??`, pack, bake, A3a, plants and pixel counts above are my runs on tree `30b3e839`.
4. Guide OQs: none in this step. Cleric-neck OQ 1, ART2b3 OQ 1–3 and ART2b1 OQ 1–5 stay open. Next is robe-family stills, then the CEO's eye. Not ART2b4. Do not add a plan row. Human body style is not locked.

## After merge

`qa-postmerge.sh <merge> 6f500b8f8924eb5adfa79813a1abbd2d3beffb75 --qa-tree 30b3e8399a5c640ba4e87e8e175626661eac143a --floor 1271`
