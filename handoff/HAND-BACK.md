# HAND-BACK.md — what Grok Build returns after every step

Guide version guide-3 (2026-11-13, CN-016). Matches QA & Build Guard's `docs/qa/handback-checklist.md` §0–§2. A hand-back missing any of items 1–4 or 8 below is **REJECT (incomplete)** without review.

## Where
- **Repo:** https://github.com/G-TileEngine/tileengine (visibility is the CEO's call). Never push to `main`.
- **Branch:** `step/<step-id>-r<N>-chatA` — `<step-id>` is the step file's id (e.g. `step-ed-e6-designer-page`), `r1` for the first hand-back, `r2`, `r3`… for the rework round after a REJECT. One builder chat (ChatA) per step, one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). **Delivery (CN-028, from ED-E6):** commit the hand-back on the branch as its last commit and push that branch only, once, with the builder token through a one-shot credential helper: `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/<step-id>-r<N>-chatA` (keep the single quotes so the token is read only when git asks; it never appears on the command line). Never push to `main` or any other branch or tag, never force-push, never delete a branch, and never open, merge or close a PR. Chief Of Staff opens the PR to `main` from the branch. The Architect merges after ACCEPT and tags `accepted/<step-id>`.
- **Token (CN-028, token issued 2026-11-17):** The CEO gives the builder chat the token in chat, once, at the start of the step. The builder keeps it as `GH_BUILDER_TOKEN`, set with `export GH_BUILDER_TOKEN=...` in the shell that runs git (without `export` the credential helper sees nothing; never write a real value), and never prints, echoes, logs or commits it, and never stores it in `.git/config` or a saved remote. Push once, through a one-shot credential helper: `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/<step-id>-r<N>-chatA` (keep the single quotes so the token is read only when git asks; it never appears on the command line) (e.g. `step/step-ed-e6-designer-page-r1-chatA`). Commits stay authored and committed as `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Only `step/**` branches are pushed: never `main`, never a tag, never a force-push (the rulesets block all three). If the token ever appears in output, the builder says so and the CEO revokes and reissues it. Never write the builder account's numeric id, and never write a token value anywhere (files, messages, logs).
- **Hand-back location (decided on purpose, CEO via CoS 2026-11-09):** in the repo, on that branch, at `handback/<step-id>/r<N>/`, committed as the branch's **last** commit. Never edit an earlier `rN` folder.
- **Base commit:** every step file states it. The diff is always `<base>..<head>`. For `step-00` the base is `main` @ the commit Chief Of Staff pushes with the kit (today `main` holds only `README.md`). For later steps it is `main`'s SHA after the previous step was accepted (the merge of its PR, tagged `accepted/<previous step-id>`), written in the step file as `<base: main's SHA after <previous step-id> was accepted>` until the Architect fills in the hash at publish.

## What (files in `handback/<step-id>/r<N>/`)
| # | File | Content | QA input |
|---|---|---|---|
| 1 | `HANDBACK.md` | Step id + step file path, revision `rN`, base commit, head commit (the commit **before** the hand-back commit), branch, PR link | §0.1 |
| 2 | `changed-files.txt` | `git diff --name-status <base>..<head> -- . ':!handback'` (A/M/D/R) | §0.2 |
| 3 | `test-output.txt` | raw `npm test` output, unedited | §0.3 |
| 3 | `typecheck-output.txt` | raw `npm run typecheck` output | §0.3 |
| 3b | `checks-output.txt` | raw `npm run lint`, `npm run deps`, `npm run check:state`, `npm run check:law` output | G3, G8 |
| 4 | `HANDBACK.md` § Decisions & deviations | 5–10 plain lines (rules below) | §0.4, G9 |
| 5 | `HANDBACK.md` § Next step (optional) | a proposal, never a change | §0.5 |
| 6 | `stat.txt` | `git diff --stat <base>..<head> -- . ':!package-lock.json' ':!handback'` | G7 |
| 7 | `HANDBACK.md` § Shipped tests | `sha256sum` of every shipped test file as it sits in `tests/`; each must equal the sha256 in the step file (BUILD_GUIDE §8) | G1 |
| 8 | `HANDBACK.md` § Helpers & self-review | **Required** (CEO 2026-11-14, BUILD_GUIDE §0): one line per helper agent used (what it was asked to review or test, and what it found or changed), then your self-review against every Acceptance line and the QA checklist, each marked done | §0.6 |
The pushed branch is the patch: QA clones `step/<step-id>-r<N>-chatA` for the clean checkout (§1) and reviews `<base>..<head>`. No `diff.patch` is needed. Your hand-back message quotes the branch name, the full 40-character tip sha, its tree, the Base sha, the test counts (`pass N fail 0`, with the floor from the step doc) and any smoke the step doc requires. The PR line in HANDBACK.md reads `PR: opened by Chief Of Staff from the branch` (never a guessed PR state).

## `HANDBACK.md` shape
```
# Hand-back <step-id> r<N>
Step file: <path of the step file answered>
Base commit: <hash>     Head commit: <hash>     Tree: <hash>     Branch: step/<step-id>-r<N>-chatA     PR: opened by Chief Of Staff from the branch
Node: <node -v>     npm: <npm -v>     rg: <rg --version first line>

## Changed files
<same as changed-files.txt>

## Green
npm test: <pass>/<fail>/<skipped>/<todo>    typecheck: exit <n>    lint: exit <n>    deps: exit <n>    check:state: exit <n>    check:law: exit <n>

## Smoke (when the step doc requires one, e.g. E6's browser smoke)
<each line the step doc's Acceptance asks for, quoted from the run>

## Shipped tests (sha256, unchanged)
<sha256sum output for each shipped file, at its tests/ path>

## Helpers & self-review (required)
- Helper <n>: <what it reviewed or tested> → <what it found or changed>
- Self-review: Acceptance <each line: done / fixed>; QA checklist G1–G10 <done / fixed>

## Decisions & deviations (5–10 lines)
- ...

## Next step (optional proposal)
- ...
```

## Decisions & deviations rules (QA G9)
- 5–10 lines, plain words.
- List **every** deviation from the step file: an extra file (named and justified), a changed signature, a skipped test, a new dependency (name, exact version, why — only those BUILD_GUIDE §6 allows), a default you chose.
- **No silent defaults:** every value the step didn't give (a constant, a size, an ordering, a tie-break) is named with its value and reason.
- **Bounds and size (BUILD_GUIDE law 13, §7):** state each runtime cache or memo's bound (nothing retained grows with frames or edits); changed lines per step are counted by numstat (`sh scripts/step-size.sh`; a PNG counts 0): 150–400 is normal, 400–500 needs its reason here, over 500 is rejected; each file stays within its cap (proto + 4) in the step's Files section.
- A decision may not override BUILD_GUIDE, a quoted interface or Do-not-touch. If one of those is wrong, stop and say so; the Architect issues a Change Notice.
- The note must match the diff exactly.
- A shipped test is never a deviation you may choose: copy it unchanged. If one looks wrong, stop and say so; a weakened, renamed or deleted shipped test is a REJECT, and a failing shipped test is a must-fix.

## Outcomes and rework
- **ACCEPT** (QA writes `docs/qa/step-<NN>-review.md`; one QA review of the one build, no A/B) → RaiKynn accepts via Chief Of Staff → the PR is merged. No tags: the merge commit on `main` is the record and the next step's base.
- **ACCEPT WITH NOTES** → same, and the notes go into the next step's brief. The step is not reopened.
- **REJECT** → QA's report lists each failure (file:line, command, expected vs actual, smallest fix). Fix it in the **same step** (the rework round): branch `step/<step-id>-r<N+1>-chatA` from the `r<N>` head, hand back in `handback/<step-id>/r<N+1>/`, and push the new branch (Chief Of Staff opens the new PR and closes the old one; the old branch is left alone). Touch only the failed items. Base commit stays the same.
- **CHANGE NOTICE REQUIRED** → stop. The Architect issues a Change Notice; you re-run the step against it ("refactor, do not patch").
- Three REJECTs on one step → escalated to Chief Of Staff; the step is split or re-specified.
