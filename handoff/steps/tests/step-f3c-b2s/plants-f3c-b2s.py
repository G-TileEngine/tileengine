#!/usr/bin/env python3
"""F3c-b2s r6 plants. Each edit alone must make tests/runtime/render/sun-driver.test.ts, sun.test.ts or sun-gate.test.ts fail. Run from the repo root on a clean F3c-b2s tree;
it must print N/N caught and exit 0. Every file is restored after each plant. F3c-b2's own plants stay in step-f3c-b2/plants-f3c-b2.py; the 13 whose anchors F3c-b2s rewrites are carried here, re-anchored, and so is F3c-b1's M5 (its per-px off-map line becomes the row fill) (the same mutation on the new code; names keep F3c-b2's letter and number with "b2").
G = r6 item 1 (setup: one GPU piece per undrawn frame, each GPU stage behind the last one's fence, the first full uploads and composite in setup), C = item 3 (a drawn frame never allocates; a view past the capacity regrows it once, to growPx, in undrawn frames),
Z = item 2 (the art canvas and mask buffer grow only, sized in undrawn frames, so a zoom step resizes nothing, look on or off), T = item 4 (the on-top mask's off-map fill a row at a time, exactly the per-px rule), Q = r6 smoke find (Test can redraw every frame unchanged, so a frame that reuses the last image may run one look stage)."""
import subprocess, sys
S = "src/runtime/render/sun.ts"; D = "src/runtime/host/raf-driver.ts"; G = "src/runtime/canvas/sun-gl.ts"
ON = "const on = !look.wait && look.fits(w, h);"; PREP = "return void (stats.rev += prep(fit, current) ? 1 : 0);"
P = [
 ("b2 D6 linkWaitFrames 30 -> 2", G, "linkWaitFrames: 30,", "linkWaitFrames: 2,"),
 ("b2 F1 a pass runs while setup is unfinished or the context is lost (no ungraded fallback)", D, ON, "const on = (look.fits(w, h), true);"),
 ("b2 F7 a restored context keeps the old setup (no stage re-run on the new context)", G, "= [null, 0, false, 0, null, null, 0, 0, null, null]", "= [null, stage, false, 0, null, null, 0, 0, null, null]"),
 ("b2 A3 the stage that ends setup asks for no graded frame", D, PREP, "return void (stats.rev += prep(fit, current) ? 0 : 0);"),
 ("b2 M1 the mask buffer is made again every frame", D, "top = top.length === w * h ? top : room.subarray(0, w * h);", "top = new Uint8Array(w * h);"),
 ("b2 M2 the mask is unbounded (four bytes per art px)", D, "room = new Uint8Array(artC.width * artC.height);", "room = new Uint8Array(artC.width * artC.height * 4);"),
 ("b2 R1 the GL buffers follow the view (remade whenever its size differs)", G, "const fits = (w: number, h: number): boolean => w <= cap.w && h <= cap.h;", "const fits = (w: number, h: number): boolean => w === cap.w && h === cap.h;"),
 ("b2 S1 two setup stages in one frame", G, "    stage += steps[stage]?.(gl, w, h, warm) === true && !dead ? 1 : 0;\n", "    stage += steps[stage]?.(gl, w, h, warm) === true && !dead ? 1 : 0;\n    stage += steps[stage]?.(gl, w, h, warm) === true && !dead ? 1 : 0;\n"),
 ("b2 S7 no settle after the warm-up (the first graded frame waits on the GPU)", G, "    (g) => gate(g),\n", "    () => true,\n"),
 ("b2 S3 no warm-up draw", G, "    (g) => gate(g) && (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), fenced(g)),", "    (g) => gate(g) && fenced(g),"),
 ("b2 S4 a setup stage runs in a frame that draws (Test's first frame, a pan or a building frame)", D, ON, "const on = look.ready({ artW: w - 1, artH: h - 1 }, { art: artC, top: room, back: artG }) && !look.wait;"),
 ("b2 V1 every setup frame redraws the board (r4's AGAIN, the frame the trial's floor blip rode on)", D, PREP, "return void (stats.rev += prep(fit, current) ? 1 : Number(look?.wait === true));"),
 ("b2 N1 the art canvas follows the view (resized on every zoom step)", D, "{ ...fit1, devW: Math.max(w, artC.width), devH: Math.max(h, artC.height) }", "fit1"),
 ("G1 the next GPU stage does not wait for the last one's fence", G, "fence === null || signalled(g) || (waited += 1) >= SUN_GL.linkWaitFrames ?", "true ?"),
 ("G2 the GL canvas and both textures made in one frame", G, "    (g, cw, ch) => gate(g) && (size(cw, ch), fenced(g)),", "    (g, cw, ch) => gate(g) && (size(cw, ch), make(g, 0, g.RGBA8), make(g, 1, g.R8), fenced(g)),"),
 ("G3 no first full uploads in setup (the first graded frame makes them)", G, "g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RED, g.UNSIGNED_BYTE, warm.top), fenced(g)),", "fenced(g)),"),
 ("G4 no first composite back in setup", G, "gate(g) && (warm.back.drawImage(canvas, 0, cap.h - WARM_PX, WARM_PX, WARM_PX, cap.w - WARM_PX, cap.h - WARM_PX, WARM_PX, WARM_PX), fenced(g)),", "gate(g) && fenced(g),"),
 ("G5 a GPU stage ends on no fence (the next one never waits)", G, "    (g) => gate(g) && (make(g, 1, g.R8), fenced(g)),", "    (g) => gate(g) && (make(g, 1, g.R8), (fence = null), true),"),
 ("C1 a regrow grows only to the view (one regrow per larger level)", G, "const k = cap.w === 0 ? 1 : Math.max(1, Math.sqrt(SUN_GL.growPx / (w * h)));", "const k = 1;"),
 ("C2 growPx 2^18 -> 2^20", G, "growPx: 2 ** 18 }", "growPx: 2 ** 20 }"),
 ("C3 a view past the art canvas is drawn (and resizes it) in that frame", D, "    if (art !== null && grow(fit.artW + 1, fit.artH + 1)) return;\n", ""),
 ("C4 a view that fits no longer is not remembered (the look never regrows)", G, "[want.w, want.h] = ok || dead ? [want.w, want.h] : [Math.max(want.w, w), Math.max(want.h, h)];", "[want.w, want.h] = [want.w, want.h];"),
 ("Z1 Test open 2's art canvas starts at 1 px (its first frame sizes it instead of drawing)", D, "  grow(1, 1);\n", ""),
 ("Z2 the art canvas and mask buffer are not sized in frames that draw nothing", D, "    return !grow(v.artW + 1, v.artH + 1) && stageOf(v);", "    return stageOf(v);"),
 ("Z3 each zoom step makes its own mask buffer", D, "top = top.length === w * h ? top : room.subarray(0, w * h);", "top = top.length === w * h ? top : new Uint8Array(w * h);"),
 ("Z4 a regrow leaves the mask view on the buffer it replaced (two kept, the upload reads the old one)", D, "    top = room.subarray(0, top.length);\n", ""),
 ("Q1 a frame reusing the last image runs no look stage (a page that redraws every frame never sets up)", D, "    if (same && quiet(fit, scene)) {\n      stats.rev += 1;\n    }\n", ""),
 ("b1 M5 the off-map edge takes shafts (F3c-b1's M5, re-anchored on the row fill)", S, "out.fill(1, y * w, y * w + w);", "out.fill(0, y * w, y * w + w);"),
 ("T1 the row fill's left map edge rounds down (a px half off the map counted on it)", S, "Math.max(0, Math.ceil(mx0))", "Math.max(0, Math.floor(mx0))"),
 ("T2 rows above or below the map are cleared too", S, "inMap ? y * w + Math.max(0, Math.min(w, Math.ceil(mx1))) : y * w", "y * w + Math.max(0, Math.min(w, Math.ceil(mx1)))"),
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
