                                                                                         
                                                                                                                
                                                                                                                                                                                                             
const M7_BLOCK = [
  { op: "shape", id: "trunk", layer: "trunk", role: "body", tree: { kind: "smin", k: 1.5, items: [{ kind: "capsule", a: [16, 24], b: [16, 37], r: 2.6, rb: 3.6 }, { kind: "capsule", a: [15, 36], b: [11, 38], r: 1.4 }, { kind: "capsule", a: [17, 36], b: [21, 38], r: 1.4 }] }, mat: "$bark", shade: { kind: "sphere", texture: "bark" }, light: "none" }, { op: "shape", id: "tier_low", layer: "canopy", role: "roof", tree: { kind: "triangle", a: [16, 15], b: [28, 30], c: [4, 30] }, mat: "$leaf", shade: { kind: "flat", step: 2, texture: "leafCluster" }, light: "none" },
  { op: "shape", id: "tier_mid", layer: "canopy", role: "roof", tree: { kind: "triangle", a: [16, 9], b: [25, 23], c: [7, 23] }, mat: "$leaf", shade: { kind: "flat", step: 4, texture: "leafCluster" }, light: "none" }, { op: "shape", id: "tier_top", layer: "canopy", role: "roof", tree: { kind: "triangle", a: [16, 3], b: [22, 15], c: [10, 15] }, mat: "$leaf", shade: { kind: "flat", step: 6, texture: "leafCluster" }, light: "none" },
]         ;
const M8_BLOCK = [
  { shadow: [] }, { op: "shape", id: "outer_flame", layer: "flame", role: "body", tree: { kind: "circle", c: [12, 15], r: 6 }, mat: "$outer", tone: "shadow", light: "none" },
  { op: "shape", id: "mid_flame", layer: "flame", role: "trim", tree: { kind: "circle", c: [12, 16], r: 4.2 }, mat: "$mid", tone: "light", light: "none" }, { op: "ellipse", id: "hot_core", layer: "flame", role: "trim", at: "core", rx: 2.5, ry: 3, mat: "$core", tone: "rim", shade: { kind: "flat" } },
]         ;
function deepFreeze   (value   )    {
  if (typeof value !== "object" || value === null || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const child of Object.values(value)) {
    deepFreeze(child);
  }
  return value;
}
export const RECIPE_MACROS                         = deepFreeze( [
  { id: "M1", name: "Grounded shadow and foot baseline", rule: "Every grounded character, creature, prop, or building sets foot [cx, h - 2], extends its lowest leg or base so footGapPx is 0, and sets shadow auto.", blocks: [{ foot: [12, 26], shadow: "auto" }], minimal: false, aliasOnly: false },
  { id: "M2", name: "High-contrast 1x face and eyes", rule: "Face area at least 12 px at 24x28. Two separate eye clusters of at least 2 px with a 1 px face gap. Eye and face luma differ by at least 0.25.", blocks: [
    [{ op: "ellipse", id: "head", layer: "body", role: "face", at: { of: "face", anchor: "center", dy: -1 }, rx: 4, ry: 3.5, mat: "$skin", tone: "light", shade: { kind: "flat" } }, { op: "put", layer: "detail", role: "eyes", at: "eyes", points: [[-3, 0], [-2, 0], [1, 0], [2, 0]], mat: "iron", tone: "dark" }],
    [{ op: "rect", id: "hood_shadow", layer: "body", role: "face", at: { of: "face", anchor: "center" }, x: -3, y: -1, w: 7, h: 4, mat: "$hood_dark", tone: "dark", shade: { kind: "flat" } }, { op: "put", layer: "detail", role: "eyes", at: "eyes", points: [[-3, 0], [-2, 0], [1, 0], [2, 0]], mat: "$orb", tone: "rim" }],
  ], minimal: false, aliasOnly: false },
  { id: "M3", name: "Cloak versus weapon separation", rule: "Keep cloak and body dark and weapon or held light, or invert that, and set finish selout, ao radius 1, and tinted outline.", blocks: [{ finish: { selout: true, ao: { radius: 1 }, outline: "tinted" } }], minimal: false, aliasOnly: false },
  { id: "M4", name: "Handed weapon and limb mirror", rule: "Mirror symmetric legs, arms, or horns on the canvas axis. Never put mirrorX on weapon or held. Author each hand explicitly.", blocks: [[
    { op: "shape", id: "leg_l", layer: "body", role: "legs", tree: { kind: "capsule", a: [10, 17], b: [10, 25], r: 1.5 }, mat: "$suit", tone: "shadow", light: "none", mirrorX: { axis: "canvas" } }, { op: "shape", id: "dagger_r", layer: "gear", role: "weapon", at: "hand_R", tree: { kind: "capsule", a: [-2, 0], b: [3, -6], r: 0.9 }, mat: "$blade", tone: "rim", light: "none" },
    { op: "shape", id: "dagger_l", layer: "gear", role: "held", at: "hand_L", tree: { kind: "capsule", a: [2, 0], b: [-3, 5], r: 0.9 }, mat: "$blade", tone: "rim", light: "none" },
  ]], minimal: false, aliasOnly: false },
  { id: "M5", name: "Carve negative space", rule: "Pass target on carve so cutouts erase only the named layer. Keep at least 2 px of solid mass.", blocks: [[{ op: "rect", id: "base_wall", layer: "masonry", role: "wall", x: 3, y: 12, w: 42, h: 19, mat: "$stone", shade: { kind: "flat", step: 2, texture: "brick" } }, { op: "carve", layer: "cutout", at: "archCenter", mask: { kind: "ellipse", cx: 0, cy: 1, rx: 11, ry: 10 }, target: "masonry" }]], minimal: false, aliasOnly: false },
  { id: "M6", name: "Three-quarter pitched roof", rule: "Draw roofGable last with sphere shingle shade, light none, and tight bounds. Inset the overhang at least 2 px.", blocks: [{ op: "shape", id: "roof", layer: "roof", role: "roof", tree: { kind: "roofGable", x: 8, y: 4, w: 32, h: 18, overhang: 3 }, mat: "$roof", shade: { kind: "sphere", texture: "shingle" }, light: "none", bounds: [4, 3, 40, 20] }], minimal: false, aliasOnly: false },
  { id: "M7", name: "Stepped canopy and root trunk", rule: "Build the trunk with a tapered capsule and two root flares on the foot row. Stack three overlapping canopy tiers with ascending leaf steps.", blocks: [M7_BLOCK], minimal: true, aliasOnly: false },
  { id: "M8", name: "Emissive flame stack", rule: "Set shadow to an empty list. Stack three or four concentric temperature ramps and keep detached sparks at most 6 components, inset 2 px.", blocks: [M8_BLOCK], minimal: true, aliasOnly: false },
  { id: "M9", name: "Bust face alias", rule: "bust32_face is reserved as an alias only. It has no recipe block.", blocks: [], minimal: false, aliasOnly: true },
]);
export const RECIPE_MACRO_ALIASES = deepFreeze({ eyes_v2b: ["M2"], held_item: ["M3", "M4"], tint_outline: ["M3"], contact_shadow: ["M1"], cluster_tiers: ["M7"], roof_34: ["M6"], vfx_three_band: ["M8"], bust32_face: ["M9"] });
