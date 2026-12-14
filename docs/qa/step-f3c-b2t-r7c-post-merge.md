# QA post-merge check: f3c-b r7c stack (#155, #158, #159)

**Verdict: PASS on all six checks.** Every number below comes from QA's own fetch and QA's own runs on a clean checkout of main.

## The merges
| Merge | Parents (first, second) | Tree | Expected PR tip |
|---|---|---|---|
| `8219b209` PR #155 | `07685266`, `9d88aa4e` | `dd964c42` | `9d88aa4e` |
| `3fbe9d98` PR #158 | `8219b209`, `5ce08b15` | `37f20dd0` | `5ce08b15` |
| `52f9ba90` PR #159 | `3fbe9d98`, `e4f92472` | `5a0086ab` | `e4f92472` |

origin/main is `3b1d54fd2c3d69b65885e9451ac83cfc4afdb08c` (tree `32a65895`), "docs(qa): F3c-b2t r7c phone rows", whose parent is `52f9ba90`.

## Checks
| # | Check | Result |
|---|---|---|
| 1 | Shas, trees, second parents | PASS. All match the table. `5c8e4d1f` (#158 code head), `d7155675` (#159 code head) and `9d88aa4e` are ancestors of main. |
| 2 | handoff guard | PASS. `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` is `bc7ab1cf3864…` at `07685266` (before the merges), `8219b209`, `3fbe9d98`, `52f9ba90` and `3b1d54fd`. `git diff <merge>^1 <merge> -- handoff` is empty for all three merges. On main, all files listed in that SHA256SUMS pass `sha256sum -c`, and the kit's `sun-driver.test.ts` is byte-identical to `tests/runtime/render/sun-driver.test.ts`. |
| 3 | Product code on main vs `e4f92472` | PASS. All 13 product paths changed by #158 and #159 are byte-identical on main and `e4f92472`: `src/runtime/canvas/canvas2d.ts`, `src/runtime/canvas/sun-gl.ts`, `src/runtime/host/raf-driver.ts`, `src/runtime/render/sun.ts`, `tests/FLOOR`, `tests/runtime/render/sun-driver.test.ts`, `tests/tools/f3c-b-trial-gate.test.ts`, `tests/tools/stage-links.test.ts`, `tools/f3c-b-trial/build.ts`, `tools/f3c-b-trial/gate.ts`, `tools/f3c-b-trial/trial.ts`, `tools/play-stage/index.html`, `tools/play-stage/page.ts`. A full `git diff e4f92472 3b1d54fd` shows no change at all under `src`, `tests`, `tools`, `data`, `scripts` or the package files. Main's `src`, `tests` and `tools` are also identical to the reviewed b2t trial tree `9223cd4b`. The handback files under `handback/step-f3c-b2s/` and `handback/step-f3c-b2t/` are unchanged from `e4f92472`. |
| 4 | QA docs on main | PASS. `docs/qa/step-f3c-b2t-r7c-phone-rows.md` is `79fc9ca6c7f397d7cc0b20b7a9abff8042a128dbf4090a8121865e07aa793caf`. The #158 review is `864d6743616c…`, the #159 review `6b718995a464…`, the r7c kit review `9f35a851730d…` and the served check `9205a0aff146…`, all intact. |
| 5 | gh-pages | PASS. origin/gh-pages is `6330eb6b7887cfd09ac49f5f40e0938722e471c6`, and `f3c-b/build.json` and `f3c-b/trial.json` both name `e4f92472`. |
| 6 | Repo checks on a clean checkout of main | PASS. See the table below. |

### Differences between main and `e4f92472` outside docs/qa
All are expected and none touch product code:
- `handoff/steps/tests/step-f3c-b2s/` (4 files): the PR branches carried the r6 kit (`cc097708`). Main kept its r7c kit copy (`bc7ab1cf`) because the merges did not change `handoff/`. This is the stale-kit carry from the #158 review, and it resolved as intended.
- `docs/maker/steps/step-f3c-b2s.md` and `docs/maker/steps/step-f3c-b2t.md`: the branches carried the r6 guides (`a6ee6624`, `11af88a8`). Main has the r7c guides `1ccc51a9` and `bab0b212`, the same blobs as the r7c share guides.
- `docs/maker/art-style.md`: changed by main's own commit `07685266` (art-style L19/L21, CEO OK 14 Dec), before #155.

## QA's own runs on `3b1d54fd` (clean worktree)
| Run | Result |
|---|---|
| `npm run green` | exit 0; tests 1360, pass 1360, fail 0, skipped 0; check:floor OK (pass 1360, floor 1360) |
| typecheck / lint / deps | tsc 0 error lines; eslint clean; no dependency violations (185 modules) |
| check:state / check:law / check:diff | OK / OK / 0 findings |
| U4 gate (`tests/runtime/render/sun-gate.test.ts`) | 2/2 pass; `U4 gate: 0 px off by more than 2, worst 2` |
| 25 smokes (run one after another, no hook) | 25/25 SMOKE PASS, 0 FAIL lines, including s6c-checkpoint on its first run |
| b2s r7c kit smoke from main's kit copy | SMOKE PASS, exit 0, 37 ok lines; check 17 passes at 390 dpr 3 and 384 dpr 2.8125 |
| Plants: b2s r7c / b1 / f3c-a / f3c-t3 / f3c-t2 / f3c-t | 46/46, 34/34, 38/38, 21/21, 18/18, 18/18 caught; worktree clean after |

The host had about 12 GB of memory free, so nothing was skipped. The check:diff line on main says it checks only uncommitted lines, because main is its own base.

## Next
The f3c-b r7c stack is merged and checked. No CEO action is needed from this check.
