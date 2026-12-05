# Rule 8 scan of a step's .ts diff (F3a kit). New lines: one statement per line, no chained control headers, no braced body with a statement on the header's line, and only an innermost `for (...) one;` or a braceless `if (...) continue;` / `if (...) return x;` on one line. An edited existing line (paired with the base line it replaces by similarity) may not gain a statement.
# Usage: python3 rule8-scan.py <base> [repo]. Prints each finding and "rule-8 findings: <n>"; exits 1 on any.
import difflib, re, subprocess, sys
base = sys.argv[1]; repo = sys.argv[2] if len(sys.argv) > 2 else "."
diff = subprocess.check_output(["git", "-C", repo, "diff", "-U0", base, "--", "*.ts"], text=True)
def strip(l):
    l = re.sub(r"`(?:[^`\\]|\\.)*`", "``", l); l = re.sub(r'"(?:[^"\\]|\\.)*"', '""', l); l = re.sub(r"'(?:[^'\\]|\\.)*'", "''", l)
    return re.sub(r"/(?:[^/\\\n*]|\\.)(?:[^/\\\n]|\\.)*/[gimsuy]*(?=[,;)\].])", "//", l)
def stmts(l):
    s = re.sub(r"\bfor \([^;()]*(?:\([^()]*\)[^;()]*)*;[^;]*;", "for (", strip(l))
    return len(re.findall(r";(?!\s*(?:$|\}|readonly\b|\w+\??:))", s))
def close(s, i):  # index after the paren group opening at s[i]
    d = 0
    for j in range(i, len(s)):
        d += {"(": 1, ")": -1}.get(s[j], 0)
        if d == 0: return j + 1
    return len(s)
def check_new(l):
    s = strip(l).strip(); why = []
    if s.startswith(("//", "/*", "*")) or re.match(r"(export )?type \w+", s) or s.startswith("import "): return why
    m = re.match(r"(if|for|while) \(", s)
    if m:
        rest = s[close(s, s.index("(")):].strip()
        if re.match(r"(if|for|while) \(", rest): why.append("chained header")
        elif m.group(1) == "if" and not rest.startswith("{") and not re.match(r"(return\b|continue;)", rest): why.append("braceless if that is not continue/return")
        elif rest.startswith("{") and rest.rstrip() != "{": why.append("braced body on the header's line")
    if stmts(l) > 0: why.append("more than one statement")
    if re.search(r"=> \{\s*\S", s) and not s.endswith("=> {"): why.append("braced arrow body on one line")
    return why
bad = 0; file = None; minus = []; plus = []
def flush():
    global bad, minus, plus
    sm = difflib.SequenceMatcher(None, minus, plus, autojunk=False); paired = {}
    for i, l in enumerate(plus):
        best = max(range(len(minus)), key=lambda k: difflib.SequenceMatcher(None, minus[k], l).ratio(), default=None)
        if best is not None and difflib.SequenceMatcher(None, minus[best], l).ratio() > 0.6: paired[i] = minus[best]
    for i, l in enumerate(plus):
        if i in paired:
            if stmts(l) > stmts(paired[i]): print(f"GAINED {file}: {l.strip()[:150]}"); bad += 1
            continue
        why = check_new(l)
        if why: print(f"NEW {file}: {', '.join(why)}: {l.strip()[:150]}"); bad += 1
    minus, plus = [], []
for l in diff.split("\n"):
    if l.startswith("+++ "): flush(); file = l[6:]
    elif l.startswith("@@"): flush()
    elif l.startswith("-") and not l.startswith("---"): minus.append(l[1:])
    elif l.startswith("+"): plus.append(l[1:])
flush()
print(f"rule-8 findings: {bad}")
sys.exit(1 if bad else 0)
