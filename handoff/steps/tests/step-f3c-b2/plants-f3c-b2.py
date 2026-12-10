#!/usr/bin/env python3
"""F3c-b2 plants. Each edit alone must make tests/runtime/render/sun-driver.test.ts, sun.test.ts or sun-gate.test.ts fail. Run from the repo root on a clean F3c-b2 tree;
it must print N/N caught and exit 0. Every file is restored after each plant. F3c-b1's 35 plants (grade constants, chain, mask, rounding, sky band) stay in step-f3c-b1/plants-f3c-b1.py.
D = the driver wiring, U = UX addendum (2) (the HUD drawn ungraded), C = r2 QA must-fix 1 (the LOOK_BYTES_MAX budget), P = r2 QA must-fix 1 (the packed tables),
S = r2 QA must-fix 2 (builds sliced by FIT_BUILD_SLICE_MS), K = r1 QA must-fix 3 (the unchanged-frame skip), M = QA's F3c-b1 note (one reused, bounded Set for the mask, not a Set per call)."""
import subprocess, sys
S = "src/runtime/render/sun.ts"; D = "src/runtime/host/raf-driver.ts"
P = [
 ("D1 tables are never kept, so they rebuild every drawn frame", D, "      fits.set(key, tables);\n", ""),
 ("D2 tables ignore a tile size change", D, "key = `${w}x${h}@${scene.tileW}x${scene.tileH}`;", "key = `${w}x${h}`;"),
 ("D3 the sun default is on", D, "export const SUN_DEFAULT = false;", "export const SUN_DEFAULT = true;"),
 ("U1 the HUD is graded (HUD_BAND names no band, so the ui band stays in the world list)", D, 'export const HUD_BAND = "ui";', 'export const HUD_BAND = "hud";'),
 ("U2 the HUD is not drawn after the look", D, "      present(hudPen, fit1, hud, clear);\n", ""),
 ("C1 the budget is ignored (nothing is ever evicted)", D, "while (total() > LOOK_BYTES_MAX && old.length > 0)", "while (false && old.length > 0)"),
 ("C2 the most recently used fit leaves first", D, "fits.delete(old.shift() ?? keep)", "fits.delete(old.pop() ?? keep)"),
 ("C3 LOOK_BYTES_MAX 8 MiB -> 9 MiB", D, "export const LOOK_BYTES_MAX = 8 * 2 ** 20;", "export const LOOK_BYTES_MAX = 9 * 2 ** 20;"),
 ("C4 the art view's buffers are not counted", D, "fitTo(key, w * h * VIEW_B);", "fitTo(key, 0);"),
 ("P1 the packed vignette's low bits are shifted wrong", S, "((vig * QUANT) % LOW) * FIELD", "((vig * QUANT) % LOW) * LOW"),
 ("P2 the packed flags are read one bit off", S, "b >>> (BITS + UP), top);", "b >>> (BITS + UP + 1), top);"),
 ("P3 SUN_PACK_B 8 -> 33 (the r1 tables' bytes)", S, "export const SUN_PACK_B = 8;", "export const SUN_PACK_B = 33;"),
 ("S1 builds are not sliced (a whole build in one frame)", D, "() => now() - t0 >= FIT_BUILD_SLICE_MS", "() => false"),
 ("S2 a build counts before it is complete", D, "sunStats.builds += tables === undefined ? 0 : 1;", "sunStats.builds += 1;"),
 ("S3 on a zoom nothing holds (the frame draws ungraded while the new fit builds)", D, "    } else if (shown === `${fit.devW}x${fit.devH}`) {", "    } else if (false) {"),
 ("S4 a build in progress restarts every frame", D, "pending?.key === key ? pending :", "false ? pending :"),
 ("S5 FIT_BUILD_SLICE_MS 4 -> 8", D, "export const FIT_BUILD_SLICE_MS = 4;", "export const FIT_BUILD_SLICE_MS = 8;"),
 ("K1 the skip is off (every drawn frame is read and graded)", D, "const same = tables !== undefined && sig === graded", "const same = false && sig === graded"),
 ("K2 the skip ignores a changed draw list", D, "|${JSON.stringify(list.cmds)}`;", "`;"),
 ("M1 the reused standing Set is not cleared, so the last frame's marks stay", S, "  stand.clear();\n", ""),
]
TESTS = ["tests/runtime/render/sun-driver.test.ts", "tests/runtime/render/sun.test.ts", "tests/runtime/render/sun-gate.test.ts"]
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
