# QA review: ART2a rebuild record (docs/rebuild/step-art2a.md)

Verdict: **OK TO PUSH after 2 edits** (one optional trim below).

Reviewed draft: `docs/rebuild/step-art2a.md` sha256 `cf9b721c…` (2409 lines) and `docs/rebuild/README.md` sha256 `f9a0153e…` (94 lines).

## Postmerge (run by QA)

`qa-postmerge.sh 7691a9a2 81e336b9a273850b7b98bf87bc4430db0f0fdd92 --qa-tree cfdfb9472705c41fd8006a95c8747b05b4a79e0c --floor 1244`: **RESULT PASS merge 7691a9a2**. Tree matches the QA merge-tree, parent 2 is the picked tip, noreply author and committer, merge vs tip has nothing extra, pins 5/5 unchanged, green 1244 pass / 0 fail (floor 1244), smoke 0 failed. One warning, "main moved: 1 commits": that commit is `7b4da867`, which only adds `docs/qa/step-art2a-r1-review.md`.

## Checks

- FULL blocks for `pack.ts`, `tests/tools/art2-pack.test.ts` and `pack-manifest.json` equal `git show 7691a9a2:<path>`. The `ground.ts` and `package.json` diff blocks equal `git diff a0748b2f 7691a9a2 -- <path>`.
- All 9 Blob check ids match `git rev-parse 7691a9a2:<path>`. Guide, kit SUMS, plants-art2, handback and QA review blob ids and shas check out.
- 26 distinct 40-hex ids. All resolve except the trial commit `9c84c5d0`, which the record itself says is not in the clone (recoverable from the kit patch). Fine.
- All 10 plant script paths in (f) exist at the merge. The counts match my r1 run.
- README diff against main is row 49 only.
- No box paths. `/tmp/b` in (f) is the accepted bake-output precedent.

## Edits

1. **Required.** (a) Postmerge row: replace the placeholder with the PASS result above (merge `7691a9a2`, 1244 / 0, floor 1244, pins 5/5, one "main moved" warning for the docs-only `7b4da867`).
2. **Required (attribution).** In the (a) QA r1 review row and in the (c) `pack.ts` bullet, the change list ("comments dropped; `cell` / the `TERRAINS` and `OBJECTS` loops extracted into `paint`, `fill` and `spriteOf`; `writePack` prints…; naming differ"; "quoted exports and the pack name / layout string are kept") is CoS's Flag 1 description, not text from my review. Label it "per CoS's Flag 1", and keep "summarised from `docs/qa/step-art2a-r1-review.md`" for the ruling, the 1508-case check, the throw note and the carries. Also, "bake output of the two trees is identical" (in (a), (c), (d) and (e)) is more than I checked. I checked that the tip's bake prints 26 lines with the unchanged hash `7ae71cfa`. Say that instead.
3. **Optional trim.** The record's length is almost all the 1679-line `pack-manifest.json` FULL block. The file is generated: `node tools/art-bake/pack.ts` reproduces it and the Blob check pins it. Replacing the block with a one-line pointer (blob id, line count, "regenerate with pack.ts") is fine by me and brings the record to about 730 lines. Keeping it is also fine.

Send the revised sha256 and I'll confirm.
