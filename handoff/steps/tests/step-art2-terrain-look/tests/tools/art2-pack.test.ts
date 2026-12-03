import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { at } from "../../tools/art-bake/blocks.ts";
import { BIT, BLOB47, edgeTile, paintRamps, tileRgba } from "../../tools/art-bake/ground.ts";
import { buildPack, COLUMNS, groundSheet, packManifest, PACK_TILE, WATER_FRAMES, WATER_MS, type SpriteRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j); the sheet from ART2b1's ref-art2b1.py.
const PIN = {
  sheet: "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
  frames: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "70963ed7b7392c17cb113141eaa7b9d302d55cde07251e8c19ccc49ada95dcae", "a9a57c679d45e465acb8cf53011e3b7345c404e145e19b6bdbc0a75fe5370645", "61f72d9f81b414ec965ec03fd35433bae7ad4f5c66fc24e7977125625e1c8b91", "ed1ea939657806bf5c5e4f9a3c6ecc91afbaf337080c06704b7daf0b1c45b6c3", "5f76e175c6202febbb4dd8bc569097b1fd8b62faaf6b39216bb5c18ad1e5aa15", "7fca6f75eb362ba0f6dbb6017758a9490614894b5ea12e976b272a99c4321d91", "4ebaeb9f4145a0cc636115165859578d4324c8bfe4c27d28b562d73018c35e55"],
  art1e: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f"],
};
// From ART1c2's and ART1d2's refs: the two village oaks and the red house at 32 px.
const OBJECTS = [
  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4" },
  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be" },
  { file: "pack/house-red-32.png", name: "house-red", recipe: "house-red", w: 80, h: 66, sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
] as const;
const DIR = new URL("../../tools/art-bake/", import.meta.url);
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const frameSet = (f: number, n: number): string => {
  const h = createHash("sha256");
  for (const mask of BLOB47) h.update(tileRgba(edgeTile("pond", mask, 32, f, 0, n)));
  return h.digest("hex");
};

function decodePng(png: Buffer): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const idat: Buffer[] = [];
  let w = 0;
  let h = 0;
  for (let p = 8; p < png.length; p += png.readUInt32BE(p) + 12) {
    const type = png.toString("latin1", p + 4, p + 8);
    const body = png.subarray(p + 8, p + 8 + png.readUInt32BE(p));
    if (type === "IHDR") {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
    }
    if (type === "IDAT") {
      idat.push(body);
    }
  }
  const raw = inflateSync(Buffer.concat(idat));
  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    assert.equal(raw[y * (w * 4 + 1)], 0, "art-bake PNG rows use filter 0");
    rgba.set(raw.subarray(y * (w * 4 + 1) + 1, (y + 1) * (w * 4 + 1)), y * w * 4);
  }
  return { w, h, rgba };
}

test("the ground sheet is grass (2 variants), then path and pond (47 masks), pond with 8 frames, packed 16 across, and matches the ref", () => {
  const { image, row } = groundSheet();
  assert.deepEqual([PACK_TILE, COLUMNS, WATER_FRAMES, WATER_MS], [32, 16, 8, 150]);
  assert.deepEqual([image.w, image.h, row.grid, row.tile], [512, 1056, { columns: 16, rows: 33 }, { w: 32, h: 32 }]);
  assert.equal(row.rgbaSha256, PIN.sheet);
  assert.equal(sha(image.rgba), PIN.sheet);
  assert.deepEqual(row.terrains.slice(0, 3).map((t) => [t.name, t.logic, t.offset, t.variants, t.masks.length, t.frames]), [["grass", "floor", 0, ["grass", "flowers"], 1, 1], ["path", "path", 2, ["path"], 47, 1], ["pond", "water", 49, ["pond"], 47, 8]]);
  assert.deepEqual(at(row.terrains, 1).masks, BLOB47);
  const unused: number[] = [];
  for (let y = 32 * 32; y < 1056; y++) unused.push(...image.rgba.subarray((y * 512 + 8 * 32) * 4, (y + 1) * 512 * 4));
  assert.deepEqual([unused.length, unused.some((v) => v !== 0)], [8 * 32 * 32 * 4, false], "the 8 unused cells are transparent");
});

