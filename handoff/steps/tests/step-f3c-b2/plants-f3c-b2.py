#!/usr/bin/env python3
"""F3c-b2 r3 plants. Each edit alone must make tests/runtime/render/sun-driver.test.ts, sun.test.ts or sun-gate.test.ts fail. Run from the repo root on a clean F3c-b2 tree;
it must print N/N caught and exit 0. Every file is restored after each plant. F3c-b1's 35 plants (grade constants, chain, mask, rounding, sky band) stay in step-f3c-b1/plants-f3c-b1.py.
The shader itself runs only in a browser, so its chain is held by the kit smoke (GL against the JS reference, 0 px off by more than 2); here the fake GL runs the JS reference on what the driver uploads.
D = the driver wiring and named defaults, U = UX addendum (2) (the HUD drawn ungraded), F = the named ungraded fallback (said once, context lost and restored), H = highp,
A = the look applied once, K = r1 QA must-fix 3 (the unchanged-frame skip), M = Law 13 (one bounded mask buffer, two textures, one reused Set: QA's F3c-b1 note)."""
import subprocess, sys
S = "src/runtime/render/sun.ts"; D = "src/runtime/host/raf-driver.ts"; G = "src/runtime/canvas/sun-gl.ts"
P = [
 ("D1 the sun default is on", D, "export const SUN_DEFAULT = false;", "export const SUN_DEFAULT = true;"),
 ("D2 Test's sky band is off", D, "export const SUN_SKY = true;", "export const SUN_SKY = false;"),
 ("D3 the sky switch never reaches the shader", G, "g.uniform1i(sky, on ? 1 : 0);", "g.uniform1i(sky, 0);"),
 ("D4 VIEW_B 14 -> 10 (the textures are not counted)", D, "export const VIEW_B = 14;", "export const VIEW_B = 10;"),
 ("U1 the HUD is graded (HUD_BAND names no band, so the ui band stays in the world list)", D, 'export const HUD_BAND = "ui";', 'export const HUD_BAND = "hud";'),
 ("U2 the HUD is not drawn after the look", D, "      present(hudPen, fit1, hud, clear);\n", ""),
 ("F1 a failed pass still draws the GL canvas over the frame (no ungraded fallback)", D, "      if (graded1 && lookC !== null) {", "      if (lookC !== null) {"),
 ("F2 no WebGL2 is not said", G, '    if (g === null) return fail("no WebGL2");', "    if (g === null) return null;"),
 ("F3 a lost context is not heard", G, '  canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), (gl = fail("context lost"))));\n', ""),
 ("F4 a restored context is not heard", G, '"webglcontextrestored"', '"webglcontextrestored-not"'),
 ("F5 a restored context asks for no redraw", G, "((gl = init()), wake())", "(gl = init())"),
 ("F6 a failed link is not checked", G, "    if (g.getProgramParameter(p, g.LINK_STATUS) !== true) {", "    if (false) {"),
 ("H1 the shader drops to mediump", G, "precision highp float;", "precision mediump float;"),
 ("H2 the highp check is dropped", G, "?? NO_BITS) < SUN_GL.highpBits) return", "?? NO_BITS) < NO_BITS) return"),
 ("H3 highpBits 23 -> 10", G, "highpBits: 23 }", "highpBits: 10 }"),
 ("A1 the look is applied twice (the graded frame is graded again)", D, "        artG.drawImage(lookC, 0, 0, w, h, 0, 0, w, h);\n", "        artG.drawImage(lookC, 0, 0, w, h, 0, 0, w, h);\n        look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY);\n        artG.drawImage(lookC, 0, 0, w, h, 0, 0, w, h);\n"),
 ("A2 two GL passes per graded frame", D, "const graded1 = on && look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY);", "const graded1 = on && look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY) && look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY);"),
 ("A3 a compile still running is never polled again (no AGAIN)", D, "return on || !look.wait ? list.dueMs : AGAIN;", "return list.dueMs;"),
 ("K1 the skip is off (every drawn frame is uploaded and graded)", D, "const same = sig === graded &&", "const same = false && sig === graded &&"),
 ("K2 the skip ignores a changed draw list", D, "|${JSON.stringify(list.cmds)}`;", "`;"),
 ("K3 the skip ignores the look state (an ungraded frame is kept once the pass is ready)", D, "|${on}|", "|"),
 ("M1 the mask buffer is made again every frame", D, "top = top.length === w * h ? top : new Uint8Array(w * h);", "top = new Uint8Array(w * h);"),
 ("M2 the mask is unbounded (four bytes per art px)", D, "top = top.length === w * h ? top : new Uint8Array(w * h);", "top = top.length === w * h * 4 ? top : new Uint8Array(w * h * 4);"),
 ("M3 a new texture every pass", G, "      g.activeTexture(g.TEXTURE0);\n      g.texImage2D(", "      g.activeTexture(g.TEXTURE0);\n      g.bindTexture(g.TEXTURE_2D, g.createTexture());\n      g.texImage2D("),
 ("M4 the reused standing Set is not cleared, so the last frame's marks stay", S, "  stand.clear();\n", ""),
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
