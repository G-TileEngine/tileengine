# QA kit review: step-f3b-pack r1

Verdict: **FIXES (guide text only)**. Code, test, generator and kit scripts pass as handed. Five guide edits are required, then OK TO SEND with no re-verify (QA rechecks the guide diff only).

## Inputs checked
- Root SHA256SUMS 8ff98fa1…a14a1c: all OK. Guide 84baea9a…46e5 (862 lines), paste 7c89771e…557a, kit SHA256SUMS 351a5483…3941e: all OK.
- Docs patch 55aa1ddf applies cleanly on base 34e39997; art-style becomes d9003c44, numstat 1/1, L16 edited in place.
- QA trial: plain `git am` of EA's trial on the base gives tree 6506bd2a exactly.

## QA's own full run (fresh worktree, base plus local kit commit plus trial)
- Numstat with the guide's exact-path exclusions equals EA's tsv: 37 files, +325/−61 = 386 (caps sum 398). No other demo.tileproj file changed.
- Generator output equals generator.txt (18 lines, exit 0); tree clean after, so it is deterministic.
- Green 1304/1304, 0 fail, exit 0. Tools tsc: exactly the 3 known errors. Rule 8: 0 findings.
- Plants (dirty 0 after each set): f3b 32/32, f4a 26, f3a 24, f2b 25, f2a2b 27, f2a2a 16, f2a1 12, f0c 13.
- Smokes: 25/25 PASS, s8c-baseline-walk ok=8. Kit tap-path 12 ok, SMOKE PASS. F4a tap-path SMOKE PASS. Coherence 15 rows, exit 0.
- Unchanged as required: tools/art-bake, fixtures, the Empty template, play-stage, export; body.ts 4977e22c.
- Full fresh verify: this complete QA rerun replaces EA's partial re-verify after the coherence mkdir fix and the s8c load flake. EA does not need to rerun.

## Q-QA1 conditions
- 1 to 4, 6, 7: met. The f3b-pack test does the in-memory byte compare, no missing or extra files, made.size 18, and the refusals including a 47-variant non-edge terrain.
- 5: not met. Hand-back "Size (numstat against the caps)" (L860) lacks the separate stat for the 18 generated files. Required edit below.

## D2 carry
The generator refuses a non-edge terrain with 47·v cells, and a test covers it. Runtime `tileFor` would still misread such an uploaded type, but no upload path writes `logic` yet. Carry stays open for the step that lets users assign logic to uploaded cells.

## Coherence gate and art drift (finding, not a failure)
The gate runs and prints the table. Cleric (outline 0.20, light −34.5), villager, merchant and wolf read "far" from the house reference. This is the art-style drift the CEO asked QA to watch (CEO, via Chief Of Staff, 5 Dec). Reported as a finding; F3b ships the pack as is; no fix is asked of F3b.

## Shot check
The pond tile at map cell (0,0) in the 06 and 07 shots is the tap-path's painted one-tile pond (step 2, `s:cell:0,0`), drawn as mask 193 because off-map neighbours count as the same terrain. The 01 shot shows grass there, and a composite drawn straight from the template data matches. Not a defect.

## EA's seven open points
1. writeMap not re-tiled: accepted. It only saves drafts that the writers already re-tiled; undo snapshots were tiled when taken.
2. home.ts awaiting `shown`: accepted.
3. L16 four vs three sentences: UX's verbatim text. Not blocking, no edit required.
4. Elided U6 box path: correct under the no-local-paths rule.
5. Cleric not placed: accepted (placement is F4b scope), but the Goal line must say so (edit 2).
6. Generator in `tools/project/`: accepted (the maker P2 fence allows one JSON.parse there).
7. Law 12 `??` defaults: the two named ones are fine; the unnamed ones go in Decisions (edit 3).

## Required guide edits
1. L5: 34e39997 itself adds project-format r42; its parent e565c2cb is the F4a record. Fix the lineage sentence.
2. L23 Goal: the cleric is not on the demo stage. Reword so the done line is achievable: five kinds drawn on the maker map and in Test (two wolves); the cleric is in the template and the coherence composite only. Card line 3 is UX's verbatim text, so for that line QA accepted the drift.
3. L805 Decisions: also name retile's `cols`/`rows` 0 and `[]`/`{}` fallbacks on reader-validated maps, and the generator's `body`/`settings` `{}` fallbacks (pack-template L68–69, output sha-pinned).
4. L860 Hand-back Size: add a separate stat of the generated files, for example `git diff --stat <base> -- data/templates/demo.tileproj`.
5. L861: "CEO rule (typed OK, 4 Dec)" needs "via Chief Of Staff" (same as the F4a note).

## Carries
- F4b: the Law 12 size-meta carry (`String(got.map["cols"])`, now about stage.ts L122) plus moreRow.
- D2 runtime carry as above. Generator sprite `frame`/`anchor` not validated: sha-pinned, not blocking.
