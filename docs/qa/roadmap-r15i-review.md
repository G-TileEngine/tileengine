# QA review: roadmap r15i and overhaul plan r7 (docs only, on 9b9c8ce4)

Verdict: **FIX, then OK TO PUSH.** The fixes are six wrong plan line cites in roadmap.md (b9f70f55). The plan file (6adc1793) is fine as is.

Checked:
- **Merges.** Every PR, merge sha and test count added to the roadmap matches the merge commit's subject and the rebuild README on 9b9c8ce4. That covers PRs #78, #107, #108, #110, #112–#118, #120 and #121, with counts from 1165 to 1212.
- **Plan r7.** It changes only L1 (the r7 note), L87 (the order with ART1c→ART1d→ART1e between F2b and ART2) and L89 (ruled). No lines are added, so the plan's other line numbers don't move.
- **CEO ruling.** The ruling is written as "the CEO typed "Yes" (via CoS)" at 17:32. I can't see the CoS chat; the docs credit the ruling to CoS's relay, which is the right form.
- **Other cites.** These hold: plan L73, L74, L77, L78, L79, L81, L87, L88, L89; the F2b guide L294, floor 1216; `ai-helper-rule.md` pushed beb75644.

Fixes (roadmap.md):
1. L95: "Cozy 12+ waits for F6 (plan L111)". Plan L111 is the "## (f) CEO decisions" header. The cozy rule is at **L109**.
2. L116: the ART2 row cites plan L82. ART2 is at **L80**. (L82 is F3b.)
3. L118: the F3b row cites L83. F3b is at **L82**.
4. L119: the F4 row cites L84. F4 is at **L83**.
5. L120: the F5 row cites L85. F5 is at **L84**.
6. L121: the F6 row cites L86, which is a blank line. F6 is at **L85**.

Left alone on purpose, and I agree with each:
- **The F2b guide's L10 order quote.** The guide is a frozen kit file and quotes the plan as it was on its base.
- **Plan L433.** It is the EA's dated history note.
- **The root README.** It has no step order to update.

Non-blocker: ART1c–ART1e are marked PROPOSED while their place in the order is ruled. That fits the roadmap's convention for steps with no kit yet. If you want, the status cell could read "PROPOSED (placement ruled 28 Nov)".
