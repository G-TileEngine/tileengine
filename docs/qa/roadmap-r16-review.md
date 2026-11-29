# QA review: roadmap r16 / plan r9 (staged /workspace/share/roadmap-r16/), base main c55d59f9

Verdict: **NOT YET.** Three must-fixes, all wording. The re-check is a byte diff.

Mechanics: every SHA256SUMS.txt entry checks OK. The diff applies cleanly to a fresh c55d59f9 worktree, and the result is byte for byte the staged files: roadmap 796a31ff (357 lines), plan 8ae2af62 (523 lines). Numstat is roadmap +53/−19 and plan +68/−8. The DSK file is 421e050c (45 lines). The roadmap path is `docs/maker/roadmap.md`, the existing file. (The request said docs/rebuild/; the diff is right.)

Cites spot-checked at r16 line numbers. All of these are exact:
- project-format L58, L441–442, L899, L1012, L1020, L1021, L1457
- art-style L55, L78
- render-feature-audit L21, L47
- looks.ts L60, light.ts L80
- renderer-research L172, L188, L227(c)
- shadow-ydown L8
- health-2026-11-25 L106–L123
- plan L74, L80, L83, L84, L88, L96–L103, L145, L216, plus the § (d), (g)–(k), EA-5, EA-6 and EA-7 headings
- the cozy stealth design r9 (2d0cb3e7, 253 lines) at every line cited in rows 7, 13, 16, 17, 19, 20, 21, 24, 25, 28 and the stealth bullets

The DSK file's own line numbers refer to the earlier staged files (2d3d5d63 and 6344460b on 09739e9), and it says so, so they're fine as history.

## Must-fix
1. **Roadmap L3 header** says "r16 2026-11-29 (DRAFT, not pushed; … see `share/roadmap-r16/owner-checklist.md`)". On main that is false, and it points to a box-only path. Drop "DRAFT, not pushed" and the box path. Also, "all four owners backing the cached hybrid" overstates Modes: row F3c (L122) and plan § (i) both say Modes has *no objection*. Make L3 match: "EA, UX and DSK back the cached hybrid, Modes has no objection".
2. **Roadmap F3c row (L122)** describes method C with "grade, vignette and sky band in one screen-space layer". That is the EA's side of a question that is still open. Plan § (i) L216 says it is open between UX (cached, world-space) and the EA (screen space), and that F3c-T settles it. Add that note to the row, e.g. "(where the sky band lives is open between UX and the EA, plan § (i) L216; F3c-T settles it)". The rest of check 2 passes: the row reads "open decision, the CEO rules", and plan § (i) is headed "open decision". F4b's DSK row and CN read as open (L123), which is check 3's second item.
3. **Public exposure (check 5): yes, too much for public main.** These lines summarise the CEO's unannounced cozy design rule by rule, with line cites that let anyone rebuild it:
   - the MS-03 three-area house note (L89)
   - rows 13, 16, 17, 19, 20 and 21 (L135, L138, L139, L142–L144)
   - the stealth bullets L151–L152 and the "r16, cozy stealth design" paragraph (L156)
   - rows 24, 25 and 28 (L160, L161, L164)
   
   The cozy design includes the slime lure, the 30% enhance roll, perma-death quests, mood, chit-chat, endgame+ and day-by-day loading. The CEO moved JOINT-MAP and the GDD off the public tree (19 Nov), and Modes says the source must not go public without his SEND. So these rows need to be trimmed to stubs, e.g. "r16: CEO rulings for this row are in the cozy stealth design r9 (private; facts go into the guide)", or the CEO's own SEND for this content. Which one is the CEO's call, not mine.
   
   The engine rows are fine to publish: ART2, F3c, F4, F7, F8, F9, RE, 31b, rule 9, IDEAS and the private-sources table. The plan diff has no cozy content.

## Rule 9 (check 4)
CoS is right. In tileengine-private, fcf47d0 (27 Nov 04:12 GMT, "STEP-TEMPLATE placement card") is on origin/main. `from-public/handoff/STEP-TEMPLATE.md` there is sha256 81126cb8…, and its L24 is "## Where <step-id> sits (placement card)". The EA read the older copy 5d38af09…, which has "## Rulings" at L24. Roadmap L56 already says this correctly.

Carry (not this push): the public stub `handoff/STEP-TEMPLATE.md` on main still names 5d38af09 as the private copy's sha.

## F9 status
At c55d59f9 I confirm what the row says is fixed:
- D22: `effect_<ULID>` in save.ts L3/L35.
- `notPlaced` is in project-format.
- `writeBytes` aborts on a failed write.

I also confirm the two the row left for me:
- `linkPx`: board.ts L45 uses `Object.hasOwn`.
- "baseline 06c": gone from `tools/baseline/index.html` and readout.ts.

So the row can say these are fixed.
