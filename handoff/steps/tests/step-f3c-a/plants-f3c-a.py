#!/usr/bin/env python3
"""F3c-a plants: N. Each edit alone must make tests/tools/f3c-a.test.ts or tests/tools/f3b-pack.test.ts fail. Run from the repo root on a clean F3c-a tree; it must print N/N caught and exit 0. Every file is restored after each plant. Each plant is a text edit whose old text appears once in its file."""
import subprocess, sys
S = "src/project/read/shadow.ts"; R = "src/runtime/render/shadow.ts"; W = "src/runtime/scene/world-scene.ts"; A = "tools/play-stage/art.ts"; L = "src/project/load/read-project.ts"; T = "tools/project/pack-template.ts"
P = [
 ("R1 an ellipse with six numbers is valid", S, "entry.length === ELLIPSE_ARITY", "entry.length >= ELLIPSE_ARITY"),
 ("R2 rx of 0 is valid", S, "(entry[3] as number) > 0", "(entry[3] as number) >= 0"),
 ("R3 ry of 0 is valid", S, "(entry[4] as number) > 0", "(entry[4] as number) >= 0"),
 ("R4 two polygon points are enough", S, "POLYGON_MIN_POINTS = 3;", "POLYGON_MIN_POINTS = 2;"),
 ("R5 a point with three numbers is valid", S, "p.length === 2", "p.length >= 2"),
 ("R6 Infinity counts as a number", S, "Number.isFinite(v)", "!Number.isNaN(v)"),
 ("R7 a skipped entry is not reported", S, "bad: shapes.length !== raw.length", "bad: false"),
 ("R8 a non-array value is not reported", S, "return { shapes: [], bad: true };", "return { shapes: [], bad: false };"),
 ("R9 a non-empty tileset list is not reported", S, "bad: raw.length > 0 }", "bad: false }"),
 ("R10 an image asset counts as a sprite", S, 'meta as Record<string, unknown>)["kind"] !== SPRITE_KIND', 'meta as Record<string, unknown>)["kind"] === "tileset"'),
 ("R11 null is reported", S, "if (raw === undefined || raw === null) {", "if (raw === undefined) {"),
 ("S1 the contact strength is 8/32", R, "contact32: 12,", "contact32: 8,"),
 ("S2 the shade ink is changed", R, "ink: [30, 20, 36]", "ink: [30, 20, 40]"),
 ("S3 the alpha step is 4 per 32nd", R, "alphaPer32: 8", "alphaPer32: 4"),
 ("S4 the pixel test uses the corner, not the centre", R, "const x = ox + (i % w) + 0.5;", "const x = ox + (i % w);"),
 ("S5 the stamp starts a row low", R, "const oy = Math.floor(Math.min(...ys));", "const oy = Math.ceil(Math.min(...ys));"),
 ("S6 the stamp is a row short", R, "const h = Math.ceil(Math.max(...ys)) - oy;", "const h = Math.floor(Math.max(...ys)) - oy;"),
 ("S7 any crossing counts as inside", R, "+ xi ? !odd : odd;", "+ xi ? true : odd;"),
 ("S8 the overlay is in the wash band", R, 'band: "fxGround", sheet', 'band: "wash", sheet'),
 ("S9 the overlay is not multiplied", R, 'op: "multiply" };', 'op: "normal" };'),
 ("S10 the foot is floored, not rounded", R, "x: Math.round(foot.x) + stamp.ox", "x: Math.floor(foot.x) + stamp.ox"),
 ("W1 a unit's offset is ignored", W, "const shift = u.offset ?? AT_REST;", "const shift = AT_REST;"),
 ("W2 the vertical offset uses the tile width", W, "shift.dy * world.tileH", "shift.dy * world.tileW"),
 ("W3 a dying or dead unit keeps its shadow", W, "for (const u of shown(world)) {\n      const shapes", "for (const u of world.units) {\n      const shapes"),
 ("W4 each unit builds its own stamp", W, "let slot = slots.get(u.sprite);", "let slot: { readonly id: string; readonly stamp: Stamp; readonly key: string } | undefined;"),
 ("W8 a sprite's old stamp id is not dropped when it gets a new stamp", W, "          stamps.delete(slot.id);\n", ""),
 ("W9 an identical rebuilt shape list mints a new stamp id", W, "const key = JSON.stringify(shapes);", "const key = String(Math.random());"),
 ("W5 the stamp pixels are not served", W, "?? stamps.get(id)?.pixels", ""),
 ("W6 contact shadows draw after the world's marks", W, "[...contact, ...foam, ...world.overlays, ...fxOverlays]", "[...foam, ...world.overlays, ...fxOverlays, ...contact]"),
 ("W7 a scene with no other overlays drops the shadows", W, "&& contact.length === 0 ?", "?"),
 ("A1 an asset with no shadow carries an empty list", A, "...(shadow.length > 0 ? { shadow } : {})", "{ shadow }"),
 ("L1 a bad shadow is not reported", L, "if (readShadow(meta).bad) {", "if (!readShadow(meta).bad) {"),
 ("L2 shadowInvalid is an info row", L, 'row("shadowInvalid", "warning"', 'row("shadowInvalid", "info"'),
 ("L3 the row names the asset, not its shadow field", L, "assets/${id}/shadow`", "assets/${id}`"),
 ("T1 a unit row's missing k is 2", T, "ROW_K_MISSING = 1;", "ROW_K_MISSING = 2;"),
 ("T2 an ellipse's cy is not scaled by k", T, '["e", s[1] * k, s[2] * k,', '["e", s[1] * k, s[2],'),
 ("T4 a polygon's y is not scaled by k", T, "[x * k, y * k]", "[x * k, y]"),
 ("T3 a bad shape is imported anyway", T, "need(!read.bad,", "need(true,"),
]

TESTS = ["tests/tools/f3c-a.test.ts", "tests/tools/f3b-pack.test.ts"]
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
