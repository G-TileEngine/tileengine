# Hand-back step-g2-docs r1
Step file: docs/maker/steps/step-g2-docs.md (sha256 0c3964373e6d9e51e8ab5776b67550aa4c4e474349f11cf149de352d2a36be71, 287 lines, r1-rebase2)
Base commit: 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1 (the kit-push; docs and handoff only since 867c445ba29fb1e60fbd791bf4ec86180cecf4f9, and code-equal to it)     Head commit: 34f1dd2acfbd5e01506d8a4ac0b4eee29e74d6c7     Tree: 7bd14f54332bd19385decad12d07ba5d667ea757     Branch: step/step-g2-docs-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	BUILD_GUIDE.md
M	docs/host-guide.md
M	docs/qa/handback-checklist.md
M	handoff/HAND-BACK.md
A	scripts/doc-cites.ts
A	scripts/step-size.sh
M	tests/FLOOR
A	tests/docs-cites.test.ts
A	tests/step-size.test.ts

## Green
Code head 34f1dd2acfbd5e01506d8a4ac0b4eee29e74d6c7, tree 7bd14f54332bd19385decad12d07ba5d667ea757. `npm ci` exit 0 (lockfile unchanged). `npm run green` exit 0.
ℹ tests 1329
ℹ suites 0
ℹ pass 1329
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
check:floor OK (pass 1329, floor 1329)
check:diff findings: 0 (HEAD 65fa47ad is the base itself (main): only uncommitted lines are checked)
After the code commit: check:diff findings: 0 (base 65fa47ad), exit 0.
typecheck: exit 0     lint: exit 0     deps: exit 0 (181 modules, 512 dependencies)     check:state: exit 0 (check:state OK (src))     check:law: exit 0 (check:law OK (src))
No failing tests.

## Plants
plants-g2.py: 21/21 caught
plants-f3c.py (F3c-T): 18/18 caught
plants-f3b.py: 32/32 caught
plants-f4a.py: 26/26 caught
plants-f3a.py: 24/24 caught
plants-f2b.py: 25/25 caught
plants-f2a2b.py: 27/27 caught
plants-f2a2a.py: 16/16 caught
plants-f2a1.py: 12/12 caught
plants-f0c.py: 13/13 caught
The nine counted blobs and the status were the same after every set.

## Demos
citeProblems on the base's three docs: 19 problems (16 file:line cites, 1 L-number line, 2 missing targets). citeProblems on this step's three docs: 0.
step-size: 172 changed lines (+147 -25) against 65fa47ad: 150-400: normal (exit 0).
With one temporary untracked 600-line text file, then removed: step-size: 772 changed lines (+747 -25) against 65fa47ad: over 500: rejected (split the step) (exit 1).
In an empty git repository with no main: step-size: no origin/main or main to measure from; give a base (exit 2).
On main commit 347fa67 against its parent, in a temporary worktree, using this step's step-size script: step-size: 391 changed lines (+320 -71) against 347fa67d: 150-400: normal (exit 0). The two PNG paths in that commit are numstat binary and count 0.

## Smoke
None. No file under src, tools or data changes.

## Shipped tests (sha256, unchanged)
23340d975a6c895479c1617c6863d4681af923111749c97cf87a60f8bb98a2c3  tests/docs-cites.test.ts
cafc25593612a7a9d7103bdecc94ed92b007c26890ca5d7ec76d6afe0b84acef  tests/step-size.test.ts
Both are byte-identical to the kit copies.

## tsc
tsc -p tsconfig.json: exit 0, no errors.
tsc -p tools/tsconfig.json: exit 2, only the three base errors:
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to index type 'Record<"id", unknown>'.
Plus the two notes that Property 'behaviourId' does not exist on type 'Record<"id", unknown>'.

## Rule 8 scan
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 65fa47ad8c8e21d9dcbfa5ddf0debaf5e2435ed1 printed rule-8 findings: 0.

