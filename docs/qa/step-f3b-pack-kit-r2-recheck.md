# QA guide recheck: step-f3b-pack r2

Verdict: **OK TO SEND**.

- Root SHA256SUMS 3ca45147…a100fb: all OK. Guide e20582f6…cc96 (862 lines), paste 282bba74…e611, PUSH-LIST 15a26e46…4391 (names guide e20582f6), kit SHA256SUMS unchanged at 351a5483…3941e.
- The r1 to r2 guide diff (63df9a4d…41b4) is complete: a plain diff of r1 (84baea9a) against r2 shows the same 12 changed lines and nothing else.
- All five r1 edits are in: L5 lineage, the L23 Goal (five kinds on the map and in Test, cleric in the template and composite only), the L805 Law 12 names (line refs checked against retile.ts L21 to L23), the L860 separate generated-files stat, and L861 "via Chief Of Staff". EA's extra L26 fix ("docs-only commit 34e39997") is correct.
- gen/guide.tmpl carries the same edits. No stale r1 hashes remain in the paste, the PUSH-LIST or the guide.
- The trial patch (22ec2ed1) still applies on 34e39997 to tree 6506bd2a, so QA's r1 full run stands. No re-verify is needed.
- Carries are unchanged from the r1 review (D2 runtime, the F4b size-meta Law 12 item plus moreRow, and the art-drift finding).
