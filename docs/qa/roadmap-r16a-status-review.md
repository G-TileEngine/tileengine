# QA review: roadmap r16a status pass (2026-12-02)

**Verdict: NOT YET.** There is one must-fix, and two wording fixes CoS asked about.

**Base:** main `b402fbee`.
**Staged in:** `/workspace/share/roadmap-status/`.

## What I checked
- **The diff applies.** `roadmap-status.diff` (13ad64ea) applies cleanly to a fresh `b402fbee`. The result is byte for byte `roadmap.md` 1ae4ef77: 357 lines, +7/−7, status wording only, no new rows, no cozy changes.
- **Facts match the rebuild record** (`docs/rebuild/README.md` rows 42–44):

  | Step | PR | Merge | Tests | Record |
  |---|---|---|---|---|
  | F2b | #122 | `4e93f231` | 1216 | `74bfde03` |
  | ART1c1 | #123 | `a47dcb18` | 1220 | `014df275` |
  | ART1c2 | #124 | `694ace93` | 1223 | `c55d59f9` |

  All the merges and records exist on main. The cited step and rebuild docs exist.
- **The ART1d row matches.** Its three-part split is word for word plan L78. Floor 1225 matches `step-art1d1-house-body.md` L98 and L122. "Boy, farmer and knight from the ART1d recipe" matches plan L78. One "Current" row for ART1d is enough until its parts ship. Then split it the way ART1b and ART1c were split.

## Must-fix
- **The push list doesn't match the stated scope or the dry run.** `push-set/push-sha256.txt` (1bdb3d65) lists two files: `docs/maker/roadmap.md` 1ae4ef77 **and the root `README.md` bce538f3**. Main's root README is 7879223c.
- **The two trees disagree.**
  - Roadmap only builds tree `007f4d30bd6b6743c5386e72968ca5d36d8423ff`. That is the stated dry run.
  - Roadmap plus README builds tree `b933ad18e992083d5ac0c8f0a9957bcff8532d58`.
- **The README edit itself reads right.** Its "Where it stands" facts match the roadmap, and it moves the plan cite to L88/L90.
- **The fix:** pick one. Either drop the README from the list (and keep 007f4d30), or declare it and use tree b933ad18.

## Wording fixes (yes, do them in this same edit)
- **L24:** "Key sources" still says plan **r8**. Main's plan says **r9** on its L3. Change it to r9.
- **L5:** L5 cites plan **L87** and **L89** for the order and the ART1c–e placement.
  - On main, plan L87 is blank, L88 is the Order line and L90 is the art-port ruling, so L5 should read L88 and L90, as L24 and the README do.
  - Leave L97's "(plan L89)" alone. That one is the F2a split, which really is L89.