## Size
step-size: 172 changed lines (+147 -25) against 65fa47ad: 150-400: normal
Numstat against 65fa47ad, handback and the lockfile out (insertions + deletions, cap):
BUILD_GUIDE.md 2+2 = 4 / 5
docs/host-guide.md 18+18 = 36 / 38
docs/qa/handback-checklist.md 3+3 = 6 / 7
handoff/HAND-BACK.md 1+1 = 2 / 2
scripts/doc-cites.ts 30+0 = 30 / 33
scripts/step-size.sh 24+0 = 24 / 27
tests/FLOOR 1+1 = 2 / 2
tests/docs-cites.test.ts 25+0 = 25 / 25
tests/step-size.test.ts 43+0 = 43 / 43
Total 147+25 = 172 / 182. Inside the normal band. No line was wrapped, split or joined to fit.

## Blobs
git hash-object, prefix matches the Files table:
BUILD_GUIDE.md f82984fe3a040475216c1e81545e19118069f40f
docs/host-guide.md c985a34e07f7811be06eacfdfd461cfb3b9ab6e4
docs/qa/handback-checklist.md c3ba3a8c499852e6f2de028ee65f30ebdc52f9a3
handoff/HAND-BACK.md 34161caee170aee85ed70601c4be7542aff334a1
scripts/doc-cites.ts 18ff1e426183c20fd2edd4b8e5e61dca14ccc29e
scripts/step-size.sh 0b2f90a66b017cea88ed5b4b70abe19c32f6a68c
tests/FLOOR 7ae5be655b03340e828bf743089adccad5f4e8f3
tests/docs-cites.test.ts 2c0b74325cf69a56dcae64a8fc418687416f42d3
tests/step-size.test.ts 2d6302d7d82ab118684dc48e944b4b7d7628aa7a
tools/art-bake/body.ts unchanged: 4977e22cad7ab3a146442c6eca93aadbef3cdef6

