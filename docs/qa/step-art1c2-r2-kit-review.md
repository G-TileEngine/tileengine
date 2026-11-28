# QA review: step ART1c2 oak and fence, r2 kit (re-trial on the ART1c1 merge)

Verdict: **OK TO SEND.** QA & Build Guard, 2026-11-28 20:05 London. This replaces the voided r1 basis (ART1c1 trial b510333b + 8d8335ef; docs/qa/step-art1c1-review.md, ART1c2 consequence).

- Base: main c8911db47178a1c01a0ab8952d8dd19ee255f7f5, which is the ART1c1 merge a47dcb18 plus docs/qa/step-art1c1-review.md.
- I applied art1c2-trial.patch (c078fdcd) myself with git am on c8911db4. The tree is 8eca5603f319460b5c3593e6f539425b634b4eeb, which equals the EA trial 2a616334. The working tree is clean after the run.
- Clean worktree: `npm ci && npm run green` exits 0 with 1223 tests, 1223 pass and 0 fail (floor 1223). tools tsc shows only the 3 base errors.
- Plants: art1c2 24/24, art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25.
- `grep -rn '??' tools/art-bake` finds the same 8 allowed lines. The recipes have no Math.random or Date.
- 9 files, 242 counted lines (limit 252). The shipped test is 0fc48fba. stamps.ts is 125 lines, as guide item 2 says.
- ChatA's ART1c1 code is untouched apart from the planned additions: linspace (blocks.ts), area (sprite.ts), NATURE {oak, bush, fence} (bake.ts), and the RECIPES-keys line in the ART1c1 test.
- Kit folder: 13 files, byte-equal to main. SHA256SUMS 8ee4a497 passes `-c`. The top SHA256SUMS 24169a8b passes.
- Guide r2 6c842c1c (155 lines) differs from r1 (on main) only in the revision line, the base, the kit line, stamps "of 125", and the counts 242/252 and blocks 4/5. The plant anchors are unchanged and land on the trial.
- Paste 6791fd09: the base c8911db4 and tree 709eb540 are correct, and the floor is 1223 and caps 252. It has the token placeholder only, and the branch is step/step-art1c2-oak-fence-r1-chatA. PUSH-LIST 62f7788a: the guide is the only push.

## Carry (nit, not blocking)

1. linspace(start, stop, 1) returns [stop], where numpy returns [start]. Only num = 9 is used, so it doesn't matter today. Guard it or match numpy when linspace gains a second caller.

## Handback expectation

The expected product equals trial tree 8eca5603 on c8911db4 if ChatA writes the same code. Any other layout gets judged on behaviour, as in ART1c1. The floor is 1223, no pin.
