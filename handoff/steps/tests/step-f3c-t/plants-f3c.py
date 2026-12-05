#!/usr/bin/env python3
"""F3c-T plants: 18. Each edit alone must make tests/tools/f3c-trial.test.ts fail. Run from the repo root on a clean F3c-T tree; it must print 18/18 caught and exit 0. Every file is restored after each plant. Each plant is a text edit whose old text appears once in its file."""
import subprocess, sys
P = [
 ("M1 multiply reaches the canvas as source-over", "src/runtime/canvas/canvas2d.ts", ': op === "multiply" ? "multiply" : "";', ': "";'),
 ("M2 the op is not reset after the draw", "src/runtime/canvas/canvas2d.ts", '} finally { if (mode !== "") ctx.globalCompositeOperation = "source-over"; }', "} finally { }"),
 ("S1 overlapping shadows stack instead of keeping the larger alpha", "tools/f3c-trial/sun.ts", "|| (out.data[i + 3] ?? 0) >= alpha8(c.a32)) continue;\n        out.data.set([...INK.shade, alpha8(c.a32)], i);", ") continue;\n        out.data.set([...INK.shade, Math.min(255, (out.data[i + 3] ?? 0) + alpha8(c.a32))], i);"),
 ("S2 shadow y points up", "tools/f3c-trial/sun.ts", "(y + 0.5 - c.y) / c.k)", "(c.y - y - 0.5) / c.k)"),
 ("S3 the row's k is ignored", "tools/f3c-trial/sun.ts", "(x + 0.5 - c.x) / c.k, ", "(x + 0.5 - c.x), "),
 ("S4 the polygon test is always outside", "tools/f3c-trial/sun.ts", "  return odd;\n", "  return false;\n"),
 ("S5 shaft core at 2/32", "tools/f3c-trial/sun.ts", "d < SHAFT.core ? A32.shaft[1]", "d < SHAFT.core ? A32.shaft[0]"),
 ("S6 shaft edge not dithered", "tools/f3c-trial/sun.ts", "d < SHAFT.edge && ((x ^ y) & 1) === 0 ?", "d < SHAFT.edge ?"),
 ("S7 two vignette rings", "tools/f3c-trial/sun.ts", "RINGS = [0.75, 0.85, 0.95] as const", "RINGS = [0.75, 0.95] as const"),
 ("S8 the grade is dropped from the screen layer", "tools/f3c-trial/sun.ts", "Math.round(255 * (1 - (A32.grade / 32) * (1 - (INK.grade[ch] ?? 0) / 255)) *", "Math.round(255 *"),
 ("S9 the sky band is two tiles tall", "tools/f3c-trial/sun.ts", "const out = blank(w, tile);", "const out = blank(w, tile * 2);"),
 ("S10 the sky band does not fade", "tools/f3c-trial/sun.ts", "if (t >= 16 - 2 * step) continue;", "if (t >= 16) continue;"),
 ("S11 the sky dither phase is ignored", "tools/f3c-trial/sun.ts", "const x = (i % w) + ox,", "const x = (i % w) + 0 * ox,"),
 ("W1 ninety-nine oaks", "tools/f3c-trial/world.ts", "OAKS = 100,", "OAKS = 99,"),
 ("W2 a missing k is 0, not 1", "tools/f3c-trial/world.ts", 'Number(rowOf(id)["k"]) : 1,', 'Number(rowOf(id)["k"]) : 0,'),
 ("T1 a 60 Hz drop at 16.7 ms", "tools/f3c-trial/table.ts", "hz60: 25 }", "hz60: 16.7 }"),
 ("B1 the PNGs are not copied", "tools/f3c-trial/build.ts", "  for (const name of readdirSync(join(root, ASSETS)).filter((n) => n.endsWith(\".png\"))) bag.set(`${ASSETS}/${name}`, readFileSync(join(root, ASSETS, name)));\n", ""),
 ("B2 maker code is let into the build", "tools/f3c-trial/build.ts", "BAD = /tools\\/maker|catalogue\\.json/;", "BAD = /catalogue\\.json/;"),
]
TESTS = ["tests/tools/f3c-trial.test.ts"]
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