## Decisions (Law 12)
Every default below is the guide's, kept unchanged. No runtime cache or memo: citeProblems returns a new list each call and keeps nothing; step-size holds one run's counters and exits. Nothing grows with frames or edits.
- DOCS is the three living docs, in order BUILD_GUIDE.md, docs/host-guide.md, docs/qa/handback-checklist.md. scripts/doc-cites.ts#DOCS. Guide ruling e.
- REPO matches a cite that starts with src, tests, tools, scripts, docs, handoff, data, fixtures or behaviour-library, or with a root file BUILD_GUIDE.md, package.json, tsconfig.json, eslint.config.mjs or .dependency-cruiser.cjs. scripts/doc-cites.ts#REPO. Guide ruling e.
- SHAPE skips a cite that contains <, >, * or .... scripts/doc-cites.ts#SHAPE. Guide ruling e.
- LINE_CITE is a backtick whose text starts with a dotted name and a colon and a digit. LINE_WORD is a whole word L followed by digits, one problem per line. scripts/doc-cites.ts#LINE_CITE, scripts/doc-cites.ts#LINE_WORD. Guide ruling e.
- hasSymbol treats letters, digits, underscore, $ and - as word characters on both sides, so a symbol inside a longer word does not match. scripts/doc-cites.ts#hasSymbol. Guide ruling e.
- NOT_YET, five paths, not missing: src/net/ (law 8, network not built), src/platform/ (law 8, storage not built), src/core/path (MODES-v2 hook, must not be precluded), tests/runtime/host/x.test.ts (a shipped-test repo path example), handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts (a shipped-test kit path example). scripts/doc-cites.ts#NOT_YET. Guide ruling e.
- The four problem texts: a line-number cite (L…); cite path#symbol; cites a line number; cite path#symbol; is not in the repo; names a symbol that is not in that file. scripts/doc-cites.ts#citeProblems. Guide ruling e.
- step-size base order: the argument, else the merge-base with origin/main, else with main, else exit 2 with "step-size: no origin/main or main to measure from; give a base". A name that is not a commit also exits 2. scripts/step-size.sh#base. Guide ruling f.
- Excluded paths are handback/** and package-lock.json, on both the tracked numstat and the untracked listing. Guide ruling f.
- A binary counts 0: numstat "-" is skipped, and an untracked file is skipped unless grep -I says it is text. Untracked text is counted in full with wc -l, added to insertions. Guide ruling f.
- Bands and verdicts: under 150 "under 150: below the normal band"; 150 through 400 "150-400: normal"; 401 through 500 "400-500: needs a written reason in Decisions"; over 500 "over 500: rejected (split the step)". Exit 1 only when the total is over 500. An empty diff prints 0 because awk adds 0. scripts/step-size.sh. Guide ruling f.
- Law 19 now cites src/runtime/render/dirty.ts#needsDraw, src/runtime/render/dirty.ts#present and src/runtime/host/raf-driver.ts#createDriver. BUILD_GUIDE.md. Guide ruling a.
- Section 8's kit bullet names the guide, the paste, PUSH-LIST.md and VERIFY.md (not pushed), the kit folder, and handoff/STEP-TEMPLATE.md as a stub, and points size at sh scripts/step-size.sh. The hand-back sentence after it is unchanged. Guide ruling c.
- The host guide's header says path#symbol, and each rule cites a full repo path and a symbol. The two missing files are named in words (QA's post-34 answers row 16, and Grok Build's workflow answer), not as paths. The device-run template is named as moved to the private repo, with docs/qa/device-runs/TEMPLATE.md as its stub. docs/host-guide.md. Guide rulings a and b.
- The checklist source line, the G7 row and section 5 item 2 use the same size wording and point at sh scripts/step-size.sh. The source line no longer names a studio folder. docs/qa/handback-checklist.md. Guide rulings b and d.
- HAND-BACK Bounds and size states the same bands, a PNG counts 0, and each file stays within proto + 4. handoff/HAND-BACK.md. Guide ruling d.
- tests/FLOOR is 1329, the base pass count 1326 plus the 3 new tests. Rebase rule. No other default was chosen.

## Helpers & self-review
- Helper e71a9055-03b9-4e63-a0d3-b94729b9db6d: audited every path#symbol cite in the three living docs (37 cites). Each path exists and each symbol is a whole word. No remaining file:line cite and no L-number word. PASS. Did not edit.
- Helper 4c0f3e7f-7537-4534-aeed-4b04ee66c895: checked rulings e and f, all 21 plant-anchor strings (each once), Law 12 and Rule 8 on the two scripts, and the shipped-test sha256 values. PASS. Did not edit.
- Helper e2032286-9a54-43a9-bd70-c250402a2f7f: checked scope (only the nine Files-list paths), blob prefixes, protected paths empty, body.ts unchanged, BUILD_GUIDE limited to law 19 and the kit bullet, tests/FLOOR 1329, and the kit folder checksums. PASS. Did not edit.
- One-off: the guide diff was applied as written (the checklist's removed source line used the base text, which the guide had redacted). The two kit tests were copied byte for byte. Not kept as a file.
- One-off: citeProblems was run on the base texts of the three docs and on the working copies. Result is the Demos line. Not kept as a file.
- Self-review: Acceptance green 1329/0 with check:floor OK and check:diff findings 0, done. Shipped tests byte-identical, done. Blobs match the Files table and nothing outside it changed, done. Root tsc none and tools tsc only the three base errors, done. eslint --max-warnings 0 clean (lint exit 0), check:law OK, done. Plants 21/21 and the nine earlier sets at the guide's counts, tree clean after each, done. Demos quoted, done. Rule 8 findings 0, done. Size 172 of 182, normal band, done. Hand-back path gate run before the hand-back commit. src, tools (body.ts 4977e22c), data, fixtures, docs/maker, handoff/steps, package.json and package-lock.json unchanged, done. QA checklist: G1 plants and shipped sha256 done; G2 typecheck done; G3 no new state write (no src edit); G4 no interface block in this step; G5 no do-not-touch path (law 12, section 6 and section 7 of BUILD_GUIDE untouched); G6 only the Files list; G7 172 in band and every file at or under its cap; G8 check:law OK; G9 this Decisions note names every kept default; G10 each Acceptance line above.
