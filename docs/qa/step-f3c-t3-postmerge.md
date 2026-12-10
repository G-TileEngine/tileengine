# QA post-merge check: step F3c-T3 faster redraw (PR #145)

Verdict: PASS.

- Merge a3dc95e99daafda25071936f8293d27b5343be12 is the main tip. Its tree is 91eb6f0ca3d9029d2dfeb985364f2e4c07a81744, the expected tree.
- Parents are 78c13d3527717f0f56e54408dab5f45b6297deb4 and 7ea7b97118b60316d2c44d128e6a4a71c539e6d3 (the reviewed tip). Author and committer are noreply.
- The src/, tests/ and tools/ diff from merge-base to tip equals the diff from parent 1 to the merge.
- Merge compared with tip: the only difference is the one docs path from main (the QA review doc).
- Pins 5/5 unchanged. npm green exit 0, pass 1332, fail 0. Smoke: 0 failed.

Next gate: the f3c-t3/ gh-pages publish from a3dc95e9 needs the CEO's typed OK in the QA chat. Then come the served-build check and four phone runs: each phone plain and with `?cap=60`, under Ruling 10 (worst chunkRebuildMs ≤ 4 ms on both phones, cold included). F3c-a stays held until the phones pass.