test("only frame 0 of each cell is paintable: tileProps carry logic, and each pond cell's anim names its 8-frame clip", () => {
  const { row } = groundSheet();
  const keys = Object.keys(row.tileProps).map(Number);
  assert.equal(keys.length, 2 + 47 + 47 + 47 + 47 + 1);
  assert.deepEqual(keys.slice(0, 4), [0, 1, 2, 3]);
  assert.deepEqual(keys.slice(49, 52), [49, 57, 65]);
  assert.deepEqual(row.tileProps["0"], { logic: "floor" });
  assert.deepEqual(row.tileProps["48"], { logic: "path" });
  assert.equal(row.clips.length, 47);
  for (const [i, mask] of BLOB47.entries()) {
    const first = 49 + i * 8;
    const clip = at(row.clips, i);
    assert.deepEqual(row.tileProps[String(first)], { logic: "water", anim: `pond-${mask}` });
    assert.deepEqual(clip, { name: `pond-${mask}`, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((f) => first + f), ms: Array(8).fill(150) });
  }
});

test("the 8 water frames match the ref, frame 0 is ART1e's still, and 2 frames stay ART1e's pair", () => {
  assert.deepEqual(Array.from({ length: 8 }, (_v, f) => frameSet(f, 8)), PIN.frames);
  assert.equal(new Set(PIN.frames).size, 8);
  assert.deepEqual([frameSet(0, 2), frameSet(1, 2)], PIN.art1e);
});

test("the objects are the two village oaks and the red house, pixel for pixel the ART1 bakes, anchored at the foot", () => {
  const rows = buildPack().rows.slice(1, 4) as SpriteRow[];
  assert.deepEqual(rows.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256]), OBJECTS.map((o) => [o.file, o.name, o.recipe, o.w, o.h, o.sha]));
  assert.deepEqual(rows.map((r) => [r.kind, r.anchor, r.k]), [["sprite", { x: 25, y: 66, units: "px" }, 1.08], ["sprite", { x: 23, y: 61, units: "px" }, 1.08], ["sprite", { x: 40, y: 58, units: "px" }, 1]]);
  assert.deepEqual(at(rows, 2).shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
});

test("the committed PNGs are the master copy: each decodes to the rebuilt pixels, and pack-manifest.json is regenerated byte for byte", () => {
  const { images, rows } = buildPack();
  const pngs = images.map((image) => readFileSync(new URL(image.file, DIR)));
  for (const [i, image] of images.entries()) {
    const png = decodePng(at(pngs, i));
    assert.deepEqual([png.w, png.h], [image.w, image.h], image.file);
    assert.equal(sha(png.rgba), at(rows, i).rgbaSha256, image.file);
  }
  const manifest = readFileSync(new URL("pack-manifest.json", DIR), "utf8");
  assert.equal(manifest, packManifest(rows, pngs));
  const parsed = JSON.parse(manifest) as { script: { sha256: string }; assets: { file: string; pngSha256: string; bytes: number }[] };
  assert.equal(parsed.script.sha256, sha(readFileSync(new URL("pack.ts", DIR))));
  assert.deepEqual(parsed.assets.slice(0, 4).map((a) => a.file), ["pack/ground-32.png", ...OBJECTS.map((o) => o.file)]);
});

test("edge tiles name the bad mask or frame, and the paint ramps name the bad key (ART1e carry)", () => {
  assert.throws(() => edgeTile("path", BIT.NE, 32), /^Error: art-bake: edge mask 2 is not a BLOB47 mask$/);
  assert.throws(() => edgeTile("pond", 255, 32, 8, 0, 8), /water frame 8 of 8/);
  assert.throws(() => edgeTile("pond", 255, 32, 0, 0, 9), /water frame 0 of 9/);
  assert.throws(() => edgeTile("pond", 255, 32, 0, 0, 1), /water frame 0 of 1/);
  assert.throws(() => edgeTile("pond", 255, 32, 0.5, 0, 8), /water frame 0.5 of 8/);
  const ramps = PALETTE.ramps as Record<string, readonly string[]>;
  const dirt = paintRamps().dirt;
  ramps["dirt"] = ["#102030"];
  try {
    assert.throws(() => paintRamps(), /^Error: art-bake: paint ramp "dirt" \(palette ramp "dirt"\) is not 2-8 steps$/);
  } finally {
    ramps["dirt"] = dirt;
  }
  assert.deepEqual(paintRamps().dirt, PALETTE.ramps["dirt"]);
});
