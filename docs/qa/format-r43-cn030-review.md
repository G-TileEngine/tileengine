# QA review: project-format r43 + CN-030 (sprite cast shadow), push bundle

Verdict: **FIXES** (3 required edits, doc text only). One rework round; QA rechecks the edited files only.

Reviewed: `docs/maker/data/project-format.md` r43 sha256 319182b7850ee61f62c2a999e4b18e6e6571d5ced0327bab040abba63026aa04 (4173 lines; base r42 0bb0a01a, equal to main aae61dfd) and `handoff/change-notices/CN-030-shadow-format.md` sha256 e6fec898eb700ea33340be9435be01cfdf09c0cc112b302191d4ce8a7cce990b (20 lines).

Passes: the diff from r42 is 6 hunks (status line, r43 changelog, §6.2 field row, §6.2 pack import, §13 warning row, §16 sketch); additive and optional, so no bump or migration is needed; the demo `project.json` at main stores no `shadow` key (F3b plant G9), so no stored project changes meaning; CN-030 is free (CN-029 is used only in staging).

Required (doc vs real code drift; checked against `tools/art-bake/` at aae61dfd):
1. **One shape vs a list.** The bake's type is `shadow: readonly Shadow[]` (`sprite.ts` L8), and recipes return two shapes (`barrel.ts` L67, `crate.ts` L59). Every pack-manifest sprite row stores a one-element list, e.g. knight `[["e", 0, -0.3, 7, 2.4]]`. r43 says "one shape per asset" and the pack import "copies a sprite row's `shadow` as is". Copied as is, every pack sprite fails r43's own check (the first element is an array, not a tag) and gets `shadowInvalid`. Fix: make the field `shadow?: Shadow[] | null` (one or more shapes; `[]` same as absent, or say which), with the warning per bad shape or per asset, in §6.2, §13, §16 and CN-030. If DSK and EA keep one shape, the import rule must say what happens to a row with more than one, and the barrel and crate lose a shape.
2. **Origin.** r43 says frame space, origin = a frame's top-left. The bake's shapes are relative to the foot point (the anchor): y is negative upwards (knight cy -0.3, oak cy -3.5), and the house polygon has x from -30 to 41 and y from -46 to 4 (`house.ts` L14). Copied as is under r43, every shadow lands near the frame's top-left corner. Fix: say the origin is the asset's `anchor` (foot point), with y up negative, or have the import rule convert, and say which.
3. **Scale k.** The roadmap's ART2 row (L119, r16) says "shadow shapes must be stored in projects (k is folded in at import)". r43 keeps `k` manifest-only and copies the shapes as is, but never says whether the manifest shapes are already in final art px or need multiplying by `k` (oak rows have k 1.08). Fix: state it in the §6.2 import rule and CN-030, and if `k` is folded in, say how.

Not blocking, no edit required: "13:3x" in the r43 changelog line and CN-030 follows the doc's own pattern (r41 "05:xx", r42 "10:xx").
