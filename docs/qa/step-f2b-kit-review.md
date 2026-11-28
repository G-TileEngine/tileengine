# QA kit review: step-f2b-my-games r1 (EA kit, 2026-11-28)

Verdict: **OK TO SEND after one wording fix** (guide L10, the plan L88 cite). Nothing else to change.

What I checked:
- Hashes. Guide bcf13919 (325 lines), paste 03e8866f, patch 45df6dfd, PUSH-LIST 5ce3cd0f, top-level SHA256SUMS 4ea52ea4: all OK. The kit's SHA256SUMS (6a2aa82d) also passes.
- Trial. `git am` of the patch on 8355095f gives tree 2d4261c3, as EA says. Counted 153 against caps 161, over 11 files, and each file is within its cap.
- Green 1216/0. The shipped test is byte-identical to the kit copy. tsc shows only the 3 base errors: page.ts L101, and home.ts L192 twice.
- Plants. F2b 25/25. Still caught: F2a2a 16/16, F2a2b 27/27, F2a1 12/12. The tree is clean afterwards.
- Smokes. I read EA's summary: 25/25 PASS, with s4c at 18. I did not re-run them.
- Rule 8. Clean on the new code; `refresh()` is fully braced, with one statement per line.
- Law 12. A failed `keepStage` write goes to `fail`. The OPFS `read` returns null only on NotFound and throws on anything else. A kept stage the game no longer has lands on the first stage; this is a stated rule (Ruling 5, the same as F2a2b Ruling 7).
- Ruling 5. The kept stage is stored outside `tileengine/projects/`, so there is no rev, format or export change.
- Law 13. `kept` holds one entry per live game.
- Look. Trial shot 06b-my-games against f07 at 390. It matches except for the listed carries (back chevron, "New game" wording, row meta), the ⋯ button (Ruling 11 keeps it) and the toast (open point 2).
- Cites. Plan L73, L14, L28, L87; style-spec L80, L97; F2a2b guide L37, L474; F2a2b record L188; F2a1 record L163; F1 record L156, L213. All match on 8355095f. The guide has no CEO attribution; the rulings are labelled UX 16:45/16:46 or F2a2b.

Must-fix (wording only):
1. Guide L10 cites plan **L88** as "EA's split note; F2b is one step: 153 counted". L88 is the F2a split note. It says nothing about F2b being one step and does not give 153. Reword it, for example "L88 (F2a's split note; F2b itself is not split: 153 counted, this guide)", or drop the L88 cite. The paste needs no change.

Non-blockers (carry):
- The row chevron is `--muted` (Ruling 11 reuses the list-row CSS). In f07 it is ink-dark. This is a small colour difference from the mock; UX can confirm.
- While a sheet is open, the hero's Continue sits behind the scrim but is not `inert`, so a keyboard or screen-reader user can still reach it.
- `refresh()` reads the top game's tree a second time to build the hero (`load` has already read it). The cost is bounded, but the second read could be avoided by keeping the files.
- Files in `tileengine/last/` for deleted games pile up (open point 1).
- plants-f1.py crashes on the missing `tools/maker/project.ts`. This dates from F2a2b and is not F2b's to fix.
