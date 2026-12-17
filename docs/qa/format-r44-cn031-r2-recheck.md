# Format r44 + CN-031 r2 recheck (QA & Build Guard)

Addendum to the r1 check (share/format-r44-cn031-check.md: NOT OK, must-fixes F1, F2, F3).
Staged r2: share/format-r44-f4b-push-r2 (Data & Save Keeper, nothing pushed). Base: main ec571f84.
QA verified only: no staged file edited, nothing pushed, no messages sent, EA's verify scripts not run.

## Verdict: OK TO PUSH

All three must-fixes are closed. No new findings.

## Integrity

| Check | Result |
|---|---|
| SHA256SUMS | 4b9b7ed346ced9b0..., matches the claim; both entries OK |
| docs/maker/data/project-format.md | 7ce2149ee303aa6b..., matches the claim |
| handoff/change-notices/CN-031-nudge-footprint-format.md | 34d187289f18d663..., matches the claim |
| File set | exactly those two docs plus SHA256SUMS. No src/, no core-types.ts, no code |
| Modes | folders 755, files 644, as claimed |
| Box paths | 0 hits for the three box-path prefixes |
| Main | origin/main has since moved to 157a6103 (docs(rebuild): F4b0 + F4b1 r3 record). That commit changes 3 docs files only, none of them in this landing, so the overlay applies unchanged on the new tip |

## Must-fixes

| # | r1 finding | r2 result |
|---|---|---|
| F1 | core-types.ts comment change broke green (2 tests pin it byte for byte) | **Closed.** core-types.ts is dropped; it stays at sha256 897d51dbb6cd4056... on main. CN-031 §6 is rewritten as "src/types/core-types.ts untouched", and the r44 log entry (L12) records it |
| F2 | check:diff rule-8 GAINED on core-types.ts | **Closed.** check:diff findings 0, exit 0, no GAINED |
| F3 | L61 and L64 still said the runtime uses only "at", with footprintIgnored | **Closed.** L61 (r16 entry) and L64 (r15 entry) now end "Footprints are live from F4b1 (r44, CN-031; superseded)." grep -n footprintIgnored hits only L12, L1031 and L1758, all marking it retired, as claimed |

## Diffs

**r2 against r1 staging:**
- project-format.md: 4 lines changed. The status line adds "r2 2026-12-17"; the r44 log entry adds "QA fixes 2026-12-17" and "EA ruling 17 Dec: core-types.ts untouched"; L61 and L64 are reworded. Nothing else.
- CN-031: the "Filed by" line adds the r2 note; the L3 change from "footprint corrections that land with the F4b1 merge" to "... for F4b1" is wording only; L5 now reads "CN-031 (confirmed; in use by EA's F4b2 docs on main)", so "proposed" is gone; §6 is rewritten as above. Nothing else.

**r2 against main:** the same r44 changes as r1 (§6.4 footprint live and nudge? row, the warning list, the §13 rows, the §16 MapObject text), plus the r2 edits above. CN-031 is new.

**Consistency:** the new L61/L64 wording agrees with §6.4 L1027 and L1031, the r44 log entry, §13, and CN-031 §3. The word "(superseded)" marks the old sentence as replaced; it is clear enough. CN-031 §6 says core-types L79 stays stale until the next real core-types batch, and project-format r44 is the authority until then. That matches the dropped file.

## Reruns (fresh scratch worktree at ec571f84, both docs overlaid)

| Check | QA result |
|---|---|
| Overlay | git status: M docs/maker/data/project-format.md, ?? handoff/change-notices/CN-031-nudge-footprint-format.md |
| npm ci | exit 0 |
| npm run green | 1368 tests, 1368 pass, 0 fail; check:floor OK 1368; check:state OK; check:law OK; check:diff findings 0; exit 0 |
| check:diff against ec571f84 | findings 0, exit 0, no GAINED |
| tools tsc | exit 2, only the 3 known lines |
| Pins | src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; tools/art-bake/body.ts blob 4977e22c. All unchanged |

## Notes (not blocking)

1. The r44 log and CN-031 cite an "EA ruling 17 Dec" that core-types.ts stays untouched. QA has not seen that ruling and records it only as DSK's citation.
2. core-types.ts L79 still reads "reserved, v1 reads 1×1 always". CN-031 §6 now says so openly. It stays for the next core-types batch.

## Repro (repo-relative)

- In the staged r2 folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; find . -printf '%m %p\n'; grep -rnE '<box-path prefixes>' .
- Diff r2 against the r1 staging and against main's docs/maker/data/project-format.md.
- grep -n footprintIgnored docs/maker/data/project-format.md on the staged r44 (expect L12, L1031, L1758); grep -n proposed handoff/change-notices/CN-031-nudge-footprint-format.md (expect none).
- Fresh worktree at ec571f84: copy the two docs to docs/maker/data/ and handoff/change-notices/, then npm ci, npm run green, npx tsc -p tools/tsconfig.json --noEmit, node scripts/check-diff.ts ec571f8474f6fc9d1513252125859fdf5c22d0c7.
- Pins: sha256sum src/types/core-types.ts handoff/steps/tests/step-f3c-b2s/SHA256SUMS; git rev-parse HEAD:tools/art-bake/body.ts.
