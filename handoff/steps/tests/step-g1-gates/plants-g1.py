#!/usr/bin/env python3
"""G1 plants. Each edit alone must make one of the shipped G1 tests fail. Run from the repo root on a clean G1 tree; it must print N/N caught and exit 0. Every file is restored after each plant. Each plant is a text edit whose old text appears once in its file."""
import subprocess, sys
P = [
 ("L1 check-law reads an rg error as clean (fails open)", "scripts/check-law.sh", '*) echo "check:law: rg error in [$name] on $dir" >&2; exit 2;;', "*) ;;"),
 ("L2 the failing gate is not named", "scripts/check-law.sh", 'echo "check:law FAIL [$name]:"', 'echo "check:law FAIL [law]:"'),
 ("L3 one-frame-loop misses requestAnimationFrame", "scripts/check-law.sh", "-e '\\b(requestAnimationFrame|cancelAnimationFrame)\\b'", "-e '\\b(cancelAnimationFrame)\\b'"),
 ("L4 no-network misses fetch", "scripts/check-law.sh", "'\\b(fetch|WebSocket|", "'\\b(fetchx|WebSocket|"),
 ("L5 no-storage misses localStorage", "scripts/check-law.sh", "'\\b(localStorage|sessionStorage|indexedDB)\\b'", "'\\b(localStorag|sessionStorage|indexedDB)\\b'"),
 ("L6 no-eslint-disable is dead", "scripts/check-law.sh", "gate no-eslint-disable -e 'eslint-disable'", "gate no-eslint-disable -e 'eslint-disabled'"),
 ("L7 no-btf-path misses towerchess", "scripts/check-law.sh", "-e 'towerchess'", "-e 'towerches5'"),
 ("L8 paint-integer-only misses Math.sin", "scripts/check-law.sh", "\\bMath\\.(pow|sin|cos|", "\\bMath\\.(pow|cos|"),
 ("L9 deps lets src import tools/", ".dependency-cruiser.cjs", 'to: { path: "^tools" }', 'to: { path: "^toolz" }'),
 ("H1 __docs is not a debug global", "tools/export/debug-globals.ts", "__(?!proto__)[A-Za-z]", "__(?!proto__|docs)[A-Za-z]"),
 ("H2 Object.assign onto window is missed", "tools/export/debug-globals.ts", "Object\\.(?:assign|defineProperty|defineProperties)", "Object\\.(?:defineProperty|defineProperties)"),
 ("H3 a tagged dev-only line counts as a debug global", "tools/export/debug-globals.ts", "!line.trimEnd().endsWith(DEV_ONLY) && ", ""),
 ("H4 bracket access window[\"__y\"] is missed", "tools/export/debug-globals.ts", """(?:\\??\\.\\s*|(?:\\?\\.)?\\[\\s*["'`])__""", "(?:\\??\\.\\s*)__"),
 ("H5 the f3c-trial release hook is not named", "tools/export/debug-globals.ts", '"tools/f3c-trial/page.ts":', '"tools/f3c-trial/pages.ts":'),
 ("H6 release() lets an untagged debug global through", "tools/play-stage/build.ts", "if (debugGlobal(line) && !releaseHook(rel, line)) {", "if (false) {"),
 ("H7 release() names the wrong line", "tools/play-stage/build.ts", "${rel}:${i + 1} untagged", "${rel}:${i} untagged"),
 ("H8 the APK audit ignores untagged debug globals", "tools/apk/build.ts", " || debugLines(text).length > 0", ""),
 ("H9 the hook exempts every line of the hooked file", "tools/export/debug-globals.ts", "  return hook !== undefined && oneSpace(line) === oneSpace(hook.statement);", "  return hook !== undefined;"),
 ("H10 whitespace is not normalised", "tools/export/debug-globals.ts", 'text.trim().replace(/\\s+/g, " ")', "text"),
 ("F1 skipped and todo are not checked", "scripts/check-floor.ts", 'MUST_BE_ZERO = ["fail", "cancelled", "skipped", "todo"]', 'MUST_BE_ZERO = ["fail", "cancelled"]'),
 ("F2 pass one under the floor passes", "scripts/check-floor.ts", "pass >= floor ?", "pass + 1 >= floor ?"),
 ("F3 the floor file may be any text with digits", "scripts/check-floor.ts", "if (!/^[1-9]\\d*\\n$/.test(text)) {", "if (!/\\d/.test(text)) {"),
 ("F4 t.skip() is missed", "scripts/check-floor.ts", "\\b(?:test|it|describe|suite|t)\\.", "\\b(?:test|it|describe|suite)\\."),
 ("F5 skip: \"reason\" is missed", "scripts/check-floor.ts", """\\s*:\\s*(?:true|["'`])/;""", "\\s*:\\s*(?:true)/;"),
 ("F6 tests/FLOOR is not a plain integer", "tests/FLOOR", "\n", " \n"),
 ("D1 a chained header passes", "scripts/check-diff.ts", 'HEADER.test(rest) ? ["chained header"]', 'false ? ["chained header"]'),
 ("D2 a braceless if ... throw passes", "scripts/check-diff.ts", "!/^(?:return\\b|continue;)/.test(rest)", "!/^(?:return\\b|continue;|throw\\b)/.test(rest)"),
 ("D3 a statement before a closing brace counts", "scripts/check-diff.ts", ";(?!\\s*(?:$|\\}|readonly", ";(?!\\s*(?:$|readonly"),
 ("D4 a one-line braced arrow body passes", "scripts/check-diff.ts", 'const arrow = /=> \\{\\s*\\S/.test(s) && !s.endsWith("=> {") ?', "const arrow = false ?"),
 ("D5 edited lines never pair with the base line", "scripts/check-diff.ts", "(top?.r ?? PAIR_RATIO)", "(top?.r ?? 1)"),
 ("D6 autojunk is off", "scripts/check-diff.ts", "b.length >= 200 ?", "b.length >= 2000 ?"),
 ("D7 ?? [] is not a bare literal", "scripts/check-diff.ts", "ts.SyntaxKind.ArrayLiteralExpression, ", ""),
 ("D8 a parenthesised literal is not bare", "scripts/check-diff.ts", "ts.isParenthesizedExpression(node) ? node.expression : node", "node"),
 ("D9 ?? -1 is not bare", "scripts/check-diff.ts", " || (ts.isPrefixUnaryExpression(e) && ts.isNumericLiteral(e.operand))", ""),
 ("D10 a removed line moves the added-line count", "scripts/check-diff.ts", 'line += l.startsWith("+") ? 1 : 0;', "line += 1;"),
 ("D11 tests/fixtures/ is Rule 8 checked", "scripts/check-diff.ts", "\\/(?!fixtures\\/)/;", "\\//;"),
 ("D12 tests/ is Law 12 checked", "scripts/check-diff.ts", "LAW12_DIRS = /^(?:src|tools|scripts)\\//;", "LAW12_DIRS = /^(?:src|tools|scripts|tests)\\//;"),
 ("D13 a Law 12 hit is reported on the operator's line, not the literal's", "scripts/check-diff.ts", "node.getChildAt(2, file).getStart(file)", "node.getStart(file)"),
]

TESTS = ["tests/gates.test.ts", "tests/check-diff.test.ts", "tests/check-floor.test.ts", "tests/tools/debug-globals.test.ts", "tests/tools/play-stage-p19.test.ts"]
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
