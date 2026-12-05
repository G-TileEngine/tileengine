# QA kit recheck: F3c-T (sunny trial), r2

Verdict: **OK TO SEND.**

Base main 9de0b03b, branch step/step-f3c-t-r1-chatA. Hashes match CoS's list (guide 8325a612…3ef9, 513 lines; paste 2e107bcd…; PUSH-LIST 249a0281…; VERIFY 541ab6ef…; root SHA256SUMS c2982a8f…, all lines OK; patch 63c3f317…; diff ea9d930e…).

- The r1 must-fix is in. page.ts has `MS.place` 5_000. Ruling 5, the Decisions Run line and the open-points paragraph now say place 5 s, and the cap=60 drift is accepted as worded. "3.5" is gone from the guide, paste, template, PUSH-LIST and VERIFY. The new Decisions sentence names every `??` default in the four trial files.
- The patch onto 9de0b03b with `git am` reproduces tree bd2272ab. Only page.ts changed (blob 04ca0752). Size is still 392/400.
- QA reruns: f3c-trial test 7/7, plants 18/18, kit smoke at 390 and 360 SMOKE PASS (the place rows now draw about as many frames as pan or more, as intended). Green, tsc and Rule 8 were not rerun: only one number changed from the r1 tree, where QA got 1311/0, the 3 base errors and 0 findings.
- Note (not blocking, no edit required): the open-points sentence now says 600 "holds on a 120 Hz phone for still and pan, and all three conditions reach it at 120 Hz". It is redundant but not false.
