# QA served-build check: step F3c-T3 (gh-pages f3c-t3/)

Verdict: PASS.

## The gh-pages commit
- gh-pages is at 31ffbdf68fd6a7b8fa61450f69192280e2060558. Its parent is 695a40a74bfd7e8326b2c422497cfe2c74c5eb81, and the author is noreply.
- 150 files changed, all of them under f3c-t3/. The f3c-t2/ tree is still 83a07782, unchanged.

## What the site serves
- The served build.json names commit a3dc95e99daafda25071936f8293d27b5343be12, the PR #145 merge.
- I fetched all 150 served files (140 text files and 10 PNGs) and compared their sha256 with the gh-pages blobs. They are byte-equal.
- The first pass had one transient mismatch, on tools/play-stage/fx.js, from the CDN. Three re-fetches with cache-busting all matched blob 7d3bf466. Not blocking.

## Loading the served page
- Headless Chrome at 390×844, dpr 3, with `?fast=1`.
- The page titles itself F3c-T3 and prints the table with the cold and warm rebuild line: cold 0.3 ms, worst warm 0.2 ms, chunkRebuildMs 0.3.
- C layerMB 6.8. No context loss, and no page errors.
- These proxy numbers don't count. The four phone runs decide (Ruling 10).
