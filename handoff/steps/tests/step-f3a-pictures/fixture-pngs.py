# Writes the F3a fixture pictures (deterministic, RGBA, no ancillary chunks).
import sys, zlib, struct, hashlib, os
def png(w, h, px):
    raw = b"".join(b"\0" + bytes(c for x in range(w) for c in px(x, y)) for y in range(h))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
def tiles(x, y):  # 2 tiles of 32x32: 0 grass checker, 1 water stripes
    t, lx, ly = x // 32, x % 32, y % 32
    if t == 0: return (60, 140, 70, 255) if (lx // 8 + ly // 8) % 2 == 0 else (48, 118, 58, 255)
    return (40, 90, 170, 255) if ly % 8 < 6 else (150, 200, 240, 255)
def unit(x, y):  # 2 frames of 32x48: a red body 16 wide, the second frame 1 px higher
    f, lx = x // 32, x % 32
    top = 4 - f
    if 8 <= lx < 24 and top <= y < 48 - f: return (200, 50, 50, 255) if y > top + 10 else (240, 200, 160, 255)
    return (0, 0, 0, 0)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for name, w, h, fn in (("tiles-32.png", 64, 32, tiles), ("unit-32x48.png", 64, 48, unit)):
    b = png(w, h, fn); open(os.path.join(out, name), "wb").write(b)
    print(name, w, h, "asset_" + hashlib.sha256(b).hexdigest()[:16])
