# QA review: F4a tools r1 hand-back (PR #138)

Verdict: OK TO MERGE. Base main 66ea746b, tip a117380a (tree c9971f8c), code head 6c743cbf (tree 6964ecbf). Fast-forward; expected merge tree c9971f8c while main stays 66ea746b. Floor 1298, no pin.

## Checked
- Code head changes exactly the 11 Files-list paths. All 11 are blob-equal to the kit trial QA ran in the kit r1 review (green 1298/0, tools tsc 3 known errors, root tsc 0, Rule 8 0, plants f4a 26, f3a 24, f2b 25, f2a2b 27, f2a2a 16, f2a1 12, f0c 13 with the tree clean after each, 25 smokes at the guide counts, tap-path 22 ok).
- The only other difference between that trial and the code head is the pushed kit and docs from 66ea746b; the kit SHA256SUMS is bbabb7fc, unchanged.
- The tip adds only handback/step-f4a-tools/r1/. The guide gate handback-paths.py on handback/step-f4a-tools prints 0 hits; no local paths found.
- HANDBACK: green 1298/0, plants and smoke counts match the guide, shipped test sha 3e05688a, Decisions section present with file:line cites, no CEO cite.

## Notes
1. Law 12 (Chief Of Staff verify item 18): Decisions names no fallback or refusal for the size meta (stage.ts L114, String of map cols/rows can show "undefined×undefined") or the moreRow mapRef "" on the bundle() error path (stage.ts L206). The code equals the guide and the trial, so this is a documentation gap. QA accepted the drift. Open carry: the next guide that touches stage.ts (F4b) names a fallback or refuses for both.
2. UX ruled the double-Undo toast acceptable for F4a with a later polish step. Not blocking, no edit required.
3. The builder's local run restored the checkpoint fixture after s6c and reran s6d, s8c and s9c; nothing of that is in the diff. Not blocking, no edit required.
