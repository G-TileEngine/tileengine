#!/usr/bin/env python3
"""F3c-b2s r7 plants. Each edit alone must make tests/runtime/render/sun-driver.test.ts, sun.test.ts or sun-gate.test.ts fail. Run from the repo root on a clean F3c-b2s tree;
it must print N/N caught and exit 0. Every file is restored after each plant. F3c-b2's own plants stay in step-f3c-b2/plants-f3c-b2.py; the 13 whose anchors F3c-b2s rewrites are carried here, re-anchored, and so is F3c-b1's M5 (its per-px off-map line becomes the row fill) (the same mutation on the new code; names keep F3c-b2's letter and number with "b2").
G = r6 item 1 (setup: one GPU piece per undrawn frame, each GPU stage behind the last one's fence, the first full uploads and composite in setup), C = item 3 (a drawn frame never allocates; a view past the capacity regrows it once, to growPx, in undrawn frames),
Z = item 2 (the art canvas and mask buffer grow only, sized in undrawn frames, so a zoom step resizes nothing, look on or off), T = item 4 (the on-top mask's off-map fill a row at a time, exactly the per-px rule), Q = r6 smoke find (Test can redraw every frame unchanged, so a frame that reuses the last image may run one look stage),
P = r7 (the GL pane is the board's surface: no GL to 2D copy, the board a hole over it only once graded, redrawn only when it changes, the pane sized with its context and shown by setup); F = r7 F3 (the warm-up runs the sun pass and the full-view draw, so the first graded frame runs nothing cold)."""
import os, subprocess, sys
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
 ("b2 S3 no warm-up draw", G, "g.viewport(0, 0, cw, ch), g.drawArrays(g.TRIANGLES, 0, 3), fenced(g))", "fenced(g))"),
 ("F1 the warm-up runs no sun pass (the first graded frame runs it cold, r6's 8.1 ms on the S21)", G, "(warm.prime(), g.viewport(0, 0, cw, ch)", "(g.viewport(0, 0, cw, ch)"),
 ("F2 the warm-up draws 1 px (r6: the first full-view draw lands in the first graded frame)", G, "(warm.prime(), g.viewport(0, 0, cw, ch)", "(warm.prime(), g.viewport(0, 0, 1, 1)"),
 ("b2 S4 a setup stage runs in a frame that draws (Test's first frame, a pan or a building frame)", D, ON, "const on = look.ready({ artW: w - 1, artH: h - 1 }, { art: artC, top: room, show: () => undefined }) && !look.wait;"),
 ("b2 V1 every setup frame redraws the board (r4's AGAIN, the frame the trial's floor blip rode on)", D, PREP, "return void (stats.rev += prep(fit, current) ? 1 : Number(look?.wait === true));"),
 ("b2 N1 the art canvas follows the view (resized on every zoom step)", D, "{ ...fit1, devW: Math.max(w, artC.width), devH: Math.max(h, artC.height) }", "fit1"),
 ("G1 the next GPU stage does not wait for the last one's fence", G, "fence === null || signalled(g) || (waited += 1) >= SUN_GL.linkWaitFrames ?", "true ?"),
 ("G2 the GL canvas and both textures made in one frame", G, "    (g, cw, ch) => gate(g) && (fits(cw, ch) || !size(cw, ch) || fenced(g)),", "    (g, cw, ch) => gate(g) && (size(cw, ch), make(g, 0, g.RGBA8), make(g, 1, g.R8), fenced(g)),"),
 ("G3 no first full uploads in setup (the first graded frame makes them)", G, "g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RED, g.UNSIGNED_BYTE, warm.top), fenced(g)),", "fenced(g)),"),
 ("G5 a GPU stage ends on no fence (the next one never waits)", G, "    (g) => gate(g) && (make(g, 1, g.R8), fenced(g)),", "    (g) => gate(g) && (make(g, 1, g.R8), (fence = null), true),"),
 ("C1 a regrow grows only to the view (one regrow per larger level)", G, "const k = cap.w === 0 ? 1 : Math.max(1, Math.sqrt(SUN_GL.growPx / (w * h)));", "const k = 1;"),
 ("C2 growPx 2^18 -> 2^20", G, "growPx: 2 ** 18 }", "growPx: 2 ** 20 }"),
 ("C3 a view past the art canvas is drawn (and resizes it) in that frame", D, "    if (art !== null && grow(fit.artW + 1, fit.artH + 1)) return;\n", ""),
 ("C4 a view that fits no longer is not remembered (the look never regrows)", G, "[want.w, want.h] = ok || dead ? [want.w, want.h] : [Math.max(want.w, w), Math.max(want.h, h)];", "[want.w, want.h] = [want.w, want.h];"),
 ("Z1 Test open 2's art canvas starts at 1 px (its first frame sizes it instead of drawing)", D, "  grow(1, 1);\n", ""),
 ("Z2 the art canvas and mask buffer are not sized in frames that draw nothing", D, "(!grow(v.artW + 1, v.artH + 1) && stageOf(v))", "stageOf(v)"),
 ("Z3 each zoom step makes its own mask buffer", D, "top = top.length === w * h ? top : room.subarray(0, w * h);", "top = top.length === w * h ? top : new Uint8Array(w * h);"),
 ("Z4 a regrow leaves the mask view on the buffer it replaced (two kept, the upload reads the old one)", D, "    top = room.subarray(0, top.length);\n", ""),
 ("Q1 a frame reusing the last image runs no look stage (a page that redraws every frame never sets up)", D, "    if (same && quiet(fit, scene)) {\n      stats.rev += 1;\n    }\n", ""),
 ("P1 a graded frame draws the pane onto the board (a GL to 2D copy)", D, "    boardKey = key;\n", "    boardKey = key;\n    main.drawImage(pane as object, 0, 0, 1, 1, 0, 0, 1, 1);\n"),
 ("P2 a reused frame redraws the board", D, "    if (key === boardKey) return list.dueMs;\n", ""),
 ("P3 the plain picture leaves the pane shown", D, "      put(\"hidden\", tf);\n      boardKey = PLAIN;", "      put(\"visible\", tf);\n      boardKey = PLAIN;"),
 ("P4 the board opens no hole over the view (the graded pane stays under the plain board)", D, "    main.clearRect?.(0, 0, fit.devW, fit.devH);\n", ""),
 ("P10 the board over the pane redraws on every scale step with no HUD band (r7's zoom-step extra)", D, "const key = hud.cmds.length === 0 ? \"\" : `", "const key = `"),
 ("P5 the pane placed with its top-left on the view (its graded rows sit at its bottom)", D, "snap(oy - (look.cap.h - h) * fit.s)", "snap(oy)"),
 ("P11 the pane's translate is not rounded in device px (r7b, QA R3)", D, "const snap = (v: number): number => Math.round((v / k) * dpr) / dpr;", "const snap = (v: number): number => v / k;"),
 ("P6 a lost context under a shown look asks for no draw (the hole stays open)", D, "(shown && look !== null && !look.fits(look.cap.w, look.cap.h)) || ", ""),
 ("P7 the pane is opaque (alpha false: black around its view)", G, "attrs: { alpha: true,", "attrs: { alpha: false,"),
 ("P8 the pane is sized in its own setup frame (a realloc after the context, r6's size frame)", G, "    if (gl === null && cap.w === 0) {\n      size(w, h);\n    }\n", ""),
 ("P9 setup never shows the pane (its first composite lands in the first graded frame)", G, "(clear(g), warm.show(), fenced(g))", "(clear(g), fenced(g))"),
 ("b1 M5 the off-map edge takes shafts (F3c-b1's M5, re-anchored on the row fill)", S, "out.fill(1, y * w, y * w + w);", "out.fill(0, y * w, y * w + w);"),
 ("T1 the row fill's left map edge rounds down (a px half off the map counted on it)", S, "Math.max(0, Math.ceil(mx0))", "Math.max(0, Math.floor(mx0))"),
 ("T2 rows above or below the map are cleared too", S, "inMap ? y * w + Math.max(0, Math.min(w, Math.ceil(mx1))) : y * w", "y * w + Math.max(0, Math.min(w, Math.ceil(mx1)))"),
]
# r7b: plants only the kit smoke's on-screen checks catch (run with SMOKE_ONLY=onscreen, or playscreen for R4; needs PLAYWRIGHT_CORE and CHROME). R1: Back to maker leaves the clip box up, or Test's next open never shows it again; R3: the translate rounded in CSS px, not device px (the pane lands off the pan's place).
PG = "tools/play-stage/page.ts"; IDX = "tools/play-stage/index.html"; KIT = "handoff/steps/tests/step-f3c-b2s/smoke.mjs"
SP = [
 ("R1a Back to maker leaves the clip box up (a dark box over the maker)", PG, '  clip.style.display = "none";\n', ""),
 ("R1b Test's next open never shows the clip box again", PG, 'Object.assign(clip.style, { display: "block", position', 'Object.assign(clip.style, { position'),
 ("R4 the play page's board gets its CSS background back (it covers the GL pane: the board shows nothing with the look on)", IDX, "#board{display:block;width:100%;height:100%;touch-action", "#board{display:block;width:100%;height:100%;background:#0d1220;touch-action", "playscreen"),
 ("R3b the pane's translate rounded in CSS px (off the pan's place by up to half a CSS px)", D, "const snap = (v: number): number => Math.round((v / k) * dpr) / dpr;", "const snap = (v: number): number => Math.round(v / k);"),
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
def smoke_misses(mode):
    env = {**os.environ, "SMOKE_ONLY": mode}
    return subprocess.run(["node", KIT, ".", str(9890 + len(SP))], capture_output=True, text=True, env=env).returncode != 0
for name, path, old, new, *mode in SP:
    src = open(path, "rb").read().decode("utf8")
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "wb").write(src.replace(old, new).encode("utf8"))
    try:
        hit = smoke_misses(mode[0] if mode else "onscreen")
    finally:
        open(path, "wb").write(src.encode("utf8"))
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P) + len(SP)} caught")
sys.exit(0 if caught == len(P) + len(SP) else 1)
