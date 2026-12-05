# F3c-T phone tables: QA read (5 Dec 2026)

Source: six tables the CEO pasted in QA's chat from https://g-tileengine.github.io/tileengine/f3c-t/ (gh-pages 1148a9b3, build 7023f435). Red Magic 9 Pro: run, ?cap=60, ?soak=300. S21 Ultra: run, ?cap=60, ?soak=300.

Against plan § (i), method C:
- p50 vs baseline ≤ +2 ms: PASS on all runs (worst +1.6, Red Magic still).
- p95 vs baseline ≤ +4 ms: PASS (worst +2.2).
- C p95 ≤ 8.3 ms: PASS (Red Magic 4.9–6.0, S21 2.6–3.5).
- Dropped ≤ 1% (60 Hz column): PASS (worst 2 of 299; soaks 3 of 18114 and 4 of 18003).
- Extra memory ≤ 8 MiB: PASS (layerMB 6.7 Red Magic, 6.9 S21; heapMB flat 9.5 through both soaks).
- 5-minute soak, no context loss: PASS on both phones.
- Chunk rebuild ≤ 16 ms: FAIL on every run (Red Magic 19.9 / 53.0 / 26.7, S21 19.6 / 20.1 / 21.6). It matches C place p99/max of 12–22 / 20–54 ms.
- ≥ 600 frames per condition: NOT MET for pan (361–363) and place (299–303) on any variant, baseline included. Method gap in the trial's pan and place lengths, not a C result.

Method A: out (p50 71–147 ms).

Notes, not blocking: the dropped@120Hz column counts nearly every gap as dropped even on baseline, so it is not usable as printed. Both soaks ran C still at about 60 fps (about 18000 frames in 300 s) with low work time, likely the phones lowering refresh rate. The C still max of 66 ms (Red Magic) and 126–141 ms (S21) is a single frame on every run, which fits the first build. Android Memory screens are whole-Chrome averages and gave no usable graphics-memory figure; the page's own layerMB stands in.

QA verdict on method C: passes all limits except chunk rebuild. The ruling is the CEO's (plan L121), along with F3c-a/b before F4b.
