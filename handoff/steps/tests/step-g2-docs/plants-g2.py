#!/usr/bin/env python3
"""G2 plants. Each edit alone must make one of the shipped G2 tests fail. Run from the repo root on a clean G2 tree; it must print N/N caught and exit 0. Every file is restored after each plant. Each plant is a text edit whose old text appears once in its file."""
import subprocess, sys
P = [
 ("C1 an L-number is not flagged", "scripts/doc-cites.ts", "const LINE_WORD = /\\bL\\d+\\b/;", "const LINE_WORD = /\\bL\\d+x\\b/;"),
 ("C2 a file:line cite is read as a path", "scripts/doc-cites.ts", "const LINE_CITE = /^[^\\s`]+\\.\\w+:\\d/;", "const LINE_CITE = /^$/;"),
 ("C3 a missing path passes", "scripts/doc-cites.ts", ".filter((t) => !existsSync(join(root, pathOf(t))))", ".filter(() => false)"),
 ("C4 a missing symbol passes", "scripts/doc-cites.ts", ' || !hasSymbol(readFileSync(join(root, pathOf(t)), "utf8"), t.slice(t.indexOf("#") + 1))', ""),
 ("C5 a symbol matches inside a longer word", "scripts/doc-cites.ts", "(?![\\\\w$-])", ""),
 ("C6 a glob shape is read as a path", "scripts/doc-cites.ts", "const SHAPE = /[<>*]|\\.\\.\\./;", "const SHAPE = /[<>]|\\.\\.\\./;"),
 ("C7 src/ cites are not checked", "scripts/doc-cites.ts", "^(?:(?:src|tests|", "^(?:(?:tests|"),
 ("C8 the QA checklist is not checked", "scripts/doc-cites.ts", ', "docs/qa/handback-checklist.md"] as const;', "] as const;"),
 ("C9 a NOT_YET entry is dropped", "scripts/doc-cites.ts", '  "src/core/path": "MODES-v2 hook: a future path module that must not be precluded",\n', ""),
 ("C10 BUILD_GUIDE goes back to a line cite", "BUILD_GUIDE.md", "`src/runtime/render/dirty.ts#needsDraw`", "`src/runtime/render/dirty.ts:12`"),
 ("C11 the host guide names a symbol that is gone", "docs/host-guide.md", "`src/runtime/render/chunk-plan.ts#isStatic`", "`src/runtime/render/chunk-plan.ts#isStaticX`"),
 ("C12 the host guide points at a missing file", "docs/host-guide.md", "`src/sim/actions.ts#actionRefused`", "`src/sim/action.ts#actionRefused`"),
 ("S1 handback/ is counted when untracked", "scripts/step-size.sh", "ls-files --others --exclude-standard -- . ':!handback/**'", "ls-files --others --exclude-standard -- ."),
 ("S2 a new binary file counts its newlines", "scripts/step-size.sh", 'if grep -Iq . "$f"; then', "if true; then"),
 ("S3 untracked text files count 0", "scripts/step-size.sh", 'new=$((new + $(wc -l < "$f")))', "new=$((new + 0))"),
 ("S4 501 is not rejected", "scripts/step-size.sh", 'if [ "$n" -gt 500 ]; then', 'if [ "$n" -gt 501 ]; then'),
 ("S5 401-405 reads normal", "scripts/step-size.sh", 'elif [ "$n" -gt 400 ]; then', 'elif [ "$n" -gt 405 ]; then'),
 ("S6 under 150 reads normal", "scripts/step-size.sh", 'elif [ "$n" -ge 150 ]; then', 'elif [ "$n" -ge 100 ]; then'),
 ("S7 no base exits 0", "scripts/step-size.sh", 'give a base" >&2; exit 2; }', 'give a base" >&2; exit 0; }'),
 ("S8 over 500 exits 0", "scripts/step-size.sh", '[ "$n" -le 500 ]', "true"),
 ("S9 deletions are not counted", "scripts/step-size.sh", "a += $1; d += $2", "a += $1"),
]

TESTS = ["tests/docs-cites.test.ts", "tests/step-size.test.ts"]
def run():
    return subprocess.run(["node", "--test", *TESTS], capture_output=True, text=True).returncode != 0
caught = 0
for name, path, old, new in P:
    src = open(path, "rb").read().decode("utf8")
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "wb").write(src.replace(old, new).encode("utf8"))
    try:
        hit = run()
    finally:
        open(path, "wb").write(src.encode("utf8"))
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
