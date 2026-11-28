# QA review: step ART1b2 barrel and shadows r1 (PR #121): OK TO MERGE

Date: Sat 28 Nov 2026 (Europe/London). Guide 68cd1472; paste c8f69f8c. Base d8527913. Code head 47ec3c79 (tree f68c6caf). Tip e0c1224a (tree 6e12a2be; adds only handback/step-art1b2-barrel-shadows/r1/). Both commits G-TileEngine noreply.

- Expected merge tree onto main 7731d8c2: f70d71e59f0019cd7ef72646faceedd0755b013f (git merge-tree --write-tree, clean). Postmerge floor 1212.
- 8 files, counted 164 (limit 170). Shipped test 457c0236 byte-identical; kit SHA256SUMS -c OK.
- QA rerun at 47ec3c79: green 1212/0 exit 0; tools tsc only the 3 base errors; plants-art1b2 18/18, plants-art1b1 38/38, tree clean.
- bake 32 48: crate 99ef690d/97047142, barrel 3cece1b7/9be6b109, rock dbeb8b41/fa49fcaa, lantern bb33ae60/643c5c02; manifest [32,48] ef216fc4, default [32] d12bc662. All equal the pins.
- Rewrite vs the re-trial tree 338f27bc (4 files, 16+/16-, layout only): accepted under guide L99, because the pins and plants hold.
- Law 12: no new `??`, catch or fallback in tools/. Rule 8: barrel.ts braceless forms are only `if (...) continue;` and `if (...) return <one expression>;` (L11, L46). No chained headers.
- Nit (no fix): the HANDBACK Size prose says every file is on its cap; barrel, crate and bake are under. The table is right.
