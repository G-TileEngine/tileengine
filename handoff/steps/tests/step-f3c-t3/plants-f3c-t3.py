#!/usr/bin/env python3
"""F3c-T3 plants: 21. Each edit alone must make tests/tools/f3c-t3.test.ts, tests/tools/f3c-t2.test.ts or tests/tools/f3c-trial.test.ts fail. Run from the repo root on a clean F3c-T3 tree; it must print 21/21 caught and exit 0. Every file is restored after each plant. Each plant is a text edit whose old text appears once in its file."""
import subprocess, sys
B = "tools/f3c-trial/rebuild.ts"; T = "tools/f3c-trial/table.ts"; W = "tools/f3c-trial/world.ts"
P = [
 ("B1 the ellipse edge is outside", B, "** 2 + ey <= 1 : odd;", "** 2 + ey < 1 : odd;"),
 ("B2 a polygon edge that touches the row counts", B, "if ((yi > ly) === (yj > ly)) continue;", "if ((yi >= ly) === (yj > ly)) continue;"),
 ("B3 a pixel on a crossing counts as inside", B, "odd = lx < (cross[m] ?? CLEAR) ? !odd : odd;", "odd = lx <= (cross[m] ?? CLEAR) ? !odd : odd;"),
 ("B4 a smaller alpha overwrites a larger one", B, "if (!hit || (into[i + 3] ?? CLEAR) >= a) continue;", "if (!hit) continue;"),
 ("B5 the scratch is not cleared before a redraw", B, "    into.fill(CLEAR, y * pitch * 4, (y * pitch + w) * 4);\n", ""),
 ("B6 the scratch pitch is ignored", B, "const row = (y - y0) * pitch - x0;", "const row = (y - y0) * w - x0;"),
 ("B7 the shape box loses its last column", B, "Math.ceil(x1), Math.ceil(y1)];", "Math.floor(x1), Math.ceil(y1)];"),
 ("B8 the blue channel takes the green ink", B, "into[i + 2] = INK.shade[2];", "into[i + 2] = INK.shade[1];"),
 ("B9 rows are sampled at the pixel corner", B, "const ly = (y + 0.5 - c.y) / c.k;", "const ly = (y - c.y) / c.k;"),
 ("B10 the row's k is ignored across a row", B, "const lx = (x + 0.5 - c.x) / c.k;", "const lx = x + 0.5 - c.x;"),
 ("B11 the polygon is not closed", B, "s[1][e === 0 ? s[1].length - 1 : e - 1]", "s[1][e === 0 ? 0 : e - 1]"),
 ("B12 an oversized redraw is drawn", B, "if (w > plate.width || h > plate.height) {", "if (false) {"),
 ("B13 the whole plate is handed over", B, "put(plate, w, h);", "put(plate, plate.width, plate.height);"),
 ("B14 a 16 px warm-up rect", B, "WARM_PX = 8;", "WARM_PX = 16;"),
 ("B15 every object is a kind", B, "objects.findIndex((p) => p.assetId === o.assetId) === i)", "objects.findIndex((p) => p.assetId === o.assetId) >= 0)"),
 ("B16 the warm-up rect starts left of the caster", B, "Math.floor((x0 + x1 - WARM_PX) / 2)", "Math.floor(x0 - WARM_PX)"),
 ("B17 the ellipse box uses ry for its width", B, "s[1] + (i === 0 ? -s[3] : s[3])", "s[1] + (i === 0 ? -s[4] : s[4])"),
 ("T1 the cold and warm line is missing", T, 'typeof v.coldMs === "number" && typeof v.warmMs === "number"', "false"),
 ("T2 the cold figure prints the warm one", T, "cold ${f1(m.coldMs)} ms", "cold ${f1(m.warmMs)} ms"),
 ("W1 a kind's foot y is its x", W, "{ ...kind, x: foot.x, y: foot.y }", "{ ...kind, x: foot.x, y: foot.x }"),
 ("W2 every kind reads the first asset's shapes", W, "[id, castAt(id, ORIGIN, A32.cast)]", "[id, castAt(Object.keys(metas)[0] ?? id, ORIGIN, A32.cast)]"),
]
TESTS = ["tests/tools/f3c-t3.test.ts", "tests/tools/f3c-t2.test.ts", "tests/tools/f3c-trial.test.ts"]
def run():
    return subprocess.run(["node", "--test", *TESTS], capture_output=True, text=True).returncode != 0
caught = 0
for name, path, old, new in P:
    src = open(path, "rb").read().decode("utf8")
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "wb").write(src.replace(old, new).encode("utf8"))
    try:
        hit = run()
    finally:
        open(path, "wb").write(src.encode("utf8"))
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
