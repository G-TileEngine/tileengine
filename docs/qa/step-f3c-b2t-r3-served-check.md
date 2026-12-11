# QA served check: f3c-b from dba8c1ae

Verdict: **PASS**. The live page is the reviewed build.

- CEO's typed OK in QA's chat, 2026-12-11 10:49 London: "OK publish dba8c1ae to gh-pages f3c-b."
- gh-pages commit b040619d, parent 2f9661b3. 0 paths changed outside f3c-b/.
- A QA rebuild of dba8c1ae (`node tools/f3c-b-trial/build.ts`) matches the gh-pages f3c-b/ tree byte for byte (diff -r clean). trial.json names dba8c1ae.
- Live: all 145 files fetched from https://g-tileengine.github.io/tileengine/f3c-b/ match the gh-pages tree by sha256 (0 differ).
- Served bytes run headless at 390×844 dpr 3 (SwiftShader proxy): plain and ?look=off, 8 of 8 rows PASS. Each row ≥ 600 frames, with no context loss and 0 errors. GL vs the JS reference was 0 px off by more than 2, worst 0. GL setup at boot was 6.1 ms in this run, under the 8 ms backstop. CoS's decision on Open CEO question 1 accepts this.

Next: the CEO's phone rows (plain, ?cap=60, ?cell=48, ?look=off on both phones). Each foot must show the GL check at 0 px off by more than 2. Read the composite column first. PR #149 merges after the phone rows; #150 merges after #149.
