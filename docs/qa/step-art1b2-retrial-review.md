# QA review: ART1b2 re-trial on d8527913: OK TO SEND

Date: Sat 28 Nov 2026 (Europe/London). Base main d8527913 (tree 789b8977; the ART1b1 merge 241db875 plus docs/qa/step-art1b1-build-r2.md only).
- Patch step-art1b2-trial-r2.patch 48ea38ad applies with git am; tree 338f27bc (= EA's ba0ff979). Its +/- lines equal the frozen art1b2-trial.patch (3b6c6bd4) except that one bake.ts import line moves, which follows ChatA's ART1b1 import order.
- Counted 164 (limit 170), 8 files. Shipped test 457c0236 byte-identical to the kit; kit SHA256SUMS a078258a and guide 68cd1472 unchanged.
- green 1212/0; tools tsc only the 3 base errors; plants-art1b2 18/18, plants-art1b1 38/38, tree clean.
- bake: barrel-32 3cece1b7, barrel-48 9be6b109; pins ef216fc4 and d12bc662 in the shipped test, which passes in green; ref-art1b2.py prints all of these.
- No new `??` or catch in tools/. Paste c8f69f8c: base d8527913, ChatA before-text note. Floor 1212.
