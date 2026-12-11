#!/usr/bin/env python3
"""F3c-b2 r4 plants. Each edit alone must make tests/runtime/render/sun-driver.test.ts, sun.test.ts or sun-gate.test.ts fail. Run from the repo root on a clean F3c-b2 tree;
it must print N/N caught and exit 0. Every file is restored after each plant. F3c-b1's 35 plants (grade constants, chain, mask, rounding, sky band) stay in step-f3c-b1/plants-f3c-b1.py.
The shader itself runs only in a browser, so its chain is held by the kit smoke (GL against the JS reference, 0 px off by more than 2); here the fake GL runs the JS reference on what the driver uploads.
D = the driver wiring and named defaults, U = UX addendum (2) (the HUD drawn ungraded), F = the named ungraded fallback (said once, context lost and restored), H = highp,
A = the look applied once, K = r1 QA must-fix 3 (the unchanged-frame skip), M = Law 13 (one bounded mask buffer, two textures, one reused Set: QA's F3c-b1 note),
R = r4 capacity (made once for the pinch floor, grow-only, a w x h sub-rect: a zoom step reallocates nothing), S = r4 setup (one stage per frame, none in Test's first frame, graded from the frame after)."""
import subprocess, sys
S = "src/runtime/render/sun.ts"; D = "src/runtime/host/raf-driver.ts"; G = "src/runtime/canvas/sun-gl.ts"
P = [
 ("D1 the sun default is on", D, "export const SUN_DEFAULT = false;", "export const SUN_DEFAULT = true;"),
 ("D2 Test's sky band is off", D, "export const SUN_SKY = true;", "export const SUN_SKY = false;"),
 ("D3 the sky switch never reaches the shader", G, "g.uniform1i(at.sky, on ? 1 : 0);", "g.uniform1i(at.sky, 0);"),
 ("D4 CAP_B 9 -> 5 (the GL canvas and art texture are not counted)", D, "export const VIEW_B = 5, CAP_B = 9;", "export const VIEW_B = 5, CAP_B = 5;"),
 ("D5 capStep 64 -> 32", G, "capStep: 64,", "capStep: 32,"),
 ("D6 linkWaitFrames 8 -> 2", G, "linkWaitFrames: 8 }", "linkWaitFrames: 2 }"),
 ("U1 the HUD is graded (HUD_BAND names no band, so the ui band stays in the world list)", D, 'export const HUD_BAND = "ui";', 'export const HUD_BAND = "hud";'),
 ("U2 the HUD is not drawn after the look", D, "      present(hudPen, fit1, hud, clear);\n", ""),
 ("F1 a pass runs while setup is unfinished or the context is lost (no ungraded fallback)", D, ": look.ready(Math.max(w, most.artW + 1), Math.max(h, most.artH + 1));", ": (look.ready(Math.max(w, most.artW + 1), Math.max(h, most.artH + 1)), true);"),
 ("F2 no WebGL2 is not said", G, '    if (gl === null) return fail("no WebGL2");', "    if (gl === null) return false;"),
 ("F3 a lost context is not heard", G, '  canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), fail("context lost")));\n', ""),
 ("F4 a restored context is not heard", G, '"webglcontextrestored"', '"webglcontextrestored-not"'),
 ("F5 a restored context asks for no redraw", G, "0, 0]), wake())", "0, 0]))"),
 ("F6 a failed link is not checked", G, "if (prog === null || g.getProgramParameter(prog, g.LINK_STATUS) !== true) return fail", "if (prog === null) return fail"),
 ("F7 a restored context keeps the old setup (no stage re-run on the new context)", G, "= [null, 0, false, 0, null, 0, 0]", "= [null, stage, false, 0, null, 0, 0]"),
 ("H1 the shader drops to mediump", G, "precision highp float;", "precision mediump float;"),
 ("H2 the highp check is dropped", G, "?? NO_BITS) < SUN_GL.highpBits ?", "?? NO_BITS) < NO_BITS ?"),
 ("H3 highpBits 23 -> 10", G, "highpBits: 23,", "highpBits: 10,"),
 ("A1 two GL draws per pass", G, "      g.drawArrays(g.TRIANGLES, 0, 3);\n      back.drawImage(", "      g.drawArrays(g.TRIANGLES, 0, 3);\n      g.drawArrays(g.TRIANGLES, 0, 3);\n      back.drawImage("),
 ("A2 two GL passes per graded frame", D, "const graded1 = on && look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY);", "const graded1 = on && look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY) && look.apply(artC, artG, top, w, h, scene.tileW, scene.tileH, SUN_SKY);"),
 ("A3 setup is never driven to the end (no AGAIN)", D, "return on || !setting ? list.dueMs : AGAIN;", "return list.dueMs;"),
 ("K1 the skip is off (every drawn frame is uploaded and graded)", D, "const same = sig === graded &&", "const same = false && sig === graded &&"),
 ("K2 the skip ignores a changed draw list", D, "|${JSON.stringify(list.cmds)}`;", "`;"),
 ("K3 the skip ignores the look state (an ungraded frame is kept once the pass is ready)", D, "|${on}|", "|"),
 ("M1 the mask buffer is made again every frame", D, "top = top.length === w * h ? top : new Uint8Array(w * h);", "top = new Uint8Array(w * h);"),
 ("M2 the mask is unbounded (four bytes per art px)", D, "top = top.length === w * h ? top : new Uint8Array(w * h);", "top = top.length === w * h * 4 ? top : new Uint8Array(w * h * 4);"),
 ("M3 a new texture every pass", G, "      g.activeTexture(g.TEXTURE0);\n      g.texSubImage2D(", "      g.activeTexture(g.TEXTURE0);\n      g.bindTexture(g.TEXTURE_2D, g.createTexture());\n      g.texSubImage2D("),
 ("M4 the reused standing Set is not cleared, so the last frame's marks stay", S, "  stand.clear();\n", ""),
 ("R1 the GL buffers follow the view (remade whenever its size differs)", G, "    if (w <= cap.w && h <= cap.h) return;", "    if (w === cap.w && h === cap.h) return;"),
 ("R2 the pinch floor is ignored (the capacity grows at the first zoom-out)", D, "Math.min(fit.s, o.sunFloorS?.() ?? fit.s)", "fit.s"),
 ("R3 the viewport is the whole capacity", G, "      g.viewport(0, 0, w, h);", "      g.viewport(0, 0, cap.w, cap.h);"),
 ("R4 the copy-back reads the canvas top, not the drawn bottom-left", G, "back.drawImage(canvas, 0, cap.h - h, w, h,", "back.drawImage(canvas, 0, 0, w, h,"),
 ("R5 the shader is told the capacity as the view size", G, "g.uniform2f(at.view, w, h);", "g.uniform2f(at.view, cap.w, cap.h);"),
 ("S1 two setup stages in one frame", G, "    stage += steps[stage]?.(gl, cw, ch) === true && !dead ? 1 : 0;\n", "    stage += steps[stage]?.(gl, cw, ch) === true && !dead ? 1 : 0;\n    stage += steps[stage]?.(gl, cw, ch) === true && !dead ? 1 : 0;\n"),
 ("S2 no wait before the link is asked", G, "(waited += 1) >= SUN_GL.linkWaitFrames", "true"),
 ("S3 no warm-up draw", G, "(g) => (g.viewport(0, 0, WARM_PX, WARM_PX), g.drawArrays(g.TRIANGLES, 0, 3), g.flush(), true),", "() => true,"),
 ("S4 setup starts in Test's first frame", D, "(stats.draws === 0 || art.stats.capped)", "art.stats.capped"),
 ("S5 the frame that ends setup is graded too (setup and a pass in one frame)", G, "    return false;\n  };\n  return {", "    return stage === steps.length;\n  };\n  return {"),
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
