# QA addendum: roadmap r15i push, root README.md (2026-11-28)

This adds to `roadmap-r15i-review.md` (71d15534). That doc said the root README was left alone. The README is now in this push at the CEO's ask (via CoS).

Reviewed: the draft README `/workspace/share/roadmap/README.md` sha256 4a5e2db6cfbb125a6d91fde968130f6e2a06e3f71bcccd576388d5acdf261779 (43 lines; main 45efb258, 38 lines), checked on main `9b9c8ce4`.

Checked and right: every link and path exists on `9b9c8ce4`. P1-8 is PR #74, merge `2af5c52`. P1-9 is PR #75, merge `78f82be`. ART1b2 is PR #121, merge `baf0a90a`, 1212 tests, rebuild README row 41. The F2b guide is on main with floor 1216. Plan L87 and L89 carry the order and the 28 Nov 17:32 placement. The no-APK-export ruling (CEO 2026-11-27 09:40 and 13:57 London, via CoS) is recorded at roadmap L253 and plan L108 and L118. `tools/apk/build.ts` takes `--web <out>`, `--apk` and `--game [<zip>]`.

FIX 1, README L33 wording: "internal dev/test path only" has no source. Step 11b's guide L1 says "a debug APK of an exported game, to sideload on the CEO's phones", and roadmap L252 says "game-only and sideloaded". Use that wording, so the line can't be read as part of the CEO quote.

FIX 2, README L33 drift: the bullet names the step 11b debug APK but gives only the P1-9 `--web` and `--apk` commands. Step 11b adds `node tools/apk/build.ts --game [<zip>]`. Name it, or say the 11b flow is in its guide.

Verdict: OK TO PUSH once L33 has both fixes and nothing else changes. No second QA round is needed. Send me the new README sha256 with the push sha.
