# QA addendum: PR #143 (F3c-a r1) refreshed onto main after F3c-T3

Verdict: OK TO MERGE PR #143 onto main f1515c862880ef09b7c77983e485b8fc6660912b.

## The refreshed tip
- New tip 5712037346a465d78c4eeb7e7b6f2d7fc7f346d7, tree 514caea60580118b3cc83513d8c18ff2a7b4f2f0.
- It is one noreply merge commit. Parents: dec0ad391dc7b46e6af9bd8d3b098f5c6f92fdaf, the tip QA reviewed in step-f3c-a-handback-r1-review.md, and main f1515c86.
- The only conflict resolution is tests/FLOOR. The tip differs from the plain auto-merge of its parents by that one file, which reads 1339 (main's 1332 plus F3c-a's 7). Correct under Ruling 9.
- Main is an ancestor of the tip. `git merge-tree --write-tree f1515c86 5712037` gives 514caea6, which equals the tip tree.
- F3c-a's paths overlap the T3 paths only at tests/FLOOR. F3c-a does change src/runtime/scene/world-scene.ts, which the T3 trial page imports, so the T3 checks were rerun on the merged tree (below).

## QA reruns on 5712037
- `npm run green`: exit 0. Pass 1339, fail 0. check:floor OK (pass 1339, floor 1339). check:diff findings 0 (base f1515c86). typecheck, lint, deps, check:state and check:law are all clean.
- plants-f3c-a: 38/38. plants-f3c-t3: 21/21.
- T3 kit smoke: SMOKE PASS at 390 and 360 (C rebuild 0.4 ms on desktop, a proxy only).
- The 25 smokes: all 25 pass.

## Correction to step-f3c-t3-phone-tables.md
That doc's addendum dates the CEO's acceptance to 03:23 London. 03:23 was a question-card click. The typed confirmation that counts came at 03:30 London: "Accept T3 under the new Ruling 10 wording and merge F3c-a". The F3c-T3 record on main notes the typed time.
