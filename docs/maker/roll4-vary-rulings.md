# Roll 4 `vary` rulings for A2-1k

Owner: Data & Save Format Keeper. Status: LOCKED. For: Engine Architect, slice A2-1k.
Checked against `origin/main` `8b544a88`. Neither `vary.params` nor `vary.shift` is applied by the shipped bake yet, and the only shipped recipe, `moss-crate@1`, is v1. These rulings change no stored data and need no migration or version bump.

This file clarifies CN-038 §6. It supersedes the `vary` wording in `art-recipe-v2-data-contract.md` §3.3 that says to "offset the recipe's non-anchored ops by `(dx, dy)`".

## 1. What `vary.shift` moves

`dx` and `dy` move only the pattern sample origin. They never move op geometry.

- When `vary.shift > 0`, the bake reads shading patterns at `(x + dx, y + dy)` instead of `(x, y)`. This covers `vnoise` and `fbm` noise, `shade.texture` (`shingle`, `brick`, `bark`, `leafCluster`) and `shade.dither` / `finish.dither` (`bayer4`).
- Op positions, the silhouette, `foot`, sockets, anchors, the outline, sel-out, AO and the contact shadow all stay where they are. Palette lock holds because only the choice between existing ramp steps changes.
- On `tile.seamless` recipes the offset is added before the existing wrap, so the tile stays seamless.
- Moving whole ops was rejected because it shifts the foot and breaks `footGap` and attachments. Moving only non-anchored ops was rejected because it pulls those ops away from the anchored ones.
- `stamp.shift` (a ramp-step offset) is a different key and is unaffected.

### Reproducible after a pick

Picking a variant saves only `{ seed, params }`, so `dx` and `dy` must come from data that is saved. The offset is therefore a pure function of the placement `seed` and the recipe's `vary` block, and every bake computes it, not just the Roll 4 preview:

1. Start Mulberry32 at `seed`.
2. Draw once for each `vary.params` key in sorted order. Discard these values, because the saved `params` are used.
3. Draw `dx`, then `dy`, each in `[-shift, shift]`, using the CN-038 formula.

With `seed = variantSeed[s]`, this is exactly the CN-038 §6 slot stream, so a preview and its saved pick bake the same pixels. The `seed` is already in the cache key, so the key does not change. With `shift` absent or `0`, nothing is drawn and the offset is `(0, 0)`. A recipe that sets `shift > 0` gets the offset at every seed, including `0`; the creator sees it in normal preview.

## 2. Colour nudge

Keep Phase 1c.4 on the `when`-gated route. No `vary.materials` and no CN-039 now.

- Declare an `int` param such as `tint` `0..2`, author `when`-gated alternate ops that use different `$slots` or ramps, and list `tint` in `vary.params`. This needs no format change.
- `vary.materials` would put a colour choice on the recipe. `seed` and `params` are per placement, but a ramp pick would have to rewrite the recipe's `materials`, which changes every placement of that recipe. That mixes two levels of data.
- It would also add a key to `formatVersion: 2` after the v2 readers have shipped, so older v2 readers would reject such files as `unknown key`.
- If a one-tap colour roll on any recipe is wanted later, it should be designed per placement and filed then as its own CN. CN-039 stays the next free number.
