#!/usr/bin/env python3
"""F3c-T2 plants: 18. Each edit alone must make tests/tools/f3c-t2.test.ts or tests/tools/f3c-trial.test.ts fail. Run from the repo root on a clean F3c-T2 tree; it must print 18/18 caught and exit 0. Every file is restored after each plant. Each plant is a text edit whose old text appears once in its file."""
import subprocess, sys
P = [
 ("D1 only the first touched chunk is rebuilt", "tools/f3c-trial/sun.ts", ".filter((d) => d[4] > 0 && d[5] > 0);", ".filter((d) => d[4] > 0 && d[5] > 0).slice(0, 1);"),
 ("D2 the chunk clip ignores the map edge", "tools/f3c-trial/sun.ts", "Math.min(r[2], x0 + chunkPx, mapPx)", "Math.min(r[2], x0 + chunkPx)"),
 ("D3 the caster box covers only its first shape", "tools/f3c-trial/sun.ts", "const bs = c.shapes.map((s) => box(c, s));", "const bs = c.shapes.slice(0, 1).map((s) => box(c, s));"),
 ("D4 the caster box is not padded", "tools/f3c-trial/sun.ts", "bs.map((b) => b[0])) - 1, Math.min(...bs.map((b) => b[1])) - 1, Math.max(...bs.map((b) => b[2])) + 1, Math.max(...bs.map((b) => b[3])) + 1", "bs.map((b) => b[0])), Math.min(...bs.map((b) => b[1])), Math.max(...bs.map((b) => b[2])), Math.max(...bs.map((b) => b[3]))"),
 ("D5 an empty caster still dirties a pixel", "tools/f3c-trial/sun.ts", "if (bs.length === 0) return [0, 0, 0, 0];", "if (bs.length === 0) return [0, 0, 1, 1];"),
 ("D6 overlap ignores the x axis", "tools/f3c-trial/sun.ts", "a[2] > b[0] && a[0] < b[2] &&", "true &&"),
 ("D7 no caster is treated as meeting the rect", "tools/f3c-trial/sun.ts", "export const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));", "export const meets = (c: Caster, r: Rect): boolean => false;"),
 ("D8 overlap ignores the y axis", "tools/f3c-trial/sun.ts", "a[3] > b[1] && a[1] < b[3]", "true"),
 ("E1 a 599-frame floor", "tools/f3c-trial/table.ts", "FLOOR = 600,", "FLOOR = 599,"),
 ("E2 a 60 s cap", "tools/f3c-trial/table.ts", "CAP_MS = 30_000;", "CAP_MS = 60_000;"),
 ("E3 the cap is hit only past 30 s", "tools/f3c-trial/table.ts", 'if (elMs >= capMs) return "capped";', 'if (elMs > capMs) return "capped";'),
 ("E4 place ends before all ten are placed", "tools/f3c-trial/table.ts", "frames >= floor && ready ?", "frames >= floor ?"),
 ("E5 the frame floor is ignored", "tools/f3c-trial/table.ts", "elMs >= minMs && frames >= floor &&", "elMs >= minMs &&"),
 ("E6 the pan stops at the end instead of ping-ponging", "tools/f3c-trial/table.ts", "((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));", "Math.min(1, elMs / panMs);"),
 ("E7 A is in the default plan", "tools/f3c-trial/table.ts", '(param ?? "0C")', '(param ?? "0AC")'),
 ("E8 the panel interval is read from the first row, not 0 still", "tools/f3c-trial/table.ts", '(rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])', "rows[0]"),
 ("E9 dropped is a gap over 2 panel intervals", "tools/f3c-trial/table.ts", "panel: 1.5,", "panel: 2,"),
 ("E10 the 30 s cap flag is missing", "tools/f3c-trial/table.ts", "r.capped && s.n < FLOOR ?", "false ?"),
]

TESTS = ["tests/tools/f3c-t2.test.ts", "tests/tools/f3c-trial.test.ts"]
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
