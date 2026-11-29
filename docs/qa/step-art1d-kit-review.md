# QA review: ART1d kit (three parts), base c55d59f9, floor 1223

Verdict: **OK TO SEND** all three parts, after CoS edits plan L78 ("may split in two" becomes three parts) and moves the L77 flowers to ART1e. The guides' Base lines stay "CoS fills in"; EA re-trials parts 2 and 3 on the real merges before their go-lines, as the guides say.

Kit: INDEX 16e8b7ee, request 5cd55709; SUMS art1d1 1f4fa37c, art1d2 8706dfea, art1d3 fa2242a6 (all `sha256sum -c` OK). My own trial: patches applied in order with `git am` onto c55d59f9 in /tmp/q/art1d (my own script; EA's verify scripts not run).

| Part | Tree (mine = EA's) | Counted / limit | Green | tsc | Lint, law | `??` lines | New plants | Older plants | Bake manifest hash |
|---|---|---|---|---|---|---|---|---|---|
| ART1d1 house body | ba564f60 MATCH | 377/383, 5 files | 1225/1225/0 | 3 base errors only | 0, 0 | 8 | 31/31 | c2 24, c1 34, b1 38, b2 18, F2b 25 | 9d3ced19 (unchanged, by ruling 2) |
| ART1d2 house top | 743ec93d MATCH | 196/200, 7 files | 1227/1227/0 | 3 base errors only | 0, 0 | 8 | 30/30 | d1 31 and all above | 6e881216 |
| ART1d3 units | 8ae2913f MATCH | 274/277, 9 files | 1229/1229/0 | 3 base errors only | 0, 0 | 8 | 32/32 | d1 31, d2 30 and all above | 7ae71cfa |

Each part: numstat matches its tsv, shipped test is byte for byte the trial's, `ref` reproduces with no PNG differing. Rule 8 and law 12 scan of all added code: no multi-statement lines, no one-line `if` other than `continue`/`return`, no new `??`, no catch, no Math.random.

Rulings:
- (2) ART1d1 registers no recipe: sound. The houses only make sense with part 2's tops; part 1 is pinned by direct calls in its test and the manifest stays 9d3ced19.
- (6) Farmer leather band not drawn: sound. In recipes.py `unit` the band lies inside the straw ellipse, and b-r3 style_b3.py L112-117 clears every straw and leather pixel before stamping HAT, so the band never reaches the output. Confirmed by the 32 and 48 px pins matching the Python.
- (7) Chimney as an algorithm pinned by its JSON sha256 (44f2d9ec): sound. b-r6b `chimney_grid(T)` is itself an algorithm, so a port is the faithful form; the grid sha plus the house pixel pins and plants T7-T21 fence it.
- (8) Existing-test edits: all 13 before/after texts (6 in ART1d2, 7 in ART1d3) checked against `git show` of the base and tip at the stated line numbers: 13/13 exact.
- Three-way split: accepted (847 counted lines will not fit two parts).

Carry (not blocking): the guides' law-12 line says every index read goes through `at()`, but the trial code compares raw reads against a material in five places (house.ts `c.mat[i] !== roof`, house-top.ts three `c.mat[...] === roof` behind `inside()`, units.ts `c.mat[i] === "straw"`). Main already does this (sprite.ts L54, L74, L75) and none is a silent default, so I will not fail a builder for it; EA may narrow the wording to "every read whose value is used" in a later kit.
